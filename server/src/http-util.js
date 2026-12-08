'use strict';
const crypto = require('crypto');

class HttpError extends Error {
  constructor(status, code, message) { super(message || code); this.status = status; this.code = code; }
}

function clientIp(req, trustProxy) {
  if (trustProxy) {
    const xf = req.headers['x-forwarded-for'];
    if (xf) return String(xf).split(',')[0].trim();
  }
  return req.socket.remoteAddress || '';
}

function sendJson(res, status, body, headers) {
  const data = Buffer.from(JSON.stringify(body));
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': data.length,
    'Cache-Control': 'no-store',
  }, headers || {}));
  res.end(data);
}

function readJson(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(new HttpError(413, 'too_large', '요청이 너무 커요.')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch (e) { reject(new HttpError(400, 'bad_json', '요청 형식이 올바르지 않아요.')); }
    });
    req.on('error', reject);
  });
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(';').forEach((part) => {
    const i = part.indexOf('=');
    if (i < 0) return;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

function cookieHeader(name, value, { maxAgeSec, secure, clear } = {}) {
  const parts = [name + '=' + encodeURIComponent(value), 'Path=/', 'HttpOnly', 'SameSite=Lax'];
  if (secure) parts.push('Secure');
  if (clear) parts.push('Max-Age=0', 'Expires=Thu, 01 Jan 1970 00:00:00 GMT');
  else if (maxAgeSec) parts.push('Max-Age=' + Math.floor(maxAgeSec));
  return parts.join('; ');
}

// in-memory sliding-window limiter; fine for a single process, swap for Redis if scaled out
const buckets = new Map();
function rateLimit(key, max, windowMs) {
  const now = Date.now();
  const arr = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) {
    buckets.set(key, arr);
    throw new HttpError(429, 'rate_limited', '요청이 너무 많아요. 잠시 후 다시 시도해주세요.');
  }
  arr.push(now);
  buckets.set(key, arr);
}
setInterval(() => {
  const now = Date.now();
  for (const [k, arr] of buckets) if (!arr.length || now - arr[arr.length - 1] > 3600 * 1000) buckets.delete(k);
}, 600 * 1000).unref();

// State-changing requests must carry a custom header (a cross-site form can't set one) and,
// when the browser sends Origin, it has to match the host that served the page.
function csrfGuard(req) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return;
  if (req.headers['x-mixdeck'] !== '1') throw new HttpError(403, 'csrf', '잘못된 요청이에요.');
  const origin = req.headers.origin;
  if (origin) {
    let host = '';
    try { host = new URL(origin).host; } catch (e) { /* fall through */ }
    if (host !== req.headers.host) throw new HttpError(403, 'csrf', '잘못된 요청이에요.');
  }
}

const newId = (bytes = 12) => crypto.randomBytes(bytes).toString('hex');
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

module.exports = { HttpError, clientIp, sendJson, readJson, parseCookies, cookieHeader, rateLimit, csrfGuard, newId, sha256 };
