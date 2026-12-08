'use strict';
const fs = require('fs');
const path = require('path');
const { spawn, execFile } = require('child_process');
const config = require('./config');
const { newId } = require('./http-util');

const STUB_STEMS = [
  // pipeline-test only: crude ffmpeg filters, NOT a source separator
  ['vocals', 'pan=stereo|c0=0.5*c0+0.5*c1|c1=0.5*c0+0.5*c1,highpass=f=200,lowpass=f=4000'],
  ['drums', 'highpass=f=3000'],
  ['bass', 'lowpass=f=150'],
  ['other', 'highpass=f=150,lowpass=f=3000'],
];

function createJobs(db, storage) {
  const q = {
    insert: db.prepare('INSERT INTO jobs (id, user_id, status, progress, retention, engine, input_name, created_at) VALUES (?,?,?,?,?,?,?,?)'),
    byId: db.prepare('SELECT * FROM jobs WHERE id = ?'),
    byUser: db.prepare('SELECT * FROM jobs WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'),
    countSince: db.prepare('SELECT COUNT(*) AS n FROM jobs WHERE user_id = ? AND created_at > ?'),
    active: db.prepare("SELECT COUNT(*) AS n FROM jobs WHERE user_id = ? AND status IN ('queued','running')"),
    queued: db.prepare("SELECT * FROM jobs WHERE status = 'queued' ORDER BY created_at LIMIT 1"),
    start: db.prepare("UPDATE jobs SET status = 'running', started_at = ? WHERE id = ?"),
    progress: db.prepare('UPDATE jobs SET progress = ? WHERE id = ?'),
    finish: db.prepare('UPDATE jobs SET status = ?, progress = ?, error = ?, finished_at = ? WHERE id = ?'),
    del: db.prepare('DELETE FROM jobs WHERE id = ?'),
    recoverRunning: db.prepare("UPDATE jobs SET status = 'failed', error = '서버가 재시작되어 작업이 중단됐어요. 다시 시도해주세요.', finished_at = ? WHERE status = 'running'"),
    all: db.prepare('SELECT j.*, u.email AS email FROM jobs j JOIN users u ON u.id = j.user_id ORDER BY j.created_at DESC LIMIT 100'),
    counts: db.prepare('SELECT status, COUNT(*) AS n FROM jobs GROUP BY status'),
  };

  let running = 0;
  const concurrency = 1;
  let engineReady = null; // { ok, engine, note }

  function checkEngine() {
    if (engineReady) return engineReady;
    engineReady = new Promise((resolve) => {
      if (config.separator === 'stub') {
        if (config.production) return resolve({ ok: false, engine: 'stub', note: '테스트용 엔진은 운영 환경에서 쓸 수 없어요.' });
        return resolve({ ok: true, engine: 'stub', note: '파이프라인 테스트 전용(실제 분리 아님)' });
      }
      execFile(config.pythonBin, ['-c', 'import demucs, torch'], { timeout: 60000 }, (err) => {
        if (err) resolve({ ok: false, engine: 'demucs', note: 'Demucs/PyTorch가 설치되지 않았어요.' });
        else resolve({ ok: true, engine: 'demucs-' + config.demucsModel, note: '' });
      });
    });
    return engineReady;
  }

  function runProcess(cmd, args, onLine, timeoutMs) {
    return new Promise((resolve, reject) => {
      const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
      let errBuf = '';
      let outBuf = '';
      const timer = setTimeout(() => { p.kill('SIGKILL'); reject(new Error('작업 시간이 너무 오래 걸려서 중단했어요.')); }, timeoutMs);
      p.stdout.on('data', (d) => {
        outBuf += d.toString();
        let i;
        while ((i = outBuf.indexOf('\n')) >= 0) { const line = outBuf.slice(0, i).trim(); outBuf = outBuf.slice(i + 1); if (line && onLine) onLine(line); }
      });
      p.stderr.on('data', (d) => { errBuf = (errBuf + d.toString()).slice(-2000); });
      p.on('error', (e) => { clearTimeout(timer); reject(e); });
      p.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(errBuf.trim() || ('exit ' + code))); });
    });
  }

  async function separate(job, inputPath, tmpDir) {
    fs.mkdirSync(tmpDir, { recursive: true });
    if (config.separator === 'stub') {
      const out = [];
      for (let i = 0; i < STUB_STEMS.length; i++) {
        const [name, filter] = STUB_STEMS[i];
        const dest = path.join(tmpDir, name + '.flac');
        await runProcess('ffmpeg', ['-v', 'error', '-y', '-i', inputPath, '-af', filter, '-c:a', 'flac', '-sample_fmt', 's32', dest], null, 120000);
        out.push(dest);
        q.progress.run(((i + 1) / STUB_STEMS.length) * 99, job.id);
      }
      return out;
    }
    let stems = null;
    await runProcess(config.pythonBin, [path.join(__dirname, '..', 'separator', 'worker.py'), '--in', inputPath, '--out', tmpDir, '--model', config.demucsModel], (line) => {
      if (line.startsWith('PROGRESS ')) q.progress.run(Number(line.slice(9)) || 0, job.id);
      else if (line.startsWith('STEMS ')) { try { stems = JSON.parse(line.slice(6)); } catch (e) { /* handled below */ } }
    }, 30 * 60 * 1000);
    if (!stems || !stems.length) throw new Error('분리 결과를 찾지 못했어요.');
    return stems;
  }

  async function runJob(job) {
    q.start.run(Date.now(), job.id);
    const input = storage.listForJob(job.id).find((f) => f.kind === 'upload');
    const tmpDir = path.join(config.dataDir, 'tmp', job.id);
    try {
      if (!input) throw new Error('업로드한 파일을 찾지 못했어요.');
      const produced = await separate(job, input.path, tmpDir);
      for (const file of produced) {
        const { id, abs } = storage.newFilePath(job.user_id);
        fs.renameSync(file, abs);
        storage.register({ id, userId: job.user_id, jobId: job.id, kind: 'stem', name: path.basename(file), abs, size: fs.statSync(abs).size, deleteOnDownload: false });
      }
      q.finish.run('done', 100, null, Date.now(), job.id);
    } catch (err) {
      q.finish.run('failed', 0, String(err.message || err).slice(0, 500), Date.now(), job.id);
    } finally {
      // data minimisation: the original upload is never needed after the job, so it goes right away
      if (input) { const row = storage.get(input.id); if (row) storage.removeRow(row, 'input_deleted_after_job'); }
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  function pump() {
    if (running >= concurrency) return;
    const job = q.queued.get();
    if (!job) return;
    running += 1;
    runJob(job).finally(() => { running -= 1; setImmediate(pump); });
  }

  return {
    checkEngine,
    recover() { q.recoverRunning.run(Date.now()); },
    create(userId, { retention, inputName, engine }) {
      const id = newId(10);
      q.insert.run(id, userId, 'queued', 0, retention, engine, String(inputName || '').slice(0, 200), Date.now());
      return id;
    },
    start: () => setImmediate(pump),
    get: (id) => q.byId.get(id),
    listForUser: (userId) => q.byUser.all(userId),
    activeCount: (userId) => q.active.get(userId).n,
    countSince: (userId, since) => q.countSince.get(userId, since).n,
    remove: (id) => q.del.run(id),
    adminList: () => q.all.all(),
    adminCounts: () => q.counts.all(),
  };
}

module.exports = { createJobs };
