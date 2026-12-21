/* كروت التحفيز + رسالة الترحيب — ملف واحد، بدون أي طلب شبكة، بيشتغل على أي صفحة */
(function () {
  "use strict";

  /* ---------- المحتوى ---------- */
  var QURAN = [
    {t:"وَقُلْ رَبِّ زِدْنِي عِلْمًا", s:"سورة طه — الآية ١١٤", l:"قبل ما تفتح الدرس، الدعوة دي لوحدها بتظبط النية."},
    {t:"يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ", s:"سورة المجادلة — الآية ١١", l:"اللي قاعد يقرا دلوقتي مش قاعد على الفاضي، حتى لو مش حاسس."},
    {t:"قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ", s:"سورة الزمر — الآية ٩", l:"الفرق مش في الذكاء. الفرق في اللي قعد يقرا واللي لسه بيقول بكرة."},
    {t:"إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ", s:"سورة فاطر — الآية ٢٨", l:"كل حاجة تفهمها في المنهج بتقرّبك، مش بس بتزوّد درجاتك."},
    {t:"وَعَلَّمَكَ مَا لَمْ تَكُنْ تَعْلَمُ ۚ وَكَانَ فَضْلُ اللَّهِ عَلَيْكَ عَظِيمًا", s:"سورة النساء — الآية ١١٣", l:"اللي انت مش فاهمه النهاردة، انت كنت مش فاهمه امبارح برضه وعرفت حاجات. هتعرف دي كمان."},
    {t:"رَبِّ اشْرَحْ لِي صَدْرِي", s:"سورة طه — الآية ٢٥", l:"قبل ما تقعد، خد نفس. الصدر اللي اتفتح بيقرا أسرع."},
    {t:"وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا", s:"سورة الطلاق — الآية ٢", l:"حاسس إنك مقفول؟ ابدأ بحاجة صغيرة وربنا بيفتح."},
    {t:"لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", s:"سورة البقرة — الآية ٢٨٦", l:"اللي في إيدك النهاردة كفاية. متحملش نفسك أكتر من طاقتها وانت لسه في أول الطريق."},
    {t:"وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَىٰ", s:"سورة النجم — الآية ٣٩", l:"مفيش حاجة بتنزل على السرير. اللي بتعمله بس هو اللي هتلاقيه."},
    {t:"وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ", s:"سورة النجم — الآية ٤٠", l:"تعبك النهاردة مش مخفي. هيبان، ولو مش النهاردة فقبل الامتحان."},
    {t:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", s:"سورة الشرح — الآية ٥", l:"الدرس الصعب ده هو نفسه اللي هيفتح اللي بعده."},
    {t:"وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ", s:"سورة التوبة — الآية ١٠٥", l:"مش مطلوب منك تشوف نتيجة دلوقتي. مطلوب منك تشتغل."},
    {t:"رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", s:"سورة الكهف — الآية ١٠", l:"ادعي إن ربنا يهيئلك أمرك، وبعدها افتح الدرس. الدعاء والخطوة مع بعض."},
    {t:"وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ", s:"سورة هود — الآية ١١٥", l:"الصبر هنا مش كلام كبير. الصبر إنك تقعد تاني بعد ما زهقت."},
    {t:"إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوْا وَالَّذِينَ هُمْ مُحْسِنُونَ", s:"سورة النحل — الآية ١٢٨", l:"اتقن اللي في إيدك، ولو صفحة واحدة. الإتقان بيجيب اللي بعده."},
    {t:"وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ", s:"سورة هود — الآية ٨٨", l:"اعمل اللي عليك، وسيب الباقي. القلق مش جزء من الخطة."},
    {t:"وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ", s:"سورة آل عمران — الآية ١٣٩", l:"متبصش للي فاتك أوي. بص لللي في إيدك وانت لسه واقف."},
    {t:"اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", s:"سورة العلق — الآية ١", l:"أول أمر في القرآن كان «اقرأ». انت دلوقتي بتعمل الحاجة الصح."},
    {t:"يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ ۚ وَمَنْ يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا", s:"سورة البقرة — الآية ٢٦٩", l:"الفهم مش بس درجات. الفهم إنك تعرف تتصرف في الورقة."},
    {t:"سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنْفُسِهِمْ", s:"سورة فصلت — الآية ٥٣", l:"العلم اللي بتدرسه مش حفظ بس، ده إنت بتفهم الدنيا إزاي."},
    {t:"وَفِي أَنْفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ", s:"سورة الذاريات — الآية ٢١", l:"أقرب حاجة تتعلمها هي نفسك: إمتى بتركز وإمتى بتسرح."},
    {t:"وَاذْكُرْ رَبَّكَ إِذَا نَسِيتَ", s:"سورة الكهف — الآية ٢٤", l:"نسيت اللي ذاكرته؟ ده طبيعي. ارجع للسطر اللي وقفت عنده."},
    {t:"لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ", s:"سورة الزمر — الآية ٥٣", l:"فاضل وقت؟ يبقى لسه في فرصة. والفرصة بتبدأ بدرس."},
    {t:"إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنْفُسِهِمْ", s:"سورة الرعد — الآية ١١", l:"الجدول مش هيتظبط لوحده. غيّر خطوة واحدة النهاردة."},
    {t:"لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ", s:"سورة إبراهيم — الآية ٧", l:"خلصت درس؟ قول الحمد لله، وبعدها خد اللي بعده. الشكر بيفتح اللي بعده."}
  ];

  var HADITH = [
    {title:"طلب العلم", matn:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ", src:"رواه مسلم — ٢٦٩٩", link:"https://sunnah.com/muslim:2699", l:"انت مش محتاج تبقى شاطر عشان تبدأ. انت بس محتاج تسلك الطريق، والباقي بيتسهّل."},
    {title:"الفهم رزق", matn:"مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ", src:"متفق عليه — البخاري ٧١ ومسلم ١٠٣٧", link:"https://sunnah.com/bukhari:71", l:"لو الفهم مقفول عليك، متفسّرهاش إنك مش بتفهم. الفهم رزق بيتطلب، وارجع للدرس تاني."},
    {title:"التعب مش رايح هدر", matn:"مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حُزْنٍ وَلَا أَذًى وَلَا غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ", src:"متفق عليه — البخاري ٥٦٤١ ومسلم ٢٥٧٣", link:"https://sunnah.com/bukhari:5641", l:"التعب والملل والصداع اللي في المذاكرة مش بيروحوا هدر، ليهم عند ربنا حساب."},
    {title:"لا تعجز", matn:"احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلَا تَعْجِزْ", src:"رواه مسلم — ٢٦٦٤", link:"https://sunnah.com/muslim:2664", l:"متقولش «أنا اتأخرت خلاص». اعمل اللي ينفعك النهاردة، واستعين بالله، ومتقولش مش قادر."},
    {title:"الصحة والفراغ", matn:"نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ", src:"رواه البخاري — ٦٤١٢", link:"https://sunnah.com/bukhari:6412", l:"لسه معاك صحة ووقت. اللي عدّى عدّى، واللي في إيدك النهاردة هو اللي بيتحسب."},
    {title:"سدد وقارب", matn:"سَدِّدُوا وَقَارِبُوا، وَاعْلَمُوا أَنْ لَنْ يُدْخِلَ أَحَدَكُمْ عَمَلُهُ الْجَنَّةَ، وَأَنَّ أَحَبَّ الْأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ", src:"رواه البخاري — ٦٤٦٤", link:"https://sunnah.com/bukhari:6464", l:"مطلوب منك تسدد وتقارب، مش تجيب النهاية. اللي عملته على قدك هو اللي هيدخل معاك."}
  ];

  var LINES = [
    "المذاكرة مش امتحان لدماغك. هي بس إنك تقعد، والدماغ تعمل شغلها.",
    "الدرس اللي فاتك مش هيتعلم لوحده. سطر واحد النهاردة أحسن من وعد بكرة.",
    "لو مش فاهم من أول مرة، يبقى دي مش إشارة إنك مش بتفهم. دي إشارة إنك لسه بتبدأ.",
    "العلم بيتجمع بالتكرار مش بالحماس. الحماس بيبدأ، التكرار بيوصل.",
    "اللي بتحفظه وانت تعبان بيثبت أكتر من اللي بتحفظه وانت مرتاح.",
    "كل صفحة بتقراها وانت مش فاهمها بتعدّ في رصيدك. الفهم بيجي بعدين.",
    "مش لازم تكون الأول. لازم تكون اللي ماسابش.",
    "سؤال واحد تسأله أحسن من عشرة أسئلة تسيبها.",
    "خد الدروس بالترتيب. القفز بيدّي إحساس سريع، ومش بيعلم حاجة.",
    "المراجعة مش وقت ضايع. المراجعة هي اللي بتخلي اللي ذاكرته يفضل.",
    "مفيش حد بيذاكر وهو مبسوط طول الوقت. اللي بيوصل هو اللي بيكمّل وهو مش مبسوط.",
    "الأربعين دقيقة اللي قعدتها النهاردة، محدش هيعرفها غيرك. ودي أحسن حاجة فيها.",
    "المعلومات اللي في الكتاب مش سر. الفرق إن حد قعد يقراها.",
    "لو حاسس إنك نسيت كل حاجة، اسأل نفسك سؤال واحد. هتلاقي الدنيا رجعت.",
    "خطتك مش مقدسة. عدّلها بدل ما تسيبها.",
    "أول درس بتفتحه بيحدد باقي اليوم. خليه سهل عشان تكمّل.",
    "مش محتاج تفهم كل حاجة النهاردة. محتاج تفهم حاجة واحدة كويس.",
    "الملخص مش بديل عن الدرس. الملخص تذكير، والدرس هو الأصل.",
    "غلطت في سؤال؟ يبقى انت كسبت سؤال. الغلط في التدريب أرخص بكتير من الغلط في الامتحان.",
    "التركيز حاجة بتتبني. كل مرة ترجع لصفحتك بعد ما تسرح، انت بتبنيها.",
    "الوقت اللي بتضيّعه في القلق على المنهج هو نفسه وقت كان ينفع فيه.",
    "الحفظ لوحده مش كفاية، والفهم لوحده بيطير. الاتنين مع بعض.",
    "مفيش طريقة سحرية. في طريقة واحدة: تقعد وتقرا، وتغيّر الطريقة لما تزهق.",
    "كل درس بتخلصه بيصغّر اللي وراك. مش بيخلص، بس بيصغر.",
    "اللي فات مش هيتعوّض في يوم، بس هيتعوّض. سطر النهاردة أول سطر.",
    "الامتحان مش هيطلب منك كل حاجة. هيطلب اللي انت عارفه، فخليك عارف حاجة كويس.",
    "متقارنش نفسك بواحد بدأ قبلك بسنة. قارن نفسك بنفسك امبارح.",
    "اللي وحش مش إنك تقعد ساعة، اللي وحش إنك تقعدها من غير ما تفتح كتاب.",
    "اللي بيفضل في دماغك بعد ما تقفل الكتاب هو اللي هيفضل في الامتحان.",
    "مش قادر تبدأ؟ ابدأ بخمس دقايق. الخمس دقايق هي اللي بتبدأ بيها اليوم كله.",
    "المنهج مش بيخلص، بس اللي وراك في المنهج بيخلص. كل درس بيقربك.",
    "سؤال «أنا فاهم؟» أهم من سؤال «أنا خلصت؟».",
    "الفضول أسرع من الحفظ. لو حاجة شدتك، اقرا فيها دقيقتين زيادة.",
    "مفيش حد ذاكر كل حاجة. في ناس ذاكرت اللي مهم، وسابت الباقي.",
    "انت مش متأخر عن المنهج بقدر ما انت متأخر عن أول خطوة. وخدها دلوقتي."
  ];

  /* ---------- أدوات ---------- */
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var deck = null, pos = 0;
  function buildDeck() {
    var d = [];
    QURAN.forEach(function (x) { d.push({ k: "q", tag: "آية", text: x.t, src: x.s, line: x.l }); });
    HADITH.forEach(function (x) { d.push({ k: "h", tag: "حديث", title: x.title, text: x.matn, src: x.src, link: x.link, line: x.l }); });
    LINES.forEach(function (x) { d.push({ k: "l", tag: "كلمة", line: x }); });
    for (var i = d.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = d[i]; d[i] = d[j]; d[j] = t;
    }
    deck = d;
    pos = parseInt(ls("mk-card-pos") || "0", 10) || 0;
  }
  function nextCard() {
    if (!deck) buildDeck();
    var last = ls("mk-card-last") || "";
    for (var n = 0; n < deck.length; n++) {
      var c = deck[(pos + n) % deck.length];
      var key = c.k + "|" + (c.title || c.text || c.line || "").slice(0, 40);
      if (key !== last) {
        pos = (pos + n + 1) % deck.length;
        ls("mk-card-pos", String(pos));
        ls("mk-card-last", key);
        return c;
      }
    }
    return deck[0];
  }

  /* ---------- الشكل ---------- */
  var CSS = [
    "#mk-cards{position:fixed;top:118px;inset-inline:0;z-index:8000;display:flex;justify-content:center;padding:0 12px;pointer-events:none}",
    "@media(max-width:430px){#mk-cards{top:112px}}",
    ".mkc{pointer-events:auto;box-sizing:border-box;width:min(440px,100%);background:linear-gradient(165deg,#0d2c26,#081f1b);border:1px solid rgba(46,230,182,.3);border-radius:18px;box-shadow:0 24px 60px -30px #000;padding:12px 14px 13px;color:#f2fbf7;font-family:\"El Messiri\",\"Cairo\",system-ui,sans-serif;font-weight:500;transform:translateY(-16px);opacity:0;transition:opacity .28s ease,transform .28s ease;direction:rtl;text-align:right}",
    ".mkc.is-in{transform:none;opacity:1}",
    ".mkc-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 8px}",
    ".mkc-tag{font-size:12px;font-weight:700;color:#061815;background:#2ee6b6;border-radius:999px;padding:3px 10px;line-height:1.7}",
    ".mkc-x{appearance:none;border:0;background:rgba(255,255,255,.08);color:#9cbab2;width:30px;height:30px;border-radius:50%;font-size:19px;line-height:1;cursor:pointer;font-family:inherit}",
    ".mkc-quote{margin:0;text-align:right;font-size:15.5px;line-height:2.05;color:#f2fbf7}",
    ".mkc-src{margin:7px 0 0;text-align:right;font-size:12.5px;line-height:1.8;color:#9cbab2}",
    ".mkc-link{color:#ff8a3d;text-decoration:none;margin-inline-start:6px}",
    ".mkc-line{margin:8px 0 0;text-align:right;font-size:14px;line-height:1.95;color:#f2fbf7;border-inline-start:3px solid #ff8a3d;padding-inline-start:9px}",
    ".mkc-welcome{border-color:rgba(255,138,61,.45);background:linear-gradient(165deg,#12312a,#0a221d)}",
    ".mkc-big{margin:2px 0 0;font-size:19px;line-height:1.7;font-weight:700;color:#fff}",
    ".mkc-e{font-family:\"Apple Color Emoji\",\"Segoe UI Emoji\",\"Noto Color Emoji\",sans-serif!important;font-weight:400}",
    ".mkc-go{margin-top:11px;width:100%;border:0;border-radius:12px;background:#ff8a3d;color:#26120a;font-weight:700;font-size:15px;padding:10px;font-family:inherit;cursor:pointer}"
  ].join("");

  var host = null, hideTimer = null, gapTimer = null;
  function ensureHost() {
    if (host && document.body.contains(host)) return host;
    if (!document.getElementById("mk-cards-css")) {
      var st = document.createElement("style");
      st.id = "mk-cards-css";
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    host = document.getElementById("mk-cards");
    if (!host) {
      host = document.createElement("div");
      host.id = "mk-cards";
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    return host;
  }

  function hide(now) {
    var el = host && host.querySelector(".mkc");
    if (!el) return;
    el.classList.remove("is-in");
    if (now) { el.parentNode && el.parentNode.removeChild(el); return; }
    setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 320);
  }

  function paint(html) {
    ensureHost();
    hide(true);
    var d = document.createElement("div");
    d.innerHTML = html;
    var card = d.firstChild;
    host.appendChild(card);
    void card.offsetWidth;
    card.classList.add("is-in");
    card.querySelector(".mkc-x").addEventListener("click", function () { hide(); clearTimeout(hideTimer); schedule(30000); });
    return card;
  }

  function showWelcome() {
    paint('<div class="mkc mkc-welcome" role="status">' +
      '<div class="mkc-head"><span class="mkc-tag">أهلاً بيك</span><button class="mkc-x" type="button" aria-label="إغلاق">×</button></div>' +
      '<p class="mkc-big">البداية من هنا يا بطل <span class="mkc-e">👋</span></p>' +
      '<p class="mkc-line">ربنا يوفقك <span class="mkc-e">🤍</span> خدها خطوة كل يوم، وانت هتوصل.</p>' +
      '<button class="mkc-go" type="button">يلا نبدأ</button></div>');
    var go = host.querySelector(".mkc-go");
    if (go) go.addEventListener("click", function () { hide(); });
    hideTimer = setTimeout(hide, 9000);
  }

  function showCard() {
    var c = nextCard(), html = "";
    if (c.k === "l") {
      html = '<div class="mkc" role="status"><div class="mkc-head"><span class="mkc-tag">' + c.tag + '</span><button class="mkc-x" type="button" aria-label="إغلاق">×</button></div>' +
        '<p class="mkc-quote">' + esc(c.line) + '</p></div>';
    } else {
      html = '<div class="mkc" role="status"><div class="mkc-head"><span class="mkc-tag">' + c.tag + '</span><button class="mkc-x" type="button" aria-label="إغلاق">×</button></div>' +
        (c.title ? '<p class="mkc-src" style="margin:0 0 4px">' + esc(c.title) + '</p>' : '') +
        '<blockquote class="mkc-quote">«' + esc(c.text) + '»</blockquote>' +
        '<p class="mkc-src">' + esc(c.src) + (c.link ? '<a class="mkc-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">المصدر</a>' : '') + '</p>' +
        '<p class="mkc-line">' + esc(c.line) + '</p></div>';
    }
    paint(html);
    hideTimer = setTimeout(hide, 24000);
  }

  function gateOpen() {
    var g = document.querySelector(".mk-gate");
    if (!g) return false;
    var r = g.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && !g.hidden;
  }

  function schedule(ms) {
    clearTimeout(gapTimer);
    gapTimer = setTimeout(function () {
      if (document.hidden) { schedule(45000); return; }
      if (gateOpen()) { schedule(25000); return; }
      showCard();
      schedule(180000 + Math.floor(Math.random() * 40000));
    }, ms);
  }

  function whenGateClosed(cb) {
    if (!gateOpen()) { cb(); return; }
    var iv = setInterval(function () {
      if (!gateOpen()) { clearInterval(iv); cb(); }
    }, 400);
    setTimeout(function () { clearInterval(iv); }, 180000);
  }

  function start() {
    buildDeck();
    var welcomed = ss("mk-welcome-seen");
    if (!welcomed) {
      ss("mk-welcome-seen", "1");
      whenGateClosed(showWelcome);
      schedule(52000);
    } else {
      schedule(40000);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { hide(); clearTimeout(hideTimer); }
    });
  }

  /* خطاف للتجربة والفحص */
  window.mkCards = { show: showCard, welcome: showWelcome, next: nextCard };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
