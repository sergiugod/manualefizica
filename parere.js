/* „Părerea ta contează” pentru manualele interactive de fizică (pagina de start și clasele VII, VIII, IX).
   Același mecanism ca pe pagina de examen la matematică: un script Google Apps Script legat de un tabel Google.
   - comentariile publice se scriu în tabel și apar pe pagină doar după ce autorul bifează „Aprobat”;
   - sugestiile private se scriu în tabel și vin pe e-mailul autorului.
   Cât timp PARERE_URL e gol, secțiunea nu apare (se vede doar cu ?parere=demo, fără trimitere). */
(function () {
  "use strict";
  /* Adresa aplicației web Google Apps Script (Implementare > Aplicație web). Se completează o singură dată. */
  var PARERE_URL = "https://script.google.com/macros/s/AKfycbz6FBuDahH6e8HJ_D0XuyshAEh04xwMqioFIk6yjcv34kovHuCTY21sFOrZYpCVhHVQ/exec";

  var demo = /[?&]parere=demo\b/.test(location.search);
  if (!PARERE_URL && !demo) return;

  /* pagina: „start” pentru pagina de start, „cl6” … „cl12” pentru manuale */
  var m = location.pathname.match(/\/(cl\d+)\//), PAGINA = m ? m[1] : "start", MANUAL = !!m;
  var lang = (document.documentElement.lang || "ro").slice(0, 2);
  if (["ro", "ru", "en"].indexOf(lang) < 0) lang = "ro";

  var T = {
    h: { ro: "Părerea ta contează", ru: "Ваше мнение важно", en: "Your opinion matters" },
    intro: { ro: "Spune-ne ce ți-a folosit, ce nu a fost clar sau ce ar trebui adăugat în manual. Comentariile apar mai jos după o scurtă verificare; sugestiile private ajung direct la autor.", ru: "Расскажите, что было полезно, что непонятно и что стоит добавить в учебник. Комментарии появятся ниже после короткой проверки; личные предложения придут напрямую автору.", en: "Tell us what helped, what was unclear or what should be added to the textbook. Comments appear below after a quick check; private suggestions go straight to the author." },
    tc: { ro: "Comentariu public", ru: "Публичный комментарий", en: "Public comment" },
    ts: { ro: "Sugestie privată", ru: "Личное предложение", en: "Private suggestion" },
    hc: { ro: "Apare pe pagină, cu numele tău (sau „Anonim”), după verificare.", ru: "Появится на странице с вашим именем (или «Аноним») после проверки.", en: "Shown on the page with your name (or “Anonymous”) after review." },
    hs: { ro: "Nu se afișează public. O vede doar autorul.", ru: "Не публикуется. Видит только автор.", en: "Not shown publicly. Only the author sees it." },
    ls: { ro: "Nota ta (opțional)", ru: "Ваша оценка (необязательно)", en: "Your rating (optional)" },
    ln: { ro: "Nume (opțional)", ru: "Имя (необязательно)", en: "Name (optional)" },
    lr: { ro: "Ești…", ru: "Вы…", en: "You are…" },
    lp: { ro: "Despre", ru: "О чём", en: "About" },
    r0: { ro: "— alege —", ru: "— выберите —", en: "— choose —" },
    r1: { ro: "elev", ru: "ученик", en: "student" }, r2: { ro: "profesor", ru: "учитель", en: "teacher" },
    r3: { ro: "părinte", ru: "родитель", en: "parent" }, r4: { ro: "altcineva", ru: "другое", en: "other" },
    p0: { ro: "toate manualele", ru: "все учебники", en: "all textbooks" },
    cl6: { ro: "clasa a VI-a", ru: "6 класс", en: "Grade 6" }, cl7: { ro: "clasa a VII-a", ru: "7 класс", en: "Grade 7" }, cl8: { ro: "clasa a VIII-a", ru: "8 класс", en: "Grade 8" }, cl9: { ro: "clasa a IX-a", ru: "9 класс", en: "Grade 9" },
    cl10: { ro: "clasa a X-a", ru: "10 класс", en: "Grade 10" }, cl11: { ro: "clasa a XI-a", ru: "11 класс", en: "Grade 11" }, cl12: { ro: "clasa a XII-a", ru: "12 класс", en: "Grade 12" },
    lm: { ro: "Mesajul tău", ru: "Ваше сообщение", en: "Your message" },
    send: { ro: "Trimite", ru: "Отправить", en: "Send" },
    ok1: { ro: "Mulțumim! Comentariul va apărea după verificare.", ru: "Спасибо! Комментарий появится после проверки.", en: "Thank you! Your comment will appear after review." },
    ok2: { ro: "Mulțumim! Sugestia a ajuns la autor.", ru: "Спасибо! Предложение отправлено автору.", en: "Thank you! Your suggestion reached the author." },
    okd: { ro: "Previzualizare: mesajul nu a fost trimis.", ru: "Предпросмотр: сообщение не отправлено.", en: "Preview: the message was not sent." },
    short: { ro: "Scrie un mesaj de cel puțin 3 caractere.", ru: "Напишите сообщение не короче 3 символов.", en: "Please write at least 3 characters." },
    wait: { ro: "Așteaptă puțin înainte de un nou mesaj.", ru: "Подождите немного перед новым сообщением.", en: "Please wait a little before another message." },
    err: { ro: "Nu s-a putut trimite. Încearcă mai târziu.", ru: "Не удалось отправить. Попробуйте позже.", en: "Could not send. Please try later." },
    ch: { ro: "Comentarii", ru: "Комментарии", en: "Comments" },
    none: { ro: "Încă nu sunt comentarii. Fii primul!", ru: "Пока нет комментариев. Будьте первым!", en: "No comments yet. Be the first!" },
    anon: { ro: "Anonim", ru: "Аноним", en: "Anonymous" },
    load: { ro: "Se încarcă…", ru: "Загрузка…", en: "Loading…" },
    box: { ro: "Ți-a folosit manualul? Ce să îmbunătățim? Scrie-ne în câteva cuvinte.", ru: "Учебник был полезен? Что улучшить? Напишите нам пару слов.", en: "Did the textbook help? What should we improve? Write us a few words." },
    boxb: { ro: "Lasă un mesaj", ru: "Оставить отзыв", en: "Leave a message" },
    foot: { ro: "Mesajele trimise prin formularul „Părerea ta contează” ajung la autor.", ru: "Сообщения из формы «Ваше мнение важно» приходят автору.", en: "Messages sent through the “Your opinion matters” form reach the author." },
    demo1: { ro: "Simulările m-au ajutat să înțeleg tema. Mulțumesc!", ru: "Симуляции помогли мне понять тему. Спасибо!", en: "The simulations helped me understand the topic. Thank you!" },
    demo2: { ro: "Folosesc figurile interactive la lecție, elevilor le plac.", ru: "Использую интерактивные рисунки на уроке, ученикам нравится.", en: "I use the interactive figures in class and my students like them." }
  };
  var t = function (k) { return T[k][lang]; };
  var ROL = { elev: "r1", profesor: "r2", "părinte": "r3", altcineva: "r4" };

  /* ---------- stiluri ---------- */
  var css = document.createElement("style");
  css.textContent =
    "#parere{margin:44px auto 0;scroll-margin-top:90px}#parere h2{margin:0 0 6px;font-size:clamp(24px,3vw,32px);letter-spacing:-.02em}" +
    "#parere .pintro{color:var(--mut);margin:0 0 16px;max-width:70ch}" +
    "#parere .pgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}@media(max-width:820px){#parere .pgrid{grid-template-columns:1fr}}" +
    "#parere .pcard{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px;box-shadow:var(--sh)}" +
    "#parere .ptype{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:var(--card2);border:1px solid var(--line)}" +
    "#parere .ptype button{border:0;background:none;border-radius:999px;padding:8px 14px;font:700 14px inherit;font-family:inherit;color:var(--mut);cursor:pointer}" +
    "#parere .ptype button.on{background:linear-gradient(110deg,#16b0d4,#1d5fd0);color:#fff}" +
    "#parere .phint{font-size:13.5px;color:var(--mut);margin:8px 0 12px}" +
    "#parere label{display:block;font-weight:700;font-size:13.5px;margin:10px 0 5px}" +
    "#parere .pstars{display:flex;gap:4px}#parere .pstars button{border:0;background:none;font-size:26px;line-height:1;color:var(--line);cursor:pointer;padding:0 2px}#parere .pstars button.on{color:#f59e0b}" +
    "#parere .pprow{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:520px){#parere .pprow{grid-template-columns:1fr}}" +
    "#parere input,#parere select,#parere textarea{width:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:12px;background:var(--field);color:var(--ink);font:inherit;padding:10px 12px}" +
    "#parere textarea{min-height:110px;resize:vertical}#parere .pcnt{text-align:right;font-size:12px;color:var(--mut);margin-top:4px}" +
    "#parere .php{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
    "#parere .psend{margin-top:12px;border:0;border-radius:999px;padding:11px 22px;background:linear-gradient(110deg,#16b0d4,#1d5fd0);color:#fff;font:800 15px inherit;font-family:inherit;cursor:pointer}#parere .psend:disabled{opacity:.6;cursor:default}" +
    "#parere .pmsg{margin-top:10px;font-size:14px;font-weight:600}#parere .pmsg.ok{color:#16a34a}#parere .pmsg.err{color:#dc2626}" +
    "#parere h3{margin:0 0 10px;font-size:18px}#parere .pempty{color:var(--mut);margin:0}" +
    "#parere .pcm{border-top:1px solid var(--line);padding:12px 0}#parere .pcm:first-of-type{border-top:0;padding-top:2px}" +
    "#parere .pcm .h{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin-bottom:3px}#parere .pcm .st{color:#f59e0b;letter-spacing:1px}#parere .pcm small{color:var(--mut)}#parere .pcm p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}" +
    ".plink{display:inline-block;margin-top:6px;font-weight:700;color:inherit}" +
    ".pbox{display:flex;align-items:center;gap:12px 16px;flex-wrap:wrap;margin-top:18px;max-width:620px;padding:12px 14px 12px 16px;border-radius:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".pbox b{font-size:15.5px;margin-right:2px}.pbox span{flex:1 1 260px;font-size:14.5px;line-height:1.45;opacity:.92}" +
    ".pbox a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;background:#fff;color:#0d1b3d;font-weight:800;font-size:14px;text-decoration:none;white-space:nowrap}.pbox a:hover{background:#e8f3ff}";
  document.head.appendChild(css);

  /* ---------- secțiunea ---------- */
  var sec = document.createElement("section");
  sec.id = "parere"; sec.className = "w notr"; sec.setAttribute("translate", "no");
  sec.innerHTML =
    '<h2>💬 ' + t("h") + '</h2><p class="pintro">' + t("intro") + '</p><div class="pgrid">' +
    '<form class="pcard" novalidate><div class="ptype" role="group"></div><p class="phint"></p>' +
    '<label>' + t("ls") + '</label><div class="pstars" role="radiogroup"></div>' +
    '<div class="pprow"><div><label for="pNume">' + t("ln") + '</label><input id="pNume" maxlength="40" autocomplete="off"></div>' +
    '<div><label for="pRol">' + t("lr") + '</label><select id="pRol"></select></div></div>' +
    (MANUAL ? "" : '<label for="pPag">' + t("lp") + '</label><select id="pPag"></select>') +
    '<label for="pMsg">' + t("lm") + '</label><textarea id="pMsg" maxlength="600"></textarea><div class="pcnt">0/600</div>' +
    '<input class="php" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button class="psend" type="submit">' + t("send") + '</button><div class="pmsg" role="status"></div></form>' +
    '<div class="pcard"><h3>' + t("ch") + '</h3><div class="plist"><p class="pempty">' + t("load") + '</p></div></div></div>';
  var $ = function (s) { return sec.querySelector(s); };
  var st = { tip: "comentariu", stele: 0, com: null };

  [["", "r0"], ["elev", "r1"], ["profesor", "r2"], ["părinte", "r3"], ["altcineva", "r4"]].forEach(function (x) {
    var o = document.createElement("option"); o.value = x[0]; o.textContent = t(x[1]); $("#pRol").appendChild(o);
  });
  if (!MANUAL) [["start", "p0"], ["cl6", "cl6"], ["cl7", "cl7"], ["cl8", "cl8"], ["cl9", "cl9"], ["cl10", "cl10"], ["cl11", "cl11"], ["cl12", "cl12"]].forEach(function (x) {
    var o = document.createElement("option"); o.value = x[0]; o.textContent = t(x[1]); $("#pPag").appendChild(o);
  });
  function deseneaza() {
    var ty = $(".ptype"); ty.innerHTML = "";
    [["comentariu", "tc"], ["sugestie", "ts"]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = t(x[1]);
      b.className = st.tip === x[0] ? "on" : ""; b.setAttribute("aria-pressed", st.tip === x[0]);
      b.onclick = function () { st.tip = x[0]; deseneaza(); }; ty.appendChild(b);
    });
    $(".phint").textContent = st.tip === "comentariu" ? t("hc") : t("hs");
    var s = $(".pstars"); s.innerHTML = "";
    for (var i = 1; i <= 5; i++) (function (i) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = "★"; b.className = i <= st.stele ? "on" : "";
      b.setAttribute("aria-label", i + "/5"); b.onclick = function () { st.stele = st.stele === i ? 0 : i; deseneaza(); }; s.appendChild(b);
    })(i);
  }
  function lista() {
    var L = $(".plist"); L.innerHTML = "";
    var p = document.createElement("p"); p.className = "pempty";
    if (st.com === null) { p.textContent = t("load"); L.appendChild(p); return; }
    if (!st.com.length) { p.textContent = t("none"); L.appendChild(p); return; }
    st.com.forEach(function (c) {
      var d = document.createElement("div"); d.className = "pcm";
      var h = document.createElement("div"); h.className = "h";
      var b = document.createElement("b"); b.textContent = c.n || t("anon"); h.appendChild(b);
      var n = Math.max(0, Math.min(5, Number(c.s) || 0));
      if (n) { var sp = document.createElement("span"); sp.className = "st"; sp.textContent = new Array(n + 1).join("★"); sp.setAttribute("aria-label", n + "/5"); h.appendChild(sp); }
      var rol = ROL[c.r] ? t(ROL[c.r]) : c.r, pag = !MANUAL && T[c.p] && c.p !== "start" ? t(c.p) : "";
      var sm = document.createElement("small"); sm.textContent = [rol, pag, c.d].filter(Boolean).join(" · "); h.appendChild(sm);
      d.appendChild(h);
      var q = document.createElement("p"); q.textContent = c.m; d.appendChild(q); L.appendChild(d);
    });
  }
  function incarca() {
    if (demo && !PARERE_URL) { st.com = [{ n: "Ion", s: 5, r: "elev", p: "cl8", d: "20.12.2026", m: t("demo1") }, { n: "", s: 4, r: "profesor", p: "cl7", d: "19.12.2026", m: t("demo2") }]; lista(); return; }
    fetch(PARERE_URL + (MANUAL ? "?pagina=" + PAGINA : ""))
      .then(function (r) { return r.json(); })
      .then(function (j) { st.com = (j && j.comments) || []; lista(); })
      .catch(function () { st.com = []; lista(); });
  }
  function spune(k, c) { var s = $(".pmsg"); s.textContent = t(k); s.className = "pmsg " + c; }
  $("#pMsg").addEventListener("input", function () { $(".pcnt").textContent = this.value.length + "/600"; });
  $("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("#pMsg").value.trim(), ult = 0;
    try { ult = Number(localStorage.getItem("manfiz-parere")) || 0; } catch (x) {}
    if (msg.length < 3) { spune("short", "err"); return; }
    if (Date.now() - ult < 60000) { spune("wait", "err"); return; }
    var corp = { type: st.tip, stars: st.stele, name: $("#pNume").value.trim(), role: $("#pRol").value, message: msg,
      lang: lang, pagina: MANUAL ? PAGINA : $("#pPag").value, website: $(".php").value };
    function gata() {
      try { localStorage.setItem("manfiz-parere", String(Date.now())); } catch (x) {}
      $("#pMsg").value = ""; $(".pcnt").textContent = "0/600"; st.stele = 0; deseneaza();
      spune(!PARERE_URL ? "okd" : st.tip === "comentariu" ? "ok1" : "ok2", "ok");
    }
    if (!PARERE_URL) { gata(); try { localStorage.removeItem("manfiz-parere"); } catch (x) {} return; }
    var btn = $(".psend"); btn.disabled = true;
    fetch(PARERE_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(corp) })
      .then(function () { btn.disabled = false; gata(); })
      .catch(function () { btn.disabled = false; spune("err", "err"); });
  });
  deseneaza();

  /* ---------- așezarea în pagină ---------- */
  function porneste() {
    var foot = document.querySelector("footer.foot");
    if (!foot) return;
    foot.parentNode.insertBefore(sec, foot);
    /* rândul din subsol: legătura spre formular și precizarea că mesajele ajung la autor */
    var fw = foot.querySelector(".w") || foot, p = document.createElement("p");
    p.className = "small notr"; p.setAttribute("translate", "no");
    var a = document.createElement("a"); a.href = "#"; a.className = "plink"; a.textContent = "💬 " + t("h");
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (MANUAL && location.hash.length > 1) { mergiLa = true; location.hash = ""; }   // la cuprins, unde stă formularul
      else sec.scrollIntoView({ behavior: "smooth" });
    });
    p.appendChild(document.createTextNode(t("foot") + " ")); p.appendChild(a); fw.appendChild(p);
    /* pe pagina de start: caseta din partea de sus, sub butoanele claselor */
    var bt = !MANUAL && document.querySelector('.hub-hero a.btn.ghost');
    if (bt && bt.parentNode) {
      var box = document.createElement("div"); box.className = "pbox notr"; box.setAttribute("translate", "no");
      var bb = document.createElement("b"); bb.textContent = "💬 " + t("h");
      var bs = document.createElement("span"); bs.appendChild(bb); bs.appendChild(document.createTextNode(" " + t("box")));
      var ba = document.createElement("a"); ba.href = "#parere"; ba.textContent = t("boxb");
      ba.addEventListener("click", function (e) { e.preventDefault(); sec.scrollIntoView({ behavior: "smooth" }); setTimeout(function () { var m = sec.querySelector("#pMsg"); if (m) m.focus({ preventScroll: true }); }, 500); });
      box.appendChild(bs); box.appendChild(ba);
      bt.parentNode.parentNode.insertBefore(box, bt.parentNode.nextSibling);
    }
    vizibil(); incarca();
  }
  /* în manuale formularul stă pe pagina cu cuprinsul; pe pagina de start, mereu */
  var mergiLa = false;
  function vizibil() {
    sec.hidden = MANUAL && location.hash.length > 1;
    if (mergiLa && !sec.hidden) { mergiLa = false; setTimeout(function () { sec.scrollIntoView({ behavior: "smooth" }); }, 60); }
  }
  window.addEventListener("hashchange", vizibil);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", porneste); else porneste();
})();
