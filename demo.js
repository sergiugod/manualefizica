/* Regimul de profesor, comun tuturor claselor:
   1) răspunsurile și rezolvările apar numai când profesorul apasă un buton (rezolvările și pas cu pas);
   2) „Prezentare la tablă”: lecția se arată bloc cu bloc, pe tot ecranul, cu litere mari. */
(function () {
  var L = document.documentElement.lang || "ro", view = document.getElementById("view"); if (!view) return;
  var T = function (ro, ru, en) { return L === "ru" ? ru : L === "en" ? en : ro; }, prof = function () { return document.body.classList.contains("prof-on"); };
  var TX = {
    ar: T("Arată răspunsul", "Показать ответ", "Show the answer"), as: T("Ascunde răspunsul", "Скрыть ответ", "Hide the answer"),
    pas: T("Pasul următor", "Следующий шаг", "Next step"), tot: T("Arată toată rezolvarea", "Показать всё решение", "Show the whole solution"), asc: T("Ascunde rezolvarea", "Скрыть решение", "Hide the solution"),
    dz: T("Arată dezlegarea", "Показать разгадку", "Show the solution"),
    ban: T("Regim profesor: răspunsurile și rezolvările apar numai când apeși butonul lor, iar progresul nu se înregistrează.", "Режим учителя: ответы и решения появляются только по нажатию кнопки, прогресс не записывается.", "Teacher mode: answers and solutions appear only when you press their button, and progress is not recorded."),
    pr: T("Prezentare la tablă", "Показ на доске", "Present on the board"), in: T("Înapoi", "Назад", "Back"), ur: T("Înainte", "Вперёд", "Next"), ie: T("Închide", "Закрыть", "Close"),
    mic: T("Litere mai mici", "Буквы мельче", "Smaller text"), mare: T("Litere mai mari", "Буквы крупнее", "Larger text"), aj: T("Săgețile ← → de pe tastatură schimbă pagina, Esc închide.", "Стрелки ← → на клавиатуре меняют страницу, Esc закрывает.", "The ← → keys change the page, Esc closes.")
  };
  var css = document.createElement("style");
  css.textContent = ".vr{margin:12px 0 0}.vr .btn+.btn{margin-left:8px}.vr [hidden],.expl[hidden]{display:none!important}" +
    ".prof-on .rez.dm-pasi>div:not(:first-child) p:not(.vz){visibility:hidden}.prof-on .box.dezl.dm-dz:not(.vz)>*:not(h4):not(.vr),.prof-on .box.dezl.dm-dz.vz>.vr{display:none!important}" +
    ".dm-asc{display:none!important}body.demo{background:var(--bg);padding:0 0 84px!important;margin:0;min-height:100vh}" +
    "body.demo .dm-cale{display:block!important;position:static!important;max-width:none!important;width:auto!important;max-height:none!important;height:auto!important;overflow:visible!important;margin:0!important;padding:0!important;border:0!important;transform:none!important;box-shadow:none!important;background:transparent!important}" +
    "body.demo .chev,body.demo .plt.gen{display:none!important}body.demo .dm-tinta{display:block!important;width:min(1080px,calc(100vw - 24px));margin-left:auto!important;margin-right:auto!important;max-width:none!important}body.demo .insg.dm-tinta{display:flex!important}" +
    ".dm-cap{position:sticky;top:0;z-index:60;display:flex;gap:14px;align-items:center;padding:10px 20px;background:#0b1d4d;color:#fff;font:700 16px Inter,system-ui,sans-serif;margin-bottom:18px}.dm-cap b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dm-cap small{opacity:.8;font-weight:600}" +
    ".dm-bara{position:fixed;left:0;right:0;bottom:0;z-index:61;display:flex;gap:10px;align-items:center;justify-content:center;padding:12px 16px;background:rgba(11,29,77,.96)}.dm-bara button{min-height:48px;padding:10px 20px;border:0;border-radius:14px;font:800 17px Inter,system-ui,sans-serif;cursor:pointer;background:#fff;color:#0b1d4d}.dm-bara .dm-n{background:linear-gradient(135deg,#ffe08a,#ffb703)}.dm-bara button:disabled{opacity:.4;cursor:default}.dm-bara .dm-l{min-width:52px;padding:10px 12px;background:#24408a;color:#fff}.dm-bara .dm-x{background:#c92a2a;color:#fff}.dm-bara span{color:#fff;font:800 17px Inter,system-ui,sans-serif;min-width:74px;text-align:center}" +
    "@media(max-width:640px){.dm-bara{gap:6px;padding:10px 8px}.dm-bara button{padding:10px 12px;font-size:15px}.dm-bara .dm-l{display:none}.dm-cap small{display:none}}";
  document.head.appendChild(css);
  var but = function (t, c, f) { var b = document.createElement("button"); b.type = "button"; b.className = (c || "btn alt") + " notr"; b.textContent = t; b.onclick = f; return b; };
  var cutie = function () { var d = document.createElement("div"); d.className = "vr prof-only notr"; return d; };

  /* ---------- 1. Răspunsurile la apăsarea butonului ---------- */
  function pregateste() {
    view.querySelectorAll(".expl.prof-only").forEach(function (e) {
      var d = cutie(), b = but(TX.ar, "btn alt", function () { e.hidden = !e.hidden; b.textContent = e.hidden ? TX.ar : TX.as; });
      d.classList.remove("notr"); e.classList.remove("prof-only"); e.hidden = true; e.parentNode.insertBefore(d, e); d.appendChild(b); d.appendChild(e);
    });
    view.querySelectorAll(".rez:not(.dm-pasi)").forEach(function (r) {
      if (r.closest(".rz,.fbk,.exr-r,details")) return; r.classList.add("dm-pasi");
      var P = [].slice.call(r.querySelectorAll(":scope>div:not(:first-child) p")), d = cutie();
      var st = function () { var n = P.filter(function (p) { return !p.classList.contains("vz"); }).length; a.disabled = b.disabled = !n; c.hidden = n === P.length; };
      var a = but(TX.pas, "btn primary", function () { var p = P.find(function (q) { return !q.classList.contains("vz"); }); if (p) p.classList.add("vz"); st(); });
      var b = but(TX.tot, "btn alt", function () { P.forEach(function (p) { p.classList.add("vz"); }); st(); });
      var c = but(TX.asc, "btn alt", function () { P.forEach(function (p) { p.classList.remove("vz"); }); st(); });
      d.appendChild(a); d.appendChild(b); d.appendChild(c); r.parentNode.insertBefore(d, r.nextSibling); st();
    });
    view.querySelectorAll(".box.dezl:not(.dm-dz)").forEach(function (z) { z.classList.add("dm-dz"); var d = cutie(); d.appendChild(but(TX.dz, "btn primary", function () { z.classList.add("vz"); })); z.appendChild(d); });
    var s = view.querySelector("[data-split]"); if (s && !view.querySelector(".dm-start") && document.getElementById("s-invata")) { var b = but(TX.pr, "splitb prof-only dm-start", porneste); s.parentNode.insertBefore(b, s.nextSibling); }
  }

  /* ---------- 2. Prezentarea la tablă ---------- */
  var S = [], k = 0, z = 1, cap, bara, nr, bI, bU, unde = 0;
  function curata() { document.querySelectorAll(".dm-asc,.dm-cale,.dm-tinta").forEach(function (e) { e.classList.remove("dm-asc", "dm-cale", "dm-tinta"); e.style.zoom = e.style.width = e.style.marginTop = ""; }); }
  function arata(n) {
    k = Math.max(0, Math.min(S.length - 1, n)); curata(); var e = S[k]; e.classList.add("dm-tinta"); e.classList.remove("strans"); [].forEach.call(e.querySelectorAll(".strans"), function (q) { q.classList.remove("strans"); });
    for (var x = e; x !== document.body; x = x.parentElement) { if (x !== e) x.classList.add("dm-cale"); [].forEach.call(x.parentElement.children, function (f) { if (f !== x && f !== cap && f !== bara && !/^(SCRIPT|STYLE|DIALOG)$/.test(f.tagName)) f.classList.add("dm-asc"); }); }
    // lățimea blocului se alege astfel încât literele să iasă cât mai mari și totul să încapă pe ecran
    var loc = innerHeight - 84 - cap.offsetHeight - 40, bun = 0, lat = 1080, H = 0;
    if (innerWidth >= 800) [1080, 960, 840, 720, 620].forEach(function (w) { e.style.width = w + "px"; var h = e.offsetHeight, m = Math.min(2.1, loc / Math.max(h, 1), (innerWidth - 48) / w); if (m > bun + .02) { bun = m; lat = w; H = h; } });
    if (bun) { var m = Math.max(1, bun) * z; if (bun < 1) lat = Math.min(1080, innerWidth - 48); if (m * lat > innerWidth - 24) lat = Math.floor((innerWidth - 24) / m); e.style.width = lat + "px"; e.style.zoom = m.toFixed(3); e.style.top = ""; e.style.setProperty("margin-top", Math.max(0, (loc - H * m) / 2.6 / m) + "px", "important"); } else { e.style.width = ""; e.style.zoom = z; }
    nr.textContent = (k + 1) + " / " + S.length; bI.disabled = !k; bU.disabled = k === S.length - 1; scrollTo(0, 0);
  }
  function taste(ev) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) return;
    if (ev.key === "ArrowRight" || ev.key === "PageDown") { ev.preventDefault(); arata(k + 1); } else if (ev.key === "ArrowLeft" || ev.key === "PageUp") { ev.preventDefault(); arata(k - 1); } else if (ev.key === "Escape") inchide();
  }
  function ecran() { if (!document.fullscreenElement) inchide(); }
  function redim() { arata(k); }
  function porneste() {
    S = [].slice.call(document.querySelectorAll("#s-invata>*")).filter(function (e) { return !e.matches(".plbar,.insg"); });
    S = S.concat([].slice.call(document.querySelectorAll("#s-intrebari .item,#s-probleme .item"))); if (!S.length) return; unde = scrollY; z = 1; k = 0;
    var t = view.querySelector("h1"); cap = document.createElement("div"); cap.className = "dm-cap notr"; cap.innerHTML = "<b></b><small></small>"; cap.firstChild.textContent = t ? t.textContent : ""; cap.lastChild.textContent = TX.aj;
    bara = document.createElement("div"); bara.className = "dm-bara notr"; nr = document.createElement("span");
    bI = but("← " + TX.in, "", function () { arata(k - 1); }); bU = but(TX.ur + " →", "dm-n", function () { arata(k + 1); });
    var a = but("A−", "dm-l", function () { z = Math.max(.7, z - .1); arata(k); }), b = but("A+", "dm-l", function () { z = Math.min(1.8, z + .1); arata(k); }), x = but(TX.ie, "dm-x", inchide); a.setAttribute("aria-label", TX.mic); b.setAttribute("aria-label", TX.mare);
    [a, b, bI, nr, bU, x].forEach(function (e) { bara.appendChild(e); }); document.body.insertBefore(cap, document.body.firstChild); document.body.appendChild(bara); document.body.classList.add("demo");
    document.addEventListener("keydown", taste); addEventListener("resize", redim); arata(0);
    var d = document.documentElement; if (d.requestFullscreen) d.requestFullscreen().then(function () { document.addEventListener("fullscreenchange", ecran); }).catch(function () {});
  }
  function inchide() {
    if (!document.body.classList.contains("demo")) return; document.removeEventListener("fullscreenchange", ecran); document.removeEventListener("keydown", taste); removeEventListener("resize", redim);
    curata(); cap.remove(); bara.remove(); document.body.classList.remove("demo"); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); scrollTo(0, unde);
  }
  addEventListener("hashchange", inchide);

  var ban = document.querySelector(".vzb.prof-only"); if (ban) { ban.classList.add("notr"); ban.textContent = TX.ban; }
  var astept = 0; new MutationObserver(function () { if (!astept) { astept = 1; requestAnimationFrame(function () { astept = 0; pregateste(); }); } }).observe(view, { childList: true, subtree: true });
  pregateste();
})();
