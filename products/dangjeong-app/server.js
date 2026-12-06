// 단정 체험단 서버 — 의존성 없음 (Node 18 이상)
// 실행: node server.js  → http://localhost:8000/#trial
// 설정: 같은 폴더의 .env (예시는 .env.example)
'use strict';
const http = require('http');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');

/* ============ 설정 ============ */
const ROOT = __dirname;
loadEnv(path.join(ROOT, '.env'));
const PORT = Number(process.env.PORT || 8000);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-3-pro-image';
const MOCK_AI = process.env.MOCK_AI === '1';          // 1이면 AI 호출 없이 원본을 그대로 3장으로 (화면 흐름 테스트용)
const TRIAL_LIMIT = Number(process.env.TRIAL_LIMIT || 5);
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const RETENTION_MS = 168 * 60 * 60 * 1000;            // 7일(168시간) 뒤 자동 파기
const DATA = path.join(ROOT, 'data', 'jobs');
const MAX_BODY = 12 * 1024 * 1024;

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

/* ============ 프롬프트 ============ */
const OUTFITS = {
  navy: 'a well-fitted navy business suit with a crisp white dress shirt and a dark burgundy tie',
  charcoal: 'a well-fitted charcoal gray business suit with a crisp white dress shirt and a navy tie',
  black: 'a well-fitted black business suit with a crisp white dress shirt and a dark gray tie',
  shirt: 'a pressed light blue dress shirt with the top button open and no tie',
  blouse: 'a neat white blouse with a simple round collar',
};
const BACKGROUNDS = {
  white: 'a plain pure white background',
  gray: 'a plain light gray background (#E6E9ED)',
  sky: 'a plain soft sky blue background (#CFE2F3)',
  beige: 'a plain warm beige background (#EEE4D6)',
  studio: 'a smooth studio backdrop with a soft light-gray to mid-gray radial gradient',
};
const VARIANTS = [
  'Retouching: minimal and natural. Keep the real skin texture; only reduce temporary blemishes.',
  'Retouching: clean. Tidy stray flyaway hairs, even out skin tone slightly, keep real skin texture.',
  'Retouching: soft. Use soft, flattering frontal lighting and gentle smoothing, while keeping real skin texture.',
];
function buildPrompt(job, v) {
  return [
    'Edit this photo into a professional Korean job-application ID photo (취업 증명사진).',
    'IDENTITY IS THE TOP PRIORITY: keep the person\'s face exactly the same person — same face shape, eyes, eyelids, nose, mouth, eyebrows, skin tone, age and hairstyle. Do not beautify features, do not change proportions.',
    'Framing: head and shoulders, facing the camera straight on, centered, eyes level, shoulders level, portrait orientation 3:4.',
    `Clothing: replace the clothing with ${OUTFITS[job.outfit] || OUTFITS.navy}.`,
    `Background: ${BACKGROUNDS[job.background] || BACKGROUNDS.white}, evenly lit, no shadows on the background.`,
    VARIANTS[v],
    'Do not add glasses, jewelry, text, logos or watermarks. Photorealistic, high resolution.',
  ].join('\n');
}

/* ============ 작업 저장 ============ */
const jobs = new Map(); // id -> job (메모리 + job.json)
const listeners = new Map(); // id -> Set<res>

const jobDir = (id) => path.join(DATA, id);
async function saveJob(job) {
  await fsp.mkdir(jobDir(job.id), { recursive: true });
  await fsp.writeFile(path.join(jobDir(job.id), 'job.json'), JSON.stringify(job, null, 2));
}
async function loadJobs() {
  await fsp.mkdir(DATA, { recursive: true });
  for (const id of await fsp.readdir(DATA)) {
    try {
      const job = JSON.parse(await fsp.readFile(path.join(jobDir(id), 'job.json'), 'utf8'));
      if (job.status === 'running' || job.status === 'queued') job.status = 'failed', job.error = '서버가 다시 시작돼서 작업이 멈췄어요. 다시 시도해주세요.';
      jobs.set(id, job);
    } catch { /* 깨진 폴더는 파기 루틴이 정리 */ }
  }
}
const isId = (s) => /^[a-f0-9]{32}$/.test(s || '');
const publicInfo = (j) => ({ jobId: j.id, outfit: j.outfit, background: j.background, tier: 'designer', memo: j.memo });

/* ============ SSE ============ */
function emit(id, event, data) {
  const set = listeners.get(id); if (!set) return;
  for (const res of set) res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}
function doneData(job) {
  if (job.selected) return { selected: { downloadUrl: `/api/jobs/${job.id}/final?v=1`, designerRequestId: job.designerRequestId } };
  return { previews: [1, 2, 3].map((n) => `/api/jobs/${job.id}/preview/${n}?v=1`) };
}

/* ============ 생성 큐 (한 번에 1건) ============ */
const queue = [];
let running = false;
function enqueue(job) {
  queue.push(job.id);
  queue.forEach((id, i) => emit(id, 'queue', { ahead: i }));
  pump();
}
async function pump() {
  if (running || !queue.length) return;
  running = true;
  const id = queue.shift();
  queue.forEach((qid, i) => emit(qid, 'queue', { ahead: i }));
  const job = jobs.get(id);
  try {
    job.status = 'running'; await saveJob(job);
    await generate(job);
    job.status = 'done'; await saveJob(job);
    emit(id, 'done', doneData(job));
  } catch (err) {
    console.error(`[${id}] 생성 실패:`, err.message);
    job.status = 'failed'; job.error = err.userMessage || '사진을 만들지 못했어요. 다른 사진으로 다시 시도해주세요.';
    await saveJob(job).catch(() => {});
    emit(id, 'fail', { message: job.error });
  } finally {
    running = false; pump();
  }
}

async function generate(job) {
  const original = await fsp.readFile(path.join(jobDir(job.id), 'original.jpg'));
  let finished = 0;
  const stage = () => emit(job.id, 'stage', { index: Math.min(4, 1 + finished), progress: 15 + finished * 28 });
  emit(job.id, 'stage', { index: 0, progress: 5 });
  const make = async (v) => {
    const img = MOCK_AI ? original : await geminiEdit(original, buildPrompt(job, v));
    await fsp.writeFile(path.join(jobDir(job.id), `p${v + 1}.jpg`), img);
    finished++; stage();
  };
  await Promise.all([0, 1, 2].map(make));
  emit(job.id, 'stage', { index: 4, progress: 100 });
}

// 체험 운영 중 원인을 바로 알 수 있게 (대표님이 테스트할 때 화면에 표시)
function geminiHint(status, msg) {
  if (/api key|API_KEY/i.test(msg) || status === 401) return '[설정] AI 키가 올바르지 않아요. .env의 GEMINI_API_KEY를 확인해 주세요.';
  if (status === 403) return '[설정] AI 키에 권한이 없어요. AI Studio에서 결제 등록 여부를 확인해 주세요.';
  if (status === 404) return `[설정] AI 모델(${MODEL})을 찾지 못했어요. .env의 GEMINI_IMAGE_MODEL을 확인해 주세요.`;
  if (status === 429) return '[한도] AI 사용 한도에 걸렸어요. 잠시 후 다시 시도하거나 결제 등록을 확인해 주세요.';
  if (status === 400) return `[요청] AI가 요청을 거절했어요: ${msg.slice(0, 120)}`;
  return 'AI 서버가 잠시 응답하지 않아요. 잠시 후 다시 시도해 주세요.';
}

async function geminiEdit(jpeg, prompt) {
  if (!GEMINI_API_KEY) throw Object.assign(new Error('GEMINI_API_KEY 없음'), { userMessage: '서버에 AI 키가 설정되지 않았어요.' });
  const body = {
    contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'image/jpeg', data: jpeg.toString('base64') } }] }],
    generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '3:4' } },
  };
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY }, body: JSON.stringify(body),
      });
    } catch (e) {
      lastErr = Object.assign(new Error(`Gemini 연결 실패: ${e.cause?.code || e.message}`), { userMessage: 'AI 서버에 연결하지 못했어요. 노트북 인터넷 연결을 확인해 주세요.' });
      continue;
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = j.error?.message || '';
      lastErr = Object.assign(new Error(`Gemini ${r.status} ${j.error?.status || ''}: ${msg}`), { userMessage: geminiHint(r.status, msg) });
      if (r.status >= 500 || r.status === 429) continue;
      throw lastErr;
    }
    const part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
    const data = part && (part.inlineData || part.inline_data).data;
    if (data) return Buffer.from(data, 'base64');
    lastErr = Object.assign(new Error(`이미지 없음: ${j.candidates?.[0]?.finishReason || j.promptFeedback?.blockReason || 'unknown'}`),
      { userMessage: '이 사진으로는 만들 수 없었어요. 정면 셀카로 다시 시도해주세요.' });
  }
  throw lastErr;
}

/* ============ HTTP ============ */
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
const err = (res, code, msg) => send(res, code, { error: msg });
function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > MAX_BODY) reject(Object.assign(new Error('사진 용량이 너무 커요. 다른 사진으로 올려주세요.'), { status: 413 })); else chunks.push(c); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
async function sendFile(res, file, type, download) {
  try {
    const buf = await fsp.readFile(file);
    const h = { 'Content-Type': type, 'Cache-Control': 'no-store' };
    if (download) h['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent('단정_확정본.jpg')}`;
    res.writeHead(200, h); res.end(buf);
  } catch { err(res, 404, '파일이 없어요. 7일이 지나 삭제됐을 수 있어요.'); }
}
const trialCount = () => [...jobs.values()].filter((j) => j.trial && j.status !== 'failed').length;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  if (p.startsWith('/api/') && !p.endsWith('/events')) console.log(`${new Date().toLocaleTimeString('ko-KR')} ${req.method} ${p}`);
  try {
    if (req.method === 'GET' && (p === '/' || p === '/index.html')) return sendFile(res, path.join(ROOT, 'index.html'), 'text/html; charset=utf-8');
    if (req.method === 'GET' && p === '/payment.js') return sendFile(res, path.join(ROOT, 'payment.js'), 'text/javascript; charset=utf-8');

    if (req.method === 'GET' && p === '/api/payment/config') {
      return send(res, 200, { tiers: { basic: { price: 5000, promo: '베타 오픈 특가' }, designer: { price: 15000, promo: null } }, trial: { limit: TRIAL_LIMIT, left: Math.max(0, TRIAL_LIMIT - trialCount()) } });
    }

    if (req.method === 'POST' && p === '/api/trial') {
      const b = await readJson(req);
      if (!b.consent?.review) return err(res, 400, '체험단은 후기 작성 동의가 필요해요.');
      if (trialCount() >= TRIAL_LIMIT) return err(res, 409, `체험단 ${TRIAL_LIMIT}명이 모두 찼어요. 참여해 주셔서 고마워요.`);
      if (!OUTFITS[b.outfit] || !BACKGROUNDS[b.background]) return err(res, 400, '의상이나 배경 선택이 올바르지 않아요.');
      const img = Buffer.from(String(b.image || ''), 'base64');
      if (img.length < 1000 || img[0] !== 0xff || img[1] !== 0xd8) return err(res, 400, '사진을 읽지 못했어요. JPG나 PNG로 다시 올려주세요.');
      const id = crypto.randomBytes(16).toString('hex');
      const job = {
        id, trial: true, createdAt: Date.now(), status: 'queued',
        outfit: b.outfit, background: b.background, memo: String(b.memo || '').slice(0, 300),
        consent: { review: true, beforeAfter: !!b.consent.beforeAfter },
        selected: null, designerRequestId: null,
      };
      jobs.set(id, job);
      await fsp.mkdir(jobDir(id), { recursive: true });
      await fsp.writeFile(path.join(jobDir(id), 'original.jpg'), img);
      await saveJob(job);
      console.log(`[${id}] 체험 접수 (${trialCount()}/${TRIAL_LIMIT}) ${job.outfit}/${job.background}`);
      enqueue(job);
      return send(res, 200, publicInfo(job));
    }

    let m;
    if ((m = p.match(/^\/api\/jobs\/([a-f0-9]{32})(\/.*)?$/))) {
      const job = jobs.get(m[1]); if (!job) return err(res, 404, '작업을 찾지 못했어요. 7일이 지나 삭제됐을 수 있어요.');
      const sub = m[2] || '';
      if (sub === '') return send(res, 200, { ...publicInfo(job), status: job.status });
      if (sub === '/events') {
        res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
        res.write(': ok\n\n');
        if (!listeners.has(job.id)) listeners.set(job.id, new Set());
        listeners.get(job.id).add(res);
        req.on('close', () => listeners.get(job.id)?.delete(res));
        if (job.status === 'done') { res.write(`event: done\ndata: ${JSON.stringify(doneData(job))}\n\n`); }
        else if (job.status === 'failed') { res.write(`event: fail\ndata: ${JSON.stringify({ message: job.error })}\n\n`); }
        else { const i = queue.indexOf(job.id); if (i >= 0) res.write(`event: queue\ndata: ${JSON.stringify({ ahead: i })}\n\n`); }
        return;
      }
      if (sub === '/original') return sendFile(res, path.join(jobDir(job.id), 'original.jpg'), 'image/jpeg');
      if ((m = sub.match(/^\/preview\/([123])$/))) return sendFile(res, path.join(jobDir(job.id), `p${m[1]}.jpg`), 'image/jpeg');
      if (sub === '/final') return sendFile(res, path.join(jobDir(job.id), 'final.jpg'), 'image/jpeg', url.searchParams.get('download') === '1');
      return err(res, 404, '없는 주소예요.');
    }

    if (req.method === 'POST' && p === '/api/select-photo') {
      const b = await readJson(req);
      const job = jobs.get(b.jobId); const n = Number(b.index);
      if (!isId(b.jobId) || !job) return err(res, 404, '작업을 찾지 못했어요.');
      if (job.selected) return err(res, 409, '이미 확정한 사진이에요.');
      if (job.status !== 'done' || ![1, 2, 3].includes(n)) return err(res, 400, '아직 확정할 수 없어요.');
      const dir = jobDir(job.id);
      await fsp.rename(path.join(dir, `p${n}.jpg`), path.join(dir, 'final.jpg'));
      // 앱 안내대로: 고르지 않은 2장 즉시 삭제. 원본은 전후 공개 동의자만 사례용으로 7일 보관, 나머지는 즉시 삭제
      for (const k of [1, 2, 3]) if (k !== n) await fsp.rm(path.join(dir, `p${k}.jpg`), { force: true });
      if (!job.consent.beforeAfter) await fsp.rm(path.join(dir, 'original.jpg'), { force: true });
      job.selected = n; job.selectedAt = Date.now();
      job.designerRequestId = 'DR-' + job.id.slice(0, 6).toUpperCase();
      await saveJob(job);
      console.log(`[${job.id}] 확정: ${n}번, 디자이너 보정 요청 ${job.designerRequestId}`);
      return send(res, 200, { downloadUrl: `/api/jobs/${job.id}/final?v=1`, designerRequestId: job.designerRequestId });
    }

    if (req.method === 'GET' && p === '/admin') return admin(req, res, url);
    if (req.method === 'GET' && (m = p.match(/^\/admin\/([a-f0-9]{32})\/(final|original)$/))) {
      if (!ADMIN_KEY || url.searchParams.get('key') !== ADMIN_KEY) return err(res, 403, '관리자 키가 필요해요.');
      return sendFile(res, path.join(jobDir(m[1]), `${m[2]}.jpg`), 'image/jpeg');
    }

    err(res, 404, '없는 주소예요.');
  } catch (e) {
    console.error(e);
    if (!res.headersSent) err(res, e.status || 500, e.status ? e.message : '서버 오류가 났어요. 잠시 후 다시 시도해주세요.');
  }
});

/* ============ 관리자 화면 (체험단 진행 확인) ============ */
function admin(req, res, url) {
  const key = url.searchParams.get('key');
  if (!ADMIN_KEY || key !== ADMIN_KEY) return err(res, 403, '관리자 키가 필요해요. .env의 ADMIN_KEY를 주소 끝에 ?key=로 붙여주세요.');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const k = encodeURIComponent(key);
  const rows = [...jobs.values()].sort((a, b) => b.createdAt - a.createdAt).map((j) => `<tr>
    <td>${new Date(j.createdAt).toLocaleString('ko-KR')}</td><td>${esc(j.status)}</td><td>${esc(j.outfit)} / ${esc(j.background)}</td>
    <td>${esc(j.memo) || '-'}</td><td>${j.consent?.beforeAfter ? 'O' : 'X'}</td><td>${esc(j.designerRequestId) || '-'}</td>
    <td>${j.selected ? `<a href="/admin/${j.id}/final?key=${k}">확정본</a>` : '-'} ${j.consent?.beforeAfter && j.selected ? `<a href="/admin/${j.id}/original?key=${k}">원본</a>` : ''}</td>
    <td>${new Date(j.createdAt + RETENTION_MS).toLocaleString('ko-KR')}</td></tr>`).join('');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(`<!doctype html><meta charset="utf-8"><title>단정 체험단 관리</title>
<style>body{font:14px/1.5 system-ui,sans-serif;margin:24px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:8px;text-align:left;vertical-align:top}</style>
<h1>단정 체험단 관리</h1><p>체험 접수 ${trialCount()} / ${TRIAL_LIMIT}명 · 모델 ${esc(MOCK_AI ? 'MOCK(테스트)' : MODEL)}</p>
<table><tr><th>접수</th><th>상태</th><th>의상/배경</th><th>디자이너 요청</th><th>전후 공개</th><th>요청번호</th><th>파일</th><th>자동 파기</th></tr>${rows || '<tr><td colspan="8">아직 접수가 없어요.</td></tr>'}</table>`);
}

/* ============ 7일 자동 파기 ============ */
async function sweep() {
  const now = Date.now();
  for (const [id, job] of jobs) {
    if (now - job.createdAt > RETENTION_MS) {
      await fsp.rm(jobDir(id), { recursive: true, force: true });
      jobs.delete(id); console.log(`[${id}] 7일 경과 파기`);
    }
  }
}

loadJobs().then(() => {
  sweep(); setInterval(sweep, 60 * 60 * 1000);
  server.listen(PORT, () => {
    console.log(`단정 서버 실행 중: http://localhost:${PORT}/#trial`);
    console.log(`AI: ${MOCK_AI ? 'MOCK 모드 (AI 호출 안 함)' : MODEL}${!MOCK_AI && !GEMINI_API_KEY ? '  ⚠ GEMINI_API_KEY가 없어요 (.env 확인)' : ''}`);
    console.log(`체험단: ${trialCount()}/${TRIAL_LIMIT}명 · 관리자: ${ADMIN_KEY ? `http://localhost:${PORT}/admin?key=…` : '.env에 ADMIN_KEY를 넣으면 열려요'}`);
  });
});
