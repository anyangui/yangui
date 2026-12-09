/* Biz SMS — Frames 2~13 (public marketing & info pages) */

/* ─────── Photo carousel hero (used in frames 2, 6, 7) ─────── */
const HERO_R = window.__resources || {};
const HERO_SLIDES = [
{
  eyebrow: '마케팅 자동화',
  title: '비즈니스를 위한\n스마트 메시징',
  sub: '수만 명의 고객에게 한 번에, 안정적으로 메시지를 전달하세요.',
  micro: '월 1억 건의 발송량을 처리하는 엔터프라이즈급 인프라.',
  bg: 'from-[#dde6ff] via-[#eef2ff] to-[#f5f8ff]',
  art: 'office',
  photo: HERO_R.hero1 || 'assets/hero-slide-1.png',
  pos: 'left 30%'
},
{
  eyebrow: '정밀 타게팅',
  title: '스마트 발송으로\n높은 성과 달성',
  sub: '정확한 타게팅으로 마케팅 ROI를 극대화하세요.',
  micro: '최적화된 마케팅 전략을 위한 최고의 선택.',
  bg: 'from-[#e6f0ff] via-[#f0f6ff] to-[#fafcff]',
  art: 'phone',
  photo: HERO_R.hero2 || 'assets/hero-slide-2.png',
  pos: 'left 30%'
},
{
  eyebrow: '실시간 분석',
  title: '발송 결과를 실시간으로\n확인하고 분석',
  sub: '데이터 기반 마케팅으로 더 나은 결과를 달성하세요.',
  micro: '전송률, 도달률, 응답률까지 한 화면에서.',
  bg: 'from-[#e3ecff] via-[#eef3ff] to-[#f4f7ff]',
  art: 'analytics',
  photo: HERO_R.hero3 || 'assets/hero-slide-3.png',
  pos: 'center 20%'
}];


const HeroArt = ({ kind }) => {
  if (kind === 'office') return (
    <svg viewBox="0 0 720 540" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="o-bg" cx="60%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#dbe4ff" /><stop offset="100%" stopColor="#eef2ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="o-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#f1f5ff" />
        </linearGradient>
      </defs>
      <rect width="720" height="540" fill="url(#o-bg)" />
      <g transform="translate(380 90)">
        <rect width="280" height="170" rx="20" fill="url(#o-card)" stroke="#dbe4ff" />
        <circle cx="32" cy="32" r="14" fill="#3366FF" />
        <rect x="56" y="22" width="120" height="10" rx="5" fill="#0f172a" opacity="0.85" />
        <rect x="56" y="38" width="80" height="8" rx="4" fill="#94a3b8" />
        <rect x="20" y="68" width="220" height="8" rx="4" fill="#cbd5e1" />
        <rect x="20" y="84" width="180" height="8" rx="4" fill="#cbd5e1" />
        <rect x="20" y="100" width="200" height="8" rx="4" fill="#cbd5e1" />
        <rect x="20" y="130" width="92" height="24" rx="12" fill="#3366FF" />
      </g>
      <g transform="translate(490 290)">
        <rect width="190" height="80" rx="16" fill="#ffffff" stroke="#dbe4ff" />
        <rect x="16" y="20" width="40" height="40" rx="10" fill="#3366FF" opacity="0.12" />
        <path d="M30,40 l8,8 l16,-18" stroke="#3366FF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="68" y="22" width="100" height="10" rx="5" fill="#0f172a" opacity="0.85" />
        <rect x="68" y="40" width="70" height="8" rx="4" fill="#94a3b8" />
      </g>
      <g transform="translate(280 220)">
        <rect width="120" height="240" rx="22" fill="#1e293b" />
        <rect x="6" y="8" width="108" height="224" rx="16" fill="#ffffff" />
        <rect x="20" y="34" width="80" height="8" rx="4" fill="#0f172a" opacity="0.85" />
        <rect x="20" y="50" width="50" height="6" rx="3" fill="#94a3b8" />
        <rect x="20" y="76" width="80" height="36" rx="10" fill="#eef2ff" />
        <rect x="28" y="86" width="56" height="6" rx="3" fill="#3366FF" />
        <rect x="28" y="98" width="40" height="6" rx="3" fill="#94a3b8" />
        <rect x="20" y="124" width="80" height="36" rx="10" fill="#eef2ff" />
        <rect x="28" y="134" width="56" height="6" rx="3" fill="#3366FF" />
        <rect x="28" y="146" width="40" height="6" rx="3" fill="#94a3b8" />
        <rect x="20" y="176" width="80" height="36" rx="10" fill="#eef2ff" />
        <rect x="28" y="186" width="56" height="6" rx="3" fill="#3366FF" />
        <rect x="28" y="198" width="40" height="6" rx="3" fill="#94a3b8" />
      </g>
      <circle cx="660" cy="60" r="8" fill="#3366FF" opacity="0.15" />
      <circle cx="630" cy="420" r="14" fill="#a855f7" opacity="0.15" />
      <circle cx="320" cy="120" r="6" fill="#10b981" opacity="0.25" />
    </svg>);

  if (kind === 'phone') return (
    <svg viewBox="0 0 720 540" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="p-bg" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#dbe4ff" /><stop offset="100%" stopColor="#eef2ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="720" height="540" fill="url(#p-bg)" />
      <g transform="translate(360 70)">
        <rect width="220" height="420" rx="34" fill="#0f172a" />
        <rect x="10" y="14" width="200" height="392" rx="24" fill="#ffffff" />
        <rect x="30" y="44" width="100" height="12" rx="6" fill="#0f172a" />
        <rect x="30" y="64" width="60" height="8" rx="4" fill="#94a3b8" />
        <rect x="30" y="100" width="160" height="60" rx="14" fill="#eef2ff" />
        <circle cx="50" cy="130" r="10" fill="#3366FF" />
        <rect x="68" y="116" width="80" height="8" rx="4" fill="#0f172a" />
        <rect x="68" y="130" width="100" height="6" rx="3" fill="#94a3b8" />
        <rect x="68" y="142" width="80" height="6" rx="3" fill="#94a3b8" />
        <rect x="30" y="180" width="160" height="60" rx="14" fill="#dbeafe" />
        <circle cx="50" cy="210" r="10" fill="#3366FF" />
        <rect x="68" y="196" width="80" height="8" rx="4" fill="#0f172a" />
        <rect x="68" y="210" width="100" height="6" rx="3" fill="#475569" />
        <rect x="68" y="222" width="60" height="6" rx="3" fill="#475569" />
        <rect x="30" y="260" width="160" height="60" rx="14" fill="#eef2ff" />
        <circle cx="50" cy="290" r="10" fill="#10b981" />
        <rect x="68" y="276" width="80" height="8" rx="4" fill="#0f172a" />
        <rect x="68" y="290" width="100" height="6" rx="3" fill="#94a3b8" />
        <rect x="30" y="350" width="160" height="32" rx="16" fill="#3366FF" />
        <rect x="78" y="362" width="64" height="8" rx="4" fill="#ffffff" />
      </g>
      <g transform="translate(140 140)" opacity="0.9">
        <rect width="200" height="48" rx="14" fill="#ffffff" stroke="#dbe4ff" />
        <circle cx="24" cy="24" r="10" fill="#a855f7" />
        <rect x="44" y="14" width="100" height="8" rx="4" fill="#0f172a" />
        <rect x="44" y="28" width="120" height="6" rx="3" fill="#94a3b8" />
      </g>
      <g transform="translate(120 240)" opacity="0.9">
        <rect width="180" height="48" rx="14" fill="#ffffff" stroke="#dbe4ff" />
        <circle cx="24" cy="24" r="10" fill="#f97316" />
        <rect x="44" y="14" width="80" height="8" rx="4" fill="#0f172a" />
        <rect x="44" y="28" width="100" height="6" rx="3" fill="#94a3b8" />
      </g>
      <g transform="translate(180 340)" opacity="0.9">
        <rect width="160" height="48" rx="14" fill="#ffffff" stroke="#dbe4ff" />
        <circle cx="24" cy="24" r="10" fill="#10b981" />
        <rect x="44" y="14" width="70" height="8" rx="4" fill="#0f172a" />
        <rect x="44" y="28" width="90" height="6" rx="3" fill="#94a3b8" />
      </g>
      <circle cx="100" cy="100" r="6" fill="#3366FF" opacity="0.4" />
      <circle cx="640" cy="480" r="10" fill="#a855f7" opacity="0.25" />
      <circle cx="660" cy="80" r="8" fill="#10b981" opacity="0.3" />
    </svg>);

  /* analytics */
  return (
    <svg viewBox="0 0 720 540" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="a-bg" cx="55%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#dbe4ff" /><stop offset="100%" stopColor="#eef2ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="a-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3366FF" stopOpacity="0.35" /><stop offset="100%" stopColor="#3366FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="720" height="540" fill="url(#a-bg)" />
      <g transform="translate(260 80)">
        <rect width="400" height="280" rx="20" fill="#ffffff" stroke="#dbe4ff" />
        <rect x="20" y="20" width="120" height="10" rx="5" fill="#0f172a" />
        <rect x="20" y="38" width="80" height="8" rx="4" fill="#94a3b8" />
        <rect x="300" y="20" width="80" height="24" rx="12" fill="#dbeafe" />
        <rect x="316" y="29" width="50" height="6" rx="3" fill="#3366FF" />
        <text x="20" y="100" fontFamily="Inter" fontWeight="800" fontSize="40" fill="#0f172a">128,492</text>
        <path d="M20,220 L60,180 L100,200 L140,150 L180,170 L220,120 L260,140 L300,90 L340,110 L380,60 L380,250 L20,250 Z" fill="url(#a-area)" />
        <path d="M20,220 L60,180 L100,200 L140,150 L180,170 L220,120 L260,140 L300,90 L340,110 L380,60" stroke="#3366FF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[[60, 180], [100, 200], [140, 150], [180, 170], [220, 120], [260, 140], [300, 90], [340, 110], [380, 60]].map(([x, y], i) =>
        <circle key={i} cx={x} cy={y} r="3" fill="#3366FF" />
        )}
      </g>
      <g transform="translate(120 200)">
        <rect width="170" height="100" rx="16" fill="#ffffff" stroke="#dbe4ff" />
        <rect x="16" y="16" width="32" height="32" rx="8" fill="#dbeafe" />
        <circle cx="32" cy="32" r="6" fill="#3366FF" />
        <rect x="16" y="60" width="80" height="14" rx="4" fill="#0f172a" />
        <rect x="16" y="80" width="50" height="6" rx="3" fill="#94a3b8" />
      </g>
      <g transform="translate(120 320)">
        <rect width="170" height="100" rx="16" fill="#ffffff" stroke="#dbe4ff" />
        <rect x="16" y="16" width="32" height="32" rx="8" fill="#dcfce7" />
        <path d="M22,32 l8,8 l16,-16" stroke="#10b981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="16" y="60" width="80" height="14" rx="4" fill="#0f172a" />
        <rect x="16" y="80" width="50" height="6" rx="3" fill="#94a3b8" />
      </g>
      <circle cx="660" cy="80" r="8" fill="#3366FF" opacity="0.25" />
      <circle cx="80" cy="120" r="10" fill="#a855f7" opacity="0.2" />
      <circle cx="640" cy="460" r="6" fill="#10b981" opacity="0.3" />
    </svg>);

};

const HeroCarousel = () => {
  const [idx, setIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const { goto, loggedIn } = useNav();
  const N = HERO_SLIDES.length;

  React.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % N), 6000);
    return () => clearInterval(t);
  }, [playing, N]);

  const s = HERO_SLIDES[idx];

  return (
    <section className="hero-stack bg-white pt-7 pb-3">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
      <div className="relative overflow-hidden rounded-[28px]">
      {/* Backgrounds — fade between slides */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((sl, i) =>
        <div key={i} aria-hidden={i !== idx} className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${sl.bg}`} />
          </div>
        )}
      </div>

      {/* Stage: 2-col grid on desktop, stack on mobile */}
      <div className="relative px-8 md:px-12 hero-stage">
        <div className="grid xl:grid-cols-12 items-center gap-6 xl:gap-8 min-h-[420px] xl:min-h-[520px] py-10 xl:py-0">
          {/* Copy */}
          <div className="xl:col-span-6 hero-copy relative z-10 max-w-[640px]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFF6FF] text-[#3366FF] text-[12px] font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3366FF] animate-pulse" />{s.eyebrow}
            </div>
            <h1 className="mt-5 text-[32px] sm:text-[40px] xl:text-[52px] leading-[1.1] font-black tracking-tight text-brand-navy whitespace-pre-line">{s.title}</h1>
            <p className="mt-4 text-[15px] xl:text-[18px] text-slate-700 font-medium">{s.sub}</p>
            <p className="mt-2 text-[13px] xl:text-[14px] text-slate-500">{s.micro}</p>
            <button onClick={() => goto(loggedIn ? 16 : 5)} className="mt-6 xl:mt-7 inline-flex items-center gap-2 h-11 xl:h-12 px-5 xl:px-6 rounded-full btn-3d text-white font-bold text-[14px] xl:text-[15px]">
              시작하기 <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>

          {/* Art — SVG illustrations, crossfade between slides */}
          <div className="xl:col-span-6 hero-art-col relative h-[240px] sm:h-[320px] xl:h-[480px] xl:absolute xl:right-0 xl:top-0 xl:bottom-0 xl:w-[54%] xl:h-auto overflow-hidden">
            <div className="absolute inset-0 hero-art-area">
              {HERO_SLIDES.map((sl, i) =>
              <div key={i} aria-hidden={i !== idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
                  <HeroArt kind={sl.art} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Controls row */}
        <div className="relative flex items-center justify-between gap-4 pb-6 xl:pb-0 xl:absolute xl:bottom-8 xl:left-12 xl:right-12 hero-controls">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, i) =>
            <button key={i} onClick={() => setIdx(i)} aria-label={`슬라이드 ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-[#3366FF]' : 'w-2 bg-slate-300 hover:bg-slate-400'}`} />
            )}
          </div>
          <div className="flex items-center gap-3.5">
            <button onClick={() => setIdx((i) => (i - 1 + N) % N)} aria-label="이전" className="w-7 h-7 grid place-items-center rounded-full text-slate-400 hover:text-[#3366FF] transition-colors">
              <Icon name="chevL" className="w-4 h-4" sw={2} />
            </button>
            <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? '일시정지' : '재생'} className="w-7 h-7 grid place-items-center rounded-full text-slate-500 hover:text-[#3366FF] transition-colors">
              {playing ?
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg> :
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor"><path d="M7 5v14l12-7z" /></svg>}
            </button>
            <button onClick={() => setIdx((i) => (i + 1) % N)} aria-label="다음" className="w-7 h-7 grid place-items-center rounded-full text-slate-400 hover:text-[#3366FF] transition-colors">
              <Icon name="chevR" className="w-4 h-4" sw={2} />
            </button>
            <div className="ml-0.5 text-[12px] num whitespace-nowrap shrink-0 tracking-wide">
              <span className="font-bold text-[#3366FF]">{idx + 1}</span>
              <span className="text-slate-300 mx-1">/</span>
              <span className="text-slate-400">{N}</span>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </section>);

};
window.HeroCarousel = HeroCarousel;

/* ─────── 메인 하단 섹션 (참고 레이아웃 각색 · Biz SMS 브랜드) ─────── */
const EVENT_BENEFITS = [
  ['단문 최저', '8.2원부터', '가격 상담은 1599-8898로 문의 주세요', 'chatBubble', 'from-[#60A5FA] to-[#3366FF]'],
  ['첫 결제', '2배 적립 이벤트', '첫 결제 시 200% 충전해 드립니다', 'bolt', 'from-[#F472B6] to-[#A855F7]'],
  ['업계 유일', '적립 혜택', '최대 20%의 혜택 및 선물을 드립니다', 'chart', 'from-[#34D399] to-[#10B981]'],
  ['상품권 최대', '50만원 증정!', '매일 쏟아지는 등급별 혜택', 'creditcard', 'from-[#FB923C] to-[#F97316]'],
];
const EventBenefits = () => (
  <section className="bg-white py-20">
    <div className="max-w-[1200px] mx-auto px-8 md:px-12">
      <h2 className="text-[26px] md:text-[30px] font-black text-slate-900 mb-8"><span className="text-[#3366FF]">Biz SMS</span> 파격 이벤트</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {EVENT_BENEFITS.map(([k,t,d,ic,g])=>(
          <div key={t} className="rounded-3xl border border-slate-200 bg-white p-7 text-center hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)] hover:-translate-y-1 transition-all duration-200">
            <span className={`icon-3d inline-grid place-items-center w-16 h-16 mx-auto text-white bg-gradient-to-br ${g}`}><Icon name={ic} className="w-7 h-7" /></span>
            <div className="mt-6 text-[15px] font-bold text-slate-500">{k}</div>
            <div className="text-[22px] font-black text-[#3366FF] leading-tight">{t}</div>
            <p className="mt-3 text-[13px] text-slate-500 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
window.EventBenefits = EventBenefits;

const WHY_CARDS = [
  ['문자 업그레이드!', 'Biz SMS 스마트 문자', '#3366FF', 'chatBubble', 'bg-[#E3F0FF]'],
  ['주소록 등록이 어렵다면?! 대신해 드립니다.', '무료 등록대행', '#6D5AE6', 'users', 'bg-[#EDEBFF]'],
  ['가입비 0원! 신청 당일 사용!', '기업전용 후불 결제', '#8B5CF6', 'creditcard', 'bg-[#F3ECFF]'],
  ['3사 통신사와 직접 연동으로', '정확하고 빠른 발송', '#10B981', 'bolt', 'bg-[#E6FBF4]'],
  ['피해 사례는 이제 그만! 잔액 걱정 없는', '안정적인 서비스 운영', '#EF4444', 'chart', 'bg-[#FBE9F0]'],
  ['국내 최고 보안등급 획득', '보안 걱정 없이 이용하세요', '#3366FF', 'shield', 'bg-[#EAF6EC]'],
];
const WhyBizSms = () => (
  <section className="bg-[#F9FAFB] py-20">
    <div className="max-w-[1200px] mx-auto px-8 md:px-12">
      <h2 className="text-[26px] md:text-[30px] font-black text-slate-900 mb-8"><span className="text-[#3366FF]">Biz SMS</span>를 써야 하는 이유</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {WHY_CARDS.map(([t,sub,c,ic,bg])=>(
          <div key={t} className="rounded-3xl border border-slate-200 bg-white p-5 hover:shadow-lg transition">
            <div className={`rounded-2xl ${bg} h-40 grid place-items-center`}>
              <span className="w-16 h-16 grid place-items-center rounded-2xl bg-white/80 shadow-sm" style={{color:c}}><Icon name={ic} className="w-8 h-8" sw={1.9} /></span>
            </div>
            <h3 className="mt-5 text-[15.5px] font-bold text-slate-900 leading-snug">{t}</h3>
            <div className="mt-1.5 text-[15px] font-black" style={{color:c}}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
window.WhyBizSms = WhyBizSms;

const SUCCESS_STORIES = [
  ['"주소록 때문에 고민이었는데 쉽게 해결했어요!"', '쇼핑몰 담당자 B고객님', '주소록 등록대행도 있고 옮기는 방법도 쉽게 설명되어 있어서 금방 해결할 수 있었어요. 너무 편리합니다!'],
  ['"저렴하게 충전해서 여유롭게 문자 쓰고 있습니다."', '학원 담당자 C씨', '학생 수도 많고 일일이 관리·대응하기 어려웠는데, 가입하고 편해졌어요. 학생별로 나눠 보내기도 쉽고, 일정 맞춰 예약 발송하면 끝입니다.'],
  ['"믿을 수 있는 회사라 선택했습니다."', 'A사 대표 K고객님', '작은 곳들은 충전금 사고가 있는 경우가 있어 믿을 수 있는 곳으로 선택했어요. 이벤트로 여러 선물을 받는 재미도 있네요.'],
  ['"저희 지점 매출이 많이 늘었어요!"', 'L사 점장님', '행사 기간 중 광고 문자를 발송하면 평달보다 3~4배의 매출이 나와 놓칠 수 없는 플랫폼입니다.'],
];
const SuccessStories = () => (
  <section className="bg-[#EFF6FF] py-20">
    <div className="max-w-[1200px] mx-auto px-8 md:px-12 grid xl:grid-cols-[280px_1fr] gap-10 items-start">
      <div className="xl:pt-4">
        <div className="text-[32px] md:text-[38px] font-black text-slate-400 leading-tight"><span className="text-[#3366FF]">Biz SMS</span><br/>3만 고객</div>
        <div className="mt-1 text-[34px] md:text-[44px] font-black text-slate-900 leading-tight">성공 비법!</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SUCCESS_STORIES.map(([q,n,d])=>(
          <div key={n} className="rounded-3xl bg-white p-7 shadow-[0_12px_34px_-22px_rgba(15,23,42,0.45)]">
            <span className="inline-grid place-items-center w-10 h-10 rounded-full bg-[#EFF6FF] text-[#3366FF]"><Icon name="chatBubble" className="w-5 h-5" sw={2} /></span>
            <p className="mt-4 text-[15px] font-black text-[#3366FF] leading-snug">{q}</p>
            <div className="mt-4 pt-4 border-t border-slate-100 text-[14px] font-bold text-slate-900">{n}</div>
            <p className="mt-2 text-[12.5px] text-slate-500 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
window.SuccessStories = SuccessStories;

const FloatingCTA = () => {
  const { goto, loggedIn } = useNav();
  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-40 flex items-center gap-2.5">
      <button onClick={()=>goto(loggedIn?41:5)} className="h-[52px] px-7 rounded-full btn-3d text-white font-bold text-[15px] inline-flex items-center gap-2 shadow-[0_14px_30px_-10px_rgba(51,102,255,0.6)]">회원가입하고 혜택받기 <Icon name="arrow" className="w-4 h-4" /></button>
      <button onClick={()=>goto(loggedIn?24:5)} className="h-[52px] px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-[15px] shadow-[0_14px_30px_-12px_rgba(15,23,42,0.6)] transition">할인 요청</button>
    </div>
  );
};
window.FloatingCTA = FloatingCTA;

/* ─────── Frame 2: 비즈문자 시안 2 — Main landing ─────── */
/* ─────── 후기 캐러셀 (homepage Stories) ─────── */
const FRAME2_TESTIMONIALS = [
{ quote: '비즈 문자 도입 후 고객 응답률이 300% 증가했습니다. 직관적인 인터페이스와 강력한 기능이 인상적이었어요.', name: '김진수', role: '마케팅 팀장 · 테크이노베이션', initials: '진수' },
{ quote: '예약 발송과 대량 발송 덕분에 매장 이벤트 안내가 훨씬 수월해졌습니다. 발송 성공률도 눈에 띄게 높아졌어요.', name: '이서연', role: '점주 · 카페 모먼트', initials: '서연' },
{ quote: '세금계산서·현금영수증 발급까지 한 곳에서 처리되니 회계 업무 부담이 크게 줄었습니다. 추천합니다.', name: '박도현', role: '대표 · 도현커머스', initials: '도현' }];

const Frame2Stories = () => {
  const [idx, setIdx] = React.useState(0);
  const N = FRAME2_TESTIMONIALS.length;
  const t = FRAME2_TESTIMONIALS[idx];
  const go = (d) => setIdx((i) => (i + d + N) % N);
  return (
    <>
      <article className="bg-white rounded-3xl border border-slate-100 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.15)] p-8 sm:p-12">
        <Icon name="quote" className="w-9 h-9 text-blue-200" sw={1} />
        <div className="mt-5 flex items-center gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" className="w-4 h-4 fill-current" sw={1} />)}
        </div>
        <p className="mt-5 text-[18px] leading-[1.7] text-slate-800 font-medium">"{t.quote}"</p>
        <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-white grid place-items-center font-bold">{t.initials}</div>
            <div className="min-w-0">
              <div className="text-[15px] font-bold">{t.name}</div>
              <div className="text-[12px] text-slate-500 truncate">{t.role}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => go(-1)} aria-label="이전 후기" className="w-9 h-9 grid place-items-center rounded-full bg-slate-50 text-slate-600 hover:bg-[#EFF6FF] hover:text-[#3366FF] transition"><Icon name="chevL" className="w-3.5 h-3.5" /></button>
            <button onClick={() => go(1)} aria-label="다음 후기" className="w-9 h-9 grid place-items-center rounded-full bg-slate-50 text-slate-600 hover:bg-[#EFF6FF] hover:text-[#3366FF] transition"><Icon name="chevR" className="w-3.5 h-3.5" /></button>
          </div>
        </div>
      </article>
      <div className="mt-6 flex justify-center gap-1.5">
        {FRAME2_TESTIMONIALS.map((_, i) =>
        <button key={i} onClick={() => setIdx(i)} aria-label={`후기 ${i + 1}`}
        className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-7 bg-[#3366FF]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'}`} />
        )}
      </div>
    </>);

};
window.Frame2Stories = Frame2Stories;

/* ─────── 홈페이지 공지사항 (CLIENT STORIES 대체) ─────── */
const HomeNotices = () => {
  const { goto, loggedIn } = useNav();
  const top = NOTICES.slice(0, 5);
  const seeAll = () => goto(loggedIn ? 30 : 12);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
      {top.map(([t, tone, pill, date], i) => (
        <button key={i} onClick={seeAll}
          className="group w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-[#F6F8FF] transition">
          <Pill tone={tone}>{pill}</Pill>
          <span className="flex-1 min-w-0 truncate text-[15px] font-semibold text-slate-800 group-hover:text-[#3366FF]">{t.replace(/^\[공지\]\s*/, '')}</span>
          <span className="hidden sm:block text-[13px] num text-slate-400 whitespace-nowrap">{date}</span>
          <Icon name="arrow" className="w-4 h-4 text-slate-300 group-hover:text-[#3366FF] shrink-0" sw={2} />
        </button>
      ))}
      <div className="px-6 py-3.5 bg-slate-50/60 text-center">
        <button onClick={seeAll} className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#3366FF] hover:underline">
          공지사항 전체 보기 <Icon name="arrow" className="w-3.5 h-3.5" sw={2} />
        </button>
      </div>
    </div>);
};
window.HomeNotices = HomeNotices;

const Frame2 = () => {
  const { goto, loggedIn } = useNav();
  // 공개 홈페이지의 기능 카드 → 로그인 필요한 대시보드 프레임은 로그인(#5)으로 우회
  const AUTH_FRAMES = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 34, 35, 36, 37, 38, 39, 40, 42, 43, 44];
  const featureNav = (target) => {if (AUTH_FRAMES.includes(target) && !loggedIn) goto(5);else goto(target);};
  return (
    <FrameShell title="02 비즈문자 시안 2">
    <PublicShell activeKey="">
    <LandingV2 />
    </PublicShell>
  </FrameShell>);

};

/* ─────── Reusable: Service Guide body (frames 3, 14, 15, 16) ─────── */
const ServiceGuideBody = ({ frames = [3, 4] }) =>
<>
    <div className="mt-16 pb-16">
      <div className="max-w-[680px]">
        <h2 className="text-[30px] font-black text-slate-900 tracking-tight">주요 서비스 기능</h2>
        <p className="mt-3 text-[16px] text-slate-500 leading-relaxed">비즈 문자의 강력한 기능들로 더 효과적인 비즈니스 커뮤니케이션을 경험하세요.</p>
      </div>

      <div className="mt-10 grid gap-4 feat-grid" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
        {[
      ['대량 문자 발송', '한 번에 수천 명에게 메시지를 전송할 수 있는 강력한 발송 시스템', 'chatBubble', 'from-[#60A5FA] to-[#3366FF]', ['빠른 발송 속도', '실시간 발송 현황', '발송 실패 재전송']],
      ['주소록 관리', '체계적인 고객 정보 관리와 그룹별 분류 기능', 'users', 'from-[#C084FC] to-[#8B5CF6]', ['엑셀 파일 업로드', '그룹별 관리', '중복 번호 제거']],
      ['발송 분석', '상세한 발송 결과 분석과 성과 측정 도구', 'bar', 'from-[#34D399] to-[#10B981]', ['실시간 통계', '성공률 분석', '비용 최적화']],
      ['예약 발송', '원하는 시간에 자동으로 메시지가 발송되는 스케줄링 기능', 'clock', 'from-[#FB923C] to-[#F97316]', ['시간 예약', '반복 발송', '시간대 최적화']],
      ['보안 관리', '개인정보 보호와 데이터 보안을 위한 강력한 보안 시스템', 'shield', 'from-[#F472B6] to-[#A855F7]', ['데이터 암호화', '접근 권한 관리', '발송 로그 관리']]].
      map(([t, d, ic, g, bullets]) =>
      <div key={t} className="p-5 rounded-2xl border border-slate-200 bg-white hover:-translate-y-1 hover:shadow-[0_24px_44px_-24px_rgba(15,23,42,0.3)] hover:border-slate-300 transition-all duration-200">
            <span className={`icon-3d inline-grid place-items-center w-12 h-12 text-white bg-gradient-to-br ${g}`}><Icon name={ic} className="w-5 h-5" /></span>
            <h3 className="mt-5 text-[16px] font-bold text-slate-900">{t}</h3>
            <p className="mt-2 text-[13px] text-slate-500 leading-[1.65]">{d}</p>
            <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-[12.5px] text-slate-700">
              {bullets.map((b) => <li key={b} className="flex items-center gap-2"><Icon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" sw={3} />{b}</li>)}
            </ul>
          </div>
      )}
      </div>
    </div>
  </>;

window.ServiceGuideBody = ServiceGuideBody;

/* ─────── Frame 3 — 서비스 안내 (public) ─────── */
const Frame3 = () => {
  const { loggedIn } = useNav();
  // 로그인 상태에서는 사이드바(세로형 메뉴) 대시보드 버전으로 표시
  if (loggedIn && window.Frame14) return React.createElement(window.Frame14);
  return (
    <FrameShell title="03 비즈문자 시안 3 · 서비스 안내">
    <PublicLayout activeKey="guide" crumbs={['홈', '서비스 안내']} title="서비스 안내" sub="비즈니스 성장을 위한 전문적인 문자 발송 플랫폼 안내입니다." promo={false}>
      <ServiceGuideBody />
    </PublicLayout>
  </FrameShell>);

};

/* ─── Spread-out CTA banner (used by Frame3 + Frame14) ─── */
const CtaWideBanner = () => {
  const { goto } = useNav();
  return (
    <div className="-mx-12 mt-16 cta-wide bg-gradient-to-r from-brand-navy via-[#243a86] to-[#2855dd] text-white relative overflow-hidden">
      <div className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-blue-400/15 blur-[100px]" />
      <div className="absolute -bottom-24 -right-20 w-[420px] h-[420px] rounded-full bg-indigo-400/15 blur-[120px]" />
      <div className="relative max-w-[1400px] mx-auto px-12 py-12 flex items-center gap-8 cta-wide-row">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-bold tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />14일 무료 체험
          </div>
          <h3 className="mt-3 text-[28px] font-black leading-tight tracking-tight">지금 바로 시작해보세요</h3>
          <p className="mt-1.5 text-[13.5px] text-blue-100/85">무료 체험으로 비즈 문자의 강력한 기능을 모두 경험해보세요.</p>
        </div>
        <div className="flex items-center gap-6 cta-wide-feats">
          {[['신용카드 불필요', 'check'], ['설정 즉시 발송', 'bolt'], ['전담 매니저', 'headset']].map(([t, ic]) =>
          <div key={t} className="flex items-center gap-2 text-[12.5px] text-blue-100">
              <span className="w-8 h-8 grid place-items-center rounded-lg bg-white/10 border border-white/15 text-emerald-300"><Icon name={ic} className="w-4 h-4" sw={2.2} /></span>
              <span className="font-semibold whitespace-nowrap">{t}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 cta-wide-actions">
          <button onClick={() => goto(5)} className="h-12 px-7 rounded-full btn-3d-light font-bold text-[14px] inline-flex items-center gap-2 whitespace-nowrap">
            무료 체험 시작 <Icon name="arrow" className="w-4 h-4" />
          </button>
          <button onClick={() => goto(10)} className="h-12 px-5 rounded-full border border-white/30 text-white font-bold text-[13.5px] hover:bg-white/10 whitespace-nowrap">상담 문의</button>
        </div>
      </div>
    </div>);

};
window.CtaWideBanner = CtaWideBanner;

/* ─────── Reusable: 이용가이드 body (frames 4, 5) ─────── */
/* ─────── Reusable: 이용가이드 body — 헬프센터 (frames 4, 15) ─────── */
const GUIDE_CATS = [
{ k: 'signup', label: '회원가입', icon: 'user', topics: [
  { id: 'signup-individual', title: '개인회원 회원가입', steps: [
    '개인회원 가입은 본사·대리점·딜러를 통한 가입 중 한 가지 방법으로 진행됩니다.',
    '본사·대리점·딜러는 각각 고유의 코드를 가지고 있으며, 가입 시 해당하는 코드를 입력하여 가입합니다.',
    '가입 완료 후 피알컴퍼니 본사 또는 해당 대리점에 가입 완료를 통보해야 합니다.',
    '통보가 확인되면 단가 조정 및 회원가입 절차가 최종 완료됩니다.']
  },
  { id: 'signup-dealer', title: '딜러계정 회원가입', steps: [
    '딜러 가입은 피알컴퍼니 본사 또는 대리점과의 계약 하에 진행됩니다.',
    '본사와 각 대리점은 고유의 코드를 가지고 있으며, 가입 시 해당하는 코드를 입력하여 가입합니다.',
    '가입 완료 후 피알컴퍼니 본사 또는 해당 대리점에 가입 완료를 통보합니다.',
    '통보가 확인되면 단가 조정 및 딜러가입 절차가 완료됩니다.']
  },
  { id: 'signup-agency', title: '대리점 회원가입', steps: [
    '대리점 가입은 피알컴퍼니 본사에서 직접 진행하고 있습니다.',
    '대리점 가입을 원하시면 고객센터 1599-8898로 전화하여 문의해 주시기 바랍니다.']
  }]
},
{ k: 'send', label: '문자전송', icon: 'paperplane', topics: [
  { id: 'send-sms', title: '문자 전송 (SMS/LMS/MMS)', go: 16, steps: [
    '문자 발송 > 일반문자 메뉴로 이동합니다.',
    '발신번호를 선택하고, 수신번호를 직접 입력하거나 주소록·엑셀에서 불러옵니다.',
    '메시지 내용을 작성합니다. 90byte 이하는 SMS(단문), 초과 시 자동으로 LMS(장문, 최대 2,000byte)로 전환됩니다.',
    '사진을 첨부하면 MMS(멀티 문자)로 자동 전환되어 이미지와 본문을 함께 보낼 수 있습니다. 이미지는 최대 3장까지 첨부 가능합니다.',
    '즉시 발송 또는 예약 발송을 선택한 후 발송 버튼을 누릅니다.',
    '전송결과 메뉴에서 발송 성공/실패 결과를 확인할 수 있습니다.']
  },
  { id: 'send-ad', title: '광고 문자 전송', go: 17, steps: [
    '문자 발송 > 광고 문자 메뉴로 이동합니다.',
    '광고 문자는 (광고) 표기와 무료 수신거부 번호(080)가 필수입니다.',
    '메시지 내용을 작성하면 광고 표시·수신거부 문구가 자동 삽입됩니다.',
    '수신자를 선택하고 발송 버튼을 누릅니다. 야간(21시~익일8시) 발송은 제한됩니다.']
  }]
},
{ k: 'addr', label: '주소록', icon: 'users', topics: [
  { id: 'addr-manage', title: '주소록 관리', go: 18, steps: [
    '주소록 > 주소록 관리 메뉴로 이동합니다.',
    '그룹별로 연락처를 분류하여 관리할 수 있습니다.',
    '검색·필터로 원하는 연락처를 빠르게 찾을 수 있습니다.']
  },
  { id: 'addr-add', title: '주소록 등록', go: 28, steps: [
    '주소록 > 주소록 등록 메뉴로 이동합니다.',
    '개별 등록 또는 엑셀 파일 일괄 업로드를 선택합니다.',
    '엑셀 양식(이름·전화번호·그룹·메모)에 맞춰 작성 후 업로드합니다.',
    '등록이 어려운 경우 주소록 등록대행 서비스를 무료로 이용할 수 있습니다.']
  }]
},
{ k: 'result', label: '전송결과', icon: 'bar', topics: [
  { id: 'result-view', title: '전송결과 조회', go: 25, steps: [
    '전송결과 메뉴로 이동합니다.',
    '일반문자·광고 문자 탭에서 발송 내역을 확인합니다.',
    '기간·상태별로 필터링하여 성공/실패 건을 조회합니다.',
    '실패 건은 사유를 확인하고 재발송할 수 있습니다.']
  },
  { id: 'result-reserve', title: '예약관리', go: 27, steps: [
    '전송결과 > 예약관리 메뉴로 이동합니다.',
    '예약 발송 목록에서 예정된 발송을 확인합니다.',
    '예약 건을 수정하거나 취소할 수 있습니다.']
  }]
},
{ k: 'pay', label: '요금충전', icon: 'creditcard', topics: [
  { id: 'pay-transfer', title: '무통장입금(요금충전)', go: 24, steps: [
    '요금충전 메뉴에서 무통장입금(가상계좌·전용계좌) 방식을 선택합니다.',
    '충전하실 요금의 금액을 선택합니다. 충전금액은 최저 5,000원 이상만 충전 가능합니다.',
    '입력하신 정보를 확인하고 입금하실 계좌를 선택한 후 충전 버튼을 누릅니다.',
    '무통장입금 신청이 완료되었습니다. 결제내용은 SMS 또는 메일로 발송됩니다.',
    '신청 완료 후 페이지 왼쪽 배너의 입금내역 알림버튼을 눌러 입금확인을 요청하세요. 비즈문자 관리자가 확인하여 충전해 드립니다.']
  },
  { id: 'pay-tax', title: '세금계산서', go: 20, steps: [
    '요금충전 > 세금계산서 메뉴로 이동합니다.',
    '사업자등록번호·상호·대표자명·이메일을 입력하고 발행 요청합니다.',
    '세금계산서는 담당자 확인 후 익일 일괄 발행되며, 등록된 이메일로 전송됩니다.']
  },
  { id: 'pay-cash', title: '현금영수증', go: 21, steps: [
    '요금충전 > 현금영수증 메뉴로 이동합니다.',
    '소득공제용/지출증빙용을 선택하고 휴대폰 번호를 입력합니다.',
    '발행 금액은 요금충전에서 선택한 금액으로 발행됩니다.',
    '현금영수증은 등록된 휴대폰번호로 3영업일 이내 일괄 발행됩니다.']
  },
  { id: 'pay-confirm', title: '입금확인증', go: 22, steps: [
    '요금충전 > 입금확인증 메뉴로 이동합니다.',
    '발생대상 월을 선택하여 입금 내역을 조회합니다.',
    '미리보기 후 PDF 형식으로 다운로드할 수 있습니다.',
    '포인트 결제를 제외한 모든 결제에 대해 입금확인증을 발급할 수 있습니다.']
  },
  { id: 'pay-wait', title: '입금대기', go: 23, steps: [
    '요금충전 > 입금대기 메뉴로 이동합니다.',
    '가상계좌 입금 대기 중인 결제 내역을 확인합니다.',
    '표시된 계좌로 입금하면 1~3분 내에 자동으로 충전됩니다.']
  }]
},
{ k: 'my', label: '마이페이지', icon: 'user', topics: [
  { id: 'my-sender', title: '발신번호 등록', go: 34, steps: [
    '마이페이지 > 발신번호 등록 메뉴로 이동합니다.',
    '본인 명의의 번호를 등록합니다. 사업자등록증으로 대표번호도 등록 가능합니다.',
    '심사는 영업일 기준 1~2일 소요되며, 최대 10개까지 등록할 수 있습니다.']
  },
  { id: 'my-info', title: '나의 정보 관리', go: 37, steps: [
    '마이페이지 > 나의 정보 관리 메뉴로 이동합니다.',
    '기본 정보·사업자 정보를 확인하고 수정할 수 있습니다.',
    '이메일 변경 시 세금계산서·알림 수신 주소가 함께 변경됩니다.']
  }]
}];


window.GUIDE_CATS = GUIDE_CATS;
const UsageGuideBody = ({ activeTab = 1, frames = [3, 4] }) => {
  const { goto } = useNav();
  const [openCat, setOpenCat] = React.useState('signup');
  const [topicId, setTopicId] = React.useState('signup-individual');

  const allTopics = GUIDE_CATS.flatMap((c) => c.topics);
  const topic = allTopics.find((t) => t.id === topicId) || allTopics[0];
  const cat = GUIDE_CATS.find((c) => c.topics.some((t) => t.id === topicId));

  return (
    <>
    <div className="mt-2 pb-16 grid gap-5 items-start" style={{ gridTemplateColumns: '240px 1fr' }}>
      {/* 좌측 카테고리 메뉴 */}
      <aside className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-[13px] font-bold text-slate-800">가이드 메뉴</div>
        <nav className="p-2">
          {GUIDE_CATS.map((c) => {
              const isOpen = openCat === c.k;
              return (
                <div key={c.k}>
                <button onClick={() => setOpenCat(isOpen ? '' : c.k)} className={`w-full h-10 px-3 rounded-lg flex items-center gap-2.5 text-[13px] font-bold transition ${isOpen ? 'text-[#3366FF] bg-[#EFF6FF]' : 'text-slate-700 hover:bg-slate-50'}`}>
                  <Icon name={c.icon} className={`w-4 h-4 ${isOpen ? 'text-[#3366FF]' : 'text-slate-400'}`} sw={2} />
                  <span className="flex-1 text-left">{c.label}</span>
                  <Icon name={isOpen ? 'chevU' : 'chevD'} className="w-3 h-3 text-slate-400" sw={2.4} />
                </button>
                {isOpen &&
                  <div className="pl-9 py-1 space-y-0.5">
                    {c.topics.map((t) =>
                    <button key={t.id} onClick={() => setTopicId(t.id)} className={`w-full text-left px-3 h-8 leading-8 rounded-md text-[12.5px] truncate transition ${topicId === t.id ? 'text-[#3366FF] font-bold bg-[#EFF6FF]' : 'text-slate-600 hover:bg-slate-50'}`}>{t.title}</button>
                    )}
                  </div>
                  }
              </div>);

            })}
        </nav>
      </aside>

      {/* 우측 단계별 가이드 */}
      <div className="space-y-5">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2.5">
            <span className="inline-grid place-items-center w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#3366FF]"><Icon name={cat?.icon || 'book'} className="w-4.5 h-4.5" sw={2} /></span>
            <div>
              <div className="text-[11.5px] font-bold text-[#3366FF] tracking-wider">{cat?.label}</div>
              <h3 className="text-[18px] font-black text-slate-900">{topic.title}</h3>
            </div>
            {topic.go && <button onClick={() => goto(topic.go)} className="ml-auto h-9 px-4 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition inline-flex items-center gap-1.5">바로가기 <Icon name="arrow" className="w-3.5 h-3.5" /></button>}
          </div>
          <div className="p-6">
            <ol className="space-y-3">
              {topic.steps.map((s, i) =>
                <li key={i} className="flex gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#3366FF] text-white text-[12.5px] font-black grid place-items-center shrink-0">{i + 1}</span>
                  <div className="flex-1 pt-0.5">
                    <p className="text-[14px] text-slate-700 leading-relaxed">{s}</p>
                    {i < topic.steps.length - 1 && <div className="mt-3 ml-[-2px] border-l-2 border-dashed border-slate-200 h-2" />}
                  </div>
                </li>
                )}
            </ol>
          </div>
        </div>

        {/* 도움말 박스 */}
        <div className="p-6 rounded-xl bg-[#F6F8FF] border border-[#3366FF]/15 flex items-center gap-4">
          <span className="w-11 h-11 rounded-full bg-[#3366FF] text-white grid place-items-center shrink-0"><Icon name="headset" className="w-5 h-5" sw={2} /></span>
          <div className="flex-1">
            <div className="text-[14px] font-bold text-slate-900">더 자세한 도움이 필요하신가요?</div>
            <div className="text-[12.5px] text-slate-500 mt-0.5">고객센터 1599-8898 (평일 09:00~18:00) 또는 원격지원을 요청하세요.</div>
          </div>
          <button onClick={() => goto(33)} className="h-10 px-5 rounded-lg border border-slate-200 bg-white text-[13px] font-bold text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF] transition">자주 찾는 질문</button>
        </div>
      </div>
    </div>
  </>);

};
window.UsageGuideBody = UsageGuideBody;

/* ─────── Frame 4 — 이용가이드 (public) ─────── */
const Frame4 = () => {
  const { loggedIn } = useNav();
  // 로그인 상태에서는 사이드바(세로형 메뉴) 대시보드 버전으로 표시
  if (loggedIn && window.Frame15) return React.createElement(window.Frame15);
  return (
    <FrameShell title="04 비즈문자 시안 4 · 이용가이드">
    <PublicLayout activeKey="guide" crumbs={['홈', '서비스 안내', '이용가이드']} title="비즈 문자 이용가이드" sub="처음 사용하시는 분도 쉽게 따라할 수 있는 단계별 가이드입니다." promo={false}>
      <UsageGuideBody />
    </PublicLayout>
  </FrameShell>);

};

/* ─────── Frame 5 — 로그인 / 회원가입 (회원구분 포함) ─────── */
const MEMBER_TYPES = [
{
  key: 'agency',
  label: '대리점계정',
  desc: '비즈문자 대리점으로 가입하여\n하위 회원을 관리합니다.',
  icon:
  <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect width="48" height="48" rx="14" fill="#EFF6FF" />
        <rect x="10" y="20" width="28" height="18" rx="3" stroke="#3366FF" strokeWidth="2" fill="white" />
        <rect x="16" y="14" width="16" height="8" rx="2" stroke="#3366FF" strokeWidth="2" fill="white" />
        <rect x="20" y="28" width="8" height="6" rx="1" fill="#BFDBFE" />
        <rect x="14" y="26" width="5" height="4" rx="1" fill="#93C5FD" />
        <rect x="29" y="26" width="5" height="4" rx="1" fill="#93C5FD" />
      </svg>

},
{
  key: 'dealer',
  label: '딜러계정',
  desc: '대리점 소속 딜러로 가입하여\n고객을 유치하고 관리합니다.',
  icon:
  <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect width="48" height="48" rx="14" fill="#EFF6FF" />
        <circle cx="24" cy="19" r="7" stroke="#3366FF" strokeWidth="2" fill="white" />
        <path d="M12 38c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#3366FF" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="34" cy="16" r="4" stroke="#3366FF" strokeWidth="1.5" fill="#BFDBFE" />
        <path d="M38 30c0-3.314-1.79-6-4-6" stroke="#3366FF" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>

},
{
  key: 'individual',
  label: '개인회원\n또는 사업자회원',
  desc: '개인 또는 사업자로 가입하여\n문자 발송 서비스를 이용합니다.',
  icon:
  <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect width="48" height="48" rx="14" fill="#EFF6FF" />
        <circle cx="24" cy="18" r="7" stroke="#3366FF" strokeWidth="2" fill="white" />
        <path d="M12 40c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#3366FF" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>

}];


const Frame5 = () => {
  const { login, goto } = useNav();
  /* steps: 'login' | 'find' | 'signup-select' | 'signup-verify' | 'signup-terms' | 'signup-form' | 'signup-done' */
  const readStepFromHash = () => {
    const h = (location.hash || '').toLowerCase();
    if (h.indexOf('-signup') >= 0) return 'signup-select';
    if (h.indexOf('-find') >= 0) return 'find';
    return 'login';
  };
  const [step, setStep] = React.useState(readStepFromHash);
  const [findTab, setFindTab] = React.useState('id');
  const [findName, setFindName] = React.useState('');
  const [findPhone, setFindPhone] = React.useState('');
  const [findResult, setFindResult] = React.useState(null);
  const [pwEmail, setPwEmail] = React.useState('');
  const [pwPhone, setPwPhone] = React.useState('');
  const [pwSent, setPwSent] = React.useState(false);
  const handleFindId = () => {if (findName && findPhone) setFindResult('biz****@company.com');};
  const handleResetPw = () => {if (pwEmail && pwPhone) setPwSent(true);};
  // 해시(#5-signup / #5-find)가 프레임 5 내에서 바뀌어도 단계를 갱신
  React.useEffect(() => {
    const onHash = () => setStep(readStepFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const [memberType, setMemberType] = React.useState(null);
  const [agencyPopup, setAgencyPopup] = React.useState(false);
  const [verifyCode, setVerifyCode] = React.useState('');
  const [codeVerified, setCodeVerified] = React.useState(false);
  const [agreeTerms, setAgreeTerms] = React.useState(false);
  const [agreePrivacy, setAgreePrivacy] = React.useState(false);
  const [agreeSpam, setAgreeSpam] = React.useState(false);
  const allAgree = agreeTerms && agreePrivacy && agreeSpam;
  const handleDemo = () => {login('demo');};
  const handleLogin = () => {login('user');};
  const handleSelectType = (key) => {
    if (key === 'agency') {setAgencyPopup(true);return;}
    setMemberType(key);
    setVerifyCode('');setCodeVerified(false);
    setAgreeTerms(false);setAgreePrivacy(false);setAgreeSpam(false);
    setStep('signup-verify');
  };
  const handleVerify = () => {if (verifyCode.length >= 4) setCodeVerified(true);};
  const toggleAll = (v) => {setAgreeTerms(v);setAgreePrivacy(v);setAgreeSpam(v);};

  const backLabel = { 'find': '로그인으로', 'signup-select': '로그인으로', 'signup-verify': '회원구분 선택으로', 'signup-terms': '인증코드 입력으로', 'signup-form': '약관동의로', 'signup-done': '' };
  const backTarget = { 'find': 'login', 'signup-select': 'login', 'signup-verify': 'signup-select', 'signup-terms': 'signup-verify', 'signup-form': 'signup-terms' };
  const STEPS = ['약관동의', '회원정보 입력', '가입 완료'];
  const stepIdx = { 'signup-terms': 0, 'signup-form': 1, 'signup-done': 2 };

  return (
    <FrameShell title="05 비즈문자 시안 5 · 로그인">
    <PublicShell activeKey="" hideFooter hideAuthBox>

      {/* ── 대리점 문의 팝업 ── */}
      {agencyPopup &&
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(0,0,0,0.55)' }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[440px] p-8 relative">
            <button onClick={() => setAgencyPopup(false)} className="absolute top-4 right-4 w-8 h-8 grid place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] grid place-items-center">
                <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
                  <rect width="48" height="48" rx="14" fill="#EFF6FF" />
                  <rect x="10" y="20" width="28" height="18" rx="3" stroke="#3366FF" strokeWidth="2" fill="white" />
                  <rect x="16" y="14" width="16" height="8" rx="2" stroke="#3366FF" strokeWidth="2" fill="white" />
                  <rect x="20" y="28" width="8" height="6" rx="1" fill="#BFDBFE" />
                  <rect x="14" y="26" width="5" height="4" rx="1" fill="#93C5FD" />
                  <rect x="29" y="26" width="5" height="4" rx="1" fill="#93C5FD" />
                </svg>
              </div>
              <h2 className="text-[20px] font-bold text-slate-900">대리점 가입 안내</h2>
              <p className="text-[14px] text-slate-600 leading-relaxed">대리점 가입은 피알컴퍼니 본사에서 직접 진행합니다.<br />아래 고객센터로 문의해 주세요.</p>
              <a href="tel:15998898" className="mt-2 flex items-center gap-3 px-6 py-4 rounded-2xl bg-brand-navy text-white text-[24px] font-black tracking-wider w-full justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.99 2.9 2 2 0 012.98 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.09a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>
                ☎ 1599-8898
              </a>
              <p className="text-[12px] text-slate-400">상담시간: 월~금 09:00 ~ 18:00<br />(토·일·공휴일 휴무)</p>
              <button onClick={() => setAgencyPopup(false)} className="mt-2 w-full h-11 rounded-xl border border-slate-200 text-[14px] text-slate-500 hover:bg-slate-50">닫기</button>
            </div>
          </div>
        </div>
      }

      <div className="min-h-screen py-10 px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-start pt-[148px] bg-white">
        <div className={'w-full ' + (step === 'login' || step === 'find' ? 'max-w-[440px]' : step === 'signup-select' ? 'max-w-[820px]' : 'max-w-[860px]')}>

          {/* Brand block */}
          <div className="text-center">
            {step === 'login' &&
            <button onClick={() => goto(2)}
            className="mb-4 flex mx-auto items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                홈페이지로 돌아가기
              </button>
            }
            {step !== 'login' && step !== 'signup-done' &&
            <button onClick={() => setStep(backTarget[step])}
            className="mb-4 flex mx-auto items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                {backLabel[step]} 돌아가기
              </button>
            }
            <button onClick={() => goto(2)} title="홈페이지로 이동" className="inline-block group cursor-pointer">
              <h1 className="text-[32px] font-bold transition-opacity group-hover:opacity-80 text-slate-900">비즈문자</h1>
            </button>
            <p className="mt-2 text-[14px] text-slate-500">
              {step === 'login' ? '비즈니스를 위한 전문 문자발송 서비스' :
              step === 'find' ? '아이디 · 비밀번호 찾기' :
              step === 'signup-select' ? '회원가입 · 회원구분 선택' :
              step === 'signup-done' ? '회원가입이 완료되었습니다' :
              `회원가입 · ${memberType && MEMBER_TYPES.find((m) => m.key === memberType)?.label.replace('\n', ' ')}`}
            </p>
          </div>

          {/* ── LOGIN ── */}
          {step === 'login' &&
          <>
              <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-7">
                <label className="block">
                  <input className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="아이디" />
                </label>
                <label className="block mt-4">
                  <div className="relative">
                    <input type="password" className="w-full h-12 px-4 pr-11 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="비밀번호" />
                    <button className="absolute right-3 top-3.5 text-slate-400"><Icon name="eye" className="w-4 h-4" sw={2} /></button>
                  </div>
                </label>
                <div className="mt-4 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[13px] text-slate-600 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border border-slate-300 accent-[#3366FF]" />로그인 상태 유지
                  </label>
                  <button onClick={()=>setStep('find')} className="text-[13px] font-medium text-[#3366FF]">비밀번호를 잊으셨나요?</button>
                </div>
                <button onClick={handleLogin} className="mt-5 w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">로그인 하기</button>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-px bg-slate-100" />
                  <span className="text-[12px] text-slate-400">또는</span>
                  <div className="flex-1 h-px bg-slate-100" />
                </div>
                <button onClick={() => setStep('signup-select')} className="mt-3 w-full h-12 rounded-xl border-2 border-[#3366FF] text-[#3366FF] font-bold text-[15px] hover:bg-[#EFF6FF] transition-colors">
                  회원가입
                </button>
              </div>
            </>
          }

          {/* ── 아이디 · 비밀번호 찾기 ── */}
          {step === 'find' &&
          <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-7">
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-6">
              {[['id','아이디 찾기'],['pw','비밀번호 찾기']].map(([k,l])=>(
                <button key={k} onClick={()=>{setFindTab(k);setFindResult(null);setPwSent(false);}}
                  className={`h-10 rounded-lg text-[14px] font-bold transition ${findTab===k?'bg-white text-[#3366FF] shadow-sm':'text-slate-500 hover:text-slate-700'}`}>{l}</button>
              ))}
            </div>
            {findTab==='id' ? (
              findResult ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#EFF6FF] grid place-items-center"><Icon name="check" className="w-6 h-6 text-[#3366FF]" sw={2.4}/></div>
                <p className="mt-4 text-[13px] text-slate-500">회원님의 아이디는</p>
                <p className="mt-1 text-[20px] font-black text-brand-navy">{findResult}</p>
                <button onClick={()=>setStep('login')} className="mt-6 w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">로그인 하기</button>
              </div>
              ) : (
              <div className="space-y-4">
                <label className="block">
                  <span className="text-[13px] text-slate-500">이름</span>
                  <input value={findName} onChange={e=>setFindName(e.target.value)} className="mt-1.5 w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="가입자 이름을 입력하세요"/>
                </label>
                <label className="block">
                  <span className="text-[13px] text-slate-500">휴대폰 번호</span>
                  <div className="mt-1.5 flex gap-2">
                    <input value={findPhone} onChange={e=>setFindPhone(e.target.value)} className="flex-1 h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="'-' 없이 입력"/>
                    <button className="h-12 px-4 rounded-xl border border-[#3366FF] text-[#3366FF] text-[13px] font-bold whitespace-nowrap hover:bg-[#EFF6FF] transition">인증요청</button>
                  </div>
                </label>
                <button onClick={handleFindId} className="w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">아이디 찾기</button>
              </div>
              )
            ) : (
              pwSent ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#EFF6FF] grid place-items-center"><Icon name="check" className="w-6 h-6 text-[#3366FF]" sw={2.4}/></div>
                <p className="mt-4 text-[13px] text-slate-500">비밀번호 재설정 링크를 발송했습니다.</p>
                <p className="mt-1 text-[14px] font-bold text-slate-700">{pwEmail}</p>
                <button onClick={()=>setStep('login')} className="mt-6 w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">로그인 하기</button>
              </div>
              ) : (
              <div className="space-y-4">
                <label className="block">
                  <span className="text-[13px] text-slate-500">아이디(이메일)</span>
                  <input value={pwEmail} onChange={e=>setPwEmail(e.target.value)} className="mt-1.5 w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="가입한 아이디를 입력하세요"/>
                </label>
                <label className="block">
                  <span className="text-[13px] text-slate-500">휴대폰 번호</span>
                  <div className="mt-1.5 flex gap-2">
                    <input value={pwPhone} onChange={e=>setPwPhone(e.target.value)} className="flex-1 h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="'-' 없이 입력"/>
                    <button className="h-12 px-4 rounded-xl border border-[#3366FF] text-[#3366FF] text-[13px] font-bold whitespace-nowrap hover:bg-[#EFF6FF] transition">인증요청</button>
                  </div>
                </label>
                <button onClick={handleResetPw} className="w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">비밀번호 재설정</button>
              </div>
              )
            )}
          </div>
          }
          {step === 'signup-select' &&
          <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-8">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-[18px] font-bold text-slate-900">회원구분</h2>
                <span className="text-[12px] text-slate-400 bg-slate-100 px-3 py-1 rounded-full">해당하는 회원 유형을 선택해 주세요.</span>
              </div>
              <p className="text-[13px] text-slate-500 mb-6">회원님이 선택하신 종류에 따라 단가(가격)에 차이가 있습니다. 반드시 해당하는 경우를 선택하여 주세요.</p>
              <div className="grid grid-cols-3 gap-5">
                {MEMBER_TYPES.map((mt) =>
              <button key={mt.key} onClick={() => handleSelectType(mt.key)}
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-slate-100 hover:border-[#3366FF] hover:bg-[#EFF6FF] transition-all text-center">
                    <div className="group-hover:scale-110 transition-transform">{mt.icon}</div>
                    <div className="text-[15px] font-bold text-slate-800 whitespace-pre-line leading-snug">{mt.label}</div>
                    <div className="text-[12px] text-slate-500 whitespace-pre-line leading-relaxed">{mt.desc}</div>
                    <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-bold text-[#3366FF]">
                      {mt.key === 'agency' ? '문의하기' : '가입하기'}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
                    </span>
                  </button>
              )}
              </div>
              <div className="mt-4 text-center text-[13px] text-slate-500">
                이미 계정이 있으신가요? <button onClick={() => setStep('login')} className="font-bold text-[#3366FF]">로그인</button>
              </div>
            </div>
          }

          {/* ── SIGNUP: 인증코드 입력 ── */}
          {step === 'signup-verify' && memberType && (() => {
            const mt = MEMBER_TYPES.find((m) => m.key === memberType);
            return (
              <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-7">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                  {mt.icon}
                  <div>
                    <div className="text-[15px] font-bold text-slate-900 whitespace-pre-line leading-snug">{mt.label}</div>
                    <div className="text-[12px] text-slate-400">회원가입 · 인증코드 입력</div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 mb-6">
                  <p className="text-[13px] font-bold text-[#3366FF] mb-1">인증코드 입력</p>
                  <p className="text-[12px] text-slate-500">담당자로부터 받은 인증코드를 입력하세요.<br />인증코드가 없으신 경우 고객센터 <strong>1599-8898</strong>로 문의해 주세요.</p>
                </div>
                <label className="block">
                  <span className="text-[13px] text-slate-600 font-medium">인증코드</span>
                  <div className="mt-2 flex gap-2">
                    <input value={verifyCode} onChange={(e) => setVerifyCode(e.target.value)}
                    className={`flex-1 h-12 px-4 rounded-xl bg-slate-50 border text-[14px] outline-none transition-colors ${codeVerified ? 'border-green-400 bg-green-50' : 'border-slate-200 focus:border-[#3366FF]'}`}
                    placeholder="인증코드를 입력하세요" maxLength={12} />
                    <button onClick={handleVerify}
                    className={`h-12 px-5 rounded-xl text-[14px] font-bold transition-colors ${codeVerified ? 'bg-green-500 text-white' : 'bg-brand-navy text-white hover:bg-[#1a2b6b]'}`}>
                      {codeVerified ? '✓ 확인됨' : '확 인'}
                    </button>
                  </div>
                  {codeVerified && <p className="mt-2 text-[12px] text-green-600 font-medium">✓ 인증코드가 확인되었습니다.</p>}
                  {!codeVerified && verifyCode.length > 0 && verifyCode.length < 4 &&
                  <p className="mt-2 text-[12px] text-red-500">올바른 인증코드를 입력해 주세요.</p>
                  }
                </label>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep('signup-select')} className="flex-1 h-12 rounded-xl border border-slate-200 text-[14px] text-slate-600 hover:bg-slate-50">이전단계</button>
                  <button onClick={() => {if (codeVerified) setStep('signup-terms');}}
                  className={`flex-1 h-12 rounded-xl text-[14px] font-bold transition-colors ${codeVerified ? 'bg-brand-navy text-white shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>
                    다음단계
                  </button>
                </div>
              </div>);

          })()}

          {/* ── SIGNUP: 약관동의 ── */}
          {step === 'signup-terms' && memberType && (() => {
            const mt = MEMBER_TYPES.find((m) => m.key === memberType);
            return (
              <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-7">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                  {mt.icon}
                  <div>
                    <div className="text-[15px] font-bold text-slate-900 whitespace-pre-line leading-snug">{mt.label}</div>
                    <div className="text-[12px] text-slate-400">회원가입</div>
                  </div>
                </div>
                {/* 3단계 진행바 */}
                <div className="flex items-center gap-2 mb-6">
                  {STEPS.map((lbl, i) =>
                  <React.Fragment key={i}>
                      <div className={`flex items-center gap-1.5 text-[12px] font-bold ${i === 0 ? 'text-[#3366FF]' : 'text-slate-300'}`}>
                        <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] font-black ${i === 0 ? 'bg-[#3366FF] text-white' : 'bg-slate-100 text-slate-400'}`}>{i + 1}</span>
                        {lbl}
                      </div>
                      {i < 2 && <div className="flex-1 h-px bg-slate-200" />}
                    </React.Fragment>
                  )}
                </div>
                {/* 전체 동의 */}
                <label className="flex items-center gap-3 p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] cursor-pointer mb-4">
                  <input type="checkbox" checked={allAgree} onChange={(e) => toggleAll(e.target.checked)} className="w-4 h-4 accent-[#3366FF]" />
                  <span className="text-[14px] font-bold text-[#1e3a8a]">비즈문자 이용약관 및 개인정보보호정책에 동의합니다</span>
                </label>
                <div className="space-y-3 mb-5">

                  {/* ① 이용약관 + 개인정보보호정책 통합 */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="bg-[#f0f4ff] px-4 py-2.5 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3366FF] text-white text-[11px] font-black grid place-items-center">①</span>
                      <span className="text-[13px] font-bold text-slate-700">비즈문자 이용약관 및 개인정보보호정책</span>
                      <span className="ml-auto text-[10px] text-slate-400">v3.0 · 2024.09.02 시행</span>
                    </div>
                    <div className="bg-white px-4 py-3 h-56 overflow-y-auto text-[13px] text-slate-600 leading-[2.0] border-t border-slate-100 space-y-5">
                      <p className="text-[11px] font-bold text-[#3366FF] bg-blue-50 px-3 py-1.5 rounded-lg">📋 서비스 이용약관 v3.0 &nbsp;·&nbsp; 시행일자: 2024년 09월 02일</p>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 1 장 총칙</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 1 조 [목적]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">이 약관은 주식회사 피알컴퍼니(이하 "회사")가 제공하는 인터넷 서비스 비즈문자(www.bizmunja.co.kr, 이하 "서비스")의 이용과 관련하여 회사와 이용자(이하 "회원")의 권리ㆍ의무 및 책임사항, 기타 필요한 사항을 전기통신사업법 및 동법 시행령이 정하는 대로 준수하고 규정함을 목적으로 합니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 2 조 [용어의 정의]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">이 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 비즈문자: 회사의 서비스명으로서 이용자가 전송하고자 하는 내용ㆍ정보 등을 문자메시지, 멀티미디어메시지, 카카오톡 등의 메시지 형태로 변환시켜 전송하는 서비스</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원: 회사와 서비스 이용계약을 체결한 자</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 수신자: 회원이 서비스를 이용하여 발송한 메시지를 수신 받은 자</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 이용신청: 회사가 정한 별도의 기준과 절차에 따라 서비스 이용을 신청하는 것</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 이용계약: 서비스를 제공 받기 위하여 회사와 회원 간에 체결하는 계약</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 이용정지: 회사가 정한 일정한 요건에 따라 일정기간 동안 회원의 서비스 이용을 정지하는 것</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 해지: 회사와 회원 간의 맺은 이용계약을 해약하는 것</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">8. 아이디(ID): 회원 식별과 서비스 이용을 위하여 회원이 선정하고 회사가 승인하는 영문자 또는 영문자와 숫자의 조합</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">9. 비밀번호: 아이디(ID)와 일치된 회원임을 확인하고 회원의 비밀을 보호하기 위해 회원이 설정한 문자와 숫자의 조합</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">10. 휴면아이디: 90일 이상 전송이력이 없는 아이디</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">11. 캐시: 회원이 서비스 이용을 위해 구매하는 회사가 인정한 디지털화폐</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">12. 스팸메시지: 수신자의 의사에 반하여 정보통신망을 통해 일방적으로 전송되는 영리목적의 광고성 메시지</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">13. 피싱메시지: 전자금융사기를 목적으로 전송되는 메시지</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">14. 스미싱메시지: 메시지 내용 중 인터넷 주소를 클릭하면 악성코드가 설치되어 수신자가 모르는 사이에 금전적 피해 또는 개인ㆍ금융정보 탈취 피해를 야기하는 메시지</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">15. 카카오톡: 주식회사 카카오(이하 "카카오")가 운영하는 모바일 메신저 기반의 실시간 커뮤니케이션 서비스 알림톡, 친구톡 또는 해당 서비스를 제공하는 어플리케이션</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">16. 알림톡: 주문, 예약, 결제 배송 정보 등 정보통신망 이용촉진 및 정보보호 등에 관한 법률(이하 "정보통신망법") 및 한국인터넷진흥원 지침 상 광고성 정보의 예외로 분류되는 정보 중 일부를 카카오톡 채널 추가 여부와 상관 없이 발송 가능한 메시지</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">17. 친구톡: 발신자의 카카오톡 채널과 채널 추가된 카카오톡 회원에게만 발송 가능한 메시지</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">18. 카카오톡 채널: 카카오의 공식 계정 서비스 중 하나로서 기업 및 단체가 카카오톡 이용자와 커뮤니케이션 할 수 있는 서비스</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">19. 발신 프로필: 카카오톡 채널 개설을 통해 확보한 알림톡 또는 친구톡을 발송하는 주체에 대한 식별정보</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">20. 발신번호: 문자메시지를 발송하는 회원의 전화번호</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">21. 통신서비스 이용증명원: 회원 본인이 사용하는 전화번호임을 증명하기 위해 전기통신사업자로부터 발급받는 서류</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">22. 전송자격인증제: 전기통신사업법 제2조 제14호 나목의 특수한 유형의 부가통신역무를 제공하는 사업자가 영리목적의 광고성 정보를 발송하는 경우 사전에 문자중계사 또는 인증업무를 위탁받은 운영기관이 심사를 통해 인증을 부여하는 제도</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 3 조 [약관의 게시와 개정]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 이 약관의 내용을 회원이 쉽게 알 수 있도록 서비스 초기 화면에 게시합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 "전자상거래 등에서의 소비자보호에 관한 법률", "약관의 규제에 관한 법률", "정보통신망 이용촉진 및 정보보호 등에 관한 법률" 등 관련 법을 위배하지 않는 범위에서 본 약관을 개정할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사가 약관을 개정할 경우에는 적용일자 및 개정사유를 명시하여 현행약관과 함께 비즈문자 초기 서비스 화면에 그 적용일자 7일 이전부터 적용일자 전일까지 공지합니다. 단, 회원의 권리 또는 의무에 관한 중요한 규정의 변경은 최소 30일 이상의 사전 유예기간을 두고 공지합니다. 이 경우 회사는 개정 전 내용과 개정 후 내용을 명확하게 비교하여 회원이 알기 쉽도록 표시합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사가 제3항에 따라 개정약관을 공지한 후 회원이 약관 변경 적용일자까지 명시적으로 거부의사를 표시하지 않으면 회사는 회원이 개정된 약관에 동의한 것으로 간주합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 개정된 약관에 동의하지 않는 회원은 이용계약을 해지할 수 있습니다. 단, 기존 약관을 적용할 수 없는 특별한 사정이 있을 경우 회사는 이용계약을 해지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회원은 약관의 변경에 대하여 주의의무를 다하여야 하며 변경된 약관으로 인한 회원의 피해는 회사가 책임지지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 이 약관의 적용기간은 회원가입일부터 해지일까지로 규정합니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 2 장 회원의 이용계약 및 관리</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 4 조 [이용계약 체결]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 이용계약은 회원이 되고자 하는 자(이하 "가입신청자")가 약관의 내용에 대하여 동의를 한 다음 회원가입신청을 하고 회사가 이러한 신청에 대하여 승인함으로써 체결됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 가입신청자의 신청에 대하여 서비스 이용을 승인함을 원칙으로 합니다. 다만, 회사는 다음 각 호에 해당하는 신청에 대하여는 승인을 하지 않거나 사후에 이용계약을 해지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 서비스 신청자가 본 약관에 의하여 이용자격을 상실한 적이 있는 경우. 단, 회사의 회원 재가입 승낙을 얻은 경우에는 예외로 함</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 신청자의 정확한 신원, 메시지 전송권한 등이 확인되지 않는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 허위 정보를 기재하거나 회사가 요구하는 내용을 기재하지 않은 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">④ 만 19세 미만의 미성년자 또는 금치산자의 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑤ 망사업자의 전송 제한이 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑥ 서비스 신청자의 귀책사유로 승인이 불가하거나 기타 규정한 제반 사항을 위반하여 신청하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑦ 서비스 신청자가 서비스의 정상적인 제공을 저해하거나 다른 회원의 서비스 이용에 지장을 줄 것으로 예상되는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑧ 서비스 신청자가 부정한 용도로 본 서비스를 이용하고자 하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑨ 기타 회사가 관계법령 등을 기준으로 하여 명백하게 사회 질서 및 미풍양속에 반할 우려가 있음을 인정하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 서비스 관련 설비의 여유가 없거나 기술상 또는 업무상 문제가 있는 경우에는 승인을 유보할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 이용계약의 성립 시기는 회사가 가입완료를 신청절차 상에서 표기한 시점으로 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사는 회원에 대해 회사정책에 따라 등급별로 구분하여 이용시간, 이용횟수, 서비스 메뉴 등을 세분하여 이용에 차등을 둘 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 5 조 [개인정보 수집]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 적법하고 공정한 수단에 의해 이용계약의 성립 및 이행에 필요한 최소한의 개인정보를 수집합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 개인정보의 수집 시 관련법규에 따라 개인정보처리방침에 그 수집범위 및 목적을 사전 고지합니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 6 조 [개인정보보호 의무]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 "정보통신망법", "개인정보보호법" 등 관계 법령이 정하는 바에 따라 이용자의 개인정보를 보호하기 위해 노력합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 개인정보의 보호 및 사용에 대해서는 관련법 및 회사의 개인정보처리방침이 적용됩니다. 다만, 회사의 공식 사이트 이외의 링크된 사이트에서는 회사의 개인정보처리방침이 적용되지 않습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 7 조 [회원의 아이디 및 비밀번호의 관리에 대한 의무]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원의 아이디와 비밀번호에 관한 관리책임은 회원에게 있으며 이를 제3자가 이용하도록 하여서는 안 됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 회원의 아이디가 개인정보 유출 우려가 있거나 반사회적 또는 미풍양속에 어긋나거나 회사 및 회사의 운영자로 오인할 우려가 있는 경우 해당 아이디의 활용을 제한할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회원은 아이디 및 비밀번호가 도용되거나 제3자가 사용하고 있음을 인지한 경우에는 이를 즉시 회사에 통지하고 회사의 안내에 따라야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 제3항의 경우에 해당 회원이 회사에 그 사실을 통지하지 않거나 통지한 경우에도 회사의 안내에 따르지 않아 발생한 불이익에 대하여 회사는 책임지지 않습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 8 조 [회원정보의 변경]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원은 나의정보관리 화면을 통하여 언제든지 회원 정보를 열람하고 수정할 수 있습니다. 다만, 서비스 관리를 위해 필요한 이름, 아이디 등은 수정이 불가능합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원은 서비스 계약에 필요한 개인정보 등을 회사에 허위로 제공해서는 안 되며, 정보 변경 시 지체 없이 사이트에 접속하여 변경사항을 수정해야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 제2항의 변경사항을 수정하지 않아 발생한 불이익에 대하여 회사는 책임지지 않습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 9 조 [회원에 대한 통지]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사가 회원에 대한 통지를 하는 경우 이 약관에 별도 규정이 없는 한 회원이 등록한 이메일, 문자메시지 등으로 통지할 수 있습니다. 단, 회원이 이메일, 휴대폰번호 정보를 허위로 제출하거나 변경된 정보를 회사에 알리지 않은 경우 회사는 회원이 제출한 정보로 통지를 발송한 때에 회원에게 도달한 것으로 봅니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 전체 또는 불특정 다수 회원에 대한 통지의 경우 7일 이상 서비스에 게시함으로써 제1항의 통지에 갈음할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회원은 회사에 실제로 연락이 가능한 이메일, 휴대폰번호 등의 정보를 제공하고 해당 정보를 최신으로 유지하여야 하며, 회사의 통지를 확인하여야 합니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 3 장 계약당사자의 권리 및 의무</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 10 조 [회사의 의무]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 관련법과 이 약관이 금지하거나 미풍양속에 반하는 행위를 하지 않으며, 지속적이고 안정적인 서비스를 제공하기 위해 최선을 다하여 노력합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 회원이 안전하게 서비스를 이용할 수 있도록 개인정보보호를 위해 보안시스템을 갖추어야 하며 개인정보처리방침을 공시하고 준수합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 서비스 제공과 관련하여 알고 있는 회원의 개인정보를 본인의 승낙 없이 제3자에게 누설, 배포하지 않습니다. 다만, 관계법령에 의한 관계기관으로부터의 요청 등 법률의 규정에 따른 적법한 절차에 의한 경우에는 그러하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사는 관련 법령이 허용하는 범위 내에서 서비스 제공목적에 맞는 서비스 이용 여부를 확인하기 위하여 상시적으로 모니터링을 실시합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사는 스팸메시지 수신거부 처리 등 스팸메시지 관련 민원을 자체적으로 처리하기 위한 고충처리창구를 아래와 같이 운영합니다. 고충처리창구 연락처: 고객센터(1599-8898)</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회사는 광고성 정보의 전송 또는 수신으로 서비스의 제공에 장애가 일어나거나 일어날 우려가 있는 경우 및 수신자가 광고성 정보의 수신을 원하지 않는 경우 해당 서비스 제공을 거부하는 조치를 취할 수 있으며, 조치 사실을 서비스를 제공받는 회원 등 이해관계인에게 알려야 합니다. 다만, 미리 알리는 것이 곤란한 경우에는 거부조치 후 지체 없이 알려야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 회사는 이용계약을 통하여 회사가 회원에게 제공하는 서비스가 "정보통신망법 제50조 또는 제50조의 8"을 위반하여 영리목적의 광고성 정보 전송에 이용되고 있는 경우 해당 서비스 제공을 거부하는 등의 조치를 할 수 있으며, 조치 사실을 서비스를 제공받는 이용자 등 이해관계인에게 알려야 합니다. 다만, 미리 알리는 것이 곤란한 경우에는 거부조치 후 지체 없이 알려야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">8. 회사는 스팸메시지, 피싱메시지, 스미싱메시지(이하 통칭하여 "불법스팸")으로부터 회원 및 수신자를 보호하기 위하여 스팸차단(필터링) 부가 서비스를 통해 해당 메시지가 수신되지 않도록 차단할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">9. 회사는 불법스팸 전송자 적발, 불법스팸 차단 및 감축 등을 통해 수신자의 불법스팸 수신 피해를 최소화하기 위해 자동으로 스팸을 차단해주는 스팸차단(필터링) 기능을 통해 차단된 메시지의 내용, 불법스팸 발송자 정보 등을 한국인터넷진흥원에 제공할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">10. 회사는 회원이 불법스팸 전송 등 불법행위를 한 사실을 확인한 경우 한국인터넷진흥원 불법스팸대응센터 등 관계기관에 관련 자료를 첨부하여 신고할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">11. 회사는 한국인터넷진흥원으로부터 불법스팸 신고가 접수된 경우 서비스 제공 목적에 맞는 서비스 이용 여부를 확인하기 위하여 다량의 메시지 전송 여부 및 서비스 변경 이력을 확인할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">12. 회사는 회원이 제11조 [회원의 의무]를 이행하지 않는 경우 서비스 이용을 제한할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">13. 회사는 회원에게 제공하는 유료 및 무료 서비스를 계속적이고 안정적으로 제공하기 위하여 설비에 장애가 생기거나 멸실 되었을 때 지체 없이 이를 수리 또는 복구합니다. 다만, 천재지변이나 비상사태 등 부득이한 경우에는 서비스를 일시 중단하거나 영구 중지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">14. 회사는 "정보통신망법 제44조의 7(불법정보의 유통금지 등)" 규정에 따라 불법스팸, 사기, 협박, 음란성, 범죄를 목적으로 하거나 교사 또는 방조하는 내용의 정보, 발신번호조작 등으로 인지되는 메시지에 대해서 차단 및 제한 할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">15. 회사는 회원이 발신번호 사전등록 및 회원인증절차를 거친 후 서비스를 제공합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">16. 당사와 거래하는 문자재판매사업자가 전송자격인증이 취소된 사실을 알게되는 경우 서비스 정지, 계약 해지 등의 조치를 취할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 11 조 [회원의 의무]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원은 다음 행위를 하여서는 안 됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 회원가입신청 또는 회원정보변경 시 허위내용을 등록하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 타인의 정보를 도용하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 다른 회원의 정보를 그 동의 없이 수집, 저장, 공개하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">④ 회사가 게시한 정보를 변경하거나 제3자에게 제공하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑤ 회사 및 기타 제3자의 저작권 등 지적재산권에 대한 침해 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑥ 회사 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑦ 외설 또는 폭력적인 메시지 및 사회의 안녕질서 또는 미풍양속을 저해하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑧ 회사와 수신자의 동의 없이 영리를 목적으로 서비스를 사용하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑨ 타인의 의사에 반하는 내용을 지속적으로 전송하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑩ 범죄행위를 목적으로 하거나 범죄행위를 교사하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑪ 서비스의 안정적인 운영에 지장을 주거나 줄 우려가 있는 일체의 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑫ 제3자에게 임의로 서비스를 임대하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑬ "정보통신망법 제44조의 7(불법정보의 유통금지 등)" 규정에 따라 불법스팸, 사기, 협박, 음란성, 범죄를 목적으로 하거나 교사 또는 방조하는 내용의 정보, 발신번호조작 등으로 인지되는 메시지를 전송하는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑭ 기타 불법적이거나 부당한 행위 및 관계법령에 위배되는 행위</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 회원이 제1항의 행위를 하는 경우 회원의 서비스 이용을 정지하고 일방적으로 본 계약을 해지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회원은 "정보통신망법"의 광고성 정보 전송 시 의무사항 및 회사의 이용약관을 준수하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회원은 회사의 서비스를 이용하여 불법스팸을 전송하여서는 안 되며, 불법스팸을 전송하는 경우 서비스 이용에 제한을 받을 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회원은 불법스팸 전송 등 불법행위를 하거나 "전기통신사업법" 등 관련 법령을 준수하지 않아 발생하는 모든 민ㆍ형사상의 책임을 부담합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회사는 개인회원이 본인 휴대폰번호가 아닌 전화번호를 부정하게 사용하는 경우에 서비스 이용을 제한할 수 있습니다. 단, 회사는 이용제한 후 회원에게 통지합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 제6항의 경우, 회사는 차단된 서비스에 관한 자료(변작된 발신번호, 차단시간, 전송자명 등)를 1년간 보관, 관리하고 이를 한국인터넷진흥원 등 관계기관에 제출할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">8. 회원은 "전기통신사업법 제84조의 2" 등 관련 법령에 따라 발신번호 사전등록을 위한 기술적, 관리적 조치를 완료하고 이에 따라 사전에 등록받은 발신번호로만 메시지를 발송하여야 합니다.(단, "전기통신사업법" 등의 관련 법률에서 허용한 예외의 경우 그러하지 아니합니다)</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">9. 회원은 정당하지 않은 방법으로 전화번호를 변경하여 전송하는 경우, 발신번호 변작 발견 시 관련 법규에 따라 형사처벌이 부과될 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">10. 회원은 "정보통신망법"에 따라 영리목적의 광고성 정보의 전송을 위하여 수신자의 사전 수신동의를 직접 얻어야 하고, 불법스팸 전송을 위해 서비스를 이용하여서는 안 됩니다. 회사를 통해 전달되는 수신거부 요청에 대해서는 즉각적으로 처리하고 24시간 이내에 처리결과를 회사에 회신해야 하며, 본 항의 위반으로 발생하는 모든 민형사상의 책임은 회원이 직접 부담합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">11. 회원은 재화 및 용역의 거래관계를 통하여 수신자로부터 직접 연락처를 수집한 경우에는 수신자의 사전 동의 없이 회원이 취급하는 재화 및 용역에 대한 영리목적의 광고성 정보를 전송할 수 있습니다. 다만, 이 경우의 기존 거래 관계는 광고 수신일자로부터 최근 6개월 이내에 거래관계가 있는 경우에만 인정합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">12. 회원은 불법적인 방법으로 확보한 전화번호를 사용하여 메시지 전송을 하지 않아야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">13. 회사와 거래하는 문자재판매사업자는 전송자격인증을 받고 전송자격인증제 운영규정을 준수해야 합니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 4 장 회원의 권리에 관한 조치</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 12 조 [동의의 철회]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">회사는 회원이 서비스 화면에서 자신의 개인정보에 대한 수집, 이용 또는 제공에 대한 동의를 철회할 수 있도록 필요한 조치를 취해야 합니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 13 조 [불만처리]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 개인정보와 관련하여 회원의 의견을 수렴하고 불만을 처리하기 위한 절차를 마련하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 전화, 전자우편 또는 서비스 화면의 고객센터를 통하여 불만사항을 접수, 처리하여야 합니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 5 장 서비스의 이용</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 14 조 [서비스 제공]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 회원에게 아래와 같은 서비스를 제공합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 문자메시지 대량전송 서비스</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 카카오톡 비즈메시지 대량전송 서비스</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 기타 회사가 추가 개발하거나 다른 회사와의 제휴계약 등을 통해 회원에게 제공하는 일체의 서비스</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 서비스를 업무수행상 또는 기술상 특별한 지장이 없는 한 연중무휴, 1일 24시간 제공을 원칙으로 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 서비스를 일정범위로 분할하여 각 범위 별로 이용 가능 시간을 별도로 지정할 수 있습니다. 단 이러한 경우에는 그 내용을 사전에 공지합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사는 컴퓨터 등 정보통신설비의 보수점검ㆍ교체 및 고장, 통신 두절 또는 운영상의 상당한 이유가 있는 경우 서비스의 제공을 일시적으로 중단할 수 있습니다. 이 경우 회사는 제9조[회원에 대한 통지]에 정한 방법으로 회원에게 통지합니다. 단, 회사가 사전에 통지할 수 없는 부득이한 사유가 있는 경우 사후에 통지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사는 서비스의 제공에 필요한 경우 정기점검을 실시할 수 있으며 정기점검시간은 서비스제공화면에 공지한 바에 따릅니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 15 조 [서비스의 변경 또는 중단]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 상당한 이유가 있는 경우에 운영상, 기술상의 필요에 따라 제공하고 있는 전부 또는 일부 서비스를 변경 또는 중단할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 서비스의 내용, 이용방법, 이용시간에 대하여 변경 또는 중단이 있는 경우에는 변경 또는 중단 사유, 변경 또는 중단될 서비스의 내용 및 제공일자 등을 그 변경 또는 중단 전에 해당 서비스 초기화면에 게시하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 무료로 제공되는 서비스의 일부 또는 전부를 회사의 정책 및 운영의 필요상 수정, 중단, 변경할 수 있으며 이에 대하여 관련법에 특별한 규정이 없는 한 이용자에게 별도의 보상을 하지 않습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 16 조 [서비스 이용의 제한 및 정지]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 회원이 이 약관의 의무를 위반하거나 서비스의 정상적인 운영을 방해한 경우 서비스 이용을 제한하거나 정지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 전항에도 불구하고 "정보통신망법"을 위반한 불법스팸 및 불법통신, 해킹, 악성프로그램의 배포, 접속권한 초과행위 등과 같이 관련법을 위반한 경우에는 즉시 영구이용정지를 할 수 있습니다. 본 항에 따른 서비스 이용정지 시 서비스 내의 금액, 포인트, 혜택 및 권리 등도 모두 소멸되며 회사는 이에 대해 별도로 보상하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 회원이 다음 중 하나에 해당하는 경우 이용을 즉시 정지할 수 있으며, 이용정지 등의 원인이 된 사유가 완전히 해소되기 전까지는 이용정지 등의 조치를 해제하지 아니할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 방송통신위원회ㆍ한국인터넷진흥원ㆍ과학기술정보통신부 등 관계기관이 불법스팸 등 불법행위의 전송사실을 확인하여 이용정지를 요청한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 회원이 전송하는 광고로 인하여 회사의 서비스 제공에 장애를 야기하거나 야기할 우려가 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 회원이 전송하는 광고의 수신자가 불법스팸으로 신고하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">④ 회원에게 제공하는 서비스가 불법스팸 전송에 이용되고 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑤ 전송한 광고성 정보가 불법스팸임이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑥ 불법스팸 전송으로 과태료가 부가된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑦ "전기통신사업법 제30조"를 위반하여 제3자에게 서비스를 이용하도록 제공한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑧ 회원이 제11조[회원의 의무] 제9항을 위반하여 발신번호를 변작하는 등 거짓으로 표시한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑨ 과학기술정보통신부 또는 한국인터넷진흥원 등 관련 기관이 발신번호 변작 등을 확인하여 이용 정지를 요청하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑩ 서비스의 안정적 운영을 방해할 목적으로 다량의 정보를 전송하거나 정보통신설비의 오동작 또는 시스템 보유 정보 파괴를 유발시키거나 유포하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑪ 회원이 서비스 이용요금을 연체하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사는 불법스팸을 전송하였다고 확인된 회원이 이용 중인 다른 번호가 불법스팸에 악용되고 있거나, 악용될 우려가 있다는 객관적 정황이 있는 경우에는 그 다른 번호도 이용 정지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사는 제3항 및 제4항의 규정에 의하여 서비스 이용을 정지하는 경우 그 사실을 당해 회원에게 통지합니다. 다만, 미리 통지하는 것이 곤란한 경우에는 이용정지 후 통지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회사는 회원의 정보가 부당한 목적으로 사용되는 것을 방지하고 보다 원활한 서비스 제공을 위하여 6개월 이상 계속해서 로그인을 포함한 서비스 이용이 없는 아이디를 휴면아이디로 분류하고 서비스 이용을 정지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 휴면아이디로 분류되기 30일 전까지 전자우편 등으로 휴면아이디로 분류된다는 사실, 일시, 개인정보 항목을 회원에게 통지합니다. 휴면아이디로 분류 시 개인정보는 서비스 이용중인 개인정보와 별도 분리하여 보관합니다. 보관되는 정보는 보관 외 다른 목적으로 이용되지 않으며, 관련 업무 담당자만 열람할 수 있도록 접근을 제한합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">8. 회원은 휴면아이디 보관기간 내에 로그인을 통해 휴면아이디 상태를 해제할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">9. 회사는 불법스팸 전송을 방지하기 위해 문자의 일일 전송량을 제한 할 수 있으며 자체 모니터링을 강화할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">10. 전송자격인증제에 따른 인증(이하 "전송자격인증")을 받지 않거나, 인증이 취소된 사업자와는 거래를 하지 아니할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 17 조 [계약해지]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원은 이용계약을 해지 하고자 할 때 본인이 직접 서비스를 통하여 신청할 수 있으며 회사는 관련법 등이 정하는 바에 따라 이를 즉시 처리하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 회원이 다음 각 호에 해당할 경우에는 회원의 동의 없이 이용계약을 해지할 수 있으며 그 사실을 회원에게 통지합니다. 회원의 책임 있는 사유로 통지할 수 없는 경우에는 통지된 경우로 간주합니다. 다만 회사가 긴급하게 해지할 필요가 있다고 인정하는 경우에는 지체 없이 사후 통지로 대체할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 회원이 이 약관을 위반하고 일정 기간 이내에 위반 내용을 해소하지 않는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 회사의 서비스 제공목적 외의 용도로 서비스를 이용하거나 제3자에게 임의로 서비스를 임대한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 방송통신위원회ㆍ한국인터넷진흥원ㆍ과학기술정보통신부 등 관계기관이 불법스팸 등 불법행위의 전송사실을 확인하여 계약해지를 요청하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">④ 제11조[회원의 의무] 규정을 위반한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑤ 제16조[서비스 이용의 제한 및 정지] 규정에 의하여 이용정지를 당한 이후 1년 이내에 이용정지 사유가 재발한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑥ 제16조[서비스 이용의 제한 및 정지] 규정에 따른 이용정지 기간 내에 이용 정지 사유를 해소하지 않고, 이용 정지일로부터 12개월이 경과한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑦ 회사의 이용요금 등의 납입청구에 대하여 회원이 이용요금을 체납할 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑧ 불특정 다수를 대상으로 메시지 등의 방법을 통해 무차별적으로 불법스팸을 전송한 사실이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑨ 회원이 전송한 광고성 정보에 대해 회사가 한국인터넷진흥원에 불법스팸 유무확인을 요청하여 불법스팸임이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑩ 수신번호를 자동으로 생성하여 불특정 다수에게 광고성 메시지를 전송한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑪ 전송자를 확인하지 못하게 할 목적으로 발신번호를 변작하여 영리목적의 광고성 정보를 전송한 사실이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑫ 회원이 금융기관으로부터 거래정지 처분을 받고 이용계약을 수행할 능력이 없다고 인정되는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑬ 회원이 감독기관 등으로부터 영업취소, 허가취소, 영업정지 등의 처분을 받은 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑭ 회원이 어음 및 수표의 부도, 파산신고 또는 회생절차의 신청 등 경영상 중대한 사유가 발생하여 이용계약을 수행할 능력이 없다고 인정되는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 불법스팸을 전송하였다고 확인된 회원이 이용 중인 다른 번호가 불법스팸에 악용되고 있거나 악용될 우려가 있다는 객관적 정황이 있는 경우에는 그 다른 번호에 대한 서비스도 해지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사는 휴면아이디가 휴면상태로 2년 이상 지속될 경우 본 계약을 해지할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회원 또는 회사가 계약을 해지할 경우 관련법 및 개인정보처리방침에 따라 회사가 회원의 정보를 보유하는 경우를 제외하고는 해지 즉시 회원의 모든 데이터는 소멸됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 사업종목의 전환, 사업의 포기, 업체간의 통합 등의 이유로 서비스를 제공할 수 없게 되는 경우에는 회사는 서비스 종료 30일 전까지 서비스 홈페이지에 공지하거나 이용신청 시 등록한 이메일로 이용자에게 통지한 후 서비스를 종료할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 18 조 [문자 전송량 제한]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. "정보통신망법"에서 금지하는 대량의 불법스팸 전송을 방지하기 위하여 개인 회원의 아이디 당 1일 500건을 초과하는 메시지를 전송할 수 없습니다. 단, 회원이 제출하는 증빙서류 등을 통해 회사가 불법스팸 전송이 아님을 확인할 수 있는 경우 초과 전송이 가능합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원이 제출한 증빙서류 등을 통해 불법스팸 전송이 아님을 확인하였더라도 회원의 메시지 전송량이 과다할 경우 회사는 전송을 제한할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 19 조 [각종 자료의 저장기간]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">회사는 서비스 별로 회원이 필요에 의해 저장하고 있는 자료에 대하여 일정한 저장기간을 정할 수 있으며 필요에 따라 그 기간을 변경할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 20 조 [게시물의 저작권]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원이 서비스 페이지에 게시하거나 등록한 지적재산권은 회원에게 귀속됩니다. 단, 회사는 서비스 홈페이지의 게재권을 가지며 회사의 서비스 내에 한하여 이용자의 게시물을 활용할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원은 서비스를 이용하여 얻은 정보를 가공, 판매하는 행위 등 게재된 자료를 상업적으로 이용할 수 없으며 이를 위반하여 발생하는 제반 문제에 대한 책임은 회원에게 있습니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 6 장 요금 등</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 21 조 [요금 종류 및 정산]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회원은 회사가 제공하는 서비스 이용에 대한 대가로 비즈문자 서비스 화면에 게재한 충전 상품 금액 또는 임의 금액에 따라 서비스 이용 요금을 회사에 납부해야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 서비스 이용 요금은 선납제를 기본으로 합니다. 단, 서비스가 보장하는 제공 범위를 초과한 경우에는 초과 분에 대해 추가 요금을 후불로 청구할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 서비스 이용 요금 납부 시 대금 지급은 가상계좌, 신용카드 결제, 실시간 계좌이체, 휴대폰 등으로 할 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 22 조 [캐시]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 충전 상품 결제 시 캐시가 충전되며, 1캐시는 현금 1원과 동일한 가치를 가집니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 문자 전송 시점에 정상적인(잘못된 수신자번호, 중복 번호 등 제외) 총 전송건수에 한하여 캐시가 차감되며, 전송 완료 후 실패건에 대한 금액은 자동 충전됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 캐시는 유효기간이 없습니다. 단, 회원 탈퇴, 환불, 서비스 이용 제한 및 정지, 계약 해지 시 캐시 이용에 제약이 따를 수 있습니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 23 조 [요금 등의 반환]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 요금 등의 과납 또는 오납이 있을 경우 그 과납 또는 오납된 요금을 반환하고, 회사의 귀책사유로 발생한 경우에는 법정이율로서 적정이자를 함께 반환합니다. 단, 회원의 책임 있는 사유로 과오납금이 발생한 경우, 회사가 과오납금을 환불하는데 소요되는 비용은 합리적인 범위 내에서 회원이 부담하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 과오납금의 환급을 처리하기 위해 회원에게서 제공받은 정보를 통해 회원에게 연락할 수 있으며, 필요한 정보의 제공을 요청할 수 있습니다. 회사는 회원으로부터 환급에 필요한 정보를 받은 날부터 10영업일 이내에 환급합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회원이 충전한 캐시의 잔액에 대한 환불을 요청하면 적법한 절차에 따라 환불 받을 수 있습니다. 단, 추가 증여된 캐시 및 무료로 지급받은 캐시는 환불 받을 수 없습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 환불 시에는 〈인터넷이용관련소비자피해보상〉에서 규정한 위약금(총 이용료의 10%) 및 PG 수수료, 송금비용을 제외한 잔액을 환불하여 드립니다. 단, 위약금 및 PG 수수료, 송금비용, 결제금액에 따라 추가 증여된 캐시의 합계는 최소 1,000원입니다. 따라서 1,000원 미만의 금액은 회원 탈퇴 시 자동 소멸됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사의 귀책사유가 있는 경우에는 PG수수료, 송금비용만 공제하고 환불 수수료는 부과하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회사는 회원이 캐시 환불을 요청한 시점으로부터 익월 말일까지 회원이 지정한 은행계좌로 잔여 캐시를 반환합니다. 단, 캐시 결제방법에 따라(핸드폰, 신용카드 결제) 해당 결제 납부영수증과 환불요청서를 각각 회사 대표 팩스번호 및 전자우편으로 보내주셔야 환불이 가능하며, 미납 상태에서는 환불이 불가능합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 중대한 불법행위를 한 것으로 판단되는 회원의 계정이용을 제한하거나 해당 회원과의 계약을 해지하는 경우, 회사는 캐시를 환불하지 않을 수 있습니다. 이 경우 회사는 회원의 전자우편 또는 휴대폰을 통하여 이러한 사실 및 이의 제기 방법에 대하여 안내를 할 것이며, 개별적으로 고지된 소정의 절차에 따라 회원이 진정한 이용자이거나 중대한 불법행위를 하지 않았다는 것을 소명하는 경우에는 그러하지 않습니다.</p></div></div>
                      <div className="bg-slate-50 border-l-4 border-[#3366FF] px-3 py-2 rounded-r-lg mt-2"><p className="font-black text-slate-900">제 7 장 손해배상 등</p></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 24 조 [손해배상]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 회사의 귀책사유가 없는 한, 서비스 이용과 관련하여 회원에게 발생한 어떠한 손해에 대하여 책임을 지지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사가 제공하는 서비스 중 무료서비스의 경우에는 손해배상에 해당되지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 그 손해가 천재지변 등 불가항력이거나 이용자의 고의 또는 과실로 인하여 발생된 때에는 손해배상을 하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 본 약관의 규정을 위반함으로 인하여 회사에 손해가 발생하게 되는 경우, 이 약관을 위반한 회원은 회사에 발생하는 모든 손해를 배상하여야 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사 및 타인에게 피해를 주어 피해자의 고발 또는 소송 제기로 인하여 손해배상이 청구된 이용자는 이에 응하여야 합니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 25 조 [면책]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 회사는 다음 각 호의 경우로 서비스를 제공할 수 없는 경우 이로 인하여 회원에게 발생한 손해에 대해서는 책임을 부담하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">① 천재지변 또는 이에 준하는 불가항력의 상태가 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">② 서비스의 효율적인 제공을 위한 시스템 개선, 장비 증설 등 계획된 서비스 중지 일정을 사전에 공지한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">③ 서비스 제공을 위하여 회사와 서비스 제휴계약을 체결한 제3자의 고의적인 서비스 방해가 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">④ 회원의 귀책사유로 서비스 이용에 장애가 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑤ 회사의 고의 또는 과실이 없는 사유로 인한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[2.75em] -indent-[1.2em]">⑥ 회사에게 회선, 통신망, 전용선망을 제공하고 있는 이동통신사 또는 부가통신사업자, 카카오 측의 장애, 귀책사유로 인한 서비스의 불완전 및 불능으로 회원 또는 제3자에게 야기된 손해</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사가 정상적으로 서비스를 제공한 경우 이로 인하여 발생하는 회원과 수신자 간의 모든 민ㆍ형사상 책임은 회원에게 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사가 회원이 서비스를 통해 얻은 정보 또는 자료 등으로 인해 발생한 손해와 서비스를 이용하거나 이용할 것으로부터 발생하거나 기대하는 손익 등에 대하여 책임을 면합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 회사는 회원이 전송한 자료의 내용에 대해서는 책임을 면합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회사는 회원 상호간 또는 회원과 제3자 상호간에 서비스를 매개로 하여 물품거래 등을 한 경우에는 책임을 면합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">6. 회사는 무료로 제공하는 서비스에 대하여 회사의 귀책사유로 회원에게 서비스를 제공하지 못하는 경우 책임을 면합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">7. 이 약관의 적용은 이용계약을 체결한 회원에 한하여 제3자로부터의 어떠한 배상, 소송 등에 대하여 회사는 책임을 면합니다.</p></div></div>
                      <div className="pt-1"><p className="font-bold text-[#1e3a8a] text-[13px]">제 26 조 [분쟁조정]</p><div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 본 약관은 대한민국법령에 의하여 규정되고 이행됩니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 서비스 이용과 관련하여 회사와 회원 간에 발생한 분쟁에 대해서는 민사소송법상의 주소지를 관할하는 법원을 합의관할로 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 서비스 이용과 관련하여 회사와 회원 사이에 분쟁이 발생한 경우, 쌍방간에 분쟁의 해결을 위해 성실히 협의한 후가 아니면 제소할 수 없습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 제3항의 협의에서도 분쟁이 해결되지 않을 경우 양 당사자는 소를 제기할 수 있으며, 서울중앙지방법원을 관할법원으로 합니다.</p></div></div>
                      <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 mt-3 space-y-1">
                        <p className="font-bold text-slate-700 text-[12px] mb-1.5">(부칙)</p>
                        <p className="text-[12px] text-slate-600">1. 이 약관은 2024년 09월 02일부터 적용됩니다.</p>
                        <p className="text-[12px] text-slate-600">2. 2015년 09월 04일부터 시행되던 종전의 약관은 본 약관으로 대체합니다.</p>
                        <div className="mt-2 space-y-0.5 border-t border-slate-200 pt-2">
                          <p className="text-[11px] text-slate-500">▪ 서비스 이용약관 버전번호 : v3.0</p>
                          <p className="text-[11px] text-slate-500">▪ 서비스 이용약관 공고일자 : 2024년 08월 26일</p>
                          <p className="text-[11px] text-slate-500">▪ 서비스 이용약관 시행일자 : 2024년 09월 02일</p>
                        </div>
                      </div>
                    </div>
                    <label className="flex items-center gap-2 px-4 py-2.5 border-t border-slate-100 bg-slate-50 cursor-pointer">
                      <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="w-4 h-4 accent-[#3366FF]" />
                      <span className="text-[12px] font-bold text-slate-700">비즈문자 이용약관 및 개인정보보호정책에 동의합니다</span>
                    </label>
                  </div>

                  {/* ② 개인정보 수집·이용 */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="bg-[#f0f4ff] px-4 py-2.5 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3366FF] text-white text-[11px] font-black grid place-items-center">②</span>
                      <span className="text-[13px] font-bold text-[#3366FF]">개인정보 수집 및 이용에 대한 안내</span>
                    </div>
                    <div className="bg-white px-4 py-3 h-60 overflow-y-auto text-[13px] text-slate-600 leading-[2.0] border-t border-slate-100 space-y-4">
                      <p className="text-[11px] font-bold text-[#3366FF] bg-blue-50 px-3 py-1.5 rounded-lg">🔒 개인정보처리방침 v2.0 &nbsp;·&nbsp; 시행일자: 2022년 06월 24일</p>
                      <div><p className="font-bold text-[#1e3a8a] text-[13px]">제 1조 [수집하는 개인정보의 항목 및 수집방법]</p>
                        <p className="font-semibold text-slate-700 mt-1.5">① 수집하는 개인정보의 항목</p>
                        <table className="mt-1.5 w-full text-[11px] border-collapse">
                          <thead><tr className="bg-slate-50"><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700 w-24">수집방법</th><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700">수집항목</th></tr></thead>
                          <tbody>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">회원가입(일반)</td><td className="border border-slate-200 px-2 py-1 text-slate-600">필수: 이름, 아이디, 비밀번호, 생년월일, 이메일, 휴대폰번호<br />선택: 상호, 사업자등록번호, 대표자명, 업태, 종목, 사업장주소</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">회원가입(사업자)</td><td className="border border-slate-200 px-2 py-1 text-slate-600">필수: 이름, 아이디, 비밀번호, 생년월일, 이메일, 휴대폰번호<br />선택: 상호, 사업자등록번호, 대표자명, 업태, 종목, 사업장주소</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">유료서비스 이용</td><td className="border border-slate-200 px-2 py-1 text-slate-600">신용카드 결제: 카드사명, 카드번호 등 · 휴대전화 결제: 휴대폰번호, 통신사, 결제승인번호 등 · 계좌이체 결제: 은행명, 계좌번호 등 · (영구)가상계좌 결제: 은행명, 계좌번호 등</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">자동수집·생성정보</td><td className="border border-slate-200 px-2 py-1 text-slate-600">IP주소, 쿠키, 방문일시, 서비스 이용 기록, 불량 이용 기록, PC정보(브라우저·OS)</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">전송서비스 이용</td><td className="border border-slate-200 px-2 py-1 text-slate-600">수신자 전화번호, 이름 등 회원이 직접 입력한 수신자 정보</td></tr>
                          </tbody>
                        </table>
                        <div className="mt-2.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">② 개인정보 수집방법: 회사는 홈페이지 회원가입, 서명양식, 팩스, 전화, 이메일 등과 같은 방법으로 개인정보를 수집합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">③ 회사는 기본적 인권침해의 우려가 있는 개인정보(인종, 민족, 사상, 신조, 출신지, 본적지, 정치적 성향, 범죄기록, 건강상태, 성생활 등)는 요구하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">④ 이용자 동의 후 개인정보를 추가 수집하는 경우</p></div>
                        <table className="mt-1.5 w-full text-[11px] border-collapse">
                          <thead><tr className="bg-slate-50"><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700 w-24">서비스명</th><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700">수집하는 개인정보 항목</th></tr></thead>
                          <tbody>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">고객센터</td><td className="border border-slate-200 px-2 py-1 text-slate-600">회원 문의: 이름, 연락처, 이메일</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">발신번호 심사</td><td className="border border-slate-200 px-2 py-1 text-slate-600">위임장: 동의인, 생년월일, 주소, 전화번호, 이용자명, 등록대상 발신번호</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500 align-top">주소록 등록대행</td><td className="border border-slate-200 px-2 py-1 text-slate-600">회원 아이디, 휴대폰번호, 등록 요청하는 주소록의 수신자명·수신자번호</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <div><p className="font-bold text-[#1e3a8a] text-[13px]">제 2조 [개인정보의 수집 및 이용목적]</p>
                        <div className="mt-1.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 서비스 제공에 관한 계약 이행 및 서비스 제공에 따른 요금정산, 콘텐츠 제공, 구매 및 요금 결제</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원관리: 회원제 서비스 이용에 따른 본인확인, 개인 식별, 불량회원의 부정 이용 및 비인가 사용방지, 가입 의사 확인, 연령확인, 불만처리 등 민원처리, 공지사항 전달</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 마케팅 및 광고에 활용: 접속 빈도 파악 또는 회원의 서비스 이용에 대한 통계</p></div>
                      </div>
                      <div><p className="font-bold text-[#1e3a8a] text-[13px]">제 3조 [개인정보의 공유 및 제공]</p>
                        <div className="mt-1.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep">회사는 회원의 개인정보를 "제2조 [개인정보의 수집 및 이용목적]"에서 고지한 범위 내에서 이용하며, 회원의 사전 동의 없이는 동 범위를 초과하여 이용하거나 타인 또는 기관에 제공·공유하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1em] -indent-[1em]">- 이용자가 사전에 동의한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1em] -indent-[1em]">- 법령의 규정에 의거하거나, 수사상 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</p></div>
                      </div>
                      <div><p className="font-bold text-[#1e3a8a] text-[13px]">제 4조 [개인정보의 취급위탁]</p>
                        <table className="mt-1.5 w-full text-[11px] border-collapse">
                          <thead><tr className="bg-slate-50"><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700 w-24">수탁업체</th><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700">위탁업무 내용</th></tr></thead>
                          <tbody>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500">케이에스넷</td><td className="border border-slate-200 px-2 py-1 text-slate-600">결제승인 / 매입업무 대행</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-500">밴프로</td><td className="border border-slate-200 px-2 py-1 text-slate-600">전자세금계산서 처리</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <div><p className="font-bold text-[#1e3a8a] text-[13px]">제 5조 [개인정보의 보유 및 이용기간]</p>
                        <div className="mt-1.5 space-y-2"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">① 회원의 개인정보는 회원이 회원탈퇴를 요청하거나 개인정보의 수집·이용에 대한 동의를 철회하는 경우 또는 수집·이용목적이 달성되면 지체 없이 파기합니다. 단, 다음의 정보에 대해서는 보존근거에 따라 보존기간 동안 보존합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 보존 항목: 이름, 아이디, 이메일, 휴대폰번호, 사업자등록번호, 대표자명, 사업장주소, 업태, 종목, 서비스 이용기록, 접속 로그, 쿠키, 접속IP, 결제 기록</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 보존 근거: 회원 탈퇴 시 소비자의 불만 및 분쟁해결, 부정 이용 방지, 불법적 이용자에 대한 관련 기관 수사협조</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 보존 기간: 회원탈퇴 후 3개월</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">② 상법, 전자상거래 등에서의 소비자보호에 관한 법률 등 관계 법령의 규정에 의해 보존할 필요성이 있는 경우, 회사는 관계법령에서 정한 기간 동안 회원의 개인정보를 보관할 수 있으며, 보관하는 정보를 그 보관의 목적으로만 이용합니다.</p></div>
                        <table className="mt-1.5 w-full text-[11px] border-collapse">
                          <thead><tr className="bg-slate-50"><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700">보존 항목</th><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700 w-40">보존 근거</th><th className="border border-slate-200 px-2 py-1 text-left font-semibold text-slate-700 w-14">기간</th></tr></thead>
                          <tbody>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">계약 또는 청약철회 등에 관한 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">전자상거래 등에서의 소비자보호에 관한 법률</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">5년</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">대금결제 및 재화 등의 공급에 관한 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">전자상거래 등에서의 소비자보호에 관한 법률</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">5년</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">전자금융 거래에 관한 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">전자금융거래법</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">5년</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">소비자의 불만 또는 분쟁처리에 관한 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">전자상거래 등에서의 소비자보호에 관한 법률</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">3년</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">표시·광고에 관한 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">전자상거래 등에서의 소비자보호에 관한 법률</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">6개월</td></tr>
                            <tr><td className="border border-slate-200 px-2 py-1 text-slate-600">웹사이트 방문 기록</td><td className="border border-slate-200 px-2 py-1 text-slate-500">통신비밀보호법</td><td className="border border-slate-200 px-2 py-1 text-slate-600 text-center">3개월</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[10px] text-slate-400 border-t border-slate-100 pt-1.5">▪ 개인정보처리방침 v2.0 · 2022년 06월 24일 시행</p>
                    </div>
                    <label className="flex items-center gap-2 px-4 py-2.5 border-t border-slate-100 bg-slate-50 cursor-pointer">
                      <input type="checkbox" checked={agreePrivacy} onChange={(e) => setAgreePrivacy(e.target.checked)} className="w-4 h-4 accent-[#3366FF]" />
                      <span className="text-[12px] font-bold text-slate-700">개인정보 수집 및 이용에 동의합니다</span>
                    </label>
                  </div>

                  {/* ③ 스팸방지정책 */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="bg-[#f0f4ff] px-4 py-2.5 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3366FF] text-white text-[11px] font-black grid place-items-center">③</span>
                      <span className="text-[13px] font-bold text-[#3366FF]">스팸방지정책</span>
                    </div>
                    <div className="bg-white px-4 py-3 h-60 overflow-y-auto text-[13px] text-slate-600 leading-[2.0] border-t border-slate-100 space-y-5">
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">1. 용어의 정의</p><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li><span className="font-semibold">스팸:</span> 정보통신망을 통해 이용자가 원하지 않는데도 불구하고 일방적으로 전송 또는 게시되는 영리목적의 광고성 정보</li><li><span className="font-semibold">불법스팸:</span> 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」을 위반하여 전송 또는 게시되는 영리목적의 광고성 정보</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">2. 전송 시 유의사항</p><p className="text-slate-600 leading-[1.9] break-keep">「정보통신망 이용촉진 및 정보보호 등에 관한 법률」(이하 "정보통신망법") 제50조에 의한 문자 전송 시 유의사항을 안내드립니다.</p><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li>영리 목적의 광고성 문자 전송 시 반드시 수신자의 사전 동의를 얻어야 합니다. (수신자로부터 직접 연락처를 수집한 경우 제외)</li><li>사전 동의를 얻었더라도 문자 내용에 수신거부 조치 및 방법에 관한 사항을 표시하여야 합니다.</li><li>수신자의 수신 거부 시 기술적으로 수신거부를 회피ㆍ방해해서는 안 됩니다.</li><li>사전 동의를 얻었더라도 오후 9시부터 다음날 오전 8시 사이에 광고성 문자를 전송하는 경우 별도로 사전 동의를 얻어야 합니다.</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">3. 스팸방지 관련 약관 공지</p><p className="text-slate-600 leading-[1.9] break-keep mb-1">가입하신 이용자는 모두 아래 약관에 동의한 것입니다.</p>
                        <div className="mt-2 space-y-3.5">
                          <div><p className="font-semibold text-slate-700 mb-1">제 11조 [회원의 의무]</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 회원은 불법스팸 전송 등 불법행위를 하거나 "전기통신사업법" 등 관련 법령을 준수하지 않아 발생하는 모든 민ㆍ형사상의 책임을 부담합니다.</p></div></div>
                          <div><p className="font-semibold text-slate-700 mb-1">제 16조 [서비스 이용의 제한 및 정지]</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 전항에도 불구하고 "정보통신망법"을 위반한 불법스팸 및 불법통신, 해킹, 악성프로그램의 배포, 접속권한 초과행위 등과 같이 관련법을 위반한 경우에는 즉시 영구이용정지를 할 수 있습니다. 본 항에 따른 서비스 이용정지 시 서비스 내의 금액, 포인트, 혜택 및 권리 등도 모두 소멸되며 회사는 이에 대해 별도로 보상하지 않습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 회사는 회원이 다음 중 하나에 해당하는 경우 이용을 즉시 정지할 수 있으며, 이용정지 등의 원인이 된 사유가 완전히 해소되기 전까지는 이용정지 등의 조치를 해제하지 아니할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">① 방송통신위원회ㆍ한국인터넷진흥원ㆍ과학기술정보통신부 등 관계기관이 불법스팸 등 불법행위의 전송사실을 확인하여 이용정지를 요청한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">② 회원이 전송하는 광고로 인하여 회사의 서비스 제공에 장애를 야기하거나 야기할 우려가 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">③ 회원이 전송하는 광고의 수신자가 불법스팸으로 신고하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">④ 회원에게 제공하는 서비스가 불법스팸 전송에 이용되고 있는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑤ 전송한 광고성 정보가 불법스팸임이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑥ 불법스팸 전송으로 과태료가 부가된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">9. 회사는 불법스팸 전송을 방지하기 위해 문자의 일일 전송량을 제한할 수 있으며 자체 모니터링을 강화할 수 있습니다.</p></div></div>
                          <div><p className="font-semibold text-slate-700 mb-1">제 17조 [계약해지]</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회사는 회원이 다음 각 호에 해당할 경우에는 회원의 동의 없이 이용계약을 해지할 수 있으며 그 사실을 회원에게 통지합니다. 회원의 책임 있는 사유로 통지할 수 없는 경우에는 통지된 경우로 간주합니다. 다만 회사가 긴급하게 해지할 필요가 있다고 인정하는 경우에는 지체 없이 사후 통지로 대체할 수 있습니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">① 회원이 이 약관을 위반하고 일정 기간 이내에 위반 내용을 해소하지 않는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">② 회사의 서비스 제공목적 외의 용도로 서비스를 이용하거나 제3자에게 임의로 서비스를 임대한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">③ 방송통신위원회ㆍ한국인터넷진흥원ㆍ과학기술정보통신부 등 관계기관이 불법스팸 등 불법행위의 전송사실을 확인하여 계약해지를 요청하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">④ 제 11조 [회원의 의무] 규정을 위반한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑤ 제 16조 [서비스 이용의 제한 및 정지] 규정에 의하여 이용정지를 당한 이후 1년 이내에 이용정지 사유가 재발한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑥ 제 16조 [서비스 이용의 제한 및 정지] 규정에 따른 이용정지 기간 내에 이용 정지 사유를 해소하지 않고, 이용 정지일로부터 12개월이 경과한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑦ 회사의 이용요금 등의 납입청구에 대하여 회원이 이용요금을 체납할 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑧ 불특정 다수를 대상으로 메시지 등의 방법을 통해 무차별적으로 불법스팸을 전송한 사실이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑨ 회원이 전송한 광고성 정보에 대해 회사가 한국인터넷진흥원에 불법스팸 유무확인을 요청하여 불법스팸임이 확인된 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑩ 수신번호를 자동으로 생성하여 불특정 다수에게 광고성 메시지를 전송한 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑪ 전송자를 확인하지 못하게 할 목적으로 발신번호를 변작하여 영리목적의 광고성 정보를 전송한 사실이 확인된 경우</p></div></div>
                          <div><p className="font-semibold text-slate-700 mb-1">제 18조 [문자 전송량 제한]</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. "정보통신망법"에서 금지하는 대량의 불법스팸 전송을 방지하기 위하여 개인 회원의 아이디 당 1일 500건을 초과하는 메시지를 전송할 수 없습니다. 단, 회원이 제출하는 증빙서류 등을 통해 회사가 불법스팸 전송이 아님을 확인할 수 있는 경우 초과 전송이 가능합니다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 회원이 제출한 증빙서류 등을 통해 불법스팸 전송이 아님을 확인하였더라도 회원의 메시지 전송량이 과다할 경우 회사는 전송을 제한할 수 있습니다.</p></div></div>
                        </div>
                      </div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">4. 사전 수신동의</p><p className="mt-1.5 text-[#1e3a8a] font-semibold">제50조 (영리목적의 광고성 정보 전송 제한)</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">① 누구든지 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하려면 그 수신자의 명시적인 사전 동의를 받아야 한다. 다만, 다음 각 호의 어느 하나에 해당하는 경우에는 사전 동의를 받지 아니한다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 재화등의 거래관계를 통하여 수신자로부터 직접 연락처를 수집한 자가 대통령령으로 정한 기간 이내에 자신이 처리하고 수신자와 거래한 것과 같은 종류의 재화등에 대한 영리목적의 광고성 정보를 전송하려는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. "방문판매 등에 관한 법률"에 따른 전화권유판매자가 육성으로 수신자에게 개인정보의 수집출처를 고지하고 전화권유를 하는 경우</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">② 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하려는 자는 제1항에도 불구하고 수신자가 수신거부의사를 표시하거나 사전 동의를 철회한 경우에는 영리목적의 광고성 정보를 전송하여서는 아니 된다.</p></div><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li>광고 전송자는 광고 전송 이전에 유선 및 이동통신 이용자에게 향후 전송될 광고의 내용 및 전송매체(방법)에 대해 정확히 고지하고 이에 대한 수신자의 동의를 받아야 합니다.</li><li>하나의 사업자가 여러 종류의 서비스를 제공할 경우, 해당 사업자가 전송하는 모든 광고수신에 대해 포괄적으로 동의 받는 것은 안되며, 유형별 서비스를 모두 고지하고 개별적 동의를 받아야 합니다.</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">5. 기존 거래관계</p><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li>기존 거래관계가 있었거나 현재 거래관계가 지속중인 이용자에게는 그 거래관계에서 취급했던 재화 및 서비스에 대한 광고에 한해 별도의 동의절차 없이 보낼 수 있습니다.</li><li>거래관계라 함은 재화 또는 용역을 대상으로 이루어지는 매매행위를 의미하는 것으로, 거래행위가 없는 단순한 무료 서비스ㆍ회원가입 등은 거래의 성립으로 볼 수 없으므로 거래관계가 존재한다고 볼 수 없습니다.</li><li>예를 들어, 대리운전 업체가 고객으로부터 대리운전비를 지급받고 소속 대리운전사로 하여금 대리운전서비스를 제공하도록 하는 것은 서비스를 대상으로 이루어지는 매매행위에 해당하므로, 대리운전 업체와 고객 사이에는 거래관계가 존재한다고 볼 수 있습니다.</li><li>그러므로 대리운전을 1회 이용한 고객이라 할지라도 대리운전업체가 위와 같은 거래관계를 통해 직접 제공받은 정보(전화번호)를 이용하여 광고성 정보를 전송하는 것은 사전 동의를 필요로 하지 않는 경우에 해당됩니다.</li><li>다만, 이러한 예외는 거래관계를 기초로 하는 것이므로 고객이 서비스를 실제 이용한 경우에만 적용됩니다. 단지 서비스 관련 사항을 문의한 경우는 해당하지 않으므로, 그 과정에서 수집한 정보로 광고성 정보를 전송하려면 반드시 사전 동의를 받아야 합니다.</li><li>또한 이용자는 자신이 직접 이용한 번호로 업체를 인지하기 때문에, 업체가 같더라도 여러 번호를 운영하는 경우 기존 거래관계가 인정되지 않습니다. 즉, 번호별로 개별 동의를 획득하여야 합니다. (060 등 번호중심 영업 업종에도 동일 적용)</li><li>기존 거래관계나 사전 동의를 얻은 업체가 동일업체명으로 재화·서비스 제공형태를 변경하였더라도, 이전에 획득한 이용자 정보로 새로운 재화·서비스를 광고할 수 없습니다.</li><li>단, 정보통신망법 상 "정보통신서비스제공자"는 스팸규정 외 개인정보보호 규정도 준수할 의무가 있어 기존거래관계에 의한 사전동의 획득 의무가 면제되지 않을 수 있으니 유의해야 합니다.</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">6. 수신동의 철회</p><p className="mt-1.5 text-[#1e3a8a] font-semibold">제50조 (영리목적의 광고성 정보 전송 제한)</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑥ 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하는 자는 수신자가 수신거부나 수신동의의 철회를 할 때 발생하는 전화요금 등의 금전적 비용을 수신자가 부담하지 아니하도록 대통령령으로 정하는 바에 따라 필요한 조치를 하여야 한다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑦ 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하려는 자는 수신자가 제1항에 따른 사전 동의, 제2항에 따른 수신거부의사 또는 수신동의 철회 의사를 표시할 때에는 해당 수신자에게 대통령령으로 정하는 바에 따라 수신동의, 수신거부 또는 수신동의 철회에 대한 처리 결과를 알려야 한다.</p></div></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">7. 광고전송 허용시간</p><p className="mt-1.5 text-[#1e3a8a] font-semibold">제50조 (영리목적의 광고성 정보 전송 제한)</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">③ 오후 9시부터 그 다음날 오전 8시까지의 시간에 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하려는 자는 제1항에도 불구하고 그 수신자로부터 별도의 사전 동의를 받아야 한다. 다만, 대통령령으로 정하는 매체의 경우에는 그러하지 아니한다.</p></div></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">8. 스팸을 위한 기술적 조치 금지</p><p className="mt-1.5 text-[#1e3a8a] font-semibold">제50조 (영리목적의 광고성 정보 전송 제한)</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑤ 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하는 자는 다음 각 호의 어느 하나에 해당하는 조치를 하여서는 아니 된다.</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">1. 광고성 정보 수신자의 수신거부 또는 수신동의의 철회를 회피ㆍ방해하는 조치</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">2. 숫자ㆍ부호 또는 문자를 조합하여 전화번호ㆍ전자우편주소 등 수신자의 연락처를 자동으로 만들어 내는 조치</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">3. 영리목적의 광고성 정보를 전송할 목적으로 전화번호 또는 전자우편주소를 자동으로 등록하는 조치</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">4. 광고성 정보 전송자의 신원이나 광고 전송 출처를 감추기 위한 각종 조치</p><p className="text-slate-600 leading-[1.9] break-keep pl-[1.55em] -indent-[1.55em]">5. 영리목적의 광고성 정보를 전송할 목적으로 수신자를 기망하여 회신을 유도하는 각종 조치</p></div><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li>광고 수신자의 연락처를 확보하기 위하여 프로그램을 이용해 전화번호를 자동생성ㆍ수집하는 것은 금지합니다. 이는 엑셀의 "드래그(drag)" 기능을 이용하는 것도 포함됩니다.</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">9. 수신자에게 수신거부비용 부담 금지</p><p className="mt-1.5 text-[#1e3a8a] font-semibold">제50조 (영리목적의 광고성 정보 전송 제한)</p><div className="mt-1.5 space-y-2 text-slate-600 leading-[1.9]"><p className="text-slate-600 leading-[1.9] break-keep pl-[1.5em] -indent-[1.5em]">⑥ 전자적 전송매체를 이용하여 영리목적의 광고성 정보를 전송하는 자는 수신자가 수신거부나 수신동의의 철회를 할 때 발생하는 전화요금 등의 금전적 비용을 수신자가 부담하지 아니하도록 대통령령으로 정하는 바에 따라 필요한 조치를 하여야 한다.</p></div><ul className="mt-1.5 space-y-1.5 list-disc pl-5 break-keep marker:text-slate-400 text-slate-600 leading-[1.9]"><li>광고내용 안에 고지된 080 등 수신동의철회 전화번호가 항상 통화 중이거나 신호만 울리고 받지 않는 등 제대로 작동하지 않게 조치하여서는 안 되며, 해당 전화번호로 전화연결 시 요금이 부과되도록 하여서도 안 됩니다.</li></ul></div>
                      <div><p className="font-bold text-slate-800 text-[13px] mb-2 pb-1.5 border-b border-slate-100">위반 시 조치</p><p className="text-slate-600 leading-[1.9] break-keep">불법스팸을 전송한 이용자에 대해서는 이용정지 및 해지, 형사고발 등의 조치를 취합니다. 불법스팸 관련 민원: 고객센터 ☎ 1599-8898</p></div>
                      <p className="text-[10px] text-slate-400 border-t border-slate-100 pt-1.5">▪ 주식회사 피알컴퍼니 스팸방지정책</p>
                    </div>
                    <label className="flex items-center gap-2 px-4 py-2.5 border-t border-slate-100 bg-slate-50 cursor-pointer">
                      <input type="checkbox" checked={agreeSpam} onChange={(e) => setAgreeSpam(e.target.checked)} className="w-4 h-4 accent-[#3366FF]" />
                      <span className="text-[12px] font-bold text-slate-700">스팸방지정책에 동의합니다</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep('signup-select')} className="flex-1 h-12 rounded-xl border border-slate-200 text-[14px] text-slate-600 hover:bg-slate-50">이전단계</button>
                  <button onClick={() => {if (allAgree) setStep('signup-form');}}
                  className={`flex-1 h-12 rounded-xl text-[14px] font-bold transition-colors ${allAgree ? 'bg-brand-navy text-white shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>
                    다음단계
                  </button>
                </div>
              </div>);

          })()}

          {/* ── SIGNUP: 회원정보 입력 ── */}
          {step === 'signup-form' && memberType && (() => {
            const mt = MEMBER_TYPES.find((m) => m.key === memberType);
            return (
              <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-7">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
                  {mt.icon}
                  <div>
                    <div className="text-[15px] font-bold text-slate-900 whitespace-pre-line leading-snug">{mt.label}</div>
                    <div className="text-[12px] text-slate-400">회원가입</div>
                  </div>
                </div>
                {/* 3단계 진행바 */}
                <div className="flex items-center gap-2 mb-6">
                  {STEPS.map((lbl, i) =>
                  <React.Fragment key={i}>
                      <div className={`flex items-center gap-1.5 text-[12px] font-bold ${i === 1 ? 'text-[#3366FF]' : i === 0 ? 'text-slate-400' : 'text-slate-300'}`}>
                        <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] font-black ${i === 1 ? 'bg-[#3366FF] text-white' : i === 0 ? 'bg-slate-300 text-white' : 'bg-slate-100 text-slate-400'}`}>
                          {i === 0 ? '✓' : i + 1}
                        </span>
                        {lbl}
                      </div>
                      {i < 2 && <div className="flex-1 h-px bg-slate-200" />}
                    </React.Fragment>
                  )}
                </div>
              <p className="text-[12px] text-slate-500 mb-4">비즈문자는 회원님의 개인정보를 소중하게 보호하며, 회원님의 동의 없이는 기재하신 회원정보가 누출되지 않습니다.</p>
                {/* 기본정보 */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-[#3366FF] text-white text-[11px] font-black grid place-items-center">●</span>
                    <span className="text-[13px] font-bold text-[#3366FF]">기본정보 입력 <span className="text-red-500">(필수)</span></span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">사용자 이름</label>
                      <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="사용자명을 입력하세요" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">희망 아이디</label>
                      <div className="flex-1 flex gap-2">
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="영문+숫자 조합" />
                        <button className="h-10 px-3 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold whitespace-nowrap">중복확인</button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">비밀번호</label>
                      <input type="password" className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="8자 이상 영문+숫자+특수문자" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">비밀번호 재입력</label>
                      <input type="password" className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="비밀번호를 다시 입력" />
                    </div>
                    <div className="flex items-start gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0 pt-2">비밀번호 재발급</label>
                      <div className="flex-1 space-y-1.5">
                        <select className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]">
                          <option>가장 기억에 남는 장소는?</option>
                          <option>어머니 성함은?</option>
                          <option>출신 초등학교 이름은?</option>
                        </select>
                        <input className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="답변 입력 (최대 30자)" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">E-mail</label>
                      <div className="flex-1 flex items-center gap-1.5">
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="이메일 아이디" />
                        <span className="text-slate-400">@</span>
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="도메인" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">휴대전화번호</label>
                      <div className="flex-1 flex gap-2">
                        <input className="w-20 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" defaultValue="010" />
                        <span className="text-slate-400 self-center">-</span>
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="1234" />
                        <span className="text-slate-400 self-center">-</span>
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="5678" />
                        <button className="h-10 px-3 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold whitespace-nowrap">인증번호 발송</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* 단체정보 */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-5 h-5 rounded-full bg-slate-400 text-white text-[11px] font-black grid place-items-center">●</span>
                    <span className="text-[13px] font-bold text-slate-600">단체정보 입력</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">상호(법인명)</label>
                      <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="상호명 입력" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">사업자등록번호</label>
                      <div className="flex-1 flex items-center gap-1.5">
                        <input className="w-20 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="123" />
                        <span className="text-slate-400">-</span>
                        <input className="w-14 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="12" />
                        <span className="text-slate-400">-</span>
                        <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="12345" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">대표자명</label>
                      <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="대표자명 입력" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">업태</label>
                      <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="예) 유통" />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="w-28 text-[13px] text-slate-600 shrink-0">종목</label>
                      <input className="flex-1 h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="예) 서비스" />
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep('signup-terms')} className="flex-1 h-12 rounded-xl border border-slate-200 text-[14px] text-slate-600 hover:bg-slate-50">이전단계</button>
                  <button onClick={() => setStep('signup-done')} className="flex-1 h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">가입 완료</button>
                </div>
              </div>);

          })()}

          {/* ── SIGNUP: 가입 완료 ── */}
          {step === 'signup-done' &&
          <div className="mt-7 bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-8 text-center">
              {/* 3단계 진행바 */}
              <div className="flex items-center gap-2 mb-8">
                {STEPS.map((lbl, i) =>
              <React.Fragment key={i}>
                    <div className={`flex items-center gap-1.5 text-[12px] font-bold ${i === 2 ? 'text-[#3366FF]' : 'text-slate-400'}`}>
                      <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] font-black ${i === 2 ? 'bg-[#3366FF] text-white' : 'bg-slate-300 text-white'}`}>
                        {i < 2 ? '✓' : i + 1}
                      </span>
                      {lbl}
                    </div>
                    {i < 2 && <div className="flex-1 h-px bg-slate-200" />}
                  </React.Fragment>
              )}
              </div>
              <div className="w-20 h-20 rounded-full bg-[#EFF6FF] grid place-items-center mx-auto mb-5">
                <svg viewBox="0 0 24 24" className="w-10 h-10 text-[#3366FF]" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5" /></svg>
              </div>
              <h2 className="text-[22px] font-black text-slate-900">회원가입이 완료되었습니다!</h2>
              <p className="mt-2 text-[14px] text-slate-500">비즈문자 서비스를 이용해 주셔서 감사합니다.</p>
              <button onClick={handleLogin} className="mt-7 w-full h-12 rounded-xl bg-brand-navy text-white font-bold text-[15px] shadow-[0_10px_15px_-3px_rgba(26,47,111,0.3)]">서비스 시작하기</button>
              <button onClick={() => setStep('login')} className="mt-3 w-full h-11 rounded-xl border border-slate-200 text-[14px] text-slate-500 hover:bg-slate-50">로그인 화면으로</button>
            </div>
          }

        </div>
      </div>
    </PublicShell>
    </FrameShell>);

};

/* ─────── Frames 6, 7 — landing variations ─────── */
const Frame6 = () =>
<FrameShell title="06 비즈문자 시안 6 · 랜딩 v2">
    <PublicShell activeKey="">
    <HeroCarousel />
    <Frame2Sections />
    </PublicShell>
  </FrameShell>;


const Frame2Sections = () =>
<>
    <section className="bg-[#F9FAFB] py-24">
      <div className="max-w-[1400px] mx-auto px-12">
        <SectionHead eyebrow="POWERFUL FEATURES" title="압도적인 비즈니스 성장을 위한 선택" sub="비즈니스 성장을 위한 모든 기능을 하나의 플랫폼에서 완벽하게 경험하세요" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {[['대량 문자 발송', '한 번에 수천 명에게 안정적으로 문자를 발송할 수 있는 강력한 시스템', 'chatBubble', 'from-[#60A5FA] to-[#3366FF]'],
        ['실시간 전송', '99.9% 전송률을 자랑하는 실시간 문자 발송으로 즉시 고객 도달', 'bolt', 'from-[#F472B6] to-[#A855F7]'],
        ['상세한 분석', '발송 결과와 고객 반응을 실시간으로 분석하여 마케팅 ROI 극대화', 'chart', 'from-[#34D399] to-[#10B981]'],
        ['보안 시스템', '개인정보보호법 준수 및 보안 인증을 통한 안전한 문자 발송', 'shield', 'from-[#FB923C] to-[#F97316]'],
        ['고객 관리', '스마트한 고객 세분화와 개인화된 메시지 발송 기능', 'users', 'from-[#C084FC] to-[#8B5CF6]'],
        ['예약 발송', '원하는 시간에 자동으로 발송되는 스마트 예약 시스템', 'clock', 'from-[#60A5FA] to-[#3366FF]']].map(([t, d, ic, g]) =>
        <article key={t} className="bg-white p-7 rounded-2xl border border-slate-100">
              <span className={`icon-3d inline-grid place-items-center w-12 h-12 text-white bg-gradient-to-br ${g}`}><Icon name={ic} className="w-5 h-5" /></span>
              <h3 className="mt-6 text-[18px] font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-[13px] text-slate-500 leading-relaxed">{d}</p>
            </article>
        )}
        </div>
      </div>
    </section>
  </>;

window.Frame2Sections = Frame2Sections;

const Frame7 = () =>
<FrameShell title="07 비즈문자 시안 7 · 랜딩 v3">
    <PublicShell activeKey="">
    <HeroCarousel />
    <Frame2Sections />
    </PublicShell>
  </FrameShell>;


/* ─────── Frame 8 — Dashboard landing (logged-in home) ─────── */
const Frame8 = () => {
  const profile = useProfile();
  return (
    <FrameShell title="08 비즈문자 시안 8 · 대시보드 홈">
    <DashboardLayout active="dash" crumbs={['홈', '대시보드']} promo={false}>
      <div className="mb-8">
        <h1 className="text-[28px] font-black text-brand-navy flex items-center gap-2 flex-wrap">안녕하세요, {profile.name}님 👋{profile.type === 'demo' && <DemoBadge className="text-[11px] px-2 py-1" />}</h1>
        <p className="mt-2 text-[14px] text-slate-500">오늘도 효과적인 비즈니스 메시징을 시작해보세요.</p>
      </div>
      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {[['오늘 발송', '2,450', '+12.5%', 'chatBubble', 'blue'],
          ['이번 달 발송', '45,820', '+8.3%', 'bar', 'green'],
          ['성공률', '98.5%', '+2.1%', 'chart', 'amber'],
          ['잔여 건수', '2,847', '—', 'creditcard', 'slate']].map(([l, v, c, ic, t]) =>
          <div key={l} className="p-5 rounded-xl bg-white border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">{l}</span>
              <Icon name={ic} className={`w-4 h-4 ${t === 'blue' ? 'text-blue-500' : t === 'green' ? 'text-emerald-500' : t === 'amber' ? 'text-amber-500' : 'text-slate-400'}`} sw={2} />
            </div>
            <div className="mt-2 text-[28px] font-black num text-slate-900">{v}</div>
            <div className="mt-1 text-[11.5px] text-slate-500">전일 대비 <span className="text-emerald-500 font-semibold">{c}</span></div>
          </div>
          )}
      </div>

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="text-[18px] font-bold text-slate-900">빠른 시작</h2>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[['문자 발송', '새로운 메시지를 발송하세요', 'paperplane', 'from-[#60A5FA] to-[#3366FF]', 16],
            ['주소록 관리', '수신자 목록을 관리하세요', 'users', 'from-[#F472B6] to-[#A855F7]', 18],
            ['전송결과', '발송 결과를 확인하세요', 'bar', 'from-[#34D399] to-[#10B981]', 25]].map(([t, d, ic, g, target]) =>
            <button key={t} onClick={() => {location.hash = '#' + target;}} className="text-left p-6 rounded-xl border border-slate-200 bg-white hover:border-[#3366FF] hover:shadow-md transition">
              <span className={`icon-3d inline-grid place-items-center w-11 h-11 text-white bg-gradient-to-br ${g}`}><Icon name={ic} className="w-5 h-5" /></span>
              <div className="mt-4 text-[15px] font-bold text-slate-900">{t}</div>
              <div className="mt-1 text-[12.5px] text-slate-500">{d}</div>
            </button>
            )}
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-10 grid grid-cols-3 gap-5">
        <div className="col-span-2 p-6 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold text-slate-900">최근 발송 현황</h3>
            <button onClick={() => {location.hash = '#25';}} className="text-[12px] text-[#3366FF] hover:text-[#2855dd] font-semibold">전체보기 →</button>
          </div>
          <div className="mt-5 space-y-3">
            {[['신제품 출시 알림', '2시간 전', '1,250건', '98.5%', '완료'],
              ['배송 지연 안내', '5시간 전', '320건', '98.4%', '완료'],
              ['회원 등급 업그레이드', '1일 전', '450건', '99.0%', '완료'],
              ['주말 프로모션', '2일 전', '2,300건', '97.9%', '완료']].map(([t, d, c, r, s]) =>
              <div key={t} className="flex items-center gap-3 py-2.5 border-b border-slate-100 last:border-0">
                <div className="w-9 h-9 grid place-items-center rounded-lg bg-[#EFF6FF] text-[#3366FF]"><Icon name="chatBubble" className="w-4 h-4" /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-slate-800 truncate">{t}</div>
                  <div className="text-[11.5px] text-slate-400">{d} · {c}</div>
                </div>
                <div className="text-[12px] font-semibold text-emerald-600 num">{r}</div>
                <Pill tone="green">{s}</Pill>
              </div>
              )}
          </div>
        </div>
        <div className="p-6 rounded-xl bg-gradient-to-br from-[#3366FF] to-[#1A2F6F] text-white">
          <div className="text-[13px] font-bold opacity-90">잔여 건수</div>
          <div className="mt-2 text-[40px] font-black num">2,847</div>
          <div className="mt-1 text-[12px] text-blue-100/80">건</div>
          <button onClick={() => {location.hash = '#24';}} className="mt-5 w-full h-10 rounded-lg bg-white text-[#3366FF] font-bold text-[13px]">충전하기</button>
          <div className="mt-6 pt-5 border-t border-white/20">
            <div className="text-[11.5px] text-blue-100/70">이번 달 사용량</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/20"><div className="h-full rounded-full bg-emerald-300" style={{ width: '62%' }} /></div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-blue-100/80">
              <span>45,820 / 73,500</span><span>62%</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>);

};

/* ─────── Customer Service body (frames 9-13) ─────── */
const FaqBody = ({ active = 0, frames = [9, 10, 11, 12, 13] }) => {
  const { goto, loggedIn } = useNav();
  const tabs = ['자주찾는질문', '1:1상담', '고객의소리', '공지사항', '이벤트'];

  // 자주찾는질문 — 세로 카테고리 + 태그형 Q&A 전용 풀폭 레이아웃
  if (active === 0) return <FaqFull />;

  return (
    <>
      <div className="mt-2 grid gap-6 items-start" style={{ gridTemplateColumns: 'minmax(0,1fr) 300px' }}>
        <div className="min-w-0">
          {active === 1 && <Chat11 />}
          {active === 2 && <VocList />}
          {active === 3 && <NoticeList />}
          {active === 4 && <EventList />}
        </div>
        <aside className="space-y-5">
          {/* 이용안내 — 자주찾는질문 / 1:1상담 전용 안내 카드 (고객지원 위) */}
          {active === 0 &&
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl grid place-items-center shrink-0 bg-[#EFF6FF] text-[#3366FF]"><Icon name="book" className="w-4 h-4" sw={2} /></span>
                <div>
                  <div className="text-[15px] font-bold text-slate-900">이용안내</div>
                  <div className="text-[11.5px] text-slate-400">자주찾는 질문 이용 방법</div>
                </div>
              </div>
              <ul className="p-4 space-y-2.5 text-[12.5px] text-slate-600 leading-relaxed">
                <li className="flex gap-2"><GuideDot/><span>비즈문자 서비스에 대해 <strong className="text-slate-800 font-semibold">자주 묻는 질문</strong>을 모았습니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>궁금한 점을 바로 확인하세요. 회원님의 궁금증을 빠르고 정확하게 해결해 드립니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>찾으시는 질문이 없다면 <button onClick={() => goto(loggedIn ? 32 : 10)} className="text-[#3366FF] font-bold underline-offset-2 hover:underline">1:1 상담</button>을 이용해 주세요.</span></li>
              </ul>
            </div>
          }
          {active === 1 &&
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl grid place-items-center shrink-0 bg-[#EFF6FF] text-[#3366FF]"><Icon name="book" className="w-4 h-4" sw={2} /></span>
                <div>
                  <div className="text-[15px] font-bold text-slate-900">이용안내</div>
                  <div className="text-[11.5px] text-slate-400">1:1 상담 이용 방법</div>
                </div>
              </div>
              <ul className="p-4 space-y-2.5 text-[12.5px] text-slate-600 leading-relaxed">
                <li className="flex gap-2"><GuideDot/><span>고객님이 입력하신 내용은 <strong className="text-slate-800 font-semibold">1:1 상담</strong>의 목적으로만 사용됩니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>휴대폰번호는 답변 완료 시 알려드리기 위함이며, E-mail 주소는 답변 회신을 위해 입력받고 있습니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>본 게시판에 글을 등록하는 것은 이에 동의하는 것으로 간주됩니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>1:1 상담 운영시간은 평일 <strong className="text-slate-800 font-semibold">월~금 09:00~18:00</strong>까지입니다.</span></li>
              </ul>
            </div>
          }
          {active === 2 &&
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl grid place-items-center shrink-0 bg-[#EFF6FF] text-[#3366FF]"><Icon name="book" className="w-4 h-4" sw={2} /></span>
                <div>
                  <div className="text-[15px] font-bold text-slate-900">이용안내</div>
                  <div className="text-[11.5px] text-slate-400">고객의 소리 이용 방법</div>
                </div>
              </div>
              <ul className="p-4 space-y-2.5 text-[12.5px] text-slate-600 leading-relaxed">
                <li className="flex gap-2"><GuideDot/><span>의견에 따라 <strong className="text-slate-800 font-semibold">포인트·등급 업그레이드</strong> 등의 혜택이 지급되오니 고객님의 많은 참여 부탁드립니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>게시판 성격에 맞지 않는 게시물은 <button onClick={() => goto(loggedIn ? 32 : 10)} className="text-[#3366FF] font-bold underline-offset-2 hover:underline">1:1 상담</button> 게시판으로 이동될 수 있습니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>고객의 소리 운영시간은 평일 <strong className="text-slate-800 font-semibold">월~금 09:00~18:00</strong>까지입니다.</span></li>
              </ul>
            </div>
          }
          {active === 3 &&
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl grid place-items-center shrink-0 bg-[#EFF6FF] text-[#3366FF]"><Icon name="book" className="w-4 h-4" sw={2} /></span>
                <div>
                  <div className="text-[15px] font-bold text-slate-900">이용안내</div>
                  <div className="text-[11.5px] text-slate-400">공지사항 이용 방법</div>
                </div>
              </div>
              <ul className="p-4 space-y-2.5 text-[12.5px] text-slate-600 leading-relaxed">
                <li className="flex gap-2"><GuideDot/><span>서비스 이용에 필요한 <strong className="text-slate-800 font-semibold">중요 공지·업데이트</strong> 소식을 안내해 드립니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>제목을 클릭하시면 <strong className="text-slate-800 font-semibold">상세 내용</strong>을 확인하실 수 있습니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>점검·서비스 변경 공지는 안정적인 이용을 위해 사전에 안내되오니 참고 부탁드립니다.</span></li>
                <li className="flex gap-2"><GuideDot/><span>문의 사항은 <button onClick={() => goto(loggedIn ? 32 : 10)} className="text-[#3366FF] font-bold underline-offset-2 hover:underline">1:1 상담</button>을 이용해 주세요.</span></li>
              </ul>
            </div>
          }

          {/* 고객지원 — 채널별 즉시 연결 카드 (전화/채팅/이메일 모두 클릭 동작 연결) */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-br from-[#3366FF] to-[#2855dd] text-white">
              <div className="flex items-center gap-2 text-[15px] font-bold"><Icon name="headset" className="w-4.5 h-4.5" sw={2} />고객지원</div>
              <div className="mt-0.5 text-[12px] text-blue-100">평일 09:00 ~ 18:00 · 주말·공휴일 휴무</div>
            </div>
            <div className="p-3.5 space-y-2.5">
              {[
              { ic: 'phone', tone: 'blue', t: '전화 상담', v: '1599-8898', sub: '평일 09:00 ~ 18:00', href: 'tel:1599-8898' },
              { ic: 'chatBubble', tone: 'green', t: '실시간 채팅', v: '지금 바로 상담하기', sub: '대기 없이 즉시 연결', onClick: () => goto(loggedIn ? 32 : 10) },
              { ic: 'mail', tone: 'amber', t: '이메일 문의', v: 'help@bizsms.co.kr', sub: '24시간 접수 · 평일 답변', href: 'mailto:help@bizsms.co.kr' }].
              map((c) => {
                const chip = { blue: 'bg-[#EFF6FF] text-[#3366FF]', green: 'bg-emerald-50 text-emerald-600', amber: 'bg-amber-50 text-amber-600' }[c.tone];
                const inner =
                <>
                    <span className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${chip}`}><Icon name={c.ic} className="w-4.5 h-4.5" sw={2} /></span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11.5px] font-semibold text-slate-500">{c.t}</div>
                      <div className="text-[14px] font-bold text-slate-900 num truncate">{c.v}</div>
                      <div className="text-[11px] text-slate-400 truncate">{c.sub}</div>
                    </div>
                    <Icon name="chevR" className="w-4 h-4 text-slate-300 shrink-0" sw={2} />
                  </>;

                const cls = "w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-[#3366FF] hover:bg-[#F6F8FF] transition text-left";
                return c.href ?
                <a key={c.t} href={c.href} className={cls}>{inner}</a> :
                <button key={c.t} onClick={c.onClick} className={cls}>{inner}</button>;
              })}
            </div>
          </div>

          {/* 빠른 링크 — 모든 항목 클릭 동작 연결 */}
          <SidebarCard title="빠른 링크" icon="link">
            <ul className="space-y-1 text-[13px] text-slate-700">
              {[
              { ic: 'file', t: '서비스 이용약관', act: () => goto(3) },
              { ic: 'shield', t: '개인정보처리방침', act: () => goto(3) },
              { ic: 'arrow', t: '개발자 API 문서', act: () => alert('개발자 API 문서\n\nREST API v3 연동 가이드와 샘플 코드를 제공합니다.\n· 인증: API Key 발급 후 사용\n· 문서: 발송/조회/잔액 엔드포인트\n\n자세한 문서는 준비 중입니다.') },
              { ic: 'download', t: '모바일 앱 다운로드', act: () => alert('모바일 앱\n\nBiz SMS 모바일 앱(iOS/Android)을 통해 이동 중에도 문자 발송과 전송결과 확인이 가능합니다.\n\n현재 정식 출시를 준비 중입니다.') }].
              map((l) =>
              <li key={l.t}>
                  <button onClick={l.act} className="w-full flex items-center gap-2.5 px-2 h-9 rounded-lg hover:bg-[#F6F8FF] hover:text-[#3366FF] transition text-left">
                    <Icon name={l.ic} className="w-3.5 h-3.5 text-slate-400" sw={2} />
                    <span className="flex-1">{l.t}</span>
                    <Icon name="chevR" className="w-3 h-3 text-slate-300" sw={2} />
                  </button>
                </li>
              )}
            </ul>
          </SidebarCard>
        </aside>
      </div>
    </>);

};

const SidebarCard = ({ title, icon, children }) =>
<div className="p-5 rounded-xl border border-slate-200 bg-white">
    <div className="flex items-center gap-2 text-[14px] font-bold text-slate-900">
      {icon && <Icon name={icon} className="w-4 h-4 text-slate-500" />}{title}
    </div>
    <div className="mt-4 space-y-4">{children}</div>
  </div>;


const FAQ_GROUPS = [
['발송 관련', [
['문자 발송이 실패하는 이유는 무엇인가요?', '발신번호 미등록, 잔액 부족, 수신거부(080) 번호, 잘못된 번호 형식 등이 주요 원인입니다. 전송결과 메뉴에서 실패 사유를 확인하고 실패 건만 골라 재발송할 수 있습니다.'],
['대량 발송 시 시간이 얼마나 걸리나요?', '회선 상황에 따라 다르지만 일반적으로 분당 수천 건이 처리되어 1만 건 기준 수 분 내에 발송이 완료됩니다. 예약 발송으로 원하는 시간에 분산 발송할 수도 있습니다.'],
['발송 가능한 시간대가 있나요?', '일반문자는 24시간 발송 가능합니다. 단, 광고 문자는 정보통신망법에 따라 야간(21시~익일 08시) 발송이 제한됩니다.']]],

['요금 관련', [
['충전한 금액의 유효기간이 있나요?', '충전한 금액(포인트)의 유효기간은 마지막 충전일로부터 5년입니다. 유효기간이 지나면 자동 소멸됩니다.']]],

['계정 관리', [
['비밀번호를 잊어버렸어요.', '로그인 화면의 "비밀번호 찾기"를 통해 가입 시 등록한 이메일로 재설정 링크를 받을 수 있습니다.'],
['회원 탈퇴는 어떻게 하나요?', '마이페이지 > 서비스 탈퇴 메뉴에서 진행할 수 있습니다. 잔여 포인트는 환불 규정에 따라 처리됩니다.']]]];


const FAQ_DATA = [
{ cat: '계정/로그인', q: '비밀번호를 잊어버렸어요. 어떻게 재설정하나요?', a: '로그인 화면의 "비밀번호 찾기"를 통해 가입 시 등록한 이메일로 재설정 링크를 받아 새 비밀번호를 설정할 수 있습니다. 이메일이 오지 않으면 스팸함을 확인해 주세요.', tags: ['비밀번호', '로그인', '계정'] },
{ cat: '문자전송', q: '한 번에 몇 명까지 문자를 보낼 수 있나요?', a: '회원 등급에 따라 1회 발송 한도가 다르며, 일반적으로 수만 건까지 한 번에 발송할 수 있습니다. 대량 발송 시 주소록 불러오기 또는 엑셀 업로드를 이용하면 편리합니다.', tags: ['문자전송', '대량전송', '수량'] },
{ cat: '문자전송', q: '예약 발송은 어떻게 하나요?', a: '문자 작성 화면에서 "예약 발송"을 선택하고 원하는 날짜·시간을 지정하면 됩니다. 예약된 건은 전송결과 > 예약관리에서 발송 전까지 수정·취소할 수 있습니다.', tags: ['예약', '발송', '스케줄'] },
{ cat: '주소록', q: '주소록에 연락처를 일괄로 등록할 수 있나요?', a: '주소록 > 주소록 등록 메뉴에서 엑셀 파일을 업로드하면 연락처를 일괄 등록할 수 있습니다. 제공되는 템플릿 양식을 내려받아 작성 후 업로드하세요.', tags: ['주소록', '일괄등록', '엑셀'] },
{ cat: '요금/결제', q: '충전한 금액의 유효기간이 있나요?', a: '충전한 금액(캐시)의 유효기간은 없습니다. 다만 회원 탈퇴·환불·서비스 이용정지·계약 해지 시에는 캐시 이용에 제약이 따를 수 있습니다.', tags: ['충전', '유효기간', '기간'] },
{ cat: '기술지원', q: '문자가 발송되지 않아요. 왜 그런가요?', a: '발신번호 미등록, 잔액 부족, 수신거부(080) 번호, 잘못된 번호 형식 등이 주요 원인입니다. 전송결과에서 실패 사유를 확인하고 실패 건만 골라 재발송할 수 있습니다.', tags: ['발송실패', '에러', '문제'] },
{ cat: '기술지원', q: '발송 상태는 어디서 확인하나요?', a: '전송결과 메뉴에서 발송 성공·실패·대기 상태를 실시간으로 확인할 수 있으며, 상세보기에서 수신자별 결과를 조회할 수 있습니다.', tags: ['발송상태', '결과', '확인'] }];

const FAQ_CATS = ['전체', '계정/로그인', '문자전송', '요금/결제', '주소록', '기술지원'];
const FAQ_CAT_ICON = { '전체': 'grid', '계정/로그인': 'users', '문자전송': 'chatBubble', '요금/결제': 'creditcard', '주소록': 'book', '기술지원': 'settings' };
const FAQ_POPULAR = [0, 2, 6, 1, 3]; // 인기 질문 (FAQ_DATA 인덱스)

const FaqFull = () => {
  const { goto, loggedIn } = useNav();
  const [cat, setCat] = React.useState('전체');
  const [query, setQuery] = React.useState('');
  const [openQ, setOpenQ] = React.useState(null);
  const q = query.trim().toLowerCase();
  const count = (c) => c === '전체' ? FAQ_DATA.length : FAQ_DATA.filter((d) => d.cat === c).length;
  const filtered = FAQ_DATA.filter((d) =>
  (cat === '전체' || d.cat === cat) && (
  !q || d.q.toLowerCase().includes(q) || d.a.toLowerCase().includes(q) || d.tags.some((t) => t.toLowerCase().includes(q)))
  );
  const openItem = (item) => {setOpenQ(openQ === item.q ? null : item.q);};
  const jumpTo = (item) => {setCat('전체');setQuery('');setOpenQ(item.q);};

  return (
    <div className="mt-2">
      {/* 검색 */}
      <div className="relative max-w-[640px] mx-auto">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="질문을 검색해보세요..." className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-[13.5px] placeholder-slate-400 outline-none focus:border-[#3366FF] shadow-[0_4px_14px_-10px_rgba(15,23,42,0.3)]" />
        <Icon name="search" className="absolute left-4 top-4 w-4 h-4 text-slate-400" />
      </div>

      {/* 2-col: 카테고리/인기질문 | 질문과 답변 */}
      <div className="mt-7 grid gap-5 items-start" style={{ gridTemplateColumns: '232px minmax(0,1fr) 300px' }}>
        {/* 좌측 세로 카테고리 + 인기질문 */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-100 text-[13.5px] font-bold text-slate-800 inline-flex items-center gap-2"><Icon name="book" className="w-4 h-4 text-[#3366FF]" sw={2} />카테고리</div>
            <nav className="p-2">
              {FAQ_CATS.map((c) => {
                const on = cat === c;
                return (
                  <button key={c} onClick={() => {setCat(c);setOpenQ(null);}} className={`w-full h-10 px-3 rounded-lg flex items-center gap-2.5 text-[13px] font-semibold transition mb-0.5 ${on ? 'bg-[#3366FF] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                    <Icon name={FAQ_CAT_ICON[c]} className={`w-3.5 h-3.5 ${on ? 'text-white' : 'text-slate-400'}`} sw={2} />
                    <span className="flex-1 text-left">{c}</span>
                    <span className={`text-[11px] font-bold num px-1.5 h-5 grid place-items-center rounded-full ${on ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'}`}>{count(c)}</span>
                  </button>);

              })}
            </nav>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-100 text-[13.5px] font-bold text-slate-800 inline-flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-emerald-500" sw={2.4} />인기 질문</div>
            <ul className="p-2">
              {FAQ_POPULAR.map((idx, i) =>
              <li key={idx}>
                  <button onClick={() => jumpTo(FAQ_DATA[idx])} className="w-full flex items-start gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-50 text-left transition group">
                    <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#3366FF] text-[11px] font-bold grid place-items-center shrink-0 mt-0.5 num">{i + 1}</span>
                    <span className="text-[12.5px] text-slate-600 leading-snug break-keep group-hover:text-[#3366FF] transition">{FAQ_DATA[idx].q}</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* 우측 질문과 답변 */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden min-w-0">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[14.5px] font-bold text-slate-900 inline-flex items-center gap-2"><Icon name="headset" className="w-4 h-4 text-[#3366FF]" sw={2} />질문과 답변</div>
            <span className="text-[11.5px] font-bold text-[#3366FF] bg-[#EFF6FF] px-2.5 py-1 rounded-full num">{filtered.length}개 결과</span>
          </div>
          <div className="divide-y divide-slate-100">
            {filtered.map((d) => {
              const isOpen = openQ === d.q;
              return (
                <div key={d.q}>
                  <button onClick={() => openItem(d)} className="w-full px-5 py-4 flex items-start gap-3 text-left transition hover:bg-slate-50/60">
                    <span className="shrink-0 mt-0.5 text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md whitespace-nowrap">{d.cat}</span>
                    <div className="flex-1 min-w-0">
                      <div className={`text-[13.5px] break-keep ${isOpen ? 'text-[#3366FF] font-bold' : 'text-slate-800 font-semibold'}`}>{d.q}</div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {d.tags.map((t) => <span key={t} className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">#{t}</span>)}
                      </div>
                    </div>
                    <Icon name={isOpen ? 'chevU' : 'chevD'} className="w-4 h-4 text-slate-400 shrink-0 mt-1" sw={2} />
                  </button>
                  {isOpen &&
                  <div className="px-5 pb-5 pl-[88px]">
                      <div className="p-4 rounded-xl bg-[#F6F8FF] text-[13px] text-slate-600 leading-relaxed break-keep">{d.a}</div>
                    </div>
                  }
                </div>);

            })}
            {filtered.length === 0 &&
            <div className="p-12 text-center text-[13px] text-slate-500">'{query}'에 대한 검색 결과가 없습니다.</div>
            }
          </div>
        </div>

        {/* 우측 레일 — 이용안내 / 1:1 상담 / 전화 상담 */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-slate-100 text-[13.5px] font-bold text-slate-800 inline-flex items-center gap-2"><Icon name="book" className="w-4 h-4 text-[#3366FF]" sw={2} />이용안내</div>
            <ul className="p-4 space-y-2.5 text-[12px] text-slate-600 leading-relaxed">
              <li className="flex gap-2"><GuideDot/><span>비즈문자 서비스에 대해 <strong className="text-slate-800 font-semibold">자주 묻는 질문</strong>을 모았습니다.</span></li>
              <li className="flex gap-2"><GuideDot/><span>카테고리·검색으로 궤금한 점을 빠르게 확인하세요.</span></li>
              <li className="flex gap-2"><GuideDot/><span>찾으시는 질문이 없다면 <button onClick={() => goto(loggedIn ? 32 : 10)} className="text-[#3366FF] font-bold underline-offset-2 hover:underline">1:1 상담</button>을 이용해 주세요.</span></li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-[14px] font-bold text-slate-900 inline-flex items-center gap-2"><Icon name="chatBubble" className="w-4 h-4 text-[#3366FF]" sw={2} />1:1 상담</div>
            <p className="mt-2 text-[12.5px] text-slate-500 leading-relaxed break-keep">원하는 답변을 찾지 못하셨나요? 전문 상담원이 도와드립니다.</p>
            <button onClick={() => goto(loggedIn ? 32 : 10)} className="mt-3.5 w-full h-10 px-5 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 hover:bg-[#2855dd] transition">상담 신청하기 <Icon name="chevR" className="w-3.5 h-3.5" sw={2.4} /></button>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
            <div className="text-[14px] font-bold text-slate-900 inline-flex items-center gap-2"><Icon name="phone" className="w-4 h-4 text-emerald-600" sw={2} />전화 상담</div>
            <p className="mt-2 text-[12.5px] text-slate-500 leading-relaxed break-keep">급하신 경우 전화로 바로 상담받으세요.</p>
            <div className="mt-3.5 space-y-1.5">
              <a href="tel:1599-8898" className="text-[19px] font-black text-slate-900 num inline-flex items-center gap-2 hover:text-emerald-600 transition"><Icon name="phone" className="w-4 h-4 text-emerald-600" sw={2} />1599-8898</a>
              <div className="text-[12px] text-slate-500 inline-flex items-center gap-1.5"><Icon name="clock" className="w-3.5 h-3.5 text-slate-400" sw={2} />평일 9:00 ~ 18:00</div>
            </div>
          </div>
        </div>
      </div>
    </div>);

};

const FaqList = () => {
  const [openQ, setOpenQ] = React.useState('문자 발송이 실패하는 이유는 무엇인가요?');
  const [query, setQuery] = React.useState('');
  const q = query.trim().toLowerCase();
  return (
    <>
    <div className="relative">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="궁금한 내용을 검색하세요..." className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-[13px] placeholder-slate-400 outline-none focus:border-[#3366FF]" />
      <Icon name="search" className="absolute left-4 top-4 w-4 h-4 text-slate-400" />
    </div>
    {FAQ_GROUPS.map(([h, qs]) => {
        const filtered = qs.filter(([qq, aa]) => !q || qq.toLowerCase().includes(q) || aa.toLowerCase().includes(q));
        if (filtered.length === 0) return null;
        return (
          <div key={h} className="mt-6 p-2 rounded-xl border border-slate-200 bg-white">
        <div className="px-4 pt-3 pb-2 text-[12px] font-bold text-[#3366FF] tracking-wide">{h}</div>
        <div className="divide-y divide-slate-100">
          {filtered.map(([qq, aa]) => {
                const isOpen = openQ === qq;
                return (
                  <div key={qq}>
                <button onClick={() => setOpenQ(isOpen ? '' : qq)} className={`w-full px-4 py-3.5 flex items-center gap-3 text-left text-[13.5px] transition ${isOpen ? 'text-[#3366FF] font-bold' : 'text-slate-700 hover:text-[#3366FF]'}`}>
                  <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#3366FF] text-[11px] font-black grid place-items-center shrink-0">Q</span>
                  <span className="flex-1">{qq}</span>
                  <Icon name={isOpen ? 'chevU' : 'chevD'} className="w-3.5 h-3.5 text-slate-400 shrink-0" sw={2} />
                </button>
                {isOpen &&
                    <div className="px-4 pb-4 pl-12">
                    <div className="p-4 rounded-lg bg-[#F6F8FF] text-[13px] text-slate-600 leading-relaxed">{aa}</div>
                  </div>
                    }
              </div>);

              })}
        </div>
      </div>);

      })}
    {FAQ_GROUPS.every(([, qs]) => qs.filter(([qq, aa]) => !q || qq.toLowerCase().includes(q) || aa.toLowerCase().includes(q)).length === 0) &&
      <div className="mt-6 p-10 rounded-xl border border-slate-200 bg-white text-center text-[13px] text-slate-500">'{query}'에 대한 검색 결과가 없습니다.</div>
      }
  </>);

};
const Chat11 = () => {
  const { loggedIn, goto } = useNav();
  const profile = useProfile();
  const [query, setQuery] = React.useState('');
  const labelCls = "w-[92px] shrink-0 px-3 py-3 bg-slate-50 text-slate-500 text-[12.5px] font-semibold flex items-center";
  const cellCls = "flex-1 px-3 py-2.5";
  const inputCls = "w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none";
  const inquiries = loggedIn ? [
  ['발송 관련', '문자가 일부만 발송됩니다', profile.name, '2026-04-03', '답변완료'],
  ['요금/결제', '세금계산서 재발행 요청', profile.name, '2026-03-28', '답변완료'],
  ['계정 관리', '발신번호 추가 등록 문의', profile.name, '2026-03-15', '접수']] :
  [];
  const q = query.trim().toLowerCase();
  const rows = inquiries.filter(([c, t]) => !q || t.toLowerCase().includes(q) || c.toLowerCase().includes(q));
  return (
    <div className="space-y-4">
    {/* 1:1 상담 신청 폼 */}
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-[15px] font-bold text-slate-900">1:1 상담 신청</h3>
        <p className="mt-0.5 text-[12px] text-slate-500">문의 사항을 등록해 주시면 영업일 기준 24시간 이내 답변드립니다.</p>
      </div>
      {!loggedIn &&
        <div className="m-4 mb-0 p-3 rounded-lg bg-[#FFF7E6] border border-[#FED7AA] flex items-start gap-2">
          <Icon name="info" className="w-4 h-4 text-[#D97706] mt-0.5" />
          <div className="text-[12.5px] text-[#92400E] leading-relaxed flex-1">문의 등록은 로그인 후 가능합니다. 자주 묻는 질문은 로그인 없이 자유롭게 확인하실 수 있습니다.</div>
        </div>
        }
      <div className="p-4">
        <div className="rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
          {/* 메뉴 */}
          <div className="flex">
            <div className={labelCls}>메뉴</div>
            <div className={cellCls}>
              <div className="relative inline-block">
                <select className="h-9 px-3 pr-8 rounded-md border border-slate-200 bg-white text-[12.5px] font-medium text-slate-600 appearance-none focus:border-[#3366FF] outline-none">
                  <option>선택</option><option>발송 관련</option><option>요금/결제</option><option>계정 관리</option><option>기타</option>
                </select>
                <Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
          {/* 제목 */}
          <div className="flex">
            <div className={labelCls}>제목</div>
            <div className={cellCls}><input className={inputCls} placeholder="제목을 입력해 주세요" /></div>
          </div>
          {/* 연락처 */}
          <div className="flex">
            <div className={labelCls}>연락처</div>
            <div className={cellCls + " grid grid-cols-1 sm:grid-cols-2 gap-2"}>
              <input className={inputCls} placeholder="E-mail" defaultValue="itint@prcompany.co.kr" />
              <input className={inputCls + " num"} placeholder="휴대폰번호" defaultValue="010-2896-1361" />
            </div>
          </div>
          {/* 내용 */}
          <div className="flex">
            <div className={labelCls + " items-start pt-3"}>내용</div>
            <div className={cellCls}><textarea rows="7" className="w-full p-3 rounded-md border border-slate-200 text-[12.5px] leading-relaxed resize-none focus:border-[#3366FF] outline-none" placeholder="문의 내용을 자세히 입력해 주세요" /></div>
          </div>
        </div>
        <div className="mt-3 flex justify-end">
          {loggedIn ?
            <button onClick={() => alert('1:1 문의가 등록되었습니다. 영업일 기준 24시간 이내 답변드립니다.')} className="h-10 px-7 rounded-lg bg-[#3366FF] text-white text-[13.5px] font-bold hover:bg-[#2855dd] transition">등록</button> :

            <button onClick={() => goto(5)} className="h-10 px-7 rounded-lg btn-3d text-white text-[13.5px] font-bold inline-flex items-center gap-1.5"><Icon name="user" className="w-4 h-4" sw={2} />로그인하고 문의하기</button>
            }
        </div>
      </div>
    </div>

    {/* 검색 */}
    <div className="rounded-xl border border-slate-200 bg-white p-3 flex items-center gap-2 flex-wrap">
      <div className="px-3 h-9 rounded-md border border-slate-200 bg-slate-50 text-[12.5px] font-semibold text-slate-600 inline-flex items-center whitespace-nowrap">전체검색</div>
      <div className="relative flex-1 min-w-[180px]">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="검색어를 입력하세요" className="w-full h-9 pl-3 pr-8 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none" />
        {query && <button onClick={() => setQuery('')} className="absolute right-2 top-2 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5" /></button>}
      </div>
      <button className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="search" className="w-3.5 h-3.5" />검색</button>
    </div>

    {/* 1:1 상담 내역 */}
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <table className="w-full text-[13px]">
        <thead className="bg-slate-50 text-slate-500 text-[12px] border-b border-slate-200">
          <tr>
            <th className="w-[56px] px-3 py-3 font-semibold text-center">번호</th>
            <th className="w-[88px] px-3 py-3 font-semibold text-center whitespace-nowrap">분류</th>
            <th className="px-3 py-3 font-semibold text-left">제목</th>
            <th className="w-[96px] px-3 py-3 font-semibold text-center whitespace-nowrap hidden sm:table-cell">작성자</th>
            <th className="w-[112px] px-3 py-3 font-semibold text-center whitespace-nowrap">등록일</th>
            <th className="w-[88px] px-3 py-3 font-semibold text-center whitespace-nowrap">처리상태</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([cat, t, author, date, status], i) =>
            <tr key={i} onClick={() => alert(`[${cat}] ${t}\n\n작성자: ${author} · ${date}\n처리상태: ${status}`)} className="border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition">
              <td className="px-3 py-3 text-center num text-slate-400">{rows.length - i}</td>
              <td className="px-3 py-3 text-center text-[12px] text-slate-600 whitespace-nowrap">{cat}</td>
              <td className="px-3 py-3 font-semibold text-slate-800 truncate">{t}</td>
              <td className="px-3 py-3 text-center text-[12px] text-slate-500 whitespace-nowrap hidden sm:table-cell">{author}</td>
              <td className="px-3 py-3 text-center num text-slate-400 whitespace-nowrap">{date}</td>
              <td className="px-3 py-3 text-center"><Pill tone={status === '답변완료' ? 'green' : 'amber'}>{status}</Pill></td>
            </tr>
            )}
          {rows.length === 0 && <tr><td colSpan={6} className="px-3 py-14 text-center text-[13px] text-slate-400">{q ? `'${query}'에 대한 검색 결과가 없습니다.` : '등록된 1:1 상담 내역이 없습니다.'}</td></tr>}
        </tbody>
      </table>
    </div>
  </div>);

};
const VOC_CATS = ['개선사항', '오류사항', '아이디어', '기타의견'];
const VOC_OS = ['선택안함', 'Windows 11', 'Windows 10', 'macOS', '기타'];
const VOC_BROWSER = ['선택안함', 'Chrome', 'Edge', 'Safari', '기타'];
const VOC_NOTIFY = ['통보안함', '문자통보', '이메일발송', '문자발송+이메일'];
const VocForm = ({ onClose }) => {
  const { loggedIn, goto } = useNav();
  const [cat, setCat] = React.useState('개선사항');
  const [secret, setSecret] = React.useState(false);
  const [notify, setNotify] = React.useState('통보안함');
  const [fileName, setFileName] = React.useState('');
  const fileRef = React.useRef(null);
  const labelCls = "w-[92px] shrink-0 px-3 py-3 bg-slate-50 text-slate-500 text-[12.5px] font-semibold flex items-center";
  const cellCls = "flex-1 px-3 py-2.5";
  const inputCls = "w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none";
  const selCls = "h-9 px-3 pr-8 rounded-md border border-slate-200 bg-white text-[12.5px] font-medium text-slate-600 appearance-none focus:border-[#3366FF] outline-none";
  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[15px] font-bold text-slate-900"><Icon name="pencil" className="w-4 h-4 text-[#3366FF]" sw={2} />의견 남기기</div>
        <button onClick={onClose} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4" /></button>
      </div>
      {!loggedIn &&
      <div className="m-4 mb-0 p-3 rounded-lg bg-[#FFF7E6] border border-[#FED7AA] flex items-start gap-2">
          <Icon name="info" className="w-4 h-4 text-[#D97706] mt-0.5" />
          <div className="text-[12.5px] text-[#92400E] leading-relaxed flex-1">의견 등록은 로그인 후 가능합니다.</div>
        </div>
      }
      <div className="p-4">
        <div className="rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
          {/* 분류 */}
          <div className="flex">
            <div className={labelCls}>분류</div>
            <div className={cellCls + " flex items-center gap-4 flex-wrap"}>
              {VOC_CATS.map((c) =>
              <label key={c} className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer">
                  <input type="radio" name="voc-cat" checked={cat === c} onChange={() => setCat(c)} className="w-3.5 h-3.5 accent-[#3366FF]" />{c}
                </label>
              )}
            </div>
          </div>
          {/* 제목 + 비밀글 */}
          <div className="flex">
            <div className={labelCls}>제목</div>
            <div className={cellCls + " flex items-center gap-3"}>
              <input className={inputCls + " flex-1"} placeholder="제목을 입력해 주세요" />
              <label className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-600 whitespace-nowrap cursor-pointer">
                <input type="checkbox" checked={secret} onChange={() => setSecret(!secret)} className="w-3.5 h-3.5 accent-[#3366FF]" />비밀글
              </label>
            </div>
          </div>
          {/* 운영체제 / 브라우저 */}
          <div className="flex">
            <div className={labelCls}>이용환경</div>
            <div className={cellCls + " flex items-center gap-2 flex-wrap"}>
              <div className="relative"><select className={selCls}>{VOC_OS.map((o) => <option key={o}>{o}</option>)}</select><Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" /></div>
              <div className="relative"><select className={selCls}>{VOC_BROWSER.map((o) => <option key={o}>{o}</option>)}</select><Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" /></div>
            </div>
          </div>
          {/* E-mail / 휴대폰 */}
          <div className="flex">
            <div className={labelCls}>연락처</div>
            <div className={cellCls + " grid grid-cols-1 sm:grid-cols-2 gap-2"}>
              <input className={inputCls} placeholder="E-mail" defaultValue="itint@prcompany.co.kr" />
              <input className={inputCls + " num"} placeholder="휴대폰번호" defaultValue="010-2896-1361" />
            </div>
          </div>
          {/* 내용 */}
          <div className="flex">
            <div className={labelCls + " items-start pt-3"}>내용</div>
            <div className={cellCls}><textarea rows="6" className="w-full p-3 rounded-md border border-slate-200 text-[12.5px] leading-relaxed resize-none focus:border-[#3366FF] outline-none" placeholder="의견을 자세히 입력해 주세요" /></div>
          </div>
          {/* 파일등록 */}
          <div className="flex">
            <div className={labelCls}>파일등록</div>
            <div className={cellCls + " flex items-center gap-2 flex-wrap"}>
              <button onClick={() => fileRef.current?.click()} className="h-9 px-3.5 rounded-md border border-slate-200 text-slate-700 text-[12.5px] font-bold hover:border-[#3366FF] hover:text-[#3366FF] transition inline-flex items-center gap-1.5"><Icon name="download" className="w-3.5 h-3.5 rotate-180" sw={2} />파일 선택</button>
              <input ref={fileRef} type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
              <span className="text-[12px] text-slate-400 truncate">{fileName || '선택된 파일 없음'}</span>
              <span className="text-[11px] text-slate-400 w-full">확장자 : gif, bmp, jpg, png, doc, docx, hwp, ppt, pptx</span>
            </div>
          </div>
          {/* 통보여부 */}
          <div className="flex">
            <div className={labelCls}>통보여부</div>
            <div className={cellCls + " flex items-center gap-4 flex-wrap"}>
              {VOC_NOTIFY.map((n) =>
              <label key={n} className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer">
                  <input type="radio" name="voc-notify" checked={notify === n} onChange={() => setNotify(n)} className="w-3.5 h-3.5 accent-[#3366FF]" />{n}
                </label>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-center gap-2.5">
          {loggedIn ?
          <button onClick={() => {alert('의견이 등록되었습니다. 소중한 의견 감사합니다.');onClose();}} className="h-11 px-9 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">등록</button> :

          <button onClick={() => goto(5)} className="h-11 px-9 rounded-lg btn-3d text-white text-[14px] font-bold inline-flex items-center gap-1.5"><Icon name="user" className="w-4 h-4" sw={2} />로그인하고 등록</button>
          }
          <button onClick={onClose} className="h-11 px-9 rounded-lg border border-slate-300 text-slate-600 text-[14px] font-bold hover:bg-slate-50 transition">취소</button>
        </div>
      </div>
    </div>);

};
const VocList = () => {
  const profile = useProfile();
  const [writing, setWriting] = React.useState(false);
  const items = [
  ['소중한 의견 감사합니다', '관리자', '2026-04-08', '답변완료', '보내주신 의견은 서비스 개선에 소중히 반영하고 있습니다. 앞으로도 많은 관심 부탁드립니다.'],
  ['예약 발송 시간 단위 개선 요청', profile.name, '2026-04-05', '검토중', '분 단위 예약 기능에 대한 요청을 접수했습니다. 현재 개발팀에서 검토 중이며 차기 업데이트에 반영을 검토하고 있습니다.'],
  ['엑셀 업로드 시 인코딩 안내 필요', profile.name, '2026-04-01', '답변완료', '업로드 화면에 UTF-8/EUC-KR 인코딩 안내 문구를 추가했습니다. 의견 감사합니다.']];

  return (
    <div className="space-y-3">
    <div className="flex items-center justify-between">
      <p className="text-[12.5px] text-slate-500">서비스에 대한 의견을 남겨주시면 검토 후 반영하겠습니다.</p>
      <button onClick={() => setWriting((w) => !w)} className="h-9 px-4 rounded-lg btn-3d text-white text-[12.5px] font-bold inline-flex items-center gap-1.5">
        <Icon name="pencil" className="w-3.5 h-3.5" sw={2} />의견 남기기
      </button>
    </div>
    {writing && <VocForm onClose={() => setWriting(false)} />}
    {items.map(([t, a, d, s, detail]) =>
      <button key={t} onClick={() => alert(`${t}\n\n${detail}\n\n— ${a} · ${d} · ${s}`)} className="w-full text-left p-5 rounded-xl border border-slate-200 bg-white flex items-center gap-4 hover:border-[#3366FF] transition">
        <div className="w-10 h-10 rounded-full bg-[#EFF6FF] grid place-items-center text-[#3366FF] shrink-0"><Icon name="smile" className="w-5 h-5" /></div>
        <div className="flex-1 min-w-0">
          <div className="text-[14px] font-semibold text-slate-800 truncate">{t}</div>
          <div className="text-[11.5px] text-slate-500 mt-0.5 num">{a} · {d}</div>
        </div>
        <Pill tone={s === '답변완료' ? 'green' : 'amber'}>{s}</Pill>
        <Icon name="chevR" className="w-4 h-4 text-slate-300 shrink-0" sw={2} />
      </button>
      )}
  </div>);

};
const NOTICES = [
['[공지] 불법 스팸 전송금지 안내', 'red', '중요', '2024-12-12', '정보통신망법에 따라 광고성 정보 전송 시 (광고) 표기·수신거부 방법 명시·야간(21시~익일8시) 발송 제한을 반드시 준수해야 합니다. 위반 시 발송이 제한되거나 계정이 정지될 수 있으니 주의 바랍니다.'],
['[공지] 이용약관 변경 안내', 'blue', '안내', '2024-08-27', '서비스 이용약관 일부 조항이 변경됩니다. 변경된 약관은 공지일로부터 7일 후 효력이 발생하며, 자세한 내용은 하단 이용약관 전문을 통해 확인하실 수 있습니다.'],
['[공지] 발신번호 등록 변경 안내', 'blue', '안내', '2022-07-28', '전기통신사업법에 따라 모든 발신번호는 사전 등록 후 사용 가능합니다. 미등록 번호로는 발송이 제한되오니 마이페이지 > 발신번호 등록 메뉴에서 미리 등록해 주세요.'],
['[공지] 긴급 서버 점검 안내', 'red', '중요', '2020-12-01', '긴급 서버 점검이 진행됩니다. 점검 시간 동안 문자 발송 및 충전 서비스 이용이 일시 중단되며, 예약 발송 건은 점검 종료 후 정상 발송됩니다.'],
['[공지] 시스템 정기점검 안내', 'slate', '점검', '2020-11-13', '안정적인 서비스 제공을 위한 정기점검이 진행됩니다. 점검 시간은 작업 상황에 따라 단축될 수 있으며, 이용에 참고 부탁드립니다.'],
['[공지] 웹 사이트 재실행 안내', 'slate', '안내', '2020-08-31', '사이트 개편 작업으로 일시적으로 접속이 원활하지 않을 수 있습니다. 작업 완료 후 더욱 빠르고 편리한 서비스로 찾아뵙겠습니다.'],
['[공지] IDC 서버 이전 및 점검 안내', 'slate', '점검', '2019-12-12', '데이터센터 이전 작업이 진행됩니다. 작업 시간 동안 서비스 이용이 제한될 수 있으며, 발송 예약 건은 작업 종료 후 순차 발송됩니다.'],
['[공지] 시스템 정기점검 안내', 'slate', '점검', '2019-08-19', '정기 시스템 점검이 진행됩니다. 점검 중에는 발송·조회 기능이 일시 중단될 수 있습니다.'],
['[공지] 문자전송 엑셀컨트롤 ActiveX 제거', 'blue', '업데이트', '2019-04-30', '보안 강화를 위해 ActiveX 기반 엑셀 업로드 기능이 제거되고, 표준 웹 방식의 업로드로 대체되었습니다. 별도 설치 없이 엑셀 파일을 바로 업로드할 수 있습니다.'],
['[공지] 광고성 메시지 수신동의 확인 의무 안내', 'red', '중요', '2018-11-21', '광고성 정보 전송 시 수신자의 사전 수신동의 여부를 확인할 의무가 있습니다. 동의 내역을 보관하고 수신거부 요청은 즉시 처리해 주세요.'],
['[공지] 예약 발송 기능 개선 안내', 'blue', '업데이트', '2018-09-10', '분 단위 예약이 가능해졌으며, 예약 목록에서 발송 전까지 내용·수신자·시간을 자유롭게 수정할 수 있습니다.'],
['[공지] 개인정보처리방침 변경 안내', 'blue', '안내', '2018-06-05', '개인정보 보유 기간 및 위탁 항목 일부가 변경됩니다. 자세한 내용은 개인정보처리방침 전문을 참고해 주세요.'],
['[공지] API v3 출시 안내', 'blue', '업데이트', '2018-03-28', '응답 속도와 안정성이 개선된 API v3가 출시되었습니다. 발송 상태 웹훅(webhook)을 지원하며, 기존 v2 연동 고객은 마이그레이션을 권장드립니다.'],
['[공지] 설 연휴 고객센터 운영 안내', 'slate', '안내', '2018-02-12', '연휴 기간 중에도 문자 발송·충전 서비스는 정상 운영됩니다. 전화/채팅 상담은 휴무이며 1:1 문의는 연휴 종료 후 순차 답변드립니다.'],
['[공지] 대량 발송 단가 인하 안내', 'blue', '안내', '2018-01-03', '대량 발송 고객을 위한 구간별 단가가 인하되었습니다. 자세한 요금은 요금충전 메뉴에서 확인하실 수 있습니다.']];

const NoticeList = () => {
  const [openIdx, setOpenIdx] = React.useState(-1);
  const [query, setQuery] = React.useState('');
  const [pageSize, setPageSize] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const q = query.trim().toLowerCase();
  const filtered = NOTICES.filter(([t, tone, pill, date, detail]) => !q || t.toLowerCase().includes(q) || detail.toLowerCase().includes(q));
  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const curPage = Math.min(page, pageCount);
  const start = (curPage - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);
  const doSearch = () => setPage(1);
  return (
    <div className="space-y-4">
    {/* 검색 + 보기 개수 */}
    <div className="rounded-xl border border-slate-200 bg-white p-3 flex items-center gap-2 flex-wrap">
      <div className="px-3 h-9 rounded-md border border-slate-200 bg-slate-50 text-[12.5px] font-semibold text-slate-600 inline-flex items-center whitespace-nowrap">제목+내용</div>
      <div className="relative flex-1 min-w-[180px]">
        <input value={query} onChange={(e) => {setQuery(e.target.value);setPage(1);}} onKeyDown={(e) => e.key === 'Enter' && doSearch()} placeholder="검색어를 입력하세요" className="w-full h-9 pl-3 pr-8 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none" />
        {query && <button onClick={() => setQuery('')} className="absolute right-2 top-2 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5" /></button>}
      </div>
      <button onClick={doSearch} className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="search" className="w-3.5 h-3.5" />검색</button>
      <div className="relative ml-auto">
        <select value={pageSize} onChange={(e) => {setPageSize(Number(e.target.value));setPage(1);}} className="h-9 pl-3 pr-8 rounded-md border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-600 appearance-none focus:border-[#3366FF] outline-none">
          {[10, 20, 30].map((n) => <option key={n} value={n}>{n}개 보기</option>)}
        </select>
        <Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>

    {/* 게시판 테이블 */}
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <table className="w-full text-[13px]">
        <thead className="bg-slate-50 text-slate-500 text-[12px] border-b border-slate-200">
          <tr>
            <th className="w-[64px] px-3 py-3 font-semibold text-center">번호</th>
            <th className="px-3 py-3 font-semibold text-left">제목</th>
            <th className="w-[120px] px-3 py-3 font-semibold text-center whitespace-nowrap">등록일</th>
          </tr>
        </thead>
        <tbody>
          {pageRows.map(([t, tone, pill, date, detail]) => {
              const idx = NOTICES.findIndex((n) => n[0] === t && n[3] === date);
              const no = NOTICES.length - idx;
              const isOpen = openIdx === idx;
              return (
                <React.Fragment key={idx}>
                <tr onClick={() => setOpenIdx(isOpen ? -1 : idx)} className={`border-b border-slate-100 cursor-pointer transition ${isOpen ? 'bg-[#F6F8FF]' : 'hover:bg-slate-50'}`}>
                  <td className="px-3 py-3 text-center num text-slate-400">{no}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Pill tone={tone}>{pill}</Pill>
                      <span className={`truncate ${isOpen ? 'font-bold text-[#3366FF]' : 'font-semibold text-slate-800'}`}>{t.replace(/^\[공지\]\s*/, '')}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-center num text-slate-400 whitespace-nowrap">{date}</td>
                </tr>
                {isOpen &&
                  <tr className="border-b border-slate-100 bg-[#F6F8FF]/40">
                    <td></td>
                    <td colSpan={2} className="px-3 py-4 pr-5">
                      <div className="p-4 rounded-lg bg-white border border-slate-200 text-[13px] text-slate-600 leading-relaxed">{detail}</div>
                    </td>
                  </tr>
                  }
              </React.Fragment>);

            })}
          {pageRows.length === 0 && <tr><td colSpan={3} className="px-3 py-12 text-center text-[13px] text-slate-400">'{query}'에 대한 검색 결과가 없습니다.</td></tr>}
        </tbody>
      </table>
    </div>

    {/* 페이지네이션 */}
    {pageCount > 1 &&
      <div className="flex items-center justify-center gap-1">
        <button disabled={curPage === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className={`h-8 px-2.5 rounded-md text-[12px] font-semibold border transition ${curPage === 1 ? 'border-slate-100 text-slate-300 cursor-not-allowed' : 'border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>이전</button>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) =>
        <button key={n} onClick={() => setPage(n)} className={`min-w-[32px] h-8 px-2 rounded-md text-[12.5px] font-bold transition ${n === curPage ? 'bg-[#3366FF] text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{n}</button>
        )}
        <button disabled={curPage === pageCount} onClick={() => setPage((p) => Math.min(pageCount, p + 1))} className={`h-8 px-2.5 rounded-md text-[12px] font-semibold border transition ${curPage === pageCount ? 'border-slate-100 text-slate-300 cursor-not-allowed' : 'border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>다음</button>
      </div>
      }
  </div>);

};
const EventList = () => {
  const { goto, loggedIn } = useNav();
  const R = window.__resources || {};
  const events = [
  ['🎉 신규 가입 이벤트', '신규 가입 시 무료 체험 건수 300건 즉시 지급!', '진행중', 'green', '~2026-12-31', '지금 시작하기', () => goto(loggedIn ? 41 : 5), R.event1 || 'assets/event-1-signup.png'],
  ['💎 추천인 이벤트', '친구를 추천하고 발송 건수를 받으세요', '진행중', 'green', '~2026-12-31', '추천하러 가기', () => goto(loggedIn ? 41 : 5), R.event2 || 'assets/event-2-referral.png'],
  ['📦 대량 구매 할인', '10,000건 이상 충전 시 최대 20% 할인', '진행중', 'green', '상시', '충전하러 가기', () => goto(loggedIn ? 24 : 5), R.event3 || 'assets/event-3-bulk.png'],
  ['🎁 첫 결제 보너스', '첫 결제 시 결제금액의 10% 추가 적립', '종료임박', 'amber', '~2026-05-31', '충전하러 가기', () => goto(loggedIn ? 24 : 5), R.event4 || 'assets/event-4-firstpay.png']];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white py-20 px-6 flex flex-col items-center justify-center text-center">
      <span className="w-16 h-16 rounded-full bg-slate-100 grid place-items-center text-slate-300"><Icon name="bell" className="w-8 h-8" sw={1.8}/></span>
      <div className="mt-5 text-[17px] font-bold text-slate-700">현재 진행중인 이벤트가 없습니다.</div>
      <p className="mt-2 text-[13px] text-slate-400">새로운 이벤트가 준비되면 이곳에서 안내해 드리겠습니다.</p>
    </div>);

};
window.FaqBody = FaqBody;

const Frame9 = () =>
<FrameShell title="09 비즈문자 시안 9 · 고객센터/자주찾는질문">
    <PublicLayout activeKey="cs" crumbs={['홈', '고객센터']} title="고객센터" sub="비즈 문자에 대해 궁금한 점이 있으시면 언제든지 확인해보세요." promo={false}>
      <FaqBody active={0} />
    </PublicLayout>
  </FrameShell>;

const Frame10 = () =>
<FrameShell title="10 비즈문자 시안 10 · 1:1 상담">
    <PublicLayout activeKey="cs" crumbs={['홈', '고객센터', '1:1 상담']} title="1:1 상담" sub="궁금한 점을 직접 문의하고 답변을 받아보세요." promo={false}>
      <FaqBody active={1} />
    </PublicLayout>
  </FrameShell>;

const Frame11 = () =>
<FrameShell title="11 비즈문자 시안 11 · 고객의소리">
    <PublicLayout activeKey="cs" crumbs={['홈', '고객센터', '고객의소리']} title="고객의소리" sub="여러분의 의견을 통해 더 나은 서비스를 만들어갑니다." promo={false}>
      <FaqBody active={2} />
    </PublicLayout>
  </FrameShell>;

const Frame12 = () =>
<FrameShell title="12 비즈문자 시안 12 · 공지사항">
    <PublicLayout activeKey="cs" crumbs={['홈', '고객센터', '공지사항']} title="공지사항" sub="원하시는 메뉴를 선택하여 비즈 문자의 다양한 기능을 이용해보세요." promo={false}>
      <FaqBody active={3} />
    </PublicLayout>
  </FrameShell>;

const Frame13 = () =>
<FrameShell title="13 비즈문자 시안 13 · 이벤트">
    <PublicLayout activeKey="cs" crumbs={['홈', '고객센터', '이벤트']} title="이벤트" sub="놓치면 아쉬운 진행 중인 이벤트를 확인해보세요." promo={false}>
      <FaqBody active={4} />
    </PublicLayout>
  </FrameShell>;


window.Frame2 = Frame2;
window.Frame3 = Frame3;
window.Frame4 = Frame4;
window.Frame5 = Frame5;
window.Frame6 = Frame6;
window.Frame7 = Frame7;
window.Frame8 = Frame8;
window.Frame9 = Frame9;
window.Frame10 = Frame10;
window.Frame11 = Frame11;
window.Frame12 = Frame12;
window.Frame13 = Frame13;