/* bank-live.js — بنك الأسئلة بيحمّل ملف الدرس اللي الطالب اختاره بس.
   كل الدروس: بيبدأ بدرس واحد (حوالي 20 سؤال) و«المزيد» بيضيف اللي بعده. */
(function () {
  "use strict";
  var KEY = document.body.getAttribute("data-bank") || (document.getElementById("bk-out") && document.getElementById("bk-out").getAttribute("data-bank")) || "";
  var B = (document.documentElement.getAttribute("data-build") || "").trim();
  var out = document.getElementById("bk-out");
  var moreWrap = document.getElementById("bk-more-wrap");
  var moreBtn = document.getElementById("bk-more");
  if (!KEY || !out) return;
  var filters = [].slice.call(document.querySelectorAll(".filters button"));
  var cache = {};
  var mode = "all";
  var next = 2;      /* next lesson to append in all-mode */
  var maxLesson = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function u(n) { return "c/bank/" + KEY + "/" + n + ".json?v=" + B; }
  function get(n) {
    if (cache[n]) return Promise.resolve(cache[n]);
    return fetch(u(n), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (d) { cache[n] = d; return d; });
  }
  function card(it, i) {
    var opts = it.options.map(function (o) {
      return '<button class="bk-opt" dir="auto">' + esc(o) + "</button>";
    }).join("\n");
    return '<div class="bk-card"><div class="bk-top"><span class="bk-num">' + (i + 1) + "</span>" +
      '<p class="bk-q" dir="auto">' + esc(it.q) + '</p></div><div class="bk-opts">\n' + opts + "\n</div>" +
      '<p class="bk-ans" data-ok="' + it.a + '" dir="auto"><span class="lbl">الإجابة:</span> ' +
      esc(it.options[it.a]) + '</p><p class="bk-why" dir="auto">' + esc(it.why) + "</p></div>\n";
  }
  function essayCard(it, n, L, E) {
    var id = KEY + ":" + L + ":" + E;
    var ul = it.answer.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
    var pts = encodeURIComponent(JSON.stringify(it.answer));
    return '<details class="bk-essay"><summary><span class="bk-num">' + n + "</span>" +
      '<span dir="auto">' + esc(it.q) + '</span></summary><div class="bk-a" dir="auto">' +
      '<span class="essay-q">' + esc(it.q) + '</span><div class="essay-ans">' +
      '<p class="essay-ans-head">الإجابة المتوقعة</p><ul>' + ul + "</ul>" +
      '<div class="essay-own" data-essay-box="' + id + '"><textarea class="essay-own-in" rows="4" ' +
      'data-essay-id="' + id + '" data-essay-pts="' + pts + '" placeholder="اكتب إجابتك هنا قبل ما تفتح الإجابة المتوقعة."></textarea>' +
      '<div class="essay-own-bar"><button type="button" class="essay-own-btn" data-essay-check="' + id + '">صحّح إجابتي</button>' +
      '<span class="essay-own-hint">مقارنة بكلمات مفتاحية من الإجابة المتوقعة — من غير درجة ومن غير حكم «صح/غلط»</span></div>' +
      '<div class="essay-own-out" data-essay-out="' + id + '" hidden></div></div></div></div></details>\n';
  }
  function sectionHTML(d) {
    var L = d.lesson - 1, h = '<section class="bk-sec" data-lesson="' + d.lesson + '"><h2>الدرس ' + d.lesson + " — " + esc(d.title) + "</h2>\n";
    d.mcq.forEach(function (it, i) { h += card(it, i); });
    d.essay.forEach(function (it, i) { h += essayCard(it, i + 1, L, i); });
    return h + "</section>\n";
  }
  function showMore(vis) { if (moreWrap) moreWrap.style.display = vis ? "" : "none"; }
  function markFilter(f) {
    filters.forEach(function (x) { x.classList.remove("on"); });
    if (f) f.classList.add("on");
  }
  function loadLesson(n, f) {
    mode = "lesson";
    markFilter(f);
    showMore(false);
    get(n).then(function (d) {
      out.innerHTML = sectionHTML(d);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }).catch(function () {
      out.innerHTML = '<p class="note">مش قادرين نحمّل أسئلة الدرس دلوقتي — جرّب تحديث الصفحة.</p>';
    });
  }
  function loadAll() {
    mode = "all";
    next = 2;
    get(1).then(function (d) {
      out.innerHTML = sectionHTML(d);
      showMore(true);
      if (moreBtn) moreBtn.textContent = "المزيد من الدروس";
    }).catch(function () {
      out.innerHTML = '<p class="note">مش قادرين نحمّل الأسئلة دلوقتي — جرّب تحديث الصفحة.</p>';
    });
  }
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      var t = f.getAttribute("data-f");
      if (t === "all") { loadAll(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else loadLesson(parseInt(t, 10), f);
    });
  });
  if (moreBtn) moreBtn.addEventListener("click", function () {
    if (mode !== "all") return;
    moreBtn.disabled = true;
    get(next).then(function (d) {
      out.insertAdjacentHTML("beforeend", sectionHTML(d));
      next += 1;
      moreBtn.disabled = false;
    }).catch(function () {
      moreBtn.disabled = false;
      moreBtn.textContent = "خلصت دروس المادة";
      moreBtn.disabled = true;
    });
  });
  /* اختيار الإجابة: نفس سلوك bank.js بس بالتفويض عشان الكروت اللي بتتحمّل بعدين */
  out.addEventListener("click", function (e) {
    var o = e.target.closest ? e.target.closest(".bk-opt") : null;
    if (!o) return;
    var c = o.closest(".bk-card");
    if (!c || c.classList.contains("shown")) return;
    var opts = c.querySelectorAll(".bk-opt"), ans = c.querySelector(".bk-ans");
    var ok = ans ? ans.getAttribute("data-ok") : null;
    opts.forEach(function (x) { x.classList.remove("sel"); });
    o.classList.add("sel");
    if (ok !== null) opts.forEach(function (x, i) { if (String(i) === ok) x.classList.add("ok"); });
    c.classList.add("shown");
  });
  /* أول ما الصفحة تفتح: نعرض درس 1 اللي متطبع في الصفحة + زرار المزيد */
  showMore(true);
})();
