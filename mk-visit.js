/* mk-visit.js — يبعت زيارة واحدة للعدّاد في الخلفية، من غير ما يبطّأ الصفحة */
(function () {
  try {
    var KEY = "mk-vid-v1";
    var id = null;
    try {
      var m = document.cookie.match(/(?:^|;\s*)mk_vid=([A-Za-z0-9_-]{8,64})/);
      if (m) id = m[1];
    } catch (e) {}
    if (!id) {
      try { id = localStorage.getItem(KEY); } catch (e) {}
    }
    if (!id) {
      var a = new Uint8Array(12);
      (self.crypto || self.msCrypto).getRandomValues(a);
      id = Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      try { localStorage.setItem(KEY, id); } catch (e) {}
      try { document.cookie = "mk_vid=" + id + ";path=/;max-age=31536000;SameSite=Lax"; } catch (e) {}
    }
    if (sessionStorage.getItem("mk-visit-sent")) return;
    sessionStorage.setItem("mk-visit-sent", "1");

    var url = "https://merakmeen-stats.sharafm381.workers.dev/api/visit";
    var body = JSON.stringify({ v: id, p: location.pathname });

    function send() {
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
          return;
        }
      } catch (e) {}
      try {
        fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: body, keepalive: true, mode: "cors" });
      } catch (e) {}
    }
    if (document.readyState === "complete") setTimeout(send, 800);
    else window.addEventListener("load", function () { setTimeout(send, 800); });
  } catch (e) {}
})();
