/* ===== مساعد مراكم — snippet جاهز للتركيب =====
   يتحط قبل </body> في كل صفحة (أو في القالب المشترك).
   غيّر WORKER_URL لرابط الـWorker.
   مفيش مكتبات خارجية. الفلترة والسقف كله على السيرفر، والعدّاد اللي هنا للعرض بس.
*/
(function () {
  var WORKER_URL = "https://merakmeen-ai.sharafm381.workers.dev";
  var LIMIT = 2;
  if (document.getElementById("mk-ai")) return;

  /* ---- عدّاد الطالب (للعرض) ---- */
  var KEY = "mk_ai_quota";
  /* معرّف الجهاز: بيتولد مرة ويفضل في المتصفح. الـWorker بيحسب سقف الرسالتين عليه، مش على IP */
  var DKEY = "mk-device-v1";
  function deviceId() {
    try {
      var d = localStorage.getItem(DKEY);
      if (!d) {
        d = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10));
        localStorage.setItem(DKEY, d);
      }
      return d;
    } catch (e) { return ""; }
  }
  /* ---- توكن موقّع من الـWorker (HMAC) ----
     بيتبعت في الهيدر x-mk-token مع كل رسالة. صلاحيته ٣٠ يوم، وبنجدده قبل ما يخلص بيوم.
     لو الشبكة قطعت أو الطلب فشل، بنبعت الرسالة من غير توكن (الـWorker لسه بيقبل الجهاز الخام مؤقتًا). */
  var TKEY = "mk-token-v1";
  var memToken = null;
  function readToken() {
    try {
      var s = JSON.parse(localStorage.getItem(TKEY) || "null");
      if (s && s.t && s.exp && s.exp - Date.now() > 86400000) return s.t;
    } catch (e) {}
    return null;
  }
  function saveToken(tok, exp) {
    memToken = tok;
    try { localStorage.setItem(TKEY, JSON.stringify({ t: tok, exp: exp || (Date.now() + 29 * 86400000) })); } catch (e) {}
  }
  var tokenWait = null;
  function getToken() {
    var cached = readToken() || memToken;
    if (cached) return Promise.resolve(cached);
    if (tokenWait) return tokenWait;
    var dev = deviceId();
    if (!dev) return Promise.resolve(null);
    tokenWait = fetch(WORKER_URL + "/api/token", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ device: dev }),
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.token) { saveToken(d.token, d.exp); return d.token; }
        return null;
      })
      .catch(function () { return null; })
      .then(function (tok) { tokenWait = null; return tok; });
    return tokenWait;
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }
  function getUsed() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (s.d !== today()) return 0;
      return Math.min(LIMIT, parseInt(s.n || 0, 10) || 0);
    } catch (e) {
      return 0;
    }
  }
  function setUsed(n) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ d: today(), n: Math.max(0, Math.min(LIMIT, n)) }));
    } catch (e) {}
  }

  var css = document.createElement("style");
  css.textContent = [
    "#mk-ai-btn{position:fixed;bottom:16px;left:16px;z-index:9998;width:68px;height:68px;border-radius:50%;",
    "background:#2ee6b6;color:#061815;border:0;cursor:pointer;display:flex;flex-direction:column;",
    "align-items:center;justify-content:center;gap:1px;font-family:system-ui,'Cairo',sans-serif;",
    "box-shadow:0 8px 24px rgba(0,0,0,.38);transition:transform .15s}",
    "#mk-ai-btn:hover{transform:scale(1.06)}",
    "#mk-ai-btn b{font-size:11px;font-weight:800;line-height:1}",
    "#mk-ai-btn span{font-size:17px;font-weight:900;line-height:1;letter-spacing:.5px}",
    "#mk-ai-panel{position:fixed;bottom:16px;left:16px;z-index:9999;width:min(360px,92vw);",
    "max-height:min(540px,84vh);display:none;flex-direction:column;background:#0b1f1b;color:#eaf7f3;",
    "border:1px solid #1d4a41;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;",
    "font-family:system-ui,'Cairo',sans-serif;direction:rtl;text-align:right}",
    "#mk-ai-panel.open{display:flex}",
    "#mk-ai-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;",
    "background:#0f2f29;border-bottom:1px solid #1d4a41}",
    "#mk-ai-head .t{font-weight:800;font-size:14px}",
    "#mk-ai-left{font-size:11px;color:#9fd8c8;background:#123a32;border:1px solid #1d4a41;",
    "border-radius:999px;padding:2px 8px;white-space:nowrap}",
    "#mk-ai-close{background:transparent;border:0;color:#9fd8c8;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}",
    "#mk-ai-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:9px;font-size:13.5px;line-height:1.75}",
    ".mk-ai-m{max-width:88%;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-break:break-word}",
    ".mk-ai-u{align-self:flex-start;background:#2ee6b6;color:#061815;border-bottom-left-radius:4px}",
    ".mk-ai-a{align-self:flex-end;background:#14332c;border:1px solid #1d4a41;border-bottom-right-radius:4px}",
    "#mk-ai-form{display:flex;gap:8px;padding:9px;border-top:1px solid #1d4a41;background:#0f2f29}",
    "#mk-ai-in{flex:1;resize:none;height:42px;max-height:100px;background:#08201b;color:#eaf7f3;",
    "border:1px solid #1d4a41;border-radius:10px;padding:9px;font:inherit;font-size:13.5px}",
    "#mk-ai-send{background:#C2410C;color:#fff;border:0;border-radius:10px;padding:0 14px;font:800 13.5px system-ui;cursor:pointer}",
    "#mk-ai-send:disabled{opacity:.5;cursor:default}",
    "#mk-ai-bot{font-style:normal;font-size:10px;font-weight:700;color:#061815;background:#2ee6b6;border-radius:6px;padding:1px 5px;margin-inline-start:6px;vertical-align:middle}",
    "#mk-ai-warn{padding:7px 12px;font-size:11px;color:#c8e6dc;background:#123a32;border-bottom:1px solid #1d4a41;line-height:1.5}",
  ].join("");
  document.head.appendChild(css);

  var wrap = document.createElement("div");
  wrap.id = "mk-ai";
  wrap.innerHTML =
    '<button id="mk-ai-btn" type="button" aria-label="مساعد AI"><b>مساعد</b><span>AI</span></button>' +
    '<div id="mk-ai-panel">' +
    '<div id="mk-ai-head"><span class="t">مساعد مراكم <em id="mk-ai-bot">آلي</em></span><span id="mk-ai-left"></span>' +
    '<button id="mk-ai-close" type="button" aria-label="إغلاق">×</button></div>' +
    '<div id="mk-ai-warn">مساعد آلي، ممكن يغلط. راجع الدرس أو كتاب الوزارة. متكتبش اسمك أو رقمك أو إيميلك هنا.</div>' +
    '<div id="mk-ai-log"></div>' +
    '<form id="mk-ai-form">' +
    '<textarea id="mk-ai-in" placeholder="اكتب سؤالك في الدرس ده…" maxlength="400"></textarea>' +
    '<button id="mk-ai-send" type="submit">اسأل</button>' +
    "</form>" +
    "</div>";
  /* لو السقف اليومي الكلي للـAI قفل، الأيقونة تتشال خالص لحد بكره (طلب محمد ٣١ ديسمبر) */
  var CAPKEY = "mk-ai-cap-v1";
  function capHiddenToday() { try { return localStorage.getItem(CAPKEY) === today(); } catch (e) { return false; } }
  function hideAI() {
    try { localStorage.setItem(CAPKEY, today()); } catch (e) {}
    try { wrap.remove(); } catch (e) { wrap.style.display = "none"; }
  }
  if (capHiddenToday()) return;
  document.body.appendChild(wrap);

  var btn = wrap.querySelector("#mk-ai-btn");
  var panel = wrap.querySelector("#mk-ai-panel");
  var log = wrap.querySelector("#mk-ai-log");
  var form = wrap.querySelector("#mk-ai-form");
  var input = wrap.querySelector("#mk-ai-in");
  var send = wrap.querySelector("#mk-ai-send");
  var leftEl = wrap.querySelector("#mk-ai-left");
  var started = false;

  function paint() {
    var left = LIMIT - getUsed();
    leftEl.textContent = left > 0 ? "فاضلك " + left + " من " + LIMIT : "خلصت رسايل النهاردة";
    leftEl.dir = "rtl";
    if (left <= 0) {
      send.disabled = true;
      input.disabled = true;
      input.placeholder = "خلصت الـ" + LIMIT + " رسايل بتوع النهاردة. بكرة يرجعوا.";
    }
  }

  function add(text, who) {
    var d = document.createElement("div");
    d.className = "mk-ai-m " + (who === "u" ? "mk-ai-u" : "mk-ai-a");
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  btn.addEventListener("click", function () {
    panel.classList.add("open");
    btn.style.display = "none";
    paint();
    if (!started) {
      started = true;
      add("أهلاً. اسألني في الدرس اللي انت واقف عليه وأنا أجاوبك من الملخص والأسئلة اللي هنا. عندك رسالتين في اليوم.", "a");
    }
    if (!input.disabled) input.focus();
  });
  wrap.querySelector("#mk-ai-close").addEventListener("click", function () {
    panel.classList.remove("open");
    btn.style.display = "flex";
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.dispatchEvent(new Event("submit"));
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q || send.disabled) return;
    add(q, "u");
    input.value = "";
    setUsed(getUsed() + 1);
    paint();
    send.disabled = true;
    var wait = add("…", "a");

    var payload = {
      q: q,
      page: location.pathname.replace(/^.*\//, "/"),
      subject: (location.pathname.match(/\/lesson-([a-z0-9]+)-\d+(?:\.html)?$/) || [])[1] || null,
      device: deviceId(),
    };

    /* /api/ai = بروكسي على نفس السيرفر عشان يشتغل من أي أوريجن (التيست/معاينة/APK).
       ملاحظة: الـWorker بيحسب السقف على IP الاتصال، فالطلبات اللي بتمر من البروكسي بتتشارك
       في نفس العدّاد لحد ما الـWorker يسمح بالأوريجنات دي ويتنادى مباشرة. */
    function apiURL() {
      try {
        if (/^https?:$/.test(location.protocol)) return location.origin + "/api/ai";
      } catch (e) {}
      return "https://merakmeen.pages.dev/api/ai";
    }
    function ask(url, tok) {
      var hdrs = { "content-type": "application/json" };
      if (tok) hdrs["x-mk-token"] = tok;
      return fetch(url, {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify(payload),
      }).then(function (r) {
        if (!r.ok) { var e1 = new Error("http " + r.status); e1.kind = "http"; throw e1; }
        return r.text().then(function (t) {
          var d = null;
          try { d = JSON.parse(t); } catch (e2) {}
          if (!d || typeof d.answer !== "string" || !d.answer) { var e3 = new Error("bad body"); e3.kind = "bad"; throw e3; }
          return d;
        });
      });
    }

    var firstKind = null;
    /* النداء المباشر الأول: على اللايف مسموح وبيسيب سقف الرسالتين لكل طالب لوحده.
       البروكسي fallback للأوريجنات اللي الـWorker مش بيسمح بيها (التيست، لينك معاينة، APK). */
    getToken()
      .then(function (tok) { return ask(WORKER_URL, tok); })
      .catch(function (e) {
        firstKind = (e && e.kind) || "net";
        return ask(apiURL(), readToken() || memToken);
      })
      .then(function (d) {
        if (d && d.limited) { hideAI(); return; }
        var quotaHit = (typeof d.left === "number" && d.left <= 0) || /خلصت الرسالتين|خلصت الـ/.test(d.answer || "");
        if (quotaHit) {
          setUsed(LIMIT);
          paint();
          wait.textContent = "وصلت لحد الرسالتين النهاردة. المساعد هيرجع لك بكرة، والملخص والأسئلة والإجابة المتوقعة موجودين في الدرس نفسه تحت.";
          send.disabled = true;
          input.disabled = true;
          return;
        }
        wait.textContent = d.answer;
        if (typeof d.left === "number") { setUsed(LIMIT - d.left); paint(); }
      })
      .catch(function (e) {
        setUsed(Math.max(0, getUsed() - 1));
        paint();
        var net = firstKind === "net" && !(e && e.kind);
        wait.textContent = net ? "النت قطع. جرّب تاني." : "المساعد مش متاح دلوقتي، جرّب بعد شوية.";
      })
      .then(function () {
        if (LIMIT - getUsed() > 0) send.disabled = false;
        if (!input.disabled) input.focus();
      });
  });

  /* الموبايل: خلّي النافذة فوق الكيبورد بدل ما يتغطى */
  function fitViewport() {
    var vv = window.visualViewport;
    var kb = vv ? Math.max(0, window.innerHeight - vv.height - (vv.offsetTop || 0)) : 0;
    var pad = 16 + kb;
    panel.style.bottom = pad + "px";
    btn.style.bottom = pad + "px";
    var avail = (vv ? vv.height : window.innerHeight) - 24;
    panel.style.maxHeight = Math.max(220, Math.min(540, avail)) + "px";
  }
  window.addEventListener("resize", fitViewport);
  window.addEventListener("orientationchange", fitViewport);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitViewport);
    window.visualViewport.addEventListener("scroll", fitViewport);
  }
  input.addEventListener("focus", function () { setTimeout(fitViewport, 250); });
  fitViewport();

  paint();
  /* نسأل الـWorker حالة السقف اليومي: لو مقفول، الأيقونة تتشال من أول لحظة */
  fetch(WORKER_URL + "/", { method: "GET", cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { if (d && d.ai === false) hideAI(); })
    .catch(function () {});
  /* نجيب التوكن بدري (مرة واحدة) عشان أول رسالة تطلع بسرعة وموقّعة */
  getToken();
})();
