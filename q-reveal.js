/* إظهار الإجابة في صفحة الدرس: الإجابة والشرح مخفيين لحد ما الطالب يدوس «اعرض الإجابة».
   لو الجافاسكريبت مشتغلش، الإجابات بتفضل ظاهرة زي الأصل (مفيش قفل). */
(function () {
  try {
    var qs = document.querySelectorAll('.q');
    if (!qs.length) return;
    document.body.classList.add('q-hide');
    Array.prototype.forEach.call(qs, function (q) {
      if (q.querySelector('.q-reveal')) return;
      var ans = q.querySelector('.ans');
      if (!ans) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-reveal';
      b.textContent = 'اعرض الإجابة';
      b.addEventListener('click', function () {
        q.classList.add('revealed');
        try { b.remove(); } catch (e) {}
      });
      ans.parentNode.insertBefore(b, ans);
    });
  } catch (e) {}
})();
