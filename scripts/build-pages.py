"""화면 틀(src/layouts)과 화면(src/pages)의 HTML을 만든다.   실행: python3 scripts/build-pages.py
메뉴·머리띠·푸터는 여기 한 곳에만 적혀 있다. 고친 뒤 다시 실행하면 모든 화면에 반영된다.
만들어진 HTML을 손으로 고치면 다음 실행 때 사라진다."""
import os
SRC=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'src','')
SYM={'chat':('18','1.5','M3 4.5A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5v6a1.5 1.5 0 0 1-1.5 1.5H8l-3 2.5V12h-.5A1.5 1.5 0 0 1 3 10.5z'),
'chat-round':('20','1.667','M17.5 10a7.5 7.5 0 0 1-9.667 5.917l-4.5.75.834-3.833A7.5 7.5 0 1 1 17.5 10z'),
'file':('16','1.333','M9.333 1.333H4a1.333 1.333 0 0 0-1.333 1.334v10.666A1.333 1.333 0 0 0 4 14.667h8a1.333 1.333 0 0 0 1.333-1.334v-8zM9.333 1.333v4h4'),
'send':('16','1.333','M14.667 1.333L7.333 8.667M7.333 8.667l-6-2.667 13.334-4.667L10 14.667z'),
'card':('16','1.333','M1.333 3.333h13.334v9.334H1.333zM1.333 6.667h13.334'),
'users':('16','1.333','M10.667 14v-1.333A2.667 2.667 0 0 0 8 10H4a2.667 2.667 0 0 0-2.667 2.667V14M8.667 4.667a2.667 2.667 0 1 1-5.334 0 2.667 2.667 0 0 1 5.334 0zM14.667 14v-1.334a2.667 2.667 0 0 0-2-2.58M10.667 2.086a2.667 2.667 0 0 1 0 5.167'),
'bar':('16','1.333','M2 2v12h12M6 11.333V6M9.333 11.333v-8M12.667 11.333V8.667'),
'headset':('16','1.333','M2 12V8a6 6 0 1 1 12 0v4M14 12.667A1.333 1.333 0 0 1 12.667 14H12V9.333h2zM2 12.667A1.333 1.333 0 0 0 3.333 14H4V9.333H2z'),
'user':('16','1.333','M13.333 14v-1.333A2.667 2.667 0 0 0 10.667 10H5.333a2.667 2.667 0 0 0-2.666 2.667V14M10.667 4.667a2.667 2.667 0 1 1-5.334 0 2.667 2.667 0 0 1 5.334 0z'),
'search':('14','1.167','M10.5 6.417a4.083 4.083 0 1 1-8.167 0 4.083 4.083 0 0 1 8.167 0zM12.25 12.25L9.712 9.712'),
'menu':('18','1.8','M3.5 5h11M3.5 9h11M3.5 13h11'),
'close':('16','1.5','M3.5 3.5l9 9M12.5 3.5l-9 9'),
'phone-support':('26','1.95','M4.333 15.165V13a8.667 8.667 0 1 1 17.334 0v2.165M4.875 15.168h1.083a1.625 1.625 0 0 1 1.625 1.625v3.25a1.625 1.625 0 0 1-1.625 1.625H4.875a1.625 1.625 0 0 1-1.625-1.625v-3.25a1.625 1.625 0 0 1 1.625-1.625zM20.042 15.168h1.083a1.625 1.625 0 0 1 1.625 1.625v3.25a1.625 1.625 0 0 1-1.625 1.625h-1.083a1.625 1.625 0 0 1-1.625-1.625v-3.25a1.625 1.625 0 0 1 1.625-1.625z'),
'instagram':('16','1.8','M5.333 2.668h5.334a2.667 2.667 0 0 1 2.666 2.667v5.333a2.667 2.667 0 0 1-2.666 2.667H5.333a2.667 2.667 0 0 1-2.666-2.667V5.335a2.667 2.667 0 0 1 2.666-2.667zM10.333 8.001a2.333 2.333 0 1 1-4.666 0 2.333 2.333 0 0 1 4.666 0zM11.333 4.665h.01'),
'pencil':('24','2','M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z'),
'phone':('24','2','M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z'),
'bolt':('24','2','M13 2L3 14h9l-1 8 10-12h-9l1-8z'),
'lock':('24','2.2','M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 8 0v4'),
'youtube':('16','1.8','M4 4h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7 6.332v3.333l2.667-1.666z')}
ic=lambda n:f'<svg class="icon" aria-hidden="true"><use href="#i-{n}"/></svg>'
sprite='<!-- 아이콘 모음 — 마스터 페이지에 한 번만 넣는다 -->\n<svg width="0" height="0" style="position:absolute" aria-hidden="true">\n'+'\n'.join(f'  <symbol id="i-{k}" viewBox="0 0 {v} {v}" '+('style="stroke-width:var(--icon-w, 1.167)"' if k=='search' else f'stroke-width="{w}"')+f'><path d="{d}"/></symbol>' for k,(v,w,d) in SYM.items())+'\n</svg>\n'
M=[('서비스 안내','file',['서비스 안내','이용가이드']),('문자 발송','send',['일반 문자','광고 문자']),('요금 충전','card',['요금 충전','계산서 안내']),('주소록','users',['주소록 관리','주소록 등록']),('전송 결과','bar',['예약 관리','문자 전송 결과','알림톡']),('고객 센터','headset',['자주 찾는 질문','1:1 상담','공지사항','이벤트']),('마이페이지','user',['서비스 관리','발신번호 등록','나의 정보 관리','비밀번호 변경','사용요금 내역','서비스 탈퇴'])]
# 메뉴 검색에서 이름 말고도 찾아 줄 말 (원본 사이트 SEARCH_INDEX에서 옮김)
KW={'대시보드':'홈 home dashboard','서비스 안내':'소개 가이드','이용가이드':'사용법 시작 도움말','일반 문자':'SMS LMS MMS 발송 보내기 단문 장문','광고 문자':'마케팅 홍보 발송','요금 충전':'충전하기 결제 포인트','계산서 안내':'세금계산서 현금영수증 입금확인증 발행','주소록 관리':'연락처 고객','주소록 등록':'추가 엑셀','주소록 등록대행':'대행 서비스','예약 관리':'예약발송 스케줄','문자 전송 결과':'통계 내역','알림톡':'카카오 카톡 친구톡','자주 찾는 질문':'FAQ 답변','1:1 상담':'문의 채팅','공지사항':'알림','이벤트':'프로모션 혜택','발신번호 등록':'번호','서비스 관리':'요금제 설정 알림','나의 정보 관리':'계정 프로필','비밀번호 변경':'패스워드 보안','사용요금 내역':'사용내역 결제 청구 기록','서비스 탈퇴':'회원탈퇴'}
kw=lambda n:f' data-keywords="{KW[n]}"' if n in KW else ''
def subs(g,member,dr=False):
    s=list(g[2])
    if member and g[0]=='고객 센터': s.append('고객의소리')
    if dr and g[0]=='주소록': s.append('주소록 등록대행')
    return s
logo=lambda l=False:f'<a class="logo{" logo--l" if l else ""}" href="#" aria-label="Biz SMS 홈"><span class="logo-mark">{ic("chat-round" if l else "chat")}</span><span>Biz <b>SMS</b></span></a>'
SEARCH=f'<div class="menu-search"><label class="pill-search">{ic("search")}<span class="sr-only">메뉴 검색</span><input type="search" placeholder="검색어를 입력하세요" autocomplete="off" data-menu-search></label></div>'
def side(member,cur):
    o=[f'  <aside class="sidebar{"" if member else " sidebar--public"}">',f'    <div class="sidebar-top">{logo()}</div>']
    if member: o.append(f'''    <section class="user-card" aria-label="내 정보">
      <div class="profile"><span class="profile-initial" aria-hidden="true">김</span><div class="profile-text"><strong>김민서</strong><span>minseo.kim@nexora.co.kr</span></div></div>
      <dl class="user-info">
        <div><dt>회원단가</dt><dd>10.0 / 36.0 / 100.0원</dd></div>
        <div><dt>내번호</dt><dd>010-4827-9150</dd></div>
        <div><dt>문자전송</dt><dd>정상</dd></div>
        <div><dt>전용계좌</dt><dd>국민 484902-01-573829</dd></div>
      </dl>
      <div class="user-balance"><p>잔여 <strong>128,500</strong> 원</p><a class="btn btn--primary btn--xs" href="#">충전</a></div>
      <div class="user-actions"><a class="btn btn--secondary btn--xs" href="#">발신번호 등록</a><a class="btn btn--secondary btn--xs" href="#">정보수정</a><a class="btn btn--secondary btn--xs" href="#">서비스관리</a><button type="button" class="btn btn--secondary btn--xs">로그아웃</button></div>
    </section>''')
    o.append('    <nav class="side-menu" aria-label="주 메뉴">')
    if member: o.append(f'      <a class="side-item" href="#"{kw("대시보드")}>{ic("file")}<span>대시보드</span></a>')
    for g in M:
        a=g[0]==cur[0]
        cnt='<span class="side-count" aria-label="새 결과 5건">5</span>' if member and g[0]=='전송 결과' else ''
        o.append(f'      <details{" open" if a else ""}><summary class="side-item{" is-active" if a else ""}">{ic(g[1])}<span>{g[0]}</span>{cnt}</summary>')
        o.append('        <ul class="side-sub">'+''.join(f'<li><a href="#"{" aria-current=%spage%s"%(chr(34),chr(34)) if a and s==cur[1] else ""}{kw(s) if member else ""}>{s}</a></li>' for s in subs(g,member))+'</ul></details>')
    o.append('    </nav>')
    if member: o.append('    '+SEARCH)
    o.append('    <nav class="side-links" aria-label="바로가기"><span class="side-label">바로가기</span>'+''.join(f'<a href="#"{kw(x) if member else ""}>{x}</a>' for x in ['이용가이드','주소록 등록대행','엑셀 가이드','원격지원','발신번호 등록'])+'</nav>')
    if not member: o.append('    <div class="side-contact"><span class="side-label">고객센터</span><strong>1599-8898</strong><span class="side-label">평일 09:00 ~ 18:00</span></div>')
    o.append('  </aside>');return '\n'.join(o)
menu_btn=f'<button type="button" class="round-btn round-btn--menu" aria-label="전체 메뉴 열기" data-drawer-open>{ic("menu")}</button>'
topbar=f'''    <header class="topbar">
      {logo(True)}
      <button type="button" class="round-btn" aria-label="검색" aria-expanded="false" aria-controls="topbar-search" data-search-toggle>{ic("search")}{ic("close")}</button>
      {menu_btn}
      <div class="topbar-search" id="topbar-search" hidden>{SEARCH}</div>
    </header>'''
def footer(ind):
    o=['<footer class="footer"><div class="footer-inner">','  <div class="footer-main">','    <div class="footer-brand">',f'      {logo(True)}','      <p>신뢰할 수 있는 SMS 서비스로<br>효과적인 소통을 만들어드립니다.</p>',f'      <div class="footer-hotline">{ic("phone-support")}<div>고객센터<strong>1599-8898</strong></div></div>','      <p class="footer-hours">평일 09:00 ~ 18:00 · 주말·공휴일 휴무</p>',f'      <div class="footer-social"><a href="#" aria-label="인스타그램">{ic("instagram")}</a><a href="#" aria-label="유튜브">{ic("youtube")}</a></div>','    </div>','    <nav class="footer-links" aria-label="사이트 메뉴">']
    for g in M:o.append(f'      <div><h2>{g[0]}</h2><ul>'+''.join(f'<li><a href="#">{s}</a></li>' for s in g[2])+'</ul></div>')
    o+=['    </nav>','  </div>','  <div class="footer-bottom">','    <ul class="footer-policy">'+''.join(f'<li><a href="#">{x}</a></li>' for x in ['회사소개','이용약관','개인정보처리방침','스팸정책','이메일무단수집거부'])+'</ul>','    <address class="footer-company"><ul><li><b>(주)피알컴퍼니</b></li><li>대표이사 : 장관익</li><li>사업자번호 : 214-88-08045</li></ul><ul><li>서울특별시 송파구 송파대로 111 파크하비오 205동 504~506호</li><li>TEL : 1599-8898</li></ul><small>© 2026 Biz SMS. All rights reserved.</small></address>','  </div>','</div></footer>']
    return '\n'.join(ind+x for x in o)
def drawer(member,cur):
    o=['<dialog class="drawer" id="drawer" aria-label="전체 메뉴">',f'  <div class="drawer-head">{logo(True)}<button type="button" class="drawer-close" aria-label="메뉴 닫기" data-drawer-close>{ic("close")}</button></div>','  <nav class="drawer-menu" aria-label="전체 메뉴">']
    for g in M:o.append(f'    <details class="drawer-group" open><summary>{g[0]}</summary><ul>'+''.join(f'<li><a href="#"{" aria-current=%spage%s"%(chr(34),chr(34)) if (g[0],s)==cur else ""}>{s}</a></li>' for s in subs(g,member,True))+'</ul></details>')
    o.append('  </nav>')
    o.append('  <div class="drawer-foot">'+('<div class="profile"><span class="profile-initial" aria-hidden="true">김</span><div class="profile-text"><strong>김민서</strong><span>minseo.kim@nexora.co.kr</span></div></div><a class="btn btn--primary btn--l" href="#">충전하기</a><button type="button" class="btn btn--secondary btn--l">로그아웃</button>' if member else '<a class="btn btn--primary btn--l" href="#">로그인</a><a class="btn btn--secondary btn--l" href="#">회원가입</a>')+'</div>')
    o.append('</dialog>');return '\n'.join(o)
def page(name,title,note,body,dr,css=(),js=()):
    css='\n'.join(f'<link rel="stylesheet" href="../styles/{f}.css">' for f in ['tokens','base','components/forms','components/display','components/navigation','components/patterns','components/layout',*css])
    js='\n'.join(f'<script src="../scripts/{f}.js"></script>' for f in ['layout',*js])
    open(SRC+name,'w').write(f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
{css}
</head>
<body>
<!-- {note}
     href="#"는 자리표시입니다. 실제 .aspx 주소는 확인된 뒤에 넣습니다. -->
{sprite}
<a class="skip-link" href="#content">본문으로 바로가기</a>
{body}

{dr}

{js}
</body>
</html>
''')
crumb=lambda a,b,d:f'''      <nav class="breadcrumb" aria-label="현재 위치"><ol><li><a href="#">홈</a></li><li><a href="#">{a}</a></li><li aria-current="page">{b}</li></ol><a class="breadcrumb-back" href="#">이전</a></nav>
      <header class="page-title" style="margin-top:var(--space-24)"><h1>{b}</h1><p>{d}</p></header>
      <!-- 여기에 화면 내용이 들어갑니다 (ASP.NET: ContentPlaceHolder) -->'''
def shell(member,cur,d): return f'''<div class="app">
{side(member,cur)}
  <div class="app-main">
{topbar}
    <main class="app-content" id="content" tabindex="-1">
{crumb(cur[0],cur[1],d)}
    </main>
{footer("    ")}
  </div>
</div>'''
c=('문자 발송','일반 문자');page('layouts/dashboard.html','화면 틀 — 로그인 후','로그인 후 화면 틀: 사이드바 + 본문 + 푸터. 1024px 이하는 상단바 + 모바일 메뉴.',shell(True,c,'고객에게 일반 단문/장문 메시지를 쉽고 빠르게 전송하세요.'),drawer(True,c))
c=('고객 센터','공지사항');page('layouts/public.html','화면 틀 — 로그인 전','로그인 전 화면 틀: 사이드바(회원 카드·검색 없음, 고객센터 있음) + 본문 + 푸터.',shell(False,c,'원하시는 메뉴를 선택하여 비즈 문자의 다양한 기능을 이용해보세요.'),drawer(False,c))
gnb=lambda cur=None:'<nav class="gnb" aria-label="주 메뉴">'+''.join(f'<a href="#"{" aria-current=%strue%s"%(chr(34),chr(34)) if g[0]==cur else ""}>{g[0]}</a>' for g in M)+'</nav>'
QUICK=[('새 문자 작성','pencil'),('발신번호 등록','phone'),('발송 현황 확인','bar'),('주소록 관리','users'),('요금 충전','card')]
def mega(member):
    o=['<nav class="gnb" aria-label="주 메뉴">']
    o+=[f'  <button type="button" aria-expanded="false" aria-controls="mega">{g[0]}</button>' for g in M]
    o+=['  <div class="mega" id="mega" hidden>','    <div class="mega-cols">']
    o+=[f'      <ul aria-label="{g[0]}">'+''.join(f'<li><a href="#">{x}</a></li>' for x in g[2])+'</ul>' for g in M]
    o+=['    </div>',f'    <div class="mega-quick"><strong>{ic("bolt")}빠른 실행 메뉴</strong>']
    o+=[f'      <a class="quick-chip" href="#">{ic(i)}{l}</a>' if member else f'      <button type="button" class="quick-chip" disabled title="로그인 후 이용 가능합니다">{ic(i)}{l}{ic("lock")}</button>' for l,i in QUICK]
    o+=['    </div>','  </div>','</nav>'];return '\n'.join('      '+x for x in o).lstrip()
def landing(member):
    act='<a class="header-profile" href="#"><span class="profile-initial" aria-hidden="true">김</span>김민서</a>' if member else '<a class="header-login" href="#">로그인</a><a class="btn btn--primary btn--m" href="#">회원가입</a>'
    tact='' if member else """
      <a class="topbar-login" href="#">로그인</a>
      <a class="btn btn--primary btn--l" href="#">회원가입</a>"""
    demo='' if member else f"""
      <p>로그인한 회원용 헤더 (Header Type=Dashboard, 데스크톱 폭에서만 보임)</p>
      <div class="header header--member" style="position:static;margin:var(--space-16) calc(var(--layout-gutter) * -1)">
        {logo()}
        {gnb('문자 발송')}
        <div class="header-actions"><span>김민서님</span><button type="button" class="btn btn--outline btn--m">로그아웃</button></div>
      </div>"""
    return f"""<div class="app"><div class="app-main">
    <header class="header">
      {logo()}
      {mega(member)}
      <div class="header-actions">{act}</div>
    </header>
    <header class="topbar topbar--landing">
      {logo(True)}{tact}
      {menu_btn}
    </header>
    <main class="app-content" id="content" tabindex="-1">
      <!-- 여기에 랜딩 내용이 들어갑니다 -->{demo}
    </main>
{footer("    ")}
</div></div>"""
page('layouts/landing.html','화면 틀 — 랜딩 (로그인 전)','랜딩 화면 틀(로그인 전): 가로 메뉴 헤더 + 펼침 메뉴 + 본문 + 푸터. 아래쪽에는 로그인한 회원용 헤더(.header--member)도 보여 준다.',landing(False),drawer(False,None))
page('layouts/landing-member.html','화면 틀 — 랜딩 (로그인 후)','랜딩 화면 틀(로그인 후): 오른쪽이 프로필로 바뀌고 빠른 실행 메뉴가 눌린다. 나머지는 landing.html과 같다.',landing(True),drawer(True,None))

# ─────────────── 화면 ───────────────
ERR='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="5"/><path d="M6 6v2M6 4h0"/></svg>'
def auth(body):
    # 로그인·찾기·회원가입 공통: 사이드바(메뉴 모두 접힘) + 가운데 카드, 푸터 없음
    return f'''<div class="app">
{side(False,('',''))}
  <div class="app-main">
{topbar}
    <main class="app-content app-content--auth" id="content" tabindex="-1">
{body}
    </main>
  </div>
</div>'''
def login(error=''):
    return auth(f'''      <div class="auth">
        <a class="auth-back" href="#"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.75 10.5L5.25 7l3.5-3.5"/></svg>홈페이지로 돌아가기</a>
        <h1 class="auth-title"><a href="#" title="홈페이지로 이동">비즈문자</a></h1>
        <p class="auth-sub">비즈니스를 위한 전문 문자발송 서비스</p>
        <!-- ASP.NET: 이 <form>은 기존 페이지의 <form runat="server">로 바꾼다. 입력 칸의 id·name은 기존 이름을 그대로 쓴다 -->
        <form method="post" action="" novalidate>
          <div class="auth-card" data-auth-form>
            <label class="sr-only" for="login-id">아이디</label>
            <input type="text" id="login-id" class="input input--l" placeholder="아이디" autocomplete="username" autocapitalize="none" spellcheck="false" data-required="login-id-error">
            <p class="field-msg field-msg--error" id="login-id-error" hidden>{ERR}아이디를 입력해 주세요.</p>
            <label class="sr-only" for="login-pw">비밀번호</label>
            <span class="field-wrap field-wrap--password"><input type="password" id="login-pw" class="input input--l" placeholder="비밀번호" autocomplete="current-password" data-required="login-pw-error"></span>
            <p class="field-msg field-msg--error" id="login-pw-error" hidden>{ERR}비밀번호를 입력해 주세요.</p>
            <!-- 서버 오류 문구 자리(S-2). 비어 있으면 안 보이고, 글자가 들어오면 오류 모양이 된다 (asp:Label 가능) -->
            <p class="auth-error" data-server-error>{error}</p>
            <div class="auth-options">
              <label class="choice"><input type="checkbox" class="checkbox checkbox--s">로그인 상태 유지</label>
              <a href="#">비밀번호를 잊으셨나요?</a>
            </div>
            <button type="submit" class="btn btn--navy btn--l btn--block" data-auth-submit>로그인 하기</button>
            <p class="auth-or">또는</p>
            <a class="btn btn--outline btn--l btn--block" href="#">회원가입</a>
          </div>
        </form>
      </div>''')
AUTH=dict(css=['pages/auth'],js=['auth'])
page('pages/login.html','로그인 — 비즈문자','화면 B-1 로그인. 빈 칸으로 누르면 S-1(입력 비어 있음) 모양이 된다.',login(),drawer(False,None),**AUTH)
page('pages/login-error.html','로그인 — 비즈문자','화면 S-2 로그인 — 비밀번호 오류. login.html에서 서버 오류 문구만 채운 모양(확인용).',login('아이디 또는 비밀번호가 올바르지 않습니다. 다시 확인해 주세요.'),drawer(False,None),**AUTH)
