/* ===== زرار عايم (٣ شرطات) بيفتح شاشة «كل الأقسام» =====
   طلب محمد ٣١ ديسمبر: مفيش قايمة منسدلة — شاشة كاملة بمربعات لكل أقسام الشريط،
   والمربعات تدخل بأنيميشن متتالي. الزرار برتقاني (مختلف عن تيل المساعد). */
(function () {
  "use strict";
  if (document.getElementById("mk-qn")) return;
  var I = {
    account: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c1.6-3.6 4.2-5.4 7-5.4s5.4 1.8 7 5.4"/>',
    support: '<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/>',
    tracks: '<path d="M4 7h9M4 12h13M4 17h7"/><circle cx="18" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
    guide: '<path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z"/>',
    material: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    quiz: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1 1-1.1 1.8"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
    assess: '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
    research: '<path d="M9 3h6M10 3v6l-4.5 8.5A2 2 0 0 0 7.3 21h9.4a2 2 0 0 0 1.8-3.5L14 9V3"/>',
    progress: '<path d="M4 17l5-5 4 3 6-7"/><path d="M15 8h4v4"/>',
    plan: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 3v4M16 3v4M4 11h16"/>',
    library: '<path d="M4 5v14M8 5v14M12 5v14"/><path d="M15 6l4 12"/>'
  };
  var ITEMS = [
    { t: "حسابي",        href: "account", icon: I.account },
    { t: "ادعمنا",        href: "support", icon: I.support },
    { t: "المسارات",      go: "welcome",  icon: I.tracks },
    { t: "الدليل",        go: "guide",    icon: I.guide },
    { t: "الملخصات",      go: "material", icon: I.material },
    { t: "أسئلة",         go: "quiz",     icon: I.quiz },
    { t: "التقييمات",     go: "assess",   icon: I.assess },
    { t: "المشروعات البحثية", go: "research", icon: I.research },
    { t: "تقدمي",         go: "progress", icon: I.progress },
    { t: "جدولي",         go: "plan",     icon: I.plan },
    { t: "المكتبة",       href: "library", icon: I.library }
  ];
  var css = document.createElement("style");
  css.textContent = [
    "#mk-qn{position:fixed;bottom:96px;left:16px;z-index:10000;width:56px;height:56px}",
    "#mk-qn-btn{width:56px;height:56px;border-radius:50%;background:#C2410C;color:#fff;border:2px solid #061815;",
    "cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;",
    "box-shadow:0 8px 22px rgba(0,0,0,.4);transition:transform .15s}",
    "#mk-qn-btn:hover{transform:scale(1.06)}",
    "#mk-qn-btn svg{width:24px;height:24px;display:block}",
    "#mk-qn-screen{position:fixed;inset:0;z-index:10050;color:#eaf7f3;display:none;",
    "background:radial-gradient(120% 80% at 100% 0%,rgba(255,138,61,.13),transparent 55%),",
    "radial-gradient(100% 70% at 0% 100%,rgba(255,138,61,.08),transparent 60%),#061815;",
    "flex-direction:column;direction:rtl;text-align:right;font-family:system-ui,'Cairo',sans-serif;",
    "overflow:auto;padding:18px 16px 28px;animation:mkqnFade .22s ease both}",
    "#mk-qn-screen.open{display:flex}",
    "#mk-qn-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}",
    "#mk-qn-title{font-weight:900;font-size:20px;position:relative;padding-bottom:10px;display:inline-block}",
    "#mk-qn-title::after{content:'';position:absolute;right:0;bottom:0;width:72px;height:4px;border-radius:3px;",
    "background:linear-gradient(90deg,#ff8a3d,#C2410C)}",
    "#mk-qn-x{background:#14332c;border:1px solid #1d4a41;color:#eaf7f3;border-radius:999px;width:40px;height:40px;",
    "font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}",
    "#mk-qn-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}",
    "@media(min-width:720px){#mk-qn-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}}",
    "@media(min-width:1100px){#mk-qn-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;max-width:1000px}}",
    ".mk-qn-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;",
    "background:#0f2f29;border:1px solid rgba(255,138,61,.22);border-radius:16px;padding:18px 10px;min-height:104px;",
    "color:#eaf7f3;text-decoration:none;font:700 13.5px system-ui,'Cairo',sans-serif;cursor:pointer;",
    "opacity:0;transform:translateY(14px);animation:mkqnIn .38s cubic-bezier(.22,.9,.28,1) forwards}",
    ".mk-qn-tile:hover,.mk-qn-tile:active{background:#16362f;border-color:#ff8a3d;",
    "box-shadow:0 0 0 1px rgba(255,138,61,.35),0 8px 22px rgba(255,138,61,.16)}",
    ".mk-qn-tile svg{width:26px;height:26px;color:#ff8a3d}",
    "#mk-qn-x{border-color:rgba(255,138,61,.3)}",
    "#mk-qn-x:hover,#mk-qn-x:active{border-color:#ff8a3d;color:#ff8a3d}",
    "@keyframes mkqnFade{from{opacity:0}to{opacity:1}}",
    "@keyframes mkqnIn{to{opacity:1;transform:none}}",
    "@media(prefers-reduced-motion:reduce){#mk-qn-screen{animation:none}.mk-qn-tile{opacity:1;transform:none;animation:none}}"
  ].join("");
  document.head.appendChild(css);

  var wrap = document.createElement("div");
  wrap.id = "mk-qn";
  wrap.innerHTML =
    '<button id="mk-qn-btn" type="button" aria-label="كل الأقسام" aria-expanded="false">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<div id="mk-qn-screen" role="dialog" aria-modal="true" aria-label="كل الأقسام">' +
    '<div id="mk-qn-top"><span id="mk-qn-title">كل الأقسام</span>' +
    '<button id="mk-qn-x" type="button" aria-label="رجوع">×</button></div>' +
    '<div id="mk-qn-grid"></div></div>';
  document.body.appendChild(wrap);

  var btn = document.getElementById("mk-qn-btn");
  var screen = document.getElementById("mk-qn-screen");
  var grid = document.getElementById("mk-qn-grid");

  ITEMS.forEach(function (it, i) {
    var el = document.createElement(it.href ? "a" : "button");
    el.className = "mk-qn-tile";
    el.style.animationDelay = (60 + i * 45) + "ms";
    if (it.href) el.setAttribute("href", it.href); else el.setAttribute("type", "button");
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
                   'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + it.icon + "</svg>" +
                   "<span>" + it.t + "</span>";
    el.addEventListener("click", function () {
      close();
      if (it.href) return;
      var target = document.querySelector('.mkstrip-tab[data-go="' + it.go + '"]') ||
                   document.querySelector('[data-go="' + it.go + '"]');
      if (target) target.click();
      else location.href = "/#/" + it.go;
    });
    grid.appendChild(el);
  });

  var lastFocus = null;
  function open() {
    lastFocus = document.activeElement;
    screen.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    try { screen.scrollTop = 0; } catch (e) {}
    document.documentElement.style.overflow = "hidden";
    setTimeout(function () { var x = document.getElementById("mk-qn-x"); if (x) x.focus(); }, 30);
  }
  function close() {
    if (!screen.classList.contains("open")) return;
    screen.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    try { if (lastFocus && lastFocus.focus) lastFocus.focus(); } catch (e) {}
  }
  btn.addEventListener("click", open);
  document.getElementById("mk-qn-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  /* مش بيظهر في شاشة اختيار المسار (الزائر الجديد) ولا في تاب المسارات */
  function sync() {
    var v = document.body.dataset.view;
    var ai = document.getElementById("mk-ai-panel");
    var hide = v === "welcome" || v === "track" || !!(ai && ai.classList.contains("open"));
    wrap.style.display = hide ? "none" : "";
    if (hide) close();
  }
  document.addEventListener("mk:view", function () { setTimeout(sync, 0); });
  sync();

  /* مساعد مراكم لما يتفتح بيغطي نص الإجابة على الموبايل — الزرار بيختفي وهو مفتوح */
  (function watchAI() {
    function attach(el) {
      try {
        new MutationObserver(sync).observe(el, { attributes: true, attributeFilter: ["class"] });
      } catch (e) {}
      sync();
    }
    var p = document.getElementById("mk-ai-panel");
    if (p) { attach(p); return; }
    var tries = 0;
    var iv = setInterval(function () {
      p = document.getElementById("mk-ai-panel");
      if (p || ++tries > 40) { clearInterval(iv); if (p) attach(p); }
    }, 250);
  })();
})();
