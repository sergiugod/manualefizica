/* Componente interactive ale manualului:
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
const Q = IX.Q = {
  x:   { s: it("x"), n: "elongația", un: "metru", u: "m", d: "distanța de la poziția de echilibru până la oscilator, într-un moment dat" },
  A:   { s: it("A"), n: "amplitudinea oscilațiilor", un: "metru", u: "m", d: "elongația maximă; distanța de la poziția de echilibru până la poziția extremă" },
  T:   { s: it("T"), n: "perioada oscilațiilor", un: "secundă", u: "s", d: "durata unei oscilații complete" },
  nu:  { s: `<span class="mi">𝜈</span>`, n: "frecvența oscilațiilor", un: "hertz", u: "Hz", d: "numărul de oscilații complete efectuate într-o secundă; 1 Hz = 1 s⁻¹" },
  t:   { s: it("t"), n: "timpul (durata)", un: "secundă", u: "s", d: "intervalul de timp în care se efectuează oscilațiile numărate" },
  N:   { s: it("N"), n: "numărul de oscilații complete", un: "mărime adimensională", u: "–", d: "câte oscilații complete s-au efectuat; este un număr, fără unitate de măsură" },
  l:   { s: it("l"), n: "lungimea pendulului", un: "metru", u: "m", d: "distanța de la punctul de suspensie până la centrul bilei" },
  d:   { s: it("d"), n: "distanța parcursă", un: "metru", u: "m", d: "lungimea drumului parcurs de corp" },
  m:   { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "masa corpului care oscilează" },
  k:   { s: it("k"), n: "constanta elastică (rigiditatea)", un: "newton pe metru", u: "N/m", d: "arată cât de greu se deformează resortul" },
  g:   { s: it("g"), n: "accelerația gravitațională", un: "newton pe kilogram", u: "N/kg", d: "la suprafața Pământului g ≈ 9,8 N/kg; în probleme, dacă enunțul o indică, g ≈ 10 N/kg" },
  h:   { s: it("h"), n: "înălțimea", un: "metru", u: "m", d: "înălțimea corpului față de nivelul ales ca nivel zero" },
  E:   { s: it("E"), n: "energia mecanică", un: "joule", u: "J", d: "suma energiei potențiale și a energiei cinetice" },
  Ec:  { s: `${it("E")}<sub>c</sub>`, n: "energia cinetică", un: "joule", u: "J", d: "energia corpului datorată mișcării lui" },
  Ep:  { s: `${it("E")}<sub>p</sub>`, n: "energia potențială", un: "joule", u: "J", d: "energia datorată poziției corpului sau deformării resortului" },
  v:   { s: `<span class="mi">𝓋</span>`, n: "viteza", un: "metru pe secundă", u: "m/s", d: "distanța parcursă într-o unitate de timp" },
  lam: { s: it("λ"), n: "lungimea de undă", un: "metru", u: "m", d: "distanța pe care se propagă unda într-o perioadă" },
  Lp:  { s: `${it("L")}<sub>p</sub>`, n: "nivelul sonor", un: "decibel (unitate din afara SI)", u: "dB", d: "arată tăria sunetului percepută de om" },
  /* Capitolul II: fenomene termice */
  tc:  { s: it("t"), n: "temperatura", un: "grad Celsius", u: "°C", d: "mărimea fizică ce caracterizează starea de încălzire a unui corp; se măsoară cu termometrul" },
  Tk:  { s: it("T"), n: "temperatura absolută", un: "kelvin", u: "K", d: "temperatura după scara Kelvin: T = t + 273,15; la 0 K mișcarea termică a moleculelor încetează" },
  dtc: { s: `Δ${it("t")}`, n: "variația temperaturii", un: "grad Celsius", u: "°C", d: "diferența dintre temperatura finală și cea inițială: Δt = t₂ − t₁; numeric este egală cu ΔT" },
  dTk: { s: `Δ${it("T")}`, n: "variația temperaturii absolute", un: "kelvin", u: "K", d: "ΔT = T₂ − T₁; o variație de 1 K este egală cu o variație de 1 °C" },
  U:   { s: it("U"), n: "energia internă", un: "joule", u: "J", d: "energia de mișcare și de interacțiune a tuturor particulelor din care este alcătuit corpul" },
  Qc:  { s: it("Q"), n: "cantitatea de căldură", un: "joule", u: "J", d: "mărimea care arată cu cât variază energia internă a corpului la transferul de căldură: ΔU = Q" },
  cs:  { s: it("c"), n: "căldura specifică", un: "joule pe kilogram-grad Celsius", u: "J/(kg·°C)", d: "căldura necesară pentru a schimba cu 1 °C temperatura a 1 kg de substanță; depinde de natura substanței" },
  Cc:  { s: it("C"), n: "capacitatea termică", un: "joule pe grad Celsius", u: "J/°C", d: "căldura necesară pentru a schimba cu 1 °C temperatura întregului corp: C = c·m" },
  lt:  { s: `${it("λ")}<sub>t</sub>`, n: "căldura latentă specifică de topire", un: "joule pe kilogram", u: "J/kg", d: "căldura necesară pentru a topi 1 kg de substanță aflată la temperatura de topire" },
  lv:  { s: `${it("λ")}<sub>v</sub>`, n: "căldura latentă specifică de vaporizare", un: "joule pe kilogram", u: "J/kg", d: "căldura necesară pentru a transforma în vapori 1 kg de lichid la temperatura de fierbere" },
  qc:  { s: it("q"), n: "puterea calorică a combustibilului", un: "joule pe kilogram", u: "J/kg", d: "căldura care se degajă la arderea completă a 1 kg de combustibil" },
  mc:  { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "masa corpului (a substanței sau a combustibilului)" },
  eta: { s: it("η"), n: "randamentul", un: "mărime adimensională", u: "–", d: "arată ce parte din căldura obținută la arderea combustibilului devine lucru util sau căldură utilă; η < 1 (sau sub 100 %)" },
  Lm:  { s: it("L"), n: "lucrul mecanic", un: "joule", u: "J", d: "lucrul unei forțe constante: L = F·d" },
  Qu:  { s: `${it("Q")}<sub>u</sub>`, n: "căldura utilă", un: "joule", u: "J", d: "partea din căldura degajată la ardere care ajunge la corpul încălzit sau se transformă în lucru util" },
  Qt:  { s: `${it("Q")}<sub>t</sub>`, n: "căldura totală", un: "joule", u: "J", d: "căldura degajată la arderea completă a combustibilului: Q = q·m" },
  Fm:  { s: it("F"), n: "forța", un: "newton", u: "N", d: "forța de tracțiune a motorului" },
  Pm:  { s: it("P"), n: "puterea", un: "watt", u: "W", d: "lucrul efectuat într-o secundă: P = L/τ" },
  tau: { s: it("τ"), n: "timpul", un: "secundă", u: "s", d: "durata procesului (încălzirii, funcționării motorului)" },
  V:   { s: it("V"), n: "volumul", un: "metru cub", u: "m³", d: "spațiul ocupat de corp; 1 l = 1 dm³ = 0,001 m³" },
  rho: { s: it("ρ"), n: "densitatea", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a substanței: ρ = m/V" },
  /* Capitolul III. Electrocinetica */
  qe:  { s: it("q"), n: "sarcina electrică", un: "coulomb", u: "C", d: "caracterizează starea de electrizare a unui corp; sarcina transportată de curent: q = I·t" },
  ee:  { s: it("e"), n: "sarcina electronului (sarcina elementară)", un: "coulomb", u: "C", d: "cea mai mică sarcină electrică: e = 1,6·10⁻¹⁹ C; sarcina electronului este negativă" },
  Ne:  { s: it("N"), n: "numărul de electroni", un: "mărime adimensională", u: "–", d: "câte particule încărcate au trecut: q = N·e" },
  Ue:  { s: it("U"), n: "tensiunea electrică", un: "volt", u: "V", d: "lucrul efectuat la deplasarea sarcinii de 1 C între două puncte: U = L/q; se măsoară cu voltmetrul" },
  Ie:  { s: it("I"), n: "intensitatea curentului electric", un: "amper", u: "A", d: "sarcina care trece prin secțiunea transversală a conductorului într-o secundă: I = q/t; se măsoară cu ampermetrul" },
  te:  { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "intervalul de timp în care trece curentul" },
  Re:  { s: it("R"), n: "rezistența electrică", un: "ohm", u: "Ω", d: "caracterizează proprietatea conductorului de a se opune trecerii curentului; se măsoară cu ohmmetrul" },
  rr:  { s: it("ρ"), n: "rezistivitatea", un: "ohm-metru", u: "Ω·m", d: "constanta substanței din care este făcut conductorul: rezistența unui conductor cu lungimea de 1 m și aria secțiunii de 1 m²" },
  lc:  { s: it("l"), n: "lungimea conductorului", un: "metru", u: "m", d: "lungimea firului prin care trece curentul" },
  Sa:  { s: it("S"), n: "aria secțiunii transversale", un: "metru pătrat", u: "m²", d: "aria tăieturii conductorului, perpendiculară pe lungimea lui; 1 mm² = 10⁻⁶ m²" },
  Le:  { s: it("L"), n: "lucrul curentului electric", un: "joule", u: "J", d: "lucrul efectuat de curent pe o porțiune de circuit: L = U·I·t; în practică se măsoară și în kWh" },
  Pe:  { s: it("P"), n: "puterea curentului electric", un: "watt", u: "W", d: "lucrul curentului efectuat într-o secundă: P = U·I" },
  Qj:  { s: it("Q"), n: "căldura degajată", un: "joule", u: "J", d: "căldura degajată de conductorul parcurs de curent: Q = I²·R·t (legea lui Joule)" },
  Wk:  { s: it("E"), n: "energia electrică consumată", un: "kilowatt-oră", u: "kWh", d: "unitate practică de energie: 1 kWh = 3,6·10⁶ J" },
  eps: { s: `<span class="mi">ℰ</span>`, n: "tensiunea electromotoare (t.e.m.)", un: "volt", u: "V", d: "lucrul forțelor secundare la deplasarea sarcinii de 1 C prin interiorul sursei: ℰ = L/q" },
  ri:  { s: it("r"), n: "rezistența interioară a sursei", un: "ohm", u: "Ω", d: "rezistența pe care o opune sursa însăși trecerii curentului" },
  /* Capitolul IV. Efectul magnetic al curentului electric */
  Bm:  { s: it("B"), n: "inducția magnetică", un: "tesla", u: "T", d: "mărimea vectorială ce caracterizează câmpul magnetic; vectorul B este tangent la linia de câmp și are sensul polului N al acului magnetic" },
  Fe:  { s: it("F"), n: "forța electromagnetică", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra unui conductor parcurs de curent; pentru un conductor perpendicular pe linii: F = B·I·l" },
  Fa:  { s: it("F"), n: "forța de atracție a electromagnetului", un: "newton", u: "N", d: "forța cu care electromagnetul atrage un corp de fier; ea poate echilibra greutatea corpului ridicat" },
  Gw:  { s: it("G"), n: "greutatea", un: "newton", u: "N", d: "forța cu care corpul apasă pe suport sau întinde suspensia: G = m·g" },
  ns:  { s: it("n"), n: "numărul de spire", un: "mărime adimensională", u: "–", d: "câte spire (bucle de sârmă) are bobina" },
  Pu:  { s: `${it("P")}<sub>u</sub>`, n: "puterea utilă", un: "watt", u: "W", d: "partea din puterea consumată care se transformă în lucru mecanic util" },
  etm: { s: it("η"), n: "randamentul motorului", un: "mărime adimensională", u: "–", d: "arată ce parte din energia electrică consumată se transformă în lucru mecanic: η = P<sub>u</sub> : P" },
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
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${k}">${Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota}</div>` : ""}
    <div class="fb-leg">${leg}</div>${forme}</div>`;
};
IX.leagaFbox = (el, b) => {
  if (!b.forme) return;
  const f = el.querySelector(".fb-f"), baza = b.f, rev = el.querySelector('[data-f=""]');
  el.querySelectorAll("[data-f]").forEach((x) => x.onclick = () => {
    const k = x.dataset.f;
    f.classList.remove("anim"); void f.offsetWidth; f.classList.add("anim");
    f.innerHTML = k ? b.forme[k] : baza; rev.hidden = !k;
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
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}</div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}</figcaption>${b.pts ? `<div class="fig-info">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</div>` : ""}${pasi}</figure>`;
};
/* Fotografie cu puncte: explicația apare într-o casetă lângă punct, la trecerea cu mouse-ul, la atingere sau cu tasta Tab.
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
    if (getComputedStyle(cas).position !== "absolute") { cas.style.left = cas.style.top = ""; return; }   // ecran îngust: caseta stă sub imagine
    const W = cadru.clientWidth, H = cadru.clientHeight, w = cas.offsetWidth, h = cas.offsetHeight, px = p.x / 100 * W, py = p.y / 100 * H, m = 8, r = 24;
    /* locul casetei: dintre pozițiile din jurul punctului se alege cea care acoperă cel mai puțin din desen */
    const C = cadru.getBoundingClientRect(), ob = [...cadru.querySelectorAll(".hsp, .et, .scr, .hl .sg, .hl .inel")].map((n) => { const q = n.getBoundingClientRect(); return [q.left - C.left, q.top - C.top, q.right - C.left, q.bottom - C.top, n.closest(".hl") ? 3 : 1]; });
    let bun = null;
    for (const [x0, y0] of [[px + r, py - h / 2], [px - r - w, py - h / 2], [px - w / 2, py + r], [px - w / 2, py - r - h], [px + r, py + r], [px - r - w, py + r], [px + r, py - r - h], [px - r - w, py - r - h], [m, m], [W - w - m, m], [m, H - h - m], [W - w - m, H - h - m]]) {
      const x = Math.max(m, Math.min(W - w - m, x0)), y = Math.max(m, Math.min(H - h - m, y0));
      let c = 0.02 * Math.hypot(x + w / 2 - px, y + h / 2 - py);
      for (const [a, s, d, j2, g] of ob) { const lx = Math.min(x + w, d) - Math.max(x, a), ly = Math.min(y + h, j2) - Math.max(y, s); if (lx > 0 && ly > 0) c += g * (20 + 100 * lx * ly / Math.max(1, (d - a) * (j2 - s))); }
      if (x < px + 15 && x + w > px - 15 && y < py + 15 && y + h > py - 15) c += 1e4;      // nu acoperă punctul însuși
      if (!bun || c < bun[2]) bun = [x, y, c];
    }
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
  if (b.foto) return IX.leagaFoto(el, b);
  const info = el.querySelector(".fig-info");
  el.querySelectorAll(".hsp").forEach((h) => h.onclick = () => {
    const p = b.pts[+h.dataset.j];
    el.querySelectorAll(".hsp").forEach((x) => x.classList.toggle("on", x === h));
    info.innerHTML = `<b>${h.dataset.j * 1 + 1}. ${p.t}.</b> ${p.d}`;
    el.querySelectorAll("[data-k]").forEach((g) => g.classList.toggle("hl", (p.k || []).includes(g.dataset.k)));
  });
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
IX.stop = (b) => `<div class="stopq"><div class="sq-h"><span class="lbl">Oprește-te și gândește</span></div><p>${b.q}</p>
  ${b.opt ? `<div class="sq-o">${b.opt.map((o, j) => `<button type="button" class="opt-b" data-j="${j}">${o}</button>`).join("")}</div>` : `<button type="button" class="btn alt" data-r>Arată răspunsul</button>`}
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
/* ---------- Fotografii cu desen exact deasupra (viewBox 1344 × 756): sg = săgeată sau linie, et = etichetă, LB = text în limba paginii ---------- */
const LB = (ro, ru, en) => ({ ru, en }[document.documentElement.lang] || ro);
const peste = (id, h, H = 756) => `<svg viewBox="0 0 1344 ${H}" class="peste" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${h}</svg>`;
const sg = (id, d, c = "", cap = "e") => `<path class="umb" d="${d}"/><path class="sg ${c}" d="${d}" ${cap === "2" ? `marker-start="url(#${id})"` : ""} ${cap ? `marker-end="url(#${id})"` : ""}/>`;
const et = (x, y, t, a = "middle") => `<text class="et" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const etI = (x, y, t, a = "middle") => et(x, y, `<tspan style="font:italic 700 38px 'Times New Roman',serif">${t}</tspan>`, a);   // simbolul unei mărimi, cu litere înclinate
/* zonă pe care caseta cu explicația se ferește s-o acopere */
const feri = (x, y, w, h) => `<rect class="scr" x="${x}" y="${y}" width="${w}" height="${h}" style="fill:none"/>`;
const jos8 = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`;
const IMG = (n, x, y, w, h, extra = "") => `<image href="img/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${extra}/>`;
/* graficele se desenează exact, ca în caiet, pe fotografia foii (foaia: x 150–1194, y 28–730) */
const Cr = "#1b2438", Ga = "#c9d6e8";                                       // creionul și pătrățelele
const tC = (x, y, t, a = "middle", st = "") => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${Cr}" style="font:600 24px Inter,system-ui,sans-serif;${st}">${t}</text>`;
const tI = (x, y, t, a = "start", c = Cr) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" style="font:italic 700 32px 'Times New Roman',serif">${t}</text>`;
const lC = (x1, y1, x2, y2, c = Cr, g = 3, x = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${g}" ${x}/>`;
const foaie = (id, h) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${Cr}"/></marker></defs>${h}`;
const patr = (x0, x1, y0, y1, dx, dy) => { let h = ""; for (let x = x0; x <= x1 + 1; x += dx) h += lC(x, y0, x, y1, Ga, 1.5); for (let y = y1; y >= y0 - 1; y -= dy) h += lC(x0, y, x1, y, Ga, 1.5); return h; };
/* ===== Tema 1.1 ===== */
/* Leagănul, în repaus: lanțurile atârnă vertical */
F["foto-leagan"] = () => peste("fle", `<g data-k="sus"><circle class="inel" cx="526" cy="102" r="26"/><circle class="inel" cx="818" cy="104" r="26"/></g>
  <path d="M672 100 V 640" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>
  <g data-k="ech"><rect class="inel" x="500" y="526" width="344" height="58" rx="14"/></g>
  <g data-k="dir">${sg("fle", "M672 612 V 728", "c5", "2")}${et(700, 690, LB("înainte și înapoi", "вперёд и назад", "back and forth"), "start")}</g>`);
/* Pendulul ceasului: fotografia îl arată abătut spre dreapta; verticala și poziția opusă sunt desenate */
F["foto-ceas"] = () => peste("fce", `<g data-k="ech"><path d="M710 0 V 690" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><path class="inel" d="M710 0 V 690" style="stroke-width:9"/></g>
  <g data-k="opus"><path d="M584 0 L 538 330" stroke="#ffd98a" stroke-width="5" stroke-dasharray="14 10" opacity=".75"/><circle cx="517" cy="480" r="150" fill="rgba(255,217,138,.1)" stroke="#ffd98a" stroke-width="4" stroke-dasharray="14 10"/><circle class="inel" cx="517" cy="480" r="162"/></g>
  <g data-k="disc"><circle class="inel" cx="903" cy="480" r="164"/></g>
  ${sg("fce", "M552 668 Q 710 700 866 668", "c5", "2")}${et(732, 640, "O", "start")}`);
/* Coarda chitarei: linia punctată este poziția de echilibru, banda estompată arată vibrația */
F["foto-coarda"] = () => peste("fco", `<g data-k="ech"><path d="M204 271 L 1262 452" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><path class="inel" d="M204 271 L 1262 452" style="stroke-width:9"/></g>
  <g data-k="vibr">${sg("fco", "M549 262 L 524 398", "c5", "2")}</g>
  <g data-k="cap"><circle class="inel" cx="204" cy="271" r="26"/><circle class="inel" cx="1262" cy="452" r="26"/></g><circle cx="204" cy="271" r="8" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/><circle cx="1262" cy="452" r="8" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/>`);
/* Experimentul de acasă: piulița abătută în poziția extremă și verticala firului */
F["foto-piulita"] = () => peste("fpi", `${feri(600, 60, 200, 540)}<g data-k="ech"><path d="M668 152 V 470" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><circle cx="668" cy="502" r="26" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="4" stroke-dasharray="9 7"/><circle class="inel" cx="668" cy="502" r="38"/></g>
  <g data-k="cap"><circle class="inel" cx="672" cy="118" r="52"/></g><g data-k="ext"><circle class="inel" cx="753" cy="512" r="42" style="stroke:#ffb020"/></g>
  ${sg("fpi", "M752 572 Q 714 584 674 566", "c5")}`);
/* Pendulul gravitațional de laborator: firul de 390 px atârnă din clema stativului (697, 153) */
const PD = { x: 697, y: 153, L: 390, a: 24 * Math.PI / 180 };
const pdP = (u, L = PD.L) => [PD.x + L * Math.sin(u * PD.a), PD.y + L * Math.cos(u * PD.a)].map((v) => +v.toFixed(1));
const pdFir = (u) => { const [x, y] = pdP(u); return `<path d="M${PD.x} ${PD.y} L ${x} ${y}" stroke="#2b2118" stroke-width="5"/><path d="M${PD.x} ${PD.y} L ${x} ${y}" stroke="#f1e6cf" stroke-width="2.6"/>`; };
const pdBila = (u, r = 25) => { const [x, y] = pdP(u); return IMG("s-bila-otel", x - r, y - r, 2 * r, 2 * r); };
const pdArc = (u1, u2, L) => { const [a, b] = pdP(u1, L), [c, d] = pdP(u2, L); return `M${a} ${b} A ${L} ${L} 0 0 ${u1 < u2 ? 0 : 1} ${c} ${d}`; };
F.pendul = () => { const [xe, ye] = pdP(1), [xb, yb] = pdP(.55), ya = 634; return peste("fpd", `${feri(520, 120, 360, 560)}
  <g data-k="extr"><g opacity=".5">${pdFir(-1)}${pdBila(-1)}${pdFir(1)}${pdBila(1)}</g><circle class="inel" cx="${pdP(-1)[0]}" cy="${ye}" r="38"/><circle class="inel" cx="${xe}" cy="${ye}" r="38"/></g>
  <path d="${pdArc(-1, 1, PD.L)}" fill="none" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="10 9"/>
  <g data-k="echil"><path d="M${PD.x} ${PD.y} V 662" stroke="#0d1a33" stroke-width="4" stroke-dasharray="12 10"/><path class="inel" d="M${PD.x} ${PD.y} V 662" style="stroke:#1d5fd0;stroke-width:8"/>${et(PD.x, 702, "O")}</g>
  <g data-k="fir">${pdFir(.55)}<path class="inel" d="M${PD.x} ${PD.y} L ${xb} ${yb}" style="stroke:#38d3ff;stroke-width:8"/></g>
  <g data-k="elong">${sg("fpd", `M${PD.x} ${yb} H ${xb - 26}`, "c5")}${etI(PD.x + 32, yb - 18, "x")}</g>
  <g data-k="bila">${pdBila(.55)}<circle class="inel" cx="${xb}" cy="${yb}" r="38"/></g>
  <path d="M${xe} ${ye + 30} V ${ya + 14}" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/>
  <g data-k="amp">${sg("fpd", `M${PD.x + 3} ${ya} H ${xe - 2}`, "", "2")}${etI((PD.x + xe) / 2, ya + 46, "A")}</g>
  <g data-k="susp"><circle cx="${PD.x}" cy="${PD.y}" r="8" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/><circle class="inel" cx="${PD.x}" cy="${PD.y}" r="26" style="stroke:#1d5fd0"/></g>`); };
/* Pendulul elastic: resort real și corp de oțel; corpul urcă și coboară cu A = 60 px */
F.elastic = () => { const x = 697, y0 = 146, L = 246, A = 62, c = y0 + L - 14 + 90,
  corp = (d) => `${IMG("s-resort", x - 25, y0, 48, L + d)}${IMG("s-greutate", x - 37, y0 + L + d - 14, 64, 150)}`,
  niv = (d, cul) => `<path d="M770 ${c + d} H 950" stroke="${cul}" stroke-width="4" stroke-dasharray="12 10"/>`; return peste("fes", `${feri(640, 120, 120, 460)}${feri(770, c - 70, 330, 140)}
  <g data-k="amp"><g class="urma"><g opacity=".45">${corp(-A)}${corp(A)}</g></g></g>
  <g data-k="resort">${corp(0)}<rect class="inel" x="${x - 44}" y="${y0 - 6}" width="86" height="${L + 6}" rx="22" style="stroke:#1d5fd0"/></g><g data-k="corp"><rect class="inel" x="${x - 52}" y="${y0 + L + 24}" width="94" height="118" rx="16" style="stroke:#ffb020"/></g>
  <circle cx="${x - 5}" cy="${c}" r="8" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/>
  ${niv(0, "#0d1a33")}${niv(-A, "#1d5fd0")}${niv(A, "#1d5fd0")}<g data-k="echil">${et(966, c - 6, LB("poziția de", "положение", "equilibrium"), "start")}${et(966, c + 30, LB("echilibru", "равновесия", "position"), "start")}</g>
  <g data-k="amp">${sg("fes", `M850 ${c - 3} V ${c - A + 2}`)}${sg("fes", `M850 ${c + 3} V ${c + A - 2}`)}${etI(884, c - 20, "A")}${etI(884, c + 44, "A")}</g>`); };
/* O oscilație completă, pe etape: 1 → O → 2 → O → 1 */
F.oscilatie = () => { const R1 = PD.L + 46, R2 = PD.L + 84,
  poz = (k, u, t, tx, ty, an) => `<g data-k="${k}"><g opacity=".34">${pdFir(u)}${pdBila(u)}</g><g class="urma">${pdFir(u)}${pdBila(u, 28)}<circle cx="${pdP(u)[0]}" cy="${pdP(u)[1]}" r="38" fill="none" stroke="#ffb020" stroke-width="5"/></g>${et(tx, ty, t, an)}</g>`,
  dr = (k, a, b, R, c) => `<g data-k="${k}">${sg("fos", pdArc(a, b, R), c)}</g>`, [xe, ye] = pdP(1), xs = pdP(-1)[0];
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Drumul bilei într-o oscilație completă"><defs><marker id="fos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fosc"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fosc)">${IMG("t11-stativ", 0, 0, 1344, 756)}</g>
  <path d="M${PD.x} ${PD.y} V 690" stroke="#0d1a33" stroke-width="4" stroke-dasharray="12 10"/>
  ${poz("b1", -1, "1", xs - 56, ye + 12, "end")}${poz("b2", 1, "2", xe + 56, ye + 12, "start")}${poz("b0", 0, "O", PD.x + 14, 728, "start")}
  ${dr("d1", -.96, -.03, R1, "c5")}${dr("d2", .03, .96, R1, "c5")}${dr("d3", .96, .03, R2, "")}${dr("d4", -.03, -.96, R2, "")}</svg>`; };
/* Graficul x(t), desenat ca în caiet: A = 4 cm, T = 4 s */
F.graficx = () => { const X = (t) => 230 + t * 150, Y = (v) => 400 - v * 50, num = tC; let g = "", d = "";
  for (let v = -4; v <= 4; v += 2) g += num(X(0) - 14, Y(v) + 8, String(v).replace("-", "−"), "end");
  for (let t = 1; t <= 6; t++) g += num(X(t) + (t === 3 ? 18 : t % 2 ? -18 : 0), Y(0) + 32, t);
  for (let i = 0; i <= 240; i++) { const t = i / 40; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(4 * Math.cos(Math.PI * t / 2)).toFixed(1); }
  const O = "#d2500f", V = "#15803d", sag = (k, p, c, cap) => `<path d="${p}" fill="none" stroke="${c}" stroke-width="5" ${cap ? `marker-start="url(#${k})"` : ""} marker-end="url(#${k})"/>`, mk = (k, c) => `<marker id="${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  return `<svg viewBox="0 0 1344 756" class="peste" role="img" aria-label="Graficul elongației în funcție de timp"><defs>${mk("fgxo", O)}${mk("fgxv", V)}</defs>${foaie("fgx", `${feri(230, 130, 620, 480)}${patr(X(0), X(6), Y(5), Y(-5), 75, 50)}
  <path d="M${X(0)} ${Y(0)} H 1176" stroke="${Cr}" stroke-width="4" marker-end="url(#fgx)"/><path d="M${X(0)} ${Y(-5)} V 62" stroke="${Cr}" stroke-width="4" marker-end="url(#fgx)"/>
  <g data-k="echil"><path class="inel" d="M${X(0)} ${Y(0)} H ${X(6)}" style="stroke:#1d5fd0;stroke-width:9"/></g><path d="${d}" fill="none" stroke="#1d5fd0" stroke-width="6"/>${g}
  ${tI(1176, Y(0) - 18, `t, <tspan style="font-style:normal">${LB("s", "с", "s")}</tspan>`, "end")}${tI(X(0) + 20, 76, `x, <tspan style="font-style:normal">${LB("cm", "см", "cm")}</tspan>`)}
  <g data-k="amp">${sag("fgxo", `M${X(4)} ${Y(0)} V ${Y(4) + 4}`, O)}${tI(X(4) + 14, Y(2) + 26, "A", "start", O)}<path class="inel" d="M${X(0)} ${Y(4)} H ${X(6)}" style="stroke:${O};stroke-width:4;stroke-dasharray:10 8"/></g>
  <g data-k="per"><path d="M${X(4)} ${Y(4)} V ${Y(5) - 20}" stroke="${V}" stroke-width="3" stroke-dasharray="8 7"/>${sag("fgxv", `M${X(0) + 3} ${Y(5) - 10} H ${X(4) - 2}`, V, 1)}${tI(X(2), Y(5) - 24, "T", "middle", V)}<path class="inel" d="M${X(0)} ${Y(5) - 10} H ${X(4)}" style="stroke:${V};opacity:.0"/></g>`)}</svg>`; };
/* ===== Tema 1.2 ===== */
/* Oscilații libere: pendulul de pe stativ, cu greutatea și tensiunea firului (în poziția extremă T = G · cos α) */
F.pendulLiber = () => { const [xe, ye] = pdP(1), G = 104, Te = G * Math.cos(PD.a), tx = +(xe - Te * Math.sin(PD.a)).toFixed(1), ty = +(ye - Te * Math.cos(PD.a)).toFixed(1); return peste("fpl", `${feri(520, 130, 420, 540)}
  <path d="M${PD.x} ${PD.y} V 660" stroke="#0d1a33" stroke-width="4" stroke-dasharray="12 10"/><path d="${pdArc(-1, 1, PD.L)}" fill="none" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="10 9"/>
  <g data-k="lib"><g opacity=".4">${pdFir(-1)}${pdBila(-1)}</g>${pdFir(1)}${pdBila(1, 27)}<circle class="inel" cx="${xe}" cy="${ye}" r="42"/></g>
  <g data-k="fint">${sg("fpl", `M${xe} ${ye} V ${ye + G}`, "cV")}${sg("fpl", `M${xe} ${ye} L ${tx} ${ty}`, "c5")}<circle cx="${xe}" cy="${ye}" r="7" fill="#fff"/>${etI(xe + 26, ye + G, "G", "start")}${etI(tx + 40, ty + 30, "T", "start")}</g>${et(PD.x, 702, "O")}`); };
/* Oscilații forțate: leagănul împins ritmic; brațul leagănului are 430 px */
F["foto-impins"] = () => { const p = (u) => { const r = u * Math.PI / 180; return `${(541 + 452 * Math.sin(r)).toFixed(1)} ${(62 + 452 * Math.cos(r)).toFixed(1)}`; }; return peste("fim", `
  <path d="M541 62 V 560" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>
  <g data-k="leagan">${sg("fim", `M${p(-17)} A 452 452 0 0 0 ${p(24)}`, "", "2")}<path class="inel" d="M541 62 L 735 445" style="stroke-width:9"/></g>
  <g data-k="fext">${sg("fim", "M470 262 H 606", "c5")}<circle class="inel" cx="440" cy="262" r="46" style="stroke:#ffb020"/>${etI(545, 240, "F", "start")}</g>${et(541, 604, "O")}`); };
F["foto-cusut"] = () => peste("fcs", `<g data-k="ac">${sg("fcs", "M764 282 V 420", "c5", "2")}<path class="inel" d="M648 250 H 696 V 520 H 648 Z" style="stroke-linejoin:round"/></g><g data-k="mec"><path class="inel" d="M200 0 L 208 78 L 470 138 L 800 96 L 905 44 L 926 0" style="stroke-linejoin:round"/></g><g data-k="cus"><path class="inel" d="M722 574 Q 900 640 1062 744" style="stroke:#ffb020;stroke-width:8"/></g>`);
F["foto-mingi"] = () => peste("fmg", `<path d="M250 407 H 1000" stroke="#0d1a33" stroke-width="4" stroke-dasharray="12 10"/><g data-k="b"><circle class="inel" cx="477" cy="407" r="136"/></g><g data-k="p"><circle class="inel" cx="827" cy="394" r="56"/></g>
  <g data-k="h">${sg("fmg", "M672 412 V 716", "c5", "2")}${etI(700, 600, "h", "start")}</g>`);
F["foto-seismograf"] = () => peste("fse", `<g data-k="tam"><path class="inel" d="M352 238 L 1010 198 C 1070 220 1106 330 1090 430 L 382 552 C 440 500 440 330 352 238 Z" style="stroke-linejoin:round;stroke:#1d5fd0"/></g><g data-k="pen"><circle class="inel" cx="688" cy="350" r="30" style="stroke:#d2500f"/><path class="inel" d="M548 152 L 678 262 L 690 348" style="stroke:#d2500f"/></g><g data-k="cut"><ellipse class="inel" cx="955" cy="326" rx="62" ry="112" style="stroke:#d2500f"/></g>`);
F["foto-foucault"] = () => peste("ffu", `<g data-k="fir"><path class="inel" d="M517 0 L 503 456" style="stroke-width:9"/></g><g data-k="bila"><circle class="inel" cx="499" cy="522" r="74"/></g>
  ${sg("ffu", "M524 628 Q 690 668 862 628", "c5", "2")}<g data-k="pod"><ellipse class="inel" cx="697" cy="642" rx="438" ry="72"/>${sg("ffu", "M985 700 Q 1110 676 1118 628", "")}</g>`);
F["foto-podul"] = () => peste("fpv", `<g data-k="vant">${[[560, 120], [640, 190], [720, 260]].map(([x, y]) => sg("fpv", `M${x} ${y} h 170`, "")).join("")}</g><g data-k="tab"><path class="inel" d="M36 458 L 470 463 L 1100 488 L 1250 498" style="stroke:#ffb020;stroke-width:8"/>${sg("fpv", "M800 500 V 556", "c5")}${sg("fpv", "M800 446 V 390", "c5")}</g><g data-k="cab"><path class="inel" d="M30 440 L 456 236 M496 226 C 620 370 760 448 880 464 C 990 440 1050 390 1092 346 M1132 344 L 1246 490" style="stroke-width:7"/></g>`);
/* Oscilații amortizate: graficul x(t) cu înfășurătoarea, desenat ca în caiet */
const mkC = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const linG = (f, X, Y, t1, n = 300) => { let d = ""; for (let i = 0; i <= n; i++) { const t = t1 * i / n; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(f(t)).toFixed(1); } return d; };
F.amortizat = () => { const X = (t) => 230 + t * 90, Y = (v) => 400 - v * 50, k = 0.18, en = (t) => 5 * Math.exp(-k * t), V = "#15803d", O = "#d2500f"; let g = "";
  for (let v = -4; v <= 4; v += 2) g += tC(X(0) - 14, Y(v) + 8, String(v).replace("-", "−"), "end"); for (let t = 1; t <= 10; t++) g += tC(X(t), Y(-5) + 32, t);
  return `<svg viewBox="0 0 1344 756" class="peste" role="img" aria-label="Graficul oscilațiilor amortizate"><defs>${mkC("famv", V)}</defs>${foaie("fam", `${feri(230, 110, 450, 540)}${patr(X(0), X(10), Y(5), Y(-5), 90, 50)}
  <path d="M${X(0)} ${Y(0)} H 1176" stroke="${Cr}" stroke-width="4" marker-end="url(#fam)"/><path d="M${X(0)} ${Y(-5)} V 62" stroke="${Cr}" stroke-width="4" marker-end="url(#fam)"/>${g}
  ${tI(1176, Y(0) - 18, `t, <tspan style="font-style:normal">${LB("s", "с", "s")}</tspan>`, "end")}${tI(X(0) + 20, 76, `x, <tspan style="font-style:normal">${LB("cm", "см", "cm")}</tspan>`)}
  <g data-k="inv">${[1, -1].map((s) => `<path d="${linG((t) => s * en(t), X, Y, 10)}" fill="none" stroke="${O}" stroke-width="4" stroke-dasharray="11 9"/>`).join("")}<path class="inel" d="${linG(en, X, Y, 10)}" style="stroke:${O}"/></g>
  <path d="${linG((t) => en(t) * Math.cos(Math.PI * t), X, Y, 10)}" fill="none" stroke="#1d5fd0" stroke-width="6"/>
  <g data-k="per"><path d="M${X(2)} ${Y(en(2))} V ${Y(4.9)} M${X(4)} ${Y(en(4))} V ${Y(4.9)}" stroke="${V}" stroke-width="3" stroke-dasharray="8 7"/><path d="M${X(2) + 2} ${Y(4.5)} H ${X(4) - 2}" stroke="${V}" stroke-width="5" marker-start="url(#famv)" marker-end="url(#famv)"/>${tI(X(3) - 8, Y(4.5) - 14, "T", "middle", V)}</g>`)}</svg>`; };
/* Energia pendulului în patru poziții; barele arată cât este Ep și cât este Ec */
F.energiePoz = () => { const L = PD.L, P = (g) => { const r = g * Math.PI / 180; return [+(PD.x + L * Math.sin(r)).toFixed(1), +(PD.y + L * Math.cos(r)).toFixed(1)]; };
  const [xa, ya] = P(-40), [xm, ym] = P(-20), [xo, yo] = P(0), [xb] = P(40), fm = (yo - ym) / (yo - ya);
  const poz = (k, x, y, o) => `<g data-k="${k}"><g opacity="${o}"><path d="M${PD.x} ${PD.y} L ${x} ${y}" stroke="#2b2118" stroke-width="5"/><path d="M${PD.x} ${PD.y} L ${x} ${y}" stroke="#f1e6cf" stroke-width="2.6"/>${IMG("s-bila-otel", x - 25, y - 25, 50, 50)}</g><circle class="inel" cx="${x}" cy="${y}" r="38"/></g>`;
  const bare = (k, i, f, t) => { const x = 1006 + i * 80, b = 344, H = 210; return `<g data-k="${k}"><rect class="inel" x="${x - 7}" y="106" width="74" height="314" rx="12"/><rect x="${x + 2}" y="${b - H * f}" width="25" height="${Math.max(3, H * f)}" rx="4" fill="#ffb020"/><rect x="${x + 33}" y="${b - H * (1 - f)}" width="25" height="${Math.max(3, H * (1 - f))}" rx="4" fill="#38bdf8"/>
    <text x="${x + 14}" y="${b + 26}" text-anchor="middle" fill="#ffd98a" style="font:italic 700 23px 'Times New Roman',serif">E<tspan dy="5" font-size="70%">p</tspan></text><text x="${x + 46}" y="${b + 26}" text-anchor="middle" fill="#a5e3ff" style="font:italic 700 23px 'Times New Roman',serif">E<tspan dy="5" font-size="70%">c</tspan></text><text x="${x + 30}" y="${b + 62}" text-anchor="middle" fill="#fff" style="font:800 26px Inter,system-ui,sans-serif">${t}</text></g>`; };
  return peste("fen", `${feri(985, 90, 340, 340)}${feri(560, 140, 280, 430)}<rect x="985" y="92" width="340" height="340" rx="18" fill="rgba(10,20,45,.88)"/><path d="M996 344 H 1314" stroke="#cfd8e3" stroke-width="2.5"/>
  <path d="M400 ${ya} H 1066 M560 ${yo} H 1066" stroke="#0d1a33" stroke-width="3.5" stroke-dasharray="11 9"/><path d="M${xa} ${ya} A ${L} ${L} 0 0 0 ${xb} ${ya}" fill="none" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="10 9"/>
  ${poz("M", xm, ym, .5)}${poz("O", xo, yo, .75)}${poz("B", xb, ya, .5)}${poz("A", xa, ya, 1)}${et(xa - 44, ya - 14, "A", "end")}${et(xm - 6, ym + 62, "M")}${et(xo, yo + 66, "O")}${et(xb + 4, ya + 68, "B")}
  <g data-k="h">${sg("fen", `M1040 ${yo - 2} V ${ya + 2}`, "c5", "2")}${et(1062, (yo + ya) / 2 + 10, `<tspan style="font:italic 700 38px 'Times New Roman',serif">h</tspan><tspan dy="8" font-size="62%">max</tspan>`, "start")}</g>
  ${bare("A", 0, 1, "A")}${bare("M", 1, fm, "M")}${bare("O", 2, 0, "O")}${bare("B", 3, 1, "B")}`); };
/* Graficul energiilor: Ep, Ec și E în funcție de timp (T = 2 s, E = 50 mJ) */
F.graficE = () => { const X = (t) => 230 + t * 450, Y = (v) => 640 - v * 8.5, c2 = (t) => 50 * Math.cos(Math.PI * t) ** 2, z = (n) => String(n).replace(".", ZEC); let g = "";
  for (let v = 0; v <= 60; v += 10) g += tC(X(0) - 14, Y(v) + 8, v, "end"); for (let t = .25; t <= 2; t += .25) g += tC(X(t), Y(0) + 34, z(t));
  const cv = (k, f, c, t, tx) => `<g data-k="${k}"><path d="${linG(f, X, Y, 2)}" fill="none" stroke="${c}" stroke-width="6"/><path class="inel" d="${linG(f, X, Y, 2)}" style="stroke:${c};stroke-width:11"/><path d="M${tx} 88 h 34" stroke="${c}" stroke-width="7"/><text x="${tx + 42}" y="97" fill="${c}" style="font:700 24px Inter,system-ui,sans-serif">${t}</text></g>`;
  return `<svg viewBox="0 0 1344 756" class="peste" role="img" aria-label="Graficul energiilor pendulului în funcție de timp">${foaie("fge", `${feri(230, 60, 940, 80)}${patr(X(0), X(2), Y(60), Y(0), 112.5, 85)}
  <path d="M${X(0)} ${Y(0)} H 1176" stroke="${Cr}" stroke-width="4" marker-end="url(#fge)"/><path d="M${X(0)} ${Y(0)} V 56" stroke="${Cr}" stroke-width="4" marker-end="url(#fge)"/>${g}
  ${tI(1184, Y(0) + 72, `t, <tspan style="font-style:normal">${LB("s", "с", "s")}</tspan>`, "end")}${tI(X(0) + 18, 78, `E, <tspan style="font-style:normal">${LB("mJ", "мДж", "mJ")}</tspan>`)}
  ${cv("Ep", c2, "#d2500f", LB("potențială", "потенциальная", "potential"), 384)}${cv("Ec", (t) => 50 - c2(t), "#1d5fd0", LB("cinetică", "кинетическая", "kinetic"), 664)}${cv("E", () => 50, "#15803d", LB("mecanică", "механическая", "mechanical"), 924)}`)}</svg>`; };
/* ===== Tema 1.3: Unde mecanice ===== */
/* Cercuri pe apă: vedere de sus și din lateral */
F.cercuri = () => {
  let w = "";
  for (let x = 330; x <= 660; x += 2) w += (x === 330 ? "M" : "L") + x + " " + (150 - 22 * Math.cos(2 * Math.PI * (x - 357.5) / 110)).toFixed(1);
  const cerc = [25, 55, 85, 115].map((r, i) => `<circle class="st4" fill="none" cx="150" cy="150" r="${r}" opacity="${1 - i * 0.2}"/>`).join("");
  return `<svg viewBox="0 0 680 300" class="ilus" role="img" aria-label="Unda pe suprafața apei: cercuri în jurul pietrei și o plută care urcă și coboară pe loc">
  <text class="tx sm" x="150" y="22" text-anchor="middle">vedere de sus</text><text class="tx sm" x="495" y="22" text-anchor="middle">vedere din lateral</text>
  <rect class="fl-c" x="20" y="30" width="260" height="250" rx="14"/>
  <g data-k="cerc">${cerc}</g>
  <g data-k="sursa"><circle class="fl-k" cx="150" cy="150" r="9"/></g>
  <line class="st2 dash" x1="300" y1="30" x2="300" y2="280"/>
  <path class="fl-c" d="${w} L660 280 L330 280 Z"/>
  <path class="st4" fill="none" d="${w}"/>
  <g data-k="pluta"><ellipse class="fl-o" cx="467.5" cy="124" rx="16" ry="8"/>
    <line class="st5" x1="500" y1="118" x2="500" y2="98" marker-end="url(#sg12)"/><line class="st5" x1="500" y1="130" x2="500" y2="150" marker-end="url(#sg12)"/></g>
  <g data-k="prop"><line class="st4" x1="400" y1="70" x2="620" y2="70" marker-end="url(#sg13)"/><text class="tx sm c4" x="510" y="58" text-anchor="middle">direcția de propagare</text></g>
  <defs><marker id="sg12" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker>
  <marker id="sg13" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* Profilul undei: creastă, gol, lungimea de undă, amplitudinea */
F.profil = () => {
  const y = (x) => 160 - 60 * Math.sin(2 * Math.PI * (x - 60) / 200);
  let d = "";
  for (let x = 60; x <= 640; x += 2) d += (x === 60 ? "M" : "L") + x + " " + y(x).toFixed(1);
  const pct = (xs, cls) => xs.map((x) => `<circle class="${cls}" cx="${x}" cy="${y(x).toFixed(1)}" r="7"/>`).join("");
  return `<svg viewBox="0 0 680 300" class="ilus" role="img" aria-label="Profilul unei unde: creste, goluri, lungimea de undă și amplitudinea">
  <line class="st2 dash" x1="40" y1="160" x2="660" y2="160"/>
  <path class="st4" fill="none" d="${d}"/>
  <g data-k="creasta">${pct([110, 310, 510], "fl-y")}<text class="tx sm" x="110" y="86" text-anchor="middle">creastă</text></g>
  <g data-k="gol">${pct([210, 410, 610], "fl-o")}<text class="tx sm" x="210" y="248" text-anchor="middle">gol</text></g>
  <g data-k="lam"><line class="st2 dash" x1="310" y1="100" x2="310" y2="48"/><line class="st2 dash" x1="510" y1="100" x2="510" y2="48"/>
    <line class="st5" x1="410" y1="58" x2="314" y2="58" marker-end="url(#sg14)"/><line class="st5" x1="410" y1="58" x2="506" y2="58" marker-end="url(#sg14)"/>
    <text class="tx it c5" x="410" y="44" text-anchor="middle">λ</text></g>
  <g data-k="amp"><line class="st5" x1="70" y1="160" x2="70" y2="104" marker-end="url(#sg14)"/><text class="tx it c5" x="58" y="138" text-anchor="end">A</text>
    <line class="st2 dash" x1="64" y1="100" x2="110" y2="100"/></g>
  <g data-k="dir"><line class="st4" x1="480" y1="282" x2="640" y2="282" marker-end="url(#sg15)"/><text class="tx sm c4" x="472" y="287" text-anchor="end">direcția de propagare</text></g>
  <defs><marker id="sg14" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker>
  <marker id="sg15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* Unda transversală (coardă) și longitudinală (resort) */
F.tipuri = () => {
  let c = "";
  for (let x = 70; x <= 640; x += 2) c += (x === 70 ? "M" : "L") + x + " " + (95 - 35 * Math.sin(2 * Math.PI * (x - 70) / 160)).toFixed(1);
  const yp = 95 - 35 * Math.sin(2 * Math.PI * 230 / 160);
  let s = "", xh = 0;
  for (let i = 0; i <= 40; i++) {
    const x = 60 + 14 * i + 7 * Math.sin(2 * Math.PI * 14 * i / 160);
    if (i === 17) xh = x;
    s += `<line class="${i === 17 ? "st5" : "st1"}" x1="${x.toFixed(1)}" y1="212" x2="${x.toFixed(1)}" y2="262"/>`;
  }
  return `<svg viewBox="0 0 680 340" class="ilus" role="img" aria-label="Unda transversală pe o coardă și unda longitudinală într-un resort">
  <g data-k="trans"><rect class="fl-k" x="40" y="80" width="26" height="30" rx="4"/><path class="st4" fill="none" d="${c}"/>
    <text class="tx sm" x="40" y="160">undă transversală (coardă)</text></g>
  <g data-k="osc1"><circle class="fl-o" cx="300" cy="${yp.toFixed(1)}" r="9"/>
    <line class="st5" x1="322" y1="${(yp - 6).toFixed(1)}" x2="322" y2="${(yp - 34).toFixed(1)}" marker-end="url(#sg16)"/><line class="st5" x1="322" y1="${(yp + 6).toFixed(1)}" x2="322" y2="${(yp + 34).toFixed(1)}" marker-end="url(#sg16)"/></g>
  <g data-k="long"><rect class="fl-k" x="30" y="205" width="22" height="64" rx="4"/><line class="st2" x1="52" y1="237" x2="640" y2="237"/>${s}
    <text class="tx sm" x="40" y="320">undă longitudinală (resort)</text></g>
  <g data-k="osc2"><line class="st5" x1="${(xh - 4).toFixed(1)}" y1="288" x2="${(xh - 26).toFixed(1)}" y2="288" marker-end="url(#sg16)"/><line class="st5" x1="${(xh + 4).toFixed(1)}" y1="288" x2="${(xh + 26).toFixed(1)}" y2="288" marker-end="url(#sg16)"/></g>
  <g data-k="prop"><line class="st4" x1="480" y1="28" x2="640" y2="28" marker-end="url(#sg17)"/><line class="st4" x1="480" y1="190" x2="640" y2="190" marker-end="url(#sg17)"/>
    <text class="tx sm c4" x="472" y="33" text-anchor="end">direcția de propagare</text></g>
  <defs><marker id="sg16" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker>
  <marker id="sg17" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* ===== Tema 1.4: Unde sonore ===== */
const sag = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="${cls}"/></marker>`;
/* Diapazonul și zonele de aer comprimat și rarefiat */
F.diapazon = () => {
  let l = "";
  for (let x = 120; x <= 600; x += 8) { const u = -10 * Math.sin(2 * Math.PI * (x - 250) / 120); l += `<line class="st2" x1="${(x + u).toFixed(1)}" y1="72" x2="${(x + u).toFixed(1)}" y2="188"/>`; }
  return `<svg viewBox="0 0 680 260" class="ilus" role="img" aria-label="Diapazonul vibrează și produce în aer zone comprimate și zone rarefiate, care ajung la ureche">
  <g data-k="sursa"><rect class="fl-k" x="58" y="64" width="10" height="92" rx="4"/><rect class="fl-k" x="82" y="64" width="10" height="92" rx="4"/>
    <path class="st1" fill="none" d="M63 156 Q75 176 87 156"/><line class="st1" x1="75" y1="170" x2="75" y2="214"/><rect class="fl-c" x="45" y="214" width="60" height="14" rx="4"/>
    <line class="st5" x1="50" y1="80" x2="38" y2="80" marker-end="url(#sg18)"/><line class="st5" x1="100" y1="80" x2="112" y2="80" marker-end="url(#sg18)"/>
    <text class="tx sm" x="75" y="250" text-anchor="middle">diapazon</text></g>
  ${l}
  <g data-k="comp"><rect class="fl-g" x="234" y="68" width="32" height="124" rx="6"/><rect class="fl-g" x="354" y="68" width="32" height="124" rx="6"/><rect class="fl-g" x="474" y="68" width="32" height="124" rx="6"/>
    <text class="tx sm" x="250" y="212" text-anchor="middle">comprimare</text></g>
  <g data-k="rar"><rect class="st4 dash" fill="none" x="290" y="68" width="40" height="124" rx="6"/><rect class="st4 dash" fill="none" x="410" y="68" width="40" height="124" rx="6"/>
    <text class="tx sm c4" x="310" y="232" text-anchor="middle">rarefiere</text></g>
  <g data-k="lam"><line class="st2 dash" x1="370" y1="64" x2="370" y2="42"/><line class="st2 dash" x1="490" y1="64" x2="490" y2="42"/>
    <line class="st5" x1="430" y1="50" x2="374" y2="50" marker-end="url(#sg18)"/><line class="st5" x1="430" y1="50" x2="486" y2="50" marker-end="url(#sg18)"/>
    <text class="tx it c5" x="430" y="36" text-anchor="middle">λ</text></g>
  <g data-k="ureche"><path class="st1 fl-y" d="M622 96 C652 88 664 120 650 140 C642 152 646 166 634 172 C624 176 616 168 620 160"/><path class="st1" fill="none" d="M632 120 C644 118 644 134 634 138"/>
    <text class="tx sm" x="636" y="200" text-anchor="middle">ureche</text></g>
  <defs>${sag("sg18", "mk5")}</defs></svg>`;
};
/* Soneria sub clopotul de sticlă: cu aer și fără aer */
F.clopot = () => {
  const borcan = (cx, k) => `<path class="st2" fill="none" d="M${cx - 90} 222 L${cx - 90} 112 Q${cx - 90} 46 ${cx} 46 Q${cx + 90} 46 ${cx + 90} 112 L${cx + 90} 222"/><rect class="fl-c" x="${cx - 110}" y="222" width="220" height="14" rx="4"/>
    <g data-k="sonerie"><line class="st1" x1="${cx}" y1="222" x2="${cx}" y2="170"/><path class="fl-y st1" d="M${cx - 26} 166 Q${cx - 26} 128 ${cx} 128 Q${cx + 26} 128 ${cx + 26} 166 Z"/><circle class="fl-k" cx="${cx}" cy="170" r="5"/></g>`;
  const arc = (cx, r, o) => `<path class="st4" fill="none" opacity="${o}" d="M${cx + r * 0.7} ${146 - r * 0.7} A${r} ${r} 0 0 1 ${cx + r * 0.7} ${146 + r * 0.7}"/>`;
  return `<svg viewBox="0 0 680 290" class="ilus" role="img" aria-label="Soneria sub un clopot de sticlă se aude cu aer și nu se mai aude după ce aerul este scos">
  <g data-k="aer">${borcan(160)}${arc(160, 50, 1)}${arc(160, 72, 0.7)}${arc(160, 110, 0.6)}${arc(160, 135, 0.4)}
    <text class="tx sm" x="160" y="268" text-anchor="middle">cu aer: soneria se aude</text></g>
  <g data-k="vid">${borcan(470)}<text class="tx sm" x="470" y="100" text-anchor="middle">vid</text>
    <text class="tx sm" x="470" y="268" text-anchor="middle">fără aer: nu se mai aude</text></g>
  <g data-k="pompa"><path class="st2" fill="none" d="M560 229 L620 229 L620 180"/><rect class="fl-k" x="600" y="140" width="40" height="40" rx="6"/><text class="tx sm" x="620" y="128" text-anchor="middle">pompă</text></g>
  </svg>`;
};
/* Domeniul frecvențelor: infrasunete, sunete audibile, ultrasunete */
F.domeniu = () => {
  const X = (f) => 60 + Math.log10(f) / 6 * 580, Y0 = 70;
  const et = [[1, "1"], [10, "10"], [100, "100"], [1e3, "1 000"], [1e4, "10 000"], [1e5, "100 000"], [1e6, "1 000 000"]]
    .map(([f, s]) => `<line class="st2" x1="${X(f)}" y1="${Y0 + 34}" x2="${X(f)}" y2="${Y0 + 40}"/><text class="tx sm" x="${X(f)}" y="${Y0 + 56}" text-anchor="middle">${s}</text>`).join("");
  const bara = (k, n, a, b, y, cls) => `<g data-k="${k}"><rect class="${cls}" x="${X(a).toFixed(1)}" y="${y}" width="${(X(b) - X(a)).toFixed(1)}" height="14" rx="7"/><text class="tx sm" x="${(X(a) - 8).toFixed(1)}" y="${y + 12}" text-anchor="end">${n}</text></g>`;
  return `<svg viewBox="0 0 680 290" class="ilus" role="img" aria-label="Scara frecvențelor: infrasunete, sunete audibile și ultrasunete, cu domeniul auzului la om și la câteva animale">
  <g data-k="infra"><rect class="fl-c" x="${X(1)}" y="${Y0}" width="${X(16) - X(1)}" height="34"/><text class="tx sm" x="${(X(1) + X(16)) / 2}" y="${Y0 - 10}" text-anchor="middle">infrasunete</text></g>
  <g data-k="aud"><rect class="fl-g" x="${X(16)}" y="${Y0}" width="${X(2e4) - X(16)}" height="34"/><text class="tx sm" x="${(X(16) + X(2e4)) / 2}" y="${Y0 - 10}" text-anchor="middle">sunete audibile</text></g>
  <g data-k="ultra"><rect class="bp" opacity="0.35" x="${X(2e4)}" y="${Y0}" width="${X(1e6) - X(2e4)}" height="34"/><text class="tx sm" x="${(X(2e4) + X(1e6)) / 2}" y="${Y0 - 10}" text-anchor="middle">ultrasunete</text></g>
  <line class="st1" x1="${X(1)}" y1="${Y0 + 34}" x2="${X(1e6)}" y2="${Y0 + 34}"/>${et}
  <text class="tx sm" x="640" y="${Y0 + 74}" text-anchor="end">frecvența, Hz</text>
  ${bara("om", "omul", 16, 2e4, 166, "bp")}${bara("caine", "câinele", 67, 4.5e4, 192, "bc")}${bara("liliac", "liliacul", 2e3, 1.1e5, 218, "bc")}${bara("delfin", "delfinul", 150, 1.5e5, 244, "bc")}
  <text class="tx sm" x="640" y="282" text-anchor="end">domeniul auzului, valori aproximative</text></svg>`;
};
/* Înălțimea și tăria sunetului */
F.caracteristici = () => {
  const und = (x0, y0, c, A) => { let d = ""; for (let i = 0; i <= 260; i += 2) d += (i ? "L" : "M") + (x0 + i) + " " + (y0 - A * Math.sin(2 * Math.PI * c * i / 260)).toFixed(1); return `<line class="st2 dash" x1="${x0}" y1="${y0}" x2="${x0 + 260}" y2="${y0}"/><path class="st4" fill="none" d="${d}"/>`; };
  const p = (k, x, y, t, c, A) => `<g data-k="${k}"><rect class="fl-c" x="${x}" y="${y}" width="300" height="122" rx="12"/>${und(x + 20, y + 70, c, A)}<text class="tx sm" x="${x + 16}" y="${y + 22}">${t}</text></g>`;
  return `<svg viewBox="0 0 680 290" class="ilus" role="img" aria-label="Sunet înalt și grav, după frecvență; sunet tare și slab, după amplitudine">
  ${p("inalt", 20, 10, "sunet înalt: frecvență mare", 8, 30)}${p("grav", 360, 10, "sunet grav: frecvență mică", 2, 30)}
  ${p("tare", 20, 156, "sunet tare: amplitudine mare", 3, 40)}${p("slab", 360, 156, "sunet slab: amplitudine mică", 3, 12)}</svg>`;
};
/* Ecoul */
F.ecou = () => `<svg viewBox="0 0 680 250" class="ilus" role="img" aria-label="Sunetul merge de la om până la stâncă și se întoarce ca ecou">
  <line class="st1" x1="20" y1="216" x2="600" y2="216"/>
  <g data-k="om"><circle class="fl-y st1" cx="70" cy="102" r="14"/><line class="st1" x1="70" y1="116" x2="70" y2="170"/><line class="st1" x1="70" y1="132" x2="48" y2="150"/><line class="st1" x1="70" y1="132" x2="92" y2="122"/>
    <line class="st1" x1="70" y1="170" x2="54" y2="214"/><line class="st1" x1="70" y1="170" x2="86" y2="214"/></g>
  <g data-k="perete"><path class="fl-k" d="M600 30 L640 30 L660 216 L600 216 Z"/><text class="tx sm" x="620" y="22" text-anchor="middle">stâncă</text></g>
  <g data-k="dus"><line class="st4" x1="110" y1="92" x2="592" y2="92" marker-end="url(#sg19)"/><text class="tx sm c4" x="340" y="80" text-anchor="middle">sunetul</text></g>
  <g data-k="intors"><line class="st5" x1="592" y1="140" x2="110" y2="140" marker-end="url(#sg20)"/><text class="tx sm c5" x="340" y="162" text-anchor="middle">ecoul</text></g>
  <g data-k="d"><line class="st2" x1="70" y1="234" x2="596" y2="234" marker-end="url(#sg21)" marker-start="url(#sg21)"/><rect class="fl-w" x="322" y="222" width="36" height="24" rx="4"/><text class="tx it" x="340" y="242" text-anchor="middle">d</text></g>
  <defs>${sag("sg19", "mk4")}${sag("sg20", "mk5")}<marker id="sg21" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
/* ===== Desenele capitolului II „Fenomene termice” (clasa a VIII-a) ===== */
const CALD = "fill:#f97316", RECE = "fill:#0ea5e9", MIJ = "fill:#a3a83a";
const sag2 = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${cls}"/></marker>`;
/* Termometrul cu două scări: Celsius și Kelvin */
F.scari = () => {
  const y = (t) => 200 - 1.4 * t, rep = [[100, "373", "fierberea apei"], [37, "310", "corpul omenesc"], [0, "273", "topirea gheții"], [-20, "253", ""]];
  return `<svg viewBox="0 0 640 340" class="ilus" role="img" aria-label="Un termometru cu scara Celsius în stânga și scara Kelvin în dreapta">
  <g data-k="tub"><rect class="fl-w" x="306" y="34" width="28" height="248" rx="14"/><circle class="fl-w" cx="320" cy="292" r="26"/>
    <rect style="fill:#ef4444" x="314" y="${y(37)}" width="12" height="${292 - y(37)}" rx="6"/><circle style="fill:#ef4444" cx="320" cy="292" r="18"/></g>
  <g data-k="cel"><text class="tx" x="262" y="26" text-anchor="middle">°C</text>${rep.map(([t]) => `<line class="st2" x1="286" y1="${y(t)}" x2="306" y2="${y(t)}"/><text class="tx sm" x="280" y="${y(t) + 5}" text-anchor="end">${String(t).replace("-", "−")}</text>`).join("")}</g>
  <g data-k="kel"><text class="tx" x="378" y="26" text-anchor="middle">K</text>${rep.map(([t, k]) => `<line class="st2" x1="334" y1="${y(t)}" x2="354" y2="${y(t)}"/><text class="tx sm" x="360" y="${y(t) + 5}">${k}</text>`).join("")}</g>
  <g data-k="rep">${rep.filter((r) => r[2]).map(([t, , n]) => `<line class="st2 dash ghost" x1="400" y1="${y(t)}" x2="452" y2="${y(t)}"/><text class="tx sm" x="458" y="${y(t) + 5}">${n}</text>`).join("")}</g>
</svg>`;
};
/* Contactul termic și echilibrul termic */
F.echilibru = () => `<svg viewBox="0 0 660 260" class="ilus" role="img" aria-label="Un corp cald și un corp rece în contact: căldura trece de la corpul cald la cel rece până când temperaturile devin egale">
  <g data-k="cald"><rect style="${CALD}" x="40" y="90" width="130" height="100" rx="10"/><text class="tx" x="105" y="168" text-anchor="middle" style="fill:#fff">80 °C</text></g>
  <g data-k="rece"><rect style="${RECE}" x="170" y="90" width="130" height="100" rx="10"/><text class="tx" x="235" y="168" text-anchor="middle" style="fill:#fff">20 °C</text></g>
  <g data-k="q"><line class="st4" x1="120" y1="62" x2="232" y2="62" marker-end="url(#sgT1)"/><text class="tx it c4" x="176" y="52" text-anchor="middle">Q</text></g>
  <line class="st2 dash" x1="330" y1="40" x2="330" y2="230"/>
  <g data-k="ech"><rect style="${MIJ}" x="360" y="90" width="130" height="100" rx="10"/><rect style="${MIJ}" x="490" y="90" width="130" height="100" rx="10"/>
    <text class="tx" x="425" y="168" text-anchor="middle" style="fill:#fff">50 °C</text><text class="tx" x="555" y="168" text-anchor="middle" style="fill:#fff">50 °C</text></g>
  <text class="tx sm" x="170" y="222" text-anchor="middle">contact termic</text><text class="tx sm" x="490" y="222" text-anchor="middle">echilibru termic</text>
  <defs>${sag2("sgT1", "mk4")}</defs></svg>`;
/* Calorimetrul */
F.calorimetru = () => `<svg viewBox="0 0 560 360" class="ilus" role="img" aria-label="Calorimetrul: vasul exterior, vasul calorimetric cu apă, suporturile termoizolatoare, termometrul și agitatorul">
  <g data-k="ext"><path class="st1" d="M90 120 L90 320 L470 320 L470 120" style="fill:var(--cc)"/></g>
  <g data-k="sup"><rect class="fl-k" x="170" y="296" width="30" height="22" rx="3"/><rect class="fl-k" x="360" y="296" width="30" height="22" rx="3"/></g>
  <g data-k="int"><path class="st1" d="M150 140 L150 296 L410 296 L410 140" style="fill:var(--cw)"/></g>
  <g data-k="apa"><rect style="fill:#0ea5e9;opacity:.55" x="153" y="190" width="254" height="104"/></g>
  <g data-k="cap"><rect class="fl-c" x="80" y="104" width="400" height="16" rx="5"/></g>
  <g data-k="term"><rect class="fl-w" x="226" y="30" width="16" height="230" rx="8"/><circle style="fill:#ef4444" cx="234" cy="262" r="12"/><rect style="fill:#ef4444" x="230" y="150" width="8" height="112"/></g>
  <g data-k="ag"><line class="st1" x1="330" y1="40" x2="330" y2="250"/><line class="st1" x1="290" y1="250" x2="370" y2="250"/><circle class="fl-k" cx="330" cy="38" r="8"/></g>
</svg>`;
/* Curba de încălzire a gheții */
F.curba = () => {
  const X = (m) => 100 + m * 4.8, Y = (t) => 250 - (t + 20) * 1.8, p = [[0, -20], [10, 0], [40, 0], [70, 100], [100, 100]];
  const L = ["A", "B", "C", "D", "E"];
  return `<svg viewBox="0 0 640 330" class="ilus" role="img" aria-label="Graficul temperaturii în funcție de timp la încălzirea gheții până la fierberea apei">
  <line class="st2" x1="80" y1="290" x2="80" y2="20" marker-end="url(#sgT2)"/><line class="st2" x1="80" y1="${Y(-20)}" x2="${X(0)}" y2="${Y(-20)}" style="stroke-dasharray:3 4;opacity:.5"/><line class="st2" x1="60" y1="${Y(0)}" x2="${X(110)}" y2="${Y(0)}" marker-end="url(#sgT2)"/>
  <text class="tx sm" x="88" y="26">t, °C</text><text class="tx sm" x="${X(110)}" y="${Y(0) + 22}" text-anchor="end">τ, min</text>
  <text class="tx sm" x="72" y="${Y(100) + 5}" text-anchor="end">100</text><text class="tx sm" x="72" y="${Y(0) - 6}" text-anchor="end">0</text><text class="tx sm" x="72" y="${Y(-20) + 5}" text-anchor="end">−20</text>
  <line class="st2 dash ghost" x1="80" y1="${Y(100)}" x2="${X(70)}" y2="${Y(100)}"/>
  <g data-k="ab"><line class="st1" x1="${X(0)}" y1="${Y(-20)}" x2="${X(10)}" y2="${Y(0)}"/></g>
  <g data-k="bc"><line class="st4" x1="${X(10)}" y1="${Y(0)}" x2="${X(40)}" y2="${Y(0)}" style="stroke-width:5"/></g>
  <g data-k="cd"><line class="st1" x1="${X(40)}" y1="${Y(0)}" x2="${X(70)}" y2="${Y(100)}"/></g>
  <g data-k="de"><line class="st5" x1="${X(70)}" y1="${Y(100)}" x2="${X(100)}" y2="${Y(100)}" style="stroke-width:5"/></g>
  ${p.map(([m, t], i) => `<circle class="fl-k" cx="${X(m)}" cy="${Y(t)}" r="5"/><text class="tx sm" x="${X(m) + (i ? 0 : 14)}" y="${Y(t) + (t === 100 ? -12 : i ? 22 : 18)}" text-anchor="middle">${L[i]}</text>`).join("")}
  <defs>${sag2("sgT2", "mk4")}</defs></svg>`;
};
/* Schimbările stării de agregare */
F.stari = () => `<svg viewBox="0 0 700 250" class="ilus" role="img" aria-label="Schema trecerilor dintre stările de agregare ale apei: topire, solidificare, vaporizare, condensare">
  <g data-k="sol"><rect class="fl-w" x="20" y="90" width="150" height="70" rx="12"/><text class="tx" x="95" y="122" text-anchor="middle">gheață</text><text class="tx sm" x="95" y="145" text-anchor="middle">solid</text></g>
  <g data-k="lic"><rect class="fl-w" x="275" y="90" width="150" height="70" rx="12"/><text class="tx" x="350" y="122" text-anchor="middle">apă</text><text class="tx sm" x="350" y="145" text-anchor="middle">lichid</text></g>
  <g data-k="gaz"><rect class="fl-w" x="530" y="90" width="150" height="70" rx="12"/><text class="tx" x="605" y="122" text-anchor="middle">vapori</text><text class="tx sm" x="605" y="145" text-anchor="middle">gaz</text></g>
  <g data-k="top"><path class="st4" d="M150 88 Q222 30 295 88" style="fill:none" marker-end="url(#sgT3)"/><text class="tx sm c4" x="222" y="40" text-anchor="middle">topire</text></g>
  <g data-k="sld"><path class="st5" d="M295 162 Q222 220 150 162" style="fill:none" marker-end="url(#sgT4)"/><text class="tx sm c5" x="222" y="226" text-anchor="middle">solidificare</text></g>
  <g data-k="vap"><path class="st4" d="M405 88 Q478 30 550 88" style="fill:none" marker-end="url(#sgT3)"/><text class="tx sm c4" x="478" y="40" text-anchor="middle">vaporizare</text></g>
  <g data-k="cond"><path class="st5" d="M550 162 Q478 220 405 162" style="fill:none" marker-end="url(#sgT4)"/><text class="tx sm c5" x="478" y="226" text-anchor="middle">condensare</text></g>
  <defs>${sag2("sgT3", "mk4")}${sag2("sgT4", "mk5")}</defs></svg>`;
/* Cele trei moduri de transfer al căldurii */
F.transfer = () => {
  const flac = (cx, cy) => `<path style="fill:#f97316" d="M${cx} ${cy} q-14 -18 0 -42 q14 24 0 42z"/><path style="fill:#facc15" d="M${cx} ${cy} q-7 -10 0 -24 q7 14 0 24z"/>`;
  return `<svg viewBox="0 0 720 270" class="ilus" role="img" aria-label="Conductibilitatea termică într-o bară de metal, convecția în apă și radiația de la foc">
  <g data-k="cond"><line class="st2" x1="30" y1="40" x2="30" y2="200"/><rect class="fl-c" x="30" y="80" width="190" height="14" rx="4"/>
    ${[80, 120, 160].map((x, i) => `<rect class="fl-k" x="${x}" y="94" width="5" height="${i ? 34 : 18}" transform="rotate(${i ? 0 : 35} ${x} 94)"/><circle style="fill:#ef4444" cx="${x + 2}" cy="${i ? 130 : 108}" r="4"/>`).join("")}
    ${flac(210, 150)}<text class="tx sm" x="120" y="262" text-anchor="middle">conductibilitate termică</text></g>
  <g data-k="conv"><path class="st1" d="M290 60 L290 190 Q290 200 300 200 L420 200 Q430 200 430 190 L430 60" style="fill:none"/><rect style="fill:#0ea5e9;opacity:.4" x="292" y="90" width="136" height="108"/>
    <line class="st4" x1="360" y1="186" x2="360" y2="112" marker-end="url(#sgT5)"/><line class="st4" x1="356" y1="102" x2="312" y2="102" marker-end="url(#sgT5)"/><line class="st4" x1="364" y1="102" x2="408" y2="102" marker-end="url(#sgT5)"/><line class="st4" x1="304" y1="112" x2="304" y2="178" marker-end="url(#sgT5)"/><line class="st4" x1="416" y1="112" x2="416" y2="178" marker-end="url(#sgT5)"/><line class="st4" x1="310" y1="190" x2="346" y2="190" marker-end="url(#sgT5)"/><line class="st4" x1="410" y1="190" x2="374" y2="190" marker-end="url(#sgT5)"/>
    ${flac(360, 246)}<text class="tx sm" x="360" y="262" text-anchor="middle">convecție</text></g>
  <g data-k="rad"><circle style="fill:#facc15" cx="560" cy="130" r="34"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return `<line class="st3" x1="${(560 + 42 * Math.cos(a)).toFixed(1)}" y1="${(130 + 42 * Math.sin(a)).toFixed(1)}" x2="${(560 + 58 * Math.cos(a)).toFixed(1)}" y2="${(130 + 58 * Math.sin(a)).toFixed(1)}"/>`; }).join("")}
    <path class="st4" d="M612 130 q8 -10 16 0 t16 0 t16 0 t16 0" style="fill:none" marker-end="url(#sgT5)"/><text class="tx sm" x="600" y="262" text-anchor="middle">radiație</text></g>
  <defs>${sag2("sgT5", "mk4")}</defs></svg>`;
};
/* Motorul cu ardere internă în patru timpi */
F.motor = () => {
  const cil = (x0, k, nr, yp, A, B, foc, jos) => `<g data-k="${k}"><path class="st1" d="M${x0} 70 L${x0} 230 M${x0 + 110} 70 L${x0 + 110} 230" style="fill:none"/><line class="st1" x1="${x0}" y1="70" x2="${x0 + 22}" y2="70"/><line class="st1" x1="${x0 + 88}" y1="70" x2="${x0 + 110}" y2="70"/>
    <line class="st1" x1="${x0 + 44}" y1="70" x2="${x0 + 66}" y2="70"/>
    <g><line class="st2" x1="${x0 + 33}" y1="${A ? 40 : 26}" x2="${x0 + 33}" y2="${A ? 80 : 68}"/><path class="fl-k" d="M${x0 + 20} ${A ? 80 : 68} h26 l-4 6 h-18z"/><text class="tx sm" x="${x0 + 18}" y="22" text-anchor="middle">A</text></g>
    <g><line class="st2" x1="${x0 + 77}" y1="${B ? 40 : 26}" x2="${x0 + 77}" y2="${B ? 80 : 68}"/><path class="fl-k" d="M${x0 + 64} ${B ? 80 : 68} h26 l-4 6 h-18z"/><text class="tx sm" x="${x0 + 92}" y="22" text-anchor="middle">B</text></g>
    ${foc ? `<path style="fill:#facc15" d="M${x0 + 55} 78 l6 10 l-6 -2 l4 12 l-10 -14 l6 2z"/><rect style="fill:#f97316;opacity:.45" x="${x0 + 2}" y="72" width="106" height="${yp - 74}"/>` : `<rect style="fill:#0ea5e9;opacity:.25" x="${x0 + 2}" y="72" width="106" height="${yp - 74}"/>`}
    <rect class="fl-c" x="${x0 + 3}" y="${yp}" width="104" height="22" rx="3" style="stroke:var(--s1);stroke-width:2"/><line class="st1" x1="${x0 + 55}" y1="${yp + 22}" x2="${x0 + 55}" y2="250"/>
    <line class="st4" x1="${x0 + 128}" y1="${jos ? 120 : 180}" x2="${x0 + 128}" y2="${jos ? 180 : 120}" marker-end="url(#sgT8)"/><text class="tx" x="${x0 + 55}" y="280" text-anchor="middle">${nr}</text></g>`;
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Cei patru timpi ai motorului cu ardere internă: admisia, compresiunea, aprinderea și destinderea, evacuarea">
  ${cil(25, "adm", "I", 196, true, false, false, true)}${cil(200, "comp", "II", 100, false, false, false, false)}${cil(375, "dest", "III", 196, false, false, true, true)}${cil(550, "evac", "IV", 100, false, true, false, false)}<defs>${sag2("sgT8", "mk4")}</defs></svg>`;
};
/* Efectul de seră */
F.sera = () => `<svg viewBox="0 0 680 300" class="ilus" role="img" aria-label="Efectul de seră: razele Soarelui încălzesc Pământul, iar atmosfera reține o parte din radiația termică a solului">
  <g data-k="soare"><circle style="fill:#facc15" cx="70" cy="60" r="40"/></g>
  <g data-k="atm"><path d="M0 120 Q340 80 680 120 L680 150 Q340 110 0 150z" style="fill:#0ea5e9;opacity:.3"/><text class="tx sm" x="600" y="104" text-anchor="middle">atmosfera</text></g>
  <g data-k="pam"><rect x="0" y="250" width="680" height="50" style="fill:#16a34a;opacity:.75"/><text class="tx sm" x="600" y="282" text-anchor="middle" style="fill:#fff">Pământul</text></g>
  <g data-k="raze"><line class="st3" x1="110" y1="80" x2="300" y2="246" marker-end="url(#sgT6)"/><line class="st3" x1="105" y1="92" x2="190" y2="140"/><line class="st3 ghost" x1="190" y1="140" x2="260" y2="40" marker-end="url(#sgT6)"/></g>
  <g data-k="ir"><path class="st4" d="M330 246 q-10 -12 0 -24 t0 -24 t0 -24 t0 -24 t0 -24 t0 -24" style="fill:none" marker-end="url(#sgT7)"/><path class="st4" d="M430 246 q-10 -12 0 -24 t0 -24 t0 -24 t0 -24" style="fill:none"/><path class="st4" d="M430 150 L470 226" style="fill:none" marker-end="url(#sgT7)"/></g>
  <g data-k="co2">${[[380, 128], [520, 132], [250, 132], [470, 124]].map(([x, y]) => `<circle class="fl-k" cx="${x}" cy="${y}" r="5"/><circle style="fill:#ef4444" cx="${x - 9}" cy="${y}" r="4"/><circle style="fill:#ef4444" cx="${x + 9}" cy="${y}" r="4"/>`).join("")}</g>
  <defs>${sag2("sgT6", "mk4")}${sag2("sgT7", "mk4")}</defs></svg>`;

/* ===== Desenele capitolului III „Electrocinetica” (clasa a VIII-a) ===== */
const bec3 = (cx, cy, r = 22) => `<circle class="fl-w" cx="${cx}" cy="${cy}" r="${r}"/><line class="st1" x1="${cx - r * 0.7}" y1="${cy - r * 0.7}" x2="${cx + r * 0.7}" y2="${cy + r * 0.7}"/><line class="st1" x1="${cx - r * 0.7}" y1="${cy + r * 0.7}" x2="${cx + r * 0.7}" y2="${cy - r * 0.7}"/>`;
const ap3 = (cx, cy, l) => `<circle class="fl-w" cx="${cx}" cy="${cy}" r="24"/><text class="tx" x="${cx}" y="${cy + 7}" text-anchor="middle" style="font-size:22px;font-weight:800">${l}</text>`;
const rz3 = (x, y, w = 60, h = 20) => `<rect class="fl-w" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
/* Semnele convenționale din schemele electrice */
F.simboluri = () => `<svg viewBox="0 0 700 300" class="ilus" role="img" aria-label="Semne convenționale: conectarea firelor, intersecția fără conexiune, borne, întrerupător, bec, voltmetru, ampermetru, element galvanic, baterie de elemente, rezistor">
  <g data-k="s1"><line class="st1" x1="20" y1="85" x2="120" y2="85"/><line class="st1" x1="70" y1="85" x2="70" y2="130"/><circle class="fl-k" cx="70" cy="85" r="6"/></g>
  <g data-k="s2"><line class="st1" x1="160" y1="85" x2="260" y2="85"/><line class="st1" x1="210" y1="40" x2="210" y2="130"/></g>
  <g data-k="s3"><line class="st1" x1="296" y1="85" x2="314" y2="85"/><circle class="fl-w" cx="322" cy="85" r="8"/><circle class="fl-w" cx="378" cy="85" r="8"/><line class="st1" x1="386" y1="85" x2="404" y2="85"/></g>
  <g data-k="s4"><line class="st1" x1="436" y1="85" x2="470" y2="85"/><circle class="fl-k" cx="472" cy="85" r="4"/><line class="st1" x1="472" y1="85" x2="510" y2="60"/><circle class="fl-k" cx="514" cy="85" r="4"/><line class="st1" x1="514" y1="85" x2="548" y2="85"/></g>
  <g data-k="s5"><line class="st1" x1="580" y1="85" x2="608" y2="85"/><line class="st1" x1="652" y1="85" x2="680" y2="85"/>${bec3(630, 85)}</g>
  <g data-k="s6"><line class="st1" x1="20" y1="230" x2="46" y2="230"/><line class="st1" x1="94" y1="230" x2="120" y2="230"/>${ap3(70, 230, "V")}</g>
  <g data-k="s7"><line class="st1" x1="160" y1="230" x2="186" y2="230"/><line class="st1" x1="234" y1="230" x2="260" y2="230"/>${ap3(210, 230, "A")}</g>
  <g data-k="s8"><line class="st1" x1="300" y1="230" x2="342" y2="230"/><line class="st1" x1="342" y1="204" x2="342" y2="256"/><line class="st1" x1="358" y1="218" x2="358" y2="242" style="stroke-width:7"/><line class="st1" x1="358" y1="230" x2="400" y2="230"/>
    <text class="tx sm" x="334" y="200" text-anchor="middle">+</text><text class="tx sm" x="368" y="214" text-anchor="middle">−</text></g>
  <g data-k="s9"><line class="st1" x1="436" y1="230" x2="466" y2="230"/><line class="st1" x1="466" y1="204" x2="466" y2="256"/><line class="st1" x1="478" y1="218" x2="478" y2="242" style="stroke-width:7"/>
    <line class="st2 dash" x1="482" y1="230" x2="504" y2="230"/><line class="st1" x1="508" y1="204" x2="508" y2="256"/><line class="st1" x1="520" y1="218" x2="520" y2="242" style="stroke-width:7"/><line class="st1" x1="520" y1="230" x2="548" y2="230"/></g>
  <g data-k="s10"><line class="st1" x1="580" y1="230" x2="600" y2="230"/>${rz3(600, 220)}<line class="st1" x1="660" y1="230" x2="680" y2="230"/></g>
  <line class="st2 ghost" x1="0" y1="150" x2="700" y2="150"/>
</svg>`;
/* Elementul galvanic Leclanché (secțiune) */
F.leclanche = () => `<svg viewBox="0 0 400 320" class="ilus" role="img" aria-label="Elementul Leclanché: vas de zinc, vergea de grafit, soluție de clorură de amoniu și săculeț cu dioxid de mangan">
  <g data-k="sol"><rect x="86" y="96" width="228" height="198" style="fill:#0ea5e9;opacity:.25"/></g>
  <g data-k="zinc"><path d="M80 80 L80 300 L320 300 L320 80" style="fill:none;stroke:#9aa7b8;stroke-width:10"/><rect x="300" y="50" width="14" height="34" style="fill:#9aa7b8"/><text class="tx" x="334" y="70" style="fill:#0ea5e9;font-size:24px">−</text></g>
  <g data-k="sac"><rect x="160" y="120" width="80" height="160" rx="10" style="fill:#57534e;opacity:.85"/></g>
  <g data-k="grafit"><rect x="190" y="36" width="20" height="236" rx="4" style="fill:#1f2937"/><circle cx="200" cy="34" r="9" style="fill:#b45309"/><text class="tx" x="226" y="30" style="fill:#ef4444;font-size:24px">+</text></g>
</svg>`;
/* Multimetrul digital */
F.multimetru = () => `<svg viewBox="0 0 400 420" class="ilus" role="img" aria-label="Multimetrul digital: ecranul, comutatorul rotativ, sectorul ohm și bornele COM și V Ω">
  <rect x="80" y="10" width="240" height="400" rx="26" style="fill:#f59e0b"/><rect x="92" y="22" width="216" height="376" rx="20" style="fill:#1f2937"/>
  <g data-k="ecr"><rect x="110" y="34" width="180" height="76" rx="6" style="fill:#c7d9c0"/><text x="200" y="88" text-anchor="middle" style="font:700 40px 'Courier New',monospace;fill:#1f2937">12.48</text></g>
  <g data-k="om">${["200", "2k", "20k", "200k", "2M"].map((t, i) => `<text x="${112 + 6 * Math.abs(i - 2)}" y="${190 + i * 22}" style="font:600 13px Inter,sans-serif;fill:#facc15">${t}</text>`).join("")}<text x="104" y="172" style="font:700 16px Inter,sans-serif;fill:#facc15">Ω</text></g>
  <g data-k="com2"><circle cx="210" cy="240" r="58" style="fill:#374151;stroke:#9ca3af;stroke-width:3"/><rect x="204" y="186" width="12" height="60" rx="4" style="fill:#e5e7eb" transform="rotate(-62 210 240)"/>
    ${["V", "A", "OFF"].map((t, i) => `<text x="${[258, 282, 214][i]}" y="${[176, 238, 172][i]}" style="font:600 13px Inter,sans-serif;fill:#e5e7eb">${t}</text>`).join("")}</g>
  <g data-k="com"><circle cx="150" cy="372" r="13" style="fill:#111827;stroke:#e5e7eb;stroke-width:2"/><text x="150" y="350" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">COM</text></g>
  <g data-k="vo"><circle cx="236" cy="372" r="13" style="fill:#b91c1c;stroke:#e5e7eb;stroke-width:2"/><text x="236" y="350" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">VΩ</text></g>
  <circle cx="296" cy="372" r="11" style="fill:#111827;stroke:#e5e7eb;stroke-width:2"/><text x="296" y="350" text-anchor="middle" style="font:600 12px Inter,sans-serif;fill:#e5e7eb">10A</text>
</svg>`;
/* Reostatul cu cursor și semnul lui */
F.reostat = () => `<svg viewBox="0 0 640 260" class="ilus" role="img" aria-label="Reostatul cu cursor: cilindru izolator cu fir înfășurat, tijă metalică, cursor; în dreapta, semnul convențional">
  <g data-k="cil"><rect x="60" y="140" width="320" height="60" rx="14" style="fill:#d6d3d1"/></g>
  <g data-k="fir">${Array.from({ length: 52 }, (_, i) => `<line x1="${66 + i * 6}" y1="140" x2="${70 + i * 6}" y2="200" style="stroke:#a16207;stroke-width:2.2"/>`).join("")}</g>
  <g data-k="tija"><line class="st1" x1="44" y1="112" x2="398" y2="112" style="stroke-width:5"/><circle class="fl-k" cx="40" cy="112" r="7"/><circle class="fl-k" cx="402" cy="112" r="7"/></g>
  <g data-k="cur"><rect x="325" y="96" width="22" height="54" rx="4" style="fill:#f97316"/></g>
  <circle class="fl-k" cx="52" cy="200" r="7"/><circle class="fl-k" cx="388" cy="200" r="7"/>
  <g data-k="semn"><line class="st1" x1="460" y1="172" x2="500" y2="172"/>${rz3(500, 160, 80, 24)}<line class="st1" x1="580" y1="172" x2="620" y2="172"/><line class="st4" x1="508" y1="204" x2="574" y2="138"/><path d="M574 138 l-14 4 l10 10z" class="mk4"/></g>
  <text class="tx sm" x="336" y="86" text-anchor="middle">C</text><text class="tx sm" x="420" y="106">T</text>
</svg>`;
/* Becul cu incandescență */
F.bec = () => `<svg viewBox="0 0 360 420" class="ilus" role="img" aria-label="Becul cu incandescență: balonul de sticlă, filamentul de wolfram, electrozii, soclul filetat și contactul central">
  <g data-k="balon"><path d="M140 262 C140 228 70 210 70 140 A110 110 0 0 1 290 140 C290 210 220 228 220 262 Z" style="fill:#fde68a;opacity:.35;stroke:var(--s2);stroke-width:2"/></g>
  <g data-k="elec"><line class="st1" x1="160" y1="262" x2="146" y2="150"/><line class="st1" x1="200" y1="262" x2="214" y2="150"/></g>
  <g data-k="fil"><polyline points="146,150 154,138 162,152 170,138 178,152 186,138 194,152 202,138 214,150" style="fill:none;stroke:#f97316;stroke-width:3"/></g>
  <g data-k="soclu"><rect x="134" y="262" width="92" height="96" rx="6" style="fill:#9ca3af"/>${[278, 296, 314, 332].map((y) => `<line x1="134" y1="${y}" x2="226" y2="${y + 8}" style="stroke:#6b7280;stroke-width:3"/>`).join("")}</g>
  <g data-k="cont"><rect x="150" y="358" width="60" height="14" style="fill:#1f2937"/><circle cx="180" cy="384" r="12" style="fill:#b45309"/></g>
</svg>`;
/* Gruparea mixtă și simplificarea ei */
F.mixt = () => `<svg viewBox="0 0 640 260" class="ilus" role="img" aria-label="Rezistoarele R1 și R2 în serie, legate în paralel cu R3, și circuitul simplificat cu R12 și R3">
  <g data-k="r12"><line class="st1" x1="90" y1="60" x2="290" y2="60"/>${rz3(112, 50, 56, 20)}${rz3(212, 50, 56, 20)}<text class="tx it" x="140" y="40" text-anchor="middle">R₁</text><text class="tx it" x="240" y="40" text-anchor="middle">R₂</text></g>
  <g data-k="r3"><line class="st1" x1="90" y1="160" x2="290" y2="160"/>${rz3(162, 150, 56, 20)}<text class="tx it" x="190" y="198" text-anchor="middle">R₃</text></g>
  <line class="st1" x1="90" y1="60" x2="90" y2="230"/><line class="st1" x1="290" y1="60" x2="290" y2="230"/><circle class="fl-k" cx="90" cy="160" r="5"/><circle class="fl-k" cx="290" cy="160" r="5"/>
  <line class="st1" x1="90" y1="230" x2="180" y2="230"/><line class="st1" x1="200" y1="230" x2="290" y2="230"/><line class="st1" x1="180" y1="214" x2="180" y2="246"/><line class="st1" x1="196" y1="222" x2="196" y2="238" style="stroke-width:6"/>
  <text class="tx sm" x="190" y="20" text-anchor="middle">a)</text><text class="tx sm" x="480" y="20" text-anchor="middle">b)</text>
  <g data-k="simpl"><line class="st1" x1="380" y1="60" x2="580" y2="60"/>${rz3(448, 50, 64, 20)}<text class="tx it" x="480" y="40" text-anchor="middle">R₁₂</text>
    <line class="st1" x1="380" y1="160" x2="580" y2="160"/>${rz3(452, 150, 56, 20)}<text class="tx it" x="480" y="198" text-anchor="middle">R₃</text>
    <line class="st1" x1="380" y1="60" x2="380" y2="230"/><line class="st1" x1="580" y1="60" x2="580" y2="230"/><line class="st1" x1="380" y1="230" x2="470" y2="230"/><line class="st1" x1="490" y1="230" x2="580" y2="230"/>
    <line class="st1" x1="470" y1="214" x2="470" y2="246"/><line class="st1" x1="486" y1="222" x2="486" y2="238" style="stroke-width:6"/></g>
  <path d="M310 130 L350 130" class="st4"/><path d="M352 130 l-12 -6 l0 12z" class="mk4"/>
</svg>`;

/* ===== Desenele capitolului IV „Efectul magnetic al curentului electric” (clasa a VIII-a) =====
   Convenții: polul nord roșu, polul sud albastru; vârful roșu al acului magnetic este polul lui nord.
   ⊙ = curent spre cititor, ⊗ = curent de la cititor. Unghiurile sunt în coordonatele SVG (y în jos). */
const RN = "#ef4444", BS = "#3b82f6";
const r1 = (v) => Math.round(v * 10) / 10;
/* Acul magnetic: centrul (cx, cy), unghiul spre care arată polul N (grade, 0 = dreapta, −90 = sus) */
const ac4 = (cx, cy, ang, L = 22) => {
  const a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), w = L * 0.28;
  const nx = cx + dx * L, ny = cy + dy * L, sx = cx - dx * L, sy = cy - dy * L, px = -dy * w, py = dx * w;
  return `<polygon points="${r1(nx)},${r1(ny)} ${r1(cx + px)},${r1(cy + py)} ${r1(cx - px)},${r1(cy - py)}" style="fill:${RN}"/><polygon points="${r1(sx)},${r1(sy)} ${r1(cx + px)},${r1(cy + py)} ${r1(cx - px)},${r1(cy - py)}" style="fill:#cbd5e1;stroke:#64748b;stroke-width:1"/><circle cx="${cx}" cy="${cy}" r="2.5" class="fl-k"/>`;
};
/* Vârf de săgeată în punctul (x, y), orientat după unghiul a (radiani) */
const varf4 = (x, y, a, cls = "fl-k", s = 9) => `<polygon class="${cls}" points="${r1(x + s * Math.cos(a))},${r1(y + s * Math.sin(a))} ${r1(x + s * Math.cos(a + 2.5))},${r1(y + s * Math.sin(a + 2.5))} ${r1(x + s * Math.cos(a - 2.5))},${r1(y + s * Math.sin(a - 2.5))}"/>`;
const spreNoi = (cx, cy, r = 13) => `<circle class="fl-w" cx="${cx}" cy="${cy}" r="${r}" style="stroke-width:2.5"/><circle class="fl-k" cx="${cx}" cy="${cy}" r="4"/>`;
const dela = (cx, cy, r = 13) => { const d = r * 0.62; return `<circle class="fl-w" cx="${cx}" cy="${cy}" r="${r}" style="stroke-width:2.5"/><line class="st1" x1="${cx - d}" y1="${cy - d}" x2="${cx + d}" y2="${cy + d}" style="stroke-width:2.5"/><line class="st1" x1="${cx - d}" y1="${cy + d}" x2="${cx + d}" y2="${cy - d}" style="stroke-width:2.5"/>`; };
const sag4 = (x1, y1, x2, y2, cls = "st5", fcls = "mk5") => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke-width:4"/>${varf4(x2, y2, Math.atan2(y2 - y1, x2 - x1), fcls, 12)}`;
/* Liniile de câmp ale unui dipol (doi „poli” punctiformi): integrare numerică, pentru desene realiste */
function liniiDipol(N, S, unghiuri, box, pas = 3) {
  const B = (x, y) => {
    const a = [x - N[0], y - N[1]], b = [x - S[0], y - S[1]], ra = Math.hypot(...a) ** 3, rb = Math.hypot(...b) ** 3;
    return [a[0] / ra - b[0] / rb, a[1] / ra - b[1] / rb];
  };
  return unghiuri.map((u) => {
    let x = N[0] + 9 * Math.cos(u), y = N[1] + 9 * Math.sin(u); const pts = [[x, y]];
    for (let i = 0; i < 900; i++) {
      const [bx, by] = B(x, y), m = Math.hypot(bx, by); if (!m) break;
      x += pas * bx / m; y += pas * by / m; pts.push([x, y]);
      if (Math.hypot(x - S[0], y - S[1]) < 8 || x < box[0] || x > box[2] || y < box[1] || y > box[3]) break;
    }
    return pts;
  });
}
function liniiSim(N, S, unghiuri, box) {
  const ax = (N[0] + S[0]) / 2, out = [];
  liniiDipol(N, S, unghiuri, box).forEach((p) => {
    out.push(p);
    const [lx, ly] = p[p.length - 1];
    if (Math.hypot(lx - S[0], ly - S[1]) > 10) out.push(p.map(([x, y]) => [2 * ax - x, y]).reverse());
  });
  return out;
}
const cale4 = (pts) => "M" + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(" L");
/* Săgeată la mijlocul unei linii de câmp */
const sagMij = (pts, f = 0.5, cls = "fl-k") => { const i = Math.max(1, Math.min(pts.length - 2, Math.round(pts.length * f))); const [x0, y0] = pts[i - 1], [x1, y1] = pts[i + 1]; return varf4(pts[i][0], pts[i][1], Math.atan2(y1 - y0, x1 - x0), cls, 8); };

/* ---------- Experimentul lui Oersted, privit de sus (nordul în sus) ---------- */
F.oersted = () => {
  const panou = (x0, k, titlu, dir, ang) => {
    const cx = x0 + 115, cy = 175;
    const fir = `<line class="st1" x1="${cx}" y1="70" x2="${cx}" y2="285" style="stroke:#b45309;stroke-width:7;opacity:.9"/>`;
    const cur = dir ? sag4(cx + 26, dir > 0 ? 250 : 110, cx + 26, dir > 0 ? 110 : 250, "st4", "mk4") + `<text class="tx it c4" x="${cx + 36}" y="186">I</text>` : "";
    return `<g data-k="${k}"><rect x="${x0 + 10}" y="58" width="210" height="240" rx="14" class="fl-c" style="opacity:.55"/>
      <circle cx="${cx}" cy="${cy}" r="36" class="fl-w"/>${ac4(cx, cy, ang, 30)}${fir}${cur}
      <text class="tx sm" x="${cx}" y="318" text-anchor="middle">${titlu}</text></g>`;
  };
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Experimentul lui Oersted privit de sus: fără curent acul arată spre nord; cu curent spre nord acul se rotește spre vest; cu curent spre sud acul se rotește spre est">
  ${panou(0, "a1", "fără curent", 0, -90)}${panou(233, "a2", "curent spre nord", 1, -165)}${panou(466, "a3", "curent spre sud", -1, -15)}
  <g><line class="st2" x1="672" y1="40" x2="672" y2="12"/>${varf4(672, 10, -Math.PI / 2, "fl-k", 7)}<text class="tx sm" x="660" y="24" text-anchor="end">nord</text></g>
</svg>`;
};

/* ---------- Liniile câmpului unui magnet bară ---------- */
F.spectru = () => {
  const N = [262, 165], S = [438, 165];
  const ung = [];
  for (let d = 30; d <= 330; d += 20) if (Math.abs(d - 180) > 5) ung.push(d * Math.PI / 180 + Math.PI);
  const lin = liniiSim(N, S, ung, [10, 8, 690, 322]);
  const lines = lin.map((p, i) => `<path d="${cale4(p)}" class="st2"${i === 0 ? ' data-k="lin"' : ""}/>${p.length > 30 ? sagMij(p, 0.5) : ""}`).join("");
  const dirB = (x, y) => { const a = [x - N[0], y - N[1]], b = [x - S[0], y - S[1]], ra = Math.hypot(...a) ** 3, rb = Math.hypot(...b) ** 3; return Math.atan2(a[1] / ra - b[1] / rb, a[0] / ra - b[0] / rb) * 180 / Math.PI; };
  const ace = [[350, 250], [180, 230], [520, 230], [140, 165], [560, 165]].map(([x, y]) => ac4(x, y, dirB(x, y), 16)).join("");
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Liniile câmpului magnetic al unui magnet bară: ies din polul nord, ocolesc magnetul și intră în polul sud; acele magnetice sunt tangente la linii">
  <g>${lines}</g>
  <g data-k="pn"><rect x="250" y="145" width="100" height="40" style="fill:${RN}"/><text x="300" y="173" text-anchor="middle" style="fill:#fff;font:800 22px Inter,sans-serif">N</text></g>
  <g data-k="ps"><rect x="350" y="145" width="100" height="40" style="fill:${BS}"/><text x="400" y="173" text-anchor="middle" style="fill:#fff;font:800 22px Inter,sans-serif">S</text></g>
  <g data-k="ac">${ace}</g>
</svg>`;
};

/* ---------- Liniile de câmp în jurul unui conductor drept ---------- */
F.firlinii = () => {
  const panou = (cx, k, out) => {
    let g = "";
    [40, 75, 110].forEach((r, j) => {
      g += `<circle cx="${cx}" cy="165" r="${r}" class="st2"/>`;
      for (let i = 0; i < 4; i++) {
        const th = (i * 90 + 45 + j * 20) * Math.PI / 180, x = cx + r * Math.cos(th), y = 165 - r * Math.sin(th);
        const a = out ? Math.atan2(-Math.cos(th), -Math.sin(th)) : Math.atan2(Math.cos(th), Math.sin(th));
        g += varf4(x, y, a, "fl-k", 8);
      }
    });
    return `<g data-k="${k}">${g}${out ? spreNoi(cx, 165) : dela(cx, 165)}<text class="tx" x="${cx}" y="315" text-anchor="middle">${out ? "curentul spre noi" : "curentul de la noi"}</text></g>`;
  };
  /* acele din panoul stâng: tangente la cerc, în sensul liniilor (opus acelor de ceasornic) */
  const ace = [0, 90, 180, 270].map((d) => { const th = d * Math.PI / 180, x = 175 + 75 * Math.cos(th), y = 165 - 75 * Math.sin(th); return ac4(x, y, Math.atan2(-Math.cos(th), -Math.sin(th)) * 180 / Math.PI, 14); }).join("");
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Liniile câmpului magnetic al unui conductor drept sunt cercuri concentrice: pentru curentul spre noi se rotesc în sens opus acelor de ceasornic, pentru curentul de la noi în sensul acelor de ceasornic">
  ${panou(175, "c1", true)}${panou(525, "c2", false)}<g data-k="ace">${ace}</g>
</svg>`;
};

/* ---------- Câmpul magnetic al solenoidului (polul nord în dreapta) ---------- */
F.solenoid = () => {
  const x0 = 250, x1 = 450, cy = 165, R = 50, nsp = 8;
  let spire = "", fata = "";
  for (let i = 0; i < nsp; i++) {
    const x = x0 + 14 + i * (x1 - x0 - 28) / (nsp - 1);
    spire += `<path d="M${x - 7} ${cy - R} Q${x + 10} ${cy} ${x - 7} ${cy + R}" class="st2 dash" style="stroke:#b45309"/>`;
    fata += `<path d="M${x - 7} ${cy - R} Q${x - 24} ${cy} ${x - 7} ${cy + R}" style="fill:none;stroke:#b45309;stroke-width:3.5"/>`;
  }
  /* săgeți în jos pe spirele din față: cu regula mâinii drepte, polul N este în dreapta */
  const cur = [1, 4, 6].map((i) => { const x = x0 + 14 + i * (x1 - x0 - 28) / (nsp - 1) - 22; return varf4(x + 6, cy + 8, Math.PI / 2, "mk4", 10); }).join("");
  /* liniile din interior: paralele, spre dreapta */
  let int = "";
  [-30, -10, 10, 30].forEach((d) => { int += `<line class="st4" x1="${x0 + 8}" y1="${cy + d}" x2="${x1 - 8}" y2="${cy + d}" style="stroke-width:2"/>${varf4(415, cy + d, 0, "mk4", 8)}`; });
  /* liniile din exterior: pornesc de pe toată fața din dreapta (N) și intră în fața din stânga (S).
     Fețele sunt modelate prin câte 9 „poli” punctiformi, ca liniile să iasă pe toată suprafața capătului. */
  const fN = [], fS = [];
  for (let k = -4; k <= 4; k++) { fN.push([x1, cy + k * 10.5]); fS.push([x0, cy + k * 10.5]); }
  const Bf = (px, py) => { let bx = 0, by = 0; fN.forEach(([qx, qy]) => { const dx = px - qx, dy = py - qy, r3 = Math.hypot(dx, dy) ** 3 + 1; bx += dx / r3; by += dy / r3; }); fS.forEach(([qx, qy]) => { const dx = px - qx, dy = py - qy, r3 = Math.hypot(dx, dy) ** 3 + 1; bx -= dx / r3; by -= dy / r3; }); return [bx, by]; };
  const urma = (x, y) => { const pts = [[x, y]]; for (let i = 0; i < 1500; i++) { const [bx, by] = Bf(x, y), m = Math.hypot(bx, by); if (!m) break; x += 2.5 * bx / m; y += 2.5 * by / m; pts.push([x, y]); if ((x < x0 + 4 && Math.abs(y - cy) < R) || x < 6 || x > 694 || y < 4 || y > 326) break; } return pts; };
  const ext = [];
  [-30, -18, -6, 6, 18, 30].forEach((o) => {
    const p = urma(x1 + 3, cy + o); ext.push(p);
    const [lx, ly] = p[p.length - 1]; if (!(lx < x0 + 4 && Math.abs(ly - cy) < R)) ext.push(p.map(([x, y]) => [x0 + x1 - x, y]).reverse());
  });
  let extS = ext.map((p) => `<path d="${cale4(p)}" class="st2"/>${p.length > 40 ? sagMij(p, 0.5) : ""}`).join("");
  /* bucle închise în jurul bobinei: din polul N (dreapta) spre polul S (stânga) */
  [[44, 118], [48, 150]].forEach(([o, h]) => [-1, 1].forEach((sg) => {
    const ya = cy + sg * o, yc = cy + sg * h;
    extS += `<path d="M${x1 + 2} ${ya} C${x1 + 55} ${yc} ${x0 - 55} ${yc} ${x0 - 2} ${ya}" class="st2"/>${varf4(350, cy + sg * (0.75 * h + 0.25 * o), Math.PI, "fl-k", 8)}`;
  }));
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Liniile câmpului magnetic al unui solenoid: în interior paralele, spre polul nord din dreapta; în exterior ies din polul nord și intră în polul sud">
  <g>${extS}</g>
  <g>${spire}</g><g data-k="int">${int}</g><g data-k="cur">${fata}${cur}</g>
  <g data-k="bn"><text x="${x1 + 30}" y="${cy + 9}" text-anchor="middle" style="fill:${RN};font:800 26px Inter,sans-serif">N</text></g>
  <g data-k="bs"><text x="${x0 - 30}" y="${cy + 9}" text-anchor="middle" style="fill:${BS};font:800 26px Inter,sans-serif">S</text></g>
</svg>`;
};

/* ---------- Electromagnetul în formă de potcoavă ---------- */
F.electromagnet = () => {
  let bob = "";
  [200, 355].forEach((a) => { for (let y = 122; y <= 222; y += 9) bob += `<ellipse cx="${a + 22}" cy="${y}" rx="34" ry="5" style="fill:none;stroke:#b45309;stroke-width:3"/>`; });
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Electromagnet în formă de potcoavă: miezul de fier în formă de U, bobinele pe brațe, armătura atrasă dedesubt, sursa și întrerupătorul">
  <g data-k="miez"><path d="M200 240 L200 80 Q200 60 220 60 L400 60 Q420 60 420 80 L420 240 L377 240 L377 103 L243 103 L243 240 Z" style="fill:#94a3b8;stroke:#475569;stroke-width:2"/></g>
  <g data-k="bob">${bob}<path d="M256 122 L343 122" class="st1" style="stroke-width:2"/></g>
  <g data-k="arm"><rect x="190" y="246" width="240" height="26" rx="4" style="fill:#64748b;stroke:#334155;stroke-width:2"/><text class="tx sm" x="310" y="300" text-anchor="middle">armătura (placă de fier)</text></g>
  <g data-k="src"><path d="M188 222 L150 222 L150 30 L450 30" class="st1" style="stroke-width:2"/><circle class="fl-k" cx="450" cy="30" r="4"/><line class="st1" x1="450" y1="30" x2="498" y2="24"/><circle class="fl-k" cx="500" cy="30" r="4"/>
    <path d="M500 30 L560 30 L560 110" class="st1" style="stroke-width:2"/><line class="st1" x1="540" y1="110" x2="580" y2="110"/><line class="st1" x1="550" y1="124" x2="570" y2="124" style="stroke-width:6"/>
    <path d="M560 124 L560 222 L411 222" class="st1" style="stroke-width:2"/><text class="tx sm" x="588" y="114">+</text><text class="tx sm" x="578" y="134">−</text>
    <text class="tx sm" x="588" y="172">sursa</text><text class="tx sm" x="475" y="16" text-anchor="middle">întrerupătorul</text></g>
</svg>`;
};

/* ---------- Releul electromagnetic ---------- */
F.releu = () => `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Releul electromagnetic: circuitul de comandă cu baterie și buton trece prin bobina electromagnetului; armătura atrasă închide contactele circuitului cu sursa puternică și motorul">
  <g data-k="cmd"><path d="M60 250 L60 300 L250 300 L250 250" class="st1" style="stroke-width:2"/><line class="st1" x1="40" y1="236" x2="80" y2="236"/><line class="st1" x1="50" y1="250" x2="70" y2="250" style="stroke-width:6"/><line class="st1" x1="60" y1="236" x2="60" y2="150" style="stroke-width:2"/>
    <line class="st1" x1="60" y1="150" x2="120" y2="150" style="stroke-width:2"/><circle class="fl-k" cx="120" cy="150" r="4"/><line class="st1" x1="120" y1="150" x2="160" y2="150" style="stroke-width:2"/><circle class="fl-k" cx="160" cy="150" r="4"/><line class="st1" x1="112" y1="138" x2="168" y2="138"/><line class="st1" x1="140" y1="138" x2="140" y2="122"/>
    <text class="tx sm" x="140" y="112" text-anchor="middle">buton</text><line class="st1" x1="160" y1="150" x2="216" y2="150" style="stroke-width:2"/>
    <text class="tx sm" x="155" y="290" text-anchor="middle">curent mic</text></g>
  <g data-k="em"><rect x="216" y="130" width="34" height="120" rx="3" style="fill:#94a3b8;stroke:#475569;stroke-width:2"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<ellipse cx="233" cy="${150 + i * 10}" rx="26" ry="4" style="fill:none;stroke:#b45309;stroke-width:2.5"/>`).join("")}</g>
  <g data-k="ar"><polygon points="196,120 400,104 400,116 196,130" style="fill:#64748b;stroke:#334155;stroke-width:2"/><circle class="fl-k" cx="196" cy="125" r="6"/><path d="M330 110 L330 90 L322 84 L338 78 L322 72 L338 66 L330 60 L330 46" class="st2"/><line class="st1" x1="300" y1="46" x2="360" y2="46"/>
    <text class="tx sm" x="372" y="62">arc</text></g>
  <g data-k="mot"><circle class="fl-k" cx="400" cy="122" r="5"/><line class="st1" x1="400" y1="104" x2="400" y2="40" style="stroke-width:2"/><line class="st1" x1="400" y1="40" x2="560" y2="40" style="stroke-width:2"/>
    <line class="st1" x1="400" y1="127" x2="400" y2="290" style="stroke-width:2"/><line class="st1" x1="400" y1="290" x2="640" y2="290" style="stroke-width:2"/><line class="st1" x1="640" y1="290" x2="640" y2="200" style="stroke-width:2"/>
    <circle class="fl-w" cx="640" cy="170" r="30"/><text class="tx" x="640" y="178" text-anchor="middle" style="font-weight:800">M</text><line class="st1" x1="640" y1="140" x2="640" y2="70" style="stroke-width:2"/>
    <line class="st1" x1="560" y1="40" x2="600" y2="40" style="stroke-width:2"/><line class="st1" x1="600" y1="20" x2="600" y2="60"/><line class="st1" x1="614" y1="30" x2="614" y2="50" style="stroke-width:6"/><line class="st1" x1="614" y1="40" x2="640" y2="40" style="stroke-width:2"/><line class="st1" x1="640" y1="40" x2="640" y2="70" style="stroke-width:2"/>
    <text class="tx sm" x="600" y="84" text-anchor="middle">sursă puternică</text><text class="tx sm" x="520" y="276" text-anchor="middle">curent mare</text>
    <text class="tx sm" x="412" y="148">contacte</text></g>
</svg>`;

/* ---------- Forța electromagnetică și regula mâinii stângi ---------- */
F.manastanga = () => {
  /* stânga: polul N sus, S jos, B în jos; conductor ⊙ (curent spre noi): F spre dreapta */
  let linii = "";
  [120, 160, 240, 280].forEach((x) => { linii += `<line class="st2" x1="${x}" y1="92" x2="${x}" y2="238"/>${varf4(x, 210, Math.PI / 2, "fl-k", 8)}`; });
  /* dreapta: câmpul intră în foaie (×), curentul spre dreapta, F în sus; mâna stângă cu palma spre noi */
  let x = "";
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const px = 420 + i * 46, py = 96 + j * 56; x += `<text class="tx sm" x="${px}" y="${py}" text-anchor="middle" style="font-size:15px;fill:var(--s2)">×</text>`; }
  const mana = `<path d="M490 205 C470 205 462 190 462 176 L462 150 C462 138 470 132 482 132 L590 132 C602 132 606 140 604 146 C602 152 596 154 588 154 L548 154 L600 156 C612 156 614 166 604 170 L548 172 L598 174 C610 175 610 186 598 188 L548 190 L590 192 C600 193 600 204 588 205 Z" style="fill:#fcd9b6;stroke:#b45309;stroke-width:2;opacity:.95"/>
    <path d="M482 132 C478 116 480 96 488 82 C494 72 506 74 506 86 L504 132" style="fill:#fcd9b6;stroke:#b45309;stroke-width:2"/>`;
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Stânga: conductor cu curent spre noi între polul nord de sus și polul sud de jos; forța electromagnetică îl împinge spre dreapta. Dreapta: regula mâinii stângi, cu liniile de câmp intrând în palmă, degetele în sensul curentului și degetul mare în sensul forței">
  <g data-k="poli"><rect x="90" y="50" width="220" height="40" rx="6" style="fill:${RN}"/><text x="200" y="78" text-anchor="middle" style="fill:#fff;font:800 22px Inter,sans-serif">N</text>
    <rect x="90" y="240" width="220" height="40" rx="6" style="fill:${BS}"/><text x="200" y="268" text-anchor="middle" style="fill:#fff;font:800 22px Inter,sans-serif">S</text></g>
  <g>${linii}<text class="tx it" x="128" y="140">B</text></g>
  <g data-k="cond">${spreNoi(200, 165, 16)}<text class="tx it c4" x="176" y="200">I</text></g>
  <g data-k="forta">${sag4(222, 165, 292, 165)}<text class="tx it c5" x="268" y="152">F</text></g>
  <text class="tx sm" x="200" y="312" text-anchor="middle">vedere din față</text>
  <g data-k="mana"><rect x="392" y="60" width="290" height="236" rx="12" class="fl-c" style="opacity:.45"/>${x}${mana}
    ${sag4(470, 246, 650, 246, "st4", "mk4")}<text class="tx it c4" x="640" y="236">I</text>
    ${sag4(452, 132, 452, 72)}<text class="tx it c5" x="432" y="84">F</text>
    <text class="tx sm" x="537" y="288" text-anchor="middle">× liniile de câmp intră în foaie (în palmă)</text>
    <text class="tx sm" x="640" y="80" text-anchor="end">mâna stângă, cu palma spre tine</text></g>
</svg>`;
};

/* ---------- Motorul electric de curent continuu (vedere de-a lungul axului) ---------- */
F.motorElectric = () => {
  const cx = 350, cy = 160, R = 82;
  let linii = "";
  [110, 140, 180, 210].forEach((y) => { linii += `<line class="st2" x1="190" y1="${y}" x2="510" y2="${y}" style="opacity:.6"/>${varf4(470, y, 0, "fl-k", 7)}`; });
  return `<svg viewBox="0 0 700 330" class="ilus" role="img" aria-label="Modelul motorului electric văzut de-a lungul axului: magnetul cu polul nord în stânga și sud în dreapta, cadrul cu laturile parcurse de curent în sensuri opuse, forțele de sensuri opuse care îl rotesc, colectorul cu două semiinele și cele două perii">
  <g data-k="stat"><path d="M110 60 L190 60 L190 260 L110 260 Z" style="fill:${RN}"/><text x="150" y="168" text-anchor="middle" style="fill:#fff;font:800 26px Inter,sans-serif">N</text>
    <path d="M510 60 L590 60 L590 260 L510 260 Z" style="fill:${BS}"/><text x="550" y="168" text-anchor="middle" style="fill:#fff;font:800 26px Inter,sans-serif">S</text></g>
  <g>${linii}</g>
  <g data-k="rot"><line class="st1" x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" style="stroke:#b45309;stroke-width:5"/>${spreNoi(cx - R, cy, 15)}${dela(cx + R, cy, 15)}</g>
  <g data-k="for">${sag4(cx - R, cy - 20, cx - R, cy - 82)}${sag4(cx + R, cy + 20, cx + R, cy + 82)}<text class="tx it c5" x="${cx - R - 26}" y="${cy - 60}">F</text><text class="tx it c5" x="${cx + R + 12}" y="${cy + 72}">F</text>
    <path d="M${cx - 40} ${cy - 66} A 76 76 0 0 1 ${cx + 40} ${cy - 66}" class="st2 dash"/>${varf4(cx + 40, cy - 66, 0.6, "fl-k", 8)}</g>
  <g data-k="col"><path d="M${cx} ${cy - 22} A 22 22 0 0 0 ${cx} ${cy + 22}" style="fill:none;stroke:#d97706;stroke-width:7"/><path d="M${cx + 3} ${cy + 22} A 22 22 0 0 0 ${cx + 3} ${cy - 22}" style="fill:none;stroke:#f59e0b;stroke-width:7"/><circle class="fl-k" cx="${cx}" cy="${cy}" r="4"/></g>
  <g data-k="per"><rect x="${cx - 41}" y="${cy - 6}" width="15" height="12" style="fill:#334155"/><rect x="${cx + 27}" y="${cy - 6}" width="15" height="12" style="fill:#334155"/>
    <path d="M${cx - 41} ${cy} L${cx - 60} ${cy} L${cx - 60} 300 L${cx - 16} 300" class="st1" style="stroke-width:2"/><path d="M${cx + 42} ${cy} L${cx + 60} ${cy} L${cx + 60} 300 L${cx + 16} 300" class="st1" style="stroke-width:2"/>
    <line class="st1" x1="${cx - 16}" y1="288" x2="${cx - 16}" y2="312" style="stroke-width:6"/><line class="st1" x1="${cx + 16}" y1="280" x2="${cx + 16}" y2="320"/>
    <text class="tx sm" x="${cx - 30}" y="324" text-anchor="middle">−</text><text class="tx sm" x="${cx + 30}" y="324" text-anchor="middle">+</text></g>
</svg>`;
};


/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 8, UMT = {}, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
const UM = {
  "m": { f: 1, tr: ["1 km = 1000 m", "1 cm = 0,01 m", "1 mm = 0,001 m"] },
  "s": { f: 1, tr: ["1 min = 60 s", "1 h = 3600 s", "1 ms = 0,001 s"] },
  "kg": { f: 1, tr: ["1 t = 1000 kg", "1 g = 0,001 kg", "1 mg = 10⁻⁶ kg"] },
  "A": { f: 1, tr: ["1 mA = 0,001 A", "1 μA = 10⁻⁶ A"] },
  "K": { f: 1, tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "mol": { f: 1, tr: ["1 kmol = 1000 mol"] },
  "m/s": { tr: ["36 km/h = 10 m/s", "1 km/s = 1000 m/s"] },
  "m/s²": {},
  "N": { eq: "1 N = 1 kg·m/s²", k: 11, tr: ["1 kN = 1000 N", "1 mN = 0,001 N"] },
  "N/kg": { eq: "1 N/kg = 1 m/s²", k: 11 },
  "N/m": { tr: ["1 N/cm = 100 N/m"] },
  "Pa": { eq: "1 Pa = 1 N/m²", tr: ["1 kPa = 1000 Pa", "1 MPa = 10⁶ Pa", "1 atm ≈ 10⁵ Pa"] },
  "m²": { tr: ["1 dm² = 0,01 m²", "1 cm² = 0,0001 m²", "1 mm² = 10⁻⁶ m²"] },
  "m³": { tr: ["1 L = 1 dm³ = 0,001 m³", "1 mL = 1 cm³ = 10⁻⁶ m³"] },
  "kg/m³": { tr: ["1 g/cm³ = 1000 kg/m³"] },
  "J": { eq: "1 J = 1 N·m", tr: ["1 kJ = 1000 J", "1 MJ = 10⁶ J"] },
  "W": { eq: "1 W = 1 J/s", tr: ["1 kW = 1000 W", "1 MW = 10⁶ W"] },
  "Hz": { eq: "1 Hz = 1 s⁻¹", tr: ["1 kHz = 1000 Hz", "1 MHz = 10⁶ Hz"] },
  "°C": { tr: ["0 °C ≈ 273 K", "20 °C ≈ 293 K"] },
  "°F": { alt: 1, tr: ["32 °F = 0 °C", "212 °F = 100 °C"] },
  "kWh": { alt: 1, eq: "1 kWh = 3,6·10⁶ J", tr: ["1 kWh = 1000 W · 3600 s"] },
  "J/(kg·°C)": { tr: ["1 kJ/(kg·°C) = 1000 J/(kg·°C)"] },
  "J/(kg·K)": { tr: ["1 kJ/(kg·K) = 1000 J/(kg·K)"] },
  "J/°C": { tr: ["1 kJ/°C = 1000 J/°C"] }, "J/K": {},
  "J/kg": { tr: ["1 kJ/kg = 1000 J/kg", "1 MJ/kg = 10⁶ J/kg"] },
  "J/(mol·K)": {}, "J/m³": { eq: "1 J/m³ = 1 Pa", k: 11 },
  "kg/mol": { tr: ["1 g/mol = 0,001 kg/mol"] }, "m³/mol": { tr: ["1 L/mol = 0,001 m³/mol"] },
  "m⁻³": { tr: ["1 cm⁻³ = 10⁶ m⁻³"] }, "mol⁻¹": {}, "K⁻¹": {},
  "C": { eq: "1 C = 1 A·s", tr: ["1 μC = 10⁻⁶ C", "1 nC = 10⁻⁹ C"] },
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
