'use strict';
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const config = require('./config');

function openDb() {
  fs.mkdirSync(config.dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(config.dataDir, 'mixdeck.sqlite'));
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL DEFAULT '',
      pass_hash TEXT NOT NULL,
      pass_salt TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at INTEGER NOT NULL,
      last_login_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      ip TEXT,
      ua TEXT
    );
    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL,
      progress REAL NOT NULL DEFAULT 0,
      error TEXT,
      retention TEXT NOT NULL,
      engine TEXT,
      input_name TEXT,
      created_at INTEGER NOT NULL,
      started_at INTEGER,
      finished_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS files (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      job_id TEXT REFERENCES jobs(id) ON DELETE SET NULL,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      path TEXT NOT NULL,
      size INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      delete_on_download INTEGER NOT NULL DEFAULT 0,
      downloaded_at INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_files_user ON files(user_id);
    CREATE INDEX IF NOT EXISTS idx_files_expires ON files(expires_at);
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      email TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at INTEGER NOT NULL,
      ip TEXT
    );
    CREATE TABLE IF NOT EXISTS email_tokens (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id, kind);
    CREATE TABLE IF NOT EXISTS tracks (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      artist TEXT NOT NULL,
      genre TEXT NOT NULL,
      mood TEXT NOT NULL DEFAULT '',
      vocal TEXT NOT NULL,
      lyrics TEXT NOT NULL,
      composition TEXT NOT NULL,
      tool TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      plan TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'published',
      path TEXT NOT NULL,
      mime TEXT NOT NULL,
      size INTEGER NOT NULL,
      duration REAL,
      created_at INTEGER NOT NULL,
      rights_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_tracks_user ON tracks(user_id);
    CREATE INDEX IF NOT EXISTS idx_tracks_status ON tracks(status, created_at);
    CREATE TABLE IF NOT EXISTS track_plays (
      track_id TEXT NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
      viewer TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      weight REAL NOT NULL DEFAULT 1,
      ip_hash TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_plays ON track_plays(track_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_plays_viewer ON track_plays(track_id, viewer, created_at);
    CREATE TABLE IF NOT EXISTS track_likes (
      track_id TEXT NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (track_id, user_id)
    );
    CREATE TABLE IF NOT EXISTS track_reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      track_id TEXT NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
      reporter TEXT NOT NULL,
      reason TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at INTEGER NOT NULL,
      UNIQUE (track_id, reporter)
    );
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS notices (
      id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '', level TEXT NOT NULL DEFAULT 'info',
      active INTEGER NOT NULL DEFAULT 1, ends_at INTEGER, created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS admin_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT, admin_id INTEGER NOT NULL, admin_email TEXT NOT NULL,
      action TEXT NOT NULL, target TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS usage_daily (
      day TEXT NOT NULL,
      metric TEXT NOT NULL,
      value INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (day, metric)
    );
    CREATE TABLE IF NOT EXISTS assistant_daily (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      day TEXT NOT NULL,
      n INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, day)
    );
    -- proof that a deletion happened (user-requested, expiry, or after-download)
    CREATE TABLE IF NOT EXISTS audit (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      action TEXT NOT NULL,
      detail TEXT,
      created_at INTEGER NOT NULL,
      ip TEXT
    );
  `);
  // additive migrations for databases created by earlier versions
  const cols = db.prepare('PRAGMA table_info(users)').all().map((c) => c.name);
  if (!cols.includes('email_verified_at')) db.exec('ALTER TABLE users ADD COLUMN email_verified_at INTEGER');
  if (!cols.includes('blocked_at')) db.exec('ALTER TABLE users ADD COLUMN blocked_at INTEGER');
  const addCols = (table, defs) => {
    const have = db.prepare('PRAGMA table_info(' + table + ')').all().map((c) => c.name);
    for (const [name, type] of Object.entries(defs)) if (!have.includes(name)) db.exec('ALTER TABLE ' + table + ' ADD COLUMN ' + name + ' ' + type);
  };
  addCols('users', { admin_note: 'TEXT', block_reason: 'TEXT', jobs_per_day: 'INTEGER' });
  addCols('inquiries', { admin_note: 'TEXT', reply: 'TEXT', replied_at: 'INTEGER' });
  addCols('tracks', { featured_at: 'INTEGER', hide_reason: 'TEXT' });
  const pcols = db.prepare('PRAGMA table_info(track_plays)').all().map((c) => c.name);
  if (!pcols.includes('weight')) db.exec('ALTER TABLE track_plays ADD COLUMN weight REAL NOT NULL DEFAULT 1');
  if (!pcols.includes('ip_hash')) db.exec("ALTER TABLE track_plays ADD COLUMN ip_hash TEXT NOT NULL DEFAULT ''");
  const tcols = db.prepare('PRAGMA table_info(tracks)').all().map((c) => c.name);
  if (!tcols.includes('country')) db.exec("ALTER TABLE tracks ADD COLUMN country TEXT NOT NULL DEFAULT ''");
  return db;
}

module.exports = { openDb };
