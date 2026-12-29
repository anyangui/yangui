'use strict';
const net = require('net');
const tls = require('tls');
const os = require('os');
const config = require('./config');

// Transactional mail with no dependencies. Transports:
//   smtp     real delivery (implicit TLS on 465 or STARTTLS on 587, AUTH PLAIN/LOGIN)
//   webhook  POSTs {from,to,subject,text} as JSON to MAIL_WEBHOOK_URL (adapt to any mail API there)
//   log      dev only: prints the mail (including links) to the console
//   memory   tests: keeps mails in mailer.outbox
//   none     production default until mail is configured: nothing is sent, available() is false

const clean = (s) => String(s == null ? '' : s).replace(/[\r\n]+/g, ' ').trim();
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
const wrap76 = (s) => s.replace(/.{1,76}/g, '$&\r\n').trimEnd();
const addrOnly = (s) => { const m = /<([^>]+)>/.exec(s); return clean(m ? m[1] : s); };

function buildMessage({ from, to, subject, text }) {
  const headers = [
    'From: ' + clean(from),
    'To: ' + clean(to),
    'Subject: =?UTF-8?B?' + b64(clean(subject)) + '?=',
    'Date: ' + new Date().toUTCString(),
    'Message-ID: <' + Date.now().toString(36) + '.' + Math.random().toString(36).slice(2) + '@' + (config.mailFrom.split('@')[1] || 'mixdeck').replace(/[^\w.-]/g, '') + '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
  ];
  return headers.join('\r\n') + '\r\n\r\n' + wrap76(b64(String(text))) + '\r\n';
}

function smtpSend(msg, o) {
  o = Object.assign({ host: config.smtpHost, port: config.smtpPort, secure: config.smtpSecure, user: config.smtpUser, pass: config.smtpPass, plaintext: false }, o || {});
  return new Promise((resolve, reject) => {
    let sock = null, buf = '', waiter = null, settled = false;
    const done = (err) => {
      if (settled) return; settled = true;
      try { sock && sock.destroy(); } catch (e) { /* ignore */ }
      err ? reject(err) : resolve();
    };
    const timer = setTimeout(() => done(new Error('smtp timeout')), 30000);
    timer.unref && timer.unref();
    const onData = (d) => {
      buf += d.toString('utf8');
      for (;;) {
        const lines = buf.split('\r\n');
        // a reply is complete when a line looks like "250 text" (code + space)
        const idx = lines.findIndex((l) => /^\d{3} /.test(l));
        if (idx < 0 || !waiter) return;
        const reply = lines.slice(0, idx + 1);
        buf = lines.slice(idx + 1).join('\r\n');
        const w = waiter; waiter = null;
        w({ code: Number(reply[idx].slice(0, 3)), lines: reply });
      }
    };
    const read = () => new Promise((res) => { waiter = res; onData(''); });
    const write = (line) => sock.write(line + '\r\n');
    const expect = async (codes) => {
      const r = await read();
      if (!codes.includes(r.code)) throw new Error('smtp ' + r.code + ': ' + r.lines.join(' | ').slice(0, 200));
      return r;
    };
    const cmd = async (line, codes) => { write(line); return expect(codes); };
    const attach = (s) => { sock = s; s.on('data', onData); s.on('error', done); s.on('close', () => done(new Error('smtp connection closed'))); };

    (async () => {
      const opts = { host: o.host, port: o.port };
      await new Promise((res, rej) => {
        const s = o.secure ? tls.connect({ ...opts, servername: o.host }, res) : net.connect(opts, res);
        s.once('error', rej); attach(s);
      });
      await expect([220]);
      const helo = 'EHLO ' + (os.hostname().replace(/[^\w.-]/g, '') || 'mixdeck');
      let ehlo = await cmd(helo, [250]);
      if (!o.secure && !o.plaintext) { // plaintext is only reachable from tests, never from config
        if (!ehlo.lines.some((l) => /STARTTLS/i.test(l))) throw new Error('smtp server does not offer STARTTLS');
        await cmd('STARTTLS', [220]);
        const plain = sock; plain.removeAllListeners('data'); plain.removeAllListeners('close'); plain.removeAllListeners('error');
        buf = '';
        await new Promise((res, rej) => { const s = tls.connect({ socket: plain, servername: o.host }, res); s.once('error', rej); attach(s); });
        ehlo = await cmd(helo, [250]);
      }
      if (o.user) {
        const mechs = ehlo.lines.join(' ').toUpperCase();
        if (/AUTH[^\r\n]*PLAIN/.test(mechs)) await cmd('AUTH PLAIN ' + b64('\0' + o.user + '\0' + o.pass), [235]);
        else { await cmd('AUTH LOGIN', [334]); await cmd(b64(o.user), [334]); await cmd(b64(o.pass), [235]); }
      }
      await cmd('MAIL FROM:<' + addrOnly(msg.from) + '>', [250]);
      await cmd('RCPT TO:<' + addrOnly(msg.to) + '>', [250, 251]);
      await cmd('DATA', [354]);
      const body = buildMessage(msg).replace(/\r\n\./g, '\r\n..');
      sock.write(body + '.\r\n');
      await expect([250]);
      try { write('QUIT'); } catch (e) { /* ignore */ }
    })().then(() => { clearTimeout(timer); done(); }, (e) => { clearTimeout(timer); done(e); });
  });
}

function createMailer({ onSent } = {}) {
  const outbox = [];
  const transport = config.mailTransport;
  if (config.production && (transport === 'log' || transport === 'memory')) {
    throw new Error('MAIL_TRANSPORT=' + transport + ' is for development only. Use smtp or webhook in production.');
  }
  const from = config.mailFrom || 'MixDeck AI <no-reply@localhost>';
  const configured = (transport === 'smtp' && config.smtpHost && config.mailFrom)
    || (transport === 'webhook' && config.mailWebhookUrl)
    || transport === 'log' || transport === 'memory';

  return {
    outbox,
    transport,
    available: () => !!configured,
    async send({ to, subject, text }) {
      if (!configured) throw new Error('mail not configured');
      const msg = { from, to: clean(to), subject, text };
      if (transport === 'memory') outbox.push(msg);
      else if (transport === 'log') console.log('[mail:log] to=' + msg.to + ' subject=' + subject + '\n' + text);
      else if (transport === 'webhook') {
        const r = await fetch(config.mailWebhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg), signal: AbortSignal.timeout(10000) });
        if (!r.ok) throw new Error('mail webhook ' + r.status);
      } else await smtpSend(msg);
      if (onSent) onSent();
    },
  };
}

module.exports = { createMailer, buildMessage, smtpSend };
