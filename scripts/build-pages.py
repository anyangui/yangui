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
# 미리보기에서 눌러 볼 수 있게 화면끼리 이어 둔 주소. 실제 사이트에 넣을 때 기존 .aspx 주소로 바꾼다
P=dict(login='login.html',find_id='find-id.html',find_id_ok='find-id-result.html',find_pw='find-pw.html',find_pw_ok='find-pw-result.html',s1='signup-1-type.html',s2='signup-2-code.html',s2_ok='signup-2-code-ok.html',s2_err='signup-2-code-error.html',s3='signup-3-terms.html',s4='signup-4-form.html',s5='signup-5-done.html')
BACK='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.75 10.5L5.25 7l3.5-3.5"/></svg>'
CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>'
FORM='<!-- ASP.NET: 이 <form>은 기존 페이지의 <form runat="server">로 바꾼다. 입력 칸의 id·name은 기존 이름을 그대로 쓴다 -->'
def auth(body,kind,sub,back=None,after=''):
    # 로그인·찾기·회원가입 공통: 사이드바(메뉴 모두 접힘) + 가운데 카드, 푸터 없음
    b=f'<a class="auth-back" href="{back[1]}">{BACK}{back[0]} 돌아가기</a>\n        ' if back else ''
    return f'''<div class="app">
{side(False,('',''))}
  <div class="app-main">
{topbar}
    <main class="app-content app-content--auth" id="content" tabindex="-1">
      <div class="auth auth--{kind}">
        {b}<h1 class="auth-title"><a href="#" title="홈페이지로 이동">비즈문자</a></h1>
        <p class="auth-sub">{sub}</p>
{body}
      </div>{after}
    </main>
  </div>
</div>'''
def msg(id,text): return f'<p class="field-msg field-msg--error" id="{id}" hidden>{ERR}{text}</p>'
def server_error(text=''): return f'<!-- 서버 오류 문구 자리. 비어 있으면 안 보이고, 글자가 들어오면 오류 모양이 된다 (asp:Label 가능) -->\n            <p class="auth-error" data-server-error>{text}</p>'

def login(error=''):
    return auth(f'''        {FORM}
        <form method="post" action="" novalidate>
          <div class="auth-card" data-auth-form>
            <label class="sr-only" for="login-id">아이디</label>
            <input type="text" id="login-id" class="input input--l" placeholder="아이디" autocomplete="username" autocapitalize="none" spellcheck="false" data-required="login-id-error">
            {msg('login-id-error','아이디를 입력해 주세요.')}
            <label class="sr-only" for="login-pw">비밀번호</label>
            <span class="field-wrap field-wrap--password"><input type="password" id="login-pw" class="input input--l" placeholder="비밀번호" autocomplete="current-password" data-required="login-pw-error"></span>
            {msg('login-pw-error','비밀번호를 입력해 주세요.')}
            {server_error(error)}
            <div class="auth-options">
              <label class="choice"><input type="checkbox" class="checkbox checkbox--s">로그인 상태 유지</label>
              <a href="{P['find_pw']}">비밀번호를 잊으셨나요?</a>
            </div>
            <button type="submit" class="btn btn--navy btn--l btn--block" data-auth-submit>로그인 하기</button>
            <p class="auth-or">또는</p>
            <a class="btn btn--outline btn--l btn--block" href="{P['s1']}">회원가입</a>
          </div>
        </form>''','login','비즈니스를 위한 전문 문자발송 서비스',('홈페이지로','#'))

# ── 아이디·비밀번호 찾기 (B-2 ~ B-5)
def find(tab,inner):
    t=''.join(f'<a class="tab tab--segment" href="{P[k]}"{" aria-current=%spage%s"%(chr(34),chr(34)) if k==tab else ""}>{l}</a>' for k,l in [('find_id','아이디 찾기'),('find_pw','비밀번호 찾기')])
    return auth(f'''        <div class="auth-card auth-card--find" data-auth-form>
          <nav class="tab-row auth-tabs" aria-label="찾기 종류">{t}</nav>
{inner}
        </div>''','find','아이디 · 비밀번호 찾기',('로그인으로',P['login']))
def find_form(tab,label,ph,err,extra,submit,ok):
    return find(tab,f'''          {FORM}
          <form class="auth-fields" method="post" action="{P[ok]}" novalidate>
            <label class="auth-label" for="find-key">{label}</label>
            <input type="text" id="find-key" class="input input--l" placeholder="{ph}" {extra} data-required="find-key-error">
            {msg('find-key-error',err)}
            <label class="auth-label" for="find-phone">휴대폰 번호</label>
            <div class="auth-inline"><input type="tel" id="find-phone" class="input input--l" placeholder="'-' 없이 입력" autocomplete="tel" inputmode="numeric" data-required="find-phone-error"><button type="button" class="btn btn--outline btn--l" data-needs="find-phone">인증요청</button></div>
            {msg('find-phone-error','휴대폰 번호를 입력해 주세요.')}
            {server_error()}
            <button type="submit" class="btn btn--navy btn--l btn--block" data-auth-submit>{submit}</button>
          </form>''')
def find_result(tab,text,value,big):
    return find(tab,f'''          <div class="auth-result" role="status">
            <span class="auth-check">{CHECK}</span>
            <p>{text}</p>
            <strong{' class="is-large"' if big else ''}>{value}</strong>
          </div>
          <a class="btn btn--navy btn--l btn--block" href="{P['login']}">로그인 하기</a>''')

# ── 회원가입 (B-6 ~ B-11)
def tile(d): return f'<svg class="type-icon" viewBox="0 0 48 48" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect class="tile" width="48" height="48" rx="14"/>{d}</svg>'
TYPES=[('agency','대리점계정','비즈문자 대리점으로 가입하여<br>하위 회원을 관리합니다.',tile('<rect class="body" x="10" y="20" width="28" height="18" rx="3"/><rect class="body" x="16" y="14" width="16" height="8" rx="2"/><rect class="tint" x="20" y="28" width="8" height="6" rx="1"/><rect class="tint" x="14" y="26" width="5" height="4" rx="1"/><rect class="tint" x="29" y="26" width="5" height="4" rx="1"/>')),
('dealer','딜러계정','대리점 소속 딜러로 가입하여<br>고객을 유치하고 관리합니다.',tile('<circle class="body" cx="24" cy="19" r="7"/><path class="line" d="M12 38a12 12 0 0 1 24 0"/><circle class="body tint" cx="34" cy="16" r="4" stroke-width="1.5"/>')),
('individual','개인회원<br>또는 사업자회원','개인 또는 사업자로 가입하여<br>문자 발송 서비스를 이용합니다.',tile('<circle class="body" cx="24" cy="18" r="7"/><path class="line" d="M12 40a12 12 0 0 1 24 0"/>'))]
MEMBER=TYPES[2] # 미리보기는 개인·사업자 회원 기준. 딜러는 이름과 그림만 바뀐다
MNAME=MEMBER[1].replace('<br>',' ')
def signup(inner,sub,back,after='',card=''): return auth(f'''        <div class="auth-card auth-card--signup{card}" data-auth-form>
{inner}
        </div>''','signup',sub,back,after)
def member_head(sub): return f'          <div class="member-head">{MEMBER[3]}<div><h2>{MNAME}</h2><p>{sub}</p></div></div>'
def steps(cur):
    o=[]
    for i,l in enumerate(['약관동의','회원정보 입력','가입 완료']):
        done=i<cur
        o.append(f'<li{" class=%sis-done%s"%(chr(34),chr(34)) if done else " aria-current=%sstep%s"%(chr(34),chr(34)) if i==cur else ""}><span class="num">{CHECK+"<span class=%ssr-only%s>완료</span>"%(chr(34),chr(34)) if done else i+1}</span>{l}</li>')
    return f'          <ol class="auth-steps" aria-label="가입 단계">{"".join(o)}</ol>'
def buttons(prev,label,extra=''): return f'<div class="auth-buttons"><a class="btn btn--secondary btn--l" href="{P[prev]}">이전단계</a><button type="submit" class="btn btn--navy btn--l" data-auth-submit{extra}>{label}</button></div>'
PHONE=ic('phone')
AGENCY=f'''
      <dialog class="modal agency-modal" id="agency" aria-labelledby="agency-title">
        <button type="button" class="agency-close" aria-label="닫기" data-modal-close>{ic('close')}</button>
        <span class="agency-icon">{PHONE}</span>
        <h2 id="agency-title">대리점 가입 안내</h2>
        <p>대리점 가입은 피알컴퍼니 본사에서 직접 진행합니다.<br>아래 고객센터로 문의해 주세요.</p>
        <a class="agency-call" href="tel:15998898">{PHONE}1599-8898</a>
        <p class="agency-hours">상담시간: 월~금 09:00 ~ 18:00<br>(토·일·공휴일 휴무)</p>
        <button type="button" class="btn btn--secondary btn--m btn--block" data-modal-close>닫기</button>
      </dialog>'''
def signup1():
    c=[]
    for k,n,d,i in TYPES:
        inner=f'{i}<strong>{n}</strong><span class="desc">{d}</span><span class="cta">{"문의하기" if k=="agency" else "가입하기"} ›</span>'
        c.append(f'            <li><button type="button" class="type-card" data-modal-open="agency" aria-haspopup="dialog">{inner}</button></li>' if k=='agency' else f'            <li><a class="type-card" href="{P["s2"]}">{inner}</a></li>')
    return signup(f'''          <div class="type-head"><h2>회원구분</h2><span>해당하는 회원 유형을 선택해 주세요.</span></div>
          <p class="type-note">회원님이 선택하신 종류에 따라 단가(가격)에 차이가 있습니다. 반드시 해당하는 경우를 선택하여 주세요.</p>
          <ul class="type-list">
{chr(10).join(c)}
          </ul>
          <p class="type-foot">이미 계정이 있으신가요? <a href="{P['login']}">로그인</a></p>''','회원가입 · 회원구분 선택',('로그인으로',P['login']),AGENCY,' auth-card--type')
def signup2(state='',error=''):
    ok=state=='ok'
    val=' value="1234"' if state else ''
    row=(f'<input type="text" id="code" class="input input--l" value="1234" readonly><span class="code-ok">{CHECK}확인됨</span>' if ok else
         f'<input type="text" id="code" class="input input--l" placeholder="인증코드를 입력하세요" maxlength="12" autocomplete="off" autocapitalize="none" spellcheck="false" data-required="code-error"{val}><button type="submit" class="btn btn--outline btn--l" formaction="{P["s2_ok"]}" data-needs="code">확인</button>')
    under=f'<p class="field-msg field-msg--success" role="status"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.2 2.2 4.8-4.9"/></svg>인증코드가 확인되었습니다.</p>' if ok else msg('code-error','인증코드를 입력해 주세요.')+'\n            '+server_error(error)
    return signup(f'''{member_head('회원가입 · 인증코드 입력')}
          <div class="auth-info"><strong>인증코드 입력</strong><p>담당자로부터 받은 인증코드를 입력하세요.<br>인증코드가 없으신 경우 고객센터 <b>1599-8898</b>로 문의해 주세요.</p></div>
          {FORM}
          <form class="auth-code" method="post" action="{P['s3']}" novalidate>
            <label class="auth-label" for="code">인증코드</label>
            <div class="auth-inline">{row}</div>
            {under}
            {buttons('s1','다음단계','' if ok else ' disabled')}
          </form>''',f'회원가입 · {MNAME}',('회원구분 선택으로',P['s1']))
def legal(n): return open(SRC+f'partials/{n}.html').read().strip()
def signup3():
    def clause(n,title,ver,pill,doc,label): return f'''            <section class="clause">
              <h3><span class="num">{n}</span><span>{title}</span>{f'<small>{ver}</small>' if ver else ''}</h3>
              <div class="clause-body legal" tabindex="0" role="region" aria-label="{title} 전문">
{pill}{legal(doc)}
              </div>
              <label class="choice"><input type="checkbox" class="checkbox checkbox--s" data-agree>{label}</label>
            </section>'''
    pill=lambda i,t:f'<p class="legal-pill">{ic(i)}{t}</p>\n'
    return signup(f'''{member_head('회원가입')}
{steps(0)}
          {FORM}
          <form class="auth-terms" method="post" action="{P['s4']}" novalidate>
            <label class="choice agree-all"><input type="checkbox" class="checkbox checkbox--s" data-agree-all>비즈문자 이용약관 및 개인정보보호정책에 동의합니다</label>
{clause(1,'비즈문자 이용약관 및 개인정보보호정책','v3.0 · 2024.09.02 시행',pill('file','서비스 이용약관 v3.0 · 시행일자: 2024년 09월 02일'),'terms','비즈문자 이용약관 및 개인정보보호정책에 동의합니다')}
{clause(2,'개인정보 수집 및 이용에 대한 안내','',pill('lock','개인정보처리방침 v2.0 · 시행일자: 2022년 06월 24일'),'privacy','개인정보 수집 및 이용에 동의합니다')}
{clause(3,'스팸방지정책','','','spam','스팸방지정책에 동의합니다')}
            {buttons('s2','다음단계')}
          </form>''',f'회원가입 · {MNAME}',('인증코드 입력으로',P['s2']))
def signup4():
    def inp(id,ph,label='',cls='',extra='',err='',type='text'): return f'<input type="{type}" id="{id}" class="input input--m{" "+cls if cls else ""}" placeholder="{ph}"{f" aria-label=%s%s%s"%(chr(34),label,chr(34)) if label else ""}{" "+extra if extra else ""}{f" data-required=%s%s%s"%(chr(34),err,chr(34)) if err else ""}>'
    def row(id,label,field,err=''): return f'''            <div class="auth-row"><label for="{id}">{label}</label><div class="auth-row-field">{field}{msg(id+'-error',err) if err else ''}</div></div>'''
    line=lambda *x:'<div class="auth-inline">'+''.join(x)+'</div>'
    dash='<span aria-hidden="true">-</span>'
    num='inputmode="numeric" maxlength="%d"'
    basic=[row('su-name','사용자 이름',inp('su-name','사용자명을 입력하세요',extra='autocomplete="name"',err='su-name-error'),'사용자 이름을 입력해 주세요.'),
     row('su-id','희망 아이디',line(inp('su-id','영문+숫자 조합',extra='autocomplete="username" autocapitalize="none" spellcheck="false"',err='su-id-error'),'<button type="button" class="btn btn--primary btn--m" data-needs="su-id">중복확인</button>'),'아이디를 입력해 주세요.'),
     row('su-pw','비밀번호',inp('su-pw','8자 이상 영문+숫자+특수문자',type='password',extra='autocomplete="new-password"',err='su-pw-error'),'비밀번호를 입력해 주세요.'),
     row('su-pw2','비밀번호 재입력',inp('su-pw2','비밀번호를 다시 입력',type='password',extra='autocomplete="new-password" data-same="su-pw" data-same-text="비밀번호가 서로 다릅니다."',err='su-pw2-error'),'비밀번호를 다시 입력해 주세요.'),
     row('su-answer','비밀번호 재발급','<span class="field-wrap field-wrap--select"><select id="su-question" class="select select--m select--outlined" aria-label="비밀번호 재발급 질문"><option>가장 기억에 남는 장소는?</option><option>어머니 성함은?</option><option>출신 초등학교 이름은?</option></select></span>'+inp('su-answer','답변 입력 (최대 30자)',extra='maxlength="30" autocomplete="off"',err='su-answer-error'),'질문의 답변을 입력해 주세요.'),
     row('su-mail','E-mail',line(inp('su-mail','이메일 아이디','이메일 아이디',extra='autocapitalize="none" spellcheck="false"',err='su-mail-error'),'<span aria-hidden="true">@</span>',inp('su-domain','도메인','이메일 도메인',extra='autocapitalize="none" spellcheck="false"',err='su-mail-error')),'이메일을 입력해 주세요.'),
     row('su-tel2','휴대전화번호','<div class="auth-inline auth-inline--phone">'+inp('su-tel1','010','휴대전화번호 앞자리','w-80','value="010" '+num%3,'su-tel2-error','tel')+dash+inp('su-tel2','1234','휴대전화번호 가운데 자리',extra=num%4,err='su-tel2-error',type='tel')+dash+inp('su-tel3','5678','휴대전화번호 끝자리',extra=num%4,err='su-tel2-error',type='tel')+'<button type="button" class="btn btn--primary btn--m" data-needs="su-tel1 su-tel2 su-tel3">인증번호 발송</button></div>','휴대전화번호를 입력해 주세요.')]
    org=[row('su-company','상호(법인명)',inp('su-company','상호명 입력',extra='autocomplete="organization"')),
     row('su-biz1','사업자등록번호',line(inp('su-biz1','123','사업자등록번호 앞 3자리','w-80',num%3),dash,inp('su-biz2','12','사업자등록번호 가운데 2자리','w-56',num%2),dash,inp('su-biz3','12345','사업자등록번호 끝 5자리',extra=num%5))),
     row('su-ceo','대표자명',inp('su-ceo','대표자명 입력')),row('su-type','업태',inp('su-type','예) 유통')),row('su-item','종목',inp('su-item','예) 서비스'))]
    nl=chr(10)
    return signup(f'''{member_head('회원가입')}
{steps(1)}
          <p class="auth-notice">비즈문자는 회원님의 개인정보를 소중하게 보호하며, 회원님의 동의 없이는 기재하신 회원정보가 누출되지 않습니다.</p>
          {FORM}
          <form class="auth-form" method="post" action="{P['s5']}" novalidate>
            <h3 class="auth-section">기본정보 입력 <em>(필수)</em></h3>
{nl.join(basic)}
            <h3 class="auth-section auth-section--sub">단체정보 입력</h3>
{nl.join(org)}
            {server_error()}
            {buttons('s3','가입 완료')}
          </form>''',f'회원가입 · {MNAME}',('약관동의로',P['s3']))
def signup5(): return signup(f'''{steps(2)}
          <span class="auth-check auth-check--l">{CHECK}</span>
          <h2 class="done-title">회원가입이 완료되었습니다!</h2>
          <p class="done-text">비즈문자 서비스를 이용해 주셔서 감사합니다.</p>
          <a class="btn btn--navy btn--l btn--block" href="#">서비스 시작하기</a>
          <a class="btn btn--secondary btn--l btn--block done-login" href="{P['login']}">로그인 화면으로</a>''','회원가입이 완료되었습니다',None,'',' auth-card--done')

def screen(name,title,note,body,js=()): page('pages/'+name,title+' — 비즈문자',note+'\n     화면끼리 이어 둔 .html 주소는 미리보기용입니다.',body,drawer(False,None),css=['pages/auth'],js=['auth',*js])
screen(P['login'],'로그인','화면 B-1 로그인. 빈 칸으로 누르면 S-1(입력 비어 있음) 모양이 된다.',login())
screen('login-error.html','로그인','화면 S-2 로그인 — 비밀번호 오류. login.html에서 서버 오류 문구만 채운 모양(확인용).',login('아이디 또는 비밀번호가 올바르지 않습니다. 다시 확인해 주세요.'))
screen(P['find_id'],'아이디 찾기','화면 B-2 아이디 찾기 — 입력.',find_form('find_id','이름','가입자 이름을 입력하세요','이름을 입력해 주세요.','autocomplete="name"','아이디 찾기','find_id_ok'))
screen(P['find_id_ok'],'아이디 찾기','화면 B-3 아이디 찾기 — 결과. 가려진 아이디는 서버가 준 값을 그대로 보여 준다.',find_result('find_id','회원님의 아이디는','biz****@company.com',True))
screen(P['find_pw'],'비밀번호 찾기','화면 B-4 비밀번호 찾기 — 입력.',find_form('find_pw','아이디(이메일)','가입한 아이디를 입력하세요','아이디를 입력해 주세요.','autocomplete="username" autocapitalize="none" spellcheck="false"','비밀번호 재설정','find_pw_ok'))
screen(P['find_pw_ok'],'비밀번호 찾기','화면 B-5 비밀번호 찾기 — 발송 완료.',find_result('find_pw','비밀번호 재설정 링크를 발송했습니다.','biz@company.com',False))
screen(P['s1'],'회원가입','화면 B-6 회원가입 1단계 — 회원구분 선택. 대리점계정을 누르면 B-7 안내 창이 열린다.',signup1(),['modal'])
screen(P['s2'],'회원가입','화면 B-8 회원가입 2단계 — 인증코드 입력 전.',signup2())
screen(P['s2_ok'],'회원가입','화면 B-8 회원가입 2단계 — 인증코드 확인됨.',signup2('ok'))
screen(P['s2_err'],'회원가입','화면 S-3 회원가입 2단계 — 인증코드 오류(확인용).',signup2('error','올바른 인증코드를 입력해 주세요.'))
screen(P['s3'],'회원가입','화면 B-9 회원가입 3단계 — 약관동의. 약관 글은 src/partials에서 가져온다(scripts/build-legal.js).',signup3())
screen(P['s4'],'회원가입','화면 B-10 회원가입 4단계 — 회원정보 입력.',signup4())
screen(P['s5'],'회원가입','화면 B-11 회원가입 5단계 — 가입 완료.',signup5())
