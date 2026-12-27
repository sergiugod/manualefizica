/* Harta mentală a capitolului + casetele „Știai că…?” și „Fii în siguranță”. Fișier comun tuturor claselor; datele stau în clN/assets/plus-date.js.
   Se încarcă după conținutul temelor și înainte de app.js. */
(() => {
  const L = { ro: 0, ru: 1, en: 2 }[window.I18N ? window.I18N.limba : "ro"] || 0, M = MANUAL, H = window.HARTA_DATE || {}, X = window.CASETE || {};
  const z = (v) => (Array.isArray(v) ? v[L] : v);
  const TX = {
    kick: ["Harta capitolului", "Карта главы", "Chapter map"], h2: ["Toate noțiunile într-o hartă mentală", "Все понятия на одной карте", "All the ideas in one mind map"],
    p: ["Fiecare ramură adună noțiuni de același tip. Treci cu mouse-ul peste o casetă ca să vezi pe scurt ideea. Apasă pe ea ca să se deschidă explicația detaliată.", "Каждая ветвь собирает понятия одного типа. Наведи мышь на карточку, чтобы увидеть мысль коротко. Нажми на неё, чтобы открыть подробное объяснение.", "Each branch gathers ideas of the same type. Move the mouse over a box to see the idea in short. Click it to open the detailed explanation."],
    des: ["Desface tot", "Раскрыть всё", "Expand all"], res: ["Restrânge tot", "Свернуть всё", "Collapse all"], tema: ["Deschide tema", "Открыть тему", "Open lesson"]
  };
  /* legăturile cu temele se fac înainte de inserarea casetelor, ca numerele blocurilor să rămână cele din conținut */
  Object.values(H).forEach((d) => d.r.forEach((r) => r.n.forEach((n) => { const v = (M.teme[n.t] || {}).invata || []; n.B = [].concat(n.b == null ? [] : n.b).map((i) => v[i]).filter(Boolean); n.G = n.g == null ? null : v[n.g]; })));
  /* etichetele casetelor stau și aici, ca să nu depindă de un dicționar vechi păstrat de browser */
  const ET_ = window.I18N && { ru: { "Știai că…?": "Знаешь ли ты, что…?", "Fii în siguranță": "Береги себя" }, en: { "Știai că…?": "Did you know…?", "Fii în siguranță": "Stay safe" } }[window.I18N.limba];
  if (ET_) window.I18N.adauga(ET_);
  if (window.REF) window.REF();      // fotografiile și exemplele adăugate la un capitol refăcut
  /* Casetele: prima „Știai că…?” după prima verificare din temă, a doua după primul exemplu rezolvat, siguranța înainte de „Reține” */
  Object.entries(X).forEach(([t, c]) => {
    const v = (M.teme[t] || {}).invata; if (!v) return;
    const pune = (i, tip, q) => v.splice(i, 0, { t: tip, titlu: z(q[0]), h: `<p>${z(q[1])}</p>` }), pr = (k) => v.findIndex((b) => b.t === k);
    const v0 = v.slice(), sfarsit = () => { const r = pr("ret"); return r < 0 ? v.length : r; };
    /* a treia casetă și următoarele: după blocul cerut (q[2]) sau în mijlocul celei mai lungi porțiuni fără casete */
    const loc = () => { let b = -1, d = 0; for (let k = 1; k < sfarsit(); k++) { if (["exemplu", "fbox", "sim", "stop", "fig"].includes((v[k] || {}).t) && v[k - 1].t !== "exemplu") continue; let m = 99; v.forEach((x, j) => { if (x.t === "stiai") m = Math.min(m, Math.abs(j < k ? k - j : j + 1 - k)); }); m = Math.min(m, k + 1); if (m > d) { d = m; b = k; } } return b < 0 ? sfarsit() : b; };
    (c.s || []).forEach((q, i) => { if (q[2] != null && v0[q[2]]) { let k = v.indexOf(v0[q[2]]) + 1; while (v[k] && v[k].t === "stiai") k++; return pune(k, "stiai", q); } if (i > 1) return pune(loc(), "stiai", q); let p = pr(i ? "exemplu" : "stop"); if (p < 0) p = pr(i ? "exp" : "sim"); if (p < 0) p = Math.floor(v.length / 2); while (v[p + 1] && ["exemplu", "stiai", "fbox"].includes(v[p + 1].t)) p++; pune(p + 1, "stiai", q); });
    (c.g || []).forEach((q) => { let p = v.length - 1; while (p > 0 && v[p].t !== "ret") p--; pune(p > 0 ? p : v.length, "sig", q); });
  });
  /* Lucrarea de laborator de pe FizicaLab: tema (p.tema) trimite spre pagina ei, înainte de „Reține” */
  const LUCR = ["Deschide lucrarea", "Открыть работу", "Open the work"][L];
  Object.entries(M.pagini || {}).forEach(([id, p]) => { const v = p.tema && (M.teme[p.tema] || {}).invata; if (!v) return; let k = v.findIndex((b) => b.t === "ret"); if (k < 0) k = v.length; v.splice(k, 0, { t: "p", real: p.profil === "real" || undefined, h: `<b>${p.titlu}.</b> ${p.desc} <a class="btn alt sm" href="#${id}">${LUCR} →</a>` }); });
  /* Spectrul luminii vizibile cu ajutorul de memorie: ROGVAIV / Каждый охотник желает знать… / ROY G. BIV.
     window.SPECTRU = { tema: { inainte: id-ul figurii înaintea căreia se pune, um: true pentru micrometri } } */
  const SPN = [["roșu", "красный", "red"], ["oranj", "оранжевый", "orange"], ["galben", "жёлтый", "yellow"], ["verde", "зелёный", "green"], ["albastru", "голубой", "blue"], ["indigo", "синий", "indigo"], ["violet", "фиолетовый", "violet"]];
  const SPL = [["R", "O", "G", "V", "A", "I", "V"], ["К", "О", "Ж", "З", "Г", "С", "Ф"], ["R", "O", "Y", "G", "B", "I", "V"]][L], SPV = ["Каждый", "охотник", "желает", "знать,", "где", "сидит", "фазан"];
  const SPC = ["#e11d1d", "#f97316", "#facc15", "#22a447", "#22b8e6", "#2f4fe0", "#7c2fd0"];
  const SPD = [
    ["Are cea mai mare lungime de undă și cea mai mică frecvență din lumina vizibilă. Exemple: semaforul roșu, indicatorul laser (650 nm).", "Самая большая длина волны и самая малая частота в видимом свете. Примеры: красный сигнал светофора, лазерная указка (650 нм).", "It has the longest wavelength and the lowest frequency in visible light. Examples: a red traffic light, a laser pointer (650 nm)."],
    ["Este culoarea semnalizatoarelor de la mașini și a jarului încins.", "Цвет указателей поворота у машин и раскалённых углей.", "It is the colour of car indicators and of glowing embers."],
    ["Lămpile cu sodiu de pe străzi emit aproape numai lumină galbenă, cu λ ≈ 589 nm.", "Уличные натриевые лампы излучают почти только жёлтый свет с λ ≈ 589 нм.", "Sodium street lamps emit almost only yellow light, with λ ≈ 589 nm."],
    ["Ziua ochiul este cel mai sensibil la verde, în jur de 555 nm. De aceea vestele de protecție sunt galben-verzui.", "Днём глаз чувствительнее всего к зелёному, около 555 нм. Поэтому защитные жилеты жёлто-зелёные.", "In daylight the eye is most sensitive to green, around 555 nm. That is why safety vests are yellow-green."],
    ["Este albastrul deschis, spre turcoaz. Semaforul „verde” bate puțin spre el, ca să-l deosebească și oamenii care confundă roșul cu verdele.", "Светло-синий, ближе к бирюзовому. «Зелёный» сигнал светофора немного голубоватый, чтобы его отличали и люди, путающие красный с зелёным.", "This is the lighter, turquoise blue. The green traffic light leans towards it, so that people who confuse red and green can tell it apart."],
    ["Este albastrul închis. LED-ul alb conține de fapt un LED albastru de circa 450 nm, acoperit cu un strat galben.", "Тёмно-синий. Белый светодиод — это на самом деле синий, около 450 нм, покрытый жёлтым слоем.", "This is the deep blue. A white LED is in fact a blue LED of about 450 nm covered with a yellow layer."],
    ["Are cea mai mică lungime de undă și cea mai mare frecvență din lumina vizibilă. După el urmează ultravioletul, pe care nu îl vedem.", "Самая малая длина волны и самая большая частота в видимом свете. Дальше идёт ультрафиолет, который мы не видим.", "It has the shortest wavelength and the highest frequency in visible light. Beyond it comes ultraviolet, which we cannot see."]];
  Object.entries(window.SPECTRU || {}).forEach(([t, o]) => {
    const v = (M.teme[t] || {}).invata, IX = window.IX; if (!v || !IX || !IX.FIG) return;
    const lim = [o.um ? 760 : 780, 620, 590, 560, 500, 480, 450, 380], nr = (x) => (o.um ? (x / 1000).toFixed(2).replace(".", L === 2 ? "." : ",") : String(x)), um = o.um ? ["μm", "мкм", "μm"][L] : ["nm", "нм", "nm"][L];
    const X = (l) => 14 + (lim[0] - l) / (lim[0] - 380) * 692, rx = L === 1, H = rx ? 26 : 0, tx = (x, y, s, f) => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:#fff;font-family:Inter,Arial,sans-serif;${f}">${s}</text>`;
    IX.FIG.spectruCulori = () => `<svg viewBox="0 0 720 ${276 + H}" class="ilus" role="img" aria-label="${["Spectrul luminii vizibile: cele șapte culori și limitele lor", "Спектр видимого света: семь цветов и их границы", "The visible spectrum: the seven colours and their limits"][L]}">
      <defs><linearGradient id="spg${t}">${[[780, "#7a0000"], [700, "#e00000"], [640, "#ff1a00"], [610, "#ff7a00"], [580, "#ffe600"], [550, "#8cf000"], [520, "#12d61c"], [495, "#00dcc8"], [480, "#00a4ff"], [460, "#0a3cff"], [430, "#4b12f0"], [405, "#7a00d8"], [380, "#42006e"]].map(([l, c]) => `<stop offset="${Math.max(0, (lim[0] - l) / (lim[0] - 380)).toFixed(3)}" stop-color="${c}"/>`).join("")}</linearGradient></defs>
      <rect width="720" height="${276 + H}" rx="16" fill="#0b1733"/>
      ${SPC.map((c, k) => { const x = 14 + k * 99.2, w = 96.8, a = X(lim[k]), b = X(lim[k + 1]), y = 14 + H; return `<g data-k="c${k}">${rx ? tx(x + w / 2, 27, SPV[k], "font-size:18px;font-weight:700;font-style:italic") : ""}<path d="M${x} ${y + 108}H${x + w}L${b} ${y + 176}H${a}Z" fill="${c}" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="108" rx="10" fill="${c}"/><text x="${x + w / 2}" y="${y + 66}" text-anchor="middle" style="fill:${k === 2 ? "#1e293b" : "#fff"};font:900 54px Inter,Arial,sans-serif">${SPL[k]}</text><text x="${x + w / 2}" y="${y + 95}" text-anchor="middle" style="fill:${k === 2 ? "#1e293b" : "#fff"};font:700 ${rx ? 14.5 : 18}px Inter,Arial,sans-serif">${SPN[k][L]}</text></g>`; }).join("")}
      <rect x="14" y="${190 + H}" width="692" height="38" fill="url(#spg${t})"/>
      ${lim.map((l, k) => `<path d="M${X(l)} ${188 + H}v46" stroke="#fff" stroke-width="1.6"/>` + tx(Math.min(690, Math.max(30, X(l) + (k === 4 ? -9 : k === 5 ? 0 : k === 2 ? 0 : 0))), 252 + H, nr(l), `font-size:${o.um ? 15.5 : 16}px;font-weight:700`)).join("")}
      ${tx(360, 270 + H, `λ, ${um}`, "font-size:15px;font-weight:700;opacity:.85")}</svg>`;
    let p = v.findIndex((b) => b.spec) + 1 || v.findIndex((b) => b.id === o.inainte); if (p < 0) p = v.findIndex((b) => b.t === "ret"); while (p > 0 && v[p - 1].t === "stiai") p--;
    v.splice(p, 0, { t: "fig", id: "spectruCulori", cap: [
      "Culorile luminii, de la unda cea mai lungă la cea mai scurtă. Le ții minte ușor cu cuvântul <b>ROGVAIV</b>: inițialele lor, în ordine. Jos, spectrul la scară.",
      "Цвета света от самой длинной волны к самой короткой. Запомнить порядок помогает фраза <b>«Каждый охотник желает знать, где сидит фазан»</b>: первые буквы слов — первые буквы цветов. Внизу — спектр в масштабе.",
      "The colours of light, from the longest wave to the shortest. The name <b>ROY G. BIV</b> helps you remember the order: it is made of their initials. Below, the spectrum to scale."][L],
      pts: SPC.map((c, k) => { const N = SPN[k][L], a = [`λ: ${nr(lim[k + 1])}–${nr(lim[k])} ${um}. `]; return { x: +(((14 + k * 99.2 + 48.4) * 0.5 + (X(lim[k]) + X(lim[k + 1])) * 0.25) / 7.2).toFixed(2), y: +((158 + H) / (276 + H) * 100).toFixed(2), t: N[0].toUpperCase() + N.slice(1), d: a + SPD[k][L], k: ["c" + k] }; }) });
  });
  const CUL = ["#1d5fd0", "#d9480f", "#0b7a53", "#7c3aed", "#b4236b", "#0e7490"];
  const faraA = (s) => String(s).replace(/ tabindex="0"/g, "");
  const nume = (p, n) => (typeof n.n === "number" ? p.cartonase[n.n][0] : z(n.n));
  function detaliu(p, n) {
    const g = n.G, t = M.teme[n.t], poza = n.i || (g && (g.foto || g.img)), txt = n.d ? `<p>${z(n.d)}</p>` : n.B.length ? n.B.map((b) => b.h).join("") : `<p>${p.cartonase[n.k == null ? n.n : n.k][1]}</p>`;
    return `<div class="hm-d" hidden>${poza ? `<img src="${poza}" alt="" loading="lazy">` : ""}<div class="hm-t">${txt}</div>${(n.f || []).map((i) => p.formule[i]).map((f) => `<div class="hm-f"><small>${f[0]}</small><span class="fx">${f[1]}</span>${f[2] && !/^[–—-]$/.test(f[2]) ? `<em>${f[2]}</em>` : ""}</div>`).join("")}${t ? `<a class="hm-a" href="#tema-${n.t}">${z(TX.tema)} ${n.t.replace("-", ".")} →</a>` : ""}</div>`;
  }
  const HARTA = window.HARTA = {
    are: (h) => !!H[h],
    html(h, p) {
      const d = H[h]; if (!d) return "";
      const ram = (r, i) => `<div class="hm-r" style="--c:${CUL[i % CUL.length]}"><button type="button" class="hm-h" aria-expanded="true"><b>${z(r.t)}</b><i>${r.n.length}</i></button><div class="hm-l">${r.n.map((n) => `<div class="hm-n"><button type="button" class="hm-b" aria-expanded="false"><b>${faraA(nume(p, n))}</b><span class="hm-s">${z(n.s)}</span></button>${detaliu(p, n)}</div>`).join("")}</div></div>`;
      const st = [], dr = [], gr = (a) => a.reduce((s, i) => s + d.r[i].n.length + 0.6, 0); d.r.forEach((r, i) => (gr(dr) <= gr(st) ? dr : st).push(i));
      return `<div class="sh"><div><div class="kick">${z(TX.kick)}</div><h2>${z(TX.h2)}</h2><p>${z(TX.p)}</p></div></div>
      <div class="hm-bar"><button type="button" class="btn primary" data-hm="1">${z(TX.des)}</button><button type="button" class="btn alt" data-hm="0">${z(TX.res)}</button></div>
      <div class="hm"><svg class="hm-svg" aria-hidden="true"></svg><div class="hm-col st">${st.map((i) => ram(d.r[i], i)).join("")}</div><div class="hm-c"><b>${z(d.c)}</b></div><div class="hm-col dr">${dr.map((i) => ram(d.r[i], i)).join("")}</div><div class="hm-tip" role="tooltip" hidden></div></div>`;
    },
    leaga(root) {
      const hm = root.querySelector(".hm"); if (!hm) return;
      const svg = hm.querySelector(".hm-svg"), tip = hm.querySelector(".hm-tip"), c = hm.querySelector(".hm-c");
      const linii = () => {
        const R = hm.getBoundingClientRect(), w = hm.clientWidth, h = hm.clientHeight; svg.setAttribute("viewBox", `0 0 ${w} ${h}`); if (getComputedStyle(svg).display === "none") return;
        const loc = (e) => { const r = e.getBoundingClientRect(); return { s: r.left - R.left, d: r.right - R.left, y: r.top - R.top + r.height / 2 }; }, K = loc(c); let o = "";
        const arc = (x1, y1, x2, y2, cul, gr) => { const m = (x1 + x2) / 2; o += `<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}" stroke="${cul}" stroke-width="${gr}"/>`; };
        hm.querySelectorAll(".hm-r").forEach((r) => {
          const cul = r.style.getPropertyValue("--c"), st = r.parentNode.classList.contains("st"), H = loc(r.querySelector(".hm-h")); arc(st ? K.s : K.d, K.y, st ? H.d : H.s, H.y, cul, 4);
          if (!r.classList.contains("inchis")) r.querySelectorAll(".hm-b").forEach((b) => { const B = loc(b); arc(st ? H.s : H.d, H.y, st ? B.d : B.s, B.y, cul, 2); });
        });
        svg.innerHTML = o;
      };
      const ascunde = () => { tip.hidden = true; };
      const nod = (n, da) => { const b = n.querySelector(".hm-b"); n.classList.toggle("deschis", da); n.querySelector(".hm-d").hidden = !da; b.setAttribute("aria-expanded", da); };
      const ramura = (r, da) => { r.classList.toggle("inchis", !da); r.querySelector(".hm-h").setAttribute("aria-expanded", da); };
      hm.querySelectorAll(".hm-h").forEach((b) => b.onclick = () => { ramura(b.parentNode, b.parentNode.classList.contains("inchis")); ascunde(); linii(); });
      hm.querySelectorAll(".hm-b").forEach((b) => {
        const arata = () => { if (b.parentNode.classList.contains("deschis")) return; tip.textContent = b.querySelector(".hm-s").textContent; tip.hidden = false; const R = hm.getBoundingClientRect(), r = b.getBoundingClientRect(), w = tip.offsetWidth; tip.style.left = Math.max(4, Math.min(hm.clientWidth - w - 4, r.left - R.left + r.width / 2 - w / 2)) + "px"; tip.style.top = r.top - R.top - tip.offsetHeight - 9 + "px"; };
        b.onclick = () => { nod(b.parentNode, !b.parentNode.classList.contains("deschis")); ascunde(); linii(); };
        b.onpointerenter = (e) => { if (e.pointerType === "mouse") arata(); }; b.onpointerleave = ascunde; b.onfocus = () => { if (b.matches(":focus-visible")) arata(); }; b.onblur = ascunde;
      });
      root.querySelectorAll("[data-hm]").forEach((b) => b.onclick = () => { const da = b.dataset.hm === "1"; hm.querySelectorAll(".hm-r").forEach((r) => ramura(r, da)); hm.querySelectorAll(".hm-n").forEach((n) => nod(n, da)); ascunde(); linii(); });
      hm._linii = linii; new ResizeObserver(linii).observe(hm); linii();
    }
  };
})();
