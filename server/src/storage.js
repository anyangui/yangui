'use strict';
const fs = require('fs');
const path = require('path');
const config = require('./config');
const { newId } = require('./http-util');

// Everything a user uploads or the server generates lives under data/files/<userId>/<fileId>
// and carries a hard expiry (config.maxRetentionMs, 24 h by default) — the user can only shorten it.
function createStorage(db) {
  const q = {
    insert: db.prepare('INSERT INTO files (id, user_id, job_id, kind, name, path, size, created_at, expires_at, delete_on_download) VALUES (?,?,?,?,?,?,?,?,?,?)'),
    byId: db.prepare('SELECT * FROM files WHERE id = ?'),
    byUser: db.prepare('SELECT * FROM files WHERE user_id = ? ORDER BY created_at DESC'),
    byJob: db.prepare('SELECT * FROM files WHERE job_id = ? ORDER BY name'),
    expired: db.prepare('SELECT * FROM files WHERE expires_at < ?'),
    del: db.prepare('DELETE FROM files WHERE id = ?'),
    markDownloaded: db.prepare('UPDATE files SET downloaded_at = ? WHERE id = ?'),
    audit: db.prepare('INSERT INTO audit (user_id, action, detail, created_at, ip) VALUES (?,?,?,?,?)'),
    sizeSum: db.prepare('SELECT COALESCE(SUM(size),0) AS bytes, COUNT(*) AS n FROM files'),
  };

  function audit(userId, action, detail, ip) {
    q.audit.run(userId == null ? null : userId, action, detail || '', Date.now(), ip || '');
  }

  function userDir(userId) { return path.join(config.dataDir, 'files', String(userId)); }

  function newFilePath(userId) {
    const id = newId(12);
    const dir = userDir(userId);
    fs.mkdirSync(dir, { recursive: true });
    return { id, abs: path.join(dir, id) };
  }

  function register({ id, userId, jobId, kind, name, abs, size, deleteOnDownload }) {
    const now = Date.now();
    q.insert.run(id, userId, jobId || null, kind, String(name).slice(0, 200), abs, size, now, now + config.maxRetentionMs, deleteOnDownload ? 1 : 0);
    return q.byId.get(id);
  }

  function removeRow(row, reason, ip) {
    try { fs.unlinkSync(row.path); } catch (e) { /* already gone */ }
    q.del.run(row.id);
    audit(row.user_id, reason, row.kind + ':' + row.name + ' (' + row.size + ' bytes)', ip);
  }

  return {
    audit, userDir, newFilePath, register, removeRow,
    get: (id) => q.byId.get(id),
    listForUser: (userId) => q.byUser.all(userId),
    listForJob: (jobId) => q.byJob.all(jobId),
    markDownloaded: (id) => q.markDownloaded.run(Date.now(), id),
    totals: () => q.sizeSum.get(),
    purgeExpired() {
      const rows = q.expired.all(Date.now());
      rows.forEach((r) => removeRow(r, 'expired_deleted'));
      return rows.length;
    },
    removeUserFiles(userId, reason, ip) {
      const rows = q.byUser.all(userId);
      rows.forEach((r) => removeRow(r, reason, ip));
      try { fs.rmSync(userDir(userId), { recursive: true, force: true }); } catch (e) { /* ignore */ }
      return rows.length;
    },
  };
}

module.exports = { createStorage };
