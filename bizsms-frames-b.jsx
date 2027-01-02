/* Biz SMS — Frames 14~27 (dashboard layout pages) */

/* ════════════════════════════════════════════════════════════════
   전송결과 관리 — 일반문자 / 광고 문자 / 알림톡 (예약관리와 동일 포맷)
   ════════════════════════════════════════════════════════════════ */
const RECIP_NAMES = ['김민수','이서연','박지훈','최예은','정우성','한지민','윤도현','장하늘','오세훈','강민지','신동엽','문가영'];
const RECIP_PHONES = ['010-2896-1360','010-3214-5879','010-7745-1023','010-5532-8841','010-9087-2210','010-4421-7788','010-6610-3357','010-2284-9901','010-8830-4512','010-3391-7064','010-5125-9980','010-7740-1228'];
const mkRecips = (rec) => {
  // 표시용 수신자(최대 9명) — 성공/실패/전송중 비율로 상태 배정
  const n = Math.min(9, rec.total);
  const failN = rec.total ? Math.round(n * rec.fail / rec.total) : 0;
  const pendN = rec.total ? Math.round(n * rec.pending / rec.total) : 0;
  const out = [];
  for(let i=0;i<n;i++){
    const idx = (rec.id*3 + i) % RECIP_NAMES.length;
    let state = '성공', reason = '';
    if(i < failN){ state = '실패'; reason = MISS_REASONS[(rec.id+i)%MISS_REASONS.length]; }
    else if(i < failN + pendN) state = '전송중';
    out.push({ id:i+1, name:RECIP_NAMES[idx], phone:RECIP_PHONES[(idx+rec.id)%RECIP_PHONES.length], state, reason });
  }
  return out;
};
const resStatus = (r) => r.pending>0 ? '발송중' : (r.fail>=r.total ? '실패' : (r.fail>0 ? '일부실패' : '완료'));
const rate = (r) => r.total ? ((r.success/r.total)*100).toFixed(1)+'%' : '0%';
const KIND_TYPE = {'단문':'SMS','장문':'LMS','멀티':'MMS','알림톡':'알림톡','친구톡':'친구톡'};
const KIND_UNIT = {'단문':10, '장문':36, '멀티':100, '알림톡':7, '친구톡':14};
const won = (n) => n.toLocaleString()+'원';
const MISS_REASONS = ['단말기 전원 꺼짐','결번','수신거부','메시지 저장공간 초과','일시적 수신 불가'];

const SMS_RESULTS = [
  {id:1,  dt:'2026-06-03 14:30', kind:'단문', title:'상품 출고 안내',        from:'15998898', total:1250, success:1198, fail:42, pending:10, content:'[비즈SMS] 주문하신 상품이 출고되었습니다. 배송조회는 마이페이지에서 확인하실 수 있습니다.'},
  {id:2,  dt:'2026-06-02 16:45', kind:'단문', title:'배송 지연 안내',        from:'15998898', total:320,  success:315,  fail:3,  pending:2,  content:'[비즈SMS] 일부 지역 배송이 지연되고 있습니다. 양해 부탁드립니다.'},
  {id:3,  dt:'2026-06-02 11:20', kind:'장문', title:'회원 등급 업그레이드',  from:'15998898', total:450,  success:445,  fail:5,  pending:0,  content:'[비즈SMS] 축하합니다! 회원님의 등급이 VIP로 상향되었습니다. 다양한 혜택을 누려보세요.'},
  {id:4,  dt:'2026-06-01 09:00', kind:'단문', title:'주말 안내 메시지',      from:'15998898', total:2100, success:2050, fail:35, pending:15, content:'[비즈SMS] 주말 고객센터 운영시간을 안내드립니다. 09:00~13:00 단축 운영합니다.'},
  {id:5,  dt:'2026-05-31 13:10', kind:'장문', title:'5월 이용 명세 안내',     from:'15998898', total:880,  success:872,  fail:8,  pending:0,  content:'[비즈SMS] 5월 서비스 이용 명세가 발행되었습니다. 자세한 내용은 마이페이지에서 확인하세요.'},
  {id:6,  dt:'2026-05-30 10:05', kind:'단문', title:'신규 가입 환영',        from:'15998898', total:88,   success:88,   fail:0,  pending:0,  content:'[비즈SMS] 가입을 환영합니다! 첫 발송 5,000건을 무료로 드립니다.'},
  {id:7,  dt:'2026-05-29 15:40', kind:'장문', title:'포인트 소멸 예정 안내',  from:'15998898', total:1740, success:1701, fail:39, pending:0,  content:'[비즈SMS] 이번 달 말 소멸 예정인 포인트가 있습니다. 기한 내 사용 바랍니다.'},
  {id:8,  dt:'2026-05-28 09:30', kind:'단문', title:'재입고 알림',           from:'15998898', total:412,  success:405,  fail:7,  pending:0,  content:'[비즈SMS] 관심 상품이 재입고되었습니다. 품절 전 서둘러 주문하세요.'},
  {id:9,  dt:'2026-05-27 11:00', kind:'장문', title:'설문 참여 요청',        from:'15998898', total:980,  success:940,  fail:0,  pending:40, content:'[비즈SMS] 서비스 개선을 위한 짧은 설문에 참여해 주세요. 참여자 추첨 경품 증정!'},
  {id:10, dt:'2026-05-26 14:00', kind:'단문', title:'정기 점검 안내',        from:'15998898', total:120,  success:118,  fail:2,  pending:0,  content:'[비즈SMS] 시스템 정기 점검 안내입니다. 점검 중 일시적으로 이용이 제한됩니다.'},
  {id:11, dt:'2026-05-25 10:30', kind:'단문', title:'주문 확인 안내',        from:'15998898', total:560,  success:557,  fail:3,  pending:0,  content:'[비즈SMS] 주문이 정상 접수되었습니다. 빠르게 준비하여 발송하겠습니다.'},
];
const AD_RESULTS = [
  {id:1,  dt:'2026-06-03 12:00', kind:'멀티', title:'여름 프로모션 할인',     from:'15998898', total:5200, success:5020, fail:120, pending:60, content:'(광고)[비즈SMS] 여름맞이 최대 30% 할인! 지금 바로 확인하세요. 무료수신거부 080-000-0000'},
  {id:2,  dt:'2026-06-02 15:00', kind:'멀티', title:'주말 한정 쿠폰',         from:'15998898', total:6100, success:5980, fail:90,  pending:30, content:'(광고)[비즈SMS] 주말 한정! 전 상품 15% 쿠폰 증정. 무료수신거부 080-000-0000'},
  {id:3,  dt:'2026-06-01 09:00', kind:'장문', title:'신상품 출시 소식',       from:'15998898', total:3400, success:3320, fail:80,  pending:0,  content:'(광고)[비즈SMS] 6월 신상품이 출시되었습니다! 런칭 기념 특가로 만나보세요. 무료수신거부 080-000-0000'},
  {id:4,  dt:'2026-05-31 18:00', kind:'멀티', title:'타임세일 안내',         from:'15998898', total:7300, success:7050, fail:150, pending:100,content:'(광고)[비즈SMS] 오늘 밤 10시 타임세일! 인기상품 반값 찬스. 무료수신거부 080-000-0000'},
  {id:5,  dt:'2026-05-30 11:30', kind:'장문', title:'멤버십 전용 혜택',       from:'15998898', total:2200, success:2150, fail:50,  pending:0,  content:'(광고)[비즈SMS] 멤버십 회원만을 위한 추가 적립 이벤트! 무료수신거부 080-000-0000'},
  {id:6,  dt:'2026-05-29 13:00', kind:'멀티', title:'브랜드데이 사전 안내',   from:'15998898', total:4800, success:4700, fail:100, pending:0,  content:'(광고)[비즈SMS] 브랜드데이가 곧 시작됩니다! 사전 알림 신청하고 추가 혜택 받으세요. 무료수신거부 080-000-0000'},
  {id:7,  dt:'2026-05-28 10:00', kind:'장문', title:'리뷰 작성 이벤트',       from:'15998898', total:1500, success:1455, fail:0,   pending:45, content:'(광고)[비즈SMS] 리뷰 작성하고 적립금 받자! 포토리뷰 추첨 경품 증정. 무료수신거부 080-000-0000'},
  {id:8,  dt:'2026-05-27 16:30', kind:'멀티', title:'시즌오프 세일',         from:'15998898', total:6700, success:6500, fail:200, pending:0,  content:'(광고)[비즈SMS] 시즌오프 최대 50% 세일! 재고 소진 시 조기 종료. 무료수신거부 080-000-0000'},
];
const ALIM_RESULTS = [
  {id:1,  dt:'2026-06-03 14:00', kind:'알림톡', title:'주문 완료 알림',       from:'@비즈SMS', total:1820, success:1790, fail:18, pending:12, tmpl:'ORDER_DONE_01', fallback:true,  content:'[주문완료] 고객님의 주문이 정상 접수되었습니다. 주문번호: 20260603-0012'},
  {id:2,  dt:'2026-06-03 10:20', kind:'알림톡', title:'배송 출발 안내',       from:'@비즈SMS', total:1640, success:1620, fail:12, pending:8,  tmpl:'SHIP_START_02', fallback:true,  content:'[배송출발] 주문하신 상품이 배송을 시작했습니다. 운송장번호로 조회 가능합니다.'},
  {id:3,  dt:'2026-06-02 09:00', kind:'친구톡', title:'쿠폰 도착 알림',       from:'@비즈SMS', total:2400, success:2360, fail:40, pending:0,  tmpl:'COUPON_FT_03',  fallback:false, content:'[친구톡] 회원님께 5,000원 쿠폰이 도착했어요! 지금 바로 사용해 보세요.'},
  {id:4,  dt:'2026-06-01 17:30', kind:'알림톡', title:'결제 완료 영수증',     from:'@비즈SMS', total:980,  success:975,  fail:5,  pending:0,  tmpl:'PAY_RECEIPT_01',fallback:true,  content:'[결제완료] 결제가 정상 처리되었습니다. 결제금액: 34,250원'},
  {id:5,  dt:'2026-05-31 11:00', kind:'알림톡', title:'예약 확정 안내',       from:'@비즈SMS', total:540,  success:534,  fail:0,  pending:6,  tmpl:'BOOK_CONFIRM_02',fallback:true, content:'[예약확정] 예약이 확정되었습니다. 방문 시 예약번호를 제시해 주세요.'},
  {id:6,  dt:'2026-05-30 13:40', kind:'친구톡', title:'신규 혜택 소식',       from:'@비즈SMS', total:3100, success:3010, fail:90, pending:0,  tmpl:'PROMO_FT_05',   fallback:false, content:'[친구톡] 이번 주 신규 혜택을 확인하세요! 한정 수량 특가 진행 중입니다.'},
  {id:7,  dt:'2026-05-29 09:15', kind:'알림톡', title:'회원 가입 환영',       from:'@비즈SMS', total:220,  success:220,  fail:0,  pending:0,  tmpl:'WELCOME_01',    fallback:true,  content:'[가입완료] 회원가입을 환영합니다! 첫 구매 시 사용 가능한 적립금을 드립니다.'},
];
/* 전송결과 공통 이용안내 (일반문자/광고 문자/알림톡 동일) */
const RESULT_GUIDE = [
  <>실패된 건은 전송된 날로부터 <strong className="text-slate-900">최대 3일</strong> 후 자동환불 처리가 완료됩니다.</>,
  <>
    전송결과 상태는 <strong className="text-slate-900">전송대기, 전송완료</strong>로 구분됩니다.
    <div className="mt-1 pl-3.5 space-y-0.5 text-slate-600">
      <div>- <strong className="text-slate-900">전송대기</strong> : 예약문자 전송의 <strong className="text-[#3366FF]">전송전 대기상태</strong></div>
      <div>- <strong className="text-slate-900">전송완료</strong> : 이통사로 전송의뢰 완료 후 <strong className="text-[#3366FF]">결과값 수신 대기상태</strong></div>
    </div>
  </>,
  <>
    예약취소는 해당 메시지를 삭제하거나 예약목록 창에서 <strong className="text-slate-900">예약취소</strong> 버튼을 클릭 하시면 됩니다.
    <div className="mt-0.5 text-red-500">( 예약취소의 경우 현재 시점보다 10분 이후에 예약된 메시지만 삭제가 가능하니 참고 바랍니다 )</div>
  </>,
];
const MSG_RESULTS = [...SMS_RESULTS, ...AD_RESULTS].sort((a,b)=> a.dt < b.dt ? 1 : -1).map((r,i)=>({...r, id:i+1}));
const CHANNELS = {
  sms:  { key:'sms',  label:'문자', frame:25, tabIdx:1, crumb:'문자 전송결과', title:'문자 전송결과', sub:'문자 발송 결과를 확인하세요.', pill:null,   data:MSG_RESULTS, guide:RESULT_GUIDE },
  ad:   { key:'ad',   label:'문자', frame:25, tabIdx:1, crumb:'문자 전송결과', title:'문자 전송결과', sub:'문자 발송 결과를 확인하세요.', pill:null,   data:MSG_RESULTS, guide:RESULT_GUIDE },
  alim: { key:'alim', label:'알림톡',  frame:43, tabIdx:3, crumb:'알림톡 전송결과',   title:'알림톡 전송결과',   sub:'카카오 알림톡·친구톡 발송 결과를 확인하세요.', pill:{tone:'green', text:'카톡'}, data:ALIM_RESULTS, guide:RESULT_GUIDE },
};

const TAB_LABELS = ['예약관리','문자','알림톡'];
const TAB_FRAMES = [27,25,43];

const SendResultsBody = ({channel='sms'}) => {
  const { goto } = useNav();
  const cfg = CHANNELS[channel] || CHANNELS.sms;
  const dr = useDayRange(90, 'past');
  const [titleQ, setTitleQ] = React.useState('');
  const [detailId, setDetailId] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const [recipQ, setRecipQ] = React.useState('');
  const [recipState, setRecipState] = React.useState('전체');
  const [msgDraft, setMsgDraft] = React.useState('');
  const [saveTitle, setSaveTitle] = React.useState('');
  const PAGE_SIZE = 7;

  const list = cfg.data;
  const filtered = list.filter(r => dr.inRange(r.dt.slice(0,10)) && (!titleQ.trim() || r.title.includes(titleQ.trim())));
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  React.useEffect(()=>{ if(page>pageCount) setPage(pageCount); }, [pageCount, page]);
  React.useEffect(()=>{ setDetailId(null); setPage(1); }, [channel]);
  const pageRows = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const selected = list.find(r => r.id === detailId) || null;
  const recips = selected ? mkRecips(selected) : [];
  const recipFiltered = recips.filter(rc => (recipState==='전체'||rc.state===recipState) && (!recipQ.trim() || rc.name.includes(recipQ.trim()) || rc.phone.replace(/-/g,'').includes(recipQ.replace(/-/g,''))));

  const sum = (k)=>filtered.reduce((a,r)=>a+r[k],0);
  const totAll=sum('total'), totOk=sum('success'), totFail=sum('fail');
  const stats = [
    ['총 발송',  totAll.toLocaleString(),                          'chatBubble'],
    ['성공률',   totAll?((totOk/totAll)*100).toFixed(1)+'%':'0%',   'check'],
    ['실패 건수', totFail.toLocaleString(),                         'alert'],
  ];
  const openDetail = (r)=>{ setRecipQ(''); setRecipState('전체'); setMsgDraft(r.content); setSaveTitle(r.title); setDetailId(r.id); };
  const stTone = {'완료':'green','일부실패':'amber','발송중':'blue','실패':'red'};
  const recTone = {'성공':'green','실패':'red','전송중':'amber'};

  const DetailRow = ({label, children}) => (
    <div className="flex items-start justify-between gap-3 py-1.5 text-[12px]">
      <span className="text-slate-500 shrink-0">{label}</span>
      <span className="text-slate-800 font-semibold text-right num">{children}</span>
    </div>
  );

  return (
  <>
    {/* 이용안내 */}
    <details className="mt-5 rounded-xl border border-slate-200 bg-white overflow-hidden group" open>
      <summary className="px-5 py-3 bg-slate-50 flex items-center justify-between gap-2 cursor-pointer list-none select-none">
        <div className="flex items-center gap-2">
          <Icon name="info" className="w-4 h-4 text-[#3366FF]"/><span className="text-[14px] font-bold text-slate-900">이용안내</span>
        </div>
        <Icon name="chevD" className="w-4 h-4 text-slate-500 transition group-open:rotate-180" sw={2}/>
      </summary>
      <div className="p-5 border-t border-slate-200 grid md:grid-cols-2 gap-x-8 gap-y-2.5 items-start">
        <div className="space-y-2.5">
          {cfg.guide.slice(0,2).map((g,i)=>(
            <div key={i} className="flex gap-2 text-[12.5px] text-slate-700 leading-relaxed">
              <GuideDot/><span>{g}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2.5">
          {cfg.guide.slice(2).map((g,i)=>(
            <div key={i} className="flex gap-2 text-[12.5px] text-slate-700 leading-relaxed">
              <GuideDot/><span>{g}</span>
            </div>
          ))}
        </div>
      </div>
    </details>

    {/* 통계 — 총 발송 / 성공률 / 실패 (이용안내 하단) */}
    <div className="mt-4 grid grid-cols-3 gap-3">
      {stats.map(([l,v,ic])=>(
        <div key={l} className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500 whitespace-nowrap"><Icon name={ic} className="w-3.5 h-3.5 text-slate-400" sw={2}/>{l}</span>
          <span className="text-[16px] font-bold num text-slate-900">{v}</span>
        </div>
      ))}
    </div>

    {/* 본문 — 결과 목록 | 전송정보 상세 | 수신자 목록 (3컬럼) */}
    <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns: selected ? '1.8fr 1.2fr 1fr' : '1fr'}}>
      <div className="space-y-3 min-w-0">
        <DayRangeBar dr={dr} count={filtered.length} unit="건"/>

        {/* 메시지제목 검색 */}
        <div className="rounded-xl border border-slate-200 bg-white p-3 flex items-center gap-2 flex-wrap">
          <div className="px-3 h-9 rounded-md border border-slate-200 bg-slate-50 text-[12.5px] font-semibold text-slate-600 inline-flex items-center whitespace-nowrap">메시지제목</div>
          <div className="relative flex-1 min-w-[180px]">
            <input value={titleQ} onChange={e=>{setTitleQ(e.target.value); setPage(1);}} placeholder="발송 메시지 제목으로 검색" className="w-full h-9 pl-3 pr-8 rounded-md border border-slate-200 text-[12.5px]"/>
            {titleQ && <button onClick={()=>setTitleQ('')} className="absolute right-2 top-2 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5"/></button>}
          </div>
          <button className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="search" className="w-3.5 h-3.5"/>검색</button>
          <button onClick={()=>alert(cfg.label+' 전송결과를 엑셀로 내보냅니다.')} className="h-9 px-3.5 rounded-md border border-slate-200 text-slate-700 text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition"><Icon name="download" className="w-3.5 h-3.5"/>내보내기</button>
        </div>

        {/* 결과 목록 */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[13px] font-bold text-slate-800">{cfg.label} 전송결과 <span className="text-slate-400 font-medium num">({filtered.length})</span></div>
          </div>
          <div className="overflow-x-auto">
          <table className="w-full text-[12.5px]">
            <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
              <tr>{['발송일시','종류','메시지제목','수신','성공','실패','성공률','상태','상세보기'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody>
              {pageRows.map(r=>{
                const st = resStatus(r);
                return (
                <tr key={r.id} className={`border-t border-slate-100 ${detailId===r.id?'bg-[#F5F9FF]':''}`}>
                  <td className="px-4 py-3 num font-semibold text-slate-800">
                    <div className="whitespace-nowrap">{r.dt.slice(0,10)}</div>
                    <div className="whitespace-nowrap text-slate-500 text-[11px] font-normal">{r.dt.slice(11)}</div>
                  </td>
                  <td className="px-4 py-3"><KindBadge kind={r.kind}/></td>
                  <td className="px-4 py-3 text-slate-700">
                    <div className="flex items-center gap-2 flex-wrap">
                      {cfg.pill && <Pill tone={cfg.pill.tone}>{cfg.pill.text}</Pill>}
                      <span className="font-medium text-slate-800">{r.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 num text-slate-700 whitespace-nowrap">{r.total.toLocaleString()}</td>
                  <td className="px-4 py-3 num text-emerald-600 font-semibold whitespace-nowrap">{r.success.toLocaleString()}</td>
                  <td className="px-4 py-3 num text-red-500 whitespace-nowrap">{r.fail.toLocaleString()}</td>
                  <td className="px-4 py-3 num text-slate-700 font-semibold whitespace-nowrap">{rate(r)}</td>
                  <td className="px-4 py-3"><Pill tone={stTone[st]||'slate'}>{st}</Pill></td>
                  <td className="px-4 py-3"><button onClick={()=>openDetail(r)} className={`px-2.5 h-7 rounded-md border text-[11.5px] font-semibold inline-flex items-center gap-1 transition whitespace-nowrap ${detailId===r.id?'border-[#3366FF] text-[#3366FF] bg-[#EFF6FF]':'border-slate-200 text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF]'}`}><Icon name="eye" className="w-3 h-3"/>상세보기</button></td>
                </tr>
                );
              })}
              {filtered.length===0 && <tr className="border-t border-slate-100"><td colSpan={9} className="px-4 py-14 text-center text-[12.5px] text-slate-400">기간 내 전송내역이 없습니다.</td></tr>}
            </tbody>
          </table>
          </div>

          {/* 페이지네이션 */}
          {filtered.length>0 && (
            <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-center gap-1.5">
              <PgBtn disabled={page===1} onClick={()=>setPage(1)} label="처음"/>
              <PgBtn disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} label="이전"/>
              <div className="flex items-center gap-1 px-1">
                {Array.from({length:pageCount},(_,i)=>i+1).map(n=>(
                  <button key={n} onClick={()=>setPage(n)} className={`min-w-[28px] h-7 px-2 rounded-md text-[12px] font-bold transition ${n===page?'bg-[#3366FF] text-white':'text-slate-600 hover:bg-slate-100'}`}>{n}</button>
                ))}
              </div>
              <PgBtn disabled={page===pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))} label="다음"/>
              <PgBtn disabled={page===pageCount} onClick={()=>setPage(pageCount)} label="마지막"/>
            </div>
          )}
        </div>
      </div>

      {/* 전송정보 상세 */}
      {selected && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden self-start">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
            <h3 className="text-[14px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name="eye" className="w-4 h-4 text-[#3366FF]" sw={2.2}/>전송정보 상세</h3>
            <button onClick={()=>setDetailId(null)} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4"/></button>
          </div>
          <div className="p-4 space-y-3">
            {/* 보낸문자 */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><span className="w-1 h-3.5 rounded bg-[#3366FF]"></span><span className="text-[12.5px] font-bold text-slate-800">보낸문자</span></div>
              <div className="rounded-lg border border-slate-200 overflow-hidden text-[12px]">
                <div className="flex border-b border-slate-100">
                  <div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">메시지제목</div>
                  <div className="flex-1 px-3 py-2 text-slate-800 font-semibold truncate">{selected.title}</div>
                </div>
                <div className="grid grid-cols-2 border-b border-slate-100 divide-x divide-slate-100">
                  <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">등록일시</div><div className="flex-1 px-3 py-2 num text-slate-700 leading-tight"><div className="whitespace-nowrap">{selected.dt.slice(0,10)}</div><div className="whitespace-nowrap">{selected.dt.slice(11)}</div></div></div>
                  <div className="flex"><div className="w-[56px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">구분</div><div className="flex-1 px-3 py-2 text-slate-700 whitespace-nowrap">{selected.repeat&&selected.repeat!=='—'?'예약':'즉시'}</div></div>
                </div>
                <div className="grid grid-cols-2 border-b border-slate-100 divide-x divide-slate-100">
                  <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">전송일시</div><div className="flex-1 px-3 py-2 num text-slate-700 leading-tight"><div className="whitespace-nowrap">{selected.dt.slice(0,10)}</div><div className="whitespace-nowrap">{selected.dt.slice(11)}</div></div></div>
                  <div className="flex"><div className="w-[56px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">종류</div><div className="flex-1 px-3 py-2 text-[#3366FF] font-bold whitespace-nowrap">{KIND_TYPE[selected.kind]||selected.kind}</div></div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-100">
                  <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">{cfg.key==='alim'?'발신프로필':'전송번호'}</div><div className="flex-1 px-3 py-2 num text-slate-700">{selected.from}</div></div>
                  <div className="flex items-center"><div className="w-[56px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold self-stretch flex items-center">삭제</div><div className="flex-1 px-3 py-1.5"><button onClick={()=>alert('해당 발송 문자를 삭제합니다.')} className="h-7 px-2.5 rounded-md border border-red-200 text-red-600 text-[11px] font-bold inline-flex items-center gap-1 hover:bg-red-50 transition"><Icon name="closex" className="w-3 h-3" sw={2.2}/>문자삭제</button></div></div>
                </div>
                {cfg.key==='alim' && (
                  <div className="grid grid-cols-2 border-t border-slate-100 divide-x divide-slate-100">
                    <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">템플릿코드</div><div className="flex-1 px-3 py-2 num text-slate-700 truncate">{selected.tmpl}</div></div>
                    <div className="flex"><div className="w-[56px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">대체발송</div><div className="flex-1 px-3 py-2 text-slate-700">{selected.fallback?'SMS 전환':'미설정'}</div></div>
                  </div>
                )}
              </div>
            </div>

            {/* 결제금액 */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><span className="w-1 h-3.5 rounded bg-[#3366FF]"></span><span className="text-[12.5px] font-bold text-slate-800">결제금액</span><span className="text-[10.5px] text-slate-400">· 실제 발송 건 기준</span></div>
              <div className="rounded-lg border border-slate-200 overflow-hidden text-[12px]">
                <div className="grid grid-cols-2 border-b border-slate-100 divide-x divide-slate-100">
                  <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">총 발송</div><div className="flex-1 px-3 py-2 num text-slate-800 font-semibold whitespace-nowrap">{selected.total.toLocaleString()}건 <span className="text-slate-400 font-normal">(단가 {(KIND_UNIT[selected.kind]||0).toFixed(1)})</span></div></div>
                  <div className="flex"><div className="w-[64px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">전송실패</div><div className="flex-1 px-3 py-2 num text-red-500 font-semibold whitespace-nowrap">{selected.fail.toLocaleString()}건</div></div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-slate-100">
                  <div className="flex"><div className="w-[88px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">사용요금</div><div className="flex-1 px-3 py-2 num text-slate-800 font-bold whitespace-nowrap">{won(selected.success*(KIND_UNIT[selected.kind]||0))}</div></div>
                  <div className="flex"><div className="w-[64px] shrink-0 px-3 py-2 bg-slate-50 text-slate-500 font-semibold">환불요금</div><div className="flex-1 px-3 py-2 num text-[#3366FF] font-bold whitespace-nowrap">{won(selected.fail*(KIND_UNIT[selected.kind]||0))}</div></div>
                </div>
              </div>
            </div>

            {/* 메시지 내용 — 핸드폰 문자 느낌 (예약관리와 동일 포맷 · 수정 가능 · 길면 스크롤) */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><span className="w-1 h-3.5 rounded bg-[#3366FF]"></span><span className="text-[12.5px] font-bold text-slate-800">메시지 내용</span><span className="text-[10.5px] text-slate-400 ml-auto num">{byteLen(msgDraft)} / 2000 byte</span></div>
              <div className="rounded-[20px] border border-slate-200 bg-slate-100 p-3">
                {/* 폰 상단바 */}
                <div className="flex items-center justify-between px-1 pb-2">
                  <span className="text-[10.5px] font-bold text-slate-500">메시지</span>
                  <span className="text-[10px] text-slate-400 num">{selected.from}</span>
                </div>
                {/* 말풍선 (수신측 · 좌측) — 내용이 길어지면 말풍선 내부 스크롤 */}
                <div className="flex justify-start">
                  <div className="relative max-w-[88%] w-full">
                    <div className="rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm px-3 py-2.5">
                      <textarea
                        value={msgDraft}
                        onChange={e=>setMsgDraft(e.target.value)}
                        rows={Math.min(8, Math.max(3, msgDraft.split('\n').length+1))}
                        placeholder="메시지 내용을 입력하세요."
                        className="w-full bg-transparent text-[12.5px] text-slate-800 leading-relaxed resize-none outline-none placeholder:text-slate-300 max-h-[200px] overflow-y-auto"
                      />
                    </div>
                    <div className="mt-1 pl-1 text-[10px] text-slate-400 num">{selected.dt}</div>
                  </div>
                </div>
              </div>
              {/* 문자저장 제목 + 저장 버튼 — 예약관리와 동일 포맷 */}
              <input value={saveTitle} onChange={e=>setSaveTitle(e.target.value)} placeholder="문자저장 제목을 입력하세요." className="mt-2 w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/>
              <button onClick={()=>alert((saveTitle.trim()||'제목없음')+' 메시지를 보관함에 저장했습니다.')} className="mt-2 w-full h-10 rounded-md border border-[#3366FF] text-[#3366FF] text-[13px] font-bold hover:bg-[#EFF6FF] transition inline-flex items-center justify-center gap-1.5"><Icon name="download" className="w-3.5 h-3.5" sw={2.2}/>문자 저장</button>
            </div>

            <div className="flex gap-2">
              <button onClick={()=>{ goto(cfg.key==='ad'?17:16); }} className="flex-1 h-10 rounded-md bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd] transition inline-flex items-center justify-center gap-1.5"><Icon name="refresh" className="w-3.5 h-3.5" sw={2.2}/>재발송</button>
              <button onClick={()=>setDetailId(null)} className="flex-1 h-10 rounded-md border border-slate-200 text-slate-700 text-[13px] font-bold hover:bg-slate-50 transition">닫기</button>
            </div>
          </div>
        </div>
      )}

      {/* 수신자 목록 — 전송상태별 */}
      {selected && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden self-start">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <div className="text-[13px] font-bold text-slate-800 inline-flex items-center gap-1.5">
              <Icon name="users" className="w-4 h-4 text-[#3366FF]" sw={2}/>전송목록
              <span className="text-slate-400 font-medium num">({selected.total.toLocaleString()})</span>
            </div>
            <button onClick={()=>alert('실패 건 내역을 엑셀로 내려받습니다.')} className="whitespace-nowrap shrink-0 h-7 px-2.5 rounded-md border border-slate-200 text-slate-600 text-[11px] font-bold inline-flex items-center gap-1 hover:border-[#3366FF] hover:text-[#3366FF] transition"><Icon name="download" className="w-3 h-3"/>실패건 내려받기</button>
          </div>
          {/* 상태 필터 */}
          <div className="px-3 py-2.5 border-b border-slate-100 flex items-center gap-1.5 flex-wrap">
            {['전체','실패','성공','전송중'].map(s=>(
              <button key={s} onClick={()=>setRecipState(s)} className={`h-7 px-2.5 rounded-md text-[11.5px] font-bold transition ${recipState===s?'bg-[#3366FF] text-white':'border border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>{s}</button>
            ))}
            <div className="relative flex-1 min-w-[100px]">
              <input value={recipQ} onChange={e=>setRecipQ(e.target.value)} placeholder="수신번호 검색" className="h-7 w-full pl-2.5 pr-7 rounded-md border border-slate-200 text-[11.5px] focus:border-[#3366FF] outline-none"/>
              {recipQ && <button onClick={()=>setRecipQ('')} className="absolute right-1.5 top-1.5 w-4 h-4 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3 h-3"/></button>}
            </div>
          </div>
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full text-[12px]">
              <thead className="bg-slate-50 text-slate-500 text-[11px] sticky top-0 z-10">
                <tr>
                  <th className="text-center px-2 py-2.5 font-semibold w-[34px]">번호</th>
                  <th className="text-left px-3 py-2.5 font-semibold">수신번호</th>
                  <th className="text-left px-2 py-2.5 font-semibold w-[52px]">결과</th>
                  <th className="text-left px-3 py-2.5 font-semibold">미수신사유</th>
                </tr>
              </thead>
              <tbody>
                {recipFiltered.map((rc,i)=>(
                  <tr key={rc.id} className="border-t border-slate-100 hover:bg-slate-50/50 align-top">
                    <td className="px-2 py-2 text-center num text-slate-400 font-semibold">{i+1}</td>
                    <td className="px-3 py-2">
                      <div className="num text-slate-800 font-medium whitespace-nowrap">{rc.phone}</div>
                      <div className="text-[10.5px] text-slate-400 whitespace-nowrap">{rc.name} · {rc.state==='전송중'?'전송중':'결과수신'}</div>
                    </td>
                    <td className="px-2 py-2"><Pill tone={recTone[rc.state]}>{rc.state}</Pill></td>
                    <td className="px-3 py-2 text-[11.5px] text-slate-500">{rc.state==='실패' ? rc.reason : <span className="text-slate-300">—</span>}</td>
                  </tr>
                ))}
                {recipFiltered.length===0 && <tr className="border-t border-slate-100"><td colSpan={4} className="px-3 py-10 text-center text-[12px] text-slate-400">해당 수신자가 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="px-3 py-2.5 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">표시 {recipFiltered.length}건 · 전체 {selected.total.toLocaleString()}건</span>
            <button onClick={()=>alert('실패 건만 모아 재발송합니다.')} className="h-8 px-3 rounded-md border border-red-200 text-red-600 text-[11.5px] font-bold inline-flex items-center gap-1.5 hover:bg-red-50 transition"><Icon name="refresh" className="w-3.5 h-3.5" sw={2}/>실패 재발송</button>
          </div>
        </div>
      )}
    </div>
  </>
  );
};
window.SendResultsBody = SendResultsBody;

/* ── Frames 14, 15 — Service Guide / Usage Guide in dashboard ── */
const Frame14 = () => (
  <FrameShell title="14 비즈문자 시안 14 · 서비스 안내(대시보드)">
    <DashboardLayout active="guide" activeChild="서비스 안내" crumbs={['홈','서비스 안내']} title="서비스 안내" sub="비즈니스 성장을 위한 전문적인 문자 발송 플랫폼 안내입니다." promo={false}>
      <ServiceGuideBody frames={[14,15]}/>
    </DashboardLayout>
  </FrameShell>
);

const Frame15 = () => (
  <FrameShell title="15 비즈문자 시안 15 · 이용가이드(대시보드)">
    <DashboardLayout active="guide" activeChild="이용가이드" crumbs={['홈','서비스 안내','이용가이드']} title="비즈 문자 이용가이드" sub="처음 사용하시는 분도 쉽게 따라할 수 있는 단계별 가이드입니다." promo={false}>
      <UsageGuideBody frames={[14,15]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 16/17 — 일반/광고 문자 발송 (unified, simplified) ── */
/* 주소록 불러오기 — 주소록 관리(ADDR_ROWS·ADDR_GROUPS)와 동일한 데이터로 연동 */
const SAMPLE_CONTACTS = [
  {n:'김민수', p:'010-1234-5678', g:'VIP 고객'},
  {n:'이서연', p:'010-2345-6789', g:'신규 고객'},
  {n:'박지훈', p:'010-3456-7890', g:'일반 회원'},
  {n:'최예린', p:'010-4567-8901', g:'VIP 고객'},
  {n:'정승호', p:'010-5678-9012', g:'이벤트 참여'},
  {n:'한가영', p:'010-6789-0123', g:'일반 회원'},
  {n:'오세훈', p:'010-7890-1234', g:'휴면 회원'},
  {n:'강도윤', p:'010-8901-2345', g:'신규 고객'},
  {n:'윤하늘', p:'010-9012-3456', g:'이벤트 참여'},
  {n:'송지아', p:'010-1122-3344', g:'VIP 고객'},
  {n:'임재현', p:'010-2233-4455', g:'휴면 회원'},
  {n:'조은채', p:'010-3344-5566', g:'일반 회원'},
];
const VAR_TOKENS = [
  ['#이름#','수신자 이름'],
];
const EMOJI_LIST = ['😀','😊','😍','🥰','👍','🙏','🎉','🎁','✨','🔥','💌','📢','📞','💬','✅','❤️','☕','🛍️'];
const SPECIAL_CHARS = ['₩','¤','£','¥','%','‰','℃','℉','№','©','®','™','※','★','☆','♠','♣','♥','♦','◆','◇','●','○','▶','▷','◀','◁','▲','▽','↑','↓','←','→','⇒','☎','✉','✎','✓','✗','±','×','÷','∞','≡','≈','°'];
const TEMPLATE_LIST = [
  {t:'안내 · 예약 확정', type:'SMS', biz:'기업', m:'#이름#님, 예약이 확정되었습니다. 변경/취소는 회신 부탁드립니다.'},
  {t:'안내 · 영업시간', type:'SMS', biz:'기업', m:'금일 영업시간은 09:00~18:00 입니다. 방문에 참고해 주세요.'},
  {t:'안부 · 인사', type:'SMS', biz:'일반', m:'잘 지내시죠? 문득 생각나서 안부 전합니다. 늘 건강하세요.'},
  {t:'마케팅 · 신규 쿠폰', type:'LMS', biz:'기업', m:'(광고) #이름#님, 신규 회원 5,000원 쿠폰이 도착했습니다!\n쿠폰은 마이페이지에서 확인하실 수 있으며 발급일로부터 30일간 유효합니다.\n무료수신거부 080-700-0000'},
  {t:'리마인드 · 결제일 안내', type:'LMS', biz:'기업', m:'#이름#님, 정기결제 예정일은 다음 달 15일입니다.\n등록된 카드 정보를 확인해 주시고, 변경이 필요하면 마이페이지에서 수정해 주세요.'},
  {t:'축하 · 생일 인사', type:'LMS', biz:'일반', m:'생일 진심으로 축하해요!\n늘 곁에 있어 줘서 고맙고, 올 한 해도 좋은 일만 가득하길 바랍니다. 오늘은 마음껏 행복한 하루 보내세요.'},
  {t:'이벤트 · 시즌 세일', type:'MMS', biz:'기업', m:'여름 시즌 빅세일 개최!\n인기 상품 최대 50% 할인. 자세한 내용은 첨부 이미지를 확인해 주세요.\n무료수신거부 080-700-0000', hasImg:true},
];
const RECENT_LIST = [
  {t:'05/24 14:02', type:'SMS', biz:'기업', m:'안녕하세요, 이번 주 신상품을 안내드립니다.', n:128},
  {t:'05/22 10:30', type:'LMS', biz:'기업', m:'(광고) 회원 전용 30% 할인 쿠폰을 보내드립니다.\n쿠폰은 이번 주말까지 사용 가능합니다.\n무료수신거부 080-700-0000', n:312},
  {t:'05/20 17:45', type:'SMS', biz:'기업', m:'예약이 확정되었습니다. 방문 시 본 문자를 제시해 주세요.', n:45},
  {t:'05/19 11:20', type:'SMS', biz:'일반', m:'잘 지내지? 문득 생각나서 연락해. 조만간 얼굴 한번 보자!', n:1},
  {t:'05/18 09:15', type:'MMS', biz:'기업', m:'신메뉴가 출시되었습니다! 첨부된 메뉴판 이미지를 확인해 주세요.\n무료수신거부 080-700-0000', n:210, hasImg:true},
  {t:'05/15 16:40', type:'LMS', biz:'일반', m:'정기 모임을 안내드립니다.\n일시: 이번 주 토요일 오후 6시 / 장소: 강남역 ○○식당\n참석 여부를 회신해 주세요.', n:32},
];

/* ── 문자함(테마문자) 데이터 — 기업문자 / 일반문자 분류 + 카테고리별 예문.
   각 예문은 단문(short)·장문(long) 본문을 함께 보유하며, 상단 메시지 길이로 판별된
   종류(SMS/LMS/MMS)에 맞춰 자동으로 해당 본문이 카드에 표시된다.  ── */
const UNSUB = '\n무료수신거부 080-700-0000';
const THEME_CATS = {
  '기업': [
    {key:'최근등록문자', recent:true, items:[
      {title:'신상품 입고 안내', short:'○○샵 신상품 입고! 인기 컬러 한정 수량, 지금 매장에서 만나보세요.', long:'[○○샵] 기다리던 신상품이 입고되었습니다.\n· 시즌 신상 의류 / 잡화 다수 입고\n· 인기 컬러는 한정 수량으로 조기 품절될 수 있습니다.\n매장 또는 온라인몰에서 확인해 주세요.'+UNSUB},
      {title:'주말 특가 행사', short:'이번 주말 단 이틀! 전 품목 최대 40% 할인 행사. 놓치지 마세요.', long:'[○○샵] 주말 특가 행사 안내\n이번 주 토~일, 단 이틀간 전 품목 최대 40% 할인!\n인기 품목은 조기 마감되오니 서둘러 방문해 주세요.'+UNSUB},
    ]},
    {key:'매장/대리점', items:[
      {title:'마트 세일 안내', label:'세일품목', short:'○○마트 주말특가! 신선식품 최대 50%. 한우100g 5,900원, 채소 990원.', long:'[○○마트] 주말 특가 세일 안내\n신선식품·생필품 최대 50% 할인!\n· 한우 등심 100g 5,900원\n· 친환경 채소 균일가 990원\n· 생수 2L 6입 2,900원\n기간: 이번 주 토~일'+UNSUB},
      {title:'멤버십 적립 안내', label:'멤버십', short:'○○마트 멤버십 구매 금액 5% 적립 중! 적립금으로 현금처럼 사용하세요.', long:'[○○마트] 멤버십 적립 혜택 안내\n구매 금액의 5%가 포인트로 적립됩니다.\n적립금은 1점부터 현금처럼 사용 가능하며, 멤버십 데이에는 적립 2배!'+UNSUB},
      {title:'신규 오픈 행사', label:'오픈행사', short:'○○마트 신규점 오픈! 오픈 기념 사은품 증정 및 균일가 행사 진행.', long:'[○○마트] 신규 매장 오픈 안내\n오픈 기념 행사를 진행합니다.\n· 첫 구매 고객 사은품 증정\n· 인기 품목 오픈 균일가\n많은 방문 부탁드립니다.'+UNSUB},
    ]},
    {key:'모임/동호회', items:[
      {title:'정기 모임 공지', short:'[○○모임] 이번 달 정기 모임 안내. 일시·장소 확인 후 참석 회신 부탁드려요.', long:'[○○모임] 정기 모임 안내\n· 일시: 이번 주 토요일 오후 6시\n· 장소: 강남역 ○○식당\n· 회비: 3만원\n참석 여부를 회신해 주시면 예약에 반영하겠습니다.'},
      {title:'회비 납부 안내', short:'[○○동호회] 분기 회비 납부 안내드립니다. 계좌: 국민 000-00-0000.', long:'[○○동호회] 분기 회비 납부 안내\n원활한 운영을 위해 분기 회비 납부를 부탁드립니다.\n· 금액: 30,000원\n· 계좌: 국민 000-00-0000 (○○○)\n납부 후 회신 주시면 확인하겠습니다.'},
    ]},
    {key:'병원', items:[
      {title:'진료 예약 안내', short:'[○○의원] #이름#님 내일 오전 10시 진료 예약 안내드립니다. 변경 시 연락주세요.', long:'[○○의원] 진료 예약 안내\n#이름#님, 예약이 확정되었습니다.\n· 일시: 내일 오전 10시\n· 진료과: 내과\n방문 시 신분증을 지참해 주시고, 변경이 필요하시면 미리 연락 주세요.'},
      {title:'건강검진 안내', short:'[○○병원] 올해 건강검진 대상자 안내. 예약 후 공복 상태로 내원해 주세요.', long:'[○○병원] 건강검진 안내\n올해 건강검진 대상자이십니다.\n· 검진 전 8시간 금식 필요\n· 사전 예약 후 내원\n자세한 준비사항은 안내문을 확인해 주세요.'},
    ]},
    {key:'학교/학원', items:[
      {title:'수강 등록 안내', short:'[○○학원] 다음 달 수강 등록 안내. 재원생 우선 등록 기간 내 신청해 주세요.', long:'[○○학원] 수강 등록 안내\n다음 달 정규반 수강 등록을 안내드립니다.\n· 재원생 우선 등록: ~말일\n· 신규 등록: 익월 1일부터\n정원 마감 전 신청 부탁드립니다.'},
      {title:'휴강 안내', short:'[○○학원] 금일 ○○반 강사 사정으로 휴강합니다. 보강일은 추후 안내드립니다.', long:'[○○학원] 휴강 안내\n금일 ○○반 수업은 강사 사정으로 부득이하게 휴강합니다.\n보강 일정은 확정 후 별도로 안내드리겠습니다. 양해 부탁드립니다.'},
    ]},
    {key:'대리운전', items:[
      {title:'대리운전 호출 안내', short:'[○○대리] 기사님 배정 완료. 약 10분 내 도착 예정입니다. 안전 귀가 되세요.', long:'[○○대리] 호출 접수가 완료되었습니다.\n· 기사 배정: 완료\n· 예상 도착: 약 10분\n도착 시 안내 문자가 발송됩니다. 안전 귀가 되세요.'},
      {title:'할인 쿠폰 안내', short:'[○○대리] 단골 고객 감사 쿠폰 도착! 다음 이용 시 3,000원 할인됩니다.', long:'[○○대리] 단골 고객 감사 쿠폰 안내\n늘 이용해 주셔서 감사합니다.\n다음 이용 시 사용 가능한 3,000원 할인 쿠폰을 드립니다. 앱에서 자동 적용됩니다.'+UNSUB},
    ]},
    {key:'기독교', items:[
      {title:'주일예배 안내', short:'[○○교회] 이번 주 주일예배 오전 11시. 함께 은혜의 자리에 나오시길 바랍니다.', long:'[○○교회] 주일예배 안내\n· 1부 예배: 오전 9시\n· 2부 예배: 오전 11시\n온 가족이 함께 은혜의 자리에 나오시길 바랍니다. 평안한 한 주 되세요.'},
      {title:'행사 초청', short:'[○○교회] 추수감사 특별예배에 성도님을 초청합니다. 함께해 주세요.', long:'[○○교회] 특별예배 초청\n추수감사 특별예배 및 친교 행사에 성도님을 초청합니다.\n· 일시: 이번 주일 오후 2시\n많은 참여 부탁드립니다.'},
    ]},
    {key:'불교', items:[
      {title:'법회 안내', short:'[○○사] 이번 주 정기 법회 안내드립니다. 마음의 평안을 함께 나누시길 바랍니다.', long:'[○○사] 정기 법회 안내\n· 일시: 이번 주 일요일 오전 10시\n· 장소: 대웅전\n불자님의 많은 참여로 마음의 평안을 함께 나누시길 바랍니다.'},
      {title:'봉축 행사 안내', short:'[○○사] 부처님오신날 봉축 행사 안내. 연등 접수 및 공양이 준비되어 있습니다.', long:'[○○사] 봉축 행사 안내\n부처님오신날 봉축 법요식 및 행사를 봉행합니다.\n· 연등 접수 진행 중\n· 사찰 음식 공양 준비\n많은 동참 바랍니다.'},
    ]},
    {key:'유흥', items:[
      {title:'신규 오픈 이벤트', short:'[○○라운지] 신규 오픈! 오픈 주간 입장 고객 웰컴 드링크 무료 제공.', long:'[○○라운지] 신규 오픈 이벤트\n오픈 주간 한정 혜택을 준비했습니다.\n· 입장 고객 웰컴 드링크 무료\n· 예약 고객 우선 입장\n자세한 내용은 매장으로 문의해 주세요.'+UNSUB},
      {title:'주말 프로모션', short:'[○○클럽] 이번 주말 특별 프로모션 진행! 단체 예약 시 추가 혜택 제공.', long:'[○○클럽] 주말 프로모션 안내\n이번 주말 특별 프로모션을 진행합니다.\n· 단체 예약 시 추가 혜택\n· 사전 예약 우선 입장\n예약 문의 환영합니다.'+UNSUB},
    ]},
    {key:'쇼핑몰/택배', items:[
      {title:'배송 출발 안내', short:'[○○몰] 주문하신 상품이 출고되어 배송이 시작되었습니다. 송장번호로 조회 가능.', long:'[○○몰] 배송 출발 안내\n주문하신 상품이 출고되어 배송이 시작되었습니다.\n· 택배사: ○○택배\n· 송장번호: 0000-0000-0000\n배송 조회는 마이페이지에서 가능합니다.'},
      {title:'반품/교환 안내', short:'[○○몰] 반품/교환 접수가 완료되었습니다. 수거 일정은 택배사에서 안내됩니다.', long:'[○○몰] 반품/교환 접수 안내\n요청하신 반품/교환이 정상 접수되었습니다.\n· 수거 일정: 택배사 개별 안내\n· 처리 기간: 수거 후 3~5일\n자세한 내용은 주문내역에서 확인해 주세요.'},
    ]},
    {key:'카드/보험사', items:[
      {title:'결제일 안내', short:'[○○카드] 이번 달 결제 예정 금액 안내. 결제일은 25일입니다. 잔액을 확인하세요.', long:'[○○카드] 결제 예정 안내\n· 결제 예정 금액: 000,000원\n· 결제일: 매월 25일\n결제 계좌 잔액을 미리 확인해 주세요. 자세한 내역은 앱에서 조회 가능합니다.'+UNSUB},
      {title:'보험 만기 안내', short:'[○○보험] 가입하신 보험의 만기가 다가옵니다. 갱신 상담은 담당 설계사에게.', long:'[○○보험] 보험 만기 안내\n가입하신 보험 상품의 만기일이 다가오고 있습니다.\n· 만기일: 다음 달 말일\n갱신 및 추가 보장 상담은 담당 설계사에게 문의해 주세요.'+UNSUB},
    ]},
    {key:'부동산', items:[
      {title:'신규 매물 안내', short:'[○○부동산] 조건에 맞는 신규 매물이 등록되었습니다. 방문 상담 예약 가능합니다.', long:'[○○부동산] 신규 매물 안내\n찾으시던 조건에 맞는 매물이 새로 등록되었습니다.\n· 위치 / 면적 / 가격은 상담 시 안내\n방문 상담을 원하시면 회신 부탁드립니다.'},
      {title:'계약 일정 안내', short:'[○○부동산] 계약 일정 안내드립니다. 필요 서류 지참 후 방문 부탁드립니다.', long:'[○○부동산] 계약 일정 안내\n· 일시: 협의된 날짜\n· 장소: ○○부동산 사무소\n· 준비물: 신분증, 도장\n변경이 필요하시면 미리 연락 주세요.'},
    ]},
  ],
  '일반': [
    {key:'최근등록문자', recent:true, items:[
      {title:'따뜻한 겨울', art:true, short:'   *  ❄  *\n ((\\(^ー^)/))\n   ~▩▩▩~\n 따뜻한 겨울\n 보내세요~!', long:'   *  ❄  *\n ((\\(^ー^)/))\n   ~▩▩▩~\n\n추운 겨울, 마음만은 따뜻하게 보내세요.\n늘 건강하시고 행복 가득한 연말연시 되시길 바랍니다. ❄'},
      {title:'사랑해', art:true, short:' ♡  ♡  ♡\n  \\(^▽^)/\n 너를 향한 마음\n 변치 않을게 ♡', long:' ♡  ♡  ♡\n  \\(^▽^)/\n\n너를 향한 내 마음은 언제나 변치 않을게.\n오늘도 네 곁에서 함께할 수 있어 정말 행복해. ♡'},
      {title:'좋은 하루', art:true, short:' ☀(^_^)☀\n 오늘도 좋은 하루\n 보내세요~', long:' ☀(^_^)☀\n\n오늘도 좋은 하루 보내세요!\n작은 일에도 웃을 수 있는 행복한 하루이길 바랍니다. ☀'},
    ]},
    {key:'계절/날씨', items:[
      {title:'따뜻한 겨울', art:true, short:'   *  ❄  *\n ((\\(^ー^)/))\n   ~▩▩▩~\n 따뜻한 겨울\n 보내세요~!', long:'   *  ❄  *\n ((\\(^ー^)/))\n   ~▩▩▩~\n\n추운 겨울, 마음만은 따뜻하게 보내세요.\n늘 건강하시고 포근한 겨울 되시길 바랍니다. ❄'},
      {title:'가을 하늘', art:true, short:' /\\:◎:/\\ ✕✕\n ♣♣\\/♣ \\♣♣\n 높고 푸른 하늘처럼\n 멋진 가을 되세요~', long:' /\\:◎:/\\ ✕✕\n ♣♣\\/♣ \\♣♣\n\n높고 푸른 가을 하늘처럼 마음도 맑은 나날 되세요.\n선선한 바람 속에 풍요로운 가을 보내시길 바랍니다.'},
      {title:'봄날', art:true, short:' ✿ (´▽`)ﾉ ✿\n 꽃 피는 봄날,\n 행복 가득하세요', long:' ✿ (´▽`)ﾉ ✿\n\n꽃 피는 봄날, 마음에도 따뜻한 꽃이 피어나길.\n새로운 시작과 함께 행복 가득한 나날 되세요. ✿'},
      {title:'장마/비', art:true, short:' ☂ ( ˘･з･)\n 비 오는 날\n 감기 조심하세요~', long:' ☂ ( ˘･з･)\n\n비 오는 날, 발걸음 조심하시고 감기 조심하세요.\n빗소리 들으며 잠시 쉬어가는 여유로운 하루 되시길.'},
    ]},
    {key:'사랑/고백', items:[
      {title:'사랑해', art:true, short:' ♡  ♡  ♡\n  \\(^▽^)/\n 너를 향한 마음\n 변치 않을게 ♡', long:' ♡  ♡  ♡\n  \\(^▽^)/\n\n너를 향한 내 마음은 언제나 변치 않을게.\n함께하는 모든 순간이 소중하고 행복해. 사랑해 ♡'},
      {title:'고백', art:true, short:' (//▽//)ゞ\n 사실은 말야...\n 너를 많이 좋아해', long:' (//▽//)ゞ\n\n사실은 말야... 오래전부터 너를 많이 좋아했어.\n용기 내서 이제야 마음을 전해. 내 마음 받아줄래?'},
      {title:'보고싶어', art:true, short:' ♡⌒(*^-゜)v\n 오늘따라 네가\n 많이 보고 싶다', long:' ♡⌒(*^-゜)v\n\n오늘따라 네 생각이 자꾸 나고 많이 보고 싶다.\n바쁘겠지만 시간 될 때 얼굴 한번 보자. 보고싶어 ♡'},
    ]},
    {key:'사과/격려', items:[
      {title:'미안해', art:true, short:' (；﹏；)\n 내가 잘못했어..\n 미안해, 풀자 우리', long:' (；﹏；)\n\n내가 생각이 짧았어. 마음 상하게 해서 정말 미안해.\n우리 오해 풀고 예전처럼 다시 웃으며 지내자.'},
      {title:'힘내', art:true, short:' ٩(•̀ω•́)۶\n 넌 할 수 있어!\n 항상 응원할게', long:' ٩(•̀ω•́)۶\n\n지금 많이 힘들겠지만, 넌 충분히 잘 해낼 수 있어.\n언제나 네 편에서 응원하고 있을게. 힘내!'},
      {title:'토닥토닥', art:true, short:' ( ´ ▽ ` )ノ\n 토닥토닥..\n 다 잘 될 거야', long:' ( ´ ▽ ` )ノ\n\n오늘 하루도 정말 수고 많았어. 토닥토닥.\n너무 애쓰지 말고 푹 쉬어. 다 잘 될 거야.'},
    ]},
    {key:'생일/축하', items:[
      {title:'생일 축하', art:true, short:' ☆ HAPPY ☆\n ( づ ◕ ‿ ◕ )づ\n 생일 진심으로\n 축하해!! ♬', long:' ☆ HAPPY ☆\n ( づ ◕ ‿ ◕ )づ\n\n생일 진심으로 축하해!! ♬\n태어나줘서 고맙고, 늘 곁에 있어줘서 더 고마워.\n올 한 해도 좋은 일만 가득하길 바라.'},
      {title:'축하해', art:true, short:' *✲ﾟ*｡✧\n \\(^o^)/\n 좋은 일만 가득한\n 하루 되길 바라', long:' *✲ﾟ*｡✧\n \\(^o^)/\n\n진심으로 축하해!\n오늘의 기쁨이 오래오래 이어지길 바라며,\n좋은 일만 가득한 나날 되길 응원할게.'},
    ]},
    {key:'코믹/엽기', items:[
      {title:'메롱', art:true, short:' (｡•̀ᴗ-)✧\n 메롱~ ㅋㅋㅋ\n 오늘도 신나게!', long:' (｡•̀ᴗ-)✧\n\n메롱~ ㅋㅋㅋ 오늘 기분 어때?\n별 일 없으면 그냥 웃고 넘기자!\n오늘도 신나고 즐거운 하루 보내~'},
      {title:'깜놀', art:true, short:' Σ(°ロ°)!!\n 헐 대박!!\n 깜짝 놀랐잖아 ㅋ', long:' Σ(°ロ°)!!\n\n헐 대박!! 방금 그 얘기 진짜야?\n완전 깜짝 놀랐잖아 ㅋㅋㅋ\n자세한 얘기는 만나서 듣자!'},
    ]},
    {key:'입학/졸업', items:[
      {title:'졸업 축하', art:true, short:' ✎ \\(^▽^)/\n 졸업 축하해!\n 새 출발 응원할게', long:' ✎ \\(^▽^)/\n\n졸업 진심으로 축하해!\n그동안 정말 고생 많았고, 멋지게 한 챕터를 마쳤네.\n새로운 출발을 늘 응원할게.'},
      {title:'입학 축하', art:true, short:' ♪ ✿ ♪\n ( ´ ▽ ` )ﾉ\n 입학 축하해,\n 멋진 학교생활 되길', long:' ♪ ✿ ♪\n ( ´ ▽ ` )ﾉ\n\n입학 진심으로 축하해!\n설레는 새 출발, 좋은 친구들과 즐거운 추억 가득한\n멋진 학교생활 되길 바랄게.'},
    ]},
    {key:'특별한날', items:[
      {title:'기념일', art:true, short:' ♡⋆♡⋆♡\n (◡‿◡✿)\n 함께한 오늘,\n 늘 행복하자', long:' ♡⋆♡⋆♡\n (◡‿◡✿)\n\n함께한 시간만큼 더 단단해진 우리.\n오늘 이 특별한 날을 진심으로 축하하며,\n앞으로도 늘 행복한 날들 이어가자.'},
      {title:'고마운 날', art:true, short:' (˘ ³˘)♥\n 고마운 당신께\n 이 마음 전해요', long:' (˘ ³˘)♥\n\n늘 곁에서 힘이 되어주는 당신께 고마운 마음 전해요.\n표현은 서툴러도 진심은 변함없답니다.\n오늘 하루도 행복하세요.'},
    ]},
    {key:'기타', items:[
      {title:'좋은 하루', art:true, short:' ☀(^_^)☀\n 오늘도 좋은 하루\n 보내세요~', long:' ☀(^_^)☀\n\n오늘도 좋은 하루 보내세요!\n작은 일에도 웃을 수 있는 가볍고 행복한 하루,\n그런 하루가 당신에게 가득하길 바랍니다. ☀'},
      {title:'안부', art:true, short:' ( ´ ω ` )ノ\n 잘 지내지?\n 문득 생각나서~', long:' ( ´ ω ` )ノ\n\n잘 지내고 있지? 문득 네 생각이 나서 연락해.\n바쁘게 지내느라 연락 못 했는데, 늘 건강 잘 챙기고\n조만간 얼굴 한번 보자!'},
    ]},
    {key:'좋은글귀', items:[
      {title:'응원의 글', art:true, short:' ✦ ✧ ✦\n 오늘 흘린 땀은\n 내일의 꽃이 됩니다', long:' ✦ ✧ ✦\n\n오늘 흘린 땀은 결코 헛되지 않아\n내일의 꽃으로 피어납니다.\n지치는 날에도 한 걸음씩, 당신을 응원합니다.'},
      {title:'희망', art:true, short:' ✿\n 어제보다 나은 오늘\n 오늘보다 밝은 내일', long:' ✿\n\n어제보다 나은 오늘, 오늘보다 밝은 내일.\n조급해하지 않아도 괜찮아요.\n당신의 속도로 한 걸음씩 나아가면 됩니다.'},
    ]},
    {key:'부고장/조의문', items:[
      {title:'조의문', short:'삼가 고인의 명복을 빕니다.\n유가족분께 깊은 위로를 전합니다.', long:'삼가 고인의 명복을 빕니다.\n갑작스러운 비보에 무어라 위로의 말씀을 드려야 할지 모르겠습니다.\n유가족분들께 깊은 애도와 위로의 마음을 전하며, 부디 평안을 찾으시길 바랍니다.'},
      {title:'부고 안내', short:'[부고] 故 ○○○ 님께서 별세하셨기에 삼가 알려드립니다.\n빈소: ○○병원 장례식장 ○호실', long:'[부고] 故 ○○○ 님께서 별세하셨기에 삼가 알려드립니다.\n· 빈소: ○○병원 장례식장 ○호실\n· 발인: ○월 ○일 오전 ○시\n경황이 없어 글로 대신함을 너른 마음으로 양해 부탁드립니다.'},
    ]},
  ],
};
const MMS_BG = [
  'linear-gradient(135deg,#60a5fa,#3366FF)',
  'linear-gradient(135deg,#fbbf24,#f97316)',
  'linear-gradient(135deg,#34d399,#059669)',
  'linear-gradient(135deg,#f472b6,#db2777)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
  'linear-gradient(135deg,#22d3ee,#0891b2)',
];
// 멀티 샘플 이미지 — 제목 키워드에 맞는 간단한 일러스트 SVG를 생성
const mmsScene = (title='') => {
  const t = title || '';
  const has = (...ks) => ks.some(k => t.includes(k));
  // [그라데이션 a,b, 일러스트 SVG]
  if (has('위로','응원','격려','힘내','파이팅','화이팅')) return [['#a7f3d0','#059669'], `<g fill='#fff'><path d='M120 120c0-16 26-16 26 0v40h-26z'/><path d='M146 108c0-16 28-16 28 0v52h-28z'/><path d='M174 118c0-16 26-16 26 0v42h-26z'/><path d='M108 150h108v18a10 10 0 0 1-10 10H118a10 10 0 0 1-10-10z'/></g><g fill='#fde047'><circle cx='96' cy='96' r='5'/><circle cx='224' cy='104' r='5'/></g>`];
  if (has('명언','글귀','좋은글','문구','따뜻한 말')) return [['#c7d2fe','#4338ca'], `<g fill='#fff'><path d='M96 96h44v40c0 20-14 30-34 34l-6-12c12-3 18-8 18-16h-22z'/><path d='M172 96h44v40c0 20-14 30-34 34l-6-12c12-3 18-8 18-16h-22z'/></g>`];
  if (has('커피','카페','아메리카노','음료')) return [['#fcd9b6','#92400e'], `<g fill='#fff'><rect x='108' y='120' width='84' height='70' rx='10'/><path d='M192 132h20a18 18 0 0 1 0 36h-20z' fill='none' stroke='#fff' stroke-width='8'/><g stroke='#fff' stroke-width='5' stroke-linecap='round'><path d='M128 96c-6 10 6 16 0 26M150 96c-6 10 6 16 0 26M172 96c-6 10 6 16 0 26'/></g></g>`];
  if (has('여행','휴가','바캉스','항공','비행')) return [['#93c5fd','#2563eb'], `<g fill='#fff'><path d='M60 150l190-56-24 40 34 30-18 8-40-24-52 20-10-18 30-16-52-6z'/></g>`];
  if (has('새해','신년','설날','명절','1월')) return [['#fca5a5','#dc2626'], `<circle cx='160' cy='140' r='54' fill='#fde047'/><g stroke='#fff' stroke-width='6' stroke-linecap='round'><path d='M160 60v18M160 202v18M70 140h18M232 140h18M96 76l13 13M224 76l-13 13'/></g>`];
  if (has('추석','한가위','보름')) return [['#fde68a','#ca8a04'], `<circle cx='160' cy='130' r='60' fill='#fffbeb'/><g fill='#fde047' opacity='.6'><circle cx='140' cy='115' r='10'/><circle cx='180' cy='140' r='8'/></g>`];
  if (has('크리스마스','성탄','메리')) return [['#86efac','#15803d'], `<g fill='#fff'><path d='M160 60l34 54h-22l26 44h-30l24 40h-64l24-40h-30l26-44h-22z'/><rect x='150' y='190' width='20' height='16' fill='#a16207'/></g><g fill='#fde047'><circle cx='160' cy='60' r='7'/></g>`];
  if (has('겨울','눈')) return [['#bae6fd','#3b82f6'], `<circle cx='160' cy='190' r='120' fill='#fff' opacity='.85'/><g fill='#fff'><circle cx='90' cy='70' r='6'/><circle cx='150' cy='50' r='5'/><circle cx='210' cy='80' r='7'/><circle cx='250' cy='55' r='4'/><circle cx='120' cy='110' r='4'/><circle cx='200' cy='130' r='5'/></g><g stroke='#fff' stroke-width='4' stroke-linecap='round'><path d='M160 95v40M140 105l40 20M180 105l-40 20'/></g>`];
  if (has('가을')) return [['#fdba74','#ea580c'], `<g fill='#fff' opacity='.9'><path d='M70 90c20-30 60-30 60 0 0 30-40 50-40 50s-40-20-20-50z'/><path d='M210 70c25-20 55-5 45 25-9 27-55 35-55 35s-15-40 10-60z'/></g><circle cx='250' cy='180' r='14' fill='#fff' opacity='.7'/><circle cx='90' cy='190' r='10' fill='#fff' opacity='.6'/>`];
  if (has('봄')) return [['#bbf7d0','#22c55e'], `<g><circle cx='160' cy='110' r='22' fill='#fde047'/><g fill='#fff'><ellipse cx='160' cy='72' rx='16' ry='26'/><ellipse cx='160' cy='148' rx='16' ry='26'/><ellipse cx='122' cy='110' rx='26' ry='16'/><ellipse cx='198' cy='110' rx='26' ry='16'/></g><rect x='156' y='132' width='8' height='70' fill='#16a34a'/></g>`];
  if (has('장마','비')) return [['#cbd5e1','#475569'], `<path d='M90 130a45 45 0 0 1 140 0z' fill='#fff'/><rect x='156' y='130' width='6' height='55' fill='#fff'/><g stroke='#fff' stroke-width='5' stroke-linecap='round' opacity='.8'><path d='M110 175l-10 25M160 185l-10 25M210 175l-10 25'/></g>`];
  if (has('사랑','고백','보고싶어','♡','♥')) return [['#fbcfe8','#db2777'], `<path d='M160 195s-70-42-70-92a38 38 0 0 1 70-20 38 38 0 0 1 70 20c0 50-70 92-70 92z' fill='#fff'/>`];
  if (has('생일','축하','HAPPY','기념일')) return [['#c4b5fd','#7c3aed'], `<g><ellipse cx='160' cy='95' rx='34' ry='40' fill='#fff'/><rect x='156' y='130' width='8' height='45' fill='#fff'/><g fill='#fde047'><circle cx='90' cy='70' r='6'/><circle cx='235' cy='80' r='6'/><circle cx='120' cy='150' r='5'/><circle cx='215' cy='160' r='5'/></g></g>`];
  if (has('감사','고마운')) return [['#fed7aa','#f97316'], `<path d='M160 185s-58-35-58-76a32 32 0 0 1 58-17 32 32 0 0 1 58 17c0 41-58 76-58 76z' fill='#fff'/>`];
  if (has('세일','할인','특가','쿠폰')) return [['#fde68a','#f59e0b'], `<path d='M110 80h70l60 60-70 70-60-60z' fill='#fff'/><circle cx='150' cy='115' r='12' fill='#f59e0b'/><text x='150' y='185' font-family='sans-serif' font-size='44' font-weight='900' fill='#f59e0b' text-anchor='middle'>%</text>`];
  if (has('신상품','입고','재입고')) return [['#93c5fd','#2563eb'], `<g fill='#fff'><path d='M160 70l80 42v62l-80 42-80-42v-62z' opacity='.95'/><path d='M160 70l80 42-80 42-80-42z' opacity='.7'/></g>`];
  if (has('메뉴','신메뉴','시식')) return [['#86efac','#16a34a'], `<circle cx='160' cy='130' r='62' fill='#fff'/><circle cx='160' cy='130' r='40' fill='#86efac'/><g stroke='#fff' stroke-width='5' stroke-linecap='round'><path d='M250 80v100M232 80v36M268 80v36'/></g>`];
  if (has('오픈','매장','대리점')) return [['#5eead4','#0d9488'], `<g fill='#fff'><rect x='90' y='120' width='140' height='80'/><path d='M80 120l20-40h120l20 40z' opacity='.85'/><rect x='145' y='150' width='30' height='50' fill='#0d9488'/></g>`];
  if (has('모임','동호회')) return [['#a5b4fc','#4f46e5'], `<g fill='#fff'><circle cx='120' cy='100' r='24'/><circle cx='200' cy='100' r='24'/><path d='M84 200a36 36 0 0 1 72 0zM164 200a36 36 0 0 1 72 0z'/></g>`];
  if (has('병원','진료','건강검진')) return [['#bae6fd','#0284c7'], `<rect x='95' y='55' width='130' height='130' rx='18' fill='#fff'/><g fill='#0284c7'><rect x='148' y='80' width='24' height='80' rx='4'/><rect x='120' y='108' width='80' height='24' rx='4'/></g>`];
  if (has('학교','학원','수강','입학','졸업')) return [['#93c5fd','#1d4ed8'], `<g fill='#fff'><path d='M160 80l90 36-90 36-90-36z'/><path d='M120 134v34c0 14 80 14 80 0v-34' opacity='.8'/><rect x='246' y='116' width='5' height='44'/></g>`];
  if (has('대리운전','대리')) return [['#cbd5e1','#334155'], `<g fill='#fff'><path d='M80 150l16-44h128l16 44v34H80z'/><circle cx='118' cy='190' r='16' fill='#334155'/><circle cx='202' cy='190' r='16' fill='#334155'/></g>`];
  if (has('교회','예배','기독교')) return [['#bfdbfe','#3730a3'], `<g fill='#fff'><rect x='148' y='60' width='24' height='120'/><rect x='110' y='95' width='100' height='24'/></g>`];
  if (has('불교','법회','봉축','사찰')) return [['#fde68a','#d97706'], `<g fill='#fff'><ellipse cx='160' cy='140' rx='20' ry='34'/><ellipse cx='118' cy='150' rx='30' ry='20' transform='rotate(-30 118 150)'/><ellipse cx='202' cy='150' rx='30' ry='20' transform='rotate(30 202 150)'/></g>`];
  if (has('유흥','라운지','클럽')) return [['#f0abfc','#a21caf'], `<g fill='#fff'><circle cx='160' cy='120' r='44'/><g opacity='.6'><circle cx='90' cy='80' r='5'/><circle cx='235' cy='90' r='5'/><circle cx='110' cy='170' r='4'/></g></g>`];
  if (has('쇼핑몰','택배','배송','반품')) return [['#a7f3d0','#059669'], `<g fill='#fff'><rect x='80' y='110' width='90' height='60'/><path d='M170 125h40l30 30v15h-70z'/><circle cx='110' cy='178' r='14' fill='#059669'/><circle cx='210' cy='178' r='14' fill='#059669'/></g>`];
  if (has('카드','결제','보험')) return [['#93c5fd','#1e40af'], `<g fill='#fff'><rect x='80' y='90' width='160' height='100' rx='12'/><rect x='80' y='115' width='160' height='20' fill='#1e40af'/></g>`];
  if (has('부동산','매물','계약')) return [['#86efac','#15803d'], `<g fill='#fff'><path d='M160 70l80 64H80z'/><rect x='100' y='130' width='120' height='60'/><rect x='145' y='150' width='30' height='40' fill='#15803d'/></g>`];
  // default — 풍경(해+산)
  return [['#93c5fd','#2563eb'], `<circle cx='235' cy='75' r='28' fill='#fde047'/><path d='M60 200l60-80 40 50 50-70 60 100z' fill='#fff' opacity='.92'/>`];
};
// 멀티 샘플 이미지 — 아이콘형 일러스트 대신 실제 사진(Lorem Picsum)을 사용.
// 제목별로 고정 시드를 부여해 같은 템플릿은 항상 같은 사진이 보이도록 한다.
// 멀티 샘플 이미지 — 제목 키워드에 맞는 일러스트(SVG)를 생성. 상황별 그라데이션 + 심볼.
const mmsSampleImg = (i, title='') => {
  const [[a,b], inner] = [mmsScene(title)].map(s=>[s[0], s[1]])[0];
  // 인덱스별 배경 텍스처/구도 변화 — 같은 카테고리라도 이미지가 다양하게 보이도록
  const deco = [
    ``,
    `<g fill='#fff' opacity='.10'><circle cx='40' cy='40' r='60'/><circle cx='300' cy='210' r='70'/></g>`,
    `<g stroke='#fff' stroke-width='2' opacity='.14'><path d='M0 60h320M0 120h320M0 180h320'/></g>`,
    `<g fill='#fff' opacity='.10'><rect x='-20' y='-20' width='120' height='120' transform='rotate(20 40 40)'/><rect x='230' y='150' width='140' height='140' transform='rotate(20 300 220)'/></g>`,
    `<g fill='#fff' opacity='.12'><circle cx='30' cy='210' r='5'/><circle cx='70' cy='30' r='4'/><circle cx='150' cy='20' r='5'/><circle cx='290' cy='60' r='4'/><circle cx='260' cy='200' r='5'/><circle cx='110' cy='215' r='4'/></g>`,
    `<path d='M0 240 Q80 160 160 200 T320 170 V240 Z' fill='#fff' opacity='.12'/>`,
  ][((i|0)%6+6)%6];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='240'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='320' height='240' fill='url(#g)'/>${deco}${inner}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};
const buildThemeCards = (items, type, q) => (items||[])
  .filter(it => !q || it.title.includes(q) || it.short.includes(q) || (it.long||'').includes(q))
  .map((it,idx) => ({
    title: it.title,
    label: it.label || it.title,
    body: type==='SMS' ? it.short : (it.long || it.short),
    hasImg: type==='MMS',
    img: type==='MMS' ? mmsSampleImg(idx, it.title) : null,
    art: !!it.art,
  }));
const SENDER_NAMES = [
  {v:'biz-shop', l:'biz-shop (등록완료)'},
  {v:'bizmunja', l:'bizmunja (등록완료)'},
];

/* ── 문자 이미지 편집기 — 이미지 위에 텍스트를 얹고 드래그로 위치 조정 ── */
const MMS_EDITOR_COLORS = ['#ffffff','#111827','#ef4444','#f59e0b','#22c55e','#3366FF'];
const MmsTextEditor = ({ src, onCancel, onApply }) => {
  const [layers, setLayers] = React.useState([]);
  const [sel, setSel] = React.useState(null);
  const [stageH, setStageH] = React.useState(270);
  const idRef = React.useRef(0);
  const stageRef = React.useRef(null);
  const drag = React.useRef(null);

  const add = () => {
    const id = ++idRef.current;
    setLayers(l=>[...l, {id, t:'텍스트 입력', x:0.5, y:0.5, size:0.11, color:'#ffffff', bold:true}]);
    setSel(id);
  };
  const upd = (id,p)=> setLayers(l=>l.map(o=>o.id===id?{...o,...p}:o));
  const remove = (id)=>{ setLayers(l=>l.filter(o=>o.id!==id)); setSel(null); };

  const down = (e,id)=>{
    e.preventDefault(); e.stopPropagation(); setSel(id);
    const rect = stageRef.current.getBoundingClientRect();
    drag.current = { rect, id };
    const move = (ev)=>{
      const d=drag.current; if(!d) return;
      upd(d.id, { x: Math.min(1,Math.max(0,(ev.clientX-d.rect.left)/d.rect.width)), y: Math.min(1,Math.max(0,(ev.clientY-d.rect.top)/d.rect.height)) });
    };
    const up = ()=>{ drag.current=null; window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',up); };
    window.addEventListener('pointermove',move); window.addEventListener('pointerup',up);
  };

  const apply = () => {
    const img = new Image();
    img.onload = () => {
      const W = img.naturalWidth||320, H = img.naturalHeight||240;
      const c = document.createElement('canvas'); c.width=W; c.height=H;
      const ctx = c.getContext('2d');
      ctx.drawImage(img,0,0,W,H);
      layers.forEach(o=>{
        const fs = o.size*H;
        ctx.font = `${o.bold?'700 ':'400 '}${fs}px sans-serif`;
        ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.lineJoin='round';
        (o.t||'').split('\n').forEach((ln,i,arr)=>{
          const y = o.y*H + (i-(arr.length-1)/2)*fs*1.18;
          ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=fs*0.14; ctx.strokeText(ln, o.x*W, y);
          ctx.fillStyle=o.color; ctx.fillText(ln, o.x*W, y);
        });
      });
      try { onApply(c.toDataURL('image/png')); }
      catch(err){ alert('이미지 처리 중 오류가 발생했습니다.'); onCancel(); }
    };
    img.onerror = ()=>{ alert('이미지를 불러오지 못했습니다.'); onCancel(); };
    img.src = src;
  };

  const selLayer = layers.find(o=>o.id===sel);
  return (
    <div className="fixed inset-0 z-[100] bg-black/50 grid place-items-center p-4" onClick={onCancel}>
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[720px] max-h-[92vh] overflow-hidden flex flex-col" onClick={e=>e.stopPropagation()}>
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 grid place-items-center rounded-full bg-[#EFF6FF] text-[#3366FF]"><Icon name="image" className="w-4 h-4" sw={2}/></span>
          <h3 className="text-[13.5px] font-bold text-slate-900">문자 이미지 편집기</h3>
        </div>
        <button onClick={onCancel} className="w-8 h-8 grid place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4" sw={2.2}/></button>
      </header>
      <div className="flex flex-col sm:flex-row min-h-0 flex-1 overflow-y-auto">
      {/* 편집 스테이지 */}
      <div className="bg-slate-100 grid place-items-center p-4 sm:flex-1">
        <div ref={stageRef} className="relative select-none shadow-lg rounded-lg overflow-hidden" style={{width:'min(100%, 256px)'}} onClick={()=>setSel(null)}>
          <img src={src} onLoad={e=>setStageH(e.target.clientHeight)} className="w-full h-auto block" draggable="false" alt=""/>
          {layers.map(o=>(
            <div key={o.id} onPointerDown={e=>down(e,o.id)} onClick={e=>e.stopPropagation()}
              className={`absolute cursor-move whitespace-pre text-center leading-tight px-0.5 rounded ${sel===o.id?'outline outline-2 outline-[#3366FF] outline-dashed':''}`}
              style={{left:`${o.x*100}%`, top:`${o.y*100}%`, transform:'translate(-50%,-50%)', fontSize:`${o.size*stageH}px`, color:o.color, fontWeight:o.bold?700:400, textShadow:'0 1px 3px rgba(0,0,0,.5)', fontFamily:'sans-serif'}}>
              {o.t||' '}
            </div>
          ))}
          {layers.length===0 && <div className="absolute inset-0 grid place-items-center pointer-events-none"><span className="text-[11px] font-semibold text-white/90 bg-black/35 px-2.5 py-1.5 rounded-full text-center leading-tight">＋ 텍스트 추가로<br/>시작하세요</span></div>}
        </div>
      </div>
      {/* 컨트롤 패널 */}
      <div className="border-t sm:border-t-0 sm:border-l border-slate-100 p-4 flex flex-col gap-3 sm:w-[260px] shrink-0">
        <button onClick={add} className="h-9 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] inline-flex items-center justify-center gap-1.5"><Icon name="plus" className="w-4 h-4" sw={2.4}/>텍스트 추가</button>
        {/* 레이어 목록 */}
        {layers.length>0 && (
          <div className="space-y-1">
            {layers.map(o=>(
              <button key={o.id} onClick={()=>setSel(o.id)} className={`w-full text-left px-2.5 h-8 rounded-lg text-[12px] font-medium truncate border transition ${sel===o.id?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-600 hover:border-slate-300'}`}>{o.t.split('\n')[0]||'(빈 텍스트)'}</button>
            ))}
          </div>
        )}
        {selLayer ? (
          <div className="space-y-3 pt-1 border-t border-slate-100">
            <div>
              <label className="text-[11px] font-bold text-slate-500">내용</label>
              <textarea value={selLayer.t} onChange={e=>upd(sel,{t:e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[13px] outline-none focus:border-[#3366FF] resize-none"/>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-500">크기</label>
              <input type="range" min="0.05" max="0.25" step="0.005" value={selLayer.size} onChange={e=>upd(sel,{size:parseFloat(e.target.value)})} className="mt-1 w-full accent-[#3366FF]"/>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-500">색상</label>
              <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                {MMS_EDITOR_COLORS.map(col=>(
                  <button key={col} onClick={()=>upd(sel,{color:col})} className={`w-6 h-6 rounded-full border ${selLayer.color===col?'ring-2 ring-offset-1 ring-[#3366FF]':'border-slate-300'}`} style={{background:col}}/>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>upd(sel,{bold:!selLayer.bold})} className={`flex-1 h-8 rounded-lg text-[12px] font-bold border transition ${selLayer.bold?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-600'}`}>굵게</button>
              <button onClick={()=>remove(sel)} className="h-8 px-3 rounded-lg text-[12px] font-bold border border-rose-200 text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1"><Icon name="trash" className="w-3.5 h-3.5" sw={2}/>삭제</button>
            </div>
          </div>
        ) : (
          <p className="text-[11.5px] text-slate-400 leading-relaxed pt-1 border-t border-slate-100">텍스트를 추가한 뒤 이미지 위에서 드래그해 위치를 조정하세요.</p>
        )}
      </div>
      </div>
      <footer className="flex items-center justify-end gap-2 px-4 py-3 border-t border-slate-100 bg-slate-50/60">
        <button onClick={onCancel} className="h-9 px-4 rounded-lg text-[12.5px] font-bold text-slate-600 hover:bg-slate-100">취소</button>
        <button onClick={apply} className="h-9 px-5 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd]">적용</button>
      </footer>
    </div>
    </div>
  );
};
window.MmsTextEditor = MmsTextEditor;

const SendForm = ({adMode=false, frames=[16,17]}) => {
  const { goto, loggedIn } = useNav();
  const [editing, setEditing] = React.useState(null); // 이미지 편집기: null | {src, kind:'attach'|'card', idx, body, title, name}
  const [recipients, setRecipients] = React.useState([]);
  const [phone, setPhone] = React.useState('');
  const [title, setTitle] = React.useState('');
  const [msg, setMsg] = React.useState('');
  const [schedule, setSchedule] = React.useState('now');
  const [notify, setNotify] = React.useState(true);
  const [addrOpen, setAddrOpen] = React.useState(true);
  const [excelOpen, setExcelOpen] = React.useState(false);
  const [excelFile, setExcelFile] = React.useState(null);
  const [excelDrag, setExcelDrag] = React.useState(false);
  const [addrFilter, setAddrFilter] = React.useState('');
  const [addrGroup, setAddrGroup] = React.useState('전체');
  const [pickedAddr, setPickedAddr] = React.useState(new Set());
  const [pop, setPop] = React.useState(null);   // 'var'|'emoji'|'sender'|'special'|'domain'|'unsub'|'tmpl-top'|'recent-top'
  const [boxTab, setBoxTab] = React.useState('theme');   // 문자함 탭: theme|saved|sent
  const [boxType, setBoxType] = React.useState(null);    // 문자함 구분 직접선택 (null=자동/현재 종류)
  const [photoView, setPhotoView] = React.useState(false); // 포토: 이미지만 모아보기
  const THEME_CATS_ALL = React.useMemo(()=>{ const biz=THEME_CATS['기업'], gen=THEME_CATS['일반']; return [{key:'최근등록문자', recent:true, items:[...biz[0].items, ...gen[0].items]}, ...biz.slice(1), ...gen.slice(1)]; },[]); // 테마문자: 기업/일반 통합
  const [bizCat, setBizCat] = React.useState('최근등록문자'); // 선택된 카테고리
  const [boxQuery, setBoxQuery] = React.useState('');    // 문자함 검색어
  const [boxQ, setBoxQ] = React.useState('');            // 적용된 검색어
  // 저장문자 — 왼쪽 편집창 상태
  const [savedItems, setSavedItems] = React.useState(()=>TEMPLATE_LIST.map((t,i)=>({id:i+1, t:t.t, m:t.m, type:t.type, biz:t.biz||'기업'})));
  const [savedSel, setSavedSel] = React.useState(null);
  const [savedDraft, setSavedDraft] = React.useState('');
  const [savedTitle, setSavedTitle] = React.useState('');
  const savedIdRef = React.useRef(TEMPLATE_LIST.length);
  // 보낸문자 — 삭제 지원을 위한 상태
  const [sentItems, setSentItems] = React.useState(()=>RECENT_LIST.map((r,i)=>({id:i+1, ...r})));
  const [domain, setDomain] = React.useState(adMode?'biz.ly':'');
  const [domainOn, setDomainOn] = React.useState(adMode);
  const [unsub, setUnsub] = React.useState(adMode?'080-700-0000':'');
  const [unsubOn, setUnsubOn] = React.useState(adMode);
  const [sender, setSender] = React.useState(SENDER_NAMES[0].v);
  const [showAdv, setShowAdv] = React.useState(true);
  const [attachments, setAttachments] = React.useState([]); // max 3 images [{url, name}]
  const [msgTypeManual, setMsgTypeManual] = React.useState(null); // #3 수동 선택(null=자동 판별)
  const [adLabelOn, setAdLabelOn] = React.useState(adMode); // 광고표시 토글
  const attachRef = React.useRef(null);
  const replaceRef = React.useRef(null);
  const replaceIdxRef = React.useRef(null);
  const taRef = React.useRef(null);

  // 메시지 종류 — 이미지 첨부 시 멀티 고정, 아니면 수동 선택 우선, 없으면 내용(바이트) 자동 판별
  const msgTypeAuto = (adMode || byteLen(msg) > 90) ? 'LMS' : 'SMS';
  const msgType = attachments.length>0 ? 'MMS' : (msgTypeManual || msgTypeAuto);
  const limit = 1000;                       // 입력 글자수 상한 (약 2,000byte)
  const rate = msgType==='SMS' ? 15 : (msgType==='MMS' ? 100 : 50);
  const effBoxType = attachments.length>0 ? 'MMS' : (boxType || msgType);  // 이미지 첨부 시 멀티 고정, 아니면 선택/자동
  const cost = recipients.length * rate;
  const canSend = recipients.length > 0 && msg.trim().length > 0;

  const addRecipient = () => {
    const v = phone.trim(); if (!v) return;
    if (recipients.some(r => r.p===v)) { setPhone(''); return; }
    setRecipients([...recipients, {n:'직접입력', p:v}]);
    setPhone('');
  };
  const insertAtCursor = (text) => {
    const ta = taRef.current;
    if (!ta) { setMsg(msg + text); return; }
    const s = ta.selectionStart, e = ta.selectionEnd;
    const next = (msg.slice(0,s) + text + msg.slice(e)).slice(0, limit);
    setMsg(next);
    requestAnimationFrame(()=>{ ta.focus(); ta.setSelectionRange(s+text.length, s+text.length); });
  };
  const ADDR_GROUP_TABS = ['전체','VIP 고객','신규 고객','일반 회원','휴면 회원','이벤트 참여'];
  const filteredAddr = SAMPLE_CONTACTS.filter(c =>
    (addrGroup==='전체' || c.g===addrGroup) &&
    (!addrFilter || c.n.includes(addrFilter) || c.p.includes(addrFilter))
  );
  const addPickedAddr = () => {
    const next = [...recipients];
    pickedAddr.forEach(p => {
      const c = SAMPLE_CONTACTS.find(x=>x.p===p);
      if (c && !next.some(r=>r.p===p)) next.push(c);
    });
    setRecipients(next);
    setPickedAddr(new Set());
    setAddrOpen(false);
  };

  const TBtn = ({on, name, label, badge}) => (
    <button onClick={()=>setPop(pop===on?null:on)} className={`h-9 px-2.5 rounded-md text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${pop===on?'bg-[#EFF6FF] text-[#3366FF]':'text-slate-700 hover:bg-slate-50'}`}>
      <Icon name={name} className="w-3.5 h-3.5" sw={2}/>{label}{badge && <span className="text-[10px] text-slate-400">▾</span>}
    </button>
  );

  return (
    <>
      {/* 비로그인 체험 모드 배너 */}
      {!loggedIn && (
        <div className="mb-4 rounded-xl bg-amber-50 px-4 py-3 flex items-center gap-3 flex-wrap">
          <span className="h-8 px-3.5 rounded-lg bg-amber-500 text-white text-[12px] font-black inline-flex items-center gap-1.5 shrink-0 shadow-sm"><Icon name="lock" className="w-3.5 h-3.5" sw={2.2}/>체험 모드</span>
          <div className="text-[13px] text-amber-800 font-semibold min-w-0">화면을 자유롭게 둘러볼 수 있지만, 실제 문자 발송은 로그인 후 이용할 수 있습니다.</div>
          <button onClick={()=>goto(5)} className="ml-auto h-8 px-4 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] shrink-0">로그인</button>
        </div>
      )}
      {/* 이용 안내 — 일반/광고 공통 */}
      <details className="rounded-xl border border-[#3366FF]/15 bg-[#F3F7FF] overflow-hidden group" open>
        <summary className="flex items-center justify-between gap-3 px-5 py-3.5 cursor-pointer list-none select-none">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 grid place-items-center rounded-full bg-[#3366FF] text-white"><Icon name="info" className="w-4 h-4" sw={2.2}/></span>
            <span className="text-[13.5px] font-bold text-slate-900">{adMode?'광고 문자 이용 안내':'일반문자 이용 안내'}</span>
            <span className="text-[11.5px] text-slate-500">발송 전 꼭 확인해 주세요</span>
          </div>
          <Icon name="chevD" className="w-4 h-4 text-slate-500 transition group-open:rotate-180" sw={2}/>
        </summary>
        <ul className="px-5 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-[12.5px] text-slate-700 leading-relaxed">
          <li className="flex gap-2"><GuideDot/><span>비즈문자 엑셀 컨트롤은 <b>직접입력 · 주소록검색 · 복사하여 붙여넣기 · 엑셀불러오기</b> 기능을 제공합니다.</span></li>
          <li className="flex gap-2"><GuideDot/><span>주소록에서 <b>수신거부번호</b>를 등록하시면 전송 시 해당 번호는 자동으로 제외됩니다.</span></li>
          <li className="flex gap-2"><GuideDot/><span><b>멀티문자</b>는 문자 <b className="num">2,000바이트</b> + 이미지 <b className="num">3개</b>까지 전송이 가능합니다.</span></li>
          <li className="flex gap-2"><GuideDot/><span>대량 단문문자전송이 기존 <b>80byte → 90byte</b>로 확장되었습니다. <span className="text-slate-500">(한글 5글자, 영문 10글자 추가)</span></span></li>
          <li className="flex gap-2"><GuideDot/><span>가격표기 시 <code className="px-1.5 py-0.5 mx-0.5 rounded bg-white border border-slate-200 text-[11.5px] num">₩</code> 기호 사용을 원하시면 메시지 툴바의 <b>이모티콘</b> 버튼을 클릭하세요.</span></li>
          <li className="flex gap-2"><GuideDot/><span>전송 결과가 성공이지만 휴대폰으로 못받은 경우 <button onClick={()=>alert('이동통신사 스팸규정 안내\n\n• KT/SKT/LGU+ 스팸필터 정책에 따라 일부 메시지가 차단될 수 있습니다.\n• 발신번호 사전등록 및 광고성 문구 가이드를 준수해 주세요.')} className="underline font-semibold text-[#3366FF] hover:no-underline">[이동통신사 스팸규정 안내]</button>를 참고하세요.</span></li>
          <li className="flex gap-2"><GuideDot/><span>2015년 9월 전기통신사업법 개정안(84조의2)에 따라 <b>내번호(발신번호) 등록 시 본인인증</b>이 필요합니다. <button onClick={()=>goto(34)} className="underline font-semibold text-[#3366FF] hover:no-underline">발신번호 등록 →</button></span></li>
          {adMode && (
            <li className="flex gap-2 pt-1 mt-1 border-t border-[#3366FF]/15"><span className="mt-[7px] w-1 h-1 rounded-full bg-rose-500 shrink-0"/><span className="text-rose-700"><b>광고 문자 의무사항:</b> 메시지 시작 <b>(광고)</b> 표기, 사업자명, <b>080 무료수신거부번호</b>가 자동 포함됩니다. 야간(21:00~08:00) 발송 시 별도 동의가 필요합니다.</span></li>
          )}
        </ul>
      </details>

      {/* Mode switch moved to top — see block above the 이용 안내 details */}

      <div className="mt-6 grid grid-cols-12 lg:grid-cols-[minmax(0,9fr)_minmax(0,10fr)_minmax(0,5fr)] gap-6 items-start">
        {/* Left — Steps 1 + 2 */}
        <div className="col-span-12 lg:col-span-1 space-y-4 divide-y divide-slate-200 [&>*+*]:pt-4">

          {/* Step 1 — 발신번호 */}
          <section className="bg-white overflow-hidden">
            <header className="flex items-center justify-between gap-2 flex-wrap px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 grid place-items-center rounded-full bg-[#3366FF] text-white text-[11px] font-bold">1</span>
                <h3 className="text-[14px] font-bold text-slate-900">발신번호</h3>
              </div>
              <button onClick={()=>goto(34)} className="text-[11.5px] font-semibold text-[#3366FF] hover:underline inline-flex items-center gap-1"><Icon name="plus" className="w-3 h-3" sw={2.4}/>발신번호 등록</button>
            </header>
            <div className="p-5">
              <div className="relative">
                <select className="w-full h-11 pl-10 pr-10 rounded-lg border border-slate-200 text-[13.5px] bg-white appearance-none focus:border-[#3366FF] outline-none">
                  <option>02-1234-5678 (대표번호)</option>
                  <option>010-9999-8888 (마케팅)</option>
                  <option>070-4567-1234 (고객센터)</option>
                </select>
                <Icon name="phone" className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-slate-400"/>
                <Icon name="chevD" className="absolute right-3.5 top-3.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" sw={2}/>
              </div>
              <p className="mt-2 text-[11.5px] text-slate-500 inline-flex items-center gap-1"><Icon name="info" className="w-3 h-3 text-slate-400"/>사전 등록된 발신번호만 선택할 수 있으며, 변경 시 본인인증이 필요합니다.</p>
            </div>
          </section>

          {/* Step 2 — 수신 번호 (받는 사람) */}
          <section className="bg-white overflow-hidden">
            <header className="flex items-center justify-between gap-2 flex-wrap px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 grid place-items-center rounded-full bg-[#3366FF] text-white text-[11px] font-bold">2</span>
                <h3 className="text-[14px] font-bold text-slate-900">수신 번호</h3>
                {recipients.length > 0 && <span className="text-[12px] text-slate-500 num">· {recipients.length}명</span>}
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                <button onClick={()=>alert(`전송 가능 번호: ${recipients.length}건\n수신거부/중복 제거 후 자동 검증되었습니다.`)} className="h-8 px-3 rounded-md text-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"><Icon name="check" className="w-3.5 h-3.5" sw={2.2}/>전송 가능 번호 확인</button>
                <button onClick={()=>alert('수신거부 번호 관리 페이지로 이동합니다.\n\n· 수신거부 등록 번호는 전송 목록에서 자동 제외됩니다.\n· 고객이 직접 080 번호로 수신거부 신청 시 자동 등록됩니다.')} className="h-8 px-3 rounded-md text-rose-600 bg-rose-50 hover:bg-rose-100 text-[12px] font-semibold inline-flex items-center gap-1.5 border border-rose-100 whitespace-nowrap"><Icon name="banOctagon" className="w-3.5 h-3.5" sw={2}/>수신거부 제외(관리)</button>
              </div>
            </header>
            <div className="p-5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input value={phone} onChange={e=>setPhone(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'){ e.preventDefault(); addRecipient(); } }} className="w-full h-11 pl-10 pr-3 rounded-lg border border-slate-200 text-[13.5px] outline-none focus:border-[#3366FF]" placeholder="010-0000-0000 (Enter로 추가)"/>
                  <Icon name="phone" className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-slate-400"/>
                </div>
                <button onClick={addRecipient} className="h-11 px-5 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd]"><Icon name="plus" className="w-3 h-3" sw={3}/>추가</button>
              </div>
              {/* 주소록 / 엑셀 — 입력행 바로 아래 */}
              <div className="mt-2 flex gap-2">
                <button onClick={()=>{ setAddrOpen(!addrOpen); if(excelOpen) setExcelOpen(false); }} className={`flex-1 h-9 rounded-lg border text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition ${addrOpen?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF]'}`}><Icon name="users" className="w-3.5 h-3.5" sw={2}/>주소록 불러오기<Icon name={addrOpen?'chevU':'chevD'} className="w-3 h-3" sw={2.2}/></button>
                <button onClick={()=>{ setExcelOpen(!excelOpen); if(addrOpen) setAddrOpen(false); }} className={`flex-1 h-9 rounded-lg border text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition ${excelOpen?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF]'}`}><Icon name="upload" className="w-3.5 h-3.5" sw={2}/>엑셀 파일 업로드<Icon name={excelOpen?'chevU':'chevD'} className="w-3 h-3" sw={2.2}/></button>
              </div>
              {recipients.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {recipients.map(r => (
                    <span key={r.p} className="inline-flex items-center gap-1.5 h-7 pl-3 pr-1.5 rounded-full bg-[#EFF6FF] text-[12px] text-[#3366FF] font-semibold">
                      <span className="text-slate-700">{r.n}</span><span className="num">{r.p}</span>
                      <button onClick={()=>setRecipients(recipients.filter(x=>x.p!==r.p))} className="w-4 h-4 grid place-items-center rounded-full hover:bg-[#3366FF]/15"><Icon name="closex" className="w-2.5 h-2.5" sw={2.4}/></button>
                    </span>
                  ))}
                </div>
              )}

              {/* ▼ Inline Excel upload — expands below */}
              {excelOpen && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/40 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-[14px] font-bold text-slate-900">엑셀 파일 업로드</div>
                      <div className="mt-0.5 text-[11.5px] text-slate-500">엑셀 파일을 업로드하여 연락처를 일괄 등록할 수 있습니다. <span className="num">(최대 5,000건)</span></div>
                    </div>
                    <button onClick={()=>setExcelOpen(false)} className="w-7 h-7 grid place-items-center rounded-full hover:bg-white text-slate-400" aria-label="닫기"><Icon name="closex" className="w-3.5 h-3.5" sw={2.2}/></button>
                  </div>
                  <label onDragOver={e=>{e.preventDefault(); setExcelDrag(true);}} onDragLeave={()=>setExcelDrag(false)} onDrop={e=>{ e.preventDefault(); setExcelDrag(false); const f = e.dataTransfer.files?.[0]; if (f) setExcelFile(f); }} className={`block rounded-lg border-2 border-dashed cursor-pointer transition ${excelDrag?'border-[#3366FF] bg-[#EFF6FF]':excelFile?'border-emerald-300 bg-emerald-50/40':'border-slate-300 bg-white hover:border-[#3366FF] hover:bg-[#F7FAFF]'}`}>
                    <input type="file" accept=".xls,.xlsx,.csv" className="hidden" onChange={e=>{ const f = e.target.files?.[0]; if (f) setExcelFile(f); }}/>
                    <div className="py-10 px-5 text-center">
                      {excelFile ? (
                        <>
                          <div className="mx-auto w-12 h-12 grid place-items-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="check" className="w-6 h-6" sw={2.4}/></div>
                          <div className="mt-3 text-[14px] font-bold text-slate-900">{excelFile.name}</div>
                          <div className="mt-1 text-[11.5px] text-slate-500 num">{(excelFile.size/1024).toFixed(1)} KB · 업로드 완료</div>
                          <button onClick={(e)=>{ e.preventDefault(); setExcelFile(null); }} className="mt-3 h-8 px-3 rounded-md border border-slate-200 bg-white text-[12px] font-semibold text-slate-600 hover:border-slate-300">다른 파일 선택</button>
                        </>
                      ) : (
                        <>
                          <div className="mx-auto w-12 h-12 grid place-items-center rounded-full bg-[#EFF6FF] text-[#3366FF]"><Icon name="upload" className="w-6 h-6" sw={2}/></div>
                          <div className="mt-3 text-[14px] font-semibold text-slate-800">엑셀 파일을 드래그하거나 클릭하여 업로드하세요</div>
                          <div className="mt-1 text-[11.5px] text-slate-500">.xlsx, .xls 파일 지원 (최대 5,000건)</div>
                          <span className="mt-4 inline-flex items-center justify-center h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold">파일 선택</span>
                        </>
                      )}
                    </div>
                  </label>
                  <div className="mt-3 flex items-center justify-between">
                    <button onClick={()=>alert('엑셀 템플릿을 다운로드합니다.\n\n· 열: 이름 / 번호 / 그룹 / 메모\n· 첫 행은 헤더\n· 수신거부 등록 번호는 자동 제외됨')} className="text-[12px] font-semibold text-[#3366FF] hover:underline inline-flex items-center gap-1.5">
                      <Icon name="download" className="w-3.5 h-3.5" sw={2}/>엑셀 템플릿 다운로드
                    </button>
                    {excelFile && (
                      <button onClick={()=>{ 
                        const fakeRows = [
                          {n:'이수진', p:'010-7777-1212'},
                          {n:'박하늘', p:'010-7777-1313'},
                          {n:'고은원', p:'010-7777-1414'},
                          {n:'최민준', p:'010-7777-1515'},
                        ];
                        const next = [...recipients];
                        fakeRows.forEach(r=>{ if(!next.some(x=>x.p===r.p)) next.push(r); });
                        setRecipients(next);
                        alert(`업로드 완료\n${fakeRows.length}건의 수신자를 추가했습니다.`);
                        setExcelFile(null);
                        setExcelOpen(false);
                      }} className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd]">
                        <Icon name="check" className="w-3.5 h-3.5" sw={2.4}/>수신자로 적용
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ▼ Inline address book — expands below */}
              {addrOpen && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/40">
                  {/* 검색 + 선택 컨트롤 (2줄로 여유 있게) */}
                  <div className="px-4 py-3 border-b border-slate-200 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 min-w-0">
                        <input value={addrFilter} onChange={e=>setAddrFilter(e.target.value)} placeholder="이름 또는 번호 검색" className="w-full h-9 pl-9 pr-3 rounded-md border border-slate-200 bg-white text-[13px] outline-none focus:border-[#3366FF]"/>
                        <Icon name="search" className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400"/>
                      </div>
                      <button onClick={()=>goto(18)} className="h-9 px-3 rounded-md border border-slate-200 bg-white hover:border-[#3366FF] text-[#3366FF] text-[12.5px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"><Icon name="settings" className="w-3.5 h-3.5" sw={2}/>주소록 관리</button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12.5px] text-slate-600 font-semibold num whitespace-nowrap"><b className="text-[#3366FF]">{pickedAddr.size}</b>/{filteredAddr.length} 선택</span>
                      <span className="w-px h-4 bg-slate-200"/>
                      <button onClick={()=>{ const s = new Set(pickedAddr); filteredAddr.forEach(c=>s.add(c.p)); setPickedAddr(s); }} className="h-8 px-2.5 rounded-md hover:bg-white text-slate-600 text-[12.5px] font-semibold whitespace-nowrap">전체선택</button>
                      <button onClick={()=>{ const s = new Set(pickedAddr); filteredAddr.forEach(c=>s.delete(c.p)); setPickedAddr(s); }} className="h-8 px-2.5 rounded-md hover:bg-white text-slate-600 text-[12.5px] font-semibold whitespace-nowrap">선택해제</button>
                    </div>
                  </div>
                  {/* 그룹 선택(세로) | 사람 목록 */}
                  <div className="flex">
                    <div className="w-[148px] shrink-0 border-r border-slate-200 p-2">
                      <div className="text-[11px] font-bold text-slate-500 px-2 mb-1.5 inline-flex items-center gap-1.5"><Icon name="users" className="w-3.5 h-3.5 text-[#3366FF]" sw={2}/>그룹 선택</div>
                      {ADDR_GROUP_TABS.map(g => {
                        const cnt = g==='전체' ? SAMPLE_CONTACTS.length : SAMPLE_CONTACTS.filter(c=>c.g===g).length;
                        const on = addrGroup===g;
                        return (
                          <button key={g} onClick={()=>setAddrGroup(g)} className={`w-full h-9 px-2.5 mb-0.5 rounded-md text-[12.5px] font-semibold flex items-center justify-between transition ${on?'bg-[#3366FF] text-white':'text-slate-600 hover:bg-white'}`}>
                            <span>{g}</span><span className={`num text-[10.5px] px-1.5 h-4.5 grid place-items-center rounded-full ${on?'bg-white/25 text-white':'bg-slate-100 text-slate-500'}`}>{cnt}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex-1 min-w-0 max-h-[260px] overflow-auto">
                    <ul className="divide-y divide-slate-100">
                      {filteredAddr.map(c => {
                        const on = pickedAddr.has(c.p);
                        return (
                          <li key={c.p}>
                            <label className="flex items-center gap-3 px-4 py-2.5 hover:bg-white cursor-pointer">
                              <input type="checkbox" checked={on} onChange={()=>{ const s = new Set(pickedAddr); on?s.delete(c.p):s.add(c.p); setPickedAddr(s); }} className="w-4 h-4 accent-[#3366FF]"/>
                              <span className="w-7 h-7 grid place-items-center rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold">{c.n[0]}</span>
                              <span className="text-[13px] font-semibold text-slate-800 min-w-[64px]">{c.n}</span>
                              <span className="text-[12.5px] text-slate-600 num flex-1">{c.p}</span>
                              <span className="text-[10.5px] text-slate-500 px-1.5 py-0.5 rounded bg-slate-100">{c.g}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-slate-200">
                    <button onClick={()=>{ setPickedAddr(new Set()); setAddrOpen(false); }} className="h-9 px-3 rounded-md text-[12.5px] font-semibold text-slate-600 hover:bg-white">닫기</button>
                    <button onClick={addPickedAddr} disabled={pickedAddr.size===0} className={`h-9 px-4 rounded-md text-[12.5px] font-bold inline-flex items-center gap-1.5 ${pickedAddr.size===0?'bg-slate-100 text-slate-400 cursor-not-allowed':'bg-[#3366FF] text-white hover:bg-[#2855dd]'}`}><Icon name="plus" className="w-3 h-3" sw={3}/>선택 추가</button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Steps 1 & 2 끝 — 다음 컬럼에서 Step 3·4 계속 */}
        </div>

        {/* Middle — Step 3 메시지 + Step 4 발송 시점 (5/12) */}
        <div className="col-span-12 lg:col-span-1 space-y-4 divide-y divide-slate-200 [&>*+*]:pt-4 lg:border-l lg:border-slate-200 lg:pl-6">

          {/* Step 3 — 메시지 */}
          <section className="bg-white overflow-hidden">
            <header className="flex items-center justify-between gap-3 flex-wrap px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 grid place-items-center rounded-full bg-[#3366FF] text-white text-[11px] font-bold">3</span>
                <h3 className="text-[14px] font-bold text-slate-900">메시지 내용</h3>
              </div>
              <div className="flex items-center gap-2 flex-wrap justify-end">
                {/* 단문/장문/멀티 — 자동 판별 + 수동 선택 */}
                <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-emerald-600" title="기본은 내용·이미지에 따라 자동 판별되며, 직접 선택할 수도 있습니다"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>{msgTypeManual?'수동 선택':'자동 판별'}</span>
                <div className="inline-flex p-1 rounded-lg bg-slate-100">
                  {[['SMS','단문'],['LMS','장문'],['MMS','멀티']].map(([v,l])=>{
                    const on = msgType===v;
                    const isAuto = !msgTypeManual && attachments.length===0 && msgTypeAuto===v;
                    const locked = v==='MMS' && attachments.length>0;  // 이미지 있으면 멀티 고정
                    return (
                      <button key={v} disabled={locked} onClick={()=>setMsgTypeManual(msgTypeManual===v?null:v)} title={v==='MMS'?(attachments.length>0?'이미지가 첨부되어 멀티로 고정됩니다':'멀티 선택 (이미지 첨부 권장)'):(on?'다시 누르면 자동 판별':'직접 선택')} className={`relative h-8 px-3 rounded-md text-[12px] font-bold inline-flex items-center transition ${on?'bg-white text-[#3366FF] shadow-sm':'text-slate-400 hover:text-slate-600'}`}>
                        {l}{isAuto && <span className="absolute -top-1.5 -right-1 text-[8px] px-1 py-0.5 rounded bg-emerald-500 text-white font-bold leading-none">자동</span>}
                      </button>
                    );
                  })}
                </div>
                {msgTypeManual && <button onClick={()=>setMsgTypeManual(null)} className="text-[10.5px] font-semibold text-slate-400 hover:text-[#3366FF]">↺자동</button>}
              </div>
            </header>
            <div className="p-5 space-y-3">
              {/* 제목 + 템플릿 저장 + 템플릿/최근발송 패널 */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[12px] font-semibold text-slate-600">메시지 제목 <span className="text-slate-400 font-normal">(목록 식별용 · 수신자에게는 노출되지 않음)</span></label>
                  <div className="flex items-center gap-1.5">
                    <div className="relative">
                      <button onClick={()=>setPop(pop==='tmpl-title'?null:'tmpl-title')} className={`h-7 px-2.5 rounded-md border text-[11.5px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition ${pop==='tmpl-title'?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>
                        <Icon name="folder" className="w-3 h-3" sw={2}/>템플릿<Icon name={pop==='tmpl-title'?'chevU':'chevD'} className="w-2.5 h-2.5" sw={2.2}/>
                      </button>
                      {pop==='tmpl-title' && (
                        <div className="absolute z-30 right-0 top-[34px] w-[280px] rounded-lg border border-slate-200 bg-white shadow-xl overflow-hidden">
                          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[11.5px] font-bold text-slate-700 flex items-center gap-1.5"><Icon name="folder" className="w-3 h-3 text-slate-500" sw={2}/>메시지 템플릿</div>
                          <div className="max-h-[200px] overflow-y-auto">
                            {TEMPLATE_LIST.map(t => (
                              <button key={t.t} onClick={()=>{ setMsg(t.m); setPop(null); }} className="w-full text-left px-3 py-2.5 hover:bg-slate-50 border-b border-slate-50 last:border-0">
                                <div className="text-[12px] font-bold text-slate-800">{t.t}</div>
                                <div className="mt-0.5 text-[11px] text-slate-500 truncate">{t.m}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="relative">
                      <button onClick={()=>setPop(pop==='recent-title'?null:'recent-title')} className={`h-7 px-2.5 rounded-md border text-[11.5px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition ${pop==='recent-title'?'border-[#3366FF] bg-[#EFF6FF] text-[#3366FF]':'border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>
                        <Icon name="clock" className="w-3 h-3" sw={2}/>최근발송<Icon name={pop==='recent-title'?'chevU':'chevD'} className="w-2.5 h-2.5" sw={2.2}/>
                      </button>
                      {pop==='recent-title' && (
                        <div className="absolute z-30 right-0 top-[34px] w-[280px] rounded-lg border border-slate-200 bg-white shadow-xl overflow-hidden">
                          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[11.5px] font-bold text-slate-700 flex items-center gap-1.5"><Icon name="clock" className="w-3 h-3 text-slate-500" sw={2}/>최근 발송 내역</div>
                          <div className="max-h-[200px] overflow-y-auto">
                            {RECENT_LIST.map(r => (
                              <button key={r.t} onClick={()=>{ setMsg(r.m); setPop(null); }} className="w-full text-left px-3 py-2.5 hover:bg-slate-50 border-b border-slate-50 last:border-0">
                                <div className="flex items-center justify-between text-[11px] text-slate-500"><span>{r.t}</span><span className="num">{r.n}명</span></div>
                                <div className="mt-0.5 text-[12px] text-slate-800 truncate">{r.m}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <button onClick={()=>alert('현재 메시지를 템플릿으로 저장했습니다.\n[템플릿 목록]에서 확인하세요.')} className="whitespace-nowrap shrink-0 h-7 px-2.5 rounded-md border border-slate-200 text-[11.5px] font-semibold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] inline-flex items-center gap-1 transition"><Icon name="save" className="w-3 h-3" sw={2}/>템플릿 저장</button>
                  </div>
                </div>
                <input value={title} onChange={e=>setTitle(e.target.value)} placeholder={adMode?'예) 5월 회원 쿠폰 발송':'예) 예약 안내 5/24'} className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-[13.5px] outline-none focus:border-[#3366FF]"/>
              </div>

              {/* Editor + toolbar */}
              <div className="relative rounded-lg border border-slate-200">
                <div className="flex items-center flex-wrap gap-0.5 px-2 py-1.5 border-b border-slate-200 bg-slate-50/60">
                  <TBtn on="special" name="hash"   label="특수문자" badge/>
                  <TBtn on="emoji"   name="smile"  label="이모티콘" badge/>
                  <TBtn on="var"     name="file"   label="변수" badge/>
                  <span className="w-px h-5 bg-slate-200 mx-0.5"/>
                  {/* 이미지 첨부 — MMS 전용, 최대 3장 */}
                  <input ref={attachRef} type="file" accept="image/*" className="hidden" onChange={e=>{
                    const f = e.target.files[0]; if(!f) return;
                    if(attachments.length >= 3){ alert('이미지는 최대 3장까지 첨부 가능합니다.'); return; }
                    const url = URL.createObjectURL(f);
                    setAttachments([...attachments, {url, name:f.name}]);
                    e.target.value='';
                  }}/>
                  {/* 이미지 변경(교체) — 선택한 썸네일의 이미지만 교체 */}
                  <input ref={replaceRef} type="file" accept="image/*" className="hidden" onChange={e=>{
                    const f = e.target.files[0]; const idx = replaceIdxRef.current;
                    if(f && idx!=null){ const url = URL.createObjectURL(f); setAttachments(attachments.map((a,j)=> j===idx ? {url, name:f.name} : a)); }
                    replaceIdxRef.current=null; e.target.value='';
                  }}/>
                  <button onClick={()=>{ if(attachments.length>=3){alert('이미지는 최대 3장까지 첨부 가능합니다.');return;} attachRef.current?.click(); }} className={`h-9 px-2.5 rounded-md text-[12px] font-semibold inline-flex items-center gap-1.5 transition ${attachments.length>0?'bg-[#EFF6FF] text-[#3366FF]':'text-slate-700 hover:bg-slate-100'}`} title="이미지 첨부 (최대 3장)" style={{whiteSpace:'nowrap'}}>
                    <Icon name="image" className="w-3.5 h-3.5" sw={2}/>이미지{attachments.length>0 && <span className="bg-[#3366FF] text-white text-[10px] font-bold w-4 h-4 grid place-items-center rounded-full">{attachments.length}</span>}
                  </button>
                  <span className="ml-auto text-[11px] text-slate-500 font-semibold px-2">{msgType}</span>
                </div>

                {/* Inline popovers */}
                {pop==='special' && (
                  <div className="absolute z-10 left-2 top-[44px] w-[320px] rounded-lg border border-slate-200 bg-white shadow-lg p-2">
                    <div className="px-1 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">특수문자</div>
                    <div className="grid grid-cols-9 gap-1">
                      {SPECIAL_CHARS.map((c,i) => (
                        <button key={i} onClick={()=>{ insertAtCursor(c); setPop(null); }} className="h-8 grid place-items-center text-[15px] rounded hover:bg-slate-100 font-semibold">{c}</button>
                      ))}
                    </div>
                  </div>
                )}
                {pop==='emoji' && (
                  <div className="absolute z-10 left-2 top-[44px] w-[280px] rounded-lg border border-slate-200 bg-white shadow-lg p-2">
                    <div className="grid grid-cols-9 gap-1">
                      {EMOJI_LIST.map(e => (
                        <button key={e} onClick={()=>{ insertAtCursor(e); setPop(null); }} className="h-8 grid place-items-center text-[18px] rounded hover:bg-slate-100">{e}</button>
                      ))}
                    </div>
                  </div>
                )}
                {pop==='var' && (
                  <div className="absolute z-10 left-2 top-[44px] w-[280px] rounded-lg border border-slate-200 bg-white shadow-lg p-1">
                    {VAR_TOKENS.map(([t,d]) => (
                      <button key={t} onClick={()=>{ insertAtCursor(t); setPop(null); }} className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-50">
                        <code className="text-[12px] font-bold text-[#3366FF] bg-[#EFF6FF] px-2 py-0.5 rounded">{t}</code>
                        <span className="text-[12px] text-slate-600">{d}</span>
                      </button>
                    ))}
                  </div>
                )}
                {pop==='sender' && (
                  <div className="absolute z-10 left-2 top-[44px] w-[280px] rounded-lg border border-slate-200 bg-white shadow-lg p-1">
                    <div className="px-3 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">발신 이름 (T)</div>
                    {SENDER_NAMES.map(s => (
                      <button key={s.v} onClick={()=>{ setSender(s.v); setPop(null); }} className={`w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-slate-50 text-[12.5px] ${sender===s.v?'text-[#3366FF] font-bold':'text-slate-700'}`}>
                        <span>{s.l}</span>{sender===s.v && <Icon name="check" className="w-3.5 h-3.5" sw={2.4}/>}
                      </button>
                    ))}
                  </div>
                )}

                <textarea ref={taRef} value={msg} onChange={e=>setMsg(e.target.value.slice(0,limit))} rows="8" className="w-full p-3.5 text-[13.5px] leading-relaxed outline-none resize-none rounded-b-lg" placeholder={adMode?"(광고) 고객님을 위한 특별한 혜택을 전해드립니다.\n#변수: 이름, 번호 등을 자동 치환할 수 있습니다.":"안녕하세요, #이름#님. 메시지를 입력해 주세요."}/>
              </div>

              <div className="flex items-center justify-between text-[11.5px]">
                <span className="text-slate-500 inline-flex items-center gap-1"><Icon name="info" className="w-3 h-3 text-slate-400"/>{msgType==='SMS'?'90byte 초과 시 LMS로 자동 전환':msgType==='MMS'?'이미지 첨부 가능 · 최대 300KB':'장문 최대 2,000byte (한글 약 1,000자)'}</span>
                <span className="num text-slate-500 font-semibold">{byteLen(msg)} / {msgType==='SMS'?90:'2,000'} byte · {msg.length}자</span>
              </div>

              {/* 이미지 첨부 미리보기 */}
              {attachments.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {attachments.map((a,i) => (
                    <div key={i} className="group relative rounded-lg overflow-hidden border border-slate-200 w-20 h-20 shrink-0">
                      <img src={a.url} alt={a.name} className="w-full h-full object-cover"/>
                      <button onClick={()=>setAttachments(attachments.filter((_,j)=>j!==i))} className="absolute top-1 right-1 w-5 h-5 grid place-items-center rounded-full bg-black/60 hover:bg-black/80 text-white"><Icon name="closex" className="w-2.5 h-2.5" sw={2.5}/></button>
                      <button onClick={()=>{ setEditing({src:a.url, kind:'attach', idx:i, name:a.name}); setTimeout(()=>{ const h=[...document.querySelectorAll('h3')].find(x=>x.textContent.includes('문자 이미지 편집기')); h&&h.closest('aside')?.scrollIntoView({behavior:'smooth', block:'center'}); }, 60); }} title="텍스트 편집" className="absolute top-1 left-1 w-5 h-5 grid place-items-center rounded-full bg-[#3366FF] hover:bg-[#2855dd] text-white text-[10px] font-black leading-none">T</button>
                      <button onClick={()=>{ replaceIdxRef.current=i; replaceRef.current?.click(); }} className="absolute bottom-0 inset-x-0 h-6 bg-black/55 text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition inline-flex items-center justify-center gap-1"><Icon name="edit" className="w-2.5 h-2.5" sw={2.4}/>변경</button>
                    </div>
                  ))}
                  {attachments.length < 3 && (
                    <button onClick={()=>attachRef.current?.click()} className="w-20 h-20 rounded-lg border-2 border-dashed border-slate-300 hover:border-[#3366FF] text-slate-400 hover:text-[#3366FF] flex flex-col items-center justify-center gap-1 transition">
                      <Icon name="plus" className="w-4 h-4" sw={2.5}/>
                      <span className="text-[10px] font-semibold">{3-attachments.length}장 추가</span>
                    </button>
                  )}
                </div>
              )}

                {/* ▼ 하단 3개 토글: 광고표시 / 수신거부 080 / 링크 도메인 — 심플 스위치 */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {/* 광고표시 — 광고 문자 모드에서만 노출 */}
                  {adMode && (
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <button role="switch" aria-checked={adLabelOn} onClick={()=>setAdLabelOn(!adLabelOn)} className={`relative w-9 h-5 rounded-full transition ${adLabelOn?'bg-[#3366FF]':'bg-slate-300'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${adLabelOn?'left-[18px]':'left-0.5'}`}/>
                    </button>
                    <span className="text-[12.5px] font-semibold text-slate-700">광고 표시</span>
                  </label>
                  )}
                  {/* 수신거부 080 */}
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <button role="switch" aria-checked={unsubOn} onClick={()=>{ const n=!unsubOn; setUnsubOn(n); if(!n) setUnsub(''); }} className={`relative w-9 h-5 rounded-full transition ${unsubOn?'bg-[#3366FF]':'bg-slate-300'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${unsubOn?'left-[18px]':'left-0.5'}`}/>
                    </button>
                    <span className="text-[12.5px] font-semibold text-slate-700">수신거부 080{adMode&&<span className="text-rose-500 ml-1 text-[10px]">필수</span>}</span>
                  </label>
                  {/* 링크 도메인 */}
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <button role="switch" aria-checked={domainOn} onClick={()=>{ const n=!domainOn; setDomainOn(n); if(!n) setDomain(''); }} className={`relative w-9 h-5 rounded-full transition ${domainOn?'bg-[#3366FF]':'bg-slate-300'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${domainOn?'left-[18px]':'left-0.5'}`}/>
                    </button>
                    <span className="text-[12.5px] font-semibold text-slate-700">링크 도메인</span>
                  </label>
                  {/* 임시저장 — 같은 줄 오른쪽 끝 */}
                  <button onClick={()=>alert('작성중인 메시지를 임시저장했습니다.')} className="ml-auto h-9 px-3.5 rounded-lg border border-slate-200 hover:border-[#3366FF] hover:text-[#3366FF] text-[12px] font-semibold inline-flex items-center gap-1.5 text-slate-700">
                    <Icon name="save" className="w-3.5 h-3.5" sw={2}/>임시저장
                  </button>
                </div>
                {/* Expanded inputs */}
                {(domainOn || unsubOn) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {unsubOn && (
                      <div className="p-3 rounded-lg bg-[#F7FAFF] border border-[#3366FF]/15">
                        <label className="text-[11.5px] font-bold text-slate-700 flex items-center justify-between mb-1.5">
                          <span><Icon name="banOctagon" className="w-3 h-3 inline mr-1 -mt-0.5" sw={2.2}/>수신거부 번호 (080){adMode && <span className="text-red-500 ml-1">필수</span>}</span>
                          <button onClick={()=>{ if(unsub) insertAtCursor(`\n\n무료수신거부 ${unsub}`); }} className="text-[#3366FF] hover:underline">본문 삽입 →</button>
                        </label>
                        <input value={unsub} onChange={e=>setUnsub(e.target.value)} placeholder="080-700-0000" className="w-full h-9 px-3 rounded-md border border-slate-200 bg-white text-[12.5px] outline-none focus:border-[#3366FF]"/>
                      </div>
                    )}
                    {domainOn && (
                      <div className="p-3 rounded-lg bg-[#F7FAFF] border border-[#3366FF]/15">
                        <label className="text-[11.5px] font-bold text-slate-700 flex items-center justify-between mb-1.5">
                          <span><Icon name="link" className="w-3 h-3 inline mr-1 -mt-0.5" sw={2.2}/>링크 도메인 <span className="text-slate-400 font-normal">단축 URL</span></span>
                          <button onClick={()=>{ if(domain) insertAtCursor(`https://${domain}/x`); }} className="text-[#3366FF] hover:underline">본문 삽입 →</button>
                        </label>
                        <input value={domain} onChange={e=>setDomain(e.target.value)} placeholder="biz.ly" className="w-full h-9 px-3 rounded-md border border-slate-200 bg-white text-[12.5px] outline-none focus:border-[#3366FF]"/>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ▼ 메시지 템플릿 / 최근 발송 내역 — 제목 아래로 이동됨 */}
            </div>
          </section>

          {/* Step 4 — 발송 시점 (3/4 → 2번째 컬럼) */}
          <section className="bg-white overflow-hidden">
            <header className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
              <span className="w-6 h-6 grid place-items-center rounded-full bg-[#3366FF] text-white text-[11px] font-bold">4</span>
              <h3 className="text-[14px] font-bold text-slate-900">발송 시점</h3>
            </header>
            <div className="p-5">
              <div className="inline-flex w-full p-1 rounded-lg bg-slate-100">
                {[['now','즉시 발송','paperplane'],['schedule','예약 발송','clock']].map(([v,l,ic])=>(
                  <button key={v} onClick={()=>setSchedule(v)} className={`flex-1 h-10 rounded-md text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition ${schedule===v?'bg-white text-[#3366FF] shadow-sm':'text-slate-600'}`}><Icon name={ic} className="w-3.5 h-3.5" sw={2}/>{l}</button>
                ))}
              </div>
              {schedule==='schedule' && (
                <div className="mt-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" className="h-11 px-3 rounded-lg border border-slate-200 text-[13px]"/>
                    <input type="time" className="h-11 px-3 rounded-lg border border-slate-200 text-[13px]"/>
                  </div>
                  <label className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 cursor-pointer hover:bg-slate-100">
                    <input type="checkbox" checked={notify} onChange={()=>setNotify(!notify)} className="w-4 h-4 accent-[#3366FF]"/>
                    <Icon name="bell" className="w-3.5 h-3.5 text-slate-500" sw={2}/>
                    <span className="text-[12.5px] text-slate-700 font-semibold">예약 결과 통보 받기</span>
                  </label>
                  <p className="text-[11.5px] text-slate-500 pl-1">완료 시 알림톡 · 이메일로 발송</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right — Sticky preview + cost (미리보기 3/12) */}
        <aside className="col-span-12 lg:col-span-1 space-y-4 lg:border-l lg:border-slate-200 lg:pl-6">
          {/* Preview */}
          <div className="bg-white p-5 lg:sticky lg:top-[88px]">
            <div className="text-[12.5px] font-bold text-slate-800 mb-3">미리보기</div>
            <div className={`mx-auto rounded-[34px] bg-slate-900 shadow-lg ${!loggedIn?'w-[216px] h-[406px] p-2':'w-[256px] h-[480px] p-2.5'}`}>
              <div className="w-full h-full rounded-[22px] bg-white relative overflow-hidden flex flex-col">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full bg-slate-900 z-10"/>
                {/* 상태바 — 신호/와이파이/배터리 */}
                <div className="flex items-center justify-between px-4 pt-2.5 pb-1">
                  <span className="text-[10px] font-bold text-slate-700 num">9:41</span>
                  <span className="flex items-center gap-1 text-slate-700">
                    <span className="flex items-end gap-[1.5px] h-2.5">{[4,6,8,10].map((h,j)=>(<span key={j} className="w-[2.5px] rounded-sm bg-slate-700" style={{height:h}}/>))}</span>
                    <svg width="13" height="11" viewBox="0 0 16 13" fill="none"><path d="M8 11.5l.01 0M2 5a9 9 0 0 1 12 0M4.5 7.5a5.5 5.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    <span className="inline-flex items-center"><span className="w-4 h-2.5 rounded-[2px] border border-slate-700 relative"><span className="absolute inset-[1.5px] right-1 rounded-[1px] bg-emerald-500"/></span><span className="w-[1.5px] h-1.5 rounded-r bg-slate-700 ml-[1px]"/></span>
                  </span>
                </div>
                {/* 메시지 헤더 */}
                <div className="px-3 pb-2 border-b border-slate-100 text-center">
                  <div className="w-9 h-9 mx-auto rounded-full bg-[#3366FF] grid place-items-center text-white text-[12px] font-bold">B</div>
                  <div className="mt-1 text-[12px] font-bold text-slate-800">Biz SMS</div>
                </div>
                <div className="flex-1 overflow-hidden p-3">
                <div className="mx-auto p-3 rounded-2xl rounded-tl-md bg-[#EFF6FF] text-left">
                  {(msg.trim() || title.trim() || attachments.length>0) ? (
                    <>
                      {attachments.length>0 && (
                        <div className={`mb-2 grid gap-1 ${attachments.length===1?'grid-cols-1':'grid-cols-2'}`}>
                          {attachments.map((a,i)=>(
                            <img key={i} src={a.url} alt={a.name} className="w-full h-auto block rounded-lg border border-white/60"/>
                          ))}
                        </div>
                      )}
                      {(msg.trim()||'') && <div className="text-[11.5px] text-slate-700 leading-snug whitespace-pre-wrap break-words">{msg || ''}</div>}
                    </>
                  ) : (
                    <>
                      <Icon name="chatBubble" className="w-4 h-4 text-slate-300 mx-auto block"/>
                      <div className="mt-1.5 text-[10.5px] text-slate-400 leading-tight text-center">메시지를 입력하면<br/>미리보기가 표시됩니다</div>
                    </>
                  )}
                </div>
                </div>
                {/* 입력바 */}
                <div className="px-3 pb-3 pt-1">
                  <div className="h-7 rounded-full border border-slate-200 bg-slate-50 flex items-center px-3 text-[10px] text-slate-300">문자 메시지</div>
                </div>
              </div>
            </div>

            {/* Cost summary */}
            <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-[12.5px]"><span className="text-slate-500">수신자</span><span className="num font-bold text-slate-800">{recipients.length}명</span></div>
              <div className="flex items-center justify-between text-[12.5px]"><span className="text-slate-500">건당 요금</span><span className="num font-bold text-slate-800">{rate}원</span></div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[13px] font-bold text-slate-800">예상 비용</span>
                <span className="num text-[18px] font-black text-[#3366FF]">{cost.toLocaleString()}원</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                disabled={recipients.length===0 || msg.trim().length===0}
                onClick={()=>{ const tn = prompt('테스트 수신 번호를 입력하세요', recipients[0]?.p || ''); if (tn) alert(`테스트 발송 완료
${tn}으로 테스트 메시지를 보냈습니다.`); }}
                className={`h-12 rounded-lg font-bold text-[12.5px] inline-flex items-center justify-center gap-1.5 border-2 transition ${(recipients.length===0||msg.trim().length===0)?'border-slate-200 text-slate-400 cursor-not-allowed':'border-[#3366FF] text-[#3366FF] hover:bg-[#EFF6FF]'}`}>
                <Icon name="target" className="w-4 h-4" sw={2}/>테스트 하기
              </button>
              <button
                disabled={loggedIn && !canSend}
                onClick={()=>{ if(!loggedIn){ if(confirm('문자 발송은 로그인 후 이용할 수 있습니다.\n로그인 페이지로 이동할까요?')) goto(5); return; } if(schedule==='now') { alert(`발송 완료
수신자 ${recipients.length}명 · 예상 ${cost.toLocaleString()}원`); goto(adMode?26:25); } else { alert(`예약 등록 완료
${notify?'예약 결과 통보 설정됨':''}`); goto(27); } }}
                className={`h-12 rounded-lg font-bold text-[12.5px] inline-flex items-center justify-center gap-1.5 transition ${!loggedIn?'bg-slate-200 text-slate-500 hover:bg-slate-300':canSend?'btn-3d text-white':'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                <Icon name={loggedIn?'paperplane':'lock'} className="w-4 h-4" sw={2}/>{!loggedIn?<span className="leading-tight">로그인 후<br/>발송</span>:schedule==='now'?'바로 발송':'예약 등록'}
              </button>
            </div>
            {loggedIn && !canSend && <div className="mt-2 text-center text-[11.5px] text-slate-400">{recipients.length===0?'받는 사람을 추가하세요':'메시지를 입력하세요'}</div>}
            {!loggedIn && <button onClick={()=>goto(5)} className="mt-3 w-full h-11 px-4 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-[13px] font-bold text-amber-700 inline-flex items-center justify-center gap-2 transition"><Icon name="lock" className="w-3.5 h-3.5" sw={2.2}/>체험 모드 — 로그인 후 실제 발송이 가능합니다</button>}
          </div>
        </aside>
      </div>

      {/* ▼ 문자함 — 메시지 창 하단 */}
      <div className="mt-6">
      <section className="bg-white overflow-hidden min-w-0 w-full border-t border-slate-200 pt-1">
        <header className="px-5 pt-3 border-b border-slate-100">
          <div className="flex items-center gap-1">
            {[['theme','테마문자'],['saved','저장문자'],['sent','보낸문자']].map(([v,l])=>{
              const on = boxTab===v;
              return (
                <button key={v} onClick={()=>setBoxTab(v)} style={{color: on?'#3366FF':'#64748b'}} className="relative h-11 px-6 text-[14px] font-bold transition hover:bg-slate-50">
                  {l}
                  <span aria-hidden="true" style={{position:'absolute', left:0, right:0, bottom:0, height:'2px', backgroundColor:'#3366FF', opacity: on?1:0, transition:'opacity .15s'}}></span>
                </button>
              );
            })}
          </div>
        </header>

        {/* 저장·보낸 상단바 — 테마문자와 동일: 종류 + 검색(옆) / 기업·일반 버튼 */}
        {boxTab!=='theme' && (
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 space-y-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex p-1 rounded-lg bg-slate-100">
              {[['SMS','단문'],['LMS','장문'],['MMS','멀티']].map(([v,l])=>{
                const on=effBoxType===v, auto=!boxType&&msgType===v;
                return (
                  <button key={v} onClick={()=>setBoxType(v)} className={`relative h-8 px-4 rounded-md text-[12px] font-bold transition ${on?'bg-white text-[#3366FF] shadow-sm':'text-slate-400 hover:text-slate-600'}`}>
                    {l}{auto && <span className="absolute -top-1.5 -right-1 text-[8px] px-1 py-0.5 rounded bg-emerald-500 text-white font-bold leading-none">자동</span>}
                  </button>
                );
              })}
            </div>
            {boxType && <button onClick={()=>setBoxType(null)} className="h-8 px-1.5 text-[10.5px] font-semibold text-slate-400 hover:text-[#3366FF]">↺자동</button>}
            <div className="flex items-center gap-1.5">
              <div className="relative">
                <input value={boxQuery} onChange={e=>setBoxQuery(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') setBoxQ(boxQuery.trim()); }} placeholder="제목·내용 검색" className="w-44 h-8 pl-8 pr-3 rounded-lg border border-slate-200 bg-white text-[12px] outline-none focus:border-[#3366FF]"/>
                <Icon name="search" className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400"/>
              </div>
              <button onClick={()=>setBoxQ(boxQuery.trim())} className="h-8 px-3.5 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold hover:bg-[#2855dd]">검색</button>
              {boxQ && <button onClick={()=>{ setBoxQ(''); setBoxQuery(''); }} className="h-8 px-2 text-[11.5px] font-semibold text-slate-500 hover:text-[#3366FF]">초기화</button>}
            </div>
          </div>
        </div>
        )}

        {/* ── 테마문자 ── */}
        {boxTab==='theme' && (
          <>
            {/* 컨트롤바 — 종류 필터 + 검색 */}
            <div className="border-b border-slate-100">
              <div className="px-4 py-2.5 bg-slate-50/50 flex items-center gap-2 flex-wrap">
                <div className="inline-flex p-1 rounded-lg bg-slate-100">
                  {[['SMS','단문'],['LMS','장문'],['MMS','멀티']].map(([v,l])=>{
                    const on=!photoView && effBoxType===v, auto=!boxType&&msgType===v;
                    return (
                      <button key={v} onClick={()=>{ setPhotoView(false); setBoxType(v); }} className={`relative h-8 px-6 rounded-md text-[12px] font-bold transition ${on?'bg-white text-[#3366FF] shadow-sm':'text-slate-400 hover:text-slate-600'}`}>
                        {l}{auto && !photoView && <span className="absolute -top-1.5 -right-1 text-[8px] px-1 py-0.5 rounded bg-emerald-500 text-white font-bold leading-none">자동</span>}
                      </button>
                    );
                  })}
                </div>
                {boxType && !photoView && <button onClick={()=>setBoxType(null)} className="h-8 px-1.5 text-[10.5px] font-semibold text-slate-400 hover:text-[#3366FF]">↺자동</button>}
                <div className="flex items-center gap-1.5 ml-auto">
                  <div className="relative">
                    <input value={boxQuery} onChange={e=>setBoxQuery(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') setBoxQ(boxQuery.trim()); }} placeholder="제목·내용 검색" className="w-44 h-8 pl-8 pr-3 rounded-lg border border-slate-200 bg-white text-[12px] outline-none focus:border-[#3366FF]"/>
                    <Icon name="search" className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400"/>
                  </div>
                  <button onClick={()=>setBoxQ(boxQuery.trim())} className="h-8 px-3.5 rounded-lg bg-[#3366FF] text-white text-[12px] font-bold hover:bg-[#2855dd]">검색</button>
                  {boxQ && <button onClick={()=>{ setBoxQ(''); setBoxQuery(''); }} className="h-8 px-2 text-[11.5px] font-semibold text-slate-500 hover:text-[#3366FF]">초기화</button>}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row">
              <aside className="md:w-[156px] shrink-0 border-b md:border-b-0 md:border-r border-slate-100 p-3">
                <div className="space-y-0.5 md:max-h-[460px] md:overflow-y-auto flex md:block gap-1 overflow-x-auto">
                  {THEME_CATS_ALL.map(c=>{
                    const on = bizCat===c.key;
                    return (
                      <button key={c.key} onClick={()=>setBizCat(c.key)} className={`w-full whitespace-nowrap text-left h-9 px-3 rounded-md text-[12.5px] font-semibold transition inline-flex items-center justify-between gap-1.5 ${on?'bg-[#EFF6FF] text-[#3366FF]':'text-slate-600 hover:bg-slate-50'}`}>
                        <span>{c.key}</span>
                        {c.recent && <span className="w-4 h-4 grid place-items-center rounded bg-[#3366FF] text-white text-[9px] font-black shrink-0">N</span>}
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="flex-1 min-w-0 p-4">
                {(() => {
                  if (photoView) {
                    const seen=new Set();
                    const groups = THEME_CATS_ALL.filter(cc => cc.key===bizCat).map(cc => ({
                      key: cc.key,
                      imgs: buildThemeCards(cc.items, 'MMS', boxQ).filter(c=>{ if(!c.img||seen.has(c.title)) return false; seen.add(c.title); return true; })
                    })).filter(g => g.imgs.length>0);
                    if (groups.length===0) return <div className="py-16 text-center text-slate-400 text-[12.5px]">이 분류에는 이미지가 없습니다. 왼쪽 메뉴에서 다른 분류를 선택해 보세요.</div>;
                    const openEditor = (c)=>{ setEditing({src:c.img, kind:'card', body:c.body, title:c.title, name:(c.title||'image')+'.png'}); };
                    return (
                      <div className="space-y-6">
                        {groups.map(g=>(
                          <div key={g.key}>
                            <div className="flex items-center gap-2 mb-2.5">
                              <span className="w-1 h-3.5 rounded bg-[#3366FF]"/>
                              <h4 className="text-[13px] font-bold text-slate-800">{g.key}</h4>
                              <span className="text-[11px] font-semibold text-slate-400 num">{g.imgs.length}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                              {g.imgs.map((c,i)=>(
                                <button key={i} onClick={()=>openEditor(c)} className="group relative rounded-xl overflow-hidden border border-slate-200 hover:border-[#3366FF] hover:shadow-md transition">
                                  <img src={c.img} alt={c.title} className="w-full aspect-[4/3] object-cover block"/>
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 grid place-items-center transition">
                                    <span className="opacity-0 group-hover:opacity-100 transition flex flex-col items-center gap-1.5 text-white">
                                      <span className="w-11 h-11 grid place-items-center rounded-full bg-[#3366FF] shadow-lg"><Icon name="edit" className="w-5 h-5" sw={2.2}/></span>
                                      <span className="text-[11px] font-bold">편집</span>
                                    </span>
                                  </div>
                                  <span className="absolute bottom-0 inset-x-0 px-2 py-1.5 text-[11px] font-semibold text-white bg-gradient-to-t from-black/70 to-transparent truncate text-left">{c.title}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  const cat = THEME_CATS_ALL.find(c=>c.key===bizCat) || THEME_CATS_ALL[0];
                  const cards = buildThemeCards(cat.items, effBoxType, boxQ);
                  if (cards.length===0) return (
                    <div className="py-16 text-center text-slate-400 text-[12.5px]">검색 결과가 없습니다. 다른 카테고리나 검색어를 시도해 보세요.</div>
                  );
                  return (
                    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                      {cards.map((c,i)=>(
                        <div key={i} className="text-left rounded-[20px] border border-slate-200 bg-white hover:border-[#3366FF] hover:shadow-lg transition overflow-hidden flex flex-col">
                          {/* 폰 상태바 */}
                          <div className="flex items-center justify-end px-3 pt-2 pb-1 bg-slate-50">
                            <span className="flex items-center gap-1 text-slate-400">
                              <span className="flex items-end gap-[1.5px] h-2.5">{[4,6,8,10].map((h,j)=>(<span key={j} className="w-[2.5px] rounded-sm bg-slate-400" style={{height:h}}/>))}</span>
                              <svg width="13" height="11" viewBox="0 0 16 13" fill="none" className="text-slate-400"><path d="M8 11.5l.01 0M2 5a9 9 0 0 1 12 0M4.5 7.5a5.5 5.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                              <span className="inline-flex items-center"><span className="w-4 h-2.5 rounded-[2px] border border-slate-400 relative"><span className="absolute inset-[1.5px] right-1.5 rounded-[1px] bg-emerald-500"/></span><span className="w-[1.5px] h-1.5 rounded-r bg-slate-400 ml-[1px]"/></span>
                            </span>
                          </div>
                          {/* 메시지 본문 */}
                          {c.hasImg ? (
                            <div className="flex-1 px-2.5 py-2.5">
                              <div className="rounded-2xl rounded-tl-md bg-[#EFF3FF] overflow-hidden relative group/img">
                                <div onClick={()=>{ setEditing({src:c.img, kind:'card', body:c.body, title:c.title, name:(c.title||'image')+'.png'}); setTimeout(()=>{ const h=[...document.querySelectorAll('h3')].find(x=>x.textContent.includes('문자 이미지 편집기')); h&&h.closest('aside')?.scrollIntoView({behavior:'smooth', block:'center'}); }, 60); }} className="relative cursor-pointer" title="이미지를 클릭하면 오른쪽 편집기에서 문구를 넣을 수 있습니다">
                                  <img src={c.img} alt={c.title} className="w-full h-auto block"/>
                                  <div className="absolute inset-0 grid place-items-center bg-black/0 group-hover/img:bg-black/30 transition">
                                    <span className="opacity-0 group-hover/img:opacity-100 transition text-[11px] font-bold text-white bg-[#3366FF] px-2.5 py-1 rounded-full inline-flex items-center gap-1"><Icon name="edit" className="w-3 h-3" sw={2.2}/>이미지 편집</span>
                                  </div>
                                </div>
                                <div className="px-3 py-2 text-[12.5px] text-slate-700 leading-relaxed whitespace-pre-wrap break-words">{c.body}</div>
                              </div>
                            </div>
                          ) : (
                            <div onClick={()=>{ setMsg(c.body.slice(0,1000)); setTitle(c.title); window.scrollTo({top:0,behavior:'smooth'}); }} className="flex-1 cursor-pointer px-2.5 py-2.5 min-h-[150px]" title="클릭하면 위 메시지 작성창에 들어갑니다">
                              <div className="block w-full rounded-2xl bg-[#EFF3FF] px-3 py-2.5 text-left">
                                <div className={c.art ? "text-[13px] text-slate-700 leading-[1.65] whitespace-pre-wrap font-mono break-words" : "text-[13px] text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-[10] break-words"}>{c.body}</div>
                              </div>
                            </div>
                          )}
                          {/* 하단 라벨 + 전송/저장 */}
                          <div className="border-t border-slate-100 mt-auto">
                            <div className="px-3 py-1.5 text-center text-[11.5px] font-bold text-slate-700 bg-slate-50/60 border-b border-slate-100 truncate">{c.label}</div>
                            <div className="grid grid-cols-2 divide-x divide-slate-100">
                              <button onClick={()=>{ setMsg(c.body.slice(0,1000)); setTitle(c.title); if(c.img) setAttachments([{url:c.img, name:c.title+'.png'}]); else if(!c.hasImg) setAttachments([]); window.scrollTo({top:0,behavior:'smooth'}); }} className="h-9 text-[12px] font-bold text-[#3366FF] hover:bg-[#EFF6FF] inline-flex items-center justify-center gap-1 transition"><Icon name="paperplane" className="w-3.5 h-3.5" sw={2}/>전송</button>
                              <button onClick={()=>{ const id=++savedIdRef.current; setSavedItems(list=>[{id, t:c.title||'제목없음', m:c.body, type:effBoxType}, ...list]); alert('저장문자함에 저장되었습니다.'); }} className="h-9 text-[12px] font-bold text-slate-600 hover:bg-slate-100 inline-flex items-center justify-center gap-1 transition"><Icon name="save" className="w-3.5 h-3.5" sw={2}/>저장</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          </>
        )}

        {/* ── 저장문자 — 왼쪽 메시지 편집/미리보기 + 오른쪽 저장 목록 ── */}
        {boxTab==='saved' && (() => {
          const tl = effBoxType==='SMS'?'단문':effBoxType==='LMS'?'장문':'멀티';
          const lim = effBoxType==='SMS'?90:2000;
          const cards = savedItems.filter(t => (t.type||'SMS')===effBoxType && (!boxQ || (t.t||'').includes(boxQ) || (t.m||'').includes(boxQ)));
          return (
            <div className="flex flex-col md:flex-row gap-4 p-4">
              {/* 왼쪽 — 편집/미리보기 */}
              <div className="md:w-[280px] shrink-0">
                <div className="rounded-2xl border-2 border-[#3366FF]/30 bg-white overflow-hidden">
                  <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <span className="flex items-end gap-[2px] h-3">{[5,8,11,14].map((h,j)=>(<span key={j} className="w-[3px] rounded-sm bg-slate-300" style={{height:h}}/>))}</span>
                    <span className="flex items-center gap-1.5 text-slate-300"><Icon name="chatBubble" className="w-3 h-3" sw={2}/><span className="w-4 h-2 rounded-[2px] border border-slate-300"/></span>
                  </div>
                  <textarea value={savedDraft} onChange={e=>setSavedDraft(e.target.value)} rows={7} placeholder="메시지를 입력하면 미리보기처럼 표시됩니다." className="w-full px-3 py-2.5 text-[12.5px] text-slate-700 leading-relaxed resize-none outline-none"/>
                  <div className="px-3 pb-2 text-right text-[11px] num text-slate-400">{byteLen(savedDraft)} | {lim}byte</div>
                  <div className="px-3 py-2.5 border-t border-slate-100 flex items-center gap-2">
                    <label className="text-[12px] font-bold text-slate-600 shrink-0">제목</label>
                    <input value={savedTitle} onChange={e=>setSavedTitle(e.target.value)} placeholder="제목없음" className="flex-1 h-8 px-2.5 rounded-md border border-slate-200 text-[12px] outline-none focus:border-[#3366FF]"/>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button onClick={()=>{
                    if(savedSel==null){ alert('수정할 저장 문자를 오른쪽 목록에서 먼저 선택하세요.'); return; }
                    setSavedItems(list=>list.map(x=>x.id===savedSel?{...x, m:savedDraft, t:savedTitle.trim()||'제목없음', type:effBoxType}:x));
                    alert('저장 문자가 수정되었습니다.');
                  }} className="h-9 rounded-lg border border-slate-200 text-[12.5px] font-bold text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF] transition inline-flex items-center justify-center gap-1.5"><Icon name="edit" className="w-3.5 h-3.5" sw={2}/>수정</button>
                  <button onClick={()=>{
                    if(!savedDraft.trim()){ alert('내용을 입력하세요.'); return; }
                    const id = ++savedIdRef.current;
                    setSavedItems(list=>[{id, t:savedTitle.trim()||'제목없음', m:savedDraft, type:effBoxType}, ...list]);
                    setSavedSel(id);
                    alert('저장 문자가 추가되었습니다.');
                  }} className="h-9 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition inline-flex items-center justify-center gap-1.5"><Icon name="plus" className="w-3.5 h-3.5" sw={2.6}/>추가</button>
                </div>
                <button onClick={()=>{ if(!savedDraft.trim()){alert('내용을 입력하세요.');return;} setMsg(savedDraft.slice(0,1000)); setTitle(savedTitle.trim()); window.scrollTo({top:0,behavior:'smooth'}); }} className="mt-2 w-full h-9 rounded-lg border border-[#3366FF] text-[12.5px] font-bold text-[#3366FF] hover:bg-[#EFF6FF] transition inline-flex items-center justify-center gap-1.5"><Icon name="paperplane" className="w-3.5 h-3.5" sw={2}/>작성창에 넣기</button>
              </div>

              {/* 오른쪽 — 저장 목록 */}
              <div className="flex-1 min-w-0">
                {cards.length===0 ? <div className="py-16 text-center text-slate-400 text-[12.5px]">{tl} 저장 문자가 없습니다. 왼쪽에서 내용을 입력하고 [추가]를 눌러보세요.</div> : (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {cards.map((t)=>{
                      const on = savedSel===t.id;
                      return (
                        <div key={t.id} onClick={()=>{ setSavedSel(t.id); setSavedDraft(t.m); setSavedTitle(t.t==='제목없음'?'':t.t); }} className={`text-left rounded-[20px] border bg-white transition overflow-hidden flex flex-col cursor-pointer ${on?'border-[#3366FF] ring-1 ring-[#3366FF]/30 shadow-lg':'border-slate-200 hover:border-[#3366FF] hover:shadow-lg'}`}>
                          {/* 폰 상태바 */}
                          <div className="flex items-center justify-end px-3 pt-2 pb-1 bg-slate-50">
                            <span className="flex items-center gap-1 text-slate-400">
                              <span className="flex items-end gap-[1.5px] h-2.5">{[4,6,8,10].map((h,j)=>(<span key={j} className="w-[2.5px] rounded-sm bg-slate-400" style={{height:h}}/>))}</span>
                              <svg width="13" height="11" viewBox="0 0 16 13" fill="none" className="text-slate-400"><path d="M8 11.5l.01 0M2 5a9 9 0 0 1 12 0M4.5 7.5a5.5 5.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                              <span className="inline-flex items-center"><span className="w-4 h-2.5 rounded-[2px] border border-slate-400 relative"><span className="absolute inset-[1.5px] right-1.5 rounded-[1px] bg-emerald-500"/></span><span className="w-[1.5px] h-1.5 rounded-r bg-slate-400 ml-[1px]"/></span>
                            </span>
                          </div>
                          <div onClick={()=>{ setMsg(t.m.slice(0,1000)); setTitle(t.t==='제목없음'?'':t.t); window.scrollTo({top:0,behavior:'smooth'}); setSavedSel(t.id); setSavedDraft(t.m); setSavedTitle(t.t==='제목없음'?'':t.t); }} className="flex-1 cursor-pointer px-2.5 py-2.5 min-h-[150px]" title="클릭하면 위 메시지 작성창에 들어갑니다">
                            {on && <div className="mb-1.5 text-[10px] font-bold text-[#3366FF] inline-flex items-center gap-1"><Icon name="check" className="w-3 h-3" sw={2.4}/>편집 중</div>}
                            <div className="block w-full rounded-2xl bg-[#EFF3FF] px-3 py-2.5 text-left">
                              <div className="text-[13px] text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-[10] break-words">{t.m}</div>
                            </div>
                          </div>
                          <div className="border-t border-slate-100 mt-auto">
                            <div className="px-3 py-1.5 text-center text-[11.5px] font-bold text-slate-700 bg-slate-50/60 border-b border-slate-100 truncate">{t.t}</div>
                            <div className="grid grid-cols-2 divide-x divide-slate-100">
                            <button onClick={(e)=>{ e.stopPropagation(); setMsg(t.m.slice(0,1000)); setTitle(t.t==='제목없음'?'':t.t); window.scrollTo({top:0,behavior:'smooth'}); }} className="h-9 text-[12px] font-bold text-[#3366FF] hover:bg-[#EFF6FF] inline-flex items-center justify-center gap-1 transition"><Icon name="paperplane" className="w-3.5 h-3.5" sw={2}/>전송</button>
                            <button onClick={(e)=>{ e.stopPropagation(); if(confirm('이 저장 문자를 삭제할까요?')){ setSavedItems(list=>list.filter(x=>x.id!==t.id)); if(savedSel===t.id){ setSavedSel(null); setSavedDraft(''); setSavedTitle(''); } } }} className="h-9 text-[12px] font-bold text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center gap-1 transition"><Icon name="closex" className="w-3 h-3" sw={2.4}/>삭제</button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* ── 보낸문자 ── */}
        {boxTab==='sent' && (() => {
          const cards = sentItems.filter(r => (r.type||'SMS')===effBoxType && (!boxQ || r.m.includes(boxQ)));
          const tl = effBoxType==='SMS'?'단문':effBoxType==='LMS'?'장문':'멀티';
          return (
            <div className="p-4">
              {cards.length===0 ? <div className="py-16 text-center text-slate-400 text-[12.5px]">{tl} 보낸 문자가 없습니다.</div> : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                  {cards.map((r)=>(
                    <div key={r.id} className="text-left rounded-[20px] border border-slate-200 bg-white hover:border-[#3366FF] hover:shadow-lg transition overflow-hidden flex flex-col">
                      {/* 폰 상태바 */}
                      <div className="flex items-center justify-end px-3 pt-2 pb-1 bg-slate-50">
                        <span className="flex items-center gap-1 text-slate-400">
                          <span className="flex items-end gap-[1.5px] h-2.5">{[4,6,8,10].map((h,j)=>(<span key={j} className="w-[2.5px] rounded-sm bg-slate-400" style={{height:h}}/>))}</span>
                          <svg width="13" height="11" viewBox="0 0 16 13" fill="none" className="text-slate-400"><path d="M8 11.5l.01 0M2 5a9 9 0 0 1 12 0M4.5 7.5a5.5 5.5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                          <span className="inline-flex items-center"><span className="w-4 h-2.5 rounded-[2px] border border-slate-400 relative"><span className="absolute inset-[1.5px] right-1.5 rounded-[1px] bg-emerald-500"/></span><span className="w-[1.5px] h-1.5 rounded-r bg-slate-400 ml-[1px]"/></span>
                        </span>
                      </div>
                      <div onClick={()=>{ setMsg(r.m.slice(0,1000)); window.scrollTo({top:0,behavior:'smooth'}); }} className="flex-1 cursor-pointer px-2.5 py-2.5 min-h-[150px]" title="클릭하면 위 메시지 작성창에 들어갑니다">
                        <div className="block w-full rounded-2xl bg-[#EFF3FF] px-3 py-2.5 text-left">
                          <div className="text-[13px] text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-[10] break-words">{r.m}</div>
                        </div>
                      </div>
                      <div className="border-t border-slate-100 mt-auto">
                        <div className="px-3 py-1.5 text-center text-[10.5px] text-slate-400 num bg-slate-50/60 border-b border-slate-100">{r.n}명 발송</div>
                        <div className="grid grid-cols-3 divide-x divide-slate-100">
                          <button onClick={()=>{ setMsg(r.m.slice(0,1000)); window.scrollTo({top:0,behavior:'smooth'}); }} className="h-9 text-[12px] font-bold text-[#3366FF] hover:bg-[#EFF6FF] inline-flex items-center justify-center gap-1 transition"><Icon name="paperplane" className="w-3.5 h-3.5" sw={2}/>전송</button>
                          <button onClick={()=>{ const id=++savedIdRef.current; setSavedItems(list=>[{id, t:'제목없음', m:r.m, type:effBoxType}, ...list]); alert('저장문자함에 저장되었습니다.'); }} className="h-9 text-[12px] font-bold text-slate-600 hover:bg-slate-100 inline-flex items-center justify-center gap-1 transition"><Icon name="save" className="w-3.5 h-3.5" sw={2}/>저장</button>
                          <button onClick={()=>{ if(confirm('이 보낸 문자를 목록에서 삭제할까요?')){ setSentItems(list=>list.filter(x=>x.id!==r.id)); } }} className="h-9 text-[12px] font-bold text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center gap-1 transition"><Icon name="closex" className="w-3 h-3" sw={2.4}/>삭제</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </section>

      {editing && (
        <MmsTextEditor
          src={editing.src}
          onCancel={()=>setEditing(null)}
          onApply={(newUrl)=>{
            if(editing.kind==='attach'){
              setAttachments(attachments.map((a,j)=> j===editing.idx ? {...a, url:newUrl} : a));
            } else {
              // 문자함 카드 이미지 편집 → 완성 이미지를 첨부 + 본문/제목 채우기
              if(editing.body!=null) setMsg(editing.body.slice(0,1000));
              if(editing.title!=null) setTitle(editing.title);
              setAttachments([{url:newUrl, name:editing.name||'image.png'}]);
              window.scrollTo({top:0,behavior:'smooth'});
            }
            setEditing(null);
          }}
        />
      )}
      </div>
    </>
  );
};
window.SendForm = SendForm;

const Frame16 = () => (
  <FrameShell title="16 비즈문자 시안 16 · 일반문자 발송">
    <DashboardLayout active="send" activeChild="일반 문자" crumbs={['홈','문자 발송','일반 문자']} title="일반 문자" sub="고객에게 일반 단문/장문 메시지를 쉽고 빠르게 전송하세요." promo={false}>
      <SendForm/>
    </DashboardLayout>
  </FrameShell>
);
const Frame17 = () => (
  <FrameShell title="17 비즈문자 시안 17 · 광고 문자 발송">
    <DashboardLayout active="send" activeChild="광고 문자" crumbs={['홈','문자 발송','광고 문자']} title="광고 문자" sub="LMS 광고 메시지를 효과적으로 발송하세요. (수신거부 안내 자동 포함)" promo={false}>
      <SendForm adMode/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 18 — 주소록 관리 ── */
/* 주소록 관리 — 공용 데이터 + 툴바 버튼 */
const ADDR_GROUPS = [['전체',4827,true],['VIP 고객',324],['신규 고객',186],['일반 회원',2901],['휴면 회원',843],['이벤트 참여',573]];
const ADDR_ROWS = [
  ['김민수','010-1234-5678','VIP 고객','2026-04-10'],
  ['이서연','010-2345-6789','신규 고객','2026-04-09'],
  ['박지훈','010-3456-7890','일반 회원','2026-04-08'],
  ['최예린','010-4567-8901','VIP 고객','2026-04-07'],
  ['정승호','010-5678-9012','이벤트 참여','2026-04-05'],
  ['한가영','010-6789-0123','일반 회원','2026-04-03'],
  ['김민수','010-1234-5678','VIP 고객','2026-04-02'],
];
const AddrBtn = ({icon, children, onClick, tone='default', sw=2}) => {
  const tones = {
    default: 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300',
    danger:  'border-red-200 text-red-600 hover:bg-red-50',
    ghost:   'border-transparent text-slate-600 hover:bg-slate-100',
  };
  return (
    <button onClick={onClick} className={`h-9 px-3 rounded-md border text-[12px] font-semibold inline-flex items-center gap-1.5 transition ${tones[tone]}`}>
      {icon && <Icon name={icon} className="w-3.5 h-3.5" sw={sw}/>}{children}
    </button>
  );
};

const AddField = ({label, req, ...rest}) => (
  <div>
    <label className="block text-[12px] font-semibold text-slate-700 mb-1">{label}{req && <span className="text-red-500"> *</span>}</label>
    <input {...rest} className="w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/>
  </div>
);

const Frame18 = () => {
  const { goto } = useNav();
  const [groups, setGroups] = React.useState(ADDR_GROUPS);
  const [rows, setRows] = React.useState(ADDR_ROWS);
  const [sel, setSel] = React.useState(()=>new Set());
  const [menu, setMenu] = React.useState(null); // 'move' | 'copy' | null
  const [showGroupAdd, setShowGroupAdd] = React.useState(false);
  const [newGroupName, setNewGroupName] = React.useState('');
  const [showAdd, setShowAdd] = React.useState(false);
  const [editIdx, setEditIdx] = React.useState(null); // null = 추가 모드, 숫자 = 수정 대상 index
  const [query, setQuery] = React.useState('');
  const [activeGroup, setActiveGroup] = React.useState('전체');
  const [addForm, setAddForm] = React.useState({phone:'',name:'',fax:'',email:'',memo:'',group:'',newGroup:''});
  const setF = (k,v) => setAddForm(f=>({...f,[k]:v}));

  const q = query.trim().toLowerCase();
  const visible = rows.map((r,i)=>({r,i})).filter(({r}) => {
    if (activeGroup !== '전체' && r[2] !== activeGroup) return false;
    if (!q) return true;
    const phoneDigits = r[1].replace(/[^0-9]/g,'');
    const qDigits = q.replace(/[^0-9]/g,'');
    return r[0].toLowerCase().includes(q) || (qDigits && phoneDigits.includes(qDigits)) || r[2].toLowerCase().includes(q);
  });
  const total = visible.length;
  const allSel = total > 0 && visible.every(({i}) => sel.has(i));
  const toggle = (i) => setSel(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const toggleAll = () => setSel(s => { const all = visible.every(({i})=>s.has(i)); const n = new Set(s); visible.forEach(({i}) => all ? n.delete(i) : n.add(i)); return n; });
  const guard = () => { if (sel.size === 0) { alert('선택된 연락처가 없습니다. 항목을 먼저 선택해 주세요.'); return false; } return true; };
  const send = (frame) => { if (!guard()) return; goto(frame); };
  const toGroup = (verb, g) => { alert(`선택한 ${sel.size}명을 "${g}" 그룹으로 ${verb}했습니다.`); setMenu(null); setSel(new Set()); };
  const exportCsv = () => {
    const data = [['이름','전화번호','그룹','등록일'], ...rows];
    const csv = '\uFEFF' + data.map(r=>r.join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = '주소록.csv'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  };
  const dedupe = () => {
    const seen = new Set(); const out = []; let removed = 0;
    rows.forEach(r => { if (seen.has(r[1])) removed++; else { seen.add(r[1]); out.push(r); } });
    if (removed === 0) { alert('중복된 번호가 없습니다.'); return; }
    setRows(out); setSel(new Set());
    alert(`중복 번호 ${removed}건을 제거했습니다.`);
  };
  const delRow = (i) => { if (!confirm(`${rows[i][0]} 님의 주소를 삭제하시겠습니까?`)) return; setRows(r=>r.filter((_,idx)=>idx!==i)); setSel(new Set()); };
  const addGroup = () => {
    const n = newGroupName.trim();
    if (!n) { alert('그룹명을 입력해 주세요.'); return; }
    setGroups(gs => [...gs, [n, 0]]);
    setNewGroupName(''); setShowGroupAdd(false);
  };
  const clearForm = () => setAddForm({phone:'',name:'',fax:'',email:'',memo:'',group:'',newGroup:''});
  const openAdd = () => { setEditIdx(null); clearForm(); setShowAdd(true); };
  const openEdit = (i) => { const r = rows[i]; setEditIdx(i); setAddForm({phone:r[1], name:r[0], fax:'', email:'', memo:'', group:r[2], newGroup:''}); setShowAdd(true); };
  const closePanel = () => { clearForm(); setEditIdx(null); setShowAdd(false); };
  const saveContact = () => {
    if (!addForm.phone.trim()) { alert('핸드폰 번호를 입력해 주세요.'); return; }
    if (!addForm.name.trim())  { alert('이름을 입력해 주세요.'); return; }
    const g = addForm.newGroup.trim() || addForm.group || '일반 회원';
    if (addForm.newGroup.trim() && !groups.some(gr=>gr[0]===addForm.newGroup.trim())) setGroups(gs=>[...gs,[addForm.newGroup.trim(),1]]);
    if (editIdx === null) {
      const today = new Date().toISOString().slice(0,10);
      setRows(r => [[addForm.name.trim(), addForm.phone.trim(), g, today], ...r]);
      alert(`"${addForm.name.trim()}" 연락처가 추가되었습니다.`);
      clearForm();
    } else {
      setRows(r => r.map((row,idx) => idx === editIdx ? [addForm.name.trim(), addForm.phone.trim(), g, row[3]] : row));
      alert(`"${addForm.name.trim()}" 연락처가 수정되었습니다.`);
      closePanel();
    }
  };
  const checkPhone = () => {
    const p = addForm.phone.replace(/[^0-9]/g,'');
    if (/^01[016789][0-9]{7,8}$/.test(p)) alert(`${addForm.phone} — 전송 가능한 번호입니다. ✓`);
    else alert('전송할 수 없는 번호 형식입니다. 휴대폰 번호를 확인해 주세요.');
  };

  return (
  <FrameShell title="18 비즈문자 시안 18 · 주소록 관리">
    <DashboardLayout active="addr" activeChild="주소록 관리" crumbs={['홈','주소록','주소록 관리']} title="주소록 관리" sub="고객 정보를 체계적으로 관리하세요." promo={false}>
      {/* 이용안내 — 주소록 관리 안내 (전체 연락처 위) */}
      <details className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden group" open>
        <summary className="px-5 py-3 bg-slate-50 flex items-center justify-between gap-2 cursor-pointer list-none select-none">
          <div className="flex items-center gap-2">
            <Icon name="info" className="w-4 h-4 text-[#3366FF]"/>
            <span className="text-[14px] font-bold text-slate-900">이용안내</span>
          </div>
          <Icon name="chevD" className="w-4 h-4 text-slate-500 transition group-open:rotate-180" sw={2}/>
        </summary>
        <div className="p-5 space-y-2.5 text-[12.5px] text-slate-700 leading-relaxed border-t border-slate-200">
          <div className="flex gap-2"><GuideDot/><span>이름에 마우스를 올려 놓으면 메모가 표시되며, 핸드폰에 마우스를 올려 놓으면 그룹명이 표시됩니다.</span></div>
          <div className="flex gap-2"><GuideDot/><span>주소록등록에 어려움이 있으실 경우 대행해 드립니다. <button onClick={()=>goto(42)} className="ml-1 inline-flex items-center gap-1 h-6 px-2.5 rounded-md bg-white border border-[#3366FF] text-[#3366FF] text-[11.5px] font-bold hover:bg-[#EFF6FF] transition align-middle"><Icon name="users" className="w-3 h-3" sw={2}/>주소록 등록대행</button></span></div>
          <div className="flex gap-2"><GuideDot/><span>080 ARS수신거부로 등록된 수신거부번호는 수정 및 삭제가 되지 않습니다.</span></div>
        </div>
      </details>
      <div className="mt-5 grid grid-cols-4 gap-3 mb-5">
        {[['전체 연락처','4,827'],['그룹','12'],['최근 추가','38'],['이번 달 발송','45,820']].map(([l,v])=>(
          <div key={l} className="px-4 py-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2">
            <span className="text-[12px] text-slate-500 whitespace-nowrap">{l}</span>
            <span className="text-[17px] font-bold num text-slate-900">{v}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-5 items-start">
        {/* ── 그룹 사이드바 ── */}
        <div className="col-span-1 p-5 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between mb-3"><div className="text-[14px] font-bold text-slate-800">그룹</div></div>
          <ul className="space-y-1">
            {groups.map(([l,c])=>(
              <li key={l} onClick={()=>setActiveGroup(l)} className={`flex items-center justify-between px-3 h-9 rounded-md text-[12.5px] cursor-pointer ${activeGroup===l?'bg-[#EFF6FF] text-[#3366FF] font-bold':'text-slate-700 hover:bg-slate-50'}`}><span>{l}</span><span className={`text-[11px] num ${activeGroup===l?'text-[#3366FF]':'text-slate-400'}`}>{c}</span></li>
            ))}
          </ul>

          {/* 그룹 추가 — 하단 인라인 입력 */}
          {showGroupAdd && (
            <div className="mt-3 p-3 rounded-lg border border-[#BFD4FF] bg-[#F5F9FF]">
              <label className="block text-[11px] font-bold text-slate-500 mb-1.5">새 그룹명</label>
              <input autoFocus value={newGroupName} onChange={e=>setNewGroupName(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')addGroup();}} placeholder="그룹명을 입력하세요" className="w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/>
              <div className="flex gap-2 mt-2">
                <button onClick={addGroup} className="flex-1 h-8 rounded-md bg-[#3366FF] text-white text-[12px] font-bold hover:bg-[#2855dd] transition">추가</button>
                <button onClick={()=>{setShowGroupAdd(false); setNewGroupName('');}} className="flex-1 h-8 rounded-md border border-slate-200 text-slate-600 text-[12px] font-bold hover:bg-slate-50 transition">취소</button>
              </div>
            </div>
          )}

          {/* 그룹 추가 + POS 연동 — 나란히 */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={()=>setShowGroupAdd(s=>!s)} className={`h-9 rounded-md border border-dashed text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition ${showGroupAdd?'border-[#3366FF] text-[#3366FF] bg-[#EFF6FF]':'border-slate-300 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}><Icon name="plus" className="w-3.5 h-3.5" sw={2.4}/>그룹 추가</button>
            <button onClick={()=>goto(36)} className="h-9 rounded-md border border-slate-300 text-[12px] font-semibold text-slate-600 inline-flex items-center justify-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition"><Icon name="link" className="w-3.5 h-3.5" sw={2}/>POS 연동</button>
          </div>
        </div>

        {/* ── 연락처 테이블 패널 ── */}
        <div className={`${showAdd?'col-span-2':'col-span-3'} rounded-xl border border-slate-200 bg-white overflow-hidden`}>
          {/* 검색 + 주요 액션 */}
          <div className="p-4 border-b border-slate-100 flex items-center gap-2.5 flex-wrap">
            <div className="relative flex-1 min-w-[180px]"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="이름·전화번호 검색" className="w-full h-10 pl-9 pr-8 rounded-md border border-slate-200 text-[13px]"/><Icon name="search" className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400"/>{query && <button onClick={()=>setQuery('')} className="absolute right-2.5 top-2.5 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5"/></button>}</div>
            <AddrBtn icon="upload" onClick={()=>goto(28)}>엑셀 업로드</AddrBtn>
            <AddrBtn icon="download" onClick={exportCsv}>내보내기</AddrBtn>
            <button onClick={openAdd} className={`h-10 px-3.5 rounded-md text-[12px] font-bold inline-flex items-center gap-1.5 transition ${showAdd&&editIdx===null?'bg-[#2855dd] text-white':'bg-[#3366FF] text-white hover:bg-[#2855dd]'}`}><Icon name="plus" className="w-3.5 h-3.5" sw={2.4}/>새 주소 추가</button>
          </div>

          {/* 관리 도구 모음 */}
          <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-slate-400 pr-1">주소록 도구</span>
            <AddrBtn icon="minus" onClick={dedupe}>중복번호 제거</AddrBtn>
            <AddrBtn icon="banOctagon" onClick={()=>alert('수신거부 번호를 직접 등록합니다.')}>수신거부 등록</AddrBtn>
            <AddrBtn icon="trash" onClick={()=>alert('수신거부 번호 휴지통 — 수신거부 처리된 번호를 확인·복원할 수 있습니다.')}>수신거부 번호 휴지통</AddrBtn>
          </div>

          {/* 선택 액션 바 */}
          {sel.size > 0 && (
            <div className="px-4 py-2.5 border-b border-[#BFD4FF] bg-[#EFF6FF] flex items-center gap-2 flex-wrap relative">
              <span className="text-[12px] font-bold text-[#3366FF] pr-1 inline-flex items-center gap-1.5"><Icon name="check" className="w-3.5 h-3.5" sw={2.5}/>{sel.size}명 선택됨</span>
              <span className="w-px h-5 bg-[#BFD4FF]"></span>
              <button onClick={()=>send(16)} className="h-9 px-3 rounded-md bg-[#3366FF] text-white text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="chatBubble" className="w-3.5 h-3.5"/>일반문자 전송</button>
              <button onClick={()=>send(17)} style={{backgroundColor:'#7C3AED'}} className="h-9 px-3 rounded-md text-white text-[12px] font-bold inline-flex items-center gap-1.5 hover:opacity-90 transition"><Icon name="paperplane" className="w-3.5 h-3.5"/>광고 문자 전송</button>
              <span className="w-px h-5 bg-[#BFD4FF]"></span>
              <div className="relative">
                <AddrBtn icon="arrow" onClick={()=>setMenu(menu==='move'?null:'move')}>그룹으로 이동</AddrBtn>
                {menu==='move' && (
                  <div className="absolute z-20 top-10 left-0 w-40 rounded-lg border border-slate-200 bg-white shadow-lg py-1">
                    {groups.slice(1).map(([g])=><button key={g} onClick={()=>toGroup('이동',g)} className="w-full text-left px-3 py-2 text-[12px] text-slate-700 hover:bg-slate-50">{g}</button>)}
                  </div>
                )}
              </div>
              <div className="relative">
                <AddrBtn icon="file" onClick={()=>setMenu(menu==='copy'?null:'copy')}>그룹으로 복사</AddrBtn>
                {menu==='copy' && (
                  <div className="absolute z-20 top-10 left-0 w-40 rounded-lg border border-slate-200 bg-white shadow-lg py-1">
                    {groups.slice(1).map(([g])=><button key={g} onClick={()=>toGroup('복사',g)} className="w-full text-left px-3 py-2 text-[12px] text-slate-700 hover:bg-slate-50">{g}</button>)}
                  </div>
                )}
              </div>
              <span className="w-px h-5 bg-[#BFD4FF]"></span>
              <AddrBtn icon="banOctagon" onClick={()=>{ if(!guard())return; alert(`선택한 ${sel.size}명을 수신거부로 등록했습니다.`); setSel(new Set()); }}>수신거부 등록</AddrBtn>
              <AddrBtn icon="trash" tone="danger" onClick={()=>{ if(!guard())return; if(confirm(`선택한 ${sel.size}명의 주소를 삭제하시겠습니까?`)){ setRows(r=>r.filter((_,idx)=>!sel.has(idx))); setSel(new Set()); } }}>주소삭제</AddrBtn>
            </div>
          )}

          <table className="w-full text-[13px]">
            <thead className="bg-slate-50 text-slate-500 text-[12px]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold w-10"><input type="checkbox" checked={allSel} onChange={toggleAll} className="w-4 h-4 accent-[#3366FF] align-middle"/></th>
                {['이름','전화번호','그룹','등록일','작업'].map((h)=><th key={h} className="text-left px-4 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.map(({r,i})=>(
                <tr key={i} className={`border-t border-slate-100 ${sel.has(i)?'bg-[#F5F9FF]':''}`}>
                  <td className="px-4 py-3"><input type="checkbox" checked={sel.has(i)} onChange={()=>toggle(i)} className="w-4 h-4 accent-[#3366FF] align-middle"/></td>
                  <td className="px-4 py-3 font-semibold text-slate-800">{r[0]}</td>
                  <td className="px-4 py-3 num text-slate-700">{r[1]}</td>
                  <td className="px-4 py-3"><Pill tone="blue">{r[2]}</Pill></td>
                  <td className="px-4 py-3 num text-slate-500">{r[3]}</td>
                  <td className="px-4 py-3"><div className="flex gap-1"><button onClick={()=>openEdit(i)} title="수정" className={`w-7 h-7 grid place-items-center rounded ${editIdx===i?'bg-[#EFF6FF] text-[#3366FF]':'hover:bg-slate-100 text-slate-500'}`}><Icon name="edit" className="w-3.5 h-3.5"/></button><button onClick={()=>delRow(i)} title="삭제" className="w-7 h-7 grid place-items-center rounded hover:bg-slate-100 text-red-500"><Icon name="trash" className="w-3.5 h-3.5"/></button></div></td>
                </tr>
              ))}
              {visible.length===0 && (
                <tr className="border-t border-slate-100"><td colSpan={6} className="px-4 py-12 text-center text-[13px] text-slate-400">'{query}' 검색 결과가 없습니다.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── 새 주소 추가 패널 (3분할) ── */}
        {showAdd && (
          <div className="col-span-1 rounded-xl border border-slate-200 bg-white overflow-hidden self-start">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
              <h3 className="text-[14px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name={editIdx===null?'plus':'edit'} className="w-4 h-4 text-[#3366FF]" sw={2.2}/>{editIdx===null?'주소 추가':'주소 수정'}</h3>
              <button onClick={closePanel} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4"/></button>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-[12px] font-semibold text-slate-700 mb-1">핸드폰 <span className="text-red-500">*</span></label>
                <div className="flex gap-2">
                  <input value={addForm.phone} onChange={e=>setF('phone',e.target.value)} placeholder="010-0000-0000" className="flex-1 h-9 px-3 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/>
                  <button onClick={checkPhone} className="shrink-0 h-9 px-2.5 rounded-md border border-[#3366FF] text-[#3366FF] text-[11.5px] font-bold hover:bg-[#EFF6FF] transition whitespace-nowrap">전송가능번호 확인</button>
                </div>
              </div>
              <AddField label="이름" req value={addForm.name} onChange={e=>setF('name',e.target.value)} placeholder="이름 입력"/>
              <AddField label="팩스번호" value={addForm.fax} onChange={e=>setF('fax',e.target.value)} placeholder="팩스번호 입력"/>
              <AddField label="이메일" value={addForm.email} onChange={e=>setF('email',e.target.value)} placeholder="example@email.com"/>
              <div>
                <label className="block text-[12px] font-semibold text-slate-700 mb-1">메모</label>
                <textarea rows={3} value={addForm.memo} onChange={e=>setF('memo',e.target.value)} placeholder="메모 입력" className="w-full p-2.5 rounded-md border border-slate-200 text-[12.5px] resize-none focus:border-[#3366FF] outline-none"/>
              </div>

              {editIdx===null && (
                <div className="flex gap-2">
                  <label className="flex-1 h-9 rounded-md border border-slate-200 text-[12px] font-semibold text-slate-700 inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[#3366FF] hover:text-[#3366FF] transition">
                    <Icon name="upload" className="w-3.5 h-3.5" sw={2}/>엑셀 불러오기
                    <input type="file" className="hidden" accept=".xls,.xlsx,.csv" onChange={e=>{ if(e.target.files[0]) alert(`"${e.target.files[0].name}" 파일을 불러왔습니다.`); }}/>
                  </label>
                  <button onClick={clearForm} className="flex-1 h-9 rounded-md border border-red-200 text-red-600 text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-red-50 transition"><Icon name="trash" className="w-3.5 h-3.5" sw={2}/>전체 삭제</button>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1">그룹 선택</label>
                  <select value={addForm.group} onChange={e=>setF('group',e.target.value)} className="w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] bg-white focus:border-[#3366FF] outline-none">
                    <option value="">그룹을 선택하세요</option>
                    {groups.slice(1).map(([g])=><option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-700 mb-1">또는 새 그룹명 입력</label>
                  <input value={addForm.newGroup} onChange={e=>setF('newGroup',e.target.value)} placeholder="새 그룹명 입력" className="w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button onClick={saveContact} className="flex-1 h-10 rounded-md bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd] transition">{editIdx===null?'추가':'저장'}</button>
                <button onClick={closePanel} className="flex-1 h-10 rounded-md border border-slate-200 text-slate-700 text-[13px] font-bold hover:bg-slate-50 transition">취소</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

/* ── Frame 19 — 사용내역 ── */
const Frame19 = () => {
  const mr = useMonthRange(1);
  // 건별 사용/충전 내역 생성
  const USES = [['일반문자 발송',15,17],['광고 문자 발송',18,8],['카카오 알림톡 발송',9,12]];
  const ALL = [];
  ALL_YM.forEach((ym,i)=>{
    USES.forEach(([nm,unit,seed],j)=>{
      const cnt = 200 + ((i*seed + j*431 + 137)%1700);
      ALL.push({ ym, label: ymLabel(ym), day: ym+'-'+String(6+((i+j*5)%20)).padStart(2,'0'), kind:nm, count:cnt, amount:-(cnt*unit) });
    });
    const chg = 30000 + ((i*7+3)%7)*10000;
    ALL.push({ ym, label: ymLabel(ym), day: ym+'-03', kind:'요금 충전', count:null, amount:chg });
  });
  const IN = ALL.filter(r=>mr.inRange(r.ym));
  const MMAP = {};
  IN.forEach(r=>{ const m = MMAP[r.ym] || (MMAP[r.ym]={ym:r.ym, label:r.label, use:0, chg:0, usage:0, net:0}); if(r.count!=null) m.use+=r.count; if(r.amount>0) m.chg+=r.amount; else m.usage+=Math.abs(r.amount); m.net+=r.amount; });
  const ROWS = Object.values(MMAP).sort((a,b)=> a.ym<b.ym?1:-1);

  return (
  <FrameShell title="19 비즈문자 시안 19 · 사용내역">
    <DashboardLayout active="pay" activeChild="사용내역" crumbs={['홈','요금충전','사용내역']} title="사용내역" sub="발생월별 충전·사용 내역을 월별로 확인하세요." promo={false}>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
        <div className="space-y-3">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-[#3366FF] to-[#1A2F6F] text-white relative overflow-hidden">
            <div className="absolute top-5 right-5 opacity-30"><Icon name="receipt" className="w-11 h-11"/></div>
            <div className="text-[12.5px] text-blue-100/80">현재 잔액</div>
            <div className="mt-1.5 text-[34px] font-black num tracking-tight">128,500원</div>
            <div className="mt-1 text-[12px] text-blue-100/70">약 8,567건 발송 가능</div>
          </div>
          <MonthRangeBar mr={mr} count={ROWS.length} unit="개월"/>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
                <tr>{['발생월','사용량','충전·사용 내역','순증감'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r,i)=>(
                  <tr key={i} className="border-t border-slate-100">
                    <td className="px-4 py-3 num font-semibold text-slate-800 whitespace-nowrap">{r.label}</td>
                    <td className="px-4 py-3 num text-slate-700">{r.use.toLocaleString()}건</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">충전 <span className="num text-[#3366FF] font-semibold">+{r.chg.toLocaleString()}원</span><span className="text-slate-300 mx-1.5">|</span>사용 <span className="num text-red-500 font-semibold">-{r.usage.toLocaleString()}원</span></td>
                    <td className={"px-4 py-3 num font-bold "+(r.net<0?'text-red-500':'text-[#3366FF]')}>{r.net<0?'-':'+'}{Math.abs(r.net).toLocaleString()}원</td>
                  </tr>
                ))}
                {ROWS.length===0 && <tr className="border-t border-slate-100"><td colSpan={4} className="px-4 py-10 text-center text-[12.5px] text-slate-400">선택한 기간에 해당하는 내역이 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
        <PaySidebar guide={[
          <>발생월별 <strong className="text-slate-900">충전·사용 합계</strong>를 월 단위로 확인하실 수 있습니다.</>,
          <>확인을 원하시는 <strong className="text-slate-900">기간(월)</strong>을 선택하여 조회하세요.</>,
          <><strong className="text-slate-900">1·3·6·12개월</strong> 버튼으로 빠르게 기간을 조회할 수 있습니다.</>,
          <><strong className="text-red-500">붉은색</strong>은 사용(차감), <strong className="text-[#3366FF]">파란색</strong>은 충전 금액입니다.</>,
          <>문의: 고객센터 <strong className="text-[#3366FF]">1599-8898</strong></>,
        ]}/>
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

/* 공용 사이드바: 이용안내(* 표시) + 고객센터 */
const PaySidebar = ({guide=[]}) => (
  <div className="space-y-3">
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
        <Icon name="info" className="w-4 h-4 text-[#3366FF]"/><span className="text-[14px] font-bold text-slate-900">이용안내</span>
      </div>
      <div className="p-3.5 space-y-2">
        {guide.map((g,i)=>(
          <div key={i} className="flex gap-2 text-[12px] text-slate-700 leading-relaxed">
            <GuideDot/><span>{g}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-[13px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name="headset" className="w-4 h-4 text-[#3366FF]" sw={2}/>고객센터</div>
      <div className="text-[20px] font-black text-[#3366FF] num leading-tight mt-1.5 whitespace-nowrap">1599-8898</div>
      <div className="text-[11.5px] text-slate-500 mt-1">평일 09:00 ~ 18:00 · 주말·공휴일 휴무</div>
      <button onClick={()=>alert('채팅 상담을 시작합니다.')} className="mt-3 w-full h-9 rounded-lg border border-slate-200 text-[12.5px] font-semibold text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF] transition inline-flex items-center justify-center gap-1.5"><Icon name="chatBubble" className="w-3.5 h-3.5" sw={2}/>채팅 상담</button>
    </div>
  </div>
);
window.PaySidebar = PaySidebar;

/* ── Frame 20 — 세금계산서 ── */
/* 발행 안내 — 세금계산서/현금영수증 반쪽 카드(하나의 이미지, 좌우 살짝 구별) */
const IssueHalf = ({tint, ribbon, title, icon, lead, sub}) => (
  <div className="relative rounded-2xl border border-slate-200 overflow-hidden flex flex-col" style={{background:tint}}>
    {/* 리본 북마크 */}
    <div className="absolute top-0 left-7 z-10">
      <div className="w-[50px] h-[60px] flex items-start justify-center pt-2" style={{background:ribbon, clipPath:'polygon(0 0,100% 0,100% 100%,50% 74%,0 100%)'}}>
        <span className="text-white text-[9px] tracking-[2px] leading-none">★★★</span>
      </div>
    </div>
    <div className="pl-[86px] pr-5 pt-7 pb-5">
      <h3 className="text-[22px] md:text-[24px] font-black text-slate-800 tracking-[-0.4px]">{title}</h3>
    </div>
    <div className="h-px bg-slate-200/70"></div>
    <div className="px-8 py-12 flex-1 flex items-center gap-6">
      <Icon name={icon} className="w-16 h-16 text-slate-400 shrink-0" sw={1.3}/>
      <div className="min-w-0">
        <p className="text-[19px] md:text-[20px] font-extrabold text-[#3366FF] leading-[1.5] break-keep">{lead}</p>
        <p className="mt-3 text-[13.5px] text-slate-500 leading-[1.75] break-keep">{sub}</p>
      </div>
    </div>
  </div>
);
/* 입금확인증 · 입금대기 안내 패널 */
const InfoPanel = ({icon, title, lines}) => (
  <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
    <div className="px-6 py-6 flex items-start gap-5">
      <div className="w-16 h-16 grid place-items-center rounded-2xl bg-[#EFF3FF] text-[#3366FF] shrink-0"><Icon name={icon} className="w-8 h-8" sw={1.5}/></div>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-[17px] font-black text-slate-800 mb-3">{title}</h3>
        <ul className="space-y-2">
          {lines.map((l,i)=>(<li key={i} className="flex gap-2 text-[13px] text-slate-600 leading-[1.7] break-keep"><GuideDot/><span>{l}</span></li>))}
        </ul>
      </div>
    </div>
  </div>
);

const Frame20 = () => {
  const { goto } = useNav();
  const [tab, setTab] = React.useState('issue');
  const TABS = [
    { k:'issue',   l:'계산서 발행 안내' },
    { k:'confirm', l:'입금확인증' },
    { k:'wait',    l:'입금대기' },
  ];
  const GUIDES = {
    issue: [
      <>세금계산서는 담당자 확인 후 <strong className="text-slate-900">익일 일괄 발행</strong>됩니다.</>,
      <>현금영수증은 등록 휴대폰번호로 <strong className="text-slate-900">3영업일 이내</strong> 발행됩니다.</>,
      <>이메일·휴대폰번호는 <strong className="text-slate-900">[정보수정]</strong>에서 변경할 수 있습니다.</>,
      <>문의: 고객센터 <strong className="text-[#3366FF]">1599-8898</strong></>,
    ],
    confirm: [
      <>포인트결제를 제외한 <strong className="text-slate-900">모든 결제</strong>에 대해 발급 가능합니다.</>,
      <>발행 시 <strong className="text-slate-900">도장이미지</strong>가 함께 출력됩니다.</>,
      <>인쇄 시 브라우저 옵션의 <strong className="text-slate-900">배경 그래픽</strong>을 체크하세요.</>,
      <>문의: 고객센터 <strong className="text-[#3366FF]">1599-8898</strong></>,
    ],
    wait: [
      <>무통장입금·가상계좌 <strong className="text-slate-900">입금 대기</strong> 내역을 확인합니다.</>,
      <>입금이 확인되면 사이버머니가 <strong className="text-slate-900">자동 충전</strong>됩니다.</>,
      <>입금 기한 경과 시 주문은 <strong className="text-slate-900">자동 취소</strong>됩니다.</>,
      <>문의: 고객센터 <strong className="text-[#3366FF]">1599-8898</strong></>,
    ],
  };
  return (
  <FrameShell title="20 비즈문자 시안 20 · 계산서 안내">
    <DashboardLayout active="pay" activeChild="계산서 안내" crumbs={['홈','요금충전','계산서 안내']} title="온라인 계산서" sub="세금계산서·현금영수증·입금확인증·입금대기 발행 안내를 확인하세요." promo={false}>
      {/* 탭 바 */}
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <div className="inline-flex p-1 rounded-xl bg-slate-100">
          {TABS.map(t=>(
            <button key={t.k} onClick={()=>setTab(t.k)} className={`h-10 px-5 rounded-lg text-[13.5px] font-bold transition ${tab===t.k?'bg-white text-[#3366FF] shadow-sm':'text-slate-500 hover:text-slate-700'}`}>{t.l}</button>
          ))}
        </div>
        <button onClick={()=>goto(15)} className="ml-auto h-9 px-3.5 rounded-lg border border-slate-200 text-[12.5px] font-bold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition inline-flex items-center gap-1.5"><Icon name="book" className="w-3.5 h-3.5" sw={2}/>이용가이드 보기</button>
      </div>

      <div className="mt-4">
        {tab==='issue' && (
          <div className="grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <IssueHalf tint="#F4F5F7" ribbon="#7FA0FF" title="세금계산서 발행 안내" icon="mail"
                lead={<>담당자 확인 후 <span className="text-slate-800">익일 일괄 발행</span>됩니다.</>}
                sub={<>회원가입 시 입력한 이메일로 발행되며, [정보수정]에서 이메일을 변경할 수 있습니다.</>}/>
              <IssueHalf tint="#EEF3FE" ribbon="#2A5BE0" title="현금영수증 발행 안내" icon="receipt"
                lead={<>등록 휴대폰번호로 <span className="text-slate-800">3영업일 이내 일괄 발행</span>됩니다.</>}
                sub={<>다른 번호로 발행을 원하실 경우 고객센터(1599-8898)로 문의하세요.</>}/>
            </div>
            <PaySidebar guide={GUIDES.issue}/>
          </div>
        )}
        {tab==='confirm' && <DepositConfirmBody/>}
        {tab==='wait' && <DepositWaitBody/>}
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

/* Frame 21 — 현금영수증 */
const Frame21 = () => {
  const mr = useMonthRange(1);
  const [applied, setApplied] = React.useState([]);    // 신청 완료된 월
  const [modal, setModal]     = React.useState(null);   // 신청 대상 행
  const [kind, setKind]       = React.useState('');     // 발행구분 (필수)
  const [phone, setPhone]     = React.useState(COMPANY_INFO.phone);
  const [rrn, setRrn]         = React.useState('');     // 주민등록번호

  const ALL_ROWS = ALL_YM.map((ym,i)=>{
    const cnt = 3200 + ((i*1373+700)%6800);
    const amount = Math.round(cnt*20*1.1/10)*10;   // 발행 금액(부가세 포함)
    return { ym, label: ymLabel(ym), count: cnt, amount };
  });
  const ROWS = ALL_ROWS.filter(r=>mr.inRange(r.ym)).sort((a,b)=>ymIdx(b.ym)-ymIdx(a.ym));

  const openApply = (r)=>{ setModal(r); setKind(''); setPhone(COMPANY_INFO.phone); setRrn(''); };
  const submit = ()=>{
    if(!kind){ alert('발행구분을 반드시 선택해 주세요.'); return; }
    const lbl=modal.label, ym=modal.ym, k=kind;
    setApplied(a=>[...new Set([...a,ym])]); setModal(null);
    setTimeout(()=>alert(lbl+' 현금영수증('+k+') 신청이 정상적으로 처리되었습니다.'),80);
  };

  return (
  <FrameShell title="21 비즈문자 시안 21 · 현금영수증">
    <DashboardLayout active="pay" activeChild="현금영수증" crumbs={['홈','요금충전','현금영수증']} title="현금영수증" sub="입금이 확인된 월의 현금영수증을 신청하세요." promo={false}>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
        <div className="space-y-3">
          <MonthRangeBar mr={mr} count={ROWS.length}/>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
                <tr>{['발생월','사용량','발행금액','발행','현금영수증'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r,i)=>{ const done=applied.includes(r.ym); return (
                  <tr key={i} className="border-t border-slate-100">
                    <td className="px-4 py-3 num font-semibold text-slate-800 whitespace-nowrap">{r.label}</td>
                    <td className="px-4 py-3 num text-slate-700">{r.count.toLocaleString()}건</td>
                    <td className="px-4 py-3 num text-[#3366FF] font-bold">{r.amount.toLocaleString()}원</td>
                    <td className="px-4 py-3 whitespace-nowrap">{done?<Pill tone="green">신청완료</Pill>:<Pill tone="slate">미신청</Pill>}</td>
                    <td className="px-4 py-3">
                      {done
                        ? <button onClick={()=>goHometax('현금영수증을 출력하시겠습니까?')} className="px-2.5 h-7 rounded-md bg-[#3366FF] text-white text-[11.5px] font-bold inline-flex items-center gap-1 hover:bg-[#2855dd] transition whitespace-nowrap"><Icon name="download" className="w-3 h-3" sw={2}/>현금영수증 출력</button>
                        : <button onClick={()=>openApply(r)} className="px-2.5 h-7 rounded-md border border-slate-200 text-[11.5px] font-semibold text-slate-700 inline-flex items-center gap-1 hover:border-[#3366FF] hover:text-[#3366FF] transition whitespace-nowrap"><Icon name="receipt" className="w-3 h-3"/>현금영수증 신청</button>}
                    </td>
                  </tr>
                );})}
                {ROWS.length===0 && <tr className="border-t border-slate-100"><td colSpan={5} className="px-4 py-10 text-center text-[12.5px] text-slate-400">선택한 기간에 해당하는 내역이 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
        <PaySidebar guide={[
          <>입금이 확인되면 <strong className="text-slate-900">현금영수증</strong>을 신청하실 수 있습니다.</>,
          <>발행을 원하시는 <strong className="text-slate-900">'월'</strong>을 선택하여 조회하세요.</>,
          <>신청 시 <strong className="text-slate-900">발행구분</strong>(소득공제용/지출증빙용)을 반드시 선택하세요.</>,
          <>신청이 처리되면 <strong className="text-slate-900">현금영수증 출력</strong> 버튼으로 바뀝니다.</>,
          <>출력 버튼은 <strong className="text-[#3366FF]">국세청 홈택스</strong>로 연결됩니다.</>,
        ]}/>
      </div>

      {/* 현금영수증 신청 모달 */}
      {modal && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-6" onClick={()=>setModal(null)}>
          <div className="bg-white rounded-2xl w-[480px] max-w-full shadow-2xl overflow-hidden max-h-[88vh] flex flex-col" onClick={e=>e.stopPropagation()}>
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-[15px] font-bold text-slate-900">현금영수증 신청</span>
              <button onClick={()=>setModal(null)} className="w-7 h-7 grid place-items-center rounded-full hover:bg-slate-200 text-slate-500"><Icon name="closex" className="w-4 h-4" sw={2}/></button>
            </div>
            <div className="p-6 overflow-auto space-y-4">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <Field label="발행 대상월" value={modal.label}/>
                <Field label="발행 금액" value={modal.amount.toLocaleString()+'원'} accent/>
                <Field label="상품명" value={COMPANY_INFO.product} full/>
                <Field label="결제자명" value={COMPANY_INFO.payer}/>
                <div>
                  <div className="text-[11.5px] text-slate-500 font-semibold mb-1">주민등록번호</div>
                  <input value={rrn} onChange={e=>setRrn(e.target.value)} placeholder="000000-0000000" className="w-full h-10 px-3 rounded-lg border border-slate-200 text-[13px] num outline-none focus:border-[#3366FF]"/>
                </div>
              </div>
              <div>
                <div className="text-[12px] font-bold text-slate-700 mb-1.5">발행구분 <span className="text-red-500">*필수</span></div>
                <div className="grid grid-cols-2 gap-2.5">
                  {[['소득공제용','user','개인 소득공제'],['지출증빙용','users','사업자 지출증빙']].map(([t,ic,d])=>(
                    <button key={t} onClick={()=>setKind(t)} className={"p-3.5 rounded-xl border-2 text-center transition "+(kind===t?'border-[#3366FF] bg-[#EFF6FF]':'border-slate-200 bg-white hover:border-slate-300')}>
                      <Icon name={ic} className={"w-6 h-6 mx-auto "+(kind===t?'text-[#3366FF]':'text-slate-400')}/>
                      <div className={"mt-2 text-[13.5px] font-bold "+(kind===t?'text-[#3366FF]':'text-slate-900')}>{t}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{d}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[12px] font-bold text-slate-700 mb-1.5">휴대폰 번호 <span className="text-[11px] text-slate-400 font-normal">(가입정보 자동 기입)</span></div>
                <input value={phone} onChange={e=>setPhone(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-[13px] num outline-none focus:border-[#3366FF]"/>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-[12px] text-blue-800 leading-relaxed">정보를 확인하시고 <strong>발행구분을 반드시 선택</strong>하신 후 신청 버튼을 눌러주세요.</div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex gap-2">
              <button onClick={()=>setModal(null)} className="flex-1 h-11 rounded-lg border border-slate-200 text-[13px] font-bold text-slate-700 hover:bg-slate-50">닫기</button>
              <button onClick={submit} className="flex-1 h-11 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd]">신청</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  </FrameShell>
  );
};

/* 달력 날짜 선택 (년·월·일) — 팝업 */
const CalendarPicker = ({value, onChange, max, min}) => {
  const sel = value ? new Date(value+'T00:00:00') : new Date();
  const [view, setView] = React.useState({ y: sel.getFullYear(), m: sel.getMonth() });
  const [mode, setMode] = React.useState('day'); // 'day' | 'month' | 'year'
  const today = new Date(); today.setHours(0,0,0,0);
  const maxD = max ? new Date(max+'T00:00:00') : null;
  const minD = min ? new Date(min+'T00:00:00') : null;

  const fmt = (y,m,d)=> `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const firstDay = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m+1, 0).getDate();
  const cells = [];
  for (let i=0;i<firstDay;i++) cells.push(null);
  for (let d=1;d<=daysInMonth;d++) cells.push(d);

  const isDisabled = (d)=>{
    const dt = new Date(view.y, view.m, d);
    if (maxD && dt>maxD) return true;
    if (minD && dt<minD) return true;
    return false;
  };
  const prevMonth = ()=> setView(v=> v.m===0 ? {y:v.y-1,m:11} : {y:v.y,m:v.m-1});
  const nextMonth = ()=> setView(v=> v.m===11 ? {y:v.y+1,m:0} : {y:v.y,m:v.m+1});
  const YEARS = []; for(let y=(maxD?maxD.getFullYear():today.getFullYear()); y>=2020; y--) YEARS.push(y);

  return (
    <div className="absolute z-[60] mt-1 w-[280px] rounded-xl border border-slate-200 bg-white shadow-xl p-3" onMouseDown={e=>e.stopPropagation()}>
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-2">
        <button onClick={prevMonth} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-500"><Icon name="chevL" className="w-4 h-4" sw={2.4}/></button>
        <div className="flex items-center gap-1.5">
          <button onClick={()=>setMode(mode==='year'?'day':'year')} className="px-2 h-7 rounded-md text-[13.5px] font-bold text-slate-800 hover:bg-slate-100">{view.y}년</button>
          <button onClick={()=>setMode(mode==='month'?'day':'month')} className="px-2 h-7 rounded-md text-[13.5px] font-bold text-slate-800 hover:bg-slate-100">{view.m+1}월</button>
        </div>
        <button onClick={nextMonth} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-500"><Icon name="chevR" className="w-4 h-4" sw={2.4}/></button>
      </div>

      {mode==='year' && (
        <div className="grid grid-cols-4 gap-1.5 max-h-[220px] overflow-auto p-0.5">
          {YEARS.map(y=>(
            <button key={y} onClick={()=>{ setView(v=>({...v,y})); setMode('day'); }} className={"h-9 rounded-md text-[13px] font-semibold "+(y===view.y?'bg-[#3366FF] text-white':'text-slate-700 hover:bg-slate-100')}>{y}</button>
          ))}
        </div>
      )}
      {mode==='month' && (
        <div className="grid grid-cols-3 gap-1.5 p-0.5">
          {Array.from({length:12},(_,i)=>i).map(mo=>(
            <button key={mo} onClick={()=>{ setView(v=>({...v,m:mo})); setMode('day'); }} className={"h-10 rounded-md text-[13px] font-semibold "+(mo===view.m?'bg-[#3366FF] text-white':'text-slate-700 hover:bg-slate-100')}>{mo+1}월</button>
          ))}
        </div>
      )}
      {mode==='day' && (
        <>
          <div className="grid grid-cols-7 mb-1">
            {['일','월','화','수','목','금','토'].map((d,i)=>(
              <div key={d} className={"h-7 grid place-items-center text-[11px] font-bold "+(i===0?'text-red-400':i===6?'text-blue-400':'text-slate-400')}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((d,i)=>{
              if(!d) return <div key={i}/>;
              const dateStr = fmt(view.y, view.m, d);
              const isSel = value===dateStr;
              const isToday = today.getFullYear()===view.y && today.getMonth()===view.m && today.getDate()===d;
              const dis = isDisabled(d);
              const dow = (firstDay + d - 1) % 7;
              return (
                <button key={i} disabled={dis} onClick={()=>onChange(dateStr)}
                  className={"h-9 rounded-md text-[12.5px] font-medium transition "+
                    (isSel?'bg-[#3366FF] text-white font-bold':
                     dis?'text-slate-300 cursor-not-allowed':
                     'hover:bg-slate-100 '+(dow===0?'text-red-500':dow===6?'text-blue-500':'text-slate-700'))+
                    (isToday&&!isSel?' ring-1 ring-[#3366FF]/40':'')}>{d}</button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
window.CalendarPicker = CalendarPicker;

/* 날짜 입력 필드 (달력 팝업 토글) */
const DateField = ({value, onChange, max, min}) => {
  const [open, setOpen] = React.useState(false);
  React.useEffect(()=>{
    if(!open) return;
    const close = ()=>setOpen(false);
    window.addEventListener('mousedown', close);
    return ()=>window.removeEventListener('mousedown', close);
  }, [open]);
  return (
    <div className="relative" onMouseDown={e=>e.stopPropagation()}>
      <button onClick={()=>setOpen(o=>!o)} className="h-9 px-3 rounded-md border border-slate-200 text-[13px] text-slate-700 inline-flex items-center gap-2 hover:border-[#3366FF] transition min-w-[148px]">
        <Icon name="calendar" className="w-3.5 h-3.5 text-slate-400" sw={2}/>
        <span className="num">{value || '날짜 선택'}</span>
      </button>
      {open && <CalendarPicker value={value} max={max} min={min} onChange={(v)=>{ onChange(v); setOpen(false); }}/>}
    </div>
  );
};
window.DateField = DateField;

/* 월 선택 필드 (월단위 드롭다운) */
const MonthField = ({value, options, onChange}) => {
  const [open, setOpen] = React.useState(false);
  React.useEffect(()=>{
    if(!open) return;
    const close = ()=>setOpen(false);
    window.addEventListener('mousedown', close);
    return ()=>window.removeEventListener('mousedown', close);
  }, [open]);
  const label = value ? `${value.split('-')[0]}년 ${Number(value.split('-')[1])}월` : '월 선택';
  return (
    <div className="relative" onMouseDown={e=>e.stopPropagation()}>
      <button onClick={()=>setOpen(o=>!o)} className="h-9 px-3 rounded-md border border-slate-200 text-[13px] text-slate-700 inline-flex items-center gap-2 hover:border-[#3366FF] transition min-w-[132px] justify-between">
        <span className="inline-flex items-center gap-2"><Icon name="calendar" className="w-3.5 h-3.5 text-slate-400" sw={2}/><span className="num">{label}</span></span>
        <Icon name="chevD" className="w-3 h-3 text-slate-400" sw={2.4}/>
      </button>
      {open && (
        <div className="absolute z-[80] mt-1.5 left-0 w-[150px] max-h-[248px] overflow-auto rounded-lg border border-slate-200 bg-white shadow-xl py-1">
          {[...options].reverse().map(m=>(
            <button key={m} onClick={()=>{ onChange(m); setOpen(false); }} className={"w-full text-left px-3.5 py-2 text-[13px] num hover:bg-slate-50 transition "+(m===value?'text-[#3366FF] font-bold bg-blue-50/60':'text-slate-700')}>{m.split('-')[0]}년 {Number(m.split('-')[1])}월</button>
          ))}
        </div>
      )}
    </div>
  );
};
window.MonthField = MonthField;

/* ────────────────────────────────────────────────────────────
   월 단위 기간 조회 공용 유틸 / 컴포넌트 (Frame 20·21·22·23 공용)
   ──────────────────────────────────────────────────────────── */
const YM_MIN = '2025-06';                                   // 조회 시작 가능 월
const ymIdx  = (ym)=>{ const [y,m]=ym.split('-').map(Number); return y*12+(m-1); };
const idxYm  = (i)=>`${Math.floor(i/12)}-${String(i%12+1).padStart(2,'0')}`;
const ymLabel = (ym)=>`${ym.split('-')[0]}년 ${Number(ym.split('-')[1])}월`;
const CUR_YM = (()=>{ const t=new Date(); return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}`; })();
const ALL_YM = (()=>{ const a=[]; for(let i=ymIdx(YM_MIN); i<=ymIdx(CUR_YM); i++) a.push(idxYm(i)); return a; })();
const RANGE_PRESETS = [[1,'1개월'],[3,'3개월'],[6,'6개월'],[12,'12개월']];

const useMonthRange = (defMonths=12)=>{
  const startDef = idxYm(Math.max(ymIdx(YM_MIN), ymIdx(CUR_YM)-(defMonths-1)));
  const [from, setFrom] = React.useState(startDef);
  const [to, setTo]     = React.useState(CUR_YM);
  const [range, setRange] = React.useState(defMonths);
  const applyRange = (months)=>{
    const s = Math.max(ymIdx(YM_MIN), ymIdx(CUR_YM)-(months-1));
    setFrom(idxYm(s)); setTo(CUR_YM); setRange(months);
  };
  const fromIdx = ymIdx(from), toIdx = ymIdx(to);
  const inRange = (ym)=>{ const x=ymIdx(ym); return x>=fromIdx && x<=toIdx; };
  return { from, to, range, setFrom, setTo, setRange, applyRange, fromIdx, toIdx, inRange };
};

/* 발생대상 기간(월) 조회 바 */
const MonthRangeBar = ({mr, count, unit='개월'}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-2.5 flex-wrap">
    <span className="text-[13px] font-bold text-slate-700">발생대상 기간</span>
    <MonthField value={mr.from} options={ALL_YM.filter(m=>ymIdx(m)<=mr.toIdx)} onChange={(v)=>{mr.setFrom(v); mr.setRange('');}}/>
    <span className="text-slate-400 text-[13px]">~</span>
    <MonthField value={mr.to} options={ALL_YM.filter(m=>ymIdx(m)>=mr.fromIdx)} onChange={(v)=>{mr.setTo(v); mr.setRange('');}}/>
    <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden">
      {RANGE_PRESETS.map(([k,l],i)=>(
        <button key={k} onClick={()=>mr.applyRange(k)} className={"h-9 px-3.5 text-[12.5px] font-bold transition "+(i>0?'border-l border-slate-200 ':'')+(mr.range===k?'bg-[#3366FF] text-white':'bg-white text-slate-600 hover:bg-slate-50')}>{l}</button>
      ))}
    </div>
    <button onClick={()=>alert(ymLabel(mr.from)+' ~ '+ymLabel(mr.to)+' 내역을 조회합니다.')} className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition inline-flex items-center gap-1.5"><Icon name="search" className="w-3.5 h-3.5" sw={2.4}/>조회하기</button>
    <span className="ml-auto text-[12px] text-slate-400">{count}{unit}</span>
  </div>
);
window.MonthRangeBar = MonthRangeBar;
Object.assign(window, { useMonthRange, ALL_YM, ymLabel, ymIdx });

/* 가입 시 등록된 기업정보 (세금계산서·현금영수증 자동 기입) */
const COMPANY_INFO = {
  biz:'123-45-67890', name:'(주)데모컴퍼니', ceo:'홍길동',
  sector:'서비스업', item:'소프트웨어 개발',
  addr:'서울특별시 강남구 테헤란로 123, 4층',
  email:'tax@democo.co.kr', phone:'010-1234-5678',
  manager:'김담당', managerPhone:'010-2345-6789',
  payer:'홍길동', product:'비즈문자 문자발송 요금',
};

/* 공급자(서비스 제공자) 정보 — 입금확인증(공급받는자 보관용)용 */
const SUPPLIER = {
  biz:'220-81-12345', name:'주식회사 피알컴퍼니', ceo:'김대표',
  addr:'서울특별시 영등포구 국제금융로 10, 3층',
  sector:'정보통신업', item:'부가통신·메시징 서비스',
  account:'농협 790-0546-1557-584', holder:'(주)피알컴퍼니',
};
/* 공통 문의 멘트 */
const INQUIRY = '문의사항은 고객센터 1599-8898 으로 연락주십시오.';

/* 읽기전용 정보 필드 */
const Field = ({label, value, accent, full}) => (
  <div className={full?'col-span-2':''}>
    <div className="text-[11.5px] text-slate-500 font-semibold mb-1">{label}</div>
    <div className={"h-10 px-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center text-[13px] num "+(accent?'text-[#3366FF] font-bold':'text-slate-800')}>{value}</div>
  </div>
);
/* 편집 가능한 정보 필드 */
const EditField = ({label, k, info, setInfo, full}) => (
  <div className={full?'col-span-2':''}>
    <div className="text-[11.5px] text-slate-500 font-semibold mb-1">{label}</div>
    <input value={info[k]} onChange={e=>setInfo(s=>({...s,[k]:e.target.value}))} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]"/>
  </div>
);

/* 국세청 홈택스 연결 */
const goHometax = (msg)=>{ if(confirm(msg+'\n국세청 홈택스로 연결됩니다.')) window.open('https://www.hometax.go.kr', '_blank'); };

/* 입금확인증 본문 — Frame22 · 계산서 안내(입금확인증 탭) 공용 */
const DepositConfirmBody = () => {
  const mr = useMonthRange(1);
  const [preview, setPreview] = React.useState(null);

  // 건별 결제(입금완료) 내역
  const PAY_METHODS = ['계좌이체','카드결제','가상계좌','무통장입금'];
  const ALL_ROWS = ALL_YM.map((ym,i)=>{
    const cnt = 3200 + ((i*1373+700)%6800);
    const amount = Math.ceil((cnt*20*1.1)/10)*10;          // 결제(입금) 금액
    const dd = String(8+((i*5)%18)).padStart(2,'0');
    const hh = String(9+((i*7)%9)).padStart(2,'0');
    return {
      ym, date: `${ym}-${dd} ${hh}:${String((i*13)%60).padStart(2,'0')}`,
      method: PAY_METHODS[i%4], appr: 'A'+ym.replace('-','')+String(1000+(i*37)%9000),
      amount, due: `${ym}-${String(Number(dd)+2).padStart(2,'0')} 23:59`,
      content: '비즈문자 사이버캐시 충전', status: '완료',
    };
  });
  const ROWS = ALL_ROWS.filter(r=>mr.inRange(r.ym)).sort((a,b)=> a.date<b.date?1:-1);

  const downloadPDF = (r) => {
    const html = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>입금확인증</title>'+
      '<style>body{font-family:sans-serif;padding:40px;color:#1e293b}.box{border:2px solid #94a3b8;border-radius:8px;overflow:hidden;max-width:640px;margin:0 auto}.tt{text-align:center;padding:16px;border-bottom:3px solid #1A2F6F;background:#f8fafc}.tt h1{margin:0;color:#1A2F6F;font-size:24px;letter-spacing:8px}.tt p{margin:4px 0 0;font-size:12px;color:#64748b}.sec{padding:14px 18px}.lbl{font-size:12px;font-weight:700;color:#475569;margin:0 0 6px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #cbd5e1;padding:9px 12px;text-align:left;font-size:13px}th{background:#f1f5f9;width:130px;font-weight:600;color:#475569}.amt{color:#3366FF;font-weight:800;font-size:17px}.foot{margin:14px 0 0;font-size:12px;color:#64748b;text-align:center}</style></head><body>'+
      '<div class="box">'+
        '<div class="tt"><h1>입금확인증</h1><p>(공급받는자 보관용)</p></div>'+
        '<div class="sec"><p class="lbl">■ 공급자</p><table>'+
          '<tr><th>사업자등록번호</th><td>'+SUPPLIER.biz+'</td></tr>'+
          '<tr><th>상호</th><td>'+SUPPLIER.name+'</td></tr>'+
          '<tr><th>대표</th><td>'+SUPPLIER.ceo+'</td></tr>'+
          '<tr><th>주소</th><td>'+SUPPLIER.addr+'</td></tr>'+
          '<tr><th>업태</th><td>'+SUPPLIER.sector+'</td></tr>'+
          '<tr><th>종목</th><td>'+SUPPLIER.item+'</td></tr>'+
        '</table></div>'+
        '<div class="sec" style="padding-top:0"><p class="lbl">■ 입금 내역</p><table>'+
          '<tr><th>결제일</th><td>'+r.date+'</td></tr>'+
          '<tr><th>결제수단</th><td>'+r.method+'</td></tr>'+
          '<tr><th>승인번호</th><td>'+r.appr+'</td></tr>'+
          '<tr><th>입금액</th><td class="amt">'+r.amount.toLocaleString()+'원</td></tr>'+
          '<tr><th>내용</th><td>'+r.content+'</td></tr>'+
        '</table><p class="foot">'+INQUIRY+'</p></div>'+
      '</div></body></html>';
    const w = window.open('', '_blank', 'width=840,height=1000');
    if(w){ w.document.write(html); w.document.close(); setTimeout(()=>w.print(), 400); }
    else { alert('팝업이 차단되었습니다. 팝업을 허용해 주세요.'); }
  };
  return (
    <>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
        <div className="space-y-3">
          <MonthRangeBar mr={mr} count={ROWS.length} unit="건"/>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
                <tr>{['결제일','결제수단','승인번호','결제금액','입금만료','상태','입금정보'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r,i)=>(
                  <tr key={i} className="border-t border-slate-100">
                    <td className="px-4 py-3 num text-slate-800 whitespace-nowrap">{r.date}</td>
                    <td className="px-4 py-3 text-slate-700">{r.method}</td>
                    <td className="px-4 py-3 num text-slate-500">{r.appr}</td>
                    <td className="px-4 py-3 num text-[#3366FF] font-bold">{r.amount.toLocaleString()}원</td>
                    <td className="px-4 py-3 num text-slate-500 whitespace-nowrap">{r.due}</td>
                    <td className="px-4 py-3 whitespace-nowrap"><Pill tone="green">{r.status}</Pill></td>
                    <td className="px-4 py-3"><button onClick={()=>setPreview(r)} className="px-2.5 h-7 rounded-md border border-slate-200 text-[11.5px] font-semibold text-slate-700 inline-flex items-center gap-1 hover:border-[#3366FF] hover:text-[#3366FF] transition whitespace-nowrap"><Icon name="receipt" className="w-3 h-3"/>입금확인증 출력</button></td>
                  </tr>
                ))}
                {ROWS.length===0 && (
                  <tr className="border-t border-slate-100"><td colSpan={7} className="px-4 py-10 text-center text-[12.5px] text-slate-400">선택한 기간에 해당하는 내역이 없습니다.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <PaySidebar guide={[
          <><strong className="text-slate-900">포인트 결제를 제외한 모든 결제</strong>에 대한 입금확인증을 발급하실 수 있습니다.</>,
          <>발생대상 <strong className="text-slate-900">기간을 월 단위</strong>(2025년 6월 ~ 현재월)로 선택하여 <strong className="text-slate-900">조회</strong>할 수 있습니다.</>,
          <><strong className="text-slate-900">1·3·6·12개월</strong> 버튼으로 빠르게 기간을 조회할 수 있습니다.</>,
          <>월별 <strong className="text-slate-900">입금확인증 출력</strong>을 누르면 공급받는자 보관용 확인증이 팝업으로 나타납니다.</>,
          <>{INQUIRY}</>,
        ]}/>
      </div>

      {/* 입금확인증(공급받는자 보관용) 모달 */}
      {preview && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-6" onClick={()=>setPreview(null)}>
          <div className="bg-white rounded-2xl w-[540px] max-w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col" onClick={e=>e.stopPropagation()}>
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-[15px] font-bold text-slate-900">입금확인증 (공급받는자 보관용)</span>
              <button onClick={()=>setPreview(null)} className="w-7 h-7 grid place-items-center rounded-full hover:bg-slate-200 text-slate-500"><Icon name="closex" className="w-4 h-4" sw={2}/></button>
            </div>
            <div className="p-6 overflow-auto">
              <div className="border-2 border-slate-300 rounded-lg overflow-hidden">
                <div className="text-center py-3.5 border-b-[3px] border-[#1A2F6F] bg-slate-50">
                  <div className="text-[19px] font-black text-[#1A2F6F] tracking-[0.3em]">입금확인증</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">(공급받는자 보관용)</div>
                </div>
                <div className="p-4">
                  <div className="text-[11.5px] font-bold text-slate-600 mb-1.5">■ 공급자</div>
                  <table className="w-full text-[12.5px] border border-slate-200">
                    <tbody>
                      {[['사업자등록번호',SUPPLIER.biz],['상호',SUPPLIER.name],['대표',SUPPLIER.ceo],['주소',SUPPLIER.addr],['업태',SUPPLIER.sector],['종목',SUPPLIER.item]].map(([k,v])=>(
                        <tr key={k} className="border-b border-slate-100 last:border-0">
                          <th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500 w-[112px] align-top">{k}</th>
                          <td className="px-3 py-2 text-slate-800 num">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="text-[11.5px] font-bold text-slate-600 mb-1.5 mt-4">■ 입금 내역</div>
                  <table className="w-full text-[12.5px] border border-slate-200">
                    <tbody>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500 w-[112px]">결제일</th><td className="px-3 py-2 num text-slate-800">{preview.date}</td></tr>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500">결제수단</th><td className="px-3 py-2 text-slate-800">{preview.method}</td></tr>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500">승인번호</th><td className="px-3 py-2 num text-slate-800">{preview.appr}</td></tr>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500">입금액</th><td className="px-3 py-2 num font-black text-[#3366FF] text-[16px]">{preview.amount.toLocaleString()}원</td></tr>
                      <tr><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500">내용</th><td className="px-3 py-2 text-slate-800">{preview.content}</td></tr>
                    </tbody>
                  </table>
                  <div className="mt-4 text-[11px] text-slate-500 text-center">{INQUIRY}</div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex gap-2">
              <button onClick={()=>setPreview(null)} className="flex-1 h-11 rounded-lg border border-slate-200 text-[13px] font-bold text-slate-700 hover:bg-slate-50">닫기</button>
              <button onClick={()=>{ downloadPDF(preview); }} className="flex-1 h-11 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd] inline-flex items-center justify-center gap-1.5"><Icon name="download" className="w-4 h-4" sw={2}/>입금확인증 출력</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
const Frame22 = () => (
  <FrameShell title="22 비즈문자 시안 22 · 입금확인증">
    <DashboardLayout active="pay" activeChild="입금확인증" crumbs={['홈','요금충전','입금확인증']} title="입금확인증" sub="결제 완료 내역을 조회하고 입금확인증(공급받는자 보관용)을 출력하세요." promo={false}>
      <DepositConfirmBody/>
    </DashboardLayout>
  </FrameShell>
);

/* 입금대기 본문 — Frame23 · 계산서 안내(입금대기 탭) 공용 */
const DepositWaitBody = () => {
  const mr = useMonthRange(1);
  const [modal, setModal] = React.useState(null);

  // 입금대기(미확인) 내역 — 입금이 확인되면 목록에서 자동 삭제됨. 데모: 최근 2개월 대기
  const PENDING = [idxYm(ymIdx(CUR_YM)), idxYm(ymIdx(CUR_YM)-1)].filter(ym=>ymIdx(ym)>=ymIdx(YM_MIN));
  const ALL_ROWS = PENDING.map((ym,i)=>{
    const amount = Math.round((3200+((i*1373+700)%6800))*20*1.1/10)*10;
    const dd = String(15+i*2).padStart(2,'0');
    return {
      ym, date: `${ym}-${dd} 14:${String(10+i*7).padStart(2,'0')}`,
      method: i===0?'무통장입금':'가상계좌',
      appr: 'W'+ym.replace('-','')+String(2000+(i*53)%7000),
      amount, due: `${ym}-${String(Number(dd)+2).padStart(2,'0')} 23:59`,
      status: '입금대기',
      bank: '농협', account: '790-0546-1557-584',
      payer: COMPANY_INFO.name, holder: SUPPLIER.holder,
    };
  });
  const ROWS = ALL_ROWS.filter(r=>mr.inRange(r.ym)).sort((a,b)=> a.date<b.date?1:-1);

  const printDeposit = (r) => {
    const html = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>입금정보</title>'+
      '<style>body{font-family:sans-serif;padding:40px;color:#1e293b}h1{color:#1A2F6F;font-size:22px;border-bottom:3px solid #3366FF;padding-bottom:12px}table{width:100%;border-collapse:collapse;margin-top:20px}td,th{border:1px solid #cbd5e1;padding:11px 14px;text-align:left;font-size:14px}th{background:#f1f5f9;width:150px}.amt{color:#3366FF;font-weight:800;font-size:18px}.due{color:#dc2626;font-weight:700}.foot{margin-top:24px;font-size:12px;color:#64748b;text-align:center}</style></head><body>'+
      '<h1>입금정보</h1><table>'+
      '<tr><th>승인번호</th><td>'+r.appr+'</td></tr>'+
      '<tr><th>은행</th><td>'+r.bank+'</td></tr>'+
      '<tr><th>입금계좌</th><td>'+r.account+'</td></tr>'+
      '<tr><th>입금금액</th><td class="amt">'+r.amount.toLocaleString()+'원</td></tr>'+
      '<tr><th>계좌만기일</th><td class="due">'+r.due+'</td></tr>'+
      '<tr><th>입금자명</th><td>'+r.payer+'</td></tr>'+
      '<tr><th>예금주</th><td>'+r.holder+'</td></tr>'+
      '</table><div class="foot">'+INQUIRY+'</div></body></html>';
    const w = window.open('', '_blank', 'width=820,height=900');
    if(w){ w.document.write(html); w.document.close(); setTimeout(()=>w.print(), 400); }
    else { alert('팝업이 차단되었습니다. 팝업을 허용해 주세요.'); }
  };

  return (
    <>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
        <div className="space-y-3">
          <MonthRangeBar mr={mr} count={ROWS.length} unit="건"/>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
                <tr>{['결제일','결제수단','승인번호','결제금액','입금만료','상태','입금정보'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r,i)=>(
                  <tr key={i} className="border-t border-slate-100">
                    <td className="px-4 py-3 num text-slate-800 whitespace-nowrap">{r.date}</td>
                    <td className="px-4 py-3 text-slate-700">{r.method}</td>
                    <td className="px-4 py-3 num text-slate-500">{r.appr}</td>
                    <td className="px-4 py-3 num text-[#3366FF] font-bold">{r.amount.toLocaleString()}원</td>
                    <td className="px-4 py-3 num text-red-500 whitespace-nowrap">{r.due}</td>
                    <td className="px-4 py-3 whitespace-nowrap"><Pill tone="amber">입금대기</Pill></td>
                    <td className="px-4 py-3"><button onClick={()=>setModal(r)} className="px-2.5 h-7 rounded-md border border-slate-200 text-[11.5px] font-semibold text-slate-700 inline-flex items-center gap-1 hover:border-[#3366FF] hover:text-[#3366FF] transition whitespace-nowrap"><Icon name="receipt" className="w-3 h-3"/>입금대기중</button></td>
                  </tr>
                ))}
                {ROWS.length===0 && <tr className="border-t border-slate-100"><td colSpan={7} className="px-4 py-10 text-center text-[12.5px] text-slate-400">선택한 기간에 입금 대기 내역이 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
        <PaySidebar guide={[
          <><strong className="text-slate-900">무통장 입금</strong> 시 입금대기 페이지에서 확인하실 수 있습니다.</>,
          <>입금이 확인되면 입금대기 리스트에서 <strong className="text-slate-900">자동 삭제</strong>됩니다.</>,
          <>확인을 원하시는 <strong className="text-slate-900">'월'</strong>을 선택하여 조회하세요.</>,
          <><strong className="text-slate-900">'입금대기중'</strong> 버튼을 클릭하면 입금정보가 팝업으로 나타납니다.</>,
          <>팝업의 <strong className="text-[#3366FF]">프린트</strong> 버튼을 누르면 출력됩니다. {INQUIRY}</>,
        ]}/>
      </div>

      {/* 입금정보 팝업 */}
      {modal && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-6" onClick={()=>setModal(null)}>
          <div className="bg-white rounded-2xl w-[460px] max-w-full shadow-2xl overflow-hidden" onClick={e=>e.stopPropagation()}>
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-[15px] font-bold text-slate-900">입금정보</span>
              <button onClick={()=>setModal(null)} className="w-7 h-7 grid place-items-center rounded-full hover:bg-slate-200 text-slate-500"><Icon name="closex" className="w-4 h-4" sw={2}/></button>
            </div>
            <div className="p-6">
              <div className="border-2 border-slate-200 rounded-lg p-5">
                <div className="flex items-center justify-between border-b-2 border-[#3366FF] pb-2.5">
                  <span className="text-[18px] font-black text-[#1A2F6F]">입금정보</span>
                  <Pill tone="amber">입금대기</Pill>
                </div>
                <table className="w-full mt-4 text-[13px]">
                  <tbody className="divide-y divide-slate-100">
                    <tr><td className="py-2.5 w-28 text-slate-500 font-semibold">승인번호</td><td className="py-2.5 num text-slate-800">{modal.appr}</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">은행</td><td className="py-2.5 text-slate-800">{modal.bank}</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">입금계좌</td><td className="py-2.5 num text-slate-800">{modal.account}</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">입금금액</td><td className="py-2.5 num font-black text-[#3366FF] text-[16px]">{modal.amount.toLocaleString()}원</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">계좌만기일</td><td className="py-2.5 num font-semibold text-red-500">{modal.due}</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">입금자명</td><td className="py-2.5 text-slate-800">{modal.payer}</td></tr>
                    <tr><td className="py-2.5 text-slate-500 font-semibold">예금주</td><td className="py-2.5 text-slate-800">{modal.holder}</td></tr>
                  </tbody>
                </table>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 text-center">{INQUIRY}</div>
              </div>
            </div>
            <div className="px-6 pb-6 flex gap-2">
              <button onClick={()=>setModal(null)} className="flex-1 h-11 rounded-lg border border-slate-200 text-[13px] font-bold text-slate-700 hover:bg-slate-50">닫기</button>
              <button onClick={()=>printDeposit(modal)} className="flex-1 h-11 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd] inline-flex items-center justify-center gap-1.5"><Icon name="download" className="w-4 h-4" sw={2}/>프린트</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
const Frame23 = () => (
  <FrameShell title="23 비즈문자 시안 23 · 입금대기">
    <DashboardLayout active="pay" activeChild="입금대기" crumbs={['홈','요금충전','입금대기']} title="입금대기" sub="무통장 입금 시 입금대기 페이지에서 확인하실 수 있습니다." promo={false}>
      <DepositWaitBody/>
    </DashboardLayout>
  </FrameShell>
);


/* Frame 24 — 요금충전 */
const Frame24 = () => {
  const { loggedIn } = useNav();
  const profile = useProfile();
  const [method, setMethod] = React.useState('');
  const [amount, setAmount] = React.useState(()=> parseInt(localStorage.getItem('bizsms.chargeAmount'))||20000);
  const [issuedBanks, setIssuedBanks] = React.useState({'농협':'79005461557584'});
  const [repBank, setRepBank] = React.useState('농협');

  // 선택 금액·대표계좌를 저장 → 현금영수증·입금대기 페이지에서 연동
  React.useEffect(()=>{ localStorage.setItem('bizsms.chargeAmount', String(amount)); }, [amount]);
  React.useEffect(()=>{
    const acct = issuedBanks[repBank];
    localStorage.setItem('bizsms.chargeBank', acct ? `${repBank} ${acct}` : '농협 79005461557584');
  }, [repBank, issuedBanks]);

  const BANKS = [
    ['기업은행','IBK'],['KEB하나(외환)','KEB'],['우리은행','WR'],['국민은행','KB'],
    ['농협','NH'],['SC은행','SC'],['신한은행','SH'],['우체국','PO'],
  ];
  const METHODS = [
    {val:'virtual',   ic:'passbook',   label:'가상계좌',   sub:'1회용'},
    {val:'dedicated', ic:'bankbook', label:'전용계좌',   sub:'영구', needsLogin:true},
    {val:'card',      ic:'creditcard', label:'카드결제',   sub:'즉시'},
    {val:'phone',     ic:'smartphone', label:'휴대폰결제', sub:'소액전용'},
    {val:'transfer',  ic:'passbookMove', label:'계좌이체',   sub:'무통장'},
  ];
  const SB = ({n}) => React.createElement('span',{className:'w-6 h-6 rounded-full bg-[#3366FF] text-white text-[12px] font-black grid place-items-center shrink-0'},n);
  const isSpecial = loggedIn;

  const UsageGuide = () => (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
        <SB n={method==='virtual'||method==='phone'?'04':'03'}/><span className="text-[14px] font-bold text-slate-900">이용안내</span>
      </div>
      <div className="p-3.5 space-y-2.5">
        {[['전용계좌 발급','은행을 선택하고 전용계좌를 발급받으세요','bankbook'],
          ['계좌 입금','은행창구, 인터넷·폰뱅킹을 통해 입금하세요','passbook'],
          ['충전 완료','입금 확인 즉시 자동으로 잔액이 충전됩니다','check']
        ].map(([t,d,ic])=>(
          <div key={t} className="flex items-start gap-3 py-1.5">
            <Icon name={ic} className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" sw={2}/>
            <div><div className="text-[13px] font-bold text-slate-900">{t}</div><div className="text-[11.5px] text-slate-500 mt-0.5">{d}</div></div>
          </div>
        ))}
        <div className="p-2.5 rounded-md bg-blue-50 border border-blue-200 text-[11.5px] text-blue-800">💡 입금가능: 연중무휴 24시간 · 대표계좌 설정 시 로그인 후 확인 가능</div>
        <div className="p-2.5 rounded-md bg-red-50 border border-red-200 text-[11.5px] text-red-700 font-semibold">🔴 6개월이상 미결제 시 전용계좌 자동해지</div>
      </div>
    </div>
  );

  const AmountGrid = ({phoneOnly=false}) => (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2"><SB n="02"/><span className="text-[14px] font-bold text-slate-900">필수입력 정보</span></div>
        <span className="text-[12px] text-slate-400">부가세별도</span>
      </div>
      <div className="p-3.5">
        <div className="rounded-lg border border-slate-200 overflow-hidden">
          {!phoneOnly ? (
            <>
              <div className="grid grid-cols-4 bg-slate-50 border-b border-slate-200">
                <div className="col-span-2 text-center py-1.5 text-[12.5px] font-bold text-slate-600 border-r border-slate-200">고액결제</div>
                <div className="col-span-2 text-center py-1.5 text-[12.5px] font-bold text-slate-600">소액결제</div>
              </div>
              <div className="grid grid-cols-4 divide-x divide-slate-100">
                {[[2000000,1800000,1500000,1300000,1100000],[1000000,900000,800000,700000,600000],[500000,400000,300000,200000,100000],[50000,30000,20000,10000,5000]].map((col,ci)=>(
                  <div key={ci} className={"divide-y divide-slate-100"+(ci===1?' border-r border-slate-200':'')}>
                    {col.map(v=>(
                      <label key={v} className={"flex items-center gap-1.5 px-2.5 py-1.5 cursor-pointer hover:bg-slate-50"+(amount===v?' bg-[#EFF6FF]':'')}>
                        <input type="radio" name="amt" checked={amount===v} onChange={()=>setAmount(v)} className="accent-[#3366FF]"/>
                        <span className={"num text-[12.5px]"+(amount===v?' text-[#3366FF] font-bold':' text-slate-700')}>{v.toLocaleString()}원</span>
                      </label>
                    ))}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="bg-slate-50 border-b border-slate-200 text-center py-1.5 text-[12.5px] font-bold text-slate-600">소액결제 (휴대폰결제는 소액만 가능)</div>
              <div className="grid grid-cols-2 divide-x divide-slate-100">
                {[[50000,30000,20000],[10000,5000,3000]].map((col,ci)=>(
                  <div key={ci} className="divide-y divide-slate-100">
                    {col.map(v=>(
                      <label key={v} className={"flex items-center gap-1.5 px-3 py-2 cursor-pointer hover:bg-slate-50"+(amount===v?' bg-[#EFF6FF]':'')}>
                        <input type="radio" name="amt" checked={amount===v} onChange={()=>setAmount(v)} className="accent-[#3366FF]"/>
                        <span className={"num text-[13px]"+(amount===v?' text-[#3366FF] font-bold':' text-slate-700')}>{v.toLocaleString()}원</span>
                      </label>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const PaymentForm = ({stepNum, methodLabel}) => (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2"><SB n={stepNum}/><span className="text-[14px] font-bold text-slate-900">결제정보 입력</span></div>
      <div className="p-3.5">
        <table className="w-full">
          <tbody className="divide-y divide-slate-100">
            <tr><td className="py-2 pr-3 w-24 text-[12.5px] text-slate-500 font-semibold">결제방법</td><td className="py-2 text-[13px] text-[#3366FF] font-bold">{methodLabel}</td></tr>
            <tr><td className="py-2 pr-3 text-[12.5px] text-slate-500 font-semibold">상품명</td><td className="py-2 text-[13px] text-slate-800">비즈문자 사이버캐시</td></tr>
            <tr>
              <td className="py-2 pr-3 text-[12.5px] text-slate-500 font-semibold">최종결제금액</td>
              <td className="py-2"><div className="flex items-baseline gap-1"><span className="text-slate-400 text-[12px]">₩</span><span className="text-[17px] font-black num text-[#3366FF]">{Math.round(amount*1.1).toLocaleString()}</span><span className="text-[11.5px] text-slate-400">(부가세포함)</span></div></td>
            </tr>
            <tr><td className="py-2 pr-3 text-[12.5px] text-slate-500 font-semibold">성명</td><td className="py-2"><input defaultValue={profile.name} className="h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] outline-none focus:border-[#3366FF] w-full"/></td></tr>
            <tr><td className="py-2 pr-3 text-[12.5px] text-slate-500 font-semibold">E-mail</td><td className="py-2"><input defaultValue={profile.email} className="h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] outline-none focus:border-[#3366FF] w-full"/></td></tr>
            <tr><td className="py-2 pr-3 text-[12.5px] text-slate-500 font-semibold">휴대폰번호</td><td className="py-2"><input defaultValue={profile.phone} className="h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] outline-none focus:border-[#3366FF] w-full"/></td></tr>
          </tbody>
        </table>
        <div className="mt-3"><button onClick={()=>alert(methodLabel+' 결제 완료!\n결제금액: '+Math.round(amount*1.1).toLocaleString()+'원')} className="h-10 w-full rounded-lg bg-[#3366FF] text-white font-bold text-[13.5px] hover:bg-[#2855dd] transition">충전 (결제)</button></div>
      </div>
    </div>
  );

  return (
  <FrameShell title="24 비즈문자 시안 24 · 요금충전">
    <DashboardLayout active="pay" activeChild="요금 충전" crumbs={['홈','요금 충전']} title="요금 충전" sub="필요한 만큼 충전하고 합리적으로 사용하세요." promo={false}>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl p-4 bg-gradient-to-r from-[#1A2F6F] to-[#3366FF] text-white flex items-center justify-between">
          <div>
            <div className="text-[12.5px] text-blue-200">현재 잔액</div>
            <div className="mt-0.5 text-[26px] font-black num">128,500원</div>
            <div className="text-[12px] text-blue-200/80 mt-0.5">약 8,567건 발송 가능 · SMS 15원/건</div>
            <div className="mt-1.5 text-[11.5px] text-blue-100/70">마지막 충전 2025-01-15</div>
          </div>
          <div className="text-right"><Pill tone="blue">특별회원</Pill><Icon name="creditcard" className="w-10 h-10 text-white/20 mt-2 ml-auto" sw={1.5}/></div>
        </div>
        <div className="rounded-xl border border-[#3366FF]/20 bg-[#F6F8FF] p-4">
          <div className="text-[13.5px] font-bold text-slate-900 flex items-center gap-1.5 mb-2.5"><Icon name="info" className="w-3.5 h-3.5 text-[#3366FF]"/>요금충전 안내</div>
          <div className="grid grid-cols-2 gap-1.5">
            {[['회원 등급','특별회원','blue'],['SMS 단가','15.0원/건',''],['LMS 단가','36.0원/건',''],['MMS 단가','100.0원/건','']].map(([l,v,tone])=>(
              <div key={l} className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-white border border-slate-200">
                <span className="text-[12px] text-slate-500">{l}</span>
                <span className={"text-[12.5px] font-black num "+(tone==='blue'?'text-[#3366FF]':'text-slate-800')}>{v}</span>
              </div>
            ))}
          </div>
          {isSpecial ? (
            <div className="mt-2.5 p-2.5 rounded-md bg-[#EFF6FF] border border-[#3366FF]/20 text-[13px] text-slate-700 leading-relaxed">
              <span className="text-[#3366FF] font-bold">특별회원</span>님은 할인 전송단가 <span className="text-[#3366FF] font-bold num">SMS 15원 · LMS 36원 · MMS 100원</span>이 적용됩니다.<br/>
              단, <span className="font-bold">가상계좌·전용계좌</span> 결제 시에만 할인혜택이 적용되며,<br/>
              <span className="text-slate-500">휴대폰·카드·계좌이체는 이용 가능하나 할인이 적용되지 않습니다.</span>
            </div>
          ) : (
            <div className="mt-2.5 p-2.5 rounded-md bg-slate-50 border border-slate-200 text-[13px] text-slate-500 leading-relaxed">
              ※ 신용카드·계좌이체 결제 시 할인혜택이 적용되지 않습니다.
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.5fr 1fr 0.5fr'}}>
        {/* 1열 */}
        <div className="space-y-3">
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2"><SB n="01"/><span className="text-[14px] font-bold text-slate-900">결제수단 선택</span></div>
            <div className="p-3">
              <div className="grid grid-cols-5 gap-2 pay-method-grid">
                {METHODS.map(({val,ic,label,sub,needsLogin})=>{
                  const disabled = needsLogin && !loggedIn;
                  const sel = method===val;
                  return (
                    <button key={val} onClick={()=>{ if(!disabled) setMethod(val); }}
                      title={disabled?'로그인 후 이용 가능':label}
                      className={"group relative flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border-2 transition-colors "+(
                        disabled?'border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed':
                        sel?'border-[#3366FF] bg-[#3366FF]':'border-slate-200 bg-white hover:border-[#3366FF] hover:bg-[#3366FF]'
                      )}>
                      <div className={"w-9 h-9 grid place-items-center shrink-0 transition-colors "+(
                        disabled?'text-slate-400':
                        sel?'text-white':'text-slate-700 group-hover:text-white'
                      )}>
                        <Icon name={ic} className="w-7 h-7" sw={1.8}/>
                      </div>
                      <div className="min-w-0 text-center">
                        <div className={"text-[13.5px] font-bold leading-tight transition-colors "+(
                          disabled?'text-slate-400':
                          sel?'text-white':'text-slate-700 group-hover:text-white'
                        )}>{label}</div>
                        <div className={"text-[11px] mt-0.5 transition-colors "+(
                          disabled?'text-slate-400':
                          sel?'text-white/80':'text-slate-400 group-hover:text-white/80'
                        )}>{disabled?'로그인필요':sub}</div>
                      </div>
                      {disabled && <span className="absolute -top-1.5 -right-1.5 text-[11px]">🔒</span>}
                    </button>
                  );
                })}
              </div>
              {method==='virtual' && (
                <div className="mt-2 p-2 rounded-md bg-red-50 border border-red-200 text-[11.5px] text-red-600 leading-relaxed">
                  ⚠ 1회만 사용 가능한 계좌로 발급일로부터 <strong>3일까지만 유효</strong>합니다. 영구 사용을 원하는 경우 <strong>전용계좌</strong>를 선택하세요.
                </div>
              )}
              {isSpecial && (method==='card'||method==='phone'||method==='transfer') && (
                <div className="mt-2 p-2 rounded-md bg-amber-50 border border-amber-200 text-[11.5px] text-amber-800">
                  ⚠ <span className="font-bold">특별회원</span> 할인혜택은 가상계좌·전용계좌 결제 시에만 적용됩니다.
                </div>
              )}
              {isSpecial && (method==='virtual'||method==='dedicated') && (
                <div className="mt-2 p-2 rounded-md bg-emerald-50 border border-emerald-200 text-[11.5px] text-emerald-800">
                  ✅ <span className="font-bold">특별회원</span> 할인혜택이 적용되는 결제수단입니다.
                </div>
              )}
            </div>
          </div>
          {method==='virtual' && <AmountGrid phoneOnly={false}/>}
          {method==='phone' && <AmountGrid phoneOnly={true}/>}
        </div>
        {/* 2열 */}
        <div>
          {!method && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-10 flex flex-col items-center justify-center text-center min-h-[240px]">
              <Icon name="creditcard" className="w-10 h-10 text-slate-300" sw={1.6}/>
              <div className="mt-3 text-[14px] font-bold text-slate-500">결제수단을 선택하세요</div>
              <div className="mt-1 text-[12px] text-slate-400">위에서 결제수단을 선택하면 결제 정보가 표시됩니다.</div>
            </div>
          )}
          {method==='virtual' && <PaymentForm stepNum="03" methodLabel="가상계좌"/>}
          {method==='dedicated' && (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2"><SB n="02"/><span className="text-[14px] font-bold text-slate-900">전용계좌 발급</span></div>
              <div className="p-3.5 space-y-2.5">
                <div className="p-3 rounded-lg bg-[#EFF6FF] border border-[#3366FF]/20">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#3366FF] text-white text-[9px] font-black grid place-items-center shrink-0">농협</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-slate-500">대표 전용계좌</div>
                      <div className="text-[13.5px] font-black num text-slate-900">농협 79005461557584</div>
                      <div className="text-[11px] text-slate-400">(961일 후 계좌해지)</div>
                    </div>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <button onClick={()=>alert('이미 대표계좌로 설정되어 있습니다.')} className="flex-1 h-7 rounded-md bg-[#3366FF] text-white text-[11.5px] font-bold">★ 대표계좌 설정</button>
                    <button onClick={()=>alert('농협 전용계좌번호 79005461557584를 문자로 발송했습니다.')} className="flex-1 h-7 rounded-md border border-[#3366FF] text-[#3366FF] text-[11.5px] font-bold">📱 계좌번호 문자</button>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 overflow-hidden">
                  <div className="grid grid-cols-2 divide-x divide-slate-200">
                    {BANKS.map(([name,code])=>{
                      const acct = issuedBanks[name];
                      const isRep = repBank===name;
                      return (
                        <div key={name} className={"px-3 py-2 border-b border-slate-100"+(isRep?' bg-blue-50/50':'')}>
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-6 h-6 rounded bg-slate-100 text-[9px] font-bold text-slate-600 grid place-items-center shrink-0">{code}</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-[12px] font-semibold text-slate-800 flex items-center gap-1">
                                {name}{isRep && <span className="text-[9px] font-bold text-[#3366FF] bg-[#EFF6FF] px-1 rounded">대표</span>}
                              </div>
                              <div className="text-[11px] text-slate-400">{acct||'미발급'}</div>
                            </div>
                            {!acct ? (
                              <button onClick={()=>setIssuedBanks(p=>({...p,[name]:'발급완료'}))} className="h-5 px-1.5 rounded border border-slate-200 text-slate-600 text-[10.5px] font-semibold hover:border-[#3366FF] hover:text-[#3366FF] shrink-0 transition">발급</button>
                            ) : (
                              <span className="text-[10.5px] text-emerald-600 font-bold shrink-0">✓</span>
                            )}
                          </div>
                          {acct && (
                            <div className="flex gap-1">
                              <button onClick={()=>setRepBank(name)} className={"flex-1 h-5 rounded text-[10.5px] font-bold transition "+(isRep?'bg-[#3366FF] text-white':'border border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]')}>
                                {isRep?'★ 대표':'대표설정'}
                              </button>
                              <button onClick={()=>alert(name+' 계좌번호를 문자로 발송했습니다.')} className="flex-1 h-5 rounded border border-slate-200 text-[10.5px] font-semibold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition">문자전송</button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="p-2 rounded-md bg-amber-50 border border-amber-200 text-[11.5px] text-amber-800">⚠ 1인당 <strong>최대 3개까지만</strong> 발급받을 수 있습니다.</div>
              </div>
            </div>
          )}
          {method==='card' && (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2"><SB n="02"/><span className="text-[14px] font-bold text-slate-900">카드결제</span></div>
              <div className="p-3.5 space-y-3">
                <div><label className="text-[12.5px] font-semibold text-slate-600">충전 금액</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="금액 입력 (예: 50000)"/></div>
                <div><label className="text-[12.5px] font-semibold text-slate-600">카드번호</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="0000-0000-0000-0000"/></div>
                <div className="grid grid-cols-2 gap-2">
                  <div><label className="text-[12.5px] font-semibold text-slate-600">유효기간</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px]" placeholder="MM/YY"/></div>
                  <div><label className="text-[12.5px] font-semibold text-slate-600">CVC</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px]" placeholder="000"/></div>
                </div>
                <button onClick={()=>alert('카드결제가 완료되었습니다.')} className="w-full h-10 rounded-lg bg-[#3366FF] text-white font-bold text-[13.5px] hover:bg-[#2855dd] transition">충전 (결제)</button>
              </div>
            </div>
          )}
          {method==='phone' && <PaymentForm stepNum="03" methodLabel="휴대폰결제"/>}
          {method==='transfer' && (
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2"><SB n="02"/><span className="text-[14px] font-bold text-slate-900">계좌이체</span></div>
              <div className="p-3.5 space-y-3">
                <div><label className="text-[12.5px] font-semibold text-slate-600">충전 금액</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px] outline-none focus:border-[#3366FF]" placeholder="금액 입력"/></div>
                <div><label className="text-[12.5px] font-semibold text-slate-600">입금은행</label>
                  <select className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px]"><option>은행 선택</option><option>농협</option><option>국민은행</option><option>우리은행</option><option>신한은행</option><option>하나은행</option></select>
                </div>
                <div><label className="text-[12.5px] font-semibold text-slate-600">계좌번호</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px]" placeholder="계좌번호 입력"/></div>
                <div><label className="text-[12.5px] font-semibold text-slate-600">예금주</label><input className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 text-[14px]" defaultValue="데모 사용자"/></div>
                <button onClick={()=>alert('계좌이체 신청이 완료되었습니다.')} className="w-full h-10 rounded-lg bg-[#3366FF] text-white font-bold text-[13.5px] hover:bg-[#2855dd] transition">충전 (결제)</button>
              </div>
            </div>
          )}
        </div>
        {/* 3열 */}
        <div className="space-y-3">
          <UsageGuide/>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[13px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name="headset" className="w-4 h-4 text-[#3366FF]" sw={2}/>고객센터</div>
            <div className="text-[20px] font-black text-[#3366FF] num leading-tight mt-1.5 whitespace-nowrap">1599-8898</div>
            <div className="text-[11.5px] text-slate-500 mt-1">평일 09:00 ~ 18:00 · 주말·공휴일 휴무</div>
            <button onClick={()=>alert('채팅 상담을 시작합니다.')} className="mt-3 w-full h-9 rounded-lg border border-slate-200 text-[12.5px] font-semibold text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF] transition inline-flex items-center justify-center gap-1.5"><Icon name="chatBubble" className="w-3.5 h-3.5" sw={2}/>채팅 상담</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

const Frame25 = () => (
  <FrameShell title="25 비즈문자 시안 25 · 문자 전송결과">
    <DashboardLayout active="res" activeChild="문자 전송 결과" crumbs={['홈','전송결과','문자 전송 결과']} title="문자 전송 결과" sub="문자 발송 결과를 확인하세요." promo={true}>
      <SendResultsBody channel="sms"/>
    </DashboardLayout>
  </FrameShell>
);
const Frame26 = () => (
  <FrameShell title="26 비즈문자 시안 26 · 문자 전송결과">
    <DashboardLayout active="res" activeChild="문자 전송 결과" crumbs={['홈','전송결과','문자 전송 결과']} title="문자 전송 결과" sub="문자 발송 결과를 확인하세요." promo={true}>
      <SendResultsBody channel="sms"/>
    </DashboardLayout>
  </FrameShell>
);
const Frame43 = () => (
  <FrameShell title="43 비즈문자 시안 43 · 알림톡 전송결과">
    <DashboardLayout active="res" activeChild="알림톡" crumbs={['홈','전송결과','알림톡 전송결과']} title="알림톡 전송결과" sub="카카오 알림톡·친구톡 발송 결과를 확인하세요." promo={true}>
      <SendResultsBody channel="alim"/>
    </DashboardLayout>
  </FrameShell>
);
/* kind: 단문(SMS) / 장문(LMS) / 멀티(MMS) · status: 예약대기 / 전송취소 */
const RES_DATA = [
  {id:1,  dt:'2026-06-02 14:00', reqDt:'2026-06-01 17:22', from:'15998898', title:'상품 출고 안내',          cnt:320,  type:'일반문자', kind:'단문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 주문하신 상품이 오늘 출고되었습니다. 배송조회는 마이페이지에서 확인하실 수 있습니다.'},
  {id:2,  dt:'2026-06-03 09:00', reqDt:'2026-06-01 10:05', from:'15998898', title:'6월 정기 뉴스레터',        cnt:2300, type:'일반문자', kind:'장문', repeat:'매주 월요일', status:'예약대기', content:'[비즈SMS] 6월 정기 뉴스레터가 도착했습니다. 이번 달 알찬 소식을 확인해 보세요!'},
  {id:3,  dt:'2026-06-04 10:00', reqDt:'2026-06-02 09:14', from:'15998898', title:'월초 결제 안내',           cnt:450,  type:'일반문자', kind:'단문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 6월 정기 결제 예정 안내입니다. 등록된 결제수단으로 자동 결제됩니다.'},
  {id:4,  dt:'2026-06-05 12:00', reqDt:'2026-06-02 15:48', from:'15998898', title:'여름 프로모션 할인 안내',   cnt:5200, type:'광고 문자', kind:'멀티', repeat:'—',        status:'예약대기', content:'(광고)[비즈SMS] 여름맞이 최대 30% 할인! 지금 바로 확인하세요. 무료수신거부 080-000-0000'},
  {id:5,  dt:'2026-06-06 08:30', reqDt:'2026-06-03 11:30', from:'15998898', title:'정기 점검 사전 안내',       cnt:120,  type:'일반문자', kind:'장문', repeat:'매월 15일',  status:'예약대기', content:'[비즈SMS] 시스템 정기 점검 안내입니다. 점검 시간 동안 서비스 이용이 일시 제한됩니다.'},
  {id:6,  dt:'2026-06-08 13:00', reqDt:'2026-06-04 16:02', from:'15998898', title:'신규 회원 환영 메시지',     cnt:88,   type:'일반문자', kind:'단문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 가입을 환영합니다! 첫 발송 5,000건을 무료로 드립니다.'},
  {id:7,  dt:'2026-06-09 09:30', reqDt:'2026-06-04 09:41', from:'15998898', title:'멤버십 포인트 적립 안내',   cnt:1740, type:'일반문자', kind:'장문', repeat:'—',        status:'전송취소', content:'[비즈SMS] 이번 달 적립된 멤버십 포인트를 확인해 보세요. 유효기간 내 사용 바랍니다.'},
  {id:8,  dt:'2026-06-10 15:00', reqDt:'2026-06-05 14:18', from:'15998898', title:'주말 한정 쿠폰 발송',       cnt:6100, type:'광고 문자', kind:'멀티', repeat:'매주 금요일', status:'예약대기', content:'(광고)[비즈SMS] 주말 한정! 전 상품 15% 쿠폰 증정. 무료수신거부 080-000-0000'},
  {id:9,  dt:'2026-06-12 10:00', reqDt:'2026-06-06 13:07', from:'15998898', title:'배송 지연 안내',           cnt:230,  type:'일반문자', kind:'단문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 일부 지역 배송이 지연되고 있습니다. 양해 부탁드립니다.'},
  {id:10, dt:'2026-06-13 11:00', reqDt:'2026-06-07 10:55', from:'15998898', title:'설문 참여 요청',           cnt:980,  type:'일반문자', kind:'장문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 서비스 개선을 위한 짧은 설문에 참여해 주세요. 참여자 추첨 경품 증정!'},
  {id:11, dt:'2026-06-15 16:30', reqDt:'2026-06-08 09:22', from:'15998898', title:'재입고 알림',             cnt:412,  type:'일반문자', kind:'단문', repeat:'—',        status:'예약대기', content:'[비즈SMS] 관심 상품이 재입고되었습니다. 품절 전 서둘러 주문하세요.'},
  {id:12, dt:'2026-06-17 09:00', reqDt:'2026-06-09 15:31', from:'15998898', title:'6월 신상품 카탈로그',      cnt:7300, type:'광고 문자', kind:'멀티', repeat:'—',        status:'예약대기', content:'(광고)[비즈SMS] 6월 신상품 카탈로그가 도착했습니다. 지금 확인하세요. 무료수신거부 080-000-0000'},
  {id:13, dt:'2026-06-19 14:00', reqDt:'2026-06-10 11:09', from:'15998898', title:'정기 결제 영수증',         cnt:540,  type:'일반문자', kind:'장문', repeat:'매월 19일',  status:'예약대기', content:'[비즈SMS] 6월 정기 결제가 완료되었습니다. 영수증은 마이페이지에서 확인하세요.'},
];
window.RES_DATA = RES_DATA;

/* 일(日) 단위 기간 조회 — dir:'future'(예약) | 'past'(전송결과) */
const fmtDay = (d)=>d.toISOString().slice(0,10);
const useDayRange = (defDays=30, dir='future')=>{
  const today = new Date();
  const other = new Date(today); other.setDate(other.getDate()+(dir==='past'?-(defDays-1):(defDays-1)));
  const [from, setFrom] = React.useState(fmtDay(dir==='past'?other:today));
  const [to, setTo]     = React.useState(fmtDay(dir==='past'?today:other));
  const [preset, setPreset] = React.useState(defDays);
  const apply = (days)=>{ const t=new Date(); const o=new Date(t); o.setDate(o.getDate()+(dir==='past'?-(days-1):(days-1))); if(dir==='past'){ setFrom(fmtDay(o)); setTo(fmtDay(t)); } else { setFrom(fmtDay(t)); setTo(fmtDay(o)); } setPreset(days); };
  const inRange = (day)=> day>=from && day<=to;     // 'YYYY-MM-DD' 문자열 비교
  return { from, to, preset, setFrom, setTo, setPreset, apply, inRange };
};
const DAY_PRESETS = [[1,'오늘'],[7,'7일'],[30,'1개월'],[90,'3개월']];

const DayRangeBar = ({dr, count, unit='건'}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-2.5 flex-wrap">
    <span className="text-[13px] font-bold text-slate-700">발송대상 기간</span>
    <input type="date" value={dr.from} max={dr.to} onChange={e=>{dr.setFrom(e.target.value); dr.setPreset('');}} className="h-9 px-2.5 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/>
    <span className="text-slate-400 text-[13px]">~</span>
    <input type="date" value={dr.to} min={dr.from} onChange={e=>{dr.setTo(e.target.value); dr.setPreset('');}} className="h-9 px-2.5 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/>
    <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden">
      {DAY_PRESETS.map(([k,l],i)=>(
        <button key={k} onClick={()=>dr.apply(k)} className={"h-9 px-3.5 text-[12.5px] font-bold transition "+(i>0?'border-l border-slate-200 ':'')+(dr.preset===k?'bg-[#3366FF] text-white':'bg-white text-slate-600 hover:bg-slate-50')}>{l}</button>
      ))}
    </div>
    <button onClick={()=>alert(dr.from+' ~ '+dr.to+' 내역을 조회합니다.')} className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition inline-flex items-center gap-1.5"><Icon name="search" className="w-3.5 h-3.5" sw={2.4}/>조회하기</button>
    <span className="ml-auto text-[12px] text-slate-400">{count}{unit}</span>
  </div>
);

/* 문자종류(단문/장문/멀티) 뱃지 */
const KindBadge = ({kind}) => {
  const map = { '단문':'border-slate-300 text-slate-600 bg-slate-50', '장문':'border-[#BFD4FF] text-[#3366FF] bg-[#EFF6FF]', '멀티':'border-violet-200 text-violet-600 bg-violet-50', '알림톡':'border-amber-300 text-amber-700 bg-amber-50', '친구톡':'border-yellow-400 text-yellow-800 bg-yellow-50' };
  return <span className={`inline-flex items-center px-1.5 h-[18px] rounded text-[10.5px] font-bold border whitespace-nowrap ${map[kind]||map['단문']}`}>{kind}</span>;
};

const byteLen = (s='') => { let n=0; for(const ch of s){ n += ch.charCodeAt(0)>127?2:1; } return n; };
const SAMPLE_RECIPS = [
  ['김민수','010-2896-1360'],['이서연','010-3214-5879'],['박지훈','010-7745-1023'],
  ['최예은','010-5532-8841'],['정우성','010-9087-2210'],['한지민','010-4421-7788'],
  ['윤도현','010-6610-3357'],['장하늘','010-2284-9901'],
];

const Frame27 = () => {
  const { goto } = useNav();
  const dr = useDayRange(30);
  const [titleQ, setTitleQ] = React.useState('');
  const [list, setList] = React.useState(RES_DATA);
  const [detailId, setDetailId] = React.useState(null);
  const [page, setPage] = React.useState(1);
  // 상세 — 메시지 내용 편집 / 문자저장
  const [content, setContent] = React.useState('');
  const [saveTitle, setSaveTitle] = React.useState('');
  // 예약정보 수정 모달
  const [editOpen, setEditOpen] = React.useState(false);
  const [eform, setEform] = React.useState({title:'',date:'',time:'',from:''});
  const setEf = (k,v) => setEform(f=>({...f,[k]:v}));
  // 예약목록(수신자)
  const [recips, setRecips] = React.useState([]);
  const [recipSel, setRecipSel] = React.useState({});
  const [recipQ, setRecipQ] = React.useState('');
  const [recipField, setRecipField] = React.useState('수신번호');
  const recipNext = React.useRef(100);

  const today = new Date().toISOString().slice(0,10);
  const PAGE_SIZE = 7;
  const filtered = list.filter(r => dr.inRange(r.dt.slice(0,10)) && (!titleQ.trim() || r.title.includes(titleQ.trim())));
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  React.useEffect(()=>{ if(page>pageCount) setPage(pageCount); }, [pageCount, page]);
  const pageRows = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const selected = list.find(r => r.id === detailId) || null;
  const cancelled = selected && selected.status==='전송취소';
  const stats = [
    ['예약 발송',     list.filter(r=>r.status==='예약대기').length,                       'clock'],
    ['오늘 발송 예정', list.filter(r=>r.dt.slice(0,10)===today && r.status==='예약대기').length, 'calendar'],
    ['전송취소',      list.filter(r=>r.status==='전송취소').length,                        'closex'],
  ];
  // 예약취소 — 목록에서 삭제하지 않고 '전송취소' 상태로 표시
  const cancel = (r) => { if(confirm(`'${r.title}' 예약을 취소하시겠습니까?`)){ setList(l=>l.map(x=>x.id===r.id?{...x,status:'전송취소'}:x)); setTimeout(()=>alert('예약이 취소되었습니다.'),60); } };
  const openDetail = (r) => {
    setContent(r.content); setSaveTitle('');
    setRecips(SAMPLE_RECIPS.map((p,i)=>({id:i+1, name:p[0], phone:p[1]})));
    setRecipSel({}); setRecipQ(''); recipNext.current = 100;
    setEditOpen(false);
    setDetailId(r.id);
  };
  // 예약정보 수정(모달) — 메시지제목 / 예약전송일시 / 내번호
  const openEdit = () => { if(!selected) return; const [d,t]=selected.dt.split(' '); setEform({title:selected.title, date:d, time:t, from:selected.from}); setEditOpen(true); };
  const confirmEdit = () => {
    if(!eform.title.trim()){ alert('메시지 제목을 입력해 주세요.'); return; }
    if(!eform.date || !eform.time){ alert('예약전송일시를 입력해 주세요.'); return; }
    if(!eform.from.trim()){ alert('내번호를 입력해 주세요.'); return; }
    setList(l => l.map(x => x.id===detailId ? {...x, title:eform.title.trim(), dt:`${eform.date} ${eform.time}`, from:eform.from.trim()} : x));
    setEditOpen(false); setTimeout(()=>alert('예약정보가 수정되었습니다.'),60);
  };
  // 문자 수정 — 메시지 내용 저장
  const saveContent = () => { setList(l=>l.map(x=>x.id===detailId?{...x,content}:x)); alert('문자 내용이 수정되었습니다.'); };
  // 문자 저장 — 보관함에 템플릿으로 저장
  const saveTemplate = () => { if(!saveTitle.trim()){ alert('문자저장 제목을 입력해 주세요.'); return; } alert(`'${saveTitle.trim()}' 제목으로 문자가 저장되었습니다.`); setSaveTitle(''); };
  // 수신자 편집
  const editRecip = (id,k,v) => setRecips(rs=>rs.map(x=>x.id===id?{...x,[k]:v}:x));
  const delRecip  = (id) => setRecips(rs=>rs.filter(x=>x.id!==id));
  const addRecip  = () => { const id=recipNext.current++; setRecips(rs=>[{id,name:'',phone:''},...rs]); };
  const delChecked= () => { const ids=Object.keys(recipSel).filter(k=>recipSel[k]).map(Number); if(!ids.length){ alert('삭제할 수신자를 선택해 주세요.'); return; } if(confirm(`선택한 ${ids.length}명을 삭제하시겠습니까?`)){ setRecips(rs=>rs.filter(x=>!ids.includes(x.id))); setRecipSel({}); } };
  const recipFiltered = recips.filter(rc => { const q=recipQ.trim(); if(!q) return true; return recipField==='이름' ? rc.name.includes(q) : rc.phone.replace(/-/g,'').includes(q.replace(/-/g,'')); });
  const allChecked = recipFiltered.length>0 && recipFiltered.every(rc=>recipSel[rc.id]);
  const toggleAll = () => { if(allChecked){ setRecipSel({}); } else { const m={}; recipFiltered.forEach(rc=>m[rc.id]=true); setRecipSel(m); } };

  const guide = [
    <>예약시간 <strong className="text-slate-900">직전까지</strong> 조회되며, 예약시간 이후에는 <strong className="text-slate-900">전송결과</strong>에서 확인하시기 바랍니다.</>,
    <>예약취소는 예약목록에서 <strong className="text-slate-900">예약취소</strong> 버튼을 클릭하시면 되며, 상태가 <strong className="text-slate-900">전송취소</strong>로 변경됩니다.</>,
    <><strong className="text-slate-900">상세보기 → 수정하기</strong> 로 메시지 제목·예약전송일시·내번호를 변경할 수 있습니다.</>,
    <>예약시간 <strong className="text-red-500">10분 전부터</strong>는 예약취소 및 수정이 안되니, 미리 수정하시기 바랍니다.</>,
  ];

  const DetailRow = ({label, children}) => (
    <div className="flex items-start justify-between gap-3 py-1.5 text-[12px]">
      <span className="text-slate-500 shrink-0">{label}</span>
      <span className="text-slate-800 font-semibold text-right num">{children}</span>
    </div>
  );

  return (
  <FrameShell title="27 비즈문자 시안 27 · 예약관리">
    <DashboardLayout active="res" activeChild="예약 관리" crumbs={['홈','전송결과','예약관리']} title="예약관리" sub="예약된 발송 일정을 관리하세요." promo={false}>
      {/* 이용안내 */}
      <details className="mt-5 rounded-xl border border-slate-200 bg-white overflow-hidden group" open>
        <summary className="px-5 py-3 bg-slate-50 flex items-center justify-between gap-2 cursor-pointer list-none select-none">
          <div className="flex items-center gap-2">
            <Icon name="info" className="w-4 h-4 text-[#3366FF]"/><span className="text-[14px] font-bold text-slate-900">이용안내</span>
          </div>
          <Icon name="chevD" className="w-4 h-4 text-slate-500 transition group-open:rotate-180" sw={2}/>
        </summary>
        <div className="p-5 grid grid-cols-2 gap-x-8 gap-y-2.5 border-t border-slate-200">
          {guide.map((g,i)=>(
            <div key={i} className="flex gap-2 text-[12.5px] text-slate-700 leading-relaxed">
              <GuideDot/><span>{g}</span>
            </div>
          ))}
        </div>
      </details>

      {/* 컴팩트 통계 — 예약발송 / 오늘 발송예정 / 전송취소 (이용안내 하단) */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {stats.map(([l,v,ic])=>(
          <div key={l} className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500 whitespace-nowrap"><Icon name={ic} className="w-3.5 h-3.5 text-slate-400" sw={2}/>{l}</span>
            <span className="text-[16px] font-bold num text-slate-900">{v}<span className="text-[11px] font-medium text-slate-400 ml-0.5">건</span></span>
          </div>
        ))}
      </div>

      {/* 본문 — 예약 발송 목록 | 예약정보 상세 | 예약목록 (3컬럼) */}
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns: selected ? '1.8fr 1.2fr 1fr' : '1fr'}}>
        <div className="space-y-3 min-w-0">
          <DayRangeBar dr={dr} count={filtered.length} unit="건"/>

          {/* 메시지제목 검색 */}
          <div className="rounded-xl border border-slate-200 bg-white p-3 flex items-center gap-2 flex-wrap">
            <div className="px-3 h-9 rounded-md border border-slate-200 bg-slate-50 text-[12.5px] font-semibold text-slate-600 inline-flex items-center whitespace-nowrap">메시지제목</div>
            <div className="relative flex-1 min-w-[180px]">
              <input value={titleQ} onChange={e=>{setTitleQ(e.target.value); setPage(1);}} placeholder="예약 메시지 제목으로 검색" className="w-full h-9 pl-3 pr-8 rounded-md border border-slate-200 text-[12.5px]"/>
              {titleQ && <button onClick={()=>setTitleQ('')} className="absolute right-2 top-2 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5"/></button>}
            </div>
            <button className="h-9 px-4 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="search" className="w-3.5 h-3.5"/>검색</button>
          </div>

          {/* 예약 발송 목록 */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <div className="text-[13px] font-bold text-slate-800">예약 발송 목록 <span className="text-slate-400 font-medium num">({filtered.length})</span></div>
              <button onClick={()=>goto(16)} className="h-8 px-3 rounded-md bg-[#3366FF] text-white text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="plus" className="w-3 h-3" sw={2.4}/>예약 발송</button>
            </div>
            <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px]">
                <tr>{['전송예정일시','종류','메시지제목','총전송','상태','상세보기','예약취소'].map(h=><th key={h} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {pageRows.map(r=>{
                  const isCancel = r.status==='전송취소';
                  return (
                  <tr key={r.id} className={`border-t border-slate-100 ${detailId===r.id?'bg-[#F5F9FF]':''} ${isCancel?'opacity-60':''}`}>
                    <td className="px-4 py-3 num font-semibold text-slate-800">
                    <div className="whitespace-nowrap">{r.dt.slice(0,10)}</div>
                    <div className="whitespace-nowrap text-slate-500 text-[11px] font-normal">{r.dt.slice(11)}</div>
                  </td>
                    <td className="px-4 py-3"><KindBadge kind={r.kind}/></td>
                    <td className="px-4 py-3 text-slate-700">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Pill tone={r.type==='광고 문자'?'amber':'blue'}>{r.type==='광고 문자'?'광고':'일반'}</Pill>
                        <span className="font-medium text-slate-800">{r.title}</span>
                        {r.repeat!=='—' && <span className="inline-flex items-center gap-0.5 text-[10.5px] text-amber-600 font-semibold whitespace-nowrap"><Icon name="refresh" className="w-3 h-3" sw={2}/>{r.repeat}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 num text-slate-700 whitespace-nowrap">{r.cnt.toLocaleString()}건</td>
                    <td className="px-4 py-3"><Pill tone={isCancel?'red':'green'}>{r.status}</Pill></td>
                    <td className="px-4 py-3"><button onClick={()=>openDetail(r)} className={`px-2.5 h-7 rounded-md border text-[11.5px] font-semibold inline-flex items-center gap-1 transition whitespace-nowrap ${detailId===r.id?'border-[#3366FF] text-[#3366FF] bg-[#EFF6FF]':'border-slate-200 text-slate-700 hover:border-[#3366FF] hover:text-[#3366FF]'}`}><Icon name="eye" className="w-3 h-3"/>상세보기</button></td>
                    <td className="px-4 py-3">
                      {isCancel
                        ? <span className="px-2.5 h-7 rounded-md border border-slate-200 text-[11.5px] font-semibold text-slate-400 inline-flex items-center gap-1 whitespace-nowrap bg-slate-50">취소완료</span>
                        : <button onClick={()=>cancel(r)} className="px-2.5 h-7 rounded-md border border-red-200 text-[11.5px] font-semibold text-red-600 inline-flex items-center gap-1 hover:bg-red-50 transition whitespace-nowrap"><Icon name="closex" className="w-3 h-3" sw={2}/>예약취소</button>}
                    </td>
                  </tr>
                  );
                })}
                {filtered.length===0 && <tr className="border-t border-slate-100"><td colSpan={7} className="px-4 py-14 text-center text-[12.5px] text-slate-400">기간 내 예약 전송내역이 없습니다.</td></tr>}
              </tbody>
            </table>
            </div>

            {/* 페이지네이션 — 처음/이전/페이지/다음/마지막 */}
            {filtered.length>0 && (
              <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-center gap-1.5">
                <PgBtn disabled={page===1} onClick={()=>setPage(1)} label="처음"/>
                <PgBtn disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} label="이전"/>
                <div className="flex items-center gap-1 px-1">
                  {Array.from({length:pageCount},(_,i)=>i+1).map(n=>(
                    <button key={n} onClick={()=>setPage(n)} className={`min-w-[28px] h-7 px-2 rounded-md text-[12px] font-bold transition ${n===page?'bg-[#3366FF] text-white':'text-slate-600 hover:bg-slate-100'}`}>{n}</button>
                  ))}
                </div>
                <PgBtn disabled={page===pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))} label="다음"/>
                <PgBtn disabled={page===pageCount} onClick={()=>setPage(pageCount)} label="마지막"/>
              </div>
            )}
          </div>
        </div>

        {/* 예약정보 상세 (가운데 컬럼) */}
        {selected && (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden self-start">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
              <h3 className="text-[14px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name="eye" className="w-4 h-4 text-[#3366FF]" sw={2.2}/>예약정보 상세</h3>
              <button onClick={()=>setDetailId(null)} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4"/></button>
            </div>
            <div className="p-4 space-y-3">
              {/* 예약정보 요약 + 수정하기 버튼 */}
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-50/70 divide-y divide-slate-200/70">
                  <div className="flex items-center justify-between gap-3 py-1.5 text-[12px]">
                    <span className="text-slate-500 shrink-0">예약번호</span>
                    <span className="font-bold num text-[#3366FF]">R{String(selected.id).padStart(6,'0')}</span>
                  </div>
                  <DetailRow label="메시지제목">{selected.title}</DetailRow>
                  <DetailRow label="예약의뢰일시">{selected.reqDt}</DetailRow>
                  <DetailRow label="예약전송일시">{selected.dt}</DetailRow>
                  <DetailRow label="전송구분">{selected.repeat==='—'?'예약':'반복예약'}</DetailRow>
                  <DetailRow label="메시지종류"><KindBadge kind={selected.kind}/></DetailRow>
                  <DetailRow label="총 발송">{selected.cnt.toLocaleString()}건</DetailRow>
                  <DetailRow label="내번호">{selected.from}</DetailRow>
                  <div className="flex items-center justify-between gap-3 py-1.5 text-[12px]">
                    <span className="text-slate-500 shrink-0">상태</span>
                    <Pill tone={cancelled?'red':'green'}>{selected.status}</Pill>
                  </div>
                </div>
                <div className="px-3.5 py-2.5 border-t border-slate-200 flex justify-end bg-white">
                  <button onClick={openEdit} disabled={cancelled} className={`h-9 px-4 rounded-md text-[12.5px] font-bold inline-flex items-center gap-1.5 transition ${cancelled?'bg-slate-100 text-slate-400 cursor-not-allowed':'bg-[#3366FF] text-white hover:bg-[#2855dd]'}`}><Icon name="edit" className="w-3.5 h-3.5" sw={2.2}/>수정하기</button>
                </div>
              </div>

              {/* 메시지 내용 — 핸드폰 문자 느낌 (한눈에 보이게 · 수정 가능) */}
              <div>
                <div className="flex items-center gap-1.5 mb-1.5"><span className="w-1 h-3.5 rounded bg-[#3366FF]"></span><span className="text-[12.5px] font-bold text-slate-800">메시지 내용</span><span className="text-[10.5px] text-slate-400 ml-auto num">{byteLen(content)} / 2000 byte</span></div>
                <div className="rounded-[20px] border border-slate-200 bg-slate-100 p-3">
                  <div className="flex items-center justify-between px-1 pb-2">
                    <span className="text-[10.5px] font-bold text-slate-500">메시지</span>
                    <span className="text-[10px] text-slate-400 num">{selected.from}</span>
                  </div>
                  <div className="flex justify-start">
                    <div className="relative max-w-[88%] w-full">
                      <div className="rounded-2xl rounded-tl-md bg-white border border-slate-200 shadow-sm px-3 py-2.5">
                        <textarea
                          value={content}
                          onChange={e=>setContent(e.target.value)}
                          disabled={cancelled}
                          rows={Math.min(8, Math.max(3, content.split('\n').length+1))}
                          placeholder="메시지 내용을 입력하세요."
                          className="w-full bg-transparent text-[12.5px] text-slate-800 leading-relaxed resize-none outline-none placeholder:text-slate-300 disabled:text-slate-400 max-h-[200px] overflow-y-auto"
                        />
                      </div>
                      <div className="mt-1 pl-1 text-[10px] text-slate-400 num">{selected.dt}</div>
                    </div>
                  </div>
                </div>
                <input value={saveTitle} onChange={e=>setSaveTitle(e.target.value)} placeholder="문자저장 제목을 입력하세요." disabled={cancelled} className="mt-2 w-full h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none disabled:bg-slate-50"/>
                <div className="mt-2 flex gap-2">
                  <button onClick={saveContent} disabled={cancelled} className={`flex-1 h-9 rounded-md text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 transition ${cancelled?'bg-slate-100 text-slate-400 cursor-not-allowed':'bg-[#3366FF] text-white hover:bg-[#2855dd]'}`}><Icon name="refresh" className="w-3.5 h-3.5" sw={2.2}/>문자 수정</button>
                  <button onClick={saveTemplate} disabled={cancelled} className={`flex-1 h-9 rounded-md text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 transition border ${cancelled?'border-slate-200 text-slate-400 cursor-not-allowed':'border-[#3366FF] text-[#3366FF] hover:bg-[#EFF6FF]'}`}><Icon name="download" className="w-3.5 h-3.5" sw={2.2}/>문자 저장</button>
                </div>
              </div>

              {cancelled && <div className="rounded-lg bg-red-50 border border-red-100 px-3.5 py-2.5 text-[11.5px] text-red-600 flex gap-1.5 leading-relaxed"><Icon name="alert" className="w-4 h-4 shrink-0 mt-px" sw={2}/>전송취소된 예약은 수정할 수 없습니다.</div>}

              <div className="flex gap-2">
                <button onClick={()=>cancel(selected)} disabled={cancelled} className={`flex-1 h-10 rounded-md border text-[13px] font-bold transition ${cancelled?'border-slate-200 text-slate-400 cursor-not-allowed':'border-red-200 text-red-600 hover:bg-red-50'}`}>예약취소</button>
                <button onClick={()=>setDetailId(null)} className="flex-1 h-10 rounded-md border border-slate-200 text-slate-700 text-[13px] font-bold hover:bg-slate-50 transition">닫기</button>
              </div>
            </div>
          </div>
        )}

        {/* 예약목록(수신자) — 이름·수신번호 직접 수정 (오른쪽 컬럼) */}
        {selected && (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden self-start">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-3 flex-wrap">
            <div className="text-[13px] font-bold text-slate-800 inline-flex items-center gap-1.5">
              <Icon name="users" className="w-4 h-4 text-[#3366FF]" sw={2}/>예약목록 <span className="text-slate-400 font-medium num">({recips.length}명)</span>
              <span className="text-[11px] text-slate-400 font-normal hidden sm:inline">· 이름·수신번호를 직접 수정할 수 있습니다</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <select value={recipField} onChange={e=>setRecipField(e.target.value)} className="h-9 pl-3 pr-8 rounded-md border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-600 appearance-none focus:border-[#3366FF] outline-none">
                  <option>수신번호</option><option>이름</option>
                </select>
                <Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
              </div>
              <div className="relative flex-1 min-w-[110px]">
                <input value={recipQ} onChange={e=>setRecipQ(e.target.value)} placeholder="검색어 입력" className="h-9 w-full pl-3 pr-8 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/>
                {recipQ && <button onClick={()=>setRecipQ('')} className="absolute right-2 top-2 w-5 h-5 grid place-items-center rounded text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-3.5 h-3.5"/></button>}
              </div>
              <button className="h-9 px-3.5 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="search" className="w-3.5 h-3.5"/>검색</button>
            </div>
          </div>
          <div className="max-h-[340px] overflow-y-auto">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px] sticky top-0 z-10">
                <tr>
                  <th className="w-8 px-2 py-2.5"><input type="checkbox" checked={allChecked} onChange={toggleAll} className="w-4 h-4 accent-[#3366FF] align-middle"/></th>
                  <th className="text-left px-2 py-2.5 font-semibold w-[36%]">이름</th>
                  <th className="text-left px-2 py-2.5 font-semibold">수신번호</th>
                  <th className="w-9 px-1 py-2.5"></th>
                </tr>
              </thead>
              <tbody>
                {recipFiltered.map(rc=>(
                  <tr key={rc.id} className="border-t border-slate-100 hover:bg-slate-50/50">
                    <td className="px-2 py-2 align-middle"><input type="checkbox" checked={!!recipSel[rc.id]} onChange={()=>setRecipSel(s=>({...s,[rc.id]:!s[rc.id]}))} className="w-4 h-4 accent-[#3366FF] align-middle"/></td>
                    <td className="px-2 py-2"><input value={rc.name} onChange={e=>editRecip(rc.id,'name',e.target.value)} placeholder="이름" className="w-full h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none"/></td>
                    <td className="px-2 py-2"><input value={rc.phone} onChange={e=>editRecip(rc.id,'phone',e.target.value)} placeholder="010-0000-0000" className="w-full h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/></td>
                    <td className="px-1 py-2 text-right"><button onClick={()=>delRecip(rc.id)} className="w-8 h-8 grid place-items-center rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 transition"><Icon name="trash" className="w-3.5 h-3.5" sw={2}/></button></td>
                  </tr>
                ))}
                {recipFiltered.length===0 && <tr className="border-t border-slate-100"><td colSpan={4} className="px-4 py-12 text-center text-[12.5px] text-slate-400">수신자가 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <button onClick={delChecked} className="h-9 px-3.5 rounded-md border border-red-200 text-red-600 text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:bg-red-50 transition"><Icon name="trash" className="w-3.5 h-3.5" sw={2}/>선택삭제</button>
              <span className="text-[11.5px] text-slate-400">체크된 수신번호를 삭제합니다.</span>
            </div>
            <button onClick={addRecip} className="h-9 px-3.5 rounded-md border border-slate-200 text-slate-700 text-[12.5px] font-bold inline-flex items-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition"><Icon name="plus" className="w-3.5 h-3.5" sw={2.2}/>수신자 추가</button>
          </div>
          </div>
        )}
      </div>

      {/* 예약정보 수정 모달 — 메시지제목 / 예약전송일시 / 내번호 */}
      {editOpen && selected && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onClick={()=>setEditOpen(false)}></div>
          <div className="relative w-full max-w-[460px] rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <h3 className="text-[15px] font-bold text-slate-900 inline-flex items-center gap-1.5"><Icon name="edit" className="w-4 h-4 text-[#3366FF]" sw={2.2}/>예약정보 수정</h3>
              <button onClick={()=>setEditOpen(false)} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100"><Icon name="closex" className="w-4 h-4"/></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">메시지제목</label>
                <input value={eform.title} onChange={e=>setEf('title',e.target.value)} placeholder="메시지 제목을 입력하세요." className="w-full h-10 px-3 rounded-lg border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">예약전송일시</label>
                <div className="flex gap-2">
                  <input type="date" value={eform.date} onChange={e=>setEf('date',e.target.value)} className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-[13px] num focus:border-[#3366FF] outline-none"/>
                  <input type="time" value={eform.time} onChange={e=>setEf('time',e.target.value)} className="w-[110px] h-10 px-3 rounded-lg border border-slate-200 text-[13px] num focus:border-[#3366FF] outline-none"/>
                </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">내번호</label>
                <div className="flex gap-2">
                  <input value={eform.from} onChange={e=>setEf('from',e.target.value)} className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-[13px] num focus:border-[#3366FF] outline-none"/>
                  <button onClick={()=>alert('발신번호 목록에서 선택합니다.')} className="h-10 px-4 rounded-lg border border-slate-200 text-[12.5px] font-bold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition whitespace-nowrap">선택</button>
                </div>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-slate-100 flex justify-center gap-2.5 bg-slate-50/50">
              <button onClick={confirmEdit} className="h-11 px-9 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">확인</button>
              <button onClick={()=>setEditOpen(false)} className="h-11 px-9 rounded-lg border border-slate-300 text-slate-600 text-[14px] font-bold hover:bg-white transition">취소</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  </FrameShell>
  );
};
const PgBtn = ({disabled, onClick, label}) => (
  <button onClick={onClick} disabled={disabled} className={`h-7 px-2.5 rounded-md text-[12px] font-semibold border transition ${disabled?'border-slate-100 text-slate-300 cursor-not-allowed':'border-slate-200 text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF]'}`}>{label}</button>
);

Object.assign(window, {Frame14,Frame15,Frame16,Frame17,Frame18,Frame19,Frame20,Frame21,Frame22,Frame23,Frame24,Frame25,Frame26,Frame27,Frame43});
