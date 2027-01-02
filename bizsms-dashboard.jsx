/* Biz SMS — New Dashboard (Frame41)
   Based on Figma /Page-13/2 — "대시보드"
   Single screen for logged-in users: balance, stats, recent sends, quick send, payment schedule.
*/

const DashboardHome = () => {
  const { goto } = useNav();
  const profile = useProfile();
  const [mode, setMode] = React.useState('KRW'); // KRW | 건수
  const [navCollapsed, setNavCollapsed] = React.useState(()=>{
    try { return localStorage.getItem('bizsms.navCollapsed')==='1'; } catch(e){ return false; }
  });
  const toggleNav = () => setNavCollapsed(v=>{
    const next = !v;
    try { localStorage.setItem('bizsms.navCollapsed', next?'1':'0'); } catch(e){}
    return next;
  });

  return (
    <FrameShell title="41 비즈문자 · 대시보드">
      <DashboardTopbar promo={false}/>
      <div className="flex bg-white" style={{minHeight:'100vh'}}>
        <div className="integrated-mobile-hide-sidebar shrink-0 sticky self-start z-30" style={{top:0, height:'100vh'}}>
          <DashboardSidebar active="home" activeChild={null} collapsed={navCollapsed} onToggle={toggleNav}/>
        </div>
        <main className="flex-1 min-w-0 bg-white">
          <div className="max-w-[1800px] mx-auto px-8 py-8">
          {/* Page header row */}
          <div className="flex items-start gap-6 mb-8">
            <div className="flex-1 text-center">
              <h1 className="text-[36px] font-black text-brand-navy tracking-tight">대시보드</h1>
              <p className="mt-2 text-[14px] text-slate-500 inline-flex items-center gap-1.5 flex-wrap justify-center">안녕하세요, {profile.name}님! 오늘의 발송 현황을 확인하세요.{profile.type==='demo' && <DemoBadge/>}</p>
            </div>
          </div>

          {/* Main grid: left (balance + stats + schedule + quick) / right (recent + ratio + quick send) */}
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT COLUMN ============================== */}
            <div className="col-span-12 xl:col-span-7 space-y-6">
              {/* Balance card — 압축형 (옆 공지사항과 비슷한 높이) */}
              <div className="rounded-2xl bg-gradient-to-br from-[#F6F8FF] to-[#EFF3FB] border border-slate-200 p-5 flex flex-col" style={{height:'250px'}}>
                <div className="flex items-start justify-between">
                  <div className="text-[13px] font-bold text-slate-700">보유 잔액</div>
                  <div className="inline-flex bg-white rounded-full p-1 border border-slate-200">
                    {['KRW','건수'].map(m => (
                      <button key={m} onClick={()=>setMode(m)} className={`px-3 h-6 rounded-full text-[11px] font-bold transition ${mode===m?'bg-[#3366FF] text-white':'text-slate-500 hover:text-slate-800'}`}>{m}</button>
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3 flex-wrap">
                  <div className="text-[32px] font-black text-brand-navy tracking-tight num">
                    {mode==='KRW' ? '₩128,500' : '3,400건'}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={()=>goto(24)} className="h-9 px-4 rounded-lg bg-white border border-slate-300 text-slate-800 text-[12.5px] font-bold hover:border-[#3366FF] hover:text-[#3366FF] transition">요금 충전</button>
                    <button onClick={()=>goto(16)} className="h-9 px-4 rounded-lg bg-brand-navy text-white text-[12.5px] font-bold hover:bg-[#0f1f4f] transition">문자 발송</button>
                  </div>
                </div>
                <div className="mt-3.5 grid grid-cols-3 gap-3 flex-1">
                  {[
                    {label:'단문 문자(SMS)', ico:'chatBubble', krw:'₩28,500', cnt:'1,900건', color:'#3366FF'},
                    {label:'장문 문자(LMS)', ico:'paperplane', krw:'₩45,000', cnt:'1,000건', color:'#5B86FF'},
                    {label:'멀티 문자(MMS)', ico:'bolt', krw:'₩55,000', cnt:'500건', color:'#2A6FDB'},
                  ].map(s=>(
                    <button key={s.label} onClick={()=>goto(25)} title="전송결과 보기" className="rounded-xl bg-white border border-slate-200/70 px-4 h-full hover:border-[#3366FF] hover:bg-[#F6F8FF] transition cursor-pointer flex items-center gap-3">
                      <div className="w-9 h-9 grid place-items-center rounded-full shrink-0" style={{background: s.color}}>
                        <Icon name={s.ico} className="w-4 h-4 text-white" sw={2.2}/>
                      </div>
                      <div className="min-w-0 text-left">
                        <div className="text-[16px] font-bold text-slate-800 num leading-tight">{mode==='KRW' ? s.krw : s.cnt}</div>
                        <div className="text-[11px] text-slate-400 font-semibold whitespace-nowrap mt-0.5">{s.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 결제 예정 + 바로가기 (나란히) */}
              <div className="grid grid-cols-2 gap-4 items-stretch">
                <div className="rounded-2xl bg-white border border-slate-200 p-5 h-full flex flex-col" style={{height:'280px'}}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[15px] font-bold text-slate-800">결제 예정</div>
                    <button onClick={()=>goto(19)} className="text-[12px] text-slate-500 hover:text-[#3366FF] font-semibold">전체 보기</button>
                  </div>
                  <ul className="divide-y divide-slate-100 flex-1 flex flex-col justify-center">
                    {[
                      {ico:'creditcard', t:'월간 요금제', tag:'정기', d:'4월 15일', a:'₩55,000'},
                      {ico:'creditcard', t:'추가 충전분', tag:null,   d:'4월 20일', a:'₩30,000'},
                      {ico:'creditcard', t:'MMS 패키지', tag:null,   d:'5월 1일',  a:'₩25,000'},
                    ].map((r,i)=>(
                      <li key={i} onClick={()=>goto(19)} className="flex items-center gap-2.5 py-2.5 -mx-1 px-1 rounded-lg cursor-pointer hover:bg-slate-50 transition">
                        <div className="w-8 h-8 grid place-items-center rounded-lg bg-slate-100 text-slate-500 shrink-0">
                          <Icon name={r.ico} className="w-4 h-4" sw={2}/>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[12.5px] font-bold text-slate-800 flex items-center gap-1.5 truncate">
                            {r.t}
                            {r.tag && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#3366FF] shrink-0">{r.tag}</span>}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5 num">{r.d}</div>
                        </div>
                        <div className="text-[13px] font-bold text-slate-800 num shrink-0">{r.a}</div>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Quick actions 2×2 (결제 예정 옆) */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {ico:'paperplane', t:'문자 발송', n:16},
                    {ico:'creditcard', t:'요금 충전', n:24},
                    {ico:'users',      t:'주소록',    n:18},
                    {ico:'chart',      t:'전송결과',  n:25},
                  ].map(q=>(
                    <button key={q.t} onClick={()=>goto(q.n)} className="rounded-xl bg-white border border-slate-200 hover:border-[#3366FF] hover:bg-[#F6F8FF] transition flex flex-col items-center justify-center gap-2 text-slate-700 hover:text-[#3366FF] group">
                      <Icon name={q.ico} className="w-5 h-5 text-slate-500 group-hover:text-[#3366FF]" sw={2}/>
                      <div className="text-[12.5px] font-bold">{q.t}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN ============================== */}
            <div className="col-span-12 xl:col-span-5 space-y-6">
              {/* 공지사항 */}
              <NoticeCard/>

              {/* 최근 발송 내역 */}
              <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col" style={{height:'280px'}}>
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[14px] font-bold text-slate-800">최근 발송 내역</div>
                  <button onClick={()=>goto(25)} className="text-[12px] text-slate-500 hover:text-[#3366FF] font-semibold">전체 보기</button>
                </div>
                <div className="mt-2 flex-1 flex flex-col justify-center">
                  <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-3 px-2 py-2 text-[11px] text-slate-400 font-semibold border-b border-slate-100">
                    <div>발송명</div>
                    <div className="w-12 text-center">유형</div>
                    <div className="w-16 text-right">건수</div>
                    <div className="w-12 text-center">상태</div>
                    <div className="w-12 text-right">날짜</div>
                  </div>
                  {[
                    {dot:'#22c55e', t:'4월 프로모션 안내',   ty:'SMS', n:'2,450건', st:'완료', stTone:'green', d:'4월 9일'},
                    {dot:'#22c55e', t:'VIP 고객 감사 메시지', ty:'LMS', n:'890건',   st:'완료', stTone:'green', d:'4월 8일'},
                    {dot:'#facc15', t:'서비스 업데이트 공지', ty:'MMS', n:'5,200건', st:'예약', stTone:'amber', d:'4월 8일'},
                    {dot:'#22c55e', t:'결제 완료 안내',       ty:'SMS', n:'1,120건', st:'완료', stTone:'green', d:'4월 7일'},
                  ].map((r,i)=>(
                    <div key={i} onClick={()=>goto(25)} className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-3 px-2 py-2.5 text-[12.5px] items-center border-b border-slate-50 cursor-pointer hover:bg-slate-50 rounded-lg transition">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{background:r.dot}}/>
                        <span className="font-semibold text-slate-700 truncate">{r.t}</span>
                      </div>
                      <div className="w-12 text-center text-slate-500 font-semibold">{r.ty}</div>
                      <div className="w-16 text-right text-slate-700 font-bold num">{r.n}</div>
                      <div className="w-12 text-center"><Pill tone={r.stTone}>{r.st}</Pill></div>
                      <div className="w-12 text-right text-slate-400 num">{r.d}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
          </div>
          <Footer/>
        </main>
      </div>
    </FrameShell>
  );
};
window.DashboardHome = DashboardHome;

/* ── Mini stat card wrapper ── */
const MiniStatCard = ({title, subtitle, children, onClick}) => (
  <div onClick={onClick} style={{height:'214px'}} className={`rounded-2xl bg-white border border-slate-200 p-5 h-full flex flex-col ${onClick?'cursor-pointer hover:border-[#3366FF] hover:shadow-[0_8px_24px_-12px_rgba(43,127,255,0.4)] transition':''}`}>
    <div className="flex items-center justify-between">
      <div className="text-[12.5px] font-bold text-slate-700">{title}</div>
      {subtitle ? <div className="text-[10.5px] text-slate-400">{subtitle}</div>
                : onClick && <Icon name="chevR" className="w-3.5 h-3.5 text-slate-300" sw={2.4}/>}
    </div>
    <div className="mt-3 flex-1 grid place-items-center content-center">{children}</div>
  </div>
);

/* ── Sparkline ── */
const Sparkline = () => (
  <svg viewBox="0 0 220 90" className="w-full h-[90px]" preserveAspectRatio="none">
    <defs>
      <linearGradient id="spGrad" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%"  stopColor="#3366FF" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#3366FF" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M0 70 L40 60 L80 50 L120 38 L160 28 L200 14 L220 22 L220 90 L0 90 Z" fill="url(#spGrad)"/>
    <path d="M0 70 L40 60 L80 50 L120 38 L160 28 L200 14 L220 22" fill="none" stroke="#3366FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    {[[0,70],[40,60],[80,50],[120,38],[160,28],[200,14],[220,22]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r="2.5" fill="#3366FF"/>
    ))}
  </svg>
);

/* ── Donut chart (success %) ── */
const DonutChart = ({value=96.7}) => {
  const C = 2 * Math.PI * 28;
  const filled = (value/100) * C;
  return (
    <svg width="86" height="86" viewBox="0 0 70 70">
      <circle cx="35" cy="35" r="28" stroke="#E5E7EB" strokeWidth="8" fill="none"/>
      <circle cx="35" cy="35" r="28" stroke="#3366FF" strokeWidth="8" fill="none"
              strokeLinecap="round" strokeDasharray={`${filled} ${C}`}
              transform="rotate(-90 35 35)"/>
      <text x="35" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1A2F6F" fontFamily="Inter">{value}%</text>
    </svg>
  );
};

/* ── Weekly bars ── */
const BarChart = () => {
  const data = [42, 70, 55, 84, 92, 30, 18];
  const labels = ['월','화','수','목','금','토','일'];
  const max = 100;
  return (
    <div className="w-full">
      <div className="flex items-end justify-between h-[64px] gap-1.5">
        {data.map((v,i)=>(
          <div key={i} className="flex-1 rounded-t-md" style={{height:`${(v/max)*100}%`, background: i===4 ? '#3366FF' : '#A4C2FF'}}/>
        ))}
      </div>
      <div className="flex justify-between text-[9.5px] text-slate-400 mt-1.5 font-semibold">
        {labels.map(l=> <span key={l}>{l}</span>)}
      </div>
    </div>
  );
};

/* ── 빠른 발송 card ── */
const QuickSendCard = ({compact=false}) => {
  const { goto } = useNav();
  const [msg, setMsg] = React.useState('');
  const groups = [
    {l:'새 그룹', sym:'+', bg:'#F3F4F6', fg:'#9CA3AF', dashed:true, onClick:()=>goto(28)},
    {l:'마케팅팀', sym:'M', bg:'#3366FF', fg:'#fff'},
    {l:'VIP고객',  sym:'V', bg:'#8B5CF6', fg:'#fff'},
    {l:'전체고객', sym:'A', bg:'#22C55E', fg:'#fff'},
    {l:'신규가입', sym:'N', bg:'#F59E0B', fg:'#fff'},
  ];
  const send = () => {
    if (!msg.trim()) { alert('메시지를 입력해주세요.'); return; }
    goto(16);
  };
  return (
    <div className={`rounded-2xl bg-white border border-slate-200 ${compact?'p-5 h-full':'p-6'}`}>
      <div className={`${compact?'text-[14px] mb-3':'text-[15px] mb-4'} font-bold text-slate-800`}>빠른 발송</div>
      <div className={`flex items-start ${compact?'gap-2 mb-3 flex-wrap':'gap-4 mb-4'}`}>
        {groups.map((g,i)=>(
          <button key={i} onClick={g.onClick} className="flex flex-col items-center gap-1.5 group">
            <span className={`${compact?'w-9 h-9 text-[12.5px]':'w-11 h-11 text-[14px]'} grid place-items-center rounded-full font-bold ${g.dashed?'border-2 border-dashed':''}`} style={{background:g.bg, color:g.fg}}>{g.sym}</span>
            <span className="text-[10px] text-slate-500 group-hover:text-slate-800 font-semibold whitespace-nowrap">{g.l}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="메시지를 입력하세요..." className={`flex-1 min-w-0 ${compact?'h-9 px-3 text-[12px]':'h-11 px-4 text-[13px]'} rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#3366FF] outline-none transition`}/>
        <button onClick={send} className={`${compact?'h-9 px-3.5 text-[12px]':'h-11 px-5 text-[13px]'} rounded-lg bg-[#3366FF] text-white font-bold hover:bg-[#2855dd] transition shrink-0`}>발송</button>
      </div>
    </div>
  );
};

window.MiniStatCard = MiniStatCard;
window.Sparkline = Sparkline;
window.DonutChart = DonutChart;
window.BarChart = BarChart;
window.QuickSendCard = QuickSendCard;

/* ── 공지사항 card ── */
const NoticeCard = () => {
  const { goto } = useNav();
  const notices = [
    {t:'불법 스팸 전송금지 안내',   tag:'중요', tone:'red',   d:'2024-12-12'},
    {t:'이용약관 변경 안내',        tag:'안내', tone:'blue',  d:'2024-08-27'},
    {t:'발신번호 등록 변경 안내',   tag:'안내', tone:'blue',  d:'2022-07-28'},
    {t:'시스템 정기점검 안내',      tag:'점검', tone:'slate', d:'2020-11-13'},
  ];
  const toneCls = {
    red:  'bg-red-50 text-red-600',
    blue: 'bg-[#EFF6FF] text-[#3366FF]',
    slate:'bg-slate-100 text-slate-500',
  };
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col" style={{height:'250px'}}>
      <div className="flex items-center justify-between mb-1">
        <div className="text-[14px] font-bold text-slate-800 inline-flex items-center gap-2">
          <Icon name="bell" className="w-4 h-4 text-[#3366FF]" sw={2}/>공지사항
        </div>
        <button onClick={()=>goto(30)} className="text-[12px] text-slate-500 hover:text-[#3366FF] font-semibold">전체 보기</button>
      </div>
      <ul className="mt-2 divide-y divide-slate-100 flex-1 flex flex-col justify-center">
        {notices.map((n,i)=>(
          <li key={i} onClick={()=>goto(30)} className="flex items-center gap-3 py-2.5 -mx-2 px-2 rounded-lg cursor-pointer hover:bg-slate-50 transition group">
            <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded shrink-0 ${toneCls[n.tone]}`}>{n.tag}</span>
            <span className="flex-1 min-w-0 text-[13px] font-semibold text-slate-700 truncate group-hover:text-[#3366FF] transition">{n.t}</span>
            <span className="text-[11px] text-slate-400 num shrink-0">{n.d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

window.NoticeCard = NoticeCard;
