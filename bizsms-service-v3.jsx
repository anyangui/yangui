/* 서비스 안내 / 이용가이드 — 상단 GNB + 한 페이지 통합 (#3, #4) */
const SV3_FEATS = [
  ['대량 문자 발송','한 번에 수천 명에게 메시지를 전송할 수 있는 강력한 발송 시스템','chatBubble',['빠른 발송 속도','실시간 발송 현황','발송 실패 재전송']],
  ['주소록 관리','체계적인 고객 정보 관리와 그룹별 분류 기능','users',['엑셀 파일 업로드','그룹별 관리','중복 번호 제거']],
  ['발송 분석','상세한 발송 결과 분석과 성과 측정 도구','bar',['실시간 통계','성공률 분석','비용 최적화']],
  ['예약 발송','원하는 시간에 자동으로 메시지가 발송되는 스케줄링 기능','clock',['시간 예약','반복 발송','시간대 최적화']],
  ['보안 관리','개인정보 보호와 데이터 보안을 위한 강력한 보안 시스템','shield',['데이터 암호화','접근 권한 관리','발송 로그 관리']],
];
const SV3_TYPES = [['SMS 단문','최대 90byte','인증번호·짧은 알림'],['LMS 장문','최대 2,000byte','90byte 초과 시 자동 전환'],['MMS 멀티','이미지 최대 3장','사진 첨부 시 자동 전환'],['광고 문자','080 수신거부','(광고) 표기와 수신거부 자동 삽입']];

const SV3Page = ({ start = 'service' }) => {
  const { goto } = useNav();
  const cats = window.GUIDE_CATS || [];
  const [tab, setTab] = React.useState(start);
  const [openCat, setOpenCat] = React.useState(cats[0] ? cats[0].k : '');
  const [topicId, setTopicId] = React.useState(cats[0] ? cats[0].topics[0].id : '');
  const all = cats.flatMap(c => c.topics);
  const topic = all.find(t => t.id === topicId) || all[0];
  const cat = cats.find(c => c.topics.some(t => t.id === topicId));
  const jump = (k) => {
    setTab(k);
    const el = document.getElementById(k === 'guide' ? 'sv3-guide' : 'sv3-service');
    window.scrollTo({ top: k === 'guide' && el ? el.getBoundingClientRect().top + window.scrollY - 100 : 0, behavior: 'smooth' });
  };
  React.useEffect(() => {
    if (start === 'guide') setTimeout(() => { const el = document.getElementById('sv3-guide'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100 }); }, 60);
    else window.scrollTo({ top: 0 });
    const onS = () => { const g = document.getElementById('sv3-guide'); if (g) setTab(g.getBoundingClientRect().top < innerHeight * .5 ? 'guide' : 'service'); };
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, [start]);
  return (
    <div className="sv3">
      <section className="sv3-hero" id="sv3-service">
        <div className="sv3-crumb"><button onClick={() => goto(2)}>홈</button><span>›</span><b>{tab === 'guide' ? '이용가이드' : '서비스 안내'}</b></div>
        <h1>서비스 안내</h1>
        <p>비즈니스 성장을 위한 전문적인 문자 발송 플랫폼 안내입니다.</p>
        <div className="sv3-seg" role="tablist">
          <button role="tab" aria-selected={tab === 'service'} className={tab === 'service' ? 'on' : ''} onClick={() => jump('service')}>서비스 안내</button>
          <button role="tab" aria-selected={tab === 'guide'} className={tab === 'guide' ? 'on' : ''} onClick={() => jump('guide')}>이용가이드</button>
        </div>
      </section>

      <section className="sv3-sec">
        <div className="sv3-head"><span>주요 서비스 기능</span><h2>더 효과적인 비즈니스 커뮤니케이션</h2><p>비즈 문자의 핵심 기능으로 작성부터 결과 확인까지 한 번에 처리하세요.</p></div>
        <div className="sv3-feats">
          {SV3_FEATS.map(([t, d, ic, bl], i) => (
            <div key={t} className={'sv3-card' + (i < 2 ? ' sv3-card--wide' : '')}>
              <span className="sv3-ic"><Icon name={ic} className="w-5 h-5" sw={2}/></span>
              <h3>{t}</h3><p>{d}</p>
              <ul>{bl.map(b => <li key={b}>{b}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="sv3-types">
          {SV3_TYPES.map(([t, s, d]) => <div key={t}><b>{t}</b><strong>{s}</strong><small>{d}</small></div>)}
        </div>
      </section>

      <section className="sv3-sec sv3-sec--guide" id="sv3-guide">
        <div className="sv3-head"><span>이용가이드</span><h2>처음이어도 쉽게 따라할 수 있어요</h2><p>메뉴를 고르면 단계별 사용 방법을 바로 보여드립니다.</p></div>
        <div className="sv3-guide">
          <aside className="sv3-menu">
            {cats.map(c => { const op = openCat === c.k; return (
              <div key={c.k}>
                <button className={'sv3-menu__cat' + (op ? ' on' : '')} onClick={() => setOpenCat(op ? '' : c.k)}><span>{c.label}</span><Icon name={op ? 'chevU' : 'chevD'} className="w-3.5 h-3.5" sw={2.4}/></button>
                {op && <div className="sv3-menu__sub">{c.topics.map(t => <button key={t.id} className={topicId === t.id ? 'on' : ''} onClick={() => setTopicId(t.id)}>{t.title}</button>)}</div>}
              </div>); })}
          </aside>
          <div className="sv3-gright">
            {topic && <div className="sv3-panel" key={topic.id}>
              <div className="sv3-panel__hd"><div><small>{cat && cat.label}</small><h3>{topic.title}</h3></div>
                {topic.go && <button onClick={() => goto(topic.go)}>바로가기 <Icon name="arrow" className="w-3.5 h-3.5"/></button>}</div>
              <ol>{topic.steps.map((s, i) => <li key={i}><span>{i + 1}</span><p>{s}</p></li>)}</ol>
            </div>}
            <div className="sv3-help">
              <div><b>더 자세한 도움이 필요하신가요?</b><small>고객센터 1599-8898 (평일 09:00~18:00) 또는 원격지원을 요청하세요.</small></div>
              <div className="sv3-help__btns"><a href="tel:1599-8898" className="sv3-help__main">전화 상담</a><button onClick={() => goto(33)}>자주 찾는 질문</button></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const SV3_CSS = `
.sv3{--b:#2563EB;--ink:#0f172a;--mut:#64748b;--line:#E2E8F0;font-family:inherit;color:var(--ink)}
.sv3-hero{text-align:center;padding:44px 20px 8px;max-width:1200px;margin:0 auto}
.sv3-crumb{display:flex;justify-content:center;gap:8px;font-size:.84rem;color:var(--mut);margin-bottom:18px}
.sv3-crumb button{color:var(--mut)}.sv3-crumb button:hover{color:var(--b)}.sv3-crumb b{color:var(--ink);font-weight:700}
.sv3-hero h1{font-size:clamp(2.2rem,4vw,3.2rem);font-weight:900;letter-spacing:-.045em;color:#1e2b5c}
.sv3-hero>p{margin-top:12px;color:var(--mut);font-size:1.02rem}
.sv3-seg{display:inline-flex;gap:4px;margin-top:30px;padding:5px;border-radius:100px;background:#fff;border:1px solid var(--line);box-shadow:0 6px 20px -12px rgba(15,23,42,.2)}
.sv3-seg button{height:46px;padding:0 24px;border-radius:100px;font-size:.96rem;font-weight:800;color:var(--mut);transition:background .25s,color .25s}
.sv3-seg button.on{background:var(--ink);color:#fff}
.sv3-seg button:not(.on):hover{color:var(--ink)}
.sv3-sec{max-width:1200px;margin:0 auto;padding:clamp(64px,8vw,104px) clamp(16px,3vw,32px) 0}
.sv3-sec--guide{padding-bottom:clamp(72px,9vw,120px)}
.sv3-head{text-align:center;margin-bottom:clamp(32px,4vw,52px)}
.sv3-head span{font-size:.86rem;font-weight:800;color:var(--b)}
.sv3-head h2{margin-top:10px;font-size:clamp(1.7rem,3.4vw,2.9rem);font-weight:900;letter-spacing:-.045em;line-height:1.25;text-wrap:balance}
.sv3-head p{margin-top:12px;color:var(--mut);font-size:1.02rem;text-wrap:pretty}
.sv3-feats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px}
.sv3-card{grid-column:span 2;padding:32px;border:1px solid var(--line);border-radius:24px;background:#fff;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s,border-color .3s}
.sv3-card--wide{grid-column:span 3}
.sv3-card:hover{transform:translateY(-4px);border-color:#cfd8e6;box-shadow:0 24px 44px -28px rgba(15,23,42,.3)}
.sv3-ic{width:48px;height:48px;border-radius:14px;background:#EFF4FF;color:var(--b);display:grid;place-items:center}
.sv3-card h3{margin-top:22px;font-size:1.25rem;font-weight:800;letter-spacing:-.03em}
.sv3-card>p{margin-top:8px;color:var(--mut);font-size:.95rem;line-height:1.6;word-break:keep-all}
.sv3-card ul{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:22px;border-top:1px solid #eef1f5;margin-top:22px}
.sv3-card li{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 13px;border-radius:100px;background:#F8FAFC;border:1px solid #eef1f5;font-size:.84rem;font-weight:700;color:#334155}
.sv3-card li::before{content:"";width:6px;height:6px;border-radius:50%;background:#10b981}
.sv3-types{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:20px;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:#fff}
.sv3-types>div{padding:26px 28px;display:flex;flex-direction:column;gap:4px}
.sv3-types>div+div{border-left:1px solid var(--line)}
.sv3-types b{font-size:.84rem;font-weight:800;color:var(--b)}
.sv3-types strong{font-size:1.2rem;font-weight:900;letter-spacing:-.03em}
.sv3-types small{font-size:.86rem;color:var(--mut)}
.sv3-guide{display:grid;grid-template-columns:260px minmax(0,1fr);gap:20px;align-items:start}
.sv3-menu{border:1px solid var(--line);border-radius:20px;padding:10px;background:#fff;position:sticky;top:104px}
.sv3-menu__cat{width:100%;height:48px;padding:0 14px;border-radius:12px;display:flex;align-items:center;justify-content:space-between;font-size:.98rem;font-weight:700;color:#334155;transition:background .2s,color .2s}
.sv3-menu__cat:hover{background:#F8FAFC}
.sv3-menu__cat.on{background:#EFF4FF;color:var(--b)}
.sv3-menu__sub{display:flex;flex-direction:column;gap:2px;padding:6px 0 8px 14px}
.sv3-menu__sub button{text-align:left;height:38px;padding:0 14px;border-radius:10px;font-size:.92rem;color:var(--mut);transition:background .2s,color .2s}
.sv3-menu__sub button:hover{color:var(--ink)}
.sv3-menu__sub button.on{background:#F1F5F9;color:var(--ink);font-weight:800}
.sv3-gright{display:flex;flex-direction:column;gap:16px;min-width:0}
.sv3-panel{border:1px solid var(--line);border-radius:24px;background:#fff;overflow:hidden;animation:sv3In .45s cubic-bezier(.16,1,.3,1)}
@keyframes sv3In{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.sv3-panel__hd{display:flex;align-items:center;gap:16px;padding:26px 32px;border-bottom:1px solid #eef1f5}
.sv3-panel__hd small{font-size:.82rem;font-weight:800;color:var(--b)}
.sv3-panel__hd h3{margin-top:2px;font-size:1.5rem;font-weight:900;letter-spacing:-.035em}
.sv3-panel__hd button{margin-left:auto;flex:none;height:40px;padding:0 18px;border-radius:100px;background:var(--b);color:#fff;font-size:.88rem;font-weight:800;display:inline-flex;align-items:center;gap:6px}
.sv3-panel__hd button:hover{background:#1d4ed8}
.sv3-panel ol{padding:28px 32px 32px;display:flex;flex-direction:column}
.sv3-panel li{position:relative;display:flex;gap:16px;padding-bottom:24px}
.sv3-panel li:last-child{padding-bottom:0}
.sv3-panel li:not(:last-child)::after{content:"";position:absolute;left:17px;top:38px;bottom:4px;border-left:2px dashed #e2e8f0}
.sv3-panel li span{flex:none;width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;font-size:.9rem;font-weight:800;display:grid;place-items:center}
.sv3-panel li p{padding-top:6px;font-size:1rem;line-height:1.65;color:#334155;word-break:keep-all}
.sv3-help{display:flex;align-items:center;gap:20px;padding:26px 32px;border-radius:24px;background:#0f172a;color:#fff}
.sv3-help>div:first-child{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.sv3-help b{font-size:1.1rem;font-weight:800}
.sv3-help small{font-size:.9rem;color:#cbd5e1}
.sv3-help__btns{display:flex;gap:10px;flex:none}
.sv3-help__btns a,.sv3-help__btns button{height:46px;padding:0 22px;border-radius:100px;display:inline-flex;align-items:center;font-size:.94rem;font-weight:800;border:1px solid rgba(255,255,255,.3);color:#fff;transition:background .2s}
.sv3-help__btns button:hover{background:rgba(255,255,255,.1)}
.sv3-help__main{background:var(--b);border-color:var(--b)!important}
.sv3-help__main:hover{background:#1d4ed8}
@media(max-width:1024px){.sv3-card,.sv3-card--wide{grid-column:span 3}.sv3-types{grid-template-columns:repeat(2,minmax(0,1fr))}.sv3-types>div:nth-child(3){border-left:0}.sv3-types>div:nth-child(n+3){border-top:1px solid var(--line)}.sv3-guide{grid-template-columns:220px minmax(0,1fr)}}
@media(max-width:760px){.sv3-hero{padding-top:28px}.sv3-feats{grid-template-columns:minmax(0,1fr);gap:14px}.sv3-card,.sv3-card--wide{grid-column:auto;padding:24px}.sv3-types{grid-template-columns:minmax(0,1fr)}.sv3-types>div{border-left:0!important}.sv3-types>div+div{border-top:1px solid var(--line)}.sv3-guide{grid-template-columns:minmax(0,1fr)}.sv3-menu{position:static}.sv3-panel__hd,.sv3-panel ol{padding-left:20px;padding-right:20px}.sv3-panel__hd{flex-wrap:wrap}.sv3-help{flex-direction:column;align-items:flex-start;padding:24px 20px}.sv3-help__btns{width:100%}.sv3-help__btns>*{flex:1;justify-content:center}.sv3-seg button{padding:0 18px}}
`;
if (!document.getElementById('sv3-css')) { const st = document.createElement('style'); st.id = 'sv3-css'; st.textContent = SV3_CSS; document.head.appendChild(st); }

const SV3Frame = (start, n, label, fallback) => () => {
  const { loggedIn } = useNav();
  if (loggedIn && window[fallback]) return React.createElement(window[fallback]);
  return (
    <section data-screen-label={label}>
      <PublicHeader activeKey="guide" promo={false}/>
      <main className="w-full"><SV3Page start={start}/></main>
      <div className="lv3-footwrap"><Footer/></div>
    </section>
  );
};
window.Frame3 = SV3Frame('service', 3, '03 서비스 안내', 'Frame14');
window.Frame4 = SV3Frame('guide', 4, '04 이용가이드', 'Frame15');
