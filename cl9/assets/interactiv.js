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
  v:    { s: it("v"), n: "viteza", un: "metru pe secundă", u: "m/s", d: "viteza particulei încărcate" },
  FL:   { s: sb("F", "L"), n: "forța lorentziană", un: "newton", u: "N", d: "forța cu care câmpul magnetic acționează asupra unei particule încărcate aflate în mișcare: F = qvB" },
  c:    { s: it("c"), n: "viteza luminii în vid", un: "metru pe secundă", u: "m/s", d: "viteza de propagare a câmpului electromagnetic în vid: c = 3·10⁸ m/s" },
  T:    { s: it("T"), n: "perioada oscilațiilor", un: "secundă", u: "s", d: "durata unei oscilații complete a pendulului: T = t/N" },
  t:    { s: it("t"), n: "timpul", un: "secundă", u: "s", d: "durata măsurată cu cronometrul" }
};
/* În rusă și engleză denumirile, unitățile și explicațiile vin din dicționar (I18N.marimi) */
if (window.I18N && window.I18N.marimi) for (const k in window.I18N.marimi) if (Q[k]) Object.assign(Q[k], window.I18N.marimi[k]);
/* Simbol interactiv: la trecerea cursorului (sau la atingere) apare fișa mărimii. */
IX.q = (k, s) => `<span class="mq" data-q="${k}" tabindex="0">${s || Q[k].s}</span>`;
/* Fracție cu numărătorul și numitorul scrise drept (simbolurile se scriu cursiv cu q sau <i>). */
IX.fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
/* Radical: √ cu bara deasupra expresiei. */
IX.rad = (x) => `<span class="sq"><span class="sq-s">√</span><span class="sq-in">${x}</span></span>`;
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
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}</div>
    <figcaption><b>${window.I18N ? window.I18N.t(`Fig. ${nrFig}.`) : `Fig. ${nrFig}.`}</b> ${b.cap}</figcaption>${b.pts ? `<div class="fig-info">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</div>` : ""}${pasi}</figure>`;
};
IX.leagaFig = (el, b) => {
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

/* 2.1 Legea atracției universale */
F.newton = () => `<svg viewBox="0 0 720 260" class="ilus" role="img" aria-label="Două corpuri se atrag cu forțe egale în modul și opuse ca sens, orientate pe dreapta care unește centrele">${def("nw")}
  <g data-k="c1"><circle cx="160" cy="120" r="52" fill="#2f86d6"/><text class="tx it" x="160" y="128" text-anchor="middle" style="fill:#fff">${si("m", "1", "")}</text></g>
  <g data-k="c2"><circle cx="540" cy="120" r="34" fill="#e07b39"/><text class="tx it" x="540" y="128" text-anchor="middle" style="fill:#fff">${si("m", "2", "")}</text></g>
  <g data-k="r"><line class="st2 dash" x1="160" y1="200" x2="540" y2="200"/><line class="st2" x1="160" y1="188" x2="160" y2="212"/><line class="st2" x1="540" y1="188" x2="540" y2="212"/><text class="tx it" x="350" y="232" text-anchor="middle">r</text></g>
  <g data-k="f">${fv("nw", "r", 160, 120, 290, 120)}${fv("nw", "r", 540, 120, 410, 120)}
    <text class="tx it" x="258" y="100" text-anchor="middle">${si("F", "12")}</text><text class="tx it" x="444" y="100" text-anchor="middle">${si("F", "21")}</text></g></svg>`;

/* 2.1 Balanța de torsiune a lui Cavendish (schemă) */
F.cavendish = () => `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Balanța de torsiune: o tijă cu două bile mici atârnă de un fir subțire, lângă două bile mari de plumb">${def("cv")}
  <rect class="fl-c" x="250" y="14" width="220" height="14" rx="4"/>
  <g data-k="fir"><line class="st1" style="stroke-width:1.5" x1="360" y1="28" x2="360" y2="150"/></g>
  <g data-k="oglinda"><rect x="352" y="96" width="16" height="22" rx="2" fill="#9fd0ff" stroke="#2f6fd6" stroke-width="2"/><line class="st3 dash" x1="352" y1="107" x2="110" y2="62"/><line class="st3 dash" x1="352" y1="107" x2="110" y2="80"/><text class="tx sm" x="20" y="48">raza de lumină</text></g>
  <g data-k="tija"><line class="st1" x1="210" y1="160" x2="510" y2="140"/><circle cx="210" cy="160" r="12" fill="#9aa7bb"/><circle cx="510" cy="140" r="12" fill="#9aa7bb"/></g>
  <g data-k="mari"><circle cx="190" cy="214" r="34" fill="#5d6b80"/><circle cx="530" cy="86" r="34" fill="#5d6b80"/></g>
  <g data-k="f">${fv("cv", "r", 210, 160, 203, 186)}${fv("cv", "r", 510, 140, 517, 114)}</g>
  <text class="tx sm" x="120" y="270">bila mare de plumb</text><text class="tx sm" x="540" y="140">bila mare</text><text class="tx sm" x="236" y="186">bila mică</text></svg>`;

/* 2.2 Sistemul solar */
F.sistemSolar = () => {
  const P = [["Mercur", 98, 5, "#b08d6c"], ["Venus", 130, 8, "#e3b061"], ["Pământul", 166, 8, "#2f86d6"], ["Marte", 200, 6, "#d65a2f"], ["Jupiter", 312, 22, "#d19a5c"], ["Saturn", 420, 18, "#e1c07f"], ["Uranus", 520, 12, "#5ccbd8"], ["Neptun", 612, 12, "#3e63d6"]];
  return `<svg viewBox="0 0 720 260" class="ilus" role="img" aria-label="Soarele și cele opt planete în ordinea depărtării de Soare; distanțele nu sunt la scară">
  <g data-k="soare"><circle cx="20" cy="130" r="58" fill="#f5b51b"/><text class="tx" x="6" y="214">Soarele</text></g>
  <g data-k="tel">${P.slice(0, 4).map(([n, x, r, c], i) => `<circle cx="${x}" cy="130" r="${r}" fill="${c}"/><text class="tx sm" x="${x}" y="${i % 2 ? 176 : 100}" text-anchor="middle">${n}</text>`).join("")}</g>
  <g data-k="ast">${Array.from({ length: 22 }, (_, i) => `<circle cx="${236 + (i * 37) % 44}" cy="${70 + (i * 53) % 130}" r="1.8" class="fl-k" opacity=".6"/>`).join("")}<text class="tx sm" x="258" y="226" text-anchor="middle">centura de asteroizi</text></g>
  <g data-k="gig">${P.slice(4).map(([n, x, r, c], i) => `${n === "Saturn" ? `<ellipse cx="${x}" cy="130" rx="${r * 1.9}" ry="${r * 0.55}" fill="none" stroke="#c9a467" stroke-width="3"/>` : ""}<circle cx="${x}" cy="130" r="${r}" fill="${c}"/><text class="tx sm" x="${x}" y="${i % 2 ? 176 : 92}" text-anchor="middle">${n}</text>`).join("")}</g>
  <text class="tx sm" x="150" y="248" text-anchor="middle">planetele telurice</text><text class="tx sm" x="470" y="248" text-anchor="middle">planetele gigante</text></svg>`;
};

/* 2.3 Câmpul gravitațional al unei planete */
F.campGrav = () => {
  let l = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); l += lc("cg", (200 + 160 * c).toFixed(1), (150 + 120 * s).toFixed(1), (200 + 86 * c).toFixed(1), (150 + 86 * s).toFixed(1)); }
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Liniile câmpului gravitațional al unei planete sunt orientate radial spre centrul ei">${def("cg")}
  <g data-k="linii">${l}</g>
  <g data-k="pl">${planeta(200, 150, 74)}</g>
  <g data-k="R"><line class="st1" style="stroke-width:2" x1="200" y1="150" x2="148" y2="203"/><text class="tx it" x="162" y="194">R</text></g>
  <g data-k="h"><line class="st2 dash" x1="274" y1="150" x2="520" y2="150"/><line class="st2" x1="274" y1="240" x2="460" y2="240"/><line class="st2" x1="274" y1="232" x2="274" y2="248"/><line class="st2" x1="460" y1="232" x2="460" y2="248"/><text class="tx it" x="367" y="268" text-anchor="middle">h</text>
    <line class="st2" x1="200" y1="28" x2="460" y2="28"/><line class="st2" x1="200" y1="20" x2="200" y2="36"/><line class="st2" x1="460" y1="20" x2="460" y2="36"/><text class="tx it" x="330" y="22" text-anchor="middle">r = R + h</text></g>
  <g data-k="corp"><rect class="fl-y" x="448" y="138" width="24" height="24" rx="4"/><text class="tx it" x="460" y="190" text-anchor="middle">m</text></g>
  <g data-k="vec">${fv("cg", "r", 448, 150, 392, 150)}<text class="tx it" x="414" y="136" text-anchor="middle">F</text></g>
  <text class="tx sm" x="560" y="120">Γ = F/m</text><text class="tx sm" x="560" y="146">Γ = γM/r²</text></svg>`;
};

/* 2.4 Interacțiunea sarcinilor electrice */
F.sarcini = () => `<svg viewBox="0 0 720 250" class="ilus" role="img" aria-label="Sarcinile de același semn se resping, sarcinile de semne opuse se atrag">${def("sc")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="230"/>
  <g data-k="resp"><text class="tx" x="180" y="36" text-anchor="middle">de același semn: se resping</text>
    ${fv("sc", "r", 110, 120, 40, 120)}${fv("sc", "r", 250, 120, 320, 120)}${sq(110, 120, 1)}${sq(250, 120, 1)}
    ${fv("sc", "r", 110, 200, 40, 200)}${fv("sc", "r", 250, 200, 320, 200)}${sq(110, 200, -1)}${sq(250, 200, -1)}</g>
  <g data-k="atr"><text class="tx" x="540" y="36" text-anchor="middle">de semne opuse: se atrag</text>
    ${fv("sc", "r", 450, 140, 510, 140)}${fv("sc", "r", 630, 140, 570, 140)}${sq(450, 140, 1)}${sq(630, 140, -1)}
    <line class="st2 dash" x1="450" y1="200" x2="630" y2="200"/><text class="tx it" x="540" y="222" text-anchor="middle">r</text></g></svg>`;

/* 2.5 Spectrele liniilor de câmp electric (pe pași) */
F.campE = () => {
  const rad = (cx, cy, s, n = 8, r1 = 22, r2 = 70) => { let h = ""; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + 0.2, c = Math.cos(a), sn = Math.sin(a); h += s > 0 ? lc("ce", (cx + r1 * c).toFixed(1), (cy + r1 * sn).toFixed(1), (cx + r2 * c).toFixed(1), (cy + r2 * sn).toFixed(1)) : lc("ce", (cx + r2 * c).toFixed(1), (cy + r2 * sn).toFixed(1), (cx + r1 * c).toFixed(1), (cy + r1 * sn).toFixed(1)); } return h; };
  let dip = ""; [-60, -30, 0, 30, 60].forEach((h) => { dip += `<path class="st4" style="stroke-width:2;fill:none" d="M405 140 Q450 ${140 + h * 1.6} 495 140"/>`; });
  [-60, -30, 0, 30, 60].forEach((h) => { dip += lc("ce", 444, 140 + h * 0.8, 456, 140 + h * 0.8); });
  dip += lc("ce", 391, 140, 362, 140) + lc("ce", 540, 140, 511, 140);
  let pl = ""; for (let x = 572; x <= 692; x += 24) pl += lc("ce", x, 78, x, 202);
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Liniile câmpului electric: ale unei sarcini pozitive, ale unei sarcini negative, ale unei perechi de sarcini opuse și dintre două plăci încărcate">${def("ce")}
  <g data-k="p">${rad(85, 140, 1)}${sq(85, 140, 1, 16)}<text class="tx sm" x="85" y="250" text-anchor="middle">sarcină pozitivă</text></g>
  <g data-k="n">${rad(255, 140, -1)}${sq(255, 140, -1, 16)}<text class="tx sm" x="255" y="250" text-anchor="middle">sarcină negativă</text></g>
  <g data-k="d">${dip}${sq(405, 140, 1, 14)}${sq(495, 140, -1, 14)}<text class="tx sm" x="450" y="250" text-anchor="middle">sarcini de semne opuse</text></g>
  <g data-k="pl"><rect x="560" y="60" width="144" height="14" rx="3" fill="#d9473a"/><rect x="560" y="206" width="144" height="14" rx="3" fill="#2f6fd6"/><text class="tx" x="548" y="73" text-anchor="middle" style="fill:#d9473a;font-weight:900">+</text><text class="tx" x="548" y="219" text-anchor="middle" style="fill:#2f6fd6;font-weight:900">−</text>${pl}<text class="tx sm" x="632" y="250" text-anchor="middle">câmp uniform</text></g></svg>`;
};

/* 2.6 Câmpul magnetic al conductorului rectiliniu și regula burghiului */
F.firB = () => {
  const cerc = (rx, ry, cls) => `<ellipse class="${cls}" cx="200" cy="150" rx="${rx}" ry="${ry}" style="fill:none;stroke-width:2"/>`;
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Liniile câmpului magnetic al unui conductor rectiliniu sunt cercuri concentrice; sensul lor se află cu regula burghiului">${def("fb")}
  <g data-k="fir"><line x1="200" y1="20" x2="200" y2="285" stroke="#e8a25a" stroke-width="8" stroke-linecap="round"/>${fv("fb", "k", 228, 250, 228, 60)}<text class="tx it" x="244" y="70">I</text></g>
  <g data-k="linii">${cerc(60, 20, "st4")}${cerc(110, 36, "st4")}${cerc(160, 52, "st4")}
    <line class="st4" x1="168" y1="170" x2="188" y2="170" marker-end="url(#fbb)" style="stroke-width:2"/>
    <line class="st4" x1="146" y1="186" x2="166" y2="186" marker-end="url(#fbb)" style="stroke-width:2"/><line class="st4" x1="120" y1="202" x2="140" y2="202" marker-end="url(#fbb)" style="stroke-width:2"/></g>
  <g data-k="regula"><text class="tx" x="430" y="60">Regula mâinii drepte:</text>
    <text class="tx sm" x="430" y="90">degetul mare arată sensul</text><text class="tx sm" x="430" y="110">curentului, iar celelalte degete,</text><text class="tx sm" x="430" y="130">care cuprind conductorul, arată</text><text class="tx sm" x="430" y="150">sensul liniilor câmpului magnetic.</text>
    <ellipse cx="560" cy="220" rx="60" ry="18" style="fill:none;stroke:var(--c5);stroke-width:3"/>${fv("fb", "k", 560, 272, 560, 176)}<text class="tx it" x="572" y="190">I</text>${fv("fb", "r", 540, 238, 580, 238)}<text class="tx sm" x="626" y="246">rotirea</text></g></svg>`;
};

/* 2.6 Interacțiunea conductoarelor paralele */
F.conductoare = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Conductoarele parcurse de curenți de același sens se atrag, cele cu curenți de sensuri opuse se resping">${def("cd")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="260"/>
  <g data-k="atr"><text class="tx" x="180" y="30" text-anchor="middle">același sens: se atrag</text>
    <line x1="120" y1="50" x2="120" y2="250" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/><line x1="240" y1="50" x2="240" y2="250" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/>
    ${fv("cd", "k", 98, 245, 98, 185)}${fv("cd", "k", 262, 245, 262, 185)}<text class="tx it" x="60" y="222">${si("I", "1", "")}</text><text class="tx it" x="272" y="222">${si("I", "2", "")}</text>
    ${fv("cd", "r", 120, 150, 170, 150)}${fv("cd", "r", 240, 150, 190, 150)}<text class="tx it" x="180" y="134" text-anchor="middle">F</text>
    <line class="st2" x1="120" y1="268" x2="240" y2="268"/><text class="tx it" x="180" y="262" text-anchor="middle">r</text></g>
  <g data-k="resp"><text class="tx" x="540" y="30" text-anchor="middle">sensuri opuse: se resping</text>
    <line x1="480" y1="50" x2="480" y2="250" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/><line x1="600" y1="50" x2="600" y2="250" stroke="#e8a25a" stroke-width="7" stroke-linecap="round"/>
    ${fv("cd", "k", 458, 245, 458, 185)}${fv("cd", "k", 622, 185, 622, 245)}<text class="tx it" x="420" y="222">${si("I", "1", "")}</text><text class="tx it" x="632" y="222">${si("I", "2", "")}</text>
    ${fv("cd", "r", 480, 150, 430, 150)}${fv("cd", "r", 600, 150, 650, 150)}<text class="tx it" x="540" y="134" text-anchor="middle">F</text></g></svg>`;

/* 2.7 Regula mâinii stângi pentru forța lorentziană */
F.manaStanga = () => {
  let xs = ""; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) xs += `<text class="tx sm" x="${70 + i * 46}" y="${100 + j * 46}" text-anchor="middle">×</text>`;
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Regula mâinii stângi: liniile câmpului intră în palmă, degetele arată viteza sarcinii pozitive, degetul mare arată forța">${def("ms")}
  <g data-k="B">${xs}<text class="tx it c4" x="40" y="60">B</text><text class="tx sm" x="40" y="250">liniile câmpului intră în desen</text></g>
  <g data-k="mana"><rect x="380" y="120" width="120" height="110" rx="30" class="fl-c" style="stroke:var(--s2);stroke-width:2"/>
    <rect x="490" y="126" width="110" height="22" rx="11" class="fl-c" style="stroke:var(--s2);stroke-width:2"/><rect x="490" y="152" width="120" height="22" rx="11" class="fl-c" style="stroke:var(--s2);stroke-width:2"/>
    <rect x="490" y="178" width="112" height="22" rx="11" class="fl-c" style="stroke:var(--s2);stroke-width:2"/><rect x="490" y="204" width="96" height="22" rx="11" class="fl-c" style="stroke:var(--s2);stroke-width:2"/>
    <rect x="392" y="40" width="24" height="96" rx="12" class="fl-c" style="stroke:var(--s2);stroke-width:2"/></g>
  <g data-k="v">${fv("ms", "b", 520, 270, 660, 270)}<text class="tx it c4" x="670" y="276">v</text><text class="tx sm" x="560" y="296">degetele: viteza (q &gt; 0)</text></g>
  <g data-k="F">${fv("ms", "r", 360, 120, 360, 30)}<text class="tx it c5" x="318" y="62">${si("F", "L")}</text><text class="tx sm" x="226" y="22">degetul mare: forța</text></g></svg>`;
};

/* 2.7 Mișcarea particulei încărcate în câmp magnetic */
F.lorentzCerc = () => {
  let xs = ""; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) xs += `<text class="tx sm" x="${330 + i * 56}" y="${40 + j * 56}" text-anchor="middle" opacity=".55">×</text>`;
  return `<svg viewBox="0 0 720 290" class="ilus" role="img" aria-label="Un proton intră într-un câmp magnetic uniform, descrie un semicerc și iese din câmp; forța este mereu perpendiculară pe viteză">${def("lc")}
  <g data-k="camp"><rect x="300" y="10" width="400" height="270" rx="10" class="fl-c" opacity=".5"/>${xs}<text class="tx it c4" x="676" y="36">B</text></g>
  <g data-k="traj"><path class="st5 dash" d="M20 230 H300 A90 90 0 0 0 300 50 H40" style="stroke-width:2.5;fill:none"/>${fv("lc", "r", 120, 50, 80, 50)}</g>
  <g data-k="v">${fv("lc", "b", 300, 230, 370, 230)}${fv("lc", "b", 390, 140, 390, 70)}<text class="tx it c4" x="376" y="256">v</text><text class="tx it c4" x="402" y="84">v</text></g>
  <g data-k="F">${fv("lc", "r", 300, 230, 300, 172)}${fv("lc", "r", 390, 140, 334, 140)}<text class="tx it c5" x="276" y="196">F</text><text class="tx it c5" x="348" y="130">F</text></g>
  <circle cx="300" cy="230" r="9" fill="#d9473a"/><circle cx="390" cy="140" r="9" fill="#d9473a"/><text class="tx sm" x="20" y="214">proton</text><text class="tx sm" x="20" y="36">iese din câmp</text></svg>`;
};

/* 2.8 Polii magnetici și polii geografici ai Pământului */
F.poli = () => {
  const dip = (L, s) => { let d = ""; for (let t = 0.32; t <= Math.PI - 0.32; t += 0.06) { const r = L * Math.sin(t) * Math.sin(t), x = 360 + s * r * Math.sin(t), y = 150 - r * Math.cos(t); d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return `<path class="st4" style="stroke-width:1.8;fill:none" d="${d}"/>` + lc("po", 360 + s * L, 158, 360 + s * L, 142); };
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Pământul este un magnet uriaș: polul sud magnetic se află lângă polul nord geografic">${def("po")}
  <g data-k="linii" transform="rotate(-11 360 150)">${[120, 170, 230].map((L) => dip(L, 1) + dip(L, -1)).join("")}</g>
  ${planeta(360, 150, 62)}
  <g data-k="geo"><line class="st1 dash" style="stroke-width:2" x1="360" y1="40" x2="360" y2="260"/><text class="tx sm" x="372" y="32">Polul Nord geografic</text><text class="tx sm" x="372" y="282">Polul Sud geografic</text></g>
  <g data-k="mag"><line class="st5" style="stroke-width:2.5" x1="${360 - 110 * Math.sin(0.19)}" y1="${150 - 110 * Math.cos(-0.19)}" x2="${360 + 110 * Math.sin(0.19)}" y2="${150 + 110 * Math.cos(-0.19)}"/>
    <text class="tx c5" x="230" y="54" text-anchor="end">S (polul sud magnetic)</text><text class="tx c5" x="500" y="262">N (polul nord magnetic)</text></g></svg>`;
};

/* 2.8 Magnetosfera și centurile de radiație */
F.magnetosfera = () => {
  const dip = (L, s, cls = "st4", w = 1.8) => { let d = ""; for (let t = 0.3; t <= Math.PI - 0.3; t += 0.06) { const r = L * Math.sin(t) * Math.sin(t), x = 430 + s * r * Math.sin(t) * (s < 0 ? 0.75 : 1.3), y = 150 - r * Math.cos(t); d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return `<path class="${cls}" style="stroke-width:${w};fill:none" d="${d}"/>`; };
  return `<svg viewBox="0 0 720 300" class="ilus" role="img" aria-label="Vântul solar comprimă câmpul magnetic al Pământului din partea Soarelui; centurile de radiație înconjoară Pământul">${def("mg")}
  <g data-k="vant">${[60, 100, 140, 180, 220].map((y) => fv("mg", "r", 20, y, 120, y)).join("")}<text class="tx sm" x="20" y="40">vântul solar</text></g>
  <g data-k="linii">${[110, 160, 220].map((L) => dip(L, 1) + dip(L, -1)).join("")}</g>
  <g data-k="cent"><g opacity=".35">${dip(72, 1, "st3", 10)}${dip(72, -1, "st3", 10)}${dip(130, 1, "st3", 14)}${dip(130, -1, "st3", 14)}</g><text class="tx sm" x="560" y="282">centurile de radiație</text></g>
  <g data-k="front"><path class="st2 dash" d="M300 20 Q200 150 300 280" style="stroke-width:2.5"/><text class="tx sm" x="170" y="280">limita magnetosferei</text></g>
  ${planeta(430, 150, 34)}
  <g data-k="aur"><ellipse cx="430" cy="114" rx="16" ry="5" fill="#16a34a" opacity=".8"/><ellipse cx="430" cy="186" rx="16" ry="5" fill="#16a34a" opacity=".8"/><text class="tx sm" x="452" y="104">aurora polară</text></g></svg>`;
};

/* 2.9 Principiile lui Maxwell: câmpurile variabile se generează reciproc */
F.maxwell = () => `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="Câmpul magnetic variabil creează un câmp electric cu linii închise; câmpul electric variabil creează un câmp magnetic">${def("mx")}
  <line class="st2 dash ghost" x1="360" y1="20" x2="360" y2="260"/>
  <g data-k="be"><text class="tx" x="180" y="30" text-anchor="middle">B variabil → câmp electric</text>
    ${[140, 180, 220].map((x) => fv("mx", "b", x, 240, x, 60)).join("")}<text class="tx it c4" x="236" y="70">B crește</text>
    <ellipse cx="180" cy="150" rx="100" ry="30" class="st5" style="fill:none;stroke-width:3"/>${fv("mx", "r", 200, 180, 160, 180)}<text class="tx it c5" x="292" y="160">E</text></g>
  <g data-k="eb"><text class="tx" x="540" y="30" text-anchor="middle">E variabil → câmp magnetic</text>
    ${[500, 540, 580].map((x) => fv("mx", "r", x, 240, x, 60)).join("")}<text class="tx it c5" x="596" y="70">E crește</text>
    <ellipse cx="540" cy="150" rx="100" ry="30" class="st4" style="fill:none;stroke-width:3"/>${fv("mx", "b", 520, 180, 560, 180)}<text class="tx it c4" x="652" y="160">B</text></g></svg>`;

/* 2.9 Unda electromagnetică: E și B perpendiculare */
F.undaEM = () => {
  let e = "", b = "";
  for (let i = 0; i <= 520; i += 5) { const s = Math.sin(i / 520 * 4 * Math.PI); e += (i ? "L" : "M") + (100 + i) + " " + (150 - 80 * s).toFixed(1); b += (i ? "L" : "M") + (100 + i - 24 * s).toFixed(1) + " " + (150 + 42 * s).toFixed(1); }
  let he = "", hb = ""; for (let i = 13; i < 520; i += 26) { const s = Math.sin(i / 520 * 4 * Math.PI); he += `<line x1="${100 + i}" y1="150" x2="${100 + i}" y2="${(150 - 80 * s).toFixed(1)}"/>`; hb += `<line x1="${100 + i}" y1="150" x2="${(100 + i - 24 * s).toFixed(1)}" y2="${(150 + 42 * s).toFixed(1)}"/>`; }
  return `<svg viewBox="0 0 720 280" class="ilus" role="img" aria-label="În unda electromagnetică vectorii E și B sunt perpendiculari între ei și pe direcția de propagare">${def("ue")}
  <line class="st1" style="stroke-width:2" x1="80" y1="150" x2="660" y2="150" marker-end="url(#uek)"/><text class="tx it" x="664" y="140">c</text>
  <g data-k="E"><g class="st5" style="stroke-width:1.2;opacity:.55">${he}</g><path class="st5" style="fill:none;stroke-width:3" d="${e}"/><text class="tx it c5" x="186" y="58">E</text></g>
  <g data-k="B"><g class="st4" style="stroke-width:1.2;opacity:.55">${hb}</g><path class="st4" style="fill:none;stroke-width:3" d="${b}"/><text class="tx it c4" x="60" y="210">B</text></g>
  <text class="tx sm" x="400" y="272" text-anchor="middle">direcția de propagare</text></svg>`;
};

})();
