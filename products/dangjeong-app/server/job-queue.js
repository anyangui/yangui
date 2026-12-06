// 단정 앱 — 메모리 보호 작업 큐
// 결제가 끝난 생성 작업을 한 번에 1건씩 처리한다. (4GB 서버에서 동시 요청 시 종료되던 문제 대응)
//
// 규칙
// 1. 대기 인원 제한은 결제 "전"에 canAccept()로 확인한다. 결제된 작업은 절대 거절하지 않는다.
// 2. 작업 1건 안에서도 3장은 순서대로 만든다. (Promise.all 금지: 이미지가 메모리에 동시에 올라감)
// 3. 시간 초과 시 AbortSignal로 진행 중인 API 호출을 중단하고 onFail(환불 등)을 부른다.
//
// server.js 연결 예시는 ../README.md "서버 큐 연결" 참고.

function createJobQueue({
  maxPending = Number(process.env.MAX_QUEUE || 10),
  timeoutMs = Number(process.env.JOB_TIMEOUT_MS || 180000),
  emit = () => {},          // (jobId, event, data) => void   SSE로 화면에 신호 보내기
  onFail = async () => {},  // (jobId, error, { timedOut }) => Promise   결제 취소 등
  log = console,
} = {}) {
  const waiting = [];
  let runningJobId = null;

  const pendingCount = () => waiting.length + (runningJobId ? 1 : 0);
  const canAccept = () => pendingCount() < maxPending;
  const ahead = (jobId) => waiting.findIndex((j) => j.jobId === jobId) + 1; // 0 = 처리 중이거나 대기 없음
  const status = () => ({ waiting: waiting.length, running: runningJobId, maxPending });

  function broadcast() {
    waiting.forEach((j, i) => emit(j.jobId, 'queue', { ahead: i + 1 }));
  }

  // 결제 승인 직후 호출. 끝나면 resolve되는 Promise를 돌려준다(테스트·로그용, 기다릴 필요 없음).
  function enqueue(jobId, run) {
    return new Promise((resolve) => {
      waiting.push({ jobId, run, resolve });
      broadcast();
      drain();
    });
  }

  async function drain() {
    if (runningJobId) return;
    const job = waiting.shift();
    if (!job) return;
    runningJobId = job.jobId;
    broadcast();

    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), timeoutMs);
    let ok = false;
    try {
      await job.run(ac.signal);
      if (ac.signal.aborted) throw new Error('JOB_TIMEOUT'); // signal을 무시한 작업도 실패 처리
      ok = true;
    } catch (err) {
      const timedOut = ac.signal.aborted;
      log.error?.('[job-queue] 실패', job.jobId, timedOut ? 'timeout' : err);
      emit(job.jobId, 'fail', {
        message: timedOut
          ? '처리 시간이 초과됐어요. 결제는 자동 취소돼요.'
          : '보정에 실패했어요. 결제는 자동 취소돼요.',
      });
      try { await onFail(job.jobId, err, { timedOut }); }
      catch (e) { log.error?.('[job-queue] 환불 처리 실패', job.jobId, e); }
    } finally {
      clearTimeout(timer);
      runningJobId = null;
      job.resolve(ok);
      setImmediate(drain); // 다음 작업 전에 GC가 돌 틈을 준다
    }
  }

  return { enqueue, canAccept, ahead, pendingCount, status };
}

module.exports = { createJobQueue };
