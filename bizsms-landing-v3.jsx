window.__R=window.__R||(u=>{const m=window.__RMAP||{};return (window.__resources||{})[m[u]]||u;});
/* LandingV3 — B2B SaaS 하이엔드 리팩토링: Top GNB · 딤드 히어로+CTA · 지그재그 기능 · 글로우 목업 · 카드 호버 */
const LV3_CSS = `
.lv3-root{--bg:#ffffff;--bg-2:#f6f8fc;--ink:#080b16;--ink-2:#111726;--text:#0a0e1a;--body:#525a6b;--muted:#8a93a3;--muted-d:#98a2b3;--line:#edf0f6;--line-2:#e2e7f0;--brand:#4361ff;--brand-2:#7d97ff;--brand-soft:#eef1ff;--brand-ink:#2c40c8;--ok:#12a866;--dev-1:#20242e;--dev-2:#05060a;--screen:#f4f6fa;--bubble-in:#e9edf3;--bubble-out:#4361ff;--sh-sm:0 1px 2px rgba(8,11,22,.04);--sh:0 24px 60px -28px rgba(8,11,22,.30),0 10px 24px -16px rgba(8,11,22,.14);--sh-brand:0 20px 44px -18px rgba(67,97,255,.5);--r:18px;background:var(--bg);color:var(--body);font-family:'Noto Sans KR','Pretendard',system-ui,sans-serif;line-height:1.7;-webkit-font-smoothing:antialiased;overflow-x:clip;letter-spacing:-.01em}
.lv3-root svg{display:block}
.lv3-hero{position:relative;height:92vh;min-height:640px;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;text-align:left;overflow:hidden;background:var(--bg);padding:0 clamp(104px,10vw,150px) 0 clamp(40px,6vw,104px)}
.lv3-hero__video{position:absolute;inset:0;z-index:0;overflow:hidden;background:radial-gradient(1100px 620px at 66% 18%,rgba(67,97,255,.20),transparent 62%),radial-gradient(820px 560px at 18% 88%,rgba(125,151,255,.18),transparent 60%),linear-gradient(140deg,#eef2ff,#f7f9ff 45%,#e8eeff)}
.lv3-hero__video video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .9s ease;filter:brightness(1.3) saturate(1.02)}
.lv3-hero__video video.on{opacity:1}
.lv3-hero__vdots{position:absolute;right:28px;bottom:28px;z-index:4;display:flex;gap:8px}
.lv3-hero__vdots i{width:22px;height:4px;border-radius:99px;background:rgba(8,11,22,.16);cursor:pointer;transition:background .3s}
.lv3-hero__vdots i.on{background:rgba(67,97,255,.85)}
.lv3-hero__scrim{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.06) 45%,rgba(255,255,255,.20))}
.lv3-hero__inner{position:relative;z-index:3;max-width:600px;padding:0;margin-bottom:clamp(48px,9vh,110px)}
.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero__inner .lv3-eyebrow{color:var(--ink);text-shadow:0 2px 26px rgba(255,255,255,.85),0 1px 3px rgba(255,255,255,.9)}
.lv3-hero__inner .lv3-eyebrow::before{background:var(--ink)}
.lv3-hero .lv3-eyebrow{margin-bottom:26px}
@media(max-width:1180px){.lv3-hero__inner{max-width:520px}}
@media(max-width:960px){.lv3-hero{align-items:flex-end;justify-content:center;padding:0 clamp(96px,12vw,120px) 0 clamp(24px,4vw,40px)}.lv3-hero__inner{max-width:480px}}
@media(max-width:700px){.lv3-hero{align-items:center;text-align:center;justify-content:center;padding:0 24px 120px}.lv3-hero__inner{max-width:100%}.lv3-hero .lv3-eyebrow{justify-content:center}.lv3-hero__scroll{display:none}}
.lv3-hero h1{font-size:clamp(2.2rem,4.6vw,4.2rem);font-weight:800;letter-spacing:-.045em;line-height:1.1;color:var(--ink)}
.lv3-hero p{margin-top:22px;color:var(--ink);font-size:clamp(1.02rem,1.4vw,1.24rem);font-weight:500}
.lv3-hero__scroll{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);color:var(--muted);font-size:.72rem;letter-spacing:.24em;font-weight:600;z-index:2;animation:lv3bob 1.8s ease-in-out infinite}
@keyframes lv3bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,7px)}}
.lv3-feature-copy .lv3-item{position:absolute;inset:0;opacity:0;transform:translateY(18px);transition:opacity .5s ease,transform .5s ease;pointer-events:none}
.lv3-feature-copy .lv3-item.active{opacity:1;transform:translateY(0)}
.lv3-rotate-section{position:relative;height:440vh;background:linear-gradient(180deg,#fbfcff,#f2f5fc 50%,#fbfcff)}
.lv3-rotate-section::before{content:"";position:absolute;inset:0;background:radial-gradient(900px 520px at 78% 24%,rgba(67,97,255,.13),transparent 62%),radial-gradient(700px 480px at 14% 78%,rgba(125,151,255,.12),transparent 60%);pointer-events:none}
.lv3-sticky-viewport{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;grid-template-columns:.82fr 1.18fr;align-items:center;gap:48px;max-width:1280px;margin:0 auto;padding:0 56px}
.lv3-feature-copy{position:relative;min-height:280px}
.lv3-feature-copy .lv3-num{display:inline-flex;align-items:center;gap:11px;color:var(--brand);font-weight:800;letter-spacing:.02em;font-size:1.06rem}
.lv3-feature-copy .lv3-num::before{content:"";width:32px;height:2px;background:var(--brand);border-radius:2px}
.lv3-feature-copy .lv3-tag{padding:4px 11px;border-radius:100px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--muted);font-size:.74rem;font-weight:700;letter-spacing:.06em}
.lv3-feature-copy h2{font-size:clamp(2.1rem,3.4vw,3.1rem);margin:18px 0 16px;letter-spacing:-.04em;color:var(--text);line-height:1.14;font-weight:800}
.lv3-feature-copy p{color:var(--body);max-width:32ch;font-size:clamp(1.06rem,1.3vw,1.24rem);font-weight:500}
.lv3-scene{display:flex;justify-content:center;align-items:center;min-width:0}
.lv3-prism{position:relative;width:100%;max-width:560px;height:min(540px,56vh);display:flex;align-items:center;justify-content:center}
.lv3-face{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transform:translateY(14px) scale(.97);transition:opacity .5s ease,transform .5s ease}
.lv3-face.lv3-show{opacity:1;visibility:visible;transform:none}
.lv3-face>*{transform:scale(min(1,calc(56vh / 560px)));transform-origin:center}
.lv3-dash{width:100%;height:100%;background:#fff;border-radius:9px;overflow:hidden;display:flex;flex-direction:column;font-size:11px}
.lv3-dash__bar{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid var(--line)}
.lv3-dash__brand{font-weight:800;color:var(--brand);font-size:12px;letter-spacing:-.02em}
.lv3-dash__nav{display:flex;gap:12px;color:var(--muted)}
.lv3-dash__nav .lv3-navon{color:var(--text);font-weight:700}
.lv3-dash__btn{margin-left:auto;background:var(--brand);color:#fff;font-weight:700;padding:5px 12px;border-radius:7px}
.lv3-dash__body{flex:1;padding:12px;display:flex;gap:10px;overflow:hidden}
.lv3-card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:11px}
.lv3-lbl-s{color:var(--muted);font-size:10px;margin-bottom:6px}
.lv3-compose{flex:1.3;display:flex;flex-direction:column}
.lv3-compose .lv3-editor{flex:1;background:var(--screen);border:1px solid var(--line);border-radius:8px;padding:10px;color:var(--text);line-height:1.6}
.lv3-compose .lv3-editor .lv3-var{color:var(--brand);font-weight:700}
.lv3-compose .lv3-foot{display:flex;justify-content:space-between;color:var(--muted);margin-top:8px}
.lv3-sidep{flex:1;display:flex;flex-direction:column;gap:8px}
.lv3-pill{display:flex;justify-content:space-between;padding:8px 10px;border:1px solid var(--line);border-radius:8px}
.lv3-pill b{color:var(--brand)}
.lv3-send{margin-top:auto;background:var(--brand);color:#fff;text-align:center;font-weight:700;padding:9px;border-radius:8px}
.lv3-kpis{display:flex;gap:8px}
.lv3-kpi{flex:1;background:#fff;border:1px solid var(--line);border-radius:10px;padding:9px 10px}
.lv3-kpi .lv3-v{font-size:19px;font-weight:800;color:var(--brand);letter-spacing:-.02em}
.lv3-kpi .lv3-v.lv3-plain{color:var(--text)}
.lv3-kpi .lv3-l{color:var(--muted);font-size:10px}
.lv3-chart{margin-top:2px;border:1px solid var(--line);border-radius:10px;padding:12px 12px 8px;flex:1;display:flex;align-items:flex-end;gap:10px}
.lv3-bar{flex:1;background:var(--brand-soft);border-radius:5px 5px 0 0;position:relative}
.lv3-bar::after{content:"";position:absolute;left:0;right:0;bottom:0;background:var(--brand);border-radius:5px 5px 0 0;height:var(--h)}
.lv3-toolbar{display:flex;align-items:center;gap:8px;margin-bottom:2px}
.lv3-search{flex:1;background:var(--screen);border:1px solid var(--line);border-radius:8px;padding:7px 10px;color:var(--muted)}
.lv3-tbl{width:100%;border-collapse:collapse}
.lv3-tbl th{text-align:left;color:var(--muted);font-weight:600;padding:8px 8px;border-bottom:1px solid var(--line);font-size:10px}
.lv3-tbl td{padding:9px 8px;border-bottom:1px solid var(--line)}
.lv3-chip{padding:2px 8px;border-radius:20px;background:var(--brand-soft);color:var(--brand);font-weight:700;font-size:10px}
.lv3-monitor{width:520px;display:flex;flex-direction:column;align-items:center}
.lv3-monitor__display{width:520px;height:332px;border-radius:16px;padding:11px;position:relative;background:linear-gradient(160deg,var(--dev-1),var(--dev-2));box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 50px 90px -30px rgba(8,11,22,.42),0 12px 30px -18px rgba(8,11,22,.28)}
.lv3-shot{width:100%;height:100%;object-fit:cover;object-position:top left;border-radius:7px;display:block;background:#fff}
.lv3-monitor__display::before{content:"";position:absolute;top:5px;left:50%;transform:translateX(-50%);width:5px;height:5px;border-radius:50%;background:#3a3f4a}
.lv3-monitor__stand{width:70px;height:34px;margin-top:-2px;background:linear-gradient(var(--dev-1),var(--dev-2));clip-path:polygon(28% 0,72% 0,100% 100%,0 100%)}
.lv3-monitor__base{width:190px;height:9px;border-radius:6px;margin-top:2px;background:linear-gradient(var(--dev-1),var(--dev-2));box-shadow:0 14px 26px -12px rgba(8,11,22,.4)}
.lv3-phone{position:relative;margin:0 auto;background:linear-gradient(160deg,var(--dev-1),var(--dev-2));box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),inset 0 2px 6px rgba(255,255,255,.09),0 54px 100px -34px rgba(8,11,22,.5),0 14px 34px -20px rgba(8,11,22,.3)}
.lv3-phone__screen{position:relative;width:100%;height:100%;background:var(--screen);border-radius:36px;overflow:hidden;display:flex;flex-direction:column}
.lv3-island{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:84px;height:24px;background:#05060a;border-radius:14px;z-index:6}
.lv3-statusbar{display:flex;justify-content:space-between;align-items:center;padding:13px 20px 5px;font-size:.73rem;font-weight:600;color:var(--text)}
.lv3-statusbar .lv3-bat{width:20px;height:10px;border:1.5px solid var(--text);border-radius:3px;opacity:.85;position:relative}
.lv3-statusbar .lv3-bat::after{content:"";position:absolute;inset:2px;width:60%;background:var(--text);border-radius:1px}
.lv3-face .lv3-phone{width:250px;height:520px;border-radius:44px;padding:9px;margin:0}
.lv3-face .lv3-phone::before,.lv3-face .lv3-phone::after{content:"";position:absolute;right:-2px;width:3px;border-radius:2px;background:linear-gradient(var(--dev-1),var(--dev-2))}
.lv3-face .lv3-phone::before{top:120px;height:46px}.lv3-face .lv3-phone::after{top:180px;height:74px}
.lv3-split .lv3-phone{width:290px;height:600px;border-radius:46px;padding:10px}
.lv3-split .lv3-phone::before,.lv3-split .lv3-phone::after{content:"";position:absolute;right:-2px;width:3px;border-radius:2px;background:linear-gradient(var(--dev-1),var(--dev-2))}
.lv3-split .lv3-phone::before{top:150px;height:52px}.lv3-split .lv3-phone::after{top:216px;height:88px}
.lv3-msg-header{display:flex;align-items:center;gap:9px;padding:6px 16px 12px;border-bottom:1px solid var(--line);background:#fff}
.lv3-avatar{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-2));display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:.8rem;flex:none}
.lv3-msg-header .lv3-name{font-weight:700;font-size:.88rem;line-height:1.1;color:var(--text)}
.lv3-msg-header .lv3-sub{font-size:.7rem;color:var(--muted)}
.lv3-thread{flex:1;padding:14px;display:flex;flex-direction:column;gap:7px;overflow:hidden;background:var(--screen)}
.lv3-row{display:flex;flex-direction:column}.lv3-row.lv3-out{align-items:flex-end}.lv3-row.lv3-in{align-items:flex-start}
.lv3-bubble{max-width:82%;padding:8px 12px;border-radius:17px;font-size:.82rem;line-height:1.5}
.lv3-bubble.lv3-in{background:var(--bubble-in);color:var(--text);border-bottom-left-radius:5px}
.lv3-bubble.lv3-out{background:var(--bubble-out);color:#fff;border-bottom-right-radius:5px}
.lv3-meta{font-size:.62rem;color:var(--muted);margin-top:3px;padding:0 4px}.lv3-meta.lv3-read{color:var(--brand)}
.lv3-dots{position:absolute;bottom:6vh;left:50%;transform:translateX(-50%);display:flex;gap:8px}
.lv3-dots i{width:6px;height:6px;border-radius:50%;background:var(--line-2);transition:.3s;display:block}
.lv3-dots i.lv3-on{background:var(--brand);width:22px;border-radius:4px}
.lv3-wrap{max-width:1160px;margin:0 auto;padding:0 40px}
.lv3-root section.lv3-block{padding:150px 0}
.lv3-sec-ink{background:var(--ink);color:#fff;position:relative;overflow:hidden}
.lv3-sec-ink::before{content:"";position:absolute;inset:0;background:radial-gradient(700px 400px at 78% 8%,rgba(67,97,255,.22),transparent 60%),radial-gradient(560px 380px at 12% 92%,rgba(125,151,255,.12),transparent 60%)}
.lv3-sec-ink .lv3-wrap{position:relative}
.lv3-sec-tint{background:linear-gradient(180deg,#f7f9fe,#eef2fb);position:relative}
.lv3-sec-tint::before{content:"";position:absolute;inset:0;background:radial-gradient(760px 460px at 82% 16%,rgba(67,97,255,.12),transparent 62%),radial-gradient(620px 420px at 10% 84%,rgba(125,151,255,.11),transparent 60%);pointer-events:none}
.lv3-sec-tint .lv3-wrap{position:relative}
.lv3-eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:.74rem;font-weight:700;color:var(--brand);text-transform:uppercase;letter-spacing:.18em}
.lv3-eyebrow::before{content:"";width:22px;height:1.5px;background:var(--brand);border-radius:2px}
.lv3-sec-ink .lv3-eyebrow{color:var(--brand-2)}.lv3-sec-ink .lv3-eyebrow::before{background:var(--brand-2)}
.lv3-root h2.lv3-title{font-size:clamp(1.9rem,3.4vw,3rem);font-weight:800;letter-spacing:-.04em;line-height:1.16;margin:22px 0 0;color:var(--text)}
.lv3-sec-ink h2.lv3-title{color:#fff}
.lv3-lead{margin-top:18px;font-size:clamp(1.02rem,1.35vw,1.18rem);color:var(--body);max-width:50ch;font-weight:500}
.lv3-sec-ink .lv3-lead{color:rgba(255,255,255,.62)}
.lv3-center{text-align:center}.lv3-center .lv3-lead{margin-left:auto;margin-right:auto}.lv3-center .lv3-eyebrow{justify-content:center}
.lv3-js .lv3-reveal{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}
.lv3-js .lv3-reveal.lv3-in{opacity:1;transform:none}
.lv3-d1{transition-delay:.07s}.lv3-d2{transition-delay:.14s}.lv3-d3{transition-delay:.21s}.lv3-d4{transition-delay:.28s}
.lv3-split{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.lv3-split.lv3-rev .lv3-copy{order:2}
.lv3-chatlist{flex:1;background:#fff;overflow:hidden}
.lv3-app-title{padding:6px 18px 12px;font-size:1.15rem;font-weight:800;color:var(--text);letter-spacing:-.02em}
.lv3-chat-row{display:flex;align-items:center;gap:11px;padding:12px 16px;border-bottom:1px solid #f2f4f8}
.lv3-chat-row .lv3-ava{width:42px;height:42px;border-radius:13px;flex:none;display:flex;align-items:center;justify-content:center;background:#eef1f6;color:#b3bccb}
.lv3-chat-row .lv3-ava svg{width:20px;height:20px;stroke:currentColor;stroke-width:1.6;fill:none}
.lv3-chat-row .lv3-txt{flex:1;min-width:0}
.lv3-chat-row .lv3-nm{font-size:.86rem;font-weight:700;color:#39414f}
.lv3-chat-row .lv3-pv{font-size:.78rem;color:var(--muted-d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lv3-chat-row .lv3-rt{display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.lv3-chat-row .lv3-rt time{font-size:.68rem;color:var(--muted-d)}
.lv3-chat-row .lv3-badge{background:#ff5a5f;color:#fff;font-size:.64rem;font-weight:700;min-width:18px;height:18px;padding:0 5px;border-radius:9px;display:flex;align-items:center;justify-content:center}
.lv3-chat-row.lv3-brand{background:linear-gradient(90deg,var(--brand-soft),#fff);position:relative}
.lv3-chat-row.lv3-brand::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--brand)}
.lv3-chat-row.lv3-brand .lv3-ava{background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;font-weight:800;font-size:.8rem}
.lv3-chat-row.lv3-brand .lv3-nm{color:var(--brand-ink);display:flex;align-items:center;gap:5px}
.lv3-verify{width:15px;height:15px;border-radius:50%;background:var(--brand);color:#fff;font-size:.62rem;display:inline-flex;align-items:center;justify-content:center}
.lv3-rcs{flex:1;background:#e9edf3;padding:16px 14px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.lv3-rcs .lv3-from{display:flex;align-items:center;gap:8px;font-size:.78rem;font-weight:700;color:#39414f}
.lv3-rcs .lv3-from .lv3-ava{width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;display:flex;align-items:center;justify-content:center;font-size:.62rem;font-weight:800}
.lv3-rcs-card{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 26px -12px rgba(8,11,22,.18)}
.lv3-rcs-card .lv3-hd{background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;padding:14px 15px;font-weight:800;font-size:.9rem;letter-spacing:-.01em}
.lv3-rcs-card .lv3-bd{padding:13px 15px;font-size:.8rem;color:#39414f;line-height:1.6}
.lv3-rcs-btn{display:block;text-align:center;margin:0 12px 10px;padding:11px;border:1px solid var(--line-2);color:var(--brand-ink);font-weight:700;font-size:.82rem;border-radius:11px;cursor:default}
.lv3-rcs-btn:last-child{margin-bottom:14px}
.lv3-sms-old{background:#fff;border-radius:14px;padding:12px 14px;font-size:.8rem;color:#39414f;line-height:1.6;box-shadow:0 8px 20px -12px rgba(8,11,22,.14);align-self:flex-start;max-width:88%}
.lv3-sms-old .lv3-url{color:#9aa3b2;word-break:break-all}
.lv3-vs-flag{align-self:center;display:flex;align-items:center;gap:10px;font-size:.66rem;font-weight:800;color:var(--muted-d);letter-spacing:.22em}
.lv3-vs-flag::before,.lv3-vs-flag::after{content:"";width:26px;height:1px;background:var(--muted-d);opacity:.5}
.lv3-compare{max-width:860px;margin:56px auto 0;border-radius:var(--r);overflow:hidden;box-shadow:var(--sh);border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.6);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%)}
.lv3-compare table{width:100%;border-collapse:collapse}
.lv3-compare th,.lv3-compare td{padding:22px 24px;text-align:center;border-bottom:1px solid var(--line)}
.lv3-compare thead th{font-size:1.02rem;font-weight:800;color:var(--text)}
.lv3-compare thead .lv3-smart{position:relative;color:var(--brand-ink);background:var(--brand-soft)}
.lv3-compare thead .lv3-smart::after{content:"추천";position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:.6rem;letter-spacing:.1em;background:var(--brand);color:#fff;padding:2px 8px;border-radius:100px}
.lv3-compare thead .lv3-basic{color:var(--muted)}
.lv3-compare tbody th{text-align:left;color:var(--muted);font-weight:700;background:#fafbfd;width:22%}
.lv3-compare td.lv3-smart{background:var(--brand-soft);font-weight:700;color:var(--text)}
.lv3-compare td small{display:block;color:var(--muted);font-weight:500;font-size:.82rem;margin-top:3px}
.lv3-compare tr:last-child th,.lv3-compare tr:last-child td{border-bottom:none}
.lv3-compare .lv3-same{color:var(--ok);font-weight:800}
.lv3-events{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:60px;border:1px solid rgba(255,255,255,.10);border-radius:var(--r);overflow:hidden}
.lv3-evt{padding:38px 26px;border-right:1px solid rgba(255,255,255,.08);transition:background .3s}
.lv3-evt:last-child{border-right:none}
.lv3-evt:hover{background:rgba(125,151,255,.06)}
.lv3-evt .lv3-k{font-size:.78rem;font-weight:700;color:var(--brand-2);letter-spacing:.02em}
.lv3-evt .lv3-big{font-size:3rem;font-weight:800;letter-spacing:-.045em;margin:14px 0 8px;color:#fff;line-height:1;font-variant-numeric:tabular-nums}
.lv3-evt .lv3-big small{font-size:1.05rem;font-weight:600;color:var(--brand-2);margin-left:2px;letter-spacing:0}
.lv3-evt .lv3-desc{font-size:.85rem;color:rgba(255,255,255,.55);line-height:1.55}
.lv3-evt-note{text-align:center;margin-top:40px;color:rgba(255,255,255,.55);font-size:.95rem}
.lv3-evt-note b{color:#fff;font-weight:700}
.lv3-reasons{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:60px}
.lv3-reason{background:rgba(255,255,255,.55);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);border:1px solid rgba(255,255,255,.75);border-radius:var(--r);padding:34px;display:flex;gap:22px;box-shadow:0 12px 36px -22px rgba(8,11,22,.22);transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s,border-color .35s}
.lv3-reason:hover{transform:translateY(-5px);box-shadow:var(--sh);border-color:var(--line-2)}
.lv3-reason .lv3-ic{width:52px;height:52px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background:var(--brand-soft);border:1px solid #dfe6ff}
.lv3-reason .lv3-ic svg{width:24px;height:24px;stroke:var(--brand);stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round}
.lv3-reason h3{font-size:1.18rem;font-weight:800;margin-bottom:8px;letter-spacing:-.02em;color:var(--text)}
.lv3-reason p{color:var(--body);font-size:.95rem}
.lv3-reason .lv3-free{color:var(--brand-ink);font-weight:800}
.lv3-quotes{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:60px}
.lv3-quote{background:rgba(255,255,255,.55);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);border:1px solid rgba(255,255,255,.75);border-radius:var(--r);padding:34px 36px;position:relative;box-shadow:0 12px 36px -22px rgba(8,11,22,.22);transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
.lv3-quote:hover{transform:translateY(-5px);box-shadow:var(--sh)}
.lv3-quote .lv3-stars{display:flex;gap:3px;margin-bottom:16px}
.lv3-quote .lv3-stars svg{width:16px;height:16px;fill:var(--brand)}
.lv3-quote .lv3-say{font-size:1.15rem;font-weight:800;letter-spacing:-.02em;margin-bottom:12px;color:var(--text);line-height:1.4}
.lv3-quote p{color:var(--body);font-size:.95rem}
.lv3-quote .lv3-who{display:flex;align-items:center;gap:11px;margin-top:22px;padding-top:20px;border-top:1px solid var(--line)}
.lv3-quote .lv3-who .lv3-dot{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:.92rem}
.lv3-quote .lv3-who b{font-size:.92rem;color:var(--text)}.lv3-quote .lv3-who span{display:block;color:var(--muted-d);font-size:.8rem;font-weight:500}
.lv3-cta{text-align:center}
.lv3-upsec{padding:180px 0 160px}
.lv3-up-title{font-size:clamp(2.4rem,5vw,4.2rem)!important;letter-spacing:-.045em}
.lv3-up-lead{font-size:clamp(1.12rem,1.7vw,1.42rem)!important;max-width:58ch;margin-top:28px}
.lv3-cta h2{font-size:clamp(2rem,3.8vw,3.1rem);font-weight:800;letter-spacing:-.04em;color:var(--text);line-height:1.14}
.lv3-cta .lv3-btns{display:flex;gap:12px;justify-content:center;margin-top:38px;flex-wrap:wrap}
.lv3-btn{padding:16px 36px;border-radius:100px;font-weight:700;font-size:1.02rem;transition:transform .25s,box-shadow .25s;cursor:pointer;letter-spacing:-.01em;border:none;display:inline-block}
.lv3-btn.lv3-primary{background:var(--brand);color:#fff;box-shadow:var(--sh-brand)}
.lv3-btn.lv3-primary:hover{transform:translateY(-3px);box-shadow:0 26px 54px -18px rgba(67,97,255,.62)}
.lv3-btn.lv3-ghost{border:1.5px solid var(--line-2);color:var(--text);background:#fff}
.lv3-btn.lv3-ghost:hover{border-color:var(--brand);color:var(--brand-ink)}
.lv3-cta .lv3-tel{margin-top:24px;color:var(--muted);font-size:.98rem}
.lv3-cta .lv3-tel b{color:var(--brand-ink);font-size:1.12rem;font-weight:800}
@media (prefers-reduced-motion:reduce){.lv3-js .lv3-reveal{opacity:1;transform:none;transition:none}}
@media (max-width:960px){
.lv3-sticky-viewport{grid-template-columns:1fr;text-align:center;gap:24px;padding:0 24px}
.lv3-feature-copy{order:2;min-height:120px}.lv3-feature-copy p{margin:0 auto}.lv3-feature-copy .lv3-num{justify-content:center}
.lv3-scene{order:1}.lv3-prism{height:min(400px,44vh)}.lv3-face>*{transform:scale(min(.72,calc(44vh / 560px)))}
}
@media (max-width:900px){
.lv3-root section.lv3-block{padding:88px 0}.lv3-wrap{padding:0 22px}
.lv3-split{grid-template-columns:1fr;gap:44px;text-align:center}.lv3-split.lv3-rev .lv3-copy{order:0}
.lv3-lead{margin-left:auto;margin-right:auto}.lv3-split .lv3-eyebrow{justify-content:center}
.lv3-events{grid-template-columns:repeat(2,1fr)}
.lv3-evt{border-bottom:1px solid rgba(255,255,255,.08)}.lv3-evt:nth-child(2n){border-right:none}
.lv3-reasons,.lv3-quotes{grid-template-columns:1fr}
.lv3-compare{overflow-x:auto}
}
.lv3-hero{height:calc(100vh - 84px);min-height:600px}
.lv3-hero__scrim{background:linear-gradient(90deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.26) 55%,rgba(255,255,255,.42) 100%),linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.06) 42%,rgba(255,255,255,.24))}
.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero__inner .lv3-eyebrow{color:var(--ink);text-shadow:0 2px 26px rgba(255,255,255,.85),0 1px 3px rgba(255,255,255,.9)}
.lv3-hero__inner .lv3-eyebrow::before{background:var(--ink)}
.lv3-hero p{color:var(--ink)}
.lv3-hero__cta{margin-top:40px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}
.lv3-hero-btn{display:inline-flex;align-items:center;gap:14px;height:62px;padding:0 10px 0 32px;border:none;border-radius:100px;background:var(--brand);color:#fff;font-family:inherit;font-size:1.08rem;font-weight:800;letter-spacing:-.02em;cursor:pointer;box-shadow:0 18px 40px -14px rgba(67,97,255,.75),inset 0 1px 0 rgba(255,255,255,.22);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s,background .3s}
.lv3-hero-btn:hover{transform:translateY(-3px);background:#3352f0;box-shadow:0 26px 54px -16px rgba(67,97,255,.9),inset 0 1px 0 rgba(255,255,255,.22)}
.lv3-hero-btn__arw{width:44px;height:44px;border-radius:50%;background:#fff;color:var(--brand);display:grid;place-items:center;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.lv3-hero-btn__arw svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3-hero-btn:hover .lv3-hero-btn__arw{transform:translateX(3px)}
.lv3-hero__note{color:var(--ink);font-size:.92rem;font-weight:600;text-shadow:0 1px 3px rgba(255,255,255,.9)}
.lv3-hero__scroll{color:var(--ink)}
.lv3-hero__vdots i{background:rgba(8,11,22,.18)}.lv3-hero__vdots i.on{background:var(--brand)}
@media(max-width:700px){.lv3-hero__cta{justify-content:center}.lv3-hero-btn{height:56px;font-size:1rem}}
.lv3-features{position:relative;padding:30px 0 50px;background:linear-gradient(180deg,#fbfcff,#f3f6fd 50%,#fbfcff)}
.lv3-features .lv3-wrap{max-width:1240px}
.lv3-frow{grid-template-columns:5fr 7fr;gap:88px;padding-top:110px;padding-bottom:110px}
.lv3-frow.lv3-rev{grid-template-columns:7fr 5fr}
.lv3-frow+.lv3-frow{border-top:1px solid var(--line)}
.lv3-num{display:inline-flex;align-items:center;gap:11px;color:var(--brand);font-weight:800;letter-spacing:.02em;font-size:1.06rem}
.lv3-num::before{content:"";width:32px;height:2px;background:var(--brand);border-radius:2px}
.lv3-tag{padding:4px 11px;border-radius:100px;border:1px solid var(--line-2);background:#fff;color:var(--muted);font-size:.74rem;font-weight:700;letter-spacing:.06em}
.lv3-frow .lv3-lead{max-width:34ch}
.lv3-stage{position:relative;display:flex;justify-content:center;align-items:center;padding:56px 0;isolation:isolate;min-width:0}
.lv3-stage::before{content:"";position:absolute;inset:4% 6%;z-index:-3;border-radius:50%;background:radial-gradient(closest-side,rgba(67,97,255,.30),rgba(125,151,255,.14) 55%,transparent);filter:blur(34px)}
.lv3-stage::after{content:"";position:absolute;inset:-4% 0;z-index:-2;background-image:radial-gradient(rgba(67,97,255,.26) 1.2px,transparent 1.5px);background-size:18px 18px;-webkit-mask:radial-gradient(closest-side,#000 25%,transparent 78%);mask:radial-gradient(closest-side,#000 25%,transparent 78%)}
.lv3-geo{position:absolute;z-index:-1;left:50%;top:50%;width:min(82%,470px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(67,97,255,.20);pointer-events:none}
.lv3-geo::before{content:"";position:absolute;inset:13%;border-radius:34px;border:1px solid rgba(67,97,255,.16);background:linear-gradient(135deg,rgba(67,97,255,.10),rgba(125,151,255,.03) 60%,transparent);transform:rotate(16deg)}
.lv3-geo::after{content:"";position:absolute;top:13%;right:13%;width:10px;height:10px;border-radius:50%;background:var(--brand);box-shadow:0 0 0 6px rgba(67,97,255,.14),0 0 22px rgba(67,97,255,.6)}
.lv3-rev .lv3-geo::before{transform:rotate(-16deg)}.lv3-rev .lv3-geo::after{right:auto;left:13%}
.lv3-stage .lv3-monitor{width:min(100%,600px)}
.lv3-stage .lv3-monitor__display{width:100%;height:auto;aspect-ratio:520/332}
.lv3-stage .lv3-phone{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),inset 0 2px 6px rgba(255,255,255,.09),0 60px 110px -36px rgba(30,52,160,.55),0 14px 34px -20px rgba(8,11,22,.3)}
.lv3-stage .lv3-monitor__display{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 56px 100px -34px rgba(30,52,160,.5),0 12px 30px -18px rgba(8,11,22,.28)}
.lv3-d1{--dl:.07s}.lv3-d2{--dl:.14s}.lv3-d3{--dl:.21s}.lv3-d4{--dl:.28s}
.lv3-root .lv3-reason,.lv3-root .lv3-quote{transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),transform .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),translate .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s cubic-bezier(.2,.8,.2,1),border-color .45s,background-color .45s}
.lv3-root .lv3-reason:hover,.lv3-root .lv3-quote:hover{transform:none;translate:0 -8px;background-color:rgba(255,255,255,.92);border-color:rgba(67,97,255,.22);box-shadow:0 36px 72px -30px rgba(30,52,160,.36),0 14px 30px -18px rgba(8,11,22,.16)}
.lv3-reason .lv3-ic{transition:transform .45s cubic-bezier(.2,.8,.2,1),background .45s}
.lv3-reason:hover .lv3-ic{transform:translateY(-2px) scale(1.06);background:#e3e9ff}
@media(max-width:900px){.lv3-frow,.lv3-frow.lv3-rev{grid-template-columns:1fr;gap:20px;padding-top:72px;padding-bottom:72px}.lv3-frow .lv3-num{justify-content:center}.lv3-frow .lv3-lead{margin-left:auto;margin-right:auto}.lv3-stage{padding:36px 0}}
@media(max-width:520px){.lv3-split .lv3-phone{transform:scale(.86);transform-origin:center;margin:-40px auto}}
@media (prefers-reduced-motion:reduce){.lv3-root .lv3-reason:hover,.lv3-root .lv3-quote:hover{translate:none}}

.lv3-frow{--p:0}
.lv3-copy[data-n]{position:relative}
.lv3-copy[data-n]::before{content:attr(data-n);position:absolute;left:-.06em;top:-.62em;z-index:-1;font-size:clamp(7rem,13vw,11.5rem);font-weight:900;letter-spacing:-.06em;line-height:1;color:transparent;-webkit-text-stroke:1.5px rgba(67,97,255,.16);transform:translateY(calc(var(--p) * 46px));pointer-events:none}
.lv3-features .lv3-copy{isolation:isolate}
.lv3-js .lv3-frow .lv3-num::before{width:0;transition:width .7s cubic-bezier(.2,.8,.2,1) .25s}
.lv3-js .lv3-frow.lv3-on .lv3-num::before{width:32px}
.lv3-dev{position:relative;display:flex;justify-content:center;width:100%;transform:perspective(1400px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}
.lv3-js .lv3-frow .lv3-dev{opacity:0;translate:70px 0;scale:.93;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .9s ease .1s,translate 1.1s cubic-bezier(.16,1,.3,1) .1s,scale 1.1s cubic-bezier(.16,1,.3,1) .1s}
.lv3-js .lv3-frow.lv3-rev .lv3-dev{translate:-70px 0}
.lv3-js .lv3-frow.lv3-on .lv3-dev{opacity:1;translate:0 0;scale:1}
.lv3-frow .lv3-geo{transform:translate(-50%,-50%) rotate(calc(var(--p) * 28deg))}
.lv3-frow .lv3-stage::before{transform:translateY(calc(var(--p) * -40px));transition:opacity 1.2s}
.lv3-js .lv3-frow .lv3-stage::before{opacity:.2}.lv3-js .lv3-frow.lv3-on .lv3-stage::before{opacity:1}
.lv3-float{position:absolute;z-index:4;left:-3%;bottom:14%;display:flex;align-items:center;gap:12px;padding:12px 18px 12px 12px;border-radius:16px;background:rgba(255,255,255,.86);backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);border:1px solid rgba(255,255,255,.9);box-shadow:0 24px 50px -22px rgba(30,52,160,.45),0 6px 16px -10px rgba(8,11,22,.18);min-width:200px}
.lv3-rev .lv3-float{left:auto;right:-3%}
.lv3-float__ic{width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;background:var(--brand);color:#fff;box-shadow:0 8px 18px -8px rgba(67,97,255,.8);position:relative}
.lv3-float__ic svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-float__ic--dot::after{content:"";position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:#ff5a5f;border:2px solid #fff}
.lv3-float__tx{display:flex;flex-direction:column;line-height:1.3;min-width:0;flex:1}
.lv3-float__tx b{font-size:.92rem;font-weight:800;color:var(--text);letter-spacing:-.02em}
.lv3-float__tx small{font-size:.74rem;color:var(--muted);font-weight:600}
.lv3-float__bar{display:block;height:4px;border-radius:4px;margin-top:7px;background:var(--brand-soft);overflow:hidden;position:relative}
.lv3-float__bar::after{content:"";position:absolute;inset:0;background:var(--brand);border-radius:4px;transform-origin:left;transform:scaleX(var(--fill,1));transition:transform 1.6s cubic-bezier(.2,.8,.2,1) 1.1s}
.lv3-js .lv3-frow .lv3-float{opacity:0;translate:0 24px;scale:.9;transition:opacity .6s ease .75s,translate .8s cubic-bezier(.16,1,.3,1) .75s,scale .8s cubic-bezier(.16,1,.3,1) .75s}
.lv3-js .lv3-frow.lv3-on .lv3-float{opacity:1;translate:0 0;scale:1;animation:lv3float 5s ease-in-out 1.8s infinite}
.lv3-js .lv3-frow .lv3-float__bar{--fill:0}.lv3-js .lv3-frow.lv3-on .lv3-float__bar{--fill:1}
@keyframes lv3float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.lv3-js .lv3-frow .lv3-thread .lv3-row{opacity:0;transform:translateY(12px) scale(.96);transition:opacity .45s ease,transform .55s cubic-bezier(.2,.8,.2,1)}
.lv3-js .lv3-frow.lv3-on .lv3-thread .lv3-row{opacity:1;transform:none}
.lv3-frow.lv3-on .lv3-thread .lv3-row:nth-child(1){transition-delay:.7s}.lv3-frow.lv3-on .lv3-thread .lv3-row:nth-child(2){transition-delay:1.2s}.lv3-frow.lv3-on .lv3-thread .lv3-row:nth-child(3){transition-delay:2s}
.lv3-js .lv3-frow .lv3-bar::after{transform:scaleY(0);transform-origin:bottom;transition:transform .9s cubic-bezier(.2,.8,.2,1);transition-delay:calc(.55s + var(--i,0) * .08s)}
.lv3-js .lv3-frow.lv3-on .lv3-bar::after{transform:scaleY(1)}
.lv3-js .lv3-frow .lv3-tbl tr+tr{opacity:0;transform:translateX(-14px);transition:opacity .45s ease,transform .55s cubic-bezier(.2,.8,.2,1)}
.lv3-js .lv3-frow.lv3-on .lv3-tbl tr+tr{opacity:1;transform:none}
.lv3-frow.lv3-on .lv3-tbl tr:nth-child(2){transition-delay:.7s}.lv3-frow.lv3-on .lv3-tbl tr:nth-child(3){transition-delay:.85s}.lv3-frow.lv3-on .lv3-tbl tr:nth-child(4){transition-delay:1s}
.lv3-frow .lv3-tbl tr:nth-child(2) td{background:var(--brand-soft);transition:background .4s ease 1.6s}
.lv3-js .lv3-frow .lv3-tbl tr:nth-child(2) td{background:transparent}.lv3-js .lv3-frow.lv3-on .lv3-tbl tr:nth-child(2) td{background:var(--brand-soft)}
.lv3-frow .lv3-shot{transition:transform 6s ease-out .6s}
.lv3-frow.lv3-on .lv3-shot{transform:scale(1.04)}
.lv3-frow .lv3-monitor__display{overflow:hidden}
@media(max-width:900px){.lv3-float,.lv3-rev .lv3-float{left:50%;right:auto;bottom:2%;margin-left:-110px;min-width:220px}.lv3-copy[data-n]::before{left:50%;margin-left:-.6em}}
@media (prefers-reduced-motion:reduce){.lv3-js .lv3-frow .lv3-dev,.lv3-js .lv3-frow .lv3-float,.lv3-js .lv3-frow .lv3-thread .lv3-row,.lv3-js .lv3-frow .lv3-tbl tr+tr{opacity:1;translate:none;scale:none;transform:none;transition:none;animation:none}.lv3-js .lv3-frow .lv3-bar::after{transform:none;transition:none}}

.lv3-fsticky{position:relative}
.lv3-steps{display:none}
.lv3-js .lv3-frow .lv3-copy>*{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .8s cubic-bezier(.16,1,.3,1)}
.lv3-js .lv3-frow.lv3-on .lv3-copy>*{opacity:1;transform:none}
.lv3-frow.lv3-on .lv3-copy>:nth-child(1){transition-delay:.12s}.lv3-frow.lv3-on .lv3-copy>:nth-child(2){transition-delay:.2s}.lv3-frow.lv3-on .lv3-copy>:nth-child(3){transition-delay:.28s}
.lv3-js .lv3-frow .lv3-copy[data-n]::before{opacity:0;transition:opacity .9s ease .1s}.lv3-js .lv3-frow.lv3-on .lv3-copy[data-n]::before{opacity:1}
@media(min-width:901px){
.lv3-features{height:400vh;padding:0}
.lv3-fsticky{position:sticky;top:84px;height:calc(100vh - 84px);overflow:hidden}
.lv3-fsticky .lv3-frow{position:absolute;inset:0 0 56px;padding-top:0;padding-bottom:0;opacity:0;visibility:hidden;transition:opacity .55s ease,visibility 0s linear .55s}
.lv3-fsticky .lv3-frow.lv3-on{opacity:1;visibility:visible;transition:opacity .55s ease}
.lv3-fsticky .lv3-frow+.lv3-frow{border-top:none}
.lv3-steps{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:5;display:flex;gap:6px;padding:6px;border-radius:100px;background:rgba(255,255,255,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line-2);box-shadow:0 14px 34px -18px rgba(30,52,160,.35)}
.lv3-step{position:relative;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 18px;border:none;border-radius:100px;background:transparent;color:var(--muted);font-family:inherit;font-size:.86rem;font-weight:700;letter-spacing:-.01em;cursor:pointer;white-space:nowrap;overflow:hidden;transition:background .35s,color .35s}
.lv3-step span{font-size:.74rem;font-weight:800;color:var(--muted-d);transition:color .35s}
.lv3-step:hover{color:var(--text)}
.lv3-step.lv3-cur{background:var(--ink);color:#fff}.lv3-step.lv3-cur span{color:var(--brand-2)}
.lv3-step i{position:absolute;left:18px;right:18px;bottom:6px;height:2px;border-radius:2px;background:transparent;overflow:hidden}
.lv3-step.lv3-cur i{background:rgba(255,255,255,.16)}
.lv3-step.lv3-cur i::after{content:"";position:absolute;inset:0;background:var(--brand-2);transform-origin:left;transform:scaleX(var(--f,0))}
}
@media(min-width:901px){.lv3-fsticky .lv3-frow{align-items:center;grid-template-rows:minmax(0,100%)}.lv3-fsticky .lv3-stage{max-height:100%;padding:24px 0}}
@media(min-width:901px) and (max-height:900px){.lv3-fsticky .lv3-split .lv3-phone{zoom:.84}.lv3-fsticky .lv3-monitor{zoom:.92}}
@media(min-width:901px) and (max-height:760px){.lv3-fsticky .lv3-split .lv3-phone{zoom:.68}.lv3-fsticky .lv3-monitor{zoom:.78}.lv3-copy[data-n]::before{font-size:7rem}.lv3-fsticky .lv3-frow .lv3-title{font-size:clamp(1.7rem,2.8vw,2.4rem)}}
@media(min-width:901px) and (max-height:600px){.lv3-fsticky .lv3-split .lv3-phone{zoom:.54}.lv3-fsticky .lv3-monitor{zoom:.64}.lv3-float{zoom:.85}}

.lv3-notices{max-width:860px;margin:56px auto 0;text-align:left;border-radius:var(--r);background:#fff;border:1px solid var(--line-2);box-shadow:0 24px 60px -36px rgba(30,52,160,.28);overflow:hidden}
.lv3-ntc{width:100%;display:flex;align-items:center;gap:18px;padding:20px 28px;border:none;border-bottom:1px solid var(--line);background:#fff;font-family:inherit;cursor:pointer;text-align:left;transition:background .3s}
.lv3-ntc:hover{background:#f6f8ff}
.lv3-ntc__tag{flex:none;min-width:48px;text-align:center;padding:4px 10px;border-radius:100px;font-size:.74rem;font-weight:800;background:var(--brand-soft);color:var(--brand-ink)}
.lv3-ntc__tag--red{background:#fff0f0;color:#d93a3f}
.lv3-ntc__tag--amber,.lv3-ntc__tag--orange,.lv3-ntc__tag--yellow{background:#fff6e5;color:#b26a00}
.lv3-ntc__tag--slate,.lv3-ntc__tag--gray{background:#f1f3f7;color:#5a6475}
.lv3-ntc__t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:1.02rem;font-weight:700;color:var(--text);letter-spacing:-.02em;transition:color .3s}
.lv3-ntc:hover .lv3-ntc__t{color:var(--brand-ink)}
.lv3-ntc__d{flex:none;font-size:.86rem;color:var(--muted);font-variant-numeric:tabular-nums}
.lv3-ntc__arw{flex:none;width:18px;height:18px;fill:none;stroke:var(--muted-d);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s,stroke .3s}
.lv3-ntc:hover .lv3-ntc__arw{stroke:var(--brand);transform:translateX(3px)}
.lv3-ntc-all{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;padding:18px;border:none;background:#fafbfd;font-family:inherit;font-size:.92rem;font-weight:800;color:var(--brand);cursor:pointer;transition:background .3s}
.lv3-ntc-all:hover{background:var(--brand-soft)}
.lv3-ntc-all svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:600px){.lv3-ntc{padding:16px 18px;gap:12px}.lv3-ntc__d{display:none}}

.lv3-cta-band{background:linear-gradient(135deg,#0b1030 0%,#121a4a 55%,#1a2a7a 100%)}
.lv3-cta-band::before{background:radial-gradient(700px 380px at 82% 10%,rgba(67,97,255,.45),transparent 62%),radial-gradient(560px 360px at 10% 95%,rgba(125,151,255,.22),transparent 60%)}
.lv3-cta-band::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.10) 1px,transparent 1.3px);background-size:22px 22px;-webkit-mask:radial-gradient(ellipse at center,#000 10%,transparent 70%);mask:radial-gradient(ellipse at center,#000 10%,transparent 70%);pointer-events:none}
.lv3-cta-band .lv3-wrap{z-index:1}
.lv3-cta-band h2{color:#fff}
.lv3-cta-band .lv3-btn.lv3-primary{background:#fff;color:var(--brand-ink);box-shadow:0 20px 44px -18px rgba(0,0,0,.5)}
.lv3-cta-band .lv3-btn.lv3-primary:hover{box-shadow:0 26px 54px -18px rgba(0,0,0,.6)}
.lv3-cta-band .lv3-btn.lv3-ghost{background:transparent;border-color:rgba(255,255,255,.4);color:#fff}
.lv3-cta-band .lv3-btn.lv3-ghost:hover{border-color:#fff;color:#fff;background:rgba(255,255,255,.08)}
.lv3-cta-band .lv3-tel{color:rgba(255,255,255,.8)}
.lv3-cta-band .lv3-tel b{color:#fff}

.lv3-footwrap>footer{margin-top:0!important}
.lv3-cta-band .lv3-btns{align-items:center;gap:16px}
.lv3-cta-main{position:relative;height:68px;padding:0 12px 0 38px;font-size:1.16rem;background:linear-gradient(135deg,#5a74ff,#3b55f5);box-shadow:0 0 0 1px rgba(255,255,255,.18) inset,0 22px 50px -14px rgba(67,97,255,.95),0 0 60px -10px rgba(125,151,255,.75)}
.lv3-cta-main .lv3-hero-btn__arw{width:48px;height:48px}
.lv3-cta-main::before{content:"";position:absolute;inset:-6px;border-radius:inherit;border:2px solid rgba(125,151,255,.55);animation:lv3pulse 2.4s cubic-bezier(.2,.7,.2,1) infinite;pointer-events:none}
.lv3-cta-main:hover{background:linear-gradient(135deg,#6a82ff,#4361ff)}
@keyframes lv3pulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.12,1.35)}}
.lv3-cta-band .lv3-btn.lv3-ghost{height:68px;padding:0 32px;display:inline-flex;align-items:center}
@media (prefers-reduced-motion:reduce){.lv3-cta-main::before{animation:none;opacity:0}}

.lv3-copy[data-n]::before{display:none}
.lv3-bar{align-self:stretch}
.lv3-root section.lv3-block{padding:112px 0}
.lv3-wrap{max-width:1280px}
.lv3-reasons,.lv3-quotes{margin-top:48px}
.lv3-notices{margin-top:44px}
.lv3-root h2.lv3-title{font-size:clamp(2.1rem,3.6vw,3.4rem);letter-spacing:-.045em}
.lv3-lead{font-size:clamp(1.06rem,1.4vw,1.3rem)}
.lv3-hero h1{font-size:clamp(2.6rem,5.4vw,5.4rem);letter-spacing:-.05em;line-height:1.08}
.lv3-hero p{font-size:clamp(1.08rem,1.6vw,1.45rem);margin-top:24px}
.lv3-hero__inner{max-width:760px}
.lv3-features .lv3-wrap{max-width:1480px}
.lv3-frow,.lv3-frow.lv3-rev{gap:clamp(40px,4.5vw,96px)}
.lv3-frow{grid-template-columns:4.4fr 7.6fr}.lv3-frow.lv3-rev{grid-template-columns:7.6fr 4.4fr}
.lv3-frow .lv3-title{font-size:clamp(2.4rem,4.4vw,4.6rem)!important;line-height:1.08;margin-top:22px!important}
.lv3-frow .lv3-lead{font-size:clamp(1.1rem,1.45vw,1.42rem);max-width:30ch;margin-top:22px;color:#3d4556}
.lv3-num{font-size:1.14rem}
.lv3-stage .lv3-monitor{width:min(100%,860px)}
.lv3-float{padding:14px 22px 14px 14px;min-width:230px}.lv3-float__tx b{font-size:1rem}.lv3-float__tx small{font-size:.8rem}.lv3-float__ic{width:42px;height:42px}
@media(min-width:901px){.lv3-features{height:340vh}}
@media(min-width:901px) and (min-height:980px){.lv3-fsticky .lv3-split .lv3-phone{zoom:1.16}}
@media(min-width:901px) and (min-height:1180px){.lv3-fsticky .lv3-split .lv3-phone{zoom:1.32}}
@media(max-width:900px){.lv3-root section.lv3-block{padding:80px 0}.lv3-frow,.lv3-frow.lv3-rev{grid-template-columns:1fr}}

.lv3-reasons,.lv3-quotes{gap:24px}
.lv3-reason{padding:40px;gap:24px}.lv3-reason .lv3-ic{width:60px;height:60px;border-radius:16px}.lv3-reason .lv3-ic svg{width:28px;height:28px}
.lv3-reason h3{font-size:clamp(1.2rem,1.5vw,1.45rem);margin-bottom:10px}.lv3-reason p{font-size:clamp(.98rem,1.1vw,1.08rem)}
.lv3-quote{padding:40px 42px}.lv3-quote .lv3-say{font-size:clamp(1.2rem,1.5vw,1.42rem)}.lv3-quote p{font-size:clamp(.98rem,1.1vw,1.08rem)}
.lv3-ntc{padding:22px 32px}.lv3-ntc__t{font-size:clamp(1.02rem,1.2vw,1.14rem)}
.lv3-cta h2{font-size:clamp(2.2rem,4.4vw,4rem)}

.lv3-hero h1{font-size:clamp(2.3rem,4.4vw,4.3rem);line-height:1.12}
.lv3-hero p{font-size:clamp(1.02rem,1.35vw,1.24rem);margin-top:20px}
.lv3-hero__inner{max-width:640px}
.lv3-root h2.lv3-title{font-size:clamp(1.85rem,3vw,2.8rem)}
.lv3-lead{font-size:clamp(1rem,1.2vw,1.14rem)}
.lv3-frow .lv3-title{font-size:clamp(2rem,3.3vw,3.4rem)!important;margin-top:18px!important}
.lv3-frow .lv3-lead{font-size:clamp(1rem,1.2vw,1.18rem);margin-top:18px}
.lv3-num{font-size:1.02rem}
.lv3-reason{padding:34px}.lv3-reason .lv3-ic{width:54px;height:54px}.lv3-reason .lv3-ic svg{width:25px;height:25px}
.lv3-reason h3{font-size:clamp(1.1rem,1.25vw,1.26rem)}.lv3-reason p{font-size:.97rem}
.lv3-quote{padding:34px 36px}.lv3-quote .lv3-say{font-size:clamp(1.08rem,1.25vw,1.24rem)}.lv3-quote p{font-size:.97rem}
.lv3-ntc{padding:19px 28px}.lv3-ntc__t{font-size:1.02rem}
.lv3-cta h2{font-size:clamp(2rem,3.5vw,3.2rem)}
.lv3-cta-main{height:62px;font-size:1.06rem;padding:0 10px 0 32px}.lv3-cta-main .lv3-hero-btn__arw{width:44px;height:44px}
.lv3-cta-band .lv3-btn.lv3-ghost{height:62px}
.lv3-float__tx b{font-size:.94rem}.lv3-float__tx small{font-size:.76rem}.lv3-float{padding:12px 20px 12px 12px;min-width:210px}.lv3-float__ic{width:38px;height:38px}
/* progress */
.lv3-progress{position:fixed;left:0;right:0;top:84px;height:3px;z-index:39;pointer-events:none}
.lv3-progress i{display:block;height:100%;background:linear-gradient(90deg,var(--brand),var(--brand-2));transform-origin:left;transform:scaleX(0);box-shadow:0 0 12px rgba(67,97,255,.6)}
/* hero load */
.lv3-ln{display:block;overflow:hidden;padding-bottom:.06em}
.lv3-ln>span{display:inline-block;animation:lv3rise 1s cubic-bezier(.16,1,.3,1) both}
.lv3-ln:nth-child(1)>span{animation-delay:.15s}.lv3-ln:nth-child(2)>span{animation-delay:.3s}
.lv3-hero__inner>.lv3-eyebrow{animation:lv3fade .8s ease both}
.lv3-hero__inner>p{animation:lv3fadeup .9s cubic-bezier(.16,1,.3,1) .55s both}
.lv3-hero__inner>.lv3-hero__cta{animation:lv3fadeup .9s cubic-bezier(.16,1,.3,1) .75s both}
@keyframes lv3rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes lv3fade{from{opacity:0}to{opacity:1}}
@keyframes lv3fadeup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
/* magnetic buttons */
.lv3-hero-btn,.lv3-btn{translate:var(--bx,0px) var(--by,0px);transition:transform .3s cubic-bezier(.2,.8,.2,1),translate .35s cubic-bezier(.2,.8,.2,1),box-shadow .3s,background .3s,border-color .3s,color .3s}
/* blur-in reveal */
.lv3-js .lv3-reveal{filter:blur(6px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1),filter .8s ease}
.lv3-js .lv3-reveal.lv3-in{filter:none}
.lv3-d1{transition-delay:.07s}.lv3-d2{transition-delay:.14s}
/* card spotlight */
.lv3-reason{position:relative;overflow:hidden}
.lv3-reason::after,.lv3-quote::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(360px circle at var(--mx,50%) var(--my,50%),rgba(67,97,255,.12),transparent 60%)}
.lv3-reason:hover::after,.lv3-quote:hover::after{opacity:1}
.lv3-reason>*,.lv3-quote>*{position:relative;z-index:1}
.lv3-quote .lv3-stars svg{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.lv3-quote:hover .lv3-stars svg{transform:scale(1.18) rotate(-8deg)}
.lv3-quote:hover .lv3-stars svg:nth-child(2){transition-delay:.04s}.lv3-quote:hover .lv3-stars svg:nth-child(3){transition-delay:.08s}.lv3-quote:hover .lv3-stars svg:nth-child(4){transition-delay:.12s}.lv3-quote:hover .lv3-stars svg:nth-child(5){transition-delay:.16s}
.lv3-ntc{position:relative}
.lv3-ntc::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .35s;background:radial-gradient(280px circle at var(--mx,50%) var(--my,50%),rgba(67,97,255,.10),transparent 65%)}
.lv3-ntc:hover::before{opacity:1}
.lv3-ntc>*{position:relative}
/* notice stagger */
.lv3-js .lv3-notices .lv3-ntc{opacity:0;transform:translateX(-18px);transition:opacity .5s ease,transform .6s cubic-bezier(.16,1,.3,1),background .3s}
.lv3-js .lv3-notices.lv3-in .lv3-ntc{opacity:1;transform:none}
.lv3-notices.lv3-in .lv3-ntc:nth-child(1){transition-delay:.25s,.25s,0s}.lv3-notices.lv3-in .lv3-ntc:nth-child(2){transition-delay:.33s,.33s,0s}.lv3-notices.lv3-in .lv3-ntc:nth-child(3){transition-delay:.41s,.41s,0s}.lv3-notices.lv3-in .lv3-ntc:nth-child(4){transition-delay:.49s,.49s,0s}.lv3-notices.lv3-in .lv3-ntc:nth-child(5){transition-delay:.57s,.57s,0s}
@media (prefers-reduced-motion:reduce){.lv3-ln>span,.lv3-hero__inner>*{animation:none}.lv3-js .lv3-reveal{filter:none}.lv3-js .lv3-notices .lv3-ntc{opacity:1;transform:none}}

.lv3-root .lv3-reason.lv3-reveal,.lv3-root .lv3-quote.lv3-reveal{transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),transform .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),filter .8s ease var(--dl,0s),translate .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s cubic-bezier(.2,.8,.2,1),border-color .45s,background-color .45s}

/* ── Simple pass: no white video treatment, no glow/blur ── */
.lv3-hero__scrim{display:none}
.lv3-hero__video video{filter:none}
.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero__inner .lv3-eyebrow,.lv3-hero__note{text-shadow:none}
.lv3-hero h1{font-size:clamp(2.5rem,4.9vw,4.8rem);line-height:1.1}
.lv3-hero p{font-size:clamp(1.06rem,1.5vw,1.34rem);margin-top:22px}
.lv3-hero__inner{max-width:700px}
.lv3-root h2.lv3-title{font-size:clamp(2rem,3.3vw,3.1rem)}
.lv3-lead{font-size:clamp(1.04rem,1.3vw,1.22rem)}
.lv3-frow .lv3-title{font-size:clamp(2.2rem,3.8vw,3.9rem)!important;margin-top:20px!important}
.lv3-frow .lv3-lead{font-size:clamp(1.05rem,1.32vw,1.3rem);margin-top:20px}
.lv3-num{font-size:1.08rem}
.lv3-reason{padding:38px}.lv3-reason .lv3-ic{width:56px;height:56px}.lv3-reason .lv3-ic svg{width:26px;height:26px}
.lv3-reason h3{font-size:clamp(1.15rem,1.4vw,1.36rem)}.lv3-reason p{font-size:1.02rem}
.lv3-quote{padding:38px 40px}.lv3-quote .lv3-say{font-size:clamp(1.14rem,1.4vw,1.34rem)}.lv3-quote p{font-size:1.02rem}
.lv3-ntc{padding:21px 30px}.lv3-ntc__t{font-size:1.08rem}
.lv3-cta h2{font-size:clamp(2.1rem,3.9vw,3.6rem)}
.lv3-float__tx b{font-size:.98rem}.lv3-float__tx small{font-size:.78rem}
.lv3-js .lv3-reveal,.lv3-js .lv3-reveal.lv3-in{filter:none!important}
.lv3-reason::after,.lv3-quote::after,.lv3-ntc::before{display:none}
.lv3-cta-main::before{display:none;animation:none}
.lv3-stage::before,.lv3-stage::after{display:none}
.lv3-geo{border-color:var(--line-2)}
.lv3-geo::before{background:none;border-color:var(--line-2)}
.lv3-geo::after{box-shadow:none}
.lv3-features{background:#f6f7fb}
.lv3-sec-tint{background:#f6f7fb}.lv3-sec-tint::before{display:none}
.lv3-sec-ink::before,.lv3-cta-band::before,.lv3-cta-band::after{display:none}
.lv3-cta-band{background:#0d1330}
.lv3-progress i{box-shadow:none;background:var(--brand)}
.lv3-hero-btn{box-shadow:none}.lv3-hero-btn:hover{box-shadow:none;background:var(--brand-ink)}
.lv3-cta-main{background:var(--brand);box-shadow:none}.lv3-cta-main:hover{background:#5873ff}
.lv3-btn.lv3-primary,.lv3-btn.lv3-primary:hover{box-shadow:none}
.lv3-float{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;border:1px solid var(--line-2);box-shadow:0 10px 24px -14px rgba(8,11,22,.22)}
.lv3-float__ic{box-shadow:none}
.lv3-stage .lv3-phone{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 30px 60px -30px rgba(8,11,22,.35)}
.lv3-stage .lv3-monitor__display{box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 30px 60px -30px rgba(8,11,22,.32)}
.lv3-reason,.lv3-quote{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;border:1px solid var(--line-2);box-shadow:none}
.lv3-root .lv3-reason:hover,.lv3-root .lv3-quote:hover{background-color:#fff;border-color:#cfd7ea;box-shadow:0 18px 36px -24px rgba(8,11,22,.28)}
.lv3-notices{box-shadow:none}
.lv3-steps{backdrop-filter:none;-webkit-backdrop-filter:none;background:#fff;box-shadow:0 6px 16px -10px rgba(8,11,22,.2)}
.lv3-rcs-card{box-shadow:none}

/* 글자 하나씩 등장 */
.lv3-ch{display:inline-block;opacity:0;transform:translateY(.45em);transition:opacity .45s ease,transform .6s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--ci) * 45ms + .05s)}
.lv3-js .lv3-reveal.lv3-chars{opacity:1;transform:none}
.lv3-reveal.lv3-in .lv3-ch{opacity:1;transform:none}
.lv3-js .lv3-frow .lv3-copy>.lv3-chars{opacity:1;transform:none}
.lv3-frow.lv3-on .lv3-ch{opacity:1;transform:none;transition-delay:calc(var(--ci) * 50ms + .2s)}
.lv3-frow:not(.lv3-on) .lv3-ch{transition-delay:0s}
.lv3-ln>span.lv3-ch{animation:lv3ch .7s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(var(--ci) * 55ms + .15s);transition:none}
@keyframes lv3ch{from{opacity:0;transform:translateY(.5em)}to{opacity:1;transform:none}}
.lv3-ln{overflow:visible}
.lv3-hero__inner>p{animation-delay:1.05s}.lv3-hero__inner>.lv3-hero__cta{animation-delay:1.2s}
@media (prefers-reduced-motion:reduce){.lv3-ch,.lv3-ln>span.lv3-ch{opacity:1;transform:none;transition:none;animation:none}}

/* ── polish pass ── */
.lv3-num::before{display:none}
.lv3-num{gap:0}
.lv3-tag{padding:5px 12px;font-size:.74rem;letter-spacing:.1em;color:var(--brand-ink);background:var(--brand-soft);border-color:transparent}
.lv3-step{padding:0 20px}.lv3-step i{left:20px;right:20px}
.lv3-dev{display:inline-flex;width:auto;max-width:100%}
.lv3-stage .lv3-monitor{width:clamp(440px,38vw,740px);max-width:100%}
.lv3-float{left:-64px;bottom:16%}
.lv3-rev .lv3-float{left:auto;right:-64px}
.lv3-dev .lv3-phone~.lv3-float{bottom:22%;left:-96px}
.lv3-rev .lv3-dev .lv3-phone~.lv3-float{left:auto;right:-110px}
@media(min-width:901px) and (min-height:980px){.lv3-fsticky .lv3-split .lv3-phone{zoom:1.06}}
@media(min-width:901px) and (min-height:1180px){.lv3-fsticky .lv3-split .lv3-phone{zoom:1.12}}
@media(max-width:900px){.lv3-float,.lv3-rev .lv3-float,.lv3-dev .lv3-phone~.lv3-float,.lv3-rev .lv3-dev .lv3-phone~.lv3-float{left:50%;right:auto;bottom:-18px;margin-left:-105px}}
/* refined phone */
.lv3-split .lv3-phone{width:300px;height:626px;border-radius:56px;padding:4px;background:linear-gradient(150deg,#e6e9ef 0%,#9aa1ad 22%,#3a3f49 48%,#1d2027 62%,#8d94a0 86%,#dfe3ea 100%);box-shadow:0 0 0 1px rgba(8,11,22,.25),0 40px 70px -34px rgba(8,11,22,.45),0 12px 24px -16px rgba(8,11,22,.25)}
.lv3-split .lv3-phone .lv3-phone__screen{border-radius:52px;border:9px solid #07080b;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.lv3-split .lv3-phone .lv3-phone__screen::after{content:"";position:absolute;inset:0;border-radius:43px;pointer-events:none;z-index:7;background:linear-gradient(118deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 32%)}
.lv3-split .lv3-phone .lv3-island{top:11px;width:96px;height:28px;border-radius:16px;background:#000}
.lv3-split .lv3-phone .lv3-island::after{content:"";position:absolute;right:12px;top:9px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#2a3550,#05060a 70%)}
.lv3-split .lv3-phone .lv3-statusbar{padding:15px 26px 6px;font-size:.76rem}
.lv3-split .lv3-phone::before,.lv3-split .lv3-phone::after{width:3px;border-radius:2px;background:linear-gradient(90deg,#6c7380,#c9ced6)}
.lv3-split .lv3-phone::before{right:auto;left:-3px;top:118px;height:30px;box-shadow:0 52px 0 0 #9aa1ad,0 104px 0 0 #9aa1ad}
.lv3-split .lv3-phone::after{right:-3px;top:170px;height:84px}
.lv3-split .lv3-phone .lv3-msg-header{padding:8px 18px 12px}
.lv3-split .lv3-phone .lv3-thread{padding:16px}
.lv3-split .lv3-phone .lv3-bubble{font-size:.86rem;padding:9px 13px}

.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero__inner .lv3-eyebrow,.lv3-hero p{color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.35),0 1px 2px rgba(0,0,0,.25)}
.lv3-hero__inner .lv3-eyebrow::before{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}

.lv3-hero{align-items:flex-start;padding-left:clamp(40px,8vw,160px);padding-right:clamp(40px,6vw,104px)}
@media(max-width:960px){.lv3-hero{align-items:flex-start;padding:0 clamp(24px,5vw,48px)}}
@media(max-width:700px){.lv3-hero{align-items:center;padding:0 24px 120px}}

.lv3-hero{align-items:stretch}
.lv3-hero__inner{max-width:1400px;width:100%;margin-left:auto;margin-right:auto;display:flex;flex-direction:column}
.lv3-hero__inner h1{display:flex;flex-direction:column}
.lv3-hero__inner h1 .lv3-ln:nth-child(1){align-self:flex-start}
.lv3-hero__inner h1 .lv3-ln:nth-child(2){align-self:flex-end;text-align:right}
.lv3-hero__inner>p{align-self:flex-end;text-align:right}
.lv3-hero__inner>.lv3-hero__cta{align-self:flex-end;justify-content:flex-end}
.lv3-hero__inner>.lv3-eyebrow{align-self:flex-start}
@media(max-width:700px){.lv3-hero__inner h1 .lv3-ln:nth-child(n),.lv3-hero__inner>p,.lv3-hero__inner>.lv3-hero__cta,.lv3-hero__inner>.lv3-eyebrow{align-self:center;text-align:center;justify-content:center}}

.lv3-hero__inner h1{flex-direction:row;justify-content:space-between;align-items:baseline;gap:24px;flex-wrap:wrap;font-size:clamp(2.1rem,4.1vw,4.1rem)}
.lv3-hero__inner h1 .lv3-ln:nth-child(n){align-self:auto}
.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero p{color:var(--ink);text-shadow:none}
.lv3-hero p{font-size:clamp(1rem,1.35vw,1.22rem)}
@media(max-width:700px){.lv3-hero__inner h1{flex-direction:column;align-items:center;gap:0}}

.lv3-hero__inner{align-items:flex-end;text-align:right}
.lv3-hero__inner h1{flex-direction:column;align-items:flex-end;gap:0}
.lv3-hero__inner h1 .lv3-ln:nth-child(n){align-self:flex-end;text-align:right}
@media(max-width:700px){.lv3-hero__inner{align-items:center;text-align:center}.lv3-hero__inner h1{align-items:center}.lv3-hero__inner h1 .lv3-ln:nth-child(n){align-self:center;text-align:center}}

/* features: white bg, device left / text right, tighter gap */
.lv3-features{background:#fff}
.lv3-frow,.lv3-frow.lv3-rev{grid-template-columns:auto minmax(0,460px);justify-content:center;gap:clamp(36px,3.6vw,64px)}
.lv3-frow .lv3-copy,.lv3-frow.lv3-rev .lv3-copy{order:2;text-align:left}
.lv3-frow .lv3-stage{order:1}
.lv3-js .lv3-frow .lv3-dev,.lv3-js .lv3-frow.lv3-rev .lv3-dev{translate:-60px 0}
.lv3-js .lv3-frow.lv3-on .lv3-dev{translate:0 0}
.lv3-float,.lv3-rev .lv3-float{left:-56px;right:auto}
.lv3-dev .lv3-phone~.lv3-float,.lv3-rev .lv3-dev .lv3-phone~.lv3-float{left:-104px;right:auto}
.lv3-rev .lv3-geo::before{transform:rotate(16deg)}.lv3-rev .lv3-geo::after{left:auto;right:13%}
@media(max-width:900px){.lv3-frow,.lv3-frow.lv3-rev{grid-template-columns:1fr}.lv3-frow .lv3-copy,.lv3-frow.lv3-rev .lv3-copy{order:0;text-align:center}}
/* monitor: thicker bezel + rim + chin */
.lv3-stage .lv3-monitor__display{padding:16px 16px 26px;border-radius:22px;background:#111318;box-shadow:0 0 0 2px #2a2e36,0 0 0 4px #c9ced6,0 30px 60px -30px rgba(8,11,22,.35)}
.lv3-stage .lv3-monitor__display::before{top:6px;width:6px;height:6px;background:#2c313b}
.lv3-stage .lv3-monitor__display::after{content:"";position:absolute;left:50%;bottom:9px;transform:translateX(-50%);width:44px;height:4px;border-radius:4px;background:#2c313b}
.lv3-stage .lv3-shot,.lv3-stage .lv3-monitor .lv3-dash{border-radius:6px}
.lv3-stage .lv3-monitor__stand{width:84px;height:44px;margin-top:4px;background:linear-gradient(90deg,#9aa1ad,#e3e6eb 50%,#9aa1ad);clip-path:polygon(30% 0,70% 0,82% 100%,18% 100%)}
.lv3-stage .lv3-monitor__base{width:220px;height:10px;border-radius:3px 3px 8px 8px;background:linear-gradient(#e3e6eb,#a7adb8);box-shadow:0 10px 18px -10px rgba(8,11,22,.35)}

.lv3-frow .lv3-copy{align-self:center;transform:translateY(-12%)}
.lv3-js .lv3-frow .lv3-copy>*{transform:translateY(22px)}
.lv3-js .lv3-frow.lv3-on .lv3-copy>*{transform:none}
@media(max-width:900px){.lv3-frow .lv3-copy{transform:none}}

.lv3-frow .lv3-copy{transform:translateY(-24%)}
.lv3-frow .lv3-title{font-size:clamp(1.9rem,3.2vw,3.3rem)!important;margin-top:16px!important}
.lv3-frow .lv3-lead{font-size:clamp(.98rem,1.18vw,1.16rem);margin-top:16px}
@media(max-width:900px){.lv3-frow .lv3-copy{transform:none}}

/* ── Toss-style feature section ── */
.lv3-tf{background:#fff}
.lv3-tf .lv3-fsticky{position:sticky;top:84px;height:calc(100vh - 84px);overflow:hidden}
.lv3-tf__wrap{position:absolute;inset:0;max-width:1320px;margin:0 auto;padding:0 clamp(24px,4vw,56px);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center;gap:clamp(24px,3vw,48px)}
.lv3-tf__copy{max-width:520px}
.lv3-tf__title{font-size:clamp(2.1rem,3.4vw,3.4rem);font-weight:800;letter-spacing:-.045em;line-height:1.24;color:var(--text);margin:0 0 clamp(28px,4.5vh,48px)}
.lv3-tf__title .lv3-ln{display:block}
.lv3-js .lv3-tf__title.lv3-reveal{opacity:1;transform:none}
.lv3-tf__list{border-bottom:1px solid var(--line-2)}
.lv3-tf__item{position:relative;border-top:1px solid var(--line-2);padding:clamp(16px,2.4vh,24px) 0;cursor:pointer}
.lv3-tf__item::before{content:"";position:absolute;left:0;right:0;top:-1px;height:2px;background:var(--ink);transform-origin:left;transform:scaleX(0)}
.lv3-tf__item.lv3-cur::before{transform:scaleX(var(--f,0))}
.lv3-tf__head{font-size:clamp(1.15rem,1.55vw,1.5rem);font-weight:700;letter-spacing:-.03em;color:#c5cad3;transition:color .35s}
.lv3-tf__item:hover .lv3-tf__head{color:#8d95a4}
.lv3-tf__item.lv3-cur .lv3-tf__head{color:var(--text);font-weight:800}
.lv3-tf__body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s cubic-bezier(.2,.8,.2,1)}
.lv3-tf__body>div{overflow:hidden}
.lv3-tf__item.lv3-cur .lv3-tf__body{grid-template-rows:1fr}
.lv3-tf__body p{margin:12px 0 0;color:var(--body);font-size:clamp(.98rem,1.1vw,1.08rem);font-weight:500;line-height:1.7;max-width:36ch;opacity:0;transform:translateY(8px);transition:opacity .4s ease .1s,transform .5s cubic-bezier(.2,.8,.2,1) .1s}
.lv3-tf__item.lv3-cur .lv3-tf__body p{opacity:1;transform:none}
.lv3-tf__cta{white-space:nowrap;margin:18px 0 2px;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 6px 0 18px;border:none;border-radius:100px;background:#f1f3f6;color:var(--text);font-family:inherit;font-size:.92rem;font-weight:700;cursor:pointer;transition:background .25s}
.lv3-tf__cta:hover{background:#e6e9ee}
.lv3-tf__cta .lv3-tf__arw{flex:none;width:32px;height:32px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;transition:transform .25s}
.lv3-tf__cta:hover .lv3-tf__arw{transform:translateX(2px)}
.lv3-tf__cta svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3-tf__visual{position:relative;height:100%;min-width:0}
.lv3-tf__visual::after{content:"";position:absolute;left:8%;right:4%;bottom:6%;height:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(40,52,90,.10),transparent);pointer-events:none;z-index:0}
.lv3-tf .lv3-fsticky .lv3-frow{position:absolute;inset:0;padding:0;display:flex;align-items:center;justify-content:center;border:none}
.lv3-tf .lv3-stage{padding:0;width:100%;height:100%;max-height:none;z-index:1}
.lv3-tf .lv3-dev{transform:perspective(1800px) rotateX(calc(var(--tx,0deg) + var(--rx,0deg))) rotateY(calc(var(--ty,0deg) + var(--ry,0deg))) rotateZ(var(--tz,0deg));transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.lv3-tf__panel--pc{--tx:8deg;--ty:-16deg;--tz:2deg}
.lv3-tf__panel--phone{--tx:10deg;--ty:-12deg;--tz:9deg}
.lv3-js .lv3-tf .lv3-frow .lv3-dev,.lv3-js .lv3-tf .lv3-frow.lv3-rev .lv3-dev{translate:0 60px;scale:.95}
.lv3-js .lv3-tf .lv3-frow.lv3-on .lv3-dev{translate:0 0;scale:1}
.lv3-tf .lv3-monitor{width:clamp(420px,40vw,720px)}
.lv3-tf .lv3-float{border-radius:22px;padding:16px 24px 16px 16px;box-shadow:0 24px 48px -24px rgba(20,30,60,.28),0 4px 12px -6px rgba(20,30,60,.12)}
.lv3-tf .lv3-float,.lv3-tf .lv3-rev .lv3-float{left:-48px;bottom:12%}
.lv3-tf .lv3-dev .lv3-phone~.lv3-float{left:-120px;bottom:20%}
.lv3-tf .lv3-split .lv3-phone,.lv3-tf .lv3-phone{width:300px;height:626px;border-radius:56px;padding:4px;background:linear-gradient(150deg,#eef0f4 0%,#aab1bd 20%,#4a505b 46%,#23262d 60%,#a3aab6 86%,#e9ecf1 100%);box-shadow:0 0 0 1px rgba(8,11,22,.22),0 50px 80px -40px rgba(20,30,60,.45)}
.lv3-tf .lv3-phone .lv3-phone__screen{border-radius:52px;border:9px solid #07080b}
.lv3-tf .lv3-phone .lv3-island{top:11px;width:96px;height:28px;border-radius:16px;background:#000}
.lv3-tf .lv3-phone .lv3-statusbar{padding:15px 26px 6px}
@media(max-height:860px){.lv3-tf .lv3-phone{zoom:.82}.lv3-tf .lv3-monitor{zoom:.88}}
@media(max-height:700px){.lv3-tf .lv3-phone{zoom:.68}.lv3-tf .lv3-monitor{zoom:.76}}
/* left tick indicator */
.lv3-ticks{position:fixed;left:22px;top:50%;transform:translateY(-50%);z-index:30;display:flex;flex-direction:column;gap:9px;pointer-events:none}
.lv3-ticks i{display:block;width:12px;height:1.5px;background:#d3d7de;transition:width .3s,background .3s}
.lv3-ticks i.on{width:18px;background:var(--ink)}
@media(max-width:900px){
.lv3-ticks{display:none}
.lv3-tf__wrap{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);align-items:start;padding-top:24px;gap:8px}
.lv3-tf__visual{order:-1;height:38vh;min-height:220px}
.lv3-tf__title{font-size:1.6rem;margin-bottom:14px}
.lv3-tf__item{padding:12px 0}.lv3-tf__head{font-size:1.05rem}
.lv3-tf .lv3-phone{zoom:.42}.lv3-tf .lv3-monitor{zoom:.5}.lv3-tf .lv3-float{display:none}
}

.lv3-tf{height:340vh;padding:0}
.lv3-tf .lv3-fsticky .lv3-frow{opacity:0;visibility:hidden;transition:opacity .55s ease,visibility 0s linear .55s}
.lv3-tf .lv3-fsticky .lv3-frow.lv3-on{opacity:1;visibility:visible;transition:opacity .55s ease}

.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero p{color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.35),0 1px 2px rgba(0,0,0,.25)}

.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero p{color:var(--ink);text-shadow:none}

/* upright devices + contact shadow */
.lv3-tf__panel--pc,.lv3-tf__panel--phone{--tx:0deg;--ty:0deg;--tz:0deg}
.lv3-tf .lv3-dev{transform:none!important}
.lv3-tf__visual::after{display:none}
.lv3-tf .lv3-dev::after{content:"";position:absolute;left:12%;right:12%;bottom:-26px;height:34px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,28,50,.22),rgba(20,28,50,.08) 60%,transparent);z-index:-1;pointer-events:none}
.lv3-tf .lv3-dev:has(.lv3-phone)::after{left:18%;right:18%;bottom:-22px}

.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero p{color:var(--ink);text-shadow:0 0 18px rgba(255,255,255,.9),0 0 4px rgba(255,255,255,.85),0 1px 2px rgba(255,255,255,.9)}

.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero p{text-shadow:none}

.lv3-stage .lv3-monitor__display{box-shadow:0 0 0 1px #2a2e36,0 0 0 2px #c9ced6,0 30px 60px -30px rgba(8,11,22,.35)}

.lv3-progress{display:none}
.lv3-tf__body p{max-width:none;word-break:keep-all}
.lv3-root p,.lv3-root h2,.lv3-root h3{word-break:keep-all}
/* unified CTA: brand blue + white arrow circle */
.lv3-tf__cta{background:var(--brand);color:#fff}
.lv3-tf__cta:hover{background:var(--brand-ink)}
.lv3-tf__cta .lv3-tf__arw{background:#fff;color:var(--brand)}
.lv3-cta-main,.lv3-hero-btn{background:var(--brand)}
.lv3-cta-main:hover,.lv3-hero-btn:hover{background:var(--brand-ink)}
.lv3-hero-btn__arw{background:#fff;color:var(--brand)}

.lv3-tf .lv3-float,.lv3-tf .lv3-rev .lv3-float,.lv3-tf .lv3-dev .lv3-phone~.lv3-float{left:auto;right:-48px;bottom:12%}
.lv3-tf .lv3-dev .lv3-phone~.lv3-float{right:-120px;bottom:20%}
@media(max-width:900px){.lv3-tf .lv3-float{right:-12px}}

/* ── refined feature section: tinted canvas behind devices ── */
.lv3-ticks{display:none}
.lv3-tf{--tint:#eef2ff}
.lv3-tf[data-active="1"]{--tint:#e9f3ff}
.lv3-tf[data-active="2"]{--tint:#f0efff}
.lv3-tf[data-active="3"]{--tint:#ebf5f3}
.lv3-tf__wrap{max-width:1400px;grid-template-columns:minmax(0,4.6fr) minmax(0,7.4fr);gap:clamp(32px,4.5vw,80px)}
.lv3-tf__visual{height:min(78%,760px);align-self:center}
.lv3-tf__visual::before{content:"";position:absolute;inset:0;border-radius:40px;background:var(--tint);transition:background-color .7s ease;z-index:0}
.lv3-tf__visual::after{display:none}
.lv3-tf .lv3-stage{z-index:1}
.lv3-tf .lv3-monitor{width:min(80%,700px);max-width:none}
.lv3-tf .lv3-dev{width:100%;justify-content:center}
.lv3-tf .lv3-dev::after{left:22%;right:22%;bottom:-18px;height:28px;background:radial-gradient(closest-side,rgba(20,28,50,.18),transparent)}
.lv3-tf .lv3-float,.lv3-tf .lv3-rev .lv3-float{right:6%;left:auto;bottom:8%}
.lv3-tf .lv3-dev .lv3-phone~.lv3-float{right:10%;bottom:16%}
.lv3-tf .lv3-dev:has(.lv3-phone){width:100%}
.lv3-tf__title{font-size:clamp(2rem,3.1vw,3.1rem);margin-bottom:clamp(28px,4vh,44px)}
.lv3-tf__item{padding:clamp(18px,2.6vh,26px) 0}
.lv3-tf__head{font-size:clamp(1.15rem,1.45vw,1.42rem)}
@media(max-height:860px){.lv3-tf .lv3-monitor{zoom:1;width:min(78%,600px)}}
@media(max-width:900px){.lv3-tf__visual{height:38vh}.lv3-tf__visual::before{border-radius:24px}.lv3-tf .lv3-monitor{width:86%;zoom:1}}

/* short-viewport fit for Toss-style features */
.lv3-tf__wrap{padding-top:clamp(16px,3vh,40px);padding-bottom:clamp(16px,3vh,40px)}
@media(min-width:901px) and (max-height:760px){
.lv3-tf__title{font-size:clamp(1.7rem,2.6vw,2.3rem);margin-bottom:18px}
.lv3-tf__item{padding:13px 0}.lv3-tf__head{font-size:1.12rem}
.lv3-tf__body p{margin-top:8px;font-size:.95rem;line-height:1.6}
.lv3-tf__cta{height:38px;margin-top:12px;font-size:.86rem}.lv3-tf__cta .lv3-tf__arw{width:28px;height:28px}
.lv3-tf__visual{height:88%}
.lv3-tf .lv3-phone{zoom:.6}.lv3-tf .lv3-monitor{width:min(78%,520px)}
}
@media(min-width:901px) and (max-height:620px){
.lv3-tf__title{font-size:1.55rem;margin-bottom:12px}
.lv3-tf__item{padding:9px 0}.lv3-tf__head{font-size:1rem}
.lv3-tf__body p{font-size:.88rem;margin-top:6px}
.lv3-tf__cta{height:34px;margin-top:8px}.lv3-tf__cta .lv3-tf__arw{width:24px;height:24px}
.lv3-tf .lv3-phone{zoom:.5}.lv3-tf .lv3-monitor{width:min(72%,440px)}
.lv3-tf .lv3-float{zoom:.85}
}

.lv3-tf__visual::before{display:none}

.lv3-tf__cta{background:#f1f3f6;color:var(--text)}
.lv3-tf__cta:hover{background:#e6e9ee}
.lv3-tf__cta .lv3-tf__arw{background:var(--ink);color:#fff}

/* why: pain-point cards */
.lv3-why{background:#f4f5f8}
.lv3-why .lv3-hl{color:var(--brand)}
.lv3-pains{display:flex;flex-wrap:wrap;justify-content:center;gap:24px;margin:56px auto 0;max-width:1200px;text-align:left}
.lv3-pain{flex:0 1 calc((100% - 48px)/3);min-width:300px;display:flex;gap:22px;align-items:flex-start;padding:30px 28px;background:#fff;border-radius:22px;box-shadow:0 10px 30px -22px rgba(20,30,60,.25);transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),transform .8s cubic-bezier(.2,.7,.2,1) var(--dl,0s),translate .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.lv3-pain:hover{translate:0 -6px;box-shadow:0 24px 44px -26px rgba(20,30,60,.32)}
.lv3-pain__who{flex:none;width:92px;display:flex;flex-direction:column;align-items:center;gap:10px}
.lv3-pain__av{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;color:var(--ink)}
.lv3-pain__av svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.lv3-pain__who small{font-size:.8rem;font-weight:600;color:var(--muted);text-align:center;word-break:keep-all;line-height:1.35}
.lv3-pain__tx{flex:1;min-width:0}
.lv3-pain__tag{display:inline-block;padding:6px 13px;border-radius:100px;background:#2b2f38;color:#fff;font-size:.82rem;font-weight:700;letter-spacing:-.01em}
.lv3-pain__tx p{margin-top:14px;font-size:1rem;line-height:1.65;color:var(--text);font-weight:500;word-break:keep-all}
.lv3-pain__tx em{font-style:normal;color:var(--brand);font-weight:600}
@media(max-width:1000px){.lv3-pain{flex-basis:calc((100% - 24px)/2)}}
@media(max-width:680px){.lv3-pain{flex-basis:100%;min-width:0;padding:24px 20px;gap:16px}.lv3-pain__who{width:72px}.lv3-pain__av{width:60px;height:60px}}

/* hero video shrinks into rounded card on scroll */
.lv3-hero{--hs:0;background:#fff}
.lv3-hero__video{clip-path:inset(calc(var(--hs) * 7%) calc(var(--hs) * clamp(20px,9vw,200px)) calc(var(--hs) * 7%) round calc(var(--hs) * 32px));will-change:clip-path}
.lv3-hero__video video{transform:scale(calc(1 + var(--hs) * .04))}
.lv3-hero__inner{translate:0 calc(var(--hs) * -24px)}
.lv3-hero__scroll{opacity:calc(1 - var(--hs) * 2)}
@media(max-width:700px){.lv3-hero__video{clip-path:inset(calc(var(--hs) * 5%) calc(var(--hs) * 16px) round calc(var(--hs) * 22px))}}


.lv3-why .lv3-title{line-height:1.3}

/* features: responsive (tablet / mobile) */
@media(max-width:900px){
.lv3-tf__wrap{grid-template-columns:1fr!important;grid-template-rows:auto auto;align-content:center;align-items:start;gap:12px;padding:16px 20px}
.lv3-tf__visual{order:-1;height:clamp(200px,34vh,320px)!important;width:100%}
.lv3-tf__copy{max-width:none}
.lv3-tf__title{font-size:clamp(1.45rem,5.6vw,1.9rem)!important;margin-bottom:12px!important}
.lv3-tf__item{padding:11px 0!important}.lv3-tf__head{font-size:1.02rem!important}
.lv3-tf__body p{font-size:.92rem!important;margin-top:6px!important;line-height:1.55}
.lv3-tf__cta{height:36px;margin-top:10px;font-size:.84rem}.lv3-tf__cta .lv3-tf__arw{width:26px;height:26px}
.lv3-tf .lv3-monitor{zoom:1!important;width:min(78vw,420px)!important}
.lv3-tf .lv3-monitor__display{padding:6px 6px 12px!important;border-radius:12px!important}
.lv3-tf .lv3-monitor__display::before{top:2px;width:4px;height:4px}
.lv3-tf .lv3-monitor__display::after{bottom:4px;width:24px;height:3px}
.lv3-tf .lv3-monitor__stand{width:48px!important;height:24px!important}
.lv3-tf .lv3-monitor__base{width:120px!important;height:6px!important}
.lv3-tf .lv3-phone{zoom:.4!important}
.lv3-tf .lv3-float{display:none!important}
.lv3-tf .lv3-dev::after{bottom:-12px;height:18px}
}
@media(max-width:900px) and (max-height:700px){.lv3-tf__visual{height:26vh!important;min-height:160px}.lv3-tf .lv3-monitor{width:min(64vw,340px)!important}.lv3-tf .lv3-phone{zoom:.32!important}.lv3-tf__body p br{display:none}}

/* why: scroll-driven card carousel */
.lv3-whyx{position:relative;background:#fff;height:calc(100vh - 84px + 4 * 55vh);text-align:center}
.lv3-why__sticky{position:sticky;top:84px;height:calc(100vh - 84px);display:flex;flex-direction:column;justify-content:center;gap:clamp(28px,5vh,52px);overflow:hidden;padding:24px 0}
.lv3-whyx .lv3-title{line-height:1.3}
.lv3-whyx .lv3-pains{position:relative;display:block;margin:0;max-width:none;height:clamp(260px,40vh,360px)}
.lv3-whyx .lv3-pain{position:absolute;left:50%;top:0;bottom:0;width:min(720px,80vw);margin-left:calc(min(720px,80vw) / -2);min-width:0;display:flex;align-items:center;gap:clamp(20px,3vw,44px);padding:clamp(28px,4vw,52px);background:var(--c);border-radius:32px;box-shadow:none;transition:none;will-change:transform,opacity;text-align:left}
.lv3-whyx .lv3-pain:hover{translate:none;box-shadow:none}
.lv3-whyx .lv3-pain.lv3-cur{box-shadow:0 30px 60px -40px rgba(20,30,60,.35)}
.lv3-whyx .lv3-pain__who{width:auto;gap:14px}
.lv3-whyx .lv3-pain__av{width:clamp(84px,9vw,120px);height:clamp(84px,9vw,120px);background:#fff}
.lv3-whyx .lv3-pain__av svg{width:44%;height:44%}
.lv3-whyx .lv3-pain__who small{font-size:.92rem;color:#5a6272;font-weight:700}
.lv3-whyx .lv3-pain__tag{font-size:.9rem;padding:8px 16px}
.lv3-whyx .lv3-pain__tx p{margin-top:18px;font-size:clamp(1.05rem,1.5vw,1.32rem);line-height:1.6}
.lv3-why__dots{display:flex;justify-content:center;gap:10px}
.lv3-why__dots button{width:8px;height:8px;padding:0;border:none;border-radius:50%;background:#d3d7de;cursor:pointer;transition:width .3s,background .3s,border-radius .3s}
.lv3-why__dots button.on{width:26px;border-radius:8px;background:var(--ink)}
@media(max-width:680px){.lv3-whyx .lv3-pain{flex-direction:column;align-items:flex-start;gap:14px;width:84vw;margin-left:-42vw}.lv3-whyx .lv3-pain__who{flex-direction:row}.lv3-whyx .lv3-pains{height:clamp(300px,46vh,380px)}.lv3-whyx .lv3-pain__av{width:64px;height:64px}}

/* why: tall image cards */
.lv3-whyx{height:calc(100vh - 84px + 7 * 38vh)}
.lv3-why__dots{display:none!important}
.lv3-whyx .lv3-pains{height:clamp(380px,58vh,560px)}
.lv3-whyx .lv3-pain.lv3-vcard{flex-direction:column;align-items:stretch;gap:0;padding:14px;width:clamp(260px,24vw,360px);margin-left:calc(clamp(260px,24vw,360px) / -2);background:#fff;border:1px solid #e6e9ef;border-radius:22px;box-shadow:0 24px 50px -30px rgba(20,30,60,.35)}
.lv3-vcard__img{position:relative;flex:1;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,var(--bg) 0%,#fff 120%);display:grid;place-items:center}
.lv3-vcard__ring{position:absolute;width:78%;aspect-ratio:1;border-radius:50%;border:1px dashed color-mix(in oklch,var(--c) 35%,transparent)}
.lv3-vcard__ic{width:42%;aspect-ratio:1;border-radius:30%;background:var(--c);color:#fff;display:grid;place-items:center;box-shadow:0 20px 40px -18px var(--c);transform:rotate(-8deg)}
.lv3-vcard__ic svg{width:50%;height:50%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lv3-vcard__bubble{position:absolute;left:14px;top:14px;padding:8px 14px;border-radius:14px 14px 14px 4px;background:#111;color:#fff;font-size:.86rem;font-weight:700}
.lv3-vcard__tx{padding:18px 8px 6px;text-align:left}
.lv3-vcard__tx small{font-size:.82rem;font-weight:700;color:var(--muted)}
.lv3-vcard__tx p{margin-top:6px;font-size:clamp(.98rem,1.15vw,1.1rem);line-height:1.55;color:var(--text);font-weight:600;word-break:keep-all}
.lv3-vcard__tx em{font-style:normal;color:var(--c)}
@media(max-width:680px){.lv3-whyx .lv3-pain.lv3-vcard{width:72vw;margin-left:-36vw;flex-direction:column;align-items:stretch}}

.lv3-whyx .lv3-pains{flex:none;height:min(calc(clamp(240px,24vw,360px) * 1.4),calc((100vh - 84px) * .62))}
.lv3-whyx .lv3-pain.lv3-vcard{--cw:min(clamp(240px,24vw,360px),calc((100vh - 84px) * .62 / 1.4));top:0;bottom:auto;height:100%;width:var(--cw);margin-left:calc(var(--cw) / -2)}
.lv3-vcard__img{min-height:0}
@media(max-height:760px){.lv3-why__sticky{gap:16px;padding:12px 0}.lv3-whyx .lv3-title{font-size:clamp(1.5rem,2.6vw,2.1rem)}.lv3-whyx .lv3-lead{font-size:.95rem;margin-top:8px}.lv3-vcard__tx{padding:12px 6px 4px}.lv3-vcard__tx p{font-size:.92rem}}
@media(max-width:680px){.lv3-whyx .lv3-pains{height:min(calc(72vw * 1.35),calc((100vh - 84px) * .6))}.lv3-whyx .lv3-pain.lv3-vcard{--cw:min(72vw,calc((100vh - 84px) * .6 / 1.35))}}

.lv3-whyx .lv3-why__sticky>.lv3-wrap{translate:0 -32px}
@media(max-height:760px){.lv3-whyx .lv3-why__sticky>.lv3-wrap{translate:0 -16px}}

/* why cards: refined */
.lv3-whyx .lv3-why__sticky>.lv3-wrap{translate:none;padding-top:clamp(24px,5vh,64px)}
.lv3-whyx .lv3-pains{height:min(calc(clamp(240px,24vw,360px) * 1.5),calc((100vh - 84px) * .6))}
.lv3-whyx .lv3-pain.lv3-vcard{--cw:min(clamp(240px,24vw,360px),calc((100vh - 84px) * .6 / 1.5));padding:10px 10px 0;border:none;border-radius:26px;background:#fff;box-shadow:0 0 0 1px rgba(20,30,60,.06),0 28px 56px -32px rgba(20,30,60,.38)}
.lv3-vcard__img{border-radius:18px;background:radial-gradient(120% 90% at 30% 10%,#fff 0%,var(--bg) 55%,color-mix(in oklch,var(--bg) 70%,var(--c) 30%) 130%)}
.lv3-vcard__ring{width:70%;border:1px solid color-mix(in oklch,var(--c) 22%,transparent)}
.lv3-vcard__ring::after{content:"";position:absolute;inset:16%;border-radius:50%;border:1px solid color-mix(in oklch,var(--c) 14%,transparent)}
.lv3-vcard__ic{width:38%;border-radius:28%;transform:rotate(-6deg) translateY(-10%);box-shadow:0 18px 34px -16px var(--c),inset 0 1px 0 rgba(255,255,255,.35)}
.lv3-vcard__bubble{left:50%;right:auto;top:auto;bottom:16px;transform:translateX(-50%);white-space:nowrap;padding:9px 16px;border-radius:999px;background:#fff;color:var(--text);font-size:.84rem;font-weight:800;box-shadow:0 10px 24px -14px rgba(20,30,60,.4);display:inline-flex;align-items:center;gap:7px}
.lv3-vcard__bubble::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--c)}
.lv3-vcard__tx{padding:20px 12px 26px}
.lv3-vcard__tx small{display:block;font-size:.8rem;letter-spacing:-.01em}
.lv3-vcard__tx p{margin-top:8px}
@media(max-height:760px){.lv3-whyx .lv3-why__sticky>.lv3-wrap{padding-top:12px}.lv3-vcard__tx{padding:14px 10px 18px}}
@media(max-width:680px){.lv3-whyx .lv3-pains{height:min(calc(72vw * 1.45),calc((100vh - 84px) * .6))}.lv3-whyx .lv3-pain.lv3-vcard{--cw:min(72vw,calc((100vh - 84px) * .6 / 1.45))}}

.lv3-whyx .lv3-why__sticky{justify-content:flex-start;padding-top:clamp(20px,4vh,48px)}
.lv3-whyx .lv3-why__sticky>.lv3-wrap{padding-top:0}
.lv3-whyx .lv3-title{font-size:clamp(1.8rem,2.9vw,2.7rem)}
.lv3-whyx .lv3-lead{font-size:clamp(.98rem,1.15vw,1.1rem);margin-top:12px}

.lv3-whyx .lv3-pains{margin-top:clamp(24px,5vh,64px)}


/* features: refined list */
.lv3-tf__copy{max-width:480px}
.lv3-tf__eyebrow{display:inline-block;font-size:.88rem;font-weight:800;letter-spacing:.02em;color:var(--brand);margin-bottom:14px}
.lv3-tf__title{font-size:clamp(2rem,3vw,3rem)!important;line-height:1.22;margin-bottom:clamp(28px,4.5vh,48px)!important}
.lv3-tf__list{position:relative;border-bottom:none;padding-left:26px;display:flex;flex-direction:column;gap:4px}
.lv3-tf__list::before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:2px;border-radius:2px;background:#eceff4}
.lv3-tf__item{border-top:none!important;padding:12px 0!important;position:static}
.lv3-tf__item::before{left:0;right:auto;top:auto;width:2px;height:auto;border-radius:2px;background:var(--ink);transform-origin:top;transform:scaleY(0);transition:none}
.lv3-tf__item{position:relative}
.lv3-tf__item::before{left:-26px;top:6px;bottom:6px}
.lv3-tf__item.lv3-cur::before{transform:scaleY(var(--f,0))}
.lv3-tf__head{display:flex;align-items:center;gap:14px;font-size:clamp(1.08rem,1.3vw,1.28rem)!important;color:#b4bac5}
.lv3-tf__ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#f3f5f8;color:#a3aab6;transition:background .35s,color .35s,transform .35s}
.lv3-tf__ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.lv3-tf__item.lv3-cur .lv3-tf__ic{background:var(--brand);color:#fff;transform:scale(1.04)}
.lv3-tf__item:hover:not(.lv3-cur) .lv3-tf__ic{background:#e9edf3;color:#6f7787}
.lv3-tf__body{padding-left:54px}
.lv3-tf__body p{margin-top:10px!important}
.lv3-tf__cta{margin-top:16px}
@media(max-width:900px){.lv3-tf__list{padding-left:18px}.lv3-tf__item::before{left:-18px}.lv3-tf__ic{width:34px;height:34px;border-radius:10px}.lv3-tf__body{padding-left:48px}.lv3-tf__eyebrow{margin-bottom:6px;font-size:.8rem}}
@media(min-width:901px) and (max-height:760px){.lv3-tf__ic{width:34px;height:34px}.lv3-tf__item{padding:8px 0!important}.lv3-tf__eyebrow{margin-bottom:8px}}

@media(min-width:901px) and (max-height:660px){
.lv3-tf__eyebrow{display:none}
.lv3-tf__title{font-size:1.5rem!important;margin-bottom:12px!important}
.lv3-tf__ic{width:28px;height:28px;border-radius:8px}.lv3-tf__ic svg{width:15px;height:15px}
.lv3-tf__head{gap:10px;font-size:.98rem!important}
.lv3-tf__item{padding:5px 0!important}
.lv3-tf__body{padding-left:38px}
.lv3-tf__body p{margin-top:4px!important;font-size:.86rem!important;line-height:1.5}
.lv3-tf__body p br{display:none}
.lv3-tf__cta{height:30px;margin-top:6px;font-size:.8rem;padding:0 4px 0 14px}.lv3-tf__cta .lv3-tf__arw{width:22px;height:22px}
.lv3-tf__wrap{padding-top:10px;padding-bottom:10px}
}

.lv3-vcard__bubble{font-size:1rem;padding:11px 20px;gap:9px}
.lv3-vcard__bubble::before{width:8px;height:8px}
@media(max-height:760px){.lv3-vcard__bubble{font-size:.92rem;padding:9px 16px}}

/* reviews: media card carousel */
.lv3-rvsec{background:#fff}
.lv3-rv__title{position:relative;display:inline-block}
.lv3-rv__arrow{position:absolute;right:-56px;top:62%;width:40px;height:74px;fill:none;stroke:var(--brand);stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round}
.lv3-rv__viewport{margin-top:56px}
.lv3-rv__track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:max(24px,calc((100vw - 1280px)/2));padding:8px max(24px,calc((100vw - 1280px)/2)) 24px;scrollbar-width:none}
.lv3-rv__track::-webkit-scrollbar{display:none}
.lv3-rv{flex:0 0 clamp(300px,31vw,420px);scroll-snap-align:start;background:#f4f6f9;border-radius:24px;padding:12px;text-align:left;transition:translate .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.lv3-rv:hover{translate:0 -6px;box-shadow:0 24px 44px -28px rgba(20,30,60,.3)}
.lv3-rv__media{position:relative;aspect-ratio:16/10;border-radius:16px;overflow:hidden;background:#e6e9ef}
.lv3-rv__play{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,255,255,.92);display:grid;place-items:center;pointer-events:none;box-shadow:0 8px 20px -8px rgba(0,0,0,.3)}
.lv3-rv__play svg{width:22px;height:22px;fill:var(--ink);margin-left:3px}
.lv3-rv__tx{padding:22px 14px 18px}
.lv3-rv__tag{display:inline-block;padding:5px 12px;border-radius:100px;background:var(--brand);color:#fff;font-size:.78rem;font-weight:800}
.lv3-rv__tx h3{margin-top:14px;font-size:clamp(1.08rem,1.3vw,1.24rem);font-weight:800;line-height:1.45;letter-spacing:-.03em;color:var(--text);word-break:keep-all}
.lv3-rv__tx small{display:block;margin-top:10px;font-size:.88rem;color:var(--muted);font-weight:600}
.lv3-rv__nav{display:flex;justify-content:flex-end;gap:10px;margin-top:8px}
.lv3-rv__nav button{width:44px;height:44px;border-radius:50%;border:1px solid var(--line-2);background:#fff;display:grid;place-items:center;cursor:pointer;transition:background .25s,border-color .25s}
.lv3-rv__nav button:hover{background:var(--ink);border-color:var(--ink)}
.lv3-rv__nav button svg{width:18px;height:18px;fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-rv__nav button:hover svg{stroke:#fff}
@media(max-width:700px){.lv3-rv__arrow{display:none}.lv3-rv{flex-basis:80vw}}

.lv3-rv__play{left:auto;top:auto;right:14px;bottom:14px;margin:0;width:46px;height:46px}
.lv3-rv__play svg{width:18px;height:18px}

/* CTA: full-bleed photo */
.lv3-cta-photo{position:relative;overflow:hidden;background:#151821;min-height:clamp(480px,62vh,720px);display:flex;align-items:center;justify-content:center}
.lv3-cta-photo__bg{position:absolute;inset:0;z-index:0}
.lv3-cta-photo__scrim{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(10,12,18,.25) 0%,rgba(10,12,18,.5) 55%,rgba(10,12,18,.7) 100%)}
.lv3-cta-photo .lv3-wrap{position:relative;z-index:2;pointer-events:none}
.lv3-cta-photo .lv3-wrap *{pointer-events:auto}
.lv3-cta-photo .lv3-wrap>h2,.lv3-cta-photo .lv3-wrap>.lv3-btns,.lv3-cta-photo .lv3-wrap>p{pointer-events:auto}
.lv3-cta-photo h2{color:#fff;text-shadow:0 2px 20px rgba(0,0,0,.35)}
.lv3-cta-photo .lv3-tel{color:rgba(255,255,255,.88)}

.lv3-cta-photo__bg image-slot::part(empty){opacity:0}
.lv3-cta-photo__hint{position:absolute;top:18px;right:20px;z-index:3;padding:7px 14px;border-radius:100px;background:rgba(255,255,255,.12);border:1px dashed rgba(255,255,255,.35);color:rgba(255,255,255,.8);font-size:.8rem;font-weight:600;pointer-events:none}
.lv3-cta-photo__bg:has(image-slot[data-filled]) .lv3-cta-photo__hint,.lv3-cta-photo__bg:has(image-slot:not([data-editable])) .lv3-cta-photo__hint{display:none}

.lv3-cta-photo .lv3-wrap{translate:0 -8%}
.lv3-cta-photo__scrim{background:linear-gradient(90deg,rgba(8,10,16,.5) 0%,rgba(8,10,16,.66) 55%,rgba(8,10,16,.8) 100%)}

/* reviews: background + illustrated message scenes */
.lv3-rvsec{background:#f4f6f9}
.lv3-rv{background:#fff;box-shadow:0 0 0 1px rgba(20,30,60,.05)}
.lv3-rv__scene{background:radial-gradient(120% 100% at 20% 0%,#fff 0%,var(--bg) 60%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px}
.lv3-rv__phone{width:min(84%,300px);background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 18px 36px -20px rgba(20,30,60,.35);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.lv3-rv:hover .lv3-rv__phone{transform:translateY(-4px)}
.lv3-rv__from{display:flex;align-items:center;gap:8px;font-size:.8rem}
.lv3-rv__from>.lv3-rv__av{flex:none;width:24px;height:24px;border-radius:8px;background:var(--c);color:#fff;font-style:normal;font-weight:800;font-size:.72rem;display:grid;place-items:center}
.lv3-rv__from b{font-weight:800;color:var(--text)}
.lv3-rv__from time{margin-left:auto;color:var(--muted);font-size:.72rem}
.lv3-rv__msg{margin-top:10px;font-size:.86rem;line-height:1.5;color:#3b4252;word-break:keep-all}
.lv3-rv__chip{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:100px;background:rgba(255,255,255,.85);color:var(--text);font-size:.78rem;font-weight:700}
.lv3-rv__chip i{width:7px;height:7px;border-radius:50%;background:var(--c)}

.lv3-rv__scene{aspect-ratio:auto;min-height:clamp(200px,18vw,250px);padding:16px;gap:10px}
.lv3-rv__phone{padding:12px 14px}
.lv3-rv__msg{margin-top:8px;font-size:clamp(.78rem,.9vw,.86rem)}

/* trust: photo collage */
.lv3-trust{background:#fff;overflow:hidden}
.lv3-trust__grid{display:grid;grid-template-columns:1fr 1fr 1.26fr 1fr 1fr;gap:clamp(10px,1.2vw,20px);align-items:center;max-width:1760px;margin:0 auto;padding:0 clamp(16px,3vw,48px)}
.lv3-trust__col{display:flex;flex-direction:column;gap:clamp(10px,1.2vw,20px)}
.lv3-trust__ph{position:relative;border-radius:clamp(14px,1.4vw,22px);overflow:hidden;background:#eef1f5}
.lv3-trust__c1 .lv3-trust__ph{aspect-ratio:3/3.5}
.lv3-trust__c2 .lv3-trust__ph:first-child{aspect-ratio:1/.9}.lv3-trust__c2 .lv3-trust__ph:last-child{aspect-ratio:1/.64}
.lv3-trust__c3 .lv3-trust__ph{aspect-ratio:3/4.6}
.lv3-trust__c4 .lv3-trust__ph:first-child{aspect-ratio:1/.66}.lv3-trust__c4 .lv3-trust__ph:last-child{aspect-ratio:1/.93}
.lv3-trust__c5 .lv3-trust__ph{aspect-ratio:3/3.9}
.lv3-trust__title{margin-top:clamp(48px,6vw,84px);font-size:clamp(1.9rem,3.4vw,3.2rem);font-weight:800;letter-spacing:-.045em;line-height:1.3;color:var(--text);word-break:keep-all}
.lv3-trust__num{position:relative;color:var(--brand);white-space:nowrap}
.lv3-trust__num::after{content:"";position:absolute;left:2%;right:6%;bottom:.02em;height:.09em;border-radius:.1em;background:var(--brand);transform-origin:left;transform:scaleX(0);transition:transform .9s cubic-bezier(.2,.8,.2,1) .4s}
.lv3-trust__title.lv3-in .lv3-trust__num::after{transform:scaleX(1)}
.lv3-trust__btns{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:40px}
.lv3-trust__btn{height:60px;padding:0 32px;border-radius:12px;border:1px solid var(--line-2);background:#fff;color:var(--text);font-family:inherit;font-size:1.06rem;font-weight:800;cursor:pointer;transition:background .25s,border-color .25s,translate .3s}
.lv3-trust__btn:hover{border-color:#c9cfda;translate:0 -2px}
.lv3-trust__btn--main{background:var(--brand);border-color:var(--brand);color:#fff}
.lv3-trust__btn--main:hover{background:var(--brand-ink);border-color:var(--brand-ink)}
.lv3-js .lv3-trust__grid.lv3-reveal .lv3-trust__col{opacity:0;translate:0 40px;transition:opacity .8s ease,translate 1s cubic-bezier(.16,1,.3,1)}
.lv3-js .lv3-trust__grid.lv3-reveal.lv3-in .lv3-trust__col{opacity:1;translate:0 0}
.lv3-trust__grid.lv3-in .lv3-trust__c3{transition-delay:0s}.lv3-trust__grid.lv3-in .lv3-trust__c2,.lv3-trust__grid.lv3-in .lv3-trust__c4{transition-delay:.12s}.lv3-trust__grid.lv3-in .lv3-trust__c1,.lv3-trust__grid.lv3-in .lv3-trust__c5{transition-delay:.24s}
.lv3-js .lv3-trust__grid.lv3-reveal{opacity:1;transform:none}
@media(max-width:900px){.lv3-trust__grid{grid-template-columns:1fr 1.3fr 1fr}.lv3-trust__c1,.lv3-trust__c5{display:none}}
@media(max-width:560px){.lv3-trust__grid{grid-template-columns:1fr 1.2fr}.lv3-trust__c4{display:none}.lv3-trust__btn{height:54px;padding:0 22px;font-size:.98rem}}
@media (prefers-reduced-motion:reduce){.lv3-js .lv3-trust__grid.lv3-reveal .lv3-trust__col{opacity:1;translate:none;transition:none}}

.lv3-sound{position:absolute;left:clamp(20px,3vw,44px);bottom:clamp(20px,4vh,40px);z-index:6;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px 0 12px;border:1px solid rgba(255,255,255,.5);border-radius:100px;background:rgba(10,14,26,.42);color:#fff;font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .25s,opacity .3s;opacity:calc(1 - var(--hs,0) * 1.6)}
.lv3-sound:hover{background:rgba(10,14,26,.62)}
.lv3-sound svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:700px){.lv3-sound span{display:none}.lv3-sound{padding:0;width:40px;justify-content:center}}

.lv3-sound{opacity:1;left:calc(clamp(20px,3vw,44px) + var(--hs,0) * clamp(20px,9vw,200px));bottom:calc(clamp(20px,4vh,40px) + var(--hs,0) * 7%)}
@media(max-width:700px){.lv3-sound{left:calc(16px + var(--hs,0) * 16px);bottom:calc(16px + var(--hs,0) * 5%)}}

/* === v4 density upgrade === */
.lv3-hero__copy{align-self:flex-end;display:flex;flex-direction:column;align-items:flex-start;text-align:left}
.lv3-hero__inner .lv3-hero__copy h1{align-items:flex-start}
.lv3-hero__inner .lv3-hero__copy h1 .lv3-ln:nth-child(n){align-self:flex-start;text-align:left}
.lv3-hero__copy>p{animation:lv3fadeup .9s cubic-bezier(.16,1,.3,1) 1.05s both}
.lv3-hero__copy>.lv3-hero__cta{justify-content:flex-start;animation:lv3fadeup .9s cubic-bezier(.16,1,.3,1) 1.2s both}
.lv3-hero__badge{display:inline-flex;align-items:center;gap:7px;margin-bottom:20px;padding:8px 15px 8px 12px;border-radius:100px;background:rgba(255,255,255,.62);border:1px solid rgba(255,255,255,.85);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--ink);font-size:.88rem;font-weight:700;letter-spacing:-.01em;box-shadow:0 6px 18px -10px rgba(8,11,22,.25);animation:lv3fade .8s ease .2s both}
.lv3-hero__badge svg{width:15px;height:15px;fill:var(--brand)}
.lv3-hero-sub{height:62px;padding:0 28px;border-radius:100px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--ink);font-family:inherit;font-size:1.04rem;font-weight:700;cursor:pointer;transition:background .25s,transform .3s}
.lv3-hero-sub:hover{background:rgba(255,255,255,.8);transform:translateY(-2px)}
@media(max-width:700px){.lv3-hero__copy{align-self:center;align-items:center;text-align:center}.lv3-hero__inner .lv3-hero__copy h1 .lv3-ln:nth-child(n){align-self:center;text-align:center}.lv3-hero__copy>.lv3-hero__cta{justify-content:center}.lv3-hero-sub{height:56px;font-size:.98rem}}

.lv3-mui__stack{position:absolute;inset:16px 16px 62px;display:flex;flex-direction:column;justify-content:center;gap:8px}
.lv3-mui{background:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 1px 0 rgba(20,30,60,.04),0 14px 30px -18px rgba(20,30,60,.35);text-align:left;font-size:.8rem;color:var(--body)}
.lv3-mui__hd{display:flex;align-items:center;gap:7px;font-size:.74rem;color:var(--muted)}
.lv3-mui__hd b{color:var(--text);font-weight:700}.lv3-mui__hd time{margin-left:auto}
.lv3-mui__app{flex:none;width:20px;height:20px;border-radius:6px;background:var(--c);color:#fff;font-style:normal;font-size:.66rem;font-weight:800;display:grid;place-items:center}
.lv3-mui__app--warn{background:#f04452}
.lv3-mui__t{margin-top:9px;font-size:.92rem;font-weight:800;color:var(--text);letter-spacing:-.02em}
.lv3-mui__t em{font-style:normal;color:var(--c)}
.lv3-mui__s{margin-top:5px;font-size:.76rem;color:var(--muted)}
.lv3-mui__bar{margin-top:9px;height:6px;border-radius:6px;background:#eef1f5;overflow:hidden}
.lv3-mui__bar i{display:block;height:100%;border-radius:6px;background:var(--c);animation:lv3muibar 3s ease-in-out infinite alternate}
@keyframes lv3muibar{from{width:6%}to{width:14%}}
.lv3-mui__rows{margin-top:8px;display:flex;flex-direction:column;gap:5px}
.lv3-mui__rows span{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:8px;background:#f6f7f9;font-size:.74rem}
.lv3-mui__rows s{text-decoration:none;color:var(--body)}
.lv3-mui__rows u{text-decoration:none;font-weight:700;color:#f04452;font-size:.7rem}
.lv3-mui__warn{margin-top:8px;display:inline-flex;padding:4px 9px;border-radius:6px;background:#fff0f1;color:#e0303f;font-size:.74rem;font-weight:700}
.lv3-mui__acts{margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.lv3-mui__acts span{padding:7px 0;border-radius:8px;text-align:center;font-weight:700;font-size:.76rem;background:#f1f3f6;color:var(--body)}
.lv3-mui__acts span:last-child{background:#e9f8ef;color:#16a34a}
.lv3-mui__chips{margin-top:8px;display:flex;gap:5px;flex-wrap:wrap}
.lv3-mui__chips span{padding:4px 9px;border-radius:100px;border:1px solid var(--line-2);font-size:.72rem;font-weight:600}
.lv3-mui__ph{margin-top:9px;display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.lv3-mui__ph span{aspect-ratio:1;border-radius:8px;background:linear-gradient(135deg,color-mix(in oklch,var(--c) 18%,#fff),color-mix(in oklch,var(--c) 38%,#fff));position:relative}
.lv3-mui__ph span::after{content:"";position:absolute;inset:0;border-radius:8px;background:rgba(255,255,255,.55)}
.lv3-mui--sm{display:flex;align-items:center;gap:8px;align-self:flex-end;max-width:88%;padding:8px 12px;border-radius:12px;font-size:.76rem;font-weight:700;color:var(--text)}
.lv3-mui__dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--c)}
.lv3-mui__dot--red{background:#f04452}
.lv3-pain .lv3-mui{transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.lv3-pain:hover .lv3-mui:first-child{transform:translateY(-3px)}
@media(max-height:760px){.lv3-mui__stack{inset:10px 10px 52px;gap:6px}.lv3-mui{padding:9px 11px}.lv3-mui__t{margin-top:6px;font-size:.84rem}.lv3-mui__rows span:nth-child(2),.lv3-mui__s{display:none}}

.lv3-monitor__display{border-radius:22px;padding:10px;background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.9);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 0 0 1px rgba(67,97,255,.08),0 30px 60px -30px rgba(30,52,160,.35),inset 0 1px 0 rgba(255,255,255,.9)}
.lv3-monitor__display::before{display:none}
.lv3-monitor__display .lv3-shot,.lv3-monitor__display .lv3-dash{border-radius:14px;box-shadow:0 0 0 1px rgba(20,30,60,.06)}
.lv3-tf__visual::before{background:radial-gradient(60% 60% at 55% 45%,rgba(67,97,255,.14),transparent 70%),#f4f7fd}
.lv3-tf__item{padding:12px 16px!important;border-radius:14px;transition:background .35s}
.lv3-tf__item.lv3-cur{background:#eef3ff}
.lv3-tf__item.lv3-cur .lv3-tf__ic{background:#fff;color:var(--brand)}

.lv3-rvsec{background:#F8FAFC}
.lv3-rv__tag{background:#e8eeff;color:#2f4de0;font-weight:700}

.lv3-root .lv3-nsplit{padding:clamp(56px,7vw,96px) 0;text-align:left}
.lv3-nsplit__grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.6fr);gap:clamp(32px,5vw,80px);align-items:start;max-width:1240px}
.lv3-nsplit__side .lv3-lead{margin-top:12px}
.lv3-nsplit__all{margin-top:24px;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border-radius:12px;border:1px solid var(--line-2);background:#fff;color:var(--text);font-family:inherit;font-size:.95rem;font-weight:700;cursor:pointer;transition:background .25s,border-color .25s}
.lv3-nsplit__all:hover{background:#f6f8ff;border-color:#cfd7ea}
.lv3-nsplit__all svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lv3-nsplit__cs{margin-top:28px;padding:20px 22px;border-radius:16px;background:#F8FAFC;border:1px solid var(--line)}
.lv3-nsplit__cs-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.lv3-nsplit__cs-hd span{font-size:.88rem;font-weight:700;color:var(--muted)}
.lv3-nsplit__cs-hd b{font-size:1.35rem;font-weight:800;color:var(--text);letter-spacing:-.02em}
.lv3-nsplit__cs dl{margin:14px 0 0;display:flex;flex-direction:column;gap:6px}
.lv3-nsplit__cs dl div{display:flex;justify-content:space-between;font-size:.9rem}
.lv3-nsplit__cs dt{color:var(--muted)}.lv3-nsplit__cs dd{margin:0;color:var(--text);font-weight:600}
.lv3-nsplit .lv3-notices{margin:0;max-width:none}
.lv3-nsplit .lv3-ntc{padding:18px 24px}
.lv3-nsplit .lv3-ntc:last-child{border-bottom:none}
@media(max-width:900px){.lv3-nsplit__grid{grid-template-columns:1fr}}

.lv3-mui__stack{overflow:hidden}
@media(max-height:900px){.lv3-mui--sm,.lv3-mui__rows span:nth-child(2),.lv3-mui__chips,.lv3-mui__acts{display:none}.lv3-mui__ph{grid-template-columns:repeat(3,28px)}}
@media(max-height:760px){.lv3-mui__stack{inset:8px 8px 46px}.lv3-mui__rows,.lv3-mui__ph,.lv3-mui__bar{display:none}.lv3-mui__warn{margin-top:5px}}
@media(max-height:600px){.lv3-mui__s,.lv3-mui__warn{display:none}.lv3-mui{padding:8px 10px}.lv3-mui__t{margin-top:4px;font-size:.8rem}}
@media(max-width:960px){.lv3-hero__copy>.lv3-hero__cta{padding-right:72px}}
@media(max-width:700px){.lv3-hero__copy>.lv3-hero__cta{padding-right:0;padding-bottom:64px}}

.lv3-root .lv3-rvh{padding:0;position:relative}
.lv3-rvh__sticky{position:sticky;top:84px;min-height:calc(100vh - 84px);display:flex;flex-direction:column;justify-content:center;padding:clamp(32px,6vh,72px) 0;overflow:hidden}
.lv3-rvh .lv3-rv__viewport{margin-top:clamp(28px,5vh,56px)}
.lv3-rvh .lv3-rv__track{overflow:visible;scroll-snap-type:none;will-change:transform}
@media(max-width:699px){.lv3-rvh__sticky{position:static;min-height:0}.lv3-rvh .lv3-rv__track{overflow-x:auto;scroll-snap-type:x mandatory}}

.lv3-rvh__sticky{max-height:calc(100vh - 84px)}
@media(max-height:820px){.lv3-rvh__sticky{padding:16px 0}.lv3-rvh .lv3-title{font-size:clamp(1.5rem,2.6vw,2.2rem)}.lv3-rvh .lv3-lead{margin-top:6px;font-size:.95rem}.lv3-rvh .lv3-rv__viewport{margin-top:18px}.lv3-rvh .lv3-rv{flex-basis:clamp(260px,26vw,340px);padding:10px}.lv3-rvh .lv3-rv__scene{min-height:0;height:clamp(130px,calc(100vh - 380px),220px)}.lv3-rvh .lv3-rv__chip{display:none}.lv3-rvh .lv3-rv__tx{padding:14px 10px 12px}.lv3-rvh .lv3-rv__tx h3{margin-top:10px;font-size:1rem}.lv3-rvh .lv3-rv__tx small{margin-top:6px}.lv3-rvh .lv3-rv__track{padding-bottom:12px}}
@media(max-height:620px){.lv3-rvh .lv3-rv__scene{height:clamp(96px,calc(100vh - 360px),160px)}.lv3-rvh .lv3-rv__msg{display:none}.lv3-rvh .lv3-rv__tx h3{font-size:.94rem}}
.lv3-rvh--off .lv3-rvh__sticky{position:static;max-height:none;min-height:0}
.lv3-rvh--off .lv3-rv__track{overflow-x:auto;scroll-snap-type:x mandatory}

.lv3-vcard__ind{display:inline-block;margin-right:8px;padding:3px 9px;border-radius:100px;background:#e8eeff;color:#2f4de0;font-size:.74rem;font-weight:800;vertical-align:1px}

/* pains: simplified */
.lv3-mui--sm,.lv3-mui__rows,.lv3-mui__ph,.lv3-mui__chips,.lv3-mui__acts,.lv3-mui__s,.lv3-mui__bar{display:none!important}
.lv3-mui__stack{inset:18px 18px 70px;justify-content:center}
.lv3-mui{padding:16px 18px;border-radius:18px;box-shadow:0 18px 36px -20px rgba(20,30,60,.4)}
.lv3-mui__t{margin-top:12px;font-size:clamp(1.02rem,1.25vw,1.2rem);line-height:1.35}
.lv3-mui__t em{display:block;margin-top:2px;font-size:1.5em;font-weight:800;letter-spacing:-.03em}
.lv3-mui__warn{margin-top:10px;font-size:.84rem}
.lv3-vcard__tx small{display:none}
.lv3-vcard__ind{margin:0 0 10px;display:inline-block}
.lv3-vcard__tx p{font-size:clamp(1rem,1.2vw,1.14rem);line-height:1.5}
@media(max-height:760px){.lv3-mui__stack{inset:10px 10px 52px}.lv3-mui{padding:10px 12px}.lv3-mui__t{margin-top:6px;font-size:.92rem}.lv3-mui__t em{font-size:1.3em}}

.lv3-mui__hd{white-space:nowrap;overflow:hidden}
@media(max-height:760px){
.lv3-whyx .lv3-vcard__tx{padding:10px 8px 12px!important}
.lv3-whyx .lv3-vcard__ind{margin-bottom:6px;font-size:.68rem}
.lv3-whyx .lv3-vcard__tx p{font-size:.9rem!important;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lv3-mui__stack{inset:8px 8px 44px}
.lv3-mui{zoom:.82}
.lv3-mui__hd time{display:none}
.lv3-mui__t em{display:inline;margin-left:4px;font-size:1.1em}
.lv3-mui__warn{display:none}
}
@media(max-height:620px){
.lv3-whyx .lv3-vcard__bubble{display:none}
.lv3-mui__stack{inset:8px}
.lv3-whyx .lv3-vcard__ind{display:none}
}

.lv3-mui__t em{white-space:nowrap}
@media(max-height:760px){.lv3-mui__t em{display:block;margin-left:0;font-size:1.2em}}
@media(max-height:620px){
.lv3-whyx .lv3-why__sticky{padding-top:10px;gap:10px}
.lv3-whyx .lv3-pains{height:calc((100vh - 84px) * .55)!important}
.lv3-whyx .lv3-pain.lv3-vcard{--cw:min(clamp(240px,24vw,360px),calc((100vh - 84px) * .55 / 1.4))}
}





.lv3-sound{z-index:20!important;pointer-events:auto}
.lv3-sound.is-on{background:var(--brand);border-color:var(--brand)}
.lv3-sound.is-on:hover{background:#3352f0}

.lv3-hero__video video{transition:opacity .4s ease}




/* pains: minimal inner graphic */
.lv3-vcard__img--min{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
.lv3-vcard__img--min .lv3-vcard__ring,.lv3-vcard__img--min .lv3-vcard__bubble{display:none}
.lv3-vmin__ic{width:clamp(64px,6vw,84px);height:clamp(64px,6vw,84px);border-radius:24px;background:#fff;color:var(--c);display:grid;place-items:center;box-shadow:0 14px 30px -18px rgba(20,30,60,.35)}
.lv3-vmin__ic svg{width:44%;height:44%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lv3-vmin__chip{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:100px;background:rgba(255,255,255,.85);color:#1f2937;font-size:.8rem;font-weight:700}
.lv3-vmin__chip i{width:7px;height:7px;border-radius:50%;background:#16a34a}
@media(max-height:620px){.lv3-vmin__chip{display:none}}

.lv3-vmin__ic{width:clamp(96px,9vw,128px)!important;height:clamp(96px,9vw,128px)!important;border-radius:32px!important}
.lv3-vmin__ic svg{width:48%!important;height:48%!important;stroke-width:1.6!important}
.lv3-sound{position:absolute!important;z-index:40!important}

.lv3-sound{top:calc(clamp(16px,3vh,28px) + var(--hs,0) * 6%)!important;bottom:auto!important;left:calc(clamp(16px,3vw,44px) + var(--hs,0) * clamp(20px,9vw,200px))!important}

.lv3-sound{position:fixed!important;top:auto!important;left:24px!important;bottom:24px!important;z-index:9000!important;box-shadow:0 8px 24px -10px rgba(0,0,0,.45)}
@media(max-width:700px){.lv3-sound{left:16px!important;bottom:16px!important}}

.lv3-sound{position:absolute!important;top:calc(clamp(16px,3vh,28px) + var(--hs,0) * 6%)!important;bottom:auto!important;left:calc(clamp(16px,3vw,44px) + var(--hs,0) * clamp(20px,9vw,200px))!important;z-index:40!important}

.lv3-whyx .lv3-vcard__tx p{-webkit-line-clamp:unset!important;overflow:visible!important;max-height:none!important;display:block!important}
@media(max-height:760px){.lv3-whyx .lv3-vmin__ic{width:40px!important;height:40px!important;border-radius:12px!important}.lv3-whyx .lv3-vcard__tx{padding:8px 8px 10px!important}.lv3-whyx .lv3-vcard__tx p{font-size:.88rem!important;line-height:1.4!important}.lv3-whyx .lv3-vcard__ind{margin-bottom:4px!important;font-size:.68rem!important}}
@media(max-height:620px){.lv3-whyx .lv3-vmin__ic{display:none!important}}

.lv3-sound{bottom:auto!important;transition:background .25s,left .2s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.lv3-sound *{pointer-events:none}

.lv3-sound{left:calc(clamp(16px,3vw,44px) + var(--hs,0) * clamp(20px,9vw,200px))!important}
@media(max-width:700px){.lv3-sound{left:calc(16px + var(--hs,0) * 16px)!important}}

.lv3-sound{transition:background .25s,opacity .2s!important}

/* before/after unified section */
.lv3-ba3sec{background:#F8FAFC;padding:clamp(64px,7vw,104px) 0}
.lv3-ba3sec .lv3-wrap{max-width:1200px}
.lv3-ba3sec__head{text-align:center;margin-bottom:clamp(32px,4vw,52px)}
.lv3-ba3sec__head .lv3-title{line-height:1.3}
.lv3-ba3sec__head .lv3-lead{margin:14px auto 0}
.lv3-ba3sec__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}
.lv3-ba3{display:flex;flex-direction:column;background:#fff;border:1px solid #e5e7eb;border-radius:20px;padding:24px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left}
.lv3-ba3__hd{display:flex;align-items:center;gap:10px}
.lv3-ba3__hd b{font-size:1rem;font-weight:800;color:#111827;letter-spacing:-.02em}
.lv3-ba3__ic{width:36px;height:36px;border-radius:10px;background:#F3F4F6;color:#111827;display:grid;place-items:center}
.lv3-ba3__ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lv3-ba3__lbl{display:inline-flex;align-items:center;gap:6px;font-size:.74rem;font-weight:800;letter-spacing:.06em}
.lv3-ba3__lbl svg{width:16px;height:16px;padding:3px;border-radius:50%;fill:none;stroke:#fff;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-ba3__lbl--b{color:#c2410c}.lv3-ba3__lbl--b svg{background:#f97316}
.lv3-ba3__lbl--a{color:#2f4de0}.lv3-ba3__lbl--a svg{background:var(--brand)}
.lv3-ba3__before{margin-top:18px;padding:18px;border-radius:14px;background:#FFF7ED}
.lv3-ba3__before p{margin-top:10px;font-size:1rem;line-height:1.6;color:#4b5563;word-break:keep-all;text-wrap:pretty}
.lv3-ba3__div{position:relative;height:36px;display:grid;place-items:center}
.lv3-ba3__div::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1px dashed #d1d5db}
.lv3-ba3__div span{position:relative;width:30px;height:30px;border-radius:50%;background:#fff;border:1px solid #e5e7eb;color:var(--brand);display:grid;place-items:center}
.lv3-ba3__div svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-ba3__after{flex:1;display:flex;flex-direction:column;padding:18px;border-radius:14px;background:#EEF3FF}
.lv3-ba3__after h4{margin-top:10px;font-size:1.08rem;line-height:1.45;font-weight:800;letter-spacing:-.03em;color:#111827;word-break:keep-all}
.lv3-ba3__msg{margin-top:14px;background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 8px 20px -14px rgba(30,52,160,.35)}
.lv3-ba3__msg-hd{display:flex;align-items:center;gap:7px;font-size:.78rem}
.lv3-ba3__msg-hd i{width:20px;height:20px;border-radius:6px;background:var(--brand);color:#fff;font-style:normal;font-size:.66rem;font-weight:800;display:grid;place-items:center}
.lv3-ba3__msg-hd b{font-weight:800;color:#111827}
.lv3-ba3__msg-hd time{margin-left:auto;color:#9ca3af;font-size:.72rem}
.lv3-ba3__msg p{margin-top:8px;font-size:.88rem;line-height:1.55;color:#374151;word-break:keep-all}
.lv3-ba3__done{margin-top:10px;display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:100px;background:#ecfdf3;color:#15803d;font-size:.74rem;font-weight:800}
.lv3-ba3__done svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:960px){.lv3-ba3sec__grid{grid-template-columns:1fr;max-width:520px;margin:0 auto}}

/* ba3: horizontal carousel */
.lv3-ba3sec{overflow:hidden}
.lv3-ba3sec__head{margin-bottom:20px}
.lv3-ba3sec__nav{display:flex;justify-content:flex-end;gap:10px;margin-bottom:18px}
.lv3-ba3sec__nav button{width:48px;height:48px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;color:#111827;display:grid;place-items:center;cursor:pointer;transition:background .2s,border-color .2s,color .2s,transform .2s}
.lv3-ba3sec__nav button:hover{background:var(--brand);border-color:var(--brand);color:#fff}
.lv3-ba3sec__nav button:active{transform:scale(.94)}
.lv3-ba3sec__nav svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-ba3sec__grid{display:flex!important;grid-template-columns:none!important;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:0;padding:4px 4px 24px;margin:0 -4px;scrollbar-width:none;max-width:none!important;align-items:stretch}
.lv3-ba3sec__grid::-webkit-scrollbar{display:none}
.lv3-ba3sec__grid>.lv3-ba3{flex:0 0 calc((100% - 40px) / 3);scroll-snap-align:start;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.lv3-ba3sec__grid>.lv3-ba3:hover{transform:translateY(-4px);box-shadow:0 20px 40px -24px rgba(16,24,40,.25)}
@media(max-width:960px){.lv3-ba3sec__grid{margin:0 -4px!important}.lv3-ba3sec__grid>.lv3-ba3{flex-basis:calc((100% - 20px) / 2)}}
@media(max-width:600px){.lv3-ba3sec__grid>.lv3-ba3{flex-basis:86%}.lv3-ba3sec__nav{justify-content:center}}

/* ba3: compact refine */
.lv3-ba3__before{padding:10px 16px!important;min-height:112px;display:flex;flex-direction:column;justify-content:center}
.lv3-ba3__before p{margin-top:6px!important;font-size:.96rem!important;line-height:1.5!important}
.lv3-ba3__div{height:auto!important;padding:8px 0;display:flex!important;justify-content:center}
.lv3-ba3__div::before{display:none!important}
.lv3-ba3__div span{width:auto!important;height:auto!important;border:none!important;background:none!important;color:#9aa3b2!important}
.lv3-ba3__div svg{width:20px!important;height:20px!important;stroke-width:2!important}
.lv3-ba3__after h4{min-height:3.1em}
.lv3-ba3__msg{flex:1;min-height:138px;display:flex;flex-direction:column}
.lv3-ba3__msg p{flex:1}
.lv3-ba3__done{align-self:flex-start}

.lv3-ba3sec{background:#fff!important}
.lv3-hero,.lv3-hero-wrap,.lv3-herox{background:#fff}

/* before/after interactive */
.lv3ba{background:#F8FAFC;padding:clamp(64px,7vw,100px) 0}
.lv3ba .lv3-wrap{max-width:1120px}
.lv3ba__head{text-align:center}
.lv3ba__head .lv3-lead{margin:12px auto 0}
.lv3ba__tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:32px auto 0;max-width:900px}
.lv3ba__tab{display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 18px 0 14px;border-radius:100px;border:1px solid #e5e7eb;background:#fff;color:#4b5563;font-family:inherit;font-size:.95rem;font-weight:700;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
.lv3ba__tab svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.lv3ba__tab:hover{border-color:#c7d2fe;color:#111827}
.lv3ba__tab.on{background:#111827;border-color:#111827;color:#fff}
.lv3ba__body{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:clamp(32px,6vw,88px);align-items:center;margin-top:clamp(36px,4.5vw,56px)}
.lv3ba-fade{animation:lv3baFade .45s cubic-bezier(.2,.8,.2,1)}
@keyframes lv3baFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.lv3ba__lbl{display:inline-block;font-size:.78rem;font-weight:800;letter-spacing:.08em}
.lv3ba__lbl--b{color:#c2410c}.lv3ba__lbl--a{color:#2f4de0}
.lv3ba__bubble{margin-top:10px;max-width:480px;padding:18px 22px;border-radius:20px 20px 20px 6px;background:#fff;border:1px solid #fde3cf;color:#4b5563;font-size:1.08rem;line-height:1.6;word-break:keep-all;text-wrap:pretty}
.lv3ba__arrow{margin:16px 0 14px 24px;color:#9aa3b2}
.lv3ba__arrow svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lv3ba__title{margin-top:8px;font-size:clamp(1.6rem,2.6vw,2.3rem);font-weight:800;letter-spacing:-.045em;line-height:1.3;color:#111827;word-break:keep-all}
.lv3ba__fx{list-style:none;padding:0;margin:20px 0 0;display:flex;flex-direction:column;gap:10px}
.lv3ba__fx li{display:flex;align-items:center;gap:10px;font-size:1.05rem;font-weight:700;color:#374151}
.lv3ba__fx svg{width:22px;height:22px;padding:4px;border-radius:50%;background:var(--brand);fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;flex:none}
.lv3ba__phonewrap{display:flex;justify-content:center}
.lv3ba-phone{position:relative;width:300px;height:600px;border-radius:48px;background:#0f1115;padding:12px;box-shadow:0 30px 60px -28px rgba(16,24,40,.45),inset 0 0 0 2px #2a2d34}
.lv3ba-phone__notch{position:absolute;top:22px;left:50%;translate:-50% 0;width:96px;height:28px;border-radius:20px;background:#0f1115;z-index:3}
.lv3ba-phone__status{position:absolute;top:12px;left:12px;right:12px;height:52px;padding:0 26px;display:flex;align-items:center;justify-content:space-between;z-index:2;font-size:.82rem;color:#111827}

.lv3ba-phone__screen{height:100%;border-radius:38px;background:#f2f4f7;overflow:hidden;display:flex;flex-direction:column}
.lv3ba-phone__hd{padding:66px 16px 14px;background:#fff;display:flex;flex-direction:column;align-items:center;gap:4px;border-bottom:1px solid #eef0f3}
.lv3ba-phone__hd i{width:42px;height:42px;border-radius:50%;background:var(--brand);color:#fff;font-style:normal;font-weight:800;display:grid;place-items:center}
.lv3ba-phone__hd b{font-size:.95rem;color:#111827}
.lv3ba-phone__hd small{font-size:.7rem;color:#2f4de0;font-weight:700}
.lv3ba-phone__chat{padding:14px;display:flex;flex-direction:column;gap:8px}
.lv3ba-phone__chat time{align-self:center;font-size:.68rem;color:#9ca3af}
.lv3ba-phone__bub{background:#fff;border-radius:18px 18px 18px 6px;padding:12px;box-shadow:0 1px 2px rgba(16,24,40,.06)}
.lv3ba-phone__bub p{font-size:.84rem;line-height:1.5;color:#1f2937;word-break:keep-all}
.lv3ba-phone__done{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:100px;background:#ecfdf3;color:#15803d;font-size:.72rem;font-weight:800}
.lv3ba-phone__done svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3ba-g{margin-top:10px;border-radius:12px;background:#f5f7fb;padding:10px;font-size:.74rem;color:#4b5563}
.lv3ba-ship{display:flex;justify-content:space-between}.lv3ba-ship span{font-weight:700;color:#9ca3af}.lv3ba-ship span.on{color:#2f4de0}
.lv3ba-ship__bar{margin:8px 0 6px;height:5px;border-radius:5px;background:#e5e7eb;overflow:hidden}.lv3ba-ship__bar i{display:block;height:100%;width:42%;background:var(--brand);border-radius:5px}
.lv3ba-g small{color:#6b7280}
.lv3ba-g--class b{display:block;margin-bottom:6px;color:#111827}
.lv3ba-row{display:flex;justify-content:space-between;padding:3px 0}.lv3ba-row span:first-child{color:#6b7280}.lv3ba-row b{color:#e11d48}
.lv3ba-g--appt{display:flex;align-items:center;gap:10px}.lv3ba-g--appt>div:last-child{display:flex;flex-direction:column}.lv3ba-g--appt b{color:#111827;font-size:.86rem}
.lv3ba-date{width:44px;height:48px;border-radius:10px;background:#fff;border:1px solid #e5e7eb;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}.lv3ba-date small{font-size:.62rem;color:#e11d48}.lv3ba-date b{font-size:1.1rem}
.lv3ba-g--slot{display:flex;gap:6px}.lv3ba-g--slot span{flex:1;text-align:center;padding:7px 0;border-radius:8px;background:#fff;border:1px solid #e5e7eb;font-weight:700}.lv3ba-g--slot span.on{background:var(--brand);border-color:var(--brand);color:#fff}
.lv3ba-coupon{display:flex;align-items:center;justify-content:space-between;background:linear-gradient(90deg,#ff7a45,#ff9f45);color:#fff;padding:12px 14px}.lv3ba-coupon small{color:rgba(255,255,255,.85);font-size:.66rem}.lv3ba-coupon b{display:block;font-size:.95rem}.lv3ba-coupon>span{font-size:.62rem;font-weight:800;letter-spacing:.1em;padding-left:12px;border-left:1.5px dashed rgba(255,255,255,.7)}
.lv3ba-house{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:44px 44px;gap:4px;padding:0;background:none;overflow:hidden}
.lv3ba-house__t{position:relative;border-radius:8px;overflow:hidden}.lv3ba-house__t1{grid-row:span 2;background:linear-gradient(180deg,#bfdbfe 0 55%,#d6c3a5 55%)}.lv3ba-house__t2{background:linear-gradient(180deg,#c7e5d6 0 60%,#9ca3af 60%)}.lv3ba-house__t3{background:linear-gradient(180deg,#fde2c4 0 50%,#a8a29e 50%)}
.lv3ba-house__t1 i{position:absolute;left:22%;bottom:18%;width:56%;height:46%;background:#fff;border-radius:3px;box-shadow:inset 0 -14px 0 #e5e7eb}
.lv3ba-g--member b{font-size:.9rem}
.lv3ba-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}.lv3ba-cal span{padding:4px 0;border-radius:6px;background:#fff;font-weight:700;color:#374151;display:flex;flex-direction:column}.lv3ba-cal small{font-size:.58rem;font-weight:600}.lv3ba-cal span.off{background:#fee2e2;color:#dc2626}
@media(max-width:860px){.lv3ba__body{grid-template-columns:1fr;justify-items:center}.lv3ba__copy{width:100%;max-width:520px}.lv3ba__tabs{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none;padding-bottom:4px}.lv3ba__tab{flex:none}}
@media(max-width:420px){.lv3ba-phone{width:270px;height:540px}}
@media (prefers-reduced-motion:reduce){.lv3ba-fade{animation:none}}

/* ba: realistic phone + blue before */
.lv3ba{background:#fff!important}
.lv3ba__bubble{background:var(--brand)!important;border:none!important;color:#fff!important;font-weight:600;box-shadow:0 14px 30px -18px rgba(47,77,224,.7)}
.lv3ba-phone{width:310px;height:640px;border-radius:54px;padding:11px;background:linear-gradient(145deg,#3a3d44,#1c1e22 40%,#2b2e34);box-shadow:0 0 0 1.5px #55585f,0 40px 70px -34px rgba(16,24,40,.5),0 16px 30px -18px rgba(16,24,40,.25)}
.lv3ba-phone::before{content:"";position:absolute;inset:4px;border-radius:50px;background:#050505;z-index:0}
.lv3ba-phone__screen{position:relative;z-index:1;border-radius:44px;background:#fff}
.lv3ba-phone__btn{position:absolute;width:3px;border-radius:2px;background:#2b2e34;z-index:0}
.lv3ba-phone__btn--a{left:-3px;top:110px;height:28px}.lv3ba-phone__btn--b{left:-3px;top:160px;height:52px}.lv3ba-phone__btn--c{left:-3px;top:222px;height:52px}.lv3ba-phone__btn--p{right:-3px;left:auto;top:180px;height:82px}
.lv3ba-phone__notch{top:22px;width:92px;height:27px;background:#000;z-index:4}
.lv3ba-phone__status{top:11px;left:11px;right:11px;height:48px;padding:0 30px 0 34px;z-index:3}
.lv3ba-phone__status span.lv3ba-phone__time{width:auto;height:auto;border:0;font-size:.88rem;font-weight:700;color:#000;letter-spacing:-.01em}
.lv3ba-phone__ind{display:flex!important;align-items:center;gap:5px;width:auto!important;height:auto!important;border:0!important}
.lv3ba-phone__ind svg{height:10px;width:auto;fill:#000}
.lv3ba-phone__ind em{position:relative;width:23px;height:11px;border-radius:3px;border:1px solid rgba(0,0,0,.4);display:block}
.lv3ba-phone__ind em::after{content:"";position:absolute;right:-3px;top:3px;width:1.5px;height:4px;border-radius:1px;background:rgba(0,0,0,.4)}
.lv3ba-phone__ind em b{position:absolute;inset:1.5px;right:4px;border-radius:1.5px;background:#000}
.lv3ba-phone__hd{position:relative;padding:58px 16px 10px;background:rgba(249,249,250,.96);border-bottom:.5px solid #d8dbe0}
.lv3ba-phone__back{position:absolute;left:12px;top:64px;color:#2f6bff}
.lv3ba-phone__back svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3ba-phone__hd i{width:44px;height:44px}
.lv3ba-phone__hd b{font-size:.78rem;font-weight:600}
.lv3ba-phone__chat{flex:1;min-height:0;overflow:hidden;padding:12px 12px 8px}
.lv3ba-phone__bub{max-width:88%;background:#e9e9eb!important;border-radius:18px!important;box-shadow:none!important;padding:9px 12px!important}
.lv3ba-phone__bub p{white-space:pre-line;font-size:.8rem!important;line-height:1.45!important;color:#000!important}
.lv3ba-phone__done{margin-top:2px}
.lv3ba-phone__input{display:flex;align-items:center;gap:8px;padding:8px 12px 6px}
.lv3ba-phone__plus{width:28px;height:28px;border-radius:50%;background:#e9e9eb;color:#6b7280;display:grid;place-items:center;font-size:1.1rem;line-height:1}
.lv3ba-phone__field{flex:1;height:32px;border-radius:16px;border:1px solid #d1d5db;padding:0 12px;display:flex;align-items:center;font-size:.76rem;color:#9ca3af}
.lv3ba-phone__home{width:110px;height:4px;border-radius:3px;background:#000;margin:6px auto 8px}
@media(max-width:420px){.lv3ba-phone{width:280px;height:580px}}

.lv3ba__tabs{max-width:1040px}

.lv3ba-phone__status .lv3ba-phone__time{width:auto!important;height:auto!important;border:0!important;border-radius:0!important;background:none!important;padding:0!important}

/* ba: hierarchy refine */
.lv3ba__bubble{background:#F1F5F9!important;color:#475569!important;font-weight:500!important;box-shadow:none!important;border-radius:20px 20px 20px 6px}
.lv3ba__lbl--b{color:#64748b}
.lv3ba__title{font-size:clamp(1.9rem,3vw,2.7rem)!important}
.lv3ba__title mark{background:linear-gradient(transparent 62%,#cfe0ff 62%);color:#2563EB;padding:0 2px}
.lv3ba__fx{flex-direction:row!important;flex-wrap:wrap;gap:8px!important;margin-top:22px!important}
.lv3ba__fx li{padding:9px 16px 9px 10px;border-radius:100px;background:#e8f0ff;color:#1d4ed8!important;font-size:.98rem!important}
.lv3ba__fx svg{background:#2563EB!important}
.lv3ba__body{background:#F8FAFC;border-radius:32px;padding:48px;gap:clamp(24px,4vw,56px)!important;grid-template-columns:minmax(0,1fr) auto!important;max-width:1040px;margin-left:auto;margin-right:auto}
.lv3ba__tab{background:#f8fafc;border-color:#e2e8f0}
.lv3ba__tab:hover{background:#fff;border-color:#bfd0f7}
.lv3ba__tab.on{background:#2563EB!important;border-color:#2563EB!important;color:#fff!important}
.lv3ba-phone__status .lv3ba-phone__time{outline:0!important;box-shadow:none!important}
.lv3ba-phone__chat{align-items:stretch}
.lv3ba-phone__bub{align-self:flex-start;width:80%;max-width:80%!important;box-sizing:border-box}
.lv3ba-phone__chat time{align-self:center}
@media(max-width:860px){.lv3ba__body{grid-template-columns:1fr!important;padding:28px 20px;border-radius:24px}}

/* ba: minimal cleanup */
.lv3ba,.lv3ba__body{background:#fff!important}
.lv3ba__body{padding:0!important;border-radius:0!important;max-width:1040px}
.lv3ba__tabs{flex-wrap:nowrap!important;gap:4px!important;max-width:none!important}
.lv3ba__tab{background:none!important;border:0!important;color:#64748b!important;height:42px;padding:0 16px 0 12px}
.lv3ba__tab:hover{color:#111827!important;background:#f1f5f9!important}
.lv3ba__tab.on{background:#2563EB!important;color:#fff!important}
.lv3ba__bubble{background:none!important;padding:0!important;border-radius:0!important;color:#64748B!important;font-size:18px!important;font-weight:500!important;margin:0!important;max-width:520px}
.lv3ba__title{margin-top:16px!important;font-size:clamp(1.7rem,2.5vw,2.35rem)!important;letter-spacing:-.05em!important;text-wrap:balance}
.lv3ba__title mark{background:none!important;color:#2563EB;padding:0}
.lv3ba__fx{gap:20px!important}
.lv3ba__fx li{background:none!important;padding:0!important;color:#334155!important;font-size:1rem!important}
.lv3ba__fx svg{background:none!important;stroke:#2563EB!important;padding:0!important;width:20px!important;height:20px!important;stroke-width:3!important}
.lv3ba__copy{min-width:0}
@media(max-width:860px){.lv3ba__tabs{overflow-x:auto;justify-content:flex-start}}

/* ba: vertical balance */
.lv3ba__body{max-width:960px!important;align-items:center!important;gap:56px!important;grid-template-columns:minmax(0,1fr) auto!important}
.lv3ba__copy{align-self:center}
.lv3ba__bubble{border-left:3px solid #e2e8f0!important;padding-left:14px!important}
.lv3ba__title{font-size:clamp(30px,3.2vw,40px)!important;font-weight:800!important;line-height:1.28!important;margin-top:20px!important;text-wrap:initial}
.lv3ba__title mark{white-space:nowrap}
.lv3ba__fx{flex-direction:column!important;gap:10px!important;margin-top:24px!important}
.lv3ba__fx li{font-size:16px!important;font-weight:600!important}
.lv3ba__cta{margin-top:28px;display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 24px;border:0;border-radius:100px;background:#2563EB;color:#fff;font-family:inherit;font-size:1rem;font-weight:700;cursor:pointer;transition:background .2s,transform .2s}
.lv3ba__cta:hover{background:#1d4ed8;transform:translateY(-1px)}
.lv3ba__cta svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}
.lv3ba__cta:hover svg{transform:translateX(3px)}
@media(max-width:860px){.lv3ba__title mark{white-space:normal}}

/* ba: scroll-driven + button tabs */
.lv3ba{padding:0!important;height:calc(100vh + var(--n) * 38vh);position:relative}
.lv3ba__sticky{position:sticky;top:84px;height:calc(100vh - 84px);display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.lv3ba__head .lv3-title{font-size:clamp(1.8rem,2.8vw,2.6rem)}
.lv3ba__tabs{flex-wrap:wrap!important;justify-content:center!important;gap:10px!important;margin-top:24px!important;max-width:1000px!important}
.lv3ba__tab{height:42px!important;padding:0 18px 0 14px!important;background:#fff!important;border:1px solid #e2e8f0!important;border-radius:100px!important;color:#475569!important;box-shadow:0 1px 2px rgba(15,23,42,.05);transition:background .25s,color .25s,border-color .25s,box-shadow .25s,transform .2s!important}
.lv3ba__tab:hover{border-color:#bfd0f7!important;color:#1e293b!important;transform:translateY(-1px)}
.lv3ba__tab.on{background:#2563EB!important;border-color:#2563EB!important;color:#fff!important;box-shadow:0 8px 18px -10px rgba(37,99,235,.7)}
.lv3ba__prog{width:160px;height:3px;border-radius:3px;background:#e2e8f0;margin:18px auto 0;overflow:hidden}
.lv3ba__prog i{display:block;height:100%;background:#2563EB;border-radius:3px;transition:width .4s ease}
.lv3ba__body{margin-top:clamp(20px,3vh,40px)!important}
.lv3ba-phone{height:clamp(440px,calc(100vh - 380px),620px)!important;width:calc(clamp(440px,calc(100vh - 380px),620px) * .485)!important}
.lv3ba__copy.lv3ba-fade{animation:lv3baSlide .5s cubic-bezier(.2,.8,.2,1)}
@keyframes lv3baSlide{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media(max-width:860px){.lv3ba{height:auto;padding:64px 0!important}.lv3ba__sticky{position:static;height:auto;overflow:visible}.lv3ba__tabs{flex-wrap:nowrap!important;justify-content:flex-start!important;overflow-x:auto}.lv3ba__tab{flex:none}.lv3ba-phone{height:560px!important;width:280px!important}}
@media (prefers-reduced-motion:reduce){.lv3ba__copy.lv3ba-fade{animation:none}}

/* ba: phone left, text right */
.lv3ba__prog{display:none!important}
.lv3ba__body{grid-template-columns:auto minmax(0,1fr)!important;gap:72px!important;max-width:960px!important}
.lv3ba__phonewrap{order:-1;position:relative}
.lv3ba__phonewrap::before{content:"";position:absolute;left:50%;top:50%;width:420px;height:420px;translate:-50% -50%;border-radius:50%;background:#EFF6FF;z-index:0}
.lv3ba-phone{z-index:1}
.lv3ba__badge{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px 0 10px;border-radius:100px;background:#f1f5f9;color:#475569;font-size:.8rem;font-weight:700;margin-bottom:12px}
.lv3ba__badge svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}
.lv3ba__bubble{margin-bottom:0!important}
.lv3ba__title{margin-top:28px!important;line-height:1.25!important}
.lv3ba__fx li{gap:12px!important}
.lv3ba__ck{flex:none;width:28px;height:28px;border-radius:50%;background:#e8f0ff;display:grid;place-items:center}
.lv3ba__ck svg{width:15px!important;height:15px!important;stroke:#2563EB!important;stroke-width:3!important;background:none!important;padding:0!important}
.lv3ba__tabs{flex-wrap:nowrap!important;gap:8px!important}
.lv3ba__tab{height:40px!important;padding:0 14px 0 11px!important;font-size:.9rem!important;gap:6px!important}
.lv3ba__tab svg{width:15px!important;height:15px!important}
@media(max-width:1100px){.lv3ba__tabs{flex-wrap:wrap!important;max-width:620px!important}}
@media(max-width:860px){.lv3ba__body{grid-template-columns:1fr!important;gap:40px!important}.lv3ba__phonewrap::before{width:320px;height:320px}.lv3ba__tabs{flex-wrap:nowrap!important;max-width:none!important}}

/* ba: standalone message preview card */
.lv3ba__body{gap:60px!important;align-items:center!important}
.lv3ba__phonewrap::before{display:none!important}
.lv3bc{width:380px;max-width:100%;background:#fff;border:1px solid #E2E8F0;border-radius:24px;padding:20px;box-shadow:0 24px 48px -28px rgba(15,23,42,.22),0 2px 6px rgba(15,23,42,.04);display:flex;flex-direction:column;gap:14px}
.lv3bc__seg{display:grid;grid-template-columns:repeat(3,1fr);padding:4px;border-radius:100px;background:#f1f5f9}
.lv3bc__seg button{height:34px;border:0;border-radius:100px;background:none;color:#64748b;font-family:inherit;font-size:.84rem;font-weight:700;cursor:pointer;transition:background .25s,color .25s,box-shadow .25s}
.lv3bc__seg button.on{background:#fff;color:#0f172a;box-shadow:0 1px 3px rgba(15,23,42,.12)}
.lv3bc__hd{display:flex;align-items:center;gap:10px}
.lv3bc__hd>i{flex:none;width:38px;height:38px;border-radius:50%;background:#2563EB;color:#fff;font-style:normal;font-weight:800;display:grid;place-items:center}
.lv3bc__hd>div{display:flex;flex-direction:column;min-width:0}
.lv3bc__hd b{font-size:.95rem;color:#0f172a}
.lv3bc__hd small{font-size:.74rem;color:#64748b}
.lv3bc__tag{margin-left:auto;flex:none;padding:4px 10px;border-radius:100px;font-size:.72rem;font-weight:800}
.lv3bc__tag--sms{background:#f1f5f9;color:#64748b}
.lv3bc__tag--lms{background:#e8f0ff;color:#2563EB}
.lv3bc__tag--mms{background:#efeaff;color:#6d4aff}
.lv3bc__bub{background:#f1f5f9;border-radius:18px 18px 18px 6px;padding:14px 16px;overflow:hidden}
.lv3bc__bub p{white-space:pre-line;font-size:.9rem;line-height:1.55;color:#1e293b;word-break:keep-all}
.lv3bc__ban{position:relative;overflow:hidden;margin:-14px -16px 12px;height:130px;padding:20px;background:linear-gradient(135deg,var(--b1),var(--b2));color:#fff;display:flex;flex-direction:column;justify-content:flex-end}
.lv3bc__ban small{font-size:.72rem;font-weight:800;letter-spacing:.08em;opacity:.9}
.lv3bc__ban b{font-size:1.3rem;font-weight:800;letter-spacing:-.03em;margin-top:2px;position:relative;z-index:1}
.lv3bc__ban-o1,.lv3bc__ban-o2{position:absolute;border-radius:50%;background:rgba(255,255,255,.18)}
.lv3bc__ban-o1{width:140px;height:140px;right:-30px;top:-50px}
.lv3bc__ban-o2{width:70px;height:70px;right:70px;top:30px;background:rgba(255,255,255,.12)}
.lv3bc__done{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:100px;background:#ecfdf3;color:#15803d;font-size:.74rem;font-weight:800}
.lv3bc__done svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:860px){.lv3bc{width:100%;max-width:420px}}

/* ba: text left, card right, tighter spacing */
.lv3ba__body{grid-template-columns:minmax(0,1fr) auto!important}
.lv3ba__phonewrap{order:1!important}
.lv3ba__sticky{justify-content:flex-start!important;padding-top:56px;box-sizing:border-box}
.lv3ba__head .lv3-lead{margin-bottom:0}
.lv3ba__tabs{margin-top:44px!important}
.lv3ba__body{margin-top:clamp(28px,4vh,44px)!important}
.lv3ba__badge{margin-bottom:8px!important}
.lv3ba__title{margin-top:20px!important}
.lv3ba__fx{margin-top:17px!important;gap:7px!important}

/* ba: roomier text, fixed card height */
.lv3ba__body{margin-top:60px!important}
.lv3ba__badge{margin-bottom:12px!important}
.lv3ba__bubble{line-height:1.75!important}
.lv3ba__title{margin-top:28px!important;line-height:1.32!important}
.lv3ba__fx{margin-top:24px!important;gap:10px!important}
.lv3ba__fx li{line-height:1.6}
.lv3bc{height:460px;box-sizing:border-box}
.lv3bc__bub{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-start}
.lv3bc__done{margin-top:auto}

/* ba: click-only, one screen, slide-up entry */
.lv3ba{height:auto!important;min-height:calc(100vh - 84px);padding:0!important}
.lv3ba__sticky{position:relative!important;top:auto!important;height:auto!important;min-height:calc(100vh - 84px);overflow:visible!important;padding:56px 0 64px!important}
.lv3ba__sticky>.lv3-wrap{opacity:0;transform:translateY(80px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
.lv3ba--in .lv3ba__sticky>.lv3-wrap{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.lv3ba__sticky>.lv3-wrap{opacity:1;transform:none;transition:none}}

/* reviews: social proof cards */
.lv3-rv{display:flex;flex-direction:column;background:#fff;border:1px solid #e5e9f0;border-radius:20px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 12px 28px -20px rgba(15,23,42,.18)}
.lv3-rv:hover{box-shadow:0 2px 4px rgba(15,23,42,.05),0 24px 44px -24px rgba(15,23,42,.28)}
.lv3-rv .lv3-rv__tx{display:flex;flex-direction:column;flex:1;padding:30px 28px 26px}
.lv3-rv__kpi small{display:block;font-size:.9rem;font-weight:700;color:#64748b}
.lv3-rv__kpi strong{display:block;margin-top:4px;font-size:clamp(1.9rem,2.4vw,2.4rem);font-weight:800;letter-spacing:-.04em;line-height:1.15;color:#2563EB;white-space:nowrap}
.lv3-rv__meta{display:flex;align-items:center;gap:10px;margin-top:18px}
.lv3-rv__stars{color:#f5b301;font-size:1rem;letter-spacing:2px}
.lv3-rv .lv3-rv__tag{background:#eaf1ff;color:#1d4ed8;padding:4px 11px;font-size:.76rem}
.lv3-rv .lv3-rv__tx h3{margin-top:16px;font-size:clamp(1.06rem,1.25vw,1.2rem);font-weight:700;line-height:1.55;color:#1e293b;flex:1}
.lv3-rv .lv3-rv__tx>small{margin-top:20px;padding-top:16px;border-top:1px solid #eef1f5;font-size:.86rem}

/* flow removed: tighten reviews → ad rules join */
.lv3-rvh__sticky{padding-bottom:clamp(40px,6vh,64px)}
.lv3-rvh+.lv3x{padding-top:clamp(56px,7vw,88px)}

/* tighten vertical rhythm */
.lv3-root section.lv3-block{padding:clamp(56px,7vw,96px) 0}
.lv3-root section.lv3-rvh{padding:0}
.lv3-rvh__sticky{min-height:0!important;padding-top:clamp(40px,6vh,64px)!important}
.lv3ba__sticky{min-height:0!important;padding-bottom:clamp(40px,6vh,56px)!important}
.lv3ba{min-height:0!important}
.lv3x{padding:clamp(56px,7vw,96px) 0}

/* ba → reviews breathing room */
.lv3ba__sticky{padding-bottom:clamp(72px,9vw,120px)!important}
.lv3-root section.lv3-rvh{padding:0!important}
.lv3-rvh__sticky{max-height:none!important;min-height:calc(100vh - 84px)!important;overflow:hidden;justify-content:center!important;padding-top:clamp(56px,9vh,96px)!important;padding-bottom:clamp(40px,7vh,80px)!important}
@media(max-height:820px){.lv3-rvh__sticky{padding-top:clamp(40px,8vh,64px)!important;padding-bottom:24px!important}.lv3-rvh .lv3-rv__viewport{margin-top:20px!important}.lv3-rv .lv3-rv__tx{padding:22px 22px 18px!important}.lv3-rv .lv3-rv__tx h3{margin-top:10px!important}.lv3-rv .lv3-rv__tx>small{margin-top:12px!important;padding-top:10px!important}.lv3-rv__meta{margin-top:10px!important}}
@media(max-height:620px){.lv3-rvh__sticky{padding-top:28px!important}.lv3-rv__kpi strong{font-size:1.6rem!important}.lv3-rvh .lv3-rv__nav{display:none}}

/* reviews: centered cards, sent badge, button tags */
.lv3-rv .lv3-rv__tx{align-items:center;text-align:center;padding:40px 32px!important}
.lv3-rv__sent{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:100px;background:#EFF6FF;color:#2563EB;font-size:.78rem;font-weight:700;margin-bottom:18px}
.lv3-rv__sent svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3-rv__meta{flex-direction:column;gap:12px!important;margin-top:14px!important}
.lv3-rv .lv3-rv__tag{order:-1;display:inline-flex;align-items:center;height:34px;padding:0 18px!important;border-radius:100px;background:#F8FAFC!important;border:1px solid #E2E8F0;color:#1e293b!important;font-size:.86rem!important;font-weight:600!important;box-shadow:0 1px 0 #fff inset,0 2px 4px rgba(15,23,42,.06),0 1px 1px rgba(15,23,42,.04)}
.lv3-rv .lv3-rv__tx h3{margin-top:18px!important}
.lv3-rv .lv3-rv__tx>small{align-self:stretch}
@media(max-height:820px){.lv3-rv .lv3-rv__tx{padding:28px 24px!important}.lv3-rv__sent{margin-bottom:12px}}

/* reviews: toss-style static KPI grid */
.lv3-root section.lv3-rvh{height:auto!important}
.lv3-rvh__sticky{position:relative!important;top:auto!important;min-height:0!important;padding:clamp(64px,8vw,104px) 0!important}
.lv3-rvh .lv3-rv__viewport{max-width:1200px;margin:clamp(36px,4vw,52px) auto 0!important;padding:0 clamp(16px,3vw,32px);overflow:visible}
.lv3-rvh .lv3-rv__track{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px!important;transform:none!important;overflow:visible!important;padding:0!important;width:auto!important}
.lv3-rvh .lv3-rv{width:auto!important;min-width:0!important;flex:none!important}
.lv3-rvh .lv3-rv:nth-child(1),.lv3-rvh .lv3-rv:nth-child(3),.lv3-rvh .lv3-rv:nth-child(7),.lv3-rvh .lv3-rv:nth-child(8){display:none}
.lv3-rvh .lv3-rv__nav{display:none!important}
.lv3-rv{border:1px solid #eef1f5!important;border-radius:24px!important;box-shadow:0 2px 6px rgba(15,23,42,.03),0 18px 40px -28px rgba(15,23,42,.18)!important}
.lv3-rv .lv3-rv__tx{padding:44px 28px 36px!important}
.lv3-rv__kpi strong{font-size:clamp(2rem,2.6vw,2.5rem)!important;font-weight:800;color:#2563EB;margin:0}
.lv3-rv__meta{flex-direction:column!important;gap:12px!important;margin-top:16px!important}
.lv3-rv .lv3-rv__tag{order:0!important;height:28px!important;padding:0 14px!important;background:none!important;border:1px solid #E2E8F0!important;box-shadow:none!important;color:#64748b!important;font-size:.8rem!important;font-weight:600!important}
.lv3-rv .lv3-rv__tx h3{margin-top:24px!important;font-size:1.06rem!important;font-weight:600!important;line-height:1.6!important;color:#334155!important}
.lv3-rv .lv3-rv__tx>small{border-top:0!important;padding-top:0!important;margin-top:14px!important;color:#94a3b8!important;font-weight:500!important}
@media(max-width:1000px){.lv3-rvh .lv3-rv__track{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.lv3-rvh .lv3-rv__track{grid-template-columns:1fr}}

/* ba: scroll + tab-switch staggered reveal */
.lv3ba__copy.lv3ba-fade{animation:none!important}
.lv3ba__body:not(.lv3ba-in) .lv3ba__copy>*,.lv3ba__body:not(.lv3ba-in) .lv3bc{opacity:0}
.lv3ba-in .lv3ba__copy>.lv3ba__badge,.lv3ba-in .lv3ba__copy>.lv3ba__bubble,.lv3ba-in .lv3ba__copy>.lv3ba__title,.lv3ba-in .lv3ba__fx li{animation:lv3baUp .6s cubic-bezier(.16,1,.3,1) both}
.lv3ba-in .lv3ba__copy>.lv3ba__fx{opacity:1}
.lv3ba-in .lv3ba__copy>.lv3ba__bubble{animation-delay:.08s}
.lv3ba-in .lv3ba__copy>.lv3ba__title{animation-delay:.18s}
.lv3ba-in .lv3ba__fx li:nth-child(1){animation-delay:.3s}
.lv3ba-in .lv3ba__fx li:nth-child(2){animation-delay:.38s}
.lv3ba-in .lv3bc{animation:lv3baSide .7s cubic-bezier(.16,1,.3,1) .12s both}
@keyframes lv3baUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes lv3baSide{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lv3ba__copy>*,.lv3ba__fx li,.lv3bc{opacity:1!important;animation:none!important}}

.lv3bc__ban--ph{height:170px;background-color:var(--b1);background-size:cover;background-position:center}
.lv3bc__ban--ph .lv3bc__ban-o1,.lv3bc__ban--ph .lv3bc__ban-o2{display:none}
.lv3bc__ban--ph small,.lv3bc__ban--ph b{text-shadow:0 1px 8px rgba(0,0,0,.35)}

/* section rhythm */
.lv3-root .lv3x{padding:clamp(72px,8vw,112px) 0!important}
.lv3-root .lv3x:not(.lv3x-soft):not(.lv3x-zebra):not(.lv3fg)+.lv3x:not(.lv3x-soft):not(.lv3x-zebra):not(.lv3x-faqsec){padding-top:0!important}
.lv3-root .lv3x+.lv3-notice-sec{padding-top:0!important;padding-bottom:clamp(72px,8vw,112px)!important}

/* zebra + mini CTA */
.lv3-root .lv3-rvsec,.lv3-root .lv3-rvh,.lv3-root .lv3x-zebra{background:#F8FAFC!important}
.lv3-mcta{background:#F8FAFC;padding:0 clamp(16px,3vw,32px) clamp(72px,8vw,112px)}
.lv3-mcta__box{max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:32px;flex-wrap:wrap;padding:clamp(40px,5vw,64px) clamp(28px,5vw,72px);border-radius:28px;background:linear-gradient(120deg,#1d4ed8 0%,#2563EB 45%,#3b82f6 100%);color:#fff;box-shadow:0 30px 60px -36px rgba(37,99,235,.7)}
.lv3-mcta__tx{min-width:0}
.lv3-mcta__tx h2{margin:0;font-size:clamp(1.6rem,2.6vw,2.3rem);font-weight:800;letter-spacing:-.04em;line-height:1.3;color:#fff;word-break:keep-all;text-wrap:balance}
.lv3-mcta__tx p{margin:10px 0 0;font-size:clamp(1rem,1.2vw,1.12rem);color:rgba(255,255,255,.88)}
.lv3-mcta__btn{flex:none;display:inline-flex;align-items:center;gap:10px;height:60px;padding:0 30px;border:0;border-radius:14px;background:#fff;color:#1d4ed8;font-family:inherit;font-size:1.08rem;font-weight:800;cursor:pointer;transition:translate .25s,box-shadow .25s}
.lv3-mcta__btn:hover{translate:0 -2px;box-shadow:0 14px 28px -14px rgba(0,0,0,.35)}
.lv3-mcta__btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:700px){.lv3-mcta__box{flex-direction:column;align-items:flex-start}.lv3-mcta__btn{width:100%;justify-content:center}}

/* FAQ + notice unified */
.lv3-root .lv3x-faq,.lv3-root .lv3-nsplit__grid{max-width:1240px!important;margin:0 auto;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.6fr)!important;gap:clamp(32px,5vw,80px)!important;align-items:start}
.lv3-root .lv3x-faq h2,.lv3-root .lv3-nsplit__h2{margin:0;font-size:clamp(1.9rem,3.2vw,2.9rem)!important;font-weight:800;letter-spacing:-.045em;line-height:1.25;color:var(--text);word-break:keep-all}
.lv3-root .lv3x-faq .lv3-lead,.lv3-root .lv3-nsplit__side .lv3-lead{margin-top:14px!important;font-size:clamp(1rem,1.2vw,1.12rem)!important;line-height:1.65}
.lv3-root .lv3x-faq .lv3x-tag,.lv3-root .lv3-nsplit__side .lv3x-tag{display:inline-block;margin-bottom:12px}
.lv3-root .lv3x-qa summary,.lv3-root .lv3-nsplit .lv3-ntc__t{font-size:1.02rem!important;font-weight:700}
.lv3-root .lv3x-qa details>summary{padding-top:18px;padding-bottom:18px}
.lv3-root .lv3-nsplit .lv3-ntc{padding:18px 24px;min-height:62px}
@media(max-width:900px){.lv3-root .lv3x-faq,.lv3-root .lv3-nsplit__grid{grid-template-columns:1fr!important}}

/* features: SaaS window stage + card tabs */
.lv3-tf .lv3-tf__wrap{display:grid!important;grid-template-columns:minmax(0,4.5fr) minmax(0,5.5fr)!important;gap:clamp(32px,4vw,64px)!important;align-items:center!important;max-width:1280px}
.lv3-tf .lv3-stage{background:#F1F5F9!important;border-radius:28px!important;padding:32px!important;position:relative}
.lv3-tf .lv3-stage::before,.lv3-tf .lv3-stage::after{display:none!important}
.lv3-tf .lv3-dev{position:relative;transform:none!important}
.lv3-tf .lv3-monitor{display:flex!important;flex-direction:column;background:none!important;border:0!important;padding:0!important;border-radius:16px!important;box-shadow:0 30px 60px -30px rgba(15,23,42,.28),0 8px 20px -12px rgba(15,23,42,.12)!important;width:100%!important;max-width:none!important;aspect-ratio:auto!important}
.lv3-tf .lv3-monitor::after{display:none!important}
.lv3-tf .lv3-monitor::before{content:""!important;display:block!important;position:static!important;flex:none;width:auto!important;height:34px!important;border-radius:16px 16px 0 0!important;border:1px solid #E2E8F0!important;border-bottom:1px solid #EEF2F6!important;background:radial-gradient(circle at 20px 17px,#ff6b62 4.5px,transparent 5px),radial-gradient(circle at 38px 17px,#ffc44d 4.5px,transparent 5px),radial-gradient(circle at 56px 17px,#3ccf63 4.5px,transparent 5px),#fff!important;transform:none!important;opacity:1!important}
.lv3-tf .lv3-monitor__display{border-radius:0 0 16px 16px!important;border:1px solid #E2E8F0!important;border-top:0!important;background:#fff!important;box-shadow:none!important;margin:0!important;overflow:hidden}
.lv3-tf .lv3-float{right:-22px!important;left:auto!important;bottom:-24px!important;top:auto!important;padding:16px 22px 16px 16px!important;gap:14px!important;border-radius:18px!important;background:#fff!important;border:1.5px solid #2563EB!important;box-shadow:0 26px 50px -18px rgba(37,99,235,.42),0 6px 14px rgba(15,23,42,.08)!important;z-index:5}
.lv3-tf .lv3-float__ic{width:42px!important;height:42px!important;border-radius:12px!important}
.lv3-tf .lv3-float__tx b{font-size:1.06rem!important}
.lv3-tf .lv3-float__tx small{font-size:.82rem!important}
.lv3-tf .lv3-tf__list{border-left:0!important;padding-left:0!important;display:flex;flex-direction:column;gap:10px}
.lv3-tf .lv3-tf__list::before,.lv3-tf .lv3-tf__list::after,.lv3-tf .lv3-tf__item::before,.lv3-tf .lv3-tf__item::after{display:none!important}
.lv3-tf .lv3-tf__item{opacity:1!important;filter:none!important;margin:0!important;padding:14px 18px!important;border:1.5px solid transparent!important;border-radius:16px!important;background:transparent!important;cursor:pointer;transition:background .3s,border-color .3s,box-shadow .3s}
.lv3-tf .lv3-tf__item:hover{background:#F8FAFC!important}
.lv3-tf .lv3-tf__head,.lv3-tf .lv3-tf__head span{color:#475569!important;font-weight:600!important;opacity:1!important}
.lv3-tf .lv3-tf__ic{flex:none;width:42px!important;height:42px!important;border-radius:50%!important;background:#F1F5F9!important;color:#64748B!important;display:grid!important;place-items:center;border:0!important;box-shadow:none!important}
.lv3-tf .lv3-tf__ic svg{stroke:currentColor!important}
.lv3-tf .lv3-tf__item.lv3-cur{background:#fff!important;border-color:#BFDBFE!important;box-shadow:0 14px 32px -18px rgba(37,99,235,.35),0 2px 6px rgba(15,23,42,.04)!important}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__head,.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__head span{color:#0f172a!important;font-weight:800!important}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__ic{background:#2563EB!important;color:#fff!important}
.lv3-tf .lv3-tf__body p{color:#475569!important}
@media(max-width:900px){.lv3-tf .lv3-tf__wrap{grid-template-columns:1fr!important}.lv3-tf .lv3-float{right:-8px!important;bottom:-16px!important}.lv3-tf .lv3-stage{padding:18px!important}}

.lv3-tf .lv3-monitor::before{width:100%!important;align-self:stretch!important;box-sizing:border-box!important;left:auto!important;margin:0!important}
.lv3-tf .lv3-monitor__display{padding:0!important}
.lv3-tf .lv3-monitor__display::after,.lv3-tf .lv3-monitor__display::before,.lv3-tf .lv3-dev::after,.lv3-tf .lv3-dev::before{display:none!important}
.lv3-tf .lv3-monitor__display .lv3-shot{display:block;width:100%;border-radius:0!important}

/* features: dark navy theme */
.lv3-root .lv3-features{background:#0B1120!important;height:420vh!important}
.lv3-tf .lv3-fsticky{background:radial-gradient(60% 70% at 75% 50%,rgba(37,99,235,.16),transparent 70%),#0B1120}
.lv3-tf .lv3-tf__eyebrow{color:#3B82F6!important}
.lv3-tf .lv3-tf__title,.lv3-tf .lv3-tf__title *{color:#fff!important}
.lv3-tf .lv3-tf__list{gap:6px!important}
.lv3-tf .lv3-tf__item{padding:16px 24px!important;border:1px solid transparent!important;border-radius:16px!important;background:transparent!important;box-shadow:none!important}
.lv3-tf .lv3-tf__item:hover{background:rgba(30,41,59,.4)!important}
.lv3-tf .lv3-tf__item.lv3-cur{padding:20px 24px!important;background:rgba(30,41,59,.7)!important;border-color:rgba(255,255,255,.1)!important;box-shadow:0 20px 40px -24px rgba(0,0,0,.6)!important}
.lv3-tf .lv3-tf__head,.lv3-tf .lv3-tf__head span{color:#64748B!important;font-weight:700!important}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__head,.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__head span{color:#fff!important}
.lv3-tf .lv3-tf__num{width:32px!important;height:32px!important;border-radius:50%!important;background:rgba(51,65,85,.6)!important;border:1px solid rgba(255,255,255,.08)!important;color:#94A3B8!important;font-size:.88rem;font-weight:800;font-style:normal;display:grid!important;place-items:center}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__num{background:#2563EB!important;border-color:#2563EB!important;color:#fff!important}
.lv3-tf .lv3-tf__body{padding-left:44px!important}
.lv3-tf .lv3-tf__body p{color:#64748B!important;font-size:.92rem!important;margin-top:4px!important}
.lv3-tf .lv3-tf__item:not(.lv3-cur) .lv3-tf__body p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lv3-tf .lv3-tf__item:not(.lv3-cur) .lv3-tf__body p br{display:none}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__body p{color:#94A3B8!important}
.lv3-tf .lv3-stage{background:none!important;padding:0!important;border-radius:0!important}
.lv3-tf .lv3-monitor{border:8px solid #1E293B!important;border-radius:32px!important;background:#fff!important;overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.06),0 30px 90px -40px rgba(37,99,235,.45)!important}
.lv3-tf .lv3-monitor::before{display:none!important}
.lv3-tf .lv3-monitor__display{border:0!important;border-radius:0!important}
.lv3-tf .lv3-phone{border-color:#1E293B!important;box-shadow:0 40px 80px -30px rgba(0,0,0,.75),0 30px 90px -40px rgba(37,99,235,.45)!important}
.lv3-tf .lv3-float{border:1px solid rgba(37,99,235,.6)!important}
.lv3-adbub{text-align:left;line-height:1.55}
.lv3-adtag{color:#2563EB;font-weight:800}
.lv3-adopt{color:#2563EB;font-weight:700}
@media(max-width:900px){.lv3-tf .lv3-tf__body{padding-left:0!important}}

/* core features: 3x2 bordered grid */
.lv3-root .lv3x-fg6{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:0!important;max-width:1160px;margin:0 auto;background:#fff;border:1px solid #E2E8F0;border-radius:24px;overflow:hidden}
.lv3x-fg6 .lv3x-fc{background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:36px 32px 40px!important;border-right:1px solid #E2E8F0!important;border-bottom:1px solid #E2E8F0!important;text-align:left;transition:background .3s}
.lv3x-fg6 .lv3x-fc:hover{background:#F8FAFC!important;transform:none!important}
.lv3x-fg6 .lv3x-fc:nth-child(3n){border-right:0!important}
.lv3x-fg6 .lv3x-fc:nth-last-child(-n+3){border-bottom:0!important}
.lv3x-fg6 .lv3x-fc>i{width:44px;height:44px;border-radius:12px;background:#EFF4FF;color:#2563EB;display:grid;place-items:center;margin-bottom:28px}
.lv3x-fg6 .lv3x-fc>i svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lv3x-fg6 .lv3x-fc h4{margin:0;font-size:1.12rem;font-weight:800;letter-spacing:-.02em;color:#0f172a}
.lv3x-fg6 .lv3x-fc p{margin:10px 0 0;font-size:.95rem;line-height:1.65;color:#64748b;word-break:keep-all}
@media(max-width:900px){.lv3-root .lv3x-fg6{grid-template-columns:1fr 1fr!important}.lv3x-fg6 .lv3x-fc{border-right:1px solid #E2E8F0!important;border-bottom:1px solid #E2E8F0!important}.lv3x-fg6 .lv3x-fc:nth-child(2n){border-right:0!important}.lv3x-fg6 .lv3x-fc:nth-last-child(-n+2){border-bottom:0!important}}
@media(max-width:560px){.lv3-root .lv3x-fg6{grid-template-columns:1fr!important}.lv3x-fg6 .lv3x-fc{border-right:0!important;border-bottom:1px solid #E2E8F0!important}.lv3x-fg6 .lv3x-fc:last-child{border-bottom:0!important}}

/* features: richer content */
.lv3-tf .lv3-tf__wrap{grid-template-columns:minmax(0,4fr) minmax(0,6fr)!important}
.lv3-tf__sub{margin:16px 0 0;color:#94A3B8;font-size:clamp(.95rem,1.1vw,1.05rem);line-height:1.65;word-break:keep-all}
.lv3-tf .lv3-tf__list{margin-top:clamp(20px,3vh,32px)!important}
.lv3-tf__chips{list-style:none;margin:0;padding:0;display:none;flex-wrap:wrap;gap:6px}
.lv3-tf .lv3-tf__item.lv3-cur .lv3-tf__chips{display:flex;margin-top:12px}
.lv3-tf__chips li{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:100px;background:rgba(37,99,235,.14);border:1px solid rgba(59,130,246,.3);color:#93C5FD;font-size:.76rem;font-weight:700;white-space:nowrap}
.lv3-tf__chips svg{width:12px;height:12px;fill:none;stroke:#3B82F6;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3-tf .lv3-dev{position:relative}
.lv3-wg{position:absolute;z-index:7;width:236px;background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 24px 50px -18px rgba(0,0,0,.6),0 0 0 1px rgba(15,23,42,.06);color:#0f172a;font-size:.8rem;text-align:left;opacity:0;translate:0 14px;transition:opacity .5s ease .15s,translate .6s cubic-bezier(.16,1,.3,1) .15s}
.lv3-frow.lv3-on .lv3-wg{opacity:1;translate:0 0}
.lv3-frow.lv3-on .lv3-wg--br{transition-delay:.3s}
.lv3-wg--tl{left:-44px;top:-30px}
.lv3-wg--br{right:-36px;bottom:-34px}
.lv3-wg--l{left:-190px;top:38%;width:210px}
.lv3-wg__hd{font-size:.78rem;font-weight:800;color:#0f172a;margin-bottom:10px}
.lv3-wg__ta{padding:10px 12px;border:1px solid #E2E8F0;border-radius:10px;line-height:1.5;color:#334155;font-size:.78rem}
.lv3-wg__ta b{color:#2563EB}
.lv3-wg__row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;color:#64748b;font-size:.74rem}
.lv3-wg__chk{display:inline-flex;align-items:center;gap:4px}
.lv3-wg__chk i{width:11px;height:11px;border:1.5px solid #CBD5E1;border-radius:3px}
.lv3-wg__gauge{height:5px;border-radius:5px;background:#E2E8F0;margin-top:8px;overflow:hidden}
.lv3-wg__gauge i{display:block;height:100%;border-radius:5px;background:#2563EB}
.lv3-wg__types{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}
.lv3-wg__types span{padding:3px 8px;border-radius:100px;font-size:.68rem;font-weight:700;color:#93A3BC;background:#F1F5F9}
.lv3-wg__types span.on{background:#0f172a;color:#fff}
.lv3-wg__sch{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #E2E8F0;border-radius:10px;margin-top:6px}
.lv3-wg__sch b{font-weight:800}
.lv3-wg__sch span:not(.lv3-wg__btn){flex:1;color:#475569}
.lv3-wg__btn{padding:3px 8px;border-radius:6px;background:#EFF4FF;color:#2563EB;font-size:.68rem;font-weight:800}
.lv3-wg__btn.g{background:#F1F5F9;color:#64748b}
.lv3-wg__btn.p{background:#2563EB;color:#fff}
.lv3-wg--note{display:flex;align-items:center;gap:12px;width:auto;min-width:230px;border:1.5px solid #2563EB}
.lv3-wg--note b{display:block;font-size:.9rem;font-weight:800}
.lv3-wg--note small{color:#64748b;font-size:.74rem}
.lv3-wg__ic{flex:none;width:38px;height:38px;border-radius:11px;background:#2563EB;color:#fff;display:grid;place-items:center}
.lv3-wg__ic--ok{background:#16a34a}
.lv3-wg__ic svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.lv3-wg__tpl{display:flex;flex-direction:column;gap:6px}
.lv3-wg__tpl span{padding:7px 10px;border-radius:10px;background:#F1F5F9;color:#334155;font-weight:600}
.lv3-wg__bars{display:flex;align-items:flex-end;gap:7px;height:80px}
.lv3-wg__bars>div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}
.lv3-wg__bars i{width:100%;border-radius:4px;background:#DBE6FE}
.lv3-wg__bars .on i{background:#2563EB}
.lv3-wg__bars span{font-size:.64rem;color:#94a3b8}
.lv3-wg__cap{margin-top:8px;font-size:.72rem;font-weight:700;color:#2563EB}
.lv3-wg__big{font-size:1.8rem;font-weight:800;letter-spacing:-.03em;color:#2563EB;line-height:1.1}
.lv3-wg__big em{font-style:normal;font-size:1rem;margin-left:2px}
.lv3-wg__tg{display:flex;align-items:center;justify-content:space-between;padding:7px 0;border-top:1px solid #F1F5F9;color:#334155;font-weight:600}
.lv3-wg__tg:first-of-type{border-top:0}
.lv3-wg__tg i{position:relative;width:30px;height:17px;border-radius:17px;background:#2563EB}
.lv3-wg__tg i::after{content:"";position:absolute;right:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#fff}
@media(max-width:1200px){.lv3-wg--l{left:-120px}}
@media(max-width:900px){.lv3-wg--tl,.lv3-wg--l{display:none}.lv3-wg--br{right:-6px;bottom:-14px;transform:scale(.88);transform-origin:right bottom}}
@media (prefers-reduced-motion:reduce){.lv3-wg{opacity:1;translate:none;transition:none}}

.lv3-tf__sub{text-wrap:balance}
.lv3-wg--l{left:auto!important;right:-48px;top:-26px!important}
@media(max-width:900px){.lv3-wg--l{display:none}}

/* feature cards 3x2 */
.lv3-root .lv3fg{background:#fff!important}
.lv3fg__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;max-width:1200px;margin:0 auto}
.lv3fg__card{display:flex;flex-direction:column;background:#fff;border:1px solid #E2E8F0;border-radius:24px;padding:32px;text-align:left;transition:translate .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.lv3fg__card:hover{translate:0 -4px;box-shadow:0 24px 48px -28px rgba(15,23,42,.22)}
.lv3fg__card h3{margin:0;font-size:1.18rem;font-weight:800;letter-spacing:-.03em;color:#0f172a}
.lv3fg__card>p{margin:10px 0 0;font-size:.95rem;line-height:1.6;color:#64748b;word-break:keep-all;min-height:3.2em}
.lv3fg__ui{margin-top:24px;flex:1;background:#F8FAFC;border-radius:16px;padding:18px;display:flex;flex-direction:column;justify-content:center;min-height:210px}
.lv3fg__bars{display:flex;align-items:flex-end;gap:10px;height:170px}
.lv3fg__bars>div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:8px}
.lv3fg__bars i{width:100%;border-radius:8px;background:#DBE6FE;transition:height .8s cubic-bezier(.2,.8,.2,1)}
.lv3fg__bars .on i{background:#2563EB}
.lv3fg__bars>div>span{font-size:.76rem;color:#94a3b8}
.lv3fg__bars>.on>span{color:#2563EB;font-weight:800}
.lv3fg__list{display:flex;flex-direction:column;gap:8px}
.lv3fg__row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:#fff;border:1px solid #E2E8F0;border-radius:12px;font-size:.88rem}
.lv3fg__row b{font-weight:800;color:#0f172a;flex:none}
.lv3fg__row>span{flex:1;min-width:0;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lv3fg__row em{font-style:normal;flex:none;padding:3px 10px;border-radius:100px;background:#EFF4FF;color:#2563EB;font-size:.74rem;font-weight:800}
.lv3fg__tg i{flex:none;position:relative;width:36px;height:20px;border-radius:20px;background:#2563EB}
.lv3fg__tg i::after{content:"";position:absolute;right:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}
.lv3fg__done,.lv3fg__badge{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:6px 12px;border-radius:100px;background:#ecfdf3;color:#15803d;font-size:.78rem;font-weight:800}
.lv3fg__done svg,.lv3fg__badge svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3fg__ta{width:100%;box-sizing:border-box;resize:none;padding:12px 14px;border:1px solid #E2E8F0;border-radius:12px;background:#fff;font-family:inherit;font-size:.88rem;line-height:1.5;color:#1e293b;outline:none}
.lv3fg__ta:focus{border-color:#93C5FD;box-shadow:0 0 0 3px rgba(37,99,235,.12)}
.lv3fg__meta{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;font-size:.8rem;color:#64748b}
.lv3fg__meta label{display:inline-flex;align-items:center;gap:5px;cursor:pointer}
.lv3fg__gauge{height:6px;border-radius:6px;background:#E2E8F0;margin-top:8px;overflow:hidden}
.lv3fg__gauge i{display:block;height:100%;border-radius:6px;background:#2563EB;transition:width .3s}
.lv3fg__gauge--ok i{background:#16a34a}
.lv3fg__types{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.lv3fg__types>span{padding:4px 10px;border-radius:100px;font-size:.74rem;font-weight:700;color:#94a3b8;background:#fff;border:1px solid #E2E8F0;transition:all .25s}
.lv3fg__types>span.on{background:#2563EB;border-color:#2563EB;color:#fff}
.lv3fg__rate{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap}
.lv3fg__rate small{display:block;font-size:.78rem;color:#64748b;font-weight:600}
.lv3fg__rate b{font-size:2.2rem;font-weight:800;letter-spacing:-.04em;color:#2563EB;line-height:1.1}
.lv3fg__rate b em{font-style:normal;font-size:1.1rem;margin-left:2px}
.lv3fg__api{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:16px;padding:10px 12px;border-radius:10px;background:#0f172a;color:#cbd5e1;font-size:.76rem}
.lv3fg__api code{color:#93C5FD;font-family:ui-monospace,Menlo,monospace}
@media(max-width:1000px){.lv3fg__grid{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.lv3fg__grid{grid-template-columns:1fr}.lv3fg__card{padding:24px}}

.lv3-root .lv3fg__head{max-width:none!important}
.lv3fg__head .lv3-title{white-space:nowrap;font-size:clamp(1.6rem,3.2vw,2.9rem)!important}
.lv3fg__head .lv3-lead{white-space:nowrap;max-width:none!important}
@media(max-width:760px){.lv3fg__head .lv3-title,.lv3fg__head .lv3-lead{white-space:normal;text-wrap:balance}}
.lv3fg__ui{min-height:0!important;height:250px;flex:none!important;justify-content:center;box-sizing:border-box}
.lv3fg__card>p{min-height:3.2em}
.lv3fg__feat{display:flex;flex-direction:column;gap:8px;margin-top:14px;padding:12px;background:#fff;border:1px solid #E2E8F0;border-radius:12px}
.lv3fg__feat>span{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:5px 11px;border-radius:100px;background:#EFF4FF;color:#2563EB;font-size:.78rem;font-weight:800}
.lv3fg__feat svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3fg__bars{height:180px!important}

/* reviews: dark theme */
.lv3-root .lv3-rvsec,.lv3-root .lv3-rvh,.lv3-root .lv3-rvh .lv3-rvh__sticky{background:#0F172A!important}
.lv3-rvh .lv3-title,.lv3-rvh h2,.lv3-rvh h2 *{color:#FFFFFF!important}
.lv3-rvh .lv3-lead,.lv3-rvh .lv3-lead *{color:#94A3B8!important}
.lv3-rvh .lv3-rv{background:#1E293B!important;border:1px solid rgba(255,255,255,.1)!important;box-shadow:0 24px 48px -28px rgba(0,0,0,.6)!important}
.lv3-rvh .lv3-rv:hover{border-color:rgba(96,165,250,.35)!important}
.lv3-rvh .lv3-rv__kpi strong{color:#60A5FA!important}
.lv3-rvh .lv3-rv .lv3-rv__tx h3{color:#F8FAFC!important}
.lv3-rvh .lv3-rv .lv3-rv__tag{border-color:rgba(255,255,255,.18)!important;color:#CBD5E1!important;background:rgba(255,255,255,.04)!important}
.lv3-rvh .lv3-rv .lv3-rv__tx>small{color:#94A3B8!important}

/* reviews: glassmorphism dark */
.lv3-root .lv3-rvh .lv3-rvh__sticky{background:radial-gradient(50% 60% at 20% 30%,rgba(59,130,246,.18),transparent 70%),radial-gradient(45% 55% at 85% 75%,rgba(99,102,241,.14),transparent 70%),#0B1120!important}
.lv3-rvh .lv3-rv{background:rgba(255,255,255,.03)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 30px 60px -36px rgba(0,0,0,.7)!important}
.lv3-rvh .lv3-rv:hover{border-color:rgba(96,165,250,.3)!important;background:rgba(255,255,255,.05)!important}
.lv3-rvh .lv3-rv .lv3-rv__tx{padding:52px 28px 44px!important}
.lv3-rvh .lv3-rv__kpi strong{font-weight:800!important;background:linear-gradient(180deg,#93C5FD 0%,#60A5FA 45%,#3B82F6 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent;text-shadow:none;filter:drop-shadow(0 0 18px rgba(59,130,246,.45))}
.lv3-rvh .lv3-rv .lv3-rv__tag{background:rgba(59,130,246,.1)!important;color:#60A5FA!important;border:0!important;border-radius:100px!important;height:26px!important;padding:0 12px!important;font-size:.78rem!important;font-weight:700!important}
.lv3-rvh .lv3-rv .lv3-rv__tx h3{color:#F8FAFC!important;margin-top:28px!important}
.lv3-rvh .lv3-rv .lv3-rv__tx>small{color:#94A3B8!important;margin-top:18px!important}
@media(max-height:820px){.lv3-rvh .lv3-rv .lv3-rv__tx{padding:36px 24px 30px!important}}

/* global scroll reveal */
.lv3-sr{opacity:0;translate:0 28px;transition:opacity .7s ease var(--sr-d,0ms),translate .9s cubic-bezier(.16,1,.3,1) var(--sr-d,0ms)}
.lv3-sr.lv3-sr-in{opacity:1;translate:0 0}

/* responsive pass */
@media(max-width:1024px){
.lv3ba__body{grid-template-columns:minmax(0,1fr)!important;gap:36px!important;justify-items:center}
.lv3ba__copy{text-align:left;width:100%;max-width:560px}
.lv3ba__phonewrap{order:2!important;width:100%;display:flex;justify-content:center}
.lv3fg__grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.lv3-rvh .lv3-rv__track{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.lv3-nsplit,.lv3x-faq{grid-template-columns:minmax(0,1fr)!important;gap:28px!important}
.lv3x-steps{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:16px!important}
}
@media(max-width:760px){
.lv3-root .lv3-block,.lv3-root section.lv3-rvh .lv3-rvh__sticky{padding-top:56px!important;padding-bottom:56px!important}
.lv3-title,.lv3-root h2{font-size:clamp(1.5rem,6.4vw,2rem)!important;line-height:1.3!important;white-space:normal!important;text-wrap:balance}
.lv3-lead{font-size:.98rem!important;white-space:normal!important}
.lv3ba__tabs{flex-wrap:nowrap!important;overflow-x:auto;justify-content:flex-start!important;padding:0 16px 6px!important;margin-left:-16px;margin-right:-16px;scrollbar-width:none}
.lv3ba__tabs::-webkit-scrollbar{display:none}
.lv3ba__tab{flex:none}
.lv3ba__title{font-size:1.6rem!important}
.lv3ba__bubble{font-size:16px!important}
.lv3bc{width:100%!important;max-width:400px;padding:16px!important}
.lv3fg__grid{grid-template-columns:minmax(0,1fr)!important;gap:16px!important}
.lv3fg__card{padding:24px!important}
.lv3fg__ui{height:auto!important;min-height:220px!important}
.lv3fg__card>p{min-height:0!important}
.lv3-rvh .lv3-rv__track{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
.lv3-rvh .lv3-rv .lv3-rv__tx{padding:36px 24px 30px!important}
.lv3x-steps{grid-template-columns:minmax(0,1fr)!important}
.lv3-ntc{flex-wrap:wrap;row-gap:4px}
.lv3-cta-photo h2{font-size:clamp(1.6rem,7vw,2.2rem)!important}
.lv3-cta-photo .lv3-btn{width:100%;justify-content:center}
}
@media(max-width:420px){
.lv3bc__seg button{font-size:.8rem}
.lv3bc__hd small{display:none}
.lv3ba__fx li{font-size:.94rem!important}
}

/* feature grid: 3 minimal cards */
.lv3fg--3 .lv3fg__grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:28px!important;max-width:1200px;margin:0 auto}
.lv3fg--3 .lv3fg__card{padding:44px 40px 40px!important;border-radius:28px!important;border:1px solid #E5E8EB!important;box-shadow:none!important}
.lv3fg--3 .lv3fg__card>h3{font-size:1.4rem!important;letter-spacing:-.035em}
.lv3fg--3 .lv3fg__card>p{margin-top:12px!important;min-height:4.8em!important;font-size:1rem!important;line-height:1.65!important;color:#6B7684!important}
.lv3fg--3 .lv3fg__ui{height:auto!important;min-height:0!important;margin-top:32px!important;padding:28px!important;border-radius:20px!important;background:#F9FAFB!important}
.lv3fg__w{display:flex;flex-direction:column;gap:6px}
.lv3fg__w-top{display:flex;align-items:center;justify-content:space-between}
.lv3fg__w-top small{font-size:.88rem;color:#6B7684;font-weight:600}
.lv3fg__w-top em{font-style:normal;padding:4px 10px;border-radius:100px;background:#EFF4FF;color:#2563EB;font-size:.76rem;font-weight:800}
.lv3fg__w-big{font-size:2.6rem;font-weight:800;letter-spacing:-.04em;color:#191F28;line-height:1.15;margin-top:4px}
.lv3fg__w-big i{font-style:normal;font-size:1.2rem;font-weight:700;margin-left:2px;color:#4E5968}
.lv3fg__w-sub{font-size:.9rem;color:#4E5968}
.lv3fg__w-ok{display:inline-flex;align-items:center;gap:6px;font-size:.88rem;font-weight:700;color:#15803d}
.lv3fg__w-ok svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3fg__w-tg{display:inline-flex;align-items:center;gap:6px;font-size:.78rem;font-weight:800;color:#2563EB}
.lv3fg__w-tg i{width:26px;height:15px;border-radius:100px;background:#2563EB;position:relative}
.lv3fg__w-tg i::after{content:"";position:absolute;right:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff}
.lv3fg__w .lv3fg__gauge{margin-top:10px}
@media(max-width:1024px){.lv3fg--3 .lv3fg__grid{grid-template-columns:minmax(0,1fr)!important;max-width:560px;gap:18px!important}.lv3fg--3 .lv3fg__card>p{min-height:0!important}}
@media(max-width:760px){.lv3fg--3 .lv3fg__card{padding:30px 24px!important}.lv3fg--3 .lv3fg__ui{padding:22px!important;margin-top:24px!important}.lv3fg__w-big{font-size:2.2rem}}

/* 3D stars */
.lv3-rv__stars{display:inline-flex;gap:3px;letter-spacing:0!important;font-size:0!important}
.lv3-rv__stars svg{width:20px;height:20px;fill:url(#lv3StarG);stroke:#E8A100;stroke-width:.8;stroke-linejoin:round;filter:drop-shadow(0 1px 0 #C98A00) drop-shadow(0 3px 4px rgba(245,179,1,.35))}

/* unified text reveal */
.lv3-root h2.lv3-tx{opacity:1!important;transform:none!important;translate:none!important}
.lv3-root .lv3-tx .lv3-ch{opacity:0;transform:translateY(.45em);transition:opacity .45s ease,transform .6s cubic-bezier(.16,1,.3,1);transition-delay:calc(min(var(--ci),40) * 40ms + .05s)}
.lv3-root .lv3-tx.lv3-tx-in .lv3-ch,.lv3-root .lv3-tx.lv3-in .lv3-ch{opacity:1;transform:none}
.lv3-txf{opacity:0;translate:0 16px;transition:opacity .6s ease .35s,translate .8s cubic-bezier(.16,1,.3,1) .35s}
.lv3-txf.lv3-tx-in{opacity:1;translate:0 0}
.lv3-js .lv3-reveal:is(.lv3-lead,.lv3x-tag,.lv3-eyebrow){transition-delay:.35s}
@media (prefers-reduced-motion:reduce){.lv3-root .lv3-tx .lv3-ch,.lv3-txf{opacity:1!important;transform:none!important;translate:none!important}}

/* ===== mobile/tablet pass v2 ===== */
.lv3-root{overflow-x:clip}
.lv3-root img,.lv3-root video{max-width:100%}
@media(max-width:1024px){
.lv3-hero{height:auto!important;min-height:min(86svh,720px)!important;padding:0 32px!important;align-items:flex-start!important}
.lv3-hero__inner{width:100%;max-width:640px}
.lv3fg__grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.lv3x-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.lv3x-steps>*:last-child:nth-child(odd){grid-column:1/-1}
.lv3ba__sticky,.lv3-rvh__sticky{position:relative!important;top:auto!important;height:auto!important;min-height:0!important}
.lv3ba{height:auto!important}
}
@media(max-width:760px){
.lv3-wrap{padding-left:20px!important;padding-right:20px!important}
.lv3-hero{min-height:78svh!important;padding:96px 20px 64px!important;justify-content:flex-end!important}
.lv3-hero__inner h1,.lv3-hero h1{font-size:clamp(2rem,9vw,2.6rem)!important;line-height:1.25!important;text-align:left}
.lv3-hero__inner>p,.lv3-hero p{font-size:1rem!important}
.lv3-hero__cta{flex-direction:column;align-items:stretch;gap:10px}
.lv3-hero__cta .lv3-hero-btn{width:100%;justify-content:center}
.lv3-hero__scroll{display:none!important}
.lv3-sound{bottom:16px!important;left:16px!important}
.lv3-root section h2,.lv3-root .lv3-title{font-size:clamp(1.55rem,6.6vw,2rem)!important;line-height:1.32!important;word-break:keep-all}
.lv3-root .lv3-lead{font-size:.97rem!important;line-height:1.6!important}
.lv3-root section.lv3-block,.lv3-root .lv3x{padding-top:56px!important;padding-bottom:56px!important}
.lv3ba__body{gap:28px!important}
.lv3ba__copy{max-width:none!important}
.lv3bc{max-width:none!important}
.lv3bc__seg button{height:38px}
.lv3fg__grid{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
.lv3fg__card{padding:22px!important;border-radius:20px!important}
.lv3fg__ui{height:auto!important;min-height:0!important;padding:16px!important}
.lv3fg__bars{height:150px!important}
.lv3x-steps{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
.lv3x-step__vis{padding:18px!important}
.lv3x-amt{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.lv3x-chips{flex-wrap:wrap}
.lv3x-qa summary,.lv3x-qa details>summary{font-size:.98rem!important;padding:18px 16px!important}
.lv3x-qa details p{font-size:.92rem!important;padding:0 16px 18px!important}
.lv3-nsplit{grid-template-columns:minmax(0,1fr)!important;gap:20px!important}
.lv3-ntc{padding:14px 14px!important;gap:10px!important}
.lv3-ntc time{display:none}
.lv3-cta-photo{min-height:0!important;padding:72px 0!important}
.lv3-cta-photo h2{text-align:center}
.lv3-cta-photo .lv3-btns{flex-direction:column;align-items:stretch;gap:10px}
.lv3-cta-photo .lv3-btns>*{width:100%;justify-content:center}
.lv3-rvh .lv3-rv .lv3-rv__tx{padding:30px 20px 26px!important}
.lv3-rv__kpi strong{font-size:1.9rem!important}
}
@media(max-width:380px){
.lv3ba__tab{padding:0 12px!important;font-size:.84rem!important}
.lv3bc{padding:14px!important}
.lv3bc__tag{display:none}
}

@media(max-width:1024px){
.lv3-hero{justify-content:flex-end!important;padding-bottom:72px!important}
.lv3-hero__inner{margin:0!important;max-width:none!important;width:100%;align-items:flex-start!important;text-align:left!important;position:relative;z-index:3}
.lv3-hero__inner h1,.lv3-hero__inner p,.lv3-hero__copy{text-align:left!important}
.lv3-hero__copy{max-width:520px}
.lv3-hero__cta{justify-content:flex-start!important}
.lv3-hero__scrim{background:linear-gradient(0deg,rgba(255,255,255,.92) 0%,rgba(255,255,255,.7) 32%,rgba(255,255,255,0) 62%)!important;opacity:1!important}
}

@media(max-width:1024px){.lv3-hero__copy,.lv3-hero__inner>p,.lv3-hero__cta,.lv3-hero__inner h1{align-self:flex-start!important;margin-left:0!important;margin-right:auto!important}}

@media(max-width:1024px){.lv3-root .lv3-sound{top:20px!important;bottom:auto!important;right:20px!important;left:auto!important}}

/* features: zig-zag */
.lv3zz .lv3fg__head{margin-bottom:24px}
.lv3zz__row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(40px,6vw,96px);align-items:center;padding:80px 0;max-width:1160px;margin:0 auto}
.lv3zz__row+.lv3zz__row{border-top:1px solid #EEF1F4}
.lv3zz__row--rev .lv3zz__tx{order:2}
.lv3zz__k{font-size:.92rem;font-weight:800;color:#2563EB}
.lv3zz__tx h3{margin-top:12px;font-size:clamp(1.7rem,2.8vw,2.5rem);font-weight:800;letter-spacing:-.045em;line-height:1.28;color:#191F28;word-break:keep-all}
.lv3zz__tx>p{margin-top:16px;font-size:1.06rem;line-height:1.7;color:#6B7684;word-break:keep-all;max-width:460px}
.lv3zz__pts{margin-top:24px;display:flex;flex-direction:column;gap:10px}
.lv3zz__pts li{display:flex;align-items:center;gap:10px;font-size:1rem;font-weight:600;color:#333D4B}
.lv3zz__pts svg{flex:none;width:22px;height:22px;padding:4px;border-radius:50%;background:#EFF4FF;fill:none;stroke:#2563EB;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.lv3zz__vis{position:relative;padding:clamp(24px,3vw,40px);border-radius:32px;background:#F4F6F9;display:grid;gap:14px}
.lv3zz__ui{background:#fff;border-radius:20px;padding:22px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 18px 40px -28px rgba(15,23,42,.25)}
.lv3zz__ui--b{width:82%;justify-self:end;margin-top:-34px;position:relative;z-index:1}
.lv3zz__row--rev .lv3zz__ui--b{justify-self:start}
.lv3zz__cap{display:block;font-size:.82rem;font-weight:700;color:#8B95A1;margin-bottom:12px}
.lv3zz .lv3fg__bars{height:170px!important}
.lv3zz .lv3fg__row{background:#F9FAFB;border:0!important}
@media(max-width:900px){.lv3zz__row,.lv3zz__row--rev{grid-template-columns:minmax(0,1fr);padding:56px 0;gap:28px}.lv3zz__row--rev .lv3zz__tx{order:0}.lv3zz__ui--b{width:100%;margin-top:0}}
@media(max-width:560px){.lv3zz__vis{padding:16px;border-radius:24px}.lv3zz__ui{padding:16px}.lv3zz__tx h3{font-size:1.6rem}}


/* intro: product mock section */
.lv3-root .lv3in{position:relative;padding-top:clamp(72px,9vw,112px)!important;padding-bottom:clamp(64px,8vw,104px)!important;background:#F6F7F9;overflow:hidden;text-align:center}
.lv3in::before{content:"";position:absolute;inset:0;background-image:linear-gradient(#E4E7EC 1px,transparent 1px),linear-gradient(90deg,#E4E7EC 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse 70% 50% at 50% 25%,#000 20%,transparent 75%);mask-image:radial-gradient(ellipse 70% 50% at 50% 25%,#000 20%,transparent 75%);opacity:.6;pointer-events:none}
.lv3in::after{content:"";position:absolute;left:50%;top:44%;width:1100px;height:600px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(51,102,255,.16),transparent);pointer-events:none}
.lv3in .lv3-wrap{position:relative;z-index:1}
.lv3in__eb{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px 0 6px;border-radius:999px;background:#fff;border:1px solid #E4E7EC;font-size:.84rem;font-weight:600;color:#2A3242}
.lv3in__eb b{background:#3366FF;color:#fff;border-radius:999px;padding:3px 9px;font-size:.72rem;font-weight:800}
.lv3-root h2.lv3in__h{margin:24px auto 0;text-wrap:balance}
.lv3in__lead{max-width:620px;margin-left:auto!important;margin-right:auto!important;text-wrap:pretty}
.lv3in__cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:32px}
.lv3in__btn{display:inline-flex;align-items:center;height:52px;padding:0 26px;border-radius:999px;font-family:inherit;font-size:1rem;font-weight:700;border:1px solid transparent;cursor:pointer;transition:.2s;text-decoration:none}
.lv3in__btn--dark{background:#0B1220;color:#fff}.lv3in__btn--dark:hover{background:#000;transform:translateY(-1px)}
.lv3in__btn--line{background:#fff;color:#0B1220;border-color:#E4E7EC}.lv3in__btn--line:hover{border-color:#0B1220;color:#0B1220}
.lv3in__note{margin-top:14px;font-size:.84rem;color:#5B6474}
.lv3in__mock{position:relative;margin:56px auto 0;max-width:1080px;border-radius:24px;background:rgba(255,255,255,.6);border:1px solid #E4E7EC;padding:10px;box-shadow:0 40px 80px -30px rgba(15,30,80,.25);text-align:left}
.lv3in__app{border-radius:16px;background:#fff;border:1px solid #E4E7EC;overflow:hidden;display:grid;grid-template-columns:190px minmax(0,1fr);min-height:440px}
.lv3in__side{background:#FAFBFC;border-right:1px solid #E4E7EC;padding:18px 12px;display:flex;flex-direction:column;gap:4px}
.lv3in__logo{display:flex;align-items:center;gap:8px;margin:0 8px 16px;font-size:.95rem}
.lv3in__logo i{width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,#60A5FA,#3366FF);display:grid;place-items:center;color:#fff}
.lv3in__logo i svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2}
.lv3in__logo b{color:#3366FF;font-weight:900}
.lv3in__side>span{display:flex;align-items:center;gap:10px;height:36px;padding:0 10px;border-radius:9px;font-size:.84rem;color:#5B6474;font-weight:500}
.lv3in__side>span.on{background:#EAF0FF;color:#3366FF;font-weight:700}
.lv3in__side>span svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lv3in__main{padding:22px 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) 190px;gap:14px;align-items:start}
.lv3in__top{grid-column:1/-1}
.lv3in__top h4{font-size:1.1rem;font-weight:800;color:#0B1220}
.lv3in__top small{display:block;font-size:.76rem;color:#5B6474;margin-top:2px}
.lv3in__col{display:flex;flex-direction:column;gap:14px}
.lv3in__pane{border:1px solid #E4E7EC;border-radius:14px;padding:16px}
.lv3in__pane h5,.lv3in__pv h5{display:flex;justify-content:space-between;align-items:center;font-size:.8rem;margin-bottom:12px;color:#0B1220}
.lv3in__pane h5 span{display:inline-flex;align-items:center;gap:8px;font-weight:700}
.lv3in__pane h5 i{width:20px;height:20px;border-radius:50%;background:#3366FF;color:#fff;font-style:normal;font-size:.68rem;font-weight:800;display:grid;place-items:center}
.lv3in__pane h5 em{font-style:normal;font-size:.72rem;color:#3366FF;font-weight:600}.lv3in__pane h5 em.ok{color:#12A150}
.lv3in__field{height:38px;border:1px solid #E4E7EC;border-radius:9px;display:flex;align-items:center;padding:0 12px;font-size:.8rem;color:#2A3242}
.lv3in__field small{margin-left:auto;color:#5B6474;font-size:.72rem}
.lv3in__chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.lv3in__chips span{font-size:.72rem;padding:4px 9px;border-radius:999px;background:#F6F7F9;color:#2A3242;font-weight:600}
.lv3in__types{display:flex;gap:6px;margin-bottom:10px}
.lv3in__types button{flex:1;height:30px;border-radius:8px;background:#EEF0F4;font-family:inherit;font-size:.76rem;font-weight:700;color:#5B6474;border:0;cursor:pointer;transition:.2s}
.lv3in__types button.on{background:#0B1220;color:#fff}
.lv3in__msg{position:relative;border:1px solid #E4E7EC;border-radius:9px;padding:12px 12px 28px;font-size:.8rem;color:#2A3242;min-height:108px;line-height:1.6;word-break:keep-all}
.lv3in__msg small{position:absolute;right:10px;bottom:8px;font-size:.7rem;color:#5B6474}
.lv3in__img{height:64px;border-radius:8px;margin-bottom:8px;background:repeating-linear-gradient(135deg,#E6EBF5 0 10px,#EEF2F9 10px 20px);display:grid;place-items:center;font-size:.7rem;color:#5B6474}
.lv3in__img--s{height:52px}
.lv3in__tgl{display:flex;gap:16px;margin-top:12px;font-size:.74rem;color:#2A3242;font-weight:600}.lv3in__tgl span{display:inline-flex;align-items:center;gap:6px}
.lv3in__tgl b{width:26px;height:15px;border-radius:99px;background:#E4E7EC;position:relative}.lv3in__tgl b::after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff}
.lv3in__tgl b.on{background:#3366FF}.lv3in__tgl b.on::after{left:13px}
.lv3in__ph{border:3px solid #0B1220;border-radius:22px;padding:12px 10px;min-height:250px;background:#fff}
.lv3in__phhd{text-align:center}.lv3in__phhd i{width:26px;height:26px;border-radius:50%;background:#3366FF;color:#fff;font-style:normal;font-size:.7rem;font-weight:800;display:grid;place-items:center;margin:0 auto 4px}.lv3in__phhd b{font-size:.7rem}
.lv3in__bub{margin-top:10px;background:#EAF0FF;border-radius:12px;padding:9px;font-size:.7rem;line-height:1.55;color:#2A3242;word-break:keep-all;animation:lv3inFade .35s ease}
@keyframes lv3inFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.lv3in__st{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:.72rem;color:#5B6474}.lv3in__st em{font-style:normal;padding:3px 9px;border-radius:999px;background:#EAF0FF;color:#3366FF;font-weight:700}
.lv3in__float{position:absolute;left:-36px;bottom:60px;width:210px;background:#fff;border:1px solid #E4E7EC;border-radius:16px;box-shadow:0 20px 40px -18px rgba(15,30,80,.3);padding:14px 16px}
.lv3in__float small{font-size:.76rem;color:#5B6474}.lv3in__float b{display:block;font-size:1.4rem;font-weight:800;letter-spacing:-.03em;margin-top:4px;color:#0B1220}.lv3in__float span{font-size:.76rem;color:#5B6474}
@media(max-width:1100px){.lv3in__float{left:12px;bottom:12px}.lv3in__main{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.lv3in__pv{display:none}}
@media(max-width:760px){.lv3in__app{grid-template-columns:minmax(0,1fr)}.lv3in__side{display:none}.lv3in__main{grid-template-columns:minmax(0,1fr);padding:16px}.lv3in__float{position:relative;left:auto;bottom:auto;margin:12px auto 0;width:auto}.lv3in__cta{flex-direction:column;align-items:stretch}.lv3in__btn{justify-content:center}}

/* industry tiles under BA */
.lv3-root .lv3tr{background:#fff;padding:8px 0 clamp(48px,6vw,80px)}
.lv3tr__mq{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);max-width:1200px;margin:0 auto}
.lv3tr__track{display:flex;gap:14px;width:max-content;padding:6px 0 10px;animation:lv3trMq 40s linear infinite}
.lv3tr__mq:hover .lv3tr__track{animation-play-state:paused}
@keyframes lv3trMq{to{transform:translateX(calc(-50% - 7px))}}
.lv3tr__tile{display:flex;align-items:center;gap:12px;height:72px;padding:0 26px 0 18px;border-radius:20px;background:#fff;border:1px solid #E5E8EB;box-shadow:0 1px 2px rgba(0,0,0,.03);white-space:nowrap}
.lv3tr__tile span{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:color-mix(in oklab,var(--c) 12%,#fff);color:var(--c)}
.lv3tr__tile svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.lv3tr__tile b{font-size:1rem;font-weight:700;color:#191F28}
@media(prefers-reduced-motion:reduce){.lv3tr__track{animation:none;flex-wrap:wrap;justify-content:center;width:auto}}
@media(max-width:760px){.lv3tr__tile{height:60px;padding:0 18px 0 14px}.lv3tr__tile span{width:32px;height:32px}}

.lv3in__caret{display:inline-block;width:1.5px;height:1.05em;margin-left:1px;vertical-align:-2px;background:#3366FF;animation:lv3inCaret 1s steps(1) infinite}
@keyframes lv3inCaret{50%{opacity:0}}
.lv3in__types button{position:relative;overflow:hidden}
.lv3in__st em.done{background:#E8F7EE;color:#12A150}
.lv3in__float span,.lv3in__float b{transition:color .3s}
.lv3-root .lv3fg{padding-top:clamp(80px,10vw,128px)!important}

.lv3-hero h1,.lv3-hero h1 *{font-weight:700!important}

.lv3ba h2,.lv3ba h2 *,.lv3ba .lv3-title,.lv3ba .lv3-title *{font-weight:700!important}

.lv3ba__title,.lv3ba__title *{font-weight:700!important}

/* ba: tile-style tabs, top-aligned columns */
.lv3ba__head .lv3-lead{margin-bottom:0!important}
.lv3ba__tabs{margin-top:56px!important;gap:12px!important;flex-wrap:wrap!important;justify-content:center!important}
.lv3ba__tab{height:60px!important;padding:0 22px 0 12px!important;gap:10px!important;border-radius:18px!important;background:#fff!important;border:1px solid #E5E8EB!important;color:#191F28!important;font-size:1.02rem!important;font-weight:700!important;box-shadow:0 1px 2px rgba(0,0,0,.03)!important;transition:border-color .2s,box-shadow .2s,transform .2s!important}
.lv3ba__tab:hover{transform:translateY(-2px);border-color:#cfd6e0!important;background:#fff!important}
.lv3ba__tab svg{box-sizing:content-box;width:18px!important;height:18px!important;padding:9px;border-radius:11px;color:var(--tc);background:color-mix(in oklab,var(--tc) 12%,#fff)}
.lv3ba__tab.on{background:#fff!important;color:#191F28!important;border-color:var(--tc)!important;box-shadow:0 0 0 1px var(--tc),0 10px 24px -14px var(--tc)!important}
.lv3ba__tab.on svg{background:var(--tc);color:#fff}
.lv3ba__tab:nth-child(1){--tc:#4f7cff}.lv3ba__tab:nth-child(2){--tc:#14a37f}.lv3ba__tab:nth-child(3){--tc:#0e93c9}.lv3ba__tab:nth-child(4){--tc:#7a5cff}.lv3ba__tab:nth-child(5){--tc:#e8a200}.lv3ba__tab:nth-child(6){--tc:#2f9e8f}.lv3ba__tab:nth-child(7){--tc:#e0457b}.lv3ba__tab:nth-child(8){--tc:#ff7a45}
.lv3ba__body{align-items:start!important}
.lv3ba__copy{padding-top:6px}
@media(max-width:760px){.lv3ba__tabs{flex-wrap:nowrap!important;justify-content:flex-start!important;gap:10px!important}.lv3ba__tab{height:52px!important;flex:none}}
/* unified type weights: display/section 700 · card titles 700 · labels 600 · body 400 */
.lv3-root :is(h1,h2,h3,h4,h5),.lv3-root :is(h1,h2,h3,h4,h5) *{font-weight:700!important}
.lv3-root :is(.lv3-rv__kpi strong,.lv3x-plan__won,.lv3x-calc__out b,.lv3ba__title,.lv3ba__title *){font-weight:700!important}
.lv3-root :is(.lv3x-tag,.lv3-eyebrow,.lv3ba__tab,.lv3ba__fx li,.lv3x-step__tx b,.lv3fg__types span,.lv3in__tgl,.lv3x-seg button){font-weight:600!important}
.lv3-root :is(.lv3-lead,.lv3fg__card>p,.lv3x-step__tx p,.lv3x-fc p,.lv3x-qa p){font-weight:400!important}
.lv3-rvh .lv3-rv__kpi strong{background:linear-gradient(180deg,#FFF6DA 0%,#F6DFA0 55%,#E8C77A 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
.lv3-rv__stars{display:none!important}
.lv3-root .lv3ba__body{align-items:stretch!important}
.lv3-root .lv3ba__body .lv3ba__copy{display:flex;flex-direction:column;align-self:stretch!important;padding-top:0!important;padding-bottom:0!important}
.lv3-root .lv3ba__copy .lv3st--q .lv3st__bub{max-width:none;flex:1;padding:22px 26px;font-size:1.14rem;border-radius:24px 24px 24px 6px}
.lv3-root .lv3ba__copy .lv3st--a{flex:1;display:flex;margin-top:20px}
.lv3-root .lv3ba__copy .lv3st--a .lv3st__row{flex:1;align-items:stretch}
.lv3-root .lv3ba__copy .lv3st--a .lv3st__av{align-self:flex-start}
.lv3-root .lv3ba__copy .lv3st__ans{display:flex;flex-direction:column;justify-content:flex-start;padding:30px 34px!important}
.lv3-root .lv3ba__copy .lv3st__ans .lv3st__tag{align-self:flex-start;height:34px!important;padding:0 14px 0 11px!important;font-size:.95rem!important}
.lv3-root .lv3ba__copy .lv3st__ans .lv3ba__title{font-size:clamp(1.4rem,1.95vw,1.75rem)!important;margin-top:18px!important}
.lv3-root .lv3ba__copy .lv3st__ans .lv3ba__fx{margin-top:22px!important;gap:12px!important}
.lv3-root .lv3ba__copy .lv3st__ans .lv3ba__fx li{font-size:1.18rem!important}
.lv3-root .lv3ba__body .lv3ba__phonewrap .lv3bc{box-shadow:none!important;border:1px solid #D5DBE3!important}
.lv3-root .lv3ba__body .lv3ba__phonewrap .lv3bc__bub{box-shadow:none!important;border:1px solid #E5E8EB!important}
@media(max-width:860px){.lv3-root .lv3ba__copy .lv3st__ans{padding:22px 22px!important}}
.lv3-rvh .lv3-rv .lv3-rv__tag{height:32px!important;padding:0 16px!important;font-size:.92rem!important;font-weight:600!important;color:#fff!important;background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.22)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:inset 0 1px 0 rgba(255,255,255,.18)!important;letter-spacing:.02em}
.lv3-root .lv3-rvsec,.lv3-root .lv3-rvh,.lv3-root .lv3-rvh .lv3-rvh__sticky{background:radial-gradient(60% 70% at 50% 0%,rgba(96,165,250,.28),transparent 70%),linear-gradient(180deg,#1E40AF 0%,#1E3A8A 100%)!important}
.lv3-rvh .lv3-lead,.lv3-rvh .lv3-lead *{color:#DBEAFE!important}
.lv3-rvh .lv3-rv{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:none!important}
.lv3-rvh .lv3-rv:hover{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.32)!important}
.lv3-rvh .lv3-rv .lv3-rv__tx>small{color:#BFDBFE!important}
/* unified section rhythm */
.lv3-root :is(.lv3in,.lv3x-zebra,.lv3fg,.lv3x:not(.lv3x-flow):not(.lv3in):not(.lv3fg):not(.lv3x-zebra)),.lv3-root section.lv3-notice-sec{padding-top:clamp(80px,9vw,128px)!important;padding-bottom:clamp(80px,9vw,128px)!important}
.lv3-root .lv3x+.lv3-notice-sec{padding-top:0!important}
.lv3-root .lv3fg+.lv3x,.lv3-root .lv3x-zebra+.lv3x{padding-top:clamp(80px,9vw,128px)!important}
.lv3-root :is(.lv3x-head,.lv3in__head){margin-bottom:clamp(40px,5vw,64px)!important}
.lv3-root .lv3x-zebra{background:#fff!important}
.lv3-root .lv3fg{background:#F2F7FF!important}
.lv3-root .lv3fg .lv3fg__card{background:#fff!important;border-color:#E1EAF7!important}
.lv3-root .lv3fg .lv3fg__ui{background:#F7FAFF!important}
/* ba: simpler — uniform tab color + framed stage */
.lv3-root .lv3ba__tabs .lv3ba__tab{--tc:#3366FF!important}
.lv3-root .lv3ba__tabs .lv3ba__tab svg{color:#4E5968!important;background:#F2F4F6!important}
.lv3-root .lv3ba__tabs .lv3ba__tab.on{border-color:#3366FF!important;box-shadow:0 0 0 1px #3366FF!important;color:#191F28!important}
.lv3-root .lv3ba__tabs .lv3ba__tab.on svg{color:#fff!important;background:#3366FF!important}
.lv3-root .lv3ba__tabs .lv3ba__tab:hover{transform:none!important}
.lv3-root .lv3ba__body{margin-top:48px!important;max-width:1080px!important;margin-left:auto!important;margin-right:auto!important;align-items:center!important;gap:0!important;grid-template-columns:minmax(0,1fr) auto!important}
.lv3-root .lv3ba__body .lv3ba__copy{padding:8px clamp(32px,5vw,72px) 8px 0!important}
.lv3-root .lv3ba__body .lv3ba__phonewrap{padding-left:clamp(32px,5vw,72px);border-left:1px solid #E5E8EB;align-self:stretch;display:flex;align-items:center}
.lv3-root .lv3ba__body .lv3bc{border:0!important;box-shadow:none!important;background:#F2F4F6!important;border-radius:28px!important}
.lv3-root .lv3ba__body .lv3bc__seg{background:#E5E8EB!important}
.lv3-root .lv3ba__body .lv3bc__bub{background:#fff!important}
/* story: worry bubble → solve */
.lv3st--a{margin-top:26px}
.lv3st--a .lv3st__row{align-items:flex-start}
.lv3st__av--b{background:#3366FF!important}.lv3st__av--b svg{stroke:#fff!important}
.lv3st__ans{position:relative;flex:1;max-width:480px;padding:22px 26px 24px;border-radius:6px 24px 24px 24px;background:#EBF2FF;opacity:0;transform:translateY(10px) scale(.97);transform-origin:left top;animation:lv3stPop .5s cubic-bezier(.2,.9,.3,1.15) 1.35s forwards}
.lv3st__tag{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 9px;border-radius:999px;background:#3366FF;color:#fff;font-size:.86rem;font-weight:600}
.lv3st__tag svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.lv3-root .lv3st__ans .lv3ba__title{margin-top:14px!important;font-size:clamp(1.5rem,2.3vw,1.95rem)!important;line-height:1.3!important}
.lv3-root .lv3st__ans .lv3ba__fx{margin-top:16px!important;gap:8px!important}
.lv3-root .lv3st__ans .lv3ba__fx li{font-size:1rem!important;color:#333D4B!important}
.lv3-root .lv3st__ans .lv3ba__ck{background:#fff!important}
.lv3st__d0{animation-delay:1.3s}
.lv3st__d2{animation-delay:1.85s!important}.lv3st__d3{animation-delay:2.05s!important}
@media(prefers-reduced-motion:reduce){.lv3st__ans{animation:none!important;opacity:1!important;transform:none!important}}
/* message card seg: white bar, sky active */
.lv3-root .lv3ba__body .lv3bc__seg{background:#fff!important;box-shadow:inset 0 0 0 1px #E5E8EB}
.lv3-root .lv3ba__body .lv3bc__seg button{color:#6B7684!important;background:transparent!important;box-shadow:none!important;transition:background .2s,color .2s}
.lv3-root .lv3ba__body .lv3bc__seg button:hover{background:#F0F6FF!important;color:#3366FF!important}
.lv3-root .lv3ba__body .lv3bc__seg button.on{background:#DCEAFF!important;color:#1E4FD8!important}
/* worry label inside bubble, one-line solve title */
.lv3st__bub .lv3st__who{display:block;margin:0 0 4px;font-size:.78rem;font-weight:600;color:#8B95A1}
.lv3-root .lv3st__ans{max-width:none!important}
.lv3-root .lv3st__ans .lv3ba__title{font-size:clamp(1.05rem,1.45vw,1.3rem)!important;line-height:1.4!important;white-space:nowrap;letter-spacing:-.035em}
.lv3-root .lv3ba__body .lv3ba__copy{padding-right:clamp(24px,3.5vw,48px)!important}
.lv3-root .lv3ba__body .lv3ba__phonewrap{padding-left:clamp(24px,3.5vw,48px)!important}
@media(max-width:1100px){.lv3-root .lv3st__ans .lv3ba__title{white-space:normal}}
.lv3st__who{display:block;font-size:.86rem;font-weight:600;color:#8B95A1;margin-bottom:10px}
.lv3st__row{display:flex;align-items:flex-end;gap:10px;min-height:52px}
.lv3st__av{flex:none;width:40px;height:40px;border-radius:50%;background:#F2F4F6;display:grid;place-items:center}
.lv3st__av svg{width:20px;height:20px;fill:none;stroke:#8B95A1;stroke-width:2;stroke-linecap:round}
.lv3st__bub{position:relative;max-width:440px;padding:14px 18px;border-radius:20px 20px 20px 6px;background:#F2F4F6;color:#333D4B;font-size:1.06rem;line-height:1.6;font-weight:500;word-break:keep-all;opacity:0;transform:translateY(8px) scale(.96);transform-origin:left bottom;animation:lv3stPop .45s cubic-bezier(.2,.9,.3,1.2) .75s forwards}
.lv3st__typing{display:flex;gap:4px;padding:14px 16px;border-radius:20px 20px 20px 6px;background:#F2F4F6;animation:lv3stOut .2s ease .7s forwards}
.lv3st__typing b{width:6px;height:6px;border-radius:50%;background:#B0B8C1;animation:lv3stDot 1s infinite}
.lv3st__typing b:nth-child(2){animation-delay:.15s}.lv3st__typing b:nth-child(3){animation-delay:.3s}
.lv3st__solve{margin:22px 0 4px 50px;opacity:0;animation:lv3stUp .4s ease 1.3s forwards}
.lv3st__solve span{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px 0 10px;border-radius:999px;background:#EBF2FF;color:#3366FF;font-size:.84rem;font-weight:600}
.lv3st__solve svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.lv3-root .lv3ba__copy .lv3ba__title{margin-top:14px!important}
.lv3st__in{opacity:0;animation:lv3stUp .45s ease forwards}
.lv3st__d1{animation-delay:1.6s}.lv3st__d2{animation-delay:1.95s}.lv3st__d3{animation-delay:2.15s}.lv3st__d4{animation-delay:2.35s}
@keyframes lv3stPop{to{opacity:1;transform:none}}
@keyframes lv3stOut{to{opacity:0;width:0;padding:0;margin-left:-10px;overflow:hidden}}
@keyframes lv3stDot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-3px);opacity:1}}
@keyframes lv3stUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.lv3st__bub,.lv3st__solve,.lv3st__in{animation:none!important;opacity:1!important;transform:none!important}.lv3st__typing{display:none}}
@media(max-width:860px){.lv3-root .lv3ba__body{grid-template-columns:1fr!important;gap:32px!important}.lv3-root .lv3ba__body .lv3ba__copy{padding:0!important}.lv3-root .lv3ba__body .lv3ba__phonewrap{padding-left:0;border-left:0;justify-content:center}}
/* FAQ section */
.lv3-root .lv3-hero video{filter:brightness(calc(1.16 * var(--lv3-exp,1))) contrast(1.02) saturate(1.04) hue-rotate(-4deg);transition:filter .6s ease;transform:translateX(-3.2%) scale(1.07)!important;transform-origin:50% 50%}
.lv3-root .lv3-hero__video{overflow:hidden}
.lv3-root .lv3-hero__video::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:rgba(51,102,255,.05);mix-blend-mode:soft-light}
.lv3-root .lv3-hero__inner h1,.lv3-root .lv3-hero__inner h1 *,.lv3-root .lv3-hero__inner p{color:#0B1220!important;text-shadow:0 1px 14px rgba(255,255,255,.6)!important}
.lv3-root section.lv3-cta-photo{min-height:clamp(320px,40vh,440px)!important;padding:clamp(64px,7vw,96px) 0!important}
.lv3-root .lv3-cta-photo .lv3-btns{margin-top:28px!important}
.lv3-root section.lv3x.lv3x-faqsec.lv3x-faqsec{background:#fff!important;padding-top:clamp(80px,9vw,128px)!important;padding-bottom:clamp(80px,9vw,128px)!important}
.lv3-root section.lv3x.lv3x-faqsec+section.lv3-notice-sec.lv3-notice-sec{padding-top:clamp(80px,9vw,128px)!important;background:#F6F7F9!important}
.lv3-root .lv3-notice-sec .lv3-nsplit__list,.lv3-root .lv3-notice-sec .lv3-ntc{background:#fff}
.lv3-root .lv3x-faqsec .lv3x-faq{align-items:start}
.lv3-root .lv3x-faqsec .lv3x-faq h2{font-size:clamp(1.9rem,2.8vw,2.6rem)!important;word-break:keep-all;text-wrap:balance}
.lv3-root .lv3x-faqsec .lv3x-tag{margin-bottom:14px!important}
.lv3-root .lv3x-faqsec .lv3-lead{margin-top:16px!important;max-width:32ch}
.lv3-root .lv3x-faqsec .lv3x-qa{gap:12px!important}
.lv3-root .lv3x-faqsec .lv3x-qa details{background:#fff!important}
.lv3-root .lv3x-faqsec .lv3x-faq h2{text-wrap:initial}
/* attachment spacing */
.lv3fg__meta{margin-top:14px!important;gap:16px!important;flex-wrap:wrap}
.lv3fg__meta label{gap:8px!important;padding:6px 12px 6px 10px;border-radius:999px;background:#fff;border:1px solid #E5E8EB;color:#4E5968}
.lv3fg__meta input{margin:0;width:15px;height:15px;accent-color:#2563EB}
.lv3fg__gauge{margin-top:14px!important}
.lv3fg__types{margin-top:16px!important}
.lv3in__img{margin-bottom:12px!important;height:72px!important}

`;

const LV3Star = () => <svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9 4.7 17.1l1-5.8L1.5 7.2l5.9-.9z"/></svg>;
const LV3ChatIcon = () => <svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h2l2 4-2 1a12 12 0 0 0 6 6l1-2 4 2v2a2 2 0 0 1-2 2A16 16 0 0 1 4 5z"/></svg>;

const LV3Chars = ({t, o=0}) => t.split('').map((c,i)=> c===' ' ? ' ' : <span key={i} className="lv3-ch" style={{'--ci': i + o}}>{c}</span>);
const LV3_CLIPS = [window.__R('assets/hero-woman-v2.mp4'),window.__R('assets/hero-man-v2.mp4')];
const LV3_POSTER = window.__R('assets/hero-woman-v2-poster.png');
if (LV3_POSTER && !document.getElementById('lv3-preload')) { const l=document.createElement('link'); l.id='lv3-preload'; l.rel='preload'; l.as='image'; l.href=LV3_POSTER; document.head.appendChild(l); }

const LV3_BA_IC = {
 box:'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
 mega:'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12',
 bell:'M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
 cal:'M4 5h16v15H4zM4 9h16M8 3v4M16 3v4M9 14l2 2 4-4',
 tag:'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',
 home:'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',
 user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
 msg:'M4 5h16v11H9l-5 4z',
 car:'M5 16h14M5 16v2h2v-2M17 16v2h2v-2M3 12l2-5h14l2 5v4H3zM7 13h.01M17 13h.01',
 bag:'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
 shield:'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4',
 paw:'M8 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 12c-3 0-5 3.5-5 6 0 1.5 1.5 2 2.5 2 1 0 1.5-.6 2.5-.6s1.5.6 2.5.6c1 0 2.5-.5 2.5-2 0-2.5-2-6-5-6z',
 gov:'M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z',
 flower:'M12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v6M12 14v8M5 6l4 4M15 14l4 4M2 12h6M16 12h6M5 18l4-4M15 10l4-4',
};
const LV3_BA = [
 {ic:'box',name:'쇼핑몰',before:'주문 들어올 때마다 운송장 번호를 일일이 입력해서 문자 보내느라 야근해요…',title:'주문과 동시에 배송 안내 자동 발송',fx:['운송장 번호 자동 치환','고객 문의 전화 감소'],from:'OO몰',time:'오후 2:14',msg:'[OO몰] 김지현님, 주문하신 상품이 오늘 출고되었습니다.\n\n■ 상품명: 니트 가디건 외 1건\n■ 택배사: OO택배\n■ 운송장: 123-4567-890\n\n배송조회: oomall.kr/d/8291',g:'ship'},
 {ic:'mega',name:'학원',before:'휴강·보강 공지를 단체방에 올려도 못 보신 학부모님 전화가 계속 와요…',title:'반별 예약 발송으로 학부모님께 정확히',fx:['반·그룹별 대상 지정','원하는 시간 예약 발송'],from:'OO수학학원',time:'오전 9:00',msg:'[OO수학학원] 3반 학부모님께 안내드립니다.\n\n10/29(수) 정규 수업은 강사 연수로 휴강하며, 같은 날 오후 5시 본관 201호에서 보강을 진행합니다.\n\n문의: 02-123-4567',g:'class'},
 {ic:'bell',name:'병원',before:'낯선 번호라 예약 확인 전화를 안 받으셔서 노쇼가 자주 생겨요…',title:'병원 이름으로 전날 예약 알림 자동 발송',fx:['브랜드명 발신으로 신뢰도 상승','회신으로 바로 일정 변경'],from:'OO치과',time:'오후 6:00',msg:'[OO치과] 홍길동님, 내일 진료 예약을 안내드립니다.\n\n■ 일시: 10/28(화) 오전 10:00\n■ 진료: 스케일링 (김OO 원장)\n\n변경·취소는 이 번호로 회신 주세요.',g:'appt'},
 {ic:'cal',name:'미용실',before:'예약하고 안 오시는 손님이 많아서 빈 시간이 자꾸 생겨요…',title:'방문 전날 예약 리마인드 자동 발송',fx:['노쇼 감소','빈 시간 재예약 안내'],from:'OO헤어',time:'오후 7:00',msg:'[OO헤어] 이수진님, 내일 예약 안내드려요.\n\n■ 10/28(화) 오후 2:00\n■ 커트 + 클리닉 / 담당 민 디자이너\n\n변경이 필요하시면 회신 부탁드립니다 :)',g:'slot'},
 {ic:'tag',name:'식당',before:'신메뉴가 나와도 단골 손님께 알릴 방법이 없어요…',title:'단골 고객만 골라 신메뉴 쿠폰 발송',fx:['단골 그룹 타깃 발송','이미지·쿠폰 첨부'],from:'OO식당',time:'오전 11:20',msg:'(광고)[OO식당] 가을 신메뉴 출시!\n\n단골 고객님께만 드리는 혜택\n▶ 신메뉴 주문 시 음료 1잔 무료\n▶ 기간: 11/10까지\n\n이 문자를 직원에게 보여주세요.\n무료거부 080-000-0000',g:'coupon'},
 {ic:'home',name:'부동산',before:'새 매물 사진을 고객마다 하나씩 따로 보내느라 하루가 가요…',title:'관심 고객에게 매물 사진 한 번에 발송',fx:['사진 최대 3장 첨부','관심 지역별 그룹 발송'],from:'OO부동산',time:'오후 3:40',msg:'[OO부동산] 관심 지역 신규 매물 안내\n\n■ OO동 OO아파트 84㎡\n■ 전세 4억 2천 / 남향 · 12층\n■ 즉시 입주 가능\n\n사진 보기: oo-land.kr/m/31\n방문 상담 예약은 회신 주세요.',g:'house'},
 {ic:'user',name:'피트니스',before:'이용권 만료 시기를 놓쳐서 재등록 안내를 자주 못 해요…',title:'만료 7일 전 재등록 안내 자동 발송',fx:['만료일 기준 자동 예약','재등록 혜택 안내'],from:'OO피트니스',time:'오전 10:00',msg:'[OO피트니스] 김민준 회원님, 이용권이 7일 후(11/2) 만료됩니다.\n\n이번 주 재등록 시 1개월 추가 혜택을 드려요.\n프런트 또는 회신으로 신청해 주세요.',g:'member'},
 {ic:'msg',name:'세탁',before:'휴무일에 전화를 못 받으면 손님이 그냥 다른 곳으로 가요…',title:'휴무·영업시간 안내 미리 예약 발송',fx:['휴무 전날 자동 안내','단골 이탈 방지'],from:'OO세탁',time:'토 오후 6:00',msg:'[OO세탁] 단골 고객님께 안내드립니다.\n\n이번 주 일요일(11/2)은 휴무입니다.\n월요일 오전 9시부터 정상 영업하며, 맡기신 세탁물은 토요일 저녁 8시까지 찾아가실 수 있어요.',g:'holiday'},
 {ic:'car',name:'자동차 정비',before:'엔진오일 교체 주기를 손님이 잊으셔서 재방문이 끊겨요…',title:'교체 주기에 맞춘 정비 안내 자동 발송',fx:['차량별 정비 주기 관리','재방문 예약 유도'],from:'OO모터스',time:'오전 10:30',msg:'[OO모터스] 12가 3456 차량 고객님, 엔진오일 교체 시기가 다가왔습니다.\n\n■ 최근 교체: 5/12 (주행 9,800km)\n■ 이번 달 방문 시 필터 무료 점검\n\n예약은 회신 또는 02-555-0000'},
 {ic:'bag',name:'프랜차이즈',before:'지점이 많다 보니 본사 공지가 매장마다 제각각 전달돼요…',title:'전 지점에 본사 공지 한 번에 동시 발송',fx:['지점별 그룹 관리','발송 결과 지점별 확인'],from:'OO커피 본사',time:'오후 1:00',msg:'[OO커피 본사] 전 지점 점주님께 안내드립니다.\n\n11/1(토)부터 겨울 시즌 메뉴 판매를 시작합니다. 원부자재는 10/30까지 입고 예정이며, 매장 POP는 메일로 발송했습니다.'},
 {ic:'shield',name:'보험·금융',before:'만기·갱신 안내를 전화로 하면 스팸으로 오해받기 일쑤예요…',title:'인증된 발신번호로 갱신 안내 발송',fx:['발신번호 사전 등록 인증','개인화 고객명 치환'],from:'OO보험',time:'오전 9:30',msg:'[OO보험] 박서연 고객님, 가입하신 자동차보험이 11/15 만기 예정입니다.\n\n갱신 시 무사고 할인이 적용됩니다.\n상담 요청은 회신 또는 1588-0000'},
 {ic:'paw',name:'동물병원',before:'예방접종 날짜를 보호자님이 자주 놓치셔서 일일이 전화드려요…',title:'접종 일정에 맞춘 알림 자동 예약 발송',fx:['반려동물별 일정 관리','보호자 회신으로 예약 확정'],from:'OO동물병원',time:'오후 4:00',msg:'[OO동물병원] 콩이 보호자님, 종합백신 2차 접종일이 다가왔어요.\n\n■ 권장일: 11/3(월)\n■ 소요시간: 약 20분\n\n방문 가능하신 시간을 회신 주세요.'},
 {ic:'gov',name:'공공기관',before:'주민 안내문을 우편으로 보내니 비용도 크고 전달도 늦어요…',title:'대상 주민에게 행정 안내 문자 즉시 발송',fx:['대량 발송 안정 처리','도달 결과 리포트 제공'],from:'OO구청',time:'오전 8:00',msg:'[OO구청] 가을 걷기 축제 안내\n\n■ 일시: 11/9(일) 오전 10시\n■ 장소: OO천 산책로 (구청 앞 출발)\n■ 대상: 구민 누구나 (사전 신청 불필요)\n\n완주자에게 기념품을 드립니다.\n문의: 02-000-0000'},
 {ic:'flower',name:'꽃집·공방',before:'기념일 단골 손님을 기억해도 연락할 타이밍을 놓쳐요…',title:'기념일 맞춤 예약 문자로 단골 재주문',fx:['기념일 날짜 예약 발송','사진 첨부 시안 전송'],from:'OO플라워',time:'오전 11:00',msg:'(광고)[OO플라워] 지난해 이맘때 꽃다발을 주문해 주셨어요.\n\n올해 기념일도 미리 준비해 드릴까요? 사전 예약 시 10% 할인해 드려요.\n무료거부 080-000-0000'},
];
const LV3BAGfx = ({g}) => {
  if (g==='ship') return <div className="lv3ba-g lv3ba-g--ship"><div className="lv3ba-ship"><span className="on">결제</span><span className="on">출고</span><span>배송중</span><span>도착</span></div><div className="lv3ba-ship__bar"><i></i></div><small>운송장 123-4567-890</small></div>;
  if (g==='class') return <div className="lv3ba-g lv3ba-g--class"><b>보강 일정</b><div className="lv3ba-row"><span>3반</span><span>수 · 오후 5:00</span></div><div className="lv3ba-row"><span>장소</span><span>본관 201호</span></div></div>;
  if (g==='appt') return <div className="lv3ba-g lv3ba-g--appt"><div className="lv3ba-date"><small>10월</small><b>28</b></div><div><b>오전 10:00</b><small>스케일링 · 김OO 원장</small></div></div>;
  if (g==='slot') return <div className="lv3ba-g lv3ba-g--slot">{['13:00','14:00','15:00'].map((t,i)=><span key={t} className={i===1?'on':''}>{t}</span>)}</div>;
  if (g==='coupon') return <div className="lv3ba-g lv3ba-coupon"><div><small>단골 고객 전용</small><b>음료 1잔 무료</b></div><span>COUPON</span></div>;
  if (g==='house') return <div className="lv3ba-g lv3ba-house">{[1,2,3].map(i=><span key={i} className={'lv3ba-house__t lv3ba-house__t'+i}><i></i></span>)}</div>;
  if (g==='member') return <div className="lv3ba-g lv3ba-g--member"><div className="lv3ba-row"><span>이용권 만료</span><b>D-7</b></div><div className="lv3ba-ship__bar"><i style={{width:'86%'}}></i></div></div>;
  if (g==='holiday') return <div className="lv3ba-g lv3ba-cal">{['월','화','수','목','금','토','일'].map((d,i)=><span key={d} className={i===6?'off':''}><small>{d}</small>{26+i>31?26+i-31:26+i}</span>)}</div>;
  return null;
};
const LV3_BA_KW = ['배송 안내 자동 발송','예약 발송','예약 알림 자동 발송','예약 리마인드','신메뉴 쿠폰','한 번에 발송','재등록 안내','예약 발송','정비 안내 자동 발송','동시 발송','인증된 발신번호','자동 예약 발송','즉시 발송','재주문','자동 발송'];
const LV3_BA_T2 = {'쇼핑몰':['주문과 동시에','배송 안내 자동 발송'],'학원':['반별 예약 발송으로','학부모님께 정확히'],'병원':['병원 이름으로','전날 예약 알림 자동 발송'],'미용실':['방문 전날','예약 리마인드 자동 발송'],'식당':['단골 고객만 골라','신메뉴 쿠폰 발송'],'부동산':['관심 고객에게','매물 사진 한 번에 발송'],'보험·금융':['인증된 발신번호로','갱신 안내 발송'],'공공기관':['대상 주민에게','행정 안내 즉시 발송'],'피트니스':['만료 7일 전','재등록 안내 자동 발송'],'세탁':['휴무·영업시간 안내','미리 예약 발송'],'자동차 정비':['교체 주기에 맞춘','정비 안내 자동 발송'],'프랜차이즈':['전 지점에 본사 공지','한 번에 동시 발송'],'동물병원':['접종 일정에 맞춘','알림 자동 예약 발송'],'꽃집·공방':['기념일 맞춤 예약 문자로','단골 재주문']};
const LV3_BA_SMS = {'쇼핑몰':'[OO몰] 김지현님, 주문하신 상품이 오늘 출고되었습니다. 운송장 123-4567-890','학원':'[OO수학학원] 내일(수) 3반 수업은 오후 5시 보강으로 진행합니다.','병원':'[OO치과] 내일 오전 10시 진료 예약이 있습니다. 변경은 회신 주세요.','미용실':'[OO헤어] 내일 오후 2시 커트 예약 안내드립니다.','식당':'(광고)[OO식당] 단골 고객님 신메뉴 주문 시 음료 1잔 무료!','부동산':'[OO부동산] 관심 지역 신규 매물 3건이 등록되었습니다.','보험·금융':'[OO보험] 자동차보험이 11/15 만기 예정입니다. 갱신 상담은 회신 주세요.','공공기관':'[OO구청] 11/9(일) 오전 10시, OO천 일대 가을 걷기 축제에 초대합니다.'};
const LV3_BA_MMS = {'쇼핑몰':['오늘 출고','배송이 시작됐어요','#4f7cff','#7aa2ff'],'학원':['보강 안내','10/29 수 오후 5시','#14a37f','#4cc9a4'],'병원':['진료 예약','10/28 화 오전 10:00','#0e93c9','#5cc3e8'],'미용실':['예약 리마인드','내일 오후 2:00','#7a5cff','#a991ff'],'식당':['COUPON','음료 1잔 무료','#ff7a45','#ffab45'],'부동산':['신규 매물','OO아파트 84㎡ 전세','#2f9e8f','#6cc6b8'],'보험·금융':['만기 안내','11/15 갱신 예정','#3b5bdb','#748ffc'],'공공기관':['구민 초대','OO천 가을 걷기 축제','#1d4ed8','#60a5fa'],'_':['비즈문자','안내 메시지','#2563eb','#60a5fa']};
const LV3_BA_IMG = {'쇼핑몰':window.__R('https://images.unsplash.com/photo-1585221330389-24fb30535ec7?auto=format&fit=crop&w=760&h=420&q=75'),'학원':window.__R('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=760&h=420&q=70'),'병원':window.__R('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=760&h=420&q=75'),'미용실':window.__R('https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=760&h=420&q=75'),'식당':window.__R('https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=760&h=420&q=70'),'부동산':window.__R('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=760&h=420&q=75'),'보험·금융':window.__R('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=760&h=420&q=70'),'공공기관':window.__R('https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=760&h=420&q=70')};
Object.assign(LV3_BA_IMG,{'피트니스':window.__R('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=760&h=420&q=70'),'프랜차이즈':window.__R('https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=760&h=420&q=70')});
Object.assign(LV3_BA_SMS,{'피트니스':'[OO피트니스] 김민준 회원님, 이용권이 7일 후(11/2) 만료됩니다. 재등록 시 1개월 추가!','프랜차이즈':'[OO커피 본사] 전 지점 점주님, 11/1(토)부터 겨울 시즌 메뉴 판매를 시작합니다.'});
Object.assign(LV3_BA_MMS,{'피트니스':['재등록 혜택','1개월 추가 증정','#e0457b','#ff7aa5'],'프랜차이즈':['본사 공지','11/1 겨울 시즌 메뉴 출시','#7a4a2a','#b07a4f']});
const LV3_BA_SHOW = ['쇼핑몰','학원','병원','미용실','식당','부동산','프랜차이즈'];
const LV3BA = ({goto}) => {
  const [k, setK] = React.useState(0);
  const list = LV3_BA.filter(x=>LV3_BA_SHOW.includes(x.name));
  const d = list[k];
  const [mt, setMt] = React.useState('lms');
  const baBodyRef = React.useRef(null);
  const [baIn, setBaIn] = React.useState(false);
  React.useEffect(()=>{if(baIn) return; let done=false; const fire=()=>{if(!done){done=true;setBaIn(true);}};
    const chk=()=>{const el=baBodyRef.current; if(!el) return; const r=el.getBoundingClientRect(); const vh=window.innerHeight||800; if(r.top<vh*0.85&&r.bottom>0) fire();};
    const t=setInterval(chk,250); window.addEventListener('scroll',chk,{passive:true,capture:true}); chk();
    return ()=>{clearInterval(t); window.removeEventListener('scroll',chk,{capture:true});};
  },[baIn]);
  const secRef = React.useRef(null);
  const scRef = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(()=>{
    const el = secRef.current; if(!el) return;
    const io = new IntersectionObserver(([e])=>{ if(e.isIntersecting) setInView(true); }, {threshold:.15});
    io.observe(el);
    let lock = false;
    const HDR = 84;
    const onWheel = (e) => {
      if (lock || window.matchMedia('(max-width:860px)').matches) return;
      const hero = document.querySelector('.lv3-hero'); if (!hero) return;
      const secTop = el.getBoundingClientRect().top + scrollY - HDR;
      const y = scrollY;
      if (e.deltaY > 0 && y < secTop - 4) { e.preventDefault(); lock = true; scrollTo({top:secTop, behavior:'smooth'}); setTimeout(()=>lock=false, 900); }
      else if (e.deltaY < 0 && y > 4 && y <= secTop + 4) { e.preventDefault(); lock = true; scrollTo({top:0, behavior:'smooth'}); setTimeout(()=>lock=false, 900); }
    };
    addEventListener('wheel', onWheel, {passive:false});
    return () => { io.disconnect(); removeEventListener('wheel', onWheel); };
  }, []);
  const pick = (i) => setK(i);
  return (
    <section className={"lv3ba"+(inView?" lv3ba--in":"")} id="lv3-why" ref={secRef} style={{'--n':list.length}}>
      <div className="lv3ba__sticky"><div className="lv3-wrap">
        <div className="lv3ba__head">
          <h2 className="lv3-title lv3-reveal lv3-chars"><LV3Chars t="비즈문자로 달라진 "/><span className="lv3-hl"><LV3Chars t="사장님들의 일상" o={10}/></span></h2>
          <p className="lv3-lead lv3-reveal lv3-d2">번거로웠던 고객 안내, 비즈문자로 1초 만에 자동화하세요.</p>
        </div>
        <div className="lv3ba__tabs" role="tablist">{list.map((t,i)=>(
          <button key={t.name} type="button" role="tab" aria-selected={i===k} className={'lv3ba__tab'+(i===k?' on':'')} onClick={()=>pick(i)}><svg viewBox="0 0 24 24"><path d={LV3_BA_IC[t.ic]}/></svg>{t.name}</button>
        ))}</div>
        <div className="lv3ba__prog"><i style={{width:((k+1)/list.length*100)+'%'}}></i></div>
        <div ref={baBodyRef} className={"lv3ba__body"+(baIn?" lv3ba-in":"")}>
          <div className="lv3ba__copy lv3ba-fade" key={'c'+k}>
            <div className="lv3st lv3st--q"><div className="lv3st__row"><i className="lv3st__av"><svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/></svg></i><div className="lv3st__typing"><b></b><b></b><b></b></div><div className="lv3st__bub"><span className="lv3st__who">사장님의 고민</span>{d.before}</div></div></div>
            <div className="lv3st lv3st--a"><div className="lv3st__row"><i className="lv3st__av lv3st__av--b lv3st__in lv3st__d0"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg></i><div className="lv3st__ans">
            <span className="lv3st__tag"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>비즈문자로 해결</span>
            <h3 className="lv3ba__title">{LV3_BA_T2[d.name] ? <>{LV3_BA_T2[d.name][0]} <mark>{LV3_BA_T2[d.name][1]}</mark></> : d.title}</h3>
            <ul className="lv3ba__fx">{d.fx.map((f,i)=><li key={f} className={'lv3st__in lv3st__d'+(i+2)}><span className="lv3ba__ck"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg></span>{f}</li>)}</ul></div></div></div>
          </div>
          <div className="lv3ba__phonewrap">
            <div className="lv3bc" key={'p'+k}>
              <div className="lv3bc__seg" role="tablist">{[['sms','단문'],['lms','장문'],['mms','멀티']].map(([v,l])=>(
                <button key={v} type="button" role="tab" aria-selected={mt===v} className={mt===v?'on':''} onClick={()=>setMt(v)}>{l}</button>
              ))}</div>
              <div className="lv3bc__hd"><i>{d.from.replace('OO','')[0]}</i><div><b>{d.from}</b><small>브랜드 인증 발신 · {d.time}</small></div><span className={'lv3bc__tag lv3bc__tag--'+mt}>{mt==='sms'?'90Byte 단문':mt==='lms'?'2,000Byte 장문':'이미지 첨부'}</span></div>
              <div className="lv3bc__bub lv3ba-fade" key={k+mt}>
                {mt==='mms' ? <div className={'lv3bc__ban'+(LV3_BA_IMG[d.name]?' lv3bc__ban--ph':'')} style={{backgroundImage:LV3_BA_IMG[d.name]?'linear-gradient(180deg,rgba(10,16,30,0) 30%,rgba(10,16,30,.72) 100%),url('+LV3_BA_IMG[d.name]+')':undefined,'--b1':(LV3_BA_MMS[d.name]||LV3_BA_MMS._)[2],'--b2':(LV3_BA_MMS[d.name]||LV3_BA_MMS._)[3]}}><small>{(LV3_BA_MMS[d.name]||LV3_BA_MMS._)[0]}</small><b>{(LV3_BA_MMS[d.name]||LV3_BA_MMS._)[1]}</b><span className="lv3bc__ban-o1"></span><span className="lv3bc__ban-o2"></span></div> : null}
                <p>{mt==='sms' ? (LV3_BA_SMS[d.name]||d.msg.split('\n')[0]) : mt==='lms' ? d.msg : (LV3_BA_SMS[d.name]||d.msg.split('\n')[0])}</p>
              </div>
              <span className="lv3bc__done"><svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>자동 발송 완료</span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

const LandingV3 = () => {
  React.useEffect(()=>{
    let raf=0;
    const run=()=>{raf=0;const sec=document.getElementById('lv3-rvh');const tr=document.getElementById('lv3-rv-track');if(!sec||!tr)return;
      const st=sec.firstElementChild;
      if(innerWidth<700||st.offsetHeight>innerHeight-84+4){sec.classList.add('lv3-rvh--off');sec.style.height='';tr.style.transform='';return;}
      sec.classList.remove('lv3-rvh--off');const dist=Math.max(0,tr.scrollWidth-tr.clientWidth);
      sec.style.height=(st.offsetHeight+dist)+'px';
      const top=sec.getBoundingClientRect().top-84;const p=Math.min(1,Math.max(0,-top/(dist||1)));
      tr.style.transform='translate3d('+(-p*dist)+'px,0,0)';};
    const on=()=>{run();};
    addEventListener('scroll',on,{passive:true,capture:true});addEventListener('resize',on);const t=setTimeout(run,300);run();
    return()=>{removeEventListener('scroll',on,{capture:true});removeEventListener('resize',on);clearTimeout(t);};
  },[]);
  const [lv3Muted, setLv3Muted] = React.useState(true);
  const mutedRef = React.useRef(true);
  React.useEffect(()=>{
    let raf=0;
    const place=()=>{raf=0;const b=document.querySelector('.lv3-hero .lv3-sound');const h=b&&b.closest('.lv3-hero');if(!h)return;if(matchMedia('(max-width:1024px)').matches){b.style.removeProperty('top');b.style.opacity='1';b.style.pointerEvents='auto';return;}const r=h.getBoundingClientRect();const bh=b.offsetHeight||40;const hs=parseFloat(getComputedStyle(h).getPropertyValue('--hs'))||0;const ins=r.height*hs*(innerWidth<=700?.05:.07);const cTop=ins+16,cBot=r.height-ins-bh-16;const lo=Math.max(cTop,84-r.top+16);const hi=Math.min(cBot,innerHeight-r.top-bh-24);const yy=Math.max(cTop,Math.min(cBot,Math.max(lo,hi)));b.style.setProperty('top',yy+'px','important');const hide=(r.top+yy)<92;b.style.opacity=hide?'0':'1';b.style.pointerEvents=hide?'none':'auto';};
    const on=()=>{if(!raf)raf=requestAnimationFrame(place);};
    addEventListener('scroll',on,{passive:true,capture:true});addEventListener('resize',on);const t=setInterval(place,500);place();
    return()=>{removeEventListener('scroll',on,{capture:true});removeEventListener('resize',on);clearInterval(t);cancelAnimationFrame(raf);};
  },[]);
  const { goto, loggedIn } = (window.useNav ? window.useNav() : {});
  const rootRef = React.useRef(null);
  const vidsRef = React.useRef([]);
  const [clip, setClip] = React.useState(0);
  React.useEffect(() => {
    vidsRef.current.forEach((v,i) => {
      if (!v) return;
      v.muted = (i === clip) ? mutedRef.current : true; v.volume = v.muted ? 0 : 1;
      if (i === clip) { try { v.currentTime = 0; } catch(e){} const p = v.play(); if (p && p.catch) p.catch(()=>{}); }
      else { v.pause(); }
    });
    const ni = (clip+1)%LV3_CLIPS.length;
    if (ni !== clip) {
      const t = setTimeout(() => {
        const nx = vidsRef.current[ni];
        if (nx && nx.paused) { try { nx.currentTime = 0; } catch(e){} }
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [clip]);
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add('lv3-js');
    const reveals = Array.from(root.querySelectorAll('.lv3-reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lv3-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rows = Array.from(root.querySelectorAll('.lv3-frow'));
    const sec = root.querySelector('#lv3-features');
    const steps = Array.from(root.querySelectorAll('#lv3-steps [data-i]'));
    const HDR = 84;
    const countUp = (row) => row.querySelectorAll('.lv3-kpi .lv3-v').forEach(el => {
      const txt = el.dataset.t || (el.dataset.t = el.textContent);
      const num = parseFloat(txt.replace(/,/g,'')), dec = ((txt.split('.')[1]||'').match(/\d/g)||[]).length, suf = txt.replace(/[\d.,]/g,'');
      if (reduce || isNaN(num)) return; const t0 = performance.now();
      const tick = (t) => { const q = Math.min((t-t0)/1300,1), e = 1-Math.pow(1-q,3);
        el.textContent = (num*e).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}) + suf; if (q<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    const setOn = (r, on) => { if (on && !r.classList.contains('lv3-on')) { r.classList.add('lv3-on'); countUp(r); } else if (!on) r.classList.remove('lv3-on'); };
    const isSticky = () => true;
    const geom = () => { const b = sec.getBoundingClientRect(); const total = Math.max(sec.offsetHeight - (window.innerHeight - HDR), 1); return { b, total, top: b.top + window.scrollY }; };
    let raf = 0;
    const prog = root.querySelector('#lv3-progress');
    const update = () => { raf = 0; const vh = window.innerHeight;
      const hero = root.querySelector('.lv3-hero'); if (hero) { const hs = reduce ? 0 : Math.min(Math.max(window.scrollY / (hero.offsetHeight * .55), 0), 1); hero.style.setProperty('--hs', hs.toFixed(4)); }
      const why = root.querySelector('#lv3-why'); if (why) { const pc = why.querySelectorAll('.lv3-pain'), N = pc.length; const b = why.getBoundingClientRect(); const tot = Math.max(why.offsetHeight - (vh - HDR), 1);
        const x = Math.min(Math.max((HDR - b.top) / tot, 0), 1) * (N - 1); const cw = pc[0] ? pc[0].offsetWidth : 600; const gap = Math.min(cw * .1, 40);
        pc.forEach((c, i) => { const d = i - x, ad = Math.min(Math.abs(d), 1.6);
          c.style.transform = 'translateX(' + (d * (cw + gap)).toFixed(1) + 'px) scale(' + (1 - Math.min(ad,1) * .12).toFixed(3) + ') rotate(' + (reduce ? 0 : Math.max(-1.5, Math.min(1.5, d)) * -9).toFixed(2) + 'deg) translateY(' + (Math.abs(Math.max(-1.5, Math.min(1.5, d))) * 26).toFixed(1) + 'px)';
          c.style.opacity = (1 - Math.max(ad - 1, 0) * 1.6).toFixed(3); c.classList.toggle('lv3-cur', Math.round(x) === i); });
        why.querySelectorAll('.lv3-why__dots button').forEach((d, i) => d.classList.toggle('on', Math.round(x) === i)); }
      if (prog) { const dh = document.documentElement.scrollHeight - vh; const pg = dh > 0 ? Math.min(window.scrollY / dh, 1) : 0; prog.style.transform = 'scaleX(' + pg.toFixed(4) + ')'; const tk = root.querySelectorAll('#lv3-ticks i'); const ti = Math.round(pg * (tk.length - 1)); tk.forEach((t, i) => t.classList.toggle('on', i === ti)); }
      if (sec && isSticky()) {
        const { b, total } = geom();
        const prog = Math.min(Math.max((HDR - b.top) / total, 0), 1);
        const x = prog * rows.length, idx = Math.min(Math.floor(x), rows.length - 1), local = Math.min(x - idx, 1);
        rows.forEach((r, i) => { setOn(r, i === idx); if (i === idx && !reduce) r.style.setProperty('--p', ((local - .5) * 1.6).toFixed(3)); });
        if (sec.dataset.active !== String(idx)) sec.dataset.active = idx;
        steps.forEach((st, i) => { st.classList.toggle('lv3-cur', i === idx); st.style.setProperty('--f', i < idx ? 1 : i === idx ? local.toFixed(3) : 0); });
      } else {
        rows.forEach(r => { const b = r.getBoundingClientRect();
          if (!reduce) r.style.setProperty('--p', Math.max(-1, Math.min(1, ((b.top + b.height/2) - vh/2) / vh)).toFixed(3));
          if (b.top < vh*.8 && b.bottom > vh*.2) setOn(r, true); });
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    const jump = (e) => { const i = +e.currentTarget.dataset.i; const { top, total } = geom();
      window.scrollTo({ top: top - HDR + ((i + .08) / rows.length) * total, behavior: reduce ? 'auto' : 'smooth' }); };
    steps.forEach(st => st.addEventListener('click', jump));
    const whyEl = root.querySelector('#lv3-why');
    const whyJump = (e) => { const b = e.target.closest('button[data-i]'); if (!b || !whyEl) return; const N = whyEl.querySelectorAll('.lv3-pain').length; const top = whyEl.getBoundingClientRect().top + window.scrollY; const tot = whyEl.offsetHeight - (window.innerHeight - HDR); window.scrollTo({ top: top - HDR + (+b.dataset.i / (N - 1)) * tot + 2, behavior: reduce ? 'auto' : 'smooth' }); };
    if (whyEl) whyEl.addEventListener('click', whyJump);
    let mag = null;
    const resetMag = () => { if (mag) { mag.style.setProperty('--bx','0px'); mag.style.setProperty('--by','0px'); mag = null; } };
    const onPM = (e) => {
      const c = e.target.closest && e.target.closest('.lv3-reason,.lv3-quote,.lv3-ntc');
      if (c) { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - b.left) + 'px'); c.style.setProperty('--my', (e.clientY - b.top) + 'px'); }
      const m = !reduce && e.target.closest && e.target.closest('.lv3-hero-btn,.lv3-btn');
      if (m !== mag) resetMag();
      if (m) { mag = m; const b = m.getBoundingClientRect(); m.style.setProperty('--bx', ((e.clientX - b.left - b.width/2) * .22).toFixed(1) + 'px'); m.style.setProperty('--by', ((e.clientY - b.top - b.height/2) * .3).toFixed(1) + 'px'); }
    };
    root.addEventListener('pointermove', onPM);
    root.addEventListener('pointerleave', resetMag);
    const stages = Array.from(root.querySelectorAll('.lv3-frow .lv3-stage'));
    const onMove = (e) => { const st = e.currentTarget, b = st.getBoundingClientRect(); const x = (e.clientX - b.left)/b.width - .5, y = (e.clientY - b.top)/b.height - .5;
      st.style.setProperty('--ry', (x*10).toFixed(2)+'deg'); st.style.setProperty('--rx', (-y*8).toFixed(2)+'deg'); };
    const onLeave = (e) => { e.currentTarget.style.setProperty('--ry','0deg'); e.currentTarget.style.setProperty('--rx','0deg'); };
    if (!reduce) stages.forEach(st => { st.addEventListener('mousemove', onMove); st.addEventListener('mouseleave', onLeave); });
    const failsafe = setTimeout(() => { reveals.forEach(el => { const b = el.getBoundingClientRect(); if (b.top < window.innerHeight && b.bottom > 0) el.classList.add('lv3-in'); }); }, 2500);
    return () => { clearTimeout(failsafe); io.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); steps.forEach(st => st.removeEventListener('click', jump)); root.removeEventListener('pointermove', onPM); root.removeEventListener('pointerleave', resetMag); stages.forEach(st => { st.removeEventListener('mousemove', onMove); st.removeEventListener('mouseleave', onLeave); }); };
  }, []);

  return (
    <div className="lv3-root" ref={rootRef}>
      <style dangerouslySetInnerHTML={{__html: LV3_CSS}} />
      <div className="lv3-progress"><i id="lv3-progress"></i></div>
      <div className="lv3-ticks" id="lv3-ticks">{Array.from({length:14}).map((_,i)=><i key={i}></i>)}</div>

      <section className="lv3-hero">
        <div className="lv3-hero__video" style={LV3_POSTER?{backgroundImage:`url(${LV3_POSTER})`,backgroundSize:'cover',backgroundPosition:'center'}:{background:'#e9edf2'}}>
          {LV3_CLIPS.map((src,i)=>(
            <video key={i} ref={el=>{vidsRef.current[i]=el;if(el){if(mutedRef.current){el.muted=true;el.defaultMuted=true;el.setAttribute('muted','');el.volume=0;}el.defaultPlaybackRate=1.25;el.playbackRate=1.25;}}} onPlay={e=>{e.currentTarget.playbackRate=1.25;}} className={i===clip?'on':''} autoPlay muted playsInline preload="auto" poster={i===0&&LV3_POSTER?LV3_POSTER:undefined} loop={LV3_CLIPS.length===1} src={src} onEnded={()=>setClip(p=>(p+1)%LV3_CLIPS.length)}></video>
          ))}
          <div className="lv3-hero__vdots" style={LV3_CLIPS.length<2?{display:'none'}:null}>{LV3_CLIPS.map((_,i)=>(<i key={i} className={i===clip?'on':''} onClick={()=>setClip(i)}></i>))}</div>
        </div>
        <div className="lv3-hero__scrim"></div>
        <button type="button" className={'lv3-sound'+(lv3Muted?'':' is-on')} aria-pressed={!lv3Muted} aria-label={lv3Muted?'소리 켜기':'소리 끄기'} onClick={e=>{e.preventDefault();e.stopPropagation();const m=!mutedRef.current;mutedRef.current=m;setLv3Muted(m);document.querySelectorAll('.lv3-hero__video video').forEach(v=>{const cur=v.classList.contains('on');v.muted=m||!cur;if(m){v.volume=0;}else if(cur){v.volume=1;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;mutedRef.current=true;setLv3Muted(true);});}});}}>{lv3Muted ? <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg> : <svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>}<span>{lv3Muted?'소리 켜기':'소리 끄기'}</span></button>
        <div className="lv3-hero__inner">
          <div className="lv3-hero__copy">
                    <h1><span className="lv3-ln"><LV3Chars t="문자 한 통으로"/></span><span className="lv3-ln"><LV3Chars t="고객과 연결되세요" o={8}/></span></h1>
          <p>발송부터 수신 확인까지, 비즈문자 하나로</p>
          <div className="lv3-hero__cta">
            <button className="lv3-hero-btn" onClick={()=>goto && goto(5)}>지금 시작하기<span className="lv3-hero-btn__arw"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button>
          </div>
          </div>
        </div>
        <div className="lv3-hero__scroll">SCROLL</div>
      </section>

      <LV3BA goto={goto}/>

      <section className="lv3-block lv3-center lv3-rvsec lv3-rvh" id="lv3-rvh">
        <div className="lv3-rvh__sticky">
        <div className="lv3-wrap">
          <h2 className="lv3-title lv3-reveal lv3-chars lv3-rv__title"><LV3Chars t="숫자로 증명된 비즈문자 도입 효과"/></h2>
          <p className="lv3-lead lv3-reveal lv3-d2">이미 수많은 사장님들이 효과를 보고 있습니다.</p>
        </div>
        <div className="lv3-rv__viewport lv3-reveal lv3-d2">
          <svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><defs><linearGradient id="lv3StarG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4A3"/><stop offset=".45" stopColor="#FFD84D"/><stop offset="1" stopColor="#FFB300"/></linearGradient></defs></svg>
          <div className="lv3-rv__track" id="lv3-rv-track">
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>하루 만에 완료</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">쇼핑몰</span></div><h3>주소록 고민, 등록대행으로 하루 만에 해결했어요.</h3><small>온라인 쇼핑몰, B 담당자님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>90% 단축</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">학원</span></div><h3>학생별로 나눠 예약 발송하니 공지가 정말 편해졌어요.</h3><small>수학 전문 학원, C 원장님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>100% 보장</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">기업</span></div><h3>충전금 걱정 없이 믿고 쓸 수 있는 곳이라 선택했어요.</h3><small>A사, K 대표님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>3.4배 상승</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">매장</span></div><h3>행사 문자를 보내면 평달보다 매출이 3~4배 나와요.</h3><small>프랜차이즈 매장, L 점장님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>92%</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">병원</span></div><h3>병원 이름으로 보내니 예약 확인 응답이 확실히 늘었어요.</h3><small>OO치과, J 실장님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>1.6배 상승</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">헬스장</span></div><h3>만료 안내를 자동으로 보내니 재등록 회원이 늘었어요.</h3><small>피트니스 센터, S 관장님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>2배 증가</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">식당</span></div><h3>단골 고객께만 골라 보내니 방문이 눈에 띄게 늘었어요.</h3><small>한식당, C 사장님</small></div>
              </article>
              <article className="lv3-rv">
                <div className="lv3-rv__tx"><div className="lv3-rv__kpi"><strong>2배 증가</strong></div><div className="lv3-rv__meta"><span className="lv3-rv__stars" aria-label="별점 5점"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg></span><span className="lv3-rv__tag">부동산</span></div><h3>새 매물 소식을 바로 보내니 문의가 두 배로 늘었어요.</h3><small>공인중개사무소, H 대표님</small></div>
              </article>
          </div>
        </div>
        </div>
      </section>

      

      {window.LV3Steps ? <><LV3Trust/><LV3Steps/><LV3FeatGrid/><LV3Faq/></> : null}

      <section className="lv3-block lv3-notice-sec lv3-nsplit">
        <div className="lv3-wrap lv3-nsplit__grid">
          <div className="lv3-nsplit__side">
            <span className="lv3x-tag lv3-reveal">새 소식</span>
            <h2 className="lv3-nsplit__h2 lv3-reveal lv3-chars"><LV3Chars t="공지사항"/></h2>
            <p className="lv3-lead lv3-reveal lv3-d2">서비스 변경·점검·정책 안내 등 비즈 문자의 주요 소식을 확인하세요</p>
            <button type="button" className="lv3-nsplit__all lv3-reveal lv3-d2" onClick={()=>goto && goto(loggedIn ? 30 : 12)}>전체 보기<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
          </div>
          <div className="lv3-notices lv3-reveal lv3-d2">
            {(typeof NOTICES !== 'undefined' ? NOTICES : []).slice(0,5).map(([t,tone,pill,date],i)=>(
              <button key={i} type="button" className="lv3-ntc" onClick={()=>goto && goto(loggedIn ? 30 : 12)}>
                <span className={'lv3-ntc__tag lv3-ntc__tag--'+tone}>{pill}</span>
                <span className="lv3-ntc__t">{t.replace(/^\[공지\]\s*/,'')}</span>
                <time className="lv3-ntc__d">{date}</time>
                <svg className="lv3-ntc__arw" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="lv3-block lv3-cta lv3-sec-ink lv3-cta-band lv3-cta-photo">
        <div className="lv3-cta-photo__bg"><image-slot id="cta-bg" shape="rect" placeholder=" "></image-slot><span className="lv3-cta-photo__hint">배경 사진을 끌어다 놓으세요</span></div>
        <div className="lv3-cta-photo__scrim"></div>
        <div className="lv3-wrap">
          <h2 className="lv3-reveal lv3-chars"><LV3Chars t="문자, 이제 업그레이드할 시간"/></h2>
          <div className="lv3-btns lv3-reveal lv3-d1">
            <button className="lv3-hero-btn lv3-cta-main" onClick={()=>goto && goto(5)}>지금 시작하기<span className="lv3-hero-btn__arw"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></button>
            
          </div>
        </div>
      </section>
    </div>
  );
};
window.LandingV3 = LandingV3;

window.LandingV2 = LandingV3;
/* 메인 랜딩(#2) — 좌측 사이드바 제거, 상단 고정 GNB + 100% 풀폭 캔버스 */
const LV3Frame2 = () => (
  <section data-screen-label="02 메인 랜딩">
    <PublicHeader activeKey="" promo={false}/>
    <main className="w-full"><LandingV3/></main>
    <div className="lv3-footwrap"><Footer/></div>
  </section>
);
window.Frame2 = LV3Frame2;

;(function(){
  if (window.__lv3SR) return; window.__lv3SR = 1;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const SEL = '.lv3-root section:not(.lv3-hero) :is(.lv3fg__card,.lv3-rv,.lv3ba__tabs,.lv3bc,.lv3ba__copy,.lv3x-qa details,.lv3-ntc,.lv3x-step,.lv3x-steps>*,.lv3-nsplit__all,.lv3-cta-band .lv3-btn)';
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lv3-sr-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  const scan = () => document.querySelectorAll(SEL).forEach(el => {
    if (el.dataset.sr || el.closest('.lv3-reveal:not(.lv3-in)') && el.classList.contains('lv3-reveal')) return;
    el.dataset.sr = 1;
    const sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty('--sr-d', Math.min(sib, 6) * 70 + 'ms');
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * .92 && r.bottom > 0) { el.classList.add('lv3-sr-in'); return; }
    el.classList.add('lv3-sr'); io.observe(el);
  });
  const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(scan, 120); });
  const start = () => { scan(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 300);
  setTimeout(() => document.querySelectorAll('.lv3-sr:not(.lv3-sr-in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < 0) el.classList.add('lv3-sr-in'); }), 4000);
})();

/* hero video: per-scene exposure balance (darker scenes lifted to match brightest scene) */
;(function(){
  if (window.__lv3EXP) return; window.__lv3EXP = 1;
  const c = document.createElement('canvas'); c.width = 32; c.height = 18;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  let ref = 0, cur = 1;
  setInterval(() => {
    const v = document.querySelector('.lv3-hero video');
    if (!v || v.paused || v.readyState < 2) return;
    try {
      ctx.drawImage(v, 0, 0, 32, 18);
      const d = ctx.getImageData(0, 0, 32, 18).data; let s = 0;
      for (let i = 0; i < d.length; i += 4) s += .2126*d[i] + .7152*d[i+1] + .0722*d[i+2];
      const l = s / (d.length/4) / 255;
      if (l < .04) return;
      ref = Math.max(ref * .9995, l);
      const want = Math.min(1.3, Math.max(1, ref / l));
      cur += (want - cur) * .35;
      v.style.setProperty('--lv3-exp', cur.toFixed(3));
    } catch (e) {}
  }, 250);
})();

;(function(){
  if (window.__lv3TX) return; window.__lv3TX = 1;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lv3-tx-in'); io.unobserve(e.target); } }), { threshold: .2, rootMargin: '0px 0px -8% 0px' });
  const split = (h) => {
    let i = 0;
    const walk = (node) => Array.from(node.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const c of n.textContent) { if (c === ' ' || c === '\n') { f.appendChild(document.createTextNode(c)); continue; } const sp = document.createElement('span'); sp.className = 'lv3-ch'; sp.style.setProperty('--ci', i++); sp.textContent = c; f.appendChild(sp); }
        n.replaceWith(f);
      } else if (n.nodeType === 1 && !n.classList.contains('lv3-ch') && n.tagName !== 'BR') walk(n);
    });
    walk(h);
  };
  const scan = () => {
    document.querySelectorAll('.lv3-root h2, .lv3-root [class*="__title"]:is(h3,h4), .lv3-root [class*="__h2"]').forEach(h => {
      if (h.closest('.lv3-hero,header,footer,nav,.lv3bc,.lv3ba__phonewrap,.lv3-rv,dialog,[role="dialog"]')) return;
      if (h.dataset.tx) return; h.dataset.tx = 1;
      if (!h.querySelector('.lv3-ch')) split(h);
      h.classList.add('lv3-tx');
      const r = h.getBoundingClientRect();
      if (r.bottom < 0) h.classList.add('lv3-tx-in'); else io.observe(h);
    });
    document.querySelectorAll('.lv3-root :is(.lv3-lead,.lv3x-tag,.lv3-eyebrow,[class*="__sub"],[class*="__lead"]):not(.lv3-reveal):not([data-tx])').forEach(el => {
      if (el.closest('.lv3-hero,header,footer,nav,.lv3bc,.lv3-rv')) return;
      el.dataset.tx = 1; el.classList.add('lv3-txf');
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) el.classList.add('lv3-tx-in'); else io.observe(el);
    });
  };
  const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(scan, 150); });
  const start = () => { scan(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else setTimeout(start, 350);
})();
