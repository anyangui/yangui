#!/usr/bin/env node
'use strict';
// Restore a snapshot made by backup.js into DATA_DIR. Stop the server first.
//   node scripts/restore.js <snapshot-name|latest>            # refuses if DATA_DIR already holds a database
//   node scripts/restore.js latest --force                    # moves the current database/tracks aside first
// Note: accounts and chart tracks deleted after the snapshot come back. Re-apply deletion requests that arrived since
// (the audit table in the restored database lists earlier deletions; newer ones must be redone by hand).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const { listSnapshots } = require('./backup');

function restore({ dataDir, backupDir, snapshot = 'latest', force = false, log = () => {} }) {
  const all = listSnapshots(backupDir);
  const name = snapshot === 'latest' ? all[all.length - 1] : snapshot;
  if (!name || !all.includes(name)) throw new Error('snapshot not found: ' + snapshot + ' (available: ' + (all.join(', ') || 'none') + ')');
  const src = path.join(backupDir, name);
  const manifest = JSON.parse(fs.readFileSync(path.join(src, 'manifest.json'), 'utf8'));
  const dbSrc = path.join(src, 'mixdeck.sqlite');
  const sum = crypto.createHash('sha256').update(fs.readFileSync(dbSrc)).digest('hex');
  if (sum !== manifest.dbSha256) throw new Error('database checksum mismatch — snapshot is damaged');
  const chk = new DatabaseSync(dbSrc);
  try { if (Object.values(chk.prepare('PRAGMA integrity_check').get())[0] !== 'ok') throw new Error('integrity_check failed'); } finally { chk.close(); }

  fs.mkdirSync(dataDir, { recursive: true });
  const dbDest = path.join(dataDir, 'mixdeck.sqlite');
  const tracksDest = path.join(dataDir, 'tracks');
  const exists = fs.existsSync(dbDest) || (fs.existsSync(tracksDest) && fs.readdirSync(tracksDest).length > 0);
  if (exists && !force) throw new Error('DATA_DIR already contains data. Re-run with --force to move it aside first.');
  if (exists) {
    const aside = path.join(dataDir, '.pre-restore-' + Date.now());
    fs.mkdirSync(aside);
    for (const f of ['mixdeck.sqlite', 'mixdeck.sqlite-wal', 'mixdeck.sqlite-shm', 'tracks']) if (fs.existsSync(path.join(dataDir, f))) fs.renameSync(path.join(dataDir, f), path.join(aside, f));
    log('existing data moved to ' + aside);
  }
  fs.copyFileSync(dbSrc, dbDest);
  fs.mkdirSync(tracksDest, { recursive: true });
  let n = 0;
  for (const f of fs.existsSync(path.join(src, 'tracks')) ? fs.readdirSync(path.join(src, 'tracks')) : []) { fs.copyFileSync(path.join(src, 'tracks', f), path.join(tracksDest, f)); n++; }
  log('restored ' + name + ': ' + JSON.stringify(manifest.counts) + ', ' + n + ' track file(s)');
  return { name, manifest, tracks: n };
}

if (require.main === module) {
  const config = require('../src/config');
  const args = process.argv.slice(2);
  const backupDir = path.resolve(process.env.BACKUP_DIR || path.join(config.dataDir, '..', 'mixdeck-backups'));
  try { restore({ dataDir: config.dataDir, backupDir, snapshot: args.find((a) => !a.startsWith('--')) || 'latest', force: args.includes('--force'), log: (m) => console.log('[restore] ' + m) }); }
  catch (e) { console.error('[restore] FAILED: ' + e.message); process.exit(1); }
}

module.exports = { restore };
