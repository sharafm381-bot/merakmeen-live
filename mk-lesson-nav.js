/* mk-lesson-nav.js — شريط مسار الدرس (٣ نسخ للتجربة: ?d=1 / ?d=2 / ?d=3) */
(function () {
  var D = (function () { try { return new URLSearchParams(location.search).get("d") || "1"; } catch (e) { return "1"; } })();
  if (["1", "2", "3"].indexOf(D) < 0) D = "1";

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    var h2 = [].slice.call(document.querySelectorAll("h2"));
    function findH2(t) { for (var i = 0; i < h2.length; i++) if (h2[i].textContent.indexOf(t) > -1) return h2[i]; return null; }
    var hVideo = document.querySelector("figure.ld-video");
    var hSharh = findH2("الشرح");
    var hQ = findH2("أسئلة على الدرس") || findH2("أسئلة");
    var hEssay = findH2("مقالية");
    var steps = [];
    if (hVideo) steps.push({ k: "video", t: "فيديو", el: hVideo });
    if (hSharh) steps.push({ k: "sharh", t: "شرح", el: hSharh });
    if (hQ) steps.push({ k: "q", t: "أسئلة", el: hQ });
    if (hEssay) steps.push({ k: "essay", t: "مقالي", el: hEssay });
    if (steps.length < 2) return;

    var css = "" +
      "#mk-ln{position:sticky;top:0;z-index:900;background:rgba(4,20,17,.92);backdrop-filter:blur(10px);" +
      "border-bottom:1px solid rgba(255,138,61,.28);font-family:'El Messiri',system-ui,sans-serif;direction:rtl}" +
      "#mk-ln .in{display:flex;align-items:center;gap:8px;padding:9px 12px;max-width:1080px;margin:0 auto}" +
      "#mk-ln .st{display:flex;align-items:center;gap:6px;flex:1;overflow:auto;scrollbar-width:none}" +
      "#mk-ln .st::-webkit-scrollbar{display:none}" +
      "#mk-ln button{all:unset;cursor:pointer;display:flex;align-items:center;gap:5px;padding:5px 9px;border-radius:999px;" +
      "border:1px solid rgba(255,255,255,.12);color:#9fd8c8;font:600 12.5px 'El Messiri',system-ui;white-space:nowrap;transition:.2s}" +
      "#mk-ln button .n{display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:rgba(255,255,255,.1);font:700 10px system-ui}" +
      "#mk-ln button.on{background:rgba(255,138,61,.18);border-color:#ff8a3d;color:#ff8a3d}" +
      "#mk-ln button.done .n{background:#1f9d7a;color:#04140f}" +
      "#mk-ln button.done{color:#c9f0e4;border-color:rgba(31,157,122,.5)}" +
      "#mk-ln .pct{font:700 12.5px system-ui;color:#ff8a3d;min-width:38px;text-align:center}" +
      "#mk-ln .bar{position:absolute;inset-inline:0;bottom:-1px;height:2px;background:rgba(255,255,255,.08)}" +
      "#mk-ln .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff8a3d,#ffb27a);transition:width .45s ease}" +
      /* variant 2 */
      "#mk-ln2{font-family:'El Messiri',system-ui;direction:rtl;margin:14px auto 0;max-width:1080px;padding:0 14px}" +
      "#mk-ln2 .card{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,rgba(31,157,122,.16),rgba(255,138,61,.10));" +
      "border:1px solid rgba(255,138,61,.28);border-radius:16px;padding:13px 14px}" +
      "#mk-ln2 .ring{position:relative;width:54px;height:54px;flex:0 0 auto}" +
      "#mk-ln2 .ring svg{transform:rotate(-90deg)}" +
      "#mk-ln2 .ring b{position:absolute;inset:0;display:grid;place-items:center;font:700 12px system-ui;color:#ff8a3d}" +
      "#mk-ln2 .tx{flex:1;min-width:0}" +
      "#mk-ln2 .tx small{display:block;color:#9fd8c8;font:400 11.5px system-ui;margin-bottom:2px}" +
      "#mk-ln2 .tx strong{display:block;color:#eaf7f3;font:700 14.5px 'El Messiri',system-ui}" +
      "#mk-ln2 a.go{all:unset;cursor:pointer;background:#ff8a3d;color:#04140f;font:700 13px 'El Messiri',system-ui;padding:9px 14px;border-radius:999px;white-space:nowrap}" +
      /* variant 3 */
      "#mk-ln3{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:10000;font-family:'El Messiri',system-ui;direction:rtl}" +
      "#mk-ln3 .pill{display:flex;align-items:center;gap:9px;background:rgba(4,20,17,.94);border:1px solid rgba(255,138,61,.4);" +
      "border-radius:999px;padding:8px 14px;box-shadow:0 10px 26px -12px rgba(0,0,0,.8);cursor:pointer;color:#eaf7f3;font:600 12.5px 'El Messiri',system-ui}" +
      "#mk-ln3 .dots{display:flex;gap:5px}" +
      "#mk-ln3 .dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.22)}" +
      "#mk-ln3 .dots i.done{background:#1f9d7a}" +
      "#mk-ln3 .dots i.on{background:#ff8a3d;box-shadow:0 0 0 3px rgba(255,138,61,.2)}" +
      "#mk-ln3 .sheet{position:absolute;bottom:52px;left:50%;transform:translateX(-50%) translateY(8px);opacity:0;pointer-events:none;transition:.22s;" +
      "background:#04140f;border:1px solid rgba(255,138,61,.45);border-radius:14px;padding:8px;min-width:196px;z-index:10001;box-shadow:0 18px 40px -16px rgba(0,0,0,.9)}" +
      "#mk-ln3.open .sheet{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0)}" +
      "#mk-ln3 .sheet a{display:flex;justify-content:space-between;gap:10px;padding:8px 10px;border-radius:9px;color:#dff3ec;" +
      "text-decoration:none;font:600 12.5px 'El Messiri',system-ui}" +
      "#mk-ln3 .sheet a:hover{background:rgba(255,138,61,.14)}" +
      "@media (max-width:380px){#mk-ln .in{gap:6px;padding:7px 8px}#mk-ln button{padding:4px 7px;font-size:11.5px}#mk-ln .pct{min-width:32px;font-size:11.5px}}@media (prefers-reduced-motion:reduce){#mk-ln *,#mk-ln3 *{transition:none!important}}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var done = {}, cur = 0;
    function setDone(i, v) { if (done[i] === v) return; done[i] = v; paint(); }
    function pct() { var n = 0; for (var i = 0; i < steps.length; i++) if (done[i]) n++; return Math.round((n / steps.length) * 100); }
    function nextIdx() { for (var i = 0; i < steps.length; i++) if (!done[i]) return i; return steps.length - 1; }

    var host, ui = {};
    if (D === "1") {
      host = document.createElement("div"); host.id = "mk-ln";
      host.innerHTML = '<div class="in"><div class="st"></div><span class="pct">0%</span></div><div class="bar"><i></i></div>';
      var hd = document.querySelector("header, .site-head, .hdr");
      if (hd && hd.parentNode) hd.parentNode.insertBefore(host, hd.nextSibling); else document.body.insertBefore(host, document.body.firstChild);
      function alignTop() {
        var hs = [].slice.call(document.querySelectorAll('header,.site-head,.topbar,.site-nav,.nav,.hdr')).filter(function (e) {
          var cs = getComputedStyle(e); var r = e.getBoundingClientRect(); return (cs.position === 'sticky' || cs.position === 'fixed') && r.top <= 100 && r.bottom > 20;
        });
        var off = 0; hs.forEach(function (e) { off = Math.max(off, e.getBoundingClientRect().bottom); }); if (off > 140) off = 140;
        host.style.top = Math.max(0, Math.round(off)) + 'px';
      }
      alignTop(); window.addEventListener('scroll', alignTop, { passive: true }); window.addEventListener('resize', alignTop);
      ui.st = host.querySelector(".st"); ui.pct = host.querySelector(".pct"); ui.bar = host.querySelector(".bar i");
      steps.forEach(function (s, i) {
        var b = document.createElement("button"); b.type = "button";
        b.innerHTML = '<span class="n">' + (i + 1) + "</span><span>" + s.t + "</span>";
        b.addEventListener("click", function () { s.el.scrollIntoView({ behavior: "smooth", block: "start" }); });
        ui.st.appendChild(b); s.btn = b;
      });
    } else if (D === "2") {
      host = document.createElement("div"); host.id = "mk-ln2";
      host.innerHTML = '<div class="card"><div class="ring"><svg width="54" height="54" viewBox="0 0 54 54">' +
        '<circle cx="27" cy="27" r="23" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="4"></circle>' +
        '<circle cx="27" cy="27" r="23" fill="none" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="144.5" id="mk-ln2-arc"></circle></svg><b>0%</b></div>' +
        '<div class="tx"><small>مسارك في الدرس</small><strong id="mk-ln2-t">ابدأ بالشرح</strong></div>' +
        '<a class="go" id="mk-ln2-go">يلا بينا</a></div>';
      var anchor = document.querySelector("main") || document.body;
      var first = anchor.querySelector("h1, .lesson-head, .ld-video");
      if (first && first.parentNode) first.parentNode.insertBefore(host, first.nextSibling); else anchor.insertBefore(host, anchor.firstChild);
      ui.arc = host.querySelector("#mk-ln2-arc"); ui.t = host.querySelector("#mk-ln2-t"); ui.pctb = host.querySelector(".ring b"); ui.go = host.querySelector("#mk-ln2-go");
      ui.go.addEventListener("click", function () { steps[nextIdx()].el.scrollIntoView({ behavior: "smooth", block: "start" }); });
    } else {
      host = document.createElement("div"); host.id = "mk-ln3";
      var dots = steps.map(function () { return "<i></i>"; }).join("");
      var links = steps.map(function (s, i) { return '<a href="#" data-i="' + i + '"><span>' + s.t + "</span><span>" + (i + 1) + "</span></a>"; }).join("");
      host.innerHTML = '<div class="sheet">' + links + '</div><div class="pill"><span id="mk-ln3-t">' + steps[0].t + '</span><span class="dots">' + dots + '</span><span id="mk-ln3-p">0%</span></div>';
      document.body.appendChild(host);
      ui.pill = host.querySelector(".pill"); ui.dots = [].slice.call(host.querySelectorAll(".dots i"));
      ui.t = host.querySelector("#mk-ln3-t"); ui.p = host.querySelector("#mk-ln3-p");
      ui.pill.addEventListener("click", function () { host.classList.toggle("open"); });
      [].slice.call(host.querySelectorAll(".sheet a")).forEach(function (a) {
        a.addEventListener("click", function (e) { e.preventDefault(); steps[+a.dataset.i].el.scrollIntoView({ behavior: "smooth", block: "start" }); host.classList.remove("open"); });
      });
      document.addEventListener("click", function (e) { if (!host.contains(e.target)) host.classList.remove("open"); });
    }

    function paint() {
      var p = pct();
      if (D === "1") {
        steps.forEach(function (s, i) { s.btn.className = (done[i] ? "done " : "") + (i === cur ? "on" : ""); });
        ui.pct.textContent = p + "%"; ui.bar.style.width = p + "%";
      } else if (D === "2") {
        ui.arc.setAttribute("stroke-dashoffset", String(144.5 - (144.5 * p) / 100));
        ui.pctb.textContent = p + "%";
        var i = nextIdx();
        ui.t.textContent = p >= 100 ? "خلصت الدرس 👌" : "كمّل: " + steps[i].t;
        ui.go.textContent = p >= 100 ? "راجع تاني" : "يلا بينا";
      } else {
        ui.dots.forEach(function (d, i) { d.className = (done[i] ? "done " : "") + (i === cur ? "on" : ""); });
        ui.t.textContent = steps[cur] ? steps[cur].t : steps[0].t;
        ui.p.textContent = p + "%";
      }
    }

    /* تتبّع: قسم بيتعلّم "تم" لما الطالب يعدّيه لتحت */
    function watch() {
      steps.forEach(function (s, i) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { cur = i; paint(); }
            else if (e.boundingClientRect.top < 0) { setDone(i, true); }
          });
        }, { threshold: 0, rootMargin: "-70px 0px 0px 0px" });
        io.observe(s.el);
      });
      window.addEventListener("scroll", function () {
        var y = window.scrollY + 90, best = 0;
        steps.forEach(function (s, i) { if (s.el.getBoundingClientRect().top + window.scrollY <= y) best = i; });
        if (best !== cur) { cur = best; paint(); }
      }, { passive: true });
    }
    paint(); watch();
  });
})();
