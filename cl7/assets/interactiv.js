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
  F:    { s: it("F"), n: "forța", un: "newton", u: "N", d: "mărimea fizică vectorială care arată cât de intensă este acțiunea unui corp asupra altui corp" },
  R:    { s: it("R"), n: "rezultanta forțelor", un: "newton", u: "N", d: "forța care are asupra corpului același efect ca toate forțele împreună; în Nomenclator se notează și F<sub>rez</sub>" },
  G:    { s: it("G"), n: "forța de greutate", un: "newton", u: "N", d: "forța cu care Pământul (sau altă planetă) atrage corpul; este orientată spre centrul planetei" },
  P:    { s: it("P"), n: "ponderea", un: "newton", u: "N", d: "forța cu care corpul apasă pe suport sau întinde firul de suspensie" },
  Fel:  { s: sb("F", "el"), n: "forța elastică", un: "newton", u: "N", d: "forța care apare la deformarea unui corp și este orientată invers deformării" },
  Fdef: { s: sb("F", "def"), n: "forța deformatoare", un: "newton", u: "N", d: "forța care produce deformarea corpului" },
  Ff:   { s: sb("F", "f"), n: "forța de frecare", un: "newton", u: "N", d: "forța care apare la contactul a două corpuri și se opune mișcării (sau tendinței de mișcare)" },
  Ft:   { s: sb("F", "t"), n: "forța de tracțiune", un: "newton", u: "N", d: "forța cu care tragem sau împingem corpul" },
  N:    { s: it("N"), n: "forța de reacțiune normală", un: "newton", u: "N", d: "forța cu care suportul acționează asupra corpului, perpendicular pe suprafața de contact" },
  T:    { s: it("T"), n: "forța de tensiune a firului", un: "newton", u: "N", d: "forța elastică cu care firul întins acționează asupra corpului" },
  m:    { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "măsura inerției corpului; nu depinde de locul unde se află corpul" },
  g:    { s: it("g"), n: "intensitatea câmpului gravitațional", un: "newton pe kilogram", u: "N/kg", d: "arată cu ce forță atrage planeta fiecare kilogram de masă; pe Pământ g ≈ 9,8 N/kg, iar în probleme se ia g = 10 N/kg" },
  l0:   { s: sb("l", "0"), n: "lungimea inițială a resortului", un: "metru", u: "m", d: "lungimea resortului nedeformat" },
  l:    { s: it("l"), n: "lungimea resortului deformat", un: "metru", u: "m", d: "lungimea resortului întins sau comprimat" },
  dl:   { s: `Δ${it("l")}`, n: "alungirea absolută (deformația)", un: "metru", u: "m", d: "cu cât s-a schimbat lungimea resortului: Δl = |l − l<sub>0</sub>|" },
  k:    { s: it("k"), n: "constanta elastică (rigiditatea)", un: "newton pe metru", u: "N/m", d: "arată ce forță este necesară pentru a deforma resortul cu un metru" },
  mu:   { s: it("μ"), n: "coeficientul de frecare", un: "mărime adimensională", u: "–", d: "arată ce parte din forța de apăsare normală este forța de frecare de alunecare" },
  rho:  { s: it("ρ"), n: "densitatea", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a substanței" },
  V:    { s: it("V"), n: "volumul", un: "metru cub", u: "m³", d: "partea din spațiu ocupată de corp" },
  n:    { s: it("n"), n: "numărul de măsurări", un: "mărime adimensională", u: "–", d: "de câte ori s-a repetat măsurarea aceleiași mărimi" },
  X:    { s: it("X"), n: "valoarea măsurată", un: "unitatea mărimii măsurate", u: "–", d: "rezultatul unei singure măsurări a mărimii fizice" },
  Xm:   { s: sb("X", "med"), n: "valoarea medie", un: "unitatea mărimii măsurate", u: "–", d: "media aritmetică a valorilor obținute la măsurări repetate" },
  dX:   { s: `Δ${it("X")}`, n: "eroarea absolută", un: "unitatea mărimii măsurate", u: "–", d: "abaterea unei valori măsurate de la valoarea medie: ΔX = |X<sub>med</sub> − X|" },
  dXm:  { s: `Δ${sb("X", "med")}`, n: "eroarea absolută medie", un: "unitatea mărimii măsurate", u: "–", d: "media aritmetică a erorilor absolute; arată cât de mult se pot abate rezultatele de la valoarea medie" },
  /* Capitolul 3 „Statica fluidelor” */
  p:    { s: it("p"), n: "presiunea", un: "pascal", u: "Pa", d: "mărimea fizică egală cu raportul dintre forța care acționează perpendicular pe o suprafață și aria acestei suprafețe" },
  Fn:   { s: sb("F", "n"), n: "forța de apăsare normală", un: "newton", u: "N", d: "forța care acționează perpendicular pe suprafață; pentru un corp așezat pe un suport orizontal ea este egală cu ponderea corpului" },
  S:    { s: it("S"), n: "aria suprafeței", un: "metru pătrat", u: "m²", d: "mărimea suprafeței de contact asupra căreia acționează forța" },
  h:    { s: it("h"), n: "înălțimea (adâncimea)", un: "metru", u: "m", d: "distanța pe verticală: în lichide, de la suprafața liberă până la punctul în care se determină presiunea; pentru energia potențială, de la nivelul ales ca zero până la corp" },
  p0:   { s: sb("p", "0"), n: "presiunea atmosferică", un: "pascal", u: "Pa", d: "presiunea exercitată de aerul atmosferei; presiunea atmosferică normală este 101&nbsp;325&nbsp;Pa, adică 760&nbsp;mm ai coloanei de mercur" },
  FA:   { s: sb("F", "A"), n: "forța Arhimede", un: "newton", u: "N", d: "forța orientată vertical în sus, cu care lichidul (sau gazul) acționează asupra corpului cufundat în el; este egală cu ponderea lichidului dezlocuit" },
  Vd:   { s: sb("V", "d"), n: "volumul lichidului dezlocuit", un: "metru cub", u: "m³", d: "volumul părții corpului aflate în lichid; pentru un corp cufundat complet este egal cu volumul corpului" },
  Vc:   { s: sb("V", "c"), n: "volumul corpului", un: "metru cub", u: "m³", d: "volumul întregului corp" },
  rhol: { s: sb("ρ", "l"), n: "densitatea lichidului", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a lichidului în care se află corpul" },
  rhoc: { s: sb("ρ", "c"), n: "densitatea corpului", un: "kilogram pe metru cub", u: "kg/m³", d: "masa unității de volum a substanței din care este făcut corpul" },
  P1:   { s: sb("P", "1"), n: "ponderea corpului în aer", un: "newton", u: "N", d: "indicația dinamometrului când corpul suspendat se află în aer" },
  P2:   { s: sb("P", "2"), n: "ponderea corpului în lichid", un: "newton", u: "N", d: "indicația dinamometrului când corpul suspendat este cufundat în lichid; este mai mică decât ponderea în aer cu valoarea forței Arhimede" },
  /* Capitolul 4 „Lucrul mecanic, puterea și energia mecanică” */
  L:    { s: it("L"), n: "lucrul mecanic", un: "joule", u: "J", d: "mărimea fizică egală cu produsul dintre forța care deplasează corpul pe direcția și în sensul ei și distanța parcursă" },
  d:    { s: it("d"), n: "distanța parcursă", un: "metru", u: "m", d: "lungimea drumului parcurs de corp pe direcția forței" },
  t:    { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "intervalul de timp în care s-a efectuat lucrul mecanic sau s-a produs mișcarea" },
  v:    { s: `<span class='mi'>𝓋</span>`, n: "viteza", un: "metru pe secundă", u: "m/s", d: "distanța parcursă de corp într-o unitate de timp: 𝓋 = d : t" },
  vm:   { s: `<span class='mi'>𝓋</span><sub>med</sub>`, n: "viteza medie", un: "metru pe secundă", u: "m/s", d: "raportul dintre distanța totală parcursă de corp și intervalul de timp total" },
  dp:   { s: it("d"), n: "drumul parcurs (distanța parcursă)", un: "metru", u: "m", d: "lungimea traiectoriei descrise de corp" },
  Pu:   { s: it("P"), n: "puterea mecanică", un: "watt", u: "W", d: "mărimea fizică egală cu raportul dintre lucrul mecanic și timpul în care a fost efectuat; arată cât de repede se efectuează lucrul" },
  Ec:   { s: sb("E", "c"), n: "energia cinetică", un: "joule", u: "J", d: "energia pe care o are corpul datorită mișcării sale; crește cu masa și cu viteza corpului" },
  Ep:   { s: sb("E", "p"), n: "energia potențială gravitațională", un: "joule", u: "J", d: "energia pe care o are sistemul corp–Pământ datorită poziției corpului deasupra nivelului ales ca zero" },
  E:    { s: it("E"), n: "energia mecanică", un: "joule", u: "J", d: "suma energiei cinetice și a energiei potențiale a corpului: E = E<sub>c</sub> + E<sub>p</sub>" },
  /* Capitolul 5 „Echilibrul de rotație” */
  F1:   { s: sb("F", "1"), n: "forța activă", un: "newton", u: "N", d: "forța pe care o aplicăm mecanismului pentru a învinge forța rezistentă" },
  F2:   { s: sb("F", "2"), n: "forța rezistentă", un: "newton", u: "N", d: "forța care trebuie învinsă cu ajutorul mecanismului, de exemplu greutatea corpului ridicat" },
  b:    { s: it("b"), n: "brațul forței", un: "metru", u: "m", d: "distanța cea mai mică de la axa de rotație (punctul de sprijin) până la suportul forței" },
  b1:   { s: sb("b", "1"), n: "brațul forței active", un: "metru", u: "m", d: "distanța cea mai mică de la punctul de sprijin până la suportul forței active" },
  b2:   { s: sb("b", "2"), n: "brațul forței rezistente", un: "metru", u: "m", d: "distanța cea mai mică de la punctul de sprijin până la suportul forței rezistente" },
  lp:   { s: it("l"), n: "lungimea planului înclinat", un: "metru", u: "m", d: "distanța măsurată de-a lungul planului, de la bază până în vârf" },
  cf:   { s: it("x"), n: "câștigul în forță", un: "mărime adimensională", u: "–", d: "arată de câte ori forța activă este mai mică decât forța rezistentă" },
  eta:  { s: it("η"), n: "randamentul", un: "mărime adimensională (se exprimă în procente)", u: "%", d: "raportul dintre lucrul util și lucrul total; arată ce parte din lucrul total este folosită pentru scopul mecanismului" },
  Lu:   { s: sb("L", "u"), n: "lucrul util", un: "joule", u: "J", d: "lucrul efectuat conform destinației mecanismului; la ridicarea unui corp este egal cu m · g · h" },
  Lc:   { s: sb("L", "t"), n: "lucrul total (consumat)", un: "joule", u: "J", d: "lucrul efectuat de forța activă" }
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
/* ===== Desenele capitolului 2 „Interacțiuni” (clasa a VII-a) ===== */
/* săgeată de forță: vârf colorat; fiecare desen are marcajele lui, cu id unic */
const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${c}"/></marker>`;
const mkf = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="${c}"/></marker>`;
const def = (p) => `<defs>${mk(p + "r", "mk5")}${mk(p + "b", "mk4")}${mk(p + "k", "fl-k")}${mkf(p + "d", "mk4")}</defs>`;
const fv = (p, c, x1, y1, x2, y2) => `<line class="${c === "b" ? "st4" : c === "k" ? "st1" : "st5"} fv" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#${p}${c})"/>`;
/* simbol cu indice, în desen: F cu „el” jos */
const si = (a, b, cls = "c5") => `<tspan class="${cls}">${a}</tspan><tspan class="${cls}" dy="6" font-size="15">${b}</tspan><tspan dy="-6"> </tspan>`;
/* resort în zigzag, vertical sau orizontal */
const zig = (x, y1, y2, n = 9, w = 12) => { const h = (y2 - y1) / (n * 2 + 2); let d = `M${x} ${y1} L${x} ${y1 + h}`; for (let i = 0; i < n * 2; i++) d += ` L${x + (i % 2 ? -w : w)} ${(y1 + h * (i + 1.5)).toFixed(1)}`; return d + ` L${x} ${(y2 - h).toFixed(1)} L${x} ${y2}`; };
const hzig = (y, x1, x2, n = 7, w = 8) => { const h = (x2 - x1) / (n * 2 + 2); let d = `M${x1} ${y} L${x1 + h} ${y}`; for (let i = 0; i < n * 2; i++) d += ` L${(x1 + h * (i + 1.5)).toFixed(1)} ${y + (i % 2 ? -w : w)}`; return d + ` L${(x2 - h).toFixed(1)} ${y} L${x2} ${y}`; };
const tavan = (x1, x2, y) => `<rect class="fl-c" x="${x1}" y="${y - 14}" width="${x2 - x1}" height="14" rx="4"/><line class="hatch" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
const sol = (x1, x2, y) => { let h = `<line class="st1" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`; for (let x = x1 + 10; x < x2; x += 22) h += `<line class="hatch" x1="${x}" y1="${y + 2}" x2="${x - 10}" y2="${y + 14}"/>`; return h; };

/* 2.1 Interacțiuni prin contact și la distanță */

/* 2.1 Efectele interacțiunii */

/* 2.1 Deformare elastică și plastică, pas cu pas */

/* 2.1 Dinamometrul */

/* 2.2 Caracteristicile forței */

/* 2.2 Efectul depinde de punctul de aplicație */

/* 2.2 Compunerea forțelor coliniare, pas cu pas */

/* 3.6 Forța Arhimede. Dinamometrul: 36 px pe newton, scala 0–5 N */
const dinam = (id, x, F, extra) => { const y0 = 74, yp = y0 + F * 36, h = yp + 226; let g = ""; for (let n = 0; n <= 25; n++) { const y = y0 + n * 7.2, z = n % 5 === 0; g += `<path d="M${x - 14} ${y} h ${z ? 16 : 9}" stroke="#1b2438" stroke-width="${z ? 2.4 : 1.3}"/>${z ? `<text x="${x - 20}" y="${y + 6}" text-anchor="end" fill="#1b2438" style="font:700 17px Inter,system-ui,sans-serif">${n / 5}</text>` : ""}`; }
  return `<rect x="${x + 7}" y="${yp}" width="6" height="${h - yp}" fill="url(#${id})"/><path d="M${x + 10} 24 V 48" stroke="#8a929c" stroke-width="7"/><rect x="${x - 50}" y="48" width="100" height="236" rx="12" fill="url(#${id})" stroke="#4b535e" stroke-width="2"/><rect x="${x - 43}" y="56" width="86" height="216" rx="7" fill="#fbfbf8"/>${g}
  <image href="img/s-resort-spire.webp" x="${x - 6}" y="58" width="32" height="${yp - 58}" preserveAspectRatio="none"/><rect x="${x + 7}" y="${yp}" width="6" height="${282 - yp}" fill="url(#${id})"/><path d="M${x - 16} ${yp} l 12 -6 h 32 v 12 h -32 z" fill="#e02424"/><image href="img/s-piatra.webp" x="${x + 10 - 87}" y="${h - 6}" width="178"/>${extra || ""}`; };
F.arhDin = () => { const u = niu(), f = (v) => zec(v); return peste("fad", `<defs>${hg("fadm")}</defs><rect x="180" y="14" width="900" height="13" rx="4" fill="#8a929c" stroke="#4b535e" stroke-width="2"/>
  <g data-k="aer">${dinam("fadm", 300, 3)}${et(388, 192, `P<tspan dy="8" font-size="70%">1</tspan><tspan dy="-8"> = 3 ${u}</tspan>`, "start")}<ellipse class="inel" cx="312" cy="552" rx="112" ry="76"/></g>
  <g data-k="apa">${dinam("fadm", 940, 1.8)}<rect x="661" y="306" width="562" height="357" fill="#2f8fd6" fill-opacity=".34"/><path d="M661 306 H 1223" stroke="#e6f5ff" stroke-width="4" stroke-opacity=".8"/>${et(1028, 150, `P<tspan dy="8" font-size="70%">2</tspan><tspan dy="-8"> = ${f(1.8)} ${u}</tspan>`, "start")}<ellipse class="inel" cx="952" cy="510" rx="112" ry="76"/></g>
  <g data-k="fa">${sg("fad", "M912 512 v -92", "")}${et(890, 440, ind("F", "A"), "end")}<circle cx="912" cy="512" r="7" fill="#fff"/></g>`); };
/* De ce apare forța Arhimede: săgețile sunt proporționale cu adâncimea (0,36 px pe px) */
F.arhimede = () => { const X0 = 306, X1 = 496, Y1 = 370, Y2 = 560, S0 = 250, xm = 401, K = .36, f1 = (Y1 - S0) * K, f2 = (Y2 - S0) * K, fl = (465 - S0) * K, p = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#0a1a44" stroke-width="2"/>`;
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Apa apasă mai tare pe fața de jos a corpului decât pe fața de sus; diferența este forța Arhimede"><defs><marker id="fah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fahc"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fahc)"><image href="img/s-acvariu.webp" width="1344" height="756"/></g>
  <g data-k="corp"><image href="img/s-cub-aluminiu.webp" x="${X0}" y="${Y1}" width="190" height="190" preserveAspectRatio="none"/></g><rect x="121" y="${S0}" width="563" height="414" fill="#2f8fd6" fill-opacity=".34"/><path d="M121 ${S0} H 684" stroke="#e6f5ff" stroke-width="4" stroke-opacity=".8"/>
  <g data-k="adanc"><path d="M150 ${Y1} H ${X0} M205 ${Y2} H ${X0}" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fah", `M168 ${S0 + 2} V ${Y1 - 2}`, "c5", "2")}${et(184, 322, ind("h", 1), "start")}${sg("fah", `M236 ${S0 + 2} V ${Y2 - 2}`, "c5", "2")}${et(252, 470, ind("h", 2), "start")}</g>
  <g data-k="f1">${sg("fah", `M${xm} ${Y1} v ${f1}`, "cV")}${p(xm, Y1)}${et(xm + 22, Y1 + 36, ind("F", 1), "start")}</g><g data-k="f2">${sg("fah", `M${xm} ${Y2} v ${-f2}`, "cV")}${p(xm, Y2)}${et(xm + 22, Y2 - 30, ind("F", 2), "start")}${et(1010, 380, `F<tspan dy="8" font-size="70%">2</tspan><tspan dy="-8"> > F</tspan><tspan dy="8" font-size="70%">1</tspan>`)}</g>
  <g data-k="lat">${sg("fah", `M${X0} 465 h ${fl}`, "c6")}${sg("fah", `M${X1} 465 h ${-fl}`, "c6")}${p(X0, 465)}${p(X1, 465)}</g>
  <g data-k="fa">${sg("fah", `M${xm} 465 v ${-(f2 - f1)}`, "")}${p(xm, 465)}${et(xm + 24, 424, ind("F", "A"), "start")}${et(1010, 380, `F<tspan dy="8" font-size="70%">A</tspan><tspan dy="-8"> = F</tspan><tspan dy="8" font-size="70%">2</tspan><tspan dy="-8"> − F</tspan><tspan dy="8" font-size="70%">1</tspan>`)}</g></svg>`; };
/* Plutirea: pentru al doilea și al treilea corp săgețile sunt la aceeași scară; la fier G este scurtată */
F.plutire = () => { const c = (k, img, x, y, G, ya, fa, t, r) => `<g data-k="${k}">${sg("fpl", `M${x + 12} ${y + 55} v ${G}`, "cV")}${sg("fpl", `M${x - 12} ${ya} v ${-fa}`, "")}<circle cx="${x + 12}" cy="${y + 55}" r="6" fill="#fff"/><circle cx="${x - 12}" cy="${ya}" r="6" fill="#fff"/>${et(860, r, t, "start")}<rect class="inel" x="${x - 66}" y="${y - 10}" width="132" height="130" rx="12" style="stroke:#ffb020"/></g>`, cub = (n, x, y) => `<image href="img/s-cub-${n}.webp" x="${x - 55}" y="${y}" width="110" height="110" preserveAspectRatio="none"/>`, FA = `F<tspan dy="8" font-size="70%">A</tspan>`, r = (o) => `ρ<tspan dy="8" font-size="70%">c</tspan><tspan dy="-8"> ${o} ρ</tspan><tspan dy="8" font-size="70%">l</tspan>`;
  return peste("fpl", `${cub("fier", 200, 553)}${cub("neutru", 402, 400)}${cub("pin", 604, 195)}<rect x="121" y="250" width="563" height="414" fill="#2f8fd6" fill-opacity=".34"/><path d="M121 250 H 684" stroke="#e6f5ff" stroke-width="4" stroke-opacity=".8"/>
  ${c("a", "fier", 200, 553, 130, 608, 90, `G > ${FA}<tspan dy="-8" dx="34">${r("&gt;")}</tspan>`, 220)}${c("b", "neutru", 402, 400, 90, 455, 90, `G = ${FA}<tspan dy="-8" dx="34">${r("=")}</tspan>`, 330)}${c("c", "pin", 604, 195, 45, 277, 45, `G = ${FA}<tspan dy="-8" dx="34">${r("&lt;")}</tspan>`, 440)}
  ${[[200, 220], [402, 330], [604, 440]].map(([x, y], i) => `<image href="img/s-cub-${["fier", "neutru", "pin"][i]}.webp" x="790" y="${y - 38}" width="50" height="50"/>`).join("")}`); };
F["foto-aisberg"] = () => peste("fai", `<path d="M390 312 H 950" stroke="#ffb020" stroke-width="5" stroke-dasharray="14 10"/><g data-k="s">${et(1010, 220, "≈ 1/10", "start")}<path class="inel" d="M424 246 L 596 70 L 740 100 L 915 205 L 920 250 Z" style="stroke-linejoin:round"/></g><g data-k="j">${et(1010, 430, "≈ 9/10", "start")}<path class="inel" d="M414 322 L 930 322 L 880 470 L 800 610 L 682 700 L 560 630 L 450 440 Z" style="stroke-linejoin:round"/></g>`);
F["foto-navaplut"] = () => { const ap = "M350 614 L 400 604 L 500 587 L 600 568 L 700 549 L 800 529 L 900 501 L 1000 463 L 1100 427 L 1140 408"; return peste("fnv", `<g data-k="v"><path d="${ap} Q 1140 442 1106 468 Q 980 548 800 592 Q 600 648 420 690 Q 350 704 318 676 Q 288 650 300 622 Z" fill="#b3392c" fill-opacity=".34" stroke="#ffd9d2" stroke-width="3.5" stroke-dasharray="11 8"/><path class="inel" d="${ap} Q 1140 442 1106 468 Q 980 548 800 592 Q 600 648 420 690 Q 350 704 318 676 Q 288 650 300 622 Z"/></g>
  <g data-k="l"><path d="${ap}" fill="none" stroke="#ffb020" stroke-width="5" stroke-linejoin="round"/><path class="inel" d="${ap}" style="stroke-width:11"/></g><g data-k="c"><path class="inel" d="M262 452 L 590 448 L 640 465 L 1170 372 L 1166 388 L 1140 408 L 1100 427 L 1000 463 L 900 501 L 800 529 L 700 549 L 600 568 L 500 587 L 400 604 L 350 614 Z" style="stroke-linejoin:round"/></g>
  <g data-k="f">${sg("fnv", "M740 480 V 330", "")}${sg("fnv", "M740 480 V 630", "cV")}<circle cx="740" cy="480" r="9" fill="#fff" stroke="#0d1a33" stroke-width="3"/>${et(716, 366, ind("F", "A"), "end")}${et(716, 640, "G", "end")}</g>`); };
F["foto-ou"] = () => peste("fou", ["a", "b", "c"].map((k, i) => { const x = [342, 672, 1002][i], y = [570, 462, 362][i]; return `<g data-k="${k}">${i === 1 ? `<path d="M563 482 H 782" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="9 7"/>` : ""}<ellipse class="inel" cx="${x}" cy="${y}" rx="98" ry="80"/>${et(x, 726, [LB("apă dulce", "пресная вода", "fresh water"), LB("dulce peste sărată", "пресная над солёной", "fresh over salt"), LB("apă sărată", "солёная вода", "salt water")][i])}</g>`; }).join("")).replace('class="', 'class="mic-et ');

/* 3.5 Vase comunicante. Sisteme hidraulice */
F.vase = () => {
  const VC = "M369 215 H441 V545 Q442 571 470 571 V626 H440 Q372 624 370 540 Z M440 571 H915 V626 H440 Z M552 215 H580 V575 H552 Z M751 215 H804 L724 575 H667 Z M912 215 H970 V540 Q968 622 905 626 V571 Q914 566 914 540 Z M870 326 A72 72 0 1 1 1014 326 A72 72 0 1 1 870 326 Z";
  const CE = "M510 385 H838 Q856 420 857 470 L856 590 Q846 655 672 662 Q500 655 489 590 L489 440 Q492 408 510 385 Z M940 385 H1003 L874 578 L852 575 V500 L872 478 Z";
  return peste("fvs", `<g transform="scale(.969) translate(-270 -70)"><path d="${VC}" fill="#2f8fd6" fill-opacity=".5"/><g data-k="forme"><path d="M330 215 H 1020" stroke="#d2500f" stroke-width="4" stroke-dasharray="12 9"/><path class="inel" d="M330 215 H 1020" style="stroke:#ffb020;stroke-width:9"/></g></g>
  <g transform="translate(788 0) scale(.783) translate(-345 -215)"><path d="${CE}" fill="#2f8fd6" fill-opacity=".45"/><g data-k="ceai"><path d="M470 385 H 1046" stroke="#d2500f" stroke-width="5" stroke-dasharray="14 10"/><path class="inel" d="M470 385 H 1046" style="stroke:#ffb020;stroke-width:11"/></g></g>
  <g data-k="u"><path d="M1012 508 H 1128" stroke="#1d5fd0" stroke-width="3.5" stroke-dasharray="9 7"/><path class="inel" d="M1012 508 H 1128" style="stroke:#ffb020;stroke-width:8"/></g>`, 632);
};
F["foto-turn"] = () => peste("ftu", `<g data-k="t"><rect x="250" y="150" width="101" height="42" fill="#2f8fd6" fill-opacity=".6"/><rect class="inel" x="236" y="112" width="128" height="104" rx="8" style="stroke:#ffb020"/></g><path d="M250 150 H 1190" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>
  <g data-k="c"><path class="umb" d="M299 214 V 648 H 985 V 540" style="stroke-width:16;stroke-linejoin:round"/><path d="M299 214 V 648 H 985 V 540" fill="none" stroke="#5bb8f0" stroke-width="10" stroke-linejoin="round"/><path class="inel" d="M299 214 V 648 H 985 V 540" style="stroke-width:4"/></g>
  <g data-k="h"><circle cx="985" cy="534" r="13" fill="#ffb020" stroke="#fff" stroke-width="4"/><path d="M1000 534 H 1190" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>${sg("ftu", "M1170 154 V 530", "c5", "2")}${et(1150, 300, "h", "end")}${et(1150, 346, "p = ρ · g · h", "end")}</g>`).replace('class="', 'class="mic-et ');
/* Presa: secțiune prin cilindri; pereții sunt gri, uleiul galben */
F.presa = () => peste("fpp", `<defs><linearGradient id="fppo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd470"/><stop offset="1" stop-color="#c98912"/></linearGradient>${hg("fppm")}</defs>
  <g data-k="ulei"><path d="M185 480 H 275 V 616 H 720 V 420 H 1080 V 690 H 185 Z" fill="url(#fppo)"/><path class="inel" d="M185 480 H 275 V 616 H 720 V 420 H 1080 V 690 H 185 Z" style="stroke:#fff"/>${sg("fpp", "M380 653 H 600", "c6")}</g>
  <path d="M185 340 V 690 H 1080 V 330 M275 340 V 616 H 720 V 330" fill="none" stroke="#3d4550" stroke-width="18" stroke-linejoin="round"/><path d="M185 340 V 690 H 1080 V 330 M275 340 V 616 H 720 V 330" fill="none" stroke="#aab3be" stroke-width="10" stroke-linejoin="round"/>
  <g data-k="corp"><image href="img/s-auto.webp" x="670" y="177" width="460" height="213"/><rect class="inel" x="664" y="170" width="472" height="222" rx="20"/></g>
  <g data-k="mare"><rect x="729" y="388" width="342" height="32" rx="4" fill="url(#fppm)"/>${sg("fpp", "M900 420 V 130")}${et(926, 150, `${ind("F", 2)}`, "start")}${et(900, 520, ind("S", 2))}</g>
  <g data-k="mic"><rect x="194" y="450" width="72" height="30" rx="4" fill="url(#fppm)"/><rect x="221" y="330" width="18" height="122" fill="url(#fppm)"/><rect x="180" y="312" width="100" height="20" rx="8" fill="#f06d1a"/>${sg("fpp", "M230 212 V 304", "c5")}${et(256, 262, ind("F", 1), "start")}${et(230, 545, ind("S", 1))}</g>`);
F.frana = () => { const C = "M664 76 H 1196 V 44 C 1196 100 1150 96 1118 126 C 1092 150 1084 164 1081 196";
  return peste("ffn", `<g data-k="conducta"><path d="${C}" fill="none" stroke="rgba(5,14,40,.75)" stroke-width="20" stroke-linejoin="round"/><path d="${C}" fill="none" stroke="#ffc23d" stroke-width="11" stroke-linejoin="round"/><path class="inel" d="${C}" style="stroke-width:4"/></g>
  <g data-k="princ"><rect x="500" y="40" width="166" height="72" rx="9" fill="#5a6370" stroke="#0a1a44" stroke-width="4"/><rect x="566" y="50" width="92" height="52" fill="#ffc23d"/><rect x="510" y="50" width="42" height="52" fill="#20262e"/><rect x="548" y="50" width="18" height="52" rx="2" fill="#dfe4ea"/><rect x="452" y="70" width="98" height="12" fill="#dfe4ea" stroke="#5a6370" stroke-width="2"/>${sg("ffn", "M580 76 H 640", "c6")}<rect class="inel" x="492" y="32" width="182" height="88" rx="14"/></g>
  <g data-k="pedala">${sg("ffn", "M262 372 L 352 312", "c5")}<rect class="inel" x="352" y="214" width="92" height="104" rx="16" transform="rotate(8 398 266)" style="stroke:#ffb020"/></g>
  <g data-k="roata"><rect class="inel" x="824" y="130" width="266" height="320" rx="30" style="stroke:#ffb020"/></g>`, 560); };
F["foto-seringi"] = () => peste("fsg", `<g data-k="m"><g class="urma">${sg("fsg", "M176 300 H 116", "c5")}${et(146, 268, LB("forță mică", "малая сила", "small force"))}</g><rect class="inel" x="378" y="338" width="38" height="82" rx="8" style="stroke:#d2500f"/></g>
  <g data-k="g"><g class="urma">${sg("fsg", "M960 530 H 1230", "c5")}${et(1095, 586, LB("forță mare", "большая сила", "large force"))}</g><rect class="inel" x="894" y="318" width="50" height="124" rx="8" style="stroke:#d2500f"/></g>
  <g data-k="t"><rect class="inel" x="556" y="354" width="188" height="50" rx="20" style="stroke:#1d5fd0"/></g>`);

/* 3.4 Presiunea în gaze. Legea lui Pascal */
F.gazP = () => {
  const M = [[360, 290, 40, 26], [455, 545, -34, -38], [520, 330, 44, -22], [610, 470, -20, 46], [690, 285, 48, 14], [770, 560, 30, -42], [850, 360, -46, 22], [930, 500, 14, -48], [410, 420, -44, 18], [575, 600, 48, -14], [735, 410, -26, -44], [900, 270, -40, 28], [330, 590, 24, -44], [650, 370, 40, 32], [975, 385, 20, 44], [830, 470, 46, 18], [490, 440, 30, -40]];
  const bila = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb020" stroke="#7a4a00" stroke-width="2"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" fill-opacity=".85"/>`;
  return peste("fgz", `<g data-k="mol">${M.map(([x, y, a, b]) => `<path d="M${x} ${y} l${a} ${b}" stroke="#fff" stroke-opacity=".8" stroke-width="3" marker-end="url(#fgz)"/>${bila(x, y)}`).join("")}<rect class="inel" x="318" y="238" width="708" height="392" rx="16" style="stroke-dasharray:10 9"/></g>
  <g data-k="lov"><path d="M940 340 L 1031 430 L 950 512" fill="none" stroke="#38d3ff" stroke-width="4" stroke-dasharray="9 7"/>${bila(1031, 430, 15)}${sg("fgz", "M1046 430 h 110", "cV")}</g>
  <g data-k="pereti">${["M296 340 h -74", "M296 540 h -74", "M500 226 v -74", "M850 226 v -74", "M480 646 v 64", "M860 646 v 64", "M1050 560 h 74"].map((q) => sg("fgz", q, "cV")).join("")}<rect class="inel" x="292" y="222" width="760" height="424" rx="6"/></g>`);
};
F.pascal = () => {
  const C = [1057, 382], D = [[1052, 190], [919, 250], [1185, 249], [1240, 381], [1185, 512], [918, 512], [1052, 570]];
  const jet = ([x, y]) => { const l = Math.hypot(x - C[0], y - C[1]), u = (x - C[0]) / l, w = (y - C[1]) / l, n = y > 540 ? 62 : 96, q = `M${x} ${y} q ${(u * n * .6).toFixed(0)} ${(w * n * .6).toFixed(0)} ${(u * n).toFixed(0)} ${(w * n + (Math.abs(u) > .3 ? 14 : 0)).toFixed(0)}`; return `<path d="${q}" fill="none" stroke="#5bb8f0" stroke-width="13" stroke-linecap="round" stroke-opacity=".85"/><path d="${q}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".9"/>`; };
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Bila lui Pascal: când pistonul este împins, apa țâșnește din toate găurile"><defs><marker id="fps" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fpsc"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fpsc)"><image href="img/t34-pascal.webp" width="1344" height="756"/></g>
  <g data-k="bila"><path d="M586 314 H 806 Q 826 322 838 338 H 872 M586 452 H 800 Q 822 446 836 432 H 872" fill="none" stroke="#5bb8f0" stroke-width="4" stroke-opacity=".8"/><circle cx="1057" cy="382" r="168" fill="#2f8fd6" fill-opacity=".2"/><path d="M586 314 H 806 L 838 338 H 890 V 432 H 838 L 806 452 H 586 Z" fill="#2f8fd6" fill-opacity=".2"/></g>
  <g data-k="forta">${sg("fps", "M200 262 H 470", "c5")}${et(335, 236, "F")}${sg("fps", "M610 382 H 690", "c6")}${sg("fps", "M720 382 H 800", "c6")}</g><g data-k="jet">${D.map(jet).join("")}</g></svg>`;
};
F.manometruM = () => {
  const X = 1031, Y = 435, p = (r, v) => { const a = (-135 + v * 0.675) * Math.PI / 180; return `${(X + r * Math.sin(a)).toFixed(1)} ${(Y - r * Math.cos(a)).toFixed(1)}`; }; let g = "";
  for (let v = 0; v <= 400; v += 20) g += `<path d="M${p(128, v)} L${p(v % 100 ? 118 : 108, v)}" stroke="#1b2438" stroke-width="${v % 100 ? 2.4 : 4}"/>`;
  for (let v = 0; v <= 400; v += 100) { const [a, b] = p(84, v).split(" "); g += `<text x="${a}" y="${+b + 8}" text-anchor="middle" fill="#1b2438" style="font:700 24px Inter,system-ui,sans-serif">${v}</text>`; }
  return peste("fmm", `<g data-k="rac"><rect class="inel" x="284" y="528" width="100" height="112" rx="12" style="stroke:#d2500f"/></g><g data-k="tub"><path class="inel" d="M139 288 C 128 176 210 72 336 72 C 460 72 532 160 532 258 C 532 368 468 440 392 450" style="stroke:#d2500f;stroke-width:9;stroke-dasharray:14 10"/></g>
  <g data-k="ac"><path class="inel" d="M318 358 L 365 116" style="stroke:#d2500f;stroke-width:9"/><circle class="inel" cx="334" cy="269" r="50" style="stroke:#d2500f"/></g>
  <g data-k="scala">${g}<text x="${X}" y="${Y + 104}" text-anchor="middle" fill="#1b2438" style="font:700 22px Inter,system-ui,sans-serif">${LB("kPa", "кПа", "kPa")}</text><path d="M${X} ${Y} L${p(112, 220)}" stroke="#c0261c" stroke-width="6" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="12" fill="#1b2438"/><circle class="inel" cx="${X}" cy="${Y}" r="142" style="stroke:#ffb020"/></g>`, 668);
};
F["foto-balon"] = () => peste("fbl", `<g data-k="m">${[[300, 420, 330, 508], [440, 420, 420, 540], [250, 560, 296, 574]].map(([a, b, c, d]) => sg("fbl", `M${a} ${b} L${c} ${d}`)).join("")}</g><g data-k="a"><path class="inel" d="M765 610 V 330 Q 772 190 944 176 Q 1114 190 1122 330 V 610" style="stroke:#fff"/></g>
  <g data-k="f">${[0, 60, 120, 180, 240, 300].map((u) => { const r = u * Math.PI / 180, q = (R) => `${(944 + R * Math.sin(r)).toFixed(0)} ${(432 - R * Math.cos(r)).toFixed(0)}`; return sg("fbl", `M${q(38)} L${q(112)}`, "c5"); }).join("")}</g>${et(402, 730, LB("cu aer", "с воздухом", "with air"))}${et(944, 730, LB("fără aer", "без воздуха", "without air"))}`);
F["foto-punga"] = () => { const G = [[486, 440, -92, 10], [448, 545, -100, 34], [858, 420, 92, 6], [902, 545, 100, 34], [560, 604, -10, 70], [676, 606, 0, 74], [792, 604, 10, 70]];
  return peste("fpg", `<g data-k="s">${sg("fpg", "M500 196 L 612 262", "c5")}${sg("fpg", "M850 196 L 738 262", "c5")}</g>${G.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#0a1a44" stroke="#fff" stroke-width="2"/>`).join("")}<g data-k="j"><g class="urma">${G.map(([x, y, a, b]) => { const q = `M${x} ${y} q ${a * .6} ${b * .2} ${a} ${b}`; return `<path d="${q}" fill="none" stroke="#3f9fe0" stroke-width="11" stroke-linecap="round" stroke-opacity=".9"/><path d="${q}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`; }).join("")}</g></g>`); };

/* 3.3 Presiunea atmosferică. Tubul: 0,6 px pe milimetru, coloana de 760 mm */
const hg = (id) => `<linearGradient id="${id}"><stop offset="0" stop-color="#6d747d"/><stop offset=".3" stop-color="#eef2f5"/><stop offset=".6" stop-color="#a4acb5"/><stop offset="1" stop-color="#5c636c"/></linearGradient>`;
F.torricelli = () => {
  const Y0 = 618, Y = (h) => Y0 - h * 0.6, mm = LB("mm", "мм", "mm"); let g = "";
  for (let h = 0; h <= 900; h += 20) g += `<path d="M596 ${Y(h)} h ${h % 100 ? -12 : -24}" stroke="#1b2438" stroke-width="${h % 100 ? 2 : 3}"/>`; for (let h = 0; h <= 900; h += 100) g += `<text x="564" y="${Y(h) + 8}" text-anchor="end" fill="#1b2438" style="font:700 22px Inter,system-ui,sans-serif">${h}</text>`;
  return peste("fto", `<defs>${hg("fhg")}</defs><rect x="500" y="${Y(930)}" width="100" height="${930 * 0.6 + 6}" rx="6" fill="#fff" fill-opacity=".8"/>${g}
  <g data-k="col"><path d="M657 ${Y0} V ${Y(760) + 5} Q 672 ${Y(760) - 7} 687 ${Y(760) + 5} V ${Y0} Z" fill="url(#fhg)"/>${sg("fto", `M724 ${Y0} V ${Y(760)}`, "c5", "2")}${et(748, 440, `760 ${mm}`, "start")}<path class="inel" d="M650 ${Y0} V ${Y(760)} H 694 V ${Y0}" style="stroke:#ffb020"/></g>
  <g data-k="vid"><rect class="inel" x="646" y="34" width="52" height="${Y(760) - 36}" rx="24"/></g>
  <g data-k="atm">${[590, 756].map((x) => sg("fto", `M${x} 500 V 606`, "")).join("")}${et(792, 566, LB("aerul", "воздух", "air"), "start")}</g><g data-k="vas"><ellipse class="inel" cx="672" cy="646" rx="150" ry="58" style="stroke:#ffb020"/></g>`);
};
F.barometru = () => {
  const cx = 1010, cy = 334, p = (r, v) => { const a = (v - 760) * 2.2 * Math.PI / 180; return [(cx + r * Math.sin(a)).toFixed(1), (cy - r * Math.cos(a)).toFixed(1)]; }; let g = "";
  for (let v = 700; v <= 820; v += 2) { const [a, b] = p(180, v), [c, d] = p(v % 10 ? 170 : v % 20 ? 163 : 156, v); g += `<path d="M${a} ${b} L${c} ${d}" stroke="#1b2438" stroke-width="${v % 10 ? 1.6 : 3}"/>`; }
  for (let v = 700; v <= 820; v += 20) { const [a, b] = p(132, v); if (v !== 760) g += `<text x="${a}" y="${+b + 8}" text-anchor="middle" fill="#1b2438" style="font:700 23px Inter,system-ui,sans-serif">${v}</text>`; }
  return peste("fbr", `<g data-k="cutie"><circle class="inel" cx="334" cy="335" r="153"/></g><g data-k="resort"><path class="inel" d="M168 236 Q 334 312 502 236" style="stroke:#ffb020;stroke-width:9"/></g>
  <g data-k="parghie"><path class="inel" d="M372 346 L 422 364 L 506 356 L 520 296 M400 356 L 388 534 L 194 474 L 154 332" style="stroke:#38d3ff;stroke-width:8;stroke-linejoin:round"/></g>
  <g data-k="ac">${g}<text x="${cx + 34}" y="${cy - 104}" text-anchor="middle" fill="#b23f06" style="font:800 25px Inter,system-ui,sans-serif">760</text><text x="${cx}" y="${cy + 112}" text-anchor="middle" fill="#1b2438" style="font:700 24px Inter,system-ui,sans-serif">${LB("mm Hg", "мм рт. ст.", "mm Hg")}</text><circle class="inel" cx="${cx}" cy="${cy}" r="194" style="stroke:#ffb020"/></g>`, 668);
};
F["foto-pahar"] = () => peste("fph", `<g data-k="p">${[520, 596, 672, 748, 824].map((x) => sg("fph", `M${x} 700 V 606`)).join("")}</g><g data-k="g">${sg("fph", "M674 440 V 506", "c5")}</g>`);
F["foto-magdeburg"] = () => { const a = [20, 60, 120, 160, 200, 240, 300, 340].map((u) => { const r = u * Math.PI / 180, q = (R) => `${(672 + R * Math.sin(r)).toFixed(0)} ${(379 - R * Math.cos(r)).toFixed(0)}`; return sg("fmg", `M${q(205)} L${q(126)}`); }).join("");
  return peste("fmg", `<g data-k="a">${a}</g><g data-k="v"><circle class="inel" cx="672" cy="379" r="92" style="stroke-dasharray:10 8"/></g><g data-k="r"><circle class="inel" cx="711" cy="373" r="30" style="stroke:#ffb020"/></g><g data-k="c">${sg("fmg", "M320 612 H 130", "c5")}${sg("fmg", "M1030 612 H 1220", "c5")}</g>`); };

/* 3.2 Presiunea hidrostatică. Jeturile: parabole calculate din adâncimea găurii (v² = 2gh), cu frecarea neglijată */
F.vasP = () => {
  const X = 469, S = 146, P0 = 735, jet = (y) => { const D = y - S, f = P0 - y, l = 2 * Math.sqrt(D * f), d = `M${X} ${y} Q ${(X + l / 2).toFixed(0)} ${y} ${(X + l).toFixed(0)} ${P0}`;
    return `<path d="${d}" fill="none" stroke="#2f8fd6" stroke-opacity=".75" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e6f5ff" stroke-opacity=".85" stroke-width="3"/><ellipse cx="${(X + l).toFixed(0)}" cy="${P0 + 2}" rx="34" ry="8" fill="#bfe3fa" fill-opacity=".8" stroke="#4b9fd8" stroke-width="2"/><circle cx="${X}" cy="${y}" r="5" fill="#0a1a44"/><path class="inel" d="${d}" style="stroke:#fff;stroke-width:3"/>`; };
  return peste("fvp", `<g data-k="sus">${jet(180)}</g>${jet(244)}<g data-k="jos">${jet(318)}</g>
  <g data-k="perete">${[180, 222, 264, 306, 348].map((y) => sg("fvp", `M379 ${y} h ${-(14 + (y - S) * 0.62).toFixed(0)}`, "c5")).join("")}</g>
  <g data-k="fund">${[396, 424, 452].map((x) => sg("fvp", `M${x} 366 v 118`, "cV")).join("")}</g>`);
};
F.forme = () => {
  const N = 300, vas = (k, a, b, c, d, f, cx, rx) => `<g data-k="${k}"><path d="M${a} ${N} L${c} ${f} Q ${(c + d) / 2} ${f + 26} ${d} ${f} L${b} ${N} Z" fill="#2f8fd6" fill-opacity=".36"/><ellipse cx="${(a + b) / 2}" cy="${N}" rx="${(b - a) / 2}" ry="9" fill="#9fd2f3" fill-opacity=".7" stroke="#2f8fd6" stroke-width="2"/>
    <path class="inel" d="M${c + 8} ${f + 8} H ${d - 8}" style="stroke:#ffb020;stroke-width:12;stroke-linecap:round"/>${sg("ffo", `M${(c + d) / 2} ${f - 62} V ${f + 6}`, "c5")}</g>`;
  return peste("ffo", `${vas("v1", 169, 472, 174, 468, 646)}${vas("v2", 594, 751, 595, 750, 646)}${vas("v3", 872, 1173, 920, 1120, 646)}
  <g data-k="nivel"><path d="M96 ${N} H 1260" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><path class="inel" d="M96 ${N} H 1260" style="stroke:#ffb020;stroke-width:6"/>${sg("ffo", `M118 ${N} V 654`, "", "2")}${et(96, 490, "h", "end")}</g>${et(672, 736, "p = ρ · g · h")}`);
};
F.manometru = () => peste("fmn", `<g data-k="caps"><ellipse class="inel" cx="157" cy="672" rx="88" ry="50" style="stroke:#ffb020"/></g><g data-k="cauciuc"><path class="inel" d="M236 668 C 330 660 420 560 440 400 C 455 250 480 145 560 145 C 600 145 611 170 611 210" style="stroke:#ffb020;stroke-width:16;stroke-opacity:.8"/></g>
  <g data-k="tub"><path class="inel" d="M611 240 V 540 A 62 62 0 0 0 735 540 V 150" style="stroke:#ffb020;stroke-width:40;stroke-opacity:.35"/></g>
  <g data-k="den" class="rasp"><rect x="598" y="372" width="27" height="54" fill="#e9e7e4"/><rect x="598" y="424" width="27" height="3" fill="#7d120c"/><rect x="721" y="324" width="27" height="56" fill="#dc2c1a"/><rect x="721" y="322" width="27" height="3" fill="#7d120c"/>
    <path d="M598 425 H 850 M748 323 H 850" stroke="#d2500f" stroke-width="3" stroke-dasharray="8 6"/>${sg("fmn", "M838 323 V 425", "c5", "2")}${et(862, 422, "h", "start")}</g>`);
F["foto-baraj"] = () => peste("fbj", `<g data-k="a"><path class="inel" d="M190 300 Q 480 262 730 300" style="stroke:#38d3ff;stroke-width:8"/></g><g data-k="s"><path d="M100 494 L 905 291" stroke="#38d3ff" stroke-width="6" stroke-linecap="round" stroke-opacity=".9"/><path class="inel" d="M100 494 L 905 291" style="stroke:#fff;stroke-width:12;stroke-opacity:.7"/></g>
  <g data-k="j"><path d="M560 706 L 958 636" stroke="#ffb020" stroke-width="14" stroke-linecap="round"/><path class="inel" d="M560 706 L 958 636" style="stroke:#fff;stroke-width:24;stroke-opacity:.6"/></g>${et(300, 420, LB("presiune mică", "малое давление", "low pressure"))}${et(700, 610, LB("presiune mare", "большое давление", "high pressure"))}`);

/* 3.1 Presiunea solidelor */
F.apasare = () => peste("fap", `<g data-k="mare"><path d="M74 458 H 594" stroke="#ffb020" stroke-width="7" stroke-linecap="round"/><path class="inel" d="M60 462 H 608" style="stroke-width:16;stroke:#ffb020"/></g>
  <g data-k="mica"><path d="M898 530 L 1046 552 L 1120 530" fill="none" stroke="#ffb020" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="inel" d="M892 534 L 1046 556 L 1126 534" style="stroke-width:16;stroke:#ffb020"/></g>
  <g data-k="forta">${[[334, 462], [1009, 548]].map(([x, y]) => `${sg("fap", `M${x} ${y} v 100`, "")}<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/>${et(x + 26, y + 92, `F<tspan dy="8" font-size="70%">n</tspan>`, "start")}`).join("")}</g>`, 668);
F.aria = () => { const L = (d) => `<path d="${d}" fill="none" stroke="#ffb020" stroke-width="7" stroke-linecap="round"/>`, I = (d) => `<path class="inel" d="${d}" style="stroke-width:16;stroke:#ffb020"/>`, g = (k, d) => `<g data-k="${k}">${L(d)}${I(d)}</g>`;
  return peste("far", `${g("schi", "M44 378 L 392 366")}${g("senile", "M832 374 H 1208")}${g("cutit", "M448 626 L 594 618")}<g data-k="cui"><circle cx="1008" cy="814" r="16" fill="none" stroke="#ffb020" stroke-width="6"/><circle class="inel" cx="1008" cy="814" r="30" style="stroke:#ffb020;stroke-width:9"/></g>
  ${et(334, 46, LB("arie mare: presiune mică", "большая площадь: малое давление", "large area: low pressure"))}${et(1010, 46, LB("arie mare: presiune mică", "большая площадь: малое давление", "large area: low pressure"))}${et(334, 474, LB("arie mică: presiune mare", "малая площадь: большое давление", "small area: high pressure"))}${et(1010, 474, LB("arie mică: presiune mare", "малая площадь: большое давление", "small area: high pressure"))}`, 848).replace('class="', 'class="mic-et '); };
F["foto-patine"] = () => peste("fpt", `<g data-k="a">${sg("fpt", "M232 622 H 872", "c5", "2")}${et(560, 666, `a = 30 ${LB("cm", "см", "cm")}`)}</g><g data-k="f">${sg("fpt", "M760 420 V 566")}${et(784, 470, `270 ${niu()}`, "start")}</g><g data-k="b"><circle class="inel" cx="250" cy="548" r="44" style="stroke:#d2500f"/>${et(116, 540, `b = 4 ${LB("mm", "мм", "mm")}`)}</g>`);

/* 2.8 Eroarea absolută: cele trei măsurări pe o axă desenată pe foaie */
F.eroare = () => {
  const X = (r) => 250 + (r - 2660) * 9, Y = 440, ro = "ρ, " + LB("kg/m³", "кг/м³", "kg/m³"); let g = "";
  for (let r = 2660; r <= 2750; r += 5) g += lC(X(r), Y, X(r), Y + (r % 10 ? 9 : 18), Cr, r % 10 ? 2 : 3); for (let r = 2660; r <= 2750; r += 20) g += tC(X(r), Y + 48, r);
  const m = (r, h) => `<path d="M${X(r)} ${Y - 14} V ${h}" stroke="#d2500f" stroke-width="3" stroke-dasharray="7 6"/><circle cx="${X(r)}" cy="${Y}" r="12" fill="#d2500f" stroke="#fff" stroke-width="3"/>${tC(X(r), h - 12, r, "middle", "font-size:28px;font-weight:800;fill:#b23f06")}`;
  return `<svg viewBox="0 0 1344 756" class="peste" role="img" aria-label="Trei valori măsurate, valoarea medie și intervalul rezultatului pe o axă">${foaie("fer", `
  <g data-k="int"><rect x="${X(2683)}" y="${Y - 66}" width="${X(2737) - X(2683)}" height="66" fill="#38bdf8" fill-opacity=".28"/><rect class="inel" x="${X(2683)}" y="${Y - 66}" width="${X(2737) - X(2683)}" height="66" style="stroke:#1d5fd0"/>
    <path d="M${X(2683)} ${Y + 84} H ${X(2737)} M${X(2683)} ${Y + 70} V ${Y + 98} M${X(2737)} ${Y + 70} V ${Y + 98} M${X(2710)} ${Y + 74} V ${Y + 94}" stroke="#1d5fd0" stroke-width="5"/>${tC(X(2696.5), Y + 126, "27")}${tC(X(2723.5), Y + 126, "27")}${tC(X(2710), Y + 178, `${LB("de la 2683 la 2737", "от 2683 до 2737", "from 2683 to 2737")}`, "middle", "font-size:28px;font-weight:800;fill:#1d5fd0")}</g>
  ${lC(200, Y, 1130, Y, Cr, 4, 'marker-end="url(#fer)"')}${g}${tI(1150, 380, ro, "end")}
  <g data-k="mas">${m(2670, 330)}${m(2720, 330)}${m(2740, 330)}</g>
  <g data-k="med"><path d="M${X(2710)} ${Y + 26} V 250" stroke="#15803d" stroke-width="6"/>${tC(X(2710), 232, `${LB("media", "среднее", "mean")}: 2710`, "middle", "font-size:32px;font-weight:800;fill:#15803d")}</g>`)}</svg>`;
};
F["foto-banca"] = () => peste("fba2", `<g data-k="z"><circle class="inel" cx="192" cy="534" r="52" style="stroke:#ffb020"/></g><g data-k="p"><path class="inel" d="M206 545 L 1112 636" style="stroke:#ffb020;stroke-width:9;stroke-linecap:round"/>${sg("fba2", "M206 590 L 1112 684", "c5", "2")}${et(520, 684, LB("lungimea băncii", "длина парты", "length of the desk"))}</g><g data-k="c"><circle class="inel" cx="1112" cy="636" r="52" style="stroke:#ffb020"/></g>`);
F["foto-cadere"] = () => peste("fca", `<g data-k="s"><path d="M740 186 H 880" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><circle class="inel" cx="796" cy="186" r="50" style="stroke:#ffb020"/></g>${sg("fca", "M796 470 V 640", "c6")}
  <g data-k="j"><path d="M700 706 H 900" stroke="#ffb020" stroke-width="7" stroke-linecap="round"/></g><g data-k="c"><text x="1062" y="466" text-anchor="middle" fill="#14202e" style="font:800 34px 'JetBrains Mono',monospace">${zec("0.39")}</text><circle class="inel" cx="1062" cy="455" r="112" style="stroke:#ffb020"/></g>`);

/* 2.6 Forța de frecare */
const ind = (F, n) => `${F}<tspan dy="8" font-size="70%">${n}</tspan>`;
F.frecare = () => peste("ffc", `<g data-k="Ft">${sg("ffc", "M586 409 H 776", "c5")}${et(700, 356, ind("F", "t"))}<circle cx="586" cy="409" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>
  <g data-k="Ff">${sg("ffc", "M380 512 H 190", "cV")}${et(174, 560, ind("F", "f"), "start")}<circle cx="380" cy="512" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>
  <g data-k="v">${sg("ffc", "M290 262 H 470", "c6")}${et(380, 236, VM)}</g><g data-k="asp"><path d="M176 518 H 584" stroke="#ffb020" stroke-width="6" stroke-dasharray="4 11" stroke-linecap="round"/><ellipse class="inel" cx="380" cy="518" rx="226" ry="28"/></g>`);
/* Aceeași ladă; săgeata frecării de rostogolire este doar mai scurtă, nu la scară */
F.rostogolire = () => peste("frr", `${lada(150, 330, 640)}${lada(820, 330, 594)}${[880, 985, 1090].map((x) => `<ellipse cx="${x}" cy="641" rx="26" ry="5" fill="rgba(15,20,30,.4)"/><circle cx="${x}" cy="617" r="23" fill="#8f98a3" stroke="#4b535e" stroke-width="3"/><circle cx="${x}" cy="617" r="15" fill="#c9d0d8"/><circle cx="${x}" cy="617" r="4" fill="#4b535e"/>`).join("")}
  <g data-k="alun">${sg("frr", "M315 634 H 85", "cV")}${et(66, 598, ind("F", "f"), "start")}${et(315, 712, LB("alunecare", "скольжение", "sliding"))}</g>
  <g data-k="rost">${sg("frr", "M842 640 H 806", "cV")}${et(794, 598, ind("F", "f"), "end")}${et(985, 712, LB("rostogolire", "качение", "rolling"))}</g>
  ${sg("frr", "M255 392 H 385", "c6")}${et(320, 366, VM)}${sg("frr", "M920 340 H 1050", "c6")}${et(985, 314, VM)}`);
F["foto-asperitati"] = () => peste("fas", `<g data-k="a">${sg("fas", "M560 130 H 790", "c6")}${[[330, 384], [555, 398], [694, 384], [1000, 384]].map(([x, y]) => `<ellipse class="inel" cx="${x}" cy="${y}" rx="60" ry="42" style="stroke:#ffb020"/>`).join("")}</g><g data-k="g">${[[90, 392], [450, 386], [920, 386]].map(([x, y]) => `<ellipse class="inel" cx="${x}" cy="${y}" rx="${x < 100 ? 80 : 62}" ry="26"/>`).join("")}</g>`);
F["foto-utila"] = () => peste("fut", `<g data-k="n"><ellipse class="inel" cx="500" cy="490" rx="105" ry="64" style="stroke:#ffb020"/></g><g data-k="t"><path class="inel" d="M55 385 Q 190 455 330 400 T 575 280" style="stroke:#ffb020;stroke-width:8"/></g>
  <g data-k="b"><ellipse class="inel" cx="1010" cy="300" rx="236" ry="180"/></g>${et(334, 640, LB("frecare mărită", "трение увеличено", "more friction"))}${et(1010, 640, LB("frecare micșorată", "трение уменьшено", "less friction"))}`, 668);

/* 2.5 Forța elastică */
const fel = (d = 8) => `F<tspan dy="${d}" font-size="70%">el</tspan>`;
F.resort = () => {
  const cota = (k, x, y1, y2, c, t, a, dx) => `<g data-k="${k}">${sg("frs", `M${x} ${y1} V ${y2}`, c, "2")}${et(x + dx, (y1 + y2) / 2 + 11, t, a)}</g>`;
  return peste("frs", `<path d="M250 157 H 900 M250 350 H 1190" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="10 8"/><path d="M900 157 H 1190 M900 441 H 1190" stroke="#d2500f" stroke-width="3" stroke-dasharray="10 8"/>
  ${cota("l0", 262, 157, 350, "", `l<tspan dy="8" font-size="70%">0</tspan>`, "end", -20)}${cota("l", 1090, 157, 441, "c5", "l", "start", 20)}${cota("dl", 890, 350, 441, "cR", "Δl", "end", -20)}
  <g data-k="Fel">${sg("frs", "M1000 492 V 382")}${et(976, 484, fel(), "end")}<circle cx="1000" cy="492" r="7" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>
  <g data-k="Fdef">${sg("frs", "M1022 455 V 565", "cV")}${et(1046, 520, `F<tspan dy="8" font-size="70%">def</tspan>`, "start")}<circle cx="1022" cy="455" r="7" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>`, 657);
};
F.graficFel = () => {
  const X = (d) => 270 + d * 160, Y = (f) => 636 - f * 54, cm = LB("cm", "см", "cm"), N = niu(), num = (x, y, t, a) => tC(x, y, t, a);
  let g = ""; for (let i = 1; i <= 5; i++) g += num(X(i), Y(0) + 32, i); for (let f = 2; f <= 10; f += 2) g += num(X(0) - 14, Y(f) + 8, f, "end");
  const dr = (k, f, c, t, tx, ty, a) => `<g data-k="${k}"><path d="M${X(0)} ${Y(0)} L${X(5)} ${Y(f)}" stroke="${c}" stroke-width="6" fill="none"/><path class="inel" style="stroke:${c};stroke-dasharray:9 7;stroke-width:3" d="M${X(2)} ${Y(0)} V ${Y(f * .4)} H ${X(0)}"/><circle cx="${X(2)}" cy="${Y(f * .4)}" r="9" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${tx}" y="${ty}" text-anchor="${a}" fill="${c}" style="font:700 28px Inter,system-ui,sans-serif">${t}</text></g>`;
  return `<svg viewBox="0 0 1344 756" class="peste" role="img" aria-label="Graficul forței elastice în funcție de alungire, pentru două resorturi">${foaie("fgf", `${patr(X(0), X(5), Y(10), Y(0), 80, 54)}
  <path d="M${X(0)} ${Y(0)} H 1130" stroke="${Cr}" stroke-width="4" marker-end="url(#fgf)"/><path d="M${X(0)} ${Y(0)} V 60" stroke="${Cr}" stroke-width="4" marker-end="url(#fgf)"/>${g}${num(X(0) - 14, Y(0) + 32, 0, "end")}
  ${tI(1130, 700, `Δl, ${cm}`, "end")}${tI(X(0) + 18, 72, `F<tspan dy="7" font-size="70%">el</tspan><tspan dy="-7" dx="7">, ${N}</tspan>`)}
  ${dr("A", 10, "#d2500f", LB("resortul 1: k = 200 N/m", "пружина 1: k = 200 Н/м", "spring 1: k = 200 N/m"), 690, 300, "end")}${dr("B", 5, "#1d5fd0", LB("resortul 2: k = 100 N/m", "пружина 2: k = 100 Н/м", "spring 2: k = 100 N/m"), 760, 572, "start")}`)}</svg>`;
};
F["foto-trambulina"] = () => peste("ftr", `<g data-k="f">${sg("ftr", "M850 636 V 470")}${et(880, 494, fel(), "start")}<circle cx="850" cy="636" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>
  <g data-k="d"><path class="inel" d="M590 530 Q 850 760 1120 530" style="stroke:#ffb020;stroke-width:7"/>${sg("ftr", "M700 520 V 600", "c5")}</g><g data-k="r"><ellipse class="inel" cx="190" cy="600" rx="150" ry="62"/></g>`);
F["foto-minge"] = () => peste("fmi", `<g data-k="d"><path d="M452 690 H 896" stroke="#ffb020" stroke-width="7" stroke-linecap="round"/><ellipse class="inel" cx="672" cy="676" rx="250" ry="34"/></g><g data-k="n">${sg("fmi", "M672 672 V 300")}${et(700, 326, "N", "start")}<circle cx="672" cy="672" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/></g>`);

/* 2.4 Forța de greutate. Corpurile de pe glob nu sunt la scară; fiecare stă cu picioarele spre centrul Pământului */
F.greutate = () => {
  const X = 672, Y = 388, R = 250, corp = (u, img, w, h, jos = 0) => `<g transform="rotate(${u} ${X} ${Y})"><g data-k="corpuri"><image href="${img}" x="${X - w / 2}" y="${Y - R - h + jos}" width="${w}" height="${h}"/></g></g>`;
  const sag = (u, h) => { const r = u * Math.PI / 180, p = (d) => `${(X + d * Math.sin(r)).toFixed(1)} ${(Y - d * Math.cos(r)).toFixed(1)}`; return sg("fgr", `M${p(R + h)} L${p(R + h - 118)}`, "c5") + `<circle cx="${p(R + h).split(" ")[0]}" cy="${p(R + h).split(" ")[1]}" r="6" fill="#fff"/>`; };
  return peste("fgr", `${corp(0, "img/s-elev.webp", 61, 114, 3)}${corp(78, "img/s-tei.webp", 104, 122, 6)}${corp(160, "img/s-lada.webp", 104, 57, 3)}${corp(-82, "img/s-auto.webp", 130, 60, 4)}
  <g data-k="sageti">${sag(0, 52)}${sag(78, 56)}${sag(160, 26)}${sag(-82, 24)}${et(698, 240, "G", "start")}</g>
  <g data-k="centru"><circle cx="${X}" cy="${Y}" r="9" fill="#fff" stroke="#0a1a44" stroke-width="3"/><circle class="inel" cx="${X}" cy="${Y}" r="30"/></g>`);
};
F.greutatePondere = () => peste("fgp", `<g data-k="N">${sg("fgp", "M669 392 V 232")}${et(697, 254, "N", "start")}</g>
  <g data-k="G">${sg("fgp", "M650 338 V 498", "c5")}${et(626, 500, "G", "end")}<circle cx="650" cy="338" r="7" fill="#ffb020" stroke="#fff" stroke-width="3"/></g>
  <g data-k="P">${sg("fgp", "M700 398 V 558", "cR")}${et(728, 556, "P", "start")}<circle cx="700" cy="398" r="7" fill="#4ade80" stroke="#fff" stroke-width="3"/></g><circle cx="669" cy="392" r="7" fill="#38d3ff" stroke="#fff" stroke-width="3"/><g data-k="masa"></g>`);
F["foto-luna"] = () => { const u = niu(); return peste("flu", `<g data-k="m">${et(345, 330, LB("m = 80 kg", "m = 80 кг", "m = 80 kg"), "end")}</g><circle cx="515" cy="440" r="7" fill="#fff"/>
  <g data-k="l">${sg("flu", "M515 440 v 64")}${et(620, 505, `128 ${u}`, "start")}</g><g data-k="p">${sg("flu", "M1010 250 v 392", "c5")}${et(1040, 640, `784 ${u}`, "start")}${et(1040, 282, LB("pe Pământ", "на Земле", "on the Earth"), "start")}</g>`); };
F["foto-barza"] = () => peste("fba", `<g data-k="g">${sg("fba", "M712 400 v 230", "c5")}${et(740, 628, `G = 90 ${niu()}`, "start")}</g><g data-k="c"><circle cx="712" cy="400" r="9" fill="#d92323" stroke="#fff" stroke-width="4"/><circle class="inel" cx="712" cy="400" r="30" style="stroke:#d92323"/></g>`);

/* 2.3 Echilibrul: forțele care se compensează */

/* 2.4 Forța de greutate, orientată spre centrul Pământului */

/* 2.4 Greutatea și ponderea */

/* 2.5 Resortul nedeformat și alungit */

/* 2.5 Graficul forței elastice pentru două resorturi */

/* 2.6 Forța de frecare la tragerea uniformă cu dinamometrul */

/* 2.6 Frecarea de alunecare și frecarea de rostogolire */

/* 2.8 Valoarea medie și eroarea absolută medie */

/* ===== Desenele capitolului 3 „Statica fluidelor” (clasa a VII-a) ===== */
/* apă și mercur; forțele de presiune pornesc din punctul de aplicație, perpendicular pe suprafață */
const apa = (x, y, w, h, extra = "") => `<rect class="fl-a" x="${x}" y="${y}" width="${w}" height="${h}"${extra}/>`;
const nisip = (x1, x2, y, h = 50) => `<rect class="fl-g" x="${x1}" y="${y}" width="${x2 - x1}" height="${h}"/>`;
const lbl = (x, y, a, b, anc = "start", cls = "c5") => `<text class="tx it" x="${x}" y="${y}" text-anchor="${anc}">${si(a, b, cls)}</text>`;

/* 3.1 Aceeași cărămidă pe fața mare și pe fața mică */

/* 3.1 Presiunea micșorată și mărită */

/* 3.2 Jeturile de apă și presiunea pe pereți */

/* 3.2 Paradoxul hidrostatic */

/* 3.2 Manometrul cu lichid și capsula */

/* 3.3 Experimentul lui Torricelli */

/* 3.3 Barometrul aneroid */

/* 3.4 Moleculele gazului lovesc pereții */

/* 3.4 Bila lui Pascal */

/* 3.4 Manometrul metalic */

/* 3.5 Vase comunicante */

/* 3.5 Presa hidraulică */

/* 3.5 Frâna hidraulică */

/* 3.6 Corpul cântărit în aer și în apă */

/* 3.6 Cauza forței Arhimede, pas cu pas */

/* 3.6 Plutirea corpurilor */


/* ===== Desenele capitolului 4 „Lucrul mecanic, puterea și energia mecanică” (clasa a VII-a) ===== */
/* forțele (roșu) pornesc din punctul de aplicație; viteza (albastru) pornește din centrul corpului */
const cota = (x1, x2, y, t) => `<path class="st2" d="M${x1} ${y - 8} V${y + 8} M${x2} ${y - 8} V${y + 8}"/><line class="st2" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><text class="tx it" x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle">${t}</text>`;
const cotaV = (x, y1, y2, t) => `<path class="st2" d="M${x - 8} ${y1} H${x + 8} M${x - 8} ${y2} H${x + 8}"/><line class="st2" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><text class="tx it" x="${x + 14}" y="${(y1 + y2) / 2 + 8}">${t}</text>`;
const solH = (x1, x2, y) => `<line class="st1" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>${Array.from({ length: Math.floor((x2 - x1) / 24) }, (_, i) => `<line class="hatch" x1="${x1 + 12 + i * 24}" y1="${y + 2}" x2="${x1 + i * 24}" y2="${y + 14}"/>`).join("")}`;

/* 4.1 Forța de tracțiune deplasează lada pe distanța d */
F.lucru = () => peste("flu", `<g data-k="start"><path class="inel" d="M118 313 L 213 293 H 422 V 520 L 389 566 H 124 Z" style="stroke-linejoin:round"/></g>
  <g data-k="forta">${sg("flu", "M836 380 H 1000", "c5")}<circle cx="836" cy="380" r="7" fill="#fff"/>${et(925, 356, ind("F", "t"))}</g>
  <g data-k="dist"><path d="M124 580 V 668 M524 580 V 668" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("flu", "M126 640 H 522", "c6", "2")}${et(324, 624, "d")}</g>
  <g data-k="viteza">${sg("flu", "M600 240 H 750", "")}${et(675, 218, VM)}</g>`);
/* 4.1 Semnul lucrului mecanic: forța în sensul mișcării, perpendiculară, opusă */
F.semnLucru = () => { const rand = (y, k, cul, t) => `<rect class="inel" x="560" y="${y - 40}" width="470" height="56" rx="12"/><circle cx="592" cy="${y - 12}" r="10" fill="${cul}" stroke="#fff" stroke-width="3"/>${et(618, y, t, "start")}`, j = (i) => `<tspan dy="8" font-size="70%">${i}</tspan>`;
  return peste("fsl", `${sg("fsl", "M210 235 H 340", "c6")}${et(275, 213, VM)}
  <g data-k="poz">${sg("fsl", "M436 380 H 600", "c5")}<circle cx="436" cy="380" r="7" fill="#fff"/>${et(610, 352, ind("F", "t"))}${rand(100, "poz", "#ff9f1c", `L = F${j("t")}<tspan dy="-8"> · d &gt; 0</tspan>`)}</g>
  <g data-k="zero">${sg("fsl", "M255 440 V 650", "")}<circle cx="255" cy="440" r="7" fill="#fff"/>${et(280, 646, "G", "start")}${rand(170, "zero", "#22c3f3", "L = 0")}</g>
  <g data-k="neg">${sg("fsl", "M225 564 H 70", "cV")}<circle cx="225" cy="564" r="7" fill="#fff"/>${et(70, 610, ind("F", "f"))}${rand(240, "neg", "#ff5a4d", `L = −F${j("f")}<tspan dy="-8"> · d &lt; 0</tspan>`)}</g>`); };
/* 4.1 Lucrul forței de greutate la urcare și la coborâre */
F.lucruG = () => peste("flg", `<g data-k="urca">${sg("flg", "M430 350 V 205", "c5")}${et(456, 250, VM, "start")}${sg("flg", "M320 493 V 690", "cV")}<circle cx="320" cy="493" r="7" fill="#fff"/>${et(344, 680, "G", "start")}${et(170, 90, "L = −G · h")}<rect class="inel" x="132" y="374" width="402" height="238" rx="8"/></g>
  <g data-k="coboara">${sg("flg", "M1150 590 V 735", "c5")}${et(1176, 700, VM, "start")}${sg("flg", "M1025 493 V 690", "cV")}<circle cx="1025" cy="493" r="7" fill="#fff"/>${et(1000, 680, "G", "end")}${et(1175, 90, "L = G · h")}<rect class="inel" x="810" y="374" width="402" height="238" rx="8"/></g>`);
F["foto-sac"] = () => peste("fsc", `<path d="M836 110 Q 868 110 890 180" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/><rect x="884" y="96" width="432" height="446" rx="26" fill="#0d1a33" fill-opacity=".62" stroke="#fff" stroke-opacity=".7" stroke-width="2.5"/>
  <image href="img/s-sacul.webp" x="935" y="238" width="330" height="161"/><path d="M1100 122 V 520" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="5 7"/>
  <g data-k="f">${sg("fsc", "M1100 318 V 168", "")}${et(1076, 190, "F", "end")}</g><g data-k="g">${sg("fsc", "M1100 318 V 468", "cV")}${et(1076, 474, "G", "end")}</g><circle cx="1100" cy="318" r="9" fill="#fff" stroke="#0d1a33" stroke-width="3"/>
  <g data-k="d">${et(1100, 622, "d = 0")}${et(1100, 680, "L = F · d = 0")}<ellipse class="inel" cx="668" cy="700" rx="125" ry="48"/></g>`);
F["foto-elastic"] = () => peste("fel", `<g data-k="f">${sg("fel", "M745 306 L 905 277", "c5")}<circle cx="745" cy="306" r="7" fill="#fff"/>${et(830, 344, "F")}</g><g data-k="r">${sg("fel", "M330 608 L 175 634", "cV")}<circle cx="330" cy="608" r="7" fill="#fff"/>${et(240, 680, ind("F", "f"))}</g><g data-k="d">${sg("fel", "M620 672 L 1010 602", "c6")}${et(830, 690, "d")}</g>`);
/* 4.2 Același lucru, timpi diferiți: lada urcă de la sol până la nivelul celei de-a treia plăci */
F.putere = () => { const sec = LB("s", "с", "s"), mac = (x, k, i, t) => `<g data-k="${k}"><image href="img/s-lada.webp" x="${x - 66}" y="608" width="132" height="72" opacity=".42"/><path d="M${x} 122 L ${x - 52} 146 M${x} 122 L ${x + 52} 146" stroke="#20242b" stroke-width="4"/><image href="img/s-lada.webp" x="${x - 66}" y="143" width="132" height="72"/>
    ${sg("fpu", `M${x} 600 V 236`, "c5")}${et(x + 24, 430, `t<tspan dy="8" font-size="70%">${i}</tspan><tspan dy="-8"> = ${t} ${sec}</tspan>`, "start")}<rect class="inel" x="${x - 78}" y="130" width="156" height="96" rx="10"/></g>`;
  return peste("fpu", `${mac(302, "rapid", 1, 60)}${mac(1047, "lent", 2, 90)}<g data-k="h"><path d="M1120 215 H 1300 M1120 680 H 1300" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fpu", "M1250 217 V 678", "c6", "2")}${et(1232, 540, "h", "end")}</g>
  ${et(672, 330, `L<tspan dy="8" font-size="70%">1</tspan><tspan dy="-8"> = L</tspan><tspan dy="8" font-size="70%">2</tspan>`)}${et(672, 392, `P<tspan dy="8" font-size="70%">1</tspan><tspan dy="-8"> &gt; P</tspan><tspan dy="8" font-size="70%">2</tspan>`)}`); };
F["foto-abur"] = () => peste("fab", `<g data-k="c"><rect class="inel" x="250" y="345" width="126" height="228" rx="16"/></g><g data-k="b"><path class="inel" d="M298 50 L 1006 172 L 998 236 L 296 104 Z" style="stroke-linejoin:round"/></g><g data-k="v"><circle class="inel" cx="969" cy="590" r="252"/></g>`);
F["foto-urcus"] = () => peste("fur", `<g data-k="f">${sg("fur", "M862 496 L 1060 455", "c5")}<circle cx="862" cy="496" r="7" fill="#fff"/>${et(1000, 520, ind("F", "t"))}</g><g data-k="v">${sg("fur", "M600 318 L 790 279", "")}${et(690, 268, VM)}</g><g data-k="p">${et(330, 118, `P = F · ${VM}`)}<rect class="inel" x="190" y="66" width="280" height="76" rx="14"/></g>`);
F["foto-scari"] = () => { const j = LB("J", "Дж", "J"), w = LB("W", "Вт", "W"), n = niu(); return peste("fsr", `<g data-k="g">${sg("fsr", "M590 360 V 560", "cV")}<circle cx="590" cy="360" r="7" fill="#fff"/>${et(566, 562, `G = 500 ${n}`, "end")}</g>
  <g data-k="h"><path d="M900 312 H 1240 M420 702 H 1240" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fsr", "M1150 314 V 700", "c5", "2")}${et(1130, 470, "h", "end")}</g><g data-k="p">${et(24, 262, `L = 4500 ${j}`, "start")}${et(24, 322, `P = 300 ${w}`, "start")}<rect class="inel" x="12" y="212" width="290" height="132" rx="14"/></g>`); };

/* 4.3 Energia cinetică: două bile, de la aceeași înălțime, împing bara pe distanțe diferite */
F.cinetica = () => { const jos = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`, r = (y, k, i, x, cy, raza, d, m) => `<g data-k="${k}"><path d="M178 ${y + 137} L 448 ${y + 300}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/><circle class="inel" cx="${x}" cy="${cy}" r="${raza + 7}"/>${et(x + raza + 124, cy + 4, m, "start")}
    <path d="M517 ${y + 334} V ${y + 368} M${517 + d} ${y + 334} V ${y + 368}" stroke="#fff" stroke-width="3"/>${sg("fcn", `M519 ${y + 352} H ${515 + d}`, "c5", "2")}${et(517 + d + 16, y + 362, `d${jos(i)}`, "start")}<rect class="inel" x="${511 + d}" y="${y + 252}" width="152" height="82" rx="8"/></g>`;
  return peste("fcn", `${r(0, "a", 1, 130, 89, 20, 150, `m${jos(1)}`)}${r(378, "b", 2, 141, 450, 40, 520, `m${jos(2)}<tspan dy="-8"> &gt; m</tspan>${jos(1)}`)}`); };

/* 4.3 Energia potențială: berbecul ridicat deasupra țărușului */
F.potentiala = () => peste("fpo", `<g data-k="corp"><path class="inel" d="M552 176 H 640 L 672 112 L 706 176 H 792 V 300 H 746 V 357 H 598 V 300 H 552 Z" style="stroke-linejoin:round"/>${sg("fpo", "M672 240 V 420", "cV")}<circle cx="672" cy="240" r="7" fill="#fff"/>${et(648, 420, "G", "end")}</g>
  <g data-k="tarus"><rect class="inel" x="608" y="452" width="126" height="272" rx="10"/></g>
  <g data-k="h"><path d="M750 357 H 910 M734 460 H 910" stroke="#ffb020" stroke-width="3" stroke-dasharray="9 7"/>${sg("fpo", "M888 359 V 458", "c5", "2")}${et(912, 422, "h", "start")}${et(1110, 130, `E<tspan dy="8" font-size="70%">p</tspan><tspan dy="-8"> = m · g · h</tspan>`)}</g>`);
F["foto-demolare"] = () => peste("fdm", `<g data-k="b"><circle class="inel" cx="852" cy="414" r="142"/>${sg("fdm", "M852 414 H 1030", "")}<circle cx="852" cy="414" r="7" fill="#fff"/>${et(920, 392, VM)}</g><g data-k="z"><path class="inel" d="M880 110 L 1040 90 L 1100 230 L 1110 420 L 1060 600 L 900 650 L 960 540 L 1000 400 L 960 270 Z" style="stroke-linejoin:round"/></g>`);
F["foto-mingefotbal"] = () => { const k = LB("kg", "кг", "kg"), v = LB("m/s", "м/с", "m/s"), j = LB("J", "Дж", "J"); return peste("fmn", `<g data-k="m"><circle class="inel" cx="672" cy="377" r="182"/>${et(390, 330, `m = ${zec(0.45)} ${k}`)}</g><g data-k="v">${sg("fmn", "M672 377 H 1080", "")}<circle cx="672" cy="377" r="8" fill="#fff"/>${et(1010, 350, `${VM} = 20 ${v}`)}</g><g data-k="e">${et(250, 104, `E<tspan dy="8" font-size="70%">c</tspan><tspan dy="-8"> = 90 ${j}</tspan>`)}<rect class="inel" x="130" y="56" width="240" height="78" rx="14"/></g>`); };

/* 4.4 Discul lui Maxwell: energia potențială se transformă în energie cinetică și invers */
F.maxwell = () => { const Y = [246, 373, 500], jos = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`,
  disc = (y) => `<path d="M385 126 V ${y} M531 126 V ${y}" stroke="#2b2f36" stroke-width="5"/><path d="M385 126 V ${y} M531 126 V ${y}" stroke="#f3efe2" stroke-width="2.6"/><image href="img/s-maxwell.webp" x="363" y="${y - 102}" width="190" height="204"/>${[-1, 1].map((k) => `<path d="M${458 + 73 * k - 6} ${y - 6} h 12 M${458 + 73 * k - 6} ${y - 1} h 12 M${458 + 73 * k - 6} ${y + 4} h 12" stroke="#f3efe2" stroke-width="3.4"/>`).join("")}`,
  bara = (x, f, c, t) => `<rect x="${x}" y="200" width="84" height="320" rx="8" fill="#0d1a33" fill-opacity=".28"/>${f ? `<rect x="${x}" y="${520 - 320 * f}" width="84" height="${320 * f}" rx="8" fill="${c}"/>` : ""}${et(x + 42, 566, `E${jos(t)}`)}`,
  stare = (k, i, f, x) => `<g data-k="${k}">${disc(Y[i])}${bara(830, 1 - f, "#ffb020", "p")}${bara(980, f, "#38bdf8", "c")}${x}</g>`,
  rot = (y, o) => `<path d="M${o > 0 ? 430 : 486} ${y + 118} Q 458 ${y + 134} ${o > 0 ? 486 : 430} ${y + 118}" fill="none" stroke="#fff" stroke-width="5" marker-end="url(#fmx)"/>`;
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Discul suspendat pe două fire coboară rotindu-se și urcă din nou aproape la aceeași înălțime"><defs><marker id="fmx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fmxc"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fmxc)"><image href="img/t44-stativ.webp" width="1344" height="756"/></g>
  <path d="M190 500 H 700" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>${et(172, 510, "O")}${et(722, 510, "O′")}
  <path d="M200 246 H 350" stroke="#ffb020" stroke-width="3" stroke-dasharray="9 7"/>${sg("fmx", "M226 248 V 498", "c5", "2")}${et(204, 384, "h", "end")}
  ${stare("sus", 0, 0, et(690, 250, `${VM} = 0`))}${stare("mijloc", 1, .5, `${sg("fmx", "M660 320 V 420", "")}${et(684, 380, VM, "start")}`)}${stare("jos", 2, 1, "")}</svg>`; };

/* 4.4 Bila care cade: energia potențială scade, energia cinetică crește, suma rămâne aceeași */
F.cadere = () => { const f = [0, .25, .5, .75, 1], jos = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`, y = (k) => 96 + k * 552, rr = (x, h, c) => h > 0 ? `<rect x="${x}" y="${640 - h}" width="54" height="${h}" rx="6" fill="${c}"/>` : "";
  return peste("fcd", `<ellipse cx="176" cy="690" rx="50" ry="8" fill="rgba(20,15,10,.4)"/>
  <g data-k="bila">${f.map((k, i) => `<image href="img/s-bila-otel.webp" x="136" y="${y(k) - 40}" width="80" height="80" opacity="${i ? .5 + .12 * i : 1}"/>${et(120, y(k) + 12, "abcde"[i], "end")}`).join("")}${sg("fcd", `M262 ${y(0)} V ${y(1)}`, "c5", "2")}${et(282, 384, "h", "start")}</g>
  <g data-k="bare"><rect x="356" y="196" width="944" height="452" rx="14" fill="#0d1a33" fill-opacity=".5"/>${f.map((k, i) => `${rr(388 + i * 184, 400 * (1 - k), "#ffb020")}${rr(446 + i * 184, 400 * k, "#38bdf8")}${et(444 + i * 184, 694, "abcde"[i])}`).join("")}<path d="M366 240 H 1290" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><path d="M366 640 H 1290" stroke="#fff" stroke-width="3"/></g>
  <g data-k="leg"><rect x="372" y="78" width="30" height="30" rx="5" fill="#ffb020"/>${et(414, 104, `E${jos("p")}`, "start")}<rect x="502" y="78" width="30" height="30" rx="5" fill="#38bdf8"/>${et(544, 104, `E${jos("c")}`, "start")}${et(1262, 104, `E = E${jos("p")}<tspan dy="-8"> + E</tspan>${jos("c")}<tspan dy="-8"> = const.</tspan>`, "end")}</g>`); };
F["foto-montagne"] = () => { const j = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`; return peste("fmg", `<path d="M90 690 H 1330" stroke="#ffb020" stroke-width="3" stroke-dasharray="10 8"/><g data-k="s"><path d="M560 160 H 800" stroke="#ffb020" stroke-width="3" stroke-dasharray="10 8"/><ellipse class="inel" cx="560" cy="180" rx="118" ry="72" transform="rotate(20 560 180)"/>${et(900, 120, `E${j("p")}<tspan dy="-8"> max</tspan>`, "start")}</g>
  <g data-k="c">${sg("fmg", "M790 160 V 686", "c5", "2")}${et(812, 500, "h", "start")}${sg("fmg", "M690 262 L 752 372", "")}${et(724, 292, VM, "start")}</g><g data-k="j">${sg("fmg", "M1090 612 L 1240 646", "")}${et(1160, 596, VM)}${et(1120, 540, `E${j("c")}<tspan dy="-8"> max</tspan>`)}</g>`); };
F["foto-mar"] = () => { const j = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`, m = LB("m", "м", "m"), u = LB("m/s", "м/с", "m/s"), mar = (y, o) => `<image href="img/s-mar.webp" x="790" y="${y - 26}" width="55" height="52" opacity="${o}"/>`; return peste("fmr", `<path d="M817 388 V 640" stroke="#fff" stroke-width="3" stroke-dasharray="8 9"/><path d="M850 360 H 1130 M850 552 H 990 M740 660 H 1130" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>
  <g data-k="a"><circle class="inel" cx="817" cy="360" r="38"/>${et(780, 330, `${VM}${j(0)}<tspan dy="-8"> = 0</tspan>`, "end")}${sg("fmr", "M1100 362 V 658", "c5", "2")}${et(1118, 500, `h${j(0)}<tspan dy="-8"> = 5 ${m}</tspan>`, "start")}</g>
  <g data-k="b">${mar(552, .85)}<circle class="inel" cx="817" cy="552" r="38"/>${sg("fmr", "M817 552 V 626", "")}${et(778, 530, `${VM}${j(1)}<tspan dy="-8"> = 8 ${u}</tspan>`, "end")}${sg("fmr", "M960 554 V 658", "c5", "2")}${et(976, 618, `h${j(1)}<tspan dy="-8"> = ${zec(1.8)} ${m}</tspan>`, "start")}</g>
  <g data-k="c">${mar(660, 1)}<circle class="inel" cx="817" cy="660" r="38"/>${sg("fmr", "M817 660 V 748", "")}${et(778, 700, `${VM} = 10 ${u}`, "end")}</g>`); };
F["foto-penduldeacasa"] = () => { const j = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`, b = (x, y, o) => `<path d="M552 58 L ${x} ${y}" stroke="#fff" stroke-width="2.4" stroke-opacity="${o}"/><image href="img/s-bila-otel.webp" x="${x - 13}" y="${y - 13}" width="26" height="26" opacity="${o}"/>`; return peste("fpn", `<path d="M887 300 A 415 415 0 0 1 220 306" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="12 9"/><path d="M150 300 H 860" stroke="#ffb020" stroke-width="3" stroke-dasharray="10 8"/>
  <g data-k="a"><circle class="inel" cx="887" cy="300" r="26"/>${et(800, 180, `E${j("p")}<tspan dy="-8"> max</tspan>`)}</g><g data-k="b">${b(552, 470, .95)}<circle class="inel" cx="552" cy="470" r="26"/>${sg("fpn", "M552 470 H 430", "")}${et(440, 446, VM)}${et(552, 630, `E${j("c")}<tspan dy="-8"> max</tspan>`)}</g>
  <g data-k="c">${b(224, 312, .8)}<circle class="inel" cx="224" cy="312" r="26"/>${et(224, 384, `${VM} = 0`)}</g>`); };

/* ===== Desenele capitolului 5 „Echilibrul de rotație” (clasa a VII-a) ===== */
/* forțele pornesc din punctul de aplicație; lungimile săgeților respectă condiția de echilibru */
const sprijin = (x, y) => `<polygon class="fl-c" points="${x},${y + 2} ${x - 14},${y + 28} ${x + 14},${y + 28}"/><text class="tx it" x="${x}" y="${y + 48}" text-anchor="middle">O</text>`;
const bara = (x1, x2, y) => `<rect class="fl-y" x="${x1}" y="${y - 5}" width="${x2 - x1}" height="10" rx="3"/>`;

/* 5.1 Pârghia. Brațele sunt distanțe orizontale, fiindcă forțele sunt verticale */
const jos5 = (t) => `<tspan dy="8" font-size="70%">${t}</tspan>`, pO = (x, y, t = "O", dx = 0, dy = 46) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/>${et(x + dx, y + dy, t)}`;
const cotaB = (id, x1, x2, y, i, pe) => `${sg(id, `M${x1} ${y} H ${x2}`, "c6", "2")}${et((x1 + x2) / 2, y + (pe || -12), ind("b", i))}`;
const lemnB = (id, x1, x2, y, extra) => `<defs><linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efcb95"/><stop offset=".55" stop-color="#c9955a"/><stop offset="1" stop-color="#8a5f2e"/></linearGradient></defs><rect x="${x1}" y="${y - 13}" width="${x2 - x1}" height="26" rx="6" fill="url(#${id}l)" stroke="#6d4a22" stroke-width="1.5"/>${extra || ""}`;
F.parghii = () => { const id = "fpg", v = (x, y1, y2) => `<path d="M${x} ${y1} V ${y2}" stroke="#fff" stroke-width="2.4" stroke-dasharray="7 6"/>`, f = (x, y, l, i, c, a) => `${sg(id, `M${x} ${y} v ${l}`, c)}<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>${et(x + (a === "end" ? -14 : 14), y + l * .75 + 8, ind("F", i), a || "start")}`, nr = (x, y, t) => `<rect x="${x}" y="${y}" width="62" height="46" rx="12" fill="#0d1a33" fill-opacity=".78"/>${et(x + 31, y + 34, t)}`;
  const sch = (y, t, a) => `${et(730, y + 10, t)}<rect x="800" y="${y - 7}" width="480" height="14" rx="5" fill="#d9a566"/>${a.map(([x, k]) => k === "O" ? `<path d="M${x} ${y + 7} l -16 30 h 32 z" fill="#ffb020"/>${et(x + 38, y + 40, "O")}` : `${sg(id, k === 1 && t !== "I" ? `M${x} ${y} v -46` : `M${x} ${y} v 46`, k === 1 ? "" : "cV")}${et(x + 16, k === 1 && t !== "I" ? y - 18 : y + 42, ind("F", k), "start")}`).join("")}`;
  return peste(id, `<g data-k="o1">${nr(76, 12, "I")}<rect class="inel" x="6" y="6" width="658" height="364" rx="12"/>${f(228, 136, 44, 1, "", "end")}${f(500, 287, 78, 2, "cV")}${pO(453, 274, "O", -26, 34)}</g>
  <g data-k="o2">${nr(750, 12, "II")}<rect class="inel" x="680" y="6" width="658" height="364" rx="12"/>${f(1220, 134, -56, 1, "")}${f(954, 160, 118, 2, "cV")}${pO(861, 283, "O", -30, 10)}</g>
  <g data-k="o3">${nr(76, 392, "III")}<rect class="inel" x="6" y="386" width="658" height="364" rx="12"/>${f(253, 531, -106, 1, "", "end")}${f(527, 416, 40, 2, "cV")}${pO(212, 565, "O", -26, 24)}</g>
  <g data-k="brat">${v(228, 60, 130)}${v(453, 60, 266)}${v(500, 60, 280)}${cotaB(id, 230, 451, 74, 1)}${sg(id, "M455 74 H 498", "c6", "2")}${et(480, 52, ind("b", 2))}
    ${v(861, 292, 354)}${v(954, 292, 332)}${v(1220, 200, 354)}${cotaB(id, 863, 952, 324, 2, -10)}${cotaB(id, 863, 1218, 352, 1, -10)}${v(212, 576, 728)}${v(253, 540, 700)}${v(527, 470, 728)}${sg(id, "M214 690 H 251", "c6", "2")}${et(276, 700, ind("b", 1), "start")}${cotaB(id, 214, 525, 726, 2, -8)}</g>
  ${sch(440, "I", [[840, 1], [1090, "O"], [1190, 2]])}${sch(570, "II", [[840, "O"], [960, 2], [1220, 1]])}${sch(690, "III", [[840, "O"], [960, 1], [1220, 2]])}`); };
/* 5.1 Brațul unei forțe oblice: F1 · b1 = F2 · b2, săgețile sunt la aceeași scară */
F.brat = () => { const O = [672, 102], P = [1232, 102], u = [-0.5, Math.sqrt(3) / 2], pr = 280, r = (n) => n.toFixed(1), N = [P[0] + pr * u[0], P[1] + pr * u[1]], v = [O[0] - N[0], O[1] - N[1]], l = Math.hypot(...v), w = [v[0] / l * 24, v[1] / l * 24], z = [-u[0] * 24, -u[1] * 24], f1 = 150, b2 = 360, f2 = f1 * l / b2;
  return peste("fbr", `${lemnB("fbr", 290, 1254, 102)}<g data-k="suport"><path d="M${r(P[0] - 100 * u[0])} ${r(P[1] - 100 * u[1])} L ${r(P[0] + 400 * u[0])} ${r(P[1] + 400 * u[1])}" stroke="#ffb020" stroke-width="4" stroke-dasharray="12 9"/><path class="inel" d="M${r(P[0] - 100 * u[0])} ${r(P[1] - 100 * u[1])} L ${r(P[0] + 400 * u[0])} ${r(P[1] + 400 * u[1])}"/></g>
  ${sg("fbr", `M${P[0]} ${P[1]} L ${r(P[0] + f1 * u[0])} ${r(P[1] + f1 * u[1])}`, "")}<circle cx="${P[0]}" cy="${P[1]}" r="7" fill="#fff"/>${et(1212, 236, ind("F", 1), "start")}
  <g data-k="brat1"><path d="M${O[0]} ${O[1]} L ${r(N[0])} ${r(N[1])}" stroke="#0a1a44" stroke-opacity=".55" stroke-width="10"/><path d="M${O[0]} ${O[1]} L ${r(N[0])} ${r(N[1])}" stroke="#fff" stroke-width="5"/><path d="M${r(N[0] + w[0])} ${r(N[1] + w[1])} L ${r(N[0] + w[0] + z[0])} ${r(N[1] + w[1] + z[1])} L ${r(N[0] + z[0])} ${r(N[1] + z[1])}" fill="none" stroke="#fff" stroke-width="4"/>${et(900, 290, ind("b", 1), "end")}<path class="inel" d="M${O[0]} ${O[1]} L ${r(N[0])} ${r(N[1])}"/></g>
  <g data-k="brat2">${sg("fbr", `M312 102 V ${r(102 + f2)}`, "cV")}<circle cx="312" cy="102" r="7" fill="#fff"/>${et(336, 300, ind("F", 2), "start")}${cotaB("fbr", 314, 670, 56, 2)}</g><g data-k="o">${pO(672, 102, "O", -36, 58)}<circle class="inel" cx="672" cy="102" r="26"/></g>`); };
/* 5.1 Regula de aur: capetele pârghiei parcurg distanțe proporționale cu brațele (3 : 1) */
F.regulaAur = () => { const O = [672, 118], b1 = 570, b2 = 190, a = 12 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), r = (n) => n.toFixed(1), D = [O[0] + b1 * c, O[1] + b1 * s], S = [O[0] - b2 * c, O[1] - b2 * s];
  return peste("fra", `<g opacity=".4">${lemnB("fra", O[0] - b2 - 16, O[0] + b1 + 16, O[1])}</g><g transform="rotate(12 ${O[0]} ${O[1]})">${lemnB("frb", O[0] - b2 - 16, O[0] + b1 + 16, O[1])}</g>
  <g data-k="d1"><path d="M${O[0] + b1} ${O[1]} H 1312 M${r(D[0])} ${r(D[1])} H 1312" stroke="#fff" stroke-width="2.6" stroke-dasharray="8 7"/>${sg("fra", `M1296 ${O[1] + 2} V ${r(D[1] - 2)}`, "c5", "2")}${et(1282, 190, ind("d", 1), "end")}${sg("fra", `M${r(D[0])} ${r(D[1])} v 60`, "")}<circle cx="${r(D[0])}" cy="${r(D[1])}" r="7" fill="#fff"/>${et(1206, 300, ind("F", 1), "end")}</g>
  <g data-k="d2"><path d="M${O[0] - b2} ${O[1]} H 420 M${r(S[0])} ${r(S[1])} H 420" stroke="#fff" stroke-width="2.6" stroke-dasharray="8 7"/>${sg("fra", `M436 ${r(S[1] + 1)} V ${O[1] - 1}`, "c5", "2")}${et(416, 110, ind("d", 2), "end")}${sg("fra", `M${r(S[0])} ${r(S[1])} v 180`, "cV")}<circle cx="${r(S[0])}" cy="${r(S[1])}" r="7" fill="#fff"/>${et(462, 250, ind("F", 2), "end")}</g>
  ${pO(672, 118, "O", 34, 66)}${et(1010, 480, `F${jos5(1)}<tspan dy="-8"> · d</tspan>${jos5(1)}<tspan dy="-8"> = F</tspan>${jos5(2)}<tspan dy="-8"> · d</tspan>${jos5(2)}`)}`); };
F["foto-ranga"] = () => { const n = niu(), m = LB("m", "м", "m"), v = (x, y) => `<path d="M${x} 150 V ${y}" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>`; return peste("frg", `<g data-k="br">${v(400, 238)}${v(905, 540)}${v(1000, 566)}${sg("frg", "M402 166 H 903", "c6", "2")}${et(652, 150, `b${jos5(1)}<tspan dy="-8"> = ${zec(1.2)} ${m}</tspan>`)}${sg("frg", "M907 166 H 998", "c6", "2")}${et(916, 128, `b${jos5(2)}<tspan dy="-8"> = ${zec(.3)} ${m}</tspan>`, "start")}</g>
  <g data-k="a">${sg("frg", "M400 245 V 305", "")}<circle cx="400" cy="245" r="7" fill="#fff"/>${et(376, 316, `F${jos5(1)}<tspan dy="-8"> = 200 ${n}</tspan>`, "end")}</g><g data-k="b">${sg("frg", "M1000 574 V 742", "cV")}<circle cx="1000" cy="574" r="7" fill="#fff"/>${et(1022, 712, `F${jos5(2)}<tspan dy="-8"> = 800 ${n}</tspan>`, "start")}</g><g data-k="o">${pO(905, 548, "O", -44, 14)}<ellipse class="inel" cx="905" cy="602" rx="82" ry="62"/></g>`); };
F["foto-monede"] = () => peste("fmd", `<path d="M186 300 V 380 M671 300 V 330 M913 300 V 356" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/><g data-k="a">${sg("fmd", "M188 312 H 669", "c6", "2")}${et(428, 296, ind("b", 1))}${sg("fmd", "M186 402 V 472", "")}${et(210, 480, "F", "start")}<ellipse class="inel" cx="186" cy="393" rx="68" ry="34"/></g>
  <g data-k="b">${sg("fmd", "M673 312 H 911", "c6", "2")}${et(792, 296, ind("b", 2))}${sg("fmd", "M913 402 V 542", "cV")}${et(937, 540, "2F", "start")}<ellipse class="inel" cx="913" cy="389" rx="70" ry="38"/></g><g data-k="o">${pO(671, 446, "O", 44, 14)}<rect class="inel" x="636" y="436" width="72" height="172" rx="20"/></g>`);

/* 5.2 Scripetele: roata, furca, firul, greutatea și inelul de care tragem */
const SC = {
  furca: (x, y1, y2) => `<path d="M${x} ${y1} V ${y2}" stroke="#2b2f36" stroke-width="15" stroke-linecap="round"/><path d="M${x} ${y1} V ${y2}" stroke="#8f98a3" stroke-width="10" stroke-linecap="round"/><circle cx="${x}" cy="${y1 > y2 ? y1 : y1}" r="9" fill="#eef2f5" stroke="#2b2f36" stroke-width="2.5"/>`,
  roata: (x, y, r) => `<image href="img/s-scripete.webp" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>`,
  fir: (d) => `<path d="${d}" fill="none" stroke="#1b2438" stroke-width="7"/><path d="${d}" fill="none" stroke="#f6e7c4" stroke-width="4"/>`,
  greu: (x, y, h) => `<image href="img/s-greutate.webp" x="${x - h * .214}" y="${y}" width="${h * .428}" height="${h}"/>`,
  inel: (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#0d1a33" stroke-width="10"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#f0701a" stroke-width="6"/>`,
  // scripetele mobil: capătul fix la (x − r; 115), axa la (x; yp), mâna la (x + r; ym)
  mobil: (id, x, r, yp, ym, F, gr) => `${SC.fir(`M${x - r} 118 V ${yp} A ${r} ${r} 0 0 0 ${x + r} ${yp} V ${ym + 15}`)}${SC.roata(x, yp, r - 4)}${SC.furca(x, yp, yp + r + 14)}${SC.greu(x, yp + r + 10, gr)}${SC.inel(x + r, ym)}${sg(id, `M${x} ${yp + r + 10 + gr / 2} v ${F}`, "cV")}<circle cx="${x}" cy="${yp + r + 10 + gr / 2}" r="6" fill="#fff"/>${sg(id, `M${x + r} ${ym} v ${-F / 2}`, "")}` };
F.scripeti = () => peste("fsc", `${SC.fir("M378 400 V 250 A 62 62 0 0 1 502 250 V 395")}${SC.roata(440, 250, 58)}${SC.furca(440, 250, 122)}${SC.greu(378, 396, 122)}${SC.inel(502, 410)}
  <g data-k="fix"><circle class="inel" cx="440" cy="250" r="72"/></g><g data-k="f2a">${sg("fsc", "M378 457 V 567", "cV")}<circle cx="378" cy="457" r="6" fill="#fff"/>${et(346, 566, ind("F", 2), "end")}</g><g data-k="f1a">${sg("fsc", "M502 410 V 520", "")}${et(526, 470, ind("F", 1), "start")}</g>
  ${SC.mobil("fsc", 862, 62, 380, 250, 110, 122)}<g data-k="c"><circle cx="800" cy="118" r="10" fill="#ffb020" stroke="#0d1a33" stroke-width="3"/>${et(778, 168, "C", "end")}<circle class="inel" cx="800" cy="118" r="24"/></g>
  <g data-k="mobil"><circle class="inel" cx="862" cy="380" r="72"/></g><g data-k="f1b">${et(950, 212, ind("F", 1), "start")}<path class="inel" d="M924 280 V 190" style="stroke-width:12"/></g>${et(884, 612, ind("F", 2), "start")}
  ${et(440, 690, `F${jos5(1)}<tspan dy="-8"> = F</tspan>${jos5(2)}`)}${et(862, 690, `F${jos5(1)}<tspan dy="-8"> = F</tspan>${jos5(2)}<tspan dy="-8"> : 2</tspan>`)}`);
/* 5.2 Scripetele mobil: corpul urcă cu h (100 px), mâna urcă cu 2h (200 px) */
F.scripeteMobil = () => `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="La scripetele mobil corpul urcă cu h, iar capătul firului urcă cu 2h"><defs><marker id="fsm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fsmc"><rect width="1344" height="756" rx="18"/></clipPath></defs><g clip-path="url(#fsmc)"><image href="img/t52-suport.webp" width="1344" height="756"/></g>
  <g data-k="h"><g opacity=".32">${SC.roata(640, 440, 58)}${SC.greu(640, 512, 112)}</g><path d="M505 440 H 640 M505 340 H 640" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fsm", "M520 438 V 342", "c5", "2")}${et(500, 400, "h", "end")}</g>
  <g data-k="dh"><g opacity=".45">${SC.inel(702, 400)}</g><path d="M720 400 H 800 M720 200 H 800" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fsm", "M786 398 V 202", "c5", "2")}${et(806, 310, "2h", "start")}</g>
  <g data-k="start">${SC.mobil("fsm", 640, 62, 440, 400, 90, 112)}${et(662, 664, ind("F", 2), "start")}${et(726, 366, ind("F", 1), "start")}</g><g data-k="final">${SC.mobil("fsm", 640, 62, 340, 200, 90, 112)}${et(662, 564, ind("F", 2), "start")}${et(726, 172, ind("F", 1), "start")}</g></svg>`;
F["foto-carlig"] = () => peste("fcg", `<g data-k="r"><path class="inel" d="M800 150 L 940 108 L 952 325 L 850 352 L 792 280 Z" style="stroke-linejoin:round"/></g><g data-k="a"><circle class="inel" cx="1038" cy="214" r="48"/></g><g data-k="f"><path class="inel" d="M990 48 L 1072 90 L 1110 235 L 1072 480 L 1040 496 L 1000 488 L 926 190 Z" style="stroke-linejoin:round"/></g><g data-k="c"><ellipse class="inel" cx="948" cy="600" rx="100" ry="122"/></g>`);
F["foto-steag"] = () => peste("fst", `<g data-k="s"><circle class="inel" cx="660" cy="54" r="24"/></g><g data-k="a">${sg("fst", "M602 484 L 586 604", "")}<circle cx="602" cy="484" r="6" fill="#fff"/>${et(610, 596, ind("F", 1), "start")}</g><g data-k="b">${sg("fst", "M785 270 V 391", "cV")}<circle cx="785" cy="270" r="6" fill="#fff"/>${et(806, 396, ind("F", 2), "start")}<path class="inel" d="M694 180 L 880 252 L 862 360 L 690 318 Z" style="stroke-linejoin:round"/></g>
  ${et(1060, 190, `F${jos5(1)}<tspan dy="-8"> = F</tspan>${jos5(2)}`)}`);
F["foto-palan"] = () => peste("fpa", `<path d="M720 140 L 806 332" stroke="#2b2118" stroke-width="9"/><path d="M720 140 L 806 332" stroke="#a98e6b" stroke-width="6"/><path d="M720 140 L 806 332" stroke="#5e4a33" stroke-width="6" stroke-dasharray="2 5"/>
  <g data-k="r"><rect class="inel" x="618" y="176" width="108" height="100" rx="10"/>${[1, 2, 3, 4].map((n, i) => `<text class="scr" x="${[606, 652, 693, 736][i]}" y="246" text-anchor="middle" style="fill:#fff;stroke:#0d1a33;stroke-width:5px;paint-order:stroke;font-size:24px">${n}</text>`).join("")}</g><g data-k="m"><ellipse class="inel" cx="671" cy="318" rx="60" ry="52"/></g>
  <g data-k="a">${sg("fpa", "M806 332 L 827 380", "")}<circle cx="806" cy="332" r="6" fill="#fff"/>${et(846, 372, `F${jos5(1)}<tspan dy="-8"> = F</tspan>${jos5(2)}<tspan dy="-8"> : 4</tspan>`, "start")}</g><g data-k="b">${sg("fpa", "M672 530 V 740", "cV")}<circle cx="672" cy="530" r="7" fill="#fff"/>${et(700, 740, ind("F", 2), "start")}</g>`);

/* 5.3 Forțele pe planul înclinat neted (h : l = 0,4). G, N și F sunt la aceeași scară: N = G · cos α, F = G · h : l */
F.plan = () => { const A = [230, 600], lp = 960, sn = .4, cs = Math.sqrt(1 - sn * sn), r = (v) => v.toFixed(1), pt = (a, k) => [A[0] + a * cs - k * sn, A[1] - a * sn - k * cs], p = (a, k) => pt(a, k).map(r).join(" "), B = A[0] + lp * cs, Ct = A[1] - lp * sn, G = 180, c0 = pt(430, 30), q0 = pt(430, 0), f0 = pt(584, 36), ung = -Math.asin(sn) * 180 / Math.PI, vec = (o, dx, dy, c) => `${sg("fpi", `M${r(o[0])} ${r(o[1])} l ${r(dx)} ${r(dy)}`, c)}<circle cx="${r(o[0])}" cy="${r(o[1])}" r="7" fill="#fff"/>`;
  return peste("fpi", `<defs>${hg("fpim")}<linearGradient id="fpiw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0cd98"/><stop offset=".5" stop-color="#cc985c"/><stop offset="1" stop-color="#8a5f2e"/></linearGradient></defs>
  <ellipse cx="${r(A[0] + lp * cs / 2)}" cy="607" rx="450" ry="9" fill="rgba(30,18,8,.35)"/><rect x="${r(B - 26)}" y="${r(Ct + 20)}" width="13" height="${r(A[1] - Ct - 20)}" fill="url(#fpim)" stroke="#4b535e"/><rect x="${r(B - 74)}" y="590" width="108" height="14" rx="4" fill="#23272e"/>
  <g transform="translate(${A[0]} ${A[1]}) rotate(${r(ung)})"><rect x="-6" y="0" width="${lp + 6}" height="20" rx="4" fill="url(#fpiw)" stroke="#6d4a22" stroke-width="1.5"/><image href="img/s-carut.webp" x="286" y="-61" width="304" height="61"/></g>
  <g data-k="l"><path d="M${p(0, 30)} L ${p(0, 205)} M${p(lp, 12)} L ${p(lp, 205)}" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${sg("fpi", `M${p(3, 195)} L ${p(lp - 3, 195)}`, "c6", "2")}${et(...pt(640, 214).map(Math.round), "l")}</g>
  <g data-k="h"><path d="M${r(B + 14)} ${r(Ct)} H 1172 M${r(B + 40)} 600 H 1172" stroke="#ffb020" stroke-width="3" stroke-dasharray="9 7"/>${sg("fpi", `M1156 ${r(Ct + 2)} V 598`, "c5", "2")}${et(1176, 418, "h", "start")}</g>
  <g data-k="G">${vec(c0, 0, G, "cV")}${et(r(c0[0] + 22), r(c0[1] + G - 6), "G", "start")}</g><g data-k="N">${vec(q0, -sn * G * cs, -cs * G * cs, "")}${et(r(q0[0] - sn * G * cs - 22), r(q0[1] - cs * G * cs + 22), "N", "end")}</g><g data-k="F">${vec(f0, cs * G * sn, -sn * G * sn, "c5")}${et(r(f0[0] + 78), r(f0[1] - 48), "F")}</g>`); };
F["foto-butoi"] = () => { const n = niu(), m = LB("m", "м", "m"); return peste("fbt", `<g data-k="f">${sg("fbt", "M592 330 L 650 309", "c5")}<circle cx="592" cy="330" r="6" fill="#fff"/>${et(690, 250, `F = 400 ${n}`)}<path class="inel" d="M592 330 L 650 309" style="stroke-width:14"/></g>
  <g data-k="g">${sg("fbt", "M662 375 V 555", "cV")}<circle cx="662" cy="375" r="7" fill="#fff"/>${et(642, 562, `G = 1200 ${n}`, "end")}</g>
  <g data-k="l">${sg("fbt", "M192 752 L 1012 450", "c6", "2")}${et(500, 704, `l = 3 ${m}`, "start")}</g><g data-k="h"><path d="M130 676 H 1068 M980 360 H 1068" stroke="#ffb020" stroke-width="3" stroke-dasharray="9 7"/>${sg("fbt", "M1052 362 V 674", "c5", "2")}${et(1070, 668, `h = 1 ${m}`, "start")}</g>`); };
F["foto-serpentine"] = () => peste("fsp", `<g data-k="l"><path class="inel" d="M600 745 Q 720 690 860 682 Q 930 670 905 625 Q 880 600 800 606 L 560 618 Q 400 640 390 600 Q 400 575 560 555 L 800 492 Q 930 490 930 460 Q 900 435 760 440 L 520 455 Q 455 440 490 420 L 690 372 L 850 325 Q 890 310 800 300 L 560 290 Q 490 280 530 270 L 740 240" style="stroke-width:7;stroke-linejoin:round"/></g>
  <g data-k="h">${sg("fsp", "M420 720 L 420 160", "c5", "2")}${et(396, 440, "h", "end")}</g><g data-k="a"><ellipse class="inel" cx="756" cy="440" rx="26" ry="18"/>${sg("fsp", "M740 438 L 640 443", "")}</g>${et(1130, 620, LB("l este mult mai mare decât h", "l намного больше h", "l is much greater than h"))}`).replace('class="', 'class="mic-et ');
F["foto-rampa"] = () => peste("frm", `<g data-k="l">${sg("frm", "M226 672 L 850 463", "c6", "2")}${et(590, 606, "l", "start")}</g><g data-k="h">${sg("frm", "M886 494 V 412", "c5", "2")}${et(864, 440, "h", "end")}</g><g data-k="t"><path class="inel" d="M1016 362 L 1330 408 L 1310 580 L 916 488 L 918 462 L 964 434 L 970 410 L 1000 385 Z" style="stroke-linejoin:round"/></g>`);

/* ===== Desenele capitolului 1 „Mișcarea și repausul” (clasa a VII-a) ===== */
const steag = (x, y, t) => `<rect class="fl-w" x="${x - 34}" y="${y - 30}" width="68" height="24" rx="4"/><text class="tx sm" x="${x}" y="${y - 13}" text-anchor="middle">${t}</text><line class="st1" x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 14}"/>`;
const copac = (x, y) => `<rect class="fl-y" x="${x - 4}" y="${y - 26}" width="8" height="26"/><circle class="fl-o" cx="${x}" cy="${y - 38}" r="18"/>`;
const casa = (x, y) => `<rect class="fl-c" x="${x - 22}" y="${y - 30}" width="44" height="30"/><polygon class="fl-y" points="${x - 28},${y - 30} ${x},${y - 52} ${x + 28},${y - 30}"/>`;

/* 1.1 Desenele exacte de peste fotografii (1344 × 756, ca imaginile). Etichetele sunt în limba paginii. */
const LB = (ro, ru, en) => ({ ru, en }[document.documentElement.lang] || ro);
const peste = (id, h, H = 756) => `<svg viewBox="0 0 1344 ${H}" class="peste" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${h}</svg>`;
const sg = (id, d, c = "", cap = "e") => `<path class="umb" d="${d}"/><path class="sg ${c}" d="${d}" ${cap === "2" ? `marker-start="url(#${id})"` : ""} ${cap ? `marker-end="url(#${id})"` : ""}/>`;
const et = (x, y, t, a = "middle") => `<text class="et" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
F["foto-autocar"] = () => peste("fa", `<g data-k="volan"><ellipse class="inel" cx="530" cy="190" rx="68" ry="56"/></g><g data-k="usa"><rect class="inel" x="800" y="50" width="185" height="202" rx="14"/></g><g data-k="loc"><rect class="inel" x="284" y="342" width="244" height="324" rx="40"/></g>`);
F["foto-sosea"] = () => { const km = LB("km", "км", "km"); return peste("fs", `<g data-k="ref">${et(236, 252, LB("Chișinău", "Кишинёв", "Chișinău"))}</g>
  <g data-k="dist">${sg("fs", "M345 262 Q 640 80 798 312", "", "2")}${et(640, 118, `d = 14 ${km}`)}</g><g data-k="masina"><rect class="inel" x="768" y="318" width="70" height="54" rx="10"/></g>
  <g data-k="borna"><text class="scr" x="1045" y="505" text-anchor="middle">14</text><text class="scr mic" x="1045" y="540" text-anchor="middle">${km}</text></g>`); };
F["foto-intersectie"] = () => peste("fi", `<g data-k="dir">${sg("fi", "M590 352 Q 330 285 120 182", "c5")}${sg("fi", "M656 480 L 655 690", "c5")}${sg("fi", "M1060 262 L 1290 178", "c5")}
  ${et(200, 150, LB("Drochia", "Дрокия", "Drochia"))}${et(1200, 150, LB("Edineț", "Единцы", "Edineț"))}${et(690, 690, LB("Râșcani", "Рышканы", "Râșcani"), "start")}</g>
  <g data-k="dist">${sg("fi", "M700 368 Q 850 335 975 276", "", "2")}${et(850, 392, LB("d = 10 km", "d = 10 км", "d = 10 km"), "start")}</g><g data-k="ref"><circle class="inel" cx="686" cy="378" r="60"/></g><g data-k="masina"><rect class="inel" x="970" y="246" width="56" height="42" rx="10"/></g>`);
F["foto-cabana"] = () => peste("fc", `<g data-k="ref"><rect class="inel" x="246" y="316" width="140" height="90" rx="14"/></g><g data-k="dist">${sg("fc", "M392 372 L 1118 367")}${et(740, 350, LB("d = 3 km", "d = 3 км", "d = 3 km"))}</g><g data-k="turist"><circle class="inel" cx="1146" cy="367" r="34"/></g>`);
/* Azimutul: observatorul e în (672, 371), nordul e în sus, iar săgeata spre copac face exact 70° cu nordul */
F["foto-azimut"] = () => {
  const X = 672, Y = 371, A = 70 * Math.PI / 180, p = (r, a = A) => `${(X + r * Math.sin(a)).toFixed(1)} ${(Y - r * Math.cos(a)).toFixed(1)}`;
  return peste("fz", `<g data-k="nord">${sg("fz", `M${p(30, 0)} L ${p(290, 0)}`)}${et(X, 66, LB("N", "С", "N"))}</g><g data-k="copac">${sg("fz", `M${p(30)} L ${p(268)}`, "c5")}<circle class="inel" cx="1030" cy="246" r="138"/></g>
  <g data-k="unghi">${sg("fz", `M${p(150, 0.03)} A150 150 0 0 1 ${p(150, A - 0.04)}`, "c6")}${et(728, 300, "70°")}</g><g data-k="obs"><circle class="inel" cx="${X}" cy="${Y}" r="36"/></g>`);
};
F["foto-masa"] = () => peste("fm", `<g data-k="d1">${sg("fm", "M104 456 L 455 456")}${et(290, 512, `d<tspan dy="10" font-size="70%">1</tspan>`)}</g><g data-k="d2">${sg("fm", "M104 453 L 440 403", "c5", "")}${sg("fm", "M592 381 L 648 372", "c5")}<path class="sg c5 prin" d="M440 403 L 592 381"/>${et(320, 398, `d<tspan dy="10" font-size="70%">2</tspan>`)}</g><g data-k="ref"><circle class="inel" cx="92" cy="454" r="20"/></g><g data-k="rigla"><path class="inel" d="M606 552 L 878 334 L 938 364 L 676 592 Z"/></g><g data-k="busola"><circle class="inel" cx="924" cy="518" r="66"/></g>`);

/* 1.2 Mișcarea și repausul sunt relative: autobuzul, pasagerul și copacul la două momente (cu imaginile din simulare) */
F.relativ = () => {
  const SOL = 484, W = 520, H = W * 327 / 1234, P = 277;                 // autobuzul: lățime, înălțime; locul pasagerului în autobuz
  const bus = (x, k) => `<g data-k="${k}"><image href="img/s-elev.webp" x="${x + P - 19}" y="${SOL - 84}" width="38" height="72"/><image href="img/s-autobuz.webp" x="${x}" y="${SOL - H}" width="${W}" height="${H}"/></g>`;
  const x1 = 190, x2 = 796, T0 = 120, p1 = x1 + P, p2 = x2 + P, ys = SOL - H;
  const ora = (x, t, k) => `<g data-k="${k}"><rect x="${x - 58}" y="${ys - 160}" width="116" height="48" rx="24" fill="rgba(5,14,40,.8)"/><text x="${x}" y="${ys - 125}" text-anchor="middle" fill="#fff" style="font:800 32px Inter,system-ui,sans-serif">${t}</text></g>`;
  return `<svg viewBox="0 0 1344 576" class="ilus peste" role="img" aria-label="Pasagerul stă în repaus față de autobuz și se mișcă față de copac"><defs><marker id="fr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="frc"><rect width="1344" height="576" rx="18"/></clipPath></defs>
  <g clip-path="url(#frc)"><image href="img/s-sosea.webp" width="1344" height="576" preserveAspectRatio="none"/></g>
  <g data-k="copac"><image href="img/s-tei.webp" x="${T0 - 115}" y="162" width="230" height="270"/>${et(T0, 150, LB("copacul", "дерево", "the tree"))}</g>${bus(x1, "t1")}${bus(x2, "t2")}
  ${ora(x1 + W / 2, "9:00", "m1")}${ora(x2 + W / 2, "9:01", "m2")}
  <g data-k="fata"><path class="umb" d="M${T0} 436 V560" style="stroke-width:7"/><path class="sg c5" d="M${T0} 436 V560" style="stroke-width:3"/>${sg("fr", `M${T0} 512 H${p1}`, "c5")}${sg("fr", `M${T0} 550 H${p2}`, "c5")}${et((p1 + p2) / 2, 530, LB("distanța față de copac", "расстояние до дерева", "distance to the tree"))}</g>
  <g data-k="bus">${sg("fr", `M${p1} ${ys - 62} V${ys + 28}`)}${sg("fr", `M${p2} ${ys - 62} V${ys + 28}`)}${et((p1 + p2) / 2, ys - 66, LB("același loc în autobuz", "то же место в автобусе", "the same seat in the bus"))}</g></svg>`;
};

/* 1.2 Desenele de peste fotografii */
F["foto-vale"] = () => peste("fv", `<g data-k="tren">${sg("fv", "M574 356 L 440 356")}<rect class="inel" x="582" y="358" width="548" height="52" rx="14"/></g><g data-k="barza">${sg("fv", "M724 178 L 600 192")}<rect class="inel" x="732" y="66" width="178" height="186" rx="30"/></g>
  <g data-k="rau">${sg("fv", "M700 560 L 668 690")}</g><g data-k="pod"><rect class="inel" x="396" y="406" width="652" height="116" rx="14"/></g>`);
F["foto-clasa"] = () => peste("fk", `<g data-k="elev"><rect class="inel" x="846" y="318" width="182" height="380" rx="40"/></g><g data-k="banca"><rect class="inel" x="654" y="456" width="400" height="256" rx="18"/></g><g data-k="tabla"><rect class="inel" x="606" y="174" width="502" height="220" rx="12"/></g><g data-k="soare"><circle class="inel" cx="202" cy="204" r="74"/></g>`);
F["foto-sistem"] = () => peste("fy", `<g data-k="ref"><rect class="inel" x="146" y="334" width="190" height="218" rx="22"/></g><g data-k="ruleta">${sg("fy", "M338 402 L 1006 226", "", "2")}</g><g data-k="busola"><ellipse class="inel" cx="588" cy="568" rx="88" ry="78"/></g><g data-k="crono"><ellipse class="inel" cx="937" cy="476" rx="102" ry="100"/></g><g data-k="mobil"><rect class="inel" x="1000" y="144" width="240" height="166" rx="30"/></g>`);
F["foto-carte"] = () => peste("fb", `<g data-k="radiera"><rect class="inel" x="432" y="282" width="122" height="172" rx="24"/></g><g data-k="cartea"><path class="inel" d="M116 186 L 498 72 L 692 520 L 276 684 Z"/></g><g data-k="masa">${sg("fb", "M740 250 L 960 250")}</g>`);

/* 1.3 De la A la B: automobilul pe drumul cotit, biciclistul pe cărarea dreaptă (drumurile sunt desenate exact, pe fotografia câmpului) */
F.traiectorii = () => {
  const cot = "M170 610 C 100 330 250 90 400 120 S 500 330 620 270 S 760 50 900 80 S 1100 160 1174 170", dr = "M170 610 L 1174 170";
  const col = (d, l) => l.map(([c, g, x = ""]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" ${x}/>`).join("");
  const loc = (x, y, t, dx) => `<circle cx="${x}" cy="${y}" r="17" fill="#0a1a44"/><circle cx="${x}" cy="${y}" r="11" fill="#fff"/><text class="et" x="${x + dx}" y="${y + 14}" text-anchor="middle" style="font-size:42px">${t}</text>`;
  return peste("ft", `${col(dr, [["rgba(80,60,30,.45)", 28], ["#c9ab7c", 21], ["rgba(150,118,76,.55)", 5, 'stroke-dasharray="3 13"']])}${col(cot, [["rgba(70,60,35,.55)", 58], ["#e9ecef", 48], ["#55595f", 42], ["rgba(255,255,255,.85)", 3, 'stroke-dasharray="18 16" style="stroke-linecap:butt"']])}
  <g data-k="curba"><path class="sg c5 urma" d="${cot}"/><image href="img/s-auto-sus.webp" x="-48" y="-24" width="96" height="48" transform="translate(620 270) rotate(-26.6)"/></g>
  <g data-k="dreapta"><path class="sg urma" d="${dr}"/><image href="img/s-ciclist-sus.webp" x="-42" y="-19" width="84" height="33" transform="translate(690 382) rotate(-23.7)"/></g>${loc(170, 610, "A", -46)}${loc(1174, 170, "B", 46)}`);
};
F["foto-nava"] = () => peste("fn", `<g data-k="punct"><circle class="inel" cx="336" cy="386" r="44"/></g><g data-k="corp"><rect class="inel" x="700" y="300" width="604" height="240" rx="20"/></g><g data-k="inalt">${sg("fn", "M1093 524 V 322", "", "2")}</g>
  <g>${et(334, 60, LB("punct material", "материальная точка", "point mass"))}${et(1010, 60, LB("nu este punct material", "не материальная точка", "not a point mass"))}</g>`);
F["foto-avion"] = () => peste("fp", `<g data-k="dara">${sg("fp", "M40 392 L 742 324")}${et(620, 390, LB("traiectorie rectilinie", "прямолинейная траектория", "straight trajectory"))}</g><g data-k="corp"><ellipse class="inel" cx="791" cy="273" rx="50" ry="30"/></g>`);
/* Ceasul: centrul (671, 379), vârful secundarului la 178,7 de centru, la 199° de la ora 12 */
F["foto-ceas"] = () => {
  const X = 671, Y = 379, R = 178.7, p = (g) => `${(X + R * Math.sin(g * Math.PI / 180)).toFixed(1)} ${(Y - R * Math.cos(g * Math.PI / 180)).toFixed(1)}`;
  return peste("fo", `<g data-k="cerc">${sg("fo", `M${p(207)} A${R} ${R} 0 0 1 ${p(27)} A${R} ${R} 0 0 1 ${p(192)}`)}</g><g data-k="varf"><circle cx="613" cy="548" r="11" fill="#e0571a" stroke="#fff" stroke-width="3"/><circle class="inel" cx="613" cy="548" r="24" style="stroke:#0a1a44"/></g><g data-k="centru"><circle cx="${X}" cy="${Y}" r="9" fill="#0a1a44" stroke="#fff" stroke-width="3"/><path class="inel" d="M${X} ${Y} L 613 548" style="stroke:#0a1a44;stroke-dasharray:10 8"/></g>`);
};
/* Stadionul: turul pe culoarul interior (două semicercuri și două linii drepte), în sens antiorar */
F["foto-stadion"] = () => peste("fd", `<g data-k="tur">${sg("fd", "M670 588 H 898 A 212 212 0 0 0 1110 376")}${sg("fd", "M1110 376 A 212 212 0 0 0 898 164 H 670")}${sg("fd", "M670 164 H 440 A 212 212 0 0 0 228 376")}${sg("fd", "M228 376 A 212 212 0 0 0 440 588 H 670")}${et(670, 228, LB("1 tur = 400 m", "1 круг = 400 м", "1 lap = 400 m"))}</g>
  <g data-k="start"><path d="M898 574 V 646" stroke="#fff" stroke-width="8"/>${et(898, 556, LB("start", "старт", "start"))}<rect class="inel" x="872" y="566" width="52" height="88" rx="12"/></g><g data-k="trei" class="rasp">${et(670, 470, LB("d = 3 × 400 m = 1200 m", "d = 3 × 400 м = 1200 м", "d = 3 × 400 m = 1200 m"))}</g>`);
F["foto-harta"] = () => peste("fh", `<g data-k="segment">${sg("fh", "M276 319 L 1064 431", "", "2")}</g><g data-k="a">${et(196, 246, "A")}<circle class="inel" cx="252" cy="296" r="38"/></g><g data-k="b">${et(1166, 350, "B")}<circle class="inel" cx="1090" cy="414" r="40"/></g><g data-k="drum"><path class="inel" d="M264 292 C 420 250 420 330 540 290 S 700 380 800 366 S 900 450 1000 440"/></g><g data-k="rigla"><path class="inel" d="M450 566 L 1026 500 L 1042 582 L 464 648 Z"/></g>`);

/* 2.3 Echilibrul: forțele care se compensează au săgeți de aceeași lungime */
const niu = () => LB("N", "Н", "N"), fi = (n) => `F<tspan dy="8" font-size="70%">${n}</tspan><tspan dy="-8">`, VM = "<tspan class='mi'>𝓋</tspan>";
F.echilibru = () => peste("fec", `<g data-k="lampa"></g><g data-k="carte"></g>
  <g data-k="T">${sg("fec", "M334 338 V 208")}${et(362, 230, "T", "start")}</g><g data-k="G1">${sg("fec", "M334 430 V 560", "c5")}${et(362, 556, "G", "start")}</g><circle cx="334" cy="338" r="6" fill="#fff"/><circle cx="334" cy="430" r="7" fill="#fff"/>
  <g data-k="N">${sg("fec", "M1003 356 V 226")}${et(1031, 248, "N", "start")}</g><g data-k="G2">${sg("fec", "M1015 336 V 466", "c5")}${et(1043, 470, "G", "start")}</g><circle cx="1003" cy="356" r="6" fill="#fff"/><circle cx="1015" cy="336" r="6" fill="#fff"/>
  ${et(334, 640, "T = G")}${et(1009, 640, "N = G")}`, 668);
F["foto-franghie"] = () => peste("ffr", `<path d="M672 105 V 350" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>
  <g data-k="f1">${sg("ffr", "M668 135 h -240", "c5")}${et(548, 112, `80 ${niu()}`)}</g><g data-k="f2">${sg("ffr", "M676 135 h 148")}${et(748, 112, `50 ${niu()}`)}</g><g data-k="f3">${sg("ffr", "M828 135 h 88")}${et(932, 147, `30 ${niu()}`, "start")}</g>
  <g data-k="r">${et(672, 500, "R = 0")}<circle class="inel" cx="672" cy="400" r="66"/></g>`);
F["foto-auto"] = () => peste("fau", `<g data-k="ft">${sg("fau", "M1034 470 h 190", "c5")}${et(1042, 440, LB("tracțiune", "тяга", "driving force"), "start")}</g><g data-k="fr">${sg("fau", "M310 470 h -190")}${et(205, 440, LB("rezistență", "сопротивление", "resistance"))}</g>
  <g data-k="v">${sg("fau", "M560 230 h 224", "c6")}${et(672, 196, `${VM} = const.`)}</g>`);
F["foto-parasuta"] = () => peste("fpa", `<g data-k="g">${sg("fpa", "M672 612 v 124", "c5")}${et(706, 736, LB("greutatea", "сила тяжести", "force of gravity"), "start")}</g><g data-k="fr">${sg("fpa", "M672 160 v -124")}${et(706, 60, LB("rezistența aerului", "сопротивление воздуха", "air resistance"), "start")}</g>
  <g data-k="v">${sg("fpa", "M420 360 v 150", "c6")}${et(396, 450, `${VM} = const.`, "end")}</g>`);
F["foto-dinamometre"] = () => peste("fdi", `<g data-k="s">${sg("fdi", "M560 500 H 330", "c5")}${et(445, 550, `${fi(1)}</tspan>`)}<rect class="inel" x="208" y="334" width="386" height="92" rx="18"/></g><g data-k="d">${sg("fdi", "M784 500 H 1014")}${et(899, 550, `${fi(2)}</tspan>`)}<rect class="inel" x="750" y="334" width="386" height="92" rx="18"/></g>
  <g data-k="c"><circle class="inel" cx="672" cy="380" r="56"/><g class="urma">${et(672, 300, "F<tspan dy='8' font-size='70%'>1</tspan><tspan dy='-8'> = F</tspan><tspan dy='8' font-size='70%'>2</tspan>")}</g></g>`);

/* 2.2 Forța ca vector: săgețile sunt desenate la scară peste fotografii */
F.punct = () => peste("fpu", `<g data-k="jos">${sg("fpu", "M243 520 H 400")}${et(420, 532, "F", "start")}<circle cx="243" cy="520" r="8" fill="#38d3ff" stroke="#fff" stroke-width="3"/>${sg("fpu", "M452 600 H 560", "c6")}${et(506, 580, LB("alunecă", "скользит", "slides"))}</g>
  <g data-k="sus">${sg("fpu", "M950 150 H 1107")}${et(1127, 162, "F", "start")}<circle cx="950" cy="150" r="8" fill="#38d3ff" stroke="#fff" stroke-width="3"/>${sg("fpu", "M1190 110 Q 1290 150 1310 262", "c6")}${et(1330, 320, LB("se răstoarnă", "опрокидывается", "tips over"), "end")}</g>`, 668);
F["foto-usa"] = () => peste("fus", `<g data-k="bal"><rect class="inel" x="446" y="162" width="36" height="84" rx="10" style="stroke:#d2500f"/><rect class="inel" x="446" y="544" width="36" height="84" rx="10" style="stroke:#d2500f"/></g>
  <g data-k="apr">${sg("fus", "M466 690 H 524", "c5", "2")}<circle cx="526" cy="605" r="26" fill="rgba(255,176,32,.35)" stroke="#d2500f" stroke-width="5"/><circle cx="526" cy="605" r="7" fill="#d2500f"/>${et(540, 552, LB("forță mare", "большая сила", "large force"), "start")}</g>
  <g data-k="man">${sg("fus", "M466 726 H 838", "", "2")}<circle cx="842" cy="605" r="42" fill="none" stroke="#1d5fd0" stroke-width="5"/>${et(790, 488, LB("forță mică", "малая сила", "small force"))}</g>`);
/* Lada: 330 px lățime, pe podeaua depozitului; inelul din dreapta este punctul de aplicație. 10 N = 150 px */
const lada = (x, w, sol) => `<ellipse cx="${x + w / 2}" cy="${sol - 2}" rx="${w / 2 + 8}" ry="9" fill="rgba(15,20,30,.4)"/><image href="img/s-lada.webp" x="${x}" y="${sol - w * 0.545}" width="${w}" height="${w * 0.545}"/>`;
F.vector = () => {
  const X = 455, Y = 562, u = LB("N", "Н", "N");
  return peste("fve", `${lada(150, 330, 640)}<g data-k="scara">${sg("fve", "M150 270 H 300", "c6", "")}<path d="M150 254 V 286 M300 254 V 286" stroke="#fff" stroke-width="5"/>${et(225, 244, `10 ${u}`)}</g>
  <g data-k="suport"><path d="M40 ${Y} H 1310" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>${et(1310, 632, LB("dreapta-suport", "линия действия", "line of action"), "end")}</g>
  <g data-k="modul"><path class="umb" d="M${X} ${Y} H ${X + 600}"/><path class="sg c5" d="M${X} ${Y} H ${X + 590}" style="stroke-width:9"/>${[150, 300, 450].map((d) => `<path d="M${X + d} ${Y - 14} V ${Y + 14}" stroke="#fff" stroke-width="5"/>`).join("")}${et(X + 230, 510, `F = 40 ${u}`)}</g>
  <g data-k="sens"><polygon points="${X + 606},${Y} ${X + 566},${Y - 20} ${X + 566},${Y + 20}" fill="#ffb020" stroke="rgba(5,14,40,.7)" stroke-width="3"/><circle class="inel" cx="${X + 588}" cy="${Y}" r="36"/></g><g data-k="punct"><circle cx="${X}" cy="${Y}" r="10" fill="#d92323" stroke="#fff" stroke-width="4"/><circle class="inel" cx="${X}" cy="${Y}" r="28"/></g>`);
};
/* Compunerea forțelor coliniare: 10 N = 80 px */
F.colineare = () => {
  const L = 355, D = 633, Y = 452, u = LB("N", "Н", "N"), f = (n) => `F<tspan dy="8" font-size="70%">${n}</tspan><tspan dy="-8">`;
  const v = (k, x1, n, c, y, t, dx = 0) => `<g data-k="${k}">${sg("fco", `M${x1} ${y} h ${n * 8}`, c)}${et(x1 + n * 4 + dx, y - 22, t)}</g>`;
  return `<svg viewBox="0 0 1344 560" class="ilus peste" role="img" aria-label="Rezultanta a două forțe coliniare, de același sens și de sensuri opuse"><defs><marker id="fco" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><clipPath id="fcoc"><rect width="1344" height="560" rx="18"/></clipPath></defs>
  <g clip-path="url(#fcoc)"><image href="img/s-depozit.webp" y="-130" width="1344" height="756"/></g>${lada(330, 330, 530)}
  ${sg("fco", "M80 90 H 160", "c6", "")}<path d="M80 76 V 104 M160 76 V 104" stroke="#fff" stroke-width="4"/>${et(120, 62, `10 ${u}`)}
  ${v("a1", D, 50, "", Y - 62, `${f(1)} = 50 ${u}</tspan>`)}${v("a2", D, 20, "c5", Y + 22, `${f(2)} = 20 ${u}</tspan>`, 60)}${v("aR", D, 70, "cR", Y, `R = 70 ${u}`)}
  ${v("b1", D, 50, "", Y, `${f(1)} = 50 ${u}</tspan>`)}${v("b2", L, -20, "c5", Y, `${f(2)} = 20 ${u}</tspan>`)}${v("bR", D, 30, "cR", Y, `R = 30 ${u}`, 20)}</svg>`;
};
/* Sania: 100 N = 60 px, forțele cailor puse cap la cap */
F["foto-sanie"] = () => { const u = LB("N", "Н", "N"), f = (n) => `F<tspan dy="8" font-size="70%">${n}</tspan><tspan dy="-8">`; return peste("fsa", `<g data-k="f1">${sg("fsa", "M375 642 h 238")}${et(494, 624, `${f(1)} = 400 ${u}</tspan>`)}</g><g data-k="f2">${sg("fsa", "M617 642 h 208", "c5")}${et(846, 652, `${f(2)} = 350 ${u}</tspan>`, "start")}</g><g data-k="f3">${sg("fsa", "M373 642 h -88", "cV")}${et(262, 652, `${f(3)} = 150 ${u}</tspan>`, "end")}</g>
  <g data-k="r">${sg("fsa", "M375 708 h 360", "cR")}${et(362, 718, `R = 600 ${u}`, "end")}</g><circle cx="375" cy="642" r="8" fill="#fff" stroke="#0a1a44" stroke-width="3"/>`); };

/* 2.1 Interacțiunile, efectele lor, deformările și dinamometrul: desene exacte peste fotografii */
F.interactiuni = () => peste("fn1", `<g data-k="contact">${sg("fn1", "M150 190 H 258")}${et(204, 170, "F")}</g><g data-k="magnet">${sg("fn1", "M676 200 L 722 214")}${sg("fn1", "M838 224 L 776 244", "c5")}<path class="inel" d="M668 262 Q 700 214 760 268" style="opacity:0"/></g><g data-k="grav">${sg("fn1", "M1122 324 V 430", "c5")}${et(1160, 398, "G")}</g>`, 500);
F.efecte = () => peste("fe1", `<g data-k="dinamic">${sg("fe1", "M560 380 L 646 350", "c5")}${et(610, 330, "<tspan class='mi'>𝓋</tspan>")}</g><g data-k="static">${sg("fe1", "M1012 226 V 292")}${et(1042, 266, "F")}<path d="M716 322 H 1304" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/><path class="inel" d="M716 330 Q 1010 430 1304 330"/></g>`, 668);
/* Trei momente: la început, sub acțiunea forței, după încetarea acțiunii. Sus resortul, jos plastilina */
F.deformari = () => {
  const cap = [LB("la început", "вначале", "at first"), LB("sub acțiunea forței", "под действием силы", "under the force"), LB("după acțiune", "после действия", "afterwards")];
  const col = [0, 1, 2].map((i) => { const x = i * 452; return `<rect x="${x}" y="0" width="440" height="794" rx="16" fill="var(--card2)" stroke="var(--line)"/><text x="${x + 220}" y="36" text-anchor="middle" fill="var(--ink)" style="font:800 27px Inter,system-ui,sans-serif">${i + 1}. ${cap[i]}</text>
    <g data-k="el${i + 1}"><image href="img/t21-el${i + 1}.webp" x="${x}" y="52" width="440" height="430"/>${i === 1 ? sg("fdf", `M${x + 290} 390 V 468`) + et(x + 322, 440, "F") : ""}</g><g data-k="pl${i + 1}"><image href="img/t21-pl${i + 1}.webp" x="${x}" y="490" width="440" height="300"/>${i === 1 ? sg("fdf", `M${x + 60} 504 V 582`) + et(x + 92, 552, "F") : ""}</g>`; }).join("");
  return `<svg viewBox="0 0 1344 796" class="ilus peste" role="img" aria-label="Resortul revine la forma inițială, plastilina rămâne turtită"><defs><marker id="fdf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${col}
  <g data-k="el3"><path d="M118 312 H 1122" stroke="#d2500f" stroke-width="3" stroke-dasharray="10 9"/></g></svg>`;
};
/* Scala mărită: 0 N la y = 124, câte 127 px pentru 1 N, 5 diviziuni între două numere */
F.dinamometru = () => {
  const Y = (n) => 124 + 127 * n; let h = "";
  for (let i = 0; i <= 20; i++) { const y = Y(i / 5), m = i % 5 === 0; h += `<path d="M${m ? 1056 : 1078} ${y} H1108" stroke="#1b2438" stroke-width="${m ? 4 : 2.5}"/>`; if (m) h += `<path d="M784 ${y} H812" stroke="#1b2438" stroke-width="4"/><text x="838" y="${y + 13}" text-anchor="middle" fill="#1b2438" style="font:800 36px Inter,system-ui,sans-serif">${i / 5}</text>`; }
  return peste("fd1", `<path d="M246 358 L 640 18 M 340 522 L 640 738" stroke="#1d5fd0" stroke-width="3" stroke-dasharray="10 8"/><rect x="240" y="356" width="104" height="168" fill="none" stroke="#1d5fd0" stroke-width="4" rx="6"/><rect x="640" y="18" width="610" height="720" fill="none" stroke="#1d5fd0" stroke-width="5" rx="10"/>
  <g data-k="scala">${h}<text x="838" y="94" text-anchor="middle" fill="#1b2438" style="font:800 30px Inter,system-ui,sans-serif">${LB("N", "Н", "N")}</text></g><g data-k="ac"><path d="M896 362 H 1000 L 1044 378 L 1000 394 H 896 Z" fill="#d92323" stroke="#8f1010" stroke-width="2"/><path class="inel" d="M886 352 H 1006 L 1056 378 L 1006 404 H 886 Z"/></g>
  <g data-k="inel"><circle class="inel" cx="292" cy="105" r="46"/></g><g data-k="resort"><rect class="inel" x="262" y="184" width="60" height="222" rx="20"/></g><g data-k="carlig"><rect class="inel" x="264" y="538" width="58" height="96" rx="20"/></g><g data-k="corpc">${sg("fd1", "M292 662 V 738", "c5")}${et(352, 722, `2 ${LB("N", "Н", "N")}`)}</g>`);
};
F["foto-acasa"] = () => peste("fa1", `<g data-k="rigla"><path class="inel" d="M176 516 L 548 142 L 672 178 L 322 576 Z"/></g><g data-k="plast"><circle class="inel" cx="804" cy="245" r="112"/></g><g data-k="elastic"><ellipse class="inel" cx="918" cy="510" rx="212" ry="136"/></g>`);

/* 1.4 Urmele picăturilor pe benzile de hârtie: la intervale egale de timp, distanțe egale (uniformă) sau tot mai mari (neuniformă) */
F.picaturi = () => {
  const u = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 90 + 140 * k), v = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 90 + 20 * k * k);
  const pic = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#101c4a"/><circle cx="${x - 3}" cy="${y - 3}" r="2.4" fill="#5b6cb0"/>`;
  const car = (x, y) => `<image href="img/s-carucior.webp" x="${x - 58}" y="${y - 63}" width="190" height="146"/>`;    // vasul cu tuș este deasupra ultimei picături
  const banda = (k, xs, y) => `<g data-k="${k}">${xs.slice(0, 7).map((x) => pic(x, y)).join("")}${car(xs[7], y)}</g>`;
  const ac = (x1, x2, y, t) => `<path class="umb" d="M${x1} ${y - 14} V${y + 14} M${x2} ${y - 14} V${y + 14}" style="stroke-width:7"/><path class="sg" d="M${x1} ${y - 14} V${y + 14} M${x2} ${y - 14} V${y + 14}" style="stroke-width:3"/>${sg("fi4", `M${x1 + 3} ${y} H${x2 - 3}`, "", "2")}${et((x1 + x2) / 2, y + 44, t)}`;
  const ix = (n) => `d<tspan dy="10" font-size="70%">${n}</tspan>`;
  return peste("fi4", `${et(86, 150, LB("mișcare uniformă", "равномерное движение", "uniform motion"), "start")}${et(86, 440, LB("mișcare neuniformă", "неравномерное движение", "non-uniform motion"), "start")}
  ${banda("uni", u, 232)}${banda("var", v, 531)}<g data-k="egal">${ac(u[2], u[3], 318, "d")}${ac(u[4], u[5], 318, "d")}</g><g data-k="cresc">${ac(v[2], v[3], 640, ix(1))}${ac(v[5], v[6], 640, ix(2))}</g>`);
};
F["foto-trenuri"] = () => peste("ftr", `<g>${et(334, 60, LB("aproximativ uniformă", "почти равномерное", "almost uniform"))}${et(1010, 60, LB("neuniformă", "неравномерное", "non-uniform"))}</g><g data-k="uni"><rect class="inel" x="6" y="6" width="656" height="744" rx="16"/></g><g data-k="var"><rect class="inel" x="682" y="6" width="656" height="744" rx="16"/></g>`);
/* După un minut: 1 m = 3,6 px; pornirea la x = 110 */
F["foto-minut"] = () => { const X = (m) => 110 + 3.6 * m, u = LB("m", "м", "m"); return peste("fmi", `<g data-k="start"><path d="M110 556 V 742" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/></g>
  <g data-k="pieton"><image href="img/s-pieton.webp" x="${X(90) - 62}" y="482" width="62" height="119"/>${sg("fmi", `M112 660 H${X(90)}`, "", "2")}${et(X(45), 646, `90 ${u}`)}</g><g data-k="bici"><image href="img/s-bicicleta.webp" x="${X(300) - 140}" y="492" width="140" height="136"/>${sg("fmi", `M112 720 H${X(300)}`, "c5", "2")}${et(X(170), 706, `300 ${u}`)}</g>${et(1290, 70, LB("după 1 minut", "через 1 минуту", "after 1 minute"), "end")}`); };
F["foto-drum"] = () => { const km = LB("km", "км", "km"), mi = LB("min", "мин", "min"), kh = LB("km/h", "км/ч", "km/h"); return peste("fdr", `<g data-k="a">${sg("fdr", "M20 322 Q 130 366 290 381", "", "")}${et(196, 300, `10 ${km}, 20 ${mi}`)}</g><g data-k="b">${sg("fdr", "M296 381 L 930 378", "c5", "")}${et(612, 430, `32 ${km}, 24 ${mi}`)}</g><g data-k="c">${sg("fdr", "M936 378 C 1050 372 1160 344 1326 300", "c6")}${et(1180, 260, `6 ${km}, 16 ${mi}`)}</g>
  <g data-k="med" class="rasp">${et(720, 716, `48 ${km} : 1 ${LB("h", "ч", "h")} = 48 ${kh}`)}</g>`); };
/* Vitezometrul: 0 la 210°, câte 30° pentru fiecare 20 km/h; acul la 50 km/h */
F["foto-vitezometru"] = () => {
  const X = 672, Y = 380, p = (r, v) => { const a = (210 + v * 1.5) * Math.PI / 180; return [(X + r * Math.sin(a)).toFixed(1), (Y - r * Math.cos(a)).toFixed(1)]; };
  const cif = [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200].map((v) => { const [x, y] = p(194, v); return `<text x="${x}" y="${+y + 12}" text-anchor="middle" fill="#f3f6ff" style="font:700 34px Inter,system-ui,sans-serif">${v}</text>`; }).join("");
  const [ax, ay] = p(244, 50), [bx, by] = p(-44, 50);
  return peste("fvi", `<g data-k="scara">${cif}</g><g data-k="unit"><text x="${X}" y="516" text-anchor="middle" fill="#cfd8ea" style="font:700 32px Inter,system-ui,sans-serif">${LB("km/h", "км/ч", "km/h")}</text></g><g data-k="ac"><path d="M${bx} ${by} L${ax} ${ay}" stroke="#ff4a2e" stroke-width="9" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="27" fill="#23252b" stroke="#3a3d45" stroke-width="3"/></g>`);
};
/* Distanța de oprire: 1 m = 12 px; linia de la care se măsoară la x = 90 */
F["foto-oprire"] = () => { const X = (m) => 90 + 12 * m, u = LB("m", "м", "m"), kh = LB("km/h", "км/ч", "km/h"); const car = (m, y) => `<image href="img/s-auto.webp" x="${X(m) - 172}" y="${y - 80}" width="172" height="80"/>`;
  return peste("fop", `<g data-k="start"><path d="M90 548 V 742" stroke="#fff" stroke-width="5" stroke-dasharray="12 8"/></g><g data-k="v60">${car(44, 594)}${sg("fop", `M92 664 H${X(44)}`, "", "2")}${et(X(16), 650, `60 ${kh}: 44 ${u}`)}</g><g data-k="v90">${car(86, 632)}${sg("fop", `M92 722 H${X(86)}`, "c5", "2")}${et(X(58), 708, `90 ${kh}: 86 ${u}`)}</g>`); };
F["foto-curte"] = () => peste("fcu", `<g data-k="traseu">${sg("fcu", "M128 362 H 1222", "", "2")}${et(400, 408, LB("d = 20 m", "d = 20 м", "d = 20 m"))}</g><g data-k="crono"><text x="675" y="483" text-anchor="middle" fill="#dff5e4" style="font:800 30px 'JetBrains Mono',monospace">${LB("16,0", "16,0", "16.0")}</text><circle class="inel" cx="676" cy="474" r="88"/></g><g data-k="bici"><rect class="inel" x="176" y="78" width="162" height="238" rx="24"/></g>`);

/* 1.6 Graficele sunt desenate exact, ca în caiet, pe fotografia foii (foaia: x 150–1194, y 28–730) */
const Cr = "#1b2438", Ga = "#c9d6e8";                                       // creionul și pătrățelele
const tC = (x, y, t, a = "middle", st = "") => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${Cr}" style="font:600 24px Inter,system-ui,sans-serif;${st}">${t}</text>`;
const tI = (x, y, t, a = "start", c = Cr) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" style="font:italic 700 32px 'Times New Roman',serif">${t}</text>`;
const lC = (x1, y1, x2, y2, c = Cr, g = 3, x = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${g}" ${x}/>`;
const foaie = (id, h) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${Cr}"/></marker></defs>${h}`;
const patr = (x0, x1, y0, y1, dx, dy) => { let h = ""; for (let x = x0; x <= x1 + 1; x += dx) h += lC(x, y0, x, y1, Ga, 1.5); for (let y = y1; y >= y0 - 1; y -= dy) h += lC(x0, y, x1, y, Ga, 1.5); return h; };
const uS = () => LB("s", "с", "s"), uM = () => LB("m", "м", "m"), zec = (n) => String(n).replace(".", ZEC);

/* Graficul distanței: biciclistul cu 5 m/s (1 s = 90 px, 5 m = 90 px, ca pătrățelele de 1 cm), cu tabelul alături */
F.graficD = () => {
  const X = (t) => 250 + t * 90, Y = (d) => 660 - d * 18, id = "gd6", s = uS(), m = uM(), Al = "#1d5fd0", Po = "#d2500f";
  const ox = [0, 1, 2, 3, 4, 5, 6].map((t) => lC(X(t), Y(0), X(t), Y(0) + 9) + tC(X(t), Y(0) + 36, t)).join(""), oy = [5, 10, 15, 20, 25, 30].map((d) => lC(X(0) - 9, Y(d), X(0), Y(d)) + tC(X(0) - 16, Y(d) + 9, d, "end")).join("");
  const tab = [0, 1, 2, 3, 4, 5, 6].map((t) => tC(990, 234 + t * 56, t) + tC(1100, 234 + t * 56, 5 * t)).join("") + [140, 196, 252, 308, 364, 420, 476, 532, 588].map((y) => lC(930, y, 1160, y, Cr, y < 200 ? 2.5 : 1.2)).join("") + [930, 1045, 1160].map((x) => lC(x, 140, x, 588, Cr, 1.6)).join("");
  const cit = (k, t, d, n, nx, ny) => `<g data-k="${k}">${lC(X(t), Y(0), X(t), Y(d), Po, 3, 'stroke-dasharray="9 8"')}${lC(X(0), Y(d), X(t), Y(d), Po, 3, 'stroke-dasharray="9 8"')}<circle cx="${X(t)}" cy="${Y(d)}" r="10" fill="${Po}" stroke="#fff" stroke-width="3"/>${tI(X(t) + nx, Y(d) + ny, n, "start", Po)}`;
  return `<svg viewBox="0 0 1344 756" class="ilus peste" role="img" aria-label="Graficul distanței parcurse de biciclist este o dreaptă; din grafic se citesc distanța și timpul">${foaie(id, `<image href="img/t16-foaie.webp" width="1344" height="756"/>${patr(X(0), X(6), Y(30), Y(0), 90, 90)}
  ${lC(X(0), Y(0), X(6) + 62, Y(0), Cr, 3.5, `marker-end="url(#${id})"`)}${lC(X(0), Y(0), X(0), 74, Cr, 3.5, `marker-end="url(#${id})"`)}${tI(X(6) + 66, Y(0) + 38, `t, <tspan style="font-style:normal">${s}</tspan>`, "end")}${tI(X(0) + 16, 84, `d, <tspan style="font-style:normal">${m}</tspan>`)}${ox}${oy}
  ${tI(987, 180, `t, <tspan style="font-style:normal">${s}</tspan>`, "middle")}${tI(1102, 180, `d, <tspan style="font-style:normal">${m}</tspan>`, "middle")}${tab}
  <g data-k="dr">${lC(X(0), Y(0), X(6.4), Y(32), Al, 5)}</g><g data-k="pct">${[0, 1, 2, 3, 4, 5, 6].map((t) => `<circle cx="${X(t)}" cy="${Y(5 * t)}" r="8" fill="${Cr}"/>`).join("")}</g>
  ${cit("A", 4.5, 22.5, "A", 14, 34)}${tC(X(4.5) + 12, Y(1.2), `${zec(4.5)} ${s} → ${zec(22.5)} ${m}`, "start", `fill:${Po};font-size:22px`)}</g>${cit("B", 3.5, 17.5, "B", -32, -12)}${tC(X(0) + 12, Y(17.5) - 12, `${zec(17.5)} ${m} → ${zec(3.5)} ${s}`, "start", `fill:${Po};font-size:22px`)}</g>`)}</svg>`;
};

/* Graficul vitezei: 4 m/s, linie paralelă cu axa timpului (1 s = 130 px, 1 m/s = 105 px) */
F.graficV = () => {
  const X = (t) => 270 + t * 130, Y = (v) => 650 - v * 105, id = "gv6", s = uS(), m = uM();
  const ox = [0, 1, 2, 3, 4, 5].map((t) => lC(X(t), Y(0), X(t), Y(0) + 9) + tC(X(t), Y(0) + 36, t)).join(""), oy = [1, 2, 3, 4, 5].map((v) => lC(X(0) - 9, Y(v), X(0), Y(v)) + tC(X(0) - 16, Y(v) + 9, v, "end")).join("");
  return `<svg viewBox="0 0 1344 756" class="peste" aria-hidden="true">${foaie(id, `${patr(X(0), X(6), Y(5), Y(0), 130, 105)}<g data-k="arie"><rect x="${X(0)}" y="${Y(4)}" width="${X(5) - X(0)}" height="${Y(0) - Y(4)}" fill="#38bdf8" fill-opacity=".28"/>${tC(X(2.5), Y(2.4), `d = 4 ${LB("m/s", "м/с", "m/s")} × 5 ${s} = 20 ${m}`, "middle", "font-size:30px;font-weight:700")}</g>
  ${lC(X(0), Y(0), X(6) + 44, Y(0), Cr, 3.5, `marker-end="url(#${id})"`)}${lC(X(0), Y(0), X(0), 70, Cr, 3.5, `marker-end="url(#${id})"`)}${tI(X(6) + 50, Y(0) + 38, `t, <tspan style="font-style:normal">${s}</tspan>`, "end")}${tI(X(0) + 16, 82, `<tspan class="mi">𝓋</tspan>, <tspan style="font-style:normal">${LB("m/s", "м/с", "m/s")}</tspan>`)}${ox}${oy}
  <g data-k="v">${lC(X(0), Y(4), X(5.8), Y(4), "#d2500f", 6)}</g>`)}</svg>`;
};
/* Două rigle cu zeroul comun, în colțul (287, 640): 1 s = 118 px, 5 m = 88 px */
F["foto-rigle"] = () => {
  const X = (t) => 287 + 118 * t, Y = (d) => 640 - 17.6 * d, s = uS(), m = uM(), n = (a, y, x, t) => lC(a[0], a[1], a[2], a[3], Cr, t ? 3 : 1.6);
  let h = ""; for (let i = 0; i <= 60; i++) h += lC(X(i / 10), 640, X(i / 10), i % 10 ? (i % 5 ? 652 : 660) : 668, Cr, i % 10 ? 1.5 : 3); for (let i = 0; i <= 30; i++) h += lC(287, Y(i), i % 5 ? 275 : 259, Y(i), Cr, i % 5 ? 1.5 : 3);
  return peste("fr6", `<g data-k="timp">${[1, 2, 3, 4, 5, 6].map((t) => tC(X(t), 696, t)).join("")}${tI(X(6) + 78, 696, `t, <tspan style="font-style:normal">${s}</tspan>`)}</g><g data-k="dist">${[5, 10, 15, 20, 25, 30].map((d) => tC(251, Y(d) + 9, d, "end")).join("")}${tI(250, 82, `d, <tspan style="font-style:normal">${m}</tspan>`, "middle")}</g>${h}
  <g data-k="zero">${tC(270, 696, "0", "middle")}<circle cx="287" cy="640" r="9" fill="#d2500f" stroke="#fff" stroke-width="3"/><circle class="inel" cx="287" cy="640" r="30" style="stroke:#d2500f"/></g>
  <g data-k="punct">${lC(X(4), 640, X(4), Y(20), "#d2500f", 3, 'stroke-dasharray="9 8"')}${lC(287, Y(20), X(4), Y(20), "#d2500f", 3, 'stroke-dasharray="9 8"')}<circle cx="${X(4)}" cy="${Y(20)}" r="11" fill="#d2500f" stroke="#fff" stroke-width="3"/>${tC(X(4) + 20, Y(20) + 44, `(4 ${s}; 20 ${m})`, "start", "font-size:28px;font-weight:700")}</g>`);
};
/* Gardul: stâlpii la x = 90, 282, …; elevul trece pe lângă câte un stâlp în fiecare secundă */
/* == imagini noi == */
F["foto-instrumenten"] = () => peste("nt28instrumente", `<g transform="translate(141 457) rotate(-38.3)"><path d="M0.00 0V26M3.84 0V12M7.68 0V12M11.52 0V12M15.36 0V12M19.20 0V19M23.04 0V12M26.88 0V12M30.72 0V12M34.56 0V12M38.40 0V26M42.24 0V12M46.08 0V12M49.92 0V12M53.76 0V12M57.60 0V19M61.44 0V12M65.28 0V12M69.12 0V12M72.96 0V12M76.80 0V26M80.64 0V12M84.48 0V12M88.32 0V12M92.16 0V12M96.00 0V19M99.84 0V12M103.68 0V12M107.52 0V12M111.36 0V12M115.20 0V26M119.04 0V12M122.88 0V12M126.72 0V12M130.56 0V12M134.40 0V19M138.24 0V12M142.08 0V12M145.92 0V12M149.76 0V12M153.60 0V26M157.44 0V12M161.28 0V12M165.12 0V12M168.96 0V12M172.80 0V19M176.64 0V12M180.48 0V12M184.32 0V12M188.16 0V12M192.00 0V26M195.84 0V12M199.68 0V12M203.52 0V12M207.36 0V12M211.20 0V19M215.04 0V12M218.88 0V12M222.72 0V12M226.56 0V12M230.40 0V26M234.24 0V12M238.08 0V12M241.92 0V12M245.76 0V12M249.60 0V19M253.44 0V12M257.28 0V12M261.12 0V12M264.96 0V12M268.80 0V26M272.64 0V12M276.48 0V12M280.32 0V12M284.16 0V12M288.00 0V19M291.84 0V12M295.68 0V12M299.52 0V12M303.36 0V12M307.20 0V26M311.04 0V12M314.88 0V12M318.72 0V12M322.56 0V12M326.40 0V19M330.24 0V12M334.08 0V12M337.92 0V12M341.76 0V12M345.60 0V26M349.44 0V12M353.28 0V12M357.12 0V12M360.96 0V12M364.80 0V19M368.64 0V12M372.48 0V12M376.32 0V12M380.16 0V12M384.00 0V26M387.84 0V12M391.68 0V12M395.52 0V12M399.36 0V12M403.20 0V19M407.04 0V12M410.88 0V12M414.72 0V12M418.56 0V12M422.40 0V26M426.24 0V12M430.08 0V12M433.92 0V12M437.76 0V12M441.60 0V19M445.44 0V12M449.28 0V12M453.12 0V12M456.96 0V12M460.80 0V26M464.64 0V12M468.48 0V12M472.32 0V12M476.16 0V12M480.00 0V19M483.84 0V12M487.68 0V12M491.52 0V12M495.36 0V12M499.20 0V26M503.04 0V12M506.88 0V12M510.72 0V12M514.56 0V12M518.40 0V19M522.24 0V12M526.08 0V12M529.92 0V12M533.76 0V12M537.60 0V26M541.44 0V12M545.28 0V12M549.12 0V12M552.96 0V12M556.80 0V19M560.64 0V12M564.48 0V12M568.32 0V12M572.16 0V12M576.00 0V26" stroke="#1b2230" stroke-width="1.3"/><text x="0.0" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">0</text><text x="38.4" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">1</text><text x="76.8" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">2</text><text x="115.2" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">3</text><text x="153.6" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">4</text><text x="192.0" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">5</text><text x="230.4" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">6</text><text x="268.8" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">7</text><text x="307.2" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">8</text><text x="345.6" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">9</text><text x="384.0" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">10</text><text x="422.4" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">11</text><text x="460.8" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">12</text><text x="499.2" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">13</text><text x="537.6" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">14</text><text x="576.0" y="48" text-anchor="middle" style="font:600 19px Inter,sans-serif;fill:#1b2230">15</text></g><g transform="translate(1086 350) rotate(41.3)"><path d="M0.00 0V26M3.84 0V12M7.68 0V12M11.52 0V12M15.36 0V12M19.20 0V19M23.04 0V12M26.88 0V12M30.72 0V12M34.56 0V12M38.40 0V26M42.24 0V12M46.08 0V12M49.92 0V12M53.76 0V12M57.60 0V19M61.44 0V12M65.28 0V12M69.12 0V12M72.96 0V12M76.80 0V26M80.64 0V12M84.48 0V12M88.32 0V12M92.16 0V12M96.00 0V19M99.84 0V12M103.68 0V12M107.52 0V12M111.36 0V12M115.20 0V26M119.04 0V12M122.88 0V12M126.72 0V12M130.56 0V12M134.40 0V19M138.24 0V12M142.08 0V12M145.92 0V12M149.76 0V12M153.60 0V26M157.44 0V12M161.28 0V12M165.12 0V12M168.96 0V12M172.80 0V19M176.64 0V12M180.48 0V12M184.32 0V12M188.16 0V12M192.00 0V26M195.84 0V12M199.68 0V12M203.52 0V12M207.36 0V12M211.20 0V19M215.04 0V12M218.88 0V12M222.72 0V12M226.56 0V12M230.40 0V26M234.24 0V12M238.08 0V12M241.92 0V12M245.76 0V12M249.60 0V19M253.44 0V12M257.28 0V12M261.12 0V12M264.96 0V12M268.80 0V26M272.64 0V12M276.48 0V12M280.32 0V12M284.16 0V12M288.00 0V19M291.84 0V12M295.68 0V12M299.52 0V12M303.36 0V12M307.20 0V26M311.04 0V12M314.88 0V12M318.72 0V12M322.56 0V12M326.40 0V19" stroke="#1b2230" stroke-width="1.3"/></g><g data-k="r">${et(250, 300, `${LB("1 mm", "1 мм", "1 mm")}`, "middle")}</g><g data-k="s">${et(1120, 230, `${LB("0,1 mm", "0,1 мм", "0.1 mm")}`, "middle")}</g><g data-k="m">${et(770, 700, `${LB("0,01 mm", "0,01 мм", "0.01 mm")}`, "middle")}</g>`);
/* == sfârșit imagini noi == */
F["foto-gard"] = () => {
  const P = [90, 282, 478, 673, 867, 1062, 1254], s = uS(), m = uM();
  return peste("fg6", `<g data-k="start"><rect class="inel" x="58" y="222" width="64" height="326" rx="14"/></g><g data-k="dist">${sg("fg6", `M${P[1] + 3} 214 H${P[2] - 3}`, "", "2")}${et(380, 200, `1 ${m}`)}${sg("fg6", `M${P[4] + 3} 214 H${P[5] - 3}`, "", "2")}${et(964, 200, `1 ${m}`)}</g>
  <g data-k="elev"><image href="img/s-elev.webp" x="${P[3] - 104}" y="262" width="208" height="390"/><rect class="inel" x="${P[3] - 112}" y="252" width="224" height="406" rx="40"/></g>${P.map((x, i) => et(x, 716, `${i} ${s}`)).join("")}`);
};


/* ---------- Caseta „Unități de măsură în SI” ----------
   Se construiește singură din mărimile fiecărei teme (blocul „marimi”) și apare după ultima formulă.
   eq: cum se exprimă unitatea; tr: transformări utile; f: unitate fundamentală a SI; k: clasa de la care se arată eq. */
const KL = 7, UMT = { "1-1": ["dp", "t"] }, LM = document.documentElement.lang || "ro", LU = (ro, ru, en) => ({ ru, en }[LM] || ro);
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
