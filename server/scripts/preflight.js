#!/usr/bin/env node
'use strict';
// Pre-launch check: reads the same environment the server will use and reports what is missing.
//   NODE_ENV=production node scripts/preflight.js        (exit code 1 when any [FAIL])
// It checks configuration and the machine; it cannot judge audio quality, legal wording or your hosting bill.
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

function run(env) {
  const config = require('../src/config');
  const results = [];
  const add = (level, name, detail) => results.push({ level, name, detail: detail || '' });
  const pass = (n, d) => add('PASS', n, d), warn = (n, d) => add('WARN', n, d), fail = (n, d) => add('FAIL', n, d);
  const have = (cmd, args) => new Promise((res) => execFile(cmd, args, { timeout: 15000 }, (err) => res(!err)));

  return (async () => {
    const [maj, min] = process.versions.node.split('.').map(Number);
    (maj > 22 || (maj === 22 && min >= 13)) ? pass('Node 버전', process.versions.node) : fail('Node 버전', 'node:sqlite 때문에 22.13 이상이 필요해요 (지금 ' + process.versions.node + ')');

    config.production ? pass('NODE_ENV=production') : fail('NODE_ENV=production', '운영에서는 꼭 production으로 실행하세요 (Secure 쿠키·테스트 엔진 차단이 여기에 달려 있어요)');
    /^https:\/\/[^/\s]+$/.test(config.publicUrl) ? pass('PUBLIC_URL', config.publicUrl) : fail('PUBLIC_URL', '메일 링크에 쓰는 https 주소가 필요해요 (예: https://mixdeck.example)');
    config.secureCookies ? pass('Secure 쿠키') : fail('Secure 쿠키', 'HTTPS가 아니면 로그인 쿠키가 안전하지 않아요');
    config.trustProxy ? pass('TRUST_PROXY=1') : warn('TRUST_PROXY', '리버스 프록시(nginx 등) 뒤에서 돌리면 1로 설정해야 접속 제한이 실제 IP로 동작해요. 프록시가 없으면 그대로 두세요.');
    config.adminEmails.length ? pass('ADMIN_EMAILS', config.adminEmails.length + '개 — 메일 인증을 마친 계정에만 권한이 생겨요. 메일이 없으면 npm run make-admin -- 이메일') : fail('ADMIN_EMAILS', '관리자 이메일이 없어요. 관리자 페이지를 쓸 수 없어요.');

    // mail
    const mailOk = (config.mailTransport === 'smtp' && config.smtpHost && config.mailFrom) || (config.mailTransport === 'webhook' && config.mailWebhookUrl);
    mailOk ? pass('메일 발송 설정', config.mailTransport) : warn('메일 발송 설정', '없으면 비밀번호 재설정과 이메일 인증이 동작하지 않아요 (MAIL_TRANSPORT=smtp|webhook)');
    if (mailOk && !config.requireVerifiedEmail) warn('REQUIRE_VERIFIED_EMAIL', '메일이 되는 것을 확인했다면 1로 켜서 가짜 가입을 줄이세요');
    if (config.requireVerifiedEmail && !mailOk) fail('REQUIRE_VERIFIED_EMAIL', '메일 발송이 안 되는데 인증을 필수로 하면 아무도 서버 기능을 쓸 수 없어요');
    if (mailOk) warn('SPF/DKIM/DMARC', '발송 도메인에 설정했는지 직접 확인하세요 (자동 점검 불가). 없으면 메일이 스팸함으로 가요.');

    // tools
    (await have('ffmpeg', ['-version'])) ? pass('ffmpeg') : fail('ffmpeg', '스템 분리 결과 인코딩에 필요해요');
    (await have('ffprobe', ['-version'])) ? pass('ffprobe') : warn('ffprobe', '없으면 업로드 길이 검사를 건너뛰어요 (차트 곡 10초~10분 제한이 약해져요)');

    // AI engineer
    if (config.anthropicConfigured) {
      pass('AI 엔지니어(Claude)', config.assistantModel);
      if (!config.costPerMtokInKrw && !config.costPerMtokOutKrw) warn('AI 엔지니어 단가', 'COST_PER_MTOK_INPUT_KRW / OUTPUT_KRW가 없어서 관리자 비용 탭에 AI 비용이 0원으로 나와요');
      if (!config.monthlyBudgetKrw) warn('AI 엔지니어 비용 상한', 'MONTHLY_BUDGET_KRW가 없으면 호출 횟수 제한(사용자당 하루 ' + config.assistantPerDay + '회)만 비용을 막아요');
      warn('AI 엔지니어 실검증', '실제 API 키로 메시지를 몇 개 보내 답과 변경 적용을 확인하세요 (자동 점검은 모의 서버로만 했어요). 개인정보처리방침의 [제공업체 보관 정책] 빈칸도 채우세요.');
    } else warn('AI 엔지니어(Claude)', 'ANTHROPIC_API_KEY가 없어요. 스튜디오는 기본(규칙 기반) 채팅만 써요. 의도한 것이라면 무시하세요.');

    // separation engine
    if (config.separator === 'stub') fail('스템 분리 엔진', 'MIXDECK_SEPARATOR=stub은 테스트용이에요. 운영에서는 demucs로 두거나, 분리 기능을 쓰지 않으려면 demucs가 없는 상태로 두세요(화면에 준비 중으로 표시돼요).');
    else if (await have(config.pythonBin, ['-c', 'import demucs, torch'])) {
      pass('스템 분리 엔진', 'demucs 모듈 있음');
      warn('스템 분리 실검증', '모델 가중치는 첫 실행에 내려받아요. 서버에서 실제 곡 하나를 분리해서 결과를 들어보기 전에는 기능을 공개하지 마세요.');
    } else warn('스템 분리 엔진', 'Demucs/PyTorch가 없어요. 화면에는 "준비 중"으로 표시되고 마스터링은 그대로 동작해요.');

    // disk
    try {
      fs.mkdirSync(config.dataDir, { recursive: true });
      const probe = path.join(config.dataDir, '.preflight-' + process.pid);
      fs.writeFileSync(probe, 'x'); fs.unlinkSync(probe);
      pass('DATA_DIR 쓰기', config.dataDir);
      const st = fs.statfsSync(config.dataDir);
      const freeGb = st.bavail * st.bsize / 1024 ** 3;
      freeGb >= 5 ? pass('디스크 여유', freeGb.toFixed(1) + ' GB') : warn('디스크 여유', freeGb.toFixed(1) + ' GB — 곡 파일과 임시 파일에는 더 필요해요');
    } catch (e) { fail('DATA_DIR 쓰기', e.message); }

    // backups
    const backupDir = process.env.BACKUP_DIR ? path.resolve(process.env.BACKUP_DIR) : '';
    if (!backupDir) warn('BACKUP_DIR', '백업 위치가 설정돼 있지 않아요. (node scripts/backup.js를 매일 실행하도록 cron에 등록하세요)');
    else if (backupDir === config.dataDir || backupDir.startsWith(config.dataDir + path.sep)) fail('BACKUP_DIR', 'DATA_DIR 안에 두면 디스크 장애 때 같이 사라져요');
    else {
      const { listSnapshots } = require('./backup');
      const snaps = listSnapshots(backupDir);
      if (!snaps.length) warn('백업 스냅샷', '아직 백업이 없어요. node scripts/backup.js를 한 번 실행해보세요.');
      else {
        const m = /^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})$/.exec(snaps[snaps.length - 1]);
        const ageH = (Date.now() - new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime()) / 3600000;
        ageH < 36 ? pass('최근 백업', Math.round(ageH) + '시간 전') : warn('최근 백업', Math.round(ageH) + '시간 전 — cron이 동작하는지 확인하세요');
      }
    }

    // legal placeholders and pages
    const need = ['index.html', 'studio.html', 'login.html', 'signup.html', 'account.html', 'forgot.html', 'reset.html', 'verify.html', 'contact.html', 'privacy.html', 'terms.html', 'chart.html', 'publish.html', 'embed.html', 'admin.html', 'styles.css', 'md-client.js', 'md-preview.js', 'md-dsp.js', 'admin.js'];
    const missing = need.filter((f) => !fs.existsSync(path.join(config.siteDir, f)));
    missing.length ? fail('사이트 파일', '없는 파일: ' + missing.join(', ')) : pass('사이트 파일', need.length + '개 확인');
    for (const f of ['privacy.html', 'terms.html']) {
      try {
        const t = fs.readFileSync(path.join(config.siteDir, f), 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
        const ph = t.match(/\[[^\]\n<]{0,60}(기입|보완|운영자|업체|법원|시행일)[^\]\n<]{0,60}\]/g) || [];
        ph.length ? fail(f + ' 빈칸', ph.length + '곳이 아직 채워지지 않았어요: ' + [...new Set(ph)].slice(0, 6).join(' / ')) : pass(f + ' 빈칸');
      } catch (e) { /* missing file already reported */ }
    }

    // cost guard
    (config.fixedMonthlyKrw || config.costPerGbTransferKrw || config.costPerSepMinuteKrw) ? pass('비용 단가') : warn('비용 단가', '관리자 > 비용 탭이 0원으로 나와요. FIXED_MONTHLY_KRW 등 단가를 넣으세요.');
    config.monthlyBudgetKrw ? pass('월 예산 상한', config.monthlyBudgetKrw + '원') : warn('월 예산 상한', 'MONTHLY_BUDGET_KRW가 없으면 스템 분리가 비용 상한 없이 돌아요 (하루 횟수 제한은 있어요)');
    config.maxRetentionMs <= 24 * 3600 * 1000 ? pass('파일 보관 상한', Math.round(config.maxRetentionMs / 3600000) + '시간') : warn('파일 보관 상한', '24시간보다 길면 개인정보처리방침의 "24시간" 문구와 달라져요');
    return results;
  })();
}

function print(results) {
  const icon = { PASS: '[PASS]', WARN: '[WARN]', FAIL: '[FAIL]' };
  results.forEach((r) => console.log(icon[r.level] + ' ' + r.name + (r.detail ? ' — ' + r.detail : '')));
  const n = (l) => results.filter((r) => r.level === l).length;
  console.log('\n요약: PASS ' + n('PASS') + ' · WARN ' + n('WARN') + ' · FAIL ' + n('FAIL'));
  console.log(n('FAIL') ? '→ FAIL을 모두 해결하기 전에는 공개하지 마세요.' : n('WARN') ? '→ 닫힌 베타는 가능해요. WARN을 하나씩 확인하고 공개 범위를 넓히세요.' : '→ 자동으로 확인할 수 있는 항목은 모두 통과했어요. 사람이 확인할 항목은 DEPLOY_CHECKLIST.md를 보세요.');
}

if (require.main === module) run(process.env).then((r) => { print(r); process.exit(r.some((x) => x.level === 'FAIL') ? 1 : 0); });
module.exports = { run };
