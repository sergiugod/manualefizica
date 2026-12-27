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
