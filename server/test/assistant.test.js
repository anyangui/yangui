'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

// A stand-in for the Anthropic Messages API: records every request and answers from a queue.
const calls = [];
const queue = [];
const mock = http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => { body += c; });
  req.on('end', () => {
    calls.push({ url: req.url, headers: req.headers, body: body ? JSON.parse(body) : null });
    const next = queue.shift() || { status: 200, json: reply({ reply: '기본 응답', actions: [] }) };
    res.writeHead(next.status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(next.json));
  });
});
function reply(obj, over = {}) {
  return { id: 'msg_test', type: 'message', role: 'assistant', model: 'claude-opus-5-6', content: [{ type: 'text', text: JSON.stringify(obj) }], stop_reason: 'end_turn', stop_sequence: null,
    usage: { input_tokens: 400, output_tokens: 120, cache_creation_input_tokens: 0, cache_read_input_tokens: 1500, ...(over.usage || {}) }, ...over };
}
const apiError = (status, message, type = 'invalid_request_error') => ({ status, json: { type: 'error', error: { type, message } } });

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mixdeck-ai-'));
process.env.DATA_DIR = dataDir;
process.env.MIXDECK_SEPARATOR = 'stub';
process.env.ADMIN_EMAILS = 'admin@example.com';
process.env.NODE_ENV = 'test';
process.env.SIGNUPS_PER_HOUR = '1000';
process.env.MAIL_TRANSPORT = 'memory';
process.env.ANTHROPIC_API_KEY = 'sk-ant-test-key';
process.env.ASSISTANT_PER_DAY = '4';
process.env.COST_PER_MTOK_INPUT_KRW = '1000';
process.env.COST_PER_MTOK_OUTPUT_KRW = '5000';
let app, base;
test.before(async () => {
  await new Promise((r) => mock.listen(0, '127.0.0.1', r));
  process.env.ANTHROPIC_BASE_URL = 'http://127.0.0.1:' + mock.address().port;
  const { createApp } = require('../src/index.js');
  app = createApp();
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + app.server.address().port;
});
test.after(() => { app.close(); mock.close(); fs.rmSync(dataDir, { recursive: true, force: true }); });

function client() {
  let cookie = '';
  return async (method, p, json) => {
    const h = { 'X-MixDeck': '1' }; if (cookie) h.Cookie = cookie;
    let body; if (json !== undefined) { h['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
    const res = await fetch(base + p, { method, headers: h, body });
    (res.headers.getSetCookie ? res.headers.getSetCookie() : []).forEach((c) => { cookie = /Max-Age=0/.test(c) ? '' : c.split(';')[0]; });
    let data = {}; try { data = await res.json(); } catch (e) { /* none */ }
    return { status: res.status, data };
  };
}
const mk = async (email) => { const c = client(); assert.equal((await c('POST', '/api/auth/signup', { email, password: 'password123', name: 'n', agree: true })).status, 201); return c; };
const STATE = {
  tracks: [
    { id: 'leadVocal', name: 'Lead Vocal', hasAudio: true, vocal: true, volumeDb: 0, pan: 0, mute: false, solo: false, eqLowDb: 0, eqMidDb: 0, eqHighDb: 0, humanize: 65 },
    { id: 'drums', name: 'Drums', hasAudio: true, vocal: false, volumeDb: -2, pan: 0, mute: false, solo: false, eqLowDb: 0, eqMidDb: 0, eqHighDb: 0, humanize: 0 },
    { id: 'bass', name: 'Bass', hasAudio: false, vocal: false, volumeDb: 0, pan: 0, mute: false, solo: false, eqLowDb: 0, eqMidDb: 0, eqHighDb: 0, humanize: 0 },
  ],
  master: { comp: 30, drive: 20, width: 50, limit: 40, volumeDb: 0, loudnessPreset: 'streaming' },
  report: { lufsBefore: -14.2, lufsAfter: -9.2, targetLufs: -9, truePeakAfter: -1.2, stale: false },
  selectedTrackId: 'leadVocal',
};
const ask = (c, message, extra = {}) => c('POST', '/api/assistant', { message, state: STATE, history: [], ...extra });

test('health reports the assistant; login is required; a missing key is an honest 503 (checked separately below)', async () => {
  const anon = client();
  const h = await (await fetch(base + '/api/health')).json();
  assert.equal(h.assistant.available, true);
  assert.equal(h.assistant.model, 'claude-opus-5-6');
  assert.equal((await ask(anon, '보컬 키워줘')).status, 401);
});

test('request shape: key header, static cached system prompt, structured output, refusal fallback, mixer state after the cache breakpoint', async () => {
  const u = await mk('a1@example.com');
  calls.length = 0;
  queue.push({ status: 200, json: reply({ reply: '보컬을 2dB 올렸어요.', actions: [{ target: 'leadVocal', param: 'volume_db', value: 2, preset: 'none' }] }) });
  const r = await ask(u, '보컬 좀 키워줘', { history: [{ role: 'assistant', text: '안녕하세요' }, { role: 'user', text: '반가워요' }, { role: 'assistant', text: '무엇을 도와드릴까요?' }] });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.equal(r.data.reply, '보컬을 2dB 올렸어요.');
  assert.deepEqual(r.data.actions, [{ target: 'leadVocal', param: 'volume_db', value: 2, preset: 'none' }]);

  assert.equal(calls.length, 1);
  const c = calls[0];
  assert.match(c.url, /^\/v1\/messages/);
  assert.ok([c.headers['x-api-key'], String(c.headers.authorization || '').replace(/^Bearer /, '')].includes('sk-ant-test-key'), 'the SDK sends the configured key (header style depends on the SDK version)');
  assert.ok(c.headers['anthropic-version']);
  assert.match(c.headers['anthropic-beta'] || '', /server-side-fallback-2026-07-01/);
  const b = c.body;
  assert.equal(b.model, 'claude-opus-5-6');
  assert.equal(b.fallbacks, 'default');
  assert.equal(b.output_config.effort, 'low');
  assert.equal(b.output_config.format.type, 'json_schema');
  assert.equal(b.system[0].cache_control.type, 'ephemeral');
  assert.doesNotMatch(b.system[0].text, /leadVocal|-14\.2/, 'the cached prompt holds no per-request data');
  assert.equal(b.temperature, undefined); assert.equal(b.thinking, undefined, 'no thinking/sampling params that newer models reject');
  assert.equal(b.messages[0].role, 'user', 'history was trimmed to start with a user turn');
  const last = b.messages[b.messages.length - 1];
  assert.equal(last.role, 'user');
  assert.match(last.content, /<mixer_state>.*"leadVocal".*<\/mixer_state>/s);
  assert.match(last.content, /보컬 좀 키워줘/);
  b.messages.forEach((m, i) => { if (i) assert.notEqual(m.role, b.messages[i - 1].role, 'roles alternate'); });
});

test('proposed actions are validated: unknown/empty tracks dropped, values clamped, duplicates collapsed, bad params ignored', async () => {
  const u = await mk('a2@example.com');
  queue.push({ status: 200, json: reply({ reply: '여러 개 바꿨어요.', actions: [
    { target: 'leadVocal', param: 'volume_db', value: 99, preset: 'none' },        // clamp to +12
    { target: 'leadVocal', param: 'eq_high_db', value: -50, preset: 'none' },      // clamp to -9
    { target: 'bass', param: 'volume_db', value: 3, preset: 'none' },              // track has no audio
    { target: 'ghost', param: 'volume_db', value: 3, preset: 'none' },             // unknown track
    { target: 'drums', param: 'delete_everything', value: 1, preset: 'none' },     // unknown param
    { target: 'drums', param: 'mute', value: 0.7, preset: 'none' },                // boolean-ish -> 1
    { target: 'drums', param: 'mute', value: 0, preset: 'none' },                  // duplicate, last wins
    { target: 'master', param: 'width', value: 500, preset: 'none' },              // clamp to 100
    { target: 'master', param: 'loudness_preset', value: 0, preset: 'loud' },
    { target: 'master', param: 'loudness_preset', value: 0, preset: 'nonsense' },  // invalid preset dropped (loud stays)
    { target: 'leadVocal', param: 'pan', value: 'left', preset: 'none' },          // not a number
  ] }) });
  const r = await ask(u, '이것저것 바꿔줘');
  assert.equal(r.status, 200);
  const byKey = Object.fromEntries(r.data.actions.map((a) => [a.target + ':' + a.param, a]));
  assert.equal(byKey['leadVocal:volume_db'].value, 12);
  assert.equal(byKey['leadVocal:eq_high_db'].value, -9);
  assert.equal(byKey['drums:mute'].value, 0);
  assert.equal(byKey['master:width'].value, 100);
  assert.equal(byKey['master:loudness_preset'].preset, 'loud');
  assert.equal(r.data.actions.length, 5);
});

test('refusal, truncated or malformed answers never produce actions; API errors map to clean messages without leaking details', async () => {
  const u = await mk('a3@example.com');
  queue.push({ status: 200, json: reply({}, { stop_reason: 'refusal', content: [] }) });
  let r = await ask(u, '아무거나');
  assert.equal(r.status, 200); assert.deepEqual(r.data.actions, []); assert.match(r.data.reply, /도와드리기 어려워요/);

  queue.push({ status: 200, json: reply({}, { stop_reason: 'max_tokens' }) });
  r = await ask(u, '아무거나'); assert.equal(r.status, 502); assert.equal(r.data.error, 'assistant_failed');

  queue.push({ status: 200, json: { ...reply({}), content: [{ type: 'text', text: 'not json at all' }] } });
  r = await ask(u, '아무거나'); assert.equal(r.status, 502);

  queue.push(apiError(401, 'invalid x-api-key sk-ant-secret', 'authentication_error'));
  r = await ask(u, '아무거나');
  assert.equal(r.status, 503); assert.equal(r.data.error, 'assistant_unavailable');
  assert.doesNotMatch(JSON.stringify(r.data), /sk-ant|x-api-key/, 'no upstream detail leaks to the browser');
});

test('a 400 about the fallback beta is retried once without it and remembered', async () => {
  const u = await mk('a4@example.com');
  calls.length = 0;
  queue.push(apiError(400, 'unsupported beta header: server-side-fallback-2026-07-01'));
  queue.push({ status: 200, json: reply({ reply: '네.', actions: [] }) });
  let r = await ask(u, '안녕');
  assert.equal(r.status, 200);
  assert.equal(calls.length, 2);
  assert.ok(calls[0].body.fallbacks); assert.equal(calls[1].body.fallbacks, undefined);
  calls.length = 0; queue.push({ status: 200, json: reply({ reply: '네.', actions: [] }) });
  r = await ask(u, '또 안녕'); assert.equal(r.status, 200);
  assert.equal(calls[0].body.fallbacks, undefined, 'later calls skip the unsupported beta');
});

test('input limits: oversized message/history/state are trimmed; empty message and per-day cap are refused; usage and cost are recorded', async () => {
  const u = await mk('a5@example.com');
  calls.length = 0;
  queue.push({ status: 200, json: reply({ reply: 'ok', actions: [] }) });
  const huge = 'x'.repeat(1400); // stays under the 64 KB request-body limit; the server still trims it
  await ask(u, huge, { history: Array.from({ length: 30 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', text: huge })), state: { ...STATE, tracks: STATE.tracks.map((t) => ({ ...t, name: 'n'.repeat(500) })) } });
  const body = calls[0].body;
  assert.ok(body.messages.length <= 8);
  assert.ok(JSON.stringify(body.messages).length < 9000, 'whole prompt stays small');
  assert.equal((await ask(u, '   ')).status, 400);
  // daily cap (ASSISTANT_PER_DAY=4): this user has used 1 real call + 0 empty; spend the rest
  for (let i = 0; i < 3; i++) { queue.push({ status: 200, json: reply({ reply: 'ok', actions: [] }) }); assert.equal((await ask(u, '질문 ' + i)).status, 200, 'call ' + i); }
  const over = await ask(u, '하나 더');
  assert.equal(over.status, 429); assert.equal(over.data.error, 'daily_limit');

  const admin = await mk('admin@example.com');
  const m = (await admin('GET', '/api/admin/usage')).data.usage;
  assert.ok(m.totals.assistantCalls >= 4);
  assert.ok(m.totals.assistantInTokens > 0 && m.totals.assistantOutTokens > 0 && m.totals.assistantCacheReadTokens > 0);
  assert.ok(m.estimate.assistant > 0, 'token cost estimate shows up when unit prices are set');
  assert.equal(m.estimate.separation, 0, 'token prices must never leak into the stem-separation cost line');
});
