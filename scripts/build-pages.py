"""화면 틀(src/layouts)과 화면(src/pages)의 HTML을 만든다.   실행: python3 scripts/build-pages.py
메뉴·머리띠·푸터는 여기 한 곳에만 적혀 있다. 고친 뒤 다시 실행하면 모든 화면에 반영된다.
만들어진 HTML을 손으로 고치면 다음 실행 때 사라진다."""
import os,json,html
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
'youtube':('16','1.8','M4 4h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7 6.332v3.333l2.667-1.666z'),
'hash':('24','2','M4 9h16M4 15h16M10 3L8 21M16 3l-2 18'),
'smile':('24','2','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01'),
'image':('24','2','M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM21 15l-5-5L5 21'),
'clock':('24','2','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2'),
'save':('24','2','M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8'),
'upload':('24','2','M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12'),
'download':('24','2','M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3'),
'trash':('24','2','M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6'),
'chevron':('24','2','M6 9l6 6 6-6'),
'check':('24','2.5','M20 6L9 17l-5-5'),
'ban':('24','2','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM5 5l14 14'),
'link':('24','2','M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 1 0-7.07-7.07l-1 1M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1-1'),
'shield':('24','2','M12 2L4 5v7c0 5 3.8 9 8 10 4.2-1 8-5 8-10V5l-8-3z'),
'list':('24','2','M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'),
'folder':('24','1.5','M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z'),
'edit':('24','2','M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z'),
'info':('24','2','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01'),
'alert':('24','2','M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01'),
'eye':('24','2','M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'),
'refresh':('24','2','M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15'),
'card-l':('24','1.8','M2 5h20v14H2zM2 10h20'),
'passbook':('24','1.8','M5 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5zM9 3v18M14.5 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5zM12.5 16h4'),
'bankbook':('24','1.8','M3 8v10a2 2 0 0 0 2 2h14M6 4h14a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 7.5h15v2.5H6zM13 14h5'),
'passbook-move':('24','1.8','M3 5h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3zM6.5 5v16M9 11h3M9 15h3M17.5 9H22M20 7l2 2-2 2M22 16h-4.5M19.5 14l-2 2 2 2'),
'smartphone':('24','1.8','M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8.5 5h7v11h-7zM12 19h.01'),
'calendar':('24','2','M3 4h18v18H3zM16 2v4M8 2v4M3 10h18'),
'receipt':('24','2','M14 2H6a2 2 0 0 0-2 2v18l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2V8zM14 2v6h6M9 13h6M9 17h6'),
'mail':('24','2','M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6 12 13 2 6'),
'book':('24','2','M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'),
'copy':('24','2','M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1')}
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
      <dialog class="modal modal--center agency-modal" id="agency" aria-labelledby="agency-title">
        <button type="button" class="modal-x" aria-label="닫기" data-modal-close>{ic('close')}</button>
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

# ─────────────── 문자 발송 (D-2 일반 문자 · D-3 광고 문자) ───────────────
SMP=json.load(open(SRC+'partials/send-samples.json')) # 견본 문구·연락처(scripts/build-samples.js). 실제 사이트에서는 서버 목록으로 바뀐다
esc=lambda t:html.escape(t,quote=True)
SENDERS=['02-1234-5678 (대표번호)','010-9999-8888 (마케팅)','070-4567-1234 (고객센터)']
GROUPS=['전체','VIP 고객','신규 고객','일반 회원','휴면 회원','이벤트 참여']
CHARS='★☆♥♡♣♠◆◇■□●○▲△▼▽※☎☏✉✓✔✕♪♬☀☁☂❤→←↑↓◀▶〓【】『』「」〔〕·…'+'₩¤£¥‰℃℉№©®™▷◁⇒±×÷∞≡≈°' # 앞 46개는 Figma S-25, 뒤는 원본에만 있던 것
TYPES3=[('SMS','단문'),('LMS','장문'),('MMS','멀티')]
def head(n,title,extra=''): return f'<header class="send-head"><span class="send-num" aria-hidden="true">{n}</span><h2 id="send-h{n}">{title}</h2>{extra}</header>'
def step(n,title,body,extra='',cls=''): return f'''            <section class="send-step{cls}" aria-labelledby="send-h{n}">
              {head(n,title,extra)}
{body}
            </section>'''
def seg(label,items,on,attr,cls=''): return f'<div class="seg{cls}" role="group" aria-label="{label}">'+''.join(f'<button type="button" {attr}="{v}" aria-pressed="{"true" if v==on else "false"}">{t}</button>' for v,t in items)+'</div>'
def toggle(key,label,on=False,extra=''): return f'<label class="choice"><input type="checkbox" class="toggle" role="switch" data-send-toggle="{key}"{" checked" if on else ""}> <span>{label}{extra}</span></label>'
def card(box,title,typ,text,cat='',img='',foot='',meta='',hide=True):
    pic=f'<img src="../images/sample/{img}" alt="">' if img else ''
    return f'''            <li class="msg-card" data-box="{box}" data-type="{typ}"{f' data-cat="{esc(cat)}"' if cat else ""} data-title="{esc(title)}"{" hidden" if hide else ""}>
              <div class="msg-phone" aria-hidden="true">▂▄▆ ▭</div>
              <button type="button" class="msg-body" data-card-use aria-label="{esc(title)} — 작성 칸에 넣기"><span class="msg-bubble">{pic}<span class="msg-text">{esc(text)}</span></span></button>
              <strong class="msg-title">{esc(meta or title)}</strong>
              <div class="msg-actions"><button type="button" data-card-use>{ic("send")}전송</button>{foot}</div>
            </li>'''
SAVE=f'<button type="button" data-card-save>{ic("save")}저장</button>';DEL=f'<button type="button" data-card-delete>{ic("trash")}삭제</button>'
def library():
    first=SMP['cats'][0]
    cards=[card('theme',c['title'],c['type'],c['text'],c['cat'],c.get('img',''),SAVE,c['label'],not(c['cat']==first and c['type']=='SMS')) for c in SMP['cards']]
    cards+=[card('saved',c['title'],c['type'],c['text'],foot=DEL) for c in SMP['saved']]
    cards+=[card('sent','보낸문자 '+c['when'],c['type'],c['text'],foot=SAVE+DEL,meta=f"{c['when']} · {c['count']:,}명 발송") for c in SMP['sent']]
    cats=''.join(f'<li><button type="button" data-lib-cat="{esc(c)}" aria-pressed="{"true" if i==0 else "false"}">{esc(c)}{"<span class=%scat-new%s>N</span>"%(chr(34),chr(34)) if i==0 else ""}</button></li>' for i,c in enumerate(SMP['cats']))
    return f'''        <section class="send-library" aria-label="문자함" data-lib>
          <div class="lib-tabs" role="group" aria-label="문자함 종류">{"".join(f'<button type="button" class="tab tab--underline" data-lib-box="{v}" aria-pressed="{"true" if v=="theme" else "false"}">{t}</button>' for v,t in [("theme","테마문자"),("saved","저장문자"),("sent","보낸문자")])}</div>
          <div class="lib-bar">
            {seg("문자 길이",TYPES3,"SMS","data-lib-type"," seg--lib")}<button type="button" class="link-auto" data-lib-auto hidden>작성 중인 길이로</button>
            <div class="lib-search"><span class="field-wrap field-wrap--icon">{ic("search")}<input type="search" class="input input--m" placeholder="제목·내용 검색" aria-label="문자함 검색" autocomplete="off" data-lib-query></span><button type="button" class="btn btn--primary btn--s" data-lib-search>검색</button><button type="button" class="btn btn--link btn--s" data-lib-reset hidden>초기화</button></div>
          </div>
          <div class="lib-body">
            <ul class="lib-cats" aria-label="분류" data-lib-cats>{cats}</ul>
            <!-- 저장문자 탭에서만 보이는 편집 칸 (Figma에 그림이 없어 원본 코드 기준) -->
            <div class="saved-edit" data-saved-edit hidden>
              <div class="saved-box">
                <div class="saved-head"><strong data-saved-state>새 저장문자</strong><button type="button" class="link-auto" data-saved-new hidden>새로 쓰기</button></div>
                <textarea aria-label="저장문자 내용" aria-describedby="saved-error" placeholder="메시지를 입력하면 저장해 두고 다시 쓸 수 있습니다." data-saved-text></textarea>
                <p class="saved-byte" data-saved-byte>0 / 90 byte</p>
                <div class="saved-title"><label for="saved-title">제목</label><input type="text" class="input input--s" id="saved-title" placeholder="제목 없음" autocomplete="off" data-saved-title></div>
              </div>
              {msg("saved-error","내용을 입력해 주세요.")}
              <div class="saved-actions"><button type="button" class="btn btn--secondary btn--m" data-saved-update disabled>{ic("pencil")}수정</button><button type="button" class="btn btn--primary btn--m" data-saved-add>+ 추가</button></div>
              <button type="button" class="btn btn--outline btn--m btn--block" data-saved-use>{ic("send")}작성 칸에 넣기</button>
            </div>
            <div class="lib-list">
          <!-- 서버 목록(asp:Repeater) 자리. 한 장마다 data-box · data-cat · data-type · data-title만 채우면 거르기와 넣기가 된다 -->
          <ul class="msg-cards" data-lib-cards>
{chr(10).join(cards)}
          </ul>
          <p class="lib-empty" data-lib-empty role="status" hidden>검색 결과가 없습니다. 다른 분류나 검색어를 시도해 보세요.</p>
            </div>
          </div>
        </section>'''
def picker():
    def cells(L,cls=''): return ''.join(f'<button type="button" aria-pressed="false" data-insert="{esc(c)}"{cls}>{esc(c)}</button>' for c in L)
    return f'''<dialog class="modal deco-modal" id="send-deco" aria-labelledby="send-deco-title">
  <div class="modal-header"><h2 class="modal-title" id="send-deco-title">문자 꾸미기</h2><button type="button" class="modal-close" data-modal-close aria-label="닫기"></button></div>
  <div class="deco-tabs" role="group" aria-label="넣을 것">{"".join(f'<button type="button" class="tab tab--chip" data-deco-tab="{k}" aria-pressed="{"true" if k=="char" else "false"}">{t}</button>' for k,t in [("char","특수문자"),("emoji","이모티콘"),("var","변수 넣기")])}</div>
  <div class="modal-body">
    <div class="deco-grid" data-deco-panel="char" role="group" aria-label="특수문자">{cells(CHARS)}</div>
    <div class="deco-grid" data-deco-panel="emoji" role="group" aria-label="이모티콘" hidden>{cells(SMP["emoji"])}</div>
    <div class="deco-vars" data-deco-panel="var" role="group" aria-label="변수" hidden><button type="button" aria-pressed="false" data-insert="#이름#"><code>#이름#</code>수신자 이름</button></div>
  </div>
  <div class="modal-footer"><button type="button" class="btn btn--secondary btn--s" data-modal-close>닫기</button><button type="button" class="btn btn--primary btn--s" data-deco-insert disabled>본문에 넣기</button></div>
</dialog>'''
def send_dialogs(ad):
    result='#' # 전송결과: 일반 E-5 · 광고 E-6 · 예약 E-8. 화면을 만들면 잇는다
    return f'''{picker()}
<!-- S-6 수신자 없음 -->
<dialog class="modal" id="send-empty" aria-labelledby="send-empty-title">
  <div class="modal-header"><h2 class="modal-title" id="send-empty-title">받는 사람이 없습니다</h2><button type="button" class="modal-close" data-modal-close aria-label="닫기"></button></div>
  <div class="modal-body">문자를 받을 사람을 1명 이상 추가해 주세요. 번호를 직접 입력하거나 주소록·엑셀에서 불러올 수 있습니다.</div>
  <div class="modal-footer"><button type="button" class="btn btn--primary btn--m" data-modal-close autofocus>확인</button></div>
</dialog>
<!-- 테스트 발송: 원본의 번호 입력창(prompt)을 같은 창 모양으로 옮긴 것 -->
<dialog class="modal test-modal" id="send-test" aria-labelledby="send-test-title">
  <div class="modal-header"><h2 class="modal-title" id="send-test-title">테스트 하기</h2><button type="button" class="modal-close" data-modal-close aria-label="닫기"></button></div>
  <div class="modal-body"><label class="form-label" for="send-test-phone">테스트 수신 번호</label><input type="tel" class="input input--l" id="send-test-phone" placeholder="010-0000-0000" autocomplete="off" aria-describedby="send-test-error">{msg("send-test-error","번호를 다시 확인해 주세요. 예) 010-1234-5678")}</div>
  <div class="modal-footer"><button type="button" class="btn btn--secondary btn--m" data-modal-close>취소</button><button type="button" class="btn btn--primary btn--m" data-send-test-ok>테스트 보내기</button></div>
</dialog>
<!-- 저장문자·보낸문자 삭제 확인: 원본의 확인창(confirm)을 같은 창 모양으로 옮긴 것 -->
<dialog class="modal test-modal" id="send-delete" aria-labelledby="send-delete-title">
  <div class="modal-header"><h2 class="modal-title" id="send-delete-title">문자 삭제</h2><button type="button" class="modal-close" data-modal-close aria-label="닫기"></button></div>
  <div class="modal-body" data-delete-text>이 저장 문자를 삭제할까요?</div>
  <div class="modal-footer"><button type="button" class="btn btn--secondary btn--m" data-modal-close>취소</button><button type="button" class="btn btn--danger btn--m" data-delete-ok>삭제</button></div>
</dialog>
<!-- S-8 발송 접수 완료: 서버가 접수한 뒤 이 화면을 돌려줄 때 data-modal-auto를 붙이면 바로 열린다 -->
<dialog class="modal modal--center done-modal" id="send-done" aria-labelledby="send-done-title">
  <button type="button" class="modal-x" data-modal-close aria-label="닫기">{ic("close")}</button>
  <span class="done-check">{ic("check")}</span>
  <h2 id="send-done-title" data-done-title>발송이 접수되었습니다</h2>
  <p data-done-text>1,248건이 발송 대기열에 등록되었습니다.<br>처리 결과는 전송결과에서 확인할 수 있어요.</p>
  <div class="done-actions"><button type="button" class="btn btn--secondary btn--l" data-modal-close>확인</button><a class="btn btn--navy btn--l" href="{result}" data-done-link>전송결과 보기</a></div>
</dialog>'''
def send(ad):
    kind='광고 문자' if ad else '일반 문자'
    tip=lambda cls,t:f'<li{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}>{t}</li>'
    law='<p class="send-law">● 광고 문자 의무사항: 메시지 시작 (광고) 표기, 사업자명, 080 무료수신거부번호가 자동 포함됩니다. 야간(21:00~08:00) 발송 시 별도 동의가 필요합니다.</p>' if ad else ''
    groups=''.join(f'<li><button type="button" data-addr-group="{"" if i==0 else g}" aria-pressed="{"true" if i==0 else "false"}">{g}<span>{len(SMP["contacts"]) if i==0 else sum(c["group"]==g for c in SMP["contacts"])}</span></button></li>' for i,g in enumerate(GROUPS))
    people='\n'.join(f'                      <li data-group="{c["group"]}"><label class="contact"><input type="checkbox" class="checkbox checkbox--s" value="{c["phone"]}" data-name="{c["name"]}"><span class="contact-initial" aria-hidden="true">{c["name"][0]}</span><span class="contact-text"><strong>{c["name"]}</strong><span>{c["phone"]}</span></span><span class="contact-group">{c["group"]}</span></label></li>' for c in SMP['contacts'])
    opts=''.join(f'<option value="{o.split(" ")[0]}">{o}</option>' for o in SENDERS)
    pop=lambda L:''.join(f'<li><button type="button" class="pop-item" data-fill="{esc(t)}" data-fill-title="{esc(ti)}"><strong>{esc(a)}</strong><span>{esc(t)}</span></button></li>' for ti,a,t in L)
    tmpl=pop([(c['title'],c['title'],c['text']) for c in SMP['saved']]);recent=pop([('',f"{c['when']} · {c['count']:,}명",c['text']) for c in SMP['sent']])
    s1=f'''              <div class="send-body">
                <span class="field-wrap field-wrap--select field-wrap--icon">{ic("phone")}<select class="select select--xl" aria-labelledby="send-h1" data-send-from>{opts}</select></span>
                <p class="send-help">{ic("info")}사전 등록된 발신번호만 선택할 수 있으며, 변경 시 본인인증이 필요합니다.</p>
              </div>'''
    s2=f'''              <div class="send-chips-row"><button type="button" class="chip-btn chip-btn--ok" data-send-check>{ic("check")}전송 가능 번호 확인</button><a class="chip-btn chip-btn--no" href="#">{ic("ban")}수신거부 제외(관리)</a></div>
              <div class="send-body">
                <div class="add-row"><span class="field-wrap field-wrap--icon">{ic("phone")}<input type="tel" class="input input--xl" placeholder="010-0000-0000 (Enter로 추가)" aria-label="받는 번호" aria-describedby="send-phone-error" autocomplete="off" data-send-phone></span><button type="button" class="btn btn--primary btn--xl" data-send-add>+ 추가</button></div>
                {msg("send-phone-error","번호를 다시 확인해 주세요. 예) 010-1234-5678")}
                <div class="to-list" data-to-box hidden><div class="to-head"><strong data-to-count>받는 사람 0명</strong><button type="button" class="btn btn--link btn--xs" data-to-clear>모두 지우기</button></div><ul data-to-list></ul></div>
                <input type="hidden" data-send-value="phones"><!-- 받는 번호를 쉼표로 이은 값. 아래 셋과 함께 서버 컨트롤(asp:HiddenField)로 바꿔 쓴다 -->
                <input type="hidden" data-send-value="type"><!-- SMS · LMS · MMS -->
                <input type="hidden" data-send-value="when"><!-- now · reserve -->
                <input type="hidden" data-send-value="images"><!-- 문자함에서 가져온 그림의 주소(쉼표로 이음). 직접 올린 파일은 여기가 아니라 data-image-file에 들어 있다 -->
                <div class="source-row"><button type="button" class="btn btn--soft btn--m" data-panel="send-addr" aria-expanded="true" aria-controls="send-addr">{ic("users")}주소록 불러오기{ic("chevron")}</button><button type="button" class="btn btn--soft btn--m" data-panel="send-excel" aria-expanded="false" aria-controls="send-excel">{ic("upload")}엑셀 파일 업로드{ic("chevron")}</button></div>
                <div class="addr" id="send-addr">
                  <div class="addr-top">
                    <div class="addr-search"><span class="field-wrap field-wrap--icon">{ic("search")}<input type="search" class="input input--m" placeholder="이름 또는 번호 검색" aria-label="주소록 검색" autocomplete="off" data-addr-query></span><a class="btn btn--soft btn--m" href="#">{ic("users")}주소록 관리</a></div>
                    <div class="addr-count"><strong data-addr-count role="status">0/{len(SMP["contacts"])} 선택</strong><button type="button" data-addr-all>전체선택</button><button type="button" data-addr-none>선택해제</button></div>
                  </div>
                  <div class="addr-body">
                    <div class="addr-groups"><p>{ic("users")}그룹 선택</p><ul aria-label="그룹">{groups}</ul></div>
                    <ul class="addr-list" aria-label="연락처" data-addr-list>
{people}
                      <li class="addr-empty" data-addr-empty hidden>찾는 연락처가 없습니다.</li>
                    </ul>
                  </div>
                  <div class="addr-foot"><button type="button" class="addr-close" data-addr-close>닫기</button><button type="button" class="btn btn--primary btn--xs" data-addr-add disabled>+ 선택 추가</button></div>
                </div>
                <div class="excel" id="send-excel" hidden>
                  <p>엑셀 파일을 올리면 연락처를 한 번에 넣을 수 있습니다.</p>
                  <div class="file-upload" data-file-upload data-max-files="1">
                    <label class="file-drop"><span class="file-drop-icon"></span><strong class="file-drop-title">파일을 여기로 끌어다 놓으세요</strong><span class="file-drop-help">xls · xlsx · csv, 최대 5,000건</span><span class="btn btn--outline btn--s">파일 선택</span><input type="file" class="sr-only" accept=".xls,.xlsx,.csv" data-excel-file></label>
                    <ul class="file-list"></ul>
                  </div>
                  <div class="excel-foot"><a class="btn btn--link btn--s" href="#">{ic("download")}엑셀 템플릿 다운로드</a><button type="button" class="btn btn--primary btn--s" data-excel-apply disabled>수신자로 적용</button></div>
                </div>
              </div>'''
    auto=f'<span class="type-auto" data-type-auto>자동 판별</span><button type="button" class="link-auto" data-type-reset hidden title="내용에 맞춰 자동으로 고르기">자동으로 전환</button>'
    s3=f'''              <div class="send-body">
                <div class="title-row">
                  <label for="send-title"><strong>메시지 제목</strong> <span>(목록 식별용 · 수신자에게는 노출되지 않음)</span></label>
                  <div class="title-tools">
                    <button type="button" class="tool-btn" data-pop="send-tmpl" aria-expanded="false" aria-controls="send-tmpl">{ic("file")}템플릿{ic("chevron")}</button>
                    <button type="button" class="tool-btn" data-pop="send-recent" aria-expanded="false" aria-controls="send-recent">{ic("clock")}최근발송{ic("chevron")}</button>
                    <button type="button" class="tool-btn" data-send-save="template">{ic("save")}템플릿 저장</button>
                    <ul class="pop-list" id="send-tmpl" aria-label="템플릿" hidden>{tmpl}</ul>
                    <ul class="pop-list" id="send-recent" aria-label="최근발송" hidden>{recent}</ul>
                  </div>
                </div>
                <input type="text" class="input input--l" id="send-title" placeholder="{"예) 5월 회원 쿠폰 발송" if ad else "예) 예약 안내 5/24"}" autocomplete="off" data-send-title>
                <div class="editor">
                  <div class="editor-bar" role="group" aria-label="본문에 넣기"><button type="button" data-deco="char">{ic("hash")}특수문자{ic("chevron")}</button><button type="button" data-deco="emoji">{ic("smile")}이모티콘{ic("chevron")}</button><button type="button" data-deco="var">{ic("file")}변수{ic("chevron")}</button><button type="button" data-image-add>{ic("image")}이미지</button><span class="editor-type" data-type-tag>{"LMS" if ad else "SMS"}</span></div>
                  <textarea aria-label="메시지 내용" placeholder="안녕하세요, #이름#님. 메시지를 입력해 주세요." aria-describedby="send-hint send-text-error" data-send-text></textarea>
                </div>
                <input type="file" class="sr-only" accept=".jpg,.jpeg,.png" multiple tabindex="-1" aria-label="이미지 첨부" data-image-file>
                <div class="count-row"><span>{ic("info")}<span id="send-hint" data-type-hint>{"장문 최대 2,000byte (한글 약 1,000자)" if ad else "90byte 초과 시 LMS로 자동 전환"}</span></span><strong data-byte aria-live="off">0 / {"2,000" if ad else "90"} byte · 0자</strong></div>
                {msg("send-text-error","메시지를 입력해 주세요.")}
                <ul class="thumbs" data-image-list aria-label="첨부 이미지" hidden></ul>
                {msg("send-image-error","")}
                <div class="option-row">{toggle("ad","광고 표시",True) if ad else ""}{toggle("unsub","수신거부 080",ad)}{toggle("link","링크 도메인")}<button type="button" class="btn btn--secondary btn--m" data-send-save="draft">{ic("save")}임시저장</button></div>
                <div class="option-boxes" data-option-boxes{"" if ad else " hidden"}>
                  <div class="option-box" data-option="unsub"{"" if ad else " hidden"}><div><label for="send-unsub">수신거부 번호 (080){"<em>필수</em>" if ad else ""}</label><button type="button" class="btn btn--link btn--xs" data-option-insert="unsub">본문 삽입 →</button></div><input type="tel" class="input input--m" id="send-unsub" placeholder="080-700-0000" autocomplete="off"{' value="080-700-0000"' if ad else ""}></div>
                  <div class="option-box" data-option="link" hidden><div><label for="send-link">링크 도메인</label><button type="button" class="btn btn--link btn--xs" data-option-insert="link">본문 삽입 →</button></div><input type="text" class="input input--m" id="send-link" placeholder="biz.ly" autocomplete="off" autocapitalize="none" spellcheck="false"></div>
                </div>
                {msg("send-ad-error","광고 문자에는 (광고) 표시와 080 수신거부 번호가 꼭 들어가야 합니다.") if ad else ""}
              </div>'''
    s4=f'''              <div class="send-body">
                {seg("발송 시점",[("now",ic("send")+"즉시 발송"),("reserve",ic("clock")+"예약 발송")],"now","data-when"," seg--when")}
                <!-- S-21 예약 발송 선택. 입력 방식·분 간격은 운영 확인 OPS-16 -->
                <div class="reserve" data-reserve hidden>
                  <strong id="send-reserve-label">예약 일시</strong>
                  <div class="date-field" data-date-picker="datetime" data-min="today" data-min-minutes="10" data-format="yyyy-mm-dd (w)">
                    <span class="field-wrap field-wrap--date"><input class="input input--l" placeholder="날짜 선택" aria-label="예약 날짜" aria-describedby="send-reserve-help send-reserve-error" data-reserve-date></span>
                    <input class="input input--l reserve-time" placeholder="시간" aria-label="예약 시간" data-date-time>
                  </div>
                  {msg("send-reserve-error","예약 날짜와 시간을 골라 주세요. 지금부터 10분 뒤부터 예약할 수 있어요.")}
                  <p class="field-msg" id="send-reserve-help">현재 시각보다 10분 이후로만 예약할 수 있어요. 예약한 메시지는 전송결과 &gt; 예약관리에서 수정·취소할 수 있습니다.</p>
                </div>
              </div>'''
    rate='36' if ad else '15'
    return f'''<div class="app">
{side(True,("문자 발송",kind))}
  <div class="app-main">
{topbar}
    <main class="app-content" id="content" tabindex="-1">
      <nav class="breadcrumb" aria-label="현재 위치"><ol><li><a href="#">홈</a></li><li><a href="#">문자 발송</a></li><li aria-current="page">{kind}</li></ol><a class="breadcrumb-back" href="#">이전</a></nav>
      <header class="page-title send-title"><h1>{kind}</h1><p>{"LMS 광고 메시지를 효과적으로 발송하세요. (수신거부 안내 자동 포함)" if ad else "고객에게 일반 단문/장문 메시지를 쉽고 빠르게 전송하세요."}</p></header>
      <!-- data-send: normal(일반) · ad(광고). data-rate-*: 고객별 건당 요금(서버 값). data-preview: 미리보기용 — 서버에 붙일 때 지운다(지우면 「바로 발송」이 그대로 서버로 간다) -->
      <div class="send" data-send="{"ad" if ad else "normal"}" data-rate-sms="15" data-rate-lms="36" data-rate-mms="100" data-preview>
        <details class="send-info" open>
          <summary><span class="info-mark" aria-hidden="true">i</span><strong>{"광고 문자" if ad else "일반문자"} 이용 안내</strong><small>발송 전 꼭 확인해 주세요</small>{ic("chevron")}</summary>
          <div class="info-cols">
            <ul>{tip("",'비즈문자 엑셀 컨트롤은 직접입력 · 주소록 · 복사하여 붙여넣기 · 엑셀불러오기 기능을 제공합니다.')}{tip("o3",'멀티문자는 문자 2,000바이트 + 이미지 3개까지 전송이 가능합니다.')}{tip("only-l",'가격표기 시 ₩ 기호 사용을 원하시면 메시지 툴바의 이모티콘 버튼을 클릭하세요.')}{tip("only-l",'2015년 9월 전기통신사업법 개정안(84조의2)에 따라 내번호(발신번호) 등록 시 본인인증이 필요합니다. <a href="#">발신번호 등록 →</a>')}</ul>
            <ul>{tip("o2",'주소록에서 수신거부번호를 등록하시면 전송 시 해당 번호는 자동으로 제외됩니다.')}{tip("o4",'대량 단문문자전송이 기존 80byte → 90byte로 확장되었습니다. (한글 5글자, 영문 10글자 추가)')}{tip("only-l",'전송 결과가 성공이지만 휴대폰으로 못받은 경우 <a href="#">[이동통신사 스팸규정 안내]</a>를 참고하세요.')}</ul>
          </div>
          {law}
        </details>
        <div class="send-main">
          <div class="send-col">
{step(1,"발신번호",s1,'<a class="send-head-link" href="#">+ 발신번호 등록</a>')}
{step(2,"수신 번호",s2,'<span class="send-head-count" data-head-count hidden></span>')}
          </div>
          <div class="send-col">
{step(3,"메시지 내용",s3,auto+seg("문자 길이",TYPES3,"LMS" if ad else "SMS","data-type"," seg--type"))}
{step(4,"발송 시점",s4," "," send-step--when")}
          </div>
          <aside class="send-side" aria-label="미리보기와 요금">
            <h2>미리보기</h2>
            <div class="phone">
              <div class="phone-bar" aria-hidden="true"><span>9:41</span><span>▂▄▆ ▭</span></div>
              <div class="phone-head"><span aria-hidden="true">B</span><strong>Biz SMS</strong></div>
              <div class="phone-chat"><div class="phone-bubble is-empty" data-preview-bubble>{ic("chat")}<div class="phone-images" data-preview-images hidden></div><p data-preview-text>메시지를 입력하면<br>미리보기가 표시됩니다</p></div></div>
              <div class="phone-input" aria-hidden="true">문자 메시지</div>
            </div>
            <dl class="cost"><div><dt>수신자</dt><dd data-sum="count">0명</dd></div><div><dt>건당 요금</dt><dd data-sum="rate">{rate}원</dd></div><div class="cost-total"><dt>예상 비용</dt><dd data-sum="cost">0원</dd></div></dl>
            <div class="send-actions"><button type="button" class="btn btn--secondary btn--l is-idle" data-send-test>{ic("send")}테스트 하기</button><button type="submit" class="btn btn--primary btn--l is-idle" data-send-submit>{ic("send")}<span data-submit-text>바로 발송</span></button></div>
            <p class="send-hint" data-send-hint role="status">받는 사람을 추가하세요</p>
          </aside>
        </div>
{library()}
      </div>
    </main>
{footer("    ")}
  </div>
</div>
'''
def send_page(name,title,note,ad): page('pages/'+name,title+' — 비즈문자',note+'\n     화면끼리 이어 둔 .html 주소는 미리보기용입니다.',send(ad)+send_dialogs(ad),drawer(True,('문자 발송','광고 문자' if ad else '일반 문자')),css=['pages/send'],js=['modal','date-picker','file-upload','send'])
send_page('send.html','일반 문자','화면 D-2 일반 문자. 받는 사람 없이 「바로 발송」을 누르면 S-6, 보내면 S-8이 열린다. 예약 발송은 S-21, 특수문자·이모티콘·변수는 S-25.\n     탭마다 바로 열어 보기(미리보기용): send.html#long 장문 · #multi 멀티 · #excel 엑셀 · #reserve 예약 · #saved 저장문자 · #sent 보낸문자 · #emoji 이모티콘 · #var 변수 · #empty S-6 · #done S-8',False)
send_page('send-ad.html','광고 문자','화면 D-3 광고 문자. D-2와 같은 틀에 (광고) 표시·080 수신거부가 켜져 있고 장문으로 시작한다.',True)

# ───────────── 주소록 (E-1 관리 · E-2 등록 · E-4 등록대행) ─────────────
ADDR=[('김민수','010-1234-5678','VIP 고객','2026-04-10'),('이서연','010-2345-6789','신규 고객','2026-04-09'),('박지훈','010-3456-7890','일반 회원','2026-04-08'),('최예린','010-4567-8901','VIP 고객','2026-04-07'),('정승호','010-5678-9012','이벤트 참여','2026-04-05'),('한가영','010-6789-0123','일반 회원','2026-04-03'),('김민수','010-1234-5678','VIP 고객','2026-04-02')]
ADDR_G=[('전체','4827'),('VIP 고객','324'),('신규 고객','186'),('일반 회원','2901'),('휴면 회원','843'),('이벤트 참여','573')]
XMARK='<button type="button" class="modal-close" data-modal-close aria-label="닫기"></button>'
def guide(items,cls=''): return f'''      <details class="guide{cls}" open>
        <summary>{ic("info")}<span>이용안내</span>{ic("chevron")}</summary>
        <ul>{"".join(f"<li>{i}</li>" for i in items)}</ul>
      </details>'''
def g_opts(first): return f'<option value="">{first}</option>'+''.join(f'<option>{g}</option>' for g,_ in ADDR_G[1:])
def field(id,label,ctl,req=False,help=''): return f'''<div class="form-field"><label class="form-label" for="{id}">{label}{' <span class="required" aria-hidden="true">*</span>' if req else ''}</label>{ctl}{help}</div>'''
def inp(id,ph,key,typ='text',size='m',extra=''): return f'<input type="{typ}" class="input input--{size}" id="{id}" placeholder="{ph}" autocomplete="off" data-f="{key}"{extra}>'
def addr_row(n,t,g,d,memo=''): return f'''              <tr data-group="{g}" data-memo="{memo}">
                <td class="c-check"><input type="checkbox" class="checkbox addr-check" aria-label="{n} {t} 선택" data-check></td>
                <td class="c-name" title="{memo}">{n}</td><td class="c-phone" title="{g}">{t}</td><td class="c-group"><span class="addr-tag">{g}</span></td><td class="c-date">{d}</td>
                <td class="c-act"><button type="button" aria-label="{n} 수정" data-edit>{ic("edit")}</button><button type="button" aria-label="{n} 삭제" data-delete>{ic("trash")}</button></td>
              </tr>'''
def dialog(id,title,body,ok,kind='danger',attr='',no='취소',cls='addr-modal',sub='secondary'): return f'''<dialog class="modal {cls}" id="{id}" aria-labelledby="{id}-title">
  <div class="modal-header"><h2 class="modal-title" id="{id}-title">{title}</h2>{XMARK}</div>
  <div class="modal-body">{body}</div>
  <div class="modal-footer"><button type="button" class="btn btn--{sub} btn--m" data-modal-close>{no}</button><button type="button" class="btn btn--{kind} btn--m" {attr}>{ok}</button></div>
</dialog>
'''
def addr_shell(cur,desc,body,group='주소록',menu=None,cls='addr-title'): return f'''<div class="app">
{side(True,(group,menu or cur))}
  <div class="app-main">
{topbar}
    <main class="app-content" id="content" tabindex="-1">
      <nav class="breadcrumb" aria-label="현재 위치"><ol><li><a href="#">홈</a></li><li><a href="#">{group.replace("전송 결과","전송결과")}</a></li><li aria-current="page">{cur}</li></ol><a class="breadcrumb-back" href="#">이전</a></nav>
      <header class="page-title {cls}"><h1>{cur}</h1><p>{desc}</p></header>
{body}
    </main>
{footer("    ")}
  </div>
</div>
'''
def address():
    stats=''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in [('전체 연락처','4,827'),('그룹','12'),('최근 추가','38'),('이번 달 발송','45,820')])
    groups=''.join(f'<li><button type="button" data-group-pick="{"" if i==0 else g}" aria-pressed="{"true" if i==0 else "false"}"><span>{g}</span><b>{n}</b></button></li>' for i,(g,n) in enumerate(ADDR_G))
    menu=lambda k,t:f'<span class="pop-wrap"><button type="button" class="btn btn--secondary btn--s" aria-haspopup="true" aria-expanded="false" data-menu="{k}">{t}{ic("chevron")}</button><ul class="addr-menu" data-menu-list="{k}" hidden></ul></span>'
    help_=f'<a class="btn btn--outline btn--xs" href="address-help.html">{ic("user")}주소록 등록대행</a>'
    body=f'''{guide(["이름에 마우스를 올려 놓으면 메모가 표시되며, 핸드폰에 마우스를 올려 놓으면 그룹명이 표시됩니다.","<span>주소록등록에 어려움이 있으실 경우 대행해 드립니다.</span> "+help_,"080 ARS수신거부로 등록된 수신거부번호는 수정 및 삭제가 되지 않습니다."]," guide--wide")}
      <!-- 숫자·그룹·연락처는 서버 값으로 바꾼다. data-preview: 미리보기용 — 서버에 붙일 때 지운다 -->
      <div class="addr" data-address data-preview>
        <dl class="addr-stats">{stats}</dl>
        <div class="addr-main">
          <section class="addr-groups" aria-labelledby="addr-g">
            <h2 id="addr-g">그룹</h2>
            <ul data-groups>{groups}</ul>
            <div class="group-new" data-group-new hidden>
              <label class="form-label" for="addr-group-new">새 그룹명</label>
              <input type="text" class="input input--s" id="addr-group-new" placeholder="그룹명을 입력하세요" autocomplete="off" maxlength="30" aria-describedby="addr-group-error">
              {msg("addr-group-error","그룹명을 입력해 주세요.")}
              <div><button type="button" class="btn btn--primary btn--s" data-group-save>추가</button><button type="button" class="btn btn--secondary btn--s" data-group-cancel>취소</button></div>
            </div>
            <div class="group-btns"><button type="button" class="btn btn--secondary btn--s btn--dash" aria-expanded="false" data-group-open>+ 그룹 추가</button><a class="btn btn--secondary btn--s" href="#">{ic("link")}POS 연동</a></div>
          </section>

          <section class="addr-list" aria-label="연락처 목록">
            <div class="addr-search"><span class="field-wrap field-wrap--icon">{ic("search")}<input type="search" class="input input--m" aria-label="이름·전화번호 검색" placeholder="이름·전화번호 검색" autocomplete="off" data-query></span>
              <a class="btn btn--secondary btn--s" href="address-add.html#excel">{ic("upload")}엑셀 업로드</a><button type="button" class="btn btn--secondary btn--s" data-export>{ic("download")}내보내기</button><button type="button" class="btn btn--primary btn--s" aria-expanded="false" data-add-open>+ 새 주소 추가</button></div>
            <div class="addr-tools"><span>주소록 도구</span><button type="button" class="btn btn--secondary btn--xs" data-dedupe>− 중복번호 제거</button><button type="button" class="btn btn--secondary btn--xs" data-tool="block">{ic("ban")}수신거부 등록</button><button type="button" class="btn btn--secondary btn--xs" data-tool="trash">{ic("trash")}수신거부 번호 휴지통</button></div>
            <!-- 연락처를 고르면 나오는 줄 (Figma에 그림이 없어 원본 코드 기준) -->
            <div class="addr-picked" role="group" aria-label="고른 연락처로 할 일" data-picked hidden>
              <strong role="status">{ic("check")}<span data-picked-count>0명 선택됨</span></strong>
              <button type="button" class="btn btn--primary btn--s" data-send="normal">{ic("chat")}일반문자 전송</button><button type="button" class="btn btn--navy btn--s" data-send="ad">{ic("send")}광고 문자 전송</button>
              {menu("move","그룹으로 이동")}{menu("copy","그룹으로 복사")}
              <button type="button" class="btn btn--secondary btn--s" data-block-picked>{ic("ban")}수신거부 등록</button><button type="button" class="btn btn--danger-outline btn--s" data-delete-picked>{ic("trash")}주소삭제</button>
            </div>
            <!-- 서버 목록(asp:Repeater) 자리. 줄마다 data-group(그룹) · data-memo(메모)를 채운다. 수정·삭제할 수 없는 080 수신거부 번호는 <tr data-locked> -->
            <table class="addr-table">
              <thead><tr><th class="c-check" scope="col"><label><input type="checkbox" class="checkbox addr-check" aria-label="전체 선택" data-check-all><span aria-hidden="true">전체 선택</span></label></th><th scope="col">이름</th><th scope="col">전화번호</th><th scope="col">그룹</th><th scope="col">등록일</th><th class="c-act" scope="col">작업</th></tr></thead>
              <tbody data-rows>
{chr(10).join(addr_row(*r,"단골 고객 · 오전 연락 선호" if i==0 else "") for i,r in enumerate(ADDR))}
              </tbody>
            </table>
            <p class="addr-none" role="status" data-none hidden></p>
            <!-- 10건이 넘으면 여기에 페이지 번호(nav.pagination)를 넣는다 -->
          </section>

          <!-- 새 주소 추가 · 주소 수정 (Figma에 그림이 없어 원본 코드 기준) -->
          <section class="addr-form" aria-labelledby="addr-f" data-form hidden>
            <header><h2 id="addr-f" data-form-title>주소 추가</h2><button type="button" class="modal-close" aria-label="닫기" data-form-close></button></header>
            <div class="addr-form-body">
              {field("af-phone","핸드폰",'<div class="with-btn">'+inp("af-phone","010-0000-0000","phone","tel","m",' inputmode="tel" aria-required="true" aria-describedby="af-phone-msg"')+'<button type="button" class="btn btn--outline btn--m" data-check-phone>번호 확인</button></div>',True,'<p class="field-msg" id="af-phone-msg" role="status" hidden></p>')}
              {field("af-name","이름",inp("af-name","이름 입력","name",extra=' aria-required="true" aria-describedby="af-name-error"'),True,msg("af-name-error","이름을 입력해 주세요."))}
              {field("af-fax","팩스번호",inp("af-fax","팩스번호 입력","fax","tel"))}
              {field("af-email","이메일",inp("af-email","example@email.com","email","email"))}
              {field("af-memo","메모",'<textarea class="textarea" id="af-memo" placeholder="메모 입력" data-f="memo"></textarea>')}
              <div class="addr-form-group">
                {field("af-group","그룹 선택",f'<span class="field-wrap field-wrap--select"><select class="select select--m" id="af-group" data-f="group">{g_opts("그룹을 선택하세요")}</select></span>')}
                {field("af-new","또는 새 그룹명 입력",inp("af-new","새 그룹명 입력","newGroup",extra=' maxlength="30"'))}
              </div>
            </div>
            <footer><button type="button" class="btn btn--secondary btn--m" data-form-clear>입력 지우기</button><button type="button" class="btn btn--secondary btn--m" data-form-close>취소</button><button type="button" class="btn btn--primary btn--m" data-form-save>추가</button></footer>
          </section>
        </div>
      </div>'''
    return addr_shell('주소록 관리','고객 정보를 체계적으로 관리하세요.',body)+dialog('addr-confirm','주소 삭제','<p data-confirm-text></p>','삭제',attr='data-confirm-ok')
def address_add():
    modes=[('single','user','개별 등록','한 명씩 직접 입력'),('excel','upload','엑셀 일괄 등록','CSV / XLSX 파일 업로드'),('import','users','주소록에서 가져오기','Google / Outlook 연동')]
    hl='<a href="address-help.html"><b>주소록 등록대행</b></a>'
    cards=''.join(f'<button type="button" aria-pressed="{"true" if k=="single" else "false"}" data-mode="{k}">{ic(i)}<span><strong>{t}</strong><small>{d}</small></span></button>' for k,i,t,d in modes)
    imp=''.join(f'<section class="addr-card import-card"><span class="import-icon">{ic("users")}</span><h2>{n} 주소록</h2><p>{w} 계정의 연락처를 불러옵니다.</p><button type="button" class="btn btn--primary btn--m btn--block" data-import="{n.lower()}">연동하고 가져오기</button></section>' for n,w in [('Google','Google'),('Outlook','Microsoft')])
    body=f'''{guide(["<b>개별 등록</b>은 한 명씩, <b>엑셀 일괄 등록</b>은 샘플 양식(이름·전화번호·그룹·메모)에 맞춰 한 번에 등록할 수 있습니다.","이미 등록된 번호는 <b>중복 확인 후 자동 제외</b>되며, 잘못된 형식의 번호는 등록 시 안내해 드립니다.","080 ARS수신거부로 등록된 수신거부번호는 주소록에 등록해도 발송 시 자동 제외됩니다.",f"등록이 어려우신 경우 {hl} 서비스를 무료로 이용하실 수 있습니다."])}
      <!-- data-preview: 미리보기용 — 서버에 붙일 때 지운다 -->
      <div class="addr" data-address-add data-preview>
        <div class="mode-cards" role="group" aria-label="등록 방식">{cards}</div>
        <div class="addr-two" data-panel="single">
          <section class="addr-card" aria-labelledby="aa-h" data-single>
            <h2 id="aa-h">개별 등록</h2>
            {field("aa-name","이름",inp("aa-name","홍길동","name",extra=' aria-required="true" aria-describedby="aa-name-error"'),True,msg("aa-name-error","이름을 입력해 주세요."))}
            {field("aa-phone","전화번호",inp("aa-phone","010-0000-0000","phone","tel",extra=' inputmode="tel" aria-required="true" aria-describedby="aa-phone-error"'),True,msg("aa-phone-error","전화번호를 입력해 주세요."))}
            {field("aa-email","이메일",inp("aa-email","example@email.com (선택)","email","email"))}
            {field("aa-group","그룹",f'<span class="field-wrap field-wrap--select"><select class="select select--m select--outlined" id="aa-group" data-f="group">{g_opts("그룹 선택")}</select></span>')}
            {field("aa-memo","메모",'<textarea class="textarea addr-memo" id="aa-memo" placeholder="메모 (선택)" data-f="memo"></textarea>')}
            <div class="addr-btns"><button type="button" class="btn btn--secondary btn--l" data-single-reset>초기화</button><button type="button" class="btn btn--primary btn--l" data-single-save>등록</button></div>
          </section>
          <section class="addr-card" aria-labelledby="aa-d">
            <header><h2 id="aa-d">방금 등록한 연락처</h2><a href="address.html" data-done-link hidden>주소록 관리 →</a></header>
            <p class="done-empty" data-done-empty>아직 등록한 연락처가 없습니다.<br><span class="w-side">왼쪽</span><span class="w-top">위</span>에서 정보를 입력하고 등록해 보세요.</p>
            <ul class="done-list" aria-live="polite" data-done hidden></ul>
          </section>
        </div>
        <div class="addr-two addr-two--excel" data-panel="excel" hidden>
          <div class="file-upload" data-file-upload data-max-mb="10" data-excel>
            <label class="file-drop file-drop--plain"><span class="file-drop-icon"></span><strong class="file-drop-title">엑셀 파일을 드래그하거나 클릭하여 업로드</strong><span class="file-drop-help">.xlsx, .xls, .csv (최대 10MB)</span><span class="btn btn--secondary btn--s">파일 선택</span><input type="file" class="sr-only" id="aa-file" accept=".xlsx,.xls,.csv"></label>
            <ul class="file-list"></ul>
          </div>
          <section class="addr-card excel-guide" aria-labelledby="aa-x">
            <h2 id="aa-x">엑셀 양식 안내</h2>
            <ul><li>첫 행은 헤더(이름, 전화번호, 이메일, 그룹)로 작성</li><li>전화번호는 010-1234-5678 형식</li><li>최대 50,000건까지 한 번에 업로드 가능</li></ul>
            <button type="button" class="btn btn--outline btn--s" data-sample>샘플 엑셀 다운로드</button>
            <p>등록이 어려우신가요? {hl}을 무료로 이용해 보세요.</p>
          </section>
        </div>
        <div class="addr-two" data-panel="import" hidden>{imp}</div>
      </div>'''
    return addr_shell('주소록 등록','새로운 연락처를 추가하거나 엑셀로 일괄 등록하세요.',body)
def address_help():
    rows=''.join(f'<tr><th scope="row">{a}</th><td>{b}</td></tr>' for a,b in [('수집 항목','아이디, 휴대폰번호, 첨부 주소록 파일(이름·연락처 등)'),('수집 목적','주소록 등록 대행 처리 및 완료 결과 안내'),('보유·이용기간','등록 대행 완료 후 즉시 파기 (관련 법령에 따른 보관분 제외)')])
    info=''.join(f'<section><h2>{ic(i)}{t}</h2><p>{d}</p></section>' for i,t,d in [('shield','안전한 처리','비밀유지 서약한 전담 인력이 처리하며, 작업 완료 후 원본 파일은 즉시 폐기됩니다.'),('clock','빠른 처리','평균 1~2일 이내에 등록이 완료되며, 완료 시 등록하신 휴대폰으로 알림문자를 보내드립니다.'),('headset','전화 상담','<a href="tel:1599-8898">1599-8898</a> (평일 9~18시)<br><a href="mailto:help@bizsms.co.kr">help@bizsms.co.kr</a>')])
    body=f'''      <section class="help-hero">
        <div><span class="help-badge">✓ 100% 무료 서비스</span><h2>주소록 등록이 어렵나요?</h2>
          <ul><li>비즈문자에서 고객님의 주소록 등록을 <b>무상으로 대행</b>해 드립니다.</li><li>주소록 파일을 첨부하고 원하시는 그룹명을 알려주시면 빠른 시간 내에 등록을 해드리고 완료 후 문자로 안내해 드립니다.</li><li>주소록 용량에 따라 약 <b>1일 ~ 2일</b> 정도 소요됩니다.</li></ul></div>
        <p class="help-price">서비스 이용료<strong>0원</strong>무료 진행</p>
      </section>
      <!-- data-preview: 미리보기용 — 서버에 붙일 때 지운다(지우면 「등록」이 그대로 서버로 간다). 접수된 뒤에는 서버가 id="help-done" 창에 data-modal-auto를 붙여 돌려준다 -->
      <div class="addr addr--help" data-address-help data-preview>
        <section class="addr-card" aria-labelledby="ah-h">
          <h2 id="ah-h">{ic("upload")}주소록 등록요청</h2>
          <div class="help-cols">
            <div>
              {field("ah-id","아이디",'<input type="text" class="input input--m" id="ah-id" value="demo" readonly>')}
              {field("ah-phone","휴대폰번호",'<input type="tel" class="input input--m" id="ah-phone" value="010-2896-1361" inputmode="tel" autocomplete="tel" aria-describedby="ah-phone-help ah-phone-error">',help=msg("ah-phone-error","휴대폰번호를 확인해 주세요.")+'<p class="help-note" id="ah-phone-help">※ 등록 완료 시 위 번호로 알림 문자가 발송됩니다.</p>')}
              {field("ah-file","주소록 파일",f'<div class="help-file"><label class="btn btn--secondary btn--m">{ic("upload")}파일 선택<input type="file" class="sr-only" id="ah-file" accept=".xls,.xlsx,.txt,.csv" aria-required="true" aria-describedby="ah-file-help ah-file-error"></label><span data-file-name>선택된 파일 없음</span></div>',True,msg("ah-file-error","파일을 선택해 주세요.")+'<p class="help-note" id="ah-file-help">파일 형식: xls, xlsx, txt, csv</p>')}
              {field("ah-memo","내용",'<textarea class="textarea addr-memo" id="ah-memo" placeholder="원하시는 그룹명이나 기타 요청사항이 있으시면 이곳에 기재해 주세요."></textarea>')}
            </div>
            <div>
              <section class="help-privacy" aria-labelledby="ah-p">
                <h3 id="ah-p">{ic("shield")}개인정보 수집 및 이용안내</h3>
                <div><table><tbody>{rows}</tbody></table>
                <p class="help-note">※ 동의를 거부하실 수 있으나, 거부 시 주소록 등록대행 서비스 이용이 제한됩니다.</p>
                <label class="choice"><input type="checkbox" class="checkbox checkbox--s" aria-required="true" aria-describedby="ah-agree-error" data-agree><span>위 개인정보 수집 및 이용에 동의합니다. <b>(필수)</b></span></label>
                {msg("ah-agree-error","개인정보 수집 및 이용에 동의해 주세요.")}</div>
              </section>
              <div class="addr-btns addr-btns--end"><button type="submit" class="btn btn--primary btn--l" data-help-save>등록</button><button type="button" class="btn btn--secondary btn--l" data-help-reset>취소</button></div>
            </div>
          </div>
        </section>
        <section class="addr-card help-history" aria-labelledby="ah-l">
          <h2 id="ah-l">{ic("list")}등록요청 내역</h2>
          <table><thead><tr><th scope="col">번호</th><th scope="col">등록일</th><th scope="col">등록 파일</th><th scope="col">처리 상태</th></tr></thead><tbody data-history><!-- 서버 목록 자리 --></tbody></table>
          <p class="help-empty" data-history-empty>{ic("folder")}등록된 주소록 요청 파일이 없습니다.</p>
        </section>
        <div class="help-info">{info}</div>
      </div>'''
    return addr_shell('주소록 등록대행','엑셀·종이 명단을 보내주시면 전문가가 대신 등록해 드립니다.',body)+f'''<!-- 접수 완료 창: 원본의 알림창(alert)을 S-8과 같은 모양으로 옮긴 것 -->
<dialog class="modal modal--center addr-done" id="help-done" aria-labelledby="help-done-title">
  <button type="button" class="modal-x" data-modal-close aria-label="닫기">{ic("close")}</button>
  <span class="addr-done-icon" aria-hidden="true">{ic("check")}</span>
  <h2 id="help-done-title">등록 요청이 접수되었습니다</h2>
  <p>1~2일 내에 처리한 뒤<br>휴대폰으로 알림 문자를 보내드립니다.</p>
  <button type="button" class="btn btn--primary btn--l btn--block" data-modal-close>확인</button>
</dialog>
'''
def addr_page(name,title,note,html,js): page('pages/'+name,title+' — 비즈문자',note+'\n     화면끼리 이어 둔 .html 주소는 미리보기용입니다.',html,drawer(True,('주소록',title)),css=['pages/address'],js=[*js,'address'])
addr_page('address.html','주소록 관리','화면 E-1 주소록 관리.\n     상태마다 바로 열어 보기(미리보기용): address.html#add 새 주소 추가 · #edit 주소 수정 · #picked 연락처 고름 · #group 그룹 추가 · #none 결과 없음 · #delete 삭제 확인',address(),['modal'])
addr_page('address-add.html','주소록 등록','화면 E-2 주소록 등록.\n     방식마다 바로 열어 보기(미리보기용): address-add.html#excel 엑셀 일괄 등록 · #import 주소록에서 가져오기 · #added 등록한 뒤',address_add(),['modal','file-upload'])
addr_page('address-help.html','주소록 등록대행','화면 E-4 주소록 등록대행.\n     바로 열어 보기(미리보기용): address-help.html#done 접수 완료',address_help(),['modal'])

# ───────────── 전송 결과 (E-5·E-6·S-13 문자 · E-7 알림톡 · E-8·S-11 예약관리) ─────────────
RES=json.load(open(SRC+'partials/result-samples.json')) # 견본 줄(scripts/build-samples.js). 실제 사이트에서는 서버 목록으로 바뀐다
def guide2(a,b):
    li=lambda L:'<ul>'+''.join(f'<li>{i}</li>' for i in L)+'</ul>'
    return f'''      <details class="guide guide--two" open>
        <summary>{ic("info")}<span>이용안내</span>{ic("chevron")}</summary>
        <div>{li(a)}{li(b)}</div>
      </details>'''
def stats3(L,unit=''): return '<dl class="result-stats">'+''.join(f'<div><dt>{ic(i) if i else ""}{t}</dt><dd><span data-stat="{k}">{v}</span>{f"<small>{unit}</small>" if unit else ""}</dd></div>' for k,i,t,v in L)+'</dl>'
def filters(future,on,ph,export):
    P=[(1,'오늘'),(7,'7일'),(30,'1개월'),(90,'3개월')]
    day=lambda t:f'<span class="field-wrap field-wrap--date"><input type="text" class="input input--m" placeholder="연도.월.일" aria-label="{t}" aria-describedby="result-date-error" data-date></span>'
    return f'''<div class="filter-bar filter-bar--compact" role="search" aria-label="기간 조회">
          <span class="filter-label">발송대상 기간</span>
          <div class="date-field" data-date-picker="range">{day("시작일")} ~ {day("종료일")}</div>
          <div class="segmented" role="group" aria-label="기간">{"".join(f'<button type="button" aria-pressed="{"true" if n==on else "false"}" data-period="{"+" if future else ""}{n}">{t}</button>' for n,t in P)}</div>
          <button type="button" class="btn btn--primary btn--s filter-submit" data-search>{ic("search")}조회하기</button>
          <span class="filter-count" role="status" data-count>0건</span>
          {msg("result-date-error","조회할 기간을 확인해 주세요.")}
        </div>
        <div class="filter-bar filter-bar--search" role="search" aria-label="제목 검색">
          <span class="field-wrap field-wrap--select"><select class="select select--s select--outlined" aria-label="검색 항목" data-field><option value="title">메시지제목</option></select></span>
          <input type="text" class="input input--m" placeholder="{ph}" aria-label="검색어" autocomplete="off" data-query>
          <button type="button" class="btn btn--primary btn--m" data-search>{ic("search")}검색</button>{f'<button type="button" class="btn btn--secondary btn--m" data-export>{ic("download")}내보내기</button>' if export else ''}
        </div>'''
def listing(title,cols,rows,none,right=''): return f'''<section class="result-list" aria-labelledby="result-h" data-list>
            <header><h2 id="result-h">{title} <span data-list-count>(0)</span></h2>{right}</header>
            <div class="table-wrap"><table class="table table--cards result-table" role="table">
              <thead role="rowgroup"><tr role="row">{"".join(f'<th scope="col" role="columnheader" class="{c}">{t}</th>' for c,t in cols)}</tr></thead>
              <tbody role="rowgroup" data-rows>
{rows}
              </tbody>
            </table></div>
            <p class="result-none" role="status" data-none hidden>{none}</p>
            <nav class="pagination" aria-label="페이지" data-pages hidden></nav>
          </section>'''
def row_attrs(**k): return ' '.join(f'data-{a}="{html.escape(str(v))}"' for a,v in k.items() if v not in (None,''))
DETAIL_BTN=lambda t:f'<button type="button" class="btn btn--secondary btn--xs" aria-expanded="false" aria-controls="result-detail" aria-label="{html.escape(t)} 상세보기" data-detail>상세보기</button>'
def result_row(i,r):
    wait=r['wait']>0;n=lambda v:f'{v:,}'
    return f'''                <tr role="row" {row_attrs(id=i,dt=r['dt'],kind=r['kind'],total=r['total'],ok=r['ok'],fail=r['fail'],wait=r['wait'],price=r['price'],**{'from':r['from']},tmpl=r.get('tmpl'),fallback={True:'SMS 전환',False:'미설정'}.get(r.get('fallback')),message=r['text'])}>
                  <td role="cell" class="cell-meta c-dt">{r['dt']}</td><td role="cell" class="c-kind" data-label="종류">{r['kind']}</td><td role="cell" class="cell-title">{r['title']}</td><td role="cell" class="c-total" data-label="수신">{n(r['total'])}</td><td role="cell" class="c-num" data-label="성공">{n(r['ok'])}</td><td role="cell" class="c-num" data-label="실패">{n(r['fail'])}</td><td role="cell" class="c-num" data-label="성공률">{"100" if r['ok']==r['total'] else f"{r['ok']/r['total']*100:.1f}"}%</td><td role="cell" class="cell-badge"><span class="badge badge--{"info" if wait else "success"}">{"발송중" if wait else "완료"}</span></td>
                  <td role="cell" class="cell-actions c-act">{DETAIL_BTN(r['title'])}</td>
                </tr>'''
def kv(L): return '<dl class="result-kv">'+''.join(f'<div><dt>{t}</dt><dd data-d="{k}"></dd></div>' for k,t in L)+'</dl>'
def panel_head(i,id,t,extra): return f'<header><h2 id="{id}" tabindex="-1">{ic(i)}<span>{t}</span></h2>{extra}</header>'
def sms_box(ph,btns): return f'''<section class="result-sms">
                <h3>메시지 내용 <span data-bytes>0 / 2,000 byte</span></h3>
                <div class="sms"><p><strong>메시지</strong><span data-d="from"></span></p>
                  <textarea class="sms-text" rows="4" placeholder="메시지 내용을 입력하세요." aria-label="메시지 내용" aria-describedby="result-text-error" data-text data-lock></textarea>
                  <span data-d="dt"></span></div>
                {msg("result-text-error","메시지 내용을 입력해 주세요.")}
                <input type="text" class="input input--m" placeholder="{ph}" aria-label="문자저장 제목" autocomplete="off" aria-describedby="result-save-error" data-save-title data-lock>
                {msg("result-save-error","문자저장 제목을 입력해 주세요.")}
                <div class="result-btns">{btns}</div>
              </section>'''
CLOSE='<button type="button" class="modal-close" aria-label="상세 닫기" data-close></button>'
def result(alim):
    name='알림톡 전송결과' if alim else '문자 전송 결과';rows=RES['alim' if alim else 'sms']
    g=guide2(["실패된 건은 전송된 날로부터 <b>최대 3일</b> 후 자동환불 처리가 완료됩니다.","전송결과 상태는 <b>전송대기, 전송완료</b>로 구분됩니다.<p>- <b>전송대기</b> : 예약문자 전송의 <mark>전송전 대기상태</mark></p><p>- <b>전송완료</b> : 이통사로 전송의뢰 완료 후 <mark>결과값 수신 대기상태</mark></p>"],["예약취소는 해당 메시지를 삭제하거나 예약목록 창에서 <b>예약취소</b> 버튼을 클릭 하시면 됩니다.<p><em>( 예약취소의 경우 현재 시점보다 10분 이후에 예약된 메시지만 삭제가 가능하니 참고 바랍니다 )</em></p>"])
    cols=[('c-dt','발송일시'),('c-kind','종류'),('c-title','메시지제목'),('c-total','수신'),('c-num','성공'),('c-num','실패'),('c-num','성공률'),('c-state','상태'),('c-act','상세보기')]
    info=[('title','메시지제목'),('req','등록일시'),('when','구분'),('dt','전송일시'),('kind','종류'),('from','발신프로필' if alim else '전송번호')]+([('tmpl','템플릿코드'),('fallback','대체발송')] if alim else [])
    body=f'''{g}
      <!-- 숫자·목록은 서버 값으로 바꾼다. data-preview="견본 기준일": 미리보기용(견본 날짜를 오늘에 맞춰 옮긴다) — 서버에 붙일 때 지운다 -->
      <div class="result" data-result="{name}" data-preview="2026-12-09">
        {stats3([('total','chat','총 발송','0'),('rate','check','성공률','0%'),('fail','alert','실패 건수','0')])}
        {filters(False,90,"발송 메시지 제목으로 검색",True)}
        <div class="result-main">
          <!-- 서버 목록(asp:Repeater) 자리. 줄마다 data-id를 꼭 채운다. 나머지 data-…는 미리보기에서 상세를 채우는 값 -->
          {listing(name,cols,chr(10).join(result_row(i+1,r) for i,r in enumerate(rows)),"기간 내 전송내역이 없습니다.")}

          <!-- 전송정보 상세 (Figma에 그림이 없어 원본 코드 기준). 서버가 채워서 보여 줄 때는 두 칸의 hidden을 빼고 그 줄(tr)에 is-open을 붙인다 -->
          <section class="result-panel" id="result-detail" aria-labelledby="result-d" data-panel hidden>
            {panel_head("eye","result-d","전송정보 상세",CLOSE)}
            <div class="result-body">
              <section><h3>보낸문자 <button type="button" class="btn btn--danger-outline btn--xs" data-delete>문자삭제</button></h3>{kv(info)}</section>
              <section><h3>결제금액 <small>· 실제 발송 건 기준</small></h3>{kv([("sum","총 발송"),("failed","전송실패"),("pay","사용요금"),("refund","환불요금")])}</section>
              {sms_box("문자저장 제목을 입력하세요.",f'<button type="button" class="btn btn--outline btn--m" data-save>{ic("save")}문자 저장</button>')}
            </div>
            <footer class="result-btns"><button type="button" class="btn btn--primary btn--m" data-resend>{ic("refresh")}재발송</button><button type="button" class="btn btn--secondary btn--m" data-close>닫기</button></footer>
          </section>
          <section class="result-panel" aria-labelledby="result-p" data-panel hidden>
            {panel_head("users","result-p",'전송목록 <small data-d="people"></small>',f'<button type="button" class="btn btn--secondary btn--xs" data-export-failed>{ic("download")}실패건 내려받기</button>')}
            <div class="result-tools">
              <div class="segmented" role="group" aria-label="전송 상태">{"".join(f'<button type="button" aria-pressed="{"true" if t=="전체" else "false"}" data-state="{"" if t=="전체" else t}">{t}</button>' for t in ["전체","실패","성공","전송중"])}</div>
              <input type="search" class="input input--s" placeholder="수신번호 검색" aria-label="수신번호 검색" autocomplete="off" data-people-query>
            </div>
            <div class="result-people" tabindex="0" role="region" aria-label="전송목록"><table>
              <thead><tr><th scope="col">번호</th><th scope="col">수신번호</th><th scope="col">결과</th><th scope="col">미수신사유</th></tr></thead>
              <tbody data-people></tbody></table>
              <p class="result-none" data-people-none hidden>해당 수신자가 없습니다.</p></div>
            <footer><span role="status" data-people-count></span><button type="button" class="btn btn--danger-outline btn--s" data-resend-failed>{ic("refresh")}실패 재발송</button></footer>
          </section>
        </div>
      </div>'''
    return addr_shell(name,'카카오 알림톡·친구톡 발송 결과를 확인하세요.' if alim else '문자 발송 결과를 확인하세요.',body,'전송 결과','알림톡' if alim else None,'result-title')+dialog('result-confirm','발송 문자 삭제','<p data-confirm-text></p>','삭제',attr='data-confirm-ok',cls='result-modal')
RSV=[('2026-12-09 18:00','2026-12-08 17:22','단문 SMS','저녁 마감 안내',320,'[비즈SMS] 오늘 저녁 7시에 주문이 마감됩니다. 필요한 상품은 서둘러 주문해 주세요.'),('2026-12-12 09:00','2026-12-07 10:05','단문 SMS','12월 이벤트 안내',1248,'[비즈SMS] 12월 이벤트가 시작되었습니다. 자세한 내용은 홈페이지에서 확인해 주세요.'),('2026-12-15 14:30','2026-12-08 15:48','장문 LMS','연말 감사 인사',3520,'[비즈SMS] 한 해 동안 보내 주신 성원에 감사드립니다. 새해에도 더 나은 서비스로 보답하겠습니다.'),('2026-12-20 10:00','2026-12-08 09:14','광고 문자','신년 프로모션',8000,'(광고)[비즈SMS] 새해맞이 프로모션을 미리 만나 보세요. 무료수신거부 080-000-0000')]
def reserve_row(i,r):
    dt,req,kind,t,n,text=r
    return f'''                <tr role="row" {row_attrs(id=i,dt=dt,req=req,kind=kind,total=n,**{'from':'02-1234-5678'},message=text)}>
                  <td role="cell" class="cell-meta c-dt">{dt}</td><td role="cell" class="c-kind" data-label="종류">{kind}</td><td role="cell" class="cell-title">{t}</td><td role="cell" class="c-total" data-label="총전송">{n:,}건</td><td role="cell" class="cell-badge"><span class="badge badge--{"warning" if i==1 else "info"}">{"오늘 발송" if i==1 else "예약중"}</span></td>
                  <td role="cell" class="cell-actions c-act">{DETAIL_BTN(t)}</td><td role="cell" class="cell-actions c-act"><button type="button" class="btn btn--danger-outline btn--xs" aria-label="{t} 예약취소" data-cancel>예약취소</button></td>
                </tr>'''
def reserve():
    g=guide2(["예약시간 <b>직전까지</b> 조회되며, 예약시간 이후에는 <b>전송결과</b>에서 확인하시기 바랍니다.","<b>상세보기 → 수정하기</b> 로 메시지 제목·예약전송일시·내번호를 변경할 수 있습니다."],["예약취소는 예약목록에서 <b>예약취소</b> 버튼을 클릭하시면 되며, 상태가 <b>전송취소</b>로 변경됩니다.","예약시간 <em><b>10분 전부터</b></em>는 예약취소 및 수정이 안되니, 미리 수정하시기 바랍니다."])
    cols=[('c-dt','전송예정일시'),('c-kind','종류'),('c-title','메시지제목'),('c-total','총전송'),('c-state','상태'),('c-act','상세보기'),('c-act','예약취소')]
    opts=''.join(f'<option value="{o.split(" ")[0]}">{o}</option>' for o in SENDERS)
    body=f'''{g}
      <!-- 숫자·목록은 서버 값으로 바꾼다. data-preview="견본 기준일": 미리보기용(견본 날짜를 오늘에 맞춰 옮긴다) — 서버에 붙일 때 지운다 -->
      <div class="result" data-reserve="예약 발송 목록" data-preview="2026-12-09">
        {stats3([('wait','','예약 발송','0'),('today','','오늘 발송 예정','0'),('cancel','','전송취소','0')],'건')}
        {filters(True,30,"예약 메시지 제목으로 검색",False)}
        <div class="result-main">
          <!-- 서버 목록(asp:Repeater) 자리. 줄마다 data-id · data-dt(예약 일시)를 꼭 채운다. 반복예약은 data-repeat="매주 월요일" -->
          {listing("예약 발송 목록",cols,chr(10).join(reserve_row(i+1,r) for i,r in enumerate(RSV)),"기간 내 예약 전송내역이 없습니다.",'<a class="btn btn--primary btn--xs" href="send.html#reserve">+ 예약 발송</a>').replace('result-table"','result-table result-table--two"')}

          <!-- 예약정보 상세 (Figma에 그림이 없어 원본 코드 기준). 서버가 채워서 보여 줄 때는 두 칸의 hidden을 빼고 그 줄(tr)에 is-open을 붙인다 -->
          <section class="result-panel" id="result-detail" aria-labelledby="result-d" data-panel hidden>
            {panel_head("eye","result-d","예약정보 상세",CLOSE)}
            <div class="result-body">
              <p class="notice notice--danger" role="status" data-locked hidden><span class="notice-text" data-locked-text></span></p>
              <section>{kv([("id","예약번호"),("title","메시지제목"),("req","예약의뢰일시"),("dt","예약전송일시"),("when","전송구분"),("kind","메시지종류"),("sum","총 발송"),("from","내번호"),("state","상태")])}
                <button type="button" class="btn btn--primary btn--m btn--block" data-edit data-lock>{ic("edit")}수정하기</button></section>
              {sms_box("문자저장 제목을 입력하세요.",f'<button type="button" class="btn btn--primary btn--m" data-update-text data-lock>{ic("edit")}문자 수정</button><button type="button" class="btn btn--outline btn--m" data-save data-lock>{ic("save")}문자 저장</button>')}
            </div>
            <footer class="result-btns"><button type="button" class="btn btn--danger-outline btn--m" data-cancel data-lock>예약취소</button><button type="button" class="btn btn--secondary btn--m" data-close>닫기</button></footer>
          </section>
          <section class="result-panel" aria-labelledby="result-p" data-panel hidden>
            {panel_head("users","result-p",'예약목록 <small data-d="people"></small>','')}
            <div class="result-tools">
              <p>이름·수신번호를 직접 수정할 수 있습니다.</p>
              <div><span class="field-wrap field-wrap--select"><select class="select select--s select--outlined" aria-label="검색 항목" data-people-field><option value="phone">수신번호</option><option value="name">이름</option></select></span><input type="search" class="input input--s" placeholder="검색어 입력" aria-label="예약목록 검색어" autocomplete="off" data-people-query></div>
            </div>
            <div class="result-people result-people--edit" tabindex="0" role="region" aria-label="예약목록"><table>
              <thead><tr><th scope="col"><input type="checkbox" class="checkbox checkbox--s" aria-label="전체 선택" data-people-all data-lock></th><th scope="col">이름</th><th scope="col">수신번호</th><th scope="col"><span class="sr-only">삭제</span></th></tr></thead>
              <tbody data-people></tbody></table>
              <p class="result-none" data-people-none hidden>수신자가 없습니다.</p></div>
            <footer><button type="button" class="btn btn--danger-outline btn--s" data-people-delete data-lock>{ic("trash")}선택삭제</button><button type="button" class="btn btn--secondary btn--s" data-people-add data-lock>+ 수신자 추가</button></footer>
          </section>
        </div>
      </div>'''
    edit=f'''
    {field("re-title","메시지제목",'<input type="text" class="input input--m" id="re-title" placeholder="메시지 제목을 입력하세요." autocomplete="off" aria-describedby="re-title-error">',True,msg("re-title-error","메시지 제목을 입력해 주세요."))}
    <!-- 날짜·시간은 S-21 예약 발송과 같은 부품 -->
    <fieldset class="form-field"><legend class="form-label">예약전송일시 <span class="required" aria-hidden="true">*</span></legend>
      <div class="date-field" data-date-picker="datetime" data-min="today" data-min-minutes="10" data-format="yyyy-mm-dd (w)"><span class="field-wrap field-wrap--date"><input class="input input--m" id="re-date" placeholder="날짜 선택" aria-label="예약 날짜" aria-describedby="re-date-error"></span><input class="input input--m reserve-time" id="re-time" placeholder="시간" aria-label="예약 시간" aria-describedby="re-date-error" data-date-time></div>
      {msg("re-date-error","예약전송일시를 입력해 주세요.")}</fieldset>
    {field("re-from","내번호",f'<span class="field-wrap field-wrap--select"><select class="select select--m" id="re-from">{opts}</select></span>',True)}
  '''
    return addr_shell('예약관리','예약된 발송 일정을 관리하세요.',body,'전송 결과','예약 관리','result-title')+\
        '<!-- 예약 취소 확인: Figma 제안안 S-12 -->\n'+dialog('result-confirm','예약 발송을 취소할까요?','<p data-confirm-text></p>','예약 취소','primary','data-confirm-ok','돌아가기','result-modal--wide','outline')+\
        '<!-- 예약정보 수정: 원본 코드 기준 -->\n'+dialog('reserve-edit','예약정보 수정',edit,'확인','primary','data-edit-ok',cls='result-edit')
def res_page(name,menu,title,note,html,js): page('pages/'+name,title+' — 비즈문자',note+'\n     화면끼리 이어 둔 .html 주소는 미리보기용입니다.',html,drawer(True,('전송 결과',menu)),css=['pages/result'],js=[*js,'result'])
res_page('result.html','문자 전송 결과','문자 전송 결과','화면 E-5 문자 전송결과 · S-13 내역 있음. 대시보드판 E-6(#26)도 같은 화면을 쓴다.\n     상태마다 바로 열어 보기(미리보기용): result.html#none 내역 없음(E-5) · #detail 상세보기 · #delete 삭제 확인',result(False),['modal','date-picker'])
res_page('result-alim.html','알림톡','알림톡 전송결과','화면 E-7 알림톡 전송결과.\n     상태마다 바로 열어 보기(미리보기용): result-alim.html#none 내역 없음 · #detail 상세보기 · #delete 삭제 확인',result(True),['modal','date-picker'])
res_page('reserve.html','예약 관리','예약관리','화면 E-8 예약관리 · S-11 예약 내역 있음 · S-12 취소 확인(제안안).\n     상태마다 바로 열어 보기(미리보기용): reserve.html#none 내역 없음(E-8) · #detail 상세보기 · #edit 예약정보 수정 · #cancel 취소 확인 · #cancelled 취소한 뒤',reserve(),['modal','date-picker'])

# ───────────── 요금 충전 (F-1 ~ F-6, 제안안 S-9·S-10·S-22·S-23) ─────────────
won=lambda v:f'{v:,}원'
YM=[f'{2025+(5+i)//12}-{(5+i)%12+1:02d}' for i in range(19)] # 2025-06 ~ 2026-12. 견본이며 실제로는 서버가 조회할 수 있는 달을 넣는다
ym_label=lambda m:f'{m[:4]}년 {int(m[5:])}월'
CALL='<b class="is-brand">1599-8898</b>';INQ='문의사항은 고객센터 1599-8898 으로 연락주십시오.'
def info_card(items,attr=''): return f'''<section class="pay-info"{attr}>
            <h2>{ic("info")}이용안내</h2>
            <ul>{"".join(f"<li>{i}</li>" for i in items)}</ul>
          </section>'''
CS=f'''<section class="pay-cs">
            <h2>{ic("headset")}고객센터</h2>
            <strong>1599-8898</strong>
            <p>평일 09:00 ~ 18:00 · 주말·공휴일 휴무</p>
            <button type="button" class="btn btn--secondary btn--m" data-chat>{ic("chat")}채팅 상담</button>
          </section>'''
def month_bar(key,unit):
    sel=lambda w,t:f'<span class="field-wrap field-wrap--icon field-wrap--select">{ic("calendar")}<select class="select select--s select--outlined" aria-label="{t}" data-month="{w}">{"".join(f"<option value=%s{m}%s%s>{ym_label(m)}</option>"%(chr(34),chr(34)," selected" if m==YM[-1] else "") for m in reversed(YM))}</select></span>'
    return f'''<div class="filter-bar filter-bar--compact pay-months" role="search" aria-label="발생대상 기간 조회">
              <span class="filter-label">발생대상 기간</span>
              <div class="date-field">{sel("from","시작 월")} ~ {sel("to","종료 월")}</div>
              <div class="segmented" role="group" aria-label="기간">{"".join(f'<button type="button" aria-pressed="{"true" if n==1 else "false"}" data-months="{n}">{n}개월</button>' for n in (1,3,6,12))}</div>
              <div class="pay-months-go"><button type="button" class="btn btn--primary btn--s" data-search>{ic("search")}조회하기</button><span class="filter-count" role="status" data-count="{unit}">1{unit}</span></div>
            </div>'''
# 표 하나: 서버 목록(asp:Repeater) 자리. 줄마다 data-id · data-ym을 꼭 채운다
def pay_list(key,cols,rows,unit,none='선택한 기간에 해당하는 내역이 없습니다.'): return f'''<div class="pay-list" data-list="{key}">
            {month_bar(key,unit)}
            <div class="table-wrap"><table class="table table--cards pay-table pay-table--{key}" role="table">
              <thead role="rowgroup"><tr role="row">{"".join(f'<th scope="col" role="columnheader">{c}</th>' for c in cols)}</tr></thead>
              <tbody role="rowgroup" data-rows>
{rows}
              </tbody>
            </table></div>
            <p class="pay-none" data-none hidden>{none}</p>
          </div>'''
def pay_tr(id,ym,cells,**k): return f'''                <tr role="row" {row_attrs(id=id,ym=ym,**k)}{"" if ym==YM[-1] else " hidden"}>
                  {"".join(f'<td role="cell" class="{c}"{f" data-label=%s{l}%s"%(chr(34),chr(34)) if l else ""}>{v}</td>' for c,l,v in cells)}
                </tr>'''
def split(main,side,cls=''): return f'''      <!-- 숫자·목록은 서버 값으로 바꾼다. data-preview: 미리보기용 — 서버에 붙일 때 지운다 -->
      <div class="pay" data-pay data-preview>
        <div class="pay-split{cls}">
          <div class="pay-main">
          {main}
          </div>
          <div class="pay-side">
          {side}
          {CS}
          </div>
        </div>
      </div>'''
BALANCE='<p>현재 잔액</p><strong>128,500원</strong><p>약 8,567건 발송 가능'

# F-2 사용내역 (견본 계산식은 원본 코드와 같다)
def usage():
    rows=[]
    for i,m in reversed(list(enumerate(YM))):
        c=[200+((i*s+j*431+137)%1700) for j,s in enumerate((17,8,12))];use=sum(a*b for a,b in zip(c,(15,18,9)));chg=30000+((i*7+3)%7)*10000;net=chg-use
        rows.append(pay_tr(i+1,m,[('cell-title','',ym_label(m)),('','사용량',f'{sum(c):,}건'),('','충전·사용 내역',f'<span>충전 <b class="is-plus">+{won(chg)}</b> <i aria-hidden="true">|</i> 사용 <b class="is-minus">-{won(use)}</b></span>'),('is-minus' if net<0 else 'is-plus','순증감',f'{"-" if net<0 else "+"}{won(abs(net))}')]))
    return addr_shell('사용내역','발생월별 충전·사용 내역을 월별로 확인하세요.',split(f'<section class="pay-hero" aria-label="잔액">{BALANCE}</p></section>\n          '+pay_list('usage',['발생월','사용량','충전·사용 내역','순증감'],'\n'.join(rows),'개월'),
        info_card(['발생월별 <b>충전·사용 합계</b>를 월 단위로 확인하실 수 있습니다.','확인을 원하시는 <b>기간(월)</b>을 선택하여 조회하세요.','<b>1·3·6·12개월</b> 버튼으로 빠르게 기간을 조회할 수 있습니다.','<b class="is-minus">붉은색</b>은 사용(차감), <b class="is-brand">파란색</b>은 충전 금액입니다.','문의: 고객센터 '+CALL])),'요금 충전',cls='pay-title')

# F-4 현금영수증
def cash():
    rows=[]
    for i,m in reversed(list(enumerate(YM))):
        n=3200+((i*1373+700)%6800);a=int(n*22/10+.5)*10
        rows.append(pay_tr(i+1,m,[('cell-title','',ym_label(m)),('','사용량',f'{n:,}건'),('is-plus','발행금액',won(a)),('cell-badge','','<span class="badge badge--neutral">미신청</span>'),('cell-actions','',f'<button type="button" class="btn btn--secondary btn--xs" aria-label="{ym_label(m)} 현금영수증 신청" data-apply>{ic("receipt")}<span>현금영수증 신청</span></button>')],amount=a))
    ro=lambda k,t,cls='':f'<div{cls}><dt>{t}</dt><dd data-d="{k}"></dd></div>'
    form=f'''
    <!-- 회색 칸의 값은 서버 값(가입정보)으로 바꾼다 -->
    <dl class="pay-fixed">{ro("month","발행 대상월")}{ro("amount","발행 금액")}<div class="is-wide"><dt>상품명</dt><dd>비즈문자 문자발송 요금</dd></div><div><dt>결제자명</dt><dd>김민서</dd></div></dl>
    <fieldset class="form-field"><legend class="form-label">발행구분 <span class="required" aria-hidden="true">*</span></legend>
      <div class="pay-kinds">{"".join(f'<label class="pay-card"><input type="radio" name="cash-kind" value="{t}" class="sr-only" aria-describedby="cash-kind-error">{ic(i)}<span class="pay-name">{t}</span><span class="pay-note">{d}</span></label>' for t,i,d in (("소득공제용","user","개인 소득공제"),("지출증빙용","users","사업자 지출증빙")))}</div>
      {msg("cash-kind-error","발행구분을 반드시 선택해 주세요.")}</fieldset>
    {field("cash-phone","휴대폰 번호 <small>(가입정보 자동 기입)</small>",'<input type="tel" class="input input--m" id="cash-phone" value="010-4827-9150" data-default="010-4827-9150" placeholder="010-0000-0000" autocomplete="off" aria-describedby="cash-phone-error">',False,msg("cash-phone-error","휴대폰 번호를 확인해 주세요."))}
    <!-- 주민등록번호를 받을지는 확인이 필요하다(FIGMA_PAGES 141 확인 필요) -->
    {field("cash-rrn","주민등록번호",'<input type="text" class="input input--m" id="cash-rrn" inputmode="numeric" placeholder="000000-0000000" autocomplete="off" aria-describedby="cash-rrn-error">',False,msg("cash-rrn-error","주민등록번호 13자리를 확인해 주세요."))}
    <p class="pay-tip">정보를 확인하시고 <b>발행구분을 반드시 선택</b>하신 후 신청 버튼을 눌러주세요.</p>
  '''
    return addr_shell('현금영수증','입금이 확인된 월의 현금영수증을 신청하세요.',split(pay_list('cash',['발생월','사용량','발행금액','발행','현금영수증'],'\n'.join(rows),'개월'),
        info_card(['입금이 확인되면 <b>현금영수증</b>을 신청하실 수 있습니다.',"발행을 원하시는 <b>'월'</b>을 선택하여 조회하세요.",'신청 시 <b>발행구분</b>(소득공제용/지출증빙용)을 반드시 선택하세요.','신청이 처리되면 <b>현금영수증 출력</b> 버튼으로 바뀝니다.','출력 버튼은 <b class="is-brand">국세청 홈택스</b>로 연결됩니다.'])),'요금 충전',cls='pay-title')+\
        '<!-- 현금영수증 신청: 원본 코드 기준 -->\n'+dialog('cash-form','현금영수증 신청',form,'신청','primary','data-apply-ok','닫기','pay-modal pay-modal--cash')+\
        dialog('cash-print','현금영수증 출력','<p>현금영수증을 출력하시겠습니까?<br>국세청 홈택스로 연결됩니다.</p>','','primary','','취소','pay-modal').replace('<button type="button" class="btn btn--primary btn--m" ></button>','<a class="btn btn--primary btn--m" href="https://www.hometax.go.kr" target="_blank" rel="noopener" data-modal-close>홈택스로 이동</a>')

# F-5 입금대기 · F-6 입금확인증 (F-3의 두 탭에도 같은 내용이 들어간다)
PAY_COLS=['결제일','결제수단','승인번호','결제금액','입금만료','상태','입금정보']
def deposit_tr(id,m,date,how,no,a,due,wait,**k):
    t='입금대기중' if wait else '입금확인증 출력'
    return pay_tr(id,m,[('cell-meta','',date),('c-how','결제수단',how),('c-sub','승인번호',no),('cell-title is-plus','',won(a)),('c-due' if wait else 'c-sub','입금만료',due),('cell-badge','',f'<span class="badge badge--{"warning" if wait else "success"}">{"입금대기" if wait else "완료"}</span>'),('cell-actions','',f'<button type="button" class="btn btn--secondary btn--xs" aria-label="{date} {t}" data-paper="{"wait" if wait else "confirm"}">{ic("receipt")}{t}</button>')],date=date,how=how,no=no,amount=a,due=due,**k)
def confirm_list():
    rows=[]
    for i,m in reversed(list(enumerate(YM))):
        n=3200+((i*1373+700)%6800);a=-(-n*22//10)*10;d=8+(i*5)%18
        rows.append(deposit_tr(f'c{i+1}',m,f'{m}-{d:02d} {9+(i*7)%9:02d}:{(i*13)%60:02d}',['계좌이체','카드결제','가상계좌','무통장입금'][i%4],f'A{m.replace("-","")}{1000+(i*37)%9000}',a,f'{m}-{d+2:02d} 23:59',False))
    return pay_list('confirm',PAY_COLS,'\n'.join(rows),'건')
def wait_list(): return pay_list('wait',PAY_COLS,'\n'.join(deposit_tr(f'w{i+1}',m,f'{m}-{15+i*2} 14:{10+i*7}',h,f'W{m.replace("-","")}{2000+i*53}',int((3200+((i*1373+700)%6800))*22/10+.5)*10,f'{m}-{17+i*2} 23:59',True,bank='농협',account='790-0546-1557-584',payer='김민서',holder='(주)피알컴퍼니') for i,(m,h) in enumerate([(YM[-1],'무통장입금'),(YM[-2],'가상계좌')])),'건','선택한 기간에 입금 대기 내역이 없습니다.')
G_CONFIRM=['<b>포인트 결제를 제외한 모든 결제</b>에 대한 입금확인증을 발급하실 수 있습니다.','발생대상 <b>기간을 월 단위</b>(2025년 6월 ~ 현재월)로 선택하여 <b>조회</b>할 수 있습니다.','<b>1·3·6·12개월</b> 버튼으로 빠르게 기간을 조회할 수 있습니다.','월별 <b>입금확인증 출력</b>을 누르면 공급받는자 보관용 확인증이 팝업으로 나타납니다.',INQ]
G_WAIT=['<b>무통장 입금</b> 시 입금대기 페이지에서 확인하실 수 있습니다.','입금이 확인되면 입금대기 리스트에서 <b>자동 삭제</b>됩니다.',"확인을 원하시는 <b>'월'</b>을 선택하여 조회하세요.","<b>'입금대기중'</b> 버튼을 클릭하면 입금정보가 팝업으로 나타납니다.",'팝업의 <b class="is-brand">프린트</b> 버튼을 누르면 출력됩니다. '+INQ]
def paper(L): return '<dl>'+''.join(f'<div><dt>{t}</dt><dd{f" data-d=%s{k}%s"%(chr(34),chr(34)) if k else ""}>{v}</dd></div>' for t,k,v in L)+'</dl>'
# 공급자 정보는 푸터의 회사 정보와 같은 값. 업태·종목은 원본 코드의 견본
CONFIRM_DLG='<!-- 입금확인증: 원본 코드 기준. 값은 누른 줄(tr)의 data-…에서 채운다 -->\n'+dialog('paper-confirm','입금확인증 (공급받는자 보관용)',f'''
    <div class="paper paper--confirm">
      <header><strong>입금확인증</strong><span>(공급받는자 보관용)</span></header>
      <h3>■ 공급자</h3>
      {paper([("사업자등록번호","","214-88-08045"),("상호","","(주)피알컴퍼니"),("대표","","장관익"),("주소","","서울특별시 송파구 송파대로 111 파크하비오 205동 504~506호"),("업태","","정보통신업"),("종목","","부가통신·메시징 서비스")])}
      <h3>■ 입금 내역</h3>
      {paper([("결제일","date",""),("결제수단","how",""),("승인번호","no",""),("입금액","amount",""),("내용","","비즈문자 사이버캐시 충전")])}
      <p>{INQ}</p>
    </div>
  ''',ic('download')+'입금확인증 출력','primary','data-print','닫기','pay-modal pay-modal--paper')
WAIT_DLG='<!-- 입금정보: 원본 코드 기준. 값은 누른 줄(tr)의 data-…에서 채운다 -->\n'+dialog('paper-wait','입금정보',f'''
    <div class="paper paper--wait">
      <header><strong>입금정보</strong><span class="badge badge--warning">입금대기</span></header>
      {paper([("승인번호","no",""),("은행","bank",""),("입금계좌","account",""),("입금금액","amount",""),("계좌만기일","due",""),("입금자명","payer",""),("예금주","holder","")])}
      <p>{INQ}</p>
    </div>
  ''',ic('download')+'프린트','primary','data-print','닫기','pay-modal pay-modal--wait')

# F-3 계산서 안내
def invoice():
    T=[('issue','계산서 발행 안내'),('confirm','입금확인증'),('wait','입금대기')]
    half=lambda cls,t,i,a,b,sub:f'''<section class="pay-callout{cls}"><h2><span aria-hidden="true">★★★</span>{t}</h2><div>{ic(i)}<div><p><b class="is-brand">{a}</b> <b>{b}</b>됩니다.</p><p>{sub}</p></div></div></section>'''
    main=f'''<div class="pay-tabrow"><div class="tab-row pay-tabs" role="tablist" aria-label="온라인 계산서">{"".join(f'<button type="button" class="tab tab--segment" role="tab" id="tab-{k}" aria-controls="panel-{k}" aria-selected="{"true" if k=="issue" else "false"}"{"" if k=="issue" else " tabindex=%s-1%s"%(chr(34),chr(34))} data-tab="{k}">{t}</button>' for k,t in T)}</div><a class="btn btn--secondary btn--m" href="#">{ic("book")}이용가이드 보기</a></div>
          <div role="tabpanel" id="panel-issue" aria-labelledby="tab-issue" data-tab-panel="issue"><div class="pay-callouts">
            {half("","세금계산서 발행 안내","mail","담당자 확인 후","익일 일괄 발행","회원가입 시 입력한 이메일로 발행되며, [정보수정]에서 이메일을 변경할 수 있습니다.")}
            {half(" pay-callout--brand","현금영수증 발행 안내","receipt","등록 휴대폰번호로","3영업일 이내 일괄 발행","다른 번호로 발행을 원하실 경우 고객센터(1599-8898)로 문의하세요.")}
          </div></div>
          <div role="tabpanel" id="panel-confirm" aria-labelledby="tab-confirm" data-tab-panel="confirm" hidden>{confirm_list()}</div>
          <div role="tabpanel" id="panel-wait" aria-labelledby="tab-wait" data-tab-panel="wait" hidden>{wait_list()}</div>'''
    side=info_card(['세금계산서는 담당자 확인 후 <b>익일 일괄 발행</b>됩니다.','현금영수증은 등록 휴대폰번호로 <b>3영업일 이내</b> 발행됩니다.','이메일·휴대폰번호는 <b>[정보수정]</b>에서 변경할 수 있습니다.','문의: 고객센터 '+CALL],' data-tab-panel="issue"')+'\n          '+info_card(G_CONFIRM,' data-tab-panel="confirm" hidden')+'\n          '+info_card(G_WAIT,' data-tab-panel="wait" hidden')
    return addr_shell('계산서 안내','세금계산서·현금영수증·입금확인증·입금대기 발행 안내를 확인하세요.',split(main,side,' pay-split--tabs'),'요금 충전',cls='pay-title').replace('<h1>계산서 안내</h1>','<h1>온라인 계산서</h1>')+CONFIRM_DLG+WAIT_DLG

# F-1 요금 충전
METHODS=[('virtual','passbook','가상계좌','1회용'),('dedicated','bankbook','전용계좌','영구'),('card','card-l','카드결제','즉시'),('phone','smartphone','휴대폰결제','소액전용'),('transfer','passbook-move','계좌이체','무통장')]
AMOUNTS=[5000,10000,20000,30000,50000,100000,200000,300000,400000,500000,600000,700000,800000,900000,1000000,1100000,1300000,1500000,1800000,2000000]
def charge():
    chip=lambda m,v:f'<label class="pay-chip"><input type="radio" name="amount-{m}" value="{v}" class="sr-only"{" checked" if v==20000 else ""}>{v:,}</label>'
    def amounts(m,first,more=()):
        return f'''<fieldset class="form-field pay-amounts"><legend class="form-label">충전 금액 <small>(원, 부가세별도)</small></legend>
                <div>{"".join(chip(m,v) for v in first)}</div>{f"""
                <details class="pay-more"><summary>다른 금액 선택{ic("chevron")}</summary><div>{"".join(chip(m,v) for v in more)}</div></details>""" if more else ""}</fieldset>
              <p class="pay-total">최종결제금액 <span><strong data-total>22,000</strong>원 <small>(부가세포함)</small></span></p>'''
    FIRST=[10000,20000,50000,100000];MORE=[v for v in AMOUNTS if v not in FIRST]
    sel=lambda L:lambda id:f'<span class="field-wrap field-wrap--select"><select class="select select--m" id="{id}">{"".join(f"<option>{o}</option>" for o in L)}</select></span>'
    txt=lambda id,t,v,err,typ='text',ac='off':field(id,t,f'<input type="{typ}" class="input input--m" id="{id}" value="{v}" autocomplete="{ac}" aria-describedby="{id}-error" data-need>',False,msg(id+'-error',err))
    def panel(m,title,body,note,btn,ev='pay'): return f'''<section class="pay-form" aria-labelledby="pay-{m}-h" data-method="{m}" hidden>
              <h2 id="pay-{m}-h">{title}</h2>
              {body}
              <p class="pay-help">{note}</p>
              <button type="button" class="btn btn--navy btn--l" data-pay-{ev}>{btn}</button>
            </section>'''
    bank=lambda n,acct='':f'''<li data-bank="{n}"{f' data-account="{acct}"' if acct else ""}><div><strong>{n}</strong><span data-account-text>{acct or "미발급"}</span></div><div class="pay-bank-btns"><button type="button" class="btn btn--secondary btn--xs" aria-label="{n} 전용계좌 발급" data-account-act="issue"{" hidden" if acct else ""}>발급</button><button type="button" class="btn btn--secondary btn--xs" aria-label="{n} 대표계좌로 설정" data-account-act="main"{"" if acct else " hidden"}>대표설정</button><button type="button" class="btn btn--secondary btn--xs" aria-label="{n} 계좌번호 문자전송" data-account-act="sms"{"" if acct else " hidden"}>문자전송</button></div></li>'''
    dedicated=f'''<section class="pay-form" aria-labelledby="pay-dedicated-h" data-method="dedicated" hidden>
              <h2 id="pay-dedicated-h">전용계좌 발급</h2>
              <div class="pay-account"><p>대표 전용계좌</p><strong data-main-account>국민은행 484902-01-573829</strong><p data-main-note>(961일 후 계좌해지)</p>
                <button type="button" class="btn btn--primary btn--s" data-account-act="sms-main">계좌번호 문자</button></div>
              <!-- 은행 줄은 서버 목록. 발급된 계좌는 data-account에 번호를 넣고, 대표계좌에는 class="is-main" -->
              <ul class="pay-banks" data-max="3">{bank("국민은행","484902-01-573829").replace("<li ",'<li class="is-main" ')}{"".join(bank(n) for n in ["농협","기업은행","KEB하나(외환)","우리은행","SC은행","신한은행","우체국"])}</ul>
              <p class="pay-tip pay-tip--warning">{ic("alert")}<span>1인당 <b>최대 3개까지만</b> 발급받을 수 있습니다.</span></p>
            </section>'''
    step=lambda i,t,d:f'<li>{ic(i)}<div><strong>{t}</strong><p>{d}</p></div></li>'
    price=lambda t,v,c='':f'<div><dt>{t}</dt><dd{c}>{v}</dd></div>'
    body=f'''      <!-- 잔액·등급·단가는 서버 값으로 바꾼다(단가는 고객마다 다르다). data-preview: 미리보기용 — 서버에 붙일 때 지운다 -->
      <div class="pay pay-charge" data-pay data-preview>
        <div class="pay-top">
          <section class="pay-balance" aria-label="잔액"><div>{BALANCE} · SMS 15원/건</p><p>마지막 충전 2025-01-15</p></div><div><span>특별회원</span>{ic("card-l")}</div></section>
          <section class="pay-price"><h2>{ic("info")}요금충전 안내</h2>
            <dl>{price("회원 등급","특별회원",' class="is-brand"')}{price("SMS 단가","15.0원/건")}{price("LMS 단가","36.0원/건")}{price("MMS 단가","100.0원/건")}</dl>
            <div><p>특별회원님은 할인 전송단가 SMS 15원 · LMS 36원 · MMS 100원이 적용됩니다.</p><p>단, 가상계좌·전용계좌 결제 시에만 할인혜택이 적용되며, 휴대폰·카드·계좌이체는 이용 가능하나 할인이 적용되지 않습니다.</p></div></section>
        </div>
        <div class="pay-cols">
          <section class="pay-box pay-methods" aria-labelledby="pay-h1"><h2 id="pay-h1"><span aria-hidden="true">01</span>결제수단 선택</h2>
            <div class="pay-box-body">
              <!-- 쓸 수 없는 수단은 input에 disabled -->
              <div class="pay-grid" role="radiogroup" aria-labelledby="pay-h1">{"".join(f'<label class="pay-card"><input type="radio" name="pay-method" value="{k}" class="sr-only">{ic(i)}<span class="pay-name">{t}</span><span class="pay-note">{s}</span></label>' for k,i,t,s in METHODS)}</div>
              <p class="pay-tip pay-tip--danger" data-tip="virtual" hidden>{ic("alert")}<span>1회만 사용 가능한 계좌입니다. 영구 사용을 원하는 경우 <b>전용계좌</b>를 선택하세요.</span></p>
              <p class="pay-tip pay-tip--success" data-tip="virtual dedicated" hidden>{ic("check")}<span><b>특별회원</b> 할인혜택이 적용되는 결제수단입니다.</span></p>
              <p class="pay-tip pay-tip--warning" data-tip="card phone transfer" hidden>{ic("alert")}<span><b>특별회원</b> 할인혜택은 가상계좌·전용계좌 결제 시에만 적용됩니다.</span></p>
            </div></section>
          <div class="pay-panel" data-panels>
            <div class="pay-empty" data-method="">{ic("card-l")}<strong>결제수단을 선택하세요</strong><p>위에서 결제수단을 선택하면 결제 정보가 표시됩니다.</p></div>
            <!-- 가상계좌(S-9) · 카드(S-22) · 계좌이체(S-23)는 Figma 제안안, 전용계좌 · 휴대폰결제는 원본 코드 기준. 은행·카드 목록은 결제대행사(PG) 목록으로 바꾼다 -->
            {panel("virtual","가상계좌 발급",field("pv-bank","입금 은행",sel(["농협은행","국민은행","기업은행","하나은행","우리은행","SC제일은행","신한은행","우체국"])("pv-bank"))+amounts("virtual",FIRST,MORE)+txt("pv-name","입금자명","김민서","입금자명을 입력해 주세요."),"발급 후 2일 이내 입금해 주세요. 입금이 확인되면 자동으로 충전됩니다.","가상계좌 발급","issue")}
            {dedicated}
            {panel("card","카드 결제",field("pc-card","카드 종류",sel(["신한카드","국민카드","삼성카드","현대카드","롯데카드","하나카드","우리카드","농협카드","비씨카드"])("pc-card"))+amounts("card",FIRST,MORE)+field("pc-month","할부",sel(["일시불","2개월","3개월","6개월","12개월"])("pc-month")),"결제 버튼을 누르면 카드사 결제창이 열립니다. 카드 번호는 결제창에서만 입력하며 비즈문자에 저장되지 않습니다.","카드로 결제하기")}
            {panel("phone","휴대폰 결제",amounts("phone",[3000,5000,10000,20000,30000,50000])+txt("pp-name","성명","김민서","성명을 입력해 주세요.")+txt("pp-email","E-mail","minseo.kim@nexora.co.kr","이메일 주소를 확인해 주세요.","email")+txt("pp-phone","휴대폰번호","010-4827-9150","휴대폰번호를 확인해 주세요.","tel"),"휴대폰결제는 소액만 가능합니다. 결제 버튼을 누르면 휴대폰 결제창이 열립니다.","휴대폰으로 결제하기")}
            {panel("transfer","계좌이체",field("pt-bank","출금 은행",sel(["국민은행","농협은행","우리은행","신한은행","하나은행"])("pt-bank"))+amounts("transfer",FIRST,MORE)+txt("pt-name","예금주","김민서","예금주를 입력해 주세요."),"결제 버튼을 누르면 은행 인증 창이 열립니다. 인증이 끝나면 즉시 충전됩니다.","계좌이체로 결제하기")}
          </div>
          <div class="pay-right">
          <section class="pay-box" aria-labelledby="pay-h3"><h2 id="pay-h3"><span aria-hidden="true">03</span>이용안내</h2>
            <div class="pay-box-body pay-steps"><ol>{step("bankbook","전용계좌 발급","은행을 선택하고 전용계좌를 발급받으세요")}{step("passbook","계좌 입금","은행창구, 인터넷·폰뱅킹을 통해 입금하세요")}{step("check","충전 완료","입금 확인 즉시 자동으로 잔액이 충전됩니다")}</ol>
              <p class="pay-tip">{ic("info")}<span>입금가능: 연중무휴 24시간 · 대표계좌 설정 시 로그인 후 확인 가능</span></p>
              <p class="pay-tip pay-tip--danger">{ic("alert")}<b>6개월이상 미결제 시 전용계좌 자동해지</b></p></div></section>
          {CS}
          </div>
        </div>
      </div>'''
    row=lambda k,t,v:f'<div><dt>{t}</dt><dd{f" data-issued=%s{k}%s"%(chr(34),chr(34)) if k else ""}>{v}</dd></div>'
    done=f'''<!-- 가상계좌 발급: Figma 제안안 S-10. 서버가 발급 결과를 돌려줄 때는 값을 채우고 dialog에 data-modal-auto를 붙인다 -->
<dialog class="modal modal--center pay-issued" id="pay-issued" aria-labelledby="pay-issued-title">
  <button type="button" class="modal-x" data-modal-close aria-label="닫기">{ic("close")}</button>
  <span class="pay-issued-icon">{ic("card-l")}</span>
  <h2 id="pay-issued-title">가상계좌가 발급되었습니다</h2>
  <p>아래 계좌로 입금하시면 자동으로 충전됩니다.</p>
  <dl>{row("bank","입금 은행","농협은행")}{row("account","계좌번호","790-0546-1557-584")}{row("holder","예금주","(주)피알컴퍼니")}{row("amount","입금 금액","22,000원")}{row("due","입금 기한","2026-12-12 23:59")}</dl>
  <small>입금자명 「<span data-issued="name">김민서</span>」로 입금해 주세요. 기한이 지나면 자동 취소됩니다.</small>
  <div><button type="button" class="btn btn--secondary btn--l" data-copy>계좌번호 복사</button><a class="btn btn--navy btn--l" href="deposit-wait.html">입금대기에서 확인</a></div>
</dialog>
'''
    return addr_shell('요금 충전','필요한 만큼 충전하고 합리적으로 사용하세요.',body,'요금 충전',cls='pay-title pay-title--charge').replace('<li><a href="#">요금 충전</a></li><li aria-current="page">','<li aria-current="page">',1)+done
def pay_page(name,menu,title,note,html,js=('modal',)): page('pages/'+name,title+' — 비즈문자',note+'\n     화면끼리 이어 둔 .html 주소는 미리보기용입니다.',html,drawer(True,('요금 충전',menu)),css=['pages/pay'],js=[*js,'pay'])
pay_page('charge.html','요금 충전','요금 충전','화면 F-1 요금충전 · S-9 가상계좌 · S-10 가상계좌 발급 · S-22 카드 · S-23 계좌이체(S-는 제안안).\n     상태마다 바로 열어 보기(미리보기용): charge.html#virtual 가상계좌 · #issued 발급 팝업 · #dedicated 전용계좌 · #card 카드 · #phone 휴대폰 · #transfer 계좌이체',charge())
pay_page('usage.html','사용내역','사용내역','화면 F-2 사용내역.\n     상태마다 바로 열어 보기(미리보기용): usage.html#year 12개월 · #none 내역 없음',usage())
pay_page('invoice.html','계산서 안내','온라인 계산서','화면 F-3 계산서 안내.\n     탭마다 바로 열어 보기(미리보기용): invoice.html#confirm 입금확인증 · #wait 입금대기',invoice())
pay_page('cash-receipt.html','현금영수증','현금영수증','화면 F-4 현금영수증.\n     상태마다 바로 열어 보기(미리보기용): cash-receipt.html#year 12개월 · #apply 신청 창 · #applied 신청한 뒤 · #print 출력 확인 · #none 내역 없음',cash())
pay_page('deposit-wait.html','입금대기','입금대기','화면 F-5 입금대기.\n     상태마다 바로 열어 보기(미리보기용): deposit-wait.html#year 12개월 · #paper 입금정보 · #none 내역 없음',addr_shell('입금대기','무통장 입금 시 입금대기 페이지에서 확인하실 수 있습니다.',split(wait_list(),info_card(G_WAIT)),'요금 충전',cls='pay-title')+WAIT_DLG)
pay_page('deposit-confirm.html','입금확인증','입금확인증','화면 F-6 입금확인증.\n     상태마다 바로 열어 보기(미리보기용): deposit-confirm.html#year 12개월 · #paper 입금확인증 · #none 내역 없음',addr_shell('입금확인증','결제 완료 내역을 조회하고 입금확인증(공급받는자 보관용)을 출력하세요.',split(confirm_list(),info_card(G_CONFIRM)),'요금 충전',cls='pay-title')+CONFIRM_DLG)
