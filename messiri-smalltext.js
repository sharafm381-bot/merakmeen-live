/* يرفع أي نص بين 11.5 و13px لـ13px بوزن 500 (El Messiri أخف من Cairo في المقاسات الصغيرة).
   الأوسمة الأصغر من 11.5px (زي علامة «آلي») مش بتتلمس.
   بيشتغل على المحتوى اللي موجود، وكمان على أي محتوى بيتضاف بعدين (MutationObserver خفيف). */
(function () {
  var SEL = "button,li,a,span,b,em,strong,p,div,small,label,td,th";
  var MIN = 11.5, MAX = 13;

  function fix(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.classList && el.classList.contains("mk-13")) return;
    if (el.children.length) return;
    if ((el.textContent || "").trim().length < 2) return;
    var fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs >= MIN && fs < MAX) el.classList.add("mk-13");
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var els = root.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) fix(els[i]);
  }

  function run() { scan(document.body || document.documentElement); }

  var pending = false, queue = [];
  function flush() {
    pending = false;
    var nodes = queue; queue = [];
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n || n.nodeType !== 1) continue;
      if (!document.contains(n)) continue;
      fix(n);
      scan(n);
    }
  }
  function schedule(node) {
    if (node) queue.push(node);
    if (pending) return;
    pending = true;
    setTimeout(flush, 200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("load", run);

  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j] && added[j].nodeType === 1) schedule(added[j]);
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  /* التابات والعارضين بيغيّروا المحتوى من غير إضافة نودز جديدة */
  document.addEventListener("mk:view", function () { schedule(null); });
  document.addEventListener("click", function () { schedule(null); }, true);
})();
