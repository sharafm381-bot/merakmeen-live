/* أرقام الطلبة + الطلبات + أكواد الفتح — بيتكلم مع Worker الأبحاث */
(function () {
  "use strict";
  var API = "https://merakmeen-research.sharafm381.workers.dev";
  window.MK_RESEARCH_API = API;
  var SKEY = "mk-research-id-v1", TKEY = "mk-research-token-v1", OKKEY = "mk-research-ok-v1";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function jget(k) { try { return JSON.parse(get(k) || "null"); } catch (e) { return null; } }
  function api(path, data) {
    return fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data || {}) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: "offline" }; });
  }
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var me = jget(SKEY);

  function paint() {
    var box = $("#myNumBox"); if (!box) return;
    if (!me || !me.number) { box.hidden = true; return; }
    box.hidden = false;
    var n = $("#myNum"); if (n) n.textContent = me.number;
  }

  function saveStudent(s) {
    me = { number: s.number, name: s.name || "", track: s.track || "" };
    set(SKEY, JSON.stringify(me));
    if (s.token) { set(TKEY, s.token); window.MK_RESEARCH_TOKEN = s.token; }
    paint();
  }

  function bootStudent() {
    if (me && me.number) { paint(); verify(); return; }
    var tr = "";
    try { tr = (jget("merakmeen-choice") || {}).track || ""; } catch (e) {}
    var nm = get("merakmeen-name") || "";
    api("/api/student", { name: nm, track: tr }).then(function (r) {
      if (r && r.ok) saveStudent(r);
      else { var box = $("#myNumBox"); if (box) { box.hidden = false; var n = $("#myNum"); if (n) n.textContent = "—"; } }
    });
  }
  function verify() {
    var t = get(TKEY); if (!t) return;
    window.MK_RESEARCH_TOKEN = t;
    api("/api/verify", { token: t }).then(function (r) {
      if (r && r.ok) {
        window.MK_RESEARCH_UNLOCK = true;
        window.MK_RESEARCH_SUBJECTS = (r.payload && r.payload.subs) || null;
        if (window.MK_RERENDER) window.MK_RERENDER();
      }
    });
  }

  window.MK_UNLOCK = function (code) {
    if (!me || !me.number) return Promise.resolve({ ok: false, error: "no_student" });
    return api("/api/unlock", { student: me.number, code: code }).then(function (r) {
      if (r && r.ok) { set(TKEY, r.token); set(OKKEY, "1"); window.MK_RESEARCH_TOKEN = r.token; window.MK_RESEARCH_SUBJECTS = r.subs || null; }
      return r;
    });
  };

  function showOrder(o, c, nm, ph) {
    var box = document.querySelector("#orderResult"); if (!box) return;
    var lines = (c && c.items || []).map(function (x, i) { return (i + 1) + ") " + x.subject + " — " + x.topic; }).join("<br>");
    box.hidden = false;
    box.innerHTML = '<b>رقم طلبك: <span dir="ltr">' + esc(o.orderId) + '</span></b>' +
      (lines ? '<p>' + lines + '</p>' : '') +
      '<p>حوّل <b>' + esc(o.amount) + ' جنيه</b> على فودافون كاش <b dir="ltr">' + esc(o.pay) + '</b>، وبعدها ابعت صورة التحويل على واتساب ومعاها رقم الطلب — هيوصلك كود بيفتح البحث.</p>' +
      '<p class="of-fine">رقم الطلب محفوظ عندنا. لو قفلت الصفحة تقدر ترجع بيه في أي وقت.</p>';
    var wa = document.querySelector("#ordWa2");
    if (wa) {
      var txt = "طلب بحث — مراكمين بكالوريا\nرقم الطلب: " + o.orderId + "\nرقم الطالب: " + (me ? me.number : "") +
        "\nالاسم: " + (nm || "") + "\n" + (c && c.items || []).map(function (x, i) { return (i + 1) + ") " + x.subject + " — " + x.topic; }).join("\n");
      wa.href = "https://wa.me/201202074880?text=" + encodeURIComponent(txt);
      wa.hidden = false;
    }
  }

  /* ---------- الباقات: مادة واحدة 30 / باقة 4 مواد 100 ---------- */
  var pkg = 1;
  var PRICE = { 1: 30, 2: 60, 3: 90, 4: 100 };
  var CNT = { 1: "مادة واحدة", 2: "مادتين", 3: "3 مواد", 4: "4 مواد" };
  var D = window.MK_RESEARCH || { subjects: [], topics: [] };
  function subjectsHtml(sel) {
    return D.subjects.map(function (x) { return '<option value="' + x.id + '"' + (x.id === sel ? " selected" : "") + '>' + x.n + '</option>'; }).join("");
  }
  function topicsHtml(sub, sel) {
    var list = D.topics.filter(function (t) { return t.subj === sub; });
    return '<option value="">اختار الموضوع</option>' + list.map(function (t) {
      return '<option value="' + t.id + '"' + (t.id === sel ? " selected" : "") + '>' + t.title + '</option>';
    }).join("") + '<option value="other">موضوع تاني (هكتبه في الملاحظات)</option>';
  }
  function buildBundleRows() {
    var box = document.querySelector("#bundleRows"); if (!box) return;
    var defaults = ["ar", "en", "hist", ""];
    box.innerHTML = defaults.map(function (sub, i) {
      return '<div class="brow" data-i="' + i + '">' +
        '<div class="brow-t"><span class="brow-n">' + (i + 1) + '</span> المادة ' + (i + 1) + '<span class="brow-ok">✓</span></div>' +
        '<div class="of-row two">' +
        '<div><label class="of-lbl">المادة</label><select class="of-in bsub">' +
        '<option value="">اختار المادة</option>' + subjectsHtml(sub) + '</select></div>' +
        '<div><label class="of-lbl">الموضوع</label><select class="of-in btop">' + topicsHtml(sub, "") + '</select></div>' +
        '</div></div>';
    }).join("");
    box.addEventListener("change", function (e) {
      var row = e.target.closest(".brow"); if (!row) return;
      if (e.target.classList.contains("bsub")) {
        var t = row.querySelector(".btop");
        t.innerHTML = topicsHtml(e.target.value, "");
      }
      updateBundleState();
    });
    updateBundleState();
  }
  function updateBundleState() {
    var rows = [].slice.call(document.querySelectorAll("#bundleRows .brow")).filter(function (r) { return !r.hidden; });
    var done = [];
    rows.forEach(function (r) {
      var s = r.querySelector(".bsub"), t = r.querySelector(".btop");
      var ok = !!(s && s.value && t && t.value);
      r.classList.toggle("is-done", ok);
      if (ok) done.push(s.selectedOptions[0].textContent + " — " + (t.value === "other" ? "موضوع خاص" : t.selectedOptions[0].textContent));
    });
    var box = document.querySelector("#bundleSummary");
    if (box) {
      if (done.length) {
        box.hidden = false;
        box.innerHTML = "<b>هتطلب " + done.length + " من " + pkg + ":</b><br>" + done.map(function (x) { return "✓ " + x; }).join("<br>");
      } else { box.hidden = true; box.innerHTML = ""; }
    }
  }
  function syncPkg() {
    var single = document.querySelector("#ordSingle"), bundle = document.querySelector("#ordBundle");
    if (single) single.hidden = pkg !== 1;
    if (bundle) bundle.hidden = pkg === 1;
    [].forEach.call(document.querySelectorAll(".pkg-btn"), function (b) {
      var on = Number(b.getAttribute("data-pkg")) === pkg;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
    [].forEach.call(document.querySelectorAll("#bundleRows .brow"), function (r, i) {
      var used = i < pkg;
      r.hidden = !used;
      if (!used) {
        var s0 = r.querySelector(".bsub"), t0 = r.querySelector(".btop");
        if (s0) s0.value = "";
        if (t0) t0.innerHTML = topicsHtml("", "");
      }
    });
    var p = document.querySelector("#ordPrice");
    if (p) p.textContent = pkg === 1 ? "المطلوب: 30 جنيه — مادة كاملة (كل مواضيعها)"
      : "المطلوب: " + PRICE[pkg] + " جنيه — " + CNT[pkg] + (pkg === 4 ? " (بدل 120)" : "");
    var s = document.querySelector("#ordSubject"), t = document.querySelector("#ordTopic");
    if (s) s.required = pkg === 1; if (t) t.required = pkg === 1;
    updateBundleState();
  }
  function collect() {
    if (pkg === 30) {
      var sub = document.querySelector("#ordSubject"), top = document.querySelector("#ordTopic");
      var subName = (sub && sub.selectedOptions[0] || {}).textContent || "";
      var topic = (top && top.selectedOptions[0] || {}).textContent || "";
      if (!sub || !sub.value) return { error: "اختار المادة." };
      if (!top || !top.value) return { error: "اختار الموضوع." };
      if (top.value === "other") topic = (document.querySelector("#ordTopicOther") || {}).value || "موضوع خاص";
      return { amount: 30, subject: subName, topic: topic, items: [{ subject: subName, topic: topic }] };
    }
    var rows = [].slice.call(document.querySelectorAll("#bundleRows .brow")).slice(0, pkg);
    var items = [], seen = {}, bad = "";
    rows.forEach(function (r, i) {
      var s = r.querySelector(".bsub"), t = r.querySelector(".btop");
      if (!s.value) { bad = bad || ("اختار مادة في الخانة " + (i + 1) + "."); return; }
      if (seen[s.value]) { bad = bad || ("المادة " + (s.selectedOptions[0].textContent) + " مكررة — كل خانة مادة مختلفة."); return; }
      seen[s.value] = 1;
      if (!t.value) { bad = bad || ("اختار موضوع للمادة " + s.selectedOptions[0].textContent + "."); return; }
      items.push({ subject: s.selectedOptions[0].textContent, topic: t.selectedOptions[0].textContent });
    });
    if (bad) return { error: bad };
    if (items.length !== pkg) return { error: "الطلب محتاج " + CNT[pkg] + " — اختار موضوع لكل مادة." };
    return { amount: PRICE[pkg], subject: CNT[pkg] + ": " + items.map(function (x) { return x.subject; }).join(" + "), topic: items.map(function (x) { return x.topic; }).join(" + "), items: items };
  }

  function submitOrder(openWa) {
    var st = document.querySelector("#ordStatus");
    var nm = (document.querySelector("#ordName") || {}).value || "";
    var ph = (document.querySelector("#ordPhone") || {}).value || "";
    if (!nm.trim() || !ph.trim()) {
      if (st) { st.hidden = false; st.textContent = "اكتب اسمك ورقمك الأول."; }
      (nm.trim() ? document.querySelector("#ordPhone") : document.querySelector("#ordName")).focus();
      return;
    }
    var c = collect();
    if (c.error) { if (st) { st.hidden = false; st.textContent = c.error; } return; }
    if (st) { st.hidden = false; st.textContent = "بنسجّل طلبك..."; }
    api("/api/order", {
      student: me ? me.number : "", name: nm, phone: ph,
      subject: c.subject, topic: c.topic, amount: c.amount, items: c.items
    }).then(function (r) {
      if (r && r.ok) {
        showOrder(r, c, nm, ph);
        if (st) st.textContent = "تم تسجيل الطلب — كمّل التحويل على واتساب.";
        if (openWa) {
          var txt = "طلب بحث — مراكمين بكالوريا\nرقم الطلب: " + r.orderId + "\nرقم الطالب: " + (me ? me.number : "") +
            "\nالاسم: " + nm + "\nالموبايل: " + ph + "\nالنوع: " + CNT[pkg] + " — " + c.amount + " جنيه" +
            "\n" + c.items.map(function (x, i) { return (i + 1) + ") " + x.subject + " — " + x.topic; }).join("\n");
          window.open("https://wa.me/201202074880?text=" + encodeURIComponent(txt), "_blank", "noopener");
        }
      } else if (st) {
        st.textContent = "مش قادرين نسجل الطلب دلوقتي — جرّب تاني بعد شوية أو ابعت على واتساب على طول.";
      }
    });
  }

  function hookOrder() {
    buildBundleRows(); syncPkg();
    [].forEach.call(document.querySelectorAll(".pkg-btn"), function (b) {
      b.addEventListener("click", function () { pkg = Number(b.getAttribute("data-pkg")) || 1; syncPkg(); });
    });
    window.MK_SYNC_PKG = syncPkg;
    window.MK_SET_PKG = function (n) { pkg = Number(n) || 1; syncPkg(); };
    var f = document.querySelector("#orderForm");
    if (f) f.addEventListener("submit", function (e) { e.preventDefault(); submitOrder(false); });
    var wa = document.querySelector("#ordWa");
    if (wa) wa.addEventListener("click", function (e) { e.preventDefault(); e.stopImmediatePropagation(); submitOrder(true); }, true);
  }

  function hookNumberUi() {
    var cp = $("#myNumCopy");
    if (cp) cp.addEventListener("click", function () {
      if (!me) return;
      var t = me.number, done = false;
      try { done = navigator.clipboard.writeText(t).then ? true : false; } catch (e) {}
      if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {});
      cp.textContent = "اتنسخ";
      setTimeout(function () { cp.textContent = "انسخ"; }, 1500);
    });
    var ch = $("#myNumChange");
    if (ch) ch.addEventListener("click", function () {
      var v = window.prompt("اكتب رقمك (زي MK-4821):", me ? me.number : "");
      if (!v) return;
      api("/api/student/lookup", { number: v.trim().toUpperCase() }).then(function (r) {
        if (r && r.ok) { saveStudent(r); verify(); var st = $("#myNumMsg"); if (st) { st.hidden = false; st.textContent = "رجعت لحسابك " + r.number; } }
        else { var st2 = $("#myNumMsg"); if (st2) { st2.hidden = false; st2.textContent = "الرقم ده مش موجود عندنا."; } }
      });
    });
  }

  function boot() { bootStudent(); hookOrder(); hookNumberUi(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
