/* Componente interactive ale manualului (clasa a VI-a):
   - mărimile fizice (după Anexa 1, Nomenclatorul MEC) și fișa care apare la trecerea cursorului;
   - casete de formule, figuri cu puncte de explorare, întrebări „Oprește-te și gândește”;
   - grafice: citire de pe grafic și construirea graficului din tabel.
   Se încarcă după continut/cuprins.js și înaintea fișierelor de conținut. */
(() => {
const IX = window.IX = {};

/* ---------- 1. Mărimile fizice (Anexa 1) ----------
   s: simbolul (cursiv; indicii descriptivi drepți), n: denumirea, un: unitatea în SI (denumirea),
   u: simbolul unității (drept), d: o explicație scurtă pentru elev. */
const it = (s) => `<i>${s}</i>`;
const ZEC = window.I18N && window.I18N.limba === "en" ? "." : ",";      // virgula zecimală (punct în engleză)
const sb = (s, i) => `${it(s)}<sub>${i}</sub>`;   // simbol cu indice descriptiv drept: F<sub>el</sub>
const Q = IX.Q = {
  dm:   { s: it("d"), n: "diametrul", un: "metru", u: "m", d: "cât de mare este o moleculă, dacă o socotim o bilă; pentru molecula de apă, circa 0,000 000 3 mm" },
  l:    { s: it("l"), n: "lungimea", un: "metru", u: "m", d: "distanța dintre două puncte" },
  V:    { s: it("V"), n: "volumul", un: "metru cub", u: "m³", d: "cât spațiu ocupă un corp" },
  t:    { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "cât durează un fenomen" },
  T:    { s: it("T"), n: "temperatura absolută", un: "kelvin", u: "K", d: "arată cât de încălzit este corpul; unitatea din SI este kelvinul" },
  m:    { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "câtă substanță conține un corp; se măsoară cu balanța" },
  q:    { s: it("q"), n: "sarcina electrică", un: "coulomb", u: "C", d: "arată cât de puternic este electrizat un corp; poate fi pozitivă sau negativă" },
  e:    { s: it("e"), n: "sarcina electrică elementară", un: "coulomb", u: "C", d: "mărimea sarcinii electronului: 0,000 000 000 000 000 000 16 C" },
  tC:   { s: it("t"), n: "temperatura", un: "grad Celsius", u: "°C", d: "arată cât de încălzit este corpul; se măsoară cu termometrul" }
};
/* În rusă și engleză denumirile, unitățile și explicațiile vin din dicționar (I18N.marimi) */
if (window.I18N && window.I18N.marimi) for (const k in window.I18N.marimi) if (Q[k]) Object.assign(Q[k], window.I18N.marimi[k]);
/* Simbol interactiv: la trecerea cursorului (sau la atingere) apare fișa mărimii. */
IX.q = (k, s) => `<span class="mq" data-q="${k}" tabindex="0">${s || Q[k].s}</span>`;
/* Fracție cu numărătorul și numitorul scrise drept (simbolurile se scriu cursiv cu q sau <i>). */
IX.fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
/* Radical: √ cu bara deasupra expresiei. */
IX.rad = (x) => /class="fr/.test(x)   // peste o fracție, semnul radicalului se întinde pe toată înălțimea ei
  ? `<span class="sq sq-f"><svg class="sq-g" viewBox="0 0 20 100" preserveAspectRatio="none" role="img" aria-label="√"><path d="M1 62 L6 57 L12 97 L20 1" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg><span class="sq-in">${x}</span></span>`
  : `<span class="sq"><span class="sq-s">√</span><span class="sq-in">${x}</span></span>`;
/* Valoare numerică + unitate, cu spațiu inseparabil (Anexa 2, regula 5). */
IX.u = (v, u) => `${v}&nbsp;${u}`;

/* ---------- 2. Fișa mărimii (tooltip) ---------- */
let tip = null, tinta = null;
function fisa(el) {
  const k = el.dataset.q, m = Q[k]; if (!m) return;
  if (!tip) { tip = document.createElement("div"); tip.className = "qtip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
  tip.innerHTML = `<div class="qs">${m.s}</div><div><b>${m.n}</b><span>Unitatea în SI: ${m.un}${m.u !== "–" ? ` (${m.u})` : ""}</span><em>${m.d}</em></div>`;
  tip.classList.add("on"); tinta = el;
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let left = r.left + r.width / 2 - w / 2; left = Math.max(8, Math.min(left, innerWidth - w - 8));
  let top = r.top - h - 10; if (top < 76) top = r.bottom + 10;
  tip.style.left = left + "px"; tip.style.top = top + "px";
  document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi"));
  const box = el.closest(".fbox");
  if (box) box.querySelectorAll(`[data-q="${k}"]`).forEach((x) => x.classList.add("hi"));
}
function ascunde() { if (tip) tip.classList.remove("on"); tinta = null; document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi")); }
document.addEventListener("pointerover", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch") fisa(el); });
document.addEventListener("pointerout", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch" && !el.contains(e.relatedTarget)) ascunde(); });
document.addEventListener("focusin", (e) => { const el = e.target.closest("[data-q]"); if (el) fisa(el); });
document.addEventListener("focusout", (e) => { if (e.target.closest("[data-q]")) ascunde(); });
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-q]");
  if (el) { if (tinta === el) ascunde(); else fisa(el); } else if (!e.target.closest(".qtip")) ascunde();
});
addEventListener("scroll", ascunde, { passive: true });

/* Termen explicat în text: <span class="gl" data-d="explicația">termen</span> */
let gtip = null;
document.addEventListener("click", (e) => {
  const g = e.target.closest(".gl");
  if (!g) { if (gtip && !e.target.closest(".gtip")) gtip.remove(), gtip = null; return; }
  if (gtip) gtip.remove();
  gtip = document.createElement("div"); gtip.className = "gtip"; gtip.textContent = g.dataset.d; document.body.appendChild(gtip);
  const r = g.getBoundingClientRect();
  gtip.style.left = Math.max(8, Math.min(r.left, innerWidth - gtip.offsetWidth - 8)) + "px";
  gtip.style.top = (r.bottom + 8) + "px";
});
addEventListener("scroll", () => { if (gtip) gtip.remove(), gtip = null; }, { passive: true });

/* ---------- 3. Blocuri de conținut ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let nrFig = 0;
IX.reset = () => { nrFig = 0; };

/* Caseta formulei: formula mare, legenda mărimilor, formulele derivate („Exprimă …”). */
IX.fbox = (b) => {
  const leg = b.q.map((k) => `<button type="button" class="fb-q" data-q="${k}"><span class="qs">${Q[k].s}</span><span>${Q[k].n}</span><em>${Q[k].u}</em></button>`).join("");
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${esc(k)}">${b.semn ? b.semn[k] : Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota}</div>` : ""}
    <div class="fb-leg">${leg}</div>${forme}</div>`;
};
IX.leagaFbox = (el, b) => {
  if (!b.forme) return;
  const f = el.querySelector(".fb-f"), baza = b.f, rev = el.querySelector('[data-f=""]');
  /* formula lungă se micșorează până încape în casetă */
  const incape = () => { f.style.fontSize = ""; for (let m = 34; m >= 15 && f.scrollWidth > f.clientWidth + 1; m--) f.style.fontSize = m + "px"; };
  requestAnimationFrame(incape);
  el.querySelectorAll("[data-f]").forEach((x) => x.onclick = () => {
    const k = x.dataset.f;
    f.classList.remove("anim"); void f.offsetWidth; f.classList.add("anim");
    f.innerHTML = k ? b.forme[k] : baza; rev.hidden = !k; incape();
    el.querySelectorAll("[data-f]").forEach((y) => y.classList.toggle("on", y === x && !!k));
  });
};

/* Figură SVG cu puncte numerotate: la apăsare apare explicația. Opțional, pași (o animație pe etape). */
IX.fig = (b) => {
  nrFig++;
  const svg = (IX.FIG[b.id] || (() => ""))();
  const pts = (b.pts || []).map((p, j) => `<button type="button" class="hsp" style="left:${p.x}%;top:${p.y}%" data-j="${j}" aria-label="${esc(p.t.replace(/<[^>]+>/g, ""))}">${j + 1}</button>`).join("");
  const pasi = b.pasi ? `<div class="fig-pasi"><button type="button" class="btn alt" data-p="-1" aria-label="Pasul anterior">‹</button><div class="fig-pt" aria-live="polite"></div><button type="button" class="btn primary" data-p="1" aria-label="Pasul următor">›</button></div>` : "";
  if (b.foto) return `<figure class="fig foto" data-fig="${b.id}"><div class="fig-in"><div class="fcad"><img src="${b.foto}" alt="${esc(b.alt || "")}" width="1344" height="${b.h || 756}" loading="lazy">${svg}${pts}</div><div class="hbox" role="status" hidden></div></div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}</figcaption></figure>`;
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}${b.pts ? '<div class="hbox" role="status" hidden></div>' : ""}</div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}${b.pts && (b.indemn || !/numer|цифр|номер|number/i.test(b.cap)) ? ` <span class="fig-ind">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</span>` : ""}</figcaption>${pasi}</figure>`;
};
/* Figură cu puncte (fotografie sau desen): explicația apare într-o casetă lângă punct, pe orice ecran, la trecerea cu mouse-ul, la atingere sau cu tasta Tab.
   Un clic păstrează caseta deschisă; se închide cu încă un clic, cu un clic în afara punctelor sau cu Esc. */
IX.leagaFoto = (el, b) => {
  const cadru = el.querySelector(".fig-in"), cas = el.querySelector(".hbox"), hs = [...el.querySelectorAll(".hsp")];
  let fixat = -1, ceas = 0;
  const arata = (j) => {
    clearTimeout(ceas);
    const p = b.pts[j];
    cas.innerHTML = `<b>${p.t}</b>${p.d}`; cas.hidden = false;
    hs.forEach((x, i) => x.classList.toggle("on", i === j));
    el.querySelectorAll("[data-k]").forEach((g) => g.classList.toggle("hl", (p.k || []).includes(g.dataset.k)));
    const W = cadru.clientWidth, H = cadru.clientHeight, w = cas.offsetWidth, h = cas.offsetHeight, px = p.x / 100 * W, py = p.y / 100 * H, m = 8, r = 24, ing = W < 560 || H < h + 60;     // ing: figura este mică, deci caseta poate depăși marginea de jos sau de sus
    /* locul casetei: dintre pozițiile din jurul punctului se alege cea care acoperă cel mai puțin din desen */
    const C = cadru.getBoundingClientRect(), ob = [...cadru.querySelectorAll(".hsp, .et, .scr, .hl .sg, .hl .inel")].map((n) => { const q = n.getBoundingClientRect(); return [q.left - C.left, q.top - C.top, q.right - C.left, q.bottom - C.top, n.closest(".hl") ? 3 : 1]; });
    let bun = null;
    if (ing) {
      const sus = py > H / 2 && py - r - h > -40;
      cas.style.left = Math.max(4, Math.min(W - w - 4, px - w / 2)) + "px"; cas.style.top = (sus ? py - r + 4 - h : py + r - 4) + "px"; return;
    }
    for (const [x0, y0] of [[px + r, py - h / 2], [px - r - w, py - h / 2], [px - w / 2, py + r], [px - w / 2, py - r - h], [px + r, py + r], [px - r - w, py + r], [px + r, py - r - h], [px - r - w, py - r - h], [m, m], [W - w - m, m], [m, H - h - m], [W - w - m, H - h - m]]) {
      const x = Math.max(m, Math.min(W - w - m, x0)), y = Math.max(m, Math.min(H - h - m, y0));
      let c = 0.14 * Math.hypot(x + w / 2 - px, y + h / 2 - py);
      for (const [a, s, d, j2, g] of ob) { const lx = Math.min(x + w, d) - Math.max(x, a), ly = Math.min(y + h, j2) - Math.max(y, s); if (lx > 0 && ly > 0) c += g * (20 + 100 * lx * ly / Math.max(1, (d - a) * (j2 - s))); }
      if (x < px + 15 && x + w > px - 15 && y < py + 15 && y + h > py - 15) c += 1e4;      // nu acoperă punctul însuși
      if (!bun || c < bun[2]) bun = [x, y, c];
    }
    if (bun[2] >= 1e4) { bun[0] = Math.max(m, Math.min(W - w - m, px - w / 2)); bun[1] = py > H / 2 ? py - r - h : py + r; }   // nu încape fără să acopere numărul: depășește puțin figura
    cas.style.left = bun[0] + "px"; cas.style.top = bun[1] + "px";
  };
  const ascunde = () => { clearTimeout(ceas); fixat = -1; cas.hidden = true; hs.forEach((x) => x.classList.remove("on")); el.querySelectorAll("[data-k]").forEach((g) => g.classList.remove("hl")); };
  const pleaca = () => { clearTimeout(ceas); ceas = setTimeout(() => fixat >= 0 ? arata(fixat) : ascunde(), 180); };
  hs.forEach((h, j) => {
    h.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") arata(j); });
    h.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pleaca(); });
    h.addEventListener("focus", () => { if (h.matches(":focus-visible")) arata(j); });
    h.addEventListener("blur", () => { if (fixat < 0) pleaca(); });
    h.onclick = (e) => { e.stopPropagation(); if (fixat === j) ascunde(); else { fixat = j; arata(j); } };
  });
  cas.addEventListener("pointerenter", () => clearTimeout(ceas));
  cas.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pleaca(); });
  cadru.addEventListener("click", (e) => { if (!cas.contains(e.target)) ascunde(); });
  el.addEventListener("keydown", (e) => { if (e.key === "Escape") ascunde(); });
};
IX.leagaFig = (el, b) => {
  if (b.pts) IX.leagaFoto(el, b);
  if (b.pasi) {
    let i = 0; const out = el.querySelector(".fig-pt");
    const arata = () => {
      const p = b.pasi[i];
      out.innerHTML = `<small>Pasul ${i + 1} din ${b.pasi.length}</small>${p.t}`;
      el.querySelectorAll("[data-k]").forEach((g) => { g.classList.toggle("hl", p.on.includes(g.dataset.k)); g.classList.toggle("dim", !!p.ascunde && p.ascunde.includes(g.dataset.k)); });
      el.querySelector('[data-p="-1"]').disabled = i === 0; el.querySelector('[data-p="1"]').disabled = i === b.pasi.length - 1;
    };
    el.querySelectorAll("[data-p]").forEach((x) => x.onclick = () => { i = Math.max(0, Math.min(b.pasi.length - 1, i + +x.dataset.p)); arata(); });
    arata();
  }
};

/* „Oprește-te și gândește”: o întrebare scurtă în mijlocul teoriei (nu intră în progres). */
const ordineIx = (a) => { const b = a.map((_, i) => i); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };   // variantele, de fiecare dată în altă ordine
IX.stop = (b) => `<div class="stopq"><div class="sq-h"><span class="lbl">Oprește-te și gândește</span></div><p>${b.q}</p>
  ${b.opt ? `<div class="sq-o">${ordineIx(b.opt).map((j) => `<button type="button" class="opt-b" data-j="${j}">${b.opt[j]}</button>`).join("")}</div>` : `<button type="button" class="btn alt" data-r>Arată răspunsul</button>`}
  <div class="sq-r" hidden>${b.ex || b.r || ""}</div></div>`;
IX.leagaStop = (el, b) => {
  const r = el.querySelector(".sq-r");
  if (b.opt) el.querySelectorAll(".opt-b").forEach((x) => x.onclick = () => {
    const ok = +x.dataset.j === b.c;
    el.querySelectorAll(".opt-b").forEach((y) => y.classList.remove("ok", "bad"));
    x.classList.add(ok ? "ok" : "bad");
    if (ok) el.querySelector(`.opt-b[data-j="${b.c}"]`).classList.add("ok");
    r.hidden = false; r.innerHTML = (ok ? "<b>Corect.</b> " : "<b>Mai gândește-te.</b> ") + (ok ? b.ex : (b.indiciu || "Recitește paragraful de mai sus și încearcă din nou."));
  });
  else el.querySelector("[data-r]").onclick = (e) => { r.hidden = !r.hidden; e.target.textContent = r.hidden ? "Arată răspunsul" : "Ascunde răspunsul"; };
};

/* Tabelul mărimilor temei (după Anexa 1). */
IX.marimi = (b) => `<div class="card"><h3 style="margin:0 0 4px">Mărimile fizice ale temei</h3><p class="small muted" style="margin:0 0 10px">Simbolurile și unitățile sunt cele din Nomenclatorul mărimilor fizice (Anexa 1). Treci cu cursorul peste un simbol ca să vezi explicația.</p>
  <div style="overflow-x:auto"><table class="tab mt"><thead><tr><th>Mărimea fizică</th><th>Simbol</th><th>Unitatea în SI</th><th>Simbolul unității</th></tr></thead><tbody>
  ${b.lista.map((k) => `<tr><td>${Q[k].n}</td><td>${IX.q(k)}</td><td>${Q[k].un}</td><td>${Q[k].u}</td></tr>`).join("")}</tbody></table></div></div>`;

/* Definiții cu autoverificare: termenii-cheie se pot ascunde și descoperi unul câte unul. */
IX.leagaDef = (el) => {
  const kw = el.querySelectorAll("b"); if (!kw.length) return;
  const bt = document.createElement("button"); bt.type = "button"; bt.className = "chipb tst"; bt.textContent = "Verifică-te: ascunde termenii";
  el.querySelector("h4").appendChild(bt);
  bt.onclick = (e) => {
    e.stopPropagation();                               // butonul stă în titlul casetei: nu o închide
    const on = !el.classList.contains("ascuns");
    el.classList.toggle("ascuns", on); kw.forEach((b) => b.classList.remove("vz"));
    bt.textContent = on ? "Arată toți termenii" : "Verifică-te: ascunde termenii";
  };
  kw.forEach((b) => b.onclick = () => { if (el.classList.contains("ascuns")) b.classList.add("vz"); });
};

/* Conceptele de la sfârșitul temei: fiecare este un link spre locul din teorie unde apare. */
const fara = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();   /* păstrează și literele chirilice */
const tulpina = (w) => w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w;
IX.cauta = (rad, termen) => {
  const cuv = fara(termen).split(" ").filter(Boolean); if (!cuv.length) return null;
  const re = (lista) => new RegExp("(^| )" + lista.map(tulpina).join("[\\p{L}\\p{N}]* "), "u");
  const fraza = re(cuv), unu = re([cuv[0]]);
  const grupuri = ["b", ".fb-h, h4, figcaption", "p, li"];
  for (const r of [fraza, unu]) for (const sel of grupuri)
    for (const el of rad.querySelectorAll(sel)) { if (el.closest(".cpt-card")) continue; if (r.test(fara(el.textContent))) return el; }
  return null;
};
IX.leagaConcepte = (el, rad) => {
  el.querySelectorAll(".cpt").forEach((b) => {
    const tinta = IX.cauta(rad, b.dataset.c);
    if (!tinta) { b.disabled = true; b.title = ""; return; }
    b.onclick = () => {
      const bloc = tinta.closest(".card, .box, .fbox, figure, .stopq") || tinta;
      for (let x = tinta.closest(".pl.strans"); x; x = x.parentElement && x.parentElement.closest(".pl.strans")) {   // deschide caseta restrânsă
        x.classList.remove("strans"); const t = x.querySelector(":scope > .plt"); if (t) t.setAttribute("aria-expanded", "true");
      }
      bloc.scrollIntoView({ behavior: redus() ? "auto" : "smooth", block: "center" });
      document.querySelectorAll(".cpt-hit").forEach((x) => x.classList.remove("cpt-hit"));
      bloc.classList.add("cpt-hit"); if (tinta !== bloc) tinta.classList.add("cpt-hit");
      setTimeout(() => { bloc.classList.remove("cpt-hit"); tinta.classList.remove("cpt-hit"); }, 2600);
    };
  });
};
const redus = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 4. Grafice (SVG) ---------- */
/* Grilă cu axe. o: { x0, x1, dx, y0, y1, dy, xu, yu, W, H } → { svg-start, X(), Y() } */
function axe(o) {
  const W = o.W || 560, H = o.H || 300, ml = 56, mr = 22, mt = 26, mb = 44;
  const X = (v) => ml + (v - o.x0) / (o.x1 - o.x0) * (W - ml - mr);
  const Y = (v) => mt + (o.y1 - v) / (o.y1 - o.y0) * (H - mt - mb);
  const nr = (v) => (Math.round(v * 1000) / 1000).toString().replace(".", ZEC).replace("-", "−");
  let g = `<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="Grafic ${esc(o.yu.replace(/<[^>]+>/g, ""))} în funcție de ${esc(o.xu.replace(/<[^>]+>/g, ""))}">`;
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.dx) g += `<line class="gr" x1="${X(v)}" y1="${Y(o.y1)}" x2="${X(v)}" y2="${Y(o.y0)}"/><text class="gt" x="${X(v)}" y="${Y(o.y0) + 18}" text-anchor="middle">${nr(v)}</text>`;
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.dy) g += `<line class="gr" x1="${X(o.x0)}" y1="${Y(v)}" x2="${X(o.x1)}" y2="${Y(v)}"/><text class="gt" x="${X(o.x0) - 8}" y="${Y(v) + 4}" text-anchor="end">${nr(v)}</text>`;
  const y0 = o.y0 < 0 && o.y1 > 0 ? 0 : o.y0;
  g += `<line class="ax" x1="${X(o.x0)}" y1="${Y(y0)}" x2="${X(o.x1) + 12}" y2="${Y(y0)}" marker-end="url(#sag)"/><line class="ax" x1="${X(o.x0)}" y1="${Y(o.y0)}" x2="${X(o.x0)}" y2="${Y(o.y1) - 14}" marker-end="url(#sag)"/>`;
  g += `<defs><marker id="sag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sgv"/></marker></defs>`;
  g += `<text class="gu" x="${W - mr}" y="${Y(y0) - 8}" text-anchor="end">${o.xu}</text><text class="gu" x="${X(o.x0) + 8}" y="${mt - 8}">${o.yu}</text>`;
  return { g, X, Y, W, H };
}
IX.axe = axe;
/* Graficul unei oscilații x(t) = A cos(2πt/T) (sau sin), pentru citire; cu am > 0 oscilația este amortizată. */
IX.graf = (o) => {
  const a = axe({ x0: 0, x1: o.tmax, dx: o.dt || o.T / 2, y0: -o.ymax, y1: o.ymax, dy: o.dy || o.ymax / 2, xu: o.xu || "<tspan font-style=\"italic\">t</tspan>, s", yu: o.yu || "<tspan font-style=\"italic\">x</tspan>, cm" });
  let d = "";
  for (let i = 0; i <= 400; i++) { const t = o.tmax * i / 400, y = o.A * Math.exp(-(o.am || 0) * t) * (o.sin ? Math.sin(2 * Math.PI * t / o.T) : Math.cos(2 * Math.PI * t / o.T)); d += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(y).toFixed(1); }
  return `<div class="grafbox">${a.g}<path class="cv" d="${d}"/></svg></div>`;
};
/* Construirea graficului din tabel: elevul apasă pe grilă și așază câte un punct pe fiecare coloană din tabel. */
IX.constr = (o) => {
  const tab = `<table class="tab mt"><tbody><tr><th>${o.xh}</th>${o.puncte.map((p) => `<td>${String(p[0]).replace(".", ZEC)}</td>`).join("")}</tr><tr><th>${o.yh}</th>${o.puncte.map((p) => `<td>${String(p[1]).replace(".", ZEC).replace("-", "−")}</td>`).join("")}</tr></tbody></table>`;
  return `<div class="constr"><div style="overflow-x:auto">${tab}</div><p class="small muted" style="margin:8px 0">Apasă pe grilă ca să așezi punctele din tabel. Un punct greșit se mută dacă apeși din nou pe aceeași coloană.</p><div class="grafbox cg" data-constr></div><div class="acts"><button type="button" class="btn alt" data-cg="u">Unește punctele</button><button type="button" class="btn alt" data-cg="g">Șterge punctele</button></div></div>`;
};
IX.leagaConstr = (el, o) => {
  const box = el.querySelector("[data-constr]"); if (!box) return () => true;
  const xs = o.puncte.map((p) => p[0]), val = {}; let uneste = false;
  const deseneaza = () => {
    const a = axe(o.axe);
    let s = a.g + `<rect class="hit" x="0" y="0" width="${a.W}" height="${a.H}" fill="transparent"/>`;
    const pus = xs.filter((x) => val[x] != null).sort((p, q) => p - q);
    if (uneste && pus.length > 1) s += `<path class="cv" d="${pus.map((x, i) => (i ? "L" : "M") + a.X(x) + " " + a.Y(val[x])).join("")}"/>`;
    pus.forEach((x) => { s += `<circle class="pt ${el._verif ? (Math.abs(val[x] - o.puncte[xs.indexOf(x)][1]) < 1e-9 ? "ok" : "bad") : ""}" cx="${a.X(x)}" cy="${a.Y(val[x])}" r="7"/>`; });
    box.innerHTML = s + "</svg>";
    box.querySelector("svg").onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect(), sx = a.W / r.width, px = (e.clientX - r.left) * sx, py = (e.clientY - r.top) * (a.H / r.height);
      let best = null, bd = 1e9; xs.forEach((x) => { const dd = Math.abs(a.X(x) - px); if (dd < bd) { bd = dd; best = x; } });
      if (bd > 30) return;
      const o2 = o.axe, v = o2.y1 - (py - 26) / (a.H - 26 - 44) * (o2.y1 - o2.y0), pas = o2.dy;
      val[best] = Math.max(o2.y0, Math.min(o2.y1, Math.round(v / pas) * pas)); el._verif = false; deseneaza();
    };
  };
  el.querySelector('[data-cg="u"]').onclick = () => { uneste = !uneste; deseneaza(); };
  el.querySelector('[data-cg="g"]').onclick = () => { for (const k in val) delete val[k]; el._verif = false; deseneaza(); };
  deseneaza();
  return () => { el._verif = true; deseneaza(); return o.puncte.every((p) => val[p[0]] != null && Math.abs(val[p[0]] - p[1]) < 1e-9); };
};

/* ---------- 5. Desene (SVG originale) ---------- */
IX.FIG = {};
const F = IX.FIG;

/* ===== Desenele clasei a VI-a: fotografii cu desen deasupra (viewBox 1344 × 756) ===== */
const LB = (ro, ru, en) => ({ ru, en }[document.documentElement.lang] || ro);
const peste = (id, h, H = 756) => `<svg viewBox="0 0 1344 ${H}" class="peste" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${h}</svg>`;
const et = (x, y, t, a = "middle") => `<text class="et" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const etI = (x, y, t, a = "middle") => et(x, y, `<tspan style="font:italic 700 38px 'Times New Roman',serif">${t}</tspan>`, a);   // simbolul unei mărimi, cu litere înclinate
const jos8 = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`;
const varfE = (L, f, c = "#5ad1ef") => { const i = Math.max(2, Math.min(L.length - 3, Math.round(L.length * f))), [a, b] = L[i - 2], [x, y] = L[i + 2], u = Math.atan2(y - b, x - a) * 180 / Math.PI; return `<path d="M15 0 L -10 -10 L -4 0 L -10 10 Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${u.toFixed(1)})"/>`; };
const drum = (L) => "M" + L.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ");
const linF = (L, c, w = 5) => `<path d="${drum(L)}" fill="none" stroke="rgba(5,14,40,.55)" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${drum(L)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const varfF = (L, f, c, k = 1.5) => varfE(L, f, c).replace(' transform="', ' stroke="rgba(5,14,40,.6)" stroke-width="2.5" transform="').replace(/\) rotate\(([^)]*)\)/, `) rotate($1) scale(${k})`);
const sgL = (x1, y1, x2, y2, c = "#fff", w = 5) => { const d = Math.hypot(x2 - x1, y2 - y1), p = (q) => [x2 - (x2 - x1) * q / d, y2 - (y2 - y1) * q / d]; return linF([[x1, y1], p(14)], c, w) + varfF([20, 15, 10, 5, 0].map(p), .5, c, 1.8); };
/* ===== Tema 4.1 (clasa a VI-a) ===== */
F["foto-apa41"] = () => peste("fa41", "");
F["foto-zahar41"] = () => peste("fz41", `${sgL(424, 190, 520, 190, "#ffd166", 7)}${sgL(840, 190, 936, 190, "#ffd166", 7)}${et(240, 150, LB("cuburi", "кубики", "cubes"))}${et(664, 230, LB("granule", "крупинки", "grains"))}${et(1100, 220, LB("praf", "пудра", "powder"))}`);
F["foto-plastilina41"] = () => peste("fp41", `${et(290, 600, LB("oxigen, O₂", "кислород, O₂", "oxygen, O₂"))}${et(672, 600, LB("hidrogen, H₂", "водород, H₂", "hydrogen, H₂"))}${et(1056, 600, LB("apă, H₂O", "вода, H₂O", "water, H₂O"))}`);
F["foto-parfum41"] = () => { const P = [[640, 300, 9], [600, 262, 9], [566, 214, 9], [636, 210, 8], [530, 158, 8], [690, 248, 8], [470, 236, 8], [748, 176, 7], [430, 120, 7], [840, 250, 7], [360, 200, 7], [930, 130, 7], [1010, 240, 6], [300, 90, 6], [1130, 170, 6], [240, 250, 6]]; return peste("fr41", P.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="rgba(255,255,255,.35)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#e23d8f" stroke="#fff" stroke-width="2"/>`).join("") + sgL(720, 330, 1000, 300, "#ffd166", 5) + sgL(580, 330, 330, 290, "#ffd166", 5)); };
F["foto-ceai41"] = () => peste("fc41", `${et(450, 150, LB("apă rece", "холодная вода", "cold water"))}${et(894, 150, LB("apă fierbinte", "горячая вода", "hot water"))}`);
/* ===== Tema 4.2 (clasa a VI-a) ===== */
F["foto-vase42"] = () => peste("fv42", `${et(268, 290, LB("rece", "холодная", "cold"))}${et(672, 290, LB("la temperatura camerei", "комнатная", "at room temperature"))}${et(1076, 250, LB("caldă", "тёплая", "warm"))}`);
F["foto-tipuri42"] = () => peste("ft42", `${et(208, 90, LB("de laborator", "лабораторный", "laboratory"))}${et(476, 90, LB("medical", "медицинский", "medical"))}${et(764, 90, LB("de bucătărie", "кухонный", "kitchen"))}${et(1090, 90, LB("cu infraroșu", "инфракрасный", "infrared"))}`);
F["foto-lapte42"] = () => peste("fl42", `${sgL(526, 590, 420, 590, "#ff9f43", 9)}${sgL(818, 590, 924, 590, "#ff9f43", 9)}${et(672, 610, LB("căldură", "теплота", "heat"))}`);
F["foto-repere42"] = () => peste("fr42", `${et(340, 190, "0 °C")}${et(800, 100, "100 °C")}`);
F["foto-constr42"] = () => { let h = ""; const l = (x1, y1, x2, y2, w, c = "#eaf1ff", e = "") => `<line x1="${x1}" y1="${y1.toFixed(1)}" x2="${x2}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" ${e}/>`, n = (x, y, t, m = 26) => `<text x="${x}" y="${y.toFixed(1)}" fill="#fff" style="font:700 ${m}px Inter,system-ui,sans-serif">${String(t).replace("-", "−")}</text>`;
  for (let T = -10; T <= 110; T += 5) { const y = 607 - 4.25 * T; h += l(351, y, T % 10 ? 362 : 372, y, T % 10 ? 2 : 3); if (T % 20 === 0) h += n(380, y + 9, T); }
  for (let T = 6; T <= 47; T++) { const y = 749.6 - 14.226 * T; h += l(1002, y, T % 10 === 0 ? 1034 : T % 5 === 0 ? 1026 : 1018, y, T % 5 ? 2.5 : 4); if (T % 10 === 0) h += n(1040, y + 11, T, 32); }
  h += `<rect x="296" y="405" width="130" height="182" rx="12" fill="none" stroke="#ffd166" stroke-width="3"/>` + l(426, 408, 758, 84, 2, "rgba(255,209,102,.55)") + l(426, 585, 758, 672, 2, "rgba(255,209,102,.55)");
  h += l(660, 422, 924, 422, 4, "#7ef0b0", 'stroke-dasharray="14 9"') + `<path d="M560 422 Q 608 372 656 422 Q 608 472 560 422 Z" fill="#fff" stroke="#0a1a3c" stroke-width="4"/><circle cx="614" cy="422" r="20" fill="#3b82c4"/><circle cx="618" cy="422" r="9" fill="#0a1a3c"/>`;
  return peste("fk42", h + et(400, 108, "°C") + et(1210, 434, "23 °C") + l(1096, 422, 1130, 422, 4, "#7ef0b0")); };
F["foto-grafic42"] = () => { const cr = "#1b2438", X = (t) => 290 + 78 * t, Y = (T) => 640 - 5.4 * T, tx = (x, y, t, a = "middle", m = 28) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${cr}" style="font:700 ${m}px Inter,system-ui,sans-serif">${t}</text>`, P = [[0, 20], [2, 30], [4, 55], [6, 68], [8, 79], [10, 90]]; let h = "";
  for (let t = 0; t <= 10; t++) h += `<line x1="${X(t)}" y1="${Y(0)}" x2="${X(t)}" y2="${Y(100)}" stroke="#c9d6e8" stroke-width="1.5"/>`; for (let T = 0; T <= 100; T += 10) h += `<line x1="${X(0)}" y1="${Y(T)}" x2="${X(10)}" y2="${Y(T)}" stroke="#c9d6e8" stroke-width="1.5"/>`;
  h += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(10) + 50}" y2="${Y(0)}" stroke="${cr}" stroke-width="4" marker-end="url(#fg42)"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(100) - 34}" stroke="${cr}" stroke-width="4" marker-end="url(#fg42)"/>`;
  for (let t = 0; t <= 10; t += 2) h += tx(X(t), Y(0) + 34, t); for (let T = 20; T <= 100; T += 20) h += tx(X(0) - 14, Y(T) + 10, T, "end"); h += tx(X(10) + 60, Y(0) + 68, LB("Timpul, min", "Время, мин", "Time, min"), "end", 26) + tx(X(0) + 24, Y(100) - 24, LB("Temperatura, °C", "Температура, °C", "Temperature, °C"), "start", 26);
  h += `<path d="M${X(2)} ${Y(0)} V${Y(30)} H${X(0)}" fill="none" stroke="#7c3aed" stroke-width="4" stroke-dasharray="12 8"/><path d="M${P.map(([t, T]) => X(t) + " " + Y(T)).join(" L")}" fill="none" stroke="#e03131" stroke-width="6" stroke-linejoin="round"/>` + P.map(([t, T]) => `<circle cx="${X(t)}" cy="${Y(T)}" r="9" fill="#e03131" stroke="#fff" stroke-width="3"/>`).join("");
  return peste("fg42", h).replace('fill="context-stroke"', `fill="${cr}"`); };
F["foto-div42"] = () => { let h = ""; const R = document.documentElement.lang === "en" ? "." : ",", n = (x, y, t, m = 40) => `<text x="${x}" y="${y}" fill="#fff" style="font:800 ${m}px Inter,system-ui,sans-serif">${t}</text>`;
  [[190, "36", "37", "36" + R + "6 °C", LB("medical", "медицинский", "medical"), 356], [638, "20", "30", "24 °C", LB("de cameră", "комнатный", "room"), 424], [1086, "40", "60", "46 °C", LB("de laborator", "лабораторный", "laboratory"), 458]].forEach(([c, a, b, v, t, y]) => {
    for (let i = -3; i <= 12; i++) { const Y = 560 - 34 * i, M = i === 0 || i === 10; h += `<line x1="${c + 68}" y1="${Y}" x2="${c + (M ? 108 : 92)}" y2="${Y}" stroke="${M ? "#ffd166" : "#eaf1ff"}" stroke-width="${M ? 6 : 4}"/>`; }
    h += n(c + 116, 574, a) + n(c + 116, 234, b) + `<line x1="${c - 104}" y1="${y}" x2="${c - 14}" y2="${y}" stroke="#7ef0b0" stroke-width="5"/>` + et(c + 48, 90, t) + et(c + 48, 742, v); });
  return peste("fd42", h); };
/* ===== Temele 4.3 și 4.4 (clasa a VI-a) ===== */
F["foto-montaj43"] = () => peste("fm43", "");
F["foto-bila44"] = () => peste("fb44", `${et(290, 90, LB("rece: trece", "холодный: проходит", "cold: it passes"))}${et(1070, 90, LB("încălzită: nu trece", "нагретый: не проходит", "hot: does not pass"))}`);
F["foto-rosturi44"] = () => peste("fo44", `${sgL(420, 470, 540, 420, "#ff9f43", 8)}${sgL(740, 330, 620, 380, "#ff9f43", 8)}`);
F["foto-fire44"] = () => peste("ff44", `<path d="M388 160 Q 760 300 1108 332" fill="none" stroke="#5ad1ef" stroke-width="6" stroke-dasharray="16 11"/>${et(810, 250, LB("iarna", "зимой", "in winter"), "start")}${et(760, 440, LB("vara", "летом", "in summer"))}`);
F["foto-lac44"] = () => peste("fl44", [[372, "0 °C"], [492, "1 °C"], [566, "2 °C"], [640, "3 °C"], [716, "4 °C"]].map(([y, t]) => et(150, y, t)).join("") + `${et(672, 372, LB("gheață", "лёд", "ice"))}`);
F["foto-sticla44"] = () => peste("fs44", "");
/* ===== Tema 4.5 (clasa a VI-a) ===== */
F["foto-echipe45"] = () => peste("fe45", [[440, 130, "S"], [740, 430, "T"], [890, 575, "E"], [1050, 205, "A"], [470, 560, "M"]].map(([x, y, t]) => et(x + 74, y + 10, t)).join(""));
F["foto-sticla45"] = () => peste("fs45", `${et(860, 300, LB("urcă la cald", "при нагревании поднимается", "rises when warm"), "start")}${sgL(840, 330, 700, 240, "#ff9f43", 8)}`);
F["foto-protectie45"] = () => peste("fp45", `${et(336, 60, LB("pe caniculă", "в жару", "in a heatwave"))}${et(1008, 60, LB("pe ger", "в мороз", "in frost"))}`);
F["foto-meteo45"] = () => { const Z = LB(["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"], ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]), V = [-2, 0, 3, 5, 4, 1, -4]; let h = "";
  const s = (x, y, t, m, c, a = "start") => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" style="font:800 ${m}px Inter,system-ui,sans-serif">${t}</text>`;
  h += s(672, 172, LB("Vremea", "Погода", "Weather"), 46, "#1b2438", "middle");
  V.forEach((v, i) => { const y = 238 + i * 62; h += `<line x1="556" y1="${y + 16}" x2="788" y2="${y + 16}" stroke="#b9c6da" stroke-width="2"/>` + s(560, y, Z[i], 42, "#1b2438") + s(786, y, (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + " °C", 42, v > 0 ? "#c92a2a" : v < 0 ? "#1864ab" : "#1b2438", "end"); });
  return peste("fw45", h); };
/* ===== Capitolul V (clasa a VI-a) ===== */
const semn6 = (x, y, s, r = 24) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s === "+" ? "#d8322f" : "#1d5fd0"}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y + r * .52}" text-anchor="middle" fill="#fff" style="font:900 ${r * 1.55}px Inter,system-ui,sans-serif">${s === "+" ? "+" : "−"}</text>`;
F["foto-par51"] = () => peste("fr51", `${semn6(1000, 80, "-")}${semn6(985, 330, "-")}${semn6(450, 330, "+")}${semn6(620, 240, "+")}`);
F["foto-tub51"] = () => peste("fu51", `${semn6(610, 262, "-", 20)}${semn6(800, 420, "-", 20)}`);
F["foto-ambra51"] = () => peste("fa51", "");
F["foto-sfere51"] = () => peste("fs51", `${et(265, 62, LB("se resping", "отталкиваются", "repel"))}${et(672, 62, LB("se resping", "отталкиваются", "repel"))}${et(1062, 62, LB("se atrag", "притягиваются", "attract"))}` + [[155, "+"], [376, "+"], [566, "-"], [782, "-"], [1036, "+"], [1098, "-"]].map(([x, s]) => semn6(x, 505, s, 21)).join("") + `${sgL(124, 575, 84, 575, "#ff9f43", 7)}${sgL(406, 575, 446, 575, "#ff9f43", 7)}${sgL(538, 575, 498, 575, "#ff9f43", 7)}${sgL(812, 575, 852, 575, "#ff9f43", 7)}${sgL(970, 575, 1028, 575, "#7ef0b0", 7)}${sgL(1164, 575, 1106, 575, "#7ef0b0", 7)}`);
F["foto-scara52"] = () => peste("fc52", [[132, 710, LB("galaxia", "галактика", "galaxy")], [430, 60, LB("Sistemul Solar", "Солнечная с.", "Solar System")], [672, 710, LB("Pământul", "Земля", "Earth")], [940, 60, LB("omul", "человек", "person")], [1212, 710, LB("atomul", "атом", "atom")]].map(([x, y, t]) => et(x, y, t)).join(""));
F["foto-model52"] = () => peste("fm52", `${semn6(853, 155, "-")}${semn6(498, 337, "-")}${semn6(843, 337, "-")}${semn6(489, 516, "-")}${semn6(853, 516, "-")}${semn6(609, 335, "+")}`);
F["foto-atomium52"] = () => peste("fx52", et(170, 90, "102 m"));
/* ===== Temele 5.3 și 5.4 (clasa a VI-a) ===== */
F["foto-unelte53"] = () => peste("fn53", "");
F["foto-corpuri53"] = () => peste("fp53", `${et(320, 90, LB("conductoare", "проводники", "conductors"))}${et(1070, 90, LB("izolatoare", "изоляторы", "insulators"))}<line x1="690" y1="60" x2="690" y2="700" stroke="#1d5fd0" stroke-width="4" stroke-dasharray="14 12"/>`);
F["foto-electroscop53"] = () => peste("fq53", `${semn6(652, 480, "-", 15)}${semn6(600, 570, "-", 15)}${semn6(706, 510, "-", 15)}${semn6(738, 568, "-", 15)}${semn6(735, 92, "-", 15)}`);
F["foto-electrometre53"] = () => { let h = ""; [350, 993].forEach((c) => { for (let a = 0; a <= 60; a += 10) { const u = (a - 90) * Math.PI / 180, r = a % 20 ? 150 : 143; h += `<line x1="${c + r * Math.cos(u)}" y1="${432 + r * Math.sin(u)}" x2="${c + 160 * Math.cos(u)}" y2="${432 + 160 * Math.sin(u)}" stroke="#1b2438" stroke-width="${a % 20 ? 3 : 5}"/>`; } });
  const ac = (c, a) => { const u = (a - 90) * Math.PI / 180; return `<line x1="${c - 128 * Math.cos(u)}" y1="${432 - 128 * Math.sin(u)}" x2="${c + 138 * Math.cos(u)}" y2="${432 + 138 * Math.sin(u)}" stroke="#c1121f" stroke-width="7" stroke-linecap="round"/><circle cx="${c}" cy="432" r="11" fill="#8a6a2a"/>`; };
  return peste("fo53", h + ac(350, 42) + ac(993, 0) + semn6(300, 92, "-", 17) + semn6(398, 92, "-", 17) + et(350, 712, LB("electrizat", "заряжен", "charged")) + et(993, 712, LB("neutru", "нейтрален", "neutral"))); };
F["foto-borcan53"] = () => peste("fb53", "");
F["foto-manuscris54"] = () => peste("fm54", `${semn6(560, 240, "-", 18)}${semn6(840, 440, "-", 18)}${semn6(905, 480, "-", 18)}${semn6(985, 445, "-", 18)}`);
F["foto-pendul54"] = () => peste("fd54", "");
F["foto-jet54"] = () => peste("fj54", `${semn6(640, 300, "-", 20)}${semn6(652, 430, "-", 20)}${semn6(662, 560, "-", 20)}${semn6(520, 430, "+", 17)}${semn6(560, 520, "+", 17)}`);
/* ===== Temele 5.5 și 5.6 (clasa a VI-a) ===== */
const pol6 = (x, y, t, m = 46, a = 0) => `<text x="${x}" y="${y}" text-anchor="middle"${a ? ` transform="rotate(${a} ${x} ${y - m * .35})"` : ""} fill="#fff" stroke="rgba(10,20,50,.55)" stroke-width="5" paint-order="stroke" style="font:900 ${m}px Inter,system-ui,sans-serif">${t}</text>`;
F["foto-furtuna55"] = () => peste("fu55", `${[[470, 70], [600, 60], [730, 90]].map(([x, y]) => semn6(x, y, "+", 20)).join("")}${[[470, 215], [650, 215], [760, 290]].map(([x, y]) => semn6(x, y, "-", 20)).join("")}${[[745, 478], [935, 478]].map(([x, y]) => semn6(x, y, "+", 17)).join("")}`);
F["foto-masina55"] = () => peste("fm55", `<path d="M632 163 L645 156 L652 168 L666 158 L676 170 L688 157 L698 166 L713 162" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" opacity=".35"/><path d="M632 163 L645 156 L652 168 L666 158 L676 170 L688 157 L698 166 L713 162" fill="none" stroke="#d9ecff" stroke-width="4" stroke-linejoin="round"/>${semn6(605, 108, "-", 18)}${semn6(738, 108, "+", 18)}`);
F["foto-casa55"] = () => { const b = "M700 -5 L742 28 L716 40 L768 22 L752 52 L797 38"; return peste("fc55", `<path d="${b}" fill="none" stroke="#bcd7ff" stroke-width="16" opacity=".35" stroke-linejoin="round"/><path d="${b}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M797 50 L799 222 L635 366 L648 380 L648 700" fill="none" stroke="#ffd166" stroke-width="6" stroke-dasharray="16 11" marker-end="url(#fc55)"/>${semn6(838, 200, "-", 17)}${semn6(612, 430, "-", 17)}${semn6(612, 560, "-", 17)}`); };
F["foto-copac55"] = () => peste("fk55", "");
F["foto-forme56"] = () => peste("ff56", `${pol6(330, 250, "S", 54)}${pol6(575, 250, "N", 54)}${pol6(842, 250, "S", 44)}${pol6(950, 352, "N", 44)}${et(505, 398, "S")}${et(842, 592, "N")}`);
F["foto-clame56"] = () => peste("fl56", `${pol6(545, 395, "S", 56)}${pol6(790, 395, "N", 56)}`);
F["foto-pilitura56"] = () => peste("fp56", `${pol6(560, 398, "S", 54)}${pol6(790, 398, "N", 54)}`);
F["foto-busola56"] = () => peste("fb56", `<text x="800" y="470" class="et" text-anchor="middle">N</text><text x="550" y="300" class="et" text-anchor="middle">S</text>`);
/* ===== Temele 6.1 și 6.2 (clasa a VI-a) ===== */
const raz6 = (x1, y1, x2, y2, c = "#ffe066", w = 5) => sgL(x1, y1, x2, y2, c, w);
F["foto-cinema61"] = () => peste("fc61", `${raz6(668, 440, 610, 372)}${raz6(530, 372, 430, 520)}${raz6(550, 385, 520, 520)}`);
F["foto-naturale61"] = () => peste("fn61", "");
F["foto-artificiale61"] = () => peste("fa61", [[236, 240], [517, 335], [1117, 340]].map(([x, y]) => [-140, -90, -40].map((a) => { const u = a * Math.PI / 180, r = x === 517 ? 92 : 46; return raz6(x + r * Math.cos(u), y + r * Math.sin(u), x + (r + 58) * Math.cos(u), y + (r + 58) * Math.sin(u), "#ffe066", 4); }).join("")).join("") + raz6(700, 575, 610, 640, "#ffe066", 4));
F["foto-corpuri61"] = () => peste("fo61", `${et(245, 140, LB("transparent", "прозрачное", "transparent"))}${et(670, 140, LB("translucid", "полупрозрачное", "translucent"))}${et(1098, 140, LB("opac", "непрозрачное", "opaque"))}`);
F["foto-raze62"] = () => peste("fr62", `${raz6(455, 205, 640, 470)}${raz6(420, 215, 520, 480)}${raz6(495, 190, 745, 400)}`);
F["foto-laser62"] = () => peste("fl62", `${raz6(200, 250, 420, 250, "#c8ffd8", 4)}${raz6(340, 470, 560, 425)}${raz6(340, 480, 560, 480)}${raz6(340, 490, 560, 535)}`);
F["foto-gard62"] = () => peste("fg62", `<line x1="478" y1="112" x2="926" y2="166" stroke="rgba(10,20,50,.6)" stroke-width="8"/><line x1="478" y1="112" x2="926" y2="166" stroke="#ffe066" stroke-width="4" stroke-dasharray="14 9"/>${raz6(700, 139, 640, 132)}`);
F["foto-drum62"] = () => peste("fd62", `${raz6(560, 520, 800, 420)}${raz6(890, 330, 700, 470, "#fff", 7)}`);
/* ===== Temele 6.3 și 6.4 (clasa a VI-a) ===== */
F["foto-teatru63"] = () => peste("ft63", `${raz6(676, 108, 600, 205)}${raz6(694, 108, 790, 160)}`);
F["foto-mar63"] = () => peste("fm63", `<line x1="248" y1="398" x2="990" y2="292" stroke="#ffe066" stroke-width="3" stroke-dasharray="12 8"/><line x1="248" y1="400" x2="1020" y2="498" stroke="#ffe066" stroke-width="3" stroke-dasharray="12 8"/>${raz6(300, 391, 480, 365, "#ffe066", 4)}${raz6(300, 407, 480, 430, "#ffe066", 4)}`);
F["foto-penumbra63"] = () => peste("fp63", `${et(672, 320, LB("umbră", "тень", "umbra"))}${et(672, 600, LB("penumbră", "полутень", "penumbra"))}`);
F["foto-ceas63"] = () => peste("fs63", `${raz6(560, 60, 700, 120)}`);
F["foto-soare64"] = () => peste("fs64", "");
F["foto-ochelari64"] = () => peste("fo64", `${raz6(1180, 30, 1010, 150, "#ffe066", 5)}`);
F["foto-luna64"] = () => peste("fl64", "");
/* == imagini noi == */
F["foto-fierberen"] = () => peste("nt43fierbere", `<g data-k="c">${et(890, 250, `${LB("≈ 100 °C", "≈ 100 °C", "≈ 100 °C")}`, "start")}</g>`);
/* == sfârșit imagini noi == */
F["foto-telescop64"] = () => peste("ft64", `${raz6(620, 170, 680, 330, "#cfe4ff", 4)}${raz6(660, 160, 712, 325, "#cfe4ff", 4)}`);

/* Întrebarea-mister: elevul alege o ipoteză; la sfârșitul temei, blocul „dezl” o compară cu explicația. */
const MIS = (id) => (window.FIZ8 ? window.FIZ8.lab("mister-" + id) : {});
IX.mister = (b) => `<div class="box mister"><h4><span class="lbl">Întrebarea-mister</span></h4><p class="mis-q">${b.q}</p><div class="sq-o">${ordineIx(b.opt).map((j) => `<button type="button" class="opt-b" data-j="${j}">${b.opt[j]}</button>`).join("")}</div><p class="mis-r" aria-live="polite">Alege o ipoteză. Nu-i nimic dacă greșești: așa încep toți cercetătorii.</p></div>`;
IX.leagaMister = (el, b) => {
  const st = MIS(b.id), r = el.querySelector(".mis-r");
  const arata = () => { if (st.a == null) return; el.querySelectorAll(".opt-b").forEach((x) => { const on = +x.dataset.j === st.a; x.classList.toggle("ales", on); x.setAttribute("aria-pressed", on); }); r.textContent = "Ipoteza ta este notată. La sfârșitul temei afli dacă ai avut dreptate."; };
  el.querySelectorAll(".opt-b").forEach((x) => x.onclick = () => { st.a = +x.dataset.j; if (window.FIZ8) window.FIZ8.salveaza(); arata(); document.querySelectorAll("[data-dezl]").forEach((z) => z.dispatchEvent(new Event("ipoteza"))); });
  arata();
};
IX.dezl = (b) => `<div class="box dezl" data-dezl><h4><span class="lbl">Dezlegarea misterului</span></h4><p class="mis-a"></p>${b.h}</div>`;
const CIT = (s) => (document.documentElement.lang === "ru" ? "«" + s + "»" : document.documentElement.lang === "en" ? "“" + s + "”" : "„" + s + "”");
IX.leagaDezl = (el, b) => {
  const z = el.querySelector("[data-dezl]"), a = el.querySelector(".mis-a");
  const arata = () => { const st = MIS(b.id); a.innerHTML = st.a == null ? "Încă n-ai ales o ipoteză la începutul temei. Întoarce-te și alege una." : st.a === b.c ? "<span>Ai avut dreptate!</span> <span class='notr'>" + CIT(b.opt[st.a]) + ".</span>" : "<span>Ipoteza ta a fost:</span> <span class='notr'>" + CIT(b.opt[st.a]) + ".</span> <span>Acum știi mai mult. Iată explicația.</span>"; };
  z.addEventListener("ipoteza", arata); arata();
};
/* Insigna temei: se aprinde când sunt rezolvate cel puțin 80 % din întrebări și probleme. */
IX.insg = (b) => `<div class="insg" data-insg="${b.id}"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ig6" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f0a21a"/></linearGradient></defs><path d="M34 60 L22 96 L38 88 L50 98 L62 88 L78 96 L66 60 Z" fill="#1d5fd0"/><circle cx="50" cy="42" r="36" fill="url(#ig6)" stroke="#b7791f" stroke-width="3"/><circle cx="50" cy="42" r="27" fill="#fff" opacity=".9"/><circle cx="50" cy="38" r="9" fill="#d8322f"/><circle cx="39" cy="50" r="6" fill="#8fb4ec"/><circle cx="61" cy="50" r="6" fill="#8fb4ec"/></svg><div><h3>${b.nume}</h3><p class="insg-t"></p><div class="bar"><i style="width:0%"></i></div></div></div>`;

/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 6, UMT = {}, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
const UM = {
  "m": { f: 1, tr: ["1 km = 1000 m", "1 cm = 0,01 m", "1 mm = 0,001 m"] },
  "s": { f: 1, tr: ["1 min = 60 s", "1 h = 3600 s", "1 ms = 0,001 s"] },
  "kg": { f: 1, tr: ["1 t = 1000 kg", "1 g = 0,001 kg", "1 mg = 0,000 001 kg"] },
  "A": { f: 1, tr: ["1 mA = 0,001 A", "1000 mA = 1 A"] },
  "K": { f: 1, tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "mol": { f: 1, tr: ["1 kmol = 1000 mol"] },
  "m/s": { tr: ["36 km/h = 10 m/s", "1 km/s = 1000 m/s"] },
  "m/s²": {},
  "N": { eq: "1 N = 1 kg·m/s²", k: 11, tr: ["1 kN = 1000 N", "1 mN = 0,001 N"] },
  "N/kg": { eq: "1 N/kg = 1 m/s²", k: 11 },
  "N/m": { tr: ["1 N/cm = 100 N/m"] },
  "Pa": { eq: "1 Pa = 1 N/m²", tr: ["1 kPa = 1000 Pa", "1 MPa = 10⁶ Pa", "1 atm ≈ 10⁵ Pa"] },
  "m²": { tr: ["1 dm² = 0,01 m²", "1 cm² = 0,0001 m²", "1 mm² = 10⁻⁶ m²"] },
  "m³": { tr: ["1 L = 1 dm³ = 0,001 m³", "1 mL = 1 cm³ = 0,000 001 m³"] },
  "kg/m³": { tr: ["1 g/cm³ = 1000 kg/m³"] },
  "J": { eq: "1 J = 1 N·m", tr: ["1 kJ = 1000 J", "1 MJ = 10⁶ J"] },
  "W": { eq: "1 W = 1 J/s", tr: ["1 kW = 1000 W", "1 MW = 10⁶ W"] },
  "Hz": { eq: "1 Hz = 1 s⁻¹", tr: ["1 kHz = 1000 Hz", "1 MHz = 10⁶ Hz"] },
  "°C": { alt: 1, tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "°F": { alt: 1, tr: ["32 °F = 0 °C", "212 °F = 100 °C"] },
  "kWh": { alt: 1, eq: "1 kWh = 3,6·10⁶ J", tr: ["1 kWh = 1000 W · 3600 s"] },
  "J/(kg·°C)": { tr: ["1 kJ/(kg·°C) = 1000 J/(kg·°C)"] },
  "J/(kg·K)": { tr: ["1 kJ/(kg·K) = 1000 J/(kg·K)"] },
  "J/°C": { tr: ["1 kJ/°C = 1000 J/°C"] }, "J/K": {},
  "J/kg": { tr: ["1 kJ/kg = 1000 J/kg", "1 MJ/kg = 10⁶ J/kg"] },
  "J/(mol·K)": {}, "J/m³": { eq: "1 J/m³ = 1 Pa", k: 11 },
  "kg/mol": { tr: ["1 g/mol = 0,001 kg/mol"] }, "m³/mol": { tr: ["1 L/mol = 0,001 m³/mol"] },
  "m⁻³": { tr: ["1 cm⁻³ = 10⁶ m⁻³"] }, "mol⁻¹": {}, "K⁻¹": {},
  "C": { tr: ["1 μC = 0,000 001 C", "1 C = 1 000 000 μC"] },
  "V": { eq: "1 V = 1 J/C", tr: ["1 kV = 1000 V", "1 mV = 0,001 V"] },
  "V/m": { eq: "1 V/m = 1 N/C", tr: ["1 kV/m = 1000 V/m"] },
  "N/C": { eq: "1 N/C = 1 V/m", k: 11, tr: ["1 kN/C = 1000 N/C"] },
  "Ω": { eq: "1 Ω = 1 V/A", tr: ["1 kΩ = 1000 Ω", "1 MΩ = 10⁶ Ω"] },
  "Ω·m": { tr: ["1 Ω·mm²/m = 10⁻⁶ Ω·m"] },
  "F": { eq: "1 F = 1 C/V", tr: ["1 μF = 10⁻⁶ F", "1 nF = 10⁻⁹ F", "1 pF = 10⁻¹² F"] },
  "T": { eq: "1 T = 1 N/(A·m)", tr: ["1 mT = 0,001 T"] },
  "Wb": { eq: "1 Wb = 1 T·m²", tr: ["1 mWb = 0,001 Wb"] },
  "H": { eq: "1 H = 1 Wb/A", tr: ["1 mH = 0,001 H"] },
  "C²/(N·m²)": { eq: "1 C²/(N·m²) = 1 F/m", k: 11 },
  "Gy": { eq: "1 Gy = 1 J/kg", tr: ["1 mGy = 0,001 Gy"] },
  "Sv": { eq: "1 Sv = 1 J/kg", tr: ["1 mSv = 0,001 Sv", "1 μSv = 10⁻⁶ Sv"] },
  "kg/C": { tr: ["1 mg/C = 10⁻⁶ kg/C"] }, "C/mol": {},
  "dioptrie (m⁻¹)": { d: ["m⁻¹", "м⁻¹", "m⁻¹"] },
  "rot/s": { eq: "1 rot/s = 1 Hz", k: 8 },
  "%": { alt: 2, tr: ["100 % = 1", "25 % = 0,25"] },
  "°": { tr: ["180° = π rad"], k: 11 }
};
const MICI = KL === 9 ? ["lam"] : KL === 11 ? ["r0m", "lmb"] : [];      // lungimi foarte mici: se arată μm și nm
const RUU = { "μm": "мкм", nm: "нм", kWh: "кВт·ч", rot: "об", mol: "моль", kmol: "кмоль", atm: "атм", min: "мин", rad: "рад", ms: "мс", h: "ч", s: "с", km: "км", dm: "дм", cm: "см", mm: "мм", m: "м", mg: "мг", kg: "кг", g: "г", t: "т", mL: "мл", L: "л",
  kPa: "кПа", MPa: "МПа", Pa: "Па", kN: "кН", mN: "мН", N: "Н", kJ: "кДж", MJ: "МДж", J: "Дж", kW: "кВт", MW: "МВт", W: "Вт", kHz: "кГц", MHz: "МГц", Hz: "Гц", mA: "мА", "μA": "мкА", A: "А", kV: "кВ", mV: "мВ", V: "В", "μC": "мкКл", nC: "нКл", C: "Кл",
  "kΩ": "кОм", "MΩ": "МОм", "Ω": "Ом", "μF": "мкФ", nF: "нФ", pF: "пФ", F: "Ф", mT: "мТл", T: "Тл", mWb: "мВб", Wb: "Вб", mH: "мГн", H: "Гн", mGy: "мГр", Gy: "Гр", mSv: "мЗв", "μSv": "мкЗв", Sv: "Зв", K: "К" };
/* scrie unitatea sau transformarea în limba paginii */
const scrieU = (x) => LM === "ru" ? x.replace(/(°?)([A-Za-zμΩ]+)/g, (m, g, u) => (g || !RUU[u] ? m : RUU[u])) : LM === "en" ? x.replace(/(\d),(\d)/g, "$1.$2").replace(/\brot\b/g, "rev") : x;
const UMK = {}; Object.keys(UM).forEach((k) => { UMK[UM[k].d ? k : scrieU(k)] = UMK[k] = k; });
UMK["дптр (м⁻¹)"] = UMK["dioptre (m⁻¹)"] = "dioptrie (m⁻¹)";
IX.unit = (b) => {
  const G = [], fara = [], alt = {};
  b.lista.forEach((k) => {
    const q = Q[k]; if (!q) return;
    if (/^[–-]$/.test(q.u)) { (/adimens|^dimens|^безразм/.test(q.un) ? fara : (alt[q.un] = alt[q.un] || [])).push(k); return; }
    let g = G.find((z) => z.u === q.u); if (!g) G.push(g = { u: q.u, un: q.un, l: [] }); g.l.push(k);
  });
  if (!G.length && !fara.length) return "";
  const marime = (k) => `<li>${IX.q(k)}<span>${Q[k].n}</span></li>`;
  const card = (g) => {
    const o = UM[UMK[g.u]] || {}, mici = g.u === (LM === "ru" ? "м" : "m") && g.l.some((k) => MICI.includes(k)), eq = o.eq && KL >= (o.k || 0) ? scrieU(o.eq) : "", tr = (mici ? ["1 mm = 0,001 m", "1 μm = 10⁻⁶ m", "1 nm = 10⁻⁹ m"] : o.tr || []).filter(() => o.eq || KL >= (o.k || 0)).map(scrieU);
    return `<div class="um"><div class="um-s${g.u.length > 6 ? " lung" : ""}">${o.d ? LU(...o.d) : g.u}</div><div class="um-d"><b class="um-n">${g.un}</b>${o.f ? `<i class="um-f">${LU("unitate fundamentală", "основная единица СИ", "SI base unit")}</i>` : ""}${o.alt === 1 ? `<i class="um-f nu">${LU("nu este unitate SI", "не единица СИ", "not an SI unit")}</i>` : ""}
      <ul>${g.l.map(marime).join("")}</ul>${eq ? `<p class="um-e">${eq}</p>` : ""}${tr.length ? `<p class="um-t">${tr.map((z) => `<span>${z}</span>`).join("")}</p>` : ""}</div></div>`;
  };
  const rand = (t, l) => `<div class="um-x"><b>${t}</b><ul>${l.map(marime).join("")}</ul></div>`;
  return `<div class="fbox ubox"><div class="fb-h"><span class="lbl">${LU("Unități", "Единицы", "Units")}</span> ${LU("Unitățile de măsură în SI", "Единицы измерения в СИ", "Units of measurement in SI")}</div>
    <div class="um-g">${G.map(card).join("")}</div>${fara.length ? rand(LU("Fără unitate de măsură:", "Без единицы измерения:", "Without a unit:"), fara) : ""}${Object.keys(alt).map((t) => rand(t[0].toUpperCase() + t.slice(1) + ":", alt[t])).join("")}
    ${G.length ? `<p class="um-r">${LU("Înainte de calcul, transformă toate valorile în aceste unități.", "Перед расчётом переведи все значения в эти единицы.", "Before calculating, convert all the values to these units.")}</p>` : ""}</div>`;
};
/* adaugă caseta în lista de blocuri a temei: după ultima formulă, altfel înainte de „Reține” */
IX.cuUnitati = (l, id) => {
  const m = l.find((b) => b.t === "marimi"), lista = m ? m.lista : UMT[id]; if (!lista) return l;
  let i = l.map((b) => b.t).lastIndexOf("fbox"); i = i >= 0 ? i + 1 : l.findIndex((b) => b.t === "ret" || b.t === "marimi"); if (i < 0) i = l.length;
  return [...l.slice(0, i), { t: "unit", lista }, ...l.slice(i)];
};
/* sfârșit unități */
})();
