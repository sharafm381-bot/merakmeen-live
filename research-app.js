/* أبحاث مراكمين بكالوريا — محرّك العرض والطباعة */
(function () {
  "use strict";
  var D = window.MK_RESEARCH; if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var SUBJ = {}, BYID = {};
  D.subjects.forEach(function (s) { SUBJ[s.id] = s; });
  D.topics.forEach(function (t) { BYID[t.id] = t; });
  function unlocked() { return window.MK_RESEARCH_UNLOCK === true; }
  function covered(subj) { var c = window.MK_RESEARCH_SUBJECTS; if (!c || !c.length) return true; return c.indexOf(subj) !== -1; }
  function hasText(t) { return !!(t && t.intro); }
  var loading = {};
  function loadTopic(t, cb) {
    if (hasText(t)) { cb(null); return; }
    if (loading[t.id]) { loading[t.id].push(cb); return; }
    var api = window.MK_RESEARCH_API || "", tok = window.MK_RESEARCH_TOKEN || "";
    if (!api || !tok) { cb("no_token"); return; }
    loading[t.id] = [cb];
    var done = function (err, r) {
      var q = loading[t.id] || []; delete loading[t.id];
      if (!err && r && r.ok) {
        t.intro = r.intro; t.sections = r.sections; t.conclusion = r.conclusion;
        if (r.refs) t.refs = r.refs; if (r.lang) t.lang = r.lang;
        q.forEach(function (f) { try { f(null); } catch (e) {} });
      } else {
        q.forEach(function (f) { try { f(err || (r && r.error) || "fail"); } catch (e) {} });
      }
    };
    fetch(api + "/api/topic", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: t.id, token: tok }) })
      .then(function (r) { return r.json(); })
      .then(function (r) { done(null, r); })
      .catch(function () { done("offline"); });
  }
  function studentName() {
    var n = store("merakmeen-name"); if (n) return n;
    try { var a = JSON.parse(store("mk-accounts-v1") || "[]"); if (a && a.length) return (a[a.length - 1] || {}).name || ""; } catch (e) {}
    return "";
  }
  function field(k, d) { var v = store("mk-research-" + k); return v == null ? d : v; }
  var L = {
    ar: { intro: "المقدمة", plan: "خطة العمل", body: "أجزاء البحث", concl: "الخلاصة", refs: "المراجع", student: "اسم الطالب", school: "المدرسة", track: "المسار", subject: "المادة", teacher: "اسم المعلم", year: "العام الدراسي", gov: "وزارة التربية والتعليم والتعليم الفني", sys: "البكالوريا المصرية — الصف الثاني الثانوي", kind: "مشروع بحثي", method: "المنهج" },
    en: { intro: "Introduction", plan: "Work Plan", body: "Body of the Research", concl: "Conclusion", refs: "References", student: "Student Name", school: "School", track: "Track", subject: "Subject", teacher: "Teacher", year: "Academic Year", gov: "Egyptian Ministry of Education and Technical Education", sys: "Egyptian Baccalaureate — Grade 11", kind: "Research Project", method: "Method" }
  };
  function lang(t) { return t.lang === "en" ? "en" : "ar"; }

  function planSteps(t, v, order) {
    var en = lang(t) === "en", steps = [];
    if (en) {
      steps.push("Read the main sources listed at the end and define one clear research question.");
      order.forEach(function (i, n) { steps.push("Part " + (n + 1) + ": " + t.sections[i].h); });
      if (v.k === "تطبيقية") steps.push("Collect a small local example (a short survey or observation) and connect it to the question.");
      steps.push("Write the conclusion, linking the findings back to the research question.");
      steps.push("Revise the language and format, then print on A4 following the Ministry template.");
      return steps;
    }
    steps.push("قراءة المصادر الأساسية المذكورة في نهاية البحث، وتحديد سؤال واحد واضح يجيب عنه البحث.");
    order.forEach(function (i, n) { var h = String(t.sections[i].h).trim(); if (!/[؟!.،]$/.test(h)) h += "."; steps.push("الجزء " + (n + 1) + ": " + h); });
    if (v.k === "تطبيقية") steps.push("جمع مثال محلي بسيط (استبيان مصغّر أو ملاحظة ميدانية) وربطه بسؤال البحث.");
    steps.push("كتابة الخلاصة وربط النتائج بسؤال البحث في صفحة واحدة.");
    steps.push("مراجعة اللغة والتنسيق، ثم الطباعة على A4 على نموذج الوزارة.");
    return steps;
  }

  function paperHTML(t, vi) {
    var v = D.variants[vi] || D.variants[0], Lg = L[lang(t)];
    var dir = lang(t) === "en" ? "ltr" : "rtl";
    var order = (v.order || []).filter(function (i) { return i < t.sections.length; });
    t.sections.forEach(function (_, i) { if (order.indexOf(i) === -1) order.push(i); });
    var s = SUBJ[t.subj] || {}, o = [];
    o.push('<article class="paper" dir="' + dir + '">');
    o.push('<section class="p-cover"><div class="p-gov">' + esc(Lg.gov) + '</div><div class="p-sys">' + esc(Lg.sys) + '</div>');
    o.push('<div class="p-kind">' + esc(Lg.kind) + '</div><h1 class="p-title">' + esc(t.title + (v.title || "")) + '</h1><div class="p-rule"></div>');
    o.push('<table class="p-fields"><tbody>');
    var dots = "................................";
    var rows = [[Lg.student, esc(field("student", "") || dots)], [Lg.school, esc(field("school", "") || dots)],
      [Lg.track, esc(s.tr || "")], [Lg.subject, esc(s.n || "")], [Lg.teacher, esc(field("teacher", "") || dots)],
      [Lg.year, '<span dir="ltr" style="direction:ltr;unicode-bidi:isolate;display:inline-block">' + esc(D.year) + '</span>']];
    rows.forEach(function (r) { o.push('<tr><th>' + esc(r[0]) + '</th><td>' + r[1] + '</td></tr>'); });
    o.push('</tbody></table><div class="p-cover-foot">' + esc(Lg.method) + ': ' + esc(v.method) + '</div></section>');
    o.push('<section class="p-body"><h2 class="p-h2">' + esc(Lg.intro) + '</h2>');
    if (v.open) o.push('<p class="p-lead">' + esc(v.open) + '</p>');
    o.push('<p>' + esc(t.hook) + '</p><p>' + esc(t.intro) + '</p>');
    o.push('<h2 class="p-h2">' + esc(v.planpre || Lg.plan) + '</h2><ol class="p-plan">');
    planSteps(t, v, order).forEach(function (x) { o.push('<li>' + esc(x) + '</li>'); });
    o.push('</ol><h2 class="p-h2">' + esc(Lg.body) + '</h2>');
    order.forEach(function (idx, n) {
      var sec = t.sections[idx];
      o.push('<h3 class="p-h3">' + (n + 1) + '. ' + esc(sec.h) + '</h3>');
      if (v.trans) o.push('<p class="p-trans">' + esc(v.trans) + '</p>');
      (sec.ps || [sec.p]).forEach(function (p) { o.push('<p>' + esc(p) + '</p>'); });
    });
    o.push('<h2 class="p-h2">' + esc(Lg.concl) + '</h2><p>' + esc(t.conclusion) + '</p>');
    if (v.close) o.push('<p>' + esc(v.close) + '</p>');
    o.push('<h2 class="p-h2">' + esc(Lg.refs) + '</h2><ol class="p-refs">');
    var refs = t.refs.slice(); if (vi % 2 === 1) refs.reverse();
    refs.forEach(function (r) { o.push('<li>' + esc(r.t) + (r.u ? ' — <span class="p-url" dir="ltr">' + esc(r.u) + '</span>' : '') + '</li>'); });
    o.push('</ol></section></article>');
    return o.join("");
  }

  function pages(t) {
    if (t.pg) return t.pg;
    var w = t.sections.reduce(function (a, s) { return a + (s.ps || [s.p]).join(" ").split(/\s+/).length; }, 0);
    return Math.max(4, Math.round((w + 260) / 300));
  }
  function card(t) {
    var s = SUBJ[t.subj] || {}, free = !!t.sample;
    return '<article class="tp-card"><div class="tp-top"><span class="tp-subj">' + esc(s.n) + '</span>' +
      (free ? '<span class="tp-free">عينة مجانية</span>' : '<span class="tp-price">30 ج / المادة</span>') + '</div>' +
      '<h3 class="tp-h">' + esc(t.title) + '</h3>' +
      '<p class="tp-meta">' + esc(t.tag) + ' · ' + t.sections.length + ' أجزاء · حوالي ' + pages(t) + ' صفحات · 5 نسخ</p>' +
      '<div class="tp-actions"><button type="button" class="btn-main" data-open="' + t.id + '">' + (free ? 'اقرأ العينة' : 'شوف البحث') + '</button>' +
      '<button type="button" class="btn-ghost" data-order="' + t.id + '">اطلب</button></div></article>';
  }
  function renderTopics() {
    var box = $("#tpGrid"); if (!box) return;
    var sub = $("#tpSubj") ? $("#tpSubj").value : "all";
    var list = D.topics.filter(function (t) { return sub === "all" || t.subj === sub; });
    box.innerHTML = list.map(card).join("");
    var c = $("#tpCount");
    if (c) c.textContent = list.length + " موضوع" + (unlocked() ? " — كل النسخ مفتوحة على الجهاز ده" : " — منهم عينة مجانية في كل مادة");
  }

  var state = { id: null, vi: 0 };
  function isFree(t, vi) { return !!t.sample && vi === 0; }
  function canSee(t, vi) { return isFree(t, vi) || (unlocked() && covered(t.subj)); }

  function renderReader() {
    var t = BYID[state.id]; if (!t) return;
    var stage = $("#paperStage"), bar = $("#variantBar"), locked = !canSee(t, state.vi);
    if (bar) bar.innerHTML = D.variants.map(function (v, i) {
      var open = canSee(t, i);
      return '<button type="button" class="vb' + (i === state.vi ? " is-on" : "") + (open ? "" : " is-lock") + '" data-v="' + i + '">نسخة ' + (i + 1) + (open ? "" : " 🔒") + '</button>';
    }).join("");
    if (locked) {
      var s = SUBJ[t.subj] || {};
      var sib = D.topics.filter(function (x) { return x.subj === t.subj; }).length;
      stage.innerHTML = '<div class="lock-wrap"><div class="lock-badge">نسخة من الخمس نسخ</div>' +
        '<h3 class="lock-h">' + esc(t.title) + '</h3>' +
        '<p class="lock-p">النسخة ' + (state.vi + 1) + ' من خمس نسخ لنفس الموضوع، كل واحدة بصياغة وترتيب مختلفين. العينة المجانية بتعرض النسخة الأولى بس، والباقي بيتبعت بعد الطلب.</p>' +
        '<div class="lock-list"><b>أجزاء البحث:</b><ul>' + t.sections.map(function (x) { return '<li>' + esc(x.h) + '</li>'; }).join("") + '</ul></div>' +
        '<div class="lock-refs"><b>المراجع (' + t.refs.length + '):</b><ul>' + t.refs.map(function (r) { return '<li>' + esc(r.t) + '</li>'; }).join("") + '</ul></div>' +
        '<p class="lock-fine">30 جنيه بتفتح كل مواضيع مادة ' + esc(s.n || "") + ' (' + sib + ' مواضيع) — مش البحث ده لوحده. و100 جنيه بتفتح 4 مواد.</p>' +
        '<div class="lock-actions"><button type="button" class="btn-main" data-order="' + t.id + '">اطلب مادة ' + esc(s.n || "") + ' — 30 جنيه</button>' +
        '<button type="button" class="btn-ghost" data-unlock-open="1">عندي كود</button></div>' +
        '<p class="lock-fine">' + esc(s.n || "") + ' · ' + t.sections.length + ' أجزاء · حوالي ' + pages(t) + ' صفحات · مراجع حقيقية</p></div>';
    } else if (!hasText(t)) {
      stage.innerHTML = '<div class="lock-wrap"><div class="lock-badge">بيتجهّز</div><h3 class="lock-h">' + esc(t.title) + '</h3>' +
        '<p class="lock-p">بنجيب نص البحث من السيرفر...</p></div>';
      loadTopic(t, function (err) {
        if (err) {
          stage.innerHTML = '<div class="lock-wrap"><div class="lock-badge">مش راضي يفتح</div><h3 class="lock-h">' + esc(t.title) + '</h3>' +
            '<p class="lock-p">' + (err === "no_token" ? "سجّل الكود تاني." : "النت فصل أو السيرفر مش متاح — جرّب تاني.") + '</p>' +
            '<div class="lock-actions"><button type="button" class="btn-ghost" data-unlock-open="1">عندي كود</button></div></div>';
          return;
        }
        renderReader();
      });
    } else {
      stage.innerHTML = paperHTML(t, state.vi);
    }
    var ttl = $("#readerTitle"); if (ttl) ttl.textContent = t.title;
    var pb = $("#btnPrint"), db = $("#btnDown");
    var notReady = locked || !hasText(t);
    if (pb) pb.disabled = notReady; if (db) db.disabled = notReady;
    var note = $("#readerNote");
    if (note) note.textContent = locked ? (unlocked() && !covered(t.subj) ? "المادة دي مش ضمن اللي فتحته" : "معاينة — البحث الكامل بعد الطلب") : (!hasText(t) ? "بيتجهّز..." : (isFree(t, state.vi) ? "العينة المجانية — النسخة 1 من 5" : "نسخة مفتوحة"));
  }
  function openReader(id, vi) {
    if (!BYID[id]) return;
    try { setPicked(id); } catch (e) {}
    state.id = id; state.vi = vi || 0;
    var box = $("#reader"); if (!box) return;
    box.hidden = false; document.body.classList.add("reader-open");
    renderReader(); box.scrollTop = 0;
    try { history.replaceState(null, "", "#paper=" + id); } catch (e) {}
  }
  function closeReader() {
    var box = $("#reader"); if (!box) return;
    box.hidden = true; document.body.classList.remove("reader-open");
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  }
  function printPaper() {
    var t = BYID[state.id]; if (!t || !canSee(t, state.vi) || !hasText(t)) return;
    document.body.classList.add("printing");
    setTimeout(function () { try { window.print(); } catch (e) {} setTimeout(function () { document.body.classList.remove("printing"); }, 500); }, 60);
  }
  function downloadPaper() {
    var t = BYID[state.id]; if (!t || !canSee(t, state.vi) || !hasText(t)) return;
    var css = "@page{size:A4;margin:18mm 16mm}body{font-family:'Cairo','Segoe UI',Tahoma,Arial,sans-serif;line-height:1.95;color:#111;margin:0;background:#fff}" +
      ".paper{font-size:13.5pt}.p-cover{min-height:250mm;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;page-break-after:always}" +
      ".p-gov{font-size:12pt;font-weight:700}.p-sys{font-size:11.5pt;color:#333;margin-top:4px}.p-kind{margin-top:26px;font-size:13pt;font-weight:800}" +
      ".p-title{font-size:22pt;font-weight:900;line-height:1.5;margin:16px 0 0;max-width:150mm}.p-rule{width:60mm;height:3px;background:#C2410C;margin:18px 0}" +
      ".p-fields{border-collapse:collapse;min-width:110mm}.p-fields th,.p-fields td{border:1px solid #999;padding:7px 12px;font-size:11.5pt;text-align:start}" +
      ".p-fields th{background:#f2f2f2;font-weight:700;white-space:nowrap}.p-cover-foot{margin-top:20px;font-size:11pt;color:#444}" +
      ".p-h2{font-size:15pt;font-weight:900;margin:18px 0 8px;border-bottom:2px solid #C2410C;padding-bottom:4px;page-break-after:avoid}" +
      ".p-h3{font-size:13pt;font-weight:800;margin:14px 0 6px;page-break-after:avoid}p{margin:0 0 9px;text-align:justify}p.p-lead{font-weight:700}" +
      ".p-plan,.p-refs{padding-inline-start:20px;margin:0 0 10px}.p-plan li,.p-refs li{margin-bottom:5px;text-align:justify}" +
      ".p-url{font-size:10.5pt;color:#0b5;word-break:break-all}";
    var html = '<!doctype html><html lang="' + (lang(t) === "en" ? "en" : "ar") + '" dir="' + (lang(t) === "en" ? "ltr" : "rtl") + '"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(t.title) + '</title><style>' +
      '@font-face{font-family:"Cairo";src:url("https://sharafm381-bot.github.io/merakmeen-media/fonts/cairo-400-900.woff2") format("woff2");font-weight:400 900;font-display:swap}' + css +
      '</style></head><body>' + paperHTML(t, state.vi) + '</body></html>';
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    a.download = (lang(t) === "en" ? "research-" : "بحث-") + t.id + "-v" + (state.vi + 1) + ".html";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function updatePrice() {
    var sel = $("#ordTopic"), t = sel && sel.value ? BYID[sel.value] : null;
    var p = $("#ordPrice");
    if (window.MK_SYNC_PKG) { window.MK_SYNC_PKG(); return; }
    if (p) p.textContent = t ? ("سعر المادة: 30 جنيه (كل مواضيعها) — والأربع مواد 100 جنيه") : "30 جنيه للمادة · 100 جنيه للأربع مواد";
  }
  /* ---------- الدفع: فودافون كاش (١٩ ديسمبر) ---------- */
  var CASH_NUM = "01202074880", WA_NUM = "201202074880", pickedId = "";
  function payTopic() { return pickedId && BYID[pickedId] ? BYID[pickedId] : null; }
  function payMsg() {
    var t = payTopic(), lines = ["طلب بحث — مراكمين بكالوريا"];
    if (t) {
      lines.push("رقم البحث: " + t.id);
      lines.push("المادة: " + ((SUBJ[t.subj] || {}).n || ""));
      lines.push("الموضوع: " + t.title);
      lines.push("حوّلت المبلغ على فودافون كاش (" + CASH_NUM + ") — صورة التحويل مرفقة.");
    } else {
      lines.push("محتاج أختار بحث الأول.");
    }
    return lines.join("\n");
  }
  function renderPay() {
    var res = $("#payRes"), wa = $("#payWa"), t = payTopic();
    if (res) res.textContent = t ? t.id : "—";
    if (wa) {
      wa.setAttribute("href", "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent(payMsg()));
      if (t) {
        wa.classList.remove("is-off");
        wa.textContent = "ابعت على واتساب — رقم البحث " + t.id + " جاهز في الرسالة";
      } else {
        wa.classList.add("is-off");
        wa.textContent = "اختار البحث الأول عشان رقمه يتحط في الرسالة";
      }
    }
  }
  function setPicked(id) { if (id && BYID[id]) { pickedId = id; renderPay(); } }
  function fallbackCopy(txt, done) {
    var ta = document.createElement("textarea");
    ta.value = txt; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }
  function copyText(txt, btn) {
    var done = function () {
      if (!btn) return;
      var o = btn.textContent;
      btn.textContent = "اتنسخ ✓"; btn.classList.add("is-done");
      setTimeout(function () { btn.textContent = o; btn.classList.remove("is-done"); }, 1600);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt, done); });
        return;
      }
    } catch (e) {}
    fallbackCopy(txt, done);
  }

  function fillOrder(t) {
    var s = $("#ordSubject"), sel = $("#ordTopic");
    if (window.MK_SET_PKG) window.MK_SET_PKG(1);
    if (s && t) { s.value = t.subj; refillTopics(); }
    if (sel && t) sel.value = t.id;
    if (t) setPicked(t.id);
    updatePrice();
    var box = $("#pay") || $("#order"); if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function refillTopics() {
    var ordSub = $("#ordSubject"), ordTop = $("#ordTopic"); if (!ordTop || !ordSub) return;
    var s = ordSub.value;
    ordTop.innerHTML = '<option value="">اختار الموضوع</option>' +
      D.topics.filter(function (t) { return t.subj === s; }).map(function (t) {
        return '<option value="' + t.id + '">' + esc(t.title) + '</option>';
      }).join("") + '<option value="other">موضوع تاني (هكتبه في الملاحظات)</option>';
    updatePrice();
  }
  function waText() {
    var n = ($("#ordName") || {}).value || "", ph = ($("#ordPhone") || {}).value || "";
    var sel = $("#ordTopic"), t = sel && sel.value ? BYID[sel.value] : null;
    var sEl = $("#ordSubject"), sName = "";
    if (t) sName = (SUBJ[t.subj] || {}).n || "";
    else if (sEl && sEl.selectedOptions && sEl.selectedOptions[0]) sName = sEl.selectedOptions[0].textContent;
    var topic = t ? t.title : (($("#ordTopicOther") || {}).value || "موضوع خاص");
    var note = ($("#ordNote") || {}).value || "";
    var lines = ["طلب بحث — مراكمين بكالوريا", "الاسم: " + n, "الموبايل: " + ph, "المادة: " + sName, "الموضوع: " + topic];
    if (t) lines.push("رقم البحث: " + t.id);
    if (note) lines.push("ملاحظات: " + note);
    return lines.join("\n");
  }
  function sendWA(e) {
    if (e) e.preventDefault();
    var n = ($("#ordName") || {}).value || "", ph = ($("#ordPhone") || {}).value || "";
    if (!n.trim() || !ph.trim()) {
      var st = $("#ordStatus"); if (st) { st.hidden = false; st.textContent = "اكتب اسمك ورقمك الأول عشان نقدر نرد عليك."; }
      var f = !n.trim() ? $("#ordName") : $("#ordPhone"); if (f) f.focus();
      return;
    }
    window.open("https://wa.me/201202074880?text=" + encodeURIComponent(waText()), "_blank", "noopener");
    var st2 = $("#ordStatus");
    if (st2) { st2.hidden = false; st2.textContent = "اتفتح واتساب برسالة جاهزة — ابعت الرسالة وهنرد عليك."; }
  }
  function boot() {
    var subSel = $("#tpSubj"), ordSub = $("#ordSubject");
    if (subSel) {
      subSel.innerHTML = '<option value="all">كل المواد</option>' + D.subjects.map(function (s) {
        return '<option value="' + s.id + '">' + esc(s.n) + '</option>';
      }).join("");
      subSel.addEventListener("change", renderTopics);
    }
    if (ordSub) {
      ordSub.innerHTML = D.subjects.map(function (s) { return '<option value="' + s.id + '">' + esc(s.n) + '</option>'; }).join("");
      ordSub.addEventListener("change", refillTopics);
    }
    refillTopics();
    renderTopics();

    /* الدفع: النسخ + زرار واتساب + متابعة البحث المختار */
    var pnc = $("#payNumCopy");
    if (pnc) pnc.addEventListener("click", function () { copyText(CASH_NUM, pnc); });
    var prc = $("#payResCopy");
    if (prc) prc.addEventListener("click", function () { var t = payTopic(); if (t) copyText(t.id, prc); });
    var pwa = $("#payWa");
    if (pwa) pwa.addEventListener("click", function (e) {
      if (!payTopic()) { e.preventDefault(); var tp = $("#topics"); if (tp) tp.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
    var ordTop0 = $("#ordTopic");
    if (ordTop0) ordTop0.addEventListener("change", function () { setPicked(ordTop0.value); });
    renderPay();

    /* بيانات الغلاف */
    var cf = $("#coverForm");
    if (cf) {
      ["student", "school", "teacher"].forEach(function (k) {
        var i = $("#cv-" + k); if (!i) return;
        i.value = field(k, "");
        i.addEventListener("input", function () { store("mk-research-" + k, i.value.trim()); });
      });
      cf.addEventListener("submit", function (e) { e.preventDefault(); var t = $("#paperStage"); if (t) t.scrollIntoView({ behavior: "smooth" }); });
    }

    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-open],[data-order],[data-v],[data-close],[data-unlock-open],#btnPrint,#btnDown,#readerClose,#ordWa,#freeTry") : null;
      if (!el) return;
      if (el.hasAttribute("data-open")) { e.preventDefault(); openReader(el.getAttribute("data-open"), 0); return; }
      if (el.hasAttribute("data-order")) { e.preventDefault(); closeReader(); fillOrder(BYID[el.getAttribute("data-order")]); return; }
      if (el.hasAttribute("data-v")) { e.preventDefault(); state.vi = parseInt(el.getAttribute("data-v"), 10) || 0; renderReader(); var st = $("#paperStage"); if (st) st.scrollTop = 0; return; }
      if (el.hasAttribute("data-close") || el.id === "readerClose") { e.preventDefault(); closeReader(); return; }
      if (el.id === "btnPrint") { e.preventDefault(); printPaper(); return; }
      if (el.id === "btnDown") { e.preventDefault(); downloadPaper(); return; }
      if (el.id === "ordWa") { sendWA(e); return; }
      if (el.id === "freeTry") {
        e.preventDefault();
        var first = D.topics.filter(function (t) { return t.sample; })[0];
        if (first) openReader(first.id, 0);
        return;
      }
      if (el.hasAttribute("data-unlock-open")) {
        e.preventDefault();
        var u = $("#unlockBox"); if (u) { u.hidden = false; u.scrollIntoView({ behavior: "smooth", block: "center" }); var i = $("#unlockCode"); if (i) i.focus(); }
        return;
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeReader(); });

    var uf = $("#unlockForm");
    if (uf) uf.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = (($("#unlockCode") || {}).value || "").trim();
      var msg = $("#unlockMsg");
      if (!window.MK_UNLOCK) { if (msg) { msg.hidden = false; msg.textContent = "السيرفر مش متاح دلوقتي — جرّب بعد شوية."; } return; }
      if (msg) { msg.hidden = false; msg.textContent = "بنتأكد من الكود..."; }
      window.MK_UNLOCK(v).then(function (r) {
        if (r && r.ok) {
          window.MK_RESEARCH_UNLOCK = true;
          if (msg) msg.textContent = "اتفتح — كل النسخ متاحة على الجهاز ده.";
          renderTopics(); renderReader();
        } else if (msg) {
          msg.textContent = r && r.error === "used" ? "الكود ده اتستخدم قبل كده. لو محتاج كود تاني كلمنا على واتساب."
            : r && r.error === "wrong_student" ? "الكود ده مش بتاع رقمك."
            : "الكود مش صح. اتأكد منه زي ما وصلك بالظبط.";
        }
      });
    });
    window.MK_RERENDER = function () { renderTopics(); renderReader(); };

    var hash = (location.hash || "").match(/^#paper=([a-z0-9-]+)/i);
    if (hash && BYID[hash[1]]) openReader(hash[1], 0);
    if (/[?&]sent=1/.test(location.search)) {
      var st = $("#ordStatus"); if (st) { st.hidden = false; st.textContent = "وصلنا طلبك على الإيميل — هنرد عليك على واتساب في أقرب وقت."; }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
