'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-bak-'));
const dataDir = path.join(root, 'data'), backupDir = path.join(root, 'backups'), restored = path.join(root, 'restored');
process.env.DATA_DIR = dataDir;
const { openDb } = require('../src/db');
const { backup, listSnapshots } = require('../scripts/backup');
const { restore } = require('../scripts/restore');
test.after(() => fs.rmSync(root, { recursive: true, force: true }));

test('backup is a consistent snapshot, excludes the 24h files, hard-links unchanged tracks, rotates and restores', () => {
  const db = openDb();
  db.prepare("INSERT INTO users (email,name,pass_hash,pass_salt,created_at) VALUES ('a@b.co','a','h','s',1)").run();
  fs.mkdirSync(path.join(dataDir, 'tracks'), { recursive: true });
  fs.mkdirSync(path.join(dataDir, 'files', '1'), { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'tracks', 't1'), 'track-one');
  fs.writeFileSync(path.join(dataDir, 'files', '1', 'upload'), 'PRIVATE UPLOAD');

  const t0 = new Date(2026, 0, 1, 3, 0, 0);
  const s1 = backup({ dataDir, backupDir, keepDays: 14, now: t0 });
  assert.ok(!fs.existsSync(path.join(backupDir, s1.name, 'files')), 'ephemeral uploads are never backed up');
  assert.ok(!fs.readdirSync(backupDir).some((n) => n.endsWith('.partial')));
  const m1 = JSON.parse(fs.readFileSync(path.join(backupDir, s1.name, 'manifest.json'), 'utf8'));
  assert.equal(m1.counts.users, 1);
  assert.equal(m1.tracks.copied, 1);

  // live data changes: a new user and a new track, one old track untouched
  db.prepare("INSERT INTO users (email,name,pass_hash,pass_salt,created_at) VALUES ('c@d.co','c','h','s',2)").run();
  fs.writeFileSync(path.join(dataDir, 'tracks', 't2'), 'track-two');
  const s2 = backup({ dataDir, backupDir, keepDays: 14, now: new Date(2026, 0, 2, 3, 0, 0) });
  const m2 = JSON.parse(fs.readFileSync(path.join(backupDir, s2.name, 'manifest.json'), 'utf8'));
  assert.equal(m2.counts.users, 2);
  assert.deepEqual([m2.tracks.copied, m2.tracks.linked], [1, 1]);
  assert.equal(fs.statSync(path.join(backupDir, s1.name, 'tracks', 't1')).ino, fs.statSync(path.join(backupDir, s2.name, 'tracks', 't1')).ino, 'unchanged file is hard-linked');

  // a deleted track vanishes from the next snapshot; old snapshots rotate out
  fs.unlinkSync(path.join(dataDir, 'tracks', 't1'));
  const s3 = backup({ dataDir, backupDir, keepDays: 14, now: new Date(2026, 0, 20, 3, 0, 0) });
  assert.ok(!fs.existsSync(path.join(backupDir, s3.name, 'tracks', 't1')));
  assert.deepEqual(s3.removed.sort(), [s1.name, s2.name].sort());
  assert.deepEqual(listSnapshots(backupDir), [s3.name]);

  // restore refuses to overwrite, then restores into an empty dir and the DB opens with the same rows
  assert.throws(() => restore({ dataDir, backupDir }), /already contains data/);
  restore({ dataDir: restored, backupDir });
  process.env.DATA_DIR = restored;
  const { DatabaseSync } = require('node:sqlite');
  const r = new DatabaseSync(path.join(restored, 'mixdeck.sqlite'));
  assert.equal(r.prepare('SELECT COUNT(*) AS n FROM users').get().n, 2);
  r.close();
  assert.deepEqual(fs.readdirSync(path.join(restored, 'tracks')), ['t2']);

  // a damaged snapshot is detected, not restored
  fs.appendFileSync(path.join(backupDir, s3.name, 'mixdeck.sqlite'), 'x');
  assert.throws(() => restore({ dataDir: path.join(root, 'r2'), backupDir }), /checksum mismatch/);
  db.close();
});
