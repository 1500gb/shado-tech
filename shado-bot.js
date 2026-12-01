/* SHADO TECH auto-reply bot. One file, no libraries, no server, no tracking.
   Install: upload this file next to the page, add before </body>:
   <script src="shado-bot.js" defer></script>
   Edit only the CONFIG block. Answers are fixed text, nothing leaves the visitor's browser. */
(function () {
  var CONFIG = {
    name: "مساعد شادو تك",
    downloadUrl: window.SHADO_DL || "",   // رابط التحميل (فاضي = البوت يقول "الرابط هيتضاف قريب")
    contactUrl: "mailto:shadotech@1500gb.com",    // واتساب أو إيميل الدعم، مثال: https://wa.me/20XXXXXXXXXX
    color: "#0f766e"
  };
  var LINK = function (u, t) { return u && /^(https?:|mailto:)/i.test(u) ? '<a href="' + u + '" target="_blank" rel="noopener">' + t + "</a>" : ""; };
  var FAQ = [
    { k: ["سعر","بكام","كام","فلوس","مجاني","مجانى","ببلاش","اشتراك","تكلفة","price","free","cost"],
      a: "شادو تك مجاني بالكامل، من غير اشتراك ومن غير أي رسوم." },
    { k: ["ايه","إيه","what","برنامج","بيعمل","بتعمل","مميزات","شادو تك","about"],
      a: "شادو تك برنامج ويندوز لإدارة ورش ومحلات الصيانة: استلام الأجهزة وتذاكرها، التسليم والتسوية، العملاء والديون، الحسابات والتقارير. بالعربي والإنجليزي، والعملة بتختارها أنت أول مرة." },
    { k: ["تحميل","نزل","حمل","احمله","حمله","منين","رابط","لينك","link","download","install","تثبيت","اجيبه","أجيبه"],
      a: "التحميل: " + (CONFIG.downloadUrl ? LINK(CONFIG.downloadUrl, "اضغط هنا") : "الرابط هيتضاف قريب.") + " بيشتغل على ويندوز." },
    { k: ["ويندوز","windows","موبايل","اندرويد","ايفون","ماك","mac","linux","لينكس","نظام"],
      a: "حاليًا شادو تك للويندوز بس. مفيش نسخة موبايل أو ماك دلوقتي." },
    { k: ["امان","أمان","بيانات","تشفير","كلمة السر","سرقة","خصوصية","safe","secure","privacy"],
      a: "بياناتك مشفّرة على جهازك، مش على سيرفر حد، ومحمية بكلمة سر وكود استرجاع." },
    { k: ["نسخ احتياطي","باك اب","backup","احتياطي","ضاع","ضياع","استرجاع","نسيت","باسورد","password","كود"],
      a: "النسخة الاحتياطية المشفرة من الإعدادات، قسم البيانات، زر «نسخ احتياطي الآن». لو نسيت كلمة السر اضغط «نسيت كلمة السر؟» في شاشة الدخول وادخل كود الاسترجاع، واحتفظ بالكود بعيد عن الجهاز." },
    { k: ["عربي","english","انجليزي","لغة","language"],
      a: "الواجهة عربي وإنجليزي بتتغير فورًا من الإعدادات، وفيه سمة فاتحة وداكنة." },
    { k: ["انترنت","نت","اوفلاين","offline","internet"],
      a: "معنديش معلومة مؤكدة عن الإنترنت أثناء الاستخدام. اللي أعرفه إن بياناتك بتتحفظ على جهازك مش على سيرفر." },
    { k: ["مشكلة","بيهنج","عطل","خطأ","error","bug","مش شغال","دعم","تواصل","support","contact","اكلم","رقم"],
      a: "آسفين على المشكلة. جوه البرنامج فيه زر «مشكلة أو اقتراح»، ابعت منه وصف بسيط لإيه اللي حصل" + (CONFIG.contactUrl ? " أو من هنا: " + LINK(CONFIG.contactUrl, "التواصل مع الدعم") : ".") },
    { k: ["مرحبا","اهلا","أهلا","السلام","هاي","hello","hi","ازيك","صباح","مساء"],
      a: "أهلاً بيك! اسألني عن شادو تك: السعر، التحميل، الأمان، أو أي حاجة." }
  ];
  var FALLBACK = "مش متأكد إني فهمت. جرّب تسأل عن: السعر، التحميل، الأمان، النسخ الاحتياطي." +
    (CONFIG.contactUrl ? " أو " + LINK(CONFIG.contactUrl, "كلم الدعم") + "." : "");
  var CHIPS = ["السعر؟","أحمّله منين؟","بياناتي آمنة؟","بيشتغل على إيه؟"];

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/[\u060C\u061B\u061F]/g, " ").replace(/[^\u0600-\u06FFa-z0-9 ]/g, " ");
  }
  function answer(q) {
    var n = " " + norm(q) + " ", best = null, bs = 0;
    FAQ.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) { var k = norm(w).trim(), hit = k.length > 3 ? n.indexOf(k) > -1 : new RegExp("(^| )(ال|ب|ل|و)?" + k + "( |$)").test(n); if (hit) s += k.length > 3 ? 2 : 1; });
      if (s > bs) { bs = s; best = f; }
    });
    return best ? best.a : FALLBACK;
  }

  var css = "#sb-b{position:fixed;bottom:20px;left:20px;z-index:99999;width:56px;height:56px;border-radius:50%;border:0;background:" + CONFIG.color + ";color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}" +
    "#sb-w{position:fixed;bottom:86px;left:20px;z-index:99999;width:min(340px,calc(100vw - 40px));height:min(460px,70vh);background:#fff;color:#111;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font:15px/1.6 Tahoma,Arial,sans-serif;direction:rtl}" +
    "#sb-w header{background:" + CONFIG.color + ";color:#fff;padding:12px 14px;font-weight:bold}" +
    "#sb-m{flex:1;overflow:auto;padding:10px;background:#f4f6f7}" +
    ".sb-r{margin:6px 0;padding:8px 11px;border-radius:12px;max-width:85%;word-wrap:break-word}" +
    ".sb-bot{background:#fff;border:1px solid #dde}.sb-me{background:" + CONFIG.color + ";color:#fff;margin-right:auto;margin-left:0}" +
    "#sb-c{padding:6px 8px;display:flex;flex-wrap:wrap;gap:6px;background:#f4f6f7}" +
    "#sb-c button{border:1px solid " + CONFIG.color + ";background:#fff;color:" + CONFIG.color + ";border-radius:14px;padding:3px 10px;cursor:pointer;font:inherit;font-size:13px}" +
    "#sb-f{display:flex;border-top:1px solid #ddd}#sb-f input{flex:1;border:0;padding:11px;font:inherit;outline:0}" +
    "#sb-f button{border:0;background:" + CONFIG.color + ";color:#fff;padding:0 16px;cursor:pointer;font:inherit}";

  function init() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement("button"); b.id = "sb-b"; b.type = "button"; b.setAttribute("aria-label", CONFIG.name); b.textContent = "💬";
    var w = document.createElement("div"); w.id = "sb-w";
    w.innerHTML = '<header></header><div id="sb-m"></div><div id="sb-c"></div><form id="sb-f"><input maxlength="200" placeholder="اكتب سؤالك..." aria-label="سؤالك"><button>إرسال</button></form>';
    w.firstChild.textContent = CONFIG.name;
    document.body.appendChild(w); document.body.appendChild(b);
    var m = w.querySelector("#sb-m"), c = w.querySelector("#sb-c"), f = w.querySelector("#sb-f"), i = f.querySelector("input");
    function add(html, me) {
      var d = document.createElement("div"); d.className = "sb-r " + (me ? "sb-me" : "sb-bot");
      if (me) d.textContent = html; else d.innerHTML = html; /* html only from FAQ above, user text never as HTML */
      m.appendChild(d); m.scrollTop = m.scrollHeight;
    }
    function ask(q) { q = q.trim(); if (!q) return; add(q, true); setTimeout(function () { add(answer(q)); }, 300); }
    CHIPS.forEach(function (t) { var x = document.createElement("button"); x.type = "button"; x.textContent = t; x.onclick = function () { ask(t); }; c.appendChild(x); });
    f.onsubmit = function (e) { e.preventDefault(); ask(i.value); i.value = ""; };
    var first = true;
    b.onclick = function () {
      var o = w.style.display === "flex"; w.style.display = o ? "none" : "flex";
      if (!o && first) { first = false; add("أهلاً بيك! أنا مساعد شادو تك. اسألني عن السعر أو التحميل أو الأمان."); }
      if (!o) i.focus();
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.ShadoBotAnswer = answer; /* for tests */
})();
