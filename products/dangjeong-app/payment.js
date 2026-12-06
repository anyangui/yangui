// 단정 결제 모듈 — 지금은 체험단 전용 (결제 없음). 토스 결제는 유료 오픈 때 연결.
(() => {
  let toast = () => {};
  const JOB_KEY = 'dangjeong.trialJob';

  // 업로드 전에 긴 변 1536px JPEG로 줄여 서버·AI 전송량을 줄임
  async function toJpegBase64(file) {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1536 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  async function api(url, opts) {
    let r;
    try { r = await fetch(url, opts); }
    catch { throw new Error('서버에 연결하지 못했어요. 노트북의 서버 창이 켜져 있는지 확인해 주세요.'); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || '서버와 연결하지 못했어요.'), { code: j.code });
    return j;
  }

  window.Payment = {
    setToast(fn) { toast = fn; },
    init() { return api('/api/payment/config'); },

    // 새로고침해도 진행 중이던 체험 작업으로 돌아옴
    async handleReturn({ onPaid }) {
      let id; try { id = sessionStorage.getItem(JOB_KEY); } catch {}
      if (!id) return false;
      try { onPaid(await api(`/api/jobs/${id}`)); return true; }
      catch { try { sessionStorage.removeItem(JOB_KEY); } catch {} return false; }
    },

    async checkout() { throw new Error('지금은 무료 체험단만 받고 있어요. 체험단 링크로 들어와 주세요.'); },
    async retry() { throw new Error('지금은 무료 체험단만 받고 있어요.'); },

    async startTrial({ file, outfit, background, memo, consent }) {
      const image = await toJpegBase64(file);
      const info = await api('/api/trial', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, outfit, background, memo, consent }),
      });
      try { sessionStorage.setItem(JOB_KEY, info.jobId); } catch {}
      return info;
    },
  };
})();
