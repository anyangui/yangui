/* Biz SMS — shared chrome: PromoBar, PublicHeader (with mega menu), DashboardSidebar, Footer, Breadcrumb, Login state */

/* Global navigation + login state */
const NavCtx = React.createContext({ loggedIn: false, login: () => {}, logout: () => {}, goto: (n) => {}, userType: 'demo', profile: null });
window.NavCtx = NavCtx;
const useNav = () => React.useContext(NavCtx);
window.useNav = useNav;

/* ── 로그인 사용자 프로필 ──────────────────────────────────────────────
   두 가지 로그인 경로(데모 체험 / 일반 로그인)에 따라 서로 다른 신원·계정 정보를
   사용한다. 화면 구성·데이터는 동일하고, 사용자 이름/프로필/계정 메타만 달라진다.
   - demo : '데모 계정으로 체험' 버튼 → 데모 사용자 (이름 옆 데모 배지)
   - user : '로그인 하기'/회원가입 → 실제 활성 계정 (배지 없음) */
const USER_PROFILES = {
  demo: { type:'demo', name:'데모 사용자', email:'demo@bizmunja.co.kr', initials:'데',
          unit:'SMS 15원/건', phone:'010-2896-1361', account:'우리 1002-XXX-XXXX', balance:'2,847' },
  user: { type:'user', name:'김민서', company:'(주)넥소라', email:'minseo.kim@nexora.co.kr', initials:'김',
          unit:'SMS 13원/건', phone:'010-4827-9150', account:'국민 484902-01-573829', balance:'128,500' },
};
window.USER_PROFILES = USER_PROFILES;
/* 컴포넌트에서 안전하게 프로필을 얻기 위한 헬퍼 (context 미설정 시 데모로 폴백) */
const useProfile = () => (useNav().profile || USER_PROFILES.demo);
window.useProfile = useProfile;
/* 데모 사용자 이름 옆 작은 배지 */
const DemoBadge = ({className=''}) => (
  <span className={`inline-flex items-center shrink-0 px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-700 text-[9.5px] font-extrabold tracking-wide leading-none ${className}`}>DEMO</span>
);
window.DemoBadge = DemoBadge;

/* 통일된 이용안내 항목 마커 — 작은 체크 아이콘 배지 (아이콘 옆 폰트 배열) */
const GuideDot = ({className=''}) => (
  <span className={`mt-0.5 shrink-0 w-4 h-4 grid place-items-center ${className}`}>
    <Icon name="check" className="w-3.5 h-3.5 text-[#3366FF]" sw={2.6}/>
  </span>
);
window.GuideDot = GuideDot;

const Logo = ({className='h-7', onClick, brandClass='text-brand-navy'}) => (
  <button onClick={onClick} className="inline-flex items-center gap-2 group">
    <span className="inline-grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#60A5FA] to-[#3366FF] text-white shadow-md group-hover:shadow-lg transition">
      <Icon name="chatBubble" className="w-5 h-5" sw={2.4}/>
    </span>
    <span className="text-[22px] font-black tracking-tight">
      <span className={brandClass}>Biz</span>
      <span className="ml-1 text-[#3366FF]">SMS</span>
    </span>
  </button>
);
window.Logo = Logo;

/* Top nav config — each item links to a frame & has submenu items */
const NAV = [
  { k: 'guide', l: '서비스 안내', icon:'file', frame: 3,  children: [
    { l: '서비스 안내', frame: 3 },
    { l: '이용가이드',  frame: 4 },
  ]},
  { k: 'send', l: '문자 발송', icon:'paperplane', frame: 16, children: [
    { l: '일반 문자', frame: 16 },
    { l: '광고 문자', frame: 17 },
  ]},
  { k: 'pay', l: '요금 충전', icon:'creditcard', frame: 24, needsAuth: true, children: [
    { l: '요금 충전',     frame: 24, needsAuth: true },
    { l: '계산서 안내',    frame: 20, needsAuth: true },
  ]},
  { k: 'addr', l: '주소록', icon:'users', frame: 18, needsAuth: true, children: [
    { l: '주소록 관리', frame: 18, needsAuth: true },
    { l: '주소록 등록', frame: 28, needsAuth: true },
  ]},
  { k: 'res', l: '전송 결과', icon:'bar', frame: 25, needsAuth: true, children: [
    { l: '예약 관리', frame: 27, needsAuth: true },
    { l: '문자 전송 결과', frame: 25, needsAuth: true },
    { l: '알림톡', frame: 43, needsAuth: true },
  ]},
  { k: 'cs', l: '고객 센터', icon:'headset', frame: 9, children: [
    /* 고객센터는 로그인 없이도 열람 가능한 공개 메뉴.
       frame = 비로그인(공개) 페이지, authFrame = 로그인(데모 대시보드) 페이지. */
    { l: '자주 찾는 질문', frame: 9,  authFrame: 33 },
    { l: '1:1 상담',     frame: 10, authFrame: 32 },
    { l: '공지사항',     frame: 12, authFrame: 30 },
    { l: '이벤트',       frame: 13, authFrame: 31 },
  ]},
  { k: 'my', l: '마이페이지', icon:'user', frame: 36, needsAuth: true, children: [
    { l: '서비스 관리',    frame: 36, needsAuth: true },
    { l: '발신번호 등록', frame: 34, needsAuth: true },
    { l: '나의 정보 관리',  frame: 37, needsAuth: true },
    { l: '비밀번호 변경',  frame: 35, needsAuth: true },
    { l: '사용요금 내역',   frame: 39, needsAuth: true },
    { l: '서비스 탈퇴',   frame: 40, needsAuth: true },
  ]},
];
window.NAV = NAV;

/* Promo bar — 상단 이벤트 배너 (요청에 따라 비활성화) */
const PromoBar = () => null;
window.PromoBar = PromoBar;

/* ── Mobile / tablet drawer used by both PublicHeader and DashboardTopbar ── */
const MobileDrawer = ({open, onClose, items, onNav, footer}) => {
  if (!open) return null;
  return (
    <div className="ham-drawer">
      <div className="scrim" onClick={onClose}/>
      <aside className="panel flex flex-col">
        <div className="h-[64px] px-5 flex items-center justify-between border-b border-slate-100">
          <Logo onClick={()=>{ onClose(); onNav(2); }}/>
          <button onClick={onClose} className="w-9 h-9 grid place-items-center rounded-full hover:bg-slate-100 text-slate-500" aria-label="닫기">
            <Icon name="closex" className="w-4 h-4" sw={2}/>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-3">
          {items.map(g=>(
            <details key={g.k} className="group px-3 border-b border-slate-100/80" open={true}>
              <summary className="list-none cursor-pointer h-12 px-3 flex items-center text-[14px] font-bold text-slate-800">
                <span className="flex-1">{g.l}</span>
                <Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 group-open:rotate-180 transition" sw={2.4}/>
              </summary>
              <ul className="pb-2">
                {g.children.map(c=>(
                  <li key={c.l}>
                    <button onClick={()=>{ onClose(); onNav(c.frame); }} className="w-full text-left h-10 px-6 rounded-md text-[13px] text-slate-600 hover:text-[#3366FF] hover:bg-[#EFF6FF]">{c.l}</button>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        {footer}
      </aside>
    </div>
  );
};
window.MobileDrawer = MobileDrawer;

/* Public (marketing) top nav — click top item to open mega panel; columns align with parent items */
const PublicHeader = ({activeKey='', promo=true, megaOpen=false, heroAlign=false}) => {
  const { loggedIn, goto, logout } = useNav();
  const profile = useProfile();
  // 모든 공개 페이지의 헤더를 메인(히어로) 페이지와 동일하게 정렬 (max-w-1400 · lg:px-12)
  const containerCls = 'max-w-[1400px] px-6 md:px-8 lg:px-12';
  const [openKey, setOpenKey] = React.useState(megaOpen ? '__all__' : null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSearch, setMobileSearch] = React.useState(false);
  const isOpen = !!openKey;
  const headerRef = React.useRef(null);

  // Close on outside click
  React.useEffect(() => {
    if (!isOpen) return;
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpenKey(null);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [isOpen]);

  const handleTopClick = (item) => {
    setOpenKey(prev => (prev === item.k || prev === '__all__' ? null : item.k));
  };

  const handleSubNav = (item) => {
    setOpenKey(null);
    if (item.needsAuth && !loggedIn) { goto(5); return; }
    // 고객센터처럼 공개/데모 두 버전이 있는 메뉴는 로그인 시 데모(authFrame)로 연결
    const dest = (loggedIn && item.authFrame) ? item.authFrame : item.frame;
    goto(dest);
  };

  const quickActions = [
    { l: '새 문자 작성',   icon: 'pencil',     frame: 16 },
    { l: '발신번호 등록',  icon: 'phone',      frame: 34 },
    { l: '발송 현황 확인', icon: 'bar',        frame: 25 },
    { l: '주소록 관리',    icon: 'users',      frame: 18 },
    { l: '요금 충전',      icon: 'creditcard', frame: 24 },
  ];

  return (
    <header ref={headerRef} className="sticky top-0 w-full bg-white/80 backdrop-blur shadow-[0_5px_20px_-10px_rgba(0,0,0,0.05)] z-40">
      {promo && <PromoBar/>}
      <div className={`${containerCls} mx-auto h-[84px] flex items-center gap-10`}>
        <Logo onClick={()=>{ setOpenKey(null); goto(loggedIn ? 41 : 2); }}/>
        <nav className="pc-only-nav flex items-center gap-8">
          {NAV.map(item=>{
            const itemOpen = openKey === item.k || openKey === '__all__';
            return (
              <button
                key={item.k}
                onClick={()=>handleTopClick(item)}
                className={`relative w-[88px] text-[14px] py-1 whitespace-nowrap transition-colors ${itemOpen||activeKey===item.k?'text-[#3366FF] font-bold':'text-slate-800 font-bold hover:text-[#3366FF]'}`}>
                {item.l}
                {itemOpen && <span className="absolute -bottom-[18px] left-0 right-0 h-0.5 bg-[#3366FF]"/>}
              </button>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {!loggedIn ? (
            <div className="pc-only-nav flex items-center gap-1">
              <button
                onClick={()=>{ setOpenKey(null); goto(5); }}
                className="inline-flex items-center justify-center h-[40px] px-3 text-[14px] font-bold text-brand-navy whitespace-nowrap hover:text-[#3366FF] transition-colors">
                로그인
              </button>
              <button
                onClick={()=>{ setOpenKey(null); goto(5); }}
                className="inline-flex items-center justify-center h-[40px] px-5 rounded-full bg-[#3366FF] hover:bg-[#2855dd] text-white font-bold text-[14px] whitespace-nowrap transition-colors">
                회원가입
              </button>
            </div>
          ) : (
            <button onClick={()=>goto(37)} className="pc-only-nav h-[40px] px-3 rounded-full hover:bg-slate-100 flex items-center gap-2">
              <span className="w-7 h-7 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold">{profile.initials}</span>
              <span className="text-[13px] font-semibold text-slate-800">{profile.name}</span>
              {profile.type==='demo' && <DemoBadge/>}
            </button>
          )}
          {/* Mobile-only compact auth buttons (로그인 / 회원가입) */}
          {!loggedIn && (
            <div className="mobile-only-nav items-center gap-1.5">
              <button onClick={()=>{ setOpenKey(null); goto(5); }} className="h-9 px-3 rounded-full text-[13px] font-bold text-slate-700 hover:bg-slate-100">로그인</button>
              <button onClick={()=>{ setOpenKey(null); goto(5); }} className="h-9 px-3.5 rounded-full text-[13px] font-bold btn-3d text-white">회원가입</button>
            </div>
          )}
          {/* Hamburger — visible on tablet/mobile only */}
          <button onClick={()=>setMobileOpen(true)} className="ham-btn w-10 h-10 place-items-center rounded-full bg-white/70 backdrop-blur-sm text-slate-700 shadow-[0_4px_12px_-2px_rgba(15,23,42,0.15)] hover:bg-slate-50/80 transition" aria-label="메뉴 열기">
            <Icon name="list" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      </div>

      <MobileDrawer
        open={mobileOpen}
        onClose={()=>setMobileOpen(false)}
        items={NAV}
        onNav={(n)=>{ if(!n)return; const it = NAV.flatMap(x=>x.children).find(c=>c.frame===n); if (it?.needsAuth && !loggedIn) return goto(5); goto(n); }}
        footer={
          <div className="p-5 border-t border-slate-100 space-y-2">
            {!loggedIn ? (
              <>
                <button onClick={()=>{ setMobileOpen(false); goto(5); }} className="w-full h-11 rounded-full btn-3d font-bold text-[14px]">무료 체험 시작</button>
                <button onClick={()=>{ setMobileOpen(false); goto(5); }} className="w-full h-11 rounded-full border border-brand-navy text-brand-navy font-bold text-[14px] inline-flex items-center justify-center gap-1.5">
                  <Icon name="user" className="w-3.5 h-3.5" sw={2}/>로그인
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                  <span className="w-9 h-9 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold">{profile.initials}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold text-slate-800 truncate flex items-center gap-1.5">{profile.name}{profile.type==='demo' && <DemoBadge/>}</div>
                    <div className="text-[11px] text-slate-400 truncate">{profile.email}</div>
                  </div>
                </div>
                <button onClick={()=>{ setMobileOpen(false); logout(); }} className="w-full h-11 rounded-full border border-slate-200 text-slate-700 font-bold text-[13px] inline-flex items-center justify-center gap-1.5">
                  <Icon name="logout" className="w-3.5 h-3.5" sw={2}/>로그아웃
                </button>
              </>
            )}
            <div className="text-[11px] text-slate-400 text-center pt-2">고객센터 1599-8898</div>
          </div>
        }
      />

      {/* Mega menu — columns align under each parent nav item; opens only on click */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full bg-white/85 backdrop-blur shadow-[0_25px_30px_-15px_rgba(15,23,42,0.18)] z-50">
          <div className={`${containerCls} mx-auto pt-5 pb-6`}>
            {/* Use the same flex layout as the header so columns line up under their parent nav items */}
            <div className="flex items-start gap-10">
              {/* Logo column spacer (matches the Logo width in the header row) */}
              <div className="w-[124px] shrink-0"/>
              <div className="flex items-start gap-8">
                {NAV.map(item=>{
                  const isCol = openKey === '__all__' || openKey === item.k;
                  return (
                    <div key={item.k} className={`w-[88px] text-center transition-opacity ${isCol?'opacity-100':'opacity-35'}`}>
                      <ul className="space-y-3">
                        {item.children.map(c=>(
                          <li key={c.l}>
                            <button onClick={()=>handleSubNav(c)} className={`text-[13px] leading-tight transition-colors ${c.active?'text-[#3366FF] font-bold':'text-slate-600 hover:text-[#3366FF] hover:font-bold'}`}>
                              {c.l}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick action chips — shown inside the mega panel only */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3 overflow-x-auto">
              <span className="shrink-0 text-[12.5px] font-bold text-brand-navy inline-flex items-center gap-1.5 mr-2">
                <Icon name="bolt" className="w-3.5 h-3.5 text-[#3366FF]" sw={2.4}/>빠른 실행 메뉴
              </span>
              {quickActions.map(a=>{
                const disabled = !loggedIn;
                return (
                  <button
                    key={a.l}
                    onClick={disabled ? undefined : ()=>{ setOpenKey(null); goto(a.frame); }}
                    disabled={disabled}
                    title={disabled ? '로그인 후 이용 가능합니다' : a.l}
                    className={`shrink-0 inline-flex items-center gap-1.5 h-9 px-4 rounded-full border text-[12.5px] font-semibold transition ${
                      disabled
                        ? 'border-slate-150 bg-slate-50 text-slate-400 cursor-not-allowed'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF]'
                    }`}>
                    <Icon name={a.icon} className="w-3.5 h-3.5" sw={2}/>{a.l}
                    {disabled && (
                      <svg viewBox="0 0 24 24" className="w-3 h-3 ml-0.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="11" width="16" height="10" rx="2"/>
                        <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
window.PublicHeader = PublicHeader;

/* Standalone QuickActions retained for compatibility but no longer rendered automatically */
const QuickActions = () => null;
window.QuickActions = QuickActions;

/* Dashboard top bar (logged-in) — Logo LEFT, search center with live results */
const SEARCH_INDEX = [
  {label:'대시보드', sub:'홈', frame:41, keys:'대시보드 홈 home dashboard'},
  {label:'서비스 안내', sub:'서비스', frame:14, keys:'서비스 안내 소개 가이드'},
  {label:'이용가이드', sub:'서비스', frame:15, keys:'이용가이드 사용법 시작 step'},
  {label:'일반문자 발송', sub:'문자 발송', frame:16, keys:'일반문자 SMS LMS MMS 발송 보내기 단문 장문'},
  {label:'광고 문자 발송', sub:'문자 발송', frame:17, keys:'광고 문자 광고 마케팅 발송'},
  {label:'요금충전', sub:'요금충전', frame:24, keys:'요금 충전 충전하기 결제 포인트'},
  {label:'계산서 안내', sub:'요금충전', frame:20, keys:'계산서 안내 세금계산서 현금영수증 입금확인증 발행'},
  {label:'주소록 관리', sub:'주소록', frame:18, keys:'주소록 관리 연락처 고객'},
  {label:'주소록 등록', sub:'주소록', frame:28, keys:'주소록 등록 추가 엑셀'},
  {label:'주소록 등록대행', sub:'주소록', frame:42, keys:'주소록 등록대행 대행 서비스'},
  {label:'예약관리', sub:'전송결과', frame:27, keys:'예약 예약발송 스케줄 관리'},
  {label:'문자 전송결과', sub:'전송결과', frame:25, keys:'전송결과 결과 통계 일반문자 광고 문자 문자'},
  {label:'알림톡 전송결과', sub:'전송결과', frame:43, keys:'알림톡 카카오 카톡 친구톡 전송결과'},
  {label:'자주 찾는 질문', sub:'고객센터', frame:33, keys:'자주찾는질문 FAQ 질문 답변'},
  {label:'1:1 상담', sub:'고객센터', frame:32, keys:'1:1상담 상담 문의 채팅'},
  {label:'공지사항', sub:'고객센터', frame:30, keys:'공지사항 공지 알림'},
  {label:'이벤트', sub:'고객센터', frame:31, keys:'이벤트 프로모션 혜택'},
  {label:'발신번호 등록', sub:'마이페이지', frame:34, keys:'발신번호 등록 번호'},
  {label:'서비스 관리', sub:'마이페이지', frame:36, keys:'서비스관리 요금제 설정 알림'},
  {label:'나의 정보 관리', sub:'마이페이지', frame:37, keys:'나의정보 정보관리 계정 프로필'},
  {label:'비밀번호 변경', sub:'마이페이지', frame:35, keys:'비밀번호 변경 패스워드 보안'},
  {label:'사용요금 내역', sub:'마이페이지', frame:39, keys:'사용요금 요금내역 사용내역 내역 결제 청구 사용 기록'},
  {label:'서비스 탈퇴', sub:'마이페이지', frame:40, keys:'탈퇴 서비스탈퇴 회원탈퇴'},
];
window.SEARCH_INDEX = SEARCH_INDEX;

/* Reusable dashboard search box with live results.
   dropUp: opens the results popover ABOVE the input (used when placed near the
   bottom of the sidebar, above the 고객센터 block). */
const DashboardSearch = ({className='', dropUp=false}) => {
  const { goto } = useNav();
  const [query, setQuery] = React.useState('');
  const [showDrop, setShowDrop] = React.useState(false);
  const ref = React.useRef(null);
  const dropPos = dropUp ? 'bottom-[46px]' : 'top-[46px]';
  const results = React.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return SEARCH_INDEX.filter(it =>
      it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.keys.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);
  React.useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setShowDrop(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" sw={2}/>
      <input
        value={query}
        onChange={e=>{ setQuery(e.target.value); setShowDrop(true); }}
        onFocus={()=>setShowDrop(true)}
        placeholder="검색어를 입력하세요"
        className="w-full h-[40px] rounded-full bg-[#F3F4F6] border border-slate-200 pl-10 pr-3 text-[13px] placeholder-slate-400 outline-none focus:bg-white focus:border-[#3366FF] transition"
      />
      {showDrop && results.length > 0 && (
        <div className={`absolute ${dropPos} left-0 right-0 bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.12)] overflow-hidden z-50`}>
          {results.map((r,i)=>(
            <button key={i} onMouseDown={()=>{ goto(r.frame); setQuery(''); setShowDrop(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F6F8FF] text-left border-b border-slate-50 last:border-0">
              <Icon name="search" className="w-3.5 h-3.5 text-slate-400 shrink-0" sw={2}/>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-slate-800 truncate">{r.label}</div>
                <div className="text-[11px] text-slate-400">{r.sub}</div>
              </div>
              <Icon name="chevR" className="w-3 h-3 text-slate-300 ml-auto shrink-0" sw={2}/>
            </button>
          ))}
        </div>
      )}
      {showDrop && query.trim() && results.length === 0 && (
        <div className={`absolute ${dropPos} left-0 right-0 bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.12)] px-4 py-3 z-50 text-[13px] text-slate-500`}>
          '{query}'에 대한 결과가 없습니다.
        </div>
      )}
    </div>
  );
};
window.DashboardSearch = DashboardSearch;

const DashboardTopbar = ({promo=false, showSearch=true}) => {
  const { goto, logout } = useNav();
  const profile = useProfile();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSearch, setMobileSearch] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [showDrop, setShowDrop] = React.useState(false);
  const searchRef = React.useRef(null);

  const results = React.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return SEARCH_INDEX.filter(it =>
      it.label.toLowerCase().includes(q) ||
      it.sub.toLowerCase().includes(q) ||
      it.keys.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  React.useEffect(() => {
    const onDoc = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowDrop(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const items = (typeof SIDE_NAV !== 'undefined' ? SIDE_NAV : window.SIDE_NAV || [])
    .filter(g=>g.children)
    .map(g=>({ k:g.k, l:g.l, children:g.children }));

  return (
    <header className="chrome-topbar w-full bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-40">
      {promo && <PromoBar/>}
      <div className="h-[72px] px-6 flex items-center gap-4">
        {/* Logo — LEFT aligned (Figma style) */}
        <Logo onClick={()=>goto(2)} className="shrink-0"/>
        {/* Right controls (검색창 + 사용자 정보) — 우측 고정 */}
        <div className="ml-auto flex items-center gap-3">
        {showSearch && (
        <div ref={searchRef} className="pc-only-nav w-[260px] relative">
          <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" sw={2}/>
          <input
            value={query}
            onChange={e=>{ setQuery(e.target.value); setShowDrop(true); }}
            onFocus={()=>setShowDrop(true)}
            placeholder="검색어를 입력하세요"
            className="w-full h-[40px] rounded-full bg-[#F3F4F6] border border-slate-200 pl-10 pr-3 text-[13px] placeholder-slate-400 outline-none focus:bg-white focus:border-[#3366FF] transition"
          />
          {showDrop && results.length > 0 && (
            <div className="absolute top-[46px] left-0 right-0 bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.12)] overflow-hidden z-50">
              {results.map((r,i)=>(
                <button key={i} onMouseDown={()=>{ goto(r.frame); setQuery(''); setShowDrop(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F6F8FF] text-left border-b border-slate-50 last:border-0">
                  <Icon name="search" className="w-3.5 h-3.5 text-slate-400 shrink-0" sw={2}/>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-slate-800 truncate">{r.label}</div>
                    <div className="text-[11px] text-slate-400">{r.sub}</div>
                  </div>
                  <Icon name="chevR" className="w-3 h-3 text-slate-300 ml-auto shrink-0" sw={2}/>
                </button>
              ))}
            </div>
          )}
          {showDrop && query.trim() && results.length === 0 && (
            <div className="absolute top-[46px] left-0 right-0 bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.12)] px-4 py-3 z-50 text-[13px] text-slate-500">
              '{query}'에 대한 결과가 없습니다.
            </div>
          )}
        </div>
        )}
          <button onClick={()=>goto(37)} className="pc-only-nav h-10 px-3 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center gap-2 transition">
            <span className="w-7 h-7 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold">{profile.initials}</span>
            <span className="text-[13px] font-semibold text-slate-800">{profile.name}</span>
            {profile.type==='demo' && <DemoBadge/>}
          </button>
          <button onClick={logout} title="로그아웃" className="pc-only-nav w-10 h-10 grid place-items-center rounded-full hover:bg-slate-100 text-slate-500 transition">
            <Icon name="logout" className="w-4 h-4" sw={2}/>
          </button>
          {/* Mobile: 검색 → 메뉴 순서 (메뉴는 맨 오른쪽) */}
          {showSearch && (
          <button onClick={()=>setMobileSearch(v=>!v)} className="mobile-only-nav w-9 h-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50" aria-label="검색">
            <Icon name={mobileSearch?'closex':'search'} className="w-4 h-4" sw={2}/>
          </button>
          )}
          <button onClick={()=>setMobileOpen(true)} className="ham-btn w-9 h-9 place-items-center rounded-full bg-white/70 backdrop-blur-sm text-slate-700 shadow-[0_4px_12px_-2px_rgba(15,23,42,0.15)] hover:bg-slate-50/80 transition" aria-label="메뉴 열기">
            <Icon name="list" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      </div>
      {/* Mobile search bar — revealed by the 검색 icon */}
      {showSearch && mobileSearch && (
        <div className="lg:hidden px-6 pb-3 -mt-1">
          <div className="relative">
            <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" sw={2}/>
            <input
              value={query}
              onChange={e=>{ setQuery(e.target.value); setShowDrop(true); }}
              placeholder="검색어를 입력하세요"
              autoFocus
              className="w-full h-[44px] rounded-full bg-[#F3F4F6] border border-slate-200 pl-11 pr-3 text-[14px] placeholder-slate-400 outline-none focus:bg-white focus:border-[#3366FF] transition"
            />
            {query.trim() && results.length > 0 && (
              <div className="absolute top-[50px] left-0 right-0 bg-white rounded-xl border border-slate-200 shadow-[0_8px_24px_rgba(15,23,42,0.12)] overflow-hidden z-50">
                {results.map((r,i)=>(
                  <button key={i} onMouseDown={()=>{ goto(r.frame); setQuery(''); setMobileSearch(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F6F8FF] text-left border-b border-slate-50 last:border-0">
                    <Icon name="search" className="w-3.5 h-3.5 text-slate-400 shrink-0" sw={2}/>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-slate-800 truncate">{r.label}</div>
                      <div className="text-[11px] text-slate-400">{r.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <MobileDrawer
        open={mobileOpen}
        onClose={()=>setMobileOpen(false)}
        items={items}
        onNav={(n)=>{ if(n) goto(n); }}
        footer={
          <div className="p-5 border-t border-slate-100 space-y-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
              <span className="w-9 h-9 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold">{profile.initials}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold text-slate-800 truncate flex items-center gap-1.5">{profile.name}{profile.type==='demo' && <DemoBadge/>}</div>
                <div className="text-[11px] text-slate-400 truncate">{profile.email}</div>
              </div>
            </div>
            <button onClick={()=>{ setMobileOpen(false); goto(24); }} className="w-full h-11 rounded-full btn-3d font-bold text-[14px]">충전하기</button>
            <button onClick={()=>{ setMobileOpen(false); logout(); }} className="w-full h-11 rounded-full border border-slate-200 text-slate-700 font-bold text-[13px] inline-flex items-center justify-center gap-1.5">
              <Icon name="logout" className="w-3.5 h-3.5" sw={2}/>로그아웃
            </button>
          </div>
        }
      />
    </header>
  );
};
window.DashboardTopbar = DashboardTopbar;

/* Dashboard sidebar — frame numbers wired to navigation */
const SIDE_NAV = [
  { k:'home',  l:'대시보드',   icon:'grid', frame: 41 },
  { k:'guide', l:'서비스 안내',  icon:'file',  children:[{l:'서비스 안내', frame:14},{l:'이용가이드', frame:15}] },
  { k:'send',  l:'문자 발송',   icon:'paperplane', children:[{l:'일반 문자', frame:16},{l:'광고 문자', frame:17}] },
  { k:'pay',   l:'요금 충전',    icon:'creditcard', children:[{l:'요금 충전', frame:24},{l:'계산서 안내', frame:20}] },
  { k:'addr',  l:'주소록',     icon:'users', children:[{l:'주소록 관리', frame:18},{l:'주소록 등록', frame:28},{l:'주소록 등록대행', frame:42}] },
  { k:'res',   l:'전송 결과',    icon:'bar', badge:5, children:[{l:'예약 관리', frame:27},{l:'문자 전송 결과', frame:25},{l:'알림톡', frame:43}] },
  { k:'cs',    l:'고객 센터',    icon:'headset', children:[{l:'자주 찾는 질문', frame:33},{l:'1:1 상담', frame:32},{l:'공지사항', frame:30},{l:'이벤트', frame:31}] },
  { k:'my',    l:'마이페이지',  icon:'user', children:[
    {l:'서비스 관리',    frame:36},
    {l:'발신번호 등록',   frame:34},
    {l:'나의 정보 관리', frame:37},
    {l:'비밀번호 변경',  frame:35},
    {l:'사용요금 내역',   frame:39},
    {l:'서비스 탈퇴',    frame:40},
  ]},
];

const DashboardSidebar = ({active='guide', activeChild=null, collapsed=false, onToggle}) => {
  const [open, setOpen] = React.useState({[active]:true});
  const { goto, logout } = useNav();
  const profile = useProfile();
  const handleTop = (g) => {
    if (collapsed) { if (g.frame) return goto(g.frame); if (g.children && g.children[0]) return goto(g.children[0].frame); return; }
    if (g.children) setOpen(o=>({...o,[g.k]:!o[g.k]}));
    else if (g.frame) goto(g.frame);
  };
  const QUICKLINKS = [
    {l:'이용가이드',      ic:'book2',   f:15},
    {l:'주소록 등록대행', ic:'users',   f:42},
    {l:'엑셀 가이드',     ic:'file',    f:28},
    {l:'원격지원',        ic:'monitor', f:32},
    {l:'발신번호 등록',   ic:'phone',   f:34},
  ];
  return (
    <aside className={`${collapsed?'w-[76px]':'w-[260px]'} shrink-0 h-full bg-white/80 backdrop-blur-md border-r border-slate-200/70 flex flex-col overflow-hidden transition-[width] duration-200`}>
      {/* 로고 — 계정 카드 위 (상단바 제거로 사이드바 최상단에 배치) */}
      {!collapsed ? (
        <div className="h-[64px] px-4 flex items-center gap-2 shrink-0">
          <div className="flex-1 min-w-0 overflow-hidden"><Logo onClick={()=>goto(2)}/></div>
          <button onClick={onToggle} title="메뉴 접기" className="w-8 h-8 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition shrink-0">
            <Icon name="chevL" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      ) : (
        <div className="h-[64px] px-2.5 flex items-center justify-center shrink-0">
          <button onClick={onToggle} title="메뉴 펼치기" className="w-11 h-11 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition">
            <Icon name="chevR" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      )}
      {/* User card — collapsed: 아이콘 레일 */}
      {collapsed && (
        <div className="px-2.5 pb-3 border-b border-slate-100/70 space-y-1.5">
          <button onClick={()=>goto(37)} title={profile.name} className="w-11 h-11 mx-auto grid place-items-center rounded-full bg-[#3366FF] text-white text-[13px] font-bold">{profile.initials}</button>
          <button onClick={()=>goto(24)} title="충전" className="w-11 h-11 mx-auto grid place-items-center rounded-lg bg-[#EFF6FF] text-[#3366FF] hover:bg-[#E1ECFF] transition">
            <Icon name="bolt" className="w-[18px] h-[18px]" sw={2.2}/>
          </button>
          <button onClick={logout} title="로그아웃" className="w-11 h-11 mx-auto grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-red-500 transition">
            <Icon name="logout" className="w-[18px] h-[18px]" sw={2}/>
          </button>
        </div>
      )}
      {!collapsed && (
      <div className="p-5 pb-4 border-b border-slate-100/70">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 grid place-items-center rounded-full bg-[#3366FF] text-white text-[13px] font-bold">{profile.initials}</div>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-bold text-slate-800 truncate flex items-center gap-1.5">{profile.name}{profile.type==='demo' && <DemoBadge/>}</div>
            <div className="text-[11px] text-slate-400 truncate">{profile.email}</div>
          </div>
          <button onClick={()=>goto(37)} title="프로필" className="w-6 h-6 grid place-items-center rounded text-slate-400 hover:bg-slate-100">
            <Icon name="chevR" className="w-3.5 h-3.5" sw={2}/>
          </button>
        </div>
        {/* Account meta block */}
        {(() => { const _pending = (window.RES_DATA || []).filter(r => r.status === '예약대기').length; return (
        <ul className="mt-4 space-y-2 text-[12px]">
          {[
            {ico:'chart', l:'회원단가', v:<span className="num"><span className="text-slate-700 font-bold">10.0</span><span className="text-slate-300 mx-0.5">/</span><span className="text-slate-700 font-bold">36.0</span><span className="text-slate-300 mx-0.5">/</span><span className="text-slate-700 font-bold">100.0</span><span className="text-slate-400 font-normal">원</span></span>},
            {ico:'phone', l:'내번호',   v:profile.phone},
            {ico:'chatBubble', l:'문자전송', v:<span className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-emerald-600 font-bold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>정상</span>
              {_pending>0 && <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-bold text-[10.5px]">예약대기 {_pending}건</span>}
            </span>},
            {ico:'creditcard', l:'전용계좌', v:profile.account},
          ].map(r=>(
            <li key={r.l} className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                {r.l}
              </span>
              <span className="text-slate-700 font-semibold num truncate text-right">{r.v}</span>
            </li>
          ))}
        </ul>
        ); })()}
        {/* Balance row */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[11px] text-slate-500">잔여</span>
            <span className="text-[20px] font-extrabold text-slate-900 num">{profile.balance}</span>
            <span className="text-[10.5px] text-slate-400">원</span>
          </div>
          <button onClick={()=>goto(24)} className="h-8 px-3 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition">
            <Icon name="bolt" className="w-3 h-3" sw={2.2}/>충전
          </button>
        </div>
        {/* 4-button row */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <button onClick={()=>goto(34)} className="h-9 px-2.5 rounded-lg border border-[#3366FF]/30 bg-[#EFF6FF] text-[#3366FF] text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#E1ECFF] transition">
            <Icon name="phone" className="w-3.5 h-3.5 shrink-0" sw={2}/>발신번호 등록
          </button>
          <button onClick={()=>goto(37)} className="h-9 px-2.5 rounded-lg border border-slate-200 text-slate-600 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition">
            <Icon name="pencil" className="w-3.5 h-3.5 shrink-0" sw={2}/>정보수정
          </button>
          <button onClick={()=>goto(36)} className="h-9 px-2.5 rounded-lg border border-slate-200 text-slate-600 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition">
            <Icon name="settings" className="w-3.5 h-3.5 shrink-0" sw={2}/>서비스관리
          </button>
          <button onClick={logout} className="h-9 px-2.5 rounded-lg border border-slate-200 text-slate-600 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 hover:border-red-300 hover:text-red-500 transition">
            <Icon name="logout" className="w-3.5 h-3.5 shrink-0" sw={2}/>로그아웃
          </button>
        </div>
      </div>
      )}

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto scroll-thin py-3">
        {SIDE_NAV.map((g) => {
          const isOpen = !!open[g.k];
          const isActive = active === g.k;
          if (collapsed) {
            return (
              <div key={g.k} className="px-2.5 py-0.5">
                <button onClick={()=>handleTop(g)} title={g.l} className={`w-full h-11 grid place-items-center rounded-lg relative ${isActive?'text-[#3366FF] bg-[#EFF6FF]':'text-slate-500 hover:bg-slate-50'}`}>
                  <Icon name={g.icon} className="w-4 h-4" sw={2}/>
                  {g.badge && <span className="absolute top-1 right-1.5 w-4 h-4 grid place-items-center rounded-full bg-[#3366FF] text-white text-[9px] font-bold">{g.badge}</span>}
                </button>
              </div>
            );
          }
          return (
            <div key={g.k} className="px-3">
              <button
                onClick={()=>handleTop(g)}
                className={`w-full h-10 px-3 rounded-lg flex items-center gap-2.5 text-[13px] font-semibold ${isActive?'text-[#3366FF] bg-[#EFF6FF]':'text-slate-700 hover:bg-slate-50'}`}
              >
                <Icon name={g.icon} className={`w-4 h-4 ${isActive?'text-[#3366FF]':'text-slate-500'}`} sw={2}/>
                <span className="flex-1 text-left">{g.l}</span>
                {g.badge && <span className="w-5 h-5 grid place-items-center rounded-full bg-[#3366FF] text-white text-[10px] font-bold">{g.badge}</span>}
                {g.children && <Icon name={isOpen?'chevU':'chevD'} className="w-3 h-3 text-slate-400" sw={2.4}/>}
              </button>
              {g.children && isOpen && (
                <div className="pl-9 py-1 space-y-0.5">
                  {g.children.map(c=>(
                    <button onClick={()=>goto(c.frame)} key={c.l} className={`w-full text-left px-3 h-8 leading-8 rounded-md text-[12.5px] ${activeChild===c.l?'text-[#3366FF] font-bold bg-[#EFF6FF]':'text-slate-600 hover:bg-slate-50'}`}>{c.l}</button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 검색 — 바로가기 위 */}
      {!collapsed && (
      <div className="px-4 py-3 border-t border-slate-100/70 shrink-0">
        <DashboardSearch/>
      </div>
      )}

      {/* Quick links */}
      <div className={`${collapsed?'px-2.5':'p-5'} pt-3 pb-3 border-t border-slate-100/70`}>
        {!collapsed && <div className="text-[11px] font-bold text-slate-400 mb-2">바로가기</div>}
        {collapsed ? (
          <div className="space-y-0.5">
            {QUICKLINKS.map(q=>(
              <button key={q.l} onClick={()=>goto(q.f)} title={q.l} className="w-full h-10 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-[#3366FF] transition">
                <Icon name={q.ic} className="w-3.5 h-3.5" sw={2}/>
              </button>
            ))}
          </div>
        ) : (
          <ul className="space-y-2 text-[12.5px] text-slate-600">
            {QUICKLINKS.map(q=>(
              <li key={q.l}><button onClick={()=>goto(q.f)} className="flex items-center gap-2 hover:text-[#3366FF]"><Icon name={q.ic} className="w-3.5 h-3.5 text-slate-400" sw={2}/>{q.l}</button></li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};
window.DashboardSidebar = DashboardSidebar;

/* Breadcrumb (used on most pages under the header) */
const CRUMB_FRAME_MAP = {
  '홈': 41, '대시보드': 41,
  '서비스 안내': 3, '서비스': 3, '이용가이드': 4,
  '문자 발송': 16, '일반문자': 16, '광고 문자': 17,
  '요금충전': 24, '계산서 안내': 20, '사용내역': 39,
  '주소록': 18, '주소록 관리': 18, '주소록 등록': 28, '주소록 등록대행': 42,
  '전송결과': 25, '예약관리': 27, '알림톡': 43,
  '고객센터': 33, '자주 찾는 질문': 33, '1:1 상담': 32, '공지사항': 30, '이벤트': 31,
  '마이페이지': 37, '발신번호 등록': 34, '서비스 관리': 36, '나의 정보 관리': 37, '비밀번호변경': 35, '요금내역': 39, '요금·사용내역': 39, '사용요금 내역': 39, '회원 등급': 38, '서비스탈퇴': 40,
};
window.CRUMB_FRAME_MAP = CRUMB_FRAME_MAP;

const Breadcrumb = ({crumbs=['홈','서비스 안내'], extra=null}) => {
  const { goto, loggedIn } = useNav();
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div className="order-1 flex items-center gap-2 text-[13px] text-slate-500 shrink-0">
        <Icon name="home" className="w-3.5 h-3.5" sw={2}/>
        {crumbs.map((c,i)=>{
          const isLast = i===crumbs.length-1;
          const target = !isLast ? CRUMB_FRAME_MAP[c] : null;
          return (
            <React.Fragment key={i}>
              {i>0 && <Icon name="chevR" className="w-3 h-3 text-slate-300" sw={2}/>}
              {target ? (
                <button onClick={()=>goto(target)} className="hover:text-[#3366FF] hover:underline transition">{c}</button>
              ) : (
                <span className={isLast?'text-slate-700 font-medium':''}>{c}</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
      {extra && <div className="order-3 sm:order-2 w-full sm:w-[320px] sm:ml-auto sm:max-w-[360px]">{extra}</div>}
      <button onClick={()=>{ if (history.length>1) history.back(); else goto(loggedIn ? 41 : 2); }} className="order-2 sm:order-3 ml-auto flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800 shrink-0">
        <Icon name="chevL" className="w-3 h-3" sw={2}/> 이전
      </button>
    </div>
  );
};
window.Breadcrumb = Breadcrumb;

/* Page header — large centered title + subtitle */
const PageTitle = ({title, sub}) => (
  <div className="ui-pagetitle text-center mb-8">
    <h1 className="text-[clamp(30px,3.6vw,42px)] font-black text-[#191F28] tracking-[-0.045em]">{title}</h1>
    {sub && <p className="mt-3 text-[16px] text-[#6B7684]">{sub}</p>}
  </div>
);
window.PageTitle = PageTitle;

/* Tabs row — underline style matching Figma /Page-13 design, equal-width tabs */
const TabRow = ({tabs, active=0, frames, onTabClick}) => {
  const { goto } = useNav();
  return (
    <div className="ui-tabrow flex gap-1 p-1 rounded-full bg-[#F2F4F6] max-w-full overflow-x-auto">
      {tabs.map((t,i)=>{
        const target = frames && frames[i];
        const isActive = i === active;
        const handle = () => {
          if (onTabClick) onTabClick(i);
          if (typeof target === 'number') goto(target);
        };
        return (
          <button key={t} onClick={handle}
            className={`relative flex-1 h-11 px-4 rounded-full text-[14.5px] font-bold whitespace-nowrap transition text-center
              ${isActive ? 'bg-white text-[#191F28] shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'text-[#6B7684] hover:text-[#191F28]'}`}>
            {t}
          </button>
        );
      })}
    </div>
  );
};
window.TabRow = TabRow;

const Pill = ({tone='blue', children}) => {
  const tones = {
    blue: 'bg-[#EFF6FF] text-[#3366FF]',
    navy: 'bg-brand-navy text-white',
    green: 'bg-emerald-50 text-emerald-700',
    red: 'bg-red-50 text-red-600',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-100 text-slate-700',
  };
  return <span className={`inline-flex items-center whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider ${tones[tone]}`}>{children}</span>;
};
window.Pill = Pill;

/* Footer (long, dark, used on public + some dashboard pages) */
const Footer = () => {
  const { goto, loggedIn } = useNav();
  const [emailPopup, setEmailPopup] = React.useState(false);
  // 상단 GNB(NAV)와 동일한 메뉴 구성을 그대로 사용
  const navTo = (item) => {
    if (item.needsAuth && !loggedIn) { goto(5); return; }
    goto((loggedIn && item.authFrame) ? item.authFrame : item.frame);
  };
  const cols = NAV.map(m => [m.l, m.children]);
  return (
    <>
      {/* 이메일 무단수집거부 팝업 */}
      {emailPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{background:'rgba(0,0,0,0.6)'}}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[520px] max-h-[90vh] overflow-y-auto relative">
            <div className="sticky top-0 bg-white border-b border-slate-100 px-7 py-4 flex items-center justify-between z-10">
              <h2 className="text-[16px] font-bold text-slate-900">이메일 무단수집 거부</h2>
              <button onClick={() => setEmailPopup(false)} className="w-8 h-8 grid place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="px-7 py-6">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100 mb-5">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-red-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                <p className="text-[13px] font-bold text-red-700">이메일 무단수집을 거부합니다</p>
              </div>
              <div className="text-[13px] text-slate-700 leading-relaxed space-y-4">
                <p>비즈문자는 웹 서비스 내의 모든 페이지 상에서 이메일 주소 수집 프로그램이나 그 밖의 기술적 장치 등을 이용하여 이메일 주소를 무단으로 수집되는 것을 거부하며, 이를 위반한 경우 정보통신망법에 의해 형사처벌 됩니다.</p>
                <p>이 점 유념하시기 바랍니다.</p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[12px] text-slate-500 space-y-1.5">
                  <p className="font-bold text-slate-700">관련 법령 안내</p>
                  <p>「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제50조의2(전자우편주소의 무단 수집행위 등 금지)</p>
                  <p>① 누구든지 전자우편주소의 수집을 거부하는 의사가 명시된 인터넷 홈페이지에서 자동으로 전자우편주소를 수집하는 프로그램 그 밖의 기술적 장치를 이용하여 전자우편주소를 수집하여서는 아니됩니다.</p>
                  <p>② 누구든지 제1항의 규정을 위반하여 수집된 전자우편주소를 판매·유통하여서는 아니됩니다.</p>
                  <p>③ 누구든지 제1항 및 제2항의 규정에 의하여 수집·판매 및 유통이 금지된 전자우편주소임을 알면서 이를 정보 전송에 이용하여서는 아니됩니다.</p>
                  <p className="font-bold text-slate-700 mt-2">위반 시 처벌</p>
                  <p>이를 위반할 시에는 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제74조에 따라 1천만원 이하의 벌금에 처해집니다.</p>
                </div>
                <div className="text-[12px] text-slate-400 border-t border-slate-100 pt-3">
                  <p>(주)피알컴퍼니 | 고객센터: 1599-8898 | rnd@prcompany.co.kr</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#0B1320] text-slate-300 mt-20">
      <div className="max-w-[1400px] mx-auto px-8 pt-14 pb-8">
        {/* 상단: 브랜드 + 메뉴 컬럼 */}
        <div className="grid grid-cols-12 gap-x-8 gap-y-10 footer-grid">
          <div className="col-span-12 lg:col-span-3 footer-brand">
            <Logo brandClass="text-white"/>
            <p className="mt-4 text-[12.5px] text-slate-400 leading-relaxed">신뢰할 수 있는 SMS 서비스로<br/>효과적인 소통을 만들어 드립니다.</p>
            <div className="mt-5 flex items-center gap-2.5">
              <Icon name="headset" className="w-7 h-7 text-white shrink-0" sw={1.8} />
              <div>
                <div className="text-[11px] font-bold tracking-wider text-slate-500">고객센터</div>
                <div className="text-[22px] font-extrabold text-white num tracking-tight leading-tight">1599-8898</div>
              </div>
            </div>
            <div className="text-[11.5px] text-slate-500 mt-1.5">평일 09:00 ~ 18:00 · 주말·공휴일 휴무</div>
            <div className="mt-5 flex items-center gap-2.5">
              <a href="#" aria-label="Instagram" className="w-9 h-9 grid place-items-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition"><Icon name="instagram" className="w-4 h-4" sw={1.6}/></a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 grid place-items-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition"><Icon name="youtube" className="w-4 h-4" sw={1.6}/></a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9 footer-cols">
            <div className="grid grid-cols-7 gap-x-6 gap-y-8 footer-link-grid">
              {cols.map(([h,items])=>(
                <div key={h}>
                  <div className="text-[12.5px] font-bold text-white whitespace-nowrap">{h}</div>
                  <ul className="mt-3 space-y-2 text-[12px] text-slate-500">
                    {items.map((it)=>(
                      <li key={it.l}><button onClick={()=>navTo(it)} className="hover:text-white text-left whitespace-nowrap transition">{it.l}</button></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 정책 링크 */}
        <div className="mt-10 pt-6 border-t border-slate-800/70 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="https://www.prcompany.co.kr/" target="_blank" rel="noopener noreferrer" className="text-[12px] text-slate-400 hover:text-white whitespace-nowrap transition">회사소개</a>
          <button onClick={()=>{ location.hash = '#45-terms'; }} className="text-[12px] text-slate-400 hover:text-white whitespace-nowrap transition">이용약관</button>
          <button onClick={()=>{ location.hash = '#45-privacy'; }} className="text-[12px] text-slate-400 hover:text-white whitespace-nowrap transition">개인정보처리방침</button>
          <button onClick={()=>{ location.hash = '#45-spam'; }} className="text-[12px] text-slate-400 hover:text-white whitespace-nowrap transition">스팸정책</button>
          <button onClick={()=>{ location.hash = '#45-email'; }} className="text-[12px] text-slate-400 hover:text-white whitespace-nowrap transition">이메일무단수집거부</button>
        </div>

        {/* 사업자 정보 + 저작권 */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-y-4 gap-x-8">
          <div className="text-[11.5px] text-slate-500 leading-relaxed">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <span className="text-slate-300 font-semibold">(주)피알컴퍼니</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span>대표이사 : 장관익</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span>사업자번호 : 214-88-08045</span>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              <span>서울특별시 송파구 송파대로 111 파크하비오 205동 504~506호</span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span>TEL : 1599-8898</span>
            </div>
            <div className="mt-3 text-slate-600 text-[11px]">© 2026 Biz SMS. All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};
window.Footer = Footer;

/* Frame wrapper — used by all 39 designs */
const FrameShell = ({title, children, w=1400}) => (
  <section data-screen-label={title} className="mx-auto bg-white frame-shell rounded-2xl overflow-hidden my-10" style={{width: w}}>
    {children}
  </section>
);
window.FrameShell = FrameShell;

/* Dashboard layout wrapper — sticky sidebar + fluid main.
   The sidebar is sticky-positioned below the topbar so the 바로가기 quick links
   stay anchored regardless of how far the user scrolls. Main content uses a
   wider max-width (1480px) so 3-column page layouts (e.g. 일반/광고 문자 발송)
   don't have excessive empty gutters on wide monitors. */
const DashboardLayout = ({active='guide', activeChild=null, crumbs, title, sub, children, promo=true}) => {
  const { loggedIn } = useNav();
  // 상단바를 데스크톱에서 숨기므로 사이드바 sticky 오프셋은 0.
  const topOffset = 0;
  const [collapsed, setCollapsed] = React.useState(()=>{
    try { return localStorage.getItem('bizsms.navCollapsed')==='1'; } catch(e){ return false; }
  });
  const toggleNav = () => setCollapsed(v=>{
    const next = !v;
    try { localStorage.setItem('bizsms.navCollapsed', next?'1':'0'); } catch(e){}
    return next;
  });
  // 비로그인(체험) 접근 시 — 대시보드 사이드바 없이 공개 헤더/푸터로 감싼다.
  if (!loggedIn) {
    return (
      <PublicShell activeKey={active} promo={promo}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 py-10">
          {crumbs && <Breadcrumb crumbs={crumbs}/>}
          {title && <PageTitle title={title} sub={sub}/>}
          {children}
        </div>
      </PublicShell>
    );
  }
  return (
    <>
      <DashboardTopbar promo={promo} showSearch={true}/>
      <div className="flex bg-white" style={{minHeight: `calc(100vh - ${topOffset}px)`}}>
        <div
          className="integrated-mobile-hide-sidebar shrink-0 sticky self-start z-30"
          style={{top: topOffset, height: `calc(100vh - ${topOffset}px)`}}
        >
          <DashboardSidebar active={active} activeChild={activeChild} collapsed={collapsed} onToggle={toggleNav}/>
        </div>
        <main className="flex-1 min-w-0 bg-white flex flex-col">
          <div className="max-w-[1800px] mx-auto px-8 py-8 dashboard-main-inner flex-1 w-full">
            {crumbs && <Breadcrumb crumbs={crumbs}/>}
            {title && <PageTitle title={title} sub={sub}/>}
            {children}
          </div>
          <Footer/>
        </main>
      </div>
    </>
  );
};
window.DashboardLayout = DashboardLayout;

/* ── 통합 세로 메뉴 (공개/메인 화면) ─────────────────────────────────
   관리자(대시보드)와 동일하게 좌측 세로 사이드바 + 상단바 구조로 통일한다. */
const PublicTopbar = ({promo=false, onToggleNav}) => {
  const { loggedIn, goto, logout } = useNav();
  const profile = useProfile();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSearch, setMobileSearch] = React.useState(false);
  return (
    <header className="chrome-topbar w-full bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-40">
      {promo && <PromoBar/>}
      <div className="h-[72px] px-6 flex items-center gap-4">
        <Logo onClick={()=>goto(2)} className="shrink-0"/>
        <div className="ml-auto flex items-center gap-3">
          {loggedIn && (
            <>
              <button onClick={()=>goto(37)} className="pc-only-nav h-10 px-3 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center gap-2 transition">
                <span className="w-7 h-7 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold">{profile.initials}</span>
                <span className="text-[13px] font-semibold text-slate-800">{profile.name}</span>
                {profile.type==='demo' && <DemoBadge/>}
              </button>
              <button onClick={logout} title="로그아웃" className="pc-only-nav w-10 h-10 grid place-items-center rounded-full hover:bg-slate-100 text-slate-500 transition"><Icon name="logout" className="w-4 h-4" sw={2}/></button>
            </>
          )}
          {loggedIn && (
          <button onClick={()=>setMobileSearch(v=>!v)} className="mobile-only-nav w-9 h-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50" aria-label="검색">
            <Icon name={mobileSearch?'closex':'search'} className="w-4 h-4" sw={2}/>
          </button>
          )}
          <button onClick={()=>setMobileOpen(true)} className="ham-btn w-9 h-9 place-items-center rounded-full bg-white/70 backdrop-blur-sm text-slate-700 shadow-[0_4px_12px_-2px_rgba(15,23,42,0.15)] hover:bg-slate-50/80 transition" aria-label="메뉴 열기">
            <Icon name="list" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      </div>
      {loggedIn && mobileSearch && (
        <div className="lg:hidden px-6 pb-3 -mt-1"><DashboardSearch/></div>
      )}
      <MobileDrawer
        open={mobileOpen}
        onClose={()=>setMobileOpen(false)}
        items={NAV}
        onNav={(n)=>{ if(!n)return; const it = NAV.flatMap(x=>x.children).find(c=>c.frame===n); if (it?.needsAuth && !loggedIn) return goto(5); goto(n); }}
        footer={
          <div className="p-5 border-t border-slate-100 space-y-2">
            {!loggedIn ? (
              <>
                <button onClick={()=>{ setMobileOpen(false); goto(5); }} className="w-full h-11 rounded-full btn-3d font-bold text-[14px]">무료 체험 시작</button>
                <button onClick={()=>{ setMobileOpen(false); goto(5); }} className="w-full h-11 rounded-full border border-brand-navy text-brand-navy font-bold text-[14px] inline-flex items-center justify-center gap-1.5"><Icon name="user" className="w-3.5 h-3.5" sw={2}/>로그인</button>
              </>
            ) : (
              <button onClick={()=>{ setMobileOpen(false); logout(); }} className="w-full h-11 rounded-full border border-slate-200 text-slate-700 font-bold text-[13px] inline-flex items-center justify-center gap-1.5"><Icon name="logout" className="w-3.5 h-3.5" sw={2}/>로그아웃</button>
            )}
            <div className="text-[11px] text-slate-400 text-center pt-2">고객센터 1599-8898</div>
          </div>
        }
      />
    </header>
  );
};
window.PublicTopbar = PublicTopbar;

const PublicSidebar = ({activeKey='', collapsed=false, onToggle, hideAuthBox=false}) => {
  const { loggedIn, goto, login, logout } = useNav();
  const profile = useProfile();
  const [open, setOpen] = React.useState({[activeKey]: true});
  const handleTop = (g) => {
    if (collapsed) { if (g.needsAuth && !loggedIn) return goto(5); return goto(g.frame); }
    setOpen(o=>({...o,[g.k]:!o[g.k]}));
  };
  const handleSub = (c) => {
    if (c.needsAuth && !loggedIn) return goto(5);
    goto((loggedIn && c.authFrame) ? c.authFrame : c.frame);
  };
  return (
    <aside className={`${collapsed?'w-[76px]':'w-[260px]'} shrink-0 h-full bg-white/80 backdrop-blur-md border-r border-slate-200/70 flex flex-col overflow-y-auto scroll-thin transition-[width] duration-200`}>
      {/* 로고 — 로그인/계정 영역 위 (상단바 제거로 사이드바 최상단에 배치) */}
      {!collapsed ? (
        <div className="h-[64px] px-4 flex items-center gap-2 shrink-0">
          <div className="flex-1 min-w-0 overflow-hidden"><Logo onClick={()=>goto(2)}/></div>
          <button onClick={onToggle} title="메뉴 접기" className="w-8 h-8 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition shrink-0">
            <Icon name="chevL" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      ) : (
        <div className="h-[64px] px-2.5 flex items-center justify-center shrink-0">
          <button onClick={onToggle} title="메뉴 펼치기" className="w-11 h-11 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition">
            <Icon name="chevR" className="w-4 h-4" sw={2.2}/>
          </button>
        </div>
      )}
      {/* 로그인 / 회원가입 — 메뉴 위 상단 */}
      {!collapsed && !hideAuthBox && (loggedIn ? (
        <div className="p-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 grid place-items-center rounded-full bg-[#3366FF] text-white text-[12px] font-bold shrink-0">{profile.initials}</span>
            <div className="min-w-0 flex-1"><div className="text-[13px] font-bold text-slate-800 truncate flex items-center gap-1.5">{profile.name}{profile.type==='demo'&&<DemoBadge/>}</div><div className="text-[11px] text-slate-400 truncate">{profile.email}</div></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <button onClick={()=>goto(24)} className="h-9 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold hover:bg-[#2855dd] transition">충전하기</button>
            <button onClick={logout} className="h-9 rounded-lg border border-slate-200 text-slate-600 text-[12px] font-bold hover:border-red-300 hover:text-red-500 transition">로그아웃</button>
          </div>
        </div>
      ) : (
        <div className="p-4 border-b border-slate-100">
          <div className="text-[12px] font-bold text-slate-700 mb-2.5">로그인</div>
          <input placeholder="아이디 입력" className="w-full h-10 px-3 mb-2 rounded-lg border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
          <input type="password" placeholder="비밀번호 입력" onKeyDown={e=>{if(e.key==='Enter')login('user');}} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
          <label className="mt-2.5 flex items-center gap-1.5 text-[12px] text-slate-500 cursor-pointer select-none"><input type="checkbox" defaultChecked className="accent-[#3366FF] w-3.5 h-3.5"/>아이디 저장</label>
          <button onClick={()=>login('user')} className="mt-3 w-full h-11 rounded-lg bg-[#3366FF] hover:bg-[#2855dd] text-white text-[14px] font-bold transition">로그인</button>
          <div className="mt-3 flex items-center justify-center gap-2.5 text-[12px] text-slate-500">
            <button onClick={()=>{ location.hash='#5-signup'; }} className="font-semibold hover:text-[#3366FF]">무료회원가입</button>
            <span className="text-slate-200">|</span>
            <button onClick={()=>{ location.hash='#5-find'; }} className="hover:text-[#3366FF]">아이디·비밀번호 찾기</button>
          </div>
        </div>
      ))}
      {collapsed && !loggedIn && !hideAuthBox && (
        <div className="px-2.5 py-2 border-b border-slate-100">
          <button onClick={()=>goto(5)} title="로그인" className="w-full h-11 grid place-items-center rounded-lg bg-[#EFF6FF] text-[#3366FF] hover:bg-[#E1ECFF] transition"><Icon name="user" className="w-[18px] h-[18px]" sw={2}/></button>
        </div>
      )}
      <nav className="py-3">
        {NAV.map((g) => {
          const isOpen = !!open[g.k];
          const isActive = activeKey === g.k;
          if (collapsed) {
            return (
              <div key={g.k} className="px-2.5 py-0.5">
                <button onClick={()=>handleTop(g)} title={g.l} className={`w-full h-11 grid place-items-center rounded-lg ${isActive?'text-[#3366FF] bg-[#EFF6FF]':'text-slate-500 hover:bg-slate-50'}`}>
                  <Icon name={g.icon} className="w-4 h-4" sw={2}/>
                </button>
              </div>
            );
          }
          return (
            <div key={g.k} className="px-3">
              <button
                onClick={()=>handleTop(g)}
                className={`w-full h-11 px-3 rounded-lg flex items-center gap-2.5 text-[13.5px] font-semibold ${isActive?'text-[#3366FF] bg-[#EFF6FF]':'text-slate-700 hover:bg-slate-50'}`}>
                <Icon name={g.icon} className={`w-4 h-4 ${isActive?'text-[#3366FF]':'text-slate-500'}`} sw={2}/>
                <span className="flex-1 text-left">{g.l}</span>
                <Icon name={isOpen?'chevU':'chevD'} className="w-3 h-3 text-slate-400" sw={2.4}/>
              </button>
              {isOpen && (
                <div className="pl-9 py-1 space-y-0.5">
                  {g.children.map(c=>(
                    <button key={c.l} onClick={()=>handleSub(c)} className="w-full text-left px-3 h-8 leading-8 rounded-md text-[12.5px] text-slate-600 hover:bg-slate-50 hover:text-[#3366FF] transition">{c.l}</button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      {/* 하단 — 검색 + 바로가기(고객센터 위) + 고객센터 */}
      <div className="mt-auto">
        {/* 검색 — 바로가기 위 (로그인 시에만 노출) */}
        {!collapsed && loggedIn && (
          <div className="px-4 py-3 border-t border-slate-100/70 shrink-0">
            <DashboardSearch/>
          </div>
        )}
        {/* 바로가기 */}
        <div className={`${collapsed?'px-2.5':'px-3'} pt-3 pb-2 border-t border-slate-100/70`}>
          {!collapsed && <div className="px-2 mb-1.5 text-[10.5px] font-bold tracking-wider text-slate-400">바로가기</div>}
          {[
            {l:'이용가이드',      ic:'book2',   f:15, auth:false},
            {l:'주소록 등록대행', ic:'users',   f:42, auth:true},
            {l:'엑셀 가이드',     ic:'file',    f:28, auth:true},
            {l:'원격지원',        ic:'monitor', f:32, auth:false},
            {l:'발신번호 등록',   ic:'phone',   f:34, auth:true},
          ].map(q=>(
            collapsed ? (
              <button key={q.l} onClick={()=>goto(q.auth&&!loggedIn?5:q.f)} title={q.l}
                className="w-full h-11 grid place-items-center rounded-lg text-slate-400 hover:bg-[#F6F8FF] hover:text-[#3366FF] transition">
                <Icon name={q.ic} className="w-4 h-4" sw={2}/>
              </button>
            ) : (
              <button key={q.l} onClick={()=>goto(q.auth&&!loggedIn?5:q.f)}
                className="w-full flex items-center gap-2.5 h-9 px-2 rounded-lg text-[12.5px] font-medium text-slate-600 hover:bg-[#F6F8FF] hover:text-[#3366FF] transition">
                <Icon name={q.ic} className="w-4 h-4 text-slate-400 shrink-0" sw={2}/>
                <span className="truncate">{q.l}</span>
              </button>
            )
          ))}
        </div>
        {/* 고객센터 */}
        {collapsed ? (
          <div className="px-2.5 py-3 border-t border-slate-100/70">
            <button onClick={()=>goto(loggedIn?32:9)} title={`고객센터 1599-8898 (평일 09:00~18:00)`} className="w-full h-11 grid place-items-center rounded-lg text-[#3366FF] hover:bg-[#F6F8FF] transition">
              <Icon name="headset" className="w-5 h-5" sw={1.8}/>
            </button>
          </div>
        ) : (
          <div className="px-5 py-4 border-t border-slate-100/70">
            <div className="flex items-center gap-2.5">
              <Icon name="headset" className="w-7 h-7 text-[#3366FF] shrink-0" sw={1.8}/>
              <div>
                <div className="text-[10.5px] font-bold tracking-wider text-slate-400">고객센터</div>
                <div className="text-[17px] font-extrabold text-slate-800 num tracking-tight leading-tight">1599-8898</div>
              </div>
            </div>
            <div className="mt-1.5 text-[11px] text-slate-400">평일 09:00 ~ 18:00</div>
          </div>
        )}
      </div>
    </aside>
  );
};
window.PublicSidebar = PublicSidebar;

/* 공개/메인 화면 공용 셸 — 상단바 + 좌측 세로 사이드바 + 본문 + 푸터 */
const PublicShell = ({activeKey='', children, promo=false, hideFooter=false, hideAuthBox=false}) => {
  const topOffset = 0;
  const [collapsed, setCollapsed] = React.useState(()=>{
    try { return localStorage.getItem('bizsms.navCollapsed')==='1'; } catch(e){ return false; }
  });
  const toggleNav = () => setCollapsed(v=>{
    const next = !v;
    try { localStorage.setItem('bizsms.navCollapsed', next?'1':'0'); } catch(e){}
    return next;
  });
  return (
    <>
      <PublicTopbar promo={promo} onToggleNav={toggleNav}/>
      <div className="flex bg-white" style={{minHeight: `calc(100vh - ${topOffset}px)`}}>
        <div className="integrated-mobile-hide-sidebar shrink-0 sticky self-start z-30" style={{top: topOffset, height: `calc(100vh - ${topOffset}px)`}}>
          <PublicSidebar activeKey={activeKey} collapsed={collapsed} onToggle={toggleNav} hideAuthBox={hideAuthBox}/>
        </div>
        <main className="flex-1 min-w-0 bg-white flex flex-col">
          <div className="flex-1">{children}</div>
          {!hideFooter && <Footer/>}
        </main>
      </div>
    </>
  );
};
window.PublicShell = PublicShell;

/* Public layout wrapper */
const PublicLayout = ({activeKey='', crumbs, title, sub, children, promo=false, hideFooter=false, megaOpen=false}) => (
  <PublicShell activeKey={activeKey} promo={promo} hideFooter={hideFooter}>
    <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 py-10">
      {crumbs && <Breadcrumb crumbs={crumbs}/>}
      {title && <PageTitle title={title} sub={sub}/>}
      {children}
    </div>
  </PublicShell>
);
window.PublicLayout = PublicLayout;

/* Section header */
const SectionHead = ({eyebrow, title, sub, eyebrowTone='blue'}) => (
  <div className="text-center mb-10">
    {eyebrow && <Pill tone={eyebrowTone}>{eyebrow}</Pill>}
    <h2 className="mt-4 text-[36px] font-black text-brand-navy tracking-tight">{title}</h2>
    {sub && <p className="mt-3 text-[15px] text-slate-500">{sub}</p>}
  </div>
);
window.SectionHead = SectionHead;
