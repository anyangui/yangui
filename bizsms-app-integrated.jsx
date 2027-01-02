/* Biz SMS — Integrated homepage runner: 시안 뷰어 chrome 없이 각 프레임을 풀스크린으로 렌더 */

/* ── Override FrameShell so frames render full-width instead of as a 1400px card
   ───────────────────────────────────────────────────────────────────────────────
   The original FrameShell wraps every frame in a centered white card. In the
   integrated site we want the page to look like a real website — so we replace
   the wrapper with a transparent fragment. The frames' own internal containers
   (max-w-[1400px] mx-auto) handle the wide-but-bounded layout. */
(function overrideFrameShellForIntegrated() {
  const FrameShellFull = ({ title, children }) =>
    React.createElement(
      'section',
      { 'data-screen-label': title, className: 'bg-white w-full' },
      children
    );
  window.FrameShell = FrameShellFull;
})();

/* FRAMES 메타는 시안 모음과 동일하지만, 여기서는 좌측 시안 네비게이터를 띄우지 않고
   각 프레임의 자체 헤더/사이드바 내비게이션만 사용한다. */
const FRAMES_INT = [
  { n: 2,  comp: 'Frame2'  },
  { n: 3,  comp: 'Frame3'  },
  { n: 4,  comp: 'Frame4'  },
  { n: 5,  comp: 'Frame5'  },
  { n: 6,  comp: 'Frame6'  },
  { n: 7,  comp: 'Frame7'  },
  { n: 8,  comp: 'Frame8'  },
  { n: 9,  comp: 'Frame9'  },
  { n: 10, comp: 'Frame10' },
  { n: 11, comp: 'Frame11' },
  { n: 12, comp: 'Frame12' },
  { n: 13, comp: 'Frame13' },
  { n: 14, comp: 'Frame14' },
  { n: 15, comp: 'Frame15' },
  { n: 16, comp: 'Frame16' },
  { n: 17, comp: 'Frame17' },
  { n: 18, comp: 'Frame18' },
  { n: 19, comp: 'Frame19' },
  { n: 20, comp: 'Frame20' },
  { n: 21, comp: 'Frame21' },
  { n: 22, comp: 'Frame22' },
  { n: 23, comp: 'Frame23' },
  { n: 24, comp: 'Frame24' },
  { n: 25, comp: 'Frame25' },
  { n: 26, comp: 'Frame26' },
  { n: 27, comp: 'Frame27' },
  { n: 28, comp: 'Frame28' },
  { n: 29, comp: 'Frame29' },
  { n: 30, comp: 'Frame30' },
  { n: 31, comp: 'Frame31' },
  { n: 32, comp: 'Frame32' },
  { n: 33, comp: 'Frame33' },
  { n: 34, comp: 'Frame34' },
  { n: 35, comp: 'Frame35' },
  { n: 36, comp: 'Frame36' },
  { n: 37, comp: 'Frame37' },
  { n: 38, comp: 'Frame38' },
  { n: 39, comp: 'Frame39' },
  { n: 40, comp: 'Frame40' },
  { n: 41, comp: 'DashboardHome' },
  { n: 42, comp: 'Frame42' },
  { n: 43, comp: 'Frame43' },
  { n: 44, comp: 'Frame44' },
  { n: 45, comp: 'LegalPage' },
];

const IntegratedApp = () => {
  // 기본 진입은 메인 랜딩(시안 2). 로그인 상태면 대시보드(#41)로.
  const initialHash = location.hash;
  const initiallyLoggedIn = localStorage.getItem('bizsms.loggedIn') === '1';
  const initN = parseInt((initialHash || (initiallyLoggedIn ? '#41' : '#2')).slice(1)) || (initiallyLoggedIn ? 41 : 2);
  const [current, setCurrent] = React.useState(initN);
  const [loggedIn, setLoggedIn] = React.useState(initiallyLoggedIn);
  const [userType, setUserType] = React.useState(localStorage.getItem('bizsms.userType') === 'user' ? 'user' : 'demo');

  // If logged-in user lands on the public landing (#2) with no explicit hash, redirect to dashboard.
  React.useEffect(() => {
    if (initiallyLoggedIn && !initialHash) {
      location.hash = '#41';
    }
  }, []);

  React.useEffect(() => {
    const onHash = () => {
      const n = parseInt((location.hash || '#2').slice(1)) || 2;
      setCurrent(n);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const goto = React.useCallback((n) => {
    if (typeof n !== 'number') return;
    location.hash = '#' + n;
    setCurrent(n);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const login = React.useCallback((type) => {
    const t = type === 'user' ? 'user' : 'demo';
    setUserType(t);
    localStorage.setItem('bizsms.userType', t);
    setLoggedIn(true);
    localStorage.setItem('bizsms.loggedIn', '1');
    // After login, go straight to the new dashboard (Figma Frame 2 design = #41)
    location.hash = '#41';
    setCurrent(41);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  const logout = React.useCallback(() => {
    setLoggedIn(false);
    localStorage.removeItem('bizsms.loggedIn');
    location.hash = '#2';
    setCurrent(2);
  }, []);

  const ctx = React.useMemo(() => ({ loggedIn, login, logout, goto, userType, profile: (window.USER_PROFILES||{})[userType] || null }), [loggedIn, login, logout, goto, userType]);

  const frame = FRAMES_INT.find(f => f.n === current) || FRAMES_INT[0];
  const Comp = window[frame.comp];

  return (
    <NavCtx.Provider value={ctx}>
      <div className="min-h-screen bg-white">
        {Comp ? <Comp/> : (
          <div className="p-20 text-center text-slate-500">시안 {current} 준비 중</div>
        )}
        <CsFab/>
      </div>
    </NavCtx.Provider>
  );
};

/* ── Floating Customer Service FAB (visible on every page) ── */
const CsFab = () => {
  const { goto } = React.useContext(NavCtx);
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const popRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (popRef.current && !popRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('cs@bizmunja.co.kr'); }
    catch(e){ /* fallback */ const t=document.createElement('textarea'); t.value='cs@bizmunja.co.kr'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    setCopied(true); setTimeout(()=>setCopied(false), 1600);
  };

  return (
    <div className="fixed z-[60] right-5 bottom-5 sm:right-7 sm:bottom-7" ref={popRef}>
      {open && (
        <div className="absolute right-0 bottom-[78px] w-[330px] rounded-2xl bg-white border border-slate-200 shadow-[0_18px_48px_rgba(15,23,42,0.18)] overflow-hidden animate-[fadein_.15s_ease-out]">
          {/* 브랜드 그라데이션 헤더 */}
          <div className="relative px-5 pt-5 pb-5 bg-gradient-to-br from-[#60A5FA] to-[#3366FF] text-white">
            <button onClick={()=>setOpen(false)} className="absolute top-3.5 right-3.5 w-7 h-7 grid place-items-center rounded-full bg-white/15 hover:bg-white/25 text-white transition" aria-label="닫기">
              <Icon name="closex" className="w-3.5 h-3.5" sw={2.2}/>
            </button>
            <div className="text-[16px] font-bold leading-snug">무엇을 도와드릴까요?</div>
            <div className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-white/85">
              <Icon name="headset" className="w-3.5 h-3.5" sw={2}/>
              <span className="font-semibold num">1599-8898</span>
              <span className="text-white/50">·</span>
              <span>평일 09:00~18:00</span>
            </div>
          </div>
          {/* 액션 리스트 */}
          <div className="p-3 space-y-1">
            {[
              { ic:'book',       t:'사용자 가이드',   d:'서비스 사용법을 단계별로 안내', frame:15 },
              { ic:'chatBubble', t:'채팅으로 문의하기', d:'상담원과 실시간으로 연결',     frame:10 },
              { ic:'list',       t:'1:1 문의글 남기기', d:'답변은 영업일 기준 1일 이내',   frame:10 },
            ].map((a)=>(
              <button key={a.t} onClick={()=>{ setOpen(false); goto(a.frame); }}
                className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F6F8FF] text-left transition">
                <span className="w-9 h-9 rounded-xl grid place-items-center bg-[#EFF6FF] text-[#3366FF] shrink-0 group-hover:bg-[#3366FF] group-hover:text-white transition-colors">
                  <Icon name={a.ic} className="w-4 h-4" sw={2}/>
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[13.5px] font-bold text-slate-800">{a.t}</span>
                  <span className="block text-[12px] text-slate-400 truncate">{a.d}</span>
                </span>
                <Icon name="arrow" className="w-4 h-4 text-slate-300 group-hover:text-[#3366FF] shrink-0 transition-colors" sw={2}/>
              </button>
            ))}
          </div>
          <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[12.5px] text-slate-500">
            <span>고객센터 이메일</span>
            <span className="font-semibold text-slate-700 num">cs@bizmunja.co.kr</span>
            <button onClick={copyEmail} className="w-6 h-6 grid place-items-center rounded hover:bg-slate-100 text-slate-500" aria-label="복사">
              {copied ? <Icon name="check" className="w-3.5 h-3.5 text-emerald-600" sw={2.4}/> : <Icon name="file" className="w-3.5 h-3.5" sw={2}/>}
            </button>
          </div>
          {copied && <div className="absolute -top-9 right-2 px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11.5px] font-semibold shadow-lg">복사되었습니다</div>}
        </div>
      )}
      <button
        onClick={()=>setOpen(o=>!o)}
        className="relative w-[64px] h-[64px] rounded-2xl bg-[#3366FF] hover:bg-[#2855dd] text-white hover:scale-[1.04] active:scale-[0.97] transition-transform grid place-items-center"
        aria-label="고객센터">
        <span className="flex flex-col items-center justify-center gap-0.5 leading-none">
          <Icon name="chatBubble" className="w-5 h-5" sw={2.4}/>
          <span className="text-[11px] font-bold text-white whitespace-nowrap">고객센터</span>
        </span>
        {open && <span className="absolute inset-0 rounded-2xl bg-white/10"/>}
      </button>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<IntegratedApp/>);
