(function () {
  "use strict";
  var CDN = "https://cdn.jsdelivr.net/gh/sharafm381-bot/merakmeen-live@main/";
  var RAW = "https://raw.githubusercontent.com/sharafm381-bot/merakmeen-live/main/";
  /* الخيار التالت: نسخة السايت الميرور الأصلية لكل كليب اتنقل */
  var MIRROR = {};  /* اتشال ١٨ ديسمبر: الكليبس كلها بقت على jsDelivr/merakmeen-live */
  var NOTE = "الفيديو مش متاح دلوقتي — الشرح المكتوب فوق كامل وتقدر تذاكر منه.";
  function clipName(url) {
    var m = String(url || "").split("?")[0].match(/([A-Za-z0-9_\-]+\.mp4)$/i);
    return m ? m[1] : "";
  }
  function chainFor(url) {
    var out = [], seen = {};
    function add(u) { if (u && !seen[u]) { seen[u] = 1; out.push(u); } }
    add(url);
    var n = clipName(url);
    if (n) {
      add(RAW + "clips/" + n);
      if (MIRROR[n]) add(MIRROR[n]);
    }
    return out;
  }
  function currentSrcOf(v) {
    var s = v.querySelector ? v.querySelector("source") : null;
    return (s && s.getAttribute("src")) || v.getAttribute("src") || v.currentSrc || "";
  }
  function fail(v) {
    var fig = v.closest ? v.closest(".ld-video") : null;
    if (fig) fig.innerHTML = '<p class="ld-soon">' + NOTE + "</p>";
    else v.style.display = "none";
  }
  function advance(v) {
    var chain = v.__mkChain || (v.__mkChain = chainFor(currentSrcOf(v)));
    var i = parseInt(v.getAttribute("data-src-idx") || "0", 10) + 1;
    if (i >= chain.length) { fail(v); return; }
    v.setAttribute("data-src-idx", String(i));
    while (v.firstChild) v.removeChild(v.firstChild);
    v.setAttribute("src", chain[i]);
    try { v.load(); var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  /* بوسترات: jsDelivr -> raw */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG") return;
    var fig = t.closest ? t.closest(".ld-video") : null;
    var src = t.getAttribute("src") || "";
    if (t.getAttribute("data-alt-tried") !== "1" && src.indexOf(CDN) === 0) {
      t.setAttribute("data-alt-tried", "1");
      t.src = RAW + src.slice(CDN.length);
      return;
    }
    t.style.display = "none";
    if (fig) fig.setAttribute("data-poster-failed", "1");
  }, true);
  /* فيديوهات: source أو video بيرجّع خطأ -> المصدر اللي بعده */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t) return;
    if (t.tagName === "SOURCE") {
      var v = t.parentNode;
      if (v && v.tagName === "VIDEO") advance(v);
      return;
    }
    if (t.tagName === "VIDEO") advance(t);
  }, true);
  function play(fig) {
    if (!fig || fig.getAttribute("data-playing") === "1") return;
    fig.setAttribute("data-playing", "1");
    var v = document.createElement("video");
    v.controls = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.preload = "metadata";
    if (fig.getAttribute("data-poster-failed") !== "1" && fig.getAttribute("data-poster")) {
      v.poster = fig.getAttribute("data-poster");
    }
    var src = fig.getAttribute("data-src") || "";
    v.__mkChain = chainFor(src);
    v.setAttribute("src", src);
    fig.innerHTML = "";
    fig.appendChild(v);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".ld-play") : null;
    if (!b) return;
    var f = b.closest(".ld-video");
    if (f) play(f);
  }, true);
  window.MKM = { alt: function (u) { return u && u.indexOf(CDN) === 0 ? RAW + u.slice(CDN.length) : null; }, play: play, chainFor: chainFor, MIRROR: MIRROR };
})();
