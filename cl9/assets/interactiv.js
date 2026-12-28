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
const sb = (s, i) => `${it(s)}<sub>${i}</sub>`;   // simbol cu indice descriptiv drept: F<sub>el</sub>
const Q = IX.Q = {
  F:    { s: it("F"), n: "forța", un: "newton", u: "N", d: "mărimea fizică vectorială care arată cât de intensă este acțiunea unui corp (sau a unui câmp) asupra altui corp" },
  gam:  { s: it("γ"), n: "constanta atracției universale", un: "newton-metru pătrat pe kilogram pătrat", u: "N·m²/kg²", d: "este egală numeric cu forța cu care se atrag două corpuri de câte 1 kg aflate la 1 m unul de altul: γ = 6,67·10⁻¹¹ N·m²/kg²" },
  m:    { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "măsura inerției și a proprietăților gravitaționale ale corpului" },
  m1:   { s: sb("m", "1"), n: "masa primului corp", un: "kilogram", u: "kg", d: "masa unuia dintre cele două corpuri care se atrag" },
  m2:   { s: sb("m", "2"), n: "masa celui de-al doilea corp", un: "kilogram", u: "kg", d: "masa celuilalt corp care participă la interacțiune" },
  M:    { s: it("M"), n: "masa planetei (a corpului ceresc)", un: "kilogram", u: "kg", d: "masa corpului care creează câmpul gravitațional; pentru Pământ M ≈ 6·10²⁴ kg" },
  r:    { s: it("r"), n: "distanța", un: "metru", u: "m", d: "distanța dintre centrele corpurilor (sau dintre sarcini, conductoare); pentru câmp, distanța de la sursa câmpului până la punctul ales" },
  R:    { s: it("R"), n: "raza planetei", un: "metru", u: "m", d: "raza corpului ceresc; raza Pământului R ≈ 6370 km" },
  h:    { s: it("h"), n: "înălțimea deasupra suprafeței", un: "metru", u: "m", d: "distanța de la suprafața planetei până la corp; atunci r = R + h" },
  Gam:  { s: it("Γ"), n: "intensitatea câmpului gravitațional", un: "newton pe kilogram", u: "N/kg", d: "forța cu care câmpul gravitațional acționează asupra corpului cu masa de 1 kg: Γ = F/m" },
  g:    { s: it("g"), n: "intensitatea câmpului gravitațional la suprafața Pământului", un: "newton pe kilogram", u: "N/kg", d: "la suprafața Pământului g ≈ 9,8 N/kg; în probleme se ia adesea g = 10 N/kg" },
  q:    { s: it("q"), n: "sarcina electrică", un: "coulomb", u: "C", d: "mărimea fizică ce caracterizează proprietatea corpurilor de a participa la interacțiuni electrice" },
  q1:   { s: sb("q", "1"), n: "sarcina primului corp", un: "coulomb", u: "C", d: "sarcina electrică a uneia dintre cele două sarcini punctiforme" },
  q2:   { s: sb("q", "2"), n: "sarcina celui de-al doilea corp", un: "coulomb", u: "C", d: "sarcina electrică a celeilalte sarcini punctiforme" },
  Q:    { s: it("Q"), n: "sarcina care creează câmpul", un: "coulomb", u: "C", d: "sarcina electrică punctiformă care este sursa câmpului electrostatic" },
  e:    { s: it("e"), n: "sarcina elementară", un: "coulomb", u: "C", d: "cea mai mică sarcină electrică liberă din natură, sarcina electronului în modul: e = 1,6·10⁻¹⁹ C" },
  kc:   { s: it("k"), n: "coeficientul de proporționalitate din legea lui Coulomb", un: "newton-metru pătrat pe coulomb pătrat", u: "N·m²/C²", d: "k = 9·10⁹ N·m²/C²; arată cu ce forță interacționează în vid două sarcini de câte 1 C aflate la 1 m" },
  epsr: { s: sb("ε", "r"), n: "permitivitatea relativă a mediului", un: "mărime adimensională", u: "–", d: "arată de câte ori forța de interacțiune a sarcinilor este mai mică în mediu decât în vid; pentru vid și aer εr = 1, pentru apă εr = 81" },
  eps0: { s: sb("ε", "0"), n: "permitivitatea vidului (constanta electrică)", un: "coulomb pătrat pe newton-metru pătrat", u: "C²/(N·m²)", d: "ε₀ = 8,85·10⁻¹² C²/(N·m²); k = 1/(4πε₀)" },
  E:    { s: it("E"), n: "intensitatea câmpului electric", un: "newton pe coulomb", u: "N/C", d: "forța cu care câmpul acționează asupra sarcinii de probă pozitive de 1 C: E = F/q" },
  B:    { s: it("B"), n: "inducția câmpului magnetic", un: "tesla", u: "T", d: "mărimea fizică vectorială care caracterizează câmpul magnetic într-un punct; se măsoară în tesla" },
  I:    { s: it("I"), n: "intensitatea curentului electric", un: "amper", u: "A", d: "sarcina electrică ce trece prin secțiunea conductorului într-o secundă" },
  I1:   { s: sb("I", "1"), n: "intensitatea curentului din primul conductor", un: "amper", u: "A", d: "curentul din primul conductor" },
  I2:   { s: sb("I", "2"), n: "intensitatea curentului din al doilea conductor", un: "amper", u: "A", d: "curentul din al doilea conductor" },
  l:    { s: it("l"), n: "lungimea", un: "metru", u: "m", d: "lungimea porțiunii de conductor aflate în câmpul magnetic, a solenoidului sau a firului pendulului" },
  mu0:  { s: sb("μ", "0"), n: "constanta magnetică", un: "newton pe amper pătrat", u: "N/A²", d: "μ₀ = 4π·10⁻⁷ N/A² (≈ 1,26·10⁻⁶ N/A²); caracterizează câmpul magnetic în vid" },
  Ns:   { s: it("N"), n: "numărul de spire", un: "mărime adimensională", u: "–", d: "câte spire are bobina (solenoidul)" },
  v:    { s: `<span class='mi'>𝓋</span>`, n: "viteza", un: "metru pe secundă", u: "m/s", d: "viteza particulei încărcate" },
  FL:   { s: sb("F", "L"), n: "forța lorentziană", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra unei particule încărcate aflate în mișcare: F = qvB" },
  c:    { s: it("c"), n: "viteza luminii în vid", un: "metru pe secundă", u: "m/s", d: "viteza de propagare a câmpului electromagnetic în vid: c = 3·10⁸ m/s" },
  T:    { s: it("T"), n: "perioada oscilațiilor", un: "secundă", u: "s", d: "durata unei oscilații complete a pendulului: T = t/N" },
  t:    { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "durata măsurată cu cronometrul" },
  /* Capitolul III: unde electromagnetice și fizica nucleului */
  lam:  { s: it("λ"), n: "lungimea de undă", un: "metru", u: "m", d: "distanța pe care se propagă unda într-o perioadă; distanța dintre două maxime vecine ale undei" },
  nu:   { s: it("ν"), n: "frecvența oscilațiilor", un: "hertz", u: "Hz", d: "numărul de oscilații într-o secundă: ν = 1/T; 1 MHz = 10⁶ Hz" },
  Tu:   { s: it("T"), n: "perioada oscilațiilor din undă", un: "secundă", u: "s", d: "durata unei oscilații complete a câmpului din undă: T = 1/ν" },
  ups:  { s: it("υ"), n: "viteza de propagare a undei", un: "metru pe secundă", u: "m/s", d: "viteza cu care se deplasează unda; pentru undele electromagnetice în vid υ = c = 3·10⁸ m/s" },
  nrot: { s: it("n"), n: "frecvența de rotație", un: "rotații pe secundă", u: "rot/s", d: "câte rotații complete face un corp într-o secundă" },
  Z:    { s: it("Z"), n: "numărul de ordine (numărul de sarcină)", un: "mărime adimensională", u: "–", d: "numărul de protoni din nucleu, egal cu numărul de ordine al elementului în tabelul lui Mendeleev; sarcina nucleului este Q = Ze" },
  A:    { s: it("A"), n: "numărul de masă", un: "mărime adimensională", u: "–", d: "numărul total de nucleoni (protoni și neutroni) din nucleu" },
  Nn:   { s: it("N"), n: "numărul de neutroni", un: "mărime adimensională", u: "–", d: "câți neutroni are nucleul: N = A − Z" },
  D:    { s: it("D"), n: "doza de radiație absorbită", un: "gray", u: "Gy", d: "energia radiației ionizante absorbite de 1 kg din corpul iradiat: D = E/m" },
  Eab:  { s: it("E"), n: "energia radiației absorbite", un: "joule", u: "J", d: "energia radiației ionizante pe care a primit-o corpul iradiat" },
  Ab:   { s: it("A"), n: "doza biologică efectivă", un: "sievert", u: "Sv", d: "ține cont de felul radiației: A = kD; doza anuală admisibilă este de 5 mSv" },
  kf:   { s: it("k"), n: "factorul de calitate al radiației", un: "mărime adimensională", u: "–", d: "arată cât de puternic acționează radiația asupra organismului: 1 pentru razele γ și până la 20 pentru particulele α" },
  /* Capitolul I: optica geometrică */
  alf:  { s: it("α"), n: "unghiul de incidență", un: "grad", u: "°", d: "unghiul dintre raza incidentă și perpendiculara (normala) ridicată în punctul de incidență" },
  bet:  { s: it("β"), n: "unghiul de reflexie", un: "grad", u: "°", d: "unghiul dintre raza reflectată și perpendiculara ridicată în punctul de incidență; β = α" },
  gr:   { s: it("γ"), n: "unghiul de refracție", un: "grad", u: "°", d: "unghiul dintre raza refractată și perpendiculara ridicată în punctul de incidență" },
  nn:   { s: it("n"), n: "indicele absolut de refracție", un: "mărime adimensională", u: "–", d: "arată de câte ori viteza luminii în vid este mai mare decât în mediu: n = c/v" },
  n21:  { s: sb("n", "21"), n: "indicele relativ de refracție", un: "mărime adimensională", u: "–", d: "indicele de refracție al mediului al doilea față de primul: n₂₁ = sin α / sin γ = n₂/n₁" },
  vm:   { s: `<span class='mi'>𝓋</span>`, n: "viteza luminii în mediu", un: "metru pe secundă", u: "m/s", d: "viteza cu care se propagă lumina într-un mediu transparent; este mai mică decât c" },
  a0:   { s: sb("α", "0"), n: "unghiul-limită de reflexie totală", un: "grad", u: "°", d: "unghiul de incidență pentru care unghiul de refracție devine 90°: sin α₀ = 1/n" },
  Fo:   { s: it("F"), n: "distanța focală", un: "metru", u: "m", d: "distanța de la centrul optic al lentilei (sau de la vârful oglinzii) până la focarul principal" },
  dob:  { s: it("d"), n: "distanța de la obiect la lentilă", un: "metru", u: "m", d: "distanța de la obiect până la lentilă (sau până la oglindă)" },
  fim:  { s: it("f"), n: "distanța de la lentilă la imagine", un: "metru", u: "m", d: "distanța de la lentilă (sau oglindă) până la imagine; pentru imaginea virtuală se ia cu semnul minus" },
  Dop:  { s: it("D"), n: "puterea optică", un: "dioptrie", u: "dioptrie (m⁻¹)", d: "mărimea inversă distanței focale: D = 1/F; pentru lentila divergentă D < 0" },
  bmr:  { s: it("β"), n: "mărirea liniară", un: "mărime adimensională", u: "–", d: "arată de câte ori imaginea este mai mare decât obiectul: β = H/h = f/d" },
  hob:  { s: it("h"), n: "înălțimea obiectului", un: "metru", u: "m", d: "dimensiunea liniară a obiectului, perpendiculară pe axa optică principală" },
  Him:  { s: it("H"), n: "înălțimea imaginii", un: "metru", u: "m", d: "dimensiunea liniară a imaginii, perpendiculară pe axa optică principală" },
  Rc:   { s: it("R"), n: "raza de curbură a oglinzii", un: "metru", u: "m", d: "raza sferei din care face parte oglinda; pentru oglinda sferică F = R/2" },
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

/* ===== Desenele capitolului II „Interacțiuni prin câmpuri” (clasa a IX-a) ===== */
/* săgeată de forță: vârf colorat; fiecare desen are marcajele lui, cu id unic */
const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${c}"/></marker>`;
const def = (p) => `<defs>${mk(p + "r", "mk5")}${mk(p + "b", "mk4")}${mk(p + "k", "fl-k")}</defs>`;
const fv = (p, c, x1, y1, x2, y2) => `<line class="${c === "b" ? "st4" : c === "k" ? "st1" : "st5"} fv" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${p}${c})"/>`;
/* linie de câmp subțire cu săgeată */
const lc = (p, x1, y1, x2, y2) => `<line class="st4" style="stroke-width:2" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${p}b)"/>`;
/* simbol cu indice, în desen */
const si = (a, b, cls = "c5") => `<tspan class="${cls}">${a}</tspan><tspan class="${cls}" dy="6" font-size="15">${b}</tspan><tspan dy="-6"> </tspan>`;
/* sarcină: roșie cu „+”, albastră cu „−” */
const sq = (x, y, s, r = 18) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s > 0 ? "#d9473a" : "#2f6fd6"}"/><text class="tx" x="${x}" y="${y + 7}" text-anchor="middle" style="fill:#fff;font-size:22px;font-weight:900">${s > 0 ? "+" : "−"}</text>`;
const planeta = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f86d6"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.2}" rx="${r * 0.32}" ry="${r * 0.2}" fill="#4fb36a" opacity=".85"/><ellipse cx="${x + r * 0.35}" cy="${y + r * 0.25}" rx="${r * 0.22}" ry="${r * 0.28}" fill="#4fb36a" opacity=".85"/>`;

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
/* ===== Tema 2.1 ===== */
F["foto-mar"] = () => peste("f9m", `<g data-k="g">${sg("f9m", "M450 412 V 560", "c5")}<circle cx="450" cy="412" r="8" fill="#fff"/>${etI(476, 556, "G", "start")}</g><g data-k="mar"><circle class="inel" cx="450" cy="412" r="94"/></g>
  <g data-k="luna"><circle class="inel" cx="1110" cy="102" r="56"/>${sg("f9m", "M1106 152 L 1090 236", "")}${etI(1060, 214, "F", "end")}</g>`);
/* Pământul și Luna: forțe egale în modul, de-a lungul dreptei care unește centrele */
F.newton = () => { const x1 = 300, x2 = 1050, y = 330, j = (t) => jos8(t), f = (n) => `<tspan style="font:italic 700 40px 'Times New Roman',serif">F</tspan>${j(n)}`; return peste("f9n", `
  <path d="M${x1} ${y} H ${x2}" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-dasharray="5 11"/>
  <g data-k="c1">${IMG("s-pamant", x1 - 168, y - 168, 336, 336)}<circle class="inel" cx="${x1}" cy="${y}" r="182"/></g><g data-k="c2">${IMG("s-luna", x2 - 78, y - 78, 156, 156)}<circle class="inel" cx="${x2}" cy="${y}" r="92"/></g>
  <g data-k="f">${sg("f9n", `M${x1} ${y} H ${x1 + 255}`, "c5")}${sg("f9n", `M${x2} ${y} H ${x2 - 255}`, "c5")}<circle cx="${x1}" cy="${y}" r="8" fill="#fff"/><circle cx="${x2}" cy="${y}" r="8" fill="#fff"/>${et(x1 + 225, y - 28, f("12"))}${et(x2 - 225, y - 28, f("21"))}</g>
  ${et(x1 - 66, y - 50, `<tspan style="font:italic 700 40px 'Times New Roman',serif">m</tspan>${j("1")}`)}${et(x2, y - 100, `<tspan style="font:italic 700 40px 'Times New Roman',serif">m</tspan>${j("2")}`)}
  <g data-k="r"><path d="M${x1} ${y + 176} V 588 M${x2} ${y + 86} V 588" stroke="#fff" stroke-width="3" stroke-dasharray="8 8" opacity=".8"/>${sg("f9n", `M${x1 + 3} 574 H ${x2 - 3}`, "", "2")}${etI((x1 + x2) / 2, 556, "r")}</g>`); };
/* Balanța de torsiune: fotografia și, în colț, vederea de sus, unde se văd forțele și răsucirea (mult mărită) */
F.cavendish = () => { const X = 1117, Y = 208, a = 9 * Math.PI / 180, L = 128, c = L * Math.cos(a), s = L * Math.sin(a), b = (x, y, r, o = 1) => IMG("s-plumb", x - r, y - r, 2 * r, 2 * r, `opacity="${o}"`); return peste("f9c", `${feri(900, 16, 430, 384)}
  <g data-k="fir"><path class="inel" d="M671 122 V 430" style="stroke:#ffb020;stroke-width:8"/></g><g data-k="tija"><circle class="inel" cx="436" cy="516" r="34" style="stroke:#38d3ff"/><circle class="inel" cx="934" cy="516" r="36" style="stroke:#38d3ff"/></g>
  <g data-k="mari"><circle class="inel" cx="318" cy="512" r="98"/><circle class="inel" cx="1004" cy="505" r="82"/></g><g data-k="oglinda"><rect class="inel" x="642" y="420" width="60" height="66" rx="8" style="stroke:#ffb020"/></g>
  <rect x="900" y="16" width="430" height="384" rx="18" fill="rgba(10,20,45,.9)"/><text x="${X}" y="50" text-anchor="middle" fill="#cfe0ff" style="font:700 25px Inter,system-ui,sans-serif">${LB("văzut de sus", "вид сверху", "seen from above")}</text>
  <path d="M${X - L} ${Y} H ${X + L}" stroke="#cfd8e3" stroke-width="3" stroke-dasharray="8 7" opacity=".55"/>${b(X - L, Y, 17, .3)}${b(X + L, Y, 17, .3)}
  <g data-k="mari">${b(X - L - 8, Y + 86, 42)}${b(X + L + 8, Y - 86, 42)}<circle class="inel" cx="${X - L - 8}" cy="${Y + 86}" r="48"/><circle class="inel" cx="${X + L + 8}" cy="${Y - 86}" r="48"/></g>
  <g data-k="tija"><path d="M${X - c} ${Y + s} L ${X + c} ${Y - s}" stroke="#e2b77c" stroke-width="8" stroke-linecap="round"/>${b(X - c, Y + s, 17)}${b(X + c, Y - s, 17)}</g>
  <g data-k="f">${sg("f9c", `M${X - c} ${Y + s - 4} v 48`, "c5")}${sg("f9c", `M${X + c} ${Y - s + 4} v -48`, "c5")}${etI(X - c + 40, Y + s + 44, "F")}${etI(X + c - 40, Y - s - 22, "F")}</g>
  <g data-k="oglinda"><path d="M${X} 384 V ${Y + 8}" stroke="#ff5a4d" stroke-width="4"/><path d="M${X} ${Y + 6} L ${(X + 172 * Math.tan(2 * a)).toFixed(1)} ${Y + 178}" stroke="#ff5a4d" stroke-width="4" marker-end="url(#f9c)"/><rect x="${X - 24}" y="${Y - 4}" width="48" height="9" rx="2" fill="#dff1ff" stroke="#6fa8d6" stroke-width="2" transform="rotate(-9 ${X} ${Y})"/></g><circle cx="${X}" cy="${Y}" r="5" fill="#ffb020"/>`); };
F["foto-maree"] = () => peste("f9t", `<g data-k="flux"><path class="inel" d="M112 402 L 196 520 L 312 690" style="stroke:#38d3ff;stroke-width:8"/></g>${et(336, 60, LB("flux", "прилив", "high tide"))}${et(1008, 60, LB("reflux", "отлив", "low tide"))}
  <g data-k="reflux"><path class="inel" d="M866 330 L 1080 440 L 1340 590" style="stroke:#ffb020;stroke-width:8"/></g><g data-k="dif">${sg("f9t", "M1216 330 V 500", "c5", "2")}</g>`);
/* ===== Tema 2.2 ===== */
F.sistemSolar = () => { const n = [["Mercur", "Меркурий", "Mercury", 258, 340], ["Venus", "Венера", "Venus", 342, 444], ["Pământul", "Земля", "Earth", 442, 318], ["Marte", "Марс", "Mars", 552, 444], ["Jupiter", "Юпитер", "Jupiter", 698, 282], ["Saturn", "Сатурн", "Saturn", 908, 476], ["Uranus", "Уран", "Uranus", 1090, 322], ["Neptun", "Нептун", "Neptune", 1222, 456]];
  let ast = ""; for (let i = 0; i < 300; i++) { const u = -1.6 + 3.2 * ((i * .618) % 1), k = 1 + (((i * 37) % 23) / 23 - .5) * .09, x = 78 + 548 * k * Math.cos(u), y = 392 + 190 * k * Math.sin(u); ast += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 5 ? 1.7 : 2.8}" opacity="${Math.min(1, (1.65 - Math.abs(u)) * 1.6).toFixed(2)}"/>`; }
  const ac = (x1, x2, t, c) => `<path d="M${x1} 634 V 652 H ${x2} V 634" fill="none" stroke="${c}" stroke-width="5"/><text class="et" x="${(x1 + x2) / 2}" y="694" text-anchor="middle">${t}</text>`;
  return peste("fss", `<g data-k="ast"><g fill="#cbb79a">${ast}</g><path class="inel" d="M${(78 + 548 * Math.cos(1.25)).toFixed(0)} ${(392 - 190 * Math.sin(1.25)).toFixed(0)} A 548 190 0 0 1 ${(78 + 548 * Math.cos(1.25)).toFixed(0)} ${(392 + 190 * Math.sin(1.25)).toFixed(0)}" style="stroke:#ffb020;opacity:.0"/></g><g data-k="soare"><circle class="inel" cx="0" cy="375" r="205"/></g>
  <g data-k="tel"><rect class="inel" x="226" y="288" width="366" height="172" rx="26" style="stroke:#38d3ff"/></g><g data-k="gig"><rect class="inel" x="606" y="244" width="684" height="250" rx="30" style="stroke:#ffb020"/></g>
  ${et(96, 160, LB("Soarele", "Солнце", "Sun"))}${n.map(([a, b, c, x, y]) => et(x, y, LB(a, b, c))).join("")}${ac(226, 592, LB("planetele telurice", "земная группа", "terrestrial planets"), "#38d3ff")}${ac(640, 1290, LB("planetele gigante", "планеты-гиганты", "giant planets"), "#ffb020")}`).replace('class="peste"', 'class="peste mic-et"'); };
/* Petele solare; Pământul este desenat la aceeași scară: raza Soarelui are 342 px, deci a Pământului 342 : 109 ≈ 3 px */
F["foto-pete"] = () => peste("fsp", `<g data-k="grup"><ellipse class="inel" cx="676" cy="302" rx="98" ry="52" style="stroke:#1d5fd0"/></g><g data-k="pata"><circle class="inel" cx="733" cy="485" r="32" style="stroke:#1d5fd0"/></g>
  <g data-k="pam"><circle cx="800" cy="485" r="3.1" fill="#1d4fd0"/><path d="M1040 486 H 818" stroke="#0d1a33" stroke-width="4" marker-end="url(#fsp)"/><circle class="inel" cx="800" cy="485" r="16" style="stroke:#1d5fd0"/>${et(1052, 480, LB("Pământul,", "Земля", "the Earth,"), "start")}${et(1052, 516, LB("la aceeași scară", "тот же масштаб", "same scale"), "start")}</g>`).replace('class="peste"', 'class="peste mic-et"');
F["foto-cometa"] = () => peste("fkm", `<g data-k="cap"><circle class="inel" cx="414" cy="493" r="34"/></g><g data-k="gaz"><path class="inel" d="M436 442 L 716 40" style="stroke:#7cc4ff;stroke-width:8"/></g><g data-k="praf"><path class="inel" d="M436 478 Q 600 330 850 226" style="stroke:#ffe2ad;stroke-width:8"/></g>
  <g data-k="soare">${sg("fkm", "M386 534 L 306 650", "c5")}${et(290, 628, LB("spre Soare", "к Солнцу", "to the Sun"), "end")}</g>`);
F["foto-crater"] = () => peste("fcr", `<g data-k="d">${sg("fcr", "M160 330 L 1238 384", "c5", "2")}${et(700, 332, LB("1200 m", "1200 м", "1200 m"))}</g><g data-k="mar"><path class="inel" d="M152 300 C 190 190 420 140 700 134 C 960 140 1230 250 1246 362 C 1230 440 1000 500 860 560 C 700 640 480 590 372 560 C 220 500 150 400 152 300 Z"/></g><g data-k="cl"><ellipse class="inel" cx="545" cy="136" rx="104" ry="26" style="stroke:#38d3ff"/></g><g data-k="fund"><ellipse class="inel" cx="672" cy="420" rx="170" ry="70" style="stroke:#38d3ff"/></g>`);
F["foto-asteroid"] = () => peste("fat", `<g data-k="fo"><path class="inel" d="M338 440 C 350 360 400 280 470 232 C 560 200 640 150 762 104 C 860 104 930 120 960 150 C 1010 210 1040 280 1036 330 C 1020 420 1000 480 930 530 C 850 590 760 640 720 654 C 640 650 560 676 522 668 C 460 640 420 600 400 580 C 360 520 340 480 338 440 Z"/></g><g data-k="cr"><circle class="inel" cx="568" cy="408" r="66" style="stroke:#ffb020"/><circle class="inel" cx="886" cy="176" r="62" style="stroke:#ffb020"/><circle class="inel" cx="436" cy="508" r="52" style="stroke:#ffb020"/></g><g data-k="alti">${[[74, 278], [1160, 615], [1238, 372], [247, 547]].map(([x, y]) => `<circle class="inel" cx="${x}" cy="${y}" r="20"/>`).join("")}</g><g data-k="lum">${sg("fat", "M80 120 L 300 214", "c5")}${et(96, 96, LB("lumina Soarelui", "свет Солнца", "sunlight"), "start")}</g>`);

/* 2.3 Câmpul gravitațional al unei planete */
/* ===== Tema 2.3 ===== */
F.campGrav = () => { const X = 400, Y = 378, R = 150, S = 985, f = (v) => v.toFixed(1); let l = "";
  for (let i = 0; i < 16; i++) { const a = (i + .5) * Math.PI / 8, c = Math.cos(a), s = Math.sin(a); l += `<path class="sg" d="M${f(X + 312 * c)} ${f(Y + 312 * s)} L ${f(X + 166 * c)} ${f(Y + 166 * s)}" marker-end="url(#fcg)" style="stroke-width:4.5"/>`; }
  return peste("fcg", `<g data-k="linii">${l}</g><g data-k="pl">${IMG("s-pamant", X - R - 4, Y - R - 4, 2 * R + 8, 2 * R + 8)}<circle class="inel" cx="${X}" cy="${Y}" r="${R + 8}"/></g>
  <path d="M${X} ${Y} H ${S}" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-dasharray="5 11"/>
  <g data-k="R">${sg("fcg", `M${X} ${Y} L ${f(X - 104)} ${f(Y + 104)}`, "c6")}${etI(X - 28, Y + 78, "R")}</g><circle cx="${X}" cy="${Y}" r="7" fill="#fff"/>
  <g data-k="h"><path d="M${X} ${Y - 4} V 34 M${S} ${Y - 70} V 34 M${X + R} ${Y + 8} V 712 M${S} ${Y + 70} V 712" stroke="#fff" stroke-width="2.6" stroke-dasharray="8 9" opacity=".7"/>${sg("fcg", `M${X + 3} 46 H ${S - 3}`, "cR", "2")}${etI((X + S) / 2, 92, "r = R + h")}${sg("fcg", `M${X + R + 3} 700 H ${S - 3}`, "cR", "2")}${etI((X + R + S) / 2, 684, "h")}</g>
  <g data-k="corp">${IMG("s-satelit", S - 128, Y - 47, 256, 94)}<ellipse class="inel" cx="${S}" cy="${Y}" rx="142" ry="66"/></g>${etI(S + 20, Y + 92, "m")}
  <g data-k="vec">${sg("fcg", `M${S - 12} ${Y} H ${S - 210}`, "c5")}<circle cx="${S - 12}" cy="${Y}" r="7" fill="#fff"/>${etI(S - 196, Y - 26, "F")}</g>`); };
F["foto-satelit"] = () => peste("f3s", `<g data-k="sat"><ellipse class="inel" cx="950" cy="240" rx="318" ry="130" transform="rotate(16 950 240)"/></g><g data-k="f">${sg("f3s", "M908 240 L 866 402", "c5")}<circle cx="908" cy="240" r="8" fill="#fff"/>${etI(892, 408, "F", "start")}</g><g data-k="orb">${sg("f3s", "M1196 176 Q 1282 214 1330 280", "")}</g>`);
F["foto-astronaut"] = () => peste("f3a", `<g data-k="g">${sg("f3a", "M662 330 V 470", "c5")}<circle cx="662" cy="330" r="8" fill="#fff"/>${etI(690, 470, "G", "start")}</g><g data-k="om"><path class="inel" d="M540 80 H 870 V 600 H 530 Z" style="stroke-linejoin:round"/></g><g data-k="salt">${sg("f3a", "M900 596 V 420", "cR")}</g><g data-k="pam"><circle class="inel" cx="344" cy="126" r="68"/></g>`);
F["foto-ciocan"] = () => peste("f3c", `<g data-k="c">${sg("f3c", "M560 440 V 642", "c5")}<circle cx="560" cy="440" r="8" fill="#fff"/>${etI(586, 640, "F", "start")}</g><g data-k="p">${sg("f3c", "M786 370 V 414", "c5")}<circle cx="786" cy="370" r="7" fill="#0d1a33"/>${etI(810, 428, "F", "start")}</g>
  <g data-k="c"><path class="inel" d="M440 412 L 590 100 L 650 112 L 600 440 L 640 500 L 610 540 L 500 512 Z" style="stroke-linejoin:round"/></g><g data-k="p"><ellipse class="inel" cx="790" cy="340" rx="78" ry="180"/></g>`);
F["foto-geolog"] = () => peste("f3g", `<g data-k="grav"><rect class="inel" x="722" y="306" width="140" height="150" rx="14"/></g><g data-k="zac"><ellipse cx="800" cy="690" rx="240" ry="58" fill="rgba(255,176,32,.28)" stroke="#ffb020" stroke-width="4" stroke-dasharray="12 9"/>${et(1060, 700, LB("rocă densă", "плотная порода", "dense rock"), "start")}</g><g data-k="gam">${sg("f3g", "M950 440 V 620", "c5")}${etI(976, 600, "Γ", "start")}</g>`).replace('class="peste"', 'class="peste mic-et"');

/* 2.4 Interacțiunea sarcinilor electrice */
/* ===== Tema 2.4 ===== */
/* Sfere mici electrizate, suspendate de fire izolatoare: cele de același semn se depărtează, cele de semne opuse se apropie */
F.sarcini = () => { const L = 330, y0 = 92, r = 44, sf = (px, dx, s, fx) => { const x = px + dx, y = y0 + Math.sqrt(L * L - dx * dx), Y = y.toFixed(1); return `<path d="M${px} ${y0} L ${x} ${Y}" stroke="#4a4f58" stroke-width="3"/>${IMG(s > 0 ? "s-sfera-r" : "s-sfera-a", x - r, y - r, 2 * r, 2 * r)}${sg("fsa", `M${x + (fx > 0 ? r : -r)} ${Y} h ${fx}`, "c5")}<text x="${x}" y="${(y + 15).toFixed(1)}" text-anchor="middle" fill="#fff" style="font:900 44px Inter,system-ui,sans-serif">${s > 0 ? "+" : "−"}</text>`; };
  const y1 = y0 + Math.sqrt(L * L - 90 * 90), n = (x, t) => `<circle cx="${x}" cy="${y0}" r="6" fill="#2b2f36"/>`;
  return peste("fsa", `<defs><linearGradient id="fsab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a929c"/><stop offset=".4" stop-color="#f4f6f8"/><stop offset="1" stop-color="#6b727c"/></linearGradient></defs><rect x="60" y="72" width="1224" height="18" rx="8" fill="url(#fsab)"/>
  <g data-k="resp">${sf(215, -90, 1, -66)}${sf(215, 90, 1, 66)}${sf(635, -90, -1, -66)}${sf(635, 90, -1, 66)}${n(215)}${n(635)}${et(215, 560, LB("se resping", "отталкиваются", "repel"))}${et(635, 560, LB("se resping", "отталкиваются", "repel"))}<rect class="inel" x="6" y="${y1 - 86}" width="844" height="160" rx="26"/></g>
  <g data-k="atr">${sf(920, 62, 1, 48)}${sf(1250, -62, -1, -48)}${n(920)}${n(1250)}${et(1085, 560, LB("se atrag", "притягиваются", "attract"))}<rect class="inel" x="926" y="${y1 - 80}" width="318" height="160" rx="26"/></g>
  ${[[48, y1 - 26], [382, y1 - 26], [468, y1 - 26], [802, y1 - 26], [1050, y1 - 22], [1120, y1 - 22]].map(([x, y]) => etI(x, y.toFixed(0), "F")).join("")}`); };
F["foto-pieptene"] = () => peste("fpt", `<g data-k="pi"><path class="inel" d="M272 206 Q 640 160 996 204 L 1008 334 L 300 362 Z" style="stroke-linejoin:round"/></g><g data-k="ha"><ellipse class="inel" cx="668" cy="606" rx="270" ry="92" style="stroke:#ffb020"/></g><g data-k="f">${sg("fpt", "M678 500 L 678 404", "c5")}${sg("fpt", "M838 482 L 838 392", "c5")}${etI(706, 430, "F", "start")}</g>
  ${[340, 470, 600, 730, 860, 970].map((x) => `<text x="${x}" y="222" text-anchor="middle" fill="#8fd3ff" style="font:900 34px Inter,system-ui,sans-serif">−</text>`).join("")}`);
F["foto-baloane"] = () => peste("fbl", `<path d="M672 44 V 560" stroke="#0d1a33" stroke-width="3" stroke-dasharray="11 10" opacity=".65"/><g data-k="sar">${[[372, 540], [430, 600], [352, 632], [908, 540], [974, 612], [918, 648]].map(([x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" style="font:900 44px Inter,system-ui,sans-serif">−</text>`).join("")}<ellipse class="inel" cx="390" cy="586" rx="116" ry="122"/><ellipse class="inel" cx="947" cy="588" rx="116" ry="122"/></g>
  <g data-k="f">${sg("fbl", "M392 586 H 190", "c5")}${sg("fbl", "M946 586 H 1148", "c5")}${etI(206, 560, "F")}${etI(1132, 560, "F")}</g><g data-k="fir"><path class="inel" d="M672 44 L 456 466 M672 44 L 876 466" style="stroke-width:8"/></g>`);
F["foto-coulomb"] = () => peste("fcb", `<g data-k="fir"><path class="inel" d="M672 138 V 540" style="stroke:#d2500f;stroke-width:7"/></g><g data-k="ac"><path class="inel" d="M596 520 L 740 540 L 742 574 L 712 576 L 598 560 Z" style="stroke:#1d5fd0;stroke-linejoin:round"/></g><g data-k="fix"><circle class="inel" cx="754" cy="555" r="22" style="stroke:#1d5fd0"/><path class="inel" d="M754 352 V 540" style="stroke:#1d5fd0"/></g><g data-k="sc"><ellipse class="inel" cx="672" cy="472" rx="134" ry="22" style="stroke:#d2500f"/></g><g data-k="but"><rect class="inel" x="630" y="42" width="92" height="98" rx="14" style="stroke:#d2500f"/></g>`);
F["foto-par"] = () => peste("fpr", `<g data-k="bal">${[[640, 110], [720, 90], [690, 160], [610, 160], [766, 150]].map(([x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#1d3fa8" style="font:900 42px Inter,system-ui,sans-serif">−</text>`).join("")}<ellipse class="inel" cx="688" cy="146" rx="134" ry="116"/></g><g data-k="par">${[[606, 420], [676, 390], [744, 420], [640, 480], [712, 480]].map(([x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" stroke="#7a1f12" stroke-width="5" paint-order="stroke" style="font:900 40px Inter,system-ui,sans-serif">+</text>`).join("")}<path class="inel" d="M540 480 Q 560 316 676 312 Q 800 316 806 480" style="stroke-width:7"/></g><g data-k="f">${sg("fpr", "M520 330 V 236", "c5")}${etI(490, 300, "F")}</g>`);

/* 2.5 Spectrele liniilor de câmp electric (pe pași) */
/* ===== Tema 2.5 ===== */
/* Liniile de câmp calculate: Z = [[x, y, semn], …]; de la fiecare sarcină pornesc n linii; întoarce trasee orientate de la „+” la „−” */
const liniiE = (Z, n, W, H, r0) => { const T = [], E = (x, y) => { let a = 0, b = 0; for (const [zx, zy, s] of Z) { const dx = x - zx, dy = y - zy, d = Math.hypot(dx, dy) || 1; a += s * dx / d ** 3; b += s * dy / d ** 3; } const m = Math.hypot(a, b) || 1; return [a / m, b / m]; };
  Z.forEach(([zx, zy, s]) => { for (let i = 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n; let x = zx + r0 * Math.cos(a), y = zy + r0 * Math.sin(a), sfarsit = 0; const L = [[x, y]];
    for (let k = 0; k < 600; k++) { const [u, v] = E(x + s * 2 * E(x, y)[0], y + s * 2 * E(x, y)[1]); x += s * 4 * u; y += s * 4 * v; L.push([x, y]); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) break; if (Z.some((z) => z[2] !== s && Math.hypot(x - z[0], y - z[1]) < r0)) { sfarsit = 1; break; } }
    if (s < 0 && sfarsit) continue;                      // aceeași linie a fost deja trasată de la sarcina pozitivă
    T.push(s > 0 ? L : L.reverse()); } }); return T; };
const traseuE = (L) => "M" + L.filter((_, i) => i % 3 === 0 || i === L.length - 1).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ");
const varfE = (L, f, c = "#5ad1ef") => { const i = Math.max(2, Math.min(L.length - 3, Math.round(L.length * f))), [a, b] = L[i - 2], [x, y] = L[i + 2], u = Math.atan2(y - b, x - a) * 180 / Math.PI; return `<path d="M15 0 L -10 -10 L -4 0 L -10 10 Z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${u.toFixed(1)})"/>`; };
F.campE = () => { const sf = (x, y, s, r = 46) => `${IMG(s > 0 ? "s-sfera-r" : "s-sfera-a", x - r, y - r, 2 * r, 2 * r)}<text x="${x}" y="${y + 18}" text-anchor="middle" fill="#fff" style="font:900 54px Inter,system-ui,sans-serif">${s > 0 ? "+" : "−"}</text>`, X = 672, Y = 350,
  sp = (k, Z, n, t) => { const T = liniiE(Z, n, 1344, 756, 44); return `<g data-k="${k}"><path d="${T.map(traseuE).join(" ")}" fill="none" stroke="#5ad1ef" stroke-width="3.6" opacity=".85"/>${T.map((L) => { const plecare = Z.some((z) => z[2] > 0 && Math.hypot(L[0][0] - z[0], L[0][1] - z[1]) < 60), sosire = Z.some((z) => z[2] < 0 && Math.hypot(L[L.length - 1][0] - z[0], L[L.length - 1][1] - z[1]) < 60); const N = L.length; return varfE(L, plecare && sosire ? .5 : plecare ? Math.min(.5, 34 / N) : Math.max(.5, 1 - 34 / N)); }).join("")}${Z.map(([x, y, s]) => sf(x, y, s)).join("")}<rect x="372" y="676" width="600" height="58" rx="16" fill="rgba(8,16,38,.82)"/>${et(672, 717, t)}</g>`; };
  let pl = ""; for (let i = 0; i < 11; i++) { const x = 322 + i * 70; pl += `<path d="M${x} 216 V 524" stroke="#5ad1ef" stroke-width="3.6"/>${`<path d="M15 0 L -10 -10 L -4 0 L -10 10 Z" fill="#5ad1ef" transform="translate(${x} 372) rotate(90)"/>`}`; }
  const placa = (y, c1, c2, s) => `<rect x="272" y="${y}" width="800" height="30" rx="5" fill="url(#${c1})"/>${Array.from({ length: 11 }, (_, i) => `<text x="${322 + i * 70}" y="${y + 25}" text-anchor="middle" fill="${c2}" style="font:900 30px Inter,system-ui,sans-serif">${s}</text>`).join("")}`, gr = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".4" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Liniile câmpului electric: ale unei sarcini pozitive, ale unei sarcini negative, ale unei perechi de sarcini opuse și dintre două plăci încărcate"><defs><radialGradient id="fceb" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1b2f5c"/><stop offset="1" stop-color="#070d1f"/></radialGradient>${gr("fcep", "#ff9b8f", "#d8372a", "#8c1d14")}${gr("fcen", "#9cc6ff", "#2460c4", "#123a80")}<clipPath id="fcec"><rect width="1344" height="756" rx="18"/></clipPath></defs><rect width="1344" height="756" rx="18" fill="url(#fceb)"/><g clip-path="url(#fcec)">
  ${sp("p", [[X, Y, 1]], 16, LB("sarcină pozitivă", "положительный заряд", "positive charge"))}${sp("n", [[X, Y, -1]], 16, LB("sarcină negativă", "отрицательный заряд", "negative charge"))}${sp("d", [[452, Y, 1], [892, Y, -1]], 16, LB("sarcini de semne opuse", "заряды разных знаков", "charges of opposite signs"))}
  <g data-k="pl">${pl}${placa(186, "fcep", "#fff", "+")}${placa(526, "fcen", "#fff", "−")}<rect x="372" y="676" width="600" height="58" rx="16" fill="rgba(8,16,38,.82)"/>${et(672, 717, LB("câmp uniform", "однородное поле", "uniform field"))}</g></g></svg>`; };
F["foto-graaff"] = () => peste("fgf", `<g data-k="sf">${[[620, 300], [672, 330], [724, 300], [640, 250], [706, 250]].map(([x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" stroke="#7a1f12" stroke-width="6" paint-order="stroke" style="font:900 42px Inter,system-ui,sans-serif">+</text>`).join("")}<circle class="inel" cx="673" cy="283" r="112"/></g><g data-k="fa"><path class="inel" d="M446 250 Q 470 50 672 28 Q 880 50 898 262" style="stroke:#1d5fd0;stroke-width:8"/></g><g data-k="cur"><rect class="inel" x="628" y="384" width="90" height="270" rx="14" style="stroke:#d2500f"/></g><g data-k="mic"><circle class="inel" cx="920" cy="536" r="26" style="stroke:#1d5fd0"/></g>`);
F["foto-ulei"] = () => { const A = [523, 380], B = [822, 380], c = (h) => `M${A[0] + 34} ${A[1] + Math.sign(h) * 14} Q 672 ${380 + h} ${B[0] - 40} ${B[1] + Math.sign(h) * 16}`; return peste("ful", `<g data-k="lin">${[-190, -70, 70, 190].map((h) => sg("ful", c(h), "")).join("")}</g><g data-k="el">${[[A, "+", "#d8372a"], [B, "−", "#2460c4"]].map(([[x, y], s, f]) => `<circle cx="${x}" cy="${y}" r="27" fill="${f}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y + 15}" text-anchor="middle" fill="#fff" style="font:900 44px Inter,system-ui,sans-serif">${s}</text>`).join("")}</g><g data-k="gr"><ellipse class="inel" cx="672" cy="380" rx="336" ry="332" style="stroke:#ffb020"/></g>`); };
F["foto-placi"] = () => { let g = ""; for (let i = 0; i < 9; i++) if (i !== 3) g += sg("fpc", `M${300 + i * 93} 334 V 494`, ""); const q = (y, s, f) => Array.from({ length: 9 }, (_, i) => `<text x="${254 + i * 104}" y="${y}" text-anchor="middle" fill="${f}" stroke="#fff" stroke-width="5" paint-order="stroke" style="font:900 34px Inter,system-ui,sans-serif">${s}</text>`).join("");
  return peste("fpc", `<g data-k="lin">${g}</g><g data-k="pl">${q(302, "+", "#c22a1e")}${q(548, "−", "#1f55b5")}<path class="inel" d="M208 290 H 1136 V 328 H 208 Z M212 500 H 1132 V 526 H 212 Z"/></g><g data-k="q"><circle cx="582" cy="380" r="17" fill="#ffd166" stroke="#0d1a33" stroke-width="4"/><text x="582" y="390" text-anchor="middle" fill="#0d1a33" style="font:900 28px Inter,system-ui,sans-serif">+</text>${sg("fpc", "M582 400 V 480", "c5")}${etI(622, 456, "F")}</g>${etI(1088, 430, "E")}`); };
F["foto-fulger"] = () => peste("ffg", `<g data-k="nor"><path class="inel" d="M60 210 Q 300 90 520 130 Q 900 170 1250 270" style="stroke:#8fd3ff;stroke-width:7"/>${[[220, 150], [360, 116], [640, 116], [800, 160], [960, 200]].map(([x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#8fd3ff" style="font:900 56px Inter,system-ui,sans-serif">−</text>`).join("")}</g><g data-k="sol">${[180, 330, 620, 780, 1080].map((x) => `<text x="${x}" y="640" text-anchor="middle" fill="#ff9b8f" style="font:900 48px Inter,system-ui,sans-serif">+</text>`).join("")}</g><g data-k="ful"><path class="inel" d="M492 156 L 436 280 L 468 390 L 492 470 L 474 582" style="stroke-width:8"/></g><g data-k="par"><circle class="inel" cx="979" cy="536" r="56" style="stroke:#ffb020"/></g>`);
F["foto-plasma"] = () => peste("fpm", `<g data-k="el"><circle class="inel" cx="803" cy="395" r="90"/></g><g data-k="fir"><path class="inel" d="M728 318 Q 640 220 540 200 M806 306 Q 800 180 820 60 M880 440 Q 990 470 1080 470" style="stroke-width:7"/></g><g data-k="deg"><circle class="inel" cx="1110" cy="294" r="54" style="stroke:#ffb020"/></g>`);

/* 2.6 Câmpul magnetic al conductorului rectiliniu și regula burghiului */
/* ===== Tema 2.6 ===== */
const arcE = (cx, cy, rx, ry, a0, a1) => { const L = [], n = 120; for (let i = 0; i <= n; i++) { const u = (a0 + (a1 - a0) * i / n) * Math.PI / 180; L.push([cx + rx * Math.cos(u), cy + ry * Math.sin(u)]); } return L; };
const drum = (L) => "M" + L.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ");
const linF = (L, c, w = 5) => `<path d="${drum(L)}" fill="none" stroke="rgba(5,14,40,.55)" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${drum(L)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const varfF = (L, f, c, k = 1.5) => varfE(L, f, c).replace(' transform="', ' stroke="rgba(5,14,40,.6)" stroke-width="2.5" transform="').replace(/\) rotate\(([^)]*)\)/, `) rotate($1) scale(${k})`);
/* curentul urcă; privite de sus, liniile au sens invers acelor de ceasornic */
F["foto-fir"] = () => { const e = [[113, 61], [178, 97], [246, 135]].map(([a, b]) => arcE(672, 357, a, b, -90 - 700 / a, -450 + 700 / a)); return peste("ffr", `<g data-k="lin">${e.map((L) => linF(L, "#1d8fe0")).join("")}${e.map((L) => varfF(L, .5, "#1d8fe0")).join("")}</g><g data-k="fir">${sg("ffr", "M726 300 V 60", "c5")}${etI(758, 92, "I")}</g><g data-k="reg">${(() => { const L = arcE(672, 184, 86, 26, -112, -428); return linF(L, "#d2300f", 6) + varfF(L, .6, "#d2300f", 1.7); })()}</g><g data-k="gr"><ellipse class="inel" cx="672" cy="357" rx="286" ry="158" style="stroke:#ffb020"/></g>`); };
F["foto-oersted"] = () => peste("fos", `<g data-k="cur">${sg("fos", "M930 350 H 1130", "c5")}${etI(1020, 332, "I")}</g><g data-k="ini"><path d="M508 457 H 836" stroke="#0d1a33" stroke-width="5" stroke-dasharray="16 11" fill="none"/></g><g data-k="ac">${[["N", 738, 366, "#d8372a"], ["S", 596, 572, "#2460c4"]].map(([t, x, y, c]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="7" paint-order="stroke" style="font:900 44px Inter,system-ui,sans-serif">${t}</text>`).join("")}<path class="inel" d="M698 350 L 634 594" style="stroke:#ffb020;stroke-width:9"/></g><g data-k="sur"><path class="inel" d="M150 20 H 640 V 280 H 150 Z M820 40 H 1215 V 320 H 820 Z"/></g>`);
F["foto-bobina"] = () => { const c = (s) => { const L = []; for (let i = 0; i <= 80; i++) { const t = i / 80, u = 1 - t, Y = s < 0 ? [322, 60, 60, 322] : [434, 690, 690, 434], X = [1236, 1400, -56, 108]; L.push([u ** 3 * X[0] + 3 * u * u * t * X[1] + 3 * u * t * t * X[2] + t ** 3 * X[3], u ** 3 * Y[0] + 3 * u * u * t * Y[1] + 3 * u * t * t * Y[2] + t ** 3 * Y[3]]); } return L; };
  return peste("fbb", `<g data-k="int">${[322, 378, 434].map((y) => { const L = Array.from({ length: 61 }, (_, i) => [108 + i * 18.8, y]); return linF(L, "#1d8fe0") + varfF(L, .3, "#1d8fe0") + varfF(L, .72, "#1d8fe0"); }).join("")}</g><g data-k="ext">${[-1, 1].map((s) => linF(c(s), "#1d8fe0", 4) + varfF(c(s), .5, "#1d8fe0")).join("")}</g><g data-k="cur">${sg("fbb", "M212 560 V 500", "c5")}${[[440, 540], [600, 700], [762, 860]].map(([x]) => sg("fbb", `M${x - 6} 300 L ${x + 6} 466`, "c5")).join("")}${etI(244, 560, "I")}</g><g data-k="pol">${[["N", 1296, 396, "#d8372a"], ["S", 48, 396, "#2460c4"]].map(([t, x, y, k]) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${k}" stroke="#fff" stroke-width="8" paint-order="stroke" style="font:900 60px Inter,system-ui,sans-serif">${t}</text>`).join("")}</g>`); };
F["foto-benzi"] = () => { const S = (cx, s, k, t) => { const m = s > 0 ? 65 : 125, f = s > 0 ? 1 : -1, a = m - 14 * f; return `<g data-k="${k}"><rect x="${cx - 220}" y="12" width="440" height="48" rx="14" fill="rgba(8,16,38,.82)"/>${et(cx, 46, t)}${sg("fbz", `M${cx - 150} 590 V 480`, "c5")}${sg("fbz", s > 0 ? `M${cx + 150} 590 V 480` : `M${cx + 150} 480 V 590`, "c5")}${etI(cx - 176, 552, "I" + "₁")}${etI(cx + 178, 552, "I" + "₂")}${sg("fbz", `M${cx - a} 368 H ${cx - a + 48 * f}`, "")}${sg("fbz", `M${cx + a} 368 H ${cx + a - 48 * f}`, "")}${s > 0 ? etI(cx - 30, 336, "F") + etI(cx + 30, 336, "F") : etI(cx - 164, 336, "F") + etI(cx + 164, 336, "F")}</g>`; };
  return peste("fbz", S(336, 1, "atr", LB("se atrag", "притягиваются", "attract")) + S(1008, -1, "resp", LB("se resping", "отталкиваются", "repel"))); };
F["foto-macara"] = () => peste("fmc", `<g data-k="mag"><path class="inel" d="M412 330 Q 670 250 926 330 V 405 Q 670 440 412 405 Z"/></g><g data-k="cab"><path class="inel" d="M604 0 Q 608 120 690 200 Q 736 236 738 290" style="stroke:#d2500f"/></g><g data-k="fier"><path class="inel" d="M350 420 Q 670 470 1010 420 L 1000 500 Q 860 620 640 660 Q 480 600 350 480 Z" style="stroke:#1d8fe0"/></g>`);

/* 2.6 Interacțiunea conductoarelor paralele */

F["foto-mana"] = () => { const L = arcE(668, 392, 236, 74, 268, -58), M = arcE(668, 392, 236, 74, 238, 122).concat([]); return peste("fmd", `<g data-k="cur">${sg("fmd", "M668 690 V 24", "c5")}${etI(632, 66, "I")}</g><g data-k="deg">${(() => { const A = arcE(668, 640, 210, 58, 200, -20); return linF(A, "#1d8fe0", 7) + varfF(A, .6, "#1d8fe0", 2); })()}${etI(912, 652, "B")}</g><g data-k="maner"><path class="inel" d="M700 96 Q 716 60 748 86 Q 800 180 850 262" style="stroke:#ffb020;stroke-width:9"/></g>`); };
/* ===== Tema 2.7 ===== */
const etV = (x, y) => et(x, y, `<tspan style="font:600 44px 'Fiz Viteza','Cambria Math',serif">𝓋</tspan>`);   // simbolul vitezei
const crx = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,.88)" stroke="#1d5fd0" stroke-width="4"/><path d="M${x - r * .5} ${y - r * .5} L${x + r * .5} ${y + r * .5} M${x + r * .5} ${y - r * .5} L${x - r * .5} ${y + r * .5}" stroke="#1d5fd0" stroke-width="5" stroke-linecap="round"/>`;
F["foto-palma"] = () => peste("fpa", `<g data-k="B">${[[420, 400], [540, 400], [660, 400], [420, 500], [540, 500], [660, 500], [420, 600], [540, 600], [660, 600]].map(([x, y]) => crx(x, y)).join("")}${etI(600, 460, "B")}</g><g data-k="v">${sg("fpa", "M780 356 H 1270", "")}${etV(1250, 336)}</g><g data-k="I">${sg("fpa", "M790 520 H 1230", "cR")}${etI(1210, 572, "I")}</g><g data-k="F">${sg("fpa", "M660 290 V 40", "c5")}${etI(700, 84, "F")}</g><g data-k="mana"><path class="inel" d="M330 660 Q 280 420 400 250 L 560 60 M 540 305 L 1040 320 Q 1140 440 1080 520 L 960 610 L 620 680 Z" style="stroke:#ffb020"/></g>`);
F["foto-proton"] = () => { const cx = 453, cy = 378, r = 190, P = [[470, 200], [470, 290], [470, 380], [470, 470], [470, 556], [560, 150], [560, 240], [560, 420], [560, 510], [660, 120], [660, 300], [660, 470], [660, 560], [660, 630], [760, 120], [760, 270], [760, 330], [760, 420], [760, 510], [760, 600], [860, 200], [860, 290], [860, 380], [860, 470], [860, 556], [925, 330], [925, 426]].filter(([x, y]) => Math.abs(Math.hypot(x - cx, y - cy) - r) > 34 && !(x < 660 && Math.abs(y - 378) < 30) && !(x < 480 && y > 440)); const p = (x, y) => `${IMG("s-sfera-r", x - 22, y - 22, 44, 44)}<text x="${x}" y="${y + 10}" text-anchor="middle" fill="#fff" style="font:900 30px Inter,system-ui,sans-serif">+</text>`, vt = etV;
  const tr = `M40 ${cy + r} H ${cx} A ${r} ${r} 0 0 0 ${cx} ${cy - r} H 70`;
  return peste("fpr", `<g data-k="camp">${P.map(([x, y]) => `<path d="M${x - 9} ${y - 9} l18 18 M${x + 9} ${y - 9} l-18 18" stroke="#0d3f9c" stroke-width="5" stroke-linecap="round"/>`).join("")}${etI(810, 392, "B")}</g><g data-k="traj"><path d="${tr}" fill="none" stroke="rgba(5,14,40,.65)" stroke-width="11"/><path d="${tr}" fill="none" stroke="#ffd166" stroke-width="6" stroke-dasharray="18 10"/>${varfE([[150, 188], [140, 188], [130, 188], [120, 188], [110, 188]], .5, "#ffd166")}</g><g data-k="F">${sg("fpr", `M${cx} ${cy + r} V ${cy + r - 118}`, "c5")}${sg("fpr", `M${cx + r} ${cy} H ${cx + r - 118}`, "c5")}${etI(cx - 34, cy + r - 90, "F")}${etI(cx + r - 96, cy - 22, "F")}</g><g data-k="v">${sg("fpr", `M${cx} ${cy + r} H ${cx + 150}`, "")}${sg("fpr", `M${cx + r} ${cy} V ${cy - 150}`, "")}${vt(cx + 130, cy + r + 50)}${vt(cx + r + 36, cy - 120)}</g>${p(cx, cy + r)}${p(cx + r, cy)}`); };
F["foto-fascicul"] = () => peste("ffc", `<g data-k="bob"><path class="inel" d="M322 60 A 72 322 0 1 0 330 712 M1010 54 A 72 322 0 1 1 1000 704" style="stroke:#ffb020"/></g><g data-k="B">${sg("ffc", "M470 200 H 880", "")}${etI(676, 184, "B")}</g><g data-k="fas"><ellipse class="inel" cx="672" cy="374" rx="48" ry="146"/></g><g data-k="tun"><ellipse class="inel" cx="674" cy="556" rx="46" ry="54" style="stroke:#ff7a59"/></g>`);
F["foto-accelerator"] = () => { const tr = "M30 566 C 400 500 700 446 860 412 C 960 392 1030 380 1078 372"; return peste("fac", `<g data-k="fas"><path d="${tr}" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="11"/><path d="${tr}" fill="none" stroke="#ffd166" stroke-width="6" stroke-dasharray="20 11"/>${varfE([[300, 516], [330, 511], [360, 505], [390, 500], [420, 494]], .5, "#ffd166").replace(/\) rotate\(([^)]*)\)/, ") rotate($1) scale(1.6)")}</g><g data-k="mag"><path class="inel" d="M20 380 L 560 364 L 880 366 M 60 750 L 560 600 L 880 452"/></g><g data-k="tun"><path class="inel" d="M170 750 L 1086 386 L 1160 750" style="stroke:#ffb020"/></g>`); };
F["foto-tub"] = () => { const tr = (y2) => `M352 381 H 540 Q 590 ${381 + (y2 - 381) * .03} 640 ${381 + (y2 - 381) * .16} L 974 ${y2}`; return peste("ftb", `<g data-k="fas"><path d="M352 381 H 974" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 12" opacity=".7"/>${[214].map((y) => `<path d="${tr(y)}" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="11"/><path d="${tr(y)}" fill="none" stroke="#5ad1ef" stroke-width="6"/><circle cx="976" cy="${y}" r="13" fill="#eafcff" stroke="#5ad1ef" stroke-width="5"/>`).join("")}</g><g data-k="tun"><rect class="inel" x="282" y="330" width="170" height="102" rx="18" style="stroke:#d2500f"/></g><g data-k="bob"><path class="inel" d="M462 282 L 612 254 V 496 L 462 474 Z" style="stroke:#1d8fe0"/></g><g data-k="ecr"><path class="inel" d="M962 112 Q 1016 380 966 640" style="stroke:#1d8fe0"/></g>`); };

/* 2.8 Polii magnetici și polii geografici ai Pământului */
/* ===== Tema 2.8 ===== */
/* linie de câmp a dipolului (Pământul: în exterior liniile urcă spre nord); s = 1 dreapta, −1 stânga; f deformează abscisa */
const dipE = (cx, cy, L, s, f = (x) => x, t0 = .3) => { const P = []; for (let i = 0; i <= 70; i++) { const t = Math.PI - t0 - (Math.PI - 2 * t0) * i / 70, r = L * Math.sin(t) ** 2; P.push([cx + f(s * r * Math.sin(t)), cy - r * Math.cos(t)]); } return P; };
const litP = (t, x, y, c, m = 44) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="7" paint-order="stroke" style="font:900 ${m}px Inter,system-ui,sans-serif">${t}</text>`;
const cadruS = (id, h) => peste(id, h);
F["foto-poli"] = () => { const X = 672, Y = 378, R = 150, rot = `transform="rotate(-11 ${X} ${Y})"`;
  return cadruS("fpo", `<g data-k="linii" ${rot}>${[250, 360, 520, 800].map((L) => [1, -1].map((s) => { const D = dipE(X, Y, L, s); return linF(D, "#5ad1ef", 4) + varfF(D, .5, "#5ad1ef"); }).join("")).join("")}</g>
  ${IMG("s-pamant", X - R, Y - R, 2 * R, 2 * R)}
  <g data-k="mag" ${rot}><rect x="${X - 24}" y="${Y - 92}" width="48" height="92" rx="6" fill="#2460c4" stroke="#fff" stroke-width="3"/><rect x="${X - 24}" y="${Y}" width="48" height="92" rx="6" fill="#d8372a" stroke="#fff" stroke-width="3"/><text x="${X}" y="${Y - 34}" text-anchor="middle" fill="#fff" style="font:900 40px Inter,system-ui,sans-serif">S</text><text x="${X}" y="${Y + 62}" text-anchor="middle" fill="#fff" style="font:900 40px Inter,system-ui,sans-serif">N</text><path d="M${X} ${Y - 98} V ${Y - 236} M${X} ${Y + 98} V ${Y + 236}" stroke="#ffb020" stroke-width="5"/></g>
  <g data-k="geo"><path d="M${X} ${Y - R} V ${Y - 268} M${X} ${Y + R} V ${Y + 268}" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/></g>
  <g data-k="geo">${et(X + 22, 104, LB("Polul Nord geografic", "Северный географический полюс", "Geographic North Pole"), "start")}${et(X - 22, 672, LB("Polul Sud geografic", "Южный географический полюс", "Geographic South Pole"), "end")}</g><g data-k="mag">${et(600, 142, LB("polul sud magnetic", "южный магнитный полюс", "magnetic south pole"), "end")}${et(744, 638, LB("polul nord magnetic", "северный магнитный полюс", "magnetic north pole"), "start")}</g>`); };
F["foto-magnetosfera"] = () => { const X = 610, Y = 378, R = 46, f = (x) => x < 0 ? -205 * Math.tanh(-x / 205) : x * 1.12 + x * x * .00075; const br = (L) => [1, -1].map((s) => `<path d="${drum(dipE(X, Y, L, s, f, L < 120 ? .75 : .5))}" fill="none" stroke="${L < 120 ? "#ff9f43" : "#3ddc84"}" stroke-width="${L < 120 ? 20 : 30}" stroke-linecap="round" opacity=".38"/>`).join("");
  const coada = (s) => { const P = []; for (let i = 0; i <= 50; i++) { const t = i / 50, u = 1 - t, x = [X + 12, X - 60, X + 160, 1400], y = [40, 190, 200, 172]; P.push([u ** 3 * x[0] + 3 * u * u * t * x[1] + 3 * u * t * t * x[2] + t ** 3 * x[3], Y - s * (u ** 3 * y[0] + 3 * u * u * t * y[1] + 3 * u * t * t * y[2] + t ** 3 * y[3])]); } return s > 0 ? P.reverse() : P; };
  const front = Array.from({ length: 61 }, (_, i) => { const y = -20 + i * 13.3; return [382 + (y - Y) ** 2 / 380, y]; });
  const curg = (s) => { const P = []; for (let i = 0; i <= 40; i++) { const y = Y - s * (70 + i * 8.6); P.push([332 + (y - Y) ** 2 / 400, y]); } return P; };
  return cadruS("fmg", `${IMG("s-soare", -290, 128, 500, 500)}
  <g data-k="linii">${[1, -1].map((s) => { const C = coada(s); return linF(C, "#5ad1ef", 3.4) + varfF(C, .4, "#5ad1ef", 1.3); }).join("")}${[210, 300, 430].map((L) => [1, -1].map((s) => { const D = dipE(X, Y, L, s, f); return linF(D, "#5ad1ef", 3.4) + varfF(D, .5, "#5ad1ef", 1.3); }).join("")).join("")}</g>
  <g data-k="cent">${br(96)}${br(172)}</g>
  <g data-k="front"><path d="${drum(front)}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/></g>
  <g data-k="vant">${[250, 314, 378, 442, 506].map((y) => sg("fmg", `M216 ${y} H 316`, "c5")).join("")}${[1, -1].map((s) => linF(curg(s), "#ffb020", 5) + varfF(curg(s), .94, "#ffb020", 1.5)).join("")}</g>
  ${IMG("s-pamant", X - R, Y - R, 2 * R, 2 * R)}<g data-k="aur">${[-1, 1].map((s) => `<ellipse cx="${X}" cy="${Y + s * 45}" rx="24" ry="8" fill="none" stroke="#5dff8f" stroke-width="7" opacity=".95"/>`).join("")}</g>`); };
F["foto-structura"] = () => peste("fst", `<g data-k="scoarta"><circle class="inel" cx="672" cy="379" r="351"/></g><g data-k="manta"><path class="inel" d="M668 60 Q 486 200 484 482 Q 760 520 958 424 Q 900 160 668 60 Z" style="stroke:#ffb020"/></g><g data-k="lichid"><path class="inel" d="M671 200 Q 588 240 579 432 Q 720 460 824 402 Q 800 240 671 200 Z" style="stroke:#8fd3ff"/></g><g data-k="solid"><path class="inel" d="M671 292 Q 634 312 632 402 Q 690 412 742 386 Q 730 310 671 292 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-gilbert"] = () => { const X = 672, Y = 365, r = 262, ac = [0, 32, 64, 96, 128, -32, -64, -96, -128].map((g) => { const t = g * Math.PI / 180, ux = Math.sin(t), uy = -Math.cos(t), k = 3 * uy, bx = k * ux, by = k * uy - 1, a = Math.atan2(by, bx) * 180 / Math.PI, x = X + r * ux, y = Y + r * uy; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${IMG("s-busola", -36, -36, 72, 72)}<g transform="rotate(${a.toFixed(1)})"><path d="M27 0 L0 -7 L0 7Z" fill="#d8372a"/><path d="M-27 0 L0 -7 L0 7Z" fill="#2460c4"/></g></g>`; }).join("");
  return peste("fgi", `<g data-k="ac">${ac}</g><g data-k="pol"><path d="M${X} 168 V 226 M${X} 500 V 558" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>${litP("S", X, 282, "#2460c4", 56)}${litP("N", X, 492, "#d8372a", 56)}</g><g data-k="sf"><circle class="inel" cx="${X}" cy="${Y}" r="211" style="stroke:#ffb020"/></g>`); };
F["foto-busola"] = () => peste("fbu", `<g data-k="N">${litP("N", 764, 366, "#d8372a")}<path class="inel" d="M690 376 L 760 306" style="stroke:#ffb020;stroke-width:9"/></g><g data-k="S">${litP("S", 560, 430, "#2460c4")}<path class="inel" d="M654 392 L 574 466" style="stroke:#1d8fe0;stroke-width:9"/></g><g data-k="nord">${sg("fbu", "M880 208 L 1000 106", "cV")}${et(1024, 104, LB("nord", "север", "north"), "start")}</g>`);
F["foto-soare"] = () => peste("fso", `<g data-k="er"><path class="inel" d="M400 200 Q 640 110 870 210 Q 940 400 880 540 Q 660 640 380 540" style="stroke:#fff"/></g><g data-k="vant">${[[930, 200], [950, 300], [960, 400], [950, 500], [930, 600]].map(([x, y]) => sg("fso", `M${x} ${y} h 180`, "c5")).join("")}${[[1150, 160, "+"], [1190, 250, "−"], [1160, 350, "+"], [1210, 450, "−"], [1160, 550, "+"], [1200, 640, "−"]].map(([x, y, s]) => `${IMG(s === "+" ? "s-sfera-r" : "s-sfera-a", x - 17, y - 17, 34, 34)}<text x="${x}" y="${y + 9}" text-anchor="middle" fill="#fff" style="font:900 26px Inter,system-ui,sans-serif">${s}</text>`).join("")}</g><g data-k="pete"><circle class="inel" cx="172" cy="272" r="92"/><circle class="inel" cx="134" cy="572" r="92"/></g>`);
F["foto-oval"] = () => peste("fov", `<g data-k="ov"><path class="inel" d="M1168 440 C 1120 560 520 540 400 440 C 200 430 130 340 280 300 C 520 240 1080 300 1168 440 Z" style="stroke:#fff"/></g><g data-k="atm"><path class="inel" d="M470 290 Q 900 260 1344 398" style="stroke:#8fd3ff"/></g><g data-k="pol"><circle class="inel" cx="700" cy="372" r="40" style="stroke:#ffb020"/></g>`);
F["foto-aurora"] = () => peste("fau", `<g data-k="verde"><path class="inel" d="M410 370 Q 520 250 700 230 Q 860 270 830 380 Q 780 480 660 470 Q 470 460 410 370 Z" style="stroke:#fff"/></g><g data-k="rosu"><path class="inel" d="M520 20 Q 700 0 860 30 Q 880 170 820 230 Q 640 190 520 20 Z" style="stroke:#ff9b8f"/></g><g data-k="linii"><path class="inel" d="M1000 130 L 1022 360 M1080 100 L 1070 380 M1200 90 L 1130 340" style="stroke:#8fd3ff"/></g>`);

/* 2.8 Magnetosfera și centurile de radiație */

/* 2.9 Principiile lui Maxwell: câmpurile variabile se generează reciproc */
/* ===== Tema 2.9 ===== */
const acG = (k, x, y, g, r0, r1) => { const u = g * Math.PI / 180, c = Math.cos(u), s = Math.sin(u); return `<path data-k="${k}" d="M${(x + r0 * c - 4 * s).toFixed(1)} ${(y + r0 * s + 4 * c).toFixed(1)} L ${(x + r1 * c).toFixed(1)} ${(y + r1 * s).toFixed(1)} L ${(x + r0 * c + 4 * s).toFixed(1)} ${(y + r0 * s - 4 * c).toFixed(1)} Z" fill="#c22a1e"/>`; };
F.circuite = () => `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Două circuite vecine: când se închide sau se deschide întrerupătorul primului circuit, acul aparatului din al doilea circuit se mișcă"><defs><marker id="fci" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fcic"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fcic)">
  <g data-k="des">${IMG("t29-circuite", 0, 0, 1344, 756)}</g><g data-k="inc">${IMG("t29-circuite-b", 0, 0, 1344, 756)}</g>
  <g data-k="i1">${sg("fci", "M610 480 V 280", "c5")}${sg("fci", "M580 196 H 460", "c5")}${sg("fci", "M446 544 H 570", "c5")}${etI(520, 390, "I" + "₁")}</g>
  <g data-k="ip">${sg("fci", "M738 280 V 480", "")}${sg("fci", "M774 544 H 896", "")}${sg("fci", "M880 196 H 766", "")}${etI(838, 390, "I" + "₂")}</g>
  <g data-k="im">${sg("fci", "M738 480 V 280", "")}${sg("fci", "M896 544 H 774", "")}${sg("fci", "M766 196 H 880", "")}${etI(838, 390, "I" + "₂")}</g>
  ${acG("a0", 1152, 340, -68, 34, 92)}${acG("ap", 1152, 340, -36, 34, 86)}${acG("am", 1152, 340, -98, 34, 86)}</g></svg>`;
F["foto-magnet"] = () => peste("fma", `<g data-k="mag"><rect x="574" y="399" width="157" height="66" fill="#d8372a" opacity=".62"/><rect x="731" y="399" width="157" height="66" fill="#2460c4" opacity=".62"/>${litP("N", 620, 447, "#b01f14")}${litP("S", 850, 447, "#1c4fa6")}${sg("fma", "M830 366 H 700", "c5")}</g><g data-k="bob"><rect class="inel" x="198" y="296" width="314" height="200" rx="12"/></g><g data-k="gal"><circle class="inel" cx="1131" cy="345" r="130" style="stroke:#d2500f"/></g>`);
F["foto-maxwell"] = () => { const pol = (x, y, a, b, c, t) => `<ellipse cx="${x}" cy="${y + 26}" rx="176" ry="42" fill="${c}"/><rect x="${x - 176}" y="${y}" width="352" height="26" fill="${b}"/><ellipse cx="${x}" cy="${y}" rx="176" ry="42" fill="${a}" stroke="rgba(255,255,255,.35)" stroke-width="2"/>${t}`, tx = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" style="font:900 40px Inter,system-ui,sans-serif">${s}</text>`;
  const lit = (x, y, s) => { const E = (a0, a1) => arcE(x, y, 250, 70, a0, a1), col = s > 0 ? "#ffb020" : "#5ad1ef", sp = E(-180, 0), fa = s > 0 ? E(0, 180) : E(180, 0); return [linF(sp, col, 6), linF(fa, col, 6) + varfF(fa, .5, col, 1.9)]; };
  const L = lit(350, 380, 1), D = lit(994, 380, -1), sag = (x, c) => [-90, 0, 90].map((d) => sg("fmx", `M${x + d} ${d ? 566 : 580} V ${d ? 214 : 226}`, c)).join("");
  return peste("fmx", `<path d="M672 60 V 700" stroke="rgba(255,255,255,.25)" stroke-width="3" stroke-dasharray="10 12"/>
  <g data-k="be">${pol(350, 566, "#e25546", "#b5281c", "#8c1d14", tx(350, 614, "N"))}${L[0]}${sag(350, "")}${L[1]}${pol(350, 160, "#4b86e0", "#2460c4", "#123a80", tx(350, 187, "S"))}${etI(500, 276, "B")}${etI(622, 400, "E")}</g>
  <g data-k="eb">${pol(994, 566, "#e25546", "#b5281c", "#8c1d14", tx(994, 616, "+"))}${D[0]}${sag(994, "c5")}${D[1]}${pol(994, 160, "#4b86e0", "#2460c4", "#123a80", tx(994, 188, "−"))}${etI(1144, 276, "E")}${etI(1270, 400, "B")}</g>
  <g data-k="be">${et(350, 722, LB("B crește", "B растёт", "B increases"))}</g><g data-k="eb">${et(994, 722, LB("E crește", "E растёт", "E increases"))}</g>`); };
F["foto-unda"] = () => { const X = 150, Y = 390, W = 1040, n = 208, e = [], b = []; for (let i = 0; i <= n; i++) { const s = Math.sin(i / n * 4 * Math.PI), x = X + i / n * W; e.push([x, Y - 230 * s]); b.push([x - 88 * s, Y + 150 * s]); }
  const ax = (P) => `M${X} ${Y} ` + drum(P).replace("M", "L") + ` L ${X + W} ${Y} Z`, v = (P, c) => P.filter((_, i) => i % 13 === 0 && i % 52).map((p, k) => { const i = P.indexOf(p); return `<path d="M${(X + i / n * W).toFixed(1)} ${Y} L ${p[0].toFixed(1)} ${p[1].toFixed(1)}" stroke="${c}" stroke-width="4" marker-end="url(#fun)"/>`; }).join("");
  return peste("fun", `<g data-k="B"><path d="${ax(b)}" fill="#5ad1ef" opacity=".2"/>${v(b, "#5ad1ef")}${linF(b, "#5ad1ef", 5)}${etI(170, 590, "B")}</g><g data-k="E"><path d="${ax(e)}" fill="#ffb020" opacity=".2"/>${v(e, "#ffb020")}${linF(e, "#ffb020", 5)}${etI(280, 130, "E")}</g><g data-k="c">${sg("fun", `M${X - 50} ${Y} H 1290`, "c6")}${etI(1276, 360, "c")}</g>`); };
const spirE = (x, y, a, b, n) => { const P = []; for (let i = 0; i <= n * 40; i++) { const u = i / 40 * 2 * Math.PI, r = .25 + .75 * i / (n * 40); P.push([x + a * r * Math.cos(u), y + b * r * Math.sin(u)]); } return P; };
F["foto-incarcator"] = () => peste("fin", `<g data-k="jos">${linF(spirE(690, 440, 210, 118, 4), "#ff9f43", 5)}</g><g data-k="camp">${[[610, 440], [690, 446], [770, 440]].map(([x, y]) => sg("fin", `M${x} ${y} V ${y - 250}`, "")).join("")}${etI(816, 208, "B")}</g><g data-k="sus">${linF(spirE(680, 336, 150, 80, 3), "#7ee787", 5)}</g>`);
F["foto-plita"] = () => peste("fpl", `<g data-k="bob">${linF(spirE(864, 552, 214, 80, 4), "#ff9f43", 5)}</g><g data-k="oala"><path class="inel" d="M652 470 Q 660 596 866 600 Q 1070 596 1086 470" style="stroke:#8fd3ff;stroke-width:8"/></g><g data-k="sticla"><ellipse class="inel" cx="252" cy="358" rx="196" ry="94" style="stroke:#fff"/></g>`);
F["foto-hidro"] = () => peste("fhi", `<g data-k="st"><path class="inel" d="M148 376 Q 366 330 586 376 V 520 Q 366 590 140 545 Z" style="stroke:#ffb020"/></g><g data-k="ro">${(() => { const L = arcE(405, 300, 130, 34, 200, -20); return linF(L, "#5ad1ef", 7) + varfF(L, .55, "#5ad1ef", 2); })()}</g><g data-k="tu"><path d="M366 600 V 690" stroke="#8fd3ff" stroke-width="6" stroke-dasharray="14 9"/>${sg("fhi", "M366 650 V 712", "")}</g>`);
F["foto-turn"] = () => peste("ftu", `<g data-k="un">${[90, 170, 250, 330].map((r, i) => [1, -1].map((s) => linF(arcE(672, 170, r * 1.5, r, s > 0 ? -38 : 142, s > 0 ? 38 : 218), "#5ad1ef", 6 - i)).join("")).join("")}</g><g data-k="an"><rect class="inel" x="598" y="80" width="146" height="172" rx="14" style="stroke:#ffb020"/></g><g data-k="pa"><ellipse class="inel" cx="676" cy="438" rx="92" ry="46" style="stroke:#ff9b8f"/></g>`);

/* 2.9 Unda electromagnetică: E și B perpendiculare */


/* ===== Desenele capitolului III „Unde electromagnetice. Interacțiuni nucleare” ===== */
const bila = (x, y, r, c, t, tc = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${t ? `<text class="tx" x="${x}" y="${(+y + r * 0.42).toFixed(1)}" text-anchor="middle" style="fill:${tc};font-size:${Math.round(r * 1.15)}px;font-weight:800">${t}</text>` : ""}`;
const PRO = "#d9473a", NEUC = "#8a97ad", ELC = "#2f6fd6";
const arcS = (cx, cy, r, a1, a2, cls, st = "") => { const p = (a) => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; const [x1, y1] = p(a1), [x2, y2] = p(a2); return `<path class="${cls}" style="fill:none;${st}" d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}"/>`; };
/* nucleu desenat din bile: lista [dx, dy, "p" sau "n"] */
const ghem = (x, y, l, r = 11) => l.map(([a, b, t]) => bila(x + a, y + b, r, t === "p" ? PRO : NEUC, t === "p" ? "+" : "")).join("");

/* 3.1 Experimentul lui Hertz */
const scanteie = (x, y, h, w = 7) => { const P = [[0, -h], [-w, -h * .35], [w * .8, -h * .1], [-w * .6, h * .35], [0, h]].map(([a, b]) => `${x + a} ${y + b}`).join(" L "); return `<path d="M${P}" fill="none" stroke="#7aa8ff" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M${P}" fill="none" stroke="#eaf2ff" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>`; };
F["foto-hertz"] = () => { const fir = (d) => `<path d="${d}" fill="none" stroke="#2a1408" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#c8783f" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`, X = 1110, Y = 378, r = 118, g = .1, a = [X - r * Math.cos(g), Y - r * Math.sin(g)], b = [X - r * Math.cos(g), Y + r * Math.sin(g)], in_ = `M${a[0].toFixed(1)} ${a[1].toFixed(1)} A ${r} ${r} 0 1 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`, bi = (x, y, q) => `<circle cx="${x}" cy="${y}" r="${q}" fill="url(#fhzb)" stroke="#3a2a0c" stroke-width="1"/>`;
  return peste("fhz", `<defs><radialGradient id="fhzb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".45" stop-color="#b98d3c"/><stop offset="1" stop-color="#4b3510"/></radialGradient></defs>
  <g data-k="unda">${[150, 230, 310, 390, 470].map((q, i) => linF(arcE(430, 378, q, q, -34, 34), "#5ad1ef", 6 - i * .7)).join("")}</g>
  <g data-k="bob">${fir("M92 330 V 236 Q 92 206 122 206 H 424")}${fir("M282 330 V 560 Q 282 552 300 552 H 424")}${IMG("s-bobina", 72, 314, 230, 145)}</g>
  <g data-k="vib">${IMG("s-vibrator", 381, 66, 98, 620)}${scanteie(429, 374, 12)}</g>
  <g data-k="rez"><path d="${in_}" fill="none" stroke="#3c1a0a" stroke-width="17"/><path d="${in_}" fill="none" stroke="#b9683a" stroke-width="13"/><path d="${in_}" fill="none" stroke="#f0b48c" stroke-width="3.5" transform="translate(-2.5 -3)"/>${bi(a[0], a[1], 10)}${bi(b[0], b[1], 10)}${scanteie(a[0] - 1, Y, 4, 4)}<rect x="${X - 7}" y="${Y + r + 8}" width="14" height="150" rx="5" fill="#6b4425"/><rect x="${X - 70}" y="${Y + r + 154}" width="140" height="20" rx="6" fill="#4b2f18"/></g>`); };
F["foto-vibrator"] = () => peste("fvi", `<g data-k="sfere"><circle class="inel" cx="171" cy="263" r="96"/><circle class="inel" cx="1181" cy="374" r="106"/></g><g data-k="gol"><circle class="inel" cx="663" cy="319" r="62" style="stroke:#8fd3ff"/></g><g data-k="sticla"><ellipse class="inel" cx="402" cy="424" rx="66" ry="118" style="stroke:#fff"/><ellipse class="inel" cx="926" cy="498" rx="66" ry="122" style="stroke:#fff"/></g><g data-k="fire"><path class="inel" d="M306 306 Q 262 440 200 490 Q 100 520 4 512 M1032 402 Q 1050 520 1130 620 Q 1230 680 1340 666" style="stroke:#ffb020"/></g>`);
F["foto-radio"] = () => { const z = (x) => sg("fra", `M${x} 60 L ${x - 34} 372`, ""); return peste("fra", `<g data-k="unde">${[1030, 1110, 1190].map(z).join("")}</g><g data-k="focar">${sg("fra", "M992 384 L 1070 352", "c5")}${sg("fra", "M1158 418 L 1096 354", "c5")}<circle class="inel" cx="1083" cy="346" r="30" style="stroke:#ffb020"/></g><g data-k="ant"><path class="inel" d="M940 372 Q 1010 350 1130 392 Q 1210 430 1204 462 Q 1100 510 1010 474 Q 950 430 940 372 Z" style="stroke:#fff"/></g><g data-k="sir"><path class="inel" d="M146 560 Q 480 440 836 428 V 636 H 146 Z" style="stroke:#8fd3ff"/></g>`); };

/* 3.2 Metoda lui Roemer */
/* ===== Tema 3.2 ===== */
F["foto-rezonator"] = () => peste("frz", `<g data-k="inel"><circle class="inel" cx="673" cy="374" r="318" style="stroke:#fff"/></g><g data-k="gol"><circle class="inel" cx="673" cy="99" r="66" style="stroke:#8fd3ff"/></g><g data-k="sup"><path class="inel" d="M606 556 H 740 V 704 H 918 V 752 H 428 V 704 H 606 Z" style="stroke:#ffb020"/></g>`);
F["foto-aparat"] = () => peste("fap", `<g data-k="unde">${[70, 120, 170].map((r, i) => [1, -1].map((s) => linF(arcE(1050, 60, r, r, s > 0 ? -30 : 150, s > 0 ? 30 : 210), "#5ad1ef", 6 - i)).join("")).join("")}</g><g data-k="ant"><path class="inel" d="M1034 226 L 1054 36" style="stroke:#d2500f"/></g><g data-k="acord"><rect class="inel" x="560" y="470" width="270" height="130" rx="12" style="stroke:#1d5fd0"/><circle class="inel" cx="862" cy="562" r="48" style="stroke:#1d5fd0"/></g><g data-k="dif"><path class="inel" d="M476 276 L 930 316 V 494 L 480 436 Z" style="stroke:#d2500f"/></g>`);
F["foto-felinar"] = () => peste("ffe", `<g data-k="a"><ellipse class="inel" cx="431" cy="420" rx="86" ry="86"/></g><g data-k="b"><circle class="inel" cx="1091" cy="349" r="34"/></g><g data-k="drum">${linF([[520, 404], [1046, 344]], "#ffd166", 5)}${varfF([[760, 377], [770, 376], [780, 375], [790, 374], [800, 373]], .5, "#ffd166")}<path d="M1050 374 L 524 434" fill="none" stroke="#8fe3f7" stroke-width="5" stroke-dasharray="16 11"/>${varfF([[800, 402.5], [790, 403.7], [780, 404.8], [770, 406], [760, 407]], .5, "#8fe3f7")}</g>`);
F["foto-jupiter"] = () => peste("fju", `<g data-k="jup"><circle class="inel" cx="899" cy="381" r="326" style="stroke:#ffb020"/></g><g data-k="io"><circle class="inel" cx="219" cy="379" r="50"/></g><g data-k="umbra"><path d="M1040 98 L 1344 150 V 610 L 1040 664 Q 1214 560 1214 381 Q 1214 200 1040 98 Z" fill="#000" opacity=".72" stroke="#8fd3ff" stroke-width="4" stroke-dasharray="14 10"/></g><g data-k="soare">${[200, 560].map((y) => sg("fju", `M30 ${y} H 330`, "c5")).join("")}</g>`);
F["foto-roemer"] = () => { const S = [400, 410], J = [1180, 262], el = (g) => [S[0] + 300 * Math.cos(g * Math.PI / 180), S[1] + 188 * Math.sin(g * Math.PI / 180)], A = el(-24), B = el(128), u = Math.atan2(J[1] - S[1], J[0] - S[0]), I = [J[0] + 104 * Math.cos(u) + 80 * Math.sin(u), J[1] + 104 * Math.sin(u) - 80 * Math.cos(u)], cs = Math.cos(u), sn = Math.sin(u), c = (a, b) => `${(J[0] + a * cs - b * sn).toFixed(0)} ${(J[1] + a * sn + b * cs).toFixed(0)}`;
  const raza = (P, k, col) => { const L = [[I[0], I[1]], P], q = Math.hypot(P[0] - I[0], P[1] - I[1]), e = [P[0] + (I[0] - P[0]) * 40 / q, P[1] + (I[1] - P[1]) * 40 / q], pt = (t) => [I[0] + (e[0] - I[0]) * t, I[1] + (e[1] - I[1]) * t]; return `${linF([pt(.02), e], col, 5)}${varfF([pt(.5), pt(.51), pt(.52), pt(.53), pt(.54)], .5, col)}${varfF([pt(.96), pt(.97), pt(.98), pt(.99), pt(1)], .5, col)}`; };
  return peste("fro", `<ellipse cx="${S[0]}" cy="${S[1]}" rx="300" ry="188" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 10" opacity=".7"/>
  <g data-k="soare">${IMG("s-soare", S[0] - 76, S[1] - 76, 152, 152)}</g>
  <g data-k="p1">${raza(A, 0, "#7ee787")}${IMG("s-pamant", A[0] - 27, A[1] - 27, 54, 54)}</g><g data-k="p2">${raza(B, 1, "#ffb020")}${IMG("s-pamant", B[0] - 27, B[1] - 27, 54, 54)}</g>
  <g data-k="jup"><path d="M${c(0, -60)} L ${c(260, -50)} L ${c(260, 50)} L ${c(0, 60)} Z" fill="#000" opacity=".8" stroke="#8fd3ff" stroke-width="3" stroke-dasharray="10 8"/>${IMG("s-jupiter", J[0] - 64, J[1] - 64, 128, 128)}${IMG("s-io", I[0] - 13, I[1] - 13, 26, 26)}${et(I[0] + 6, I[1] - 26, "Io")}${et(J[0], J[1] + 108, LB("Jupiter", "Юпитер", "Jupiter"))}</g>`); };
F["foto-roata"] = () => peste("frt", `<g data-k="raza">${linF([[40, 60], [1300, 60]], "#ffd166", 5)}${varfF([[1120, 60], [1130, 60], [1140, 60], [1150, 60], [1160, 60]], .5, "#ffd166")}${varfF([[240, 60], [250, 60], [260, 60], [270, 60], [280, 60]], .5, "#ffd166")}</g><g data-k="int"><path d="M1300 88 H 700" fill="none" stroke="#8fe3f7" stroke-width="5" stroke-dasharray="16 11"/>${varfF([[1010, 88], [1000, 88], [990, 88], [980, 88], [970, 88]], .5, "#8fe3f7")}</g><g data-k="dinti"><path class="inel" d="M560 100 Q 672 40 790 100" style="stroke:#fff"/></g><g data-k="rot">${(() => { const L = arcE(672, 374, 170, 218, 150, 30); return linF(L, "#5ad1ef", 7) + varfF(L, .5, "#5ad1ef", 2); })()}</g>`);
F["foto-michelson"] = () => { const X = 330, Y = 378, w = 264, x1 = X + 92, y1 = Y - 92, y2 = Y + 92, G = "#ffd166", R = "#7ee787", v = (a, b, c) => { const L = [0, .25, .5, .75, 1].map((t) => [a[0] + (b[0] - a[0]) * t * .06 + (b[0] - a[0]) * .47, a[1] + (b[1] - a[1]) * t * .06 + (b[1] - a[1]) * .47]); return varfF(L, .5, c); }, seg = (a, b, c) => linF([a, b], c, 5) + v(a, b, c), O = [1236, y1], P = [1236, y2], Fo = [1112, Y];
  return peste("fmh", `<g data-k="oglinda"><path d="M1222 250 Q 1262 378 1222 506" fill="none" stroke="#5b6b86" stroke-width="22" stroke-linecap="round"/><path d="M1214 252 Q 1253 378 1214 504" fill="none" stroke="#e8f2ff" stroke-width="7" stroke-linecap="round"/><rect x="1098" y="352" width="12" height="52" rx="3" fill="#e8f2ff" stroke="#5b6b86" stroke-width="3"/></g>
  <g data-k="sursa">${seg([x1, 128], [x1, y1], G)}</g><g data-k="drum">${seg([x1, y1], O, G)}${seg(O, Fo, G)}${seg(Fo, P, R)}${seg(P, [x1, y2], R)}</g><g data-k="luneta">${seg([x1, y2], [x1, 620], R)}</g>
  <g data-k="sursa"><rect x="${x1 - 40}" y="40" width="80" height="80" rx="12" fill="#3b2a18" stroke="#c89b4a" stroke-width="4"/><circle cx="${x1}" cy="82" r="24" fill="#fff3b0"/><circle cx="${x1}" cy="82" r="34" fill="#ffd166" opacity=".35"/><rect x="${x1 - 10}" y="118" width="20" height="12" fill="#c89b4a"/></g>
  <g data-k="prisma">${IMG("s-prisma8", X - w / 2, Y - w / 2, w, w)}${(() => { const L = arcE(X, Y, 76, 76, 200, 430); return linF(L, "#5ad1ef", 6) + varfF(L, .93, "#5ad1ef", 1.7); })()}</g>
  <g data-k="luneta"><rect x="${x1 - 20}" y="622" width="40" height="66" rx="5" fill="#b98d3c" stroke="#4b3510" stroke-width="3"/><rect x="${x1 - 26}" y="616" width="52" height="14" rx="4" fill="#e3c77c" stroke="#4b3510" stroke-width="2"/><rect x="${x1 - 13}" y="688" width="26" height="30" rx="4" fill="#8a6828" stroke="#4b3510" stroke-width="3"/></g>
  <g data-k="oglinda"><path d="M${x1 + 40} 592 H 1236" stroke="#fff" stroke-width="3" marker-start="url(#fmh)" marker-end="url(#fmh)"/>${et(990, 574, LB("l = 35 km", "l = 35 км", "l = 35 km"))}</g>${[[800, y1], [800, y2], [800, 592]].map(([x, y]) => `<path d="M${x - 16} ${y + 16} L ${x - 4} ${y - 16} M${x + 4} ${y + 16} L ${x + 16} ${y - 16}" stroke="#0b1530" stroke-width="16"/><path d="M${x - 16} ${y + 16} L ${x - 4} ${y - 16} M${x + 4} ${y + 16} L ${x + 16} ${y - 16}" stroke="#fff" stroke-width="3"/>`).join("")}`); };
F["foto-munte"] = () => peste("fmt", `<g data-k="ogl"><ellipse class="inel" cx="464" cy="324" rx="78" ry="84"/></g><g data-k="dist"><path d="M560 330 Q 780 250 1000 268" fill="none" stroke="#0d1a33" stroke-width="8" opacity=".5"/><path d="M560 330 Q 780 250 1000 268" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" marker-start="url(#fmt)" marker-end="url(#fmt)"/>${et(790, 232, LB("l = 35 km", "l = 35 км", "l = 35 km"))}</g><g data-k="stat"><path class="inel" d="M98 268 L 436 186 L 574 276 L 548 400 L 280 470 L 136 440 Z" style="stroke:#ffb020"/></g>`);
F["foto-laser"] = () => peste("fla", `<g data-k="raza"><path class="inel" d="M506 440 L 597 2" style="stroke:#eaffea"/>${sg("fla", "M556 340 L 596 150", "")}</g><g data-k="luna">${IMG("s-luna", 690, 40, 120, 120)}<path d="M612 60 L 688 84" stroke="#7ee787" stroke-width="4" stroke-dasharray="12 8"/></g><g data-k="cup"><path class="inel" d="M330 548 Q 330 420 440 384 Q 600 380 612 548 Z" style="stroke:#fff"/></g>`);

/* 3.2 Metoda lui Michelson */

/* 3.3 Scara undelor electromagnetice */
/* ===== Tema 3.3 ===== */
F["foto-spectru"] = () => {
  const X = (k) => 28 + k * 185, W = 178, C = ["#6f8fd0", "#8aa3dc", "#e0563a", "", "#9a5be0", "#5f86d8", "#ffcd00"], K = ["radio", "micro", "ir", "viz", "uv", "x", "g"];
  const N = LB([["unde", "radio"], ["microunde", ""], ["radiație", "infraroșie"], ["lumină", "vizibilă"], ["radiație", "ultravioletă"], ["raze X", ""], ["radiație", "gama"]],
    [["радио-", "волны"], ["микро-", "волны"], ["инфракрасное", "излучение"], ["видимый", "свет"], ["ультрафиолет.", "излучение"], ["рентгеновские", "лучи"], ["гамма-", "излучение"]],
    [["radio", "waves"], ["microwaves", ""], ["infrared", "radiation"], ["visible", "light"], ["ultraviolet", "radiation"], ["X-rays", ""], ["gamma", "radiation"]]);
  const L = LB(["30 cm", "1 mm", "0,76 μm", "0,38 μm", "10⁻⁸ m", "10⁻¹¹ m"], ["30 см", "1 мм", "0,76 мкм", "0,38 мкм", "10⁻⁸ м", "10⁻¹¹ м"], ["30 cm", "1 mm", "0.76 μm", "0.38 μm", "10⁻⁸ m", "10⁻¹¹ m"]);
  const tx = (x, y, s, m, w = 800, c = "#fff") => `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="font:${w} ${m}px Inter,system-ui,sans-serif">${s}</text>`;
  let u = "", ph = 0; for (let x = 28; x <= 1316; x += 1) { ph += 2 * Math.PI / (300 * Math.pow(0.04, (x - 28) / 1288)); u += (x > 28 ? "L" : "M") + x + " " + (112 - 62 * Math.sin(ph)).toFixed(1); }   // lungimea de undă desenată scade treptat
  return peste("fsp", `<defs><linearGradient id="spv2" x1="0" x2="1"><stop offset="0" stop-color="#e3262b"/><stop offset=".2" stop-color="#f59e0b"/><stop offset=".4" stop-color="#facc15"/><stop offset=".6" stop-color="#22c55e"/><stop offset=".8" stop-color="#3b82f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
  <path d="${u}" fill="none" stroke="#5ad1ef" stroke-width="4" stroke-linejoin="round"/>
  ${K.map((k, i) => `<g data-k="${k}"><rect class="inel" x="${X(i)}" y="210" width="${W}" height="270" rx="14"/><rect x="${X(i) - 3.5}" y="574" width="185" height="34" fill="${C[i] || "url(#spv2)"}"/>${tx(X(i) + W / 2, N[i][1] ? 518 : 533, N[i][0], LB(24, 21, 24))}${N[i][1] ? tx(X(i) + W / 2, 548, N[i][1], LB(24, 21, 24)) : ""}</g>`).join("")}
  ${L.map((t, i) => { const x = X(i + 1) - 3.5; return `<path d="M${x} 574 V 622" stroke="#fff" stroke-width="3"/>${tx(x, 650, t, 25, 800, "#ffe08a")}`; }).join("")}
  ${linF([[250, 712], [1094, 712]], "#ffb020", 5)}${varfF([[1074, 712], [1079, 712], [1084, 712], [1089, 712], [1094, 712]], .5, "#ffb020")}${tx(672, 696, LB("λ scade, ν crește", "λ уменьшается, ν растёт", "λ decreases, ν increases"), 28)}`);
};
F["foto-curcubeu"] = () => peste("fcu", `<g data-k="ros"><path class="inel" d="M95 560 A 597 597 0 0 1 1251 560" style="stroke:#ff4b3e"/></g><g data-k="vio"><path class="inel" d="M136 560 A 553 553 0 0 1 1208 560" style="stroke:#b18bff"/></g><g data-k="nori"><ellipse class="inel" cx="672" cy="330" rx="250" ry="105" style="stroke:#8fd3ff"/></g><g data-k="doi"><path class="inel" d="M1010 28 Q 1190 130 1310 290" style="stroke:#fff"/></g>`);
F["foto-cuptor"] = () => peste("fcp", `<g data-k="sita"><path class="inel" d="M282 216 L 778 232 L 776 526 L 286 484 Z" style="stroke:#ffb020"/></g><g data-k="supa"><ellipse class="inel" cx="592" cy="404" rx="146" ry="84"/></g><g data-k="cutie"><path class="inel" d="M176 104 L 1086 116 L 1078 678 L 186 584 Z" style="stroke:#fff"/></g>`);
F["foto-termoviziune"] = () => peste("fte", `<g data-k="cald"><path class="inel" d="M574 232 L 692 246 V 342 L 572 330 Z M570 436 L 692 442 V 546 L 570 546 Z M946 282 L 1034 294 V 372 L 946 364 Z M956 454 L 1040 460 V 546 L 958 546 Z" style="stroke:#fff"/></g><g data-k="rece"><path class="inel" d="M510 350 H 740 V 428 H 510 Z" style="stroke:#8fd3ff"/></g><g data-k="acop"><path class="inel" d="M366 74 L 800 122 L 1124 270 L 474 176 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-telecomanda"] = () => peste("ftl", `<g data-k="dioda"><circle class="inel" cx="876" cy="515" r="50" style="stroke:#fff"/></g><g data-k="raza">${[[-6, 10], [0, 0], [6, -10]].map(([a], i) => { const g = (28 + a * 2.6) * Math.PI / 180, L = [0, 1, 2, 3, 4].map((t) => [930 + (30 + t * 68) * Math.cos(g), 545 + (30 + t * 40) * Math.sin(g)]); return `<path d="M${L.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="#d58bff" stroke-width="5" stroke-dasharray="15 10"/>${varfF(L.map((p, k) => [L[4][0] - (4 - k) * 5 * Math.cos(g), L[4][1] - (4 - k) * 5 * Math.sin(g)]), .5, "#d58bff")}`; }).join("")}</g><g data-k="but"><path class="inel" d="M280 150 L 560 140 L 1000 380 L 660 446 Z" style="stroke:#ffb020"/></g>`);
F["foto-minerale"] = () => peste("fmi", `<g data-k="lampa"><path class="inel" d="M56 296 L 350 162 L 392 226 L 380 246 L 110 388 L 72 360 Z" style="stroke:#fff"/></g><g data-k="raze">${[[[360, 250], [470, 300]], [[330, 280], [430, 380]], [[290, 305], [370, 440]]].map((L) => { const p = (t) => [L[0][0] + (L[1][0] - L[0][0]) * t, L[0][1] + (L[1][1] - L[0][1]) * t]; return linF(L, "#a77bff", 5) + varfF([p(.88), p(.91), p(.94), p(.97), p(1)], .5, "#a77bff"); }).join("")}</g><g data-k="min"><path class="inel" d="M534 480 L 590 458 L 668 490 L 678 540 L 626 578 L 548 556 Z M712 300 L 824 266 L 858 330 L 812 398 L 742 388 Z" style="stroke:#fff"/></g>`);
F["foto-radiografie"] = () => peste("frg", `<g data-k="os"><path class="inel" d="M656 350 H 694 L 686 440 L 694 532 H 656 L 664 440 Z" style="stroke:#ffb020"/></g><g data-k="tes"><path class="inel" d="M548 420 L 592 396 L 612 500 L 560 470 Z" style="stroke:#8fd3ff"/></g><g data-k="fon"><rect class="inel" x="930" y="60" width="360" height="560" rx="16" style="stroke:#8fd3ff"/></g><g data-k="art"><ellipse class="inel" cx="604" cy="347" rx="36" ry="22" style="stroke:#7ee787"/><ellipse class="inel" cx="674" cy="347" rx="36" ry="22" style="stroke:#7ee787"/></g>`);
F["foto-radioterapie"] = () => peste("frt2", `<g data-k="fas"><path d="M656 298 L 694 298 L 722 452 L 634 446 Z" fill="#7ee0f5" opacity=".5" stroke="#5ad1ef" stroke-width="4"/></g><g data-k="cap"><path class="inel" d="M590 216 L 758 220 L 744 288 L 686 304 L 600 290 Z" style="stroke:#d2500f"/></g><g data-k="brat">${(() => { const L = arcE(520, 390, 250, 270, 200, 285); return linF(L, "#ffb020", 7) + varfF(L, .5, "#ffb020", 2); })()}</g><g data-k="masa"><path class="inel" d="M610 440 L 860 434 L 1060 466 L 1050 492 L 870 494 Z" style="stroke:#1d5fd0"/></g><g data-k="perete"><path class="inel" d="M916 246 L 1344 198 V 420 L 916 400 Z" style="stroke:#1d5fd0"/></g>`);

/* 3.4 Propagarea undelor radio */
/* ===== Tema 3.4 ===== */
/* Undă desenată de-a lungul unei linii frânte L: amplitudinea a, perioada p, slăbirea spre capăt sl (0…1) */
const undaL = (L, a, p, sl = 0) => { const O = []; let s = 0; const T = L.slice(1).reduce((q, c, i) => q + Math.hypot(c[0] - L[i][0], c[1] - L[i][1]), 0);
  for (let i = 1; i < L.length; i++) { const [x1, y1] = L[i - 1], [x2, y2] = L[i], d = Math.hypot(x2 - x1, y2 - y1); for (let k = 0; k < d; k += 2) { const u = Math.sin(2 * Math.PI * (s + k) / p) * a * (1 - sl * (s + k) / T); O.push([x1 + (x2 - x1) * k / d - (y2 - y1) / d * u, y1 + (y2 - y1) * k / d + (x2 - x1) / d * u]); } s += d; }
  O.push(L[L.length - 1]); return O; };
const sgt = (a, b, c) => varfF([.0, .25, .5, .75, 1].map((t) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = (1 - t) * 16 / d; return [b[0] + (a[0] - b[0]) * q, b[1] + (a[1] - b[1]) * q]; }), .5, c);
F["foto-turn34"] = () => peste("ftu", `<g data-k="par"><circle class="inel" cx="671" cy="302" r="28" style="stroke:#fff"/><circle class="inel" cx="668" cy="385" r="28" style="stroke:#fff"/><ellipse class="inel" cx="617" cy="176" rx="19" ry="25" style="stroke:#fff"/><ellipse class="inel" cx="733" cy="244" rx="18" ry="25" style="stroke:#fff"/><ellipse class="inel" cx="607" cy="286" rx="18" ry="25" style="stroke:#fff"/><ellipse class="inel" cx="598" cy="407" rx="18" ry="25" style="stroke:#fff"/></g><g data-k="pan"><path class="inel" d="M612 92 H 734 V 152 H 612 Z" style="stroke:#7ee787"/></g><g data-k="inalt">${sg("ftu", "M860 628 V 84", "c6", "2")}</g>`);
F["foto-ionosfera"] = () => { const h = (x) => 414 + (x - 330) ** 2 / 7240, io = (x) => h(x) - 178, arc = (f) => Array.from({ length: 70 }, (_, i) => { const x = -10 + i * 20; return x + " " + f(x).toFixed(1); }), A = 430;
  const lung = Array.from({ length: 21 }, (_, i) => { const x = A - 14 - i * 19; return [x, h(x) - 16]; }), Z = [[A, h(A) - 58], [612, io(612) + 26], [800, h(800) - 4], [985, io(985) + 26], [1165, h(1165) - 4], [1318, io(1318) + 30]], U = [[A, h(A) - 60], [640, 88]];
  return peste("fio", `<g data-k="iono"><path d="M${arc((x) => io(x) - 26).join("L")}L${arc((x) => io(x) + 26).reverse().join("L")}Z" fill="#b18bff" opacity=".42"/>${et(150, io(150) + 10, LB("ionosfera", "ионосфера", "ionosphere"))}</g>
  <g data-k="lungi">${linF(undaL(lung, 15, 62, .55), "#ffd166", 6)}${et(245, 492, LB("unde lungi și medii", "длинные и средние волны", "long and medium waves"))}</g>
  <g data-k="scurte">${linF(undaL(Z, 11, 27, .3), "#7ee787", 5)}${sgt(Z[4], Z[5], "#7ee787")}${et(1130, 252, LB("unde scurte", "короткие волны", "short waves"))}</g>
  <g data-k="us">${linF(undaL(U, 7, 12), "#5ad1ef", 4)}${sgt(U[0], U[1], "#5ad1ef")}${IMG("s-satelit", 600, 22, 164, 60)}${et(990, 62, LB("unde ultrascurte", "ультракороткие волны", "ultrashort waves"))}</g>
  <path d="M${A - 13} ${h(A) + 6} L ${A} ${h(A) - 62} L ${A + 13} ${h(A) + 6} M ${A - 9} ${h(A) - 14} H ${A + 9} M ${A - 5} ${h(A) - 36} H ${A + 5}" fill="none" stroke="#0a1630" stroke-width="9" stroke-linecap="round"/><path d="M${A - 13} ${h(A) + 6} L ${A} ${h(A) - 62} L ${A + 13} ${h(A) + 6} M ${A - 9} ${h(A) - 14} H ${A + 9} M ${A - 5} ${h(A) - 36} H ${A + 5}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`); };
F["foto-radar"] = () => peste("frd", `<g data-k="ant"><path class="inel" d="M172 160 L 216 156 Q 350 214 512 214 L 550 234 V 304 L 500 320 Q 330 314 172 242 Z" style="stroke:#d2500f"/></g><g data-k="trimis">${linF(undaL([[456, 232], [812, 148]], 9, 24), "#ffb020", 5)}${sgt([456, 232], [822, 146], "#ffb020")}</g><g data-k="intors">${linF(undaL([[828, 186], [470, 274]], 5, 24), "#1d5fd0", 4)}${sgt([828, 186], [460, 276], "#1d5fd0")}</g><g data-k="avion"><path class="inel" d="M822 156 L 860 140 L 1000 178 L 1160 156 L 1130 190 L 1178 238 L 1130 266 L 950 272 L 880 236 Z" style="stroke:#d2500f"/></g>`);
F["foto-antena"] = () => { const Q = [[500, 130], [570, 235], [632, 340]], f = [838, 342], d = [.8, -.6]; return peste("fas", `<g data-k="disc"><path class="inel" d="M400 70 Q 520 50 640 220 Q 760 400 754 560 Q 742 640 680 634 Q 560 600 450 420 Q 340 200 368 100 Z" style="stroke:#d2500f"/></g><g data-k="raze">${Q.map((p) => { const l = Math.min((1310 - p[0]) / d[0], (p[1] - 20) / -d[1] * 1), a = [p[0] + d[0] * l, p[1] + d[1] * l], m = [p[0] + d[0] * l * .55, p[1] + d[1] * l * .55]; return linF([a, p], "#ffb020", 5) + sgt(a, m, "#ffb020") + linF([p, f], "#e5484d", 5) + sgt(p, [(p[0] + f[0]) / 2, (p[1] + f[1]) / 2], "#e5484d"); }).join("")}</g><g data-k="cap"><ellipse class="inel" cx="895" cy="340" rx="78" ry="50" style="stroke:#1d5fd0"/></g>`); };
F["foto-gps34"] = () => peste("fsa", `<g data-k="urca">${linF(undaL([[300, 590], [650, 500]], 8, 20), "#ffd166", 5)}${sgt([300, 590], [664, 497], "#ffd166")}</g><g data-k="coboara">${linF(undaL([[846, 505], [500, 652]], 8, 20), "#7ee787", 5)}${sgt([846, 505], [488, 657], "#7ee787")}</g><g data-k="ant"><ellipse class="inel" cx="688" cy="512" rx="98" ry="72"/><ellipse class="inel" cx="880" cy="458" rx="98" ry="72"/></g><g data-k="pan"><path class="inel" d="M160 66 L 624 196 L 616 344 L 130 238 Z" style="stroke:#8fd3ff"/><path class="inel" d="M946 278 L 1244 360 L 1260 486 L 954 418 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-masina"] = () => peste("fms", `<g data-k="aparat"><path class="inel" d="M412 460 H 692 V 616 H 408 Z" style="stroke:#ffb020"/></g><g data-k="buton"><circle class="inel" cx="667" cy="572" r="28" style="stroke:#fff"/></g><g data-k="drum"><path class="inel" d="M430 368 L 575 252 L 640 246 L 950 376 Z" style="stroke:#fff"/></g>`);

/* 3.5 Modelele atomului */
/* ===== Tema 3.5 ===== */
const sferaG = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const particula = (x, y, r, g, s) => `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#${g})" stroke="rgba(5,14,40,.55)" stroke-width="2"/>${s ? `<text x="${x.toFixed(1)}" y="${(y + r * .52).toFixed(1)}" text-anchor="middle" fill="#fff" style="font:900 ${r * 1.5}px Inter,system-ui,sans-serif">${s}</text>` : ""}</g>`;
const DEF35 = `<defs>${sferaG("g35e", "#bfe0ff", "#2f7fe0", "#0d3478")}${sferaG("g35p", "#ffd0c8", "#e5484d", "#7a1016")}${sferaG("g35a", "#ffe9b0", "#ff9f1c", "#8a4300")}<radialGradient id="g35t" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffc9c0" stop-opacity=".75"/><stop offset=".6" stop-color="#e8655f" stop-opacity=".5"/><stop offset="1" stop-color="#8f1f26" stop-opacity=".75"/></radialGradient><linearGradient id="g35m" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c3ccda"/><stop offset=".35" stop-color="#7f8ba0"/><stop offset="1" stop-color="#3a4354"/></linearGradient><linearGradient id="g35z" x1="0" x2="1"><stop offset="0" stop-color="#d9ffe6"/><stop offset="1" stop-color="#5fae83"/></linearGradient></defs>`;
F["foto-catod"] = () => peste("fct", `<g data-k="catod"><rect class="inel" x="160" y="342" width="76" height="58" rx="12" style="stroke:#ffb020"/></g><g data-k="placi">${litP("+", 596, 350, "#e5484d", 46)}${litP("−", 596, 418, "#1d5fd0", 46)}<rect class="inel" x="616" y="318" width="134" height="106" rx="10" style="stroke:#fff"/></g>
  <g data-k="raza">${linF([[350, 370], [627, 370]].concat(Array.from({ length: 12 }, (_, i) => { const u = (i + 1) / 12; return [627 + 111 * u, 370 - 8 * u * u]; }), [[1236, 290]]), "#7ee0f5", 4)}${sgt([738, 362], [1000, 324], "#7ee0f5")}</g><g data-k="pata"><circle cx="1236" cy="290" r="13" fill="#b7ffcf" stroke="#22c55e" stroke-width="5"/><ellipse class="inel" cx="1232" cy="332" rx="38" ry="82" style="stroke:#7ee787"/></g>`);
F["foto-cozonac"] = () => peste("fcz", `<g data-k="poz">${[[440, 330], [575, 330], [690, 290], [770, 400], [620, 400], [880, 300], [480, 480], [690, 520], [800, 575], [920, 470], [400, 560], [600, 600], [890, 610]].map(([x, y]) => litP("+", x, y, "#c81e1e", 40)).join("")}</g><g data-k="neg">${[[408, 288], [522, 358], [614, 256], [724, 354], [811, 288], [842, 406], [922, 356], [430, 422], [547, 470], [674, 440], [768, 498], [866, 533], [597, 538], [483, 562], [740, 580]].map(([x, y]) => particula(x, y, 19, "g35e", "−")).join("")}</g>`).replace("<g data-k", DEF35 + "<g data-k");
F["foto-modele"] = () => { const X = 340, X2 = 980, Y = 350, ep = (r, a) => { const t = a * Math.PI / 180, R = r * Math.PI / 180, x = 250 * Math.cos(t), y = 88 * Math.sin(t); return [X2 + x * Math.cos(R) - y * Math.sin(R), Y + x * Math.sin(R) + y * Math.cos(R)]; };
  return peste("fmo", `${DEF35}<g data-k="thomson"><circle cx="${X}" cy="${Y}" r="236" fill="url(#g35t)" stroke="#ffb3ab" stroke-width="3"/>${[[-150, -100], [-10, -190], [140, -120], [-60, -40], [70, -10], [185, 40], [-185, 40], [-90, 150], [40, 180], [130, 130], [-10, 80]].map(([a, b]) => `<text x="${X + a}" y="${Y + b + 14}" text-anchor="middle" fill="#fff" opacity=".9" style="font:900 42px Inter,system-ui,sans-serif">+</text>`).join("")}${[[-100, -130], [70, -100], [-140, -30], [10, 20], [130, 60], [-60, 90], [60, 110], [-20, -100]].map(([a, b]) => particula(X + a, Y + b, 21, "g35e", "−")).join("")}</g>
  <g data-k="el">${[0, 60, 120].map((r) => linF([...Array(73)].map((_, i) => ep(r, i * 5)), "#8fb4ea", 2.5)).join("")}${[ep(0, -50), ep(60, 140), ep(120, 30)].map(([x, y]) => particula(x, y, 21, "g35e", "−")).join("")}</g><g data-k="nucleu"><circle cx="${X2}" cy="${Y}" r="46" fill="#ff8f80" opacity=".25"/>${particula(X2, Y, 24, "g35p", "+")}</g>
  ${et(X, 660, LB("modelul lui Thomson", "модель Томсона", "Thomson's model"))}${et(X2, 660, LB("modelul planetar", "планетарная модель", "planetary model"))}`); };
F["foto-foita"] = () => peste("ffo", `<g data-k="aur"><path class="inel" d="M482 124 L 858 128 V 526 L 490 548 Z" style="stroke:#fff"/></g><g data-k="rama"><path class="inel" d="M414 78 L 918 92 V 556 L 416 596 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-rutherford"] = () => { const O = [700, 372], R = 292, p = (a, r = R) => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)], inel = [...Array(97)].map((_, i) => p(-144 + i * 3));
  const raza = (a, c, dy) => { const S = [312, O[1] + dy], C = [O[0], O[1] + dy], E = p(a, R - 14); return linF([S, C, E], c, 3.5) + sgt(C, E, c); }, fl = (a) => { const [x, y] = p(a, R - 6); return `<circle cx="${x}" cy="${y}" r="20" fill="#d7ffe4" opacity=".35"/><circle cx="${x}" cy="${y}" r="9" fill="#f2fff7"/>`; };
  return peste("fru", `${DEF35}<g data-k="ecran">${linF(inel, "#3e6b57", 26)}${linF(inel, "#a9f0c6", 14)}</g>
  <g data-k="sursa"><rect x="60" y="292" width="250" height="160" rx="14" fill="url(#g35m)" stroke="#1b2438" stroke-width="3"/><rect x="180" y="${O[1] - 11}" width="131" height="22" fill="#10182c"/>${particula(172, O[1], 25, "g35a", "")}</g>
  ${raza(0, "#ffd166", 0)}${raza(-3, "#ffd166", -9)}${raza(3, "#ffd166", 9)}${raza(-14, "#ffd166", -4)}${raza(12, "#ffd166", 5)}<g data-k="dev">${raza(-72, "#ff8f80", -14)}${raza(132, "#ff8f80", 14)}${fl(-72)}${fl(132)}</g>${[-14, -3, 0, 3, 12].map(fl).join("")}
  <g data-k="folie">${IMG("s-foita", O[0] - 30, O[1] - 110, 60, 220)}</g>
  ${et(185, 500, LB("sursa α", "источник α", "α source"))}${et(O[0], 540, LB("foița de aur", "золотая фольга", "gold foil"))}${et(1150, 380, LB("ecranul", "экран", "screen"))}`); };
F["foto-lab"] = () => peste("fla", `<g data-k="cam"><ellipse class="inel" cx="672" cy="364" rx="222" ry="92" style="stroke:#fff"/></g><g data-k="mic"><path class="inel" d="M316 424 L 350 408 L 540 480 L 530 528 L 480 586 L 440 580 L 372 520 Z" style="stroke:#ffb020"/></g><g data-k="foita"><rect class="inel" x="642" y="338" width="58" height="100" rx="10" style="stroke:#ffd166"/></g><g data-k="sursa"><rect class="inel" x="512" y="336" width="110" height="82" rx="12" style="stroke:#7ee787"/></g><g data-k="pompa"><path class="inel" d="M842 160 L 1060 180 L 1056 344 L 850 384 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-atom"] = () => peste("fat", `<g data-k="n"><circle class="inel" cx="672" cy="326" r="58" style="stroke:#fff"/></g><g data-k="o"><circle class="inel" cx="672" cy="322" r="172" style="stroke:#ffb020"/></g><g data-k="b">${[[564, 239], [791, 208], [778, 231], [742, 255], [671, 347], [545, 428], [571, 419], [796, 427]].map(([x, y]) => `<circle class="inel" cx="${x}" cy="${y}" r="18" style="stroke:#7ee0f5"/>`).join("")}</g>`);
F["foto-stadion"] = () => peste("fst", `${DEF35}<g data-k="gol"><ellipse class="inel" cx="672" cy="372" rx="395" ry="250" style="stroke:#fff"/></g><g data-k="el">${linF([...Array(97)].map((_, i) => [672 + 468 * Math.cos(i * Math.PI / 48), 356 + 300 * Math.sin(i * Math.PI / 48)]), "#7ee0f5", 3)}${[-38, 100, 205].map((a) => particula(672 + 468 * Math.cos(a * Math.PI / 180), 356 + 300 * Math.sin(a * Math.PI / 180), 20, "g35e", "−")).join("")}</g><g data-k="nucleu"><circle cx="672" cy="392" r="26" fill="none" stroke="#fff" stroke-width="4"/><circle cx="672" cy="392" r="5" fill="#ff3b30" stroke="#fff" stroke-width="1.5"/></g>`);

/* 3.6 Atomul de litiu */
/* ===== Tema 3.6 ===== */
const DEF36 = `<defs>${sferaG("g36p", "#ffc4bb", "#d8322f", "#6d0c12")}${sferaG("g36n", "#b9d6ff", "#2f6fd0", "#0c2a63")}${sferaG("g36e", "#eafffb", "#19b8a6", "#07554d")}</defs>`;
const P36 = (x, y, r) => particula(x, y, r, "g36p", "+"), N36 = (x, y, r) => particula(x, y, r, "g36n", ""), E36 = (x, y, r = 17) => particula(x, y, r, "g36e", "−");
const nucT = (x, y, A, Z, S, m = 74) => `<g fill="#fff" stroke="#0b1530" stroke-width="7" paint-order="stroke"><text x="${x}" y="${y}" style="font:700 ${m}px 'Times New Roman',serif">${S}</text><text x="${x - 5}" y="${y - m * .42}" text-anchor="end" style="font:700 ${m * .52}px 'Times New Roman',serif">${A}</text><text x="${x - 5}" y="${y + m * .14}" text-anchor="end" style="font:700 ${m * .52}px 'Times New Roman',serif">${Z}</text></g>`;
F["foto-nuclee"] = () => peste("fnu", `<g data-k="p"><circle class="inel" cx="672" cy="378" r="74" style="stroke:#fff"/></g><g data-k="n"><circle class="inel" cx="787" cy="315" r="69" style="stroke:#fff"/></g><g data-k="r"><circle class="inel" cx="672" cy="380" r="272" style="stroke:#ffd166"/></g>`);
F["foto-litiu"] = () => { const X = 672, Y = 330, ep = (r, a) => { const t = a * Math.PI / 180, R = r * Math.PI / 180, x = 500 * Math.cos(t), y = 150 * Math.sin(t); return [X + x * Math.cos(R) - y * Math.sin(R), Y + x * Math.sin(R) + y * Math.cos(R)]; };
  return peste("fli", `${DEF36}<g data-k="el">${[0, 24, -24].map((r) => linF([...Array(73)].map((_, i) => ep(r, i * 5)), "#6fcfc2", 2.5)).join("")}${[ep(0, -40), ep(24, 160), ep(-24, 105)].map(([x, y]) => E36(x, y, 21)).join("")}</g>
  <g data-k="nucleu"><circle cx="${X}" cy="${Y}" r="112" fill="#ffd9a0" opacity=".14"/>${N36(X - 44, Y - 38, 35)}${N36(X + 46, Y - 34, 35)}${P36(X, Y - 60, 35)}${N36(X - 34, Y + 46, 35)}${P36(X - 62, Y + 6, 35)}${P36(X + 56, Y + 28, 35)}${N36(X + 4, Y + 6, 37)}</g>
  <g data-k="p">${P36(120, 690, 27)}${et(165, 703, LB("proton", "протон", "proton"), "start")}</g><g data-k="n">${N36(420, 690, 27)}${et(465, 703, LB("neutron", "нейтрон", "neutron"), "start")}</g>${E36(750, 690, 19)}${et(785, 703, LB("electron", "электрон", "electron"), "start")}${nucT(1170, 700, 7, 3, "Li")}`); };
F["foto-izotopi"] = () => { const X = [240, 672, 1104], Y = 300; return peste("fiz", `${DEF36}${X.map((x, i) => { const a = [-50, 200, 60][i] * Math.PI / 180; return `<g data-k="h${i + 1}"><circle class="inel" cx="${x}" cy="${Y}" r="190" style="stroke:#ffd166"/>${linF(arcE(x, Y, 165, 165, 0, 360), "#6fcfc2", 2.5)}${E36(x + 165 * Math.cos(a), Y + 165 * Math.sin(a), 20)}${i === 0 ? P36(x, Y, 40) : i === 1 ? N36(x + 32, Y + 4, 40) + P36(x - 32, Y - 4, 40) : N36(x - 34, Y + 26, 40) + N36(x + 36, Y + 24, 40) + P36(x, Y - 32, 40)}${nucT(x - 10, 585, i + 1, 1, "H")}${et(x, 680, LB(["protiu", "deuteriu", "tritiu"], ["протий", "дейтерий", "тритий"], ["protium", "deuterium", "tritium"])[i])}</g>`; }).join("")}`); };
F["foto-forte"] = () => { const sgr = (x1, x2, y, c, w = 9) => linF([[x1, y], [x2 - Math.sign(x2 - x1) * 14, y]], c, w) + varfF([4, 3, 2, 1, 0].map((k) => [x2 - Math.sign(x2 - x1) * k * 5, y]), .5, c, 2); const r = 62;
  return peste("ffn", `${DEF36}<g data-k="aproape">${linF(arcE(672, 210, 235, 122, 0, 360), "rgba(126,231,135,.55)", 2)}${P36(672 - r, 210, r)}${P36(672 + r, 210, r)}</g><g data-k="fn">${sgr(390, 540, 180, "#7ee787", 12)}${sgr(954, 804, 180, "#7ee787", 12)}</g><g data-k="fe">${sgr(548, 470, 245, "#ffb020", 6)}${sgr(796, 874, 245, "#ffb020", 6)}</g>
  <g data-k="departe">${P36(400, 520, r)}${P36(944, 520, r)}${sgr(336, 286, 520, "#ffb020", 6)}${sgr(1008, 1058, 520, "#ffb020", 6)}<path d="M480 520 H 864" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/></g>
  ${sgr(110, 190, 690, "#7ee787", 12)}${et(215, 703, LB("forța nucleară", "ядерная сила", "nuclear force"), "start")}${sgr(700, 780, 690, "#ffb020", 6)}${et(805, 703, LB("respingerea electrică", "электрическое отталкивание", "electric repulsion"), "start")}`); };
F["foto-bile"] = () => peste("fbi", `<g data-k="ghem"><ellipse class="inel" cx="546" cy="352" rx="238" ry="222" style="stroke:#fff"/></g><g data-k="sing"><circle class="inel" cx="845" cy="570" r="54" style="stroke:#ffd166"/><circle class="inel" cx="1000" cy="502" r="54" style="stroke:#ffd166"/></g>`);
F["foto-apa"] = () => peste("fap", `<g data-k="us"><path class="inel" d="M376 330 L 414 226 L 560 240 L 566 300 L 530 394 L 440 392 Z" style="stroke:#ffd166"/></g><g data-k="greu"><rect class="inel" x="778" y="472" width="184" height="146" rx="18" style="stroke:#ffd166"/></g><g data-k="apa"><path class="inel" d="M342 262 H 612 L 600 600 H 356 Z M734 262 H 1006 L 992 600 H 746 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-chadwick"] = () => { const s = (a, b, c, d) => (d ? `<path d="M${a} L${b}" stroke="rgba(5,14,40,.6)" stroke-width="9" stroke-linecap="round"/><path d="M${a} L${b}" stroke="${c}" stroke-width="5" stroke-dasharray="13 10" stroke-linecap="round"/>` : linF([a, b], c, 5)) + sgt(a, b, c);
  return peste("fch", `${DEF36}<g data-k="cil"><path class="inel" d="M156 262 L 246 252 L 560 296 L 576 370 L 538 470 L 470 470 L 200 420 L 158 370 Z" style="stroke:#ffd166"/></g><g data-k="neu">${s([540, 372], [650, 396], "#8fd3ff", 1)}${s([534, 388], [650, 440], "#8fd3ff", 1)}${N36(596, 384, 14)}${N36(590, 413, 14)}</g><g data-k="par"><path class="inel" d="M586 352 L 662 332 L 896 352 V 536 L 832 576 L 586 536 Z" style="stroke:#d2500f"/></g>
  <g data-k="pro">${s([780, 430], [925, 444], "#ff6b5e")}${s([770, 480], [925, 484], "#ff6b5e")}${P36(846, 437, 15)}${P36(846, 482, 15)}</g><g data-k="cam"><path class="inel" d="M914 382 L 1140 392 L 1168 420 L 1160 590 L 1110 604 L 920 576 Z" style="stroke:#ffd166"/></g>`); };
F["foto-stea"] = () => peste("fsn", `<g data-k="st"><circle class="inel" cx="672" cy="378" r="44" style="stroke:#ffd166"/></g><g data-k="fas"><path class="inel" d="M682 344 L 818 0 H 884 L 694 350 Z M646 408 L 480 756 H 534 L 662 410 Z" style="stroke:#fff"/></g><g data-k="neb"><ellipse class="inel" cx="690" cy="370" rx="410" ry="300" style="stroke:#ff9bd2"/></g>`);

/* 3.7 Radiațiile α, β, γ în câmp magnetic (B spre desen: α deviată spre stânga, β spre dreapta) */
/* ===== Tema 3.7 ===== */
/* Nucleu greu desenat ca un ghem de n bile (r = raza bilei) */
const ghem3 = (cx, cy, n, r, plus = -1) => { const L = []; for (let i = n - 1; i >= 0; i--) { const a = i * 2.39996, q = r * Math.sqrt(i); L.push((i * 7) % 5 < 2 || i === plus ? P36(cx + q * Math.cos(a), cy + q * Math.sin(a), r) : N36(cx + q * Math.cos(a), cy + q * Math.sin(a), r)); } return L.join(""); };
F["foto-placa"] = () => peste("fpl", `<g data-k="inv"><path class="inel" d="M498 156 L 760 238 L 580 578 L 294 456 Z" style="stroke:#fff"/></g><g data-k="sare"><ellipse class="inel" cx="526" cy="346" rx="84" ry="72"/></g><g data-k="dev"><path class="inel" d="M814 286 L 1094 378 L 940 722 L 632 596 Z" style="stroke:#8fd3ff"/><ellipse class="inel" cx="902" cy="440" rx="72" ry="50" style="stroke:#ffb020"/><ellipse class="inel" cx="838" cy="546" rx="72" ry="50" style="stroke:#ffb020"/></g>`);
F["foto-sopron"] = () => peste("fso", `<g data-k="vase"><path class="inel" d="M262 520 L 450 440 L 860 430 L 856 500 L 440 604 L 270 590 Z" style="stroke:#fff"/></g><g data-k="rad"><ellipse class="inel" cx="579" cy="555" rx="52" ry="36" style="stroke:#7ee787"/></g><g data-k="acop"><path class="inel" d="M770 100 L 862 66 L 872 80 L 786 122 Z M1062 40 L 1150 66 V 86 L 1066 54 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-minereu"] = () => peste("fme", `<g data-k="min"><path class="inel" d="M210 216 L 390 192 L 560 276 L 684 446 L 600 584 L 300 606 L 160 550 L 112 440 Z" style="stroke:#ffd166"/></g><g data-k="sonda"><path class="inel" d="M744 488 L 776 468 L 976 590 L 966 634 L 930 648 L 748 520 Z" style="stroke:#fff"/></g><g data-k="cad"><circle class="inel" cx="968" cy="258" r="116" style="stroke:#fff"/></g>`);
F["foto-camp"] = () => { const X = 672, Y = 486, ar = (L, c) => linF(L, c, 6) + varfF([6, 4, 3, 2, 1].map((k) => L[L.length - k]), .5, c, 2.1), q = (a, b, c) => Array.from({ length: 41 }, (_, i) => { const t = i / 40, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
  let xs = ""; for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) { const a = 222 + i * 90, b = 78 + j * 96; xs += `<path d="M${a - 11} ${b - 11} l22 22 m0 -22 l-22 22" stroke="#8fd3ff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`; }
  return peste("fcm", `${DEF36}<defs><linearGradient id="g37m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c6678"/><stop offset=".5" stop-color="#39414f"/><stop offset="1" stop-color="#222833"/></linearGradient></defs><g data-k="B"><rect x="150" y="28" width="1044" height="392" rx="22" fill="url(#g37m)" stroke="#8b95a8" stroke-width="3"/>${xs}${litP("S", 1150, 402, "#2b6fd6", 40)}</g>
  <g data-k="sursa">${IMG("s-plumb-bloc", 450, 446, 444, 306)}</g>
  <g data-k="a">${ar(q([X, Y + 14], [X - 4, 250], [510, 62]), "#ff9a4d")}${litP("α", 470, 88, "#d2500f", 54)}</g><g data-k="g">${ar([[X, Y + 14], [X, 380], [X, 250], [X, 180], [X, 120], [X, 90], [X, 74], [X, 66], [X, 60], [X, 56], [X, 54]], "#c9a6ff")}${litP("γ", X + 36, 92, "#6d28d9", 54)}</g><g data-k="b">${ar(q([X, Y + 14], [X + 14, 270], [1040, 206]), "#7ee0f5")}${litP("β", 1080, 222, "#0e7490", 54)}</g>`); };
F["foto-ecrane"] = () => { const L = (x1, x2, y, c, o = 1, w = 7) => `<g opacity="${o}">${linF([[x1, y], [x2, y]], c, w)}</g>`, v = (x, y, c) => varfF([0, 5, 10, 15, 20].map((k) => [x - 20 + k, y]), .5, c, 2), st = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" opacity=".35"/><path d="M${x - 13} ${y - 13} l26 26 m0 -26 l-26 26" stroke="#ff4b3e" stroke-width="7" stroke-linecap="round"/>`;
  return peste("fek", `${DEF36}<g data-k="a">${L(130, 524, 270, "#ff9a4d")}${v(330, 270, "#ff9a4d")}${st(530, 270)}${litP("α", 90, 288, "#d2500f", 54)}</g><g data-k="b">${L(130, 530, 380, "#5ad1ef")}${L(530, 596, 380, "#5ad1ef", .35)}${L(598, 792, 380, "#5ad1ef")}${v(330, 380, "#5ad1ef")}${v(710, 380, "#5ad1ef")}${st(798, 380)}${litP("β", 90, 398, "#0e7490", 54)}</g>
  <g data-k="g">${L(130, 530, 490, "#c9a6ff")}${L(530, 596, 490, "#c9a6ff", .35)}${L(598, 798, 490, "#c9a6ff")}${L(798, 866, 490, "#c9a6ff", .35)}${L(868, 1046, 490, "#c9a6ff")}${L(1046, 1194, 490, "#c9a6ff", .3)}${L(1196, 1300, 490, "#c9a6ff", 1, 2.5)}${v(330, 490, "#c9a6ff")}${v(710, 490, "#c9a6ff")}${v(960, 490, "#c9a6ff")}${v(1310, 490, "#c9a6ff")}${litP("γ", 90, 508, "#6d28d9", 54)}</g>
  ${et(530, 672, LB("hârtie", "бумага", "paper"))}${et(798, 672, LB("aluminiu", "алюминий", "aluminium"))}${et(1086, 672, LB("plumb", "свинец", "lead"))}`); };
F["foto-dezintegrari"] = () => { const sg3 = (x1, x2, y) => linF([[x1, y], [x2 - 14, y]], "#fff", 5) + varfF([20, 15, 10, 5, 0].map((k) => [x2 - k, y]), .5, "#fff", 1.9), pl = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" style="font:800 60px Inter,system-ui,sans-serif">+</text>`;
  return peste("fdz", `${DEF36}<g data-k="alfa">${ghem3(230, 172, 62, 13)}${sg3(390, 510, 180)}${ghem3(650, 172, 58, 13)}${pl(810, 200)}<g>${P36(912, 162, 24)}${N36(950, 168, 24)}${N36(918, 200, 24)}${P36(954, 204, 24)}</g>${sg3(1000, 1090, 183)}</g>
  <g data-k="na">${nucT(220, 350, 226, 88, "Ra", 58)}${nucT(640, 350, 222, 86, "Rn", 58)}${nucT(922, 350, 4, 2, "He", 58)}</g>
  <path d="M70 394 H 1274" stroke="#5a78b8" stroke-width="2" stroke-dasharray="10 10"/>
  <g data-k="beta">${ghem3(230, 540, 14, 22)}${sg3(390, 510, 540)}${ghem3(650, 540, 14, 22, 1)}${pl(810, 560)}${E36(930, 540, 17)}${sg3(970, 1140, 540)}</g>
  <g data-k="nb">${nucT(220, 710, 14, 6, "C", 58)}${nucT(640, 710, 14, 7, "N", 58)}${nucT(922, 710, 0, "−1", "e", 58)}</g>
  ${et(1210, 128, LB("α", "α", "α"))}${et(1210, 478, "β")}`); };
F["foto-caiet"] = () => peste("fca", `<g data-k="c"><path class="inel" d="M526 446 L 800 320 L 978 396 L 974 432 L 712 572 L 532 484 Z" style="stroke:#ffd166"/></g><g data-k="cut"><path class="inel" d="M342 434 L 836 232 L 1180 362 L 1172 440 L 690 716 L 346 512 Z" style="stroke:#8fd3ff"/></g>`);

/* 3.8 Fisiunea nucleului de uraniu */
/* ===== Tema 3.8 ===== */
const sgL = (x1, y1, x2, y2, c = "#fff", w = 5) => { const d = Math.hypot(x2 - x1, y2 - y1), p = (q) => [x2 - (x2 - x1) * q / d, y2 - (y2 - y1) * q / d]; return linF([[x1, y1], p(14)], c, w) + varfF([20, 15, 10, 5, 0].map(p), .5, c, 1.8); };
F["foto-masa"] = () => peste("fmh", `<g data-k="par"><path class="inel" d="M388 430 Q 400 394 550 394 Q 700 396 712 436 V 520 Q 690 598 548 600 Q 410 594 394 516 Z" style="stroke:#fff"/></g><g data-k="sti"><path class="inel" d="M210 246 H 660 V 210 L 850 212 V 440 H 660 V 390 L 330 490 L 214 440 Z" style="stroke:#8fd3ff"/></g><g data-k="amp"><path class="inel" d="M850 262 L 1306 280 L 1296 486 L 1100 530 L 850 488 Z" style="stroke:#ffd166"/></g>`);
F["foto-fisiune"] = () => { const Y = 340, g2 = (cx, cy, n, r) => ghem3(cx, cy, n, r);
  return peste("ffi", `${DEF36}<g data-k="n">${N36(70, Y, 17)}${sgL(98, Y, 172, Y, "#8fd3ff")}${et(30, 165, LB("neutron lent", "медленный нейтрон", "slow neutron"), "start")}</g>
  <g data-k="u">${g2(290, Y, 70, 12)}${nucT(270, Y + 175, 235, 92, "U", 58)}</g>${sgL(408, Y, 468, Y)}
  <g data-k="def">${g2(538, Y, 36, 12)}${g2(664, Y, 34, 12)}${g2(601, Y, 14, 12)}${nucT(590, Y + 175, 236, 92, "U", 58)}</g>
  <circle cx="800" cy="${Y}" r="78" fill="#ffd166" opacity=".16"/><circle cx="800" cy="${Y}" r="40" fill="#ffe9b0" opacity=".35"/>
  <g data-k="frag">${sgL(775, Y - 42, 905, Y - 128, "#ffb020")}${g2(1000, Y - 180, 42, 12)}${nucT(1130, Y - 160, 141, 56, "Ba", 58)}${sgL(775, Y + 42, 905, Y + 128, "#ffb020")}${g2(1000, Y + 180, 28, 12)}${nucT(1120, Y + 200, 92, 36, "Kr", 58)}</g>
  <g data-k="nn">${[-46, 0, 46].map((d) => sgL(850, Y + d * .3, 1130, Y + d * 1.1, "#8fd3ff", 4) + N36(1160, Y + d * 1.2, 17)).join("")}${et(1255, Y + 10, "3n")}</g>`); };
F["foto-domino"] = () => peste("fdo", `<g data-k="p1"><path class="inel" d="M634 520 L 726 526 L 716 694 L 616 684 Z" style="stroke:#ffd166"/></g><g data-k="p2"><path class="inel" d="M530 440 L 602 416 L 654 526 L 600 596 Z M742 418 L 814 444 L 748 598 L 690 560 Z" style="stroke:#7ee787"/></g><g data-k="toate"><path class="inel" d="M50 196 Q 660 60 1296 190 L 1272 324 Q 660 190 78 322 Z" style="stroke:#8fd3ff"/></g>`);
F["foto-pastile"] = () => peste("fpa", `<g data-k="pas"><path class="inel" d="M204 372 L 300 336 L 290 306 L 410 286 L 536 306 L 636 370 L 776 470 L 730 560 L 560 602 L 330 580 L 210 510 Z" style="stroke:#d2500f"/></g><g data-k="tub"><path class="inel" d="M468 240 L 496 150 L 640 124 L 1192 346 L 1238 450 L 984 544 L 474 282 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-bazin"] = () => peste("fbz", `<g data-k="zona"><path class="inel" d="M672 404 L 826 520 L 672 676 L 516 520 Z" style="stroke:#fff"/></g><g data-k="bare"><path class="inel" d="M470 306 H 502 L 540 526 H 512 Z M664 312 H 684 V 420 H 664 Z M842 368 H 862 L 828 526 H 808 Z" style="stroke:#ffd166"/></g><g data-k="lum"><ellipse class="inel" cx="590" cy="650" rx="70" ry="60" style="stroke:#7ee0f5"/><ellipse class="inel" cx="764" cy="650" rx="70" ry="60" style="stroke:#7ee0f5"/></g>`);
F["foto-reactor"] = () => { const tv = (d, c, w = 18) => `<path d="${d}" fill="none" stroke="rgba(5,14,40,.8)" stroke-width="${w + 7}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w * .22}" stroke-linejoin="round" opacity=".45"/>`;
  return peste("fre", `<defs><linearGradient id="g38o" x1="0" x2="1"><stop offset="0" stop-color="#4c566a"/><stop offset=".3" stop-color="#d5dce8"/><stop offset="1" stop-color="#4c566a"/></linearGradient><linearGradient id="g38f" x1="0" x2="1"><stop offset="0" stop-color="#8a2c00"/><stop offset=".4" stop-color="#ffb347"/><stop offset="1" stop-color="#8a2c00"/></linearGradient><linearGradient id="g38b" x1="0" x2="1"><stop offset="0" stop-color="#12161f"/><stop offset=".4" stop-color="#76819a"/><stop offset="1" stop-color="#12161f"/></linearGradient><linearGradient id="g38w" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3f9be0"/><stop offset="1" stop-color="#0f4f96"/></linearGradient><linearGradient id="g38v" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e3e9f2"/><stop offset=".5" stop-color="#8c97ab"/><stop offset="1" stop-color="#4c566a"/></linearGradient></defs>
  <g data-k="prot"><path d="M52 700 V 190 Q 52 60 256 60 Q 460 60 460 190 V 700 Z" fill="#131c31" stroke="#8b8f97" stroke-width="30"/><path d="M52 700 V 190 Q 52 60 256 60 Q 460 60 460 190 V 700 Z" fill="none" stroke="#b9bcc2" stroke-width="6" stroke-dasharray="4 26"/></g>
  <rect x="116" y="250" width="280" height="410" rx="60" fill="url(#g38o)" stroke="#1b2438" stroke-width="3"/><g data-k="mod"><rect x="134" y="300" width="244" height="342" rx="44" fill="url(#g38w)"/></g>
  <g data-k="comb">${[164, 236, 308].map((x) => `<rect x="${x}" y="390" width="38" height="210" rx="8" fill="#ff8a1f" opacity=".35"/><rect x="${x + 6}" y="396" width="26" height="198" rx="6" fill="url(#g38f)"/>`).join("")}</g>
  <g data-k="ctrl">${[210, 282].map((x) => `<rect x="${x}" y="130" width="18" height="330" rx="5" fill="url(#g38b)" stroke="#cfd8e6" stroke-width="1.5"/>`).join("")}</g>
  <g data-k="c1">${tv("M378 340 H 566 V 420", "#e5533d")}${tv("M566 500 V 590 H 378", "#3b82f6")}</g>
  <g data-k="gab"><path d="M520 640 V 270 Q 520 210 606 210 Q 692 210 692 270 V 640 Q 606 676 520 640 Z" fill="url(#g38o)" stroke="#1b2438" stroke-width="3"/><path d="M538 632 V 380 H 674 V 632 Q 606 654 538 632 Z" fill="url(#g38w)"/><path d="M538 376 V 280 Q 540 232 606 232 Q 672 232 674 280 V 376 Z" fill="#dfeaf6" opacity=".85"/>${tv("M524 420 H 648 V 470 H 562 V 520 H 648 V 590 H 524", "#e5533d", 13)}${[570, 610, 646].map((x, i) => `<circle cx="${x}" cy="${396 + i * 9}" r="${6 + i}" fill="#fff" opacity=".7"/>`).join("")}</g>
  ${tv("M606 214 V 160 H 800", "#dfe8f2")}
  <g data-k="turb"><path d="M800 122 L 960 70 V 270 L 800 214 Z" fill="url(#g38v)" stroke="#1b2438" stroke-width="3"/>${[826, 856, 886, 916, 942].map((x) => { const h = 34 + (x - 800) * .28; return `<path d="M${x} ${168 - h} V ${168 + h}" stroke="#1b2438" stroke-width="5" opacity=".55"/>`; }).join("")}<rect x="960" y="158" width="66" height="20" fill="url(#g38v)" stroke="#1b2438" stroke-width="2"/><rect x="1026" y="104" width="190" height="130" rx="22" fill="#2f7fbf" stroke="#1b2438" stroke-width="3"/><rect x="1026" y="116" width="190" height="24" rx="10" fill="#fff" opacity=".28"/><text x="1121" y="192" text-anchor="middle" fill="#fff" style="font:900 58px Inter,system-ui,sans-serif">G</text>${sgL(1218, 150, 1316, 150, "#ffd166", 5)}${sgL(1218, 190, 1316, 190, "#ffd166", 5)}</g>
  ${tv("M930 262 V 420", "#dfe8f2")}
  <g data-k="cond"><rect x="830" y="410" width="270" height="170" rx="30" fill="url(#g38o)" stroke="#1b2438" stroke-width="3"/><rect x="850" y="500" width="230" height="64" rx="16" fill="url(#g38w)"/>${tv("M1310 440 H 900 V 478 H 1310", "#38bdf8", 12)}${varfF([1296, 1301, 1306, 1311, 1316].map((x) => [x + 10, 478]), .5, "#38bdf8", 2)}</g>
  <g data-k="c2">${tv("M850 550 H 760 V 610 H 692", "#3b82f6")}</g>
  ${et(480, 316, "I")}${et(780, 140, "II")}${et(1160, 640, LB("apă din râu", "вода из реки", "river water"))}`); };
F["foto-turbine"] = () => peste("ftb", `<g data-k="tur"><path class="inel" d="M330 400 L 600 372 L 700 362 L 748 420 L 740 510 L 560 520 L 330 470 Z" style="stroke:#d2500f"/></g><g data-k="gen"><path class="inel" d="M736 384 L 990 370 Q 1090 370 1108 470 L 1104 560 L 980 582 L 730 536 Z" style="stroke:#1d5fd0"/></g><g data-k="abur"><path class="inel" d="M292 376 L 404 370 V 340 L 520 320 L 598 324 V 384 L 470 392 L 320 446 H 292 Z" style="stroke:#7a3cc4"/></g>`);
F["foto-centrala"] = () => peste("fce", `<g data-k="rea"><path class="inel" d="M408 440 V 360 Q 454 316 502 360 V 430 Z M540 480 V 382 Q 594 332 648 382 V 470 Z" style="stroke:#ffd166"/></g><g data-k="turn"><path class="inel" d="M866 264 H 1010 Q 996 400 1050 552 H 816 Q 876 400 866 264 Z M1036 246 H 1158 Q 1146 360 1180 480 H 1060 Z" style="stroke:#fff"/></g><g data-k="sala"><path class="inel" d="M640 384 L 700 364 L 790 374 V 432 L 700 440 L 648 430 Z" style="stroke:#7ee787"/></g>`);

/* 3.9 Fuziunea deuteriului cu tritiul */
/* ===== Tema 3.9 ===== */
F["foto-fuziune"] = () => peste("ffz", `${DEF36}<defs><radialGradient id="g39f"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd166" stop-opacity=".7"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs>
  <g data-k="d">${N36(190, 210, 34)}${P36(140, 210, 34)}${nucT(150, 330, 2, 1, "H", 60)}${et(210, 324, LB("deuteriu", "дейтерий", "deuterium"), "start")}</g>
  <g data-k="t">${N36(166, 492, 34)}${N36(192, 536, 34)}${P36(140, 536, 34)}${nucT(150, 660, 3, 1, "H", 60)}${et(210, 654, LB("tritiu", "тритий", "tritium"), "start")}</g>
  ${sgL(250, 196, 440, 270, "#fff", 6)}${sgL(250, 508, 430, 430, "#fff", 6)}
  <g data-k="ap"><circle cx="600" cy="374" r="170" fill="url(#g39f)"/>${N36(604, 340, 32)}${P36(560, 350, 32)}${N36(634, 380, 32)}${N36(570, 404, 32)}${P36(612, 412, 32)}</g>
  ${et(600, 580, LB("energie", "энергия", "energy"))}
  ${sgL(760, 330, 930, 250, "#ffb020", 6)}
  <g data-k="he">${P36(1010, 190, 34)}${N36(1060, 190, 34)}${N36(1010, 240, 34)}${P36(1060, 240, 34)}${nucT(1130, 220, 4, 2, "He", 60)}${et(1036, 330, LB("heliu", "гелий", "helium"))}</g>
  ${sgL(760, 420, 1040, 540, "#8fd3ff", 6)}<g data-k="n">${N36(1090, 562, 34)}${nucT(1170, 580, 1, 0, "n", 60)}${et(1100, 654, LB("neutron", "нейтрон", "neutron"))}</g>`);
F["foto-soare39"] = () => peste("fso", `<g data-k="act"><ellipse class="inel" cx="690" cy="306" rx="82" ry="58" style="stroke:#fff"/><ellipse class="inel" cx="755" cy="488" rx="92" ry="54" style="stroke:#fff"/></g><g data-k="pro"><path class="inel" d="M888 270 Q 930 130 1010 138 Q 1084 160 1070 240 Q 1040 300 960 322 Z" style="stroke:#7ee0f5"/></g><g data-k="sup"><circle class="inel" cx="672" cy="378" r="304" style="stroke:#ffd166"/></g>`);
F["foto-interior"] = () => { const cx = 672, cy = 378, R = 304, a0 = -.5, a1 = 1.9, p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  const ban = (r0, r1, f) => `<path d="M${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z" fill="${f}"/>`;
  const cel = Array.from({ length: 9 }, (_, i) => { const a = a0 + .15 + i * .2625, s = i % 2 ? 1 : -1, w = .105, x = (r, d) => p(r, a + s * d); return `<path d="M${x(222, -w)} L${x(284, -w)} Q${x(300, 0)} ${x(284, w)} L${x(232, w)}" fill="none" stroke="#fff1c9" stroke-width="4" opacity=".85" marker-end="url(#fin)"/>`; }).join("");
  const raz = Array.from({ length: 8 }, (_, i) => { const a = a0 + .16 + i * .297; return linF(undaL([[cx + 92 * Math.cos(a), cy + 92 * Math.sin(a)], [cx + 200 * Math.cos(a), cy + 200 * Math.sin(a)]], 5, 27), "#fff7d0", 3); }).join("");
  return peste("fin", `<defs><radialGradient id="g39c" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="80"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff6c2"/><stop offset="1" stop-color="#ffd84d"/></radialGradient><radialGradient id="g39r" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="213"><stop offset=".35" stop-color="#ffcf3f"/><stop offset="1" stop-color="#f58a1f"/></radialGradient><radialGradient id="g39k" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="304"><stop offset=".7" stop-color="#d9541a"/><stop offset="1" stop-color="#8f2408"/></radialGradient></defs>
  <path d="M${cx} ${cy} L${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} Z" fill="#3a0d03"/>
  <g data-k="conv">${ban(213, R - 5, "url(#g39k)")}${cel}</g><g data-k="rad">${ban(76, 213, "url(#g39r)")}${raz}</g><g data-k="nuc"><circle cx="${cx}" cy="${cy}" r="80" fill="url(#g39c)" stroke="#fff" stroke-width="2"/></g>
  <path d="M${p(R, a0)} L${p(78, a0)} M${p(78, a1)} L${p(R, a1)}" stroke="#ffe9b0" stroke-width="3" opacity=".8"/>
  ${et(1000, 590, LB("15 milioane °C", "15 миллионов °C", "15 million °C"), "start")}${et(1000, 640, LB("în centru", "в центре", "at the centre"), "start")}<path d="M990 578 L 730 412" stroke="#fff" stroke-width="3"/>
  ${et(330, 610, "6000 °C", "end")}${et(330, 660, LB("la suprafață", "на поверхности", "at the surface"), "end")}<path d="M344 604 L 440 550" stroke="#fff" stroke-width="3"/>`); };
F["foto-glob"] = () => peste("fgl", `<g data-k="el"><circle class="inel" cx="672" cy="328" r="60" style="stroke:#ffd166"/></g><g data-k="st"><circle class="inel" cx="672" cy="298" r="246" style="stroke:#fff"/></g>`);
F["foto-aurora39"] = () => peste("fau", `<g data-k="ver"><path class="inel" d="M10 60 L 210 120 L 460 220 L 600 260 L 610 330 L 500 370 L 380 320 L 180 210 L 10 130 Z" style="stroke:#7ee787"/></g><g data-k="vio"><path class="inel" d="M330 40 L 470 60 L 580 250 L 500 230 L 370 160 Z" style="stroke:#e08cff"/></g>`);
F["foto-ocean"] = () => peste("foc", `<g data-k="apa"><path class="inel" d="M532 296 Q 672 266 814 296 L 808 590 Q 672 664 540 590 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-tokamak"] = () => peste("fto", `<g data-k="pl"><path class="inel" d="M440 200 Q 300 260 326 400 Q 350 520 440 560 Z M906 190 Q 1040 260 1020 400 Q 990 520 906 550 Z" style="stroke:#fff"/></g><g data-k="col"><path class="inel" d="M452 200 Q 672 150 890 200 V 520 Q 672 580 452 520 Z" style="stroke:#7ee0f5"/></g><g data-k="div"><path class="inel" d="M290 610 Q 340 540 420 552 L 390 610 Q 480 700 672 706 Q 860 700 954 610 L 920 552 Q 1010 540 1058 620 Q 1010 750 672 752 Q 330 750 290 610 Z" style="stroke:#ffd166"/></g>`);
F["foto-nebuloasa"] = () => peste("fne", `<g data-k="st"><circle class="inel" cx="790" cy="330" r="62" style="stroke:#fff"/><circle class="inel" cx="484" cy="470" r="52" style="stroke:#fff"/></g><g data-k="pr"><path class="inel" d="M680 430 L 780 430 L 770 600 L 700 640 Z" style="stroke:#ffd166"/></g>`);

/* 3.10 Puterea de pătrundere a radiațiilor */
/* ===== Tema 3.10 ===== */
F["foto-protectie"] = () => { const pl = (x, w, g, y0 = 110, y1 = 640, d = 26) => `<path d="M${x + w} ${y0} l${d} -${d} V${y1 - d} l-${d} ${d} Z" fill="${g[2]}"/><path d="M${x} ${y0} l${d} -${d} h${w} l-${d} ${d} Z" fill="${g[0]}"/><rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="${g[1]}"/>`;
  const a4 = (x, y) => P36(x - 12, y - 12, 15) + N36(x + 12, y - 12, 15) + N36(x - 12, y + 12, 15) + P36(x + 12, y + 12, 15);
  return peste("fpr", `${DEF36}<defs><linearGradient id="g310s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#98a3b6"/><stop offset=".5" stop-color="#4b566b"/><stop offset="1" stop-color="#222b3b"/></linearGradient><linearGradient id="g310a" x1="0" x2="1"><stop offset="0" stop-color="#8f9bad"/><stop offset=".4" stop-color="#eef3f9"/><stop offset="1" stop-color="#8f9bad"/></linearGradient><linearGradient id="g310p" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8b93a3"/><stop offset=".35" stop-color="#5a6272"/><stop offset="1" stop-color="#333a48"/></linearGradient></defs>
  <g data-k="sursa"><rect x="40" y="110" width="190" height="530" rx="22" fill="url(#g310s)" stroke="#0b1326" stroke-width="4"/>${[200, 375, 550].map((y) => `<rect x="150" y="${y - 24}" width="82" height="48" fill="#070d1c"/>`).join("")}<circle cx="150" cy="375" r="26" fill="#ffd166" opacity=".35"/><circle cx="150" cy="375" r="13" fill="#ffe9a8"/><circle cx="150" cy="200" r="13" fill="#ffe9a8"/><circle cx="150" cy="550" r="13" fill="#ffe9a8"/></g>
  <g data-k="gama">${linF(undaL([[240, 550], [930, 550]], 17, 46), "#ffd166", 5)}</g>
  <g data-k="beta">${sgL(300, 375, 690, 375, "#6ff0dd", 3)}${[290, 390, 560, 650].map((x) => E36(x, 375, 15)).join("")}</g>
  <g data-k="alfa">${sgL(300, 200, 440, 200, "#ff9b8f", 3)}${a4(290, 200)}${a4(372, 200)}</g>
  <g data-k="hartie">${pl(450, 7, ["#fff", "#f6f1e2", "#ddd3b8"])}</g><g data-k="al">${pl(700, 26, ["#fff", "url(#g310a)", "#76839a"])}</g>
  <g data-k="pb">${pl(930, 170, ["#a7afbd", "url(#g310p)", "#262c38"])}</g>
  <g opacity=".55">${linF(undaL([[1128, 550], [1290, 550]], 7, 46), "#ffd166", 3)}</g>
  ${linF([[457, 375], [500, 375]], "#6ff0dd", 3)}
  ${litP("α", 330, 158, "#d8322f", 50)}${litP("β", 340, 335, "#0f8f80", 50)}${litP("γ", 340, 508, "#c27a00", 50)}
  ${et(456, 700, LB("hârtie", "бумага", "paper"))}${et(716, 700, LB("aluminiu", "алюминий", "aluminium"))}${et(1024, 700, LB("plumb", "свинец", "lead"))}`); };
F["foto-dozimetru"] = () => peste("fdz", `<g data-k="ecr"><path class="inel" d="M578 282 L 712 252 L 748 344 L 610 382 Z" style="stroke:#fff"/></g><g data-k="det"><path class="inel" d="M536 118 Q 580 86 618 100 L 642 186 L 566 212 Z" style="stroke:#7ee0f5"/></g>`);
F["foto-fond"] = () => peste("fnd", `<g data-k="casa"><path class="inel" d="M116 474 L 226 412 L 400 398 L 480 464 L 520 520 L 506 580 L 306 612 L 130 580 Z" style="stroke:#ffd166"/></g>`);
F["foto-celula"] = () => peste("fcl", `<g data-k="geam"><path class="inel" d="M326 42 L 1030 136 L 1024 600 L 340 712 Z" style="stroke:#fff"/></g><g data-k="cont"><path class="inel" d="M618 484 H 680 V 588 H 618 Z" style="stroke:#d2500f"/></g><g data-k="man"><path class="inel" d="M112 308 L 256 310 L 256 466 L 176 530 L 124 530 Z M1086 322 L 1240 300 L 1262 460 L 1230 470 L 1090 424 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-adapost"] = () => peste("fad", `<g data-k="sub"><path class="inel" d="M394 432 L 1078 426 L 1080 626 L 860 640 L 640 662 L 396 676 Z" style="stroke:#ffd166"/></g>`);
F["foto-medicina"] = () => peste("fmd", `<g data-k="det"><path class="inel" d="M648 262 L 850 246 L 874 300 L 850 322 L 660 334 Z M700 470 L 840 462 L 872 500 L 840 534 L 706 530 Z" style="stroke:#d2500f"/></g><g data-k="masa"><path class="inel" d="M198 512 L 690 444 L 740 470 L 736 500 L 260 610 L 200 576 Z" style="stroke:#1d5fd0"/></g>`);
F["foto-seminte"] = () => peste("fsm", `<g data-k="v"><path class="inel" d="M150 170 L 420 140 L 756 190 L 700 500 L 210 510 Z" style="stroke:#1d5fd0"/></g><g data-k="n"><path class="inel" d="M724 300 L 1010 262 L 1164 330 L 1120 450 L 760 460 Z" style="stroke:#d2500f"/></g>`);

/* ===== Desenele capitolului I „Optica geometrică” (clasa a IX-a) ===== */
const cota = (x1, x2, y, t) => `<path class="st2" d="M${x1} ${y - 8} V${y + 8} M${x2} ${y - 8} V${y + 8}"/><line class="st2" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><text class="tx it" x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle">${t}</text>`;
/* rază de lumină cu săgeată la mijloc; cls „st5” = raza reală, „st5 dash” = prelungire */
const rz = (p, x1, y1, x2, y2, cls = "st5", sag = true) => { [x1, y1, x2, y2] = [x1, y1, x2, y2].map(Number); return `<path class="${cls}" style="fill:none" d="M${x1} ${y1} L${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)} L${x2} ${y2}"${sag ? ` marker-mid="url(#${p}r)"` : ""}/>`; };
const prel = (x1, y1, x2, y2) => `<line class="st5 dash" style="stroke-width:1.6;opacity:.8" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const axa = (x1, x2, y) => `<line class="st2" style="stroke-width:1.5" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
const norm = (x, y1, y2) => `<line class="st2 dash" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>`;
const pf = (x, y, t, dy = 22) => `<circle class="fl-k" cx="${x}" cy="${y}" r="3.5"/><text class="tx sm" x="${x}" y="${y + dy}" text-anchor="middle">${t}</text>`;
/* lentilă: convergentă (biconvexă) sau divergentă (biconcavă), centrată în (x, y), înaltă 2h */
const lentila = (x, y, h, conv) => conv
  ? `<path class="fl-c" style="stroke:var(--c4);stroke-width:2;opacity:.9" d="M${x} ${y - h} Q${x + 26} ${y} ${x} ${y + h} Q${x - 26} ${y} ${x} ${y - h}z"/>`
  : `<path class="fl-c" style="stroke:var(--c4);stroke-width:2;opacity:.9" d="M${x - 12} ${y - h} L${x + 12} ${y - h} Q${x + 2} ${y} ${x + 12} ${y + h} L${x - 12} ${y + h} Q${x - 2} ${y} ${x - 12} ${y - h}z"/>`;
/* obiect (săgeată verticală) de la (x, y0) la (x, y1) */
const obiect = (p, x, y0, y1, cls = "st1", c = "k") => `<line class="${cls}" style="stroke-width:3" x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" marker-end="url(#${p}${c})"/>`;
const arcU = (cx, cy, r, a1, a2) => arcS(cx, cy, r, a1 * Math.PI / 180, a2 * Math.PI / 180, "st2", "stroke-width:1.8");
const lblU = (cx, cy, r, a, t, cls = "tx it") => `<text class="${cls}" x="${(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1)}" y="${(cy + r * Math.sin(a * Math.PI / 180) + 7).toFixed(1)}" text-anchor="middle">${t}</text>`;

/* 1.1 Legile reflexiei */
F["foto-reflexie"] = () => { const O = [672, 432], L = 430, U = 45, un = (r, a) => [O[0] + r * Math.sin(a * Math.PI / 180), O[1] - r * Math.cos(a * Math.PI / 180)], A = un(L, -U), B = un(L, U);
  const fas = (P, Q, id) => `<path d="M${P} L${Q}" stroke="#ff2d2d" stroke-width="22" opacity=".18" stroke-linecap="round"/><path d="M${P} L${Q}" stroke="#ff5a4d" stroke-width="9" stroke-linecap="round"/><path d="M${P} L${Q}" stroke="#ffe3df" stroke-width="3" stroke-linecap="round"/>`;
  const mij = (P, Q) => { const s = (t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; return varfF([.44, .455, .47, .485, .5].map(s), .5, "#ffd9d4", 2.2); };
  const arc = (r, a, b, c) => { const p = un(r, a), q = un(r, b); return `<path d="M${p} A${r} ${r} 0 0 1 ${q}" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="10"/><path d="M${p} A${r} ${r} 0 0 1 ${q}" fill="none" stroke="${c}" stroke-width="5"/>`; };
  return peste("frf", `<defs><linearGradient id="g11l" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2b3140"/><stop offset=".35" stop-color="#b8c2d2"/><stop offset="1" stop-color="#1c212c"/></linearGradient></defs>
  <g data-k="ogl"><path class="inel" d="M407 360 L 936 360 L 1017 514 L 328 514 Z" style="stroke:#8fd3ff"/></g>
  <g data-k="norm">${linie11(O, un(390, 0))}</g>
  <g data-k="inc">${fas(A, O)}${mij(A, O)}<g transform="translate(${A}) rotate(45)"><rect x="-120" y="-24" width="124" height="48" rx="10" fill="url(#g11l)" stroke="#0b1326" stroke-width="3"/><rect x="0" y="-13" width="14" height="26" fill="#d9a441"/></g></g>
  <g data-k="refl">${fas(O, B)}${mij(O, B)}</g>
  <g data-k="alfa">${arc(130, -U, 0, "#ffd166")}${litP("α", ...un(92, -23).map((v, i) => v + (i ? 14 : 0)), "#c27a00", 46)}</g><g data-k="beta">${arc(144, 0, U, "#7ee0f5")}${litP("β", ...un(100, 23).map((v, i) => v + (i ? 14 : 0)), "#0b76b8", 46)}</g>
  <circle cx="${O[0]}" cy="${O[1]}" r="16" fill="#ff5a4d" opacity=".5"/><circle cx="${O[0]}" cy="${O[1]}" r="7" fill="#fff"/>
  ${litP("A", 420, 96, "#c21f1f", 44)}${litP("B", B[0] + 34, B[1] + 6, "#c21f1f", 44)}${litP("C", 708, 60, "#33415e", 44)}${litP("O", 672, 494, "#33415e", 40)}`); };
const linie11 = (P, Q, c = "#fff") => `<path d="M${P} L${Q}" stroke="rgba(5,14,40,.6)" stroke-width="8" stroke-dasharray="16 12"/><path d="M${P} L${Q}" stroke="${c}" stroke-width="4" stroke-dasharray="16 12"/>`;

/* 1.1 Imaginea unei surse punctiforme în oglinda plană */
F["foto-oglindaPlana"] = () => { const S = [392, 250], S1 = [952, 250], X = 672, OC = [168, 594], OU = Math.atan2(250 - 594, 952 - 168), ol = (x, y) => [OC[0] + x * Math.cos(OU) - y * Math.sin(OU), OC[1] + x * Math.sin(OU) + y * Math.cos(OU)], E = [ol(100, -30), ol(100, 30)], H = E.map((e) => [X, S1[1] + (e[1] - S1[1]) * (S1[0] - X) / (S1[0] - e[0])]);
  const cot = (a, b) => `<path d="M${a} 128 V 172 M${b} 128 V 172 M${a} 150 H ${b}" stroke="#fff" stroke-width="3"/><text x="${(a + b) / 2}" y="136" text-anchor="middle" fill="#fff" style="font:italic 700 40px 'Times New Roman',serif">d</text>`;
  return peste("fop", `<defs><radialGradient id="g11s"><stop offset="0" stop-color="#fffbe6"/><stop offset=".25" stop-color="#ffd166"/><stop offset="1" stop-color="#ff9d1a" stop-opacity="0"/></radialGradient><linearGradient id="g11o" x1="0" x2="1"><stop offset="0" stop-color="#f2fbff"/><stop offset=".3" stop-color="#9fc4d8"/><stop offset="1" stop-color="#40596b"/></linearGradient><radialGradient id="g11g" cx=".62" cy=".36" r=".72"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eef0f4"/><stop offset="1" stop-color="#a9a7b4"/></radialGradient><linearGradient id="g11r" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1d5475"/><stop offset=".5" stop-color="#63b1dc"/><stop offset="1" stop-color="#1d5475"/></linearGradient></defs>
  <g data-k="ogl"><rect x="${X}" y="40" width="20" height="676" rx="3" fill="url(#g11o)"/></g>
  <g data-k="prel">${H.map((h) => linie11(h, S1, "#c9d6ea")).join("")}<circle cx="${S1[0]}" cy="${S1[1]}" r="62" fill="url(#g11s)" opacity=".45"/><circle cx="${S1[0]}" cy="${S1[1]}" r="13" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="7 5"/><text x="${S1[0] + 34}" y="${S1[1] - 20}" fill="#fff" style="font:italic 700 46px 'Times New Roman',serif">S<tspan dy="12" font-size="28">1</tspan></text></g>
  <g data-k="raze">${H.map((h) => { const p = (q) => [S[0] + (h[0] - S[0]) * q, S[1] + (h[1] - S[1]) * q]; return linF([S, h], "#ffb020", 5) + varfF([.62, .64, .665, .69, .715].map(p), .5, "#ffb020", 1.7); }).join("")}</g>
  <g data-k="refl">${H.map((h, i) => { const p = (q) => [h[0] + (E[i][0] - h[0]) * q, h[1] + (E[i][1] - h[1]) * q]; return linF([h, E[i]], "#7ee787", 5) + varfF([.36, .375, .39, .405, .42].map(p), .5, "#7ee787", 1.7); }).join("")}</g>
  <g data-k="dist"><path d="M${S} H ${S1[0]}" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 8" opacity=".7"/>${cot(S[0], X)}${cot(X + 1, S1[0])}</g>
  <g data-k="sursa"><circle cx="${S[0]}" cy="${S[1]}" r="66" fill="url(#g11s)"/><circle cx="${S[0]}" cy="${S[1]}" r="12" fill="#fffbe6"/><text x="${S[0] - 40}" y="${S[1] - 20}" text-anchor="end" fill="#fff" style="font:italic 700 46px 'Times New Roman',serif">S</text></g>
  <g transform="translate(${OC}) rotate(${OU * 180 / Math.PI})"><circle r="106" fill="url(#g11g)" stroke="#8d97a8" stroke-width="2"/>
    <path d="M-96 -14 Q -60 -30 -30 -18 M-90 22 Q -58 24 -34 40 M-60 -18 Q -46 -36 -26 -40" fill="none" stroke="#d98a86" stroke-width="2" opacity=".55"/>
    <path d="M84 -62 Q 152 0 84 62 Z" fill="#cfe9f7" opacity=".38"/><path d="M84 -62 Q 152 0 84 62" fill="none" stroke="#e9f7ff" stroke-width="4"/>
    <ellipse cx="86" cy="0" rx="17" ry="58" fill="url(#g11r)" stroke="#12344a" stroke-width="3"/><ellipse cx="91" cy="0" rx="10" ry="30" fill="#03070f"/><ellipse cx="100" cy="-24" rx="5" ry="10" fill="#fff" opacity=".9"/></g>
  ${et(714, 696, LB("oglinda plană", "плоское зеркало", "plane mirror"), "start")}`); };
F["foto-lac"] = () => peste("flc", `<g data-k="mun"><path class="inel" d="M126 164 L 240 124 L 420 104 L 520 124 L 660 200 L 870 198 L 1040 232 L 800 330 L 640 348 L 480 270 L 330 246 Z" style="stroke:#fff"/></g><g data-k="img"><path class="inel" d="M160 600 L 300 640 L 500 640 L 700 540 L 880 552 L 1030 512 L 800 410 L 620 404 L 480 500 Z" style="stroke:#7ee0f5"/></g>`);
F["foto-lumanare"] = () => peste("flu", `<g data-k="lum"><path class="inel" d="M424 380 L 498 276 L 520 276 L 588 380 V 640 L 600 660 L 420 660 Z" style="stroke:#ffd166"/></g><g data-k="img"><path class="inel" d="M784 326 L 844 236 L 862 236 L 916 326 L 910 536 L 784 536 Z" style="stroke:#7ee0f5"/></g><g data-k="ogl"><path class="inel" d="M676 78 L 994 98 L 980 632 L 672 576 Z" style="stroke:#fff"/></g>`);
F["foto-difuza"] = () => peste("fdf", `<g data-k="foi"><path class="inel" d="M168 284 Q 420 180 502 238 Q 620 170 816 188 L 1000 520 Q 760 510 622 602 Q 460 560 220 668 Z" style="stroke:#1d5fd0"/></g><g data-k="ogl"><ellipse class="inel" cx="1134" cy="262" rx="126" ry="156" transform="rotate(12 1134 262)" style="stroke:#ffd166"/></g>`);
F["foto-bicicleta"] = () => peste("fbi", `<g data-k="cat">${[[1010, 418, 34], [1006, 516, 26], [680, 440, 22], [786, 492, 22]].map(([a, b, r]) => `<circle class="inel" cx="${a}" cy="${b}" r="${r}" style="stroke:#ffd166"/>`).join("")}</g><g data-k="ves"><path class="inel" d="M756 262 L 800 234 L 832 400 L 780 442 L 754 340 Z" style="stroke:#fff"/></g>`);


/* 1.3 Lentila convergentă și lentila divergentă */
F.lentile = () => {
  const yc = 140, ya = [80, 110, 170, 200], yb = [110, 125, 155, 170];
  const conv = ya.map((y) => rz("le", 40, y, 180, y) + rz("le", 180, y, 330, (140 + (y - 140) * (1 - 150 / 90)).toFixed(1))).join("");
  const div = yb.map((y) => rz("le", 390, y, 520, y) + rz("le", 520, y, 690, (140 + (y - 140) * (260 / 90)).toFixed(1)) + prel(520, y, 430, 140)).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Lentila convergentă strânge razele paralele în focarul ei; lentila divergentă le împrăștie, iar prelungirile lor trec prin focarul virtual">${def("le")}
  <g data-k="conv">${axa(30, 340, yc)}${conv}${lentila(180, yc, 90, true)}<text class="tx sm" x="180" y="255" text-anchor="middle">lentila convergentă</text></g>
  <g data-k="fc">${pf(270, yc, "F")}${pf(90, yc, "F")}<text class="tx sm" x="196" y="134">O</text></g>
  <g data-k="div">${axa(380, 700, yc)}${div}${lentila(520, yc, 90, false)}<text class="tx sm" x="520" y="255" text-anchor="middle">lentila divergentă</text></g>
  <g data-k="fd">${pf(430, yc, "F", -12)}${pf(610, yc, "F", -12)}</g></svg>`;
};

/* 1.4 Construcția imaginii în lentila convergentă (F < d < 2F) */
F.imagineLentila = () => `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Obiectul AB aflat între F și 2F dă o imagine reală, răsturnată și mărită A1B1; d și f sunt distanțele obiectului și imaginii până la lentilă">${def("il")}
  ${axa(40, 690, 140)}${lentila(300, 140, 125, true)}${pf(200, 140, "F")}${pf(400, 140, "F")}${pf(100, 140, "2F")}${pf(500, 140, "2F")}<text class="tx sm" x="318" y="134">O</text>
  <g data-k="obj">${obiect("il", 150, 140, 82)}<text class="tx" x="150" y="162" text-anchor="middle">A</text><text class="tx" x="138" y="80" text-anchor="end">B</text><text class="tx it" x="132" y="122" text-anchor="end">h</text></g>
  <g data-k="r1">${rz("il", 150, 80, 300, 80)}${rz("il", 300, 80, 600, 260)}</g>
  <g data-k="r2">${rz("il", 150, 80, 300, 140)}${rz("il", 300, 140, 600, 260)}</g>
  <g data-k="r3">${rz("il", 150, 80, 300, 260)}${rz("il", 300, 260, 600, 260)}</g>
  <g data-k="img">${obiect("il", 600, 140, 254, "st4", "b")}<text class="tx" x="606" y="132">A<tspan dy="6" font-size="13">1</tspan></text><text class="tx" x="612" y="276">B<tspan dy="6" font-size="13">1</tspan></text><text class="tx it" x="618" y="206">H</text></g>
  <g data-k="cd">${cota(150, 300, 214, "d")}</g>
  <g data-k="cf">${cota(300, 600, 34, "f")}</g></svg>`;

/* 1.5 Oglinda concavă și oglinda convexă */
F.oglinziSferice = () => {
  const arc = (cx, a1, a2) => { let d = ""; for (let a = a1; a <= a2 + 1e-9; a += 2) { const t = a * Math.PI / 180; d += (a === a1 ? "M" : "L") + (cx + 180 * Math.cos(t)).toFixed(1) + " " + (140 + 180 * Math.sin(t)).toFixed(1); } return `<path class="st1" style="fill:none;stroke-width:4" d="${d}"/>`; };
  const conc = [95, 115, 165, 185].map((y) => { const x = (120 + Math.sqrt(180 * 180 - (y - 140) ** 2)).toFixed(1); const xe = 150, ye = (140 + (y - 140) * (xe - 210) / (x - 210)).toFixed(1); return rz("os", 30, y, x, y) + rz("os", x, y, xe, ye); }).join("");
  const conv = [110, 125, 155, 170].map((y) => { const x = (620 - Math.sqrt(180 * 180 - (y - 140) ** 2)).toFixed(1); const ye = (140 + (y - 140) * (530 - 370) / (530 - x)).toFixed(1); return rz("os", 370, y, x, y) + rz("os", x, y, 370, ye) + prel(x, y, 530, 140); }).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Oglinda concavă adună razele paralele în focarul real F; oglinda convexă le împrăștie, iar prelungirile lor trec prin focarul virtual">${def("os")}
  <g data-k="conc">${axa(20, 320, 140)}${arc(120, -36, 36)}${conc}<text class="tx sm" x="250" y="268" text-anchor="middle">oglinda concavă</text></g>
  <g data-k="fconc">${pf(210, 140, "F")}${pf(120, 140, "O")}${pf(300, 140, "V")}</g>
  <g data-k="conv">${axa(360, 700, 140)}${arc(620, 146, 214)}${conv}<text class="tx sm" x="470" y="268" text-anchor="middle">oglinda convexă</text></g>
  <g data-k="fconv">${pf(530, 140, "F", -12)}${pf(620, 140, "O", -12)}${pf(440, 140, "V", 22)}</g></svg>`;
};

/* 1.6 Lupa: imaginea virtuală, dreaptă și mărită */
F.lupa = () => `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Obiectul AB este între lupă și focarul ei; ochiul vede imaginea A1B1 virtuală, dreaptă și mărită">${def("lu")}
  ${axa(120, 640, 160)}${lentila(360, 160, 110, true)}${pf(260, 160, "F")}${pf(460, 160, "F")}<text class="tx sm" x="376" y="154">O</text>
  <g data-k="obj">${obiect("lu", 300, 160, 112)}<text class="tx" x="300" y="182" text-anchor="middle">A</text><text class="tx" x="290" y="108" text-anchor="end">B</text></g>
  <g data-k="r1">${rz("lu", 300, 110, 360, 110)}${rz("lu", 360, 110, 560, 210)}${prel(360, 110, 210, 35)}</g>
  <g data-k="r2">${rz("lu", 300, 110, 360, 160)}${rz("lu", 360, 160, 480, 260)}${prel(360, 160, 210, 35)}</g>
  <g data-k="img"><line class="st4 dash" style="stroke-width:3" x1="210" y1="160" x2="210" y2="42"/><polygon points="210,32 203,46 217,46" class="mk4" style="opacity:.8"/><text class="tx" x="210" y="182" text-anchor="middle">A<tspan dy="6" font-size="13">1</tspan></text><text class="tx" x="198" y="32" text-anchor="end">B<tspan dy="6" font-size="13">1</tspan></text></g>
  <g data-k="ochi"><path class="st1" style="fill:none;stroke-width:2.5" d="M600 196 Q630 176 660 196 Q630 216 600 196z"/><circle class="fl-k" cx="630" cy="196" r="6"/><text class="tx sm" x="630" y="236" text-anchor="middle">ochiul</text></g></svg>`;

/* 1.7 Structura ochiului */
F.ochi = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Secțiunea ochiului: corneea, irisul cu pupila, cristalinul, mușchii, umoarea sticloasă, retina și nervul optic">${def("oc")}
  <g data-k="scl"><circle cx="360" cy="150" r="115" class="fl-w" style="stroke-width:3"/></g>
  <g data-k="umoare"><circle cx="372" cy="150" r="100" fill="#5ab4e6" style="opacity:.12"/></g>
  <g data-k="retina"><path style="fill:none;stroke:#e0571a;stroke-width:6;opacity:.75" d="M${(360 + 112 * Math.cos(-1.1)).toFixed(1)} ${(150 + 112 * Math.sin(-1.1)).toFixed(1)} A112 112 0 0 1 ${(360 + 112 * Math.cos(1.1)).toFixed(1)} ${(150 + 112 * Math.sin(1.1)).toFixed(1)}"/></g>
  <g data-k="nerv"><path class="fl-y" style="opacity:.85" d="M470 132 L560 120 L560 180 L470 168z"/></g>
  <g data-k="cornee"><path style="fill:none;stroke:var(--c4);stroke-width:4" d="M262 92 Q214 150 262 208"/></g>
  <g data-k="iris"><line style="stroke:#7a5230;stroke-width:7" x1="272" y1="92" x2="272" y2="128"/><line style="stroke:#7a5230;stroke-width:7" x1="272" y1="172" x2="272" y2="208"/></g>
  <g data-k="cristalin"><ellipse cx="292" cy="150" rx="17" ry="44" class="fl-c" style="stroke:var(--c4);stroke-width:2"/></g>
  <g data-k="muschi"><line class="st2" style="stroke-width:3" x1="292" y1="106" x2="300" y2="62"/><line class="st2" style="stroke-width:3" x1="292" y1="194" x2="300" y2="238"/></g>
  <g data-k="raze">${rz("oc", 60, 110, 272, 125)}${rz("oc", 272, 125, 474, 150)}${rz("oc", 60, 190, 272, 175)}${rz("oc", 272, 175, 474, 150)}</g></svg>`;

/* 1.7 Miopia și hipermetropia, corectate cu ochelari (pe pași) */
F.defecte = () => {
  const ochi = (cx) => `<circle cx="${cx}" cy="140" r="72" class="fl-w"/><path style="fill:none;stroke:#e0571a;stroke-width:5;opacity:.75" d="M${cx + 40} ${140 - 60} A72 72 0 0 1 ${cx + 40} ${140 + 60}"/><ellipse cx="${cx - 52}" cy="140" rx="10" ry="30" class="fl-c" style="stroke:var(--c4);stroke-width:2"/>`;
  const dr = (pts) => pts.slice(1).map((q, i) => rz("dv", pts[i][0], pts[i][1], q[0], q[1], "st5", i === 0)).join("");
  const sim = (pts) => dr(pts) + dr(pts.map(([x, y]) => [x, 280 - y]));
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="La miopie imaginea se formează în fața retinei și se corectează cu lentile divergente; la hipermetropie se formează în spatele retinei și se corectează cu lentile convergente">${def("dv")}
  <g data-k="ochiM">${ochi(200)}<text class="tx sm" x="200" y="238" text-anchor="middle">miopie</text></g>
  <g data-k="razeM">${sim([[10, 112], [148, 112], [222, 140]])}<circle class="fl-k" cx="222" cy="140" r="4"/></g>
  <g data-k="corM">${lentila(48, 140, 44, false)}${sim([[10, 120], [48, 120], [148, 110], [272, 140]])}<circle class="fl-k" cx="272" cy="140" r="4"/><text class="tx sm c4" x="8" y="206">lentilă divergentă</text></g>
  <g data-k="ochiH">${ochi(560)}<text class="tx sm" x="560" y="238" text-anchor="middle">hipermetropie</text></g>
  <g data-k="razeH">${sim([[370, 112], [508, 112], [632, 135]])}${prel(632, 135, 660, 140)}${prel(632, 145, 660, 140)}<circle class="fl-k" cx="660" cy="140" r="4"/></g>
  <g data-k="corH">${lentila(408, 140, 44, true)}${sim([[370, 108], [408, 108], [508, 120], [632, 140]])}<circle class="fl-k" cx="632" cy="140" r="4"/><text class="tx sm c4" x="408" y="206" text-anchor="middle">lentilă convergentă</text></g></svg>`;
};

/* 1.8 Dispersia luminii albe în prismă */
F.prisma = () => {
  const COL = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#29b6f6", "#3949ab", "#8e24aa"];
  const fan = COL.map((c, i) => `<line x1="385" y1="149" x2="668" y2="${(112 + i * 15).toFixed(1)}" style="stroke:${c};stroke-width:4;opacity:.9"/>`).join("");
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Prisma descompune lumina albă în spectru: roșul se abate cel mai puțin, violetul cel mai mult">${def("pr")}
  <g data-k="alb"><line x1="40" y1="176" x2="270" y2="158" style="stroke:#c9d1dc;stroke-width:6"/><text class="tx sm" x="60" y="206">lumină albă</text></g>
  <g data-k="prisma"><polygon points="330,50 230,230 430,230" class="fl-c" style="stroke:var(--s1);stroke-width:2.5;opacity:.85"/><line x1="270" y1="158" x2="385" y2="149" style="stroke:#c9d1dc;stroke-width:5"/><text class="tx" x="330" y="40" text-anchor="middle">A</text><text class="tx" x="220" y="248" text-anchor="middle">B</text><text class="tx" x="440" y="248" text-anchor="middle">C</text></g>
  <g data-k="spectru">${fan}<rect x="668" y="100" width="12" height="120" class="fl-k" style="opacity:.8"/><text class="tx sm" x="674" y="240" text-anchor="middle">ecran</text></g>
  <g data-k="rosu"><text class="tx sm" x="650" y="104" text-anchor="end" style="fill:#e53935">roșu</text></g>
  <g data-k="violet"><text class="tx sm" x="650" y="222" text-anchor="end" style="fill:#8e24aa">violet</text></g></svg>`;
};


/* ===== Tema 1.2 ===== */
const las12 = (p, o = 1) => `<g opacity="${o}">${[[18, .16], [10, .3], [5, 1]].map(([w, a]) => `<polyline points="${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${w === 5 ? "#ff6a55" : "#ff2a1a"}" stroke-opacity="${a}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`, vf12 = (x, y, u) => `<path d="M-16 -13 L16 0 L-16 13 Z" fill="#ffd9d2" transform="translate(${x} ${y}) rotate(${u})"/>`;
F["foto-lingurita12"] = () => peste("fli12", "");
F["foto-sticla12"] = () => { const O = [672, 226], a = 50 * Math.PI / 180, g = Math.asin(Math.sin(a) / 1.6), p = (r, u, s) => [O[0] + r * Math.sin(u), O[1] + s * r * Math.cos(u)], arc = (r, u, s, d, c) => `<path d="M${O[0]} ${O[1] + s * r} A${r} ${r} 0 0 ${d} ${p(r, u, s).join(" ")}" fill="none" stroke="${c}" stroke-width="6"/>`, A = p(330, -a, -1), B = p(330, a, -1), D = p(520, g, 1);
  return peste("fst12", `${DEF36}<g data-k="medii"><path d="M330 226 H1014" stroke="#bfe9ff" stroke-width="4"/>${et(1130, 200, LB("aer", "воздух", "air"))}${et(470, 330, LB("sticlă", "стекло", "glass"))}</g><g data-k="norm"><path d="M672 20 V 640" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>${etI(640, 52, "H")}${etI(630, 262, "O")}</g>
  <g data-k="refl">${las12([O, B], .45)}${vf12(...p(190, a, -1), -40)}</g><g data-k="inc">${las12([A, O])}${vf12(...p(190, -a, -1), 40)}</g><g data-k="refr">${las12([O, D])}${vf12(...p(230, g, 1), 90 - g * 57.2958)}${etI(D[0] + 34, D[1] - 4, "C")}</g><g data-k="alfa">${arc(96, -a, -1, 0, "#ffd166")}${etI(608, 112, "α")}</g><g data-k="gama">${arc(120, g, 1, 0, "#7ee0f5")}${etI(706, 386, "γ")}</g>`); };
F["foto-acvariu12"] = () => { const S = [380, 612], y = 380, h = S[1] - y, t = (u) => Math.tan(u * Math.PI / 180), x = (u) => S[0] + h * t(u), g = Math.asin(1.33 * Math.sin(25 * Math.PI / 180)), n = (X) => `<path d="M${X} ${y - 86} V ${y + 86}" stroke="#fff" stroke-opacity=".8" stroke-width="3.5" stroke-dasharray="11 8"/>`, E1 = [x(25) + 300 * Math.tan(g), 80], c = 1094, a0 = 48.75;
  return peste("fac12", `${DEF36}${n(x(25))}${n(x(a0))}${n(x(62))}<g data-k="medii">${et(1230, 300, LB("aer", "воздух", "air"))}${et(1230, 470, LB("apă", "вода", "water"))}</g><g data-k="r1">${las12([S, [x(25), y], E1])}${las12([[x(25), y], [x(25) + 150 * t(25), y + 150]], .28)}</g><g data-k="r2">${las12([S, [x(a0), y], [c, y]])}${las12([[x(a0), y], [x(a0) + 180 * t(a0), y + 180]], .4)}${etI(x(a0) - 34, y + 118, "α" + jos8("0"))}</g><g data-k="r3">${las12([S, [x(62), y], [c, y + (c - x(62)) / t(62)]])}</g><g data-k="sursa"><circle cx="${S[0]}" cy="${S[1]}" r="15" fill="#ffd166" stroke="#fff" stroke-width="4"/>${etI(S[0] - 40, S[1] + 14, "S")}</g>`); };
F["foto-rau12"] = () => peste("frr12", "");
F["foto-fibra12"] = () => peste("ffb12", "");
F["foto-diamant12"] = () => peste("fdi12", "");
/* Imaginile temelor 1.3–1.8 */
const sg13 = (a, b, c, d, k = "#ffd166", w = 6) => { const L = Math.hypot(c - a, d - b), u = (c - a) / L, v = (d - b) / L, p = (m, n) => `${(a + (c - a) * m + n * -v).toFixed(1)} ${(b + (d - b) * m + n * u).toFixed(1)}`, q = 13 / L; return `<path d="M${a} ${b} L ${c} ${d}" fill="none" stroke="rgba(5,14,40,.6)" stroke-width="${w + 5}" stroke-linecap="round"/><path d="M${a} ${b} L ${c} ${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/><path d="M${p(.5 + q, 0)} L ${p(.5 - q, 13)} L ${p(.5 - q, -13)} Z" fill="${k}"/>`; };
F["foto-lentile13"] = () => peste("fln13", `<path d="M250 340 H 1100" stroke="#fff" stroke-width="4" stroke-dasharray="22 9 4 9" opacity=".9"/><g data-k="c"><path class="inel" d="M464 108 Q366 340 464 572 L490 572 Q588 340 490 108 Z" style="stroke:#7ee0f5"/></g><g data-k="d"><path class="inel" d="M804 106 H934 Q872 340 934 574 H804 Q866 340 804 106 Z" style="stroke:#ffb38a"/></g><circle cx="476" cy="340" r="7" fill="#fff"/>`);
F["foto-banc14"] = () => peste("fbc14", `<g data-k="cot"><path d="M318 700 H 672 M676 700 H 1050 M318 660 V 716 M674 660 V 716 M1050 660 V 716" stroke="#fff" stroke-width="4"/>${et(495, 740, `<tspan style="font:italic 700 42px 'Times New Roman',serif">d</tspan>`)}${et(863, 740, `<tspan style="font:italic 700 42px 'Times New Roman',serif">f</tspan>`)}</g><g data-k="im"><path class="inel" d="M1012 142 H1078 V264 Q1064 380 1042 404 Q1022 380 1024 264 H1012 Z" style="stroke:#ffd166"/></g><g data-k="le"><ellipse class="inel" cx="674" cy="302" rx="66" ry="122" style="stroke:#7ee0f5"/></g>`);
F["foto-oglinzi15"] = () => peste("fog15", `<path d="M40 340 H 520 M590 340 H 1010" stroke="#fff" stroke-width="3" stroke-dasharray="20 9 4 9" opacity=".8"/><g data-k="fo">${sg13(40, 220, 470, 220, "#ffd166")}${sg13(40, 460, 470, 460, "#ffd166")}${sg13(470, 220, 60, 416.5, "#ff9a4d")}${sg13(470, 460, 60, 263.5, "#ff9a4d")}<circle cx="222" cy="340" r="8" fill="#fff"/></g><g data-k="raz">${sg13(600, 240, 858, 240, "#ffd166")}${sg13(600, 440, 858, 440, "#ffd166")}${sg13(858, 240, 610, 130, "#ff9a4d")}${sg13(858, 440, 610, 550, "#ff9a4d")}</g><g data-k="cc"><path class="inel" d="M450 106 Q412 200 412 340 Q414 520 450 584 Q486 540 488 340 Q488 170 450 106 Z" style="stroke:#7ee0f5"/></g><g data-k="cx"><path class="inel" d="M898 106 Q812 220 812 340 Q812 480 890 584 Q934 520 934 340 Q930 160 898 106 Z" style="stroke:#ffb38a"/></g>`);
F["foto-intersectie15"] = () => peste("fin15", `<g data-k="og"><ellipse class="inel" cx="880" cy="358" rx="244" ry="282" style="stroke:#ffd166"/></g><g data-k="im"><ellipse class="inel" cx="868" cy="396" rx="46" ry="40" style="stroke:#7ee0f5"/></g>`);
F["foto-lupa16"] = () => peste("flu16", `<g data-k="im"><ellipse class="inel" cx="668" cy="392" rx="90" ry="76" style="stroke:#ffd166"/></g><g data-k="le"><ellipse class="inel" cx="670" cy="372" rx="226" ry="224" style="stroke:#7ee0f5"/></g>`);
F["foto-prisma18"] = () => peste("fpr18", `<g data-k="p"><path class="inel" d="M670 192 L898 592 H450 Z" style="stroke:#7ee0f5"/></g><g data-k="a"><path class="inel" d="M174 494 L574 362 L580 376 L178 508 Z" style="stroke:#fff"/></g><g data-k="r"><path class="inel" d="M770 350 L1140 412" style="stroke:#ff4b3e"/></g><g data-k="v"><path class="inel" d="M790 394 L1138 534" style="stroke:#b18bff"/></g><g data-k="e"><path class="inel" d="M1142 256 L1274 238 L1270 606 L1138 550 Z" style="stroke:#ffd166"/></g>${et(1050, 332, LB("roșu", "красный", "red"))}${et(866, 548, LB("violet", "фиолетовый", "violet"))}`);
/* 1.7 Secțiunea ochiului: pomul AB, razele din A și din B și imaginea răsturnată A₁B₁ */
F["foto-ochi9"] = () => {
  const pom = (x, s) => `<g transform="translate(${x} 378) scale(${s})"><path d="M-9 80 Q-5 40 -6 6 H6 Q5 40 9 80 Z" fill="#7a4a20" stroke="#4b2c10" stroke-width="1.5"/><path d="M0 -80 C-24 -82 -34 -62 -32 -52 C-56 -48 -58 -14 -36 -8 C-34 14 -8 20 0 10 C8 20 34 14 36 -8 C58 -14 56 -48 32 -52 C34 -62 24 -82 0 -80 Z" fill="#3f9b45" stroke="#22682c" stroke-width="2"/><path d="M-22 -46 Q-10 -66 8 -66 M-36 -26 Q-24 -36 -10 -34 M6 -34 Q22 -40 32 -28" fill="none" stroke="#9bdc8a" stroke-width="4" stroke-linecap="round"/></g>`;
  const varf = (a, b, t, c) => { const u = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return `<path d="M13 0 L-11 -8 L-6 0 L-11 8 Z" fill="${c}" transform="translate(${(a[0] + (b[0] - a[0]) * t).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t).toFixed(1)}) rotate(${u.toFixed(1)})"/>`; };
  const raze = (c, m) => { const y = (v) => m ? 756 - v : v, A = [150, y(298)], I = [1068, y(438)], L = [[A, [556, y(340)], [676, y(358)], I], [A, I], [A, [546, y(387)], [676, y(408)], I]];
    return `<path d="M${L[0].map((q) => q.join(" ")).join(" L")} L${L[2].slice().reverse().map((q) => q.join(" ")).join(" L")} Z" fill="${c}" opacity=".10"/>` + L.map((l, k) => `<path d="M${l.map((q) => q.join(" ")).join(" L")}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="round"/>` + varf(l[0], l[1][0] > 1000 ? [676, 378] : l[1], [.72, .5, .72][k], c)).join(""); };
  const lit = (x, y, l, i, c) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke" style="font:italic 700 36px 'Times New Roman',serif">${l}${i ? '<tspan dy="8" style="font-size:24px;font-style:normal">1</tspan>' : ""}</text>`;
  return peste("foc9", `<path d="M40 378 H1100" stroke="#6b7fa6" stroke-width="2" stroke-dasharray="14 7 3 7" opacity=".7"/><path d="M60 458 H260" stroke="#7bb661" stroke-width="5" stroke-linecap="round"/>${pom(150, 1)}${raze("#e2541b", 0)}${raze("#0b7fa8", 1)}<g data-k="img">${pom(1066, -.75)}</g><path d="M1092 378 H1160" stroke="#a16207" stroke-width="3"/><circle cx="1090" cy="378" r="5" fill="#a16207"/>${lit(150, 284, "A", 0, "#b83c0b")}${lit(150, 496, "B", 0, "#075f80")}${lit(1022, 456, "A", 1, "#b83c0b")}${lit(1026, 312, "B", 1, "#075f80")}<g data-k="cornee"><path class="inel" d="M618 226 Q538 290 538 378 Q538 466 618 530" style="stroke:#1d5fd0"/></g><g data-k="cristalin"><ellipse class="inel" cx="680" cy="378" rx="46" ry="92" style="stroke:#d97706"/></g><g data-k="umoare"><ellipse class="inel" cx="880" cy="378" rx="168" ry="205" style="stroke:#7c3aed"/></g><g data-k="nerv"><path class="inel" d="M1108 462 L1290 526 L1268 604 L1078 540 Z" style="stroke:#a16207"/></g><g data-k="oarba"><ellipse class="inel" cx="1057" cy="483" rx="24" ry="38" transform="rotate(27 1057 483)" style="stroke:#1d5fd0"/></g><g data-k="galbena"><ellipse class="inel" cx="1080" cy="378" rx="22" ry="36" style="stroke:#1d5fd0"/></g><g data-k="ext"><path class="inel" d="M742 134 Q880 68 1236 126 V176 Q1000 120 846 118 Z M742 622 Q880 688 1236 630 V580 Q1000 636 846 638 Z" style="stroke:#1d5fd0"/></g>`);
};
F["foto-ochelari17"] = () => peste("foe17", `<g data-k="dv"><path class="inel" d="M108 330 Q150 290 214 296 Q320 300 322 400 Q300 490 210 484 Q110 470 108 330 Z M398 380 Q420 296 510 296 Q612 300 614 340 Q610 480 510 484 Q410 480 398 380 Z" style="stroke:#1d5fd0"/></g><g data-k="cv"><path class="inel" d="M730 340 Q770 290 840 296 Q944 304 944 380 Q930 484 830 484 Q740 480 730 340 Z M1022 390 Q1030 296 1130 296 Q1236 300 1238 340 Q1230 484 1130 484 Q1030 480 1022 390 Z" style="stroke:#f06d1a"/></g>${et(214, 262, "D &lt; 0")}${et(836, 262, "D &gt; 0")}`);
/* == imagini noi == */
F["foto-focarn"] = () => peste("nt13focar", `<g data-k="f"><ellipse class="inel" cx="866" cy="628" rx="34" ry="26" style="stroke:#ffd166"/>${et(822, 672, `<tspan style="font:italic 700 42px 'Times New Roman',serif">F</tspan>`, "middle")}</g><g data-k="d"><path d="M640 216 L 860 616" stroke="#fff" stroke-width="4" stroke-dasharray="13 10" fill="none"/></g><g data-k="s">${sgL(420, 20, 500, 110, "#ffd166", 5)}${sgL(560, -10, 640, 70, "#ffd166", 5)}</g>`);
F["foto-proiectorn"] = () => peste("nt14proiector", `<g data-k="l"><ellipse class="inel" cx="356" cy="520" rx="64" ry="66" style="stroke:#7ee0f5"/></g><g data-k="r"><path d="M356 690 H 1026 M356 672 V 708 M1026 672 V 708" stroke="#fff" stroke-width="4"/>${et(690, 664, `<tspan style="font:italic 700 42px 'Times New Roman',serif">f</tspan>`, "middle")}</g><g data-k="i"><path d="M1206 176 V 500" stroke="#ffd166" stroke-width="5"/>${et(1240, 240, `<tspan style="font:italic 700 42px 'Times New Roman',serif">H</tspan>`, "middle")}</g>`);
F["foto-aparatn"] = () => peste("nt14aparat", `<g data-k="l">${sgL(60, 440, 205, 440, "#ffd166", 7)}${et(130, 412, `${LB("lumina", "свет", "light")}`, "middle")}</g><g data-k="m">${sgL(590, 205, 520, 205, "#7ee0f5", 6)}${sgL(620, 205, 690, 205, "#7ee0f5", 6)}</g>`);
F["foto-farn"] = () => peste("nt15far", `<g data-k="f"><ellipse class="inel" cx="474" cy="382" rx="34" ry="30" style="stroke:#ffd166"/>${et(520, 350, `<tspan style="font:italic 700 42px 'Times New Roman',serif">F</tspan>`, "middle")}</g><g data-k="r"><path d="M474 382 L 420 180" stroke="#ffd166" stroke-width="4" fill="none"/>${sgL(420, 180, 1010, 180, "#ffd166", 4)}<path d="M474 382 L 382 270" stroke="#ffd166" stroke-width="4" fill="none"/>${sgL(382, 270, 1010, 270, "#ffd166", 4)}<path d="M474 382 L 384 500" stroke="#ffd166" stroke-width="4" fill="none"/>${sgL(384, 500, 1010, 500, "#ffd166", 4)}<path d="M474 382 L 425 590" stroke="#ffd166" stroke-width="4" fill="none"/>${sgL(425, 590, 1010, 590, "#ffd166", 4)}</g>`);
F["foto-microscopn"] = () => peste("nt16microscop", `<g data-k="oc">${et(400, 150, `${LB("ocularul", "окуляр", "eyepiece")}`, "middle")}</g><g data-k="ob"><ellipse class="inel" cx="740" cy="360" rx="104" ry="74" style="stroke:#7ee0f5"/>${et(985, 400, `${LB("obiectivele", "объективы", "objectives")}`, "middle")}</g><g data-k="m">${et(1010, 240, `<tspan style="font:italic 700 42px 'Times New Roman',serif">β = β₁ · β₂</tspan>`, "middle")}</g><g data-k="s"><path d="M690 575 V 430" stroke="#ffd166" stroke-width="5" stroke-dasharray="12 9"/></g>`);
F["foto-lunetan"] = () => peste("nt16luneta", `<g data-k="l"><ellipse class="inel" cx="765" cy="137" rx="40" ry="36" style="stroke:#ffd166"/></g><g data-k="ob">${sgL(725, 155, 590, 240, "#ffd166", 5)}</g>`);
/* == sfârșit imagini noi == */
F["foto-miraj12"] = () => peste("fmj12", "");
/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 9, UMT = {}, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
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
