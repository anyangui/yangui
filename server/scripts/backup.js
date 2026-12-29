#!/usr/bin/env node
'use strict';
// Snapshot backup of what cannot be recreated: the SQLite database (consistent online copy via VACUUM INTO)
// and the public chart tracks. It deliberately does NOT back up DATA_DIR/files (the 24 h mastering uploads and
// stems): those are meant to disappear, and keeping copies would break the "deleted after download / 24 h" promise.
//
//   node scripts/backup.js                 # uses DATA_DIR and BACKUP_DIR from the environment
//   BACKUP_KEEP_DAYS=14 node scripts/backup.js
//
// Layout:  BACKUP_DIR/<YYYYmmdd-HHMMSS>/{mixdeck.sqlite, tracks/, manifest.json}
// Unchanged track files are hard-linked from the previous snapshot, so daily snapshots cost little extra disk.
// A deleted track or account therefore disappears from new snapshots at once and from all snapshots after BACKUP_KEEP_DAYS —
// say that retention period in the privacy policy.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');

function stamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
}
const sha256File = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const SNAP = /^\d{8}-\d{6}$/;

function listSnapshots(backupDir) {
  try { return fs.readdirSync(backupDir).filter((n) => SNAP.test(n)).sort(); } catch (e) { return []; }
}

function backup({ dataDir, backupDir, keepDays = 14, now = new Date(), log = () => {} }) {
  const dbFile = path.join(dataDir, 'mixdeck.sqlite');
  if (!fs.existsSync(dbFile)) throw new Error('database not found: ' + dbFile);
  fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
  const name = stamp(now);
  const dest = path.join(backupDir, name);
  const tmp = dest + '.partial';
  if (fs.existsSync(dest) || fs.existsSync(tmp)) throw new Error('snapshot already exists: ' + name);
  fs.mkdirSync(tmp, { mode: 0o700 });
  try {
    // 1. consistent copy of the live database (safe while the server is running, WAL included)
    const outDb = path.join(tmp, 'mixdeck.sqlite');
    const src = new DatabaseSync(dbFile);
    try { src.exec("VACUUM INTO '" + outDb.replace(/'/g, "''") + "'"); } finally { src.close(); }
    const chk = new DatabaseSync(outDb);
    let counts;
    try {
      const ic = chk.prepare('PRAGMA integrity_check').get();
      if (Object.values(ic)[0] !== 'ok') throw new Error('integrity_check failed: ' + JSON.stringify(ic));
      const n = (t) => { try { return chk.prepare('SELECT COUNT(*) AS n FROM ' + t).get().n; } catch (e) { return null; } };
      counts = { users: n('users'), tracks: n('tracks'), inquiries: n('inquiries') };
    } finally { chk.close(); }

    // 2. public tracks, hard-linking files that did not change since the last snapshot
    const prevName = listSnapshots(backupDir).filter((s) => s < name).pop();
    const prevTracks = prevName ? path.join(backupDir, prevName, 'tracks') : null;
    const srcTracks = path.join(dataDir, 'tracks');
    const outTracks = path.join(tmp, 'tracks');
    fs.mkdirSync(outTracks, { mode: 0o700 });
    let copied = 0, linked = 0, bytes = 0;
    for (const f of fs.existsSync(srcTracks) ? fs.readdirSync(srcTracks) : []) {
      const s = path.join(srcTracks, f);
      const st = fs.statSync(s);
      if (!st.isFile()) continue;
      const prev = prevTracks && path.join(prevTracks, f);
      let done = false;
      if (prev && fs.existsSync(prev)) {
        const ps = fs.statSync(prev);
        if (ps.size === st.size && Math.abs(ps.mtimeMs - st.mtimeMs) < 1) { fs.linkSync(prev, path.join(outTracks, f)); linked++; done = true; }
      }
      if (!done) { fs.copyFileSync(s, path.join(outTracks, f)); fs.utimesSync(path.join(outTracks, f), st.atime, st.mtime); copied++; }
      bytes += st.size;
    }
    const manifest = { createdAt: now.toISOString(), counts, tracks: { files: copied + linked, copied, linked, bytes }, dbSha256: sha256File(outDb), keepDays };
    fs.writeFileSync(path.join(tmp, 'manifest.json'), JSON.stringify(manifest, null, 2), { mode: 0o600 });
    fs.chmodSync(outDb, 0o600);
    fs.renameSync(tmp, dest); // a snapshot is visible only once complete
    log('snapshot ' + name + ': ' + JSON.stringify(manifest.counts) + ', tracks ' + (copied + linked) + ' (' + linked + ' linked)');
  } catch (e) {
    fs.rmSync(tmp, { recursive: true, force: true });
    throw e;
  }

  // 3. rotation: drop snapshots older than keepDays, but never the newest one
  const cutoff = now.getTime() - keepDays * 86400000;
  const all = listSnapshots(backupDir);
  const removed = [];
  for (const s of all.slice(0, -1)) {
    const m = /^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})$/.exec(s);
    const t = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
    if (t < cutoff) { fs.rmSync(path.join(backupDir, s), { recursive: true, force: true }); removed.push(s); }
  }
  if (removed.length) log('removed ' + removed.length + ' old snapshot(s)');
  return { name, dest, removed };
}

if (require.main === module) {
  const config = require('../src/config');
  const backupDir = path.resolve(process.env.BACKUP_DIR || path.join(config.dataDir, '..', 'mixdeck-backups'));
  if (backupDir.startsWith(config.dataDir + path.sep) || backupDir === config.dataDir) {
    console.error('BACKUP_DIR must not be inside DATA_DIR (a disk failure would take both).'); process.exit(2);
  }
  try {
    const r = backup({ dataDir: config.dataDir, backupDir, keepDays: Number(process.env.BACKUP_KEEP_DAYS) || 14, log: (m) => console.log('[backup] ' + m) });
    console.log('[backup] ok -> ' + r.dest);
  } catch (e) { console.error('[backup] FAILED: ' + e.message); process.exit(1); }
}

module.exports = { backup, listSnapshots };
