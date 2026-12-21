/* بوابة أول دخول — طلب محمد (١٨ ديسمبر): أي زائر جديد يشوف شاشة ترحيب ويختار مساره الأول.
   الاسم + المسار بس (مفيش تليفون، مفيش إيميل، مفيش أي حاجة بتطلع من المتصفح).
   مفيش «دخول كضيف» خلاص: مفيش مسار = مفيش مواد. */
(function () {
  "use strict";
  var ACC = "mk-accounts-v1", SESS = "mk-session-v1", CHOICE = "merakmeen-choice",
      NAME = "merakmeen-name", ONB = "mk-onboard-v1";
  var TRACKS = [
    { k: "med",  n: "طب وعلوم حياة",    s: "فيزياء أو رياضيات" },
    { k: "eng",  n: "هندسة وعلوم حاسب", s: "كيمياء أو برمجة" },
    { k: "biz",  n: "إدارة أعمال",      s: "إدارة أعمال" },
    { k: "arts", n: "آداب وفنون",       s: "علم نفس" }
  ];
  /* المادة التخصصية: الطالب بيختار واحدة بس من اللي في مساره */
  var TRACK_ELEC = { med: ["physics", "math"], eng: ["chem", "prog"], biz: ["acc", "mgmt"], arts: ["psych", "it2", "de2", "fr2"] };
  var ELEC_NAME = { physics: "فيزياء", math: "رياضيات", chem: "كيمياء", prog: "برمجة وذكاء اصطناعي",
                    psych: "علم نفس", it2: "إيطالي", de2: "ألماني", fr2: "فرنساوي",
                    acc: "محاسبة", mgmt: "إدارة أعمال" };
  /* لو حد خزّن مفتاح المادة بدل اسم المادة (phy بدل physics) بنقبله برضه */
  var ELEC_ALIAS = { phy: "physics" };

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function jget(k, d) { try { var v = JSON.parse(get(k) || "null"); return v === null ? d : v; } catch (e) { return d; } }

  function accounts() { var a = jget(ACC, []); return Array.isArray(a) ? a : []; }
  function hasTrack() { var c = jget(CHOICE, null); return !!(c && c.track); }
  /* نسخة احتياطية من الحساب في كوكي طويل العمر: لو المتصفح مسح الـlocalStorage
     (بيحصل كتير على أندرويد/سامسونج) الطالب يفضل مسجّل بدل ما يتسأل تاني. */
  var MIRROR = "mk-acc";
  function mirrorSet(acc) {
    try {
      var d = new Date(); d.setTime(d.getTime() + 730 * 864e5);
      var v = encodeURIComponent(JSON.stringify({ id: acc.id, name: acc.name || "", email: acc.email || "",
                                                  track: acc.track || "", elective: acc.elective || "" }));
      document.cookie = MIRROR + "=" + v + "; expires=" + d.toUTCString() + "; path=/; SameSite=Lax";
    } catch (e) {}
  }
  function mirrorGet() {
    try {
      var m = document.cookie.match(/(?:^|; )mk-acc=([^;]*)/);
      if (!m) return null;
      var v = JSON.parse(decodeURIComponent(m[1]));
      return (v && v.track) ? v : null;
    } catch (e) { return null; }
  }
  /* مفيش حساب = مفيش دخول. الملخصات والدروس مقفولة على أي حد من غير حساب. */
  function passed() { return accounts().length > 0 || !!mirrorGet() || !!jget(ONB, null); }
  /* لو الحساب ضاع من التخزين بس الكوكي/البروفايل القديم موجودين، بنرجّع حساب محلي عشان مايتسألش تاني */
  function ensureAccount() {
    if (accounts().length) return;
    var o = jget(ONB, null) || {}, m = mirrorGet() || {}, ch = jget(CHOICE, {}) || {};
    var track = o.track || m.track || ch.track || "";
    if (!track) return;
    var acc = { id: m.id || ("r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
                name: o.name || m.name || "", email: m.email || "", track: track,
                elective: o.elective || m.elective || ch.elective || "",
                created: Date.now(), progress: {}, restored: true };
    set(ACC, JSON.stringify([acc]));
    if (!get(SESS)) set(SESS, JSON.stringify({ id: acc.id, at: Date.now() }));
    if (!jget(CHOICE, null)) { ch.track = track; ch.elective = acc.elective || null; set(CHOICE, JSON.stringify(ch)); }
  }
  function isAccountPage() { return /(^|\/)account(?:\.html)?$/.test(location.pathname); }
  function isLessonPage() { return /lesson-[a-z0-9-]+(?:\.html)?$/.test(location.pathname); }
  function myAccount() {
    var all = accounts(), raw = get(SESS) || "", sid = "";
    if (raw) { try { var sn = JSON.parse(raw); sid = (sn && typeof sn === "object") ? String(sn.id || sn.email || "") : String(raw); } catch (e) { sid = String(raw); } }
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      if (!a) continue;
      if (sid && (String(a.id) === sid || String(a.email || "").toLowerCase() === sid.toLowerCase())) return a;
    }
    if (all.length === 1) return all[0];
    return null;
  }
  function curTrack() { var c = jget(CHOICE, null) || {}; if (c.track) return c.track; var a = myAccount(); return (a && a.track) || ""; }
  function curElective() {
    var c = jget(CHOICE, null) || {};
    if (c.elective) return c.elective;
    var a = myAccount();
    return (a && a.elective) || "";
  }
  function normElec(e) { return ELEC_ALIAS[e] || e || ""; }
  function needsElective() {
    var t = curTrack(), e = normElec(curElective());
    if (!t || !e) return true;
    return (TRACK_ELEC[t] || []).indexOf(e) === -1;
  }
  function saveElective(t, e) {
    e = normElec(e);
    var ch = jget(CHOICE, {}) || {};
    ch.track = t; ch.elective = e;
    set(CHOICE, JSON.stringify(ch));
    var all = accounts(), a = myAccount();
    if (a) {
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === a.id) { all[i].track = t; all[i].elective = e; }
      set(ACC, JSON.stringify(all));
    }
  }
  function elecButtons(track, idPrefix) {
    var list = TRACK_ELEC[track] || [];
    return list.map(function (k) {
      return '<button type="button" class="mk-w-t" data-e="' + k + '"><b>' + esc(ELEC_NAME[k] || k) + "</b></button>";
    }).join("");
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---- هاش: نفس طريقة account.js بالحرف عشان الحساب يشتغل من الصفحتين ---- */
  function simpleHash(x) { var h = 5381, i; for (i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return "s" + (h >>> 0).toString(16); }
  function hash(salt, pass) {
    var str = salt + "::" + pass;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      try {
        return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
          var b = new Uint8Array(buf), out = "", i;
          for (i = 0; i < b.length; i++) out += ("0" + b[i].toString(16)).slice(-2);
          return out;
        }).catch(function () { return simpleHash(str); });
      } catch (e) { return Promise.resolve(simpleHash(str)); }
    }
    return Promise.resolve(simpleHash(str));
  }
  function newSalt() {
    var a = new Uint8Array(8);
    try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 8; i++) a[i] = Math.floor(Math.random() * 256); }
    return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
  }
  function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function validEmail(x) { return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(x || "").trim()); }

  function gate() {
    if (document.getElementById("mkGate")) return;
    var picked = "", pickedE = "";
    var d = document.createElement("div");
    d.id = "mkGate";
    d.className = "mk-gate";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "mkGateT");
    var cards = TRACKS.map(function (t) {
      return '<button type="button" class="mk-w-t" data-k="' + t.k + '">' +
        "<b>" + esc(t.n) + "</b><span>" + esc(t.s) + "</span></button>";
    }).join("");
    d.innerHTML =
      '<div class="mk-gate-card mk-welcome">' +
        '<span class="mk-gate-k">مراكمين بكالوريا</span>' +
        '<h2 id="mkGateT">أهلاً بطالب تانية بكالوريا مراكم</h2>' +
        '<p>اعمل حسابك في دقيقة: اسمك ومسارك وإيميلك — وتقدمك ونقطك وجدولك يتحفظوا باسمك. وممكن تكمل من غير حساب، كل حاجة مفتوحة.</p>' +
        '<button type="button" class="mk-gate-g mk-gate-skip" id="mkGateSkip">بعدين — كمّل من غير حساب</button>' +
        '<label class="mk-w-l" for="mkGateName">اسمك</label>' +
        '<input class="mk-w-in" id="mkGateName" type="text" autocomplete="name" placeholder="اسمك زي ما تحب يظهر" maxlength="40">' +
        '<p class="mk-w-l">مسارك</p>' +
        '<div class="mk-w-tracks" id="mkGateTracks">' + cards + "</div>" +
        '<p class="mk-w-l">مادتك التخصصية <span class="mk-w-sub">(واحدة بس)</span></p>' +
        '<div class="mk-w-tracks mk-w-elec" id="mkGateElec"><span class="mk-w-hint">اختار مسارك الأول.</span></div>' +
        '<label class="mk-w-l" for="mkGateEmail">إيميلك</label>' +
        '<input class="mk-w-in" id="mkGateEmail" type="email" autocomplete="email" inputmode="email" placeholder="example@mail.com" maxlength="80" dir="ltr">' +
        '<label class="mk-w-l" for="mkGatePass">كلمة السر</label>' +
        '<input class="mk-w-in" id="mkGatePass" type="password" autocomplete="new-password" placeholder="٦ حروف أو أرقام على الأقل" maxlength="60">' +
        '<label class="mk-w-l" for="mkGateRec">رقم الترجيع</label>' +
        '<input class="mk-w-in" id="mkGateRec" type="tel" autocomplete="off" inputmode="numeric" placeholder="٦ أرقام تحفظها لاسترجاع كلمة السر" maxlength="6" dir="ltr">' +
        '<button type="button" class="mk-gate-b" id="mkGateGo">يلا بينا</button>' +
        '<p class="mk-gate-n" id="mkGateMsg">كل حاجة بتتحفظ على جهازك انت بس — مفيش بيانات بتطلع من المتصفح، وكلمة السر متخزنة مشفّرة.</p>' +
      "</div>";
    document.body.appendChild(d);
    document.body.classList.add("mk-gate-open");

    var msg = document.getElementById("mkGateMsg");
    var nameEl = document.getElementById("mkGateName");
    var mailEl = document.getElementById("mkGateEmail");
    var passEl = document.getElementById("mkGatePass");
    var recEl = document.getElementById("mkGateRec");
    var box = document.getElementById("mkGateTracks");
    var busy = false;
    var NORM = "كل حاجة بتتحفظ على جهازك انت بس — مفيش بيانات بتطلع من المتصفح، وكلمة السر متخزنة مشفّرة.";

    var elecBox = document.getElementById("mkGateElec");

    box.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".mk-w-t") : null;
      if (!b) return;
      picked = b.getAttribute("data-k");
      pickedE = "";
      Array.prototype.forEach.call(box.querySelectorAll(".mk-w-t"), function (x) {
        x.classList.toggle("is-on", x === b);
      });
      elecBox.innerHTML = elecButtons(picked);
      msg.className = "mk-gate-n"; msg.textContent = NORM;
    });

    elecBox.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".mk-w-t") : null;
      if (!b) return;
      pickedE = b.getAttribute("data-e");
      Array.prototype.forEach.call(elecBox.querySelectorAll(".mk-w-t"), function (x) {
        x.classList.toggle("is-on", x === b);
      });
      msg.className = "mk-gate-n"; msg.textContent = NORM;
    });

    function fail(t) { msg.className = "mk-gate-n is-err"; msg.textContent = t; }
    function clear() { msg.className = "mk-gate-n"; msg.textContent = NORM; }

    function save() {
      if (busy) return;
      var nm = String(nameEl.value || "").trim().replace(/\s+/g, " ");
      var mail = String(mailEl.value || "").trim().toLowerCase();
      var pass = String(passEl.value || "");
      var rec = String(recEl.value || "").trim();
      if (nm.length < 2) { fail("اكتب اسمك الأول."); nameEl.focus(); return; }
      if (!picked) { fail("اختار مسارك عشان نعرف نعرضلك موادك."); return; }
      if (!pickedE) { fail("اختار مادتك التخصصية — واحدة بس من مواد مسارك."); return; }
      if (!validEmail(mail)) { fail("اكتب إيميل صحيح — مثال: name@mail.com"); mailEl.focus(); return; }
      if (pass.length < 6) { fail("كلمة السر لازم ٦ حروف أو أرقام على الأقل."); passEl.focus(); return; }
      if (!/^\d{6}$/.test(rec)) { fail("رقم الترجيع لازم ٦ أرقام (أرقام بس)."); recEl.focus(); return; }
      var all = accounts();
      for (var i = 0; i < all.length; i++) {
        if (all[i] && String(all[i].email || "").toLowerCase() === mail) {
          fail("فيه حساب بالإيميل ده على الجهاز. سجّل دخول من صفحة الحساب.");
          return;
        }
      }
      busy = true;
      msg.className = "mk-gate-n"; msg.textContent = "بنجهّز حسابك…";
      var salt = newSalt();
      Promise.all([hash(salt, pass), hash(salt + "r", rec)]).then(function (hs) {
        var acc = { id: uid(), name: nm, email: mail, salt: salt, hash: hs[0], rec: hs[1],
                    track: picked, elective: pickedE, created: Date.now(), progress: {}, gate: true };
        all = accounts(); all.push(acc); set(ACC, JSON.stringify(all));
        set(SESS, JSON.stringify({ id: acc.id, at: Date.now() }));
        saveElective(picked, pickedE);
        mirrorSet(acc);
        set(NAME, nm);
        set(ONB, JSON.stringify({ name: nm, track: picked, elective: pickedE, at: Date.now() }));
        var okSaved = false, chk = accounts();
        for (var q = 0; q < chk.length; q++) if (chk[q] && chk[q].id === acc.id) okSaved = true;
        if (!okSaved) {
          busy = false;
          fail("متصفحك مش بيسمح بحفظ البيانات (ممكن يكون في وضع التصفح الخاص أو الذاكرة مليانة). جرّب من متصفح عادي.");
          return;
        }
        try { document.dispatchEvent(new CustomEvent("mk:choice")); } catch (e) {}
        try { nudgeMark(); } catch (e) {}
        location.reload();
      }).catch(function () {
        busy = false;
        fail("حصلت مشكلة في حفظ الحساب. جرّب تاني.");
      });
    }

    d.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".mk-gate-card")) return;
      /* دوسة على البرّا: بنقوله إنه يقدر يكمل من غير حساب بدل ما نجبره يسجّل */
      msg.className = "mk-gate-n";
      msg.textContent = "لو مش عايز حساب دلوقتي، دوس «بعدين» وتقدر تتصفح كل حاجة.";
    });

    document.getElementById("mkGateGo").addEventListener("click", save);
    document.getElementById("mkGateSkip").addEventListener("click", skipGate);
    [nameEl, mailEl, passEl, recEl].forEach(function (el) {
      el.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); save(); } });
      el.addEventListener("input", clear);
    });
    setTimeout(function () { try { nameEl.focus(); } catch (e) {} }, 60);
  }

  /* ---------- وضع الضيف (١٩ ديسمبر ٢٠٢٦): البوابة اختيارية ----------
     أي زائر يقدر يفتح كل حاجة من غير حساب. الحساب بس هو اللي بيحفظ الاسم والتقدم
     والنقط والجدول باسمه. الدعوة بتظهر في مكانها بس (تقدمي / جدولي / أول نقطة). */
  var SKIP = "mk-gate-skip-v1", INV_KEY = "mk-guest-invite-v1";
  function skipped() { return get(SKIP) === "1"; }
  function invSeen(k) { try { return sessionStorage.getItem(INV_KEY + ":" + k) === "1"; } catch (e) { return false; } }
  function invMark(k) { try { sessionStorage.setItem(INV_KEY + ":" + k, "1"); } catch (e) {} }

  function openGate() { if (!passed()) gate(); }

  function skipGate() {
    set(SKIP, "1");
    var g = document.getElementById("mkGate");
    if (g && g.parentNode) g.parentNode.removeChild(g);
    document.body.classList.remove("mk-gate-open");
    window.MK_GUEST = true;
    try { watchViews(); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("mk:guest")); } catch (e) {}
  }

  function inviteCard(where) {
    var host = document.getElementById("view-" + where);
    if (!host || host.querySelector(".mk-invite")) return;
    var wrap = host.querySelector(".wrap") || host;
    var d = document.createElement("div");
    d.className = "mk-invite";
    d.innerHTML = '<div class="mk-invite-t"><b>تقدمك ونقطك وجدولك بيتحفظوا مع الحساب</b>' +
      '<span>من غير حساب كل حاجة مفتوحة، بس تقدمك بيتحفظ على الجهاز ده بس. اعمل حساب وتلاقيه من أي جهاز.</span></div>' +
      '<div class="mk-invite-a"><button type="button" class="mk-invite-go">اعمل حسابك</button>' +
      '<button type="button" class="mk-invite-no">بعدين</button></div>';
    wrap.insertBefore(d, wrap.firstChild);
    d.querySelector(".mk-invite-go").addEventListener("click", openGate);
    d.querySelector(".mk-invite-no").addEventListener("click", function () { if (d.parentNode) d.parentNode.removeChild(d); });
  }

  function guestToast() {
    if (invSeen("points")) return;
    invMark("points");
    var t = document.createElement("div");
    t.className = "mk-gtoast";
    t.innerHTML = '<span>نقطك محفوظة على الجهاز ده بس — الحساب بيحفظها باسمك.</span>' +
      '<button type="button">اعمل حسابك</button>';
    document.body.appendChild(t);
    t.querySelector("button").addEventListener("click", function () { if (t.parentNode) t.parentNode.removeChild(t); openGate(); });
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 9000);
  }

  window.mkGuestNudge = function (kind) {
    if (!window.MK_GUEST) return;
    if (kind === "points") guestToast();
  };

  function watchViews() {
    if (!window.MK_GUEST) return;
    var body = document.body;
    function check() {
      var v = body.getAttribute("data-view") || "";
      if ((v === "progress" || v === "plan") && !invSeen(v)) { invMark(v); inviteCard(v); }
    }
    try { new MutationObserver(check).observe(body, { attributes: true, attributeFilter: ["data-view"] }); } catch (e) {}
    check();
  }

  /* حساب موجود بس ناقصه مادة التخصصية: بنسأله مرة واحدة قبل ما يشوف أي حاجة. */
  function electiveOnly() {
    if (document.getElementById("mkGate")) return;
    var t = curTrack(), pickedE = "", pickedT = t;
    var d = document.createElement("div");
    d.id = "mkGate";
    d.className = "mk-gate";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "mkGateT");
    d.innerHTML =
      '<div class="mk-gate-card mk-welcome">' +
        '<span class="mk-gate-k">مراكمين بكالوريا</span>' +
        '<h2 id="mkGateT">فاضل خطوة واحدة</h2>' +
        '<p>اختار مادتك التخصصية — واحدة بس — عشان تظهرلك ملخصاتها وأسئلتها.</p>' +
        '<p class="mk-w-l">مسارك</p><div class="mk-w-tracks" id="mkGateTracks">' +
              TRACKS.map(function (x) { return '<button type="button" class="mk-w-t' + (t === x.k ? ' is-on' : '') + '" data-k="' + x.k + '"><b>' + esc(x.n) + "</b><span>" + esc(x.s) + "</span></button>"; }).join("") +
              "</div>" +
        '<p class="mk-w-l">مادتك التخصصية</p>' +
        '<div class="mk-w-tracks mk-w-elec" id="mkGateElec">' +
          (t ? elecButtons(t) : '<span class="mk-w-hint">اختار مسارك الأول.</span>') + "</div>" +
        '<button type="button" class="mk-gate-b" id="mkGateGo">احفظ</button>' +
        '<button type="button" class="mk-gate-g mk-gate-skip" id="mkGateSkip2">بعدين — كمّل من غير حساب</button>' +
        '<p class="mk-gate-n" id="mkGateMsg">بتتغير في أي وقت من صفحة مسارك.</p>' +
      "</div>";
    document.body.appendChild(d);
    document.body.classList.add("mk-gate-open");
    var msg = document.getElementById("mkGateMsg");
    var elecBox = document.getElementById("mkGateElec");
    var trBox = document.getElementById("mkGateTracks");
    var skipBtn = document.getElementById("mkGateSkip2");
    if (skipBtn) skipBtn.addEventListener("click", function () {
      try { localStorage.setItem("mk-gate-seen", "1"); } catch (e) {}
      try { d.remove(); } catch (e) {}
      try { document.body.classList.remove("mk-gate-open"); } catch (e) {}
    });

    if (trBox) trBox.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".mk-w-t") : null;
      if (!b) return;
      pickedT = b.getAttribute("data-k"); pickedE = "";
      Array.prototype.forEach.call(trBox.querySelectorAll(".mk-w-t"), function (x) { x.classList.toggle("is-on", x === b); });
      elecBox.innerHTML = elecButtons(pickedT);
      msg.className = "mk-gate-n"; msg.textContent = "بتتغير في أي وقت من صفحة مسارك.";
    });

    elecBox.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".mk-w-t") : null;
      if (!b) return;
      pickedE = b.getAttribute("data-e");
      Array.prototype.forEach.call(elecBox.querySelectorAll(".mk-w-t"), function (x) { x.classList.toggle("is-on", x === b); });
      msg.className = "mk-gate-n"; msg.textContent = "بتتغير في أي وقت من صفحة مسارك.";
    });

    document.getElementById("mkGateGo").addEventListener("click", function () {
      if (!pickedT) { msg.className = "mk-gate-n is-err"; msg.textContent = "اختار مسارك الأول."; return; }
      if (!pickedE) { msg.className = "mk-gate-n is-err"; msg.textContent = "اختار مادتك التخصصية — واحدة بس."; return; }
      saveElective(pickedT, pickedE);
      try { document.dispatchEvent(new CustomEvent("mk:choice")); } catch (e) {}
      location.reload();
    });
  }

  /* ---------- دعوة الدعم: «ادعمنا» تفتح لوحدها مرة واحدة لكل جهاز بعد أول تسجيل/دخول ---------- */
  var NUDGE_DONE = "mk-support-nudge-v1", NUDGE_PEND = "mk-support-nudge-pend";
  function nudgeDone() { return get(NUDGE_DONE) === "1"; }
  function nudgeMark() { set(NUDGE_PEND, "1"); }
  function supportNudge() {
    if (window.top !== window.self) return;
    if (nudgeDone() || get(NUDGE_PEND) !== "1") return;
    set(NUDGE_DONE, "1");
    try { localStorage.removeItem(NUDGE_PEND); } catch (e) {}
    try { location.replace("support?from=account"); } catch (e) {}
  }

  function boot() {
    if (isAccountPage()) { window.MK_GUEST = !passed(); return; }
    try { ensureAccount(); } catch (e) {}
    /* لو داخل بحساب ومفيش نسخة احتياطية في الكوكي، نكتبها دلوقتي عشان مايضيعش لو التخزين اتمسح */
    try {
      var acc0 = myAccount() || (accounts().length === 1 ? accounts()[0] : null);
      if (acc0 && !mirrorGet()) mirrorSet(acc0);
    } catch (e) {}
    /* لو فيه بوابة قديمة سايبة أوفير فوق الصفحة، تتشال من الـDOM مش تختفي بس */
    try {
      var old = document.getElementById("mkGate");
      if (old && passed() && old.parentNode) old.parentNode.removeChild(old);
      document.body.classList.remove("mk-gate-open");
    } catch (e) {}
    var ok = passed();
    window.MK_GUEST = !ok;
    if (!ok) {
      /* البوابة بتظهر مرة واحدة بس. بعد «بعدين» الزائر بيفضل يتصفح كل حاجة عادي. */
      if (!skipped()) { gate(); return; }
      try { watchViews(); } catch (e) {}
      return;
    }
    var seen = false; try { seen = localStorage.getItem("mk-gate-seen") === "1"; } catch (e) {}
    if (needsElective() && !seen) { electiveOnly(); return; }
    try { supportNudge(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* الشريط الأفقي: نخلي التاب المفتوح في النص عشان ما يبانش مقصوص من الطرف */
  function centerStripTab() {
    var on = document.querySelector(".mkstrip .is-on");
    if (!on) return;
    var box = on.closest ? on.closest(".mkstrip-in") : null;
    if (!box) box = on.parentElement;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    box.scrollLeft = on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", centerStripTab);
  } else {
    centerStripTab();
  }
  window.addEventListener("load", centerStripTab);
})();

/* الطالب اللي اختار مساره مبقاش له لازمة يشوف تاب «المسارات» — طلب محمد ٣١ ديسمبر.
   المسار بيتغيّر بس من «حسابي» ← «امسح بياناتي»، وبعدها يختار من الأول. */
(function () {
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function jget(k) { try { return JSON.parse(get(k) || "null"); } catch (e) { return null; } }
  function hasTrack() { var c = jget("merakmeen-choice"); return !!(c && c.track); }
  function hideTracksTab() {
    if (!hasTrack()) return;
    var links = document.querySelectorAll(".mkstrip-tab");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (/المسارات/.test(a.textContent || "")) a.style.display = "none";
    }
    /* وكمان أزرار «كل المسارات» و«تغيير المسار» اللي جوه صفحة المسار —
       المسار بيتغيّر بس من «حسابي» ← «امسح بياناتي». */
    var back = document.querySelectorAll('[data-go="welcome"], .tv-switch');
    for (var j = 0; j < back.length; j++) {
      var b = back[j];
      if (/المسارات|تغيير المسار/.test(b.textContent || "")) b.style.display = "none";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hideTracksTab);
  else hideTracksTab();
})();
