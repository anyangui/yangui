// 실행: node --test products/dangjeong-app/server/job-queue.test.js
const test = require('node:test');
const assert = require('node:assert');
const { createJobQueue } = require('./job-queue');

const quiet = { error() {} };
const sleep = (ms, signal) => new Promise((res, rej) => {
  const t = setTimeout(res, ms);
  signal?.addEventListener('abort', () => { clearTimeout(t); rej(new Error('aborted')); });
});

test('동시에 5건이 들어와도 한 번에 1건씩, 들어온 순서대로 처리한다', async () => {
  const q = createJobQueue({ log: quiet });
  let active = 0, maxActive = 0;
  const order = [];
  const runs = [1, 2, 3, 4, 5].map((n) => q.enqueue(`job${n}`, async () => {
    active++; maxActive = Math.max(maxActive, active);
    await sleep(20);
    order.push(n);
    active--;
  }));
  assert.deepStrictEqual(await Promise.all(runs), [true, true, true, true, true]);
  assert.strictEqual(maxActive, 1);
  assert.deepStrictEqual(order, [1, 2, 3, 4, 5]);
});

test('대기 순번을 queue 신호로 보낸다', async () => {
  const events = [];
  const q = createJobQueue({ log: quiet, emit: (id, ev, d) => events.push([id, ev, d]) });
  const a = q.enqueue('a', () => sleep(20));
  const b = q.enqueue('b', () => sleep(1));
  const c = q.enqueue('c', () => sleep(1));
  assert.strictEqual(q.ahead('c'), 2);
  assert.ok(events.some(([id, ev, d]) => id === 'c' && ev === 'queue' && d.ahead === 2));
  await Promise.all([a, b, c]);
  assert.strictEqual(q.pendingCount(), 0);
});

test('대기 인원이 상한에 닿으면 canAccept가 false (결제 전 차단용)', async () => {
  const q = createJobQueue({ log: quiet, maxPending: 2 });
  assert.strictEqual(q.canAccept(), true);
  const a = q.enqueue('a', () => sleep(10));
  const b = q.enqueue('b', () => sleep(10));
  assert.strictEqual(q.canAccept(), false);
  await Promise.all([a, b]);
  assert.strictEqual(q.canAccept(), true);
});

test('시간 초과 시 작업을 중단하고 fail 신호와 환불(onFail)을 부른 뒤 다음 작업을 진행한다', async () => {
  const events = [], refunds = [];
  const q = createJobQueue({
    log: quiet, timeoutMs: 30,
    emit: (id, ev) => events.push([id, ev]),
    onFail: async (id, err, { timedOut }) => refunds.push([id, timedOut]),
  });
  const slow = q.enqueue('slow', (signal) => sleep(1000, signal));
  const next = q.enqueue('next', () => sleep(1));
  assert.strictEqual(await slow, false);
  assert.strictEqual(await next, true);
  assert.deepStrictEqual(refunds, [['slow', true]]);
  assert.ok(events.some(([id, ev]) => id === 'slow' && ev === 'fail'));
});

test('작업 오류 시 환불을 부르고, 환불이 실패해도 큐는 멈추지 않는다', async () => {
  const q = createJobQueue({ log: quiet, onFail: async () => { throw new Error('refund down'); } });
  const bad = q.enqueue('bad', async () => { throw new Error('API 500'); });
  const good = q.enqueue('good', () => sleep(1));
  assert.strictEqual(await bad, false);
  assert.strictEqual(await good, true);
});
