/* ==== script.js ==== */
(function () {
  "use strict";
  var TRACKS = {
    med: {
      name: "مسار طب وعلوم حياة",
      lede: "المسار اللي بيجهّز لطب وعلوم الحياة. بتدرس المواد الأساسية كلها، وبعدها بتختار مادة تخصصية واحدة.",
      electives: ["physics", "math"]
    },
    eng: {
      name: "مسار هندسة وعلوم حاسب",
      lede: "المسار اللي بيجهّز لهندسة وعلوم الحاسب. بتدرس المواد الأساسية كلها، وبعدها بتختار مادة تخصصية واحدة.",
      electives: ["chem", "prog"]
    },
    arts: {
      name: "مسار آداب وفنون",
      lede: "المسار اللي بيجهّز للآداب والفنون. بتدرس المواد الأساسية كلها، وبعدها بتختار مادة تخصصية واحدة.",
      electives: ["psych", "lang2", "fr2", "de2", "it2"]
    },
    biz: {
      name: "مسار الأعمال",
      lede: "المسار اللي بيجهّز لإدارة الأعمال. بتدرس المواد الأساسية كلها، وبعدها بتختار مادة تخصصية واحدة.",
      electives: ["acc", "mgmt"]
    }
  };
  var ELECTIVES = {
    physics: {
      name: "فيزياء",
      title: "مسائل مش قراية",
      bullets: [
        "ابدأ بفهم القانون: بيقول إيه، وامتى أستخدمه، وإيه اللي بيتغيّر فيه.",
        "بعد كده مثال محلول، وبعد كده حلّ انت بنفسك من غير ما تبص على الحل.",
        "لو وقفت، ارجع للقانون مش للحل. واكتب كل غلطة عملتها في ورقة لوحدها."
      ]
    },
    math: {
      name: "رياضيات",
      title: "بتتبني على بعضها",
      bullets: [
        "ابدأ من آخر حاجة انت فاهمها فعلاً، واطلع منها. لو الأساس ناقص، كل اللي بعده هيبقى حفظ.",
        "حلّ ٥ مسائل من كل نوع بإيدك. مسألة واحدة مفهومة أحسن من صفحة محلولة بالبص.",
        "اكتب الخطوات في كل مسألة، مش الناتج بس. الدرجة في الطريقة."
      ]
    },
    chem: {
      name: "كيمياء",
      title: "المعادلة بتتكتب مش بتتقرا",
      bullets: [
        "افهم التفاعل الأول: إيه اللي بيتفاعل، وإيه اللي بيطلع.",
        "اكتب المعادلة بإيدك من غير ما تنقل، ووازنها بنفسك.",
        "حلّ أسئلة على كل نوع لوحده لحد ما النوع يثبت في دماغك."
      ]
    },
    prog: {
      name: "برمجة وذكاء اصطناعي",
      title: "الكود بيتعلم بالتنفيذ",
      bullets: [
        "اكتب كل مثال بنفسك، ومتنقلوش. الإيد بتفهم أسرع من العين.",
        "غلط وصلّح: الغلطة اللي صلّحتها بإيدك مش بتتنسى.",
        "جرّب تغيّر حاجة في الكود وشوف النتيجة. ده اللي بيحوّل الحفظ لفهم."
      ]
    },
    psych: {
      name: "علم نفس",
      title: "مصطلح + مثال",
      bullets: [
        "كل مصطلح بتعريفه ومثال من حياتك انت. المصطلح من غير مثال بيتنسى.",
        "اربط كل نظرية بصاحبها وبالفكرة الأساسية بتاعتها في سطر.",
        "جاوب على أسئلة بتسأل «ليه» مش «إيه» بس، دي اللي بتفرق في الدرجة."
      ]
    },
    lang2: {
      name: "لغة أجنبية ثانية",
      title: "شغل يومي قصير",
      bullets: [
        "١٠ كلمات كل يوم في جملة من عندك، مش كلمة لوحدها.",
        "قطعة قصيرة كل يوم، والهدف تفهم الفكرة مش تترجم كل كلمة.",
        "الاستماع لوحده مش كفاية. لازم تقرا وتكتب كمان."
      ]
    },
    acc: {
      name: "محاسبة",
      title: "القيد والمعادلة",
      bullets: [
        "ابدأ من معادلة الميزانية، وبعدها القيود. كل حاجة بترجع للأصل ده.",
        "حلّ بأرقام حقيقية بإيدك، مش حفظ خطوات محلولة.",
        "راجع كل قيد غلط في نفس اليوم، مش قبل الامتحان."
      ]
    },
    mgmt: {
      name: "إدارة أعمال",
      title: "مفاهيم + حالات",
      bullets: [
        "اربط كل مفهوم بمثال شركة انت عارفها، ده اللي بيثبّت المصطلح.",
        "حلّ حالات عملية: إيه المشكلة، وإيه القرار، وليه.",
        "اكتب الإجابة بنقط، مش فقرة طويلة، عشان متضيّعش الدرجة في الكلام."
      ]
    }
  ,
    it2: {
      name: "لغة ثانية — إيطالي",
      title: "Lingua e Cultura italiana",
      bullets: [
        "الكتاب كله بالإيطالي، فابدأ بالحوارات القصيرة: اقرأ، واسمع، وبعدين كرّر بصوت عالي.",
        "كل وحدة ليها أهداف واضحة: تواصل، ومفردات، وقواعد، ونطق، وثقافة. امشي عليهم بالترتيب.",
        "النطق جزء من الدرجة: الصوت الصلب واللين لحرف C، وS وZ المهموس والمجهور."
      ]
    },
    de2: {
      name: "لغة ثانية — ألماني",
      title: "Dabei! A1.2",
      bullets: [
        "الألماني بيبني على اللي قبله، فما تقفزش وحدة: كل وحدة قواعدها مبنية على اللي قبلها.",
        "احفظ الكلمات مع أداة التعريف بتاعتها (der/die/das) من أول مرة، مش الكلمة لوحدها.",
        "الاستماع جزء كبير من الدرجة، فسمّع الحوارات أكتر من مرة ورا بعضها."
      ]
    },
    fr2: {
      name: "لغة ثانية — فرنساوي",
      title: "Le français « Clé d’avenir »",
      bullets: [
        "كل درس فيه أجزاء ثابتة: فهم، استماع، تحدث، تفاعل، قراءة، كتابة، وتدريب صوتي. ما تتخطاش الاستماع.",
        "رمز JRE معناه «برّر استنتاجك بالدليل»، فالامتحان بيسألك ليه، مش إيه بس.",
        "الفرنساوي فيه قاموس كلمات في آخر الكتاب، استخدمه في المراجعة بدل ما تجمع كلمات متفرقة."
      ]
    }};
  var CORE = ["اللغة العربية", "اللغة الأجنبية الأولى", "التاريخ", "الثقافة المالية"];
  var CORE_SUBJ = ["ar", "en", "hist", "fin"];
  var ELECTIVE_SUBJ = { physics: "phy", math: "math", chem: "chem", prog: "prog",
                        psych: "psych", acc: "acc", lang2: null, mgmt: "mgmt" };
  var state = { track: null, elective: null };
  var STORE_KEY = "merakmeen-choice";
  function cookieRaw(k) {
    try {
      var m = document.cookie.match(new RegExp("(?:^|; )" + k + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (e) { return ""; }
  }
  function loadSaved() {
    var raw = "";
    try { raw = localStorage.getItem(STORE_KEY) || ""; } catch (e) { raw = ""; }
    if (!raw) raw = cookieRaw(STORE_KEY);
    if (!raw) return {};
    try {
      var v = JSON.parse(raw);
      if (v && TRACKS[v.track]) {
        if (!v.elective || TRACKS[v.track].electives.indexOf(v.elective) !== -1) return v;
        return { track: v.track, elective: null };
      }
    } catch (e) {}
    return {};
  }
  function saveChoice() {
    var raw = JSON.stringify({ track: state.track, elective: state.elective });
    try { localStorage.setItem(STORE_KEY, raw); } catch (e) {}
    try {
      var d = new Date(); d.setTime(d.getTime() + 365 * 864e5);
      document.cookie = STORE_KEY + "=" + encodeURIComponent(raw) + "; expires=" + d.toUTCString() + "; path=/; SameSite=Lax";
    } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("mk:choice")); } catch (e) {}
  }
  var SAVED = loadSaved();
  /* حماية من الكاش القديم: لو الـJS المحمّل مش بنفس بيلد الصفحة، نعمل reload مرة واحدة
     (ده اللي كان بيخلي أزرار التابات ماتفتحش عند ناس عندها نسخة قديمة من السكريبت). */
  (function buildGuard() {
    try {
      var mb = document.querySelector('meta[name="mk-build"]');
      var pageBuild = mb ? mb.getAttribute("content") : "";
      var me = document.currentScript && document.currentScript.src ? document.currentScript.src : "";
      var m = /[?&]v=([0-9A-Za-z]+)/.exec(me);
      var jsBuild = m ? m[1] : "";
      if (pageBuild && jsBuild && pageBuild !== jsBuild) {
        if (!sessionStorage.getItem("mk-build-fix")) {
          sessionStorage.setItem("mk-build-fix", "1");
          location.reload();
          return;
        }
      } else {
        try { sessionStorage.removeItem("mk-build-fix"); } catch (e) {}
      }
    } catch (e) {}
  })();
  /* الفوتر: لينكات الملخصات وبنوك الأسئلة تعرض مواد الطالب بس (أساسية + تخصصيته) — والباقي يتشال من الـDOM خالص */
  function pruneFootLinks() {
    var keep = { ar: 1, hist: 1, en: 1, fin: 1 };
    var ID2SUBJ = { physics: "phy", math: "math", prog: "prog", psych: "psych", acc: "acc",
                    mgmt: "mgmt", it2: "it2", de2: "de2", fr2: "fr2" };
    var e = SAVED.elective ? (ID2SUBJ[SAVED.elective] || SAVED.elective) : "";
    if (e) keep[e] = 1;
    var links = document.querySelectorAll(".foot-links a");
    for (var i = links.length - 1; i >= 0; i--) {
      var a = links[i];
      var m = /^(?:subject|bank)-([a-z0-9]+)\.html/.exec(a.getAttribute("href") || "");
      if (!m) continue;
      if (!keep[m[1]]) { if (a.parentNode) a.parentNode.removeChild(a); }
    }
  }
  try { pruneFootLinks(); } catch (e) {}
  document.addEventListener("mk:choice", function () { try { pruneFootLinks(); } catch (e) {} });
  var views = {
    welcome: document.getElementById("view-welcome"),
    track: document.getElementById("view-track"),
    guide: document.getElementById("view-guide"),
    material: document.getElementById("view-material"),
    quiz: document.getElementById("view-quiz"),
    plan: document.getElementById("view-plan"),
    invite: document.getElementById("view-invite"),
    progress: document.getElementById("view-progress"),
    contact: document.getElementById("view-contact"),
    assess: document.getElementById("view-assess"),
    research: document.getElementById("view-research"),
    lesson: document.getElementById("view-lesson")
  };
  try { window.MKshow = show; } catch (e) {}
  var VIEW_META = {
    assess: ["التقييمات الأسبوعية من الوزارة — مراكمين بكالوريا",
      "التقييمات الأسبوعية الرسمية للصف الثاني بكالوريا، مادة مادة وأسبوع أسبوع، من كتاب الأداءات والتقييمات اللي بتنزله وزارة التربية والتعليم."],
    research: ["المشروعات البحثية في البكالوريا — المواعيد والدرجات — مراكمين بكالوريا",
      "كل اللي طالب تانية بكالوريا محتاج يعرفه عن المشروعات البحثية: مواعيد الجلسات، حجم التقرير، الـ١٥ درجة، وقايمة شيك يعلّم عليها."],
    welcome: ["مراكمين بكالوريا — دليل الطالب اللي المنهج متراكم عليه",
      "اختار مسارك في تانية بكالوريا، اعرف مادتك التخصصية، وابدأ من نقطة واضحة — ملخصات مكتوبة من كتب الوزارة الرسمية وأسئلة على نمط الامتحان."],
    track: ["مسارك ومادتك التخصصية — مراكمين بكالوريا",
      "كل مسار في تانية بكالوريا ومواده التخصصية: طب وعلوم حياة، هندسة وعلوم حاسب، آداب وفنون، إدارة أعمال، مع حالة الملخصات في كل مادة."],
    guide: ["خطة المذاكرة للمتراكمين — مراكمين بكالوريا",
      "خطة عملية للي المنهج متراكم عليه: الخطوات، تقسيم اليوم، مادة بمادة، وأول أسبوع بالتفصيل."],
    material: ["الملخصات — مراكمين بكالوريا",
      "ملخصات دروس تانية بكالوريا مكتوبة بكلامنا من كتب الوزارة الرسمية، مع رقم الصفحة ولينك الكتاب الأصلي تحت كل درس."],
    lesson: ["درس — مراكمين بكالوريا",
      "درس واحد في تانية بكالوريا: الشرح والفيديو والأسئلة وسطر المصدر في صفحة واحدة."],
    quiz: ["أسئلة على نمط الامتحان — مراكمين بكالوريا",
      "أسئلة اختيار من متعدد وأسئلة مقالية بإجابات متوقعة على نمط الامتحان، لكل المواد اللي على الموقع."],
    plan: ["جدولي — مراكمين بكالوريا",
      "اعمل جدول مذاكرة حقيقي: اكتب ساعاتك الفاضية، علّم الدروس اللي وراك بأسمائها، وطلع جدول يوم بيوم تقدر تعدّله."],
    progress: ["تقدمي — مراكمين بكالوريا",
      "لوحة تقدمك انت بس على جهازك: نسبة اللي خلصته من دروس موادك، الوقت اللي قعدته على الموقع، وكارت تقدم تنزّله صورة وتبعته لمعلمك."],
    invite: ["دعوة صحابك — مراكمين بكالوريا",
      "ابعت كود الدعوة لصحابك اللي المنهج متراكم عليهم، وافتح مزايا إضافية على الموقع."],
    contact: ["اتصل بنا — مراكمين بكالوريا",
      "صفحة تواصل: اكتب اسمك والدرس والمشكلة، والرسالة بتوصل على إيميل المسؤول."],
  };
  function setMeta(name) {
    var m = VIEW_META[name];
    if (!m) return;
    var sj = window.__mkSubj;
    if (sj && sj.name && (name === "material" || name === "quiz")) {
      m = name === "material"
        ? ["ملخصات " + sj.name + " لتانية بكالوريا — مراكمين بكالوريا",
           "ملخصات دروس " + sj.name + " لتانية بكالوريا (الصف الثاني الثانوي) مكتوبة بكلامنا من " + (sj.book || "كتب الوزارة") + "، بترتيب الكتاب ومع رقم صفحة كل درس."]
        : ["أسئلة " + sj.name + " على نمط الامتحان — مراكمين بكالوريا",
           "أسئلة اختيار من متعدد وأسئلة مقالية بإجابات على نمط الامتحان في " + sj.name + " لتانية بكالوريا، مع شرح سبب الإجابة."];
    }
    document.title = m[0];
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", m[1]);
    var ot = document.querySelector('meta[property="og:title"]');
    if (ot) ot.setAttribute("content", m[0]);
    var od = document.querySelector('meta[property="og:description"]');
    if (od) od.setAttribute("content", m[1]);
    var tw = document.querySelector('meta[name="twitter:title"]');
    if (tw) tw.setAttribute("content", m[0]);
    var td = document.querySelector('meta[name="twitter:description"]');
    if (td) td.setAttribute("content", m[1]);
  }
  function show(name, opts) {
    Object.keys(views).forEach(function (k) {
      if (views[k]) views[k].hidden = k !== name;
    });
    if (name === "welcome") {
      try { document.documentElement.removeAttribute("data-returning"); } catch (e) {}
      var wr = document.getElementById("welcome-rest");
      if (wr) wr.hidden = false;
    }
    document.body.dataset.view = name;
    Array.prototype.forEach.call(document.querySelectorAll(".tabs .tab"), function (b) {
      if (b.dataset && b.dataset.go) b.classList.toggle("is-on", b.dataset.go === name);
    });
    var gnav = document.getElementById("guide-nav");
    if (gnav) gnav.hidden = name !== "guide";
    var ntr = document.getElementById("nav-tracks");
    if (ntr) ntr.hidden = name === "welcome";
    setMeta(name);
    try {
      if (name !== "lesson" && !/^#\/lesson\//.test(location.hash) && location.hash !== "#/" + name) {
        history.replaceState(null, "", "#/" + name);
      }
    } catch (e) {}
    document.dispatchEvent(new CustomEvent("mk:view", { detail: name }));
    if (!opts || opts.scroll !== false) window.scrollTo(0, 0);
  }
  function renderTrack(key) {
    var t = TRACKS[key];
    if (!t) return;
    state.track = key;
    if (SAVED.track !== key) { SAVED.track = key; saveChoice(); }
    state.elective = (SAVED.track === key && t.electives.indexOf(SAVED.elective) !== -1) ? SAVED.elective : null;
    var tvn = document.getElementById("tv-name");
    if (tvn) tvn.textContent = t.name;
    var tvl = document.getElementById("tv-lede");
    if (tvl) tvl.textContent = t.lede;
    var core = document.getElementById("tv-core");
    core.innerHTML = "";
    CORE.forEach(function (c, ci) {
      var li = document.createElement("li");
      li.textContent = c;
      if (CORE_SUBJ[ci]) li.setAttribute("data-subj", CORE_SUBJ[ci]);
      core.appendChild(li);
    });
    var box = document.getElementById("tv-electives");
    box.innerHTML = "";
    t.electives.forEach(function (id) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "elective";
      b.dataset.elective = id;
      b.setAttribute("data-subj", ELECTIVE_SUBJ[id] || id);
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<span class="elective-name">' + ELECTIVES[id].name + "</span>" +
                    '<span class="elective-hint">' + ELECTIVES[id].title + "</span>";
      box.appendChild(b);
    });
    document.getElementById("tv-choice").textContent = "لسه مختارتش.";
    if (state.elective) selectElective(state.elective);
    saveChoice();
    renderStatus();
    show("track");
  }
  function selectElective(id) {
    if (!ELECTIVES[id]) return;
    state.elective = id;
    Array.prototype.forEach.call(document.querySelectorAll(".elective"), function (b) {
      var on = b.dataset.elective === id;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.getElementById("tv-choice").textContent = "اخترت: " + ELECTIVES[id].name + ".";
    saveChoice();
    renderElectiveCard();
    renderStatus();
  }
  var SUBJ_OF_ELECTIVE = { physics: "phy", math: "math", prog: "prog", psych: "psych", acc: "acc", mgmt: "mgmt", it2: "it2", de2: "de2", fr2: "fr2" };
  var AR_D = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return AR_D[+d]; }); }
  document.addEventListener("mk:content", function () { try { renderStatus(); } catch (e) {} });
  function renderStatus() {
    var el = document.getElementById("tv-status");
    if (!el) return;
    if (!window.MK_CONTENT) {
      el.hidden = true;
      if (window.MKNeedContent) window.MKNeedContent(function () { renderStatus(); });
      return;
    }
    var C = window.MK_CONTENT;
    function subj(key) {
      if (!C || !key) return null;
      for (var i = 0; i < C.subjects.length; i++) if (C.subjects[i].key === key) return C.subjects[i];
      return null;
    }
    var out;
    if (state.elective) {
      var s = subj(SUBJ_OF_ELECTIVE[state.elective]);
      var nm = ELECTIVES[state.elective].name;
      if (s && s.lessons.length) {
        var READY = {
          prog: "١٤ درس مكتوبين من الكتاب الرسمي (الفصول ١–٤ كاملة).",
          psych: "١٢ درس مكتوبين من الكتاب الرسمي (الوحدات التلاتة كاملة).",
          acc: "٣١ درس مكتوبين من الكتاب الرسمي (الوحدات ١–٥ كاملة).",
          phy: "٢٣ درس مكتوبين من الكتاب الرسمي (الترم الأول كامل)، وكل درس فيه مسألة محلولة وتدريبات.",
          math: "٢٣ درس مكتوبين من الكتاب الرسمي (الفصول ١–٤)، وكل درس فيه مسألة محلولة وتدريبات."
        };
        out = "الملخصات جاهزة لمادة " + nm + ": " + (READY[SUBJ_OF_ELECTIVE[state.elective]] || (arNum(s.lessons.length) + " دروس من الكتاب الرسمي."));
      } else {
        out = "مادة " + nm + ": الملخصات لسه مش مضافة على الموقع. هنكتبها من الكتاب الرسمي بعد ما نقراه — مش من دماغنا.";
      }
    } else {
      out = "الملخصات الجاهزة دلوقتي: عربي، تاريخ، إنجليزي، وثقافة مالية — وكل مادة تخصصية منشورة عندنا بتظهر لصاحب مسارها.";
    }
    el.textContent = out;
    el.hidden = false;
  }
  function renderElectiveCard() {
    var tag = document.getElementById("elective-tag");
    var title = document.getElementById("elective-title");
    var list = document.getElementById("elective-list");
    if (!tag || !title || !list) return;
    list.innerHTML = "";
    if (!state.elective) {
      tag.textContent = "المادة التخصصية";
      title.textContent = "اختار مادتك التخصصية";
      var li0 = document.createElement("li");
      li0.textContent = "ارجع لصفحة المسار واختار مادتك التخصصية، وهنا هيظهر كارت النصايح بتاعها.";
      list.appendChild(li0);
    } else {
      var e = ELECTIVES[state.elective];
      tag.textContent = e.name;
      title.textContent = e.title;
      e.bullets.forEach(function (b) {
        var li = document.createElement("li");
        li.textContent = b;
        list.appendChild(li);
      });
    }
    updateGuideHeader();
    if (window.MerakmeSearch) window.MerakmeSearch.rebuild();
  }
  function updateGuideHeader() {
    var el = document.getElementById("guide-eyebrow");
    if (!el) return;
    var bits = ["لتانية بكالوريا"];
    var trackName = state.track ? TRACKS[state.track].name : "";
    if (trackName) bits.push(trackName);
    if (state.elective && trackName.indexOf(ELECTIVES[state.elective].name) === -1) {
      bits.push(ELECTIVES[state.elective].name);
    }
    el.textContent = bits.join(" · ");
  }
  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) {
      e.preventDefault();
      var dest = go.dataset.go;
      show(dest);
      if (e.detail > 0) { try { go.blur(); } catch (errBlur) {} }
      if (dest === "welcome") {
        var wgrid = document.getElementById("welcome-rest");
        if (wgrid) setTimeout(function () { try { wgrid.scrollIntoView({ block: "start" }); } catch (err) {} }, 60);
      }
      return;
    }
    var tr = e.target.closest("[data-track]");
    if (tr) {
      renderTrack(tr.dataset.track);
      return;
    }
    var el = e.target.closest("[data-elective]");
    if (el) {
      selectElective(el.dataset.elective);
      return;
    }
    if (e.target.closest("#tv-start")) {
      updateGuideHeader();
      show("guide");
      return;
    }
  });
  function initSearch() {
    var input = document.getElementById("q");
    var clearBtn = document.getElementById("q-clear");
    var status = document.getElementById("q-status");
    if (!input || !status) return null;
    var ITEM_SELECTOR = [
      ".truth",
      ".step",
      ".block",
      ".subject",
      ".drop-list > li",
      ".keep-card",
      ".week-table tbody tr"
    ].join(", ");
    var items = [];
    var sections = Array.prototype.slice.call(document.querySelectorAll("#view-guide .section"));
    function norm(str) {
      return str
        .toLowerCase()
        .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
        .replace(/\u0649/g, "\u064A")
        .replace(/\u0629/g, "\u0647")
        .replace(/[\u064B-\u0652\u0670\u0640]/g, "\u0020");
    }
    function words(q) {
      return norm(q).split(/\s+/).filter(function (w) { return w.length > 0; });
    }
    function collect() {
      items = Array.prototype.slice.call(document.querySelectorAll(ITEM_SELECTOR));
      items.forEach(function (el) {
        el.classList.remove("is-hidden");
        clearMarks(el);
        el.dataset.text = norm(el.textContent);
      });
    }
    function clearMarks(root) {
      var marks = root.querySelectorAll("mark.hl");
      if (!marks.length) return;
      Array.prototype.forEach.call(marks, function (m) {
        m.replaceWith(document.createTextNode(m.textContent));
      });
      root.normalize();
    }
    function highlight(root, list) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.nodeValue;
        var hay = norm(text);
        var ranges = [];
        list.forEach(function (w) {
          var i = 0;
          while ((i = hay.indexOf(w, i)) !== -1) {
            ranges.push([i, i + w.length]);
            i += w.length;
          }
        });
        if (!ranges.length) return;
        ranges.sort(function (a, b) { return a[0] - b[0]; });
        var merged = [];
        ranges.forEach(function (r) {
          var last = merged[merged.length - 1];
          if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
          else merged.push([r[0], r[1]]);
        });
        var frag = document.createDocumentFragment();
        var pos = 0;
        merged.forEach(function (r) {
          if (r[0] > pos) frag.appendChild(document.createTextNode(text.slice(pos, r[0])));
          var m = document.createElement("mark");
          m.className = "hl";
          m.textContent = text.slice(r[0], r[1]);
          frag.appendChild(m);
          pos = r[1];
        });
        if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
        node.replaceWith(frag);
      });
    }
    var AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    function ar(n) {
      return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
    }
    function countLabel(n, q) {
      if (n === 0) return "مفيش نصيحة فيها «" + q + "». جرّب كلمة تانية زي: فيزيا، نوم، امتحانات.";
      if (n === 1) return "نتيجة واحدة لـ «" + q + "»";
      if (n === 2) return "نتيجتين لـ «" + q + "»";
      if (n <= 10) return ar(n) + " نتائج لـ «" + q + "»";
      return ar(n) + " نتيجة لـ «" + q + "»";
    }
    function reset() {
      items.forEach(function (el) {
        el.classList.remove("is-hidden");
        clearMarks(el);
      });
      sections.forEach(function (s) { s.classList.remove("is-filtered-out"); });
      document.body.classList.remove("is-searching");
      status.hidden = true;
      status.textContent = "";
      status.classList.remove("is-empty");
      clearBtn.hidden = true;
    }
    function run() {
      var q = input.value.trim();
      if (!q) { reset(); return; }
      var list = words(q);
      if (!list.length) { reset(); return; }
      var total = 0;
      var strict = items.some(function (el) {
        return list.every(function (w) { return el.dataset.text.indexOf(w) !== -1; });
      });
      items.forEach(function (el) {
        var hay = el.dataset.text;
        var hit = strict
          ? list.every(function (w) { return hay.indexOf(w) !== -1; })
          : list.some(function (w) { return hay.indexOf(w) !== -1; });
        clearMarks(el);
        if (hit) {
          total++;
          el.classList.remove("is-hidden");
          highlight(el, list);
        } else {
          el.classList.add("is-hidden");
        }
      });
      sections.forEach(function (s) {
        var own = s.querySelectorAll(ITEM_SELECTOR);
        if (!own.length) return;
        var visible = 0;
        Array.prototype.forEach.call(own, function (el) {
          if (!el.classList.contains("is-hidden")) visible++;
        });
        s.classList.toggle("is-filtered-out", visible === 0);
      });
      document.body.classList.add("is-searching");
      status.textContent = countLabel(total, q);
      status.classList.toggle("is-empty", total === 0);
      status.hidden = false;
      clearBtn.hidden = false;
    }
    var t;
    input.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(run, 120);
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        input.value = "";
        run();
        input.blur();
      }
    });
    clearBtn.addEventListener("click", function () {
      input.value = "";
      run();
      input.focus();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-q]"), function (chip) {
      chip.addEventListener("click", function () {
        input.value = chip.getAttribute("data-q");
        run();
        document.getElementById("search").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    collect();
    return {
      rebuild: function () {
        var q = input.value.trim();
        collect();
        if (q) run(); else reset();
      }
    };
  }
  window.MerakmeSearch = initSearch();
  if (SAVED.track) {
    state.track = SAVED.track;
    state.elective = SAVED.elective || null;
  }
  renderElectiveCard();
  updateGuideHeader();
  function hasSavedName() {
    var n = "";
    try { n = localStorage.getItem("merakmeen-name") || ""; } catch (e) { n = ""; }
    if (!n) { try { var m = document.cookie.match(/(?:^|; )merakmeen-name=([^;]*)/); n = m ? decodeURIComponent(m[1]) : ""; } catch (e) {} }
    return !!String(n).trim();
  }
  if (SAVED.track && TRACKS[SAVED.track] && hasSavedName()) {
    renderTrack(SAVED.track);
  } else {
    try { document.documentElement.removeAttribute("data-returning"); } catch (e) {}
    show("welcome", { scroll: false });
  }
  document.addEventListener("mk-name-saved", function () {
    if (SAVED.track && TRACKS[SAVED.track]) renderTrack(SAVED.track);
  });
})();
;
/* ==== encourage.js ==== */
(function () {
  "use strict";
  var D = {"s1":["انت داخل متأخر. ده مش نفس حاجة إنك داخل غلط.","اللي وراك مش جبل، ده قايمة. والقوايم بتتقفل سطر سطر.","مش مطلوب منك تلحق كل حاجة النهاردة. مطلوب منك درس واحد وتقفله.","لو قعدت تحسب فاتك كام يوم، هتكسب يوم جديد فات. اقفل الحساب وافتح درس.","الفرق بينك وبين اللي فاتح قبلك مش دماغه. فرق الساعات اللي قعدها، وانت لسه بتحسب.","مفيش حد بدأ من أول المنهج. كل واحد بدأ من الحتة اللي كان واقف فيها.","خش عشان تبدأ، مش عشان تحس إنك بدأت.","الموقع ده مش هيذاكر مكانك. هو هيوصلك لأول درس، والباقي انت.","خد نفس. المنهج متراكم وانت لسه موجود. الاتنين صح، والتاني هو اللي بيتحرك.","مش عارف هتلحق ولا لأ؟ ولا أنا. بس عارف إن اللي بيبدأ النهاردة بيبقى أقرب بكرة."],"s2":["الملل مش دليل إنك مش فاهم. هو دليل إنك قاعد بقالك وقت، وده اللي بيبان في النتيجة.","عينك سرحت تلات مرات في نفس الصفحة؟ خد خمس دقايق وارجع. مش هتخسر، هتكسب تركيز.","الجزء اللي بتقفزه عشان ممل هو غالبًا اللي بيتسأل عليه.","لو دماغك راحت لـ«هخلص امتى»، ارجع للسؤال الصح: «فاضل إيه في الصفحة دي؟»","مش لازم تكون مبسوط وانت بتذاكر. كفاية إنك قاعد.","خلصت نص الدرس؟ يبقى خلصت نص درس. ده رقم حقيقي، متصغّرش فيه.","الحفظ اللي حاسس إنه مش داخل، داخل. دماغك بتخزّن، بس مش بتبعتلك إشعار.","زهقت من الدرس؟ غيّر الدرس مش الخطة. خد عربي نص ساعة وارجع للي انت فيه.","أصعب حاجة في المذاكرة مش المحتوى. أصعب حاجة إنك تفضل قاعد.","مفيش حد بيذاكر وهو مركز ١٠٠٪. المذاكرة الحقيقية فيها سرحان وشوية ملل وكمّلة."],"s3":["فات يوم؟ الفرق كله إنك متخليش اليوم يبقى أسبوع.","الخطة اللي بتتأخر بتتظبط. الخطة اللي بتتساب بتبقى كلام في نوت.","الأسبوع فات من غير ما تخلص حاجة؟ المشكلة في حجم الخطة مش فيك. صغّرها لنص ساعة.","انت متأخر عن الجدول، مش عن نفسك. الجدول بيتعدل.","اللي خلّص مادة في شهر مش عبقري. هو بس ماخلاش يوم يعدي من غير سطر.","مفيش عقوبة على اليوم اللي ضاع غير إنك تسيبه وراك. امشي من بكرة.","محدش طالب منك تبدأ من أول السنة. ابدأ من الدرس اللي انت واقف عنده.","لو حاسس إنك اتأخرت أوي، يبقى انت لسه شايف الطريق. اللي ساب خالص مش بيحس بحاجة.","التأخير بيكبر في دماغك أكتر من الورق. اقعد اكتب اللي فاضل، هتلاقيه أقل من الخوف اللي حاسس بيه.","المتراكم اللي عدّى مش اللي لحق كل حاجة. اللي مسابش."],"s4":["قبل الامتحان متفتحش حاجة جديدة. اقفل اللي انت فاهمه.","المراجعة مش إعادة قراية. المراجعة إنك تسأل نفسك وتغلط هنا بدل هناك.","داخل وانت حاسس إنك ناسي كل حاجة؟ طبيعي. الورقة بتفتح الذاكرة.","سؤال صعب مش معناه إنك ضعت. معناه إنك محتاج دقيقة زيادة، وخدها.","سيب اللي متعرفهوش لآخره، وخد اللي تعرفه الأول. الدرجات اللي في إيدك أضمن.","الامتحان بيسأل عن المنهج، مش عن الأيام اللي فاتت.","مش مطلوب منك الدرجة النهائية. مطلوب اللي انت قادر عليه، وده رقم انت عارفه.","نام قبل الامتحان. ساعة حفظ وانت ماسخ مش هتساوي حاجة قصاد دماغ صاحية.","اللي عملته هو اللي هيبان. مش هيزيد بالقلق ولا هيقل بالراحة.","خش وانت عارف حاجة واحدة: انت قعدت وذاكرت. ده اللي بيدخل بيه الواحد."],"counter":["خلصت ٣ من ٤٦. تلاتة أحسن من صفر، وده مش كلام تشجيع، ده حساب.","كل علامة صح بتقصّر القايمة. القايمة هي اللي بتخوّف، مش المنهج.","العداد ده مش بيهدّدك. هو بس بيوريك اللي انت عملته فعلاً.","الرقم مش هيقف. الأيام اللي بتعدي بتحركه، مش انت اللي لازم تفضل متحمس."],"hadith":[{"n":"١","title":"طلب العلم","matn":"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ","src":"رواه مسلم — صحيح مسلم ٢٦٩٩ (كتاب الذكر والدعاء والتوبة والاستغفار، باب فضل الاجتماع على تلاوة القرآن)، من حديث أبي هريرة، وهو جزء من حديث أطول. sunnah.com/muslim:2699","line":"انت مش محتاج تبقى شاطر عشان تبدأ. انت بس محتاج تسلك الطريق، والباقي بيتسهّل.","link":"sunnah.com/muslim:2699"},{"n":"٢","title":"الفهم رزق","matn":"مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ","src":"متفق عليه — صحيح البخاري ٧١ (كتاب العلم)، وصحيح مسلم ١٠٣٧، من حديث معاوية. sunnah.com/bukhari:71","line":"لو الفهم مقفول عليك، متفسّرهاش إنك مش بتفهم. الفهم رزق بيتطلب، وارجع للدرس تاني.","link":"sunnah.com/bukhari:71"},{"n":"٣","title":"التعب مش رايح هدر","matn":"مَا يُصِيبُ الْمُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلاَّ كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ","src":"متفق عليه — صحيح البخاري ٥٦٤١ (كتاب المرضى)، وصحيح مسلم ٢٥٧٣، من حديث أبي سعيد الخدري وأبي هريرة. sunnah.com/bukhari:5641","line":"التعب والملل والصداع اللي في المذاكرة مش بيروحوا هدر، ليهم عند ربنا حساب.","link":"sunnah.com/bukhari:5641"},{"n":"٤","title":"لا تعجز","matn":"احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ","src":"رواه مسلم — صحيح مسلم ٢٦٦٤ (كتاب القدر)، من حديث أبي هريرة، وهو جزء من حديث أطول. sunnah.com/muslim:2664","line":"متقولش «أنا اتأخرت خلاص». اعمل اللي ينفعك النهاردة، واستعين بالله، ومتقولش مش قادر.","link":"sunnah.com/muslim:2664"},{"n":"٥","title":"الصحة والفراغ","matn":"نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ","src":"رواه البخاري — صحيح البخاري ٦٤١٢ (كتاب الرقاق)، من حديث ابن عباس. sunnah.com/bukhari:6412","line":"لسه معاك صحة ووقت. اللي عدّى عدّى، واللي في إيدك النهاردة هو اللي بيتحسب.","link":"sunnah.com/bukhari:6412"},{"n":"٦","title":"سدد وقارب","matn":"سَدِّدُوا وَقَارِبُوا، وَاعْلَمُوا أَنْ لَنْ يُدْخِلَ أَحَدَكُمْ عَمَلُهُ الْجَنَّةَ، وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ","src":"رواه البخاري — صحيح البخاري ٦٤٦٤ (كتاب الرقاق)، من حديث عائشة. sunnah.com/bukhari:6464","line":"مطلوب منك تسدد وتقارب، مش تجيب النهاية. اللي عملته على قدك هو اللي هيدخل معاك.","link":"sunnah.com/bukhari:6464"}]};
  var K = {
    home: "mk-enc-home",
    lesson: "mk-enc-lesson",
    counter: "mk-enc-counter",
    had: "mk-enc-had",
    lessons: "mk-enc-lessons",
    last: "mk-enc-last",
    exam: "mk-enc-exam-weeks"
  };
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function num(k, dv) { var v = parseInt(ls(k), 10); return isNaN(v) ? dv : v; }
  function pick(key, pool) {
    if (!pool || !pool.length) return "";
    var i = num(key, -1) + 1;
    if (i >= pool.length) i = 0;
    ss(key, i);
    return pool[i];
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hadithCard(h) {
    if (!h) return "";
    return '<figure class="enc-had"><blockquote>«' + esc(h.matn) + '»</blockquote>' +
      '<figcaption><b>' + esc(h.title) + '</b> · ' + esc(h.src) + '</figcaption>' +
      (h.line ? '<p class="enc-had-line">' + esc(h.line) + '</p>' : "") + "</figure>";
  }
  function block(id, line, card) {
    return '<div class="enc" data-enc="' + id + '">' + (line ? '<p class="enc-line">' + esc(line) + "</p>" : "") + (card || "") + "</div>";
  }
  function homePool() { return D.s1.concat(D.s3); }
  function lessonPool() { return D.s2.concat(D.s4); }
  function examWeeks() {
    var w = ls(K.exam);
    if (w !== null && w !== "") {
      var n = parseInt(w, 10);
      if (!isNaN(n)) return n;
    }
    try {
      var raw = ls("merakmeen-planner");
      if (raw) {
        var st = JSON.parse(raw);
        var p = parseInt(st && st.weeksLeft, 10);
        if (!isNaN(p) && p > 0) { ss(K.exam, String(p)); return p; }
      }
    } catch (e) {}
    return null;
  }
  function injectHome() {
    var hosts = [];
    var tt = document.querySelector("#view-track .track-top");
    var tw = document.querySelector("#view-track .track-view");
    var wl = document.getElementById("welcome-name");
    if (tt) hosts.push({ host: tw || tt.parentNode, after: tt });
    else if (tw) hosts.push({ host: tw, first: true });
    if (wl && wl.parentNode) hosts.push({ host: wl.parentNode, after: wl });
    if (!hosts.length) return;
    var weeks = examWeeks();
    var line, card;
    if (weeks !== null && weeks <= 2) {
      line = D.s4[Math.max(0, Math.min(D.s4.length - 1, 7))];
      card = hadithCard(D.hadith[5]);
    } else {
      line = pick(K.home, homePool());
      card = hadithCard(D.hadith[num(K.had, 0) % 2]);
      ss(K.had, (num(K.had, 0) + 1) % 2);
    }
    hosts.forEach(function (h) {
      var old = h.host.querySelector('[data-enc="home"]');
      if (old) old.parentNode.removeChild(old);
      var html = block("home", line, card);
      if (h.after) h.after.insertAdjacentHTML("afterend", html);
      else h.host.insertAdjacentHTML("afterbegin", html);
    });
  }
  function injectLesson() {
    var host = document.getElementById("lesson-host");
    if (!host || !host.children.length) return;
    var old = host.querySelector('[data-enc="lesson"]');
    var base = host.textContent.length - (old ? old.textContent.length : 0);
    if (old && old.getAttribute("data-sig") === String(base)) return;
    if (old) old.parentNode.removeChild(old);
    var n = num(K.lessons, 0) + 1;
    ss(K.lessons, n);
    var card = (n % 3 === 0) ? hadithCard(D.hadith[2]) : "";
    host.insertAdjacentHTML("beforeend", block("lesson", pick(K.lesson, lessonPool()), card));
    var fresh = host.querySelector('[data-enc="lesson"]');
    if (fresh) fresh.setAttribute("data-sig", String(base));
  }
  function injectProgress() {
    var body = document.getElementById("prog-body");
    if (!body || !body.children.length) return;
    var old = body.querySelector('[data-enc="progress"]');
    var base = body.textContent.length - (old ? old.textContent.length : 0);
    if (old && old.getAttribute("data-sig") === String(base)) return;
    if (old) old.parentNode.removeChild(old);
    var done = 0, total = 0;
    var line = body.querySelector(".prog-line");
    if (line) {
      var m = String(line.textContent).match(/علّمت على\s*([0-9\u0660-\u0669]+)\s*من\s*([0-9\u0660-\u0669]+)/);
      if (m) {
        function toAscii(s) { return s.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 1632); }); }
        done = parseInt(toAscii(m[1]), 10) || 0;
        total = parseInt(toAscii(m[2]), 10) || 0;
      }
    }
    var lastRaw = ls(K.last);
    var last = lastRaw ? parseInt(lastRaw, 10) : 0;
    var now = Date.now();
    var returning = last > 0 && (now - last) > 2 * 864e5;
    ss(K.last, String(now));
    var card = hadithCard((done === 0 || returning) ? D.hadith[3] : D.hadith[4]);
    var cLine = pick(K.counter, D.counter);
    if (cLine.indexOf("٣ من ٤٦") > -1) {
      function arNum(x) { return String(x).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
      cLine = cLine.replace("٣ من ٤٦", arNum(done) + " من " + arNum(total));
    }
    body.insertAdjacentHTML("beforeend", block("progress", cLine, card));
    var freshP = body.querySelector('[data-enc="progress"]');
    if (freshP) freshP.setAttribute("data-sig", String(base));
  }
  function runFor(viewId) {
    if (viewId === "view-track" || viewId === "view-welcome") injectHome();
    else if (viewId === "view-lesson") injectLesson();
    else if (viewId === "view-progress") injectProgress();
  }
  function visibleView() {
    var v = document.querySelector(".view:not([hidden])");
    return v ? v.id : "";
  }
  function start() {
    var seen = {};
    var views = [].slice.call(document.querySelectorAll(".view"));
    var mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var t = list[i].target;
        if (t && t.id && !t.hidden && !seen[t.id]) { seen[t.id] = 1; runFor(t.id); }
        else if (t && t.id && t.hidden) seen[t.id] = 0;
      }
    });
    views.forEach(function (v) { mo.observe(v, { attributes: true, attributeFilter: ["hidden"] }); });
    ["lesson-host", "prog-body"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) new MutationObserver(function () { if (!el.closest("[hidden]")) runFor(id === "lesson-host" ? "view-lesson" : "view-progress"); })
        .observe(el, { childList: true });
    });
    runFor(visibleView());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
;
/* ==== quotes-data.js ==== */
/* مراكمين بكالوريا — آيات وأقوال بتظهر للطالب وهو بيذاكر
   عايز تضيف آية أو قول؟ ضيف عنصر جديد في القايمة تحت وخلاص، مفيش كود بيتغير.
   - نوع quran: { type:"quran", text:"نص الآية", surah:"اسم السورة", ayah:"رقم الآية", part:true? }
     part:true معناها إن النص جزء من الآية، وهتظهر «من الآية».
   - نوع quote: { type:"quote", text:"نص القول", author:"اسم صاحب القول", work:"الكتاب أو المصدر (اختياري)" }
     الأقوال لازم تكون منقولة نصًا ومنسوبة لصاحبها بشكل متأكد منه، ومفيش قول من غير مصدر.
   النصوص القرآنية تحت منقولة من المصحف (الرسم العثماني). */
window.MK_QUOTES = [
  { type: "quran", text: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", surah: "الشرح", ayah: "٥" },
  { type: "quran", text: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا", surah: "الشرح", ayah: "٦" },
  { type: "quran", text: "وَقُل رَّبِّ زِدْنِى عِلْمًۭا", surah: "طه", ayah: "١١٤", part: true },
  { type: "quran", text: "وَٱصْبِرْ فَإِنَّ ٱللَّهَ لَا يُضِيعُ أَجْرَ ٱلْمُحْسِنِينَ", surah: "هود", ayah: "١١٥" },
  { type: "quran", text: "وَأَن لَّيْسَ لِلْإِنسَٰنِ إِلَّا مَا سَعَىٰ", surah: "النجم", ayah: "٣٩" },
  { type: "quran", text: "هَلْ جَزَآءُ ٱلْإِحْسَٰنِ إِلَّا ٱلْإِحْسَٰنُ", surah: "الرحمن", ayah: "٦٠" },
  { type: "quran", text: "قَالَ رَبِّ ٱشْرَحْ لِى صَدْرِى", surah: "طه", ayah: "٢٥" },
  { type: "quran", text: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ", surah: "البقرة", ayah: "١٥٣" },
  { type: "quran", text: "إِذْ أَوَى ٱلْفِتْيَةُ إِلَى ٱلْكَهْفِ فَقَالُوا۟ رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحْمَةًۭ وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًۭا", surah: "الكهف", ayah: "١٠" },
  { type: "quran", text: "وَمَن يَتَّقِ ٱللَّهَ يَجْعَل لَّهُۥ مَخْرَجًۭا", surah: "الطلاق", ayah: "٢", part: true }
];
;
/* ==== quotes-card.js ==== */
/* مراكمين بكالوريا — كارت آية/قول كل ١٠ دقايق وقت المذاكرة
   - العدّاد بيمشي بس وهو فاتح شاشة مادة أو درس (data-screen-subj) والصفحة ظاهرة.
   - الكارت بيتقفل بدوسة واحدة، وبيقفل لوحده بعد ٢٥ ثانية، ومش بيمنع الصفحة.
   - مفيش تكرار لحد ما القايمة تخلص. */
(function () {
  "use strict";
  function everyMs() { return window.MK_QUOTE_MS || 10 * 60 * 1000; }   /* ١٠ دقايق */
  var SHOW_MS = 25 * 1000;
  var SEEN_KEY = "merakmeen-quotes-seen";
  var acc = 0;
  var shown = false;

  function items() {
    var list = window.MK_QUOTES;
    return Object.prototype.toString.call(list) === "[object Array]" ? list.filter(function (q) { return q && q.text; }) : [];
  }

  function seen() {
    try { var v = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]"); return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
    catch (e) { return []; }
  }
  function markSeen(text) {
    var s = seen();
    s.push(text);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function next() {
    var list = items();
    if (!list.length) return null;
    var done = seen();
    var left = list.filter(function (q) { return done.indexOf(q.text) === -1; });
    if (!left.length) {                       /* القايمة خلصت: نبدأ من الأول */
      try { localStorage.removeItem(SEEN_KEY); } catch (e) {}
      left = list;
    }
    return left[Math.floor(Math.random() * left.length)];
  }

  function onStudyScreen() {
    if (!document.body || !document.body.hasAttribute("data-screen-subj")) return false;
    if (document.visibilityState && document.visibilityState !== "visible") return false;
    return true;
  }

  function source(q) {
    if (q.type === "quote") {
      var a = q.author ? " — " + q.author : "";
      var w = q.work ? " · " + q.work : "";
      return a + w;
    }
    return "سورة " + q.surah + " — " + (q.part ? "من الآية " : "الآية ") + q.ayah;
  }

  var timer = null;
  function hide() {
    var el = document.getElementById("mk-quote-card");
    if (el && el.parentNode) el.parentNode.removeChild(el);
    shown = false;
    if (timer) { clearTimeout(timer); timer = null; }
  }

  function show(q) {
    if (shown) return;
    shown = true;
    var el = document.createElement("div");
    el.id = "mk-quote-card";
    el.className = "mk-quote-card";
    el.setAttribute("role", "complementary");
    el.innerHTML =
      '<p class="mk-quote-text"></p>' +
      '<p class="mk-quote-src"></p>' +
      '<button type="button" class="mk-quote-close">تمام</button>';
    el.querySelector(".mk-quote-text").textContent = q.text;
    el.querySelector(".mk-quote-src").textContent = source(q);
    el.querySelector(".mk-quote-close").addEventListener("click", hide);
    document.body.appendChild(el);
    markSeen(q.text);
    timer = setTimeout(hide, SHOW_MS);
  }

  setInterval(function () {
    if (!onStudyScreen()) return;      /* بره المذاكرة العدّاد واقف */
    if (shown) return;
    acc += 1000;
    if (acc >= everyMs()) {
      acc = 0;
      var q = next();
      if (q) show(q);
    }
  }, 1000);

  window.MKQuoteNow = function () { var q = next(); if (q) show(q); };
})();
;
/* ==== media-fallback.js ==== */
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
;
/* ==== daily-log.js ==== */
(function () {
  "use strict";
  var LOG = "merakmeen-log";
  var PER_SUBJ = 5;
  var MAX_SUBJ = 6;
  var SAME_DAY = 15;
  var STREAK = 5;
  var STREAK_CAP = 25;
  var LV = [0, 250, 600, 1100, 1800, 2700];
  var LV_NAME = ["بداية", "منتظم", "ملتزم", "مركّز", "جاهز", "أسطورة"];
  function read() {
    try { var o = JSON.parse(localStorage.getItem(LOG) || "{}"); return (o && typeof o === "object") ? o : {}; }
    catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(LOG, JSON.stringify(o)); } catch (e) {} }
  function iso(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function dayDiff(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 86400000); }
  function filled(entry) {
    var n = 0;
    if (!entry) return 0;
    for (var k in entry) if (entry.hasOwnProperty(k) && k.charAt(0) !== "_" && String(entry[k] || "").trim()) n++;
    return n;
  }
  function compute() {
    var log = read(), days = Object.keys(log).sort(), total = 0, streak = 0, best = 0, prev = null, today = iso(new Date()), todayPts = 0;
    days.forEach(function (d) {
      var e = log[d], n = Math.min(filled(e), MAX_SUBJ);
      if (!n) return;
      var pts = n * PER_SUBJ;
      if (e && e.__same) pts += SAME_DAY;
      if (prev && dayDiff(prev, d) === 1) streak++; else streak = 1;
      pts += Math.min((streak - 1) * STREAK, STREAK_CAP);
      if (streak > best) best = streak;
      total += pts;
      if (d === today) todayPts = pts;
      prev = d;
    });
    var cur = 0;
    if (prev) {
      var gap = dayDiff(prev, today);
      if (gap <= 1) cur = streak; else cur = 0;
    }
    var lvl = 0;
    for (var i = 0; i < LV.length; i++) if (total >= LV[i]) lvl = i;
    var next = (lvl + 1 < LV.length) ? LV[lvl + 1] : null;
    return {
      log: log, days: days.filter(function (d) { return filled(log[d]) > 0; }),
      total: total, level: lvl, nextAt: next, toNext: next == null ? 0 : next - total,
      streak: cur, best: best, todayPts: todayPts, todayCount: filled(log[today])
    };
  }
  function ar(n) { return String(n); }
  function dayWord(n) { return n === 1 ? "يوم واحد" : (n === 2 ? "يومين" : ar(n) + " أيام"); }
  function subjWord(n) { return n === 1 ? "مادة واحدة" : (n === 2 ? "مادتين" : ar(n) + " مواد"); }
  function motivation(s) {
    if (!s.todayCount) {
      if (s.streak >= 2) return "سلسلة " + ar(s.streak) + " أيام لسه مكسورة. سطر واحد النهارده يرجّعها.";
      return "لسه مفيش حاجة مسجلة النهارده. سطر واحد في أي مادة يكفي عشان اليوم يتحسب.";
    }
    if (s.todayCount >= 5) return "يوم كامل — " + ar(s.todayCount) + " مواد. ده اليوم اللي بتفرق فيه.";
    if (s.todayCount >= 3) return "يوم شغل حقيقي: " + ar(s.todayCount) + " مواد في يوم واحد. كمّل كده.";
    if (s.todayCount === 2) return "مادتين النهارده أحسن من ولا حاجة. زوّد واحدة لو لسه فيك حيل.";
    return "بداية كويسة. مادة واحدة النهارده، وبكرة مادتين.";
  }
  function cardHTML(s) {
    var name = LV_NAME[s.level] || LV_NAME[0];
    var nextName = LV_NAME[s.level + 1] || "";
    var base = LV[s.level], top = (s.nextAt == null) ? base : s.nextAt;
    var pct = (s.nextAt == null) ? 100 : Math.max(3, Math.min(100, Math.round(((s.total - base) / (top - base)) * 100)));
    var h = '<div class="lvl-top"><div class="lvl-badge"><span class="lvl-num">' + ar(s.level + 1) + '</span></div>' +
      '<div><p class="lvl-k">قياس المستوى</p><h3 class="lvl-name">' + name + '</h3></div>' +
      '<div class="lvl-pts"><b>' + ar(s.total) + '</b><span>نقطة</span></div></div>' +
      '<div class="lvl-bar"><span style="width:' + pct + '%"></span></div>';
    if (s.nextAt == null) h += '<p class="lvl-next">وصلت لآخر مستوى. اللي بعده بقى مثبت على الورق.</p>';
    else h += '<p class="lvl-next">فاضل <b>' + ar(s.toNext) + ' نقطة</b> توصل لمستوى «' + nextName + '».</p>';
    var dcount = s.days.length;
    var dcountTxt = dcount === 0 ? "لسه مفيش أيام مسجّلة"
      : (dcount === 1 ? "<b>يوم واحد</b> مسجّل" : (dcount === 2 ? "<b>يومين</b> مسجّلين" : "<b>" + ar(dcount) + " أيام</b> مسجّلة"));
    h += '<div class="lvl-stats"><span>سلسلة: <b>' + dayWord(s.streak) + '</b></span><span>' + dcountTxt + '</span>' +
      '<span>متوسط <b>' + ar(dcount ? Math.round(s.total / dcount) : 0) + '</b> نقطة في اليوم</span></div>' +
      '<p class="lvl-mot">' + motivation(s) + '</p>';
    return h;
  }
  function mountCard(el) {
    if (!el) return;
    el.className = "lvl";
    el.setAttribute("aria-label", "قياس المستوى");
    el.innerHTML = cardHTML(compute());
  }
  var MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  function dayKeyOf(dayEl) {
    var head = dayEl.querySelector(".dp-head");
    if (!head) return null;
    var txt = String(head.textContent || "").replace(/[\u0660-\u0669]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x0660 + 48); });
    var dm = txt.match(/(\d{1,2})\s*\/\s*(\d{1,2})/);
    var d, mo;
    if (dm) { d = parseInt(dm[1], 10); mo = parseInt(dm[2], 10); }
    else {
      var m = txt.match(/(\d{1,2})\s+([\u0600-\u06FF]+)/);
      if (!m) return null;
      d = parseInt(m[1], 10);
      var idx = MONTHS.indexOf(m[2].trim());
      if (idx < 0) return null;
      mo = idx + 1;
    }
    if (!d || !mo || d > 31 || mo > 12) return null;
    var now = new Date(), best = null;
    [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].forEach(function (y) {
      var t = new Date(y, mo - 1, d).getTime();
      if (best === null || Math.abs(t - now.getTime()) < Math.abs(best - now.getTime())) best = t;
    });
    var dt = new Date(best);
    return dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2);
  }
  function subjectsOf(dayEl) {
    var out = [], seen = {};
    Array.prototype.forEach.call(dayEl.querySelectorAll(".dp-row"), function (r) {
      var k = r.getAttribute("data-subj") || "";
      var nm = r.querySelector(".dp-sub");
      var name = nm ? (nm.textContent || "").trim() : "";
      if (!k || !name || seen[k]) return;
      seen[k] = 1;
      out.push({ k: k, name: name });
    });
    if (!out.length) out = pickedSubjects();
    return out;
  }
  function pickedSubjects() {
    var out = [], seen = {};
    Array.prototype.forEach.call(document.querySelectorAll("#plan-lessons .pl-group"), function (g) {
      var k = g.getAttribute("data-subj");
      var nm = g.querySelector(".pl-gname");
      var name = nm ? (nm.textContent || "").trim() : "";
      if (!k || !name || seen[k]) return;
      if (!g.querySelector("input[data-lesson]:checked")) return;
      seen[k] = 1;
      out.push({ k: k, name: name });
    });
    return out;
  }
  function enhance(dayEl) {
    if (!dayEl || dayEl.getAttribute("data-mklog")) return;
    var key = dayKeyOf(dayEl), subs = subjectsOf(dayEl);
    if (!key || !subs.length) return;
    dayEl.setAttribute("data-mklog", key);
    var log = read(), e = log[key] || {};
    var box = document.createElement("div");
    box.className = "log";
    box.setAttribute("data-log", key);
    renderDay(box, key, subs, e);
    dayEl.appendChild(box);
  }
  function renderDay(box, key, subs, e) {
    var saved = !!(e && e.__saved);
    var h = '<p class="log-h">خلصت إيه النهارده؟</p>';
    if (!saved) h += '<p class="log-sub-p">سطر واحد لكل مادة. اللي تسيبه فاضي مش بيتحسب.</p>';
    h += '<div class="log-cells">';
    subs.forEach(function (s) {
      var v = (e && e[s.k]) || "";
      var safe = String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      h += '<div class="log-cell' + (v ? " is-done" : "") + '"><span class="log-sub">' + s.name + '</span>' +
        (saved
          ? '<span class="log-val" data-s="' + s.k + '">' + safe + '</span>'
          : '<input type="text" maxlength="70" data-s="' + s.k + '" placeholder="مثال: الدرس 5 + أسئلة 1–10" value="' + safe + '">') +
        '</div>';
    });
    h += '</div>';
    if (saved) {
      var n = Math.min(filled(e), MAX_SUBJ);
      h += '<div class="log-done">تم التسجيل · ' + subjWord(n) +
        '<span class="pts">+' + ar(n * PER_SUBJ + (e.__same ? SAME_DAY : 0) + streakBonus(key)) + ' نقطة</span></div>' +
        '<div class="log-foot"><span class="log-hint">محفوظ على جهازك — مفيش سيرفر ومفيش حساب.</span>' +
        '<button class="btn ghost log-edit" type="button" data-edit="' + key + '">عدّل التسجيل</button></div>';
    } else {
      h += '<div class="log-foot"><span class="log-hint"><b>+' + ar(PER_SUBJ) + ' نقطة</b> لكل مادة تكتبها · <b>+' + ar(SAME_DAY) + '</b> لو سجّلت نفس اليوم</span>' +
        '<button class="btn log-save" type="button" data-save="' + key + '">سجّل اليوم</button></div>';
    }
    box.innerHTML = h;
  }
  function streakBonus(key) {
    var s = compute(), log = s.log, days = Object.keys(log).sort(), run = 0, prev = null;
    for (var i = 0; i < days.length; i++) {
      var d = days[i];
      if (!filled(log[d])) continue;
      if (prev && dayDiff(prev, d) === 1) run++; else run = 1;
      if (d === key) return Math.min((run - 1) * STREAK, STREAK_CAP);
      prev = d;
    }
    return 0;
  }
  function saveDay(box, key, editing) {
    var log = read(), e = log[key] || {}, any = false;
    Array.prototype.forEach.call(box.querySelectorAll("input[data-s]"), function (inp) {
      var v = (inp.value || "").trim();
      if (v) { e[inp.getAttribute("data-s")] = v; any = true; } else { delete e[inp.getAttribute("data-s")]; }
    });
    if (!any) { box.querySelector(".log-h").textContent = "اكتب حاجة في مادة واحدة على الأقل."; return; }
    e.__saved = 1;
    if (key === iso(new Date())) e.__same = 1;
    log[key] = e;
    write(log);
    renderDay(box, key, subjectsOf(box.parentNode), e);
    refresh();
  }
  function refresh() {
    var el = document.getElementById("mk-level");
    if (el) mountCard(el);
  }
  function enhanceAll() {
    Array.prototype.forEach.call(document.querySelectorAll("#plan-days .dp-day:not(.dp-rest)"), enhance);
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var save = t.closest("[data-save]"), edit = t.closest("[data-edit]");
    if (save) {
      var box = save.closest(".log");
      if (box) saveDay(box, box.getAttribute("data-log"));
      return;
    }
    if (edit) {
      var box2 = edit.closest(".log"), key = box2 && box2.getAttribute("data-log");
      if (!box2 || !key) return;
      var log = read(), e = log[key] || {};
      e.__saved = 0;
      log[key] = e; write(log);
      renderDay(box2, key, subjectsOf(box2.parentNode), e);
      refresh();
    }
  });
  function boot() {
    var days = document.getElementById("plan-days");
    if (days && !days.getAttribute("data-mkob")) {
      days.setAttribute("data-mkob", "1");
      new MutationObserver(function () { enhanceAll(); }).observe(days, { childList: true });
      enhanceAll();
    }
    refresh();
  }
  window.MKLevel = { mount: mountCard, refresh: refresh, compute: compute, boot: boot };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;
/* ==== mkscroll.js ==== */
/* mkscroll.js — المشهد بأربع خطوات + المخ والنص المتلوّن
   الحركة بتبدأ لوحدها لما السكشن يدخل الشاشة. مفيش sticky، مفيش ربط بالسكرول،
   ومفيش أي حاجة بتوقف السكرول أو بتخطفه. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* لما يدخل الشاشة: نشغّل مرة واحدة. لو مفيش IntersectionObserver نشغّل على طول. */
  function once(el, ratio, run) {
    if (!('IntersectionObserver' in window)) { run(); return; }
    var io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) {
        if (es[i].isIntersecting) { io.disconnect(); run(); return; }
      }
    }, { threshold: ratio });
    io.observe(el);
  }

  /* ---------- المشهد المثبت سابقًا: أربع خطوات بتظهر لوحدها ---------- */
  (function () {
    var scene = document.getElementById('mkscene');
    if (!scene) return;
    var steps = scene.querySelectorAll('.mkstep');
    var dots = scene.querySelectorAll('.mkdots i');
    var fill = scene.querySelector('.mkrail-fill');
    var N = steps.length || 4;
    var DUR = 2600, t0 = 0, raf = 0, done = false;

    function paint(p) {
      p = clamp(p, 0, 1);
      var idx = Math.min(N - 1, Math.floor(p * N));
      if (fill) fill.style.height = (p * 100).toFixed(2) + '%';
      scene.setAttribute('data-a', String(idx));
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i <= idx);
    }

    function run() {
      if (done) return;
      done = true;
      if (reduce) { paint(1); return; }
      scene.classList.add('is-anim');   /* الشكل المخفي يتفعّل قبل التشغيل بس */
      paint(0);
      function frame(ts) {
        if (!t0) t0 = ts;
        var k = clamp((ts - t0) / DUR, 0, 1);
        paint(1 - Math.pow(1 - k, 2));
        if (k < 1) raf = requestAnimationFrame(frame);
        else { raf = 0; paint(1); }
      }
      raf = requestAnimationFrame(frame);
    }

    once(scene, 0.3, run);
  })();

  /* ---------- المخ والنص المتلوّن: الرسمة تتكمّل والكلام يتلوّن لوحده ---------- */
  (function () {
    var scene = document.getElementById('brscene');
    if (!scene) return;
    var words = scene.querySelectorAll('.brtext span');
    var outlines = scene.querySelectorAll('.br-outline');
    var ins = scene.querySelectorAll('.br-in');
    var node = scene.querySelector('.br-node');
    var n = words.length;
    var LEN = outlines.length && outlines[0].getTotalLength ? outlines[0].getTotalLength() : 760;
    var DUR = 3000, t0 = 0, raf = 0, done = false, lastN = -1;

    for (var q = 0; q < outlines.length; q++) outlines[q].style.strokeDasharray = LEN;
    for (var k = 0; k < ins.length; k++) {
      var L = ins[k].getTotalLength ? ins[k].getTotalLength() : 120;
      ins[k].style.strokeDasharray = L;   /* الـdashoffset بيتظبط وقت التشغيل بس */
    }

    function paint(p) {
      p = clamp(p, 0, 1);
      var op = Math.min(1, 0.18 + p * 1.7);
      for (var q2 = 0; q2 < outlines.length; q2++) outlines[q2].style.strokeDashoffset = (LEN * (1 - op)).toFixed(1);
      for (var k2 = 0; k2 < ins.length; k2++) {
        var lp = clamp((p - 0.1 - k2 * 0.07) * 3, 0, 1);
        ins[k2].style.strokeDashoffset = (ins[k2].getTotalLength() * (1 - lp)).toFixed(1);
      }
      if (node) node.style.opacity = p > 0.35 ? '1' : '0';
      var shown = Math.round(p * n);
      if (shown !== lastN) {
        lastN = shown;
        for (var i = 0; i < n; i++) {
          words[i].classList.toggle('on', i < shown);
          words[i].classList.toggle('late', i >= Math.floor(n * 0.6));
        }
      }
    }

    function run() {
      if (done) return;
      done = true;
      if (reduce) { paint(1); return; }
      scene.classList.add('is-anim');   /* الشكل المخفي يتفعّل قبل التشغيل بس */
      paint(0);
      function frame(ts) {
        if (!t0) t0 = ts;
        var kk = clamp((ts - t0) / DUR, 0, 1);
        paint(1 - Math.pow(1 - kk, 2));
        if (kk < 1) raf = requestAnimationFrame(frame);
        else { raf = 0; paint(1); }
      }
      raf = requestAnimationFrame(frame);
    }

    once(scene, 0.25, run);
  })();
})();
;
/* ==== js/inl-index-2.js ==== */
/* شاشة الاسم + لينك الدعوة: كود مستقل عشان يشتغل حتى لو حصل خطأ في سكربت الصفحة */
(function () {
  var NAME_KEY = "merakmeen-name", REF_KEY = "merakmeen-ref", FROM_KEY = "merakmeen-ref-from", CODE_KEY = "merakmeen-code";
  function byId(id) { return document.getElementById(id); }
  function cookieGet(k) {
    try {
      var m = document.cookie.match(new RegExp("(?:^|; )" + k + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (e) { return ""; }
  }
  function cookieSet(k, v, days) {
    try {
      var d = new Date(); d.setTime(d.getTime() + (days || 365) * 864e5);
      document.cookie = k + "=" + encodeURIComponent(v) + "; expires=" + d.toUTCString() + "; path=/; SameSite=Lax";
    } catch (e) {}
  }
  function get(k) {
    var v = "";
    try { v = localStorage.getItem(k) || ""; } catch (e) { v = ""; }
    if (!v) v = cookieGet(k);
    return v;
  }
  function put(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { window.__mkStoreFail = true; }
    cookieSet(k, v, 365);
  }
  function storageOk() {
    try { localStorage.setItem("__mk_probe", "1"); localStorage.removeItem("__mk_probe"); return true; } catch (e) { return false; }
  }
  function trim(v) { return String(v == null ? "" : v).replace(/^\s+|\s+$/g, ""); }
  function makeCode() {
    var a = "abcdefghjkmnpqrstuvwxyz23456789", out = "";
    for (var i = 0; i < 5; i++) out += a.charAt(Math.floor(Math.random() * a.length));
    return out;
  }
  function parseRef(v) {
    v = trim(v);
    if (!v) return null;
    var code = null, from = null;
    var m = v.match(/[?&]ref=([A-Za-z0-9_-]{3,24})/);
    if (m) code = m[1];
    else if (/^[A-Za-z0-9_-]{3,24}$/.test(v)) code = v;
    var f = v.match(/[?&]from=([^&]+)/);
    if (f) { try { from = decodeURIComponent(f[1].replace(/\+/g, " ")); } catch (e) { from = null; } }
    if (!code) return null;
    return { code: code, from: from };
  }
  function reveal() { var r = byId("welcome-rest"); if (r) r.hidden = false; }
  function paintName() {
    var n = trim(get(NAME_KEY));
    var w = byId("welcome-name"), hd = byId("head-name");
    if (w) { if (n) { w.textContent = "يلا نكمّل."; w.hidden = false; } else { w.hidden = true; } }
    if (hd) { if (n) { hd.textContent = "أهلاً يا " + n; hd.hidden = false; } else { hd.hidden = true; } }
    var inp = byId("name-input");
    if (inp && n && !inp.value) inp.value = n;
    if (n) {
      var form = byId("name-form");
      if (form) form.hidden = true;
      reveal();
    }
  }
  function myLink() {
    var n = trim(get(NAME_KEY));
    if (!n) return "";
    var code = get(CODE_KEY);
    if (!code) { code = makeCode(); put(CODE_KEY, code); }
    return location.origin + location.pathname + "?ref=" + code + "&from=" + encodeURIComponent(n);
  }
  function paintInvite() {
    var box = byId("invite-box"), field = byId("invite-link");
    if (!box || !field) return;
    var n = trim(get(NAME_KEY));
    if (n) { field.value = myLink(); box.hidden = false; } else { box.hidden = true; }
  }
  function paintArrived() {
    var el = byId("invite-arrived");
    if (!el) return;
    var code = get(REF_KEY);
    if (!code) { el.hidden = true; return; }
    var from = get(FROM_KEY);
    el.textContent = from ? ("وصلت من دعوة " + from + " — أهلاً بيك. الكود: " + code)
                          : ("وصلت من دعوة بكود " + code + " — أهلاً بيك.");
    el.hidden = false;
  }
  function saveName(showHint) {
    var inp = byId("name-input");
    var v = trim(inp && inp.value).slice(0, 24);
    var hint = byId("name-hint");
    if (!v) {
      if (showHint && hint) { hint.textContent = "اكتب اسمك الأول، أو دوس تخطّي."; hint.hidden = false; }
      return false;
    }
    put(NAME_KEY, v);
    if (hint) hint.hidden = true;
    paintName();
    paintInvite();
    var btn = document.querySelector(".name-save");
    if (btn) { btn.textContent = "تم"; setTimeout(function () { btn.textContent = "يلا نبدأ"; }, 1800); }
    return true;
  }
  window.MKSaveName = function () { return saveName(true); };

  /* لو المتصفح مش بيحفظ (تصفح خاص مثلًا) نقولها بهدوء بدل ما نفضل نسأل الاسم */
  (function storageNote() {
    if (storageOk()) return;
    var hint = byId("name-hint");
    if (hint) {
      hint.textContent = "المتصفح ده مش بيسمح بحفظ بياناتك (يمكن انت في تصفح خاص). اسمك ومسارك هيتمسحوا لما تقفل الصفحة، وهتتسأل تاني لما تفتحها في وضع عادي.";
      hint.hidden = false;
    }
    window.MK_NO_STORAGE = true;
  })();

  var fromUrl = parseRef(location.search);
  if (fromUrl) { put(REF_KEY, fromUrl.code); put(FROM_KEY, fromUrl.from || ""); }

  var btn = document.querySelector(".name-save");
  if (btn) {
    btn.onclick = function (e) { if (e && e.preventDefault) e.preventDefault(); saveName(true); };
    btn.addEventListener("touchend", function (e) { e.preventDefault(); saveName(true); }, false);
  }
  var form = byId("name-form");
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); saveName(true); });
  var inp = byId("name-input");
  if (inp) {
    inp.addEventListener("blur", function () { saveName(false); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); saveName(true); } });
    inp.addEventListener("change", paintInvite);
  }
  var skip = byId("name-skip");
  if (skip) {
    var doSkip = function (e) { if (e && e.preventDefault) e.preventDefault(); if (form) form.hidden = true; reveal(); };
    skip.onclick = doSkip;
    skip.addEventListener("touchend", function (e) { e.preventDefault(); doSkip(); }, false);
  }
  var copy = byId("invite-copy");
  if (copy) {
    copy.onclick = function () {
      var field = byId("invite-link");
      if (!field || !field.value) return;
      var done = function () { copy.textContent = "اتنسخ"; setTimeout(function () { copy.textContent = "انسخ اللينك"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(field.value).then(done, function () { field.select(); document.execCommand("copy"); done(); });
      } else { field.select(); document.execCommand("copy"); done(); }
    };
  }
  paintName();
  paintInvite();
  paintArrived();
})();
;
/* ==== js/inl-index-3.js ==== */
/* مخطّط لمّ المتراكم: كل الحساب على جهاز الطالب، مفيش أي إرسال */
(function () {
  var SUBJ = {
    ar:   { name: "عربي",     mins: 40 },
    hist: { name: "تاريخ",    mins: 35 },
    en:   { name: "إنجليزي",  mins: 30 },
    phy:  { name: "فيزياء",   mins: 45 },
    math: { name: "رياضيات",  mins: 50 },
    prog: { name: "برمجة",    mins: 40 },
    psych:{ name: "علم نفس",  mins: 35 },
    acc:  { name: "محاسبة",   mins: 40 },
    chem: { name: "كيمياء", mins: 45 },
    fin:  { name: "ثقافة مالية", mins: 30 },
    mgmt: { name: "إدارة أعمال", mins: 40 },
    it2:  { name: "إيطالي", mins: 35 },
    de2:  { name: "ألماني", mins: 35 },
    fr2:  { name: "فرنساوي", mins: 35 }
  };
  var ELECTIVES = {
    med:  [{ k: "phy", n: "فيزياء" }, { k: "math", n: "رياضيات" }],
    eng:  [{ k: "chem", n: "كيمياء" }, { k: "prog", n: "برمجة وذكاء اصطناعي" }],
    arts: [{ k: "psych", n: "علم نفس" }, { k: "it2", n: "إيطالي" }, { k: "de2", n: "ألماني" }, { k: "fr2", n: "فرنساوي" }],
    biz:  [{ k: "acc", n: "محاسبة" }, { k: "mgmt", n: "إدارة أعمال" }]
  };
  var REVIEW = 1.25;      /* ٢٥٪ زيادة وقت للمراجعة المتباعدة */
  var REVIEW_SHARE = 0.2; /* ٢٠٪ من وقت الأسبوع للمراجعة */
  var KEY = "merakmeen-planner";

  function byId(id) { return document.getElementById(id); }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function fmt(mins) {
    var h = Math.floor(mins / 60), m = Math.round(mins % 60);
    if (h && m) return arNum(h) + " س " + arNum(m) + " د";
    if (h) return arNum(h) + " ساعة";
    return arNum(m) + " دقيقة";
  }
  function weeksWord(n) { return n === 1 ? "أسبوع" : (n === 2 ? "أسبوعين" : (n <= 10 ? "أسابيع" : "أسبوع")); }
  function lessonsWord(n) { return n === 1 ? "درس" : (n === 2 ? "درسين" : (n <= 10 ? "دروس" : "درس")); }
  function hoursWord(n) { return n === 1 ? "ساعة" : (n === 2 ? "ساعتين" : (n <= 10 ? "ساعات" : "ساعة")); }
  function track() { return byId("pl-track").value; }
  function elective() { return byId("pl-elective").value; }

  function fillElectives() {
    var sel = byId("pl-elective"), list = ELECTIVES[track()] || [];
    sel.innerHTML = "";
    for (var i = 0; i < list.length; i++) {
      var o = document.createElement("option");
      o.value = list[i].k; o.textContent = list[i].n;
      sel.appendChild(o);
    }
  }
  function subjectKeys() { return ["ar", "hist", "en", "fin", elective()]; }

  /* لما المسار يتغيّر، جدولي يعيد بناء مواده على طول */
  document.addEventListener("mk:choice", function () {
    try { fillSubjects(); } catch (e) {}
  });

  function fillSubjects() {
    var box = byId("pl-subjects");
    box.innerHTML = "";
    var keys = subjectKeys();
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var lab = document.createElement("label");
      lab.className = "pf pf-num";
      var sp = document.createElement("span");
      sp.textContent = SUBJ[k].name;
      var inp = document.createElement("input");
      inp.type = "number"; inp.min = "0"; inp.max = "60"; inp.step = "1";
      inp.value = "0"; inp.id = "pl-n-" + k; inp.setAttribute("inputmode", "numeric");
      lab.appendChild(sp); lab.appendChild(inp);
      box.appendChild(lab);
    }
  }

  function readState() {
    var st = { track: track(), elective: elective(), hours: parseFloat(byId("pl-hours").value) || 0,
               days: parseInt(byId("pl-days").value, 10) || 0,
               weeksLeft: parseInt(byId("pl-weeks-left").value, 10) || 0, counts: {} };
    var keys = subjectKeys();
    for (var i = 0; i < keys.length; i++) {
      st.counts[keys[i]] = Math.max(0, parseInt(byId("pl-n-" + keys[i]).value, 10) || 0);
    }
    return st;
  }


  /* ---------- جدول يوم بيوم ---------- */
  var DAYS_AR = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
  var EDIT_KEY = "merakmeen-plan-edit";
  var LAST = null;

  function edits() { try { return JSON.parse(localStorage.getItem(EDIT_KEY) || "{}"); } catch (e) { return {}; } }
  function saveEdits(o) { try { localStorage.setItem(EDIT_KEY, JSON.stringify(o)); } catch (e) {} }
  function round5(n) { return Math.max(15, Math.round(n / 5) * 5); }

  function lessonTitles() {
    var C = window.MK_CONTENT || {};
    var out = {};
    (C.subjects || []).forEach(function (sub) {
      out[sub.key] = (sub.lessons || []).map(function (l) { return l.title; });
    });
    return out;
  }

  var MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  /* يوم البداية الحقيقي: النهارده، أو بكرة لو اليوم خلص (بعد ٩ بالليل) */
  function planStart() {
    var now = new Date();
    var st0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (now.getHours() >= 21) st0.setDate(st0.getDate() + 1);
    return st0;
  }
  function dayMeta(offset) {
    var s0 = planStart();
    var dt = new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + offset);
    return { dow: DAYS_AR[(dt.getDay() + 1) % 7], date: arNum(dt.getDate()) + " " + MONTHS_AR[dt.getMonth()] };
  }

  function makeDays(st) {
    var keys = subjectKeys().filter(function (k) { return (st.counts[k] || 0) > 0 && SUBJ[k]; });
    var perDay = Math.round(st.hours * 60);
    var studyDays = Math.min(7, Math.max(1, st.days || 6));
    var nDays = 14;
    /* أيام الراحة: الجمعة والسبت (أجازة مصر) في كل أسبوع، بعدد ٧ ناقص أيام المذاكرة */
    var restOff = {};
    (function () {
      var need = 7 - studyDays;
      if (need <= 0) return;
      for (var wk = 0; wk < Math.ceil(nDays / 7); wk++) {
        var base = wk * 7, picks = [];
        for (var o = 0; o < 7; o++) {
          if (dayMeta(base + o).dow === "الجمعة") picks.push(o);
        }
        for (var o2 = 0; o2 < 7; o2++) {
          if (dayMeta(base + o2).dow === "السبت" && picks.indexOf(o2) < 0) picks.push(o2);
        }
        for (var o3 = 6; o3 >= 0 && picks.length < need; o3--) { if (picks.indexOf(o3) < 0) picks.push(o3); }
        picks.slice(0, need).forEach(function (o4) { restOff[base + o4] = true; });
      }
      /* اليوم الأول لازم يبقى شغل، لو طلع أجازة ننقل الراحة ليوم تاني في نفس الأسبوع */
      if (restOff[0]) {
        delete restOff[0];
        for (var o5 = 6; o5 >= 1; o5--) { if (!restOff[o5]) { restOff[o5] = true; break; } }
      }
    })();
    if (!keys.length || perDay < 15) return null;

    keys.sort(function (a, b) {
      function w(k) { return k === st.elective ? 0 : (k === "ar" ? 1 : 2); }
      return w(a) - w(b);
    });

    var pointer = {}, days = [];
    keys.forEach(function (k) { pointer[k] = 0; });

    for (var d = 0; d < nDays; d++) {
      var meta = dayMeta(d);
      if (restOff[d]) {
        days.push({ dow: meta.dow, date: meta.date, rest: true, blocks: [], total: 0 });
        continue;
      }
      var active = keys.filter(function (k) { return pointer[k] < st.counts[k]; });
      if (!active.length) { keys.forEach(function (k) { pointer[k] = 0; }); active = keys.slice(); }

      /* ترتيب متغيّر كل يوم: اللي وراه أكتر دروس ياخد الأولوية، وبعدها بنلف */
      active.sort(function (a, b) { return (st.counts[b] - pointer[b]) - (st.counts[a] - pointer[a]); });
      var rot = d % active.length;
      active = active.slice(rot).concat(active.slice(0, rot));

      /* عدد المواد في اليوم: حوالي ٤٥ دقيقة لكل مادة، ومش أقل من ٢ لو اليوم ساعة أو أكتر */
      var slots = Math.max(1, Math.min(active.length, Math.round(perDay / 45)));
      if (perDay >= 60 && slots < 2 && active.length >= 2) slots = 2;
      var chosen = active.slice(0, slots);

      /* توزيع الدقايق: نصيب نسبي لعدد الدروس الباقية، بحد أدنى ٢٠ وأقصى ٥٠٪ من اليوم */
      var units = Math.floor(perDay / 5);
      var alloc = {}, rem = {};
      chosen.forEach(function (k) { alloc[k] = 0; rem[k] = st.counts[k] - pointer[k]; });
      var capUnits = Math.max(4, Math.floor(units * 0.4));
      var guard = 0;
      while (units > 0 && guard++ < 400) {
        var best = null, bestScore = -1;
        chosen.forEach(function (k) {
          if (alloc[k] / 5 >= capUnits) return;
          var sc = rem[k];
          if (sc > bestScore) { bestScore = sc; best = k; }
        });
        if (!best) break;
        alloc[best] += 5; units--;
      }
      if (units > 0) { /* لو الكل وصل الحد، الزيادة تتوزع بالتساوي */
        var i2 = 0;
        while (units > 0) { alloc[chosen[i2 % chosen.length]] += 5; units--; i2++; }
      }

      /* ضبط أخير: حد أدنى ٢٠ دقيقة للمادة، والمجموع لازم يساوي وقت اليوم بالظبط */
      chosen.forEach(function (k) { if (alloc[k] < 20) alloc[k] = 20; });
      var sum = 0;
      chosen.forEach(function (k) { sum += alloc[k]; });
      var guard2 = 0;
      while (sum > perDay && guard2++ < 200) {
        var big = chosen.slice().sort(function (a, b) { return alloc[b] - alloc[a]; })[0];
        if (alloc[big] <= 20) break;
        alloc[big] -= 5; sum -= 5;
      }
      while (sum < perDay) {
        var small = chosen.slice().sort(function (a, b) { return alloc[a] - alloc[b]; })[0];
        alloc[small] += 5; sum += 5;
      }

      var blocks = [];
      chosen.forEach(function (k) {
        var mins = alloc[k];
        var left = st.counts[k] - pointer[k];
        var take = Math.max(1, Math.min(left, Math.round(mins / SUBJ[k].mins)));
        blocks.push({ k: k, mins: mins, from: pointer[k], n: take });
        pointer[k] += take;
      });
      blocks.sort(function (a, b) { return b.mins - a.mins; });
      days.push({ dow: meta.dow, date: meta.date, blocks: blocks, total: perDay });
    }
    return days;
  }

  function renderDays(st) {
    var box = byId("pl-days-out"), wrap = byId("pl-dayplan");
    if (!box || !wrap) return;
    var days = makeDays(st);
    LAST = days;
    if (!days) {
      wrap.hidden = true; return;
    }
    var titles = lessonTitles();
    if (!window.MK_CONTENT && !window.__lqContentLoading) {
      window.__lqContentLoading = true;
      if (window.MKNeedContent) {
        window.MKNeedContent(function () { try { renderDays(readState()); } catch (e) {} });
      } else {
        var sc = document.createElement("script");
        sc.src = "content-idx.js?v=" + (window.BUILD || Date.now());
        sc.onload = function () { try { renderDays(readState()); } catch (e) {} };
        document.body.appendChild(sc);
      }
    }
    var ed = edits();
    var h = "";
    days.forEach(function (day, di) {
      var e = ed[di] || {};
      if (day.rest) {
        h += '<div class="dp-day dp-rest"><p class="dp-head"><span class="dp-num">يوم ' + arNum(di + 1) + "</span> · " + day.dow + " " + day.date +
             '<span class="dp-total">راحة</span></p>' +
             '<p class="dp-restnote">يوم راحة، أو تعويض يوم ضاع. لو عايز تشتغل فيه، زوّد «أيام المذاكرة في الأسبوع» فوق.</p></div>';
        return;
      }
      h += '<div class="dp-day"><p class="dp-head"><span class="dp-num">يوم ' + arNum(di + 1) + "</span> · " + day.dow + " " + day.date +
           '<span class="dp-total">' + fmt(day.total) + "</span>" +
           '<button type="button" class="dp-edit" data-dp-edit="' + di + '">' + (e.open ? "تمام" : "عدّل") + "</button></p>";
      day.blocks.forEach(function (b, bi) {
        var mins = (e.mins && e.mins[b.k] != null) ? e.mins[b.k] : b.mins;
        var t = (titles[b.k] || [])[b.from];
        var lessonLabel = "درس " + arNum(b.from + 1) + (t ? ": " + t : "");
        if (e.open) {
          h += '<div class="dp-row" data-subj="' + b.k + '"><span class="dp-sub">' + SUBJ[b.k].name + "</span>" +
               '<input class="dp-in" type="number" min="0" max="240" step="5" value="' + mins + '" data-dp-in="' + di + ':' + b.k + '" inputmode="numeric">' +
               '<span class="dp-unit">دقيقة</span></div>';
        } else {
          h += '<div class="dp-row" data-subj="' + b.k + '"><span class="dp-sub">' + SUBJ[b.k].name + '</span><span class="dp-min">' + fmt(mins) + "</span>" +
               '<span class="dp-lesson">' + lessonLabel + "</span></div>";
        }
      });
      h += "</div>";
    });
    box.innerHTML = h;
    wrap.hidden = false;
  }

  (function bindDayPlan() {
    var wrap = byId("pl-dayplan");
    if (!wrap) return;
    wrap.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-dp-edit]");
      if (!b) return;
      var di = parseInt(b.getAttribute("data-dp-edit"), 10);
      var ed = edits();
      ed[di] = ed[di] || {};
      ed[di].open = !ed[di].open;
      if (ed[di].open) { ed[di].mins = ed[di].mins || {}; }
      saveEdits(ed);
      renderDays(readState());
    });
    wrap.addEventListener("change", function (ev) {
      var inp = ev.target.closest("[data-dp-in]");
      if (!inp) return;
      var parts = inp.getAttribute("data-dp-in").split(":");
      var di = parseInt(parts[0], 10), k = parts[1];
      var v = Math.max(0, Math.min(240, parseInt(inp.value, 10) || 0));
      var ed = edits();
      ed[di] = ed[di] || { mins: {} };
      ed[di].mins = ed[di].mins || {};
      ed[di].mins[k] = v;
      saveEdits(ed);
    });
  })();

  function build() {
    var st = readState();
    var out = byId("pl-out");
    var keys = subjectKeys();
    var totalMins = 0, totalLessons = 0, i, j;
    for (i = 0; i < keys.length; i++) {
      var k = keys[i];
      totalMins += st.counts[k] * SUBJ[k].mins * REVIEW;
      totalLessons += st.counts[k];
    }
    var availWeek = st.hours * 60 * st.days;

    if (!st.hours || !st.days) {
      out.innerHTML = '<p class="plan-warn">اكتب الساعات الفاضية عندك في اليوم وكام يوم بتذاكر، عشان الحساب يبقى حقيقي.</p>';
      out.hidden = false; return;
    }
    if (totalLessons === 0) {
      out.innerHTML = '<p class="plan-ok">مفيش متأخرات مسجّلة. لو دي أول مرة، ابدأ بدرس واحد من المادة اللي المدرسة فيها دلوقتي.</p>';
      out.hidden = false; return;
    }

    renderDays(st);
    var weeks = Math.ceil(totalMins / availWeek);
    var need4 = totalMins / (4 * st.days * 60);

    /* الأولوية: التخصصية وعربي في الصف الثقيل، وتاريخ وإنجليزي جرعة صغيرة كل أسبوع */
    function mkQueue(keys) {
      var q = [];
      for (var a = 0; a < keys.length; a++) {
        var kk = keys[a];
        if (!SUBJ[kk]) continue;
        for (var b = 0; b < st.counts[kk]; b++) q.push({ k: kk, mins: SUBJ[kk].mins * REVIEW });
      }
      return q;
    }
    var heavy = mkQueue([st.elective, "ar"]);
    var light = [];
    var maxLight = Math.max(st.counts.hist || 0, st.counts.en || 0);
    for (var t = 0; t < maxLight; t++) {
      if (t < (st.counts.hist || 0)) light.push({ k: "hist", mins: SUBJ.hist.mins * REVIEW });
      if (t < (st.counts.en || 0)) light.push({ k: "en", mins: SUBJ.en.mins * REVIEW });
    }

    var cap = availWeek * (1 - REVIEW_SHARE);
    var rows = [], hi = 0, li = 0;
    while (hi < heavy.length || li < light.length) {
      var row = { n: rows.length + 1, per: {}, mins: 0 };
      if (li < light.length && row.mins + light[li].mins <= cap) {
        var l1 = light[li++];
        row.per[l1.k] = (row.per[l1.k] || 0) + 1;
        row.mins += l1.mins;
      }
      while (hi < heavy.length && row.mins + heavy[hi].mins <= cap) {
        var it = heavy[hi++];
        row.per[it.k] = (row.per[it.k] || 0) + 1;
        row.mins += it.mins;
      }
      while (hi >= heavy.length && li < light.length && row.mins + light[li].mins <= cap) {
        var l2 = light[li++];
        row.per[l2.k] = (row.per[l2.k] || 0) + 1;
        row.mins += l2.mins;
      }
      if (row.mins === 0) {
        var one = (hi < heavy.length) ? heavy[hi++] : light[li++];
        row.per[one.k] = (row.per[one.k] || 0) + 1;
        row.mins = one.mins;
      }
      rows.push(row);
    }

    weeks = rows.length; /* الأسابيع الحقيقية = عدد صفوف الجدول */
    var html = "";
    var left = st.weeksLeft;
    var fits = left > 0 && weeks <= left;
    var tone = fits ? (weeks <= Math.max(2, left / 2) ? "plan-ok" : "plan-mid") : "plan-warn";
    html += '<div class="plan-verdict ' + tone + '">';
    if (fits) {
      html += "<b>ينفع تلحق: محتاج " + arNum(weeks) + " " + weeksWord(weeks) + " وفاضل لك " + arNum(left) + " " + weeksWord(left) + ".</b> ";
      if (weeks <= Math.max(2, left / 2)) {
        html += "فيه مساحة كفاية، والمشكلة مش الوقت — المشكلة إنك تلتزم بالترتيب ده.";
      } else {
        html += "الهامش ضيّق، فأي أسبوع يضيع هتكون محتاج تعوّضه. ";
      }
    } else if (left > 0) {
      html += "<b>بصراحة: بالساعات دي مش هتلحق.</b> محتاج " + arNum(weeks) + " " + weeksWord(weeks) + "، وفاضل لك " + arNum(left) + " " + weeksWord(left) + " على الامتحان. ";
      html += "الوقت المطلوب " + fmt(totalMins) + "، والمتاح لك " + fmt(availWeek) + " في الأسبوع. ";
      html += "قدامك تلات اختيارات حقيقية: ";
      html += "١) تزوّد الساعات لـ " + arNum(Math.ceil((totalMins / (left * st.days * 60)) * 10) / 10) + " ساعة في اليوم عشان تلحق في " + arNum(left) + " " + weeksWord(left) + ". ";
      html += "٢) تقصر على المادة التخصصية والمادة اللي المدرسة فيها، وتقبل إن الباقي مؤجل. ";
      html += "٣) تنقص عدد الدروس اللي بتحاول تخلصها (تحت)، لأن نص المنهج متقفل أحسن من كل المنهج واقف. ";
      html += "الجدول اللي تحت معمول على أساس إنك تخلص الكل — لو مش هتلحق، عدّل الأرقام فوق وشوف الفرق.";
    } else {
      html += "<b>حدّد فاضل كام أسبوع على الامتحان</b> عشان أعرف أقولك تلحق ولا لأ. ";
      html += "محتاج " + arNum(weeks) + " " + weeksWord(weeks) + " بالساعات الحالية.";
    }
    html += "</div>";

    html += '<p class="plan-line">المتأخر: <b>' + arNum(totalLessons) + " " + lessonsWord(totalLessons) + "</b> = <b>" + fmt(totalMins) + "</b> شاملة المراجعة. المتاح لك: <b>" + fmt(availWeek) + "</b> في الأسبوع.";
    if (left > 0 && weeks > left) {
      html += " وعشان تلحق في " + arNum(left) + " " + weeksWord(left) + " محتاج <b>" + arNum(Math.ceil((totalMins / (left * st.days * 60)) * 10) / 10) + " ساعة</b> في اليوم.";
    } else if (left > 0) {
      html += " وفيه وقت زيادة تقدر تصرفه على المراجعة مش على دروس جديدة.";
    }
    html += "</p>";

    html += '<div class="table-wrap"><table class="week-table catchup-table"><thead><tr><th scope="col">الأسبوع</th>';
    for (i = 0; i < keys.length; i++) html += '<th scope="col">' + SUBJ[keys[i]].name + "</th>";
    html += '<th scope="col">وقت الشغل</th><th scope="col">المراجعة</th></tr></thead><tbody>';
    for (i = 0; i < rows.length; i++) {
      var r = rows[i];
      html += '<tr><td data-label="الأسبوع">' + arNum(r.n) + "</td>";
      for (j = 0; j < keys.length; j++) {
        var c = r.per[keys[j]] || 0;
        html += '<td data-label="' + SUBJ[keys[j]].name + '">' + (c ? arNum(c) + " " + lessonsWord(c) : "—") + "</td>";
      }
      html += '<td data-label="وقت الشغل">' + fmt(r.mins) + "</td>";
      html += '<td data-label="المراجعة">' + fmt(availWeek - r.mins > 0 ? availWeek - r.mins : 0) + "</td></tr>";
    }
    html += "</tbody></table></div>";

    html += '<p class="plan-note">الترتيب: المادة التخصصية وعربي في الصف الثقيل، ومعاهم درس واحد من تاريخ أو إنجليزي كل أسبوع عشان مايفلتوش. والمراجعة محجوزة ' + arNum(Math.round(REVIEW_SHARE * 100)) + "٪ من وقت الأسبوع، بتتوزع على ٣ أيام و١٠ أيام و٣ أسابيع. ";
    html += "لو الأسبوع طلع فيه وقت مراجعة كبير، معناها إنك مش متأخر أوي — استخدمه في تدريبات مش في قراءة تانية.</p>";
    html += '<p class="plan-note">الأرقام دي تقدير (كل درس من ' + arNum(30) + " لـ" + arNum(50) + " دقيقة حسب المادة، +٢٥٪ مراجعة). عدّلها على سرعتك، والجدول هيتغير معاك.</p>";

    out.innerHTML = html;
    out.hidden = false;
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }

  function restore() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (!raw) return;
    try {
      var st = JSON.parse(raw);
      if (st.track) byId("pl-track").value = st.track;
      fillElectives();
      if (st.elective) byId("pl-elective").value = st.elective;
      fillSubjects();
      if (st.hours) byId("pl-hours").value = st.hours;
      if (st.days) byId("pl-days").value = st.days;
      if (st.weeksLeft) byId("pl-weeks-left").value = st.weeksLeft;
      var keys = subjectKeys();
      for (var i = 0; i < keys.length; i++) {
        var el = byId("pl-n-" + keys[i]);
        if (el && st.counts && st.counts[keys[i]]) el.value = st.counts[keys[i]];
      }
    } catch (e) {}
  }

  var go = byId("pl-go");
  if (go) go.onclick = function (e) { if (e && e.preventDefault) e.preventDefault(); build(); };
  var tr = byId("pl-track");
  if (tr) tr.onchange = function () { fillElectives(); fillSubjects(); };
  fillElectives();
  fillSubjects();
  restore();
})();
;
/* ==== js/inl-index-4.js ==== */
/* مؤقت المذاكرة + مكافأة. الوقت على جهاز الطالب، ومفيش أي إرسال. */
(function () {
  var MODES = { 25: 25 * 60, 50: 50 * 60, 60: 60 * 60 };
  var SESS_KEY = "merakmeen-focus-sessions";
  var mode = 50, total = MODES[mode], endAt = 0, running = false, timer = null;

  function byId(id) { return document.getElementById(id); }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fmtLeft(sec) { return arNum(pad(Math.floor(sec / 60))) + ":" + arNum(pad(sec % 60)); }
  function getSessions() { try { return parseInt(localStorage.getItem(SESS_KEY), 10) || 0; } catch (e) { return 0; } }
  function setSessions(n) { try { localStorage.setItem(SESS_KEY, String(n)); } catch (e) {} }

  function paintSessions() {
    var el = byId("focus-sessions"), n = getSessions();
    if (!el) return;
    el.textContent = n ? ("خلصت " + arNum(n) + (n === 1 ? " جلسة" : " جلسات") + " تركيز كاملة على الجهاز ده.") : "لسه مفيش جلسة كاملة. أول واحدة النهاردة؟";
  }
  function paint(sec) {
    var clock = byId("focus-clock"), fill = byId("focus-bar-fill");
    if (clock) clock.textContent = fmtLeft(Math.max(0, sec));
    if (fill) fill.style.width = Math.max(0, Math.min(100, (1 - sec / total) * 100)) + "%";
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } running = false; var b = byId("focus-start"); if (b) b.textContent = "ابدأ"; }

  function reward() {
    var box = byId("reward"), slot = byId("reward-slot");
    if (!box || !slot) return;
    var M = window.MK_MOTIVATION || {};
    var trackKey = null;
    try { var ch = JSON.parse(localStorage.getItem("merakmeen-choice") || "null"); if (ch && ch.track) trackKey = ch.track; } catch (e) {}
    var card = (M.tracks && trackKey && M.tracks[trackKey]) ? M.tracks[trackKey] : null;

    var html = "";
    if (card && card.person) {
      html += '<div class="reward-card">';
      html += '<p class="reward-who">' + card.person + "</p>";
      if (card.role) html += '<p class="reward-role">' + card.role + "</p>";
      if (card.quote) html += '<blockquote class="reward-quote">«' + card.quote + "»</blockquote>";
      if (card.source) {
        html += '<p class="reward-src">المصدر: ' + card.source;
        if (card.url) html += ' — <a href="' + card.url + '?b=20261215T2320" target="_blank" rel="noopener">الرابط</a>';
        html += "</p>";
      }
      if (card.facts && card.facts.length) {
        html += '<div class="reward-facts"><p class="reward-facts-head">من إنجازاته</p><ul class="reward-facts-list">';
        for (var fi = 0; fi < card.facts.length; fi++) html += "<li>" + card.facts[fi] + "</li>";
        if (card.sources && card.sources.length) {
          html += '<li class="reward-facts-src">مصادر الإنجازات: ';
          for (var si = 0; si < card.sources.length; si++) {
            html += (si ? " · " : "") + '<a href="' + card.sources[si].url + '?b=20261215T2320" target="_blank" rel="noopener">' + card.sources[si].label + "</a>";
          }
          html += "</li>";
        }
        html += "</ul>";
        html += "</div>";
      }
      html += "</div>";
    } else if (card) {
      html += '<p class="reward-note">مفيش شخص متأكدين من مقولته في المسار ده لحد دلوقتي، ومش هنحط اسم أو مقولة مش متأكدين منها. البطاقة بالآية والتشجيع بس.</p>';
    }
    if (M.verse && M.verse.text) {
      html += '<p class="reward-verse">' + M.verse.text + '</p><p class="reward-verse-ref">' + (M.verse.ref || "") + "</p>";
    }
    if (M.cheer) html += '<p class="reward-cheer">' + M.cheer + "</p>";
    if (!card) {
      html += '<p class="reward-note">اختار مسارك الأول عشان البطاقة تبقى على مقاسك.</p>';
    }
    slot.innerHTML = html;
    box.hidden = false;
    box.scrollIntoView({ block: "nearest" });
  }

  function finish() {
    stop();
    setSessions(getSessions() + 1);
    paintSessions();
    paint(0);
    reward();
  }

  function tick() {
    var left = Math.round((endAt - Date.now()) / 1000);
    if (left <= 0) { finish(); return; }
    paint(left);
  }

  function start() {
    var left = Math.round((endAt - Date.now()) / 1000);
    if (running) { stop(); return; }
    if (!endAt || left <= 0) { endAt = Date.now() + total * 1000; }
    running = true;
    var b = byId("focus-start"); if (b) b.textContent = "وقّف مؤقتًا";
    timer = setInterval(tick, 500);
    tick();
  }

  function reset() {
    stop();
    endAt = 0;
    total = MODES[mode];
    paint(total);
    var r = byId("reward"); if (r) r.hidden = true;
  }

  var modes = byId("focus-modes");
  if (modes) {
    modes.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".focus-mode") : null;
      if (!b) return;
      var m = parseInt(b.getAttribute("data-min"), 10);
      if (!MODES[m]) return;
      mode = m;
      [].slice.call(modes.querySelectorAll(".focus-mode")).forEach(function (x) { x.classList.toggle("is-on", x === b); });
      reset();
    });
  }
  /* خطاف للتجربة والفحص بس */
  window.MKFocusReward = reward;
  window.MKFocusFinish = finish;
  var s = byId("focus-start"); if (s) s.addEventListener("click", start);
  var r = byId("focus-reset"); if (r) r.addEventListener("click", reset);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && running) tick(); });
  paint(total);
  paintSessions();
})();
;
/* ==== js/inl-index-5.js ==== */
/* صفحة الجدول — أسماء دروس بس، من غير أي وقت. جدول أسبوعي: يوم أو اتنين دروس بالكتير،
   مادتين في اليوم (تلاتة أقصى)، وآخر يوم في الأسبوع مراجعة على اللي أخدته. */
(function () {
  var P = { ar:"عربي", hist:"تاريخ", en:"إنجليزي", fin:"ثقافة مالية", phy:"فيزياء", math:"رياضيات",
            prog:"برمجة", psych:"علم نفس", acc:"محاسبة", chem:"كيمياء", mgmt:"إدارة أعمال",
            it2:"إيطالي", de2:"ألماني", fr2:"فرنساوي" };
  var MINS = { ar:40, hist:35, en:30, fin:30, phy:45, math:50, prog:40, psych:35, acc:40, chem:45, mgmt:40, it2:35, de2:35, fr2:35 };
  /* درس كبير = ٦٠ دقيقة، صغير = ٤٠. الحجم من عدد نقاط الدرس في الملخص: ٨ نقاط أو أكتر = كبير. */
  var BIG={ar:[0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0],hist:[0,0,0,0,0,0,1,1,1,1,1,1],en:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1],fin:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],phy:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],prog:[0,1,0,1,1,0,0,0,0,0,1,1,1,1],psych:[1,1,1,1,1,1,1,1,1,1,1,1],acc:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],math:[1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,1,1,1],chem:[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],mgmt:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],it2:[0,0,0],de2:[0,0,0,0],fr2:[0,0,0]};
  var ELEC = { physics:"phy", math:"math", chem:"chem", prog:"prog", psych:"psych", acc:"acc", mgmt:"mgmt", fr2:"fr2", de2:"de2", it2:"it2" };
  var KP = "merakmeen-plan-pick2";
  var DAYS = ["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];

  function $(i) { return document.getElementById(i); }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function lessonMins(k, i) { var a = BIG[k]; return (a && a[i]) ? 60 : 40; }
  function fmtMin(m) {
    m = Math.max(0, Math.round(m || 0));
    var h = Math.floor(m / 60), r = m % 60;
    var hw = h === 1 ? "ساعة" : (h === 2 ? "ساعتين" : (h >= 3 && h <= 10 ? arNum(h) + " ساعات" : arNum(h) + " ساعة"));
    if (h && r) return hw + " و" + arNum(r) + " د";
    if (h) return hw;
    return arNum(r) + " د";
  }
  function esc(t) { return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function choice() { try { var c = JSON.parse(localStorage.getItem("merakmeen-choice")||"null"); return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; } }
  var TRACK_SUBJ = { med: ["phy","math"], eng: ["chem","prog"], biz: ["acc","mgmt"], arts: ["psych","it2","de2","fr2"] };
  function trackOf() {
    var c = choice();
    if (c.track) return c.track;
    try {
      var accs = JSON.parse(localStorage.getItem("mk-accounts-v1")||"[]") || [];
      var raw = localStorage.getItem("mk-session-v1") || "", sid = "";
      if (raw) {
        try { var sn = JSON.parse(raw); sid = (sn && typeof sn === "object") ? String(sn.id || sn.email || "") : String(raw); }
        catch (e2) { sid = String(raw); }
      }
      if (sid) for (var i = 0; i < accs.length; i++) {
        if (accs[i] && (String(accs[i].id) === sid || String(accs[i].email || "").toLowerCase() === sid.toLowerCase())) return accs[i].track || "";
      }
      if (accs.length === 1 && accs[0].track) return accs[0].track;
    } catch (e) {}
    return "";
  }
  function extraKeys() { try { var v = JSON.parse(localStorage.getItem("merakmeen-plan-subj")||"[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveExtraKeys(v) { try { localStorage.setItem("merakmeen-plan-subj", JSON.stringify(v)); } catch (e) {} }
  function keys() {
    var c = choice(), k = ["ar","hist","en","fin"], i;
    var tr = trackOf(), e = ELEC[c.elective];
    if (!e && c.elective) { for (var z in ELEC) { if (ELEC[z] === c.elective) { e = c.elective; break; } } }
    /* ٤ أساسية + التخصصية المختارة بس. مجهول المسار → كل المواد. */
    var t = tr ? (e ? [e] : []) : (e ? [e] : Object.keys(P));
    for (i = 0; i < t.length; i++) if (k.indexOf(t[i]) < 0) k.push(t[i]);
    var x = extraKeys();
    for (i = 0; i < x.length; i++) if (k.indexOf(x[i]) < 0) k.push(x[i]);
    return k.filter(function (y, j) { return P[y] && k.indexOf(y) === j; });
  }
  function loadPick() { try { return JSON.parse(localStorage.getItem(KP)||"{}") || {}; } catch (e) { return {}; } }
  function savePick(o) { try { localStorage.setItem(KP, JSON.stringify(o)); } catch (e) {} }

  function content(cb) {
    if (window.MK_CONTENT && window.MK_CONTENT.subjects) { cb(); return; }
    if (window.__planLoading) { document.addEventListener("mk:content", cb, { once:true }); return; }
    window.__planLoading = true;
    var s = document.createElement("script");
    s.src = "content-idx.js?v=" + (window.BUILD || Date.now());
    s.async = true;
    s.onload = function () { cb(); document.dispatchEvent(new CustomEvent("mk:content")); };
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  function subjects() {
    var all = (window.MK_CONTENT && window.MK_CONTENT.subjects) || [], map = {};
    all.forEach(function (s) { map[s.key] = s; });
    return keys().map(function (k) { return map[k]; }).filter(Boolean);
  }
  function size(l) { return (l.points && l.points.length) || 0; }

  /* ---------- اختيار الدروس ---------- */
  function renderPick() {
    var box = $("plan-lessons"); if (!box) return;
    var pick = loadPick(), html = "";
    subjects().forEach(function (s) {
      var L = s.lessons || []; if (!L.length) return;
      var on = pick[s.key] || [];
      html += '<div class="pl-sub"><div class="pl-sub-h"><span>' + esc(s.name) + '</span>' +
              '<button type="button" class="pl-all" data-sub="' + s.key + '">علّم الكل</button></div><div class="pl-grid">';
      L.forEach(function (l, i) {
        var checked = on.indexOf(i) >= 0;
        html += '<label class="pl-chip' + (checked ? " is-on" : "") + '"><input type="checkbox" data-sub="' + s.key + '" data-i="' + i + '"' +
                (checked ? " checked" : "") + '><span>' + esc(l.title) + '</span></label>';
      });
      html += '</div></div>';
    });
    box.innerHTML = html;
  }

  function bindPick() {
    var box = $("plan-lessons"); if (!box) return;
    box.addEventListener("change", function (e) {
      var t = e.target; if (!t || t.type !== "checkbox") return;
      var pick = loadPick(), k = t.getAttribute("data-sub"), i = +t.getAttribute("data-i");
      var arr = pick[k] || [];
      if (t.checked) { if (arr.indexOf(i) < 0) arr.push(i); } else { arr = arr.filter(function (x) { return x !== i; }); }
      pick[k] = arr; savePick(pick);
      t.closest(".pl-chip").classList.toggle("is-on", t.checked);
    });
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".pl-all"); if (!b) return;
      var k = b.getAttribute("data-sub"), pick = loadPick();
      var s = subjects().filter(function (x) { return x.key === k; })[0];
      var all = (s && s.lessons || []).map(function (_, i) { return i; });
      pick[k] = (pick[k] || []).length === all.length ? [] : all;
      savePick(pick); renderPick();
    });
  }

  /* ---------- بناء الجدول ---------- */
  /* قواعد اليوم: ٣ دروس أقصى، ٣ مواد أقصى، درسين أقصى للمادة الواحدة.
     مادة واحدة → درسين. مادتين → ٢ + ١ (والدرس الفردي يكون الأكبر). تلات مواد → ١+١+١. */
  var LEVELS = { low:{ n:2, subs:1 }, mid:{ n:3, subs:2 }, high:{ n:4, subs:2 } };
  function level() {
    var lv = "";
    try { lv = localStorage.getItem("merakmeen-plan-level") || ""; } catch (e) {}
    return LEVELS[lv] ? lv : "mid";
  }

  function build() {
    var pick = loadPick(), subs = subjects().filter(function (s) { return (pick[s.key] || []).length; });
    if (!subs.length) return null;
    var dpwEl = $("pn-days");
    var dpw = Math.max(3, Math.min(6, parseInt(dpwEl && dpwEl.value, 10) || 6));
    var lv = level();
    var pool = subs.map(function (s) {
      var idx = (pick[s.key] || []).slice().sort(function (a, b) { return a - b; });
      return { key: s.key, name: s.name, list: idx.map(function (i) { var L = s.lessons[i]; return { title: L.title, _i: i }; }), i: 0 };
    });
    var left = function (p) { return p.list.length - p.i; };
    var alive = function () { return pool.filter(function (p) { return left(p) > 0; }); };

    var weeks = [], day = 0, prevFirst = null, guard = 0, week = null, firstWeek = true;
    while (alive().length && guard++ < 600) {
      var d = day % (dpw + 1);
      if (d === dpw) {                                   /* آخر يوم في الأسبوع: مراجعة */
        if (week) { week.review = true; weeks.push(week); week = null; }
        day++; prevFirst = null; firstWeek = false; continue;
      }
      if (!week) week = { rows: [] };
      /* الأسبوع الأول دايمًا خفيف */
      var spec = LEVELS[firstWeek ? "low" : lv];

      var live = alive().slice().sort(function (a, b) { return left(b) - left(a); });
      if (prevFirst && live.length > 1 && live[0].key === prevFirst) { var t = live[0]; live[0] = live[1]; live[1] = t; }
      var items = [], want = spec.n, subjUsed = 0;
      for (var si = 0; si < live.length && subjUsed < spec.subs && items.length < want; si++) {
        var p = live[si];
        var cap = Math.min(2, left(p), want - items.length);
        for (var j = 0; j < cap; j++) { items.push({ sub: p.name, key: p.key, title: p.list[p.i].title, mins: lessonMins(p.key, p.list[p.i]._i) }); p.i++; }
        if (cap > 0) subjUsed++;
      }
      week.rows.push({ items: items });
      prevFirst = items.length ? live[0].key : null;
      day++;
    }
    if (week) { week.review = true; weeks.push(week); }
    var out = [];
    weeks.forEach(function (w) { w.rows.forEach(function (r) { out.push(r); }); out.push({ review: true }); });
    return out;
  }

  function render(days) {
    var box = $("plan-days"); if (!box) return;
    var dpwEl = $("pl-days");
    var dpw = Math.max(3, Math.min(6, parseInt(dpwEl && dpwEl.value, 10) || 6));
    var html = "", total = 0, reviews = 0, study = 0, wk = 0, inWeek = 0, totalMins = 0;
    days.forEach(function (w) {
      if (inWeek === 0) { wk++; html += '<div class="pl-week"><div class="pl-week-h">الأسبوع ' + arNum(wk) + '</div>'; }
      if (w.review) {
        reviews++;
        html += '<div class="pl-row is-rev"><div class="pl-day">' + DAYS[inWeek] + '</div><div class="pl-items">' +
                '<span class="pl-rev">مراجعة على كل اللي أخدته في الأسبوع</span></div></div>';
      } else {
        study++; total += w.items.length;
        var dayMins = 0;
        w.items.forEach(function (it) { dayMins += (it.mins || 40); });
        totalMins += dayMins;
        html += '<div class="pl-row"><div class="pl-day"><b>' + DAYS[inWeek] + '</b><span class="pl-daysum">' + fmtMin(dayMins) + '</span></div><div class="pl-items">' +
                w.items.map(function (it) {
                  return '<span class="pl-item"><b>' + esc(it.sub) + '</b><span>' + esc(it.title) + '</span><span class="pl-min">' + fmtMin(it.mins || 40) + '</span></span>';
                }).join("") + '</div></div>';
      }
      inWeek++;
      if (inWeek > dpw) { html += '</div>'; inWeek = 0; }
    });
    if (inWeek) html += '</div>';
    box.innerHTML = html;
    var sum = $("plan-sum");
    if (sum) sum.textContent = arNum(total) + " درس على " + arNum(study) + " يوم مذاكرة، و" +
                               arNum(reviews) + (reviews === 1 ? " يوم مراجعة" : " أيام مراجعة") + " — الدرس الكبير ساعة والصغير ٤٠ د، ومجموع المذاكرة " + fmtMin(totalMins) + ".";
  }

  function isoDay(off) {
    var d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + off);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function saveSched(days) {
    try {
      var out = days.map(function (r, i) {
        return { date: isoDay(i), review: !!r.review, items: (r.items || []).map(function (it) { return { sub: it.sub, title: it.title }; }) };
      });
      localStorage.setItem("merakmeen-plan-sched", JSON.stringify({ v: 1, made: isoDay(0), days: out }));
    } catch (e) {}
  }

  function make() {
    content(function () {
      var weeks = build();
      var res = $("plan-result"), setup = $("plan-setup"), warn = $("plan-warn");
      if (!weeks) { if (warn) { warn.hidden = false; warn.textContent = "علّم درس واحد على الأقل الأول."; } return; }
      if (warn) warn.hidden = true;
      saveSched(weeks);
      render(weeks);
      try { document.dispatchEvent(new CustomEvent("mk:plan-made")); } catch (e) {}
      if (res) res.hidden = false;
      if (setup) setup.hidden = true;
      try { res.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
    });
  }

  function start() {
    renderPick(); bindPick();
    var lvBox = $("pn-level");
    if (lvBox) {
      var cur = level();
      [].forEach.call(lvBox.querySelectorAll(".pl-lv"), function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-lv") === cur);
        b.addEventListener("click", function () {
          try { localStorage.setItem("merakmeen-plan-level", b.getAttribute("data-lv")); } catch (e) {}
          [].forEach.call(lvBox.querySelectorAll(".pl-lv"), function (x) { x.classList.toggle("is-on", x === b); });
        });
      });
    }
    var mk = $("plan-make"); if (mk) mk.addEventListener("click", make);
    var back = $("plan-back"); if (back) back.addEventListener("click", function () {
      $("plan-result").hidden = true; $("plan-setup").hidden = false;
    });
    content(function () { renderPick(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("mk:view", function (e) { if (e.detail === "plan") content(function () { renderPick(); }); });
})();
;
/* ==== js/inl-index-6.js ==== */
/* «اتصل بنا»: الفورم بيتبعت للمزوّد في iframe مخفي، ولو نجح بيرجّع على
   /sent.html (صفحة صغيرة في نفس الموقع) فنقدر نقول للطالب «وصلت رسالتك»
   وهو قاعد في مكانه. لو فشل، بيظهر له إن الرسالة مش اتبعتت + الإيميل المباشر
   اللي تحت الفورم (بنص عادي وزرار نسخ) عشان يبعت بنفسه. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("contact-status");
  var copy = document.getElementById("contact-copy");
  var EMAIL = "sharafm381@gmail.com";
  var DONE = "/sent.html?v=20261215T2320";
  var SINK = "mk-form-sink";
  var busy = false;

  var sink = document.createElement("iframe");
  sink.name = SINK;
  sink.title = "إرسال الرسالة";
  sink.setAttribute("aria-hidden", "true");
  sink.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;";
  document.body.appendChild(sink);
  form.setAttribute("target", SINK);
  var next = form.querySelector('input[name="_next"]');
  if (next) next.value = location.origin + DONE;

  function show(kind, text) {
    if (!status) return;
    status.hidden = false;
    status.className = "contact-status is-" + kind;
    status.textContent = text;
  }
  function unlock() {
    busy = false;
    var b = form.querySelector(".contact-send");
    if (b) { b.disabled = false; b.textContent = "إرسال"; }
  }
  function landed() {
    try {
      var w = sink.contentWindow;
      if (!w) return false;
      return String(w.location.href || "").indexOf(DONE) > -1;
    } catch (e) { return false; }
  }

  /* رسائل التحقق بالعربي بدل رسالة المتصفح الإنجليزية */
  try {
    var selEl = document.getElementById("contact-lesson");
    var nameEl = document.getElementById("contact-name");
    var msgEl = document.getElementById("contact-msg");
    if (selEl) {
      selEl.addEventListener("invalid", function () { selEl.setCustomValidity("اختار المادة والدرس من القايمة"); });
      selEl.addEventListener("change", function () { selEl.setCustomValidity(""); });
    }
    if (nameEl) {
      nameEl.addEventListener("invalid", function () { nameEl.setCustomValidity("اكتب اسمك"); });
      nameEl.addEventListener("input", function () { nameEl.setCustomValidity(""); });
    }
    if (msgEl) {
      msgEl.addEventListener("invalid", function () { msgEl.setCustomValidity("اكتب المشكلة بالتفصيل"); });
      msgEl.addEventListener("input", function () { msgEl.setCustomValidity(""); });
    }
  } catch (e) {}

  form.addEventListener("submit", function (e) {
    if (busy) { e.preventDefault(); return; }
    if (form.checkValidity && !form.checkValidity()) return;
    var emailEl = document.getElementById("contact-email");
    var email = emailEl ? (emailEl.value || "").trim() : "";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      e.preventDefault();
      show("err", "الإيميل مش مكتوب صح. سيبه فاضي لو مش عايز تكتبه، أو اكتبه زي name@example.com.");
      if (emailEl) { try { emailEl.focus(); } catch (err) {} }
      return;
    }
    var rt = document.getElementById("contact-replyto");
    if (rt) { if (email) { rt.value = email; } else { rt.removeAttribute("value"); rt.value = ""; } }
    busy = true;
    try { sink.src = "about:blank"; } catch (err) {}
    var b = form.querySelector(".contact-send");
    if (b) { b.disabled = true; b.textContent = "بتبعت..."; }
    show("wait", "بتبعت الرسالة...");

    var waited = 0;
    var timer = setInterval(function () {
      waited += 500;
      if (landed()) {
        clearInterval(timer);
        form.reset();
        show("ok", "وصلت رسالتك. شكرًا — لو محتاجين نتواصل معاك هنرجع لك على اللي كتبته.");
        unlock();
        return;
      }
      if (waited >= 20000) {
        clearInterval(timer);
        show("err", "الرسالة مش اتبعتت. المشكلة في الإرسال مش من عندك — ابعت على " + EMAIL + " أو جرّب تاني.");
        if (status) {
          var again = document.createElement("button");
          again.type = "button";
          again.className = "btn contact-retry";
          again.textContent = "جرّب تاني";
          again.addEventListener("click", function () { if (form.requestSubmit) form.requestSubmit(); else form.submit(); });
          status.appendChild(document.createTextNode(" "));
          status.appendChild(again);
        }
        unlock();
      }
    }, 500);
  });

  if (copy) {
    copy.addEventListener("click", function () {
      var addr = document.getElementById("contact-mail-addr");
      function done() {
        copy.textContent = "اتنسخ";
        setTimeout(function () { copy.textContent = "انسخ"; }, 2200);
      }
      function selectIt() {
        try {
          var r = document.createRange();
          r.selectNodeContents(addr);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(r);
        } catch (e) {}
        copy.textContent = "اتفضل متحدد — انسخه";
        setTimeout(function () { copy.textContent = "انسخ"; }, 3200);
      }
      function fallback() {
        var t = document.createElement("textarea");
        t.value = EMAIL;
        t.setAttribute("readonly", "");
        t.style.cssText = "position:absolute;left:-9999px;top:0;";
        document.body.appendChild(t);
        t.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        t.parentNode.removeChild(t);
        if (ok) { done(); } else { selectIt(); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done, fallback);
      } else { fallback(); }
    });
  }
})();
;
/* ==== js/inl-index-7.js ==== */
/* صفحة التقييمات الأسبوعية: لينكات مباشرة لملفات الوزارة الرسمية،
   وبتعرض مواد مسار الطالب بس (زي الملخصات والأسئلة وتقدمي).
   عدد الأسابيع محسوب من الملف نفسه (عدد أقسام «التقييم الأسبوعي» جواه). */
(function () {
  var DATA = {"base": "https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/EB-Assessments", "subjects": {"ar": {"name": "عربي", "file": "Arabic-EB-Assessments-1.pdf", "weeks": [7, 13, 17, 20, 28, 37, 44, 50, 56, 62, 69, 74, 78, 84]}, "hist": {"name": "تاريخ", "file": "EgyptianHistory-Ar-EB-Assessments-1.pdf", "weeks": [6, 10, 16, 22, 27, 37, 42, 47, 52, 56, 64, 68, 73, 78, 82]}, "en": {"name": "إنجليزي", "file": "Eng-L1-EB-Assessments-1.pdf", "weeks": [6, 11, 15, 20, 25, 29, 39, 44, 48, 53, 59, 63, 72, 77, 81]}, "fin": {"name": "ثقافة مالية", "file": "FinancialLiteracy-Ar-EB-part1.pdf"}, "phy": {"name": "فيزياء", "file": "Physics-Ar-EB-Assessments-1.pdf", "weeks": [6, 11, 15, 20, 23, 30, 36, 39, 43, 47, 53, 56, 70, 76, 81]}, "math": {"name": "رياضيات", "file": "Mathematics-Ar-EB-Assessments-1.pdf"}, "chem": {"name": "كيمياء", "file": "Chemistry-Ar-EB-Assessments-1.pdf"}, "prog": {"name": "البرمجة والذكاء الاصطناعي", "file": "Programming-ArtificialIntelligence-Ar-EB-Assessments-1.pdf"}, "acc": {"name": "محاسبة", "file": "Accuonting-Ar-EB-Assessments-1.pdf"}, "mgmt": {"name": "إدارة الأعمال", "file": "Business-AR-EB-Assessments-1.pdf"}, "psych": {"name": "علم نفس", "file": "Psychology-EB-Assessments-1.pdf"}, "it2": {"name": "إيطالي", "file": "Italy-L2-EB-Assessments-1.pdf"}, "de2": {"name": "ألماني", "file": "german-L2-EB-Assessments-1.pdf"}, "fr2": {"name": "فرنساوي", "file": "Frensh-L2-EB-Assessments-1.pdf"}}, "core": ["ar", "en", "hist", "fin"], "elective": {"physics": "phy", "math": "math", "chem": "chem", "prog": "prog", "psych": "psych", "acc": "acc", "mgmt": "mgmt", "it2": "it2", "de2": "de2", "fr2": "fr2"}};
  var ORD = ["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر",
             "الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر"];
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function url(f) { return DATA.base + "/" + f; }

  function choice() {
    try {
      var raw = localStorage.getItem("merakmeen-choice");
      if (!raw) return null;
      var v = JSON.parse(raw);
      return (v && v.track) ? v : null;
    } catch (e) { return null; }
  }

  function keysFor(ch) {
    var keys = DATA.core.slice();
    var ek = ch && DATA.elective[ch.elective];
    if (ek && keys.indexOf(ek) === -1) keys.push(ek);
    return keys;
  }

  function card(key) {
    var s = DATA.subjects[key];
    if (!s) return "";
    var h = '<article class="assess-card"><div class="assess-head"><h3 class="assess-subj">' + esc(s.name) + '</h3>' +
      '<span class="assess-count">' + (s.weeks ? (s.weeks.length === 1 ? 'تقييم أسبوعي واحد' : (s.weeks.length === 2 ? 'تقييمين أسبوعيين' : arNum(s.weeks.length) + ' تقييمًا أسبوعيًا')) : 'ملف المادة الرسمي') + '</span></div>';
    if (s.weeks && s.weeks.length) {
      h += '<div class="assess-weeks">';
      s.weeks.forEach(function (p, i) {
        h += '<a class="assess-week" href="' + esc(url(s.file)) + '?b=20261215T2320#page=' + p + '" target="_blank" rel="noopener">' +
             '<span class="aw-num">' + arNum(i + 1) + '</span>' +
             '<span class="aw-lbl">الأسبوع ' + (ORD[i] || arNum(i + 1)) + '</span>' +
             '<span class="aw-page">ص ' + arNum(p) + '</span></a>';
      });
      h += '</div>';
    } else {
      h += '<p class="assess-plain">منشور الوزارة للمادة (الجزء الأول) — مفيهوش تقييمات أسبوعية منفصلة.</p>';
    }
    h += '<p class="assess-file"><a href="' + esc(url(s.file)) + '?b=20261215T2320" target="_blank" rel="noopener">افتح ملف الوزارة كامل (PDF)</a></p></article>';
    return h;
  }

  function render() {
    var host = document.getElementById("assess-body");
    if (!host) return;
    var ch = choice();
    if (!ch) {
      host.innerHTML = '<div class="assess-empty"><p>اختار مسارك الأول، وبعدها هتشوف تقييمات موادك بس.</p>' +
        '<button type="button" class="btn" data-go="track">اختار مسارك</button></div>';
      return;
    }
    var keys = keysFor(ch);
    var h = '<div class="assess-grid">';
    keys.forEach(function (k) { h += card(k); });
    h += '</div><p class="assess-foot">بتشوف مواد مسارك بس. <button type="button" class="assess-switch" data-go="track">غيّر المسار من هنا</button></p>';
    host.innerHTML = h;
  }

  document.addEventListener("mk:view", function (e) { if (e.detail === "assess") render(); });
  document.addEventListener("mk:choice", function () {
    if (document.body.dataset.view === "assess") render();
  });
  document.addEventListener("click", function (e) {
    var g = e.target && e.target.closest ? e.target.closest('[data-go="assess"]') : null;
    if (g) setTimeout(render, 30);
  });
  if (document.body.dataset.view === "assess") render();
})();
;
/* ==== js/inl-index-8.js ==== */
/* المشروعات البحثية — الخط الزمني وقايمة الشيك */
(function () {
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }

  var TL = [
    { iso: "2026-12-08", when: "٨ ديسمبر ٢٠٢٦", name: "الجلسة الأولى", work: "تحديد المشكلة، اختيار الموضوع، وتوزيع الأدوار" },
    { iso: "2026-12-22", when: "٢٢ ديسمبر ٢٠٢٦", name: "الجلسة الثانية", work: "جمع المعلومات والمصادر" },
    { iso: "2027-01-11", when: "١١ يناير ٢٠٢٧", name: "الجلسة الثالثة", work: "تحليل المعلومات وكتابة المسودة" },
    { iso: "2027-02-10", when: "١٠ فبراير ٢٠٢٧", name: "الجلسة الرابعة", work: "مراجعة المسودة مع المعلم المشرف" },
    { iso: "2027-02-22", when: "٢٢ فبراير ٢٠٢٧", name: "الجلسة الخامسة", work: "تجميع التقرير النهائي" },
    { iso: "2027-03-16", when: "١٦ مارس ٢٠٢٧", name: "الجلسة السادسة", work: "الاستعداد للعرض التقديمي" },
    { iso: "2027-03-29", when: "٢٩ مارس ٢٠٢٧", name: "العرض التقديمي النهائي", work: "عرض ومناقشة النتائج — دي جلسة التقييم" }
  ];

  var CHECK = [
    "عرفت مادة المشروع، واخترت سؤالًا من العشرة اللي مدرستك عرضتها",
    "اتفقت مع مجموعتي (من ٣ إلى ٦) وقسمنا الأدوار على بعض",
    "كتبت سؤال البحث والأسئلة الفرعية بتاعتي",
    "جمعت المصادر ووثّقتها (واسم كل مصدر مكتوب)",
    "كتبت مسودتي الفردية (صفحتين تقريبًا)",
    "راجعت المسودة مع المعلم المشرف",
    "جهزت العرض التقديمي",
    "سلّمت التقرير النهائي قبل يوم العرض",
    "حضرت جلسة العرض والمناقشة"
  ];

  var KEY = "merakmeen-research-check";

  function today() {
    var d = new Date();
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function parseIso(iso) {
    var p = iso.split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }

  function renderTimeline() {
    var host = document.getElementById("rp-timeline");
    if (!host) return;
    var now = today();
    var nextSet = false;
    var h = "";
    TL.forEach(function (s, i) {
      var t = parseIso(s.iso);
      var past = t < now;
      var isNext = false;
      if (!past && !nextSet) { isNext = true; nextSet = true; }
      var cls = "rp-step" + (past ? " is-past" : "") + (isNext ? " is-next" : "");
      h += '<li class="' + cls + '">' +
           '<span class="rp-dot" aria-hidden="true"></span>' +
           '<div class="rp-body"><span class="rp-when">' + s.when +
           (past ? ' <em class="rp-tag">عدّت</em>' : (isNext ? ' — <em class="rp-tag is-soon">الجلسة الجاية</em>' : '')) +
           '</span><b>' + s.name + '</b><span class="rp-work">' + s.work + '</span></div></li>';
    });
    host.innerHTML = h;
  }

  var ELECTIVE_NAME = {
    physics: "فيزياء", math: "رياضيات", chem: "كيمياء", prog: "برمجة وذكاء اصطناعي",
    psych: "علم نفس", acc: "محاسبة", mgmt: "إدارة أعمال", lang2: "لغة أجنبية ثانية",
    fr2: "فرنساوي", de2: "ألماني", it2: "إيطالي"
  };

  function choice() {
    try {
      var c = JSON.parse(localStorage.getItem("merakmeen-choice") || "null");
      return (c && typeof c === "object") ? c : null;
    } catch (e) { return null; }
  }

  function renderMine() {
    var host = document.getElementById("rp-mine");
    if (!host) return;
    var ch = choice();
    var base = "عربي وإنجليزي وتاريخ";
    if (!ch || !ch.track) {
      host.innerHTML = '<p class="rp-mine-txt">اختار مسارك الأول عشان أقولك الـ٤ مواد اللي عليك فيهم مشروع.</p>' +
        '<button type="button" class="btn rp-mine-btn" data-go="track">اختار مسارك</button>';
      return;
    }
    var el = ch.elective ? ELECTIVE_NAME[ch.elective] : "";
    var txt = el
      ? "عليك ٤ مشروعات — " + base + " و" + el + " — مشروع واحد لكل مادة."
      : "عليك ٤ مشروعات — " + base + " ومادة تخصصك — مشروع واحد لكل مادة. (اختار مادتك من صفحة المسار عشان تثبت)";
    host.innerHTML = '<p class="rp-mine-txt"><b>مسارك:</b> ' + txt + '</p>' +
      '<button type="button" class="rp-mine-btn rp-link" data-go="track">غيّر المسار</button>';
  }

  function loadChecks() {
    try {
      var a = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveChecks(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }

  function renderCheck() {
    var host = document.getElementById("rp-check");
    if (!host) return;
    var st = loadChecks();
    var h = "";
    CHECK.forEach(function (label, i) {
      var on = !!st[i];
      h += '<label class="rp-item' + (on ? " is-done" : "") + '">' +
           '<input type="checkbox" data-rp-i="' + i + '"' + (on ? " checked" : "") + '>' +
           '<span class="rp-item-txt">' + label + '</span></label>';
    });
    host.innerHTML = h;
    updateProgress();
  }

  function updateProgress() {
    var p = document.getElementById("rp-progress");
    if (!p) return;
    var st = loadChecks();
    var done = CHECK.filter(function (_, i) { return !!st[i]; }).length;
    p.textContent = done === 0
      ? "لسه مبدئتش. أول خطوة: اختار سؤالك من العشرة."
      : (done === CHECK.length
        ? "خلصت كل حاجة — ربنا معاك في العرض."
        : "خلّصت " + arNum(done) + " من " + arNum(CHECK.length) + ".");
  }

  document.addEventListener("change", function (e) {
    var cb = e.target;
    if (!cb || !cb.getAttribute || cb.getAttribute("data-rp-i") === null) return;
    var i = +cb.getAttribute("data-rp-i");
    var st = loadChecks();
    st[i] = !!cb.checked;
    saveChecks(st);
    var lab = cb.closest ? cb.closest(".rp-item") : null;
    if (lab) lab.classList.toggle("is-done", !!cb.checked);
    updateProgress();
  });

  function renderAll() {
    renderTimeline();
    renderMine();
    renderCheck();
  }

  document.addEventListener("mk:view", function (e) { if (e.detail === "research") renderAll(); });
  document.addEventListener("mk:choice", function () {
    if (document.body.dataset.view === "research") renderMine();
  });
  document.addEventListener("click", function (e) {
    var g = e.target && e.target.closest ? e.target.closest('[data-go="research"]') : null;
    if (g) setTimeout(renderAll, 30);
  });
  if (document.body.dataset.view === "research") renderAll();
})();
;
/* ==== js/inl-index-9.js ==== */
/* إيقاع النزول: الاسم الأول، وبعده المواد واحدة واحدة، وبعدين يهدوا ويبدأوا تاني */
(function(){
  var box = document.getElementById('chips');
  if (!box) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [
    {t:'عربي',    x:-32, y:32}, {t:'إنجليزي', x:32, y:32},
    {t:'رياضيات', x:-32, y:50}, {t:'فيزياء',  x:32, y:50},
    {t:'تاريخ',   x:0,   y:68}
  ];
  var nameEl = document.querySelector('.brain-name');
  /* نقطة البداية: تحت كلمة «مراكمين بكالوريا» البرتقالي مباشرة */
  function startY(){
    if (!nameEl) return -22;
    var nr = nameEl.getBoundingClientRect(), cr = box.getBoundingClientRect();
    return Math.round(nr.bottom - cr.top + 2);
  }
  var nodes = items.map(function(it, i){
    var el = document.createElement('span');
    el.className = it.cls || 'chip';
    el.textContent = it.t;
    el.style.setProperty('--dx', it.x + 'px');
    el.style.setProperty('--dy', (box.clientHeight * it.y / 100) + 'px');
    el.style.setProperty('--sy', startY() + 'px');
    el.style.top = '0px';
    box.appendChild(el);
    return el;
  });
  function relayout(){
    var sy = startY() + 'px';
    nodes.forEach(function(el, i){
      el.style.setProperty('--dy', (box.clientHeight * items[i].y / 100) + 'px');
      el.style.setProperty('--sy', sy);
    });
  }
  window.addEventListener('resize', relayout);
  if (reduce) { nodes.forEach(function(el){ el.classList.add('in'); }); return; }
  var timers = [];
  function clearAll(){ timers.forEach(clearTimeout); timers = []; }
  var BASE = 140;              /* أول اسم ينزل بعد ~٠٫٢ ثانية من الفتح */
  function cycle(){
    clearAll();
    nodes.forEach(function(el){ el.classList.remove('in','pop','out'); });
    nodes.forEach(function(el, i){
      timers.push(setTimeout(function(){
        el.classList.add('in');
      }, BASE + i * 470));
    });
    window.__mkChipsDone = Date.now();
  }
  window.__mkChipsReplay = cycle;
  cycle();
})();

/* نزول الأقسام: observer واحد لكل قسم، والعناصر تنزل واحدة ورا التانية */
(function(){
  var els = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  if (!els.length) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.remove('rv'); });
    return;
  }
  Array.prototype.forEach.call(document.querySelectorAll('section, header.hero'), function(sec){
    Array.prototype.slice.call(sec.querySelectorAll('.rv')).forEach(function(el, i){
      el.style.setProperty('--d', (Math.min(i, 6) * 90) + 'ms');
    });
  });
  function settle(el){
    setTimeout(function(){ el.classList.remove('rv','in'); el.style.removeProperty('--d'); }, 1500);
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      var sec = en.target;
      io.unobserve(sec);
      /* إطارين قبل تشغيل الحركة عشان المتصفح يرسم الحالة الأولى الأول، وإلا الحركة بتتلغي وبتظهر فجأة */
      requestAnimationFrame(function(){ requestAnimationFrame(function(){
        Array.prototype.forEach.call(sec.querySelectorAll('.rv'), function(el){ el.classList.add('in'); settle(el); });
      }); });
    });
  }, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
  Array.prototype.forEach.call(document.querySelectorAll('section, header.hero'), function(sec){ io.observe(sec); });
})();
/* الصفحة تبدأ من فوق (الهيرو) */
(function(){
  var orig=Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView=function(a){
    if(this && this.id==='welcome-rest'){ try{ window.scrollTo({top:0,left:0,behavior:'auto'}); }catch(e){ window.scrollTo(0,0); } return; }
    return orig.apply(this,arguments);
  };
})();

/* منيو أقسام الموقع في الكبسولة */
(function(){
  var b=document.getElementById('nx-burger'), m=document.getElementById('nx-menu');
  if(!b||!m) return;
  function close(){ m.hidden=true; b.setAttribute('aria-expanded','false'); }
  b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation();
    var open=m.hidden; m.hidden=!open; b.setAttribute('aria-expanded', open?'true':'false'); });
  m.addEventListener('click',function(e){ if(e.target.closest('[data-go],a')) close(); });
  document.addEventListener('click',function(e){ if(!m.hidden && !m.contains(e.target) && !b.contains(e.target)) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();
/* لينكات الكبسولة اللي بتروح لأقسام الرئيسية من أي صفحة داخلية */
(function(){
  function go(id){
    var tab=document.querySelector('.tabs [data-go="welcome"]');
    if(tab && document.body.getAttribute('data-view')!=='welcome') tab.click();
    setTimeout(function(){
      var el=document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    },80);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-land]'),function(a){
    a.addEventListener('click',function(e){ e.preventDefault(); go(a.getAttribute('data-land')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#nx-start,#nx-start-2,a[href="#nx-tracks"]'),function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var rest=document.getElementById('welcome-rest');
      if(rest && rest.hidden) rest.hidden=false;
      var tab=document.querySelector('.tabs [data-go="welcome"]');
      if(tab && document.body.getAttribute('data-view')!=='welcome') tab.click();
      setTimeout(function(){
        var t = document.getElementById('nx-tracks') || document.getElementById('name-form');
        if(!t) return;
        var y = t.getBoundingClientRect().top + (window.scrollY || document.documentElement.scrollTop || 0) - 90;
        try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, y); }
      },80);
    });
  });
})();
;
/* ==== motivation.js ==== */
/* ================= مكافأة مؤقت المذاكرة =================
   كل حاجة في مكان واحد عشان تعدّل من غير ما تلمس الصفحة.
   قواعد صارمة: مفيش شخص أو مقولة أو آية من غير مصدر متأكد منه.
   أي عنصر مش متأكد منه بيتشال، والبطاقة بتظهر بالآية والتشجيع بس.
   مفيش أي فيديو أو مشغّل في الموقع — البطاقة نص بس.
*/
window.MK_MOTIVATION = {
  /* الآية: «وَقُل رَّبِّ زِدْنِى عِلْمًۭا» — سورة طه، الآية ١١٤.
     النص منقول حرف بحرف من api.alquran.cloud (quran-uthmani)، ومطابق للجزء الأخير من الآية. */
  verse: {
    text: "وَقُل رَّبِّ زِدْنِى عِلْمًۭا",
    ref: "طه: ١١٤"
  },


  /* سطر التشجيع بتاعنا — مش مقولة منسوبة لحد */
  cheer: "كمّل يا بطل. اللي بتعمله النهاردة هو اللي هيقف جنبك يوم الامتحان.",

  tracks: {
    med: {
      person: "د. مجدي يعقوب",
      role: "جراح قلب عالمي، ومؤسس مؤسسة مجدي يعقوب للقلب في أسوان",
      quote: "لذلك فإن الخطر المحدق على القلب لا يأتي من الإرهاق أو العمل الشاق، بل من الحزن.",
      source: "حوار مع صحيفة البيان، ٢١ فبراير ٢٠٢٠",
      url: "https://www.albayan.ae/across-the-uae/interviews-dialogues/2020-02-21-1.3783749",
      /* إنجازاته: كل سطر متأكدين منه من الصفحات الرسمية اللي تحت في sources */
      facts: [
        "اتخرّج من كلية الطب جامعة القاهرة سنة ١٩٥٧، وبعدها سافر يكمل تدريبه في لندن.",
        "أسّس في مستشفى هاريفيلد أكبر برنامج لزراعة القلب والرئة في العالم، واتعمل فيه أكتر من ٢٥٠٠ عملية زراعة.",
        "عمل أول عملية زراعة قلب ورئة في بريطانيا.",
        "اتلقّب بفارس سنة ١٩٩٢ لخدماته في الطب والجراحة، وخد وسام النيل للعلوم والإنسانية سنة ٢٠١١، ووسام الاستحقاق من الملكة إليزابيث سنة ٢٠١٤.",
        "أسّس ورئس مؤسسة مجدي يعقوب للقلب اللي بنت مركز أسوان للقلب: خدماته مجانية لكل مريض، وبيتدرّب فيه أطباء وتمريض مصريين.",
        "أسّس ورئس جمعية <span dir=\"ltr\" style=\"unicode-bidi:isolate\">Chain of Hope</span> اللي بتعالج أطفال عندهم عيوب قلب من بلاد فقيرة أو فيها حروب.",
        "نشر أكتر من ١٤٠٠ ورقة بحثية، وأشرف على أكتر من ٦٠ باحث وطالب."
      ],
      sources: [
        { label: "الموقع الرسمي لمؤسسة مجدي يعقوب للقلب", url: "https://magdiyacoub.org/about-us/trustees/magdi-yacoub/" },
        { label: "ملفه الرسمي في إمبريال كوليدج لندن", url: "https://profiles.imperial.ac.uk/m.yacoub" },
        { label: "الجمعية الملكية بلندن", url: "https://royalsociety.org/people/magdi-yacoub-12575/" }
      ],
    },
    eng: {
      person: "م. هاني عازر",
      role: "مهندس أنفاق مصري، من أشهر مهندسي الأنفاق في ألمانيا",
      quote: "فكنت دائمًا أكافح حتى أصل لهدف معين.",
      source: "حوار مع المصري اليوم",
      url: "https://www.almasryalyoum.com/news/details/1444987",
    },
    biz: {
      person: "م. نجيب ساويرس",
      role: "رجل أعمال مصري",
      quote: "محدش بينجح غير بطريقته، ولما تقلد حد هتفشل.",
      source: "حوار على تليفزيون اليوم السابع، ٢٥ مارس ٢٠٢١",
      url: "https://www.youm7.com/story/2021/3/25/%D8%B3%D8%A7%D9%88%D9%8A%D8%B1%D8%B3-%D9%84%D8%AA%D9%84%D9%8A%D9%81%D8%B2%D9%8A%D9%88%D9%86-%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%B3%D8%A7%D8%A8%D8%B9-%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%AD-%D9%85%D8%B4-%D8%A8%D8%A7%D9%84%D9%81%D9%84%D9%88%D8%B3-%D9%88%D9%81%D9%89-%D8%AF%D8%B1%D8%A7%D8%B3%D8%AA%D9%89-%D9%83%D9%86%D8%AA/5257208",
    },
    /* مسار الآداب والفنون: مفيش شخص متأكدين من مقولة منسوبة له بنصها لحد دلوقتي.
       البطاقة بتظهر بالآية والتشجيع بس، وأول ما نتأكد من مقولة ومصدرها بنضيفها هنا. */
    arts: {
      person: null,
      role: null,
      quote: null,
      source: null,
      url: null,
    }
  }
};
;
/* ==== touchline.js ==== */
(function () {
  if (window.__mkTL) return; window.__mkTL = 1;
  var line = null, hideT = 0, lastKey = '';
  var W = /[\p{L}\p{N}\u0600-\u06FF\u0750-\u077F]/u;
  function el() {
    if (line) return line;
    line = document.createElement('div');
    line.id = 'mk-tl';
    line.setAttribute('aria-hidden', 'true');
    line.style.cssText = 'position:absolute;left:0;top:0;width:0;height:2px;border-radius:2px;' +
      'background:#ff8a3d;box-shadow:0 0 8px rgba(255,138,61,.5);pointer-events:none;z-index:2147483000;' +
      'opacity:0;transform:scaleX(0);transform-origin:right center;will-change:transform,opacity';
    document.body.appendChild(line);
    return line;
  }
  function rangeAt(x, y) {
    var r = null;
    if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) {
      var p = document.caretPositionFromPoint(x, y);
      if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); r.collapse(true); }
    }
    if (!r) return null;
    var n = r.startContainer;
    if (!n || n.nodeType !== 3) return null;
    /* مش بنرسم الخط تحت عنوان الهيرو: كان بيتقري كأنه شرطة سايبة جنب العنوان */
    try { var pe = n.parentElement; if (pe && pe.closest && pe.closest('.hero h1, h1.big, .nx-hero h1')) return null; } catch (e) {}
    var t = n.textContent, i = r.startOffset, s = i, e = i;
    while (s > 0 && W.test(t.charAt(s - 1))) s--;
    while (e < t.length && W.test(t.charAt(e))) e++;
    if (e === s) {
      var j = s - 1;
      while (j >= 0 && !W.test(t.charAt(j))) j--;
      if (j < 0) return null;
      e = j + 1; s = j;
      while (s > 0 && W.test(t.charAt(s - 1))) s--;
    }
    var rr = document.createRange();
    rr.setStart(n, s); rr.setEnd(n, e);
    return rr;
  }
  function show(x, y) {
    var rg;
    try { rg = rangeAt(x, y); } catch (err) { return; }
    if (!rg) return;
    var b = rg.getBoundingClientRect();
    if (!b.width || !b.height) return;
    var key = Math.round(b.left) + ':' + Math.round(b.bottom) + ':' + Math.round(b.width);
    var L = el();
    clearTimeout(hideT);
    if (key !== lastKey) {
      lastKey = key;
      L.style.transition = 'none';
      L.style.left = (b.left + window.pageXOffset) + 'px';
      L.style.top = (b.bottom + window.pageYOffset - 3) + 'px';
      L.style.width = b.width + 'px';
      L.style.transform = 'scaleX(0)';
      void L.offsetWidth;
    }
    L.style.transition = 'transform .34s cubic-bezier(.18,.86,.28,1), opacity .3s ease';
    L.style.opacity = '1';
    L.style.transform = 'scaleX(1)';
    hideT = setTimeout(hide, 1800);
  }
  function hide() {
    if (!line) return;
    line.style.opacity = '0';
    line.style.transform = 'scaleX(0)';
    lastKey = '';
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var t = e.target;
    if (!t || /^(INPUT|TEXTAREA|SELECT|OPTION)$/.test(t.tagName)) return;
    show(e.clientX, e.clientY);
  }, { passive: true, capture: true });
  document.addEventListener('pointerup', function (e) {
    if (e.pointerType !== 'mouse') return;
    var s = window.getSelection();
    if (s && String(s).length) return;
    var t = e.target;
    if (!t || /^(INPUT|TEXTAREA|SELECT|OPTION)$/.test(t.tagName)) return;
    show(e.clientX, e.clientY);
  }, { passive: true, capture: true });
  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('resize', hide, { passive: true });
})();
;
/* ==== posters.js ==== */
/* posters.js — مافيش أي إعادة توجيه لصور.
   كان بيحوّل بوسترات jsDelivr (merakmeen-live@main/clips/*.jpg) لسايت ميرور خارجي،
   لكن مفيش أي صفحة بتستعمل بوسترات من النوع ده: كل البوسترات SVG مدمجة في الصفحات،
   والفيديوهات بتشاور على merakmeen-live@main/clips/*.mp4 مباشرة.
   الملف سايبينه فاضي عشان وسم <script src="posters.js"> في الصفحات يفضل بيرجع 200. */
(function () {})();
;
/* ==== motion.js ==== */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STEP = reduce ? 0 : 80;
  var MAXD = 480;
  var hasIO = "IntersectionObserver" in window;
  function bar() {
    var b = document.getElementById("sprog");
    if (!b) return;
    var ticking = false;
    function upd() {
      ticking = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      b.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    upd();
  }
  var SEL = "h1, .meta, .ld-video, h2, h3, .points, .q, .prob, .prob-practice, .essay-item, .res-card, .res-grid > *, .note, .card, .panel, .pn, .wrap > p, .wrap > ul, .wrap > ol, .wrap > table, .wrap > blockquote, footer";
  function once(el, delay) {
    if (!el || el.classList.contains("mk-rise")) return;
    el.style.setProperty("--d", delay + "ms");
    el.classList.add("mk-rise");
    el.addEventListener("animationend", function h() {
      el.classList.add("mk-done");
      el.removeEventListener("animationend", h);
    });
  }
  function batch(list) {
    list.sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    list.forEach(function (el, i) { once(el, Math.min(i * STEP, MAXD)); });
  }
  function init() {
    bar();
    var els = Array.prototype.slice.call(document.querySelectorAll(".wrap " + SEL + ", .wrap " + SEL.split(", ").join(", .wrap ")));
    els = els.filter(function (el, i) { return els.indexOf(el) === i; });
    if (!els.length) return;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var inView = [], below = [];
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      (r.top < vh && r.bottom > -60 ? inView : below).push(el);
    });
    if (inView.length) {
      requestAnimationFrame(function () { requestAnimationFrame(function () { batch(inView); }); });
    }
    if (hasIO && below.length) {
      var io = new IntersectionObserver(function (entries) {
        var b = [];
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          b.push(en.target);
        });
        if (b.length) batch(b);
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      below.forEach(function (el) { io.observe(el); });
    } else if (below.length) {
      setTimeout(function () { batch(below); }, 200);
    }
    setTimeout(function () {
      var h2 = window.innerHeight || document.documentElement.clientHeight;
      els.forEach(function (el) {
        if (el.classList.contains("mk-rise")) return;
        var r = el.getBoundingClientRect();
        if (r.top < h2 && r.bottom > 0) once(el, 0);
      });
    }, 1200);
    if (hasIO) {
      var last = 0;
      window.addEventListener("scroll", function () {
        var now = Date.now();
        if (now - last < 180) return;
        last = now;
        var h3 = window.innerHeight || document.documentElement.clientHeight;
        els.forEach(function (el) {
          if (el.classList.contains("mk-rise")) return;
          var r = el.getBoundingClientRect();
          if (r.top < h3 * 0.92 && r.bottom > 0) once(el, 0);
        });
      }, { passive: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.MKMotion = { init: init };
})();
;
/* ==== motion-plus.js ==== */
/* motion-plus.js — حركة إضافية فوق motion.js الموجود
   ١) تنقل بستارة ملوّنة (برتقالي + أخضر غامق بإسم الموقع) بتتزحلق وتكشف الصفحة الجديدة،
      والصفحة نفسها بتطلع بنعومة وراها
   ٢) صفوف جداول الخطة بتطلع ورا بعض
   ٣) أرقام الإجمالي بتعدّ لحد القيمة الحقيقية مع وميض لون
   ٤) كونفيتي لما المؤقت يخلص
   ٥) دايرة صغيرة بتنتشر مكان اللمس على الأزرار + إحساس ضغطة

   قاعدة الأمان: المحتوى نفسه بيتحرك بـ transform بس، ومفيش opacity عليه ومفيش إخفاء.
   الفيد (opacity) مستخدم بس على عناصر زينة (الدواير والكونفيتي)، وكلها واقفة
   برا الشاشة أو مش موجودة وهي ساكنة. لو أي حاجة وقفت، الستارة بتتلغي لوحدها
   والمحتوى يفضل ظاهر في مكانه. بيحترم prefers-reduced-motion. من غير أي مكتبة. */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  var canAnim = typeof Element !== "undefined" && !!Element.prototype.animate;

  var css = [
    "@keyframes mkvIn{from{transform:translate3d(0,44px,0) scale(.965)}to{transform:none}}",
    ".view.mkv-in{transform-origin:50% 0;animation:mkvIn .85s cubic-bezier(.16,1,.3,1) .2s backwards}",
    "@keyframes mkrIn{from{transform:translate3d(0,28px,0) scale(.96)}to{transform:none}}",
    ".mkr-go tbody tr{animation:mkrIn .65s cubic-bezier(.16,1,.3,1) backwards;" +
      "animation-delay:calc(var(--i,0)*90ms)}",
    /* الستارة: واقفة برا الشاشة (translateX 100%) وهي ساكنة، فمستحيل تغطي الصفحة لو الأنيميشن وقف */
    "#mk-c1,#mk-c2{position:fixed;top:0;bottom:0;left:0;right:0;pointer-events:none;transform:translateX(100%)}",
    "#mk-c1{z-index:99998;background:#ff8a3d}",
    "#mk-c2{z-index:99999;background:radial-gradient(120% 80% at 50% 30%,#0d3b33,#061815);" +
      "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;" +
      "color:#fff;font:800 24px Cairo,sans-serif;direction:rtl}",
    "#mk-c2 span{display:block;width:46px;height:4px;border-radius:4px;background:#ff8a3d}",
    "#mk-confetti,#mk-fx{position:fixed;top:0;bottom:0;left:0;right:0;pointer-events:none;overflow:hidden}",
    "#mk-confetti{z-index:99997}#mk-fx{z-index:99996}",
    "#mk-confetti i,#mk-fx i{position:absolute;display:block}",
    ".btn:active,.pill:active,.focus-mode:active{transform:scale(.96)}"
  ].join("\n");
  var st = document.createElement("style");
  st.id = "mk-plus";
  st.textContent = css;
  document.head.appendChild(st);

  function mk(tag, id, html) {
    var d = document.createElement(tag);
    d.id = id;
    d.setAttribute("aria-hidden", "true");
    if (html) d.innerHTML = html;
    document.body.appendChild(d);
    return d;
  }
  function cancelAll(list) {
    list.forEach(function (a) { try { a.cancel(); } catch (e) {} });
  }

  /* ١) التنقل — script.js بيبعت mk:view بعد كل show() */
  var c1 = mk("div", "mk-c1");
  var c2 = mk("div", "mk-c2", "<b>مراكمين بكالوريا</b><span></span>");
  var curt = [];
  function curtain() {
    if (!canAnim) return;
    cancelAll(curt);
    var K = [{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }];
    var ease = "cubic-bezier(.76,0,.24,1)";
    curt = [
      c2.animate(K, { duration: 620, easing: ease, fill: "backwards" }),
      c1.animate(K, { duration: 620, easing: ease, fill: "backwards", delay: 120 })
    ];
    setTimeout(function () { cancelAll(curt); }, 1600); /* ضمان: الستارة ترجع برا الشاشة */
  }

  var firstView = true;
  document.addEventListener("mk:view", function (e) {
    if (firstView) { firstView = false; return; } /* أول تحميل: الهيرو له حركته */
    if (document.visibilityState === "hidden") return;
    var el = document.getElementById("view-" + (e && e.detail));
    if (el) {
      el.classList.remove("mkv-in");
      void el.offsetWidth; /* يعيد تشغيل الأنيميشن لو الصفحة اتفتحت تاني */
      el.classList.add("mkv-in");
      el.addEventListener("animationend", function h(ev) {
        if (ev.target !== el) return;
        el.classList.remove("mkv-in");
        el.removeEventListener("animationend", h);
      });
      setTimeout(function () { el.classList.remove("mkv-in"); }, 1800); /* ضمان */
    }
    curtain();
  });

  /* ٥) دايرة مكان اللمس — عنصر زينة بيتشال بعد نص ثانية */
  var fx = mk("div", "mk-fx");
  document.addEventListener("pointerdown", function (e) {
    if (!canAnim) return;
    var t = e.target && e.target.closest ? e.target.closest(".btn,.pill,.focus-mode,.tab") : null;
    if (!t) return;
    var s = 96, r = document.createElement("i");
    r.style.cssText = "left:" + e.clientX + "px;top:" + e.clientY + "px;width:" + s + "px;height:" + s +
      "px;margin:-" + s / 2 + "px 0 0 -" + s / 2 + "px;border-radius:50%;border:2px solid #2ee6b6";
    fx.appendChild(r);
    var done = function () { if (r.parentNode) r.parentNode.removeChild(r); };
    var a = r.animate(
      [{ transform: "scale(.15)", opacity: 0.75 }, { transform: "scale(1.5)", opacity: 0 }],
      { duration: 520, easing: "ease-out" }
    );
    a.onfinish = done;
    setTimeout(done, 900);
  }, { passive: true });

  /* ٤) كونفيتي لما المؤقت يخلص — بنراقب عدّاد الجلسات اللي بيتحدّث وقت الانتهاء */
  var ready = false;
  setTimeout(function () { ready = true; }, 1500); /* نتجاهل الرسم الأول وقت التحميل */
  var COLORS = ["#ff8a3d", "#2ee6b6", "#e8b84a", "#ffffff", "#7be0c4"];
  function confetti() {
    if (!canAnim) return;
    var rw = document.getElementById("reward");
    if (!rw || rw.hidden) return;
    requestAnimationFrame(function () {
      var r = rw.getBoundingClientRect();
      var ox = r.left + r.width / 2, oy = Math.min(Math.max(r.top + 40, 80), window.innerHeight - 80);
      var box = document.createElement("div");
      box.id = "mk-confetti";
      box.setAttribute("aria-hidden", "true");
      document.body.appendChild(box);
      var H = window.innerHeight;
      for (var i = 0; i < 44; i++) {
        var p = document.createElement("i");
        var w = 6 + Math.random() * 6, h = 9 + Math.random() * 8;
        p.style.cssText = "left:" + ox + "px;top:" + oy + "px;width:" + w + "px;height:" + h +
          "px;border-radius:2px;background:" + COLORS[i % COLORS.length];
        box.appendChild(p);
        var dx = (Math.random() - 0.5) * 360, up = 90 + Math.random() * 170;
        var fall = H - oy + 60, rot = (Math.random() - 0.5) * 900;
        p.animate(
          [{ transform: "translate(0,0) rotate(0deg)", opacity: 1 },
           { transform: "translate(" + dx * 0.7 + "px," + -up + "px) rotate(" + rot * 0.5 + "deg)", opacity: 1, offset: 0.35 },
           { transform: "translate(" + dx * 0.95 + "px," + fall * 0.8 + "px) rotate(" + rot * 0.9 + "deg)", opacity: 1, offset: 0.8 },
           { transform: "translate(" + dx + "px," + fall + "px) rotate(" + rot + "deg)", opacity: 0 }],
          { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.3,.1,.4,1)", fill: "forwards" }
        );
      }
      rw.animate(
        [{ transform: "scale(.95)" }, { transform: "scale(1.02)", offset: 0.6 }, { transform: "none" }],
        { duration: 500, easing: "ease-out" }
      );
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2400);
    });
  }
  var sess = document.getElementById("focus-sessions");
  if (sess && window.MutationObserver) {
    new MutationObserver(function () { if (ready) confetti(); })
      .observe(sess, { childList: true, characterData: true, subtree: true });
  }

  /* ٢) و٣) الجداول والأرقام — بس لو المتصفح بيدعم IntersectionObserver */
  if (!("IntersectionObserver" in window)) return;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return AR.charAt(+d); }); }
  function countUp(td) {
    var orig = td.textContent, m = orig.match(/[٠-٩]+/);
    if (!m) return;
    var n = 0;
    for (var i = 0; i < m[0].length; i++) n = n * 10 + AR.indexOf(m[0].charAt(i));
    if (n < 2) return;
    var pre = orig.slice(0, m.index), post = orig.slice(m.index + m[0].length);
    var t0 = null, D = 1100;
    if (canAnim) {
      var base = getComputedStyle(td).color;
      td.animate([{ color: "#ff8a3d" }, { color: base }], { duration: 1500, easing: "ease-out" });
    }
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / D), e = 1 - Math.pow(1 - k, 3);
      td.textContent = pre + toAr(Math.round(n * e)) + post;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    /* ضمان: مهما حصل، النص يرجع للقيمة الأصلية بالظبط */
    setTimeout(function () { td.textContent = orig; }, D + 250);
  }

  function initTables() {
    var tables = document.querySelectorAll(".week-table, .catchup-table");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.classList.add("mkr-go");
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(tables, function (t) {
      Array.prototype.forEach.call(t.querySelectorAll("tbody tr"), function (tr, i) {
        tr.style.setProperty("--i", Math.min(i, 8));
      });
      io.observe(t);
    });
    var tot = document.querySelector(".catchup-total");
    if (tot) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io2.unobserve(en.target);
          Array.prototype.slice.call(en.target.querySelectorAll("td"), 1).forEach(countUp);
        });
      }, { threshold: 0.6 });
      io2.observe(tot);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTables);
  } else {
    initTables();
  }
})();
;
/* ==== plan-companion.js ==== */
(function () {
  var KS = "merakmeen-plan-sched", KD = "merakmeen-plan-done", KN = "merakmeen-plan-nudge";
  function iso(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var PW_W = { 0: "صفر", 1: "واحد", 2: "اتنين", 3: "تلاتة", 4: "أربعة", 5: "خمسة", 6: "ستة", 7: "سبعة", 8: "تمانية", 9: "تسعة", 10: "عشرة" };
  function pwNum(n) { return PW_W[n] !== undefined ? PW_W[n] : String(n); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function today() {
    var s = read(KS);
    if (!s || !s.days) return null;
    var d = iso();
    for (var i = 0; i < s.days.length; i++) if (s.days[i].date === d) return s.days[i];
    return null;
  }
  function doneMap() { return read(KD) || {}; }
  function doneList() { var m = doneMap(); return m[iso()] || []; }
  function setDone(arr) { var m = doneMap(); m[iso()] = arr; write(KD, m); }
  var root, pill, panel, body, head;
  function counts(day) {
    var items = (day && day.items) || [], d = doneList();
    var n = items.filter(function (_, i) { return d.indexOf(i) >= 0; }).length;
    return { total: items.length, done: n };
  }
  function paint() {
    var day = today();
    /* الحاجة بتظهر في شاشة الجدول بس — أي شاشة تانية بتخفيها */
    if (document.body.getAttribute("data-view") !== "plan") { if (root) root.hidden = true; try { document.body.classList.remove("pw-on"); } catch (e) {} return; }
    if (!day || !(day.items || []).length) { if (root) root.hidden = true; try { document.body.classList.remove("pw-on"); } catch (e) {} return; }
    if (root) root.hidden = false;
    try { document.body.classList.add("pw-on"); } catch (e) {}
    var c = counts(day);
    pill.textContent = "مهام النهاردة: " + pwNum(c.total) + " — خلصت " + pwNum(c.done);
    var d = doneList(), html = "";
    if (day.review) html += '<p class="pw-rev">النهاردة يوم مراجعة على اللي أخدته في الأسبوع.</p>';
    day.items.forEach(function (it, i) {
      var on = d.indexOf(i) >= 0;
      html += '<label class="pw-item' + (on ? " is-on" : "") + '"><input type="checkbox" data-i="' + i + '"' + (on ? " checked" : "") + '>' +
              '<span class="pw-sub">' + esc(it.sub) + '</span><span class="pw-t">' + esc(it.title) + '</span></label>';
    });
    html += '<p class="pw-sum">' + (c.done ? "خلصت " + pwNum(c.done) + " من " + pwNum(c.total) + " النهاردة" : "لسه ما بدأتش — فاضل " + pwNum(c.total) + " النهاردة") + '</p>';
    body.innerHTML = html;
  }
  function build() {
    if (document.getElementById("pw-root")) return;
    root = document.createElement("div");
    root.id = "pw-root";
    root.className = "pw-root";
    root.innerHTML = '<div class="pw-panel" id="pw-panel" hidden><div class="pw-head"><b>مهام النهاردة</b>' +
                     '<button type="button" class="pw-x" id="pw-x" aria-label="اقفل">×</button></div><div class="pw-body" id="pw-body"></div></div>' +
                     '<button type="button" class="pw-pill" id="pw-pill">مهام النهاردة</button>';
    document.body.appendChild(root);
    pill = document.getElementById("pw-pill");
    panel = document.getElementById("pw-panel");
    body = document.getElementById("pw-body");
    pill.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        paint();
        var ts = document.querySelectorAll(".pw-toast");
        for (var i = 0; i < ts.length; i++) if (ts[i].parentNode) ts[i].parentNode.removeChild(ts[i]);
      }
    });
    document.getElementById("pw-x").addEventListener("click", function () { panel.hidden = true; });
    body.addEventListener("change", function (e) {
      var t = e.target; if (!t || t.type !== "checkbox") return;
      var i = +t.getAttribute("data-i"), d = doneList().slice();
      if (t.checked) { if (d.indexOf(i) < 0) d.push(i); } else { d = d.filter(function (x) { return x !== i; }); }
      setDone(d); paint();
    });
  }
  function nudge() {
    var day = today(); if (!day) return;
    var c = counts(day); if (!c.total) return;
    if (panel && !panel.hidden) return;
    var key = KN + "-" + iso();
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, "1"); } catch (e) {}
    var t = document.createElement("div");
    t.className = "pw-toast";
    t.textContent = c.done ? ("خلصت " + pwNum(c.done) + " من " + pwNum(c.total) + " النهاردة — فاضل " + pwNum(c.total - c.done) + ". كمّل.")
                           : ("فاضل لك " + pwNum(c.total) + " دروس النهاردة. ابدأ بأي واحد فيهم.");
    (root || document.body).appendChild(t);
    setTimeout(function () { t.classList.add("is-out"); }, 6000);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 7000);
  }
  function start() {
    document.addEventListener("mk:plan-made", function () {
      if (!root) build();
      paint();
      setTimeout(nudge, 1200);
    });
    if (!today()) return;
    build(); paint();
    setTimeout(nudge, 2500);
    setInterval(function () {
      var d = today(); if (!d) return;
      paint();
      var c = counts(d);
      if (c.done < c.total && panel && panel.hidden) {
        var t = document.createElement("div");
        t.className = "pw-toast";
        t.textContent = "فاضل لك " + pwNum(c.total - c.done) + " من " + pwNum(c.total) + " النهاردة. خلصت " + pwNum(c.done) + " لحد دلوقتي.";
        (root || document.body).appendChild(t);
        setTimeout(function () { t.classList.add("is-out"); }, 6000);
        setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 7000);
      }
    }, 20 * 60 * 1000);
    document.addEventListener("mk:plan-made", function () {
      if (!root) build();
      paint();
      setTimeout(nudge, 1200);
    });
  }
  document.addEventListener("mk:view", function () { if (root) paint(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
;
/* ==== mk-ai-snippet.js ==== */
/* ===== مساعد مراكم — snippet جاهز للتركيب =====
   يتحط قبل </body> في كل صفحة (أو في القالب المشترك).
   غيّر WORKER_URL لرابط الـWorker.
   مفيش مكتبات خارجية. الفلترة والسقف كله على السيرفر، والعدّاد اللي هنا للعرض بس.
*/
(function () {
  var WORKER_URL = "https://merakmeen-ai.sharafm381.workers.dev";
  var LIMIT = 2;
  if (document.getElementById("mk-ai")) return;

  /* ---- عدّاد الطالب (للعرض) ---- */
  var KEY = "mk_ai_quota";
  function today() {
    return new Date().toISOString().slice(0, 10);
  }
  function getUsed() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (s.d !== today()) return 0;
      return Math.min(LIMIT, parseInt(s.n || 0, 10) || 0);
    } catch (e) {
      return 0;
    }
  }
  function setUsed(n) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ d: today(), n: Math.max(0, Math.min(LIMIT, n)) }));
    } catch (e) {}
  }

  var css = document.createElement("style");
  css.textContent = [
    "#mk-ai-btn{position:fixed;bottom:16px;left:16px;z-index:9998;width:68px;height:68px;border-radius:50%;",
    "background:#2ee6b6;color:#061815;border:0;cursor:pointer;display:flex;flex-direction:column;",
    "align-items:center;justify-content:center;gap:1px;font-family:system-ui,'Cairo',sans-serif;",
    "box-shadow:0 8px 24px rgba(0,0,0,.38);transition:transform .15s}",
    "#mk-ai-btn:hover{transform:scale(1.06)}",
    "#mk-ai-btn b{font-size:11px;font-weight:800;line-height:1}",
    "#mk-ai-btn span{font-size:17px;font-weight:900;line-height:1;letter-spacing:.5px}",
    "#mk-ai-panel{position:fixed;bottom:16px;left:16px;z-index:9999;width:min(360px,92vw);",
    "max-height:min(540px,84vh);display:none;flex-direction:column;background:#0b1f1b;color:#eaf7f3;",
    "border:1px solid #1d4a41;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;",
    "font-family:system-ui,'Cairo',sans-serif;direction:rtl;text-align:right}",
    "#mk-ai-panel.open{display:flex}",
    "#mk-ai-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;",
    "background:#0f2f29;border-bottom:1px solid #1d4a41}",
    "#mk-ai-head .t{font-weight:800;font-size:14px}",
    "#mk-ai-left{font-size:11px;color:#9fd8c8;background:#123a32;border:1px solid #1d4a41;",
    "border-radius:999px;padding:2px 8px;white-space:nowrap}",
    "#mk-ai-close{background:transparent;border:0;color:#9fd8c8;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}",
    "#mk-ai-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:9px;font-size:13.5px;line-height:1.75}",
    ".mk-ai-m{max-width:88%;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-break:break-word}",
    ".mk-ai-u{align-self:flex-start;background:#2ee6b6;color:#061815;border-bottom-left-radius:4px}",
    ".mk-ai-a{align-self:flex-end;background:#14332c;border:1px solid #1d4a41;border-bottom-right-radius:4px}",
    "#mk-ai-form{display:flex;gap:8px;padding:9px;border-top:1px solid #1d4a41;background:#0f2f29}",
    "#mk-ai-in{flex:1;resize:none;height:42px;max-height:100px;background:#08201b;color:#eaf7f3;",
    "border:1px solid #1d4a41;border-radius:10px;padding:9px;font:inherit;font-size:13.5px}",
    "#mk-ai-send{background:#C2410C;color:#fff;border:0;border-radius:10px;padding:0 14px;font:800 13.5px system-ui;cursor:pointer}",
    "#mk-ai-send:disabled{opacity:.5;cursor:default}",
    "#mk-ai-bot{font-style:normal;font-size:10px;font-weight:700;color:#061815;background:#2ee6b6;border-radius:6px;padding:1px 5px;margin-inline-start:6px;vertical-align:middle}",
    "#mk-ai-warn{padding:7px 12px;font-size:11px;color:#c8e6dc;background:#123a32;border-bottom:1px solid #1d4a41;line-height:1.5}",
  ].join("");
  document.head.appendChild(css);

  var wrap = document.createElement("div");
  wrap.id = "mk-ai";
  wrap.innerHTML =
    '<button id="mk-ai-btn" type="button" aria-label="مساعد AI"><b>مساعد</b><span>AI</span></button>' +
    '<div id="mk-ai-panel">' +
    '<div id="mk-ai-head"><span class="t">مساعد مراكم <em id="mk-ai-bot">آلي</em></span><span id="mk-ai-left"></span>' +
    '<button id="mk-ai-close" type="button" aria-label="إغلاق">×</button></div>' +
    '<div id="mk-ai-warn">مساعد آلي، ممكن يغلط. راجع الدرس أو كتاب الوزارة. متكتبش اسمك أو رقمك أو إيميلك هنا.</div>' +
    '<div id="mk-ai-log"></div>' +
    '<form id="mk-ai-form">' +
    '<textarea id="mk-ai-in" placeholder="اكتب سؤالك في الدرس ده…" maxlength="400"></textarea>' +
    '<button id="mk-ai-send" type="submit">اسأل</button>' +
    "</form>" +
    "</div>";
  document.body.appendChild(wrap);

  var btn = wrap.querySelector("#mk-ai-btn");
  var panel = wrap.querySelector("#mk-ai-panel");
  var log = wrap.querySelector("#mk-ai-log");
  var form = wrap.querySelector("#mk-ai-form");
  var input = wrap.querySelector("#mk-ai-in");
  var send = wrap.querySelector("#mk-ai-send");
  var leftEl = wrap.querySelector("#mk-ai-left");
  var started = false;

  function paint() {
    var left = LIMIT - getUsed();
    leftEl.textContent = left > 0 ? "فاضلك " + left + " من " + LIMIT : "خلصت رسايل النهاردة";
    leftEl.dir = "rtl";
    if (left <= 0) {
      send.disabled = true;
      input.disabled = true;
      input.placeholder = "خلصت الـ" + LIMIT + " رسايل بتوع النهاردة. بكرة يرجعوا.";
    }
  }

  function add(text, who) {
    var d = document.createElement("div");
    d.className = "mk-ai-m " + (who === "u" ? "mk-ai-u" : "mk-ai-a");
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  btn.addEventListener("click", function () {
    panel.classList.add("open");
    btn.style.display = "none";
    paint();
    if (!started) {
      started = true;
      add("أهلاً. اسألني في الدرس اللي انت واقف عليه وأنا أجاوبك من الملخص والأسئلة اللي هنا. عندك رسالتين في اليوم.", "a");
    }
    if (!input.disabled) input.focus();
  });
  wrap.querySelector("#mk-ai-close").addEventListener("click", function () {
    panel.classList.remove("open");
    btn.style.display = "flex";
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.dispatchEvent(new Event("submit"));
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q || send.disabled) return;
    add(q, "u");
    input.value = "";
    setUsed(getUsed() + 1);
    paint();
    send.disabled = true;
    var wait = add("…", "a");

    fetch(WORKER_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        q: q,
        page: location.pathname.replace(/^.*\//, "/"),
        subject: (location.pathname.match(/\/lesson-([a-z0-9]+)-\d+(?:\.html)?$/) || [])[1] || null,
      }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        wait.textContent = (d && d.answer) || "مش قادر أرد دلوقتي. جرّب تاني بعد شوية.";
        if (d && typeof d.left === "number") {
          setUsed(LIMIT - d.left);
          paint();
        }
      })
      .catch(function () {
        setUsed(Math.max(0, getUsed() - 1));
        paint();
        wait.textContent = "النت قطع. جرّب تاني.";
      })
      .then(function () {
        if (LIMIT - getUsed() > 0) send.disabled = false;
        if (!input.disabled) input.focus();
      });
  });

  /* الموبايل: خلّي النافذة فوق الكيبورد بدل ما يتغطى */
  function fitViewport() {
    var vv = window.visualViewport;
    var kb = vv ? Math.max(0, window.innerHeight - vv.height - (vv.offsetTop || 0)) : 0;
    var pad = 16 + kb;
    panel.style.bottom = pad + "px";
    btn.style.bottom = pad + "px";
    var avail = (vv ? vv.height : window.innerHeight) - 24;
    panel.style.maxHeight = Math.max(220, Math.min(540, avail)) + "px";
  }
  window.addEventListener("resize", fitViewport);
  window.addEventListener("orientationchange", fitViewport);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitViewport);
    window.visualViewport.addEventListener("scroll", fitViewport);
  }
  input.addEventListener("focus", function () { setTimeout(fitViewport, 250); });
  fitViewport();

  paint();
})();
;
