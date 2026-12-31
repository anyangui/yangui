'use strict';
const config = require('./config');

// Daily counters for the admin cost dashboard. Only aggregate numbers are stored (no user ids, no file names).
//   stream_bytes / stream_requests   chart audio sent to listeners
//   download_bytes                   stems / files downloaded from the account page
//   upload_bytes                     bytes received from users
//   mails_sent                       successful transactional mails
// Separation compute time comes from the jobs table (finished_at - started_at), so it needs no counter.
const GB = 1024 ** 3;

function dayKey(ms = Date.now()) { return new Date(ms + config.tzOffsetHours * 3600 * 1000).toISOString().slice(0, 10); }
function monthKey(ms = Date.now()) { return dayKey(ms).slice(0, 7); }
function monthRangeMs(ym) {
  const [y, m] = ym.split('-').map(Number);
  const off = config.tzOffsetHours * 3600 * 1000;
  return [Date.UTC(y, m - 1, 1) - off, Date.UTC(y, m, 1) - off];
}

function createUsage(db) {
  const q = {
    add: db.prepare('INSERT INTO usage_daily (day, metric, value) VALUES (?,?,?) ON CONFLICT(day, metric) DO UPDATE SET value = value + excluded.value'),
    range: db.prepare('SELECT day, metric, value FROM usage_daily WHERE day >= ? AND day <= ? ORDER BY day'),
    sepSeconds: db.prepare("SELECT COALESCE(SUM(finished_at - started_at), 0) / 1000.0 AS s, COUNT(*) AS n FROM jobs WHERE status = 'done' AND finished_at >= ? AND finished_at < ?"),
    sepFailed: db.prepare("SELECT COUNT(*) AS n FROM jobs WHERE status = 'failed' AND finished_at >= ? AND finished_at < ?"),
    filesSize: db.prepare('SELECT COALESCE(SUM(size),0) AS bytes, COUNT(*) AS n FROM files'),
    tracksSize: db.prepare("SELECT COALESCE(SUM(size),0) AS bytes, COUNT(*) AS n FROM tracks WHERE status != 'removed'"),
    users: db.prepare('SELECT COUNT(*) AS n FROM users'),
    newUsers: db.prepare('SELECT COUNT(*) AS n FROM users WHERE created_at >= ? AND created_at < ?'),
  };

  function add(metric, value) {
    const v = Math.round(Number(value));
    if (!(v > 0)) return;
    try { q.add.run(dayKey(), metric, v); } catch (e) { console.error('usage add failed:', e.message); }
  }

  function month(ym = monthKey()) {
    const [from, to] = monthRangeMs(ym);
    const rows = q.range.all(ym + '-01', ym + '-31');
    const totals = {};
    rows.forEach((r) => { totals[r.metric] = (totals[r.metric] || 0) + r.value; });
    const sep = q.sepSeconds.get(from, to);
    const files = q.filesSize.get(), tracks = q.tracksSize.get();
    const transferBytes = (totals.stream_bytes || 0) + (totals.download_bytes || 0);
    const storageBytes = files.bytes + tracks.bytes;
    const cost = {
      fixed: config.fixedMonthlyKrw,
      transfer: Math.round(transferBytes / GB * config.costPerGbTransferKrw),
      storage: Math.round(storageBytes / GB * config.costPerGbStorageMonthKrw),
      separation: Math.round(sep.s / 60 * config.costPerSepMinuteKrw),
      assistant: Math.round(((totals.assistant_in_tokens || 0) / 1e6 * config.costPerMtokInKrw) + ((totals.assistant_out_tokens || 0) / 1e6 * config.costPerMtokOutKrw)),
    };
    cost.total = cost.fixed + cost.transfer + cost.storage + cost.separation + cost.assistant;
    const budget = config.monthlyBudgetKrw;
    return {
      month: ym,
      totals: {
        streamBytes: totals.stream_bytes || 0, streamRequests: totals.stream_requests || 0,
        downloadBytes: totals.download_bytes || 0, uploadBytes: totals.upload_bytes || 0, mailsSent: totals.mails_sent || 0,
        separationsDone: sep.n, separationsFailed: q.sepFailed.get(from, to).n, separationMinutes: Math.round(sep.s / 6) / 10,
        newUsers: q.newUsers.get(from, to).n,
        assistantCalls: totals.assistant_calls || 0, assistantInTokens: totals.assistant_in_tokens || 0, assistantOutTokens: totals.assistant_out_tokens || 0, assistantCacheReadTokens: totals.assistant_cache_read_tokens || 0,
      },
      now: { users: q.users.get().n, filesBytes: files.bytes, files: files.n, tracksBytes: tracks.bytes, tracks: tracks.n },
      estimate: cost,
      budget: { monthlyKrw: budget, usedPct: budget ? Math.round(cost.total / budget * 1000) / 10 : null, exceeded: !!budget && cost.total >= budget },
      pricesSet: !!(config.fixedMonthlyKrw || config.costPerGbTransferKrw || config.costPerGbStorageMonthKrw || config.costPerSepMinuteKrw || config.costPerMtokInKrw || config.costPerMtokOutKrw),
    };
  }

  function series(days = 30) {
    const out = [];
    const from = dayKey(Date.now() - (days - 1) * 86400000);
    const rows = q.range.all(from, dayKey());
    const byDay = {};
    rows.forEach((r) => { (byDay[r.day] = byDay[r.day] || {})[r.metric] = r.value; });
    for (let i = days - 1; i >= 0; i--) {
      const d = dayKey(Date.now() - i * 86400000), v = byDay[d] || {};
      out.push({ day: d, streamBytes: v.stream_bytes || 0, streamRequests: v.stream_requests || 0, downloadBytes: v.download_bytes || 0, uploadBytes: v.upload_bytes || 0 });
    }
    return out;
  }

  // Only the expensive, optional feature (server-side stem separation) is switched off when the estimated month cost reaches the budget.
  function budgetExceeded() {
    if (!config.monthlyBudgetKrw) return false;
    return month().budget.exceeded;
  }

  return { add, month, series, budgetExceeded, dayKey, monthKey };
}

module.exports = { createUsage, dayKey, monthKey };
