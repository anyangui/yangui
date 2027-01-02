window.__R=window.__R||(u=>{const m=window.__RMAP||{};return (window.__resources||{})[m[u]]||u;});
/* LandingV3 추가 섹션 — 리브랜딩 시안에서 가져온 신규 콘텐츠 (업종 마키 · 광고 문자 규정 · 핵심 기능 · 이용 방법 · 요금/계산기 · FAQ) */
const LV3X_CSS = `
.lv3x{position:relative;padding:clamp(72px,9vw,120px) 0}
.lv3x .lv3-wrap{max-width:1200px}
.lv3x-head{max-width:720px;margin:0 auto clamp(36px,5vw,56px);text-align:center}
.lv3x-head .lv3-lead{margin:14px auto 0}
.lv3x-tag{display:inline-block;margin-bottom:12px;font-size:.86rem;font-weight:800;color:var(--brand);letter-spacing:-.01em}
.lv3x-soft{background:#F8FAFC}
.lv3x-ind{padding:40px 0 8px;background:#fff;text-align:center}
.lv3x-ind p{font-size:.95rem;font-weight:600;color:var(--muted)}
.lv3x-mq{margin-top:22px;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.lv3x-mq__t{display:flex;gap:14px;width:max-content;animation:lv3xmq 40s linear infinite}
.lv3x-mq:hover .lv3x-mq__t{animation-play-state:paused}
.lv3x-mq__t span{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border-radius:100px;background:#F8FAFC;border:1px solid var(--line);font-size:1rem;font-weight:700;color:var(--body);white-space:nowrap}
.lv3x-mq__t span i{width:6px;height:6px;border-radius:50%;background:var(--brand);opacity:.5}
@keyframes lv3xmq{to{transform:translateX(-50%)}}
.lv3x-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(36px,6vw,80px);align-items:center}
.lv3x-split h2{font-size:clamp(1.9rem,3.2vw,2.9rem);font-weight:800;letter-spacing:-.045em;line-height:1.25;color:var(--text);word-break:keep-all}
.lv3x-split .lv3-lead{margin-top:16px}
.lv3x-checks{list-style:none;margin:28px 0 0;padding:0;display:flex;flex-direction:column;gap:12px}
.lv3x-checks li{display:flex;gap:12px;align-items:flex-start;font-size:1.04rem;font-weight:600;color:var(--text)}
.lv3x-checks li svg{flex:none;width:24px;height:24px;padding:5px;border-radius:50%;background:var(--brand);fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3x-photo{position:relative;aspect-ratio:4/4.2;border-radius:28px;overflow:hidden;background:#eef1f5}
.lv3x-photo image-slot{position:absolute;inset:0}
.lv3x-adcard{position:absolute;left:24px;right:24px;bottom:24px;max-width:320px;background:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 24px 48px -20px rgba(20,30,60,.4)}
.lv3x-adcard__pill{display:inline-block;padding:4px 10px;border-radius:100px;background:#e8eeff;color:#2f4de0;font-size:.76rem;font-weight:800}
.lv3x-adcard p{margin-top:10px;padding:12px;border-radius:12px;background:#F8FAFC;font-size:.9rem;line-height:1.65;color:var(--body)}
.lv3x-adcard mark{background:#e8eeff;color:#2f4de0;font-weight:800;padding:0 4px;border-radius:4px}
.lv3x-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.lv3x-fc{background:#fff;border:1px solid var(--line-2);border-radius:22px;padding:28px 24px;text-align:left;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s,border-color .3s}
.lv3x-fc:hover{transform:translateY(-4px);border-color:#cfd7ea;box-shadow:0 24px 44px -28px rgba(20,30,60,.35)}
.lv3x-fc i{width:46px;height:46px;border-radius:14px;background:#e8eeff;color:var(--brand);display:grid;place-items:center;margin-bottom:20px;transition:background .3s,color .3s}
.lv3x-fc:hover i{background:var(--brand);color:#fff}
.lv3x-fc i svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lv3x-fc h4{font-size:1.14rem;font-weight:800;letter-spacing:-.03em;color:var(--text)}
.lv3x-fc p{margin-top:8px;font-size:.96rem;line-height:1.6;color:var(--body);word-break:keep-all}
.lv3x-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.lv3x-step{background:#fff;border:1px solid var(--line-2);border-radius:24px;padding:14px 14px 26px;text-align:left;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.lv3x-step:hover{transform:translateY(-4px);box-shadow:0 24px 44px -28px rgba(20,30,60,.35)}
.lv3x-step__vis{height:170px;border-radius:16px;background:#F8FAFC;padding:18px;display:flex;flex-direction:column;justify-content:center}
.lv3x-step__tx{padding:20px 10px 0}
.lv3x-step__tx b{font-size:.8rem;font-weight:800;color:var(--brand);letter-spacing:.04em}
.lv3x-step__tx h4{margin-top:6px;font-size:1.2rem;font-weight:800;letter-spacing:-.03em;color:var(--text)}
.lv3x-step__tx p{margin-top:8px;font-size:.96rem;line-height:1.6;color:var(--body);word-break:keep-all}
.lv3x-chips{display:flex;flex-wrap:wrap;gap:8px}
.lv3x-chips button,.lv3x-amt button{font-family:inherit;cursor:pointer;background:#fff;border:1px solid var(--line-2);color:var(--body);font-weight:700;transition:border-color .2s,color .2s,background .2s}
.lv3x-chips button{height:38px;padding:0 15px;border-radius:100px;font-size:.88rem}
.lv3x-chips button.on,.lv3x-amt button.on{border-color:var(--brand);color:var(--brand);background:#eef3ff}
.lv3x-amt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lv3x-amt button{height:42px;border-radius:10px;font-size:.88rem}
.lv3x-send__f{display:flex;align-items:center;gap:8px;height:42px;padding:0 14px;border-radius:10px;background:#fff;border:1px solid var(--line-2);font-size:.9rem;color:var(--body)}
.lv3x-send__f b{color:var(--text)}.lv3x-send__f small{margin-left:auto;color:var(--muted);font-weight:700}
.lv3x-send__b{margin-top:10px;height:44px;width:100%;border:none;border-radius:10px;background:var(--brand);color:#fff;font-family:inherit;font-size:.94rem;font-weight:800;cursor:pointer;transition:background .25s}
.lv3x-send__b:hover{background:#3352f0}.lv3x-send__b.done{background:#12a150}
.lv3x-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}
.lv3x-plan{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line-2);border-radius:24px;padding:30px 28px;text-align:left;transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.lv3x-plan:hover{transform:translateY(-4px);box-shadow:0 24px 44px -28px rgba(20,30,60,.35)}
.lv3x-plan.pop{border:2px solid var(--brand);box-shadow:0 24px 50px -30px rgba(67,97,255,.55)}
.lv3x-plan__top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.lv3x-plan h5{font-size:1rem;font-weight:800;color:var(--text)}
.lv3x-plan__badge{padding:4px 10px;border-radius:100px;background:#e8eeff;color:#2f4de0;font-size:.74rem;font-weight:800}
.lv3x-plan__won{margin-top:20px;font-size:3.2rem;font-weight:800;letter-spacing:-.05em;line-height:1;color:var(--text)}
.lv3x-plan__won small{margin-left:4px;font-size:1rem;font-weight:700;letter-spacing:0;color:var(--muted)}
.lv3x-plan__sub{margin-top:8px;font-size:.94rem;color:var(--body)}
.lv3x-plan ul{list-style:none;margin:22px 0 26px;padding:22px 0 0;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:10px;flex:1}
.lv3x-plan li{display:flex;gap:10px;font-size:.96rem;color:var(--body)}
.lv3x-plan li::before{content:"";flex:none;width:16px;height:16px;margin-top:3px;border-radius:50%;background:#e8eeff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234361ff' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12l5 5L20 7'/%3E%3C/svg%3E") center/10px no-repeat}
.lv3x-plan__btn{height:50px;border-radius:12px;border:1px solid var(--line-2);background:#fff;color:var(--text);font-family:inherit;font-size:1rem;font-weight:800;cursor:pointer;transition:background .25s,border-color .25s}
.lv3x-plan__btn:hover{border-color:#c9cfda;background:#F8FAFC}
.lv3x-plan.pop .lv3x-plan__btn{background:var(--brand);border-color:var(--brand);color:#fff}
.lv3x-plan.pop .lv3x-plan__btn:hover{background:#3352f0}
.lv3x-calc{margin-top:16px;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(24px,4vw,48px);align-items:center;background:#fff;border:1px solid var(--line-2);border-radius:24px;padding:28px 32px;text-align:left}
.lv3x-calc h4{font-size:1.2rem;font-weight:800;letter-spacing:-.03em;color:var(--text)}
.lv3x-seg{display:inline-flex;margin:16px 0 20px;padding:4px;border-radius:100px;background:#F1F4F8}
.lv3x-seg button{height:36px;padding:0 18px;border:none;border-radius:100px;background:none;font-family:inherit;font-size:.9rem;font-weight:800;color:var(--muted);cursor:pointer;transition:background .2s,color .2s}
.lv3x-seg button.on{background:#fff;color:var(--brand);box-shadow:0 2px 8px -3px rgba(20,30,60,.2)}
.lv3x-calc label{display:flex;justify-content:space-between;font-size:.94rem;color:var(--body);margin-bottom:10px}
.lv3x-calc label b{font-size:1.04rem;color:var(--text)}
.lv3x-calc input[type=range]{width:100%;height:6px;-webkit-appearance:none;appearance:none;border-radius:99px;outline:none;accent-color:var(--brand)}
.lv3x-calc input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:2px solid var(--brand);box-shadow:0 4px 10px -2px rgba(67,97,255,.4);cursor:grab}
.lv3x-calc input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--brand);cursor:grab}
.lv3x-calc__out{border-radius:18px;background:#F8FAFC;padding:22px 24px;text-align:right}
.lv3x-calc__out span{font-size:.9rem;color:var(--muted)}
.lv3x-calc__out b{display:block;margin:6px 0 2px;font-size:2.6rem;font-weight:800;letter-spacing:-.04em;color:var(--text);font-variant-numeric:tabular-nums}
.lv3x-note{margin-top:20px;text-align:center;font-size:.9rem;color:var(--muted)}
.lv3x-faq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(32px,5vw,64px);align-items:start;text-align:left}
.lv3x-faq h2{font-size:clamp(1.9rem,3.2vw,2.9rem);font-weight:800;letter-spacing:-.045em;line-height:1.25;color:var(--text)}
.lv3x-qa{display:flex;flex-direction:column;gap:10px}
.lv3x-qa details{background:#fff;border:1px solid var(--line-2);border-radius:18px;padding:0 22px;transition:border-color .25s,box-shadow .25s}
.lv3x-qa details[open]{border-color:#cfd7ea;box-shadow:0 14px 30px -22px rgba(20,30,60,.35)}
.lv3x-qa summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;font-size:1.06rem;font-weight:700;letter-spacing:-.02em;color:var(--text)}
.lv3x-qa summary::-webkit-details-marker{display:none}
.lv3x-qa summary::after{content:"+";flex:none;width:30px;height:30px;border-radius:50%;background:#F1F4F8;display:grid;place-items:center;font-size:1.1rem;font-weight:500;color:var(--body);transition:transform .25s,background .25s,color .25s}
.lv3x-qa details[open] summary::after{transform:rotate(45deg);background:var(--brand);color:#fff}
.lv3x-qa details p{padding:0 0 20px;font-size:.98rem;line-height:1.7;color:var(--body);animation:lv3xfd .35s ease}
@keyframes lv3xfd{from{opacity:0;transform:translateY(-6px)}}
@media(max-width:1000px){.lv3x-grid{grid-template-columns:1fr 1fr}.lv3x-steps,.lv3x-plans{grid-template-columns:1fr}.lv3x-split,.lv3x-faq,.lv3x-calc{grid-template-columns:1fr}}
@media(max-width:560px){.lv3x-grid{grid-template-columns:1fr}.lv3x-calc{padding:22px}.lv3x-calc__out{text-align:left}}
@media (prefers-reduced-motion:reduce){.lv3x-mq__t{animation:none}}
.lv3x-flow{position:relative;background:#0b1020;color:#fff;height:calc(100vh - 84px + 3 * 70vh)}
.lv3x-flow__st{position:sticky;top:84px;height:calc(100vh - 84px);display:flex;align-items:center;overflow:hidden}
.lv3x-flow__st::after{content:"";position:absolute;right:8%;bottom:-30%;width:620px;height:620px;border-radius:50%;background:radial-gradient(closest-side,rgba(67,97,255,.28),transparent);pointer-events:none}
.lv3x-flow__in{position:relative;z-index:1;width:100%;max-width:1200px;margin:0 auto;padding:0 clamp(20px,4vw,40px);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(32px,6vw,96px);align-items:center}
.lv3x-flow .lv3x-tag{color:#7d97ff}
.lv3x-flow h2{font-size:clamp(1.8rem,3.2vw,2.9rem);font-weight:800;letter-spacing:-.045em;line-height:1.25;color:#fff;word-break:keep-all}
.lv3x-flow__list{margin-top:clamp(24px,4vh,44px);display:flex;flex-direction:column;gap:6px}
.lv3x-flow__it{display:flex;gap:16px;align-items:flex-start;padding:clamp(12px,2vh,18px) 18px;border-radius:16px;cursor:pointer;transition:background .4s}
.lv3x-flow__it b{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.18);display:grid;place-items:center;font-size:.84rem;font-weight:800;color:rgba(255,255,255,.45);transition:background .4s,border-color .4s,color .4s}
.lv3x-flow__it h4{font-size:clamp(1.04rem,1.3vw,1.2rem);font-weight:800;letter-spacing:-.03em;color:rgba(255,255,255,.4);transition:color .4s}
.lv3x-flow__it p{margin-top:6px;font-size:.95rem;line-height:1.55;color:rgba(255,255,255,.3);transition:color .4s}
.lv3x-flow__it.on{background:rgba(255,255,255,.06)}
.lv3x-flow__it.on b{background:var(--brand);border-color:var(--brand);color:#fff}
.lv3x-flow__it.on h4{color:#fff}.lv3x-flow__it.on p{color:rgba(255,255,255,.72)}
.lv3x-fp{position:relative;width:min(100%,330px);height:min(640px,calc(100vh - 84px - 80px));margin-left:auto;border-radius:44px;padding:10px;background:#1a2133;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 40px 80px -30px rgba(0,0,0,.7),0 0 80px -20px rgba(67,97,255,.45)}
.lv3x-fp__sc{height:100%;border-radius:35px;background:#f3f5f8;overflow:hidden;display:flex;flex-direction:column;color:var(--text)}
.lv3x-fp__sb{display:flex;justify-content:space-between;padding:14px 24px 0;font-size:.8rem;font-weight:700}
.lv3x-fp__hd{padding:10px 0 12px;text-align:center;background:#fff;border-bottom:1px solid var(--line)}
.lv3x-fp__av{width:40px;height:40px;margin:0 auto;border-radius:50%;background:var(--brand);display:grid;place-items:center}
.lv3x-fp__av svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round}
.lv3x-fp__hd b{display:block;margin-top:6px;font-size:.88rem}.lv3x-fp__hd small{font-size:.74rem;color:var(--muted)}
.lv3x-fp__th{flex:1;min-height:0;padding:12px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;overflow:hidden}
.lv3x-fm{max-width:88%;background:#fff;border-radius:16px;padding:10px 12px;font-size:.8rem;line-height:1.55;box-shadow:0 1px 2px rgba(20,30,60,.06);transition:opacity .5s ease,transform .6s cubic-bezier(.16,1,.3,1),max-height .6s ease,padding .6s,margin .6s;transform-origin:left bottom}
.lv3x-fm.off{opacity:0;transform:translateY(16px) scale(.96);max-height:0;padding-top:0;padding-bottom:0;margin-top:-8px;overflow:hidden}
.lv3x-fm.on{max-height:260px}
.lv3x-fm i{display:inline-block;margin-bottom:5px;padding:2px 7px;border-radius:5px;background:#e8eeff;color:#2f4de0;font-style:normal;font-size:.64rem;font-weight:800}
.lv3x-fm time{display:block;margin-top:4px;font-size:.66rem;color:var(--muted)}
.lv3x-fm__img{margin:4px 0 6px;height:70px;border-radius:10px;background:repeating-linear-gradient(135deg,#eef1f6 0 8px,#e3e8f0 8px 16px);display:grid;place-items:center;font-size:.72rem;color:var(--muted)}
.lv3x-fm mark{background:#e8eeff;color:#2f4de0;font-weight:800;padding:0 3px;border-radius:3px}
@media(max-height:760px){.lv3x-flow__it p{display:none}.lv3x-flow__it.on p{display:block}.lv3x-fm__img{height:44px}}
@media(max-width:900px){.lv3x-flow{height:auto}.lv3x-flow__st{position:static;height:auto;padding:72px 0}.lv3x-flow__in{grid-template-columns:1fr}.lv3x-fp{margin:0 auto;height:560px}}

.lv3x-fm__img--photo{position:relative;height:110px;overflow:hidden;background:#3b2a20;display:block}
.lv3x-fm__img--photo img{width:100%;height:100%;object-fit:cover;display:block}
.lv3x-fm__img--photo span{position:absolute;left:8px;bottom:8px;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,.92);color:#5a3a22;font-size:.7rem;font-weight:800}
@media(max-height:760px){.lv3x-fm__img--photo{height:56px}}

.lv3x-photo__img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}

.lv3x-fp__th{justify-content:flex-start;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}
.lv3x-fp__th::-webkit-scrollbar{display:none}
.lv3x-fp__th>.lv3x-fm:first-child{margin-top:auto}
.lv3x-fm{flex:none}

@media(min-width:901px){.lv3x-flow__in{max-width:1400px;padding-left:clamp(24px,4vw,56px);padding-right:clamp(24px,4vw,56px);grid-template-columns:minmax(0,4.6fr) minmax(0,7.4fr);gap:clamp(32px,4.5vw,80px)}.lv3x-flow__in>:last-child{justify-self:center}}

`;
const LV3X_Check = () => <svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>;
if (!document.getElementById('lv3x-css')) { const el = document.createElement('style'); el.id = 'lv3x-css'; el.textContent = LV3X_CSS; document.head.appendChild(el); }
const lv3xFmt = n => n.toLocaleString('ko-KR');

const LV3Industries = () => {
  const items = ['병원·의원','학원·교육','온라인 쇼핑몰','프랜차이즈','부동산','공공기관','물류·배송','보험·금융','예약·서비스업'];
  const row = items.concat(items);
  return (
    <section className="lv3x-ind">
      <style dangerouslySetInnerHTML={{__html:LV3X_CSS}}></style>
      <div className="lv3-wrap"><p>병원·학원·쇼핑몰·공공기관까지, 업종을 가리지 않고 쓰는 문자 플랫폼</p></div>
      <div className="lv3x-mq"><div className="lv3x-mq__t">{row.map((t,i)=><span key={i}><i></i>{t}</span>)}</div></div>
    </section>
  );
};

const LV3AdRules = () => (
  <section className="lv3x">
    <div className="lv3-wrap lv3x-split">
      <div className="lv3-reveal">
        <span className="lv3x-tag">광고 문자</span>
        <h2>광고 문자도 규정 걱정 없이 보내세요</h2>
        <p className="lv3-lead">정보통신망법에 맞는 표기와 수신거부 문구를 자동으로 넣어 드립니다. 실수로 인한 과태료 걱정을 덜어보세요.</p>
        <ul className="lv3x-checks">
          <li><LV3X_Check/>(광고) 표기와 080 무료 수신거부 번호 자동 삽입</li>
          <li><LV3X_Check/>야간(21시~익일 08시) 발송 자동 차단</li>
          <li><LV3X_Check/>수신거부 번호는 다음 발송부터 자동 제외</li>
        </ul>
      </div>
      <div className="lv3x-photo lv3-reveal lv3-d1">
        <img className="lv3x-photo__img" src={window.__R("https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000&q=80")} alt="아이스 커피를 든 손"/>
        <div className="lv3x-adcard"><span className="lv3x-adcard__pill">자동 삽입됨</span><p><mark>(광고)</mark> 비즈카페 가을 신메뉴 20% 할인! 10/31까지<br/><mark>무료거부 080-000-0000</mark></p></div>
      </div>
    </div>
  </section>
);

const LV3FgCard = ({t,p,children}) => (<div className="lv3fg__card"><h3>{t}</h3><p>{p}</p><div className="lv3fg__ui">{children}</div></div>);
const LV3FeatGrid = () => {
  const [txt, setTxt] = React.useState('안녕하세요, 비즈문자입니다. 예약하신 상담은 내일 오후 2시입니다.');
  const [img, setImg] = React.useState(false);
  const bytes = [...txt].reduce((n,c)=>n+(c.charCodeAt(0)>127?2:1),0);
  const type = img ? 'MMS' : bytes>90 ? 'LMS' : 'SMS';
  const max = type==='SMS' ? 90 : 2000;
  const ck = <svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>;
  return (
    <section className="lv3x lv3fg">
      <div className="lv3-wrap">
        <div className="lv3x-head lv3fg__head lv3-reveal"><span className="lv3x-tag">주요 기능</span><h2 className="lv3-title">문자 발송에 필요한 모든 것을 한 곳에</h2><p className="lv3-lead">작성부터 예약, 결과 확인까지 하나의 흐름으로. 복잡한 설정 없이 바로 보낼 수 있습니다.</p></div>
        <div className="lv3fg__grid">
          <LV3FgCard t="시간대별 발송 현황" p="요일·시간대별 발송량을 보고 가장 반응이 좋은 시점에 맞춰 보내세요.">
            <div className="lv3fg__bars">{[['월',42],['화',64],['수',100],['목',88],['금',70],['토',28],['일',18]].map(([d,h])=>(<div key={d} className={d==='수'||d==='목'?'on':''}><i style={{height:h+'%'}}></i><span>{d}</span></div>))}</div>
          </LV3FgCard>
          <LV3FgCard t="예약 발송 관리" p="날짜와 시간만 지정하면 끝. 예약 건은 발송 전까지 언제든 수정·취소할 수 있습니다.">
            <div className="lv3fg__list">{[['09:00','진료 예약 안내'],['12:30','(광고) 점심 특가'],['18:00','수강료 납부 안내']].map(([t,n])=>(<div key={t} className="lv3fg__row"><b>{t}</b><span>{n}</span><em>예약</em></div>))}</div>
          </LV3FgCard>
          <LV3FgCard t="메시지 유형 자동 전환" p="직접 입력해 보세요. 90byte를 넘으면 LMS, 사진을 붙이면 MMS로 바뀝니다.">
            <textarea className="lv3fg__ta" value={txt} onChange={e=>setTxt(e.target.value)} rows={3} aria-label="문자 내용 입력"></textarea>
            <div className="lv3fg__meta"><span>{bytes.toLocaleString()} / {max.toLocaleString()} byte · {type}</span><label><input type="checkbox" checked={img} onChange={e=>setImg(e.target.checked)}/>이미지 첨부</label></div>
            <div className="lv3fg__gauge"><i style={{width:Math.min(100,bytes/max*100)+'%'}}></i></div>
            <div className="lv3fg__types"><span className={type==='SMS'?'on':''}>SMS 90byte</span><span className={type==='LMS'?'on':''}>LMS 2,000byte</span><span className={type==='MMS'?'on':''}>MMS 이미지</span></div>
          </LV3FgCard>
          <LV3FgCard t="스마트 주소록 관리" p="엑셀 대량 등록부터 VIP·신규 태그 분류, 중복 번호 제거까지 한 번에 정리합니다.">
            <div className="lv3fg__list">
              <div className="lv3fg__row"><b>VIP 고객</b><span>320명</span><em>우수</em></div>
              <div className="lv3fg__row"><b>신규 가입</b><span>88명</span><em>환영</em></div>
              <div className="lv3fg__done">{ck}중복 번호 14건 자동 제거</div>
            </div>
          </LV3FgCard>
          <LV3FgCard t="광고 문자 규정 자동 준수" p="(광고) 표기와 080 무료수신거부 번호 자동 삽입, 야간 발송 제한까지 알아서 챙겨드립니다.">
            <div className="lv3fg__list">{['(광고) 표기 자동 삽입','080 무료수신거부 번호','야간(21~08시) 발송 제한'].map(t=>(<div key={t} className="lv3fg__row lv3fg__tg"><span>{t}</span><i></i></div>))}</div>
          </LV3FgCard>
          <LV3FgCard t="실패 건 자동 재발송 & API 연동" p="발송 성공·실패 상태를 실시간으로 확인하고, 실패 건만 골라 1클릭으로 다시 보냅니다.">
            <div className="lv3fg__rate"><div><small>발송 성공률</small><b>99.4<em>%</em></b></div><span className="lv3fg__badge">{ck}실패 7건 재발송 완료</span></div>
            <div className="lv3fg__gauge lv3fg__gauge--ok"><i style={{width:'99.4%'}}></i></div>
            <div className="lv3fg__feat"><span><svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>실패 건 1클릭 자동 재발송</span><span><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>REST API · 웹훅 실시간 연동</span></div>
          </LV3FgCard>
        </div>
      </div>
    </section>
  );
};





const LV3Steps = () => {
  const [mem,setMem] = React.useState(0);
  const [amt,setAmt] = React.useState(1);
  const [sent,setSent] = React.useState(0);
  const send = () => { if(sent) return; setSent(1); setTimeout(()=>setSent(2),900); setTimeout(()=>setSent(0),2800); };
  return (
    <section className="lv3x lv3x-zebra">
      <div className="lv3-wrap">
        <div className="lv3x-head lv3-reveal"><span className="lv3x-tag">이용 방법</span><h2 className="lv3-title">세 단계면 첫 문자를 보낼 수 있어요</h2><p className="lv3-lead">가입하고, 충전하고, 보내면 끝. 별도 설치나 계약 절차가 없습니다.</p></div>
        <div className="lv3x-steps">
          <div className="lv3x-step lv3-reveal"><div className="lv3x-step__vis"><div className="lv3x-chips">{['개인 회원','기업 회원','딜러 회원','대리점'].map((t,i)=><button key={i} type="button" className={i===mem?'on':''} onClick={()=>setMem(i)}>{t}</button>)}</div></div><div className="lv3x-step__tx"><b>STEP 01</b><h4>회원가입</h4><p>회원 유형을 선택하고 본인 인증을 마치면 가입이 완료됩니다.</p></div></div>
          <div className="lv3x-step lv3-reveal lv3-d1"><div className="lv3x-step__vis"><div className="lv3x-amt">{['5,000원','30,000원','50,000원','100,000원','300,000원','직접입력'].map((t,i)=><button key={i} type="button" className={i===amt?'on':''} onClick={()=>setAmt(i)}>{t}</button>)}</div></div><div className="lv3x-step__tx"><b>STEP 02</b><h4>요금 충전</h4><p>필요한 만큼만 충전하세요. 카드·계좌이체·무통장입금을 지원합니다.</p></div></div>
          <div className="lv3x-step lv3-reveal lv3-d2"><div className="lv3x-step__vis"><div className="lv3x-send__f">수신자 <b>1,248명</b><small>LMS</small></div><button type="button" className={'lv3x-send__b'+(sent===2?' done':'')} onClick={send}>{sent===0?'발송하기':sent===1?'발송중…':'✓ 1,248건 발송 완료'}</button></div><div className="lv3x-step__tx"><b>STEP 03</b><h4>문자 발송</h4><p>수신자를 고르고 내용을 쓴 뒤 즉시 또는 예약으로 발송합니다.</p></div></div>
        </div>
      </div>
    </section>
  );
};

const LV3Pricing = ({goto}) => {
  // 요금은 고객(회원 유형·충전 금액·발송량)마다 달라서 가격(숫자)은 표시하지 않는다.
  const plans = [
    ['SMS · 단문','짧은 안내·인증번호에 적합',['최대 90byte (한글 45자)','24시간 일반문자 발송','예약 발송 · 주소록 연동']],
    ['LMS · 장문','공지·안내문 등 긴 메시지',['최대 2,000byte (한글 1,000자)','제목 입력 지원','광고 문자 자동 규정 적용'],1],
    ['MMS · 이미지','쿠폰·전단·상품 홍보',['이미지 최대 3장 첨부','본문 2,000byte 포함','실시간 전송 결과 확인']],
  ];
  const steps = [
    ['1. 로그인 후 확인','요금 충전 화면에서 내 회원 유형에 맞는 문자 종류별 단가를 바로 볼 수 있어요.'],
    ['2. 고객센터 상담','대량 발송·기업 고객은 1599-8898로 문의하시면 맞춤 단가를 안내해 드려요.'],
    ['3. 단가가 정해지는 기준','회원 유형, 충전 금액, 발송량에 따라 단가가 달라질 수 있어요.'],
  ];
  return (
    <section className="lv3x lv3x-soft" id="lv3-pricing">
      <div className="lv3-wrap">
        <div className="lv3x-head lv3-reveal"><span className="lv3x-tag">요금</span><h2 className="lv3-title">고객별 맞춤 요금</h2><p className="lv3-lead">요금은 회원 유형·충전 금액·발송량에 따라 고객마다 다르게 적용돼서 가격표로 안내하기 어렵습니다. 로그인 후 내 단가를 확인하거나 고객센터로 문의해 주세요.</p></div>
        <div className="lv3x-plans">{plans.map(([h,sub,li,pop],i)=>(
          <div key={i} className={'lv3x-plan lv3-reveal'+(pop?' pop':'')} style={{transitionDelay:(i*70)+'ms'}}>
            <div className="lv3x-plan__top"><h5>{h}</h5>{pop?<span className="lv3x-plan__badge">가장 많이 사용</span>:null}</div>
            <div className="lv3x-plan__won">맞춤<small>고객별 단가</small></div><p className="lv3x-plan__sub">{sub}</p>
            <ul>{li.map((t,k)=><li key={k}>{t}</li>)}</ul>
            <button type="button" className="lv3x-plan__btn" onClick={()=>goto && goto(5)}>내 단가 확인하기</button>
          </div>
        ))}</div>
        <div className="lv3x-calc lv3-reveal" style={{display:'block'}}>
          <h4>내 요금은 이렇게 확인하세요</h4>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24,marginTop:20}}>{steps.map(([h,d])=>(
            <div key={h} style={{background:'#EFF6FF',borderRadius:16,padding:'16px 20px'}}>
              <b style={{display:'block',color:'#2563EB',fontSize:16,marginBottom:6}}>{h}</b>
              <span style={{color:'#6B7684',fontSize:14,lineHeight:1.6}}>{d}</span>
            </div>
          ))}</div>
        </div>
        <p className="lv3x-note">요금은 부가세 별도이며 고객마다 다르게 적용됩니다. 내 단가는 로그인 후 확인하거나 고객센터(1599-8898)로 문의해 주세요.</p>
      </div>
    </section>
  );
};

const LV3Faq = () => {
  const qa = [
    ['문자 발송이 실패하는 이유는 무엇인가요?','발신번호 미등록, 잔액 부족, 수신거부(080) 번호, 잘못된 번호 형식 등이 주요 원인입니다. 문자 전송 결과 메뉴에서 실패 사유를 확인할 수 있습니다.'],
    ['발송 가능한 시간대가 있나요?','일반문자는 24시간 발송 가능합니다. 단, 광고 문자는 정보통신망법에 따라 야간(21시~익일 08시) 발송이 제한됩니다.'],
    ['대량 발송 시 시간이 얼마나 걸리나요?','회선 상황에 따라 다르지만 일반적으로 분당 수천 건이 처리되어 1만 건 기준 수 분 내에 발송이 완료됩니다.'],
    ['주소록을 엑셀로 한 번에 등록할 수 있나요?','주소록 > 주소록 등록 메뉴에서 엑셀 파일을 업로드하면 연락처를 일괄 등록할 수 있습니다.'],
  ];
  const [open,setOpen] = React.useState(0);
  return (
    <section className="lv3x lv3x-faqsec">
      <div className="lv3-wrap lv3x-faq">
        <div className="lv3-reveal"><span className="lv3x-tag">자주 묻는 질문</span><h2>궁금한 점이<br/>있으신가요?</h2><p className="lv3-lead" style={{marginTop:14}}>요금, 발송, 계정에 대해 가장 많이 받는 질문을 모았습니다.</p></div>
        <div className="lv3x-qa lv3-reveal lv3-d1">{qa.map(([q,a],i)=>(
          <details key={i} open={open===i} onClick={e=>{e.preventDefault();setOpen(open===i?-1:i);}}><summary>{q}</summary><p>{a}</p></details>
        ))}</div>
      </div>
    </section>
  );
};

const LV3Flow = () => {
  const ref = React.useRef(null);
  const [k,setK] = React.useState(0);
  React.useEffect(()=>{
    const on=()=>{const el=ref.current;if(!el)return;if(innerWidth<=900){setK(3);return;}const r=el.getBoundingClientRect();const d=el.offsetHeight-(innerHeight-84);const p=Math.min(1,Math.max(0,(84-r.top)/(d||1)));setK(Math.min(3,Math.floor(p*4)));};
    addEventListener('scroll',on,{passive:true,capture:true});addEventListener('resize',on);on();
    return()=>{removeEventListener('scroll',on,{capture:true});removeEventListener('resize',on);};
  },[]);
  const go=i=>{const el=ref.current;if(!el)return;const d=el.offsetHeight-(innerHeight-84);const top=el.getBoundingClientRect().top+scrollY-84+d*(i+.5)/4;scrollTo({top,behavior:'smooth'});};
  const steps=[['단문 · 인증번호','90byte 이하 짧은 문자는 단문으로, 몇 초 안에 도착합니다.'],['장문 · 안내문','90byte를 넘으면 장문으로 자동 전환, 최대 2,000byte까지.'],['멀티 · 이미지 문자','쿠폰이나 전단 이미지를 최대 3장까지 함께 보냅니다.'],['광고 문자','(광고) 표기와 080 수신거부 번호가 자동으로 들어갑니다.']];
  const th = React.useRef(null);
  React.useEffect(()=>{const t=th.current;if(!t)return;let raf=0;const end=performance.now()+750;const tick=()=>{t.scrollTop=t.scrollHeight;if(performance.now()<end)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);},[k]);
  const cls=i=>'lv3x-fm '+(k>=i?'on':'off');
  return (
    <section className="lv3x-flow" ref={ref}>
      <div className="lv3x-flow__st"><div className="lv3x-flow__in">
        <div>
          <span className="lv3x-tag">문자 한 통의 흐름</span>
          <h2>스크롤을 내려 보세요.<br/>고객의 휴대폰에 이렇게 도착합니다.</h2>
          <div className="lv3x-flow__list">{steps.map(([h,p],i)=>(
            <div key={i} className={'lv3x-flow__it'+(k===i?' on':'')} onClick={()=>go(i)}><b>{i+1}</b><div><h4>{h}</h4><p>{p}</p></div></div>
          ))}</div>
        </div>
        <div className="lv3x-fp"><div className="lv3x-fp__sc">
          <div className="lv3x-fp__sb"><span>9:41</span><span>●●● ▮</span></div>
          <div className="lv3x-fp__hd"><div className="lv3x-fp__av"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg></div><b>비즈카페</b><small>02-1599-8898</small></div>
          <div className="lv3x-fp__th" ref={th}>
            <div className={cls(0)}><i>단문</i><div>[비즈카페] 인증번호 [482915]를 입력해 주세요.</div><time>오전 9:41</time></div>
            <div className={cls(1)}><i>장문</i><div>[비즈카페] 10월 매장 운영 안내<br/>10/28(화)은 내부 점검으로 오후 2시에 오픈합니다. 이용에 참고 부탁드립니다.</div><time>오전 10:02</time></div>
            <div className={cls(2)}><i>멀티</i><div className="lv3x-fm__img lv3x-fm__img--photo"><img src={window.__R("https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80")} alt="아이스 아메리카노"/></div><div>가을 신메뉴 출시 기념 아메리카노 1+1 쿠폰을 보내드려요.</div><time>오후 12:30</time></div>
            <div className={cls(3)}><i>광고</i><div><mark>(광고)</mark> 비즈카페 주말 20% 할인! 10/31까지<br/><mark>무료거부 080-000-0000</mark></div><time>오후 6:00</time></div>
          </div>
        </div></div>
      </div></div>
    </section>
  );
};


const LV3IN_IMG = window.__R('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&h=360&q=70');
if (!document.getElementById('lv3in-mms-css')) { const s=document.createElement('style'); s.id='lv3in-mms-css'; s.textContent=`
.lv3in__float{display:none!important}
.lv3in__msg--mms{padding-bottom:34px}
.lv3in__att{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 10px 8px 8px;border:1px solid #E4E7EC;border-radius:10px;background:#F9FAFB}
.lv3in__att-th{flex:none;width:44px;height:44px;border-radius:7px;background:linear-gradient(150deg,#E8F1FF 0%,#CFE3FF 100%);display:flex;flex-direction:column;justify-content:center;padding-left:6px;line-height:1.15}
.lv3in__att-th i{font-style:normal;font-size:.5rem;font-weight:600;color:#3366FF}.lv3in__att-th b{font-size:.56rem;font-weight:700;color:#1E3A8A;letter-spacing:-.03em}
.lv3in__att-tx{display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1.3}
.lv3in__att-tx b{font-size:.74rem;font-weight:600;color:#2A3242;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lv3in__att-tx em{font-style:normal;font-size:.68rem;color:#5B6474}
.lv3in__att-x{margin-left:auto;color:#98A2B3;font-size:.9rem}
.lv3in__pvimg{position:relative;margin:-2px -2px 10px;padding:12px 12px 11px;border-radius:10px;background:radial-gradient(120% 90% at 100% 0%,#BFD8FF 0%,rgba(191,216,255,0) 60%),linear-gradient(160deg,#F3F8FF 0%,#DCEBFF 100%);overflow:hidden;display:flex;flex-direction:column;gap:4px;text-align:left}
.lv3in__pvimg::after{content:"";position:absolute;right:-14px;bottom:-18px;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.55)}
.lv3in__pvimg small{font-size:.52rem;font-weight:600;letter-spacing:.04em;color:#3366FF}
.lv3in__pvimg b{position:relative;z-index:1;font-size:.86rem;font-weight:700;line-height:1.25;letter-spacing:-.03em;color:#13265C}
.lv3in__pvimg em{position:relative;z-index:1;align-self:flex-start;margin-top:3px;padding:2px 7px;border-radius:99px;background:#3366FF;color:#fff;font-style:normal;font-size:.56rem;font-weight:600}
`; document.head.appendChild(s); }
const LV3Trust = () => {
  const { goto } = (window.useNav ? window.useNav() : {});
  const [t, setT] = React.useState(0);
  const [n, setN] = React.useState(0);
  const [vis, setVis] = React.useState(false);
  const [hold, setHold] = React.useState(0);
  const secRef = React.useRef(null);
  React.useEffect(() => {
    const el = secRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: .3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const msgs = ['[비즈치과] 내일 10시 진료 예약 안내드립니다.','[비즈치과] 김민준님, 10/28(화) 오전 10시 스케일링 예약이 있습니다. 변경·취소는 이 번호로 회신 주세요.','[비즈치과] 가을 맞이 스케일링 이벤트! 사진으로 확인하세요.'];
  const msg = msgs[t];
  const reduce = typeof window !== 'undefined' && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  React.useEffect(() => { setN(reduce ? msgs[t].length : 0); }, [t]);
  React.useEffect(() => {
    if (!vis) return;
    if (n < msg.length) { const id = setTimeout(() => setN(x => Math.min(x + 1, msg.length)), 38); return () => clearTimeout(id); }
    if (hold) return;
    const id = setTimeout(() => setT(x => (x + 1) % 3), 2600);
    return () => clearTimeout(id);
  }, [vis, n, msg, hold]);
  React.useEffect(() => { if (!hold) return; const id = setTimeout(() => setHold(0), 8000); return () => clearTimeout(id); }, [hold]);
  const shown = msg.slice(0, n);
  const typing = n < msg.length;
  const pick = (i) => { setHold(Date.now()); setT(i); };
  const bytes = [...msg].reduce((n,c)=>n+(c.charCodeAt(0)>127?2:1),0);
  const ic = (d) => <svg viewBox="0 0 24 24"><path d={d}/></svg>;
  return (
    <section className="lv3x lv3in" ref={secRef}>
      <div className="lv3-wrap">
        <div className="lv3in__head">
                    <h2 className="lv3-title lv3in__h">한 화면에서 쓰고, 보내고,<br/><span className="lv3-hl">결과까지 바로 확인</span></h2>
          <p className="lv3-lead lv3in__lead">발신번호 선택부터 수신자 그룹, 메시지 작성과 미리보기까지.<br/>복잡한 메뉴를 오갈 필요 없이 한 화면에서 끝납니다.</p>
          
        </div>
        <div className="lv3in__mock">
          <div className="lv3in__app">
            <aside className="lv3in__side">
              <div className="lv3in__logo"><i>{ic('M4 5h16v11H8l-4 4z')}</i><b>Biz SMS</b></div>
              {[['대시보드','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],['문자 발송','M22 2L11 13M22 2l-7 20-4-9-9-4z'],['주소록','M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],['전송 결과','M4 20V10M10 20V4M16 20v-7M22 20H2'],['요금 충전','M3 6h18v12H3zM3 10h18']].map(([l,d],i)=>(<span key={l} className={i===1?'on':''}>{ic(d)}{l}</span>))}
            </aside>
            <div className="lv3in__main">
              <div className="lv3in__top"><h4>일반 문자</h4><small>고객에게 단문·장문·멀티 메시지를 빠르게 보내세요.</small></div>
              <div className="lv3in__col">
                <div className="lv3in__pane"><h5><span><i>1</i>발신번호</span><em>+ 발신번호 등록</em></h5><div className="lv3in__field">02-1599-8898<small>대표번호</small></div></div>
                <div className="lv3in__pane"><h5><span><i>2</i>수신 번호</span><em className="ok">✓ 전송 가능 확인</em></h5><div className="lv3in__field">VIP 고객 그룹<small>1,248명</small></div><div className="lv3in__chips"><span>VIP 고객</span><span>신규 고객</span><span>일반 회원</span></div></div>
              </div>
              <div className="lv3in__pane"><h5><span><i>3</i>메시지 내용</span><em className="ok">● 자동 판별</em></h5>
                <div className="lv3in__types">{['단문','장문','멀티'].map((l,i)=><button key={l} type="button" className={i===t?'on':''} onClick={()=>pick(i)}>{l}</button>)}</div>
                <div className={'lv3in__msg'+(t===2?' lv3in__msg--mms':'')}>{shown}{typing && <i className="lv3in__caret"></i>}{t===2 && <div className="lv3in__att"><span className="lv3in__att-th"><i>가을</i><b>스케일링</b></span><span className="lv3in__att-tx"><b>scaling_event.jpg</b><em>248KB · 이미지 1/3</em></span><span className="lv3in__att-x">×</span></div>}<small>{[...shown].reduce((a,c)=>a+(c.charCodeAt(0)>127?2:1),0)} / {t===0?90:2000} byte</small></div>
                <div className="lv3in__tgl"><span><b className="on"></b>수신거부 080</span><span><b></b>링크 도메인</span></div>
              </div>
              <div className="lv3in__pv"><h5>미리보기</h5><div className="lv3in__ph"><div className="lv3in__phhd"><i>B</i><b>Biz SMS</b></div><div className="lv3in__bub" key={t}>{t===2 && <div className="lv3in__pvimg"><small>비즈치과 · AUTUMN EVENT</small><b>가을 맞이<br/>스케일링 이벤트</b><em>10/31까지 · 20% 할인</em></div>}{shown || '\u00a0'}</div></div><div className="lv3in__st"><span>발송 상태</span><em className={typing?'':'done'}>{typing?'작성중':'발송 준비 완료'}</em></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LV3_TRUST = [['병·의원','#0e93c9','M12 4v16M4 12h16'],['학원·교육','#14a37f','M3 9l9-5 9 5-9 5zM7 11v5c3 2 7 2 10 0v-5'],['온라인 쇼핑몰','#4f7cff','M4 7h16l-1.5 11h-13zM9 7a3 3 0 0 1 6 0'],['프랜차이즈','#ff7a45','M4 10h16M5 10l1-5h12l1 5M6 10v9h12v-9'],['부동산','#2f9e8f','M4 20V9l8-5 8 5v11M10 20v-6h4v6'],['미용·뷰티','#7a5cff','M7 4l10 16M17 4L7 20'],['식당·카페','#e8a200','M5 4v8a3 3 0 0 0 6 0V4M8 12v8M16 4c-2 2-2 6 0 8v8'],['공공기관','#1d4ed8','M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18M12 3l9 5H3z'],['보험·금융','#3b5bdb','M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z']];
const LV3TrustTiles = () => (
  <div className="lv3tr">
    <div className="lv3tr__mq" aria-label="이용 업종">
      <div className="lv3tr__track">{[...LV3_TRUST, ...LV3_TRUST].map(([t,c,d],i)=>(
        <div key={i} className="lv3tr__tile" aria-hidden={i>=LV3_TRUST.length}><span style={{'--c':c}}><svg viewBox="0 0 24 24"><path d={d}/></svg></span><b>{t}</b></div>
      ))}</div>
    </div>
  </div>
);

Object.assign(window, { LV3TrustTiles, LV3Trust, LV3Flow, LV3Industries, LV3AdRules, LV3FeatGrid, LV3Steps, LV3Pricing, LV3Faq });
