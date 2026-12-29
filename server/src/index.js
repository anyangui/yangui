'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const config = require('./config');
const { openDb } = require('./db');
const { createAuth } = require('./auth');
const { createMailer } = require('./mailer');
const { createUsage } = require('./usage');
const { createStorage } = require('./storage');
const { createJobs } = require('./jobs');
const { createRoutes } = require('./routes');
const { HttpError, sendJson, csrfGuard, clientIp } = require('./http-util');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp',
};
// only flat, whitelisted site files are public — never server/, .git, data/ or dotfiles
const PUBLIC_FILE = /^[a-z0-9_-]+\.(html|css|js|svg|png|ico|txt|webp)$/;

function createApp() {
  const db = openDb();
  const usage = createUsage(db);
  const mailer = createMailer({ onSent: () => usage.add('mails_sent', 1) });
  const auth = createAuth(db, mailer);
  const storage = createStorage(db);
  const jobs = createJobs(db, storage);
  const router = createRoutes({ db, auth, storage, jobs, mailer, usage });

  jobs.recover();
  const housekeeping = () => { try { storage.purgeExpired(); auth.purgeSessions(); } catch (e) { console.error('housekeeping failed', e); } };
  housekeeping();
  const timer = setInterval(housekeeping, 5 * 60 * 1000);
  timer.unref();

  function serveStatic(req, res, pathname) {
    const name = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
    if (!PUBLIC_FILE.test(name)) throw new HttpError(404, 'not_found', 'Not found');
    const file = path.join(config.siteDir, name);
    let stat;
    try { stat = fs.statSync(file); } catch (e) { throw new HttpError(404, 'not_found', 'Not found'); }
    if (!stat.isFile()) throw new HttpError(404, 'not_found', 'Not found');
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(name)] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': name.endsWith('.html') ? 'no-cache' : 'public, max-age=300',
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  }

  const server = http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    try {
      const url = new URL(req.url, 'http://x');
      const pathname = url.pathname;
      if (!pathname.startsWith('/api/')) {
        if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'method', 'Method not allowed');
        return serveStatic(req, res, pathname);
      }
      const hit = router.match(req.method, pathname);
      if (!hit) throw new HttpError(router.hasPath(pathname) ? 405 : 404, 'not_found', '찾을 수 없어요.');
      csrfGuard(req);
      const ctx = { req, res, params: hit.params, ip: clientIp(req, config.trustProxy), user: auth.getUser(req), body: {} };
      if (hit.route.opts.json) ctx.body = await router.readBody(req);
      else if (req.method === 'DELETE' || req.method === 'POST' || req.method === 'PATCH') {
        if (!hit.route.opts.raw) ctx.body = await router.readBody(req);
      }
      const out = await hit.route.handler(ctx);
      if (out && out.handled) return;
      sendJson(res, (out && out.status) || 200, (out && out.body) || {});
    } catch (err) {
      if (res.headersSent) { res.destroy(); return; }
      if (err instanceof HttpError) return sendJson(res, err.status, { error: err.code, message: err.message });
      console.error('unhandled', err);
      sendJson(res, 500, { error: 'server_error', message: '서버에 문제가 생겼어요. 잠시 후 다시 시도해주세요.' });
    }
  });
  server.requestTimeout = 0; // large uploads
  server.headersTimeout = 30000;
  return { server, db, jobs, mailer, close() { clearInterval(timer); server.close(); try { db.close(); } catch (e) { /* closed */ } } };
}

if (require.main === module) {
  const app = createApp();
  app.server.listen(config.port, config.host, () => {
    console.log('MixDeck server listening on http://' + config.host + ':' + config.port + '  (separator: ' + config.separator + ', data: ' + config.dataDir + ')');
    app.jobs.start();
  });
}

module.exports = { createApp };
