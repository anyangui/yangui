/* Biz SMS — Frames 28~40 (more dashboard pages: 주소록·고객센터·마이페이지) */

/* ── Frame 28 — 주소록 등록 ── */
const Frame28 = () => {
  const { goto } = useNav();
  const [mode, setMode] = React.useState('single'); // single | excel | import
  const [form, setForm] = React.useState({ name:'', phone:'', email:'', group:'', memo:'' });
  const [added, setAdded] = React.useState([]);
  const [toast, setToast] = React.useState('');
  const [file, setFile] = React.useState(null);
  const [dragOver, setDragOver] = React.useState(false);
  const fileRef = React.useRef(null);

  const flash = (m)=>{ setToast(m); setTimeout(()=>setToast(''), 2200); };
  const setF = (k,v)=>setForm(f=>({...f,[k]:v}));

  const register = () => {
    if (!form.name.trim() || !form.phone.trim()) { flash('이름과 전화번호를 입력해 주세요.'); return; }
    setAdded(a=>[{ ...form, id:Date.now() }, ...a].slice(0,5));
    flash(`'${form.name}' 연락처가 등록되었습니다.`);
    setForm({ name:'', phone:'', email:'', group:'', memo:'' });
  };

  const pickFile = (f) => { if (f) { setFile(f); flash(`'${f.name}' 파일이 선택되었습니다.`); } };
  const upload = () => { if (!file) return; flash(`'${file.name}' 업로드를 시작합니다. 처리 후 결과를 알려드립니다.`); setTimeout(()=>setFile(null), 600); };

  const downloadSample = () => {
    const csv = '이름,전화번호,이메일,그룹\n홍길동,010-1234-5678,hong@email.com,VIP 고객\n김철수,010-2345-6789,kim@email.com,신규 고객\n';
    const blob = new Blob(['\uFEFF'+csv], { type:'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = '주소록_샘플양식.csv'; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    flash('샘플 엑셀 양식을 다운로드했습니다.');
  };

  const MODES = [
    { k:'single', ic:'user',    t:'개별 등록',        d:'한 명씩 직접 입력' },
    { k:'excel',  ic:'upload',  t:'엑셀 일괄 등록',    d:'CSV / XLSX 파일 업로드' },
    { k:'import', ic:'contact', t:'주소록에서 가져오기', d:'Google / Outlook 연동' },
  ];

  return (
  <FrameShell title="28 비즈문자 시안 28 · 주소록 등록">
    <DashboardLayout active="addr" activeChild="주소록 등록" crumbs={['홈','주소록','주소록 등록']} title="주소록 등록" sub="새로운 연락처를 추가하거나 엑셀로 일괄 등록하세요." promo={false}>
      {/* 이용안내 — 주소록 등록 안내 (등록 방식 선택 위) */}
      <details className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden group" open>
        <summary className="px-5 py-3 bg-slate-50 flex items-center justify-between gap-2 cursor-pointer list-none select-none">
          <div className="flex items-center gap-2">
            <Icon name="info" className="w-4 h-4 text-[#3366FF]"/>
            <span className="text-[14px] font-bold text-slate-900">이용안내</span>
          </div>
          <Icon name="chevD" className="w-4 h-4 text-slate-500 transition group-open:rotate-180" sw={2}/>
        </summary>
        <div className="p-5 space-y-2.5 text-[12.5px] text-slate-700 leading-relaxed border-t border-slate-200">
          <div className="flex gap-2"><GuideDot/><span><strong className="text-slate-900">개별 등록</strong>은 한 명씩, <strong className="text-slate-900">엑셀 일괄 등록</strong>은 샘플 양식(이름·전화번호·그룹·메모)에 맞춰 한 번에 등록할 수 있습니다.</span></div>
          <div className="flex gap-2"><GuideDot/><span>이미 등록된 번호는 <strong className="text-slate-900">중복 확인 후 자동 제외</strong>되며, 잘못된 형식의 번호는 등록 시 안내해 드립니다.</span></div>
          <div className="flex gap-2"><GuideDot/><span>080 ARS수신거부로 등록된 수신거부번호는 주소록에 등록해도 발송 시 자동 제외됩니다.</span></div>
          <div className="flex gap-2"><GuideDot/><span>등록이 어려우신 경우 <button onClick={()=>goto(42)} className="ml-0.5 inline-flex items-center gap-1 h-6 px-2.5 rounded-md bg-white border border-[#3366FF] text-[#3366FF] text-[11.5px] font-bold hover:bg-[#EFF6FF] transition align-middle"><Icon name="users" className="w-3 h-3" sw={2}/>주소록 등록대행</button> 서비스를 무료로 이용하실 수 있습니다.</span></div>
        </div>
      </details>
      {/* 등록 방식 선택 — 클릭 시 모드 전환 */}
      <div className="mt-5 grid grid-cols-3 gap-5">
        {MODES.map(m=>{
          const on = mode===m.k;
          return (
            <button key={m.k} onClick={()=>setMode(m.k)} className={`p-5 rounded-xl border-2 text-left transition flex items-center gap-3.5 ${on?'border-[#3366FF] bg-[#EFF6FF]':'border-slate-200 bg-white hover:border-slate-300'}`}>
              <Icon name={m.ic} className={`w-7 h-7 shrink-0 ${on?'text-[#3366FF]':'text-slate-400'}`}/>
              <div className="min-w-0">
                <div className="text-[15px] font-bold text-slate-900">{m.t}</div>
                <div className="mt-0.5 text-[12px] text-slate-500">{m.d}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 개별 등록 */}
      {mode==='single' && (
      <div className="mt-8 grid grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <h3 className="text-[14px] font-bold text-slate-900">개별 등록</h3>
          <div className="mt-4 space-y-3">
            {[['이름','홍길동','name'],['전화번호','010-0000-0000','phone'],['이메일','example@email.com (선택)','email']].map(([l,p,k])=>(
              <div key={l}><label className="text-[12px] font-semibold text-slate-600">{l}{(k==='name'||k==='phone')&&<span className="text-red-500"> *</span>}</label>
                <input value={form[k]} onChange={e=>setF(k,e.target.value)} className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder={p}/></div>
            ))}
            <div><label className="text-[12px] font-semibold text-slate-600">그룹</label>
              <select value={form.group} onChange={e=>setF('group',e.target.value)} className="mt-1 w-full h-11 px-3 rounded-lg border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]"><option value="">그룹 선택</option><option>VIP 고객</option><option>신규 고객</option><option>일반 회원</option></select>
            </div>
            <div><label className="text-[12px] font-semibold text-slate-600">메모</label><textarea value={form.memo} onChange={e=>setF('memo',e.target.value)} rows="3" className="mt-1 w-full p-3 rounded-lg border border-slate-200 text-[13px] outline-none focus:border-[#3366FF]" placeholder="메모 (선택)"/></div>
            <div className="flex gap-2">
              <button onClick={()=>setForm({ name:'', phone:'', email:'', group:'', memo:'' })} className="h-11 px-4 rounded-lg border border-slate-200 text-slate-600 text-[13.5px] font-bold hover:bg-slate-50">초기화</button>
              <button onClick={register} className="flex-1 h-11 rounded-lg bg-[#3366FF] text-white text-[13.5px] font-bold hover:bg-[#2855dd] transition">등록</button>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-6 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-bold text-slate-900">방금 등록한 연락처</h3>
              {added.length>0 && <button onClick={()=>goto(18)} className="text-[12px] font-bold text-[#3366FF] inline-flex items-center gap-1">주소록 관리 <Icon name="chevR" className="w-3 h-3" sw={2.4}/></button>}
            </div>
            {added.length===0 ? (
              <div className="mt-4 py-10 text-center text-[12.5px] text-slate-400">아직 등록한 연락처가 없습니다.<br/>왼쪽에서 정보를 입력하고 등록해 보세요.</div>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {added.map(c=>(
                  <li key={c.id} className="py-3 flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#3366FF] grid place-items-center text-[12px] font-bold shrink-0">{c.name.slice(0,1)}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-slate-800 truncate">{c.name} {c.group && <span className="ml-1 text-[11px] text-slate-400">· {c.group}</span>}</div>
                      <div className="text-[11.5px] text-slate-500 num truncate">{c.phone}{c.email && ` · ${c.email}`}</div>
                    </div>
                    <Icon name="check" className="w-4 h-4 text-emerald-500 shrink-0" sw={2.4}/>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      )}

      {/* 엑셀 일괄 등록 */}
      {mode==='excel' && (
      <div className="mt-8 grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div
            onDragOver={e=>{ e.preventDefault(); setDragOver(true); }}
            onDragLeave={()=>setDragOver(false)}
            onDrop={e=>{ e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]); }}
            onClick={()=>fileRef.current && fileRef.current.click()}
            className={`p-8 rounded-xl border-2 border-dashed text-center cursor-pointer transition ${dragOver?'border-[#3366FF] bg-[#EFF6FF]':'border-slate-300 bg-slate-50 hover:border-[#3366FF]'}`}>
            <Icon name="upload" className="w-9 h-9 mx-auto text-slate-400"/>
            <div className="mt-3 text-[14px] font-bold text-slate-800">엑셀 파일을 드래그하거나 클릭하여 업로드</div>
            <div className="mt-1 text-[11.5px] text-slate-500">.xlsx, .xls, .csv (최대 10MB)</div>
            <button type="button" onClick={e=>{ e.stopPropagation(); fileRef.current && fileRef.current.click(); }} className="mt-4 h-9 px-4 rounded-md bg-white border border-slate-200 text-[12.5px] font-semibold hover:border-[#3366FF] hover:text-[#3366FF] transition">파일 선택</button>
            <input ref={fileRef} type="file" accept=".csv,.xls,.xlsx" className="hidden" onChange={e=>pickFile(e.target.files?.[0])}/>
          </div>
          {file && (
            <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 grid place-items-center shrink-0"><Icon name="file" className="w-4 h-4" sw={2}/></span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-slate-800 truncate">{file.name}</div>
                <div className="text-[11.5px] text-slate-500 num">{(file.size/1024).toFixed(1)} KB</div>
              </div>
              <button onClick={()=>setFile(null)} className="w-7 h-7 grid place-items-center rounded-md text-slate-400 hover:bg-slate-100" aria-label="삭제"><Icon name="closex" className="w-3.5 h-3.5" sw={2.2}/></button>
              <button onClick={upload} className="h-9 px-4 rounded-lg bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition">업로드</button>
            </div>
          )}
        </div>
        <div className="p-5 rounded-xl border border-slate-200 bg-white">
          <div className="text-[13px] font-bold text-slate-900">📋 엑셀 양식 안내</div>
          <ul className="mt-2.5 space-y-1 text-[12px] text-slate-600 leading-relaxed list-disc list-inside">
            <li>첫 행은 헤더(이름, 전화번호, 이메일, 그룹)로 작성</li>
            <li>전화번호는 010-1234-5678 형식</li>
            <li>최대 50,000건까지 한 번에 업로드 가능</li>
          </ul>
          <button onClick={downloadSample} className="mt-3 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 text-[12px] font-semibold text-[#3366FF] hover:bg-[#F6F8FF] transition"><Icon name="download" className="w-3.5 h-3.5"/>샘플 엑셀 다운로드</button>
          <div className="mt-4 pt-4 border-t border-slate-100 text-[12px] text-slate-500">
            등록이 어려우신가요? <button onClick={()=>goto(42)} className="font-bold text-[#3366FF] hover:underline">주소록 등록대행</button>을 무료로 이용해 보세요.
          </div>
        </div>
      </div>
      )}

      {/* 주소록에서 가져오기 */}
      {mode==='import' && (
      <div className="mt-8 grid grid-cols-2 gap-6">
        {[
          { t:'Google 주소록', d:'Google 계정의 연락처를 불러옵니다.', tone:'blue' },
          { t:'Outlook 주소록', d:'Microsoft 계정의 연락처를 불러옵니다.', tone:'slate' },
        ].map(s=>(
          <div key={s.t} className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col">
            <span className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#3366FF] grid place-items-center"><Icon name="contact" className="w-5 h-5" sw={2}/></span>
            <div className="mt-3 text-[15px] font-bold text-slate-900">{s.t}</div>
            <p className="mt-1 text-[12.5px] text-slate-500 flex-1">{s.d}</p>
            <button onClick={()=>flash(`${s.t} 연동 화면으로 이동합니다. (데모)`)} className="mt-4 h-10 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold hover:bg-[#2855dd] transition inline-flex items-center justify-center gap-1.5">
              <Icon name="link" className="w-3.5 h-3.5" sw={2}/>연동하고 가져오기
            </button>
          </div>
        ))}
      </div>
      )}

      {/* 토스트 */}
      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-8 z-[70] px-4 py-3 rounded-xl bg-slate-900 text-white text-[13px] font-semibold shadow-[0_12px_32px_rgba(15,23,42,0.35)] inline-flex items-center gap-2 animate-[fadein_.15s_ease-out]">
          <Icon name="check" className="w-4 h-4 text-emerald-400" sw={2.4}/>{toast}
        </div>
      )}
    </DashboardLayout>
  </FrameShell>
  );
};

/* ── Frame 29 — 주소록 변형 (그룹 분포 차트) ── */
const Frame29 = () => (
  <FrameShell title="29 비즈문자 시안 29 · 주소록 분석">
    <DashboardLayout active="addr" activeChild="주소록 관리" crumbs={['홈','주소록','분석']} title="주소록 분석" sub="고객 분포와 그룹 구성을 한눈에 파악하세요." promo={false}>
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-1 p-6 rounded-xl border border-slate-200 bg-white">
          <h3 className="text-[14px] font-bold text-slate-900">그룹별 분포</h3>
          <div className="mt-5 grid place-items-center">
            <div className="relative w-[180px] h-[180px] rounded-full" style={{background:'conic-gradient(#3366FF 0 28%, #34D399 28% 50%, #F472B6 50% 68%, #FB923C 68% 82%, #A78BFA 82% 100%)'}}>
              <div className="absolute inset-6 bg-white rounded-full grid place-items-center">
                <div className="text-center"><div className="text-[10px] text-slate-500">총 연락처</div><div className="text-[22px] font-black num">4,827</div></div>
              </div>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-[12px] text-slate-700">
            {[['VIP 고객','324','7%','#3366FF'],['신규 고객','186','4%','#34D399'],['일반 회원','2,901','60%','#F472B6'],['휴면 회원','843','17%','#FB923C'],['이벤트 참여','573','12%','#A78BFA']].map(([l,c,p,col])=>(
              <div key={l} className="flex items-center justify-between"><span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:col}}/>{l}</span><span className="font-semibold num">{c} <span className="text-slate-400">({p})</span></span></div>
            ))}
          </div>
        </div>
        <div className="col-span-2 space-y-5">
          <div className="grid grid-cols-3 gap-4">
            {[['신규 등록 (이번 달)','+186','+22%'],['평균 발송 응답','42.5%','+5.2%'],['활성 비율','82.3%','-1.1%']].map(([l,v,c])=>(
              <div key={l} className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="text-[12px] text-slate-500">{l}</div>
                <div className="mt-1 text-[24px] font-extrabold num text-slate-900">{v}</div>
                <div className={`mt-0.5 text-[11px] num ${c.startsWith('-')?'text-red-500':'text-emerald-500'}`}>↗ {c}</div>
              </div>
            ))}
          </div>
          <div className="p-6 rounded-xl border border-slate-200 bg-white">
            <h3 className="text-[14px] font-bold text-slate-900">월별 신규 등록</h3>
            <div className="mt-5 h-[200px] flex items-end gap-2 px-2">
              {[60,90,80,110,140,130,150,170,190,220,200,260].map((h,i)=><div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#3366FF] to-[#60A5FA]" style={{height: h}}/>)}
            </div>
            <div className="mt-2 flex justify-between text-[10.5px] text-slate-400 num px-1">
              {['2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월','1월'].map(m=><span key={m}>{m}</span>)}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 30 — 공지사항 (대시보드) ── */
const Frame30 = () => (
  <FrameShell title="30 비즈문자 시안 30 · 공지사항(대시보드)">
    <DashboardLayout active="cs" activeChild="공지사항" crumbs={['홈','고객센터','공지사항']} title="공지사항" sub="원하시는 메뉴를 선택하여 비즈 문자의 다양한 기능을 이용해보세요." promo={true}>
      <FaqBody active={3} frames={[33,32,44,30,31]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 31 — 이벤트 (대시보드) ── */
const Frame31 = () => (
  <FrameShell title="31 비즈문자 시안 31 · 이벤트(대시보드)">
    <DashboardLayout active="cs" activeChild="이벤트" crumbs={['홈','고객센터','이벤트']} title="이벤트" sub="놓치면 아쉬운 진행 중인 이벤트를 확인해보세요." promo={true}>
      <FaqBody active={4} frames={[33,32,44,30,31]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 32 — 1:1 상담 (대시보드) ── */
const Frame32 = () => (
  <FrameShell title="32 비즈문자 시안 32 · 1:1 상담(대시보드)">
    <DashboardLayout active="cs" activeChild="1:1 상담" crumbs={['홈','고객센터','1:1 상담']} title="1:1 상담" sub="궁금한 점을 직접 문의하고 답변을 받아보세요." promo={true}>
      <FaqBody active={1} frames={[33,32,44,30,31]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 44 — 고객의소리 (대시보드) ── */
const Frame44 = () => (
  <FrameShell title="44 비즈문자 시안 44 · 고객의소리(대시보드)">
    <DashboardLayout active="cs" activeChild="고객의소리" crumbs={['홈','고객센터','고객의소리']} title="고객의소리" sub="여러분의 의견을 통해 더 나은 서비스를 만들어갑니다." promo={true}>
      <FaqBody active={2} frames={[33,32,44,30,31]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 33 — 자주 찾는 질문 (대시보드) ── */
const Frame33 = () => (
  <FrameShell title="33 비즈문자 시안 33 · 자주 찾는 질문">
    <DashboardLayout active="cs" activeChild="자주 찾는 질문" crumbs={['홈','고객센터','자주 찾는 질문']} title="자주 찾는 질문" sub="궁금한 점을 빠르게 찾아보세요." promo={true}>
      <FaqBody active={0} frames={[33,32,44,30,31]}/>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 34 — 발신번호 등록 ── */
const MypageTabs = ({active=0}) => (
  <TabRow
    tabs={['서비스 관리','발신번호 등록','나의 정보 관리','비밀번호 변경','사용요금 내역','서비스 탈퇴']}
    active={active}
    frames={[36,34,37,35,39,40]}
  />
);
const CARRIER_CENTERS = [
  { name:'T world', tone:'#EC008C', url:'https://www.tworld.co.kr', lines:['모바일서비스 고객센터 : 114, 080-011-6000, 1599-0011','유선서비스 고객센터 : 080-816-2000, 1600-2000'] },
  { name:'SK telink', tone:'#EE2737', url:'https://www.sktelink.com', lines:['114, 1599-0999'] },
  { name:'SK broadband', tone:'#EE2737', url:'https://www.skbroadband.com', lines:['080-8282-106'] },
  { name:'Hello mobile', tone:'#E60012', url:'https://www.lghellovision.net', lines:['1855-1144, 1855-2114'] },
  { name:'kt', tone:'#FF1E1E', url:'https://www.kt.com', lines:['모바일서비스 고객센터 : 114, 1588-0010','유선서비스 고객센터 : 100'] },
  { name:'SEJONG TELECOM', tone:'#0067B1', url:'https://www.sejongtelecom.net', lines:['1688-1000, 080-889-1000'] },
  { name:'LG U+', tone:'#E6007E', url:'https://www.lguplus.com', lines:['모바일서비스 고객센터 : 114, 1544-0010','유선서비스 고객센터 : 101'] },
  { name:'tplus 모바일', tone:'#E6007E', url:'https://www.tplusmobile.com', lines:['070-8188-0114'] },
];
const REQ_DOCS = [
  ['당사번호, 대표자 번호','통신사 가입증명원'],
  ['타사 번호','통신사 가입증명원, 사업자등록증, 위임장, 거래관계서류(계약서 등)'],
  ['직원 개인 번호','통신사 가입증명원, 재직증명서, 위임장'],
];
const PROXY_URL = 'https://www.bizmunja.co.kr/content/file/pr_202203.pdf';

/* 통신사 가입증명원 예시 — 샘플 증명서 미리보기 */
const CertSample = ({carrier}) => {
  const Row = ({cells}) => (
    <div className="grid grid-cols-4 border-b border-slate-300 last:border-0 text-[11.5px]">
      {cells.map((c,i)=>(
        <div key={i} className={`px-2.5 py-2 border-r border-slate-300 last:border-r-0 ${c.h?'bg-slate-100 font-semibold text-slate-600':'text-slate-700'} ${c.span==='full'?'col-span-3':''}`}>{c.t}</div>
      ))}
    </div>
  );
  if (carrier==='KT') return (
    <div className="bg-white p-6 text-slate-800">
      <div className="text-center text-[15px] font-bold mb-4">원부증명서(통신서비스 가입증명원)</div>
      <div className="border border-slate-300 rounded">
        <Row cells={[{t:'이용번호',h:true},{t:'010-****-****'},{t:'서비스구분',h:true},{t:'모바일'}]}/>
        <Row cells={[{t:'이름 (법인명)',h:true},{t:'(주) 피알컴퍼니'},{t:'생년월일\n(사업자등록번호)',h:true},{t:'***-**-*****'}]}/>
        <Row cells={[{t:'가입',h:true},{t:'2003.07.11'},{t:'현재 상태',h:true},{t:'이용중'}]}/>
        <Row cells={[{t:'기타',h:true},{t:'OPENMODEL3, 일련번호 *********',span:'full'}]}/>
      </div>
      <div className="text-center text-[11.5px] text-slate-600 mt-4">위와 같이 통신서비스에 가입했음을 증명합니다.</div>
      <div className="text-center text-[11.5px] text-slate-600 mt-2">2022년 08월 09일</div>
      <div className="text-center text-[13px] font-bold mt-2">(주) 케이티</div>
      <div className="text-[10.5px] text-slate-400 mt-3">발급번호 : 1000-*******</div>
    </div>
  );
  if (carrier==='SKT') return (
    <div className="bg-white p-6 text-slate-800">
      <div className="text-[18px] font-bold text-slate-400 mb-1">이용계약 등록사항 증명서</div>
      <div className="border-t-2 border-slate-700 pt-3 mt-3">
        <div className="text-[13px] font-bold border-b-2 border-slate-700 pb-2 mb-2">이용계약 등록사항 증명서</div>
        <div className="border border-slate-300 rounded">
          <Row cells={[{t:'회선 번호',h:true},{t:'010-********'},{t:'발행번호',h:true},{t:''}]}/>
          <Row cells={[{t:'고객명(법인명)',h:true},{t:'(주) 피알컴퍼니',span:'full'}]}/>
          <Row cells={[{t:'주민/사업자등록번호',h:true},{t:'***-**-*****',span:'full'}]}/>
          <Row cells={[{t:'가입(명의변경)일',h:true},{t:'2020.11.10'},{t:'해지일',h:true},{t:''}]}/>
          <Row cells={[{t:'계약종류',h:true},{t:'일반이용계약'},{t:'서비스종류',h:true},{t:'이동전화'}]}/>
          <Row cells={[{t:'용도',h:true},{t:'A/S센터 제출용'},{t:'보증금',h:true},{t:'면제'}]}/>
        </div>
      </div>
      <div className="text-center text-[12px] font-bold mt-4">위 사실을 증명합니다.</div>
      <div className="text-center text-[11px] text-slate-500 mt-2">영업장 : T world · 처리자 : T world · 연락처 : 114</div>
      <div className="text-center text-[12px] font-bold mt-2">2022.08.09</div>
      <div className="text-center text-[13px] font-bold mt-1">SK 텔레콤 주식회사 사장</div>
    </div>
  );
  return (
    <div className="bg-white p-6 text-slate-800">
      <div className="flex items-start justify-between">
        <div className="text-[20px] font-black text-[#E6007E]">LG U<sup>+</sup></div>
        <div className="text-[10px] text-slate-500 leading-relaxed text-right">04389<br/>서울시 용산구 한강대로 32 LG유플러스<br/>TEL : 1544-0001<br/>사업자등록번호 : 220-81-39938</div>
      </div>
      <div className="text-center text-[18px] font-bold text-[#E6007E] my-5">LG 유플러스 서비스 가입 확인서</div>
      <div className="text-[11.5px] font-bold mb-1">▣ 고객 사항</div>
      <div className="text-[11.5px] text-slate-700 space-y-0.5 mb-3">
        <div>고 객 명 : (주) 피알컴퍼니</div>
        <div>청구계정번호 : ******</div>
        <div>생년월일 / 사업자번호 : ***-**-*****</div>
      </div>
      <div className="text-[11.5px] font-bold mb-1">▣ 내역</div>
      <div className="border border-slate-300 rounded">
        <Row cells={[{t:'서비스명',h:true},{t:'상품번호',h:true},{t:'가입일자',h:true},{t:''}]}/>
        <Row cells={[{t:'U+ 전국대표번호서비스'},{t:'****'},{t:'2020-11-10'},{t:''}]}/>
      </div>
      <div className="text-[10.5px] text-slate-500 mt-4">※ 착신전용서비스는 수신전용서비스이므로 발신번호로 사용(표시)할 수 없습니다.</div>
      <div className="text-center text-[12px] font-bold mt-3">위 사실을 증명합니다.   2022.07.28</div>
      <div className="text-center text-[13px] font-bold mt-2 text-[#E6007E]">주식회사 LG 유플러스</div>
    </div>
  );
};

const Frame34 = () => {
  const [centersOpen, setCentersOpen] = React.useState(false);
  const [certTab, setCertTab] = React.useState(null); // null | 'KT' | 'SKT' | 'LGU'
  const [kind, setKind] = React.useState('당사번호, 대표자 번호');
  const [method, setMethod] = React.useState('파일 첨부');
  const lblCls = "w-[120px] shrink-0 px-3 py-3.5 bg-slate-50 text-slate-600 text-[12.5px] font-semibold flex items-center";
  const cellCls = "flex-1 px-3 py-2.5 flex items-center";
  const radio = (name,val,cur,set)=>(
    <label key={val} className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer">
      <input type="radio" name={name} checked={cur===val} onChange={()=>set(val)} className="w-3.5 h-3.5 accent-[#3366FF]"/>{val}
    </label>
  );
  return (
  <FrameShell title="34 비즈문자 시안 34 · 발신번호 등록">
    <DashboardLayout active="my" activeChild="발신번호 등록" crumbs={['홈','마이페이지','발신번호 등록']} title="발신번호등록" sub="인증된 발신번호로만 문자 발송이 가능합니다." promo={true}>

      <div className="mt-6 grid grid-cols-2 gap-6 items-start">
      {/* ── 좌측: 안내 · 필요서류 · 가입증명원 예시 ── */}
      <div className="space-y-6">
      {/* 안내 */}
      <div>
        <div className="flex items-center gap-1.5 mb-2"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">안내</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <ul className="space-y-2.5 text-[13px] text-slate-700 leading-relaxed">
            <li className="flex gap-2"><GuideDot/><span>전기통신사업법 개정안(2022.03.02)에 따라 인증된 발신번호로만 문자 발송이 가능 합니다.</span></li>
            <li className="flex gap-2"><GuideDot/><span>가입자와 발신번호 명의자가 다른 경우 <strong className="text-slate-900">위임장</strong>을 함께 제출하셔야 합니다.</span></li>
            <li className="flex gap-2"><GuideDot/><span>서류 제출 후 영업일 기준으로 <strong className="text-slate-900">1~2일</strong> 정도 소요됩니다.</span></li>
            <li className="flex gap-2"><GuideDot/><span>발신번호 등록 문의 : <strong className="num text-slate-900">1599-8898</strong></span></li>
          </ul>
        </div>
      </div>

      {/* 필요서류 */}
      <div>
        <div className="flex items-center gap-1.5 mb-2"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">필요서류</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-start gap-4 flex-wrap">
            <ul className="flex-1 min-w-[240px] space-y-2.5 text-[13px] text-slate-700 leading-relaxed">
              <li className="flex gap-2"><GuideDot/><span>아래 해당 서류를 제출하시면 서류 확인 후 발신번호 등록이 완료 됩니다.</span></li>
              <li className="flex gap-2"><GuideDot/><span>서류는 3개월 이내 발급 분으로 제출 가능합니다. (마스킹 없이 정보 전체 표기)</span></li>
              <li className="flex gap-2"><GuideDot/><span>통신사 가입증명원은 각 통신사에서 발급 가능합니다.</span></li>
            </ul>
            <div className="flex flex-col gap-2 w-[180px] shrink-0">
              <a href={PROXY_URL} target="_blank" rel="noopener noreferrer" className="h-10 rounded-lg bg-[#3366FF] text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#2855dd] transition"><Icon name="download" className="w-3.5 h-3.5" sw={2.2}/>위임장 다운로드</a>
              <button onClick={()=>setCentersOpen(o=>!o)} className={`h-10 rounded-lg border text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition ${centersOpen?'bg-[#3366FF] text-white border-[#3366FF]':'border-[#3366FF] text-[#3366FF] hover:bg-[#EFF6FF]'}`}><Icon name="phone" className="w-3.5 h-3.5" sw={2.2}/>통신사별 고객센터</button>
            </div>
          </div>
          {/* 필요서류 테이블 */}
          <div className="mt-4 rounded-lg border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-[200px_1fr] bg-slate-50 border-b border-slate-200 text-[12.5px] font-semibold text-slate-600">
              <div className="px-4 py-2.5 text-center border-r border-slate-200">발신번호 종류</div>
              <div className="px-4 py-2.5 text-center">필요서류</div>
            </div>
            {REQ_DOCS.map(([k,v],i)=>(
              <div key={k} className={`grid grid-cols-[200px_1fr] text-[13px] ${i<REQ_DOCS.length-1?'border-b border-slate-100':''}`}>
                <div className="px-4 py-3 text-center font-semibold text-slate-700 border-r border-slate-200 bg-slate-50/40 flex items-center justify-center">{k}</div>
                <div className="px-4 py-3 text-slate-600 flex items-center">{v}</div>
              </div>
            ))}
          </div>
          {/* 통신사별 고객센터 — 하단 인라인 패널 */}
          {centersOpen && (
            <div className="mt-4 rounded-lg border border-[#DCE6FF] bg-[#F6F8FF] p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[14px] font-bold text-slate-900">통신사 가입증명원 발급 문의</h4>
                <button onClick={()=>setCentersOpen(false)} className="w-6 h-6 grid place-items-center rounded-md text-slate-400 hover:bg-slate-200/60"><Icon name="closex" className="w-3.5 h-3.5"/></button>
              </div>
              <p className="mt-1 text-[11.5px] text-slate-500 leading-relaxed">각 통신사마다 가입 유형에 따라 요구하는 서류가 다를 수 있습니다. 가입하신 통신사에서 필요한 내역을 안내 받으신 후 증명서를 발급해 주세요.</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {CARRIER_CENTERS.map(c=>(
                  <div key={c.name} className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-black" style={{color:c.tone}}>{c.name}</span>
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="h-7 px-3 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold hover:bg-[#3366FF] hover:text-white transition inline-flex items-center">바로가기</a>
                    </div>
                    <div className="mt-1.5 space-y-0.5 text-[10.5px] text-slate-500 num leading-relaxed">
                      {c.lines.map((l,i)=><div key={i}>{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 통신사 가입증명원 예시 */}
      <div>
        <div className="flex items-center gap-1.5 mb-2"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">통신사 가입증명원 예시</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          {/* 탭 버튼 */}
          <div className="flex items-center gap-2 flex-wrap">
            {[['KT','KT'],['SKT','SKT'],['LGU+','LGU']].map(([label,key])=>(
              <button key={key} onClick={()=>setCertTab(t=>t===key?null:key)} className={`h-10 px-6 rounded-lg text-[13px] font-bold transition inline-flex items-center gap-1.5 ${certTab===key?'bg-[#3366FF] text-white':'bg-slate-800 text-white hover:bg-slate-700'}`}><Icon name="eye" className="w-3.5 h-3.5" sw={2}/>{label}</button>
            ))}
            <span className="text-[12px] text-slate-400 w-full">버튼을 클릭하면 하단에서 통신사별 가입증명원 예시를 확인할 수 있습니다.</span>
          </div>
          {/* 하단 인라인 예시 패널 */}
          {certTab && (
            <div className="mt-4 rounded-lg border border-slate-300 bg-slate-100 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-800 text-white flex items-center justify-between">
                <span className="text-[12.5px] font-bold">{certTab==='LGU'?'LGU+':certTab} 가입증명원 예시</span>
                <button onClick={()=>setCertTab(null)} className="w-6 h-6 grid place-items-center rounded-md hover:bg-white/20"><Icon name="closex" className="w-3.5 h-3.5"/></button>
              </div>
              <div className="p-3"><div className="rounded border border-slate-300 overflow-hidden bg-white"><CertSample carrier={certTab==='LGU'?'LGU':certTab}/></div></div>
            </div>
          )}
        </div>
      </div>
      </div>

      {/* ── 우측: 발신번호 등록 및 인증 (sticky) ── */}
      <div className="sticky top-4">
        <div className="flex items-center gap-1.5 mb-2"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">발신번호 등록 및 인증</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
            <div className="flex">
              <div className={lblCls}>발신번호</div>
              <div className={cellCls}><input inputMode="numeric" placeholder="숫자만 입력해 주세요." className="w-full max-w-[320px] h-9 px-3 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/></div>
            </div>
            <div className="flex">
              <div className={lblCls}>발신번호종류</div>
              <div className={cellCls+" gap-4 flex-wrap"}>
                {['당사번호, 대표자 번호','타사 번호','직원 개인 번호'].map(v=>radio('snd-kind',v,kind,setKind))}
                <span className="text-[11.5px] text-slate-400">등록하려는 번호 종류를 선택해 주세요.</span>
              </div>
            </div>
            <div className="flex">
              <div className={lblCls}>제출방법</div>
              <div className={cellCls+" gap-4"}>{['파일 첨부','팩스 발송'].map(v=>radio('snd-method',v,method,setMethod))}</div>
            </div>
            <div className="flex">
              <div className={lblCls}>휴대폰</div>
              <div className={cellCls+" gap-3 flex-wrap"}>
                <input inputMode="numeric" placeholder="숫자만 입력해 주세요." className="w-full max-w-[320px] h-9 px-3 rounded-md border border-slate-200 text-[12.5px] num focus:border-[#3366FF] outline-none"/>
                <span className="text-[11.5px] text-[#3366FF]">등록 완료 시 문자 또는 알림톡으로 결과를 알려드립니다.</span>
              </div>
            </div>
            <div className="flex">
              <div className={lblCls+" items-start pt-3.5"}>비고</div>
              <div className={cellCls+" py-2.5"}><textarea rows="5" maxLength={500} placeholder="요청사항이 있으시면 이곳에 기재해 주세요. (최대 500자까지)" className="w-full p-3 rounded-md border border-slate-200 text-[12.5px] leading-relaxed resize-none focus:border-[#3366FF] outline-none"/></div>
            </div>
          </div>
          <div className="mt-5 flex justify-center">
            <button onClick={()=>alert('발신번호 등록 신청이 접수되었습니다.\n서류 확인 후 영업일 기준 1~2일 내 결과를 문자/알림톡으로 알려드립니다.')} className="h-11 px-12 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">신청하기</button>
          </div>
        </div>
      </div>
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

/* ── Frame 35 — 비밀번호 변경 ── */
const Frame35 = () => (
  <FrameShell title="35 비즈문자 시안 35 · 비밀번호 변경">
    <DashboardLayout active="my" activeChild="비밀번호 변경" crumbs={['홈','마이페이지','비밀번호변경']} title="비밀번호변경" sub="계정 비밀번호를 변경하세요." promo={true}>
      <div className="mt-6 w-full">
        <div className="text-[13px] text-slate-600 leading-relaxed">
          현재 비밀번호를 입력한 후 새로 사용할 <strong className="text-[#3366FF]">비밀번호</strong>를 입력하세요.<br/>
          비밀번호는 <strong className="text-[#3366FF]">6~16자 영문 소문자와 숫자</strong>만 사용할 수 있습니다.<br/>
          쉬운 비번이나 자주 쓰는 사이트의 비밀번호가 같으면 도용되기 쉬우므로 주기적으로 변경하는 것이 좋습니다.
        </div>
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 flex items-center gap-6 flex-wrap">
          {/* 자물쇠 아이콘 */}
          <div className="w-[120px] h-[120px] shrink-0 rounded-2xl bg-[#EFF6FF] grid place-items-center mx-auto">
            <div className="relative">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="text-[#3366FF]"><rect x="4" y="10" width="16" height="11" rx="2" fill="currentColor" opacity="0.15"/><rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6"/><path d="M10 15l1.5 1.5L14.5 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
          {/* 입력 폼 */}
          <div className="flex-1 min-w-[280px] space-y-3">
            <div className="flex items-center gap-3">
              <label className="w-[110px] shrink-0 text-[12.5px] font-semibold text-slate-600">현재 비밀번호</label>
              <input type="password" className="flex-1 h-10 px-3 rounded-md border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
            </div>
            <div className="flex items-center gap-3">
              <label className="w-[110px] shrink-0 text-[12.5px] font-semibold text-slate-600">새 비밀번호</label>
              <input type="password" className="flex-1 h-10 px-3 rounded-md border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
              <button onClick={()=>alert('비밀번호 도움말\n\n· 6~16자 영문 소문자와 숫자 조합\n· 연속된 문자/숫자 사용 자제\n· 다른 사이트와 다른 비밀번호 권장')} className="h-10 px-3 rounded-md border border-slate-300 text-[11.5px] font-bold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition whitespace-nowrap">비밀번호 도움말</button>
            </div>
            <div className="flex items-center gap-3">
              <label className="w-[110px] shrink-0 text-[12.5px] font-semibold text-slate-600">새 비밀번호 확인</label>
              <input type="password" className="flex-1 h-10 px-3 rounded-md border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
            </div>
            <div className="pt-1 flex justify-end">
              <button onClick={()=>alert('비밀번호가 변경되었습니다.')} className="h-11 px-12 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">확인</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 36 — 서비스 관리 ── */
const SVC_ROWS = [
  { label:'내 번호설정', opts:['사용함','사용안함'], def:'사용함', desc:'내번호로 사용된 번호를 자동으로 저장합니다.', action:'설정하기' },
  { label:'문자전송 후 이동', opts:['전송결과조회','전송화면','요금내역'], def:'전송결과조회', desc:'문자전송 후 이동할 페이지를 전송결과화면으로 등록하면 전송 후 결과화면으로 이동합니다.' },
  { label:'요금내역 보기', opts:['요금표시','건수표시'], def:'요금표시', desc:'요금내역 페이지에서 금액과 보유건수 중 원하는 표시 방법으로 보실 수 있습니다.' },
  { label:'결제수단 선택', opts:['휴대폰/계좌이체 사용함','휴대폰/계좌이체 사용안함'], def:'휴대폰/계좌이체 사용함', desc:'결제하기 페이지에서 결제수단으로 휴대폰/계좌이체 사용여부를 선택할 수 있습니다.' },
  { label:'도메인', opts:['사용함','사용안함'], def:'사용안함', desc:'문자전송 시 도메인 기능 사용을 선택하면 설정된 도메인이 자동으로 내용에 추가됩니다. (일반문자와 도메인주소의 영역구분을 위해 공백 1칸이 추가됩니다.)' },
];
const Frame36 = () => (
  <FrameShell title="36 비즈문자 시안 36 · 서비스 관리">
    <DashboardLayout active="my" activeChild="서비스 관리" crumbs={['홈','마이페이지','서비스 관리']} title="서비스 관리" sub="이용 중인 서비스의 설정을 변경하세요." promo={true}>
      <div className="mt-6 w-full">
        <div className="flex items-center gap-1.5 mb-2"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">서비스 관리내역</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
          {SVC_ROWS.map((row,ri)=>(
            <div key={row.label} className="flex">
              <div className="w-[150px] shrink-0 px-4 py-4 bg-slate-50 text-slate-600 text-[13px] font-semibold flex items-center">{row.label}</div>
              <div className="flex-1 px-4 py-3.5">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-4 flex-wrap">
                    {row.opts.map(o=>(
                      <label key={o} className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer"><input type="radio" name={'svc-'+ri} defaultChecked={o===row.def} className="w-3.5 h-3.5 accent-[#3366FF]"/>{o}</label>
                    ))}
                  </div>
                  {row.action && <button onClick={()=>alert(row.label+' 설정 화면으로 이동합니다.')} className="h-8 px-3.5 rounded-md border border-slate-300 text-[12px] font-bold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition">{row.action}</button>}
                </div>
                <p className="mt-2 text-[11.5px] text-slate-400 leading-relaxed">{row.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-end gap-2.5">
          <button onClick={()=>alert('서비스 설정이 저장되었습니다.')} className="h-11 px-10 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">저장</button>
          <button className="h-11 px-10 rounded-lg border border-slate-300 text-slate-600 text-[14px] font-bold hover:bg-slate-50 transition">취소</button>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 37 — 나의 정보 관리 ── */
const Frame37 = () => {
  const lbl = "w-[140px] shrink-0 px-4 py-3.5 bg-slate-50 text-slate-600 text-[12.5px] font-semibold flex items-center";
  const cell = "flex-1 px-4 py-2.5 flex items-center gap-2 flex-wrap";
  const inp = "h-9 px-3 rounded-md border border-slate-200 text-[12.5px] focus:border-[#3366FF] outline-none";
  const sel = "h-9 px-2.5 pr-7 rounded-md border border-slate-200 bg-white text-[12.5px] text-slate-600 appearance-none focus:border-[#3366FF] outline-none";
  const SectionTitle = ({children}) => (<div className="flex items-center gap-1.5 mb-2 mt-7 first:mt-0"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">{children}</h3></div>);
  const [verified, setVerified] = React.useState(false);
  const [pw, setPw] = React.useState('');
  const confirmPw = () => { if(!pw.trim()){ alert('비밀번호를 입력해주세요.'); return; } setVerified(true); };
  return (
  <FrameShell title="37 비즈문자 시안 37 · 나의 정보 관리">
    <DashboardLayout active="my" activeChild="나의 정보 관리" crumbs={['홈','마이페이지','나의 정보 관리']} title="나의정보관리" sub="계정 정보를 확인하고 수정하세요." promo={true}>
      {!verified ? (
      <div className="mt-6 w-full">
        <h2 className="text-center text-[26px] font-black text-slate-900 tracking-tight">비밀번호 확인 후 접속 가능한 페이지입니다.</h2>
        <div className="mt-8 mx-auto max-w-[440px] rounded-2xl border border-slate-200 bg-white p-7">
          <div className="text-[12.5px] text-slate-500 font-semibold">아이디</div>
          <div className="mt-1 text-[15px] font-bold text-slate-900">biztest</div>
          <div className="mt-5 text-[12.5px] text-slate-500 font-semibold">비밀번호</div>
          <input type="password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')confirmPw();}} placeholder="비밀번호를 입력해주세요" className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/>
          <ul className="mt-5 space-y-2 text-[12px] text-slate-500 leading-relaxed">
            <li>※ 개인정보보호를 위하여 비밀번호를 다시 한 번 입력해주세요.</li>
            <li>※ 비밀번호를 5회 이상 틀릴 경우 자동 로그아웃 됩니다. (영문, 숫자, 특수기호 조합)</li>
          </ul>
          <button onClick={confirmPw} className="mt-6 w-full h-12 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">확인</button>
        </div>
      </div>
      ) : (
      <div className="mt-6 w-full">
        <div className="p-4 rounded-xl border border-slate-200 bg-[#F6F8FF] flex items-start justify-between gap-4">
          <p className="text-[12px] text-slate-600 leading-relaxed">비즈문자는 회원님의 개인정보를 신중하게 보호하려고 노력하고 있으며 회원님의 동의 없이 기재하신 회원정보가 누출되지 않습니다. 자세한 내용은 개인정보취급방침에서 확인하세요.</p>
          <a href="#" onClick={e=>{e.preventDefault();alert('개인정보취급방침 페이지로 이동합니다.');}} className="shrink-0 h-8 px-3 rounded-md bg-white border border-[#3366FF] text-[#3366FF] text-[11.5px] font-bold inline-flex items-center whitespace-nowrap">개인정보취급방침</a>
        </div>

        <SectionTitle>기본정보 입력 <span className="text-[#3366FF]">(필수)</span></SectionTitle>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
          <div className="flex"><div className={lbl}>사용자 이름</div><div className={cell}><span className="text-[13px] font-semibold text-slate-800">비즈테스트2</span></div></div>
          <div className="flex"><div className={lbl}>사용 아이디</div><div className={cell}><span className="text-[13px] font-bold text-[#3366FF]">biztest</span></div></div>
          <div className="flex"><div className={lbl}>생년월일</div><div className={cell}>
            <div className="relative"><select className={sel} defaultValue="남"><option>남</option><option>여</option></select><Icon name="chevD" className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"/></div>
            <div className="relative"><select className={sel} defaultValue="1999">{Array.from({length:60},(_,i)=>2006-i).map(y=><option key={y}>{y}</option>)}</select><Icon name="chevD" className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"/></div><span className="text-[12px] text-slate-500">년</span>
            <div className="relative"><select className={sel} defaultValue="01">{Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0')).map(m=><option key={m}>{m}</option>)}</select><Icon name="chevD" className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"/></div><span className="text-[12px] text-slate-500">월</span>
            <div className="relative"><select className={sel} defaultValue="01">{Array.from({length:31},(_,i)=>String(i+1).padStart(2,'0')).map(d=><option key={d}>{d}</option>)}</select><Icon name="chevD" className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"/></div><span className="text-[12px] text-slate-500">일</span>
            <label className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer ml-1"><input type="radio" name="cal" defaultChecked className="w-3.5 h-3.5 accent-[#3366FF]"/>양력</label>
            <label className="inline-flex items-center gap-1.5 text-[12.5px] text-slate-700 cursor-pointer"><input type="radio" name="cal" className="w-3.5 h-3.5 accent-[#3366FF]"/>음력</label>
          </div></div>
          <div className="flex"><div className={lbl}>E-mail</div><div className={cell}>
            <input className={inp+" w-[120px]"} defaultValue="itint"/><span className="text-slate-400">@</span><input className={inp+" w-[150px]"} defaultValue="prcompany.co.kr"/>
            <div className="relative"><select className={sel} defaultValue="직접입력"><option>직접입력</option><option>naver.com</option><option>gmail.com</option><option>daum.net</option></select><Icon name="chevD" className="w-3 h-3 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"/></div>
          </div></div>
          <div className="flex"><div className={lbl}>휴대전화번호</div><div className={cell}>
            <input className={inp+" w-[64px] num text-center"} defaultValue="010"/><span className="text-slate-300">-</span><input className={inp+" w-[80px] num text-center"} defaultValue="2896"/><span className="text-slate-300">-</span><input className={inp+" w-[80px] num text-center"} defaultValue="1361"/>
            <button onClick={()=>alert('인증번호를 전송했습니다.')} className="h-9 px-3 rounded-md bg-slate-700 text-white text-[12px] font-bold hover:bg-slate-600 transition">인증번호</button>
          </div></div>
        </div>

        <SectionTitle>단체정보 입력</SectionTitle>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
          <div className="flex"><div className={lbl}>상호(법인명)</div><div className={cell}><input className={inp+" w-full max-w-[320px]"} defaultValue="(주)외인"/></div></div>
          <div className="flex"><div className={lbl}>사업자등록번호</div><div className={cell}><input className={inp+" w-[80px] num text-center"} defaultValue="123"/><span className="text-slate-300">-</span><input className={inp+" w-[64px] num text-center"} defaultValue="56"/><span className="text-slate-300">-</span><input className={inp+" w-[100px] num text-center"} defaultValue="56789"/></div></div>
          <div className="flex"><div className={lbl}>대표자명</div><div className={cell}><input className={inp+" w-full max-w-[200px]"} defaultValue="홍길동"/></div></div>
          <div className="flex"><div className={lbl}>업태</div><div className={cell}><input className={inp+" w-full max-w-[320px]"} placeholder=""/></div></div>
          <div className="flex"><div className={lbl}>종목</div><div className={cell}><input className={inp+" w-full max-w-[320px]"} placeholder=""/></div></div>
          <div className="flex"><div className={lbl+" items-start pt-3.5"}>사업장 주소</div><div className="flex-1 px-4 py-2.5 space-y-2">
            <div className="flex items-center gap-2"><input className={inp+" w-[120px] num"} defaultValue="88899"/><button onClick={()=>alert('주소 검색 창을 엽니다.')} className="h-9 px-3 rounded-md border border-slate-300 text-[12px] font-bold text-slate-600 hover:border-[#3366FF] hover:text-[#3366FF] transition">주소찾기</button></div>
            <input className={inp+" w-full"} defaultValue="경기도 성남시 수정구 탄천로812"/>
            <input className={inp+" w-full"} defaultValue="탄천로812"/>
          </div></div>
        </div>

        <SectionTitle>정산계좌 입력</SectionTitle>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
          <div className="flex"><div className={lbl}>은행명</div><div className={cell}><input className={inp+" w-full max-w-[260px]"} placeholder=""/></div></div>
          <div className="flex"><div className={lbl}>입금계좌</div><div className={cell}><input className={inp+" w-full max-w-[320px] num"} placeholder=""/><span className="text-[11.5px] text-slate-400">('-' 빼고 입력하세요)</span></div></div>
          <div className="flex"><div className={lbl}>예금주</div><div className={cell}><input className={inp+" w-full max-w-[200px]"} placeholder=""/></div></div>
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <button onClick={()=>alert('회원 정보가 저장되었습니다.')} className="h-11 px-10 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">저장</button>
          <button className="h-11 px-10 rounded-lg border border-slate-300 text-slate-600 text-[14px] font-bold hover:bg-slate-50 transition">다시입력</button>
        </div>
      </div>
      )}
    </DashboardLayout>
  </FrameShell>
  );
};

/* ── Frame 38 — 회원 등급 ── */
const TIERS = [
  { name:'스페셜', cost:'12원이상 ~ 14원미만', up:'별도협의', cur:true },
  { name:'VIP', cost:'14원이상 ~ 16원미만', up:'2,000,000 건/월' },
  { name:'골드', cost:'16원이상 ~ 18원미만', up:'1,000,000 건/월' },
  { name:'실버', cost:'18원이상 ~ 20원미만', up:'500,000 건/월' },
  { name:'브론즈', cost:'20원이상 ~ 22원미만', up:'200,000 건/월' },
  { name:'일반', cost:'22원', up:'-' },
];
const Frame38 = () => (
  <FrameShell title="38 비즈문자 시안 38 · 회원 등급">
    <DashboardLayout active="my" activeChild="회원 등급" crumbs={['홈','마이페이지','회원 등급']} title="회원등급" sub="결제금액이 클수록 더 저렴하게 이용하세요." promo={true}>
      <div className="mt-6 w-full">
        {/* 프로모 배너 */}
        <div className="rounded-2xl bg-gradient-to-br from-[#3366FF] to-[#1A2F6F] text-white p-7">
          <div className="text-[20px] font-black leading-snug">이제 <span className="text-amber-300">결제금액이 클수록</span><br/>저렴한 발송비용으로 싸게 이용하세요!</div>
          <p className="mt-3 text-[12.5px] text-blue-100/90 leading-relaxed">
            비즈문자 등급은 결제금액에 따라 총 6단계로 변합니다. 각 등급으로 올라가기 위해서는 제시된 금액에 충족하는 결제를 하셔야 하고,
            한번 업그레이드된 등급은 충전금액을 모두 소진하시더라도 계속 유지됩니다.
          </p>
        </div>

        {/* 등급 도움말 */}
        <div className="flex items-center gap-1.5 mb-2 mt-7"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">등급 도움말</h3></div>
        <p className="text-[12.5px] text-slate-500 mb-3">현재의 나의 등급을 확인하세요.</p>
        <div className="px-5 py-4 rounded-xl bg-[#F6F8FF] border border-[#DCE6FF] text-center text-[13.5px] text-slate-700">
          <strong className="text-slate-900">비즈테스트2</strong>님의 등급은 <strong className="text-[#3366FF]">[스페셜 12원이상~14원미만]</strong> 입니다
        </div>

        {/* 등급 테이블 */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-[13px]">
            <thead className="bg-slate-50 text-slate-500 text-[12.5px] border-b border-slate-200">
              <tr><th className="px-4 py-3 text-center font-semibold w-[200px]">등급</th><th className="px-4 py-3 text-center font-semibold">건당비용 (VAT별도)</th><th className="px-4 py-3 text-center font-semibold">등급업 가능 건수</th></tr>
            </thead>
            <tbody>
              {TIERS.map((t)=>(
                <tr key={t.name} className={`border-b border-slate-100 last:border-0 ${t.cur?'bg-[#F6F8FF]':''}`}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-center gap-2">
                      {t.cur && <span className="px-2 py-0.5 rounded bg-[#3366FF] text-white text-[10.5px] font-bold">나의등급</span>}
                      <span className={`font-bold ${t.cur?'text-[#3366FF]':'text-slate-800'}`}>{t.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center num text-slate-700 font-semibold">{t.cost}</td>
                  <td className="px-4 py-3.5 text-center num text-slate-600">{t.up}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  </FrameShell>
);

/* ── Frame 39 — 요금내역 (마이페이지) ── */
/* ── Frame 39 — 요금·사용내역 (마이페이지: 요금내역 + 사용내역 통합) ── */
const Frame39 = () => {
  const mr = window.useMonthRange(3);
  const ALL_YM = window.ALL_YM, ymLabel = window.ymLabel;
  const [view, setView] = React.useState('krw'); // krw(요금으로 보기) | cnt(건수로 보기)
  const btn = "h-9 px-4 rounded-md border border-slate-200 bg-white text-[12.5px] font-semibold text-slate-600 inline-flex items-center justify-center gap-1.5 hover:border-[#3366FF] hover:text-[#3366FF] transition";
  const UNIT = 15; // SMS 단가

  // 건별 충전·사용 상세 내역 (월별 여러 발송 + 1회 충전)
  const KINDS = [
    { nm:'일반문자 발송', unit:15, seed:17, day:19 },
    { nm:'광고 문자 발송', unit:18, seed:8,  day:24 },
    { nm:'카카오 알림톡 발송', unit:9, seed:12, day:9 },
  ];
  const TX = [];
  ALL_YM.forEach((ym,i)=>{
    const [y,m] = ym.split('-');
    KINDS.forEach((k,j)=>{ const cnt = 200 + ((i*k.seed + j*431 + 137)%1700); TX.push({ ym, date:`${y}-${m}-${String(k.day).padStart(2,'0')}`, name:k.nm, kind:'use', count:cnt, use:cnt*k.unit, chg:0 }); });
    const chg = 30000 + ((i*7+3)%7)*10000;
    TX.push({ ym, date:`${y}-${m}-03`, name:'요금 충전', kind:'charge', count:null, use:0, chg });
  });
  const balance = 128500; // 현재 잔액 (좌측바 잔여·프로필 값과 일치)
  // 시간순 누적 잔액 → 가장 최근 거래의 잔액이 현재 잔액과 일치하도록 보정
  const cmp = (a,b)=> a.date<b.date?-1:(a.date>b.date?1:(a.kind==='charge'?-1:1));
  const asc = [...TX].sort(cmp);
  let run=0; asc.forEach(t=>{ run += t.chg - t.use; t.bal=run; });
  const _off = asc.length ? balance - asc[asc.length-1].bal : 0;
  asc.forEach(t=>{ t.bal += _off; });

  const inTx = asc.filter(t=>mr.inRange(t.ym));
  const groups = {}; inTx.forEach(t=>{ (groups[t.ym]=groups[t.ym]||[]).push(t); });
  const months = Object.keys(groups).sort((a,b)=> a<b?1:-1); // 최근월 먼저
  months.forEach(ym=> groups[ym].sort((a,b)=> -cmp(a,b)));    // 월 내부는 최신 거래 먼저
  const chargeSum = inTx.reduce((s,t)=>s+t.chg,0);
  const useSum   = inTx.reduce((s,t)=>s+t.use,0);
  const cntSum   = inTx.reduce((s,t)=>s+(t.count||0),0);
  const KND = { use:['사용','text-red-500','bg-red-50'], charge:['충전','text-[#3366FF]','bg-blue-50'] };
  const money = (n)=> n.toLocaleString()+'원';
  const COLS = view==='cnt' ? 5 : 6;

  return (
  <FrameShell title="39 비즈문자 시안 39 · 사용요금 내역">
    <DashboardLayout active="my" activeChild="사용요금 내역" crumbs={['홈','마이페이지','사용요금 내역']} title="사용요금 내역" sub="월별 충전·사용 내역과 잔여 요금을 한 곳에서 확인하세요." promo={false}>
      <div className="mt-4 grid gap-4 items-start" style={{gridTemplateColumns:'1.45fr 0.6fr'}}>
        <div className="space-y-3">
          {/* 잔액 + 계정 요약 + 조회기간 합계 */}
          <div className="rounded-2xl p-6 bg-gradient-to-br from-[#3366FF] to-[#1A2F6F] text-white relative overflow-hidden">
            <div className="absolute top-5 right-5 opacity-30"><Icon name="receipt" className="w-11 h-11"/></div>
            <div className="flex items-start gap-5">
              <div>
                <div className="text-[12.5px] text-blue-100/80">현재 잔액</div>
                <div className="mt-1 text-[34px] font-black num tracking-tight leading-none">{balance.toLocaleString()}원</div>
                <div className="mt-1.5 text-[12px] text-blue-100/70">약 {Math.floor(balance/UNIT).toLocaleString()}건 발송 가능 · SMS {UNIT}원/건 기준</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[12px]">
              <span className="text-blue-100/70">Name <span className="text-white font-semibold ml-1">비즈테스트2</span></span>
              <span className="text-blue-100/70">Class <span className="text-white font-semibold ml-1">스페셜(영업)</span></span>
              <span className="text-blue-100/70">회원단가 <span className="text-white font-semibold ml-1 num">SMS 10.0 / LMS 36.0 / MMS 100.0원</span></span>
            </div>
            <div className="mt-4 pt-4 border-t border-white/15 grid grid-cols-3 gap-3">
              <div>
                <div className="text-[11.5px] text-blue-100/70">조회기간 충전합계</div>
                <div className="mt-0.5 text-[17px] font-extrabold num">+{chargeSum.toLocaleString()}원</div>
              </div>
              <div>
                <div className="text-[11.5px] text-blue-100/70">조회기간 사용합계</div>
                <div className="mt-0.5 text-[17px] font-extrabold num text-blue-50">-{useSum.toLocaleString()}원</div>
              </div>
              <div>
                <div className="text-[11.5px] text-blue-100/70">조회기간 사용량</div>
                <div className="mt-0.5 text-[17px] font-extrabold num">{cntSum.toLocaleString()}건</div>
              </div>
            </div>
          </div>

          <MonthRangeBar mr={mr} count={inTx.length} unit="건"/>

          {/* 보기 전환 + 내보내기 */}
          <div className="rounded-xl border border-slate-200 bg-white p-3 flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex items-center gap-4 text-[12.5px]">
              <span className="font-bold text-slate-700">현재 나의 요금내역을</span>
              {[['krw','요금으로 보기'],['cnt','건수로 보기']].map(([v,l])=>(
                <label key={v} onClick={()=>setView(v)} className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <span className={"w-4 h-4 rounded-full border-2 grid place-items-center transition "+(view===v?'border-[#3366FF]':'border-slate-300')}>
                    {view===v && <span className="w-2 h-2 rounded-full bg-[#3366FF]"></span>}
                  </span>
                  <span className={view===v?'font-bold text-slate-800':'text-slate-500'}>{l}</span>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>alert('Excel 파일을 내려받습니다.')} className={btn}><Icon name="download" className="w-3.5 h-3.5" sw={2}/>Excel 내려받기</button>
              <button onClick={()=>alert('영수증을 발행합니다.')} className={btn}><Icon name="receipt" className="w-3.5 h-3.5" sw={2}/>영수증 발행</button>
              <button onClick={()=>alert('세금계산서를 출력합니다.')} className={btn}><Icon name="file" className="w-3.5 h-3.5" sw={2}/>세금계산서 출력</button>
            </div>
          </div>

          {/* 건별 상세 내역 (월별 그룹 + 합계 헤더) */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full text-[12.5px]">
              <thead className="bg-slate-50 text-slate-500 text-[11.5px] border-b border-slate-200">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">날짜</th>
                  <th className="text-left px-4 py-3 font-semibold whitespace-nowrap">내역</th>
                  <th className="text-center px-4 py-3 font-semibold whitespace-nowrap">구분</th>
                  {view==='cnt'
                    ? <th className="text-right px-4 py-3 font-semibold whitespace-nowrap">사용량</th>
                    : <><th className="text-right px-4 py-3 font-semibold whitespace-nowrap">충전요금</th><th className="text-right px-4 py-3 font-semibold whitespace-nowrap">사용요금</th></>}
                  <th className="text-right px-4 py-3 font-semibold whitespace-nowrap">남은요금</th>
                </tr>
              </thead>
              <tbody>
                {months.map(ym=>{
                  const g = groups[ym];
                  const mChg = g.reduce((s,t)=>s+t.chg,0), mUse = g.reduce((s,t)=>s+t.use,0), mCnt = g.reduce((s,t)=>s+(t.count||0),0);
                  return (
                  <React.Fragment key={ym}>
                    <tr className="bg-slate-50/70 border-t border-slate-200">
                      <td colSpan={3} className="px-4 py-2.5 num font-bold text-slate-800 whitespace-nowrap">{ymLabel(ym)} <span className="ml-1.5 text-[11px] font-semibold text-slate-400">합계</span></td>
                      {view==='cnt'
                        ? <td className="px-4 py-2.5 num text-right font-bold text-slate-700">{mCnt.toLocaleString()}건</td>
                        : <><td className="px-4 py-2.5 num text-right font-bold text-[#3366FF]">+{mChg.toLocaleString()}</td><td className="px-4 py-2.5 num text-right font-bold text-red-500">-{mUse.toLocaleString()}</td></>}
                      <td className="px-4 py-2.5"></td>
                    </tr>
                    {g.map((t,i)=>(
                      <tr key={i} className="border-t border-slate-100 hover:bg-slate-50/60 transition">
                        <td className="px-4 py-3 num text-slate-500 whitespace-nowrap">{t.date.replace(/-/g,'.')}</td>
                        <td className="px-4 py-3 font-semibold text-slate-800">{t.name}</td>
                        <td className="px-4 py-3 text-center"><span className={"inline-block px-2 py-0.5 rounded text-[11px] font-bold whitespace-nowrap "+KND[t.kind][2]+" "+KND[t.kind][1]}>{KND[t.kind][0]}</span></td>
                        {view==='cnt'
                          ? <td className="px-4 py-3 num text-right text-slate-600">{t.count!=null ? t.count.toLocaleString()+'건' : '–'}</td>
                          : <>
                              <td className="px-4 py-3 num text-right font-bold text-[#3366FF]">{t.chg ? '+'+money(t.chg) : '–'}</td>
                              <td className="px-4 py-3 num text-right font-bold text-red-500">{t.use ? '-'+money(t.use) : '–'}</td>
                            </>}
                        <td className="px-4 py-3 num text-right text-slate-500">{money(t.bal)}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                  );
                })}
                {inTx.length===0 && <tr className="border-t border-slate-100"><td colSpan={COLS} className="px-4 py-16 text-center text-[13px] text-slate-400">선택한 기간에 해당하는 내역이 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <PaySidebar guide={[
          <>발생월별 <strong className="text-slate-900">충전·사용 내역</strong>을 건별로 확인하실 수 있습니다.</>,
          <><strong className="text-slate-900">요금으로 보기 / 건수로 보기</strong>로 금액·사용량을 전환할 수 있습니다.</>,
          <><strong className="text-slate-900">1·3·6·12개월</strong> 버튼으로 빠르게 기간을 조회하세요.</>,
          <><strong className="text-[#3366FF]">파란색</strong>은 충전, <strong className="text-red-500">붉은색</strong>은 사용(차감) 금액입니다.</>,
          <>문의: 고객센터 <strong className="text-[#3366FF]">1599-8898</strong></>,
        ]}/>
      </div>
    </DashboardLayout>
  </FrameShell>
  );
};

/* ── Frame 40 — 서비스 탈퇴 ── */
const Frame40 = () => {
  const { goto, logout } = useNav();
  const lbl = "w-[160px] shrink-0 px-4 py-3.5 bg-slate-50 text-slate-600 text-[12.5px] font-semibold flex items-center";
  const [verified, setVerified] = React.useState(false);
  const verify = () => { if(confirm('본인인증을 진행합니다.')) setVerified(true); };
  return (
  <FrameShell title="40 비즈문자 시안 40 · 서비스 탈퇴">
    <DashboardLayout active="my" activeChild="서비스탈퇴" crumbs={['홈','마이페이지','서비스탈퇴']} title="서비스 탈퇴" sub="회원탈퇴 신청 전 아래 사항을 확인해 주세요." promo={true}>
      {!verified ? (
      <div className="mt-6 w-full">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-slate-100 grid place-items-center text-slate-400"><Icon name="user" className="w-8 h-8" sw={2}/></div>
            <span className="absolute -right-0.5 -bottom-0.5 w-6 h-6 rounded-full bg-emerald-500 grid place-items-center text-white ring-2 ring-white"><Icon name="check" className="w-3.5 h-3.5" sw={3}/></span>
          </div>
          <h2 className="mt-5 text-[26px] font-black text-slate-900 tracking-tight">본인확인 후 <span className="text-[#3366FF]">해지신청이 가능</span>합니다.</h2>
        </div>
        <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-[840px] mx-auto">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="text-[14px] font-bold text-slate-900">가입자정보로 SMS인증</div>
            <div className="mt-4 flex items-center gap-2">
              <input disabled value="010-****-**61" className="flex-1 h-10 px-3 rounded-md border border-slate-200 bg-slate-50 text-[13px] text-slate-500 num"/>
              <button onClick={verify} className="h-10 px-4 rounded-md border border-[#3366FF] text-[#3366FF] text-[12.5px] font-bold hover:bg-[#EFF6FF] transition whitespace-nowrap">인증번호 받기</button>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
            <div className="text-[14px] font-bold text-slate-900">본인 명의 휴대폰인증</div>
            <div className="mt-4 flex-1 flex items-center justify-end">
              <button onClick={verify} className="h-10 px-5 rounded-md bg-[#3366FF] text-white text-[12.5px] font-bold hover:bg-[#2855dd] transition">가입자 본인 인증하기</button>
            </div>
          </div>
        </div>
      </div>
      ) : (
      <div className="mt-6 w-full">
        {/* 유의사항 */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-[13px] font-semibold text-slate-800">회원탈퇴 신청에 앞서 아래의 사항을 반드시 확인하시기 바랍니다.</p>
          <div className="mt-4 space-y-4 text-[12.5px] text-slate-600 leading-relaxed">
            <div>
              <div className="font-bold text-slate-800">1. 해당 아이디로 재가입 불가</div>
              <p className="mt-1">회원 탈퇴 신청을 하시면 즉시 해지 조치되며, 해당 아이디로의 재가입은 불가합니다. 또한 탈퇴 후 한달 이내에는 재가입이 되지 않습니다.</p>
            </div>
            <div>
              <div className="font-bold text-slate-800">2. 회원정보 및 회원제 서비스의 정보 삭제</div>
              <p className="mt-1">해지가 완료되면 회원 정보 및 각종 회원제 서비스의 이용자 정보, 데이터는 삭제됩니다.</p>
              <p className="mt-1 font-semibold text-red-600">* 탈퇴 전 잔액, 발송중인 서비스, 주소록을 꼭 확인해 주세요.</p>
            </div>
          </div>
        </div>

        {/* 회원 탈퇴정보 */}
        <div className="flex items-center gap-1.5 mb-2 mt-7"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">회원 탈퇴정보</h3></div>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
          <div className="flex"><div className={lbl}>회원이름/상호(법인명)</div><div className="flex-1 px-4 py-3.5 text-[13px] font-semibold text-slate-800">비즈테스트2</div></div>
          <div className="flex"><div className={lbl}>아이디</div><div className="flex-1 px-4 py-3.5 text-[13px] font-bold text-[#3366FF]">biztest</div></div>
          <div className="flex"><div className={lbl}>비밀번호</div><div className="flex-1 px-4 py-2.5 flex items-center"><input type="password" className="w-full max-w-[280px] h-9 px-3 rounded-md border border-slate-200 text-[13px] focus:border-[#3366FF] outline-none"/></div></div>
          <div className="flex"><div className={lbl}>탈퇴사유</div><div className="flex-1 px-4 py-2.5 flex items-center">
            <div className="relative w-full max-w-[320px]"><select defaultValue="" className="w-full h-9 px-3 pr-8 rounded-md border border-slate-200 bg-white text-[12.5px] text-slate-600 appearance-none focus:border-[#3366FF] outline-none">
              <option value="" disabled>::아래 목록을 선택해주세요::</option>
              <option>서비스를 더 이상 사용하지 않음</option><option>다른 서비스를 이용 중</option><option>요금이 부담됨</option><option>기능이 부족함</option><option>기술적인 문제</option><option>기타</option>
            </select><Icon name="chevD" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"/></div>
          </div></div>
        </div>

        {/* 개선되어야할 사항 */}
        <div className="flex items-center gap-1.5 mb-2 mt-7"><span className="w-1 h-4 rounded bg-[#3366FF]"></span><h3 className="text-[15px] font-bold text-slate-900">개선되어야할 사항</h3></div>
        <textarea rows="5" className="w-full p-3 rounded-xl border border-slate-200 text-[13px] leading-relaxed resize-none focus:border-[#3366FF] outline-none" placeholder="더 나은 서비스가 되기 위해 어떤 점이 필요한지 알려주세요."/>

        <div className="mt-5 flex justify-end gap-2.5">
          <button onClick={()=>{ if(confirm('정말 탈퇴하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) logout(); }} className="h-11 px-10 rounded-lg bg-[#3366FF] text-white text-[14px] font-bold hover:bg-[#2855dd] transition">확인</button>
          <button onClick={()=>goto(37)} className="h-11 px-10 rounded-lg border border-slate-300 text-slate-600 text-[14px] font-bold hover:bg-slate-50 transition">다시입력</button>
        </div>
      </div>
      )}
    </DashboardLayout>
  </FrameShell>
  );
};
/* ── Frame 42 — 주소록 등록대행 (Figma /Page-13/15 기반) ── */
const Frame42 = () => {
  const { goto } = useNav();
  const [file, setFile] = React.useState(null);
  const [content, setContent] = React.useState('');
  const [phone, setPhone] = React.useState('010-2896-1361');
  const [agree, setAgree] = React.useState(false);

  return (
    <FrameShell title="42 비즈문자 · 주소록 등록대행">
      <DashboardLayout active="addr" activeChild="주소록 등록대행"
        crumbs={['홈','주소록','주소록 등록대행']}
        title="주소록 등록대행"
        sub="엑셀·종이 명단을 보내주시면 전문가가 대신 등록해 드립니다."
        promo={false}>
        {/* Hero banner — dark blue (matches Figma /Page-13/15) */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#1A2F6F] to-[#3366FF] p-8 flex items-start justify-between gap-8">
          <div className="text-white">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[12px] font-bold mb-4">
              <Icon name="check" className="w-3 h-3" sw={2.5}/>100% 무료 서비스
            </div>
            <h2 className="text-[22px] font-black leading-tight">주소록 등록이 어렵나요?</h2>
            <ul className="mt-3 space-y-1.5 text-[13px] text-blue-100 leading-relaxed">
              <li>• 비즈문자에서 고객님의 주소록 등록을 <strong className="text-white">무상으로 대행</strong>해 드립니다.</li>
              <li>• 주소록 파일을 첨부하고 원하시는 그룹명을 알려주시면 빠른 시간 내에 등록을 해드리고 완료 후 문자로 안내해 드립니다.</li>
              <li>• 주소록 용량에 따라 약 <strong className="text-white">1일 ~ 2일</strong> 정도 소요됩니다.</li>
            </ul>
          </div>
          <div className="shrink-0 bg-white/10 rounded-xl px-6 py-4 text-center text-white">
            <div className="text-[11px] font-bold text-blue-200 mb-1">서비스 이용료</div>
            <div className="text-[36px] font-black">0원</div>
            <div className="text-[11px] text-blue-200 mt-1">무료 진행</div>
          </div>
        </div>

        {/* Request form */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <Icon name="upload" className="w-4 h-4 text-[#3366FF]" sw={2}/>
            <h3 className="text-[14px] font-bold text-slate-900">주소록 등록요청</h3>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 items-start">
            {/* 좌측: 신청 정보 입력 */}
            <div className="space-y-5">
              <div>
                <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">아이디</label>
                <input readOnly value="demo" className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-slate-50 text-[13px] text-slate-600"/>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">휴대폰번호</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} className="w-full h-11 px-4 rounded-lg border border-slate-200 text-[13px]"/>
                <p className="mt-1.5 text-[11.5px] text-slate-400">※ 등록 완료 시 위 번호로 알림 문자가 발송됩니다.</p>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                  주소록 파일 <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-3 flex-wrap">
                  <label className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-slate-300 text-[13px] font-semibold text-slate-700 cursor-pointer hover:border-[#3366FF] hover:text-[#3366FF] transition">
                    <Icon name="upload" className="w-3.5 h-3.5" sw={2}/>파일 선택
                    <input type="file" className="hidden" accept=".xls,.xlsx,.txt,.csv" onChange={e=>setFile(e.target.files[0])}/>
                  </label>
                  {file ? <span className="text-[12.5px] text-emerald-600 font-semibold">{file.name}</span>
                        : <span className="text-[12.5px] text-slate-400">선택된 파일 없음</span>}
                </div>
                <p className="mt-1 text-[11.5px] text-slate-400">파일 형식: xls, xlsx, txt, csv</p>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">내용</label>
                <textarea rows={5} value={content} onChange={e=>setContent(e.target.value)}
                  placeholder="원하시는 그룹명이나 기타 요청사항이 있으시면 이곳에 기재해 주세요."
                  className="w-full p-3 rounded-lg border border-slate-200 text-[13px] resize-none"/>
              </div>
            </div>

            {/* 우측: 개인정보 동의 + 제출 */}
            <div className="space-y-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100/70 border-b border-slate-200 flex items-center gap-1.5">
                  <Icon name="shield" className="w-3.5 h-3.5 text-[#3366FF]" sw={2}/>
                  <span className="text-[12.5px] font-bold text-slate-800">개인정보 수집 및 이용안내</span>
                </div>
                <div className="p-4">
                  <table className="w-full text-[12px] border border-slate-200 bg-white">
                    <tbody>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500 w-[92px] align-top">수집 항목</th><td className="px-3 py-2 text-slate-700">아이디, 휴대폰번호, 첨부 주소록 파일(이름·연락처 등)</td></tr>
                      <tr className="border-b border-slate-100"><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500 align-top">수집 목적</th><td className="px-3 py-2 text-slate-700">주소록 등록 대행 처리 및 완료 결과 안내</td></tr>
                      <tr><th className="bg-slate-50 text-left px-3 py-2 font-semibold text-slate-500 align-top">보유·이용기간</th><td className="px-3 py-2 text-slate-700">등록 대행 완료 후 즉시 파기 (관련 법령에 따른 보관분 제외)</td></tr>
                    </tbody>
                  </table>
                  <p className="mt-2 text-[11.5px] text-slate-500">※ 동의를 거부하실 수 있으나, 거부 시 주소록 등록대행 서비스 이용이 제한됩니다.</p>
                  <label className="mt-3 flex items-center gap-2 cursor-pointer select-none">
                    <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} className="w-4 h-4 accent-[#3366FF]"/>
                    <span className="text-[12.5px] font-semibold text-slate-800">위 개인정보 수집 및 이용에 동의합니다. <span className="text-red-500">(필수)</span></span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={()=>{ if(!file){alert('파일을 선택해 주세요.');return;} if(!agree){alert('개인정보 수집 및 이용에 동의해 주세요.');return;} alert('주소록 등록 요청이 완료되었습니다.\n1~2일 내에 처리 후 알림 문자를 보내드립니다.'); setFile(null); setContent(''); setAgree(false); }}
                  className="flex-1 h-11 px-8 rounded-lg bg-[#3366FF] text-white text-[13.5px] font-bold hover:bg-[#2855dd] transition">
                  등록
                </button>
                <button onClick={()=>{ setFile(null); setContent(''); setAgree(false); }} className="h-11 px-8 rounded-lg border border-slate-200 text-slate-700 text-[13.5px] font-bold hover:bg-slate-50 transition">
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Request history table */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 mb-4">
            <Icon name="list" className="w-4 h-4 text-[#3366FF]" sw={2}/>
            <h3 className="text-[14px] font-bold text-slate-900">등록요청 내역</h3>
          </div>
          <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-3 px-4 py-2 bg-slate-50 rounded-lg text-[12px] font-bold text-slate-500">
            <div className="w-10 text-center">번호</div><div>등록일</div><div>등록 파일</div><div className="w-20 text-center">처리 상태</div>
          </div>
          <div className="py-16 text-center text-slate-400 text-[13px]">
            <Icon name="folder" className="w-10 h-10 mx-auto mb-3 text-slate-300" sw={1.5}/>
            등록된 주소록 요청 파일이 없습니다.
          </div>
        </div>

        {/* Bottom info strip */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            {ico:'shield', t:'안전한 처리', d:'비밀유지 서약한 전담 인력이 처리하여, 작업 완료 후 원본 파일은 즉시 폐기됩니다.'},
            {ico:'clock',  t:'빠른 처리',  d:'평균 1~2일 미내에 등록이 완료되며, 완료 시 등록하신 휴대폰으로 알림문자를 보내드립니다.'},
            {ico:'headset',t:'전화 상담', d:'전화 1599-8898 (평일 9~18시)\n이메일 help@bizsms.co.kr', tel:true},
          ].map(r=>(
            <div key={r.t} className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <Icon name={r.ico} className="w-4 h-4 text-[#3366FF]" sw={2}/>
                <span className="text-[13px] font-bold text-slate-800">{r.t}</span>
              </div>
              {r.tel ? (
                <div className="text-[12px] text-slate-600 leading-relaxed space-y-0.5">
                  <div>📞 <a href="tel:15998898" className="font-semibold hover:text-[#3366FF]">1599-8898</a> (평일 9~18시)</div>
                  <div>✉ <a href="mailto:help@bizsms.co.kr" className="font-semibold hover:text-[#3366FF]">help@bizsms.co.kr</a></div>
                </div>
              ) : <p className="text-[12px] text-slate-600 leading-relaxed">{r.d}</p>}
            </div>
          ))}
        </div>
      </DashboardLayout>
    </FrameShell>
  );
};

Object.assign(window, {Frame28,Frame29,Frame30,Frame31,Frame32,Frame33,Frame34,Frame35,Frame36,Frame37,Frame38,Frame39,Frame40,Frame42,Frame44,MypageTabs});
