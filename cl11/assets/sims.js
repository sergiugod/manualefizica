/* Simulări interactive pentru Capitolul IV „Electrostatica” (clasa a XI-a).
   Fiecare simulare primește un element container și întoarce o funcție care o oprește.
   Numerele foarte mari sau foarte mici se scriu cu puteri ale lui 10 (8,85·10⁻¹²). */
{
const DPR = Math.min(window.devicePixelRatio || 1, 2);
const PI2 = Math.PI * 2;
const fmt = (x, d) => window.fmt(x, d);
const ZEC = window.I18N && window.I18N.limba === "en" ? "." : ",";        // virgula zecimală (punct în engleză)
const fx = (x, d) => x.toFixed(d).replace(".", ZEC);   // număr fix de zecimale
const f2 = (x) => fx(x, 2);   // cronometrul   // mereu două zecimale (cronometru)
const redus = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Citește culorile temei (merg și în modul întunecat) */
function culori() {   // paletă fixă, luminoasă, pentru pânza întunecată (ca în FizicaLab)
  return { ink: "#e8f0ff", muted: "#8ea3c4", line: "rgba(190,210,255,.28)", acc: "#ff9a4d", sky: "#5ad1ef",
    band: "#5aa8ff", ok: "#5fe39a", bad: "#ff8f80", card: "#13233f", bg: "#0f1f3d" };
}
/* Creează o pânză (canvas) cu dimensiuni logice w × h */
function panza(parinte, w, h, eticheta) {
  const c = document.createElement("canvas");
  c.width = w * DPR; c.height = h * DPR;
  c.setAttribute("role", "img"); c.setAttribute("aria-label", eticheta);
  parinte.appendChild(c);
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  return { c, x, w, h };
}
/* Buclă de animație: desenează doar cât timp simularea se vede pe ecran */
function bucla(canvas, fn) {
  let viz = true, id = 0, last = performance.now(), activ = true;
  const io = "IntersectionObserver" in window ? new IntersectionObserver((e) => { viz = e[0].isIntersecting; }) : null;
  if (io) io.observe(canvas);
  const pas = (now) => {
    if (!activ) return;
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;   // primul cadru poate veni „din trecut”
    if (viz) fn(dt, now);
    id = requestAnimationFrame(pas);
  };
  id = requestAnimationFrame(pas);
  return () => { activ = false; cancelAnimationFrame(id); if (io) io.disconnect(); };
}
function cutie(el, titlu) {
  const d = document.createElement("div"); d.className = "sim";
  d.innerHTML = `<h4 style="margin:0 0 10px">${titlu}</h4>`;
  el.appendChild(d); return d;
}
/* Afișaj cu valori: [[cheie, eticheta], ...] -> { cheie: element } */
function afisaj(parinte, lista) {
  const d = document.createElement("div"); d.className = "readout";
  d.innerHTML = lista.map(([k, l]) => `<div><small>${l}</small><b data-k="${k}">—</b></div>`).join("");
  parinte.appendChild(d);
  const r = {}; lista.forEach(([k]) => r[k] = d.querySelector(`[data-k="${k}"]`)); return r;
}
function controale(parinte, html) { const d = document.createElement("div"); d.className = "ctrl"; d.innerHTML = html; parinte.appendChild(d); return d; }
function linie(x, x1, y1, x2, y2, culoare, gros = 1, punctat = false) {
  x.save(); x.strokeStyle = culoare; x.lineWidth = gros; if (punctat) x.setLineDash([5, 5]);
  x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore();
}
function disc(x, cx, cy, r, culoare) { x.fillStyle = culoare; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.fill(); }
function text(x, s, px, py, culoare, al = "left", font = "600 14px Inter, system-ui, sans-serif") { x.fillStyle = culoare; x.font = font; x.textAlign = al; x.fillText(s, px, py); }

/* Tragerea corpului cu cursorul (mouse, creion sau deget).
   fn.start(x, y) întoarce true dacă tragerea începe; fn.muta(x, y); fn.lasa(). Coordonatele sunt în unitățile pânzei. */
function tragere(P, fn) {
  const c = P.c; c.classList.add("trage");
  const pct = (e) => {                          // ține cont că desenul poate fi micșorat și centrat (object-fit: contain)
    const r = c.getBoundingClientRect(), s = Math.min(r.width / P.w, r.height / P.h);
    return [(e.clientX - r.left - (r.width - P.w * s) / 2) / s, (e.clientY - r.top - (r.height - P.h * s) / 2) / s];
  };
  let activ = false;
  c.addEventListener("pointerdown", (e) => { const [x, y] = pct(e); if (fn.start(x, y) === false) return; activ = true; c.classList.add("tras"); c.setPointerCapture(e.pointerId); fn.muta(x, y); e.preventDefault(); });
  c.addEventListener("pointermove", (e) => { if (activ) fn.muta(...pct(e)); });
  const gata = () => { if (!activ) return; activ = false; c.classList.remove("tras"); fn.lasa(); };
  c.addEventListener("pointerup", gata); c.addEventListener("pointercancel", gata);
}
function indemn(box, t) { const p = document.createElement("p"); p.className = "indemn"; p.textContent = t; box.querySelector("h4").after(p); }


/* Săgeată pentru o forță, de la (x1, y1) la vârful (x2, y2) */
function sageata(x, x1, y1, x2, y2, col, w = 4) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(14, L * 0.7);
  x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = w; x.lineCap = "round";
  x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2 - ux * h * 0.8, y2 - uy * h * 0.8); x.stroke();
  x.beginPath(); x.moveTo(x2, y2);
  x.lineTo(x2 - ux * h - uy * h * 0.5, y2 - uy * h + ux * h * 0.5);
  x.lineTo(x2 - ux * h + uy * h * 0.5, y2 - uy * h - ux * h * 0.5); x.closePath(); x.fill(); x.restore();
}
/* Resort în zigzag între două puncte */
function resortZ(x, x1, y1, x2, y2, col, n = 12, lat = 10, gros = 2) {
  const L = Math.max(1, Math.hypot(x2 - x1, y2 - y1)), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy, py = ux, cap = Math.min(10, L * 0.1);
  x.save(); x.strokeStyle = col; x.lineWidth = gros; x.lineJoin = "round"; x.beginPath(); x.moveTo(x1, y1);
  x.lineTo(x1 + ux * cap, y1 + uy * cap);
  for (let i = 1; i <= n; i++) { const s = cap + (L - 2 * cap) * (i - 0.5) / n, sg = i % 2 ? 1 : -1; x.lineTo(x1 + ux * s + px * lat * sg, y1 + uy * s + py * lat * sg); }
  x.lineTo(x2 - ux * cap, y2 - uy * cap); x.lineTo(x2, y2); x.stroke(); x.restore();
}
/* Dreptunghi cu colțuri rotunjite */
function cutieR(x, X, Y, w, h, r, fill, stroke) {
  x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h);
  if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); }
}
const BRUN = "#b9824f", BRUN2 = "#8a5a33";
function suport(x, C, X0, X1, Y) {   // tavan sau suport hașurat
  x.fillStyle = C.muted; x.fillRect(X0, Y - 6, X1 - X0, 6);
  x.strokeStyle = C.line; x.lineWidth = 1;
  for (let i = X0; i < X1; i += 10) { x.beginPath(); x.moveTo(i, Y - 6); x.lineTo(i + 8, Y - 14); x.stroke(); }
}
function podea(x, C, X0, X1, Y) {
  linie(x, X0, Y, X1, Y, C.muted, 2);
  x.strokeStyle = C.line; x.lineWidth = 1;
  for (let i = X0; i < X1; i += 12) { x.beginPath(); x.moveTo(i, Y); x.lineTo(i - 8, Y + 9); x.stroke(); }
}


/* ===== Constante și numere scrise cu puteri ale lui 10 ===== */
const GAM = 6.67e-11, KC = 9e9, MU0 = 4 * Math.PI * 1e-7, QE = 1.6e-19, GT = 9.81;
const SUPC = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n) => String(n).split("").map((c) => (c === "-" ? "⁻" : SUPC[+c])).join("");
const taie = (s) => (s.indexOf(ZEC) < 0 ? s : s.replace(/0+$/, "").replace(ZEC === "." ? /\.$/ : /,$/, ""));
/* 6.67e-11 -> „6,67·10⁻¹¹”; numerele obișnuite (0,01 ... 9999) rămân fără putere */
function sci(v, d = 2) {
  if (!isFinite(v)) return "—";
  if (v === 0) return "0";
  const a = Math.abs(v);
  if (a >= 0.01 && a < 1e4) { const z = Math.max(0, Math.min(4, d - Math.floor(Math.log10(a)))); return taie(fx(v, z)).replace("-", "−"); }
  let e = Math.floor(Math.log10(a)), m = v / Math.pow(10, e);
  m = Math.round(m * Math.pow(10, d)) / Math.pow(10, d);
  if (Math.abs(m) >= 10) { m /= 10; e++; }
  return taie(fx(m, d)).replace("-", "−") + "·10" + sup(e);
}
window.sci = sci;
/* Glisor cu valoarea afișată alături */
const rng = (k, et, min, max, step, val) => `<label>${et} <input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}"> <span data-v="${k}"></span></label>`;
/* Coordonatele unui clic pe pânză, în unitățile desenului */
function pctPanza(P, e) {
  const r = P.c.getBoundingClientRect(), s = Math.min(r.width / P.w, r.height / P.h);
  return [(e.clientX - r.left - (r.width - P.w * s) / 2) / s, (e.clientY - r.top - (r.height - P.h * s) / 2) / s];
}
/* Corp ceresc cu umbră (gradient radial) */
function sfera(x, cx, cy, r, c1, c2) {
  const g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.15, cx, cy, r);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.fill();
}
/* Sarcină electrică: cerc roșu cu „+” sau albastru cu „−” */
function sarcina(x, cx, cy, q, r = 15) {
  const poz = q > 0;
  sfera(x, cx, cy, r, poz ? "#ff9b8f" : "#8fc2ff", poz ? "#c7362b" : "#1f5fbf");
  if (q !== 0) text(x, poz ? "+" : "−", cx, cy + 6, "#fff", "center", "900 18px Inter, sans-serif");
}
/* Pământul (desen simplu) */
function pamant(x, cx, cy, r) {
  sfera(x, cx, cy, r, "#6fc3ff", "#0b4f9c");
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.clip();
  x.fillStyle = "rgba(95,200,120,.75)";
  x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.2, r * 0.32, r * 0.22, 0.6, 0, PI2); x.fill();
  x.beginPath(); x.ellipse(cx + r * 0.35, cy + r * 0.25, r * 0.25, r * 0.3, -0.4, 0, PI2); x.fill();
  x.restore();
}
/* Busolă mică: acul arată sensul unghiului a (vârful roșu = polul nord al acului) */
function busola(x, cx, cy, a, r = 11) {
  x.save(); x.translate(cx, cy);
  x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = "rgba(190,210,255,.45)"; x.lineWidth = 1.2;
  x.beginPath(); x.arc(0, 0, r, 0, PI2); x.fill(); x.stroke();
  x.rotate(a);
  x.fillStyle = "#ff5a5a"; x.beginPath(); x.moveTo(r - 2, 0); x.lineTo(0, -3.2); x.lineTo(0, 3.2); x.closePath(); x.fill();
  x.fillStyle = "#e8f0ff"; x.beginPath(); x.moveTo(-r + 2, 0); x.lineTo(0, -3.2); x.lineTo(0, 3.2); x.closePath(); x.fill();
  x.restore();
}

const S = {};

function rezultat(a, b) {
  if (!(b > 0)) return [fx(a, 2), "0"];
  const zec = (v) => { const e = Math.floor(Math.log10(v)), c = Math.floor(v / Math.pow(10, e) + 1e-9); return Math.max(0, -(e - (c <= 2 ? 2 : 1) + 1)); };
  let d = zec(b); const br = Math.round(b * Math.pow(10, d)) / Math.pow(10, d); d = zec(br);
  return [fx(a, d), fx(br, d)];
}
const TR = (s) => (window.I18N ? window.I18N.t(s) : s);
const RAD = Math.PI / 180, GR = (r) => r / RAD;
const LABST = (id) => (window.FIZ8 ? window.FIZ8.lab(id) : {});
function incheiere(zona, st, rezHtml, extra) {
  zona.innerHTML = `<div class="box ret"><h4>Rezultatul</h4>${rezHtml}
    <label><b>Concluzia ta</b> (ce ai determinat și ce ar putea face rezultatul mai precis)</label><textarea data-k="co">${(st.concluzie || "").replace(/</g, "&lt;")}</textarea>
    <div class="acts"><button class="btn warm" data-k="sv">Salvează lucrarea</button><span data-k="sm" class="small">${st.gata ? "Lucrarea este salvată ca realizată." : ""}</span></div></div>`;
  const b = (k) => zona.querySelector(`[data-k="${k}"]`);
  b("co").oninput = (e) => { st.concluzie = e.target.value; };
  b("sv").onclick = () => {
    if ((st.concluzie || "").trim().length < 15) { b("sm").textContent = "Scrie mai întâi o concluzie de cel puțin o propoziție."; return; }
    st.gata = true; if (window.FIZ8) window.FIZ8.salveaza();
    b("sm").textContent = window.FIZ8 && window.FIZ8.prof() ? "În regimul profesor lucrarea nu se salvează." : "Lucrarea este salvată ca realizată.";
    extra && extra.gata && extra.gata();
  };
}

/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  fond41: "img/t41-fond.webp",
  masa41: "img/t41-masa.webp", sferaS: "img/s-sfera-suport.webp", sferaM: "img/s-sfera-metal.webp", placaS: "img/s-placa-sticla.webp", tubS: "img/s-tub-stins.webp", tubA: "img/s-tub-aprins.webp",
  sfera49: "img/s-sfera49.webp", sup49: "img/s-suport49.webp", rezistor: "img/s-rezistor.webp", multim: "img/s-multimetru.webp", comut: "img/s-comutator.webp", aparat: "img/s-aparat.webp", reostat: "img/t55-reostat-gol.webp", cursor: "img/s-cursor.webp", spirala61: "img/t61-spirala.webp", spiralaR: "img/s-spirala.webp", vas61: "img/t61-vas.webp", magnetC: "img/s-magnet-cub.webp", termist62: "img/s-termistor.webp", fotorez62: "img/s-fotorezistor.webp", dioda62: "img/s-dioda.webp", cuva63: "img/t63-cuva-sim.webp", elCu: "img/s-electrod-cu.webp", elOt: "img/s-electrod-ot.webp", tub64: "img/t64-tub-sim.webp", dioda65: "img/t65-dioda-sim.webp", oscil65: "img/t65-osciloscop.webp", fir66: "img/s-fir66.webp", tranzistor: "img/s-tranzistor.webp", lingurita: "img/s-lingurita.webp", pamantS: "img/s-pamant.webp",
  placaSus: "img/s-placa-sus.webp", placaJos: "img/s-placa-jos.webp"
};
const _foto = {};
function foto(k) { if (!_foto[k]) { _foto[k] = new Image(); _foto[k].src = FOTO[k]; } const i = _foto[k]; return i.complete && i.naturalWidth ? i : null; }
/* Text cu contur închis, lizibil peste fotografie */
function textF(x, s, px, py, culoare = "#fff", al = "left", font = "700 14px Inter, system-ui, sans-serif") {
  if (window.I18N) s = window.I18N.t(s);
  x.save(); x.font = font; x.textAlign = al; x.lineJoin = "round"; x.lineWidth = 4; x.strokeStyle = "rgba(5,14,40,.85)"; x.strokeText(s, px, py); x.fillStyle = culoare; x.fillText(s, px, py); x.restore();
}
function linieF(x, x1, y1, x2, y2, col, g = 3, pct = false) { linie(x, x1, y1, x2, y2, "rgba(5,14,40,.6)", g + 2.5, pct); linie(x, x1, y1, x2, y2, col, g, pct); }
function sageataF(x, x1, y1, x2, y2, col, w = 5) { sageata(x, x1, y1, x2 + Math.sign(x2 - x1) * 2, y2, "rgba(5,14,40,.6)", w + 4); sageata(x, x1, y1, x2, y2, col, w); }
/* bilă cu volum și semn: s > 0 roșie „+”, s < 0 albastră „−”, 0 metalică */
function bila41(x, cx, cy, r, s) {
  const k = s > 0 ? ["#ffc4bb", "#d8322f", "#6d0c12"] : s < 0 ? ["#b9d6ff", "#2f6fd0", "#0c2a63"] : ["#fff", "#aab4c4", "#4a5468"], g = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r);
  k.forEach((c, i) => g.addColorStop(i / 2, c)); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.fill();
  if (s) { x.fillStyle = "#fff"; x.font = `900 ${r * 1.5}px Inter, system-ui, sans-serif`; x.textAlign = "center"; x.fillText(s > 0 ? "+" : "−", cx, cy + r * .53); }
}

/* ---------- 2.4 Legea lui Coulomb ---------- */
S.coulomb = (el) => {
  const box = cutie(el, "Simulare: interacțiunea a două sarcini electrice");
  indemn(box, "Schimbă sarcinile și mediul, apoi trage sarcina din dreapta ca să modifici distanța.");
  const P = panza(box, 640, 360, "Două sarcini electrice punctiforme care se atrag sau se resping");
  const r = afisaj(box, [["r", "Distanța r"], ["e", "Mediul (εr)"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("q1", "q₁, μC", -5, 5, 1, 3)}${rng("q2", "q₂, μC", -5, 5, 1, -2)}
    <label>Mediul <select data-k="e"><option value="1">vid sau aer</option><option value="2.1">petrol</option><option value="81">apă</option></select></label>`);
  const Q1 = ctl.querySelector('[data-k="q1"]'), Q2 = ctl.querySelector('[data-k="q2"]'), SE = ctl.querySelector('[data-k="e"]');
  const X1 = 130, Y = 170, PXM = 500, R = 20;                                      // 500 px = 1 m
  let x2 = 330, t = 0;
  tragere(P, { start: (a, b) => Math.abs(a - x2) < 38 && Math.abs(b - Y) < 45, muta: (a) => { x2 = Math.max(X1 + 50, Math.min(600, a)); }, lasa: () => {} });
  const suport = (x, cx) => { const g = x.createLinearGradient(cx - 5, 0, cx + 5, 0); g.addColorStop(0, "rgba(210,230,245,.35)"); g.addColorStop(.35, "rgba(255,255,255,.75)"); g.addColorStop(1, "rgba(150,180,205,.35)"); x.fillStyle = g; x.fillRect(cx - 4, Y + R - 2, 8, 304 - Y - R); const b = x.createLinearGradient(0, 298, 0, 314); b.addColorStop(0, "#4b505a"); b.addColorStop(1, "#0d0f13"); x.fillStyle = b; x.beginPath(); x.ellipse(cx, 306, 30, 9, 0, 0, PI2); x.fill(); };
  return bucla(P.c, (dt) => {
    t += dt;
    const q1 = +Q1.value, q2 = +Q2.value, er = +SE.value, rr = (x2 - X1) / PXM, F = KC * Math.abs(q1 * q2) * 1e-12 / (er * rr * rr);
    ctl.querySelector('[data-v="q1"]').textContent = (q1 > 0 ? "+" : "") + q1; ctl.querySelector('[data-v="q2"]').textContent = (q2 > 0 ? "+" : "") + q2;
    const x = P.x, bg = foto("masa41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#24364a"; x.fillRect(0, 0, 640, 360); }
    suport(x, X1); suport(x, x2);
    if (er > 1) {                                                                  // vasul de sticlă cu lichid
      x.fillStyle = er > 10 ? "rgba(60,150,230,.30)" : "rgba(255,205,90,.24)"; x.beginPath(); x.moveTo(24, 66); for (let i = 24; i <= 616; i += 8) x.lineTo(i, 66 + 1.6 * Math.sin(i * .05 + t * 2)); x.lineTo(616, 326); x.lineTo(24, 326); x.closePath(); x.fill();
      linie(x, 24, 66, 616, 66, "rgba(255,255,255,.55)", 1.5); x.strokeStyle = "rgba(225,242,255,.75)"; x.lineWidth = 3; x.beginPath(); x.moveTo(22, 44); x.lineTo(22, 328); x.lineTo(618, 328); x.lineTo(618, 44); x.stroke();
      textF(x, er > 10 ? "apă" : "petrol", 604, 90, "#fff", "right");
    }
    const atr = q1 * q2 < 0, L = Math.max(12, Math.min(120, atr ? (x2 - X1) / 2 - R - 4 : 90, 60 * F / 0.4));
    if (q1 * q2 !== 0) { const s = atr ? 1 : -1; sageataF(x, X1 + s * R, Y, X1 + s * (R + L), Y, "#ffd166"); sageataF(x, x2 - s * R, Y, x2 - s * (R + L), Y, "#ffd166"); const f = "italic 700 18px 'Times New Roman', serif"; if (L > 14) { textF(x, "F", X1 + s * (R + L / 2), Y - 12, "#ffd166", "center", f); textF(x, "F", x2 - s * (R + L / 2), Y - 12, "#ffd166", "center", f); } }
    bila41(x, X1, Y, R, q1); bila41(x, x2, Y, R, q2);
    const f = "italic 700 18px 'Times New Roman', serif"; textF(x, "q₁", X1, Y - 32, "#fff", "center", f); textF(x, "q₂", x2, Y - 32, "#fff", "center", f);
    linieF(x, X1, 232, x2, 232, "#fff", 2); linieF(x, X1, 225, X1, 239, "#fff", 2); linieF(x, x2, 225, x2, 239, "#fff", 2); textF(x, "r = " + fx(rr, 2) + " m", (X1 + x2) / 2, 256, "#fff", "center");
    r.r.textContent = fx(rr, 2) + " m"; r.e.textContent = fmt(er, 1); r.F.textContent = q1 * q2 === 0 ? "0 N" : sci(F) + " N";
    r.t.textContent = TR(q1 * q2 === 0 ? "nu există" : atr ? "atracție" : "respingere");
  });
};

/* ---------- 2.5 Câmpul electrostatic: liniile de câmp ---------- */
S.campE = (el) => {
  const C = culori(), box = cutie(el, "Simulare: liniile câmpului electrostatic");
  indemn(box, "Alege sarcinile și trage sarcina de probă: vectorul E își schimbă direcția și lungimea. Apoi apasă „Eliberează sarcina” și urmărește cum o mișcă câmpul.");
  const P = panza(box, 640, 320, "Liniile de câmp ale unor sarcini electrice și un punct de probă");
  const r = afisaj(box, [["E", "Intensitatea E"], ["F", "Forța asupra sarcinii de probă q = 1 nC"]]);
  const ctl = controale(box, `<label>Sarcinile <select data-k="s"><option value="p">o sarcină pozitivă</option><option value="n">o sarcină negativă</option><option value="d">două sarcini de semne opuse</option><option value="pp">două sarcini pozitive</option><option value="pl">două plăci încărcate</option></select></label><button class="btn" data-k="go">Eliberează sarcina</button>`);
  const sel = ctl.querySelector('[data-k="s"]'), PXM = 100, Q = 1e-6;   // 100 px = 1 m; |Q| = 1 μC
  let Z = [], linii = [], probe = [470, 110], v = null, urma = [];                 // v: viteza sarcinii de probă eliberate
  const config = () => {
    const s = sel.value;
    Z = s === "p" ? [[320, 160, 1]] : s === "n" ? [[320, 160, -1]] : s === "d" ? [[230, 160, 1], [410, 160, -1]] : s === "pp" ? [[230, 160, 1], [410, 160, 1]] : [];
    linii = []; v = null; urma = []; probe = [470, 110];
    if (s === "pl") return;
    const amb = s === "d";                                        // două semne: se desenează și liniile care vin din afară la sarcina −
    Z.forEach(([zx, zy, sens]) => {
      const n = Z.length === 1 ? 16 : 14;
      for (let i = 0; i < n; i++) {
        const a = i * PI2 / n + 0.12; let px = zx + 14 * Math.cos(a), py = zy + 14 * Math.sin(a); const L = [[px, py]]; let gata = false;
        for (let k = 0; k < 500; k++) {
          const [ex, ey] = camp(px, py), m = Math.hypot(ex, ey); if (!m) break;
          px += sens * 3 * ex / m; py += sens * 3 * ey / m; L.push([px, py]);
          if (px < -10 || px > 650 || py < -10 || py > 330) break;
          if (Z.some((z) => z[2] * sens < 0 && Math.hypot(px - z[0], py - z[1]) < 13)) { gata = true; break; }
        }
        L.s = sens; if (!(amb && sens < 0 && gata)) linii.push(L);
      }
    });
  };
  const camp = (px, py) => {   // în N/C, componentele pe axele desenului
    if (sel.value === "pl") return px > 110 && px < 530 && py > 70 && py < 250 ? [0, 2e4] : [0, 0];
    let ex = 0, ey = 0;
    Z.forEach(([zx, zy, s]) => { const dx = (px - zx) / PXM, dy = (py - zy) / PXM, d = Math.max(0.05, Math.hypot(dx, dy)), e = KC * Q / (d * d); ex += s * e * dx / d; ey += s * e * dy / d; });
    return [ex, ey];
  };
  sel.onchange = config; config();
  tragere(P, { start: (a, b) => Math.hypot(a - probe[0], b - probe[1]) < 28, muta: (a, b) => { v = null; urma = []; probe = [Math.max(10, Math.min(630, a)), Math.max(10, Math.min(310, b))]; }, lasa: () => {} });
  ctl.querySelector('[data-k="go"]').onclick = () => { if (!v && urma.length) probe = [...urma[0]]; urma = [[...probe]]; v = [0, 0]; };
  return bucla(P.c, (dt) => {
    if (v) for (let i = 0; i < 10 && v; i++) {
      const h = Math.min(dt, .05) / 10, [ex, ey] = camp(probe[0], probe[1]); v[0] += ex * .02 * h; v[1] += ey * .02 * h; probe = [probe[0] + v[0] * h, probe[1] + v[1] * h];
      if (i === 0) urma.push([...probe]);
      if (Z.some((z) => Math.hypot(probe[0] - z[0], probe[1] - z[1]) < 22) || (sel.value === "pl" && probe[0] > 110 && probe[0] < 530 && probe[1] > 243) || probe[0] < 8 || probe[0] > 632 || probe[1] < 8 || probe[1] > 312) v = null;
    }
    const x = P.x, bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 320); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 320); }
    if (sel.value === "pl") {
      cutieR(x, 110, 58, 420, 12, 3, "#c7362b", null); cutieR(x, 110, 250, 420, 12, 3, "#1f5fbf", null);
      for (let i = 0; i < 14; i++) { text(x, "+", 125 + i * 30, 54, "#ff9b8f", "center", "900 14px Inter, sans-serif"); text(x, "−", 125 + i * 30, 280, "#8fc2ff", "center", "900 14px Inter, sans-serif"); }
      for (let i = 0; i < 11; i++) { const lx = 130 + i * 38; linie(x, lx, 72, lx, 248, "rgba(126,224,245,.7)", 1.8); sageata(x, lx, 150, lx, 168, C.sky, 2); }
    } else {
      linii.forEach((L) => {
        x.strokeStyle = "rgba(126,224,245,.7)"; x.lineWidth = 1.8; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
        const j = Math.min(L.length - 2, 18); if (j > 2) { const [a, b] = L[j], [c2, d2] = L[j + 1], s = L.s; sageata(x, a, b, a + (c2 - a) * 4 * s, b + (d2 - b) * 4 * s, C.sky, 2); }
      });
      Z.forEach(([zx, zy, s]) => bila41(x, zx, zy, 16, s));
    }
    const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey);
    if (E > 0) { const L = Math.max(10, Math.min(90, 22 * Math.log10(E / 100))); sageata(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, "rgba(5,14,40,.65)", 8); sageata(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, "#7ee787", 4.5); textF(x, "E", probe[0] + L * ex / E + 8, probe[1] + L * ey / E - 6, "#7ee787", "left", "italic 700 16px 'Times New Roman', serif"); }
    if (urma.length > 1) { x.strokeStyle = "#ffd166"; x.lineWidth = 2.5; x.setLineDash([5, 5]); x.beginPath(); urma.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); x.setLineDash([]); }
    bila41(x, probe[0], probe[1], 10, 1);
    textF(x, "sarcina de probă q₀ > 0", 12, 310, "#fff", "left", "700 13px Inter, system-ui, sans-serif");
    r.E.textContent = E ? sci(E) + " N/C" : "0 N/C"; r.F.textContent = E ? sci(E * 1e-9) + " N" : "0 N";
  });
};


/* ---------- Desene mici pentru cardurile temelor (statice) ---------- */
const EPS0 = 8.85e-12, ME = 9.1e-31, MP = 1.67e-27;
function placi(x, x1, y1, x2, y2, vert, n = 8) {   // condensator plan: placa + (roșie) și placa − (albastră)
  const r = "#c7362b", b = "#1f5fbf";
  if (vert) {
    cutieR(x, x1 - 5, y1, 10, y2 - y1, 3, r, null); cutieR(x, x2 - 5, y1, 10, y2 - y1, 3, b, null);
    for (let i = 0; i < n; i++) { const yy = y1 + 10 + i * (y2 - y1 - 20) / (n - 1); text(x, "+", x1 - 14, yy + 5, "#ff9b8f", "center", "900 13px Inter, sans-serif"); text(x, "−", x2 + 14, yy + 5, "#8fc2ff", "center", "900 13px Inter, sans-serif"); }
  } else {
    cutieR(x, x1, y1 - 5, x2 - x1, 10, 3, r, null); cutieR(x, x1, y2 - 5, x2 - x1, 10, 3, b, null);
    for (let i = 0; i < n; i++) { const xx = x1 + 10 + i * (x2 - x1 - 20) / (n - 1); text(x, "+", xx, y1 - 10, "#ff9b8f", "center", "900 13px Inter, sans-serif"); text(x, "−", xx, y2 + 20, "#8fc2ff", "center", "900 13px Inter, sans-serif"); }
  }
}
function dipol(x, cx, cy, a, L = 16) {   // moleculă polară: capătul + roșu, capătul − albastru
  const ux = Math.cos(a) * L / 2, uy = Math.sin(a) * L / 2;
  linie(x, cx - ux, cy - uy, cx + ux, cy + uy, "rgba(232,240,255,.55)", 2);
  disc(x, cx + ux, cy + uy, 4.5, "#ff7a6b"); disc(x, cx - ux, cy - uy, 4.5, "#5aa8ff");
}
S.arta = (c, tip, k) => {
  const W = 320, H = 180; c.width = W * DPR; c.height = H * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0d2238"); g.addColorStop(1, "#071526");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1;
  for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
  for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066", ve = "#5fe39a";
  const ser = "italic 700 17px 'Times New Roman', serif";
  if (tip === "coulomb") {
    sarcina(x, 95, 90, 1, 22); sarcina(x, 225, 90, 1, 22);
    sageata(x, 73, 90, 28, 90, or, 4); sageata(x, 247, 90, 292, 90, or, 4);   // sarcini de același semn: se resping
    linie(x, 95, 130, 225, 130, sl, 1.5, true); text(x, "r", 160, 150, alb, "center", ser);
  } else if (tip === "campe") {
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; sageata(x, 160 + 26 * Math.cos(a), 90 + 26 * Math.sin(a), 160 + 80 * Math.cos(a), 90 + 80 * Math.sin(a), cy, 2.5); }
    sarcina(x, 160, 90, 1, 20);
  } else if (tip === "potential") {
    placi(x, 70, 25, 250, 155, true, 6);
    for (let i = 0; i < 4; i++) { const xx = 106 + i * 36; linie(x, xx, 30, xx, 150, "rgba(255,209,102,.5)", 1.5, true); }
    for (let j = 0; j < 4; j++) sageata(x, 84, 40 + j * 33, 112, 40 + j * 33, cy, 2);
    disc(x, 130, 112, 7, or); linie(x, 130, 112, 200, 60, sl, 1.5, true); disc(x, 200, 60, 4, alb);
    text(x, "φ₁", 130, 136, or, "center", ser); text(x, "φ₂", 214, 56, alb, "left", ser);
  } else if (tip === "conductor") {
    for (let j = -3; j <= 3; j++) { const yy = 90 + j * 22; if (Math.abs(j) <= 1) { sageata(x, 10, yy, 110 - 8 * (1 - Math.abs(j)), yy, cy, 2); sageata(x, 210 + 8 * (1 - Math.abs(j)), yy, 310, yy, cy, 2); } else sageata(x, 10, yy, 310, yy, cy, 2); }
    sfera(x, 160, 90, 48, "#d6deea", "#55607a");
    for (let a = -1.1; a <= 1.11; a += 0.55) { text(x, "−", 160 - 38 * Math.cos(a), 95 + 38 * Math.sin(a), "#1f5fbf", "center", "900 15px Inter, sans-serif"); text(x, "+", 160 + 38 * Math.cos(a), 95 + 38 * Math.sin(a), "#c7362b", "center", "900 15px Inter, sans-serif"); }
    text(x, "E = 0", 160, 95, "#0b1d4a", "center", "italic 700 14px 'Times New Roman', serif");
  } else if (tip === "dielectric") {
    placi(x, 40, 22, 280, 158, true, 6);
    x.fillStyle = "rgba(126,224,245,.12)"; x.fillRect(70, 30, 180, 120);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) dipol(x, 95 + i * 44, 45 + j * 30, (i * 7 + j * 3) % 5 * 0.12 - 0.24);
  } else if (tip === "condensator") {
    placi(x, 80, 45, 240, 135, false, 7);
    for (let i = 0; i < 6; i++) sageata(x, 100 + i * 24, 54, 100 + i * 24, 126, cy, 2);
    text(x, "C = q/U", 280, 98, alb, "center", "italic 700 15px 'Times New Roman', serif");
  } else if (tip === "energiec") {
    placi(x, 50, 50, 150, 130, false, 5);
    for (let i = 0; i < 4; i++) sageata(x, 66 + i * 23, 58, 66 + i * 23, 122, cy, 2);
    const gl = x.createRadialGradient(240, 80, 4, 240, 80, 60); gl.addColorStop(0, "rgba(255,230,140,.95)"); gl.addColorStop(1, "rgba(255,200,60,0)");
    x.fillStyle = gl; x.beginPath(); x.arc(240, 80, 60, 0, PI2); x.fill();
    sfera(x, 240, 80, 20, "#fff6c2", "#f5b120"); x.fillStyle = "#8ea3c4"; x.fillRect(230, 100, 20, 16);
    linie(x, 150, 50, 240, 30, sl, 2); linie(x, 240, 30, 240, 60, sl, 2); linie(x, 150, 130, 240, 130, sl, 2); linie(x, 240, 130, 240, 116, sl, 2);
  } else if (tip === "echipot") {
    [28, 46, 66, 90].forEach((r) => { x.strokeStyle = "rgba(255,209,102,.6)"; x.lineWidth = 1.5; x.setLineDash([5, 5]); x.beginPath(); x.arc(160, 90, r, 0, PI2); x.stroke(); x.setLineDash([]); });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39; sageata(x, 160 + 20 * Math.cos(a), 90 + 20 * Math.sin(a), 160 + 100 * Math.cos(a), 90 + 100 * Math.sin(a), cy, 2); }
    sarcina(x, 160, 90, 1, 16);
  } else if (tip === "sferac") {
    pamant(x, 250, 95, 58); sfera(x, 70, 110, 16, "#e8f0ff", "#7b8aa8");
    text(x, "C = 4πε₀R", 70, 50, alb, "center", "italic 700 15px 'Times New Roman', serif"); text(x, "≈ 710 μF", 250, 172, or, "center", "800 13px Inter, sans-serif");
  } else if (tip === "particula") {
    placi(x, 40, 40, 260, 140, false, 7);
    x.strokeStyle = cy; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= 220; i += 4) { const yy = 90 - 0.0011 * i * i; i ? x.lineTo(40 + i, yy) : x.moveTo(10, 90); } x.stroke();
    disc(x, 120, 90 - 0.0011 * 80 * 80, 6, "#5aa8ff"); text(x, "e⁻", 120, 72, alb, "center", "700 13px Inter, sans-serif");
  } else if (tip === "curent") {
    cutieR(x, 20, 60, 280, 60, 30, "rgba(255,255,255,.06)", sl);
    for (let i = 0; i < 9; i++) { const xx = 45 + i * 30, yy = 78 + (i % 2) * 24; disc(x, xx, yy, 6, "#5aa8ff"); }
    sageata(x, 100, 150, 220, 150, or, 4); text(x, "I", 232, 156, or, "left", ser); sageata(x, 220, 35, 100, 35, "#5aa8ff", 2.5); text(x, "e⁻", 88, 40, "#5aa8ff", "right", "700 13px Inter, sans-serif");
  } else if (tip === "ohm") {
    linie(x, 60, 150, 280, 150, alb, 1.5); linie(x, 60, 150, 60, 30, alb, 1.5); linie(x, 60, 150, 250, 40, or, 3); linie(x, 60, 150, 270, 110, cy, 3);
    text(x, "I = U/R", 200, 140, alb, "center", ser); text(x, "U", 280, 166, alb, "right", ser); text(x, "I", 50, 40, alb, "right", ser);
  } else if (tip === "multimetru") {
    cutieR(x, 110, 20, 100, 145, 14, "#f59e0b", null); cutieR(x, 118, 28, 84, 129, 10, "#1f2937", null); cutieR(x, 126, 38, 68, 30, 4, "#c7d9c0", null);
    text(x, "4.52", 190, 60, "#1f2937", "right", "700 18px 'Courier New', monospace"); disc(x, 160, 108, 20, "#374151"); linie(x, 160, 108, 174, 94, "#e5e7eb", 4);
    disc(x, 140, 145, 5, "#111827"); disc(x, 180, 145, 5, "#b91c1c");
  } else if (tip === "kirchhoff") {
    [70, 160, 250].forEach((xx) => linie(x, xx, 40, xx, 140, alb, 2)); linie(x, 70, 40, 250, 40, alb, 2); linie(x, 70, 140, 250, 140, alb, 2);
    disc(x, 160, 40, 5, alb); disc(x, 160, 140, 5, alb); sageata(x, 90, 40, 130, 40, or, 3); sageata(x, 230, 40, 190, 40, or, 3); sageata(x, 160, 60, 160, 100, or, 3);
    text(x, "ΣI = 0", 115, 100, cy, "center", "700 13px Inter, sans-serif"); text(x, "ΣIR = Σℰ", 210, 100, ve, "center", "700 13px Inter, sans-serif");
  } else if (tip === "sunt") {
    linie(x, 30, 90, 80, 90, alb, 2); linie(x, 80, 50, 80, 130, alb, 2); linie(x, 240, 50, 240, 130, alb, 2); linie(x, 240, 90, 290, 90, alb, 2);
    linie(x, 80, 50, 145, 50, alb, 2); linie(x, 175, 50, 240, 50, alb, 2); disc(x, 160, 50, 15, "#13233f"); x.strokeStyle = alb; x.lineWidth = 2; x.beginPath(); x.arc(160, 50, 15, 0, PI2); x.stroke(); text(x, "A", 160, 55, alb, "center", "800 13px Inter, sans-serif");
    linie(x, 80, 130, 125, 130, alb, 2); cutieR(x, 125, 120, 70, 20, 3, null, or); linie(x, 195, 130, 240, 130, alb, 2); text(x, "Rș", 160, 160, or, "center", ser);
  } else if (tip === "precizie") {
    x.fillStyle = "#f4f1e8"; x.beginPath(); x.moveTo(160, 165); x.arc(160, 165, 125, Math.PI * 1.15, Math.PI * 1.85); x.closePath(); x.fill();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.15 + 0.07 * i); linie(x, 160 + 112 * Math.cos(a), 165 + 112 * Math.sin(a), 160 + 124 * Math.cos(a), 165 + 124 * Math.sin(a), "#1b2a44", 2); }
    const a = Math.PI * 1.7; linie(x, 160, 165, 160 + 110 * Math.cos(a), 165 + 110 * Math.sin(a), "#c7362b", 3); text(x, "2,5", 205, 140, "#1b2a44", "center", "800 15px Inter, sans-serif"); text(x, "V", 160, 120, "#1b2a44", "center", "800 16px Inter, sans-serif");
  } else if (tip === "metale") {
    cutieR(x, 30, 60, 260, 60, 30, "rgba(255,255,255,.06)", sl);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) disc(x, 60 + i * 50, 78 + j * 24, 7, "rgba(255,143,128,.6)");
    for (let i = 0; i < 9; i++) disc(x, 48 + i * 28, 90 + (i % 2 ? 10 : -10), 4, "#5aa8ff");
    linie(x, 40, 160, 150, 140, or, 3); text(x, "ρ = ρ₀(1 + αt)", 220, 160, alb, "center", ser);
  } else if (tip === "semicond") {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { sfera(x, 70 + i * 60, 40 + j * 50, 13, "#e8f0ff", "#7b8aa8"); if (i < 3) linie(x, 83 + i * 60, 40 + j * 50, 117 + i * 60, 40 + j * 50, sl, 2); if (j < 2) linie(x, 70 + i * 60, 53 + j * 50, 70 + i * 60, 77 + j * 50, sl, 2); }
    disc(x, 160, 66, 6, "#5aa8ff"); x.strokeStyle = "#ff8f80"; x.lineWidth = 2.5; x.beginPath(); x.arc(160, 90, 6, 0, PI2); x.stroke();
  } else if (tip === "electrolit") {
    cutieR(x, 60, 60, 200, 100, 8, "rgba(90,168,255,.2)", sl); cutieR(x, 80, 40, 14, 110, 2, "#d9473a", null); cutieR(x, 226, 40, 14, 110, 2, "#2f6fd6", null);
    [[130, 90, 1], [170, 120, 1], [150, 130, -1], [190, 85, -1]].forEach(([a, b, s]) => { disc(x, a, b, 9, s > 0 ? "#d9473a" : "#2f6fd6"); text(x, s > 0 ? "+" : "−", a, b + 5, "#fff", "center", "900 12px Inter, sans-serif"); });
  } else if (tip === "gaze") {
    const gl = x.createLinearGradient(60, 0, 260, 0); gl.addColorStop(0, "rgba(196,132,252,.2)"); gl.addColorStop(.5, "rgba(196,132,252,.7)"); gl.addColorStop(1, "rgba(196,132,252,.2)");
    cutieR(x, 50, 65, 220, 50, 25, gl, sl); x.strokeStyle = "#ffd666"; x.lineWidth = 3; x.beginPath(); x.moveTo(170, 125); x.lineTo(150, 150); x.lineTo(168, 150); x.lineTo(146, 178); x.stroke();
  } else if (tip === "vid") {
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.ellipse(160, 90, 90, 70, 0, 0, PI2); x.stroke(); x.strokeStyle = alb; x.lineWidth = 5; x.strokeRect(115, 55, 90, 70);
    linie(x, 160, 40, 160, 140, "#ffb347", 3); for (let i = 0; i < 10; i++) disc(x, 160 + 22 * Math.cos(i), 90 + 22 * Math.sin(i * 1.3), 3, "#5aa8ff");
  } else if (tip === "teorieE") {
    cutieR(x, 30, 60, 260, 60, 12, "rgba(255,255,255,.06)", sl); for (let i = 0; i < 7; i++) { disc(x, 50 + i * 38, 90, 5, "#5aa8ff"); sageata(x, 46 + i * 38, 104, 30 + i * 38, 104, "#5aa8ff", 2); }
    sageata(x, 100, 40, 220, 40, cy, 2.5); text(x, "I = neSυ", 160, 158, alb, "center", ser);
  } else if (tip === "tranzistor") {
    cutieR(x, 60, 60, 90, 60, 4, "rgba(90,168,255,.25)", sl); cutieR(x, 150, 60, 24, 60, 0, "rgba(245,158,11,.5)", null); cutieR(x, 174, 60, 90, 60, 4, "rgba(90,168,255,.25)", sl);
    text(x, "n", 105, 96, alb, "center", "800 16px Inter, sans-serif"); text(x, "p", 162, 96, alb, "center", "800 16px Inter, sans-serif"); text(x, "n", 219, 96, alb, "center", "800 16px Inter, sans-serif");
    text(x, "E", 105, 150, cy, "center", "800 14px Inter, sans-serif"); text(x, "B", 162, 50, or, "center", "800 14px Inter, sans-serif"); text(x, "C", 219, 150, cy, "center", "800 14px Inter, sans-serif");
  } else if (tip === "faraday") {
    cutieR(x, 70, 70, 180, 90, 8, "rgba(90,168,255,.2)", sl); cutieR(x, 90, 50, 14, 90, 2, "#c87533", null);
    x.fillStyle = "#6b7280"; x.strokeStyle = "#c87533"; x.lineWidth = 4; x.beginPath(); x.arc(200, 100, 20, 0, PI2); x.fill(); x.stroke();
    text(x, "m = kIt", 160, 40, alb, "center", ser);
  } else if (tip === "descarcare") {
    linie(x, 50, 150, 280, 150, alb, 1.5); linie(x, 50, 150, 50, 30, alb, 1.5);
    x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.moveTo(50, 150); x.lineTo(110, 110); x.quadraticCurveTo(140, 92, 170, 92); x.lineTo(220, 92); x.quadraticCurveTo(250, 88, 262, 34); x.stroke();
    text(x, "Iₛ", 40, 96, alb, "right", ser);
  } else if (tip === "sistem") {
    cutieR(x, 70, 50, 180, 100, 10, "rgba(126,224,245,.10)", cy);
    for (let i = 0; i < 14; i++) disc(x, 90 + (i * 37) % 150, 66 + (i * 23) % 70, 5, cy);
    for (let j = 0; j < 3; j++) sageata(x, 20, 70 + j * 30, 62, 70 + j * 30, or, 2.5);
    text(x, "p, V, T", 160, 172, alb, "center", ser);
  } else if (tip === "brown") {
    const P = [[60, 130], [96, 80], [130, 112], [150, 50], [196, 92], [224, 60], [262, 120]];
    for (let i = 1; i < P.length; i++) linie(x, P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], cy, 2);
    P.forEach(([a, b]) => disc(x, a, b, 3.5, alb)); linie(x, 60, 130, 262, 120, or, 2, true); disc(x, 262, 120, 9, "#ffd166");
  } else if (tip === "molecule") {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) disc(x, 40 + i * 20, 60 + j * 22, 8, cy);
    for (let i = 0; i < 7; i++) disc(x, 140 + (i % 4) * 18 + (i > 3 ? 9 : 0), 110 - (i > 3 ? 16 : 0), 8, cy);
    [[240, 50], [285, 80], [255, 125], [300, 140]].forEach(([a, b], i) => { disc(x, a, b, 8, cy); sageata(x, a, b, a + [20, -18, 16, -14][i], b + [14, 18, -16, -18][i], or, 2); });
  } else if (tip === "presiune") {
    linie(x, 250, 20, 250, 160, alb, 4); for (let j = 30; j < 160; j += 16) linie(x, 252, j, 266, j - 12, sl, 1.5);
    disc(x, 110, 70, 11, cy); sageata(x, 124, 70, 200, 70, or, 3); disc(x, 110, 120, 11, cy); sageata(x, 200, 120, 124, 120, or, 3);
    text(x, "p = ⅔nĒ", 160, 168, alb, "center", ser);
  } else if (tip === "temperatura") {
    [[90, 0.75], [160, 0.75], [230, 0.75]].forEach(([X, f]) => { cutieR(x, X - 7, 24, 14, 120, 7, "rgba(255,255,255,.08)", sl); disc(x, X, 150, 12, "#ff5a4d"); x.fillStyle = "#ff5a4d"; x.fillRect(X - 3, 146 - f * 110, 6, f * 110); });
    text(x, "°C", 90, 18, alb, "center", "700 13px Inter, sans-serif"); text(x, "K", 160, 18, alb, "center", "700 13px Inter, sans-serif"); text(x, "°F", 230, 18, alb, "center", "700 13px Inter, sans-serif");
  } else if (tip === "viteze") {
    [[60, 1], [100, 0.7], [140, 0.4], [180, 0.36], [220, 0.3]].forEach(([X, f]) => cutieR(x, X, 150 - f * 120, 26, f * 120, 4, X === 60 ? or : cy, null));
    text(x, "√(3RT/M)", 160, 24, alb, "center", ser);
  } else if (tip === "izoprocese") {
    linie(x, 40, 150, 290, 150, alb, 2); linie(x, 40, 150, 40, 20, alb, 2);
    x.save(); x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); for (let u = 60; u <= 280; u += 4) { const y = 150 - 5200 / (u - 20); u === 60 ? x.moveTo(u, y) : x.lineTo(u, y); } x.stroke(); x.restore();
    linie(x, 50, 70, 280, 70, cy, 3); linie(x, 170, 148, 170, 30, ve, 3);
    text(x, "V", 284, 168, alb, "center", ser); text(x, "p", 28, 30, alb, "center", ser);
  } else if (tip === "grafice") {
    [[30, "p", "V"], [120, "V", "T"], [210, "p", "T"]].forEach(([X, a, b], i) => { linie(x, X, 140, X + 80, 140, alb, 1.5); linie(x, X, 140, X, 50, alb, 1.5);
      linie(x, X, 140, X + 75, 60, [or, cy, ve][i], 2.5); text(x, a, X + 4, 44, alb, "left", ser); text(x, b, X + 82, 160, alb, "right", ser); });
  } else if (tip === "energie") {
    cutieR(x, 60, 40, 150, 110, 8, "rgba(126,224,245,.10)", cy);
    [[80, 60], [120, 90], [170, 70], [100, 130], [150, 120], [190, 135], [75, 100]].forEach(([a, b], i) => { disc(x, a, b, 6, cy); sageata(x, a, b, a + [16, -14, 12, -10, 14, -12, 10][i], b + [10, -12, 14, -14, -10, -8, 12][i], or, 2); });
    text(x, "U = ³⁄₂νRT", 260, 100, alb, "center", ser);
  } else if (tip === "lucru") {
    linie(x, 40, 150, 290, 150, alb, 2); linie(x, 40, 150, 40, 20, alb, 2);
    x.fillStyle = "rgba(255,176,102,.35)"; x.fillRect(90, 60, 160, 90); linie(x, 90, 60, 250, 60, or, 3);
    text(x, "L = pΔV", 170, 115, alb, "center", ser); text(x, "V", 284, 168, alb, "center", ser); text(x, "p", 28, 30, alb, "center", ser);
  } else if (tip === "caldura") {
    cutieR(x, 110, 50, 100, 90, 6, "rgba(90,168,255,.25)", cy); cutieR(x, 100, 140, 120, 16, 4, "#ff6b4a", null);
    for (let i = 0; i < 3; i++) sageata(x, 130 + i * 30, 158, 130 + i * 30, 128, or, 2.5);
    text(x, "Q = mcΔT", 160, 34, alb, "center", ser);
  } else if (tip === "principiu") {
    text(x, "Q = ΔU + L", 160, 40, alb, "center", ser);
    cutieR(x, 70, 150 - 100, 50, 100, 4, "#ff8f80", null); cutieR(x, 140, 150 - 60, 50, 60, 4, cy, null); cutieR(x, 210, 150 - 40, 50, 40, 4, or, null); linie(x, 60, 150, 270, 150, alb, 2);
  } else if (tip === "calorimetru") {
    cutieR(x, 90, 40, 140, 120, 8, "rgba(255,255,255,.06)", sl); cutieR(x, 110, 60, 100, 90, 4, "rgba(90,168,255,.3)", cy);
    linie(x, 190, 20, 190, 130, alb, 3); disc(x, 190, 134, 7, "#ff5a4d"); linie(x, 140, 20, 140, 140, alb, 2);
    text(x, "Q₁ + Q₂ = 0", 160, 176, alb, "center", ser);
  } else if (tip === "motor") {
    cutieR(x, 110, 30, 100, 110, 4, "rgba(255,140,60,.35)", alb); cutieR(x, 112, 104, 96, 22, 3, "#8ea3c4", null); linie(x, 160, 120, 182, 160, alb, 4);
    disc(x, 160, 30, 6, "#ffd166"); text(x, "η = L/Q₁", 255, 90, alb, "center", ser);
  } else if (tip === "carnot") {
    linie(x, 40, 160, 290, 160, alb, 2); linie(x, 40, 160, 40, 20, alb, 2);
    x.save(); x.fillStyle = "rgba(255,176,102,.3)"; x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.moveTo(80, 35); x.quadraticCurveTo(110, 80, 160, 88); x.quadraticCurveTo(200, 130, 270, 140); x.quadraticCurveTo(170, 138, 130, 120); x.quadraticCurveTo(90, 110, 80, 35); x.fill(); x.stroke(); x.restore();
    text(x, "1 − T₂/T₁", 210, 50, alb, "center", ser);
  } else if (tip === "mediu") {
    disc(x, 160, 210, 120, "rgba(95,227,154,.25)"); for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(200,200,200,.6)"; x.lineWidth = 6; x.beginPath(); x.arc(90 + i * 60, 60 - i * 8, 18 + i * 4, 0, PI2); x.stroke(); }
    text(x, "CO₂", 250, 60, alb, "center", ser);
  } else if (tip === "poisson") {
    linie(x, 40, 150, 290, 150, alb, 2); linie(x, 40, 150, 40, 20, alb, 2);
    x.save(); x.lineWidth = 3; x.strokeStyle = cy; x.beginPath(); for (let u = 70; u <= 285; u += 3) { const y = 150 - 4000 / (u - 30); u === 70 ? x.moveTo(u, y) : x.lineTo(u, y); } x.stroke();
    x.strokeStyle = or; x.beginPath(); for (let u = 70; u <= 285; u += 3) { const y = 150 - 100 * Math.pow(40 / (u - 30), 1.67); u === 70 ? x.moveTo(u, y) : x.lineTo(u, y); } x.stroke(); x.restore();
    text(x, "pVᵞ", 230, 60, alb, "center", ser);
  } else if (tip === "frigider") {
    cutieR(x, 110, 20, 100, 140, 8, "rgba(255,255,255,.06)", alb); linie(x, 110, 70, 210, 70, alb, 2); disc(x, 196, 48, 4, alb); disc(x, 196, 100, 4, alb);
    for (let i = 0; i < 3; i++) sageata(x, 230, 60 + i * 30, 280, 60 + i * 30, or, 2.5);
    text(x, "ε = Q₂/L′", 160, 176, alb, "center", ser);
  } else if (tip === "principiu2") {
    cutieR(x, 30, 50, 80, 80, 8, "#ff6b4a", null); cutieR(x, 210, 50, 80, 80, 8, "#1d5fd0", null); sageata(x, 116, 90, 204, 90, or, 4);
    text(x, "cald", 70, 150, alb, "center", "700 13px Inter, sans-serif"); text(x, "rece", 250, 150, alb, "center", "700 13px Inter, sans-serif");
  } else if (tip === "lichid") {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) disc(x, 40 + i * 18, 60 + j * 18, 7, cy);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) disc(x, 140 + i * 18 + ((i * 7 + j * 3) % 5 - 2) * 2, 60 + j * 18 + ((i * 3 + j * 5) % 5 - 2) * 2, 7, ve);
    [[250, 50], [290, 80], [262, 120], [300, 140], [240, 150]].forEach(([a, b]) => disc(x, a, b, 7, or));
  } else if (tip === "superficial") {
    x.fillStyle = "rgba(126,224,245,.18)"; x.fillRect(20, 90, 280, 80); linie(x, 20, 90, 300, 90, cy, 2);
    disc(x, 160, 90, 8, alb); sageata(x, 160, 90, 160, 150, or, 4); disc(x, 80, 140, 8, alb);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; sageata(x, 80, 140, 80 + 30 * Math.cos(a), 140 + 30 * Math.sin(a), cy, 2); }
    linie(x, 236, 40, 236, 170, alb, 2); linie(x, 252, 40, 252, 170, alb, 2); x.fillStyle = "rgba(126,224,245,.35)"; x.fillRect(237, 56, 14, 34);
  } else if (tip === "cristal") {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) { const px = 90 + i * 50 + k * 30, py = 140 - j * 45 - k * 22; disc(x, px, py, (i + j + k) % 2 ? 6 : 11, (i + j + k) % 2 ? or : ve); }
  } else if (tip === "hooke") {
    cutieR(x, 60, 16, 100, 10, 3, "#8ea3c4", null); linie(x, 110, 26, 110, 120, alb, 3); cutieR(x, 92, 120, 36, 30, 4, "#8ea3c4", null); sageata(x, 110, 152, 110, 172, or, 3);
    linie(x, 200, 160, 300, 160, sl, 1.5); linie(x, 200, 160, 200, 40, sl, 1.5); linie(x, 200, 160, 250, 70, cy, 3); x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.moveTo(250, 70); x.quadraticCurveTo(275, 50, 295, 60); x.stroke();
    text(x, "σ = Eε", 250, 30, alb, "center", ser);
  } else if (tip === "dilatare") {
    cutieR(x, 30, 70, 14, 60, 2, "#8ea3c4", null); cutieR(x, 44, 88, 200, 24, 4, "rgba(142,163,196,.5)", null); cutieR(x, 44, 88, 240, 24, 4, "rgba(255,154,77,.75)", null);
    sageata(x, 244, 130, 284, 130, or, 3); text(x, "Δl = l₀αΔT", 160, 60, alb, "center", ser);
  } else if (tip === "vapori") {
    x.fillStyle = "rgba(126,224,245,.25)"; x.fillRect(110, 110, 100, 50); x.strokeStyle = alb; x.lineWidth = 2; x.strokeRect(110, 30, 100, 130);
    [[130, 60], [170, 50], [190, 85], [145, 92], [160, 70]].forEach(([a, b]) => disc(x, a, b, 5, cy));
    sageata(x, 140, 108, 140, 84, or, 2); sageata(x, 180, 80, 180, 104, ve, 2); text(x, "φ", 260, 100, alb, "center", ser);
  } else if (tip === "topire") {
    linie(x, 40, 160, 290, 160, sl, 1.5); linie(x, 40, 160, 40, 20, sl, 1.5);
    x.strokeStyle = cy; x.lineWidth = 3; x.beginPath(); x.moveTo(50, 150); x.lineTo(90, 120); x.lineTo(150, 120); x.lineTo(200, 60); x.lineTo(280, 60); x.stroke();
    text(x, "0 °C", 120, 140, alb, "center", "700 12px Inter, sans-serif"); text(x, "100 °C", 240, 50, alb, "center", "700 12px Inter, sans-serif");
  } else if (tip === "rezumat") {
    [[40, 40, cy], [120, 54, or], [200, 40, ve]].forEach(([px, py, col]) => { x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(px, py, 76, 92, 10); else x.rect(px, py, 76, 92); x.fill(); x.stroke(); linie(x, px + 12, py + 30, px + 62, py + 30, col, 3); linie(x, px + 12, py + 48, px + 54, py + 48, sl, 2); linie(x, px + 12, py + 62, px + 58, py + 62, sl, 2); });
  } else if (tip === "evaluare") {
    for (let i = 0; i < 4; i++) { const y = 42 + i * 30; x.strokeStyle = i < 3 ? ve : sl; x.lineWidth = 2; x.strokeRect(70, y - 10, 18, 18); if (i < 3) { linie(x, 73, y, 78, y + 5, ve, 3); linie(x, 78, y + 5, 86, y - 6, ve, 3); } linie(x, 100, y, 200, y, sl, 2); }
    text(x, "25 p", 262, 100, or, "center", "900 24px Inter, sans-serif");
  } else {   // lucrare de laborator: microampermetrul
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.arc(160, 140, 100, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.15 + 0.07 * i); linie(x, 160 + 92 * Math.cos(a), 140 + 92 * Math.sin(a), 160 + 100 * Math.cos(a), 140 + 100 * Math.sin(a), alb, 1.5); }
    const a = Math.PI * 1.62; linie(x, 160, 140, 160 + 88 * Math.cos(a), 140 + 88 * Math.sin(a), or, 3); disc(x, 160, 140, 7, alb);
    text(x, "μA", 160, 120, alb, "center", "800 16px Inter, sans-serif");
  }
  return null;
};

/* ===================== Capitolul II: bazele termodinamicii ===================== */
const CAPA = 4200;   /* căldura specifică a apei, J/(kg·K) */
/* axe pentru graficele p(V) de pe pânză */
function axe2(x, C, X0, Y0, W, H, ex, ey) {
  linie(x, X0, Y0, X0 + W + 10, Y0, C.ink, 1.5); linie(x, X0, Y0, X0, Y0 - H - 10, C.ink, 1.5);
  text(x, ex, X0 + W + 8, Y0 + 18, C.ink, "right", "700 12px Inter, sans-serif"); text(x, ey, X0 + 6, Y0 - H - 12, C.ink, "left", "700 12px Inter, sans-serif");
}
function bara2(x, X, Y, w, h, col, et, C) { if (h > 0.5) cutieR(x, X, Y - h, w, h, 3, col, null); text(x, et, X + w / 2, Y + 16, C.ink, "center", "700 12px Inter, sans-serif"); }
/* molecule care se mișcă într-o cutie; viteza crește cu √T */
function roi2(n, X, Y, W, H) { return Array.from({ length: n }, () => ({ x: X + rnd1(6, W - 6), y: Y + rnd1(6, H - 6), a: rnd1(0, PI2) })); }
function misca2(x, mol, X, Y, W, H, v, dt, col) {
  mol.forEach((m) => { m.x += Math.cos(m.a) * v * dt; m.y += Math.sin(m.a) * v * dt;
    if (m.x < X + 5) { m.x = X + 5; m.a = Math.PI - m.a; } if (m.x > X + W - 5) { m.x = X + W - 5; m.a = Math.PI - m.a; }
    if (m.y < Y + 5) { m.y = Y + 5; m.a = -m.a; } if (m.y > Y + H - 5) { m.y = Y + H - 5; m.a = -m.a; }
    disc(x, m.x, m.y, 4, col); });
}

/* ---------- 2.1 Energia internă a gazului ideal ---------- */
S.energieGaz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: energia internă a gazului ideal monoatomic");
  indemn(box, "Schimbă cantitatea de gaz și temperatura. Energia internă a gazului ideal monoatomic depinde doar de ν și T, nu și de volum: mută și volumul ca să verifici.");
  const P = panza(box, 640, 250, "Un vas cu molecule de gaz care se mișcă mai repede la temperatură mai înaltă; alături, energia internă");
  const r = afisaj(box, [["u", "Energia internă U"], ["e", "Energia cinetică medie a unei molecule"], ["n", "Numărul de molecule N"]]);
  const ctl = controale(box, `${rng("n", "ν, mol", 0.5, 5, 0.5, 2)}${rng("t", "T, K", 100, 800, 10, 300)}${rng("v", "V, L", 10, 50, 1, 30)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  const mol = roi2(40, 30, 40, 320, 180);
  return bucla(P.c, (dt) => {
    const n = g("n"), T = g("t"), V = g("v"), x = P.x, U = 1.5 * n * RG1 * T;
    ["n", "t", "v"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(g(k), k === "n" ? 1 : 0)));
    x.clearRect(0, 0, 640, 250);
    const W = 120 + V * 5;
    cutieR(x, 30, 40, W, 180, 6, T > 500 ? "rgba(255,154,77,.18)" : T < 200 ? "rgba(90,168,255,.18)" : "rgba(190,210,255,.10)", C.ink);
    misca2(x, mol.slice(0, Math.round(8 * n)), 30, 40, W, 180, 25 * Math.sqrt(T / 100), dt, C.sky);
    const bx = 470, by = 220, Hm = 170, h = Math.min(1, U / 50000) * Hm;
    linie(x, bx - 10, by, bx + 90, by, C.ink, 1.5); cutieR(x, bx, by - h, 70, h, 4, C.acc, null);
    text(x, "U", bx + 35, by + 20, C.ink, "center", "italic 700 16px 'Times New Roman', serif");
    text(x, fmt(U / 1000, 2) + " kJ", bx + 35, by - h - 8, C.ink, "center", "700 13px Inter, sans-serif");
    r.u.textContent = fmt(U, 0) + " J"; r.e.textContent = sci(1.5 * 1.38e-23 * T, 2) + " J"; r.n.textContent = sci(n * 6.02e23, 2);
  });
};

/* ---------- 2.2 Lucrul gazului ca arie sub grafic ---------- */
const PROC2 = { p: "presiune constantă", T: "izotermă", l: "presiunea scade liniar" };
S.lucruGaz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lucrul gazului este aria de sub graficul p(V)");
  indemn(box, "Alege transformarea și volumele inițial și final. Aria colorată este lucrul gazului: la destindere este pozitiv, la comprimare negativ.");
  const P = panza(box, 640, 270, "Graficul presiunii în funcție de volum, cu aria de sub grafic colorată");
  const r = afisaj(box, [["l", "Lucrul gazului L"], ["s", "Semnul lucrului"]]);
  const ctl = controale(box, `<label>Transformarea <select data-k="pr">${Object.entries(PROC2).map(([k, v]) => `<option value="${k}">${TR(v)}</option>`).join("")}</select></label>${rng("a", "V₁, L", 2, 10, 0.5, 3)}${rng("b", "V₂, L", 2, 10, 0.5, 8)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const pres = (pr, V) => pr === "p" ? 200 : pr === "T" ? 600 / V : Math.max(20, 260 - 22 * V);   /* kPa, V în L */
  return bucla(P.c, () => {
    const pr = g("pr").value, V1 = +g("a").value, V2 = +g("b").value, x = P.x;
    ctl.querySelector('[data-v="a"]').textContent = fmt(V1, 1); ctl.querySelector('[data-v="b"]').textContent = fmt(V2, 1);
    x.clearRect(0, 0, 640, 270);
    const X0 = 70, Y0 = 235, W = 520, H = 200, X = (V) => X0 + V / 11 * W, Y = (p) => Y0 - Math.min(1.05, p / 280) * H;
    axe2(x, C, X0, Y0, W, H, TR("V, L"), TR("p, kPa"));
    const a = Math.min(V1, V2), b = Math.max(V1, V2);
    x.save(); x.fillStyle = V2 >= V1 ? "rgba(255,154,77,.35)" : "rgba(90,168,255,.35)"; x.beginPath(); x.moveTo(X(a), Y0);
    for (let V = a; V <= b + 1e-9; V += 0.05) x.lineTo(X(V), Y(pres(pr, V))); x.lineTo(X(b), Y0); x.closePath(); x.fill(); x.restore();
    x.save(); x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); for (let V = 1; V <= 10.5; V += 0.05) { const yy = Y(pres(pr, V)); V === 1 ? x.moveTo(X(V), yy) : x.lineTo(X(V), yy); } x.stroke(); x.restore();
    x.save(); x.strokeStyle = C.acc; x.lineWidth = 3; x.beginPath(); for (let V = a; V <= b + 1e-9; V += 0.05) { const yy = Y(pres(pr, V)); V === a ? x.moveTo(X(V), yy) : x.lineTo(X(V), yy); } x.stroke(); x.restore();
    disc(x, X(V1), Y(pres(pr, V1)), 6, C.ink); disc(x, X(V2), Y(pres(pr, V2)), 6, C.acc);
    text(x, "1", X(V1) - 8, Y(pres(pr, V1)) - 10, C.ink, "center", "700 13px Inter, sans-serif"); text(x, "2", X(V2) + 8, Y(pres(pr, V2)) - 10, C.acc, "center", "700 13px Inter, sans-serif");
    let L = 0; for (let V = a; V < b - 1e-9; V += 0.001) L += pres(pr, V + 0.0005) * 0.001;   /* kPa·L = J */
    if (V2 < V1) L = -L;
    r.l.textContent = fmt(L, 0) + " J"; r.s.textContent = Math.abs(L) < 0.5 ? TR("L = 0: volumul nu se schimbă") : L > 0 ? TR("L > 0: gazul se destinde") : TR("L < 0: gazul este comprimat");
  });
};

/* ---------- 2.3 Încălzirea unui lichid ---------- */
const LICH2 = [["apă", 4200], ["ulei de floarea-soarelui", 1700], ["alcool", 2400]];
S.incalzire = (el) => {
  const C = culori(), box = cutie(el, "Simulare: cantitatea de căldură la încălzirea unui lichid");
  indemn(box, "Alege lichidul și masa, apoi pornește încălzitorul de 500 W. Compară cât de repede se încălzesc lichide diferite cu aceeași masă.");
  const P = panza(box, 640, 260, "Un pahar cu lichid pe un încălzitor electric și graficul temperaturii în funcție de timp");
  const r = afisaj(box, [["q", "Căldura primită Q"], ["t", "Temperatura t"], ["d", "Δt = Q/(mc)"]]);
  const ctl = controale(box, `<label>Lichidul <select data-k="l">${LICH2.map(([n, c], i) => `<option value="${i}">${TR(n)} (c = ${c} J/(kg·K))</option>`).join("")}</select></label>${rng("m", "m, kg", 0.2, 1, 0.1, 0.5)}<button class="btn warm" data-k="p">Pornește</button><button class="btn" data-k="z">Începe din nou</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let tau = 0, merge = false, urma = [];
  const zero = () => { tau = 0; merge = false; urma = []; g("p").textContent = TR("Pornește"); };
  g("p").onclick = () => { merge = !merge; g("p").textContent = TR(merge ? "Oprește" : "Pornește"); };
  g("z").onclick = zero; g("l").onchange = zero; g("m").oninput = zero;
  return bucla(P.c, (dt) => {
    const c = LICH2[+g("l").value][1], m = +g("m").value, x = P.x;
    ctl.querySelector('[data-v="m"]').textContent = fmt(m, 1);
    const t0 = 20, tm = 100;
    let T = t0 + 500 * tau / (m * c);
    if (merge && T < tm) { tau += dt * 20; T = t0 + 500 * tau / (m * c); if (urma.length === 0 || tau - urma[urma.length - 1][0] > 2) urma.push([tau, T]); }
    if (T >= tm) { merge = false; g("p").textContent = TR("Pornește"); }
    x.clearRect(0, 0, 640, 260);
    vas1(x, C, 50, 60, 140, 150, 40 + m * 100, c === 4200 ? "rgba(90,168,255,.35)" : c === 1700 ? "rgba(255,209,102,.40)" : "rgba(190,210,255,.25)");
    cutieR(x, 40, 212, 160, 22, 5, merge ? "#ff6b4a" : "#3b4b66", null); text(x, "500 W", 120, 228, C.ink, "center", "700 12px Inter, sans-serif");
    ecran1(x, 74, 20, fmt(T, 1) + " °C", 96);
    const X0 = 280, Y0 = 220, W = 320, H = 180, Tm = 600, X = (s) => X0 + s / Tm * W, Y = (t) => Y0 - (t - t0) / (tm - t0) * H;
    axe2(x, C, X0, Y0, W, H, TR("τ, s"), "t, °C");
    x.save(); x.strokeStyle = C.acc; x.lineWidth = 3; x.beginPath(); x.moveTo(X(0), Y(t0)); urma.forEach(([s, t]) => x.lineTo(X(Math.min(s, Tm)), Y(t))); x.stroke(); x.restore();
    text(x, "100", X0 - 6, Y0 - H + 4, C.muted, "right", "600 11px Inter, sans-serif"); text(x, "20", X0 - 6, Y0 + 4, C.muted, "right", "600 11px Inter, sans-serif");
    r.q.textContent = fmt(500 * tau / 1000, 1) + " kJ"; r.t.textContent = fmt(T, 1) + " °C"; r.d.textContent = fmt(T - t0, 1) + " K";
  });
};

/* ---------- 2.4 Principiul întâi în transformările simple ---------- */
const PROC4 = { V: "izocoră", T: "izotermă", p: "izobară", a: "adiabatică" };
S.principiu1 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: principiul întâi al termodinamicii");
  indemn(box, "Un mol de gaz ideal monoatomic primește căldura Q. Alege transformarea și urmărește cum se împarte căldura între variația energiei interne și lucru. În transformarea adiabatică Q = 0, iar gazul efectuează lucrul L pe seama energiei interne.");
  const P = panza(box, 640, 250, "Un cilindru cu gaz și piston și trei bare: căldura primită, variația energiei interne și lucrul gazului");
  const r = afisaj(box, [["q", "Q"], ["u", "ΔU"], ["l", "L"], ["t", "ΔT"]]);
  const ctl = controale(box, `<label>Transformarea <select data-k="pr">${Object.entries(PROC4).map(([k, v]) => `<option value="${k}">${TR(v)}</option>`).join("")}</select></label>${rng("q", "Q sau L, J", 0, 2000, 50, 1000)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const pr = g("pr").value, v = +g("q").value, x = P.x;
    ctl.querySelector('[data-v="q"]').textContent = fmt(v, 0);
    let Q, U, L;
    if (pr === "V") { Q = v; U = v; L = 0; } else if (pr === "T") { Q = v; U = 0; L = v; } else if (pr === "p") { Q = v; U = 0.6 * v; L = 0.4 * v; } else { Q = 0; L = v; U = -v; }
    const dT = U / (1.5 * RG1);
    x.clearRect(0, 0, 640, 250);
    const X0 = 40, Y0 = 50, H = 120, Lg = 140 + (pr === "V" ? 0 : L / 2000 * 120);
    const cul = dT > 5 ? "rgba(255,154,77,.28)" : dT < -5 ? "rgba(90,168,255,.28)" : "rgba(190,210,255,.14)";
    cutieR(x, X0, Y0, Lg, H, 4, cul, null); linie(x, X0, Y0, X0 + 290, Y0, C.ink, 3); linie(x, X0, Y0 + H, X0 + 290, Y0 + H, C.ink, 3); linie(x, X0, Y0, X0, Y0 + H, C.ink, 3);
    cutieR(x, X0 + Lg, Y0 + 2, 12, H - 4, 3, pr === "V" ? "#ff8f80" : "#8ea3c4", null);
    if (pr === "a") text(x, TR("perete termoizolant"), X0 + 140, Y0 + H + 26, C.sky, "center", "700 12px Inter, sans-serif");
    else if (Q > 0) { sageata(x, X0 + 70, Y0 + H + 50, X0 + 70, Y0 + H + 6, "#ff8f80", 4); text(x, "Q", X0 + 84, Y0 + H + 40, "#ff8f80", "left", "italic 700 17px 'Times New Roman', serif"); }
    const bx = 400, by = 200, k = 0.075;
    linie(x, bx - 10, by, bx + 220, by, C.ink, 1.5);
    const bar = (i, val, col, et) => { const h = Math.abs(val) * k; cutieR(x, bx + i * 72, val >= 0 ? by - h : by, 50, h, 3, col, null); text(x, et, bx + i * 72 + 25, by + (val >= 0 ? 18 : -h - 6 + 0), C.ink, "center", "italic 700 15px 'Times New Roman', serif"); };
    bar(0, Q, "#ff8f80", "Q"); bar(1, U, C.band, "ΔU"); bar(2, L, C.acc, "L");
    r.q.textContent = fmt(Q, 0) + " J"; r.u.textContent = fmt(U, 0) + " J"; r.l.textContent = fmt(L, 0) + " J"; r.t.textContent = fmt(dT, 1) + " K";
  });
};

/* ---------- 2.5 Calorimetrul: temperatura amestecului ---------- */
const CORP5 = [["apă", 4200], ["aluminiu", 920], ["fier", 460], ["cupru", 380]];
S.calorimetru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: temperatura amestecului în calorimetru");
  indemn(box, "Calorimetrul conține apă. Alege al doilea corp, masa și temperatura lui, apoi introdu-l. Capacitatea calorică a calorimetrului se neglijează.");
  const P = panza(box, 640, 240, "Un calorimetru cu apă, un termometru și graficul temperaturilor celor două corpuri până la echilibru");
  const r = afisaj(box, [["th", "Temperatura amestecului θ"], ["qp", "Căldura primită"], ["qc", "Căldura cedată"]]);
  const ctl = controale(box, `${rng("m1", "apa: m₁, kg", 0.1, 1, 0.1, 0.4)}${rng("t1", "t₁, °C", 0, 40, 1, 20)}<label>Corpul 2 <select data-k="c">${CORP5.map(([n, c], i) => `<option value="${i}">${TR(n)} (${c} J/(kg·K))</option>`).join("")}</select></label>${rng("m2", "m₂, kg", 0.1, 1, 0.1, 0.2)}${rng("t2", "t₂, °C", 40, 100, 1, 80)}<button class="btn warm" data-k="go">Introdu corpul 2</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let tau = -1;
  g("go").onclick = () => { tau = 0; };
  ["m1", "t1", "m2", "t2"].forEach((k) => (g(k).oninput = () => { tau = -1; })); g("c").onchange = () => { tau = -1; };
  return bucla(P.c, (dt) => {
    const m1 = +g("m1").value, t1 = +g("t1").value, m2 = +g("m2").value, t2 = +g("t2").value, c2 = CORP5[+g("c").value][1], x = P.x;
    ["m1", "m2"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(+g(k).value, 1))); ["t1", "t2"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const th = (m1 * CAPA * t1 + m2 * c2 * t2) / (m1 * CAPA + m2 * c2);
    if (tau >= 0 && tau < 6) tau += dt;
    const f = tau < 0 ? 0 : 1 - Math.exp(-tau * 1.2), ta = t1 + (th - t1) * f, tb = t2 + (th - t2) * f;
    x.clearRect(0, 0, 640, 240);
    cutieR(x, 30, 50, 190, 170, 8, "rgba(190,210,255,.08)", C.line); vas1(x, C, 55, 60, 140, 150, 40 + m1 * 90);
    if (tau >= 0) cutieR(x, 100, 205 - 30 - m2 * 20, 50, 30 + m2 * 20, 5, c2 === 4200 ? "rgba(255,143,128,.55)" : "#c87533", null);
    ecran1(x, 82, 14, fmt(ta, 1) + " °C", 96);
    const X0 = 290, Y0 = 210, W = 310, H = 170, Y = (t) => Y0 - t / 100 * H, X = (s) => X0 + s / 6 * W;
    axe2(x, C, X0, Y0, W, H, TR("τ, s"), "t, °C");
    const cur = (t0, col) => { x.save(); x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); const tf = Math.max(0, tau); for (let s = 0; s <= tf + 1e-9; s += 0.05) { const v = t0 + (th - t0) * (1 - Math.exp(-s * 1.2)); s === 0 ? x.moveTo(X(s), Y(v)) : x.lineTo(X(s), Y(v)); } x.stroke(); x.restore(); };
    if (tau >= 0) { cur(t1, C.band); cur(t2, "#ff8f80"); linie(x, X0, Y(th), X0 + W, Y(th), C.muted, 1, true); text(x, "θ", X0 + W + 4, Y(th) + 5, C.ink, "left", "italic 700 15px 'Times New Roman', serif"); }
    r.th.textContent = tau < 0 ? "—" : fmt(th, 1) + " °C"; r.qp.textContent = tau < 0 ? "—" : fmt(m1 * CAPA * (th - t1) / 1000, 2) + " kJ"; r.qc.textContent = tau < 0 ? "—" : fmt(m2 * c2 * (t2 - th) / 1000, 2) + " kJ";
  });
};

/* ---------- 2.6 Motorul în patru timpi ---------- */
const TIMPI6 = ["1. admisia", "2. compresia", "3. arderea și destinderea", "4. evacuarea"];
S.motorOtto = (el) => {
  const C = culori(), box = cutie(el, "Simulare: motorul cu ardere internă în patru timpi");
  indemn(box, "Urmărește pistonul, supapele și bujia. Lucrul util se efectuează numai în timpul al treilea. Încetinește motorul ca să vezi fiecare timp.");
  const P = panza(box, 640, 290, "Cilindrul motorului cu piston, bielă, arbore cotit, două supape și bujie");
  const r = afisaj(box, [["t", "Timpul"], ["v", "Supapele"]]);
  const ctl = controale(box, `${rng("s", "viteza", 0.1, 1.5, 0.1, 0.4)}<button class="btn" data-k="p">Pauză</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let fi = 0, pauza = false; g("p").onclick = () => { pauza = !pauza; g("p").textContent = TR(pauza ? "Continuă" : "Pauză"); };
  return bucla(P.c, (dt) => {
    if (!pauza) fi = (fi + dt * +g("s").value * Math.PI) % (4 * Math.PI);
    ctl.querySelector('[data-v="s"]').textContent = fmt(+g("s").value, 1);
    const x = P.x, k = Math.floor(fi / Math.PI), Rk = 34, Lb = 100, cx = 200, cy = 230;
    const yPist = cy - Rk * Math.cos(fi) - Math.sqrt(Lb * Lb - (Rk * Math.sin(fi)) ** 2);   /* fi = 0: pistonul sus */
    const crx = cx + Rk * Math.sin(fi), cry = cy - Rk * Math.cos(fi);
    x.clearRect(0, 0, 640, 290);
    const top = 30, gaz = k === 0 ? "rgba(90,168,255,.30)" : k === 1 ? "rgba(90,168,255,.45)" : k === 2 ? `rgba(255,140,60,${0.75 - 0.5 * (fi / Math.PI - 2)})` : "rgba(140,140,140,.45)";
    cutieR(x, cx - 60, top + 12, 120, yPist - top - 12, 2, gaz, null);
    linie(x, cx - 62, top + 10, cx - 62, 175, C.ink, 4); linie(x, cx + 62, top + 10, cx + 62, 175, C.ink, 4); linie(x, cx - 62, top + 10, cx + 62, top + 10, C.ink, 4);
    const des = (st) => (st ? 10 : 0);
    const adm = k === 0, ev = k === 3;
    linie(x, cx - 30, top - 14, cx - 30, top + 6 + des(adm), C.ink, 3); linie(x, cx - 44, top + 8 + des(adm), cx - 16, top + 8 + des(adm), C.ink, 4);
    linie(x, cx + 30, top - 14, cx + 30, top + 6 + des(ev), C.ink, 3); linie(x, cx + 16, top + 8 + des(ev), cx + 44, top + 8 + des(ev), C.ink, 4);
    text(x, TR("admisie"), cx - 70, top - 4, C.muted, "right", "600 11px Inter, sans-serif"); text(x, TR("evacuare"), cx + 70, top - 4, C.muted, "left", "600 11px Inter, sans-serif");
    linie(x, cx, top - 16, cx, top + 10, "#ffd166", 3); if (k === 2 && fi - 2 * Math.PI < 0.35) { disc(x, cx, top + 16, 9, "#ffd166"); text(x, TR("scânteie"), cx + 12, top + 30, "#ffd166", "left", "700 11px Inter, sans-serif"); }
    cutieR(x, cx - 58, yPist, 116, 26, 4, "#8ea3c4", null);
    linie(x, cx, yPist + 14, crx, cry, C.ink, 5); x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, Rk, 0, PI2); x.stroke(); disc(x, cx, cy, 6, C.ink); linie(x, cx, cy, crx, cry, C.acc, 6); disc(x, crx, cry, 5, C.acc);
    if (adm) for (let i = 0; i < 4; i++) sageata(x, cx - 90 + i * 6, top - 30 + i * 10, cx - 34, top + 2, "rgba(90,168,255,.8)", 2);
    if (ev) for (let i = 0; i < 3; i++) sageata(x, cx + 34, top + 2, cx + 90 + i * 6, top - 30 + i * 10, "rgba(200,200,200,.8)", 2);
    TIMPI6.forEach((t, i) => { cutieR(x, 380, 40 + i * 50, 230, 38, 8, i === k ? (i === 2 ? "#ff8a4c" : "#2d4a7a") : "rgba(255,255,255,.05)", C.line); text(x, TR(t), 395, 64 + i * 50, C.ink, "left", "700 13px Inter, sans-serif"); });
    r.t.textContent = TR(TIMPI6[k]); r.v.textContent = TR(adm ? "admisia deschisă" : ev ? "evacuarea deschisă" : "ambele închise");
  });
};

/* ---------- 2.7 Randamentul motorului Carnot ---------- */
S.carnot = (el) => {
  const C = culori(), box = cutie(el, "Simulare: randamentul motorului ideal Carnot");
  indemn(box, "Schimbă temperaturile încălzitorului și răcitorului și căldura primită într-un ciclu. Barele arată ce parte din căldură devine lucru și ce parte se cedează răcitorului.");
  const P = panza(box, 640, 240, "Schema motorului ideal: încălzitorul, corpul de lucru și răcitorul, cu săgeți a căror grosime arată căldurile și lucrul");
  const r = afisaj(box, [["e", "Randamentul η"], ["l", "Lucrul L"], ["q", "Căldura cedată Q₂"]]);
  const ctl = controale(box, `${rng("a", "T₁, K", 400, 1200, 10, 600)}${rng("b", "T₂, K", 250, 400, 5, 300)}${rng("q", "Q₁, kJ", 1, 10, 0.5, 5)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  return bucla(P.c, () => {
    const T1 = g("a"), T2 = g("b"), Q1 = g("q"), e = 1 - T2 / T1, L = e * Q1, Q2 = Q1 - L, x = P.x;
    ctl.querySelector('[data-v="a"]').textContent = g("a"); ctl.querySelector('[data-v="b"]').textContent = g("b"); ctl.querySelector('[data-v="q"]').textContent = fmt(Q1, 1);
    x.clearRect(0, 0, 640, 240);
    cutieR(x, 40, 14, 300, 40, 8, "#c0392b", null); text(x, TR("încălzitor") + ", T₁ = " + T1 + " K", 190, 40, "#fff", "center", "700 13px Inter, sans-serif");
    cutieR(x, 90, 100, 200, 44, 22, "rgba(90,168,255,.35)", C.ink); text(x, TR("corp de lucru"), 190, 127, C.ink, "center", "700 13px Inter, sans-serif");
    cutieR(x, 40, 190, 300, 40, 8, "#1d5fd0", null); text(x, TR("răcitor") + ", T₂ = " + T2 + " K", 190, 216, "#fff", "center", "700 13px Inter, sans-serif");
    const w = (q) => 2 + q * 1.6;
    sageata(x, 190, 56, 190, 98, "#ff8f80", w(Q1)); sageata(x, 190, 146, 190, 188, C.band, w(Q2)); sageata(x, 292, 122, 340, 122, C.acc, w(L));
    const bx = 430, by = 200, k = 15;
    linie(x, bx - 10, by, bx + 190, by, C.ink, 1.5);
    bara2(x, bx, by, 46, Q1 * k, "#ff8f80", "Q₁", C); bara2(x, bx + 66, by, 46, L * k, C.acc, "L", C); bara2(x, bx + 132, by, 46, Q2 * k, C.band, "Q₂", C);
    text(x, "η = 1 − T₂/T₁", bx + 90, 30, C.ink, "center", "italic 700 16px 'Times New Roman', serif");
    r.e.textContent = fmt(e * 100, 1) + " %"; r.l.textContent = fmt(L, 2) + " kJ"; r.q.textContent = fmt(Q2, 2) + " kJ";
  });
};

/* ---------- 2.9 Adiabata și izoterma ---------- */
S.adiabata = (el) => {
  const C = culori(), box = cutie(el, "Simulare: destinderea și comprimarea adiabatică");
  indemn(box, "Gazul pornește de la 100 kPa și 300 K. Schimbă raportul volumelor și compară presiunea pe izotermă și pe adiabată. Alege și tipul gazului.");
  const P = panza(box, 640, 260, "Graficul presiunii în funcție de volum: o izotermă și o adiabată prin aceeași stare");
  const r = afisaj(box, [["pi", "p₂ pe izotermă"], ["pa", "p₂ pe adiabată"], ["ta", "T₂ pe adiabată"]]);
  const ctl = controale(box, `<label>Gazul <select data-k="g"><option value="1.6667">${TR("monoatomic (γ = 5/3)")}</option><option value="1.4">${TR("biatomic (γ = 1,4)")}</option></select></label>${rng("k", "V₂/V₁", 0.3, 4, 0.05, 2)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  return bucla(P.c, () => {
    const gm = g("g"), k = g("k"), x = P.x, p1 = 100, V1 = 1, T1 = 300;
    ctl.querySelector('[data-v="k"]').textContent = fmt(k, 2);
    x.clearRect(0, 0, 640, 260);
    const X0 = 60, Y0 = 230, W = 540, H = 200, Vm = 4.2, pm = 350, X = (V) => X0 + V / Vm * W, Y = (p) => Y0 - Math.min(1.05, p / pm) * H;
    axe2(x, C, X0, Y0, W, H, "V/V₁", TR("p, kPa"));
    const drum = (f, col) => { x.save(); x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath(); let first = true; for (let V = 0.28; V <= 4.1; V += 0.02) { const p = f(V); if (p > pm * 1.05) continue; first ? x.moveTo(X(V), Y(p)) : x.lineTo(X(V), Y(p)); first = false; } x.stroke(); x.restore(); };
    drum((V) => p1 / V, C.band); drum((V) => p1 * Math.pow(1 / V, gm), "#ff8f80");
    const pi = p1 / k, pa = p1 * Math.pow(1 / k, gm), ta = T1 * Math.pow(1 / k, gm - 1);
    disc(x, X(V1), Y(p1), 6, C.ink); disc(x, X(k), Y(pi), 6, C.band); disc(x, X(k), Y(pa), 6, "#ff8f80");
    linie(x, X(k), Y0, X(k), Y(Math.max(pi, pa)), C.muted, 1, true);
    text(x, "pV = const", X(3.6), Y(p1 / 3.6) - 10, C.band, "center", "700 12px Inter, sans-serif"); text(x, "pVᵞ = const", X(3.6), Y(p1 * Math.pow(1 / 3.6, gm)) + 18, "#ff8f80", "center", "700 12px Inter, sans-serif");
    r.pi.textContent = fmt(pi, 1) + " " + TR("kPa"); r.pa.textContent = fmt(pa, 1) + " " + TR("kPa"); r.ta.textContent = fmt(ta, 0) + " K";
  });
};

/* ---------- 2.10 Mașina frigorifică ---------- */
S.frigider = (el) => {
  const C = culori(), box = cutie(el, "Simulare: frigiderul și coeficientul frigorific");
  indemn(box, "Alege temperatura din camera frigiderului, temperatura camerei și puterea compresorului. Frigiderul real are coeficientul frigorific de aproximativ două ori mai mic decât cel ideal.");
  const P = panza(box, 640, 240, "Schema frigiderului: căldura Q2 luată din interior, lucrul compresorului L′ și căldura Q1 cedată camerei");
  const r = afisaj(box, [["ei", "ε ideal = T₂/(T₁ − T₂)"], ["er", "ε real (≈ jumătate)"], ["q2", "Q₂ într-o oră"], ["q1", "Q₁ într-o oră"]]);
  const ctl = controale(box, `${rng("b", "în frigider, °C", -30, 10, 1, -18)}${rng("a", "în cameră, °C", 15, 45, 1, 25)}${rng("p", "P, W", 50, 200, 10, 100)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  return bucla(P.c, () => {
    const T2 = g("b") + 273, T1 = g("a") + 273, Pw = g("p"), ei = T2 / (T1 - T2), er = ei / 2, L = Pw * 3600, Q2 = er * L, Q1 = Q2 + L, x = P.x;
    ["a", "b", "p"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k)));
    x.clearRect(0, 0, 640, 240);
    cutieR(x, 200, 14, 300, 40, 8, "#c0392b", null); text(x, TR("camera") + ", " + g("a") + " °C", 350, 40, "#fff", "center", "700 13px Inter, sans-serif");
    cutieR(x, 250, 100, 200, 44, 22, "rgba(90,168,255,.35)", C.ink); text(x, TR("agent frigorific"), 350, 127, C.ink, "center", "700 13px Inter, sans-serif");
    cutieR(x, 200, 190, 300, 40, 8, "#1d5fd0", null); text(x, TR("interiorul frigiderului") + ", " + g("b") + " °C", 350, 216, "#fff", "center", "700 13px Inter, sans-serif");
    const w = (q) => Math.min(24, 2 + q / 3e5);
    sageata(x, 350, 98, 350, 56, "#ff8f80", w(Q1)); sageata(x, 350, 188, 350, 146, C.band, w(Q2)); sageata(x, 120, 122, 248, 122, C.acc, w(L));
    text(x, "L′", 150, 110, C.acc, "center", "italic 700 17px 'Times New Roman', serif"); text(x, "Q₁", 372, 82, "#ff8f80", "left", "italic 700 17px 'Times New Roman', serif"); text(x, "Q₂", 372, 172, C.band, "left", "italic 700 17px 'Times New Roman', serif");
    r.ei.textContent = fmt(ei, 2); r.er.textContent = fmt(er, 2); r.q2.textContent = fmt(Q2 / 1e6, 2) + " MJ"; r.q1.textContent = fmt(Q1 / 1e6, 2) + " MJ";
  });
};

/* ---------- Lucrarea de laborator (profilul real): căldura latentă de topire a gheții ---------- */
S.labTopire = (el, extra) => {
  const id = "labTopire", st = LABST(id), C = culori(), LAM = 334000, CW = 4190;
  if (st.tc == null) { st.tc = Math.round(rnd1(19, 23) * 10) / 10; st.t1 = Math.round((st.tc + rnd1(32, 38)) * 10) / 10; }
  st.v = st.v || {}; if (st.V1 == null) st.V1 = 0; if (st.gh == null) st.gh = 0; if (st.T == null) st.T = st.t1;
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Citește temperatura din clasă <i>t</i>₂ (bucățelele de gheață au 0&nbsp;°C).",
    "Alege volumul de apă caldă (100–150&nbsp;mL), citește temperatura ei <i>t</i>₁ și toarn-o în calorimetru.",
    "Adaugă bucățele de gheață (mari, apoi mici) până când temperatura amestecului devine egală cu temperatura din clasă.",
    "Toarnă apa în paharul gradat și citește volumul <i>V</i>₂. Calculează <i>m</i>₂ = ρΔ<i>V</i>, λ, Δλ și ε."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 280, "Un calorimetru cu apă caldă, un termometru, bucăți de gheață și un pahar gradat");
  const ctl = controale(box, `${rng("V", "apa caldă, mL", 100, 150, 5, 120)}<button class="btn warm" data-k="t">Toarnă apa caldă</button><button class="btn" data-k="m">Adaugă o bucată mare</button><button class="btn" data-k="s">Adaugă o bucată mică</button><button class="btn warm" data-k="f">Toarnă în paharul gradat</button><button class="btn alt" data-k="z">Începe din nou</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona); const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const spune = (s) => { info.innerHTML = s ? `<span class="small">${TR(s)}</span>` : ""; };
  const pune = (mg) => {
    if (!st.V1) return spune("Toarnă mai întâi apa caldă în calorimetru.");
    if (st.V2) return spune("Ai terminat măsurările. Pentru o nouă încercare apasă „Începe din nou”.");
    const M = (st.V1 + st.gh) / 1000, mi = mg / 1000;
    st.T = (M * st.T - mi * LAM / CW) / (M + mi); st.gh += mg; FIZ8.salveaza();
    if (st.T < st.tc - 0.6) spune("Temperatura a scăzut sub cea din clasă: ai pus prea multă gheață. Începe din nou.");
    else if (st.T <= st.tc + 0.6) spune("Temperatura amestecului este egală cu cea din clasă. Toarnă apa în paharul gradat.");
    else spune("");
  };
  g("t").onclick = () => { if (st.V1) return spune("Apa caldă este deja în calorimetru."); st.V1 = +g("V").value; st.T = st.t1; st.gh = 0; FIZ8.salveaza(); spune(""); tabel(); };
  g("m").onclick = () => pune(Math.round(rnd1(4, 6) * 10) / 10);
  g("s").onclick = () => pune(Math.round(rnd1(0.5, 1) * 10) / 10);
  g("f").onclick = () => {
    if (!st.V1) return spune("Toarnă mai întâi apa caldă în calorimetru.");
    if (st.T > st.tc + 0.6) return spune("Temperatura amestecului este încă mai mare decât cea din clasă. Mai adaugă gheață.");
    if (st.T < st.tc - 0.6) return spune("Temperatura a scăzut sub cea din clasă: ai pus prea multă gheață. Începe din nou.");
    st.V2 = Math.round(st.V1 + st.gh); FIZ8.salveaza(); spune(""); tabel();
  };
  g("z").onclick = () => { st.V1 = 0; st.V2 = 0; st.gh = 0; st.T = st.t1; st.v = {}; st.gata = false; FIZ8.salveaza(); spune(""); tabel(); };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"}" inputmode="decimal" aria-label="${k}" style="width:84px">`; };
  function tabel() {
    const gata = !!st.V2, m1 = st.V1 / 1000, dV = gata ? st.V2 - st.V1 : 0, m2 = dV / 1000;
    const lam = gata ? 4.19 * ((m1 / m2) * (st.t1 - st.tc) - st.tc) : 0, dl = Math.abs(lam - 330), eps = dl / 330 * 100;
    const okM = gata && ok("m1", m1, 0.002) && ok("m2", m2, 0.002), okL = gata && ok("l", lam, 0.01), okD = gata && ok("d", dl, 0.05), okE = gata && st.v.e != null && st.v.e !== "" && Math.abs(window.num(st.v.e) - eps) <= 0.15;
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0"><i>c</i> = 4,19 kJ/(kg·K); λ<sub>tab</sub> = 330 kJ/kg; ρ = 1000 kg/m³</p>
      <div style="overflow-x:auto"><table class="tab"><thead><tr><th><i>t</i>₁, °C</th><th><i>V</i>₁, mL</th><th><i>t</i>₂, °C</th><th><i>V</i>₂, mL</th><th>Δ<i>V</i>, mL</th></tr></thead><tbody>`;
    h += st.V1 ? `<tr><td>${fx(st.t1, 1)}</td><td>${st.V1}</td><td>${fx(st.tc, 1)}</td><td>${gata ? st.V2 : "—"}</td><td>${gata ? dV : "—"}</td></tr>` : `<tr><td colspan="5" class="muted">—</td></tr>`;
    h += `</tbody></table></div>`;
    if (gata) h += `<div class="acts"><label><i>m</i>₁, kg ${camp("m1", m1, 0.002)}</label><label><i>m</i>₂, kg ${camp("m2", m2, 0.002)}</label><label>λ, kJ/kg ${camp("l", lam, 0.01)}</label><label>Δλ, kJ/kg ${camp("d", dl, 0.05)}</label><label>ε, % ${camp("e", eps, 10)}</label></div>`;
    h += `<div class="acts">${gata ? `<button class="btn" data-k="vf">${TR("Verifică")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button></div>
      <p class="small muted">${!gata ? TR("Fă experimentul până la capăt ca să poți completa calculele.") : !(okM && okL && okD && okE) ? TR("Calculează m₁ = ρV₁, m₂ = ρΔV, λ = c[(m₁/m₂)(t₁ − t₂) − t₂], Δλ = |λ − λtab| și ε = Δλ : λtab · 100%.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (gata) { st.v.m1 = fx(m1, 3); st.v.m2 = fx(m2, 3); st.v.l = fx(lam, 1); st.v.d = fx(dl, 1); st.v.e = fx(eps, 1); } tabel(); };
    if (gata && okM && okL && okD && okE) { const [a, b2] = rezultat(lam, dl); incheiere(zona2, st, `<p>λ<sub>exp</sub> = (<b>${a} ± ${b2}</b>)&nbsp;kJ/kg; ε = ${fx(eps, 1)}&nbsp;%</p>`, extra); }
    else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, () => {
    const x = P.x; ctl.querySelector('[data-v="V"]').textContent = g("V").value;
    x.clearRect(0, 0, 640, 280);
    text(x, TR("termometrul din clasă"), 90, 24, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 42, 32, fmt(st.tc, 1) + " °C", 96);
    /* calorimetrul */
    cutieR(x, 200, 80, 200, 180, 8, "rgba(190,210,255,.08)", C.line);
    const niv = st.V1 && !st.V2 ? 30 + (st.V1 + st.gh) * 0.6 : 0;
    vas1(x, C, 225, 90, 150, 160, niv);
    text(x, TR("calorimetrul"), 300, 276, C.muted, "center", "600 11px Inter, sans-serif");
    text(x, TR("termometrul"), 300, 40, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 252, 48, st.V1 && !st.V2 ? fmt(st.T, 1) + " °C" : "— °C", 96);
    if (st.V1 && !st.V2 && st.gh > 0) for (let i = 0; i < Math.min(6, Math.ceil(st.gh / 8)); i++) cutieR(x, 245 + i * 20, 250 - niv + 4, 12, 10, 2, "rgba(232,240,255,.85)", null);
    /* paharul cu apă caldă și paharul gradat */
    if (!st.V1) { vas1(x, C, 440, 150, 70, 110, +g("V").value * 0.6, "rgba(255,143,128,.35)"); text(x, fx(st.t1, 1) + " °C", 475, 140, "#ff8f80", "center", "700 13px Inter, sans-serif"); }
    if (st.V2) { vas1(x, C, 440, 60, 70, 200, st.V2 * 1.1); for (let v = 0; v <= 180; v += 20) linie(x, 510, 260 - v * 1.1, 520, 260 - v * 1.1, C.muted, 1); text(x, st.V2 + " mL", 475, 50, C.ink, "center", "700 13px Inter, sans-serif"); }
    /* gheața */
    cutieR(x, 560, 200, 60, 50, 6, "rgba(190,210,255,.12)", C.line); for (let i = 0; i < 5; i++) cutieR(x, 566 + (i % 3) * 16, 210 + Math.floor(i / 3) * 18, 12, 12, 2, "rgba(232,240,255,.85)", null);
    text(x, TR("gheață, 0 °C"), 590, 276, C.muted, "center", "600 11px Inter, sans-serif");
  });
};

/* ---------- Animația de pe prima pagină: câmpul a două sarcini și câmpul condensatorului ---------- */
/* ===================== Capitolul III: lichide și solide ===================== */
const ser3 = "italic 700 16px 'Times New Roman', serif", f12 = "700 12px Inter, sans-serif", f11 = "600 11px Inter, sans-serif";
const PS3 = (t) => 0.6112 * Math.exp(17.62 * t / (243.12 + t));            /* presiunea vaporilor saturanți, kPa (t în °C) */
const RS3 = (t) => PS3(t) * 1000 * 0.018 / (8.31 * (t + 273.15)) * 1000;   /* densitatea vaporilor saturanți, g/m³ */
const TR3 = (pk) => { const L = Math.log(pk / 0.6112); return 243.12 * L / (17.62 - L); };  /* temperatura la care ps = pk */

/* ---------- 3.1 Solid, lichid, gaz ---------- */
S.lichid3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: așezarea moleculelor în solid, lichid și gaz");
  indemn(box, "Mărește treptat temperatura. Urmărește cum se schimbă ordinea în așezarea moleculelor și distanța dintre ele.");
  const P = panza(box, 640, 250, "Un vas cu molecule care oscilează, se mută una față de alta sau zboară liber, după temperatură");
  const r = afisaj(box, [["s", "Starea"], ["o", "Ordinea"], ["f", "Forma și volumul"]]);
  const ctl = controale(box, rng("t", "temperatura", 0, 100, 1, 15));
  const N = 42, X0 = 170, Y0 = 30, W = 300, H = 200, d = 24;
  const baza = Array.from({ length: N }, (_, i) => ({ bx: X0 + 30 + (i % 7) * d * 1.05 + (Math.floor(i / 7) % 2 ? d / 2 : 0), by: Y0 + H - 16 - Math.floor(i / 7) * d * 0.9 }));
  const mol = baza.map((b) => ({ ...b, x: b.bx, y: b.by, a: rnd1(0, PI2), f: rnd1(0, PI2) })); let tt = 0, schimb = 0, prev = 0;
  return bucla(P.c, (dt) => {
    const T = +ctl.querySelector('[data-k="t"]').value, x = P.x; tt += dt;
    ctl.querySelector('[data-v="t"]').textContent = T;
    const st = T < 35 ? 0 : T < 70 ? 1 : 2;
    x.clearRect(0, 0, 640, 250); cutieR(x, X0, Y0, W, H, 8, "rgba(190,210,255,.06)", C.line);
    if (st === 1 && (schimb += dt) > 0.12) { schimb = 0; const i = Math.floor(rnd1(0, N)), j = Math.floor(rnd1(0, N)); const a = mol[i], b = mol[j]; if (Math.hypot(a.bx - b.bx, a.by - b.by) < d * 1.6) { [a.bx, b.bx] = [b.bx, a.bx]; [a.by, b.by] = [b.by, a.by]; } }
    mol.forEach((m, i) => {
      if (st < 2) {
        const A = st === 0 ? 1 + T / 12 : 3 + T / 14, k = Math.min(1, dt * (st === 0 ? 20 : 6));
        const ox = m.bx + (st === 1 ? Math.sin(m.f * 3 + i) * 3 : 0), oy = m.by + (st === 1 ? Math.cos(m.f * 2 + i) * 3 : 0);
        m.x += (ox + A * Math.sin(tt * 9 + m.f) - m.x) * k; m.y += (oy + A * Math.cos(tt * 7 + m.a) - m.y) * k;
      } else {
        const v = 40 + T * 1.6; m.x += Math.cos(m.a) * v * dt; m.y += Math.sin(m.a) * v * dt;
        if (m.x < X0 + 8) { m.x = X0 + 8; m.a = Math.PI - m.a; } if (m.x > X0 + W - 8) { m.x = X0 + W - 8; m.a = Math.PI - m.a; }
        if (m.y < Y0 + 8) { m.y = Y0 + 8; m.a = -m.a; } if (m.y > Y0 + H - 8) { m.y = Y0 + H - 8; m.a = -m.a; }
      }
      disc(x, m.x, m.y, 9, st === 0 ? C.band : st === 1 ? C.sky : "#9ad7ff");
    });
    if (prev === 2 && st < 2) baza.forEach((b, i) => { mol[i].bx = b.bx; mol[i].by = b.by; });
    prev = st;
    const ST = ["solidă (cristalină)", "lichidă", "gazoasă"], OR = ["ordine la distanță: rețea", "ordine locală (2–3 straturi)", "fără ordine"], FV = ["are formă și volum proprii", "are volum propriu, ia forma vasului", "ocupă tot vasul"];
    text(x, TR(ST[st]), 320, 22, C.acc, "center", "700 14px Inter, sans-serif");
    r.s.textContent = TR(ST[st]); r.o.textContent = TR(OR[st]); r.f.textContent = TR(FV[st]);
  });
};

/* ---------- 3.2 Fenomene capilare ---------- */
const LICH3 = [["apă", 0.073, 1000, 1], ["alcool", 0.022, 790, 1], ["mercur", 0.47, 13600, -1]];
S.capilar = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lichidul într-un tub capilar");
  indemn(box, "Alege lichidul și raza tubului. Lichidul care udă sticla urcă în tub, iar cel care nu o udă coboară. Verifică formula lui Jurin.");
  const P = panza(box, 640, 270, "Un vas cu lichid în care este introdus un tub capilar de sticlă; lichidul urcă sau coboară în tub");
  const r = afisaj(box, [["h", "Înălțimea h"], ["m", "Meniscul"], ["f", "h = 2σ/(ρgr)"]]);
  const ctl = controale(box, `<label>Lichidul <select data-k="l">${LICH3.map((l, i) => `<option value="${i}">${TR(l[0])}</option>`).join("")}</select></label>${rng("r", "r, mm", 0.1, 1, 0.05, 0.5)}<label>Locul <select data-k="g"><option value="9.8">${TR("pe Pământ")}</option><option value="1.62">${TR("pe Lună")}</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const [nm, sg, ro, ud] = LICH3[+g("l").value], rr = +g("r").value, gg = +g("g").value, x = P.x;
    ctl.querySelector('[data-v="r"]').textContent = fx(rr, 2);
    const h = 2 * sg / (ro * gg * rr / 1000), hcm = h * 100, sc = 4, hp = Math.min(150, hcm * sc), w = 6 + rr * 22, yl = ud > 0 ? 200 : 140, xc = 260;
    x.clearRect(0, 0, 640, 270);
    const col = ud > 0 ? "rgba(90,168,255,.45)" : "rgba(190,200,215,.75)";
    cutieR(x, 80, yl, 360, 250 - yl, 0, col, null); linie(x, 80, 120, 80, 250, C.ink, 2); linie(x, 80, 250, 440, 250, C.ink, 2); linie(x, 440, 250, 440, 120, C.ink, 2);
    const top = yl - ud * hp;
    x.fillStyle = ud > 0 ? col : "rgba(15,31,61,1)"; x.fillRect(xc - w / 2, Math.min(top, yl), w, Math.abs(top - yl) + (ud > 0 ? 0 : 0));
    if (ud < 0) { x.fillStyle = col; x.fillRect(xc - w / 2, top, w, 250 - top); }
    x.strokeStyle = ud > 0 ? "#7ee0f5" : "#e8f0ff"; x.lineWidth = 2; x.beginPath(); x.moveTo(xc - w / 2, top); x.quadraticCurveTo(xc, top + ud * Math.min(10, w / 2), xc + w / 2, top); x.stroke();
    linie(x, xc - w / 2 - 2, 30, xc - w / 2 - 2, 236, C.ink, 2); linie(x, xc + w / 2 + 2, 30, xc + w / 2 + 2, 236, C.ink, 2);
    if (hp > 2) { linie(x, xc + w / 2 + 22, yl, xc + w / 2 + 22, top, C.acc, 2); linie(x, xc + w / 2 + 16, top, xc + w / 2 + 28, top, C.acc, 2); linie(x, xc + w / 2 + 16, yl, xc + w / 2 + 28, yl, C.acc, 2); text(x, "h", xc + w / 2 + 34, (yl + top) / 2 + 6, C.acc, "left", ser3); }
    if (hcm * sc > 150) text(x, TR("coloana nu încape în figură"), xc, 22, C.bad, "center", f12);
    text(x, `σ = ${fx(sg, 3)} N/m`, 520, 80, C.ink, "center", f12); text(x, `ρ = ${fmt(ro, 0)} kg/m³`, 520, 102, C.ink, "center", f12); text(x, `g = ${fx(gg, 2)} m/s²`, 520, 124, C.ink, "center", f12);
    r.h.textContent = (ud > 0 ? TR("urcă cu ") : TR("coboară cu ")) + fx(hcm, 1) + " cm";
    r.m.textContent = TR(ud > 0 ? "concav (lichidul udă sticla)" : "convex (lichidul nu udă sticla)");
    r.f.textContent = `${fx(h, 4)} m`;
  });
};

/* ---------- 3.3 Anizotropia ---------- */
S.cristal3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: monocristal și policristal");
  indemn(box, "Rotește direcția de măsurare. Într-un monocristal stratificat, ca grafitul, conductibilitatea depinde de direcție; într-un policristal nu depinde.");
  const P = panza(box, 640, 240, "Un cristal cu straturi de atomi sau un policristal din multe cristale mici și o săgeată care arată direcția de măsurare");
  const r = afisaj(box, [["k", "Conductibilitatea (relativă)"], ["p", "Proprietatea"]]);
  const ctl = controale(box, `<label>Proba <select data-k="t"><option value="m">${TR("monocristal")}</option><option value="p">${TR("policristal")}</option></select></label>${rng("a", "direcția, °", 0, 90, 5, 0)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const gr = Array.from({ length: 30 }, (_, i) => ({ x: 70 + (i % 6) * 40 + rnd1(-6, 6), y: 40 + Math.floor(i / 6) * 38 + rnd1(-5, 5), a: rnd1(0, Math.PI) }));
  return bucla(P.c, () => {
    const mono = g("t").value === "m", a = +g("a").value * RAD, x = P.x; ctl.querySelector('[data-v="a"]').textContent = g("a").value;
    x.clearRect(0, 0, 640, 240); cutieR(x, 50, 20, 260, 200, 8, "rgba(190,210,255,.06)", C.line);
    x.save(); x.beginPath(); x.rect(50, 20, 260, 200); x.clip();
    if (mono) for (let j = 0; j < 9; j++) { linie(x, 50, 36 + j * 22, 310, 36 + j * 22, C.sky, 2); for (let i = 0; i < 14; i++) disc(x, 58 + i * 19 + (j % 2) * 9, 36 + j * 22, 3.5, C.band); }
    else gr.forEach((q) => { x.save(); x.translate(q.x, q.y); x.rotate(q.a); for (let j = -1; j <= 1; j++) linie(x, -16, j * 9, 16, j * 9, C.sky, 1.6); x.restore(); });
    x.restore();
    sageata(x, 180 - 90 * Math.cos(a), 120 + 90 * Math.sin(a), 180 + 90 * Math.cos(a), 120 - 90 * Math.sin(a), C.acc, 4);
    const k = mono ? Math.cos(a) ** 2 + 0.01 * Math.sin(a) ** 2 : 0.505;
    const bx = 400, by = 200, bh = 160; linie(x, bx - 10, by, bx + 160, by, C.ink, 1.5); cutieR(x, bx + 30, by - k * bh, 80, k * bh, 4, C.acc, null);
    text(x, TR("conductibilitatea"), bx + 70, by + 22, C.ink, "center", f12); text(x, fx(k, 2), bx + 70, by - k * bh - 8, C.ink, "center", f12);
    r.k.textContent = fx(k, 3); r.p.textContent = TR(mono ? "anizotropă: depinde de direcție" : "izotropă: aceeași în toate direcțiile");
  });
};

/* ---------- 3.4 Legea lui Hooke ---------- */
const MAT3 = [["oțel", 2e11, 2.5e8, 5e8], ["cupru", 1.2e11, 7e7, 2.2e8], ["aluminiu", 7e10, 5e7, 1.1e8]];
S.hooke3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: întinderea unui fir metalic");
  indemn(box, "Alege materialul și dimensiunile firului, apoi mărește forța. Urmărește tensiunea mecanică față de limita de elasticitate și de rezistența de rupere.");
  const P = panza(box, 640, 250, "Un fir fixat sus, întins de o greutate, și o bară care arată tensiunea mecanică față de limite");
  const r = afisaj(box, [["s", "Tensiunea σ = F/S"], ["e", "Alungirea relativă ε = σ/E"], ["l", "Alungirea Δl"], ["d", "Deformarea"]]);
  const ctl = controale(box, `<label>Materialul <select data-k="m">${MAT3.map((m, i) => `<option value="${i}">${TR(m[0])}</option>`).join("")}</select></label>${rng("F", "F, N", 0, 400, 5, 50)}${rng("d", "d, mm", 0.5, 2, 0.1, 1)}${rng("l", "l₀, m", 1, 5, 0.5, 2)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const [nm, E, se, sr] = MAT3[+g("m").value], F = +g("F").value, d = +g("d").value / 1000, l0 = +g("l").value, x = P.x;
    ["F", "l"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value)); ctl.querySelector('[data-v="d"]').textContent = fx(+g("d").value, 1);
    const S0 = Math.PI * d * d / 4, sg = F / S0, rupt = sg >= sr, plast = !rupt && sg > se;
    const eps = sg <= se ? sg / E : se / E + (sg - se) / (sr - se) * 0.02, dl = eps * l0;
    x.clearRect(0, 0, 640, 250);
    cutieR(x, 60, 14, 120, 12, 3, "#64748b", null);
    const Ld = 120 + Math.min(70, dl * 1000 * 6);
    if (!rupt) { linie(x, 120, 26, 120, 26 + Ld, C.ink, 1 + d * 1500); cutieR(x, 100, 26 + Ld, 40, 34, 4, "#8ea3c4", null); sageata(x, 120, 64 + Ld, 120, 64 + Ld + Math.min(40, 6 + F / 10), C.acc, 3); text(x, "F", 132, 80 + Ld, C.acc, "left", ser3); }
    else { linie(x, 120, 26, 120, 100, C.ink, 2); linie(x, 120, 120, 120, 200, C.ink, 2); text(x, TR("firul s-a rupt"), 120, 230, C.bad, "center", f12); }
    const bx = 280, bw = 320, by = 120, smax = sr * 1.25, X = (v) => bx + Math.min(1, v / smax) * bw;
    cutieR(x, bx, by, X(se) - bx, 26, 0, "rgba(95,227,154,.35)", null); cutieR(x, X(se), by, X(sr) - X(se), 26, 0, "rgba(255,154,77,.35)", null); cutieR(x, X(sr), by, bx + bw - X(sr), 26, 0, "rgba(255,143,128,.35)", null);
    linie(x, X(se), by - 8, X(se), by + 34, C.ink, 1.5); linie(x, X(sr), by - 8, X(sr), by + 34, C.ink, 1.5);
    text(x, "σe", X(se), by - 12, C.ink, "center", ser3); text(x, "σr", X(sr), by - 12, C.ink, "center", ser3);
    disc(x, X(sg), by + 13, 8, C.acc); text(x, TR("tensiunea mecanică în fir"), bx + bw / 2, by + 56, C.muted, "center", f11);
    r.s.textContent = sci(sg, 2) + " Pa"; r.e.textContent = rupt ? "—" : sci(eps, 2); r.l.textContent = rupt ? "—" : fx(dl * 1000, 2) + " mm";
    r.d.textContent = TR(rupt ? "ruperea: σ ≥ σr" : plast ? "plastică: rămâne după îndepărtarea forței" : "elastică: legea lui Hooke σ = Eε");
  });
};

/* ---------- 3.5 Dilatarea termică ---------- */
const ALF3 = [["oțel", 1.2e-5], ["cupru", 1.7e-5], ["aluminiu", 2.4e-5], ["zinc", 2.6e-5], ["sticlă", 0.9e-5]];
S.dilatare3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dilatarea liniară a unei bare");
  indemn(box, "Alege materialul, lungimea la 0 °C și temperatura. Alungirea este desenată mult mărită; valorile exacte sunt dedesubt.");
  const P = panza(box, 640, 210, "O bară fixată la un capăt se alungește când temperatura crește");
  const r = afisaj(box, [["d", "Alungirea Δl = l₀αt"], ["l", "Lungimea l"], ["v", "Volumul crește cu (β = 3α)"]]);
  const ctl = controale(box, `<label>Materialul <select data-k="m">${ALF3.map((m, i) => `<option value="${i}">${TR(m[0])}</option>`).join("")}</select></label>${rng("l", "l₀, m", 1, 20, 0.5, 10)}${rng("t", "t, °C", -20, 100, 1, 50)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const [nm, a] = ALF3[+g("m").value], l0 = +g("l").value, t = +g("t").value, x = P.x;
    ctl.querySelector('[data-v="l"]').textContent = fx(l0, 1); ctl.querySelector('[data-v="t"]').textContent = t;
    const dl = l0 * a * t, L = 200 + l0 * 12, Ld = dl * 1000 * 1.5;
    x.clearRect(0, 0, 640, 210);
    cutieR(x, 30, 50, 20, 110, 2, "#64748b", null);
    const cald = t > 0 ? Math.min(1, t / 100) : 0, rece = t < 0 ? Math.min(1, -t / 20) : 0;
    cutieR(x, 50, 90, L, 30, 4, "rgba(142,163,196,.35)", C.line);
    cutieR(x, 50, 90, L + Ld, 30, 4, `rgba(${Math.round(150 + 105 * cald)},${Math.round(170 - 60 * cald + 40 * rece)},${Math.round(200 - 120 * cald + 55 * rece)},.85)`, null);
    linie(x, 50 + L, 70, 50 + L, 140, C.muted, 1.5, true); text(x, "0 °C", 50 + L, 64, C.muted, "center", f11);
    if (Math.abs(Ld) > 3) { linie(x, 50 + L, 160, 50 + L + Ld, 160, C.acc, 2); text(x, TR("Δl (mărită)"), 50 + L + Ld / 2, 182, C.acc, "center", f12); }
    text(x, `${TR(nm)}: α = ${sci(a, 1)} K⁻¹`, 50, 36, C.ink, "left", f12);
    r.d.textContent = fx(dl * 1000, 2) + " mm"; r.l.textContent = fx(l0 + dl, 5) + " m"; r.v.textContent = fx(3 * a * t * 100, 3) + " %";
  });
};

/* ---------- 3.6 Umiditatea aerului și punctul de rouă ---------- */
S.umiditate3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: umiditatea aerului și punctul de rouă");
  indemn(box, "Alege temperatura aerului și umiditatea relativă, apoi răcește aerul noaptea. Când temperatura scade sub punctul de rouă, vaporii condensează.");
  const P = panza(box, 640, 260, "Graficul presiunii vaporilor saturanți în funcție de temperatură, cu starea aerului și punctul de rouă");
  const r = afisaj(box, [["a", "Umiditatea absolută ρa"], ["p", "Presiunea vaporilor pa"], ["r", "Punctul de rouă"], ["c", "Noaptea"]]);
  const ctl = controale(box, `${rng("t", "t, °C", 0, 30, 1, 20)}${rng("f", "φ, %", 10, 100, 1, 60)}${rng("n", "noaptea, °C", -5, 30, 1, 10)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  const X0 = 60, Y0 = 230, W = 520, H = 200, X = (t) => X0 + (t + 5) / 40 * W, Y = (p) => Y0 - p / 4.5 * H;
  return bucla(P.c, () => {
    const t = g("t"), f = g("f"), n = Math.min(g("n"), t), x = P.x; ["t", "f"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k))); ctl.querySelector('[data-v="n"]').textContent = g("n");
    const pa = PS3(t) * f / 100, ra = RS3(t) * f / 100, tr = TR3(pa);
    x.clearRect(0, 0, 640, 260);
    linie(x, X0, Y0, X0 + W + 10, Y0, C.ink, 1.5); linie(x, X0, Y0, X0, Y0 - H - 10, C.ink, 1.5);
    text(x, "t, °C", X0 + W + 8, Y0 + 20, C.ink, "right", f12); text(x, TR("p, kPa"), X0 + 6, Y0 - H - 14, C.ink, "left", f12);
    for (let k = -5; k <= 35; k += 5) text(x, String(k), X(k), Y0 + 16, C.muted, "center", f11);
    for (let k = 1; k <= 4; k++) { text(x, String(k), X0 - 6, Y(k) + 4, C.muted, "right", f11); linie(x, X0, Y(k), X0 + W, Y(k), "rgba(190,210,255,.08)", 1); }
    x.strokeStyle = C.sky; x.lineWidth = 2.5; x.beginPath(); for (let k = -5; k <= 35; k += 0.5) { const yy = Y(PS3(k)); k === -5 ? x.moveTo(X(k), yy) : x.lineTo(X(k), yy); } x.stroke();
    text(x, TR("vapori saturanți"), X(30) - 4, Y(PS3(30)) - 8, C.sky, "right", f11);
    linie(x, X(tr), Y(pa), X(t), Y(pa), C.acc, 2, true); disc(x, X(t), Y(pa), 7, C.acc); disc(x, X(tr), Y(pa), 5, C.ok);
    text(x, TR("aerul"), X(t) + 10, Y(pa) - 8, C.acc, "left", f12); text(x, TR("rouă"), X(tr), Y(pa) + 20, C.ok, "center", f12);
    if (g("n") < t) { linie(x, X(n), Y0, X(n), Y0 - H, C.band, 1.5, true); text(x, TR("noaptea"), X(n), Y0 - H - 2, C.band, "center", f11); }
    const rsn = RS3(n), cond = Math.max(0, ra - rsn);
    r.a.textContent = fx(ra, 1) + " g/m³"; r.p.textContent = fx(pa, 3) + " kPa"; r.r.textContent = fx(tr, 1) + " °C";
    r.c.textContent = g("n") >= t ? TR("aerul nu se răcește") : cond > 0 ? TR("cade roua: ") + fx(cond, 1) + TR(" g din fiecare m³") : TR("nu cade roua, φ = ") + fx(ra / rsn * 100, 0) + " %";
  });
};

/* ---------- 3.6 Fierberea ---------- */
const TF3 = (kpa) => { const mm = kpa * 7.50062, L = Math.log10(mm); return L <= Math.log10(760) + 1e-9 ? 1730.63 / (8.07131 - L) - 233.426 : 1810.94 / (8.14019 - L) - 244.485; };
S.fierbere3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: temperatura de fierbere și presiunea");
  indemn(box, "Alege presiunea de deasupra apei și pornește încălzirea. Apa fierbe când presiunea vaporilor saturanți din bule atinge presiunea exterioară; apoi temperatura nu mai crește.");
  const P = panza(box, 640, 260, "Un vas cu apă pe un arzător, un termometru și graficul temperaturii în timp");
  const r = afisaj(box, [["b", "Temperatura de fierbere"], ["t", "Temperatura apei"], ["s", "Starea"]]);
  const ctl = controale(box, `<label>${TR("Presiunea")} <select data-k="p"><option value="101.3">${TR("101,3 kPa (nivelul mării)")}</option><option value="70">${TR("70 kPa (la 3000 m)")}</option><option value="33.7">${TR("33,7 kPa (vârful Everest)")}</option><option value="200">${TR("200 kPa (oala sub presiune)")}</option></select></label><button class="btn warm" data-k="go">${TR("Pornește încălzirea")}</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let T = 20, on = false, tt = 0, ist = [], bule = [];
  g("go").onclick = () => { T = 20; tt = 0; ist = []; bule = []; on = true; };
  g("p").onchange = () => { T = 20; tt = 0; ist = []; bule = []; on = false; };
  return bucla(P.c, (dt) => {
    const pk = +g("p").value, Tb = TF3(pk), x = P.x;
    if (on) { tt += dt; T = Math.min(Tb, T + dt * 14); if (tt < 14) ist.push([tt, T]); }
    x.clearRect(0, 0, 640, 260);
    cutieR(x, 70, 90, 170, 130, 6, "rgba(90,168,255,.3)", C.ink); cutieR(x, 70, 224, 170, 12, 3, on ? "#ff7a45" : "#475569", null);
    const fierbe = on && T >= Tb - 0.05;
    if (fierbe && Math.random() < 0.6) bule.push({ x: rnd1(85, 225), y: 216, r: rnd1(3, 7) });
    bule = bule.filter((b) => (b.y -= 60 * dt, b.r += dt * 4, b.y > 96)); bule.forEach((b) => { x.strokeStyle = "#e8f0ff"; x.lineWidth = 1.5; x.beginPath(); x.arc(b.x, b.y, b.r, 0, PI2); x.stroke(); });
    ecran1(x, 60, 40, fx(T, 1) + " °C", 110); text(x, TR(`p = ${fx(pk, 1)} kPa`), 155, 28, C.ink, "center", f12);
    const GX = 320, GY = 230, GW = 290, GH = 190, gy = (v) => GY - (v - 20) / 110 * GH;
    linie(x, GX, GY, GX + GW, GY, C.ink, 1.5); linie(x, GX, GY, GX, GY - GH - 6, C.ink, 1.5);
    text(x, "τ", GX + GW, GY + 18, C.ink, "right", ser3); text(x, "t, °C", GX + 6, GY - GH - 8, C.ink, "left", f12);
    [20, 50, 80, 100, 120].forEach((v) => text(x, String(v), GX - 6, gy(v) + 4, C.muted, "right", f11));
    linie(x, GX, gy(Tb), GX + GW, gy(Tb), C.acc, 1.2, true);
    x.strokeStyle = C.sky; x.lineWidth = 2.5; x.beginPath(); ist.forEach(([a, b], i) => { const px = GX + a / 14 * GW, py = gy(b); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke();
    r.b.textContent = fx(Tb, 1) + " °C"; r.t.textContent = fx(T, 1) + " °C"; r.s.textContent = TR(!on ? "încălzirea este oprită" : fierbe ? "fierbe: temperatura rămâne constantă" : "se încălzește");
  });
};

/* ---------- 3.7 Diagrama de stare a apei ---------- */
S.faze3 = (el) => {
  const C = culori(), box = cutie(el, "Simulare: diagrama de stare a apei");
  indemn(box, "Alege temperatura și presiunea. Punctul arată în ce stare se află apa. Găsește punctul triplu și punctul critic; presiunea este pe o scară logaritmică.");
  const P = panza(box, 640, 270, "Diagrama de stare a apei cu regiunile solidului, lichidului și gazului și un punct mobil");
  const r = afisaj(box, [["s", "Starea apei"], ["v", "T și p"]]);
  const ctl = controale(box, `${rng("t", "T, K", 200, 700, 1, 300)}${rng("p", "lg p (p în Pa)", 2, 8, 0.05, 5)}`);
  const g = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  const Tt = 273.16, pt = 611, Tk = 647, pk = 2.2e7;
  const psub = (T) => pt * Math.exp(51000 / 8.314 * (1 / Tt - 1 / T)), pvap = (T) => pt * Math.exp(40700 / 8.314 * (1 / Tt - 1 / T)), Tm = (p) => Tt - (p - pt) / 1.3e7;
  const X0 = 70, Y0 = 240, W = 520, H = 210, X = (T) => X0 + (T - 200) / 500 * W, Y = (lp) => Y0 - (lp - 2) / 6 * H;
  return bucla(P.c, () => {
    const T = g("t"), lp = g("p"), p = Math.pow(10, lp), x = P.x; ctl.querySelector('[data-v="t"]').textContent = T; ctl.querySelector('[data-v="p"]').textContent = fx(lp, 2);
    x.clearRect(0, 0, 640, 270);
    linie(x, X0, Y0, X0 + W + 10, Y0, C.ink, 1.5); linie(x, X0, Y0, X0, Y0 - H - 10, C.ink, 1.5);
    text(x, "T, K", X0 + W + 8, Y0 + 20, C.ink, "right", f12); text(x, TR("p, Pa"), X0 + 6, Y0 - H - 14, C.ink, "left", f12);
    for (let k = 200; k <= 700; k += 100) text(x, String(k), X(k), Y0 + 16, C.muted, "center", f11);
    for (let k = 2; k <= 8; k += 2) text(x, "10" + ["²", "", "⁴", "", "⁶", "", "⁸"][k - 2], X0 - 6, Y(k) + 4, C.muted, "right", f11);
    const cur = (f, a, b) => { x.beginPath(); let s = 0; for (let T2 = a; T2 <= b; T2 += 1) { const v = f(T2); if (v <= 0) continue; const yy = Y(Math.log10(v)); if (yy < Y0 - H) break; s++ ? x.lineTo(X(T2), yy) : x.moveTo(X(T2), yy); } x.stroke(); };
    x.lineWidth = 2.5; x.strokeStyle = C.band; cur(psub, 200, Tt); x.strokeStyle = C.acc; cur(pvap, Tt, Tk);
    x.strokeStyle = C.ink; x.beginPath(); x.moveTo(X(Tt), Y(Math.log10(pt))); for (let lq = Math.log10(pt); lq <= 8; lq += 0.05) x.lineTo(X(Tm(Math.pow(10, lq))), Y(lq)); x.stroke();
    disc(x, X(Tt), Y(Math.log10(pt)), 5, C.ok); disc(x, X(Tk), Y(Math.log10(pk)), 5, C.ok);
    text(x, TR("punctul triplu"), X(Tt) + 8, Y(Math.log10(pt)) + 18, C.ok, "left", f11); text(x, TR("punctul critic"), X(Tk) - 8, Y(Math.log10(pk)) - 10, C.ok, "right", f11);
    text(x, TR("solid"), X(225), Y(5.5), C.muted, "center", "700 14px Inter, sans-serif"); text(x, TR("lichid"), X(450), Y(7.2), C.muted, "center", "700 14px Inter, sans-serif"); text(x, TR("gaz"), X(500), Y(3), C.muted, "center", "700 14px Inter, sans-serif");
    let s;
    if (T > Tk && p > pk) s = "fluid supercritic";
    else if (T < Tm(p) && p > psub(Math.min(T, Tt))) s = Math.abs(T - Tm(p)) < 2 ? "solid și lichid în echilibru (topire)" : "solidă (gheață)";
    else if (T < Tk && p > pvap(T) && T >= Tm(p)) s = Math.abs(Math.log10(p / pvap(T))) < 0.03 ? "lichid și vapori în echilibru (fierbere)" : "lichidă";
    else s = T < Tt && Math.abs(Math.log10(p / psub(T))) < 0.03 ? "solid și vapori în echilibru (sublimare)" : "gazoasă (vapori)";
    disc(x, X(T), Y(lp), 8, "#ffffff"); disc(x, X(T), Y(lp), 5, C.acc);
    r.s.textContent = TR(s); r.v.textContent = `${T} K; ${sci(p, 2)} Pa`;
  });
};

/* ---------- Lucrarea de laborator: metoda desprinderii picăturilor ---------- */
S.labPicaturi = (el, extra) => {
  const id = "labPicaturi", st = LABST(id), C = culori(), G = 9.8, SIG = 0.0728;
  if (st.D == null) { st.D = Math.round(rnd1(1.8, 2.3) * 100) / 100; st.m = {}; st.v = {}; }
  st.m = st.m || {}; st.v = st.v || {};
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Citește diametrul interior <i>D</i> al tubului (măsurat cu micrometrul).", "Alege numărul de picături <i>n</i> și lasă-le să cadă în pahar.", "Citește masa <i>M</i> a picăturilor pe balanță. Repetă pentru <i>n</i> = 60, 90 și 120.", "Calculează σ pentru fiecare măsurare, σ<sub>med</sub>, Δσ și ε."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 260, "O biuretă din care cad picături de apă într-un pahar așezat pe o balanță");
  const ctl = controale(box, `<label>n <select data-k="n"><option value="60">60</option><option value="90">90</option><option value="120">120</option></select></label><button class="btn warm" data-k="go">${TR("Lasă să cadă picăturile")}</button><button class="btn alt" data-k="z">${TR("Începe din nou")}</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona); const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let cad = 0, tinta = 0, tc = 0, picaturi = [];
  g("go").onclick = () => { const n = +g("n").value; if (st.m[n]) { info.innerHTML = `<span class="small">${TR("Ai măsurat deja masa pentru acest număr de picături.")}</span>`; return; } cad = 0; tinta = n; tc = 0; info.innerHTML = ""; };
  g("z").onclick = () => { st.m = {}; st.v = {}; st.gata = false; cad = 0; tinta = 0; FIZ8.salveaza(); tabel(); };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && Math.abs(window.num(s) - corect) <= tol; };
  const camp = (k, corect, tol, w = 84) => { const s = st.v[k] || ""; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"}" inputmode="decimal" aria-label="${k}" style="width:${w}px">`; };
  function tabel() {
    const ns = [60, 90, 120], toate = ns.every((n) => st.m[n]), D = st.D / 1000;
    const sg = ns.map((n) => st.m[n] ? st.m[n] / 1000 * G / (n * Math.PI * D) : 0), med = sg.reduce((a, b) => a + b, 0) / 3, dlt = sg.reduce((a, b) => a + Math.abs(b - med), 0) / 3, eps = med ? dlt / med * 100 : 0;
    const okS = ns.every((n, i) => !st.m[n] || ok("s" + n, sg[i], 0.0006)), okT = toate && ns.every((n) => ok("s" + n, sg[ns.indexOf(n)], 0.0006)) && ok("med", med, 0.0006) && ok("d", dlt, 0.0003) && ok("e", eps, 0.6);
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0"><i>D</i> = ${fx(st.D, 2)} mm; <i>g</i> = 9,8 m/s²; σ = <i>Mg</i>/(<i>n</i>π<i>D</i>)</p>
      <div style="overflow-x:auto"><table class="tab"><thead><tr><th>n</th><th><i>M</i>, g</th><th>σ, N/m</th></tr></thead><tbody>`;
    ns.forEach((n, i) => { h += `<tr><td>${n}</td><td>${st.m[n] ? fx(st.m[n], 3) : "—"}</td><td>${st.m[n] ? camp("s" + n, sg[i], 0.0006) : "—"}</td></tr>`; });
    h += `</tbody></table></div>`;
    if (toate) h += `<div class="acts"><label>σ<sub>med</sub>, N/m ${camp("med", med, 0.0006)}</label><label>Δσ, N/m ${camp("d", dlt, 0.0003)}</label><label>ε, % ${camp("e", eps, 0.6)}</label></div>`;
    h += `<div class="acts"><button class="btn" data-k="vf">${TR("Verifică")}</button><button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button></div>
      <p class="small muted">${!toate ? TR("Fă toate cele trei măsurări (n = 60, 90 și 120) ca să poți completa calculele.") : !okT ? TR("Calculează σ = Mg/(nπD) cu M în kg și D în m, apoi σmed, Δσ (media abaterilor) și ε = Δσ : σmed · 100%.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { ns.forEach((n, i) => { if (st.m[n]) st.v["s" + n] = fx(sg[i], 4); }); if (toate) { st.v.med = fx(med, 4); st.v.d = fx(dlt, 4); st.v.e = fx(eps, 1); } tabel(); };
    if (okT && okS) { const [a, b2] = rezultat(med, dlt); incheiere(zona2, st, `<p>σ = (<b>${a} ± ${b2}</b>)&nbsp;N/m; ε = ${fx(eps, 1)}&nbsp;%</p>`, extra); }
    else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, (dt) => {
    const x = P.x; x.clearRect(0, 0, 640, 260);
    cutieR(x, 150, 10, 26, 150, 4, "rgba(90,168,255,.25)", C.ink); linie(x, 158, 160, 158, 182, C.ink, 2); linie(x, 168, 160, 168, 182, C.ink, 2);
    text(x, TR("biureta"), 196, 40, C.muted, "left", f11); text(x, `D = ${fx(st.D, 2)} mm`, 196, 176, C.ink, "left", f12);
    if (tinta && cad < tinta) { tc += dt; while (tc > 0.04 && cad < tinta) { tc -= 0.04; cad++; picaturi.push({ y: 186 }); } if (cad >= tinta) { const M = tinta * SIG * Math.PI * st.D / 1000 / G * 1000 * (1 + rnd1(-0.02, 0.02)); st.m[tinta] = Math.round(M * 1000) / 1000; FIZ8.salveaza(); setTimeout(tabel, 300); } }
    picaturi = picaturi.filter((q) => (q.y += 260 * dt) < 222); picaturi.forEach((q) => disc(x, 163, q.y, 3.5, C.sky));
    cutieR(x, 128, 196, 70, 34, 4, "rgba(90,168,255,.18)", C.ink); cutieR(x, 100, 232, 126, 12, 3, "#64748b", null);
    const n = +g("n").value, M = st.m[n];
    ecran1(x, 260, 214, M ? fx(M, 3) + " g" : tinta === n && cad < tinta ? fx(cad * SIG * Math.PI * st.D / G, 3) + " g" : "0,000 g", 110);
    text(x, TR("balanța"), 315, 206, C.muted, "center", f11);
    text(x, `${TR("picături")}: ${tinta === n ? cad : M ? n : 0} / ${n}`, 470, 110, C.ink, "center", "700 15px Inter, sans-serif");
  });
};

S.hero = (c) => {
  c.width = 640 * DPR; c.height = 480 * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const slab = "rgba(255,255,255,.35)", cy = "#7ee0f5";
  let t = 0;
  const desen = () => {
    x.clearRect(0, 0, 640, 480);
    // 1. câmpul a două sarcini de semne opuse: liniile pleacă de la + și intră în −
    const A = [150, 150], B = [450, 150];
    for (let k = -3; k <= 3; k++) {
      const h = k * 30;
      x.strokeStyle = "rgba(126,224,245,.45)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(A[0], A[1]); x.quadraticCurveTo(300, 150 + h * 2.4, B[0], B[1]); x.stroke();
      const u = ((t * 0.3 + (k + 3) * 0.14) % 1), px = (1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * 300 + u * u * B[0], py = (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * (150 + h * 2.4) + u * u * B[1];
      disc(x, px, py, 3, cy);
    }
    sarcina(x, A[0], A[1], 1, 20); sarcina(x, B[0], B[1], -1, 20);
    // 2. condensatorul plan: un electron pornește de la placa − și este accelerat spre placa +
    const X1 = 150, X2 = 470, Y1 = 330, Y2 = 440;
    placi(x, X1, Y1, X2, Y2, false, 10);
    for (let i = 0; i < 8; i++) sageata(x, X1 + 25 + i * 39, Y1 + 12, X1 + 25 + i * 39, Y2 - 12, "rgba(126,224,245,.55)", 2);
    const u = (t * 0.45) % 1, ey = Y2 - 14 - (Y2 - Y1 - 28) * u * u;
    disc(x, 310, ey, 7, "#5aa8ff"); text(x, "−", 310, ey + 4, "#fff", "center", "900 11px Inter, sans-serif");
    sageata(x, 310, ey, 310, ey - 30, "#ffd166", 3);
    x.fillStyle = "rgba(255,255,255,.82)"; x.font = "600 15px Inter, sans-serif"; x.textAlign = "left";
    x.fillText(window.I18N.T("câmpul a două sarcini"), 210, 270); x.fillText(window.I18N.T("câmpul condensatorului"), X2 - 170, Y1 - 30);
    linie(x, 0, 300, 640, 300, slab, 1, true);
  };
  if (redus()) { t = 0.8; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- 4.1 Conservarea sarcinii: contactul a două sfere identice ---------- */
S.contact = (el) => {
  const box = cutie(el, "Simulare: două sfere metalice identice se ating");
  indemn(box, "Alege sarcinile sferelor și apasă „Pune în contact”. Urmărește suma sarcinilor înainte și după contact.");
  const P = panza(box, 640, 360, "Două sfere metalice pe suporturi izolatoare, înainte și după contact");
  const r = afisaj(box, [["s1", "Suma înainte"], ["s2", "Suma după"], ["q", "Sarcina fiecărei sfere după"], ["n", "Electroni transferați"]]); Object.assign(r.n.style, { fontSize: "14px", lineHeight: "1.3", whiteSpace: "normal" });
  const ctl = controale(box, `${rng("q1", "q₁, nC", -8, 8, 1, 6)}${rng("q2", "q₂, nC", -8, 8, 1, -2)}<button class="btn" data-k="c">Pune în contact</button><button class="btn alt" data-k="r">Reia</button>`);
  const Q1 = ctl.querySelector('[data-k="q1"]'), Q2 = ctl.querySelector('[data-k="q2"]'), bC = ctl.querySelector('[data-k="c"]');
  const K = 640 / 1344, X1 = 190, D0 = 268, RS = 42, Y = 88;                      // sferele din fotografie, la scara pânzei
  let faza = 0, u = 0, a1 = 0, a2 = 0;                                            // 0: separate; 1: apropiere, contact, depărtare; 2: gata
  const reia = () => { faza = 0; u = 0; Q1.disabled = Q2.disabled = false; bC.disabled = false; };
  bC.onclick = () => { if (faza) return; a1 = +Q1.value; a2 = +Q2.value; faza = 1; u = 0; Q1.disabled = Q2.disabled = true; bC.disabled = true; };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const semne = (x, cx, q) => { const n = Math.min(8, Math.round(Math.abs(q))); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * PI2 / n; bila41(x, cx + 29 * Math.cos(a), Y + 29 * Math.sin(a), 8, Math.sign(q)); } };
  const fq = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), 1) + " nC";
  return bucla(P.c, (dt) => {
    const q1 = faza ? a1 : +Q1.value, q2 = faza ? a2 : +Q2.value, qf = (q1 + q2) / 2, tr = q1 - qf;   // tr > 0: sfera 1 primește electroni
    ctl.querySelector('[data-v="q1"]').textContent = (q1 > 0 ? "+" : "") + q1; ctl.querySelector('[data-v="q2"]').textContent = (q2 > 0 ? "+" : "") + q2;
    if (faza === 1) { u += dt; if (u >= 3) faza = 2; }
    const lin = (t) => t * t * (3 - 2 * t), ap = faza !== 1 ? 0 : u < .9 ? lin(u / .9) : u < 2.1 ? 1 : lin((3 - u) / .9), m = faza === 2 ? 1 : faza === 1 ? Math.max(0, Math.min(1, (u - .95) / 1.05)) : 0, dupa = m >= 1;
    const X2 = X1 + D0 - (D0 - 2 * RS + 1) * ap, x = P.x, bg = foto("masa41"), sf = foto("sferaS"), c1 = q1 - tr * m, c2 = q2 + tr * m;
    if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#24364a"; x.fillRect(0, 0, 640, 360); }
    for (const cx of [X2, X1]) { if (sf) x.drawImage(sf, cx - 126 * K, 80 * K, 260 * K, 642 * K); else { sfera(x, cx, Y, RS, "#e8f0ff", "#7b8aa8"); x.fillStyle = "#8fa0b5"; x.fillRect(cx - 6, Y + RS, 12, 170); } }
    semne(x, X1, c1); semne(x, X2, c2);
    if (ap === 1 && m > 0 && m < 1 && tr) { const s = tr > 0 ? -1 : 1, xm = (X1 + X2) / 2; for (let i = 0; i < 4; i++) { const w = ((u * 1.6 + i / 4) % 1) - .5; bila41(x, xm + s * w * 62, Y + (i % 2 ? 5 : -5), 6, -1); } textF(x, "trec electroni", xm, 156, "#8fd3ff", "center"); }
    const f = "800 17px Inter, system-ui, sans-serif", cl = (v) => Math.abs(v) < .05 ? "#fff" : v > 0 ? "#ffb3a8" : "#a9cdff"; if (ap < .5) { textF(x, fq(dupa ? qf : q1), X1, 156, cl(dupa ? qf : q1), "center", f); textF(x, fq(dupa ? qf : q2), X2, 156, cl(dupa ? qf : q2), "center", f); }
    textF(x, "1", X1, 26, "#fff", "center", f); textF(x, "2", X2, 26, "#fff", "center", f);
    if (ap < .3) textF(x, "suport izolator", X1 + 24, 215, "#dbe8ff", "left", "700 13px Inter, system-ui, sans-serif");
    r.s1.textContent = fq(q1 + q2); r.s2.textContent = dupa ? fq(2 * qf) : "—"; r.q.textContent = dupa ? fq(qf) : "—";
    r.n.textContent = dupa ? (tr === 0 ? "0" : sci(Math.abs(tr) * 1e-9 / QE) + " (" + TR(tr > 0 ? "de pe sfera 2 pe sfera 1" : "de pe sfera 1 pe sfera 2") + ")") : "—";
  });
};

/* ---------- 4.3 Lucrul câmpului omogen și potențialul ---------- */
S.potential = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lucrul câmpului electrostatic omogen");
  indemn(box, "Trage punctele A și B, alege drumul și apasă „Deplasează sarcina”. Lucrul câmpului depinde doar de potențialele punctelor A și B, nu și de drum.");
  const P = panza(box, 640, 300, "Câmp electric omogen între două plăci; sarcina de probă se deplasează din A în B");
  const r = afisaj(box, [["pa", "Potențialul în A"], ["pb", "Potențialul în B"], ["u", "Tensiunea U = φA − φB"], ["l", "Lucrul L = q₀U"]]); r.l.style.fontSize = "15px";
  const ctl = controale(box, `${rng("U", "Tensiunea dintre plăci, V", 50, 500, 50, 300)}${rng("q", "q₀, nC", -5, 5, 1, 2)}<label>Drumul <select data-k="d"><option value="0">drept</option><option value="1">frânt</option><option value="2">curb</option></select></label><button class="btn" data-k="go">Deplasează sarcina</button>`);
  const SU = ctl.querySelector('[data-k="U"]'), SQ = ctl.querySelector('[data-k="q"]'), SD = ctl.querySelector('[data-k="d"]');
  const XL = 90, XR = 550, YT = 34, YB = 268, D = 0.1, PXM = (XR - XL) / D;   // 10 cm între plăci
  let A = [170, 210], B = [440, 90], ag = null, u = -1;                     // u: partea parcursă din drum (−1 = sarcina stă în A)
  ctl.querySelector('[data-k="go"]').onclick = () => { u = 0; }; SD.addEventListener("change", () => { u = -1; });
  tragere(P, { start: (a, b) => { ag = Math.hypot(a - A[0], b - A[1]) < 22 ? A : Math.hypot(a - B[0], b - B[1]) < 22 ? B : null; if (ag) u = -1; return !!ag; },
    muta: (a, b) => { if (!ag) return; ag[0] = Math.max(XL + 12, Math.min(XR - 12, a)); ag[1] = Math.max(YT + 12, Math.min(YB - 12, b)); }, lasa: () => { ag = null; } });
  const loc = (d, t) => {                                                        // punctul de pe drum
    if (d === 0) return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
    if (d === 1) { const v = Math.abs(B[1] - A[1]), s = t * (v + Math.abs(B[0] - A[0])); return s < v ? [A[0], A[1] + Math.sign(B[1] - A[1]) * s] : [A[0] + Math.sign(B[0] - A[0]) * (s - v), B[1]]; }
    const k = 1 - t, C1 = [A[0] + 160, A[1] + 60], C2 = [B[0] - 200, B[1] - 80]; return [0, 1].map((i) => k ** 3 * A[i] + 3 * k * k * t * C1[i] + 3 * k * t * t * C2[i] + t ** 3 * B[i]);
  };
  return bucla(P.c, (dt) => {
    if (u >= 0 && u < 1) u = Math.min(1, u + dt / 2.4);
    const U = +SU.value, q0 = +SQ.value, E = U / D, phi = (px) => E * (XR - px) / PXM;   // placa − are potențialul 0
    ctl.querySelector('[data-v="U"]').textContent = U; ctl.querySelector('[data-v="q"]').textContent = (q0 > 0 ? "+" : "") + q0;
    const x = P.x, bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 300); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 300); }
    placi(x, XL, YT, XR, YB, true, 9);
    for (let i = 1; i < 10; i++) { const xx = XL + i * (XR - XL) / 10; linie(x, xx, YT + 4, xx, YB - 4, "rgba(255,209,102,.28)", 1, true); text(x, TR(Math.round(phi(xx)) + " V"), xx, YT + 14, "rgba(255,209,102,.9)", "center", "600 11px Inter, sans-serif"); }
    for (let j = 0; j < 5; j++) sageata(x, XL + 14, YT + 24 + j * 48, XL + 50, YT + 24 + j * 48, C.sky, 2.5);
    text(x, "E", XL + 56, YT + 52, C.sky, "left", "italic 700 18px 'Times New Roman', serif");
    // drumul de la A la B
    x.save(); x.strokeStyle = C.ok; x.lineWidth = 2.5; x.setLineDash([7, 5]); x.beginPath(); x.moveTo(A[0], A[1]);
    const d = +SD.value;
    if (d === 0) x.lineTo(B[0], B[1]);
    else if (d === 1) { x.lineTo(A[0], B[1]); x.lineTo(B[0], B[1]); }
    else x.bezierCurveTo(A[0] + 160, A[1] + 60, B[0] - 200, B[1] - 80, B[0], B[1]);
    x.stroke(); x.restore();
    const L = q0 * 1e-9 * (phi(A[0]) - phi(B[0]));
    // forța asupra sarcinii din A: F = q0E, spre placa − dacă q0 > 0
    const K = u < 0 ? A : loc(d, u); disc(x, B[0], B[1], 6, C.ink); if (u >= 0) disc(x, A[0], A[1], 6, C.ink);
    if (q0 !== 0) { const s = Math.sign(q0), l = (22 + 8 * Math.abs(q0)) * Math.min(1.4, U / 300); sageataF(x, K[0], K[1], K[0] + s * (12 + l), K[1], "#ffd166", 4.5); textF(x, "F", K[0] + s * (20 + l), K[1] - 8, "#ffd166", "center", "italic 700 17px 'Times New Roman', serif"); }
    bila41(x, K[0], K[1], 13, q0);
    if (u >= 0) { const Lp = q0 * 1e-9 * (phi(A[0]) - phi(K[0])); textF(x, "L = " + TR(Math.abs(Lp) < 1e-12 ? "0 J" : sci(Lp) + " J"), 320, 292, "#7ee787", "center", "800 16px Inter, system-ui, sans-serif"); }
    text(x, "A", A[0] - 18, A[1] - 14, C.ink, "center", "700 15px Inter, sans-serif"); text(x, "B", B[0] + 14, B[1] - 12, C.ink, "center", "700 15px Inter, sans-serif");
    text(x, "φ = " + TR(Math.round(phi(XL)) + " V"), XL - 6, YT - 10, "#ff9b8f", "left", "700 12px Inter, sans-serif"); text(x, "φ = 0", XR + 6, YT - 10, "#8fc2ff", "right", "700 12px Inter, sans-serif");
    r.pa.textContent = fmt(phi(A[0]), 1) + " V"; r.pb.textContent = fmt(phi(B[0]), 1) + " V"; r.u.textContent = fmt(phi(A[0]) - phi(B[0]), 1) + " V";
    r.l.textContent = L === 0 ? "0 J" : sci(L) + " J";
  });
};

/* ---------- 4.4* Conductorul în câmp electrostatic ---------- */
S.conductor = (el) => {
  const C = culori(), box = cutie(el, "Simulare: conductorul în câmpul electrostatic");
  indemn(box, "Apasă „Pornește câmpul din nou” și urmărește electronii: ei se deplasează spre stânga până când câmpul din interior devine nul. În modul „sferă încărcată” urmărește graficele E(r) și φ(r).");
  const P = panza(box, 640, 300, "O sferă metalică în câmp electric exterior și graficele intensității și potențialului");
  const r = afisaj(box, [["ei", "E în interiorul conductorului"], ["es", "E la suprafață"], ["ph", "Potențialul conductorului"]]);
  const ctl = controale(box, `<label>Situația <select data-k="m"><option value="0">sferă neîncărcată în câmp exterior</option><option value="1">sferă încărcată (grafice)</option></select></label>${rng("e", "E₀ (câmpul exterior), kV/m", 0, 10, 1, 6)}${rng("q", "q, nC", 1, 20, 1, 10)}<button class="btn" data-k="go">Pornește câmpul din nou</button>`);
  const SM = ctl.querySelector('[data-k="m"]'), SE = ctl.querySelector('[data-k="e"]'), SQ = ctl.querySelector('[data-k="q"]');
  const CX = 320, CY = 150, RR = 62;
  const GO = ctl.querySelector('[data-k="go"]'); GO.onclick = () => { u = -0.35; };
  /* câmpul rezultant (secțiune): câmpul exterior plus câmpul sarcinilor induse; f = partea sarcinilor deja deplasate */
  const camp = (px, py, f) => {
    const dx = (px - CX) / RR, dy = (py - CY) / RR, r2 = dx * dx + dy * dy;
    if (r2 < 1) return [1 - f, 0];
    const r5 = Math.pow(r2, 2.5);
    return [1 + f * (3 * dx * dx - r2) / r5, f * (3 * dx * dy) / r5];
  };
  const linia = (y0, f) => {                       // jumătatea stângă a unei linii de câmp; dreapta se obține prin simetrie
    let px = 0, py = y0; const L = [[px, py]];
    for (let k = 0; k < 400; k++) {
      const [ex, ey] = camp(px, py, f), n = Math.hypot(ex, ey); if (n < 0.03) break;
      px += 2 * ex / n; py += 2 * ey / n;
      if (f > 0.97 && Math.hypot(px - CX, py - CY) <= RR) break;
      L.push([px, py]); if (px >= CX) break;
    }
    return L;
  };
  // electronii liberi: fiecare pleacă de lângă un ion pozitiv de pe fața dreaptă și ajunge pe fața stângă
  const NE = 9, el0 = Array.from({ length: NE }, (_, i) => { const h = (i - (NE - 1) / 2) * 0.2, c = Math.sqrt(1 - h * h); return { x: (RR - 12) * c, y: (RR - 12) * h, f: i * 1.7 }; });
  let tt = 0;
  let u = 0;
  return bucla(P.c, (dt) => {
    const mod = +SM.value, E0 = +SE.value * 1000, q = +SQ.value * 1e-9, x = P.x;
    ctl.querySelector('[data-v="e"]').textContent = SE.value; ctl.querySelector('[data-v="q"]').textContent = SQ.value;
    SE.closest("label").style.display = mod ? "none" : ""; SQ.closest("label").style.display = mod ? "" : "none";
    GO.style.display = mod ? "none" : ""; tt += dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 300); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 300); }
    if (mod === 0) {
      u = E0 > 0 ? Math.min(1, u + dt * 0.45) : Math.max(0, u - dt * 1.2);
      const f = u <= 0 ? 0 : u * u * (3 - 2 * u), a = E0 > 0 ? 0.4 + 0.5 * E0 / 10000 : 0, sf = foto("sferaM");
      if (sf) x.drawImage(sf, CX - RR, CY - RR, 2 * RR, 2 * RR); else sfera(x, CX, CY, RR, "#e8f0ff", "#7b8aa8");
      if (E0 > 0) for (let j = -6; j <= 6; j++) {
        const L = linia(CY + j * 23 + (j ? 0 : 0.01), f), D = L.map(([p, q]) => [2 * CX - p, q]).reverse();
        [L, D].forEach((T, k) => {
          x.strokeStyle = `rgba(126,224,245,${a.toFixed(2)})`; x.lineWidth = 2; x.beginPath();
          let sus = false; T.forEach(([p, q]) => { const ins = Math.hypot(p - CX, q - CY) < RR; if (ins && f > 0.9) { sus = false; return; } sus ? x.lineTo(p, q) : x.moveTo(p, q); sus = true; }); x.stroke();
          const n = k ? T.length - 34 : 34; if (n > 0 && T[n + 3]) sageata(x, T[n][0], T[n][1], T[n + 3][0] + 2, T[n + 3][1], `rgba(126,224,245,${Math.min(1, a + 0.15).toFixed(2)})`, 2);
        });
      }
      const nv = E0 > 0 || u > 0 ? Math.max(3, Math.round(3 + 6 * E0 / 10000)) : 0, el1 = el0.slice(Math.floor((NE - nv) / 2), Math.floor((NE - nv) / 2) + nv);
      el1.forEach((p) => { if (f > 0) bila41(x, CX + p.x, CY + p.y, 8, 1); });
      el1.forEach((p) => { if (f > 0) bila41(x, CX + p.x * (1 - 2 * f) + Math.sin(tt * 7 + p.f) * 1.2, CY + p.y + Math.cos(tt * 6 + p.f) * 1.2, 7, -1); });
      const Ei = E0 * (1 - f) / 1000;
      textF(x, Ei < 0.05 ? "E = 0" : "E = " + TR(fmt(Ei, 1) + " kV/m"), CX, Ei < 0.05 ? CY + 6 : CY + RR + 22, "#fff", "center", Ei < 0.05 ? "italic 700 20px 'Times New Roman', serif" : "800 13px Inter, system-ui, sans-serif");
      if (E0 > 0) { sageataF(x, 24, 22, 84, 22, "#7ee0f5", 4); textF(x, "E₀", 94, 28, "#7ee0f5", "left", "italic 700 18px 'Times New Roman', serif"); }
      r.ei.textContent = Ei < 0.05 ? "0" : fmt(Ei, 1) + " kV/m"; r.es.textContent = !E0 ? "0" : f > 0.99 ? TR("perpendicular pe suprafață") : TR("se schimbă"); r.ph.textContent = f > 0.99 || !E0 ? TR("același în toate punctele") : TR("se schimbă");
      r.es.style.fontSize = E0 ? "13px" : ""; r.ph.style.fontSize = "13px";
    } else {
      // graficele E(r) și φ(r) pentru o sferă încărcată de rază R = 10 cm
      const R = 0.1, X0 = 70, W = 230, H = 190, Y0 = 250, rM = 0.4, Ek = KC * q / (R * R), Pk = KC * q / R;
      const grafic = (ox, titlu, f, max, unit) => {
        linie(x, ox, Y0, ox + W + 10, Y0, C.ink, 1.5); linie(x, ox, Y0, ox, Y0 - H - 10, C.ink, 1.5);
        text(x, titlu, ox + 6, Y0 - H - 14, C.ink, "left", "italic 700 16px 'Times New Roman', serif"); text(x, "r", ox + W + 16, Y0 + 5, C.ink, "left", "italic 700 16px 'Times New Roman', serif");
        x.fillStyle = "rgba(200,212,230,.16)"; x.fillRect(ox, Y0 - H, W * R / rM, H); const xR = ox + W * R / rM; linie(x, xR, Y0, xR, Y0 - H, C.line, 1, true); text(x, "R", xR, Y0 + 18, C.muted, "center", "italic 700 14px 'Times New Roman', serif");
        x.strokeStyle = C.acc; x.lineWidth = 3; x.beginPath();
        for (let i = 0; i <= W; i++) { const rr = i / W * rM, v = f(rr) / max, yy = Y0 - H * v; i ? x.lineTo(ox + i, yy) : x.moveTo(ox, yy); }
        x.stroke(); text(x, TR(sci(max) + " " + unit), ox + W * R / rM + 8, Y0 - H + 4, C.muted, "left", "600 11px Inter, sans-serif");
      };
      // E sare la suprafață de la 0 la kq/R² (linia verticală arată saltul)
      grafic(X0, "E", (rr) => (rr < R ? 0 : KC * q / (rr * rr)), Ek, "V/m");
      linie(x, X0 + W * R / rM, Y0, X0 + W * R / rM, Y0 - H, C.acc, 1.5, true);
      grafic(X0 + 290, "φ", (rr) => (rr < R ? Pk : KC * q / rr), Pk, "V");
      r.es.style.fontSize = r.ph.style.fontSize = ""; r.ei.textContent = "0"; r.es.textContent = sci(Ek) + " V/m"; r.ph.textContent = sci(Pk) + " V";
    }
  });
};

/* ---------- 4.5* Dielectricul în câmp electrostatic ---------- */
S.dielectric = (el) => {
  const C = culori(), box = cutie(el, "Simulare: polarizarea dielectricului");
  indemn(box, "Alege dielectricul și câmpul exterior. Moleculele polare se rotesc, iar cele nepolare se întind puțin. O parte din linii se termină pe sarcinile legate, de aceea câmpul din dielectric este mai slab de εr ori.");
  const P = panza(box, 640, 290, "Dielectric între armăturile unui condensator");
  const r = afisaj(box, [["e0", "Câmpul exterior E₀"], ["er", "Permitivitatea εr"], ["e", "Câmpul în dielectric E = E₀/εr"]]);
  const MED = [["aer", 1.0006], ["petrol", 2.1], ["sticlă", 7], ["alcool", 25.8], ["apă", 81]];
  const ctl = controale(box, `<label>Dielectricul <select data-k="m">${MED.map(([n, e], i) => `<option value="${i}"${i === 4 ? " selected" : ""}>${n} (εr = ${fmt(e, e < 2 ? 4 : 1)})</option>`).join("")}</select></label>${rng("e", "E₀, kV/m", 0, 10, 1, 6)}<button class="btn" data-k="go">Pornește câmpul din nou</button>`);
  const SM = ctl.querySelector('[data-k="m"]'), SE = ctl.querySelector('[data-k="e"]');
  const XA = 60, XB = 580, X1 = 180, X2 = 460, Y1 = 22, Y2 = 248;                  // armăturile și dielectricul
  const TINT = [null, "rgba(255,214,120,.16)", "rgba(126,224,220,.10)", "rgba(200,190,255,.14)", "rgba(90,170,255,.22)"];
  const mol = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) mol.push({ x: 224 + i * 48, y: 52 + j * 55, a: 0.7 + ((i * 7 + j * 11) % 12) * 0.5, f: i * 2.1 + j });
  let u = 0, kv = 4; ctl.querySelector('[data-k="go"]').onclick = () => { u = -0.35; };
  return bucla(P.c, (dt, now) => {
    const k = +SM.value, er = MED[k][1], E0 = +SE.value, x = P.x, polar = k >= 3;
    ctl.querySelector('[data-v="e"]').textContent = E0; if (k !== kv) { kv = k; u = -0.15; }
    u = E0 > 0 ? Math.min(1, u + dt * 0.5) : Math.max(0, u - dt * 1.2);
    const f = u <= 0 ? 0 : u * u * (3 - 2 * u), ef = 1 - (1 - 1 / er) * f, E = E0 * ef;    // câmpul scade pe măsură ce dielectricul se polarizează
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 290); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 290); }
    cutieR(x, XA - 12, 16, 12, 238, 3, "#d8322f", "#ffc4bb"); cutieR(x, XB, 16, 12, 238, 3, "#2f6fd0", "#b9d6ff");
    if (k) { x.fillStyle = TINT[k]; x.fillRect(X1, Y1, X2 - X1, Y2 - Y1); const sp = foto("placaS"); if (sp) x.drawImage(sp, X1, Y1, X2 - X1, Y2 - Y1); }
    // liniile: o parte trec prin dielectric, celelalte se termină pe sarcinile legate „−” și pornesc din nou de pe „+”
    const N = 2 * E0, tr = k ? Math.round(N * ef) : N;
    for (let i = 0; i < N; i++) {
      const y = 34 + (i + 0.5) * 204 / N, trece = Math.floor((i + 1) * tr / N) > Math.floor(i * tr / N);
      text(x, "+", XA - 6, y + 5, "#fff", "center", "900 12px Inter, sans-serif"); text(x, "−", XB + 6, y + 4, "#fff", "center", "900 12px Inter, sans-serif");
      if (trece) { linie(x, XA, y, XB, y, "rgba(126,224,245,.75)", 1.8); sageata(x, 312, y, 322, y, "#7ee0f5", 1.8); }
      else { linie(x, XA, y, X1, y, "rgba(126,224,245,.75)", 1.8); linie(x, X2, y, XB, y, "rgba(126,224,245,.75)", 1.8); }
      sageata(x, 112, y, 122, y, "#7ee0f5", 1.8); sageata(x, 522, y, 532, y, "#7ee0f5", 1.8);
    }
    if (k) mol.forEach((m) => {
      const zg = Math.sin(now / 500 + m.f);
      if (polar) {
        const o = E0 ? f * (0.75 + 0.02 * E0) : 0, d = ((-m.a + Math.PI) % PI2 + PI2) % PI2 - Math.PI, a = m.a + d * o + zg * 0.22 * (1 - 0.5 * o), c = Math.cos(a) * 9, s = Math.sin(a) * 9;
        linie(x, m.x - c, m.y - s, m.x + c, m.y + s, "#dfe7f5", 4); bila41(x, m.x - c, m.y - s, 7, -1); bila41(x, m.x + c, m.y + s, 7, 1);
      } else {
        const s = f * (1.5 + 0.35 * E0);                 // nucleul spre dreapta, norul electronic spre stânga
        x.beginPath(); x.ellipse(m.x - s, m.y, 16 + s * 0.6, 15, 0, 0, PI2); x.fillStyle = "rgba(91,155,255,.42)"; x.fill(); x.strokeStyle = "#a9ccff"; x.lineWidth = 1.5; x.stroke(); bila41(x, m.x + s, m.y, 6, 1);
      }
    });
    if (k) for (let i = 0; i < N; i++) if (!(Math.floor((i + 1) * tr / N) > Math.floor(i * tr / N))) { const y = 34 + (i + 0.5) * 204 / N; bila41(x, X1 + 8, y, 6, -1); bila41(x, X2 - 8, y, 6, 1); }
    if (E0) { textF(x, "E₀ = " + TR(E0 + " kV/m"), 120, 276, "#7ee0f5", "center", "800 13px Inter, system-ui, sans-serif"); textF(x, "E = " + TR(fmt(E, E < 1 ? 3 : 1) + " kV/m"), 320, 276, "#ffd166", "center", "800 14px Inter, system-ui, sans-serif"); }
    r.e0.textContent = fmt(E0, 0) + " kV/m"; r.er.textContent = fmt(er, er < 2 ? 4 : 1); r.e.textContent = fmt(E, E < 1 ? 3 : 1) + " kV/m";
  });
};

/* ---------- 4.6 Condensatorul plan ---------- */
/* baterie desenată cu volum: borna „+” sus */
function baterie46(x, cx, cy, eticheta) {
  const g = x.createLinearGradient(cx - 19, 0, cx + 19, 0); [["#2a3346", 0], ["#8794ad", .35], ["#3a455d", .7], ["#151b29", 1]].forEach(([c, p]) => g.addColorStop(p, c));
  cutieR(x, cx - 7, cy - 46, 14, 10, 3, "#d9dee8", null); x.fillStyle = g; cutieR(x, cx - 19, cy - 38, 38, 76, 5, g, "rgba(5,14,40,.6)");
  const h = x.createLinearGradient(cx - 19, 0, cx + 19, 0); [["#7a3a08", 0], ["#ffb35c", .35], ["#b4600f", 1]].forEach(([c, p]) => h.addColorStop(p, c)); cutieR(x, cx - 19, cy - 38, 38, 24, 5, h, null);
  textF(x, "+", cx, cy - 20, "#fff", "center", "900 17px Inter, sans-serif"); textF(x, "−", cx, cy + 32, "#fff", "center", "900 17px Inter, sans-serif"); if (eticheta) textF(x, eticheta, cx, cy + 6, "#fff", "center", "800 12px Inter, system-ui, sans-serif");
}
S.condensator = (el) => {
  const C = culori(), box = cutie(el, "Simulare: capacitatea condensatorului plan");
  indemn(box, "Schimbă aria armăturilor, distanța dintre ele, dielectricul și tensiunea. Apoi deconectează sursa: sarcina nu se mai schimbă, dar tensiunea se schimbă.");
  const P = panza(box, 640, 300, "Condensator plan conectat la o sursă de tensiune");
  const r = afisaj(box, [["c", "Capacitatea C = ε₀εrS/d"], ["q", "Sarcina q = CU"], ["u", "Tensiunea U = q/C"], ["e", "Intensitatea E = U/d"]]);
  const MED = [["aer", 1], ["parafină", 2.2], ["porțelan", 5], ["sticlă", 7]], TINT = [null, "245,240,220", "255,250,240", "126,224,210"];
  const ctl = controale(box, `<label>Sursa <select data-k="k"><option value="1">conectată</option><option value="0">deconectată</option></select></label>${rng("s", "S, cm²", 50, 400, 10, 200)}${rng("d", "d, mm", 1, 10, 0.5, 4)}<label>Dielectricul <select data-k="m">${MED.map(([n, e], i) => `<option value="${i}">${n} (εr = ${fmt(e, 1)})</option>`).join("")}</select></label>${rng("u", "U, V", 0, 200, 10, 100)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`); let q = 0, sw = 1, tt = 0;
  return bucla(P.c, (dt) => {
    const S2 = +g("s").value * 1e-4, d = +g("d").value * 1e-3, m = +g("m").value, er = MED[m][1], leg = g("k").value === "1", Cc = EPS0 * er * S2 / d;
    if (leg) q = Cc * +g("u").value; g("u").disabled = !leg; g("u").closest("label").style.opacity = leg ? "" : ".45";
    const U = q / Cc, E = U / d, x = P.x; sw += ((leg ? 1 : 0) - sw) * Math.min(1, dt * 8); tt += dt;
    ["s", "d", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(+g(k).value, k === "d" ? 1 : 0)));
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 300); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 300); }
    const Lp = 110 + 210 * Math.sqrt(S2 / 0.04), k = Math.sqrt(S2 / 0.04), DX = 24 + 34 * k, DY = 14 + 20 * k, gap = 18 + 12.5 * d * 1000, X1 = 235 - (Lp + DX) / 2, X2 = X1 + Lp, Y1 = 162 - gap / 2 + DY / 4, Y2 = Y1 + gap;
    const placa = (y, c1, c2, c3) => { const f = (p, c) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = c; x.fill(); };
      const gr = x.createLinearGradient(X1, y, X2 + DX, y - DY); gr.addColorStop(0, c1); gr.addColorStop(.45, "#f3f6fb"); gr.addColorStop(1, c2); f([[X1, y], [X2, y], [X2 + DX, y - DY], [X1 + DX, y - DY]], gr); f([[X1, y], [X2, y], [X2, y + 7], [X1, y + 7]], c3); f([[X2, y], [X2 + DX, y - DY], [X2 + DX, y - DY + 7], [X2, y + 7]], c2); };
    // firele și sursa
    const YS = Y1 - DY / 2 + 3, YJ = Y2 - DY / 2 + 3, XF = X2 + DX / 2; [[4, "rgba(5,14,40,.6)"], [0, "#c9d3e6"]].forEach(([p, c]) => { const w = 3 + p; linie(x, XF, YS, 470, YS, c, w); linie(x, 470, YS, 470, 40, c, w); linie(x, 470, 40, 500, 40, c, w); linie(x, 540, 40, 590, 40, c, w); linie(x, 590, 40, 590, 106, c, w); linie(x, 590, 188, 590, 270, c, w); linie(x, 590, 270, 470, 270, c, w); linie(x, 470, 270, 470, YJ, c, w); linie(x, 470, YJ, XF, YJ, c, w); linie(x, 500, 40, 500 + 40 * Math.cos((1 - sw) * 0.75), 40 - 40 * Math.sin((1 - sw) * 0.75), p ? c : "#ffd166", w + 1); });
    disc(x, 500, 40, 4.5, "#ffd166"); disc(x, 540, 40, 4.5, "#ffd166"); baterie46(x, 590, 150, leg ? TR(fmt(U, 0) + " V") : "");
    placa(Y2, "#8fb4ea", "#2f5fa8", "#2f6fd0");
    if (m) { const t = TINT[m], a = m === 3 ? .22 : .5; x.fillStyle = `rgba(${t},${a})`; x.beginPath(); x.moveTo(X1, Y1 + 7); x.lineTo(X2, Y1 + 7); x.lineTo(X2, Y2); x.lineTo(X1, Y2); x.fill(); x.fillStyle = `rgba(${t},${a * .7})`; x.beginPath(); x.moveTo(X2, Y1 + 7); x.lineTo(X2 + DX, Y1 + 7 - DY); x.lineTo(X2 + DX, Y2 - DY); x.lineTo(X2, Y2); x.fill(); x.strokeStyle = `rgba(${t},.9)`; x.lineWidth = 1.2; x.strokeRect(X1, Y1 + 7, Lp, gap - 7); }
    if (E > 1) { const n = Math.max(2, Math.min(15, Math.round(Math.sqrt(E / 1000)) + 1)); for (let i = 0; i < n; i++) { const xx = X1 + 14 + i * (Lp - 28) / (n - 1); sageata(x, xx, Y1 + 9, xx, Y2 - 2, m === 1 || m === 2 ? "#0f6f93" : "#7ee0f5", 2.2); } }
    placa(Y1, "#f0a49b", "#a3322c", "#d8322f");
    const n = q > 0 ? Math.max(1, Math.min(16, Math.round(4 * (Math.log10(q) + 10)))) : 0;             // numărul de semne crește cu sarcina
    for (let i = 0; i < n; i++) { const f = (i + .5) / n, xx = X1 + 12 + f * (Lp - 24) + DX * (i % 2 ? .62 : .3), yo = DY * (i % 2 ? .62 : .3); bila41(x, xx, Y1 - yo, 6, 1); bila41(x, X1 + 12 + f * (Lp - 24), Y2 + 14, 6, -1); }
    linieF(x, X1 - 16, Y1 + 7, X1 - 16, Y2, "#fff", 2); linieF(x, X1 - 21, Y1 + 7, X1 - 11, Y1 + 7, "#fff", 2); linieF(x, X1 - 21, Y2, X1 - 11, Y2, "#fff", 2); textF(x, "d", X1 - 28, (Y1 + Y2) / 2 + 8, "#fff", "center", "italic 700 18px 'Times New Roman', serif");
    textF(x, "S", X1 + DX + Lp / 2, Y1 - DY + -8, "#fff", "center", "italic 700 18px 'Times New Roman', serif");
    textF(x, "U = " + TR(fmt(U, U < 10 ? 1 : 0) + " V"), 235, 288, "#ffd166", "center", "800 15px Inter, system-ui, sans-serif");
    r.c.textContent = sci(Cc) + " F"; r.q.textContent = sci(q) + " C"; r.u.textContent = fmt(U, U < 10 ? 1 : 0) + " V"; r.e.textContent = sci(E) + " V/m"; [r.c, r.q, r.e].forEach((o) => { o.style.fontSize = "15px"; });
  });
};

/* ---------- 4.6 c* Gruparea condensatoarelor ---------- */
S.grupare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: gruparea condensatoarelor în paralel și în serie");
  indemn(box, "Alege capacitățile și modul de grupare. La gruparea în paralel tensiunea este aceeași, iar la gruparea în serie sarcina este aceeași.");
  const P = panza(box, 640, 290, "Două condensatoare grupate în paralel sau în serie, conectate la o sursă");
  const r = afisaj(box, [["c", "Capacitatea echivalentă"], ["q", "Sarcinile q₁ și q₂"], ["u", "Tensiunile U₁ și U₂"]]);
  const ctl = controale(box, `${rng("c1", "C₁, μF", 1, 10, 1, 2)}${rng("c2", "C₂, μF", 1, 10, 1, 6)}${rng("u", "U, V", 2, 24, 2, 12)}<label>Gruparea <select data-k="m"><option value="p">în paralel</option><option value="s">în serie</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), IT = "italic 700 19px 'Times New Roman', serif", B = "800 13px Inter, system-ui, sans-serif";
  return bucla(P.c, () => {
    const c1 = +g("c1").value, c2 = +g("c2").value, U = +g("u").value, par = g("m").value === "p", x = P.x;
    ["c1", "c2", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const Ce = par ? c1 + c2 : c1 * c2 / (c1 + c2), q1 = par ? c1 * U : Ce * U, q2 = par ? c2 * U : Ce * U, U1 = q1 / c1, U2 = q2 / c2;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 290); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 290); }
    const fir = (L) => { linieF(x, L[0], L[1], L[2], L[3], "#c9d3e6", 3); }, nr = (q) => Math.max(1, Math.round(9 * Math.sqrt(q / 240))), W = (c) => 36 + 7 * c;     // armăturile sunt mai late la capacitate mai mare
    if (par) {
      [[80, 40, 460, 40], [80, 236, 460, 236], [80, 40, 80, 100], [80, 178, 80, 236]].forEach(fir);
      [[235, c1, q1, "C₁", "q₁"], [460, c2, q2, "C₂", "q₂"]].forEach(([cx, c, q, e, eq1]) => {
        fir([cx, 40, cx, 122]); fir([cx, 152, cx, 236]); const w = W(c), n = nr(q); cutieR(x, cx - w / 2, 118, w, 8, 3, "#d8322f", "#ffc4bb"); cutieR(x, cx - w / 2, 150, w, 8, 3, "#2f6fd0", "#b9d6ff");
        for (let i = 0; i < n; i++) { const xx = cx + (i - (n - 1) / 2) * Math.min(12, (w - 8) / n); bila41(x, xx, 110, 5.5, 1); bila41(x, xx, 166, 5.5, -1); }
        textF(x, e, cx + 58, 128, "#fff", "left", IT); textF(x, eq1 + " = " + TR(fmt(q, 0) + " μC"), cx + 58, 150, "#ffd166", "left", B);
      });
      textF(x, "aceeași tensiune U", 340, 272, "#7ee787", "center", "800 15px Inter, system-ui, sans-serif");
    } else {
      [[80, 100, 80, 90], [80, 90, 600, 90], [600, 90, 600, 236], [600, 236, 80, 236], [80, 178, 80, 236]].forEach(fir);
      [[250, c1, U1, "C₁", "U₁"], [450, c2, U2, "C₂", "U₂"]].forEach(([cx, c, u, e, eu], i) => {
        const h = W(c), n = nr(q1); if (bg) x.drawImage(bg, (cx - 10) * bg.width / 640, 80 * bg.height / 290, 20 * bg.width / 640, 20 * bg.height / 290, cx - 10, 80, 20, 20);
        cutieR(x, cx - 18, 90 - h / 2, 8, h, 3, "#d8322f", "#ffc4bb"); cutieR(x, cx + 10, 90 - h / 2, 8, h, 3, "#2f6fd0", "#b9d6ff");
        for (let k = 0; k < n; k++) { const y = 90 + (k - (n - 1) / 2) * Math.min(12, (h - 8) / n); bila41(x, cx - 25, y, 5.5, 1); bila41(x, cx + 25, y, 5.5, -1); }
        textF(x, e, cx, 168, "#fff", "center", IT); textF(x, eu + " = " + TR(fmt(u, 2) + " V"), cx, 192, "#ffd166", "center", B);
      });
      textF(x, "aceeași sarcină q", 340, 272, "#7ee787", "center", "800 15px Inter, system-ui, sans-serif");
    }
    baterie46(x, 80, 140, TR(U + " V"));
    r.c.textContent = fmt(Ce, 2) + " μF"; r.q.textContent = fmt(q1, 1) + " μC; " + fmt(q2, 1) + " μC"; r.u.textContent = fmt(U1, 2) + " V; " + fmt(U2, 2) + " V"; [r.q, r.u].forEach((o) => { o.style.fontSize = "14px"; });
  });
};

/* ---------- 4.7 Energia condensatorului ---------- */
S.energieC = (el) => {
  const C = culori(), box = cutie(el, "Simulare: energia câmpului condensatorului");
  indemn(box, "Încarcă condensatorul, apoi descarcă-l prin tubul blițului. Energia acumulată este egală cu aria triunghiului de sub graficul U(q). Descărcarea este arătată mult încetinit.");
  const P = panza(box, 640, 300, "Graficul tensiunii în funcție de sarcină la încărcarea condensatorului și tubul unui bliț");
  const r = afisaj(box, [["q", "Sarcina q"], ["u", "Tensiunea U"], ["w", "Energia W = CU²/2"]]);
  const ctl = controale(box, `${rng("c", "C, μF", 100, 500, 50, 300)}${rng("u", "U, V", 100, 300, 20, 300)}<button class="btn" data-k="i">Încarcă</button><button class="btn warm" data-k="d">Descarcă prin tub</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), IT = "italic 700 18px 'Times New Roman', serif", B = "800 14px Inter, system-ui, sans-serif";
  let f = 0, st = 1, lum = 0, Wd = 0, tw = 0;     // f: fracțiunea din sarcina maximă; st: 1 se încarcă, −1 se descarcă; Wd: energia cedată
  g("i").onclick = () => { st = 1; tw = 0; }; g("d").onclick = () => { if (f > 0.02) { Wd = 0.5 * (+g("c").value * 1e-6) * Math.pow(f * +g("u").value, 2); st = -1; tw = 5; } };
  g("c").oninput = g("u").oninput = () => { f = 0; st = 1; tw = 0; };
  return bucla(P.c, (dt) => {
    const Cc = +g("c").value * 1e-6, Um = +g("u").value, x = P.x;
    ctl.querySelector('[data-v="c"]').textContent = g("c").value; ctl.querySelector('[data-v="u"]').textContent = Um;
    if (st === 1) { f = Math.min(1, f + dt * 0.5); if (f >= 1) st = 0; }
    if (st === -1) { f = Math.max(0, f - dt * 1.1); lum = Math.min(1, 0.45 + 0.55 * Wd / 13.5) * Math.min(1, f * 2.5); if (f <= 0) st = 0; } else { lum = Math.max(0, lum - dt * 3); tw = Math.max(0, tw - dt); }
    const U = f * Um, q = Cc * U, W = q * U / 2, bg = foto("fond41");
    if (bg) x.drawImage(bg, 0, 0, 640, 300); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 300); }
    const X0 = 52, Y0 = 256, GW = 270, GH = 200, sx = GW / 0.15, sy = GH / 300;             // scara: 0,15 C și 300 V
    linieF(x, X0, Y0, X0 + GW + 14, Y0, "#e8f0ff", 1.6); linieF(x, X0, Y0, X0, Y0 - GH - 14, "#e8f0ff", 1.6);
    textF(x, "U, V", X0 - 4, Y0 - GH - 22, "#fff", "left", "700 13px Inter, sans-serif"); textF(x, "q, C", X0 + GW + 12, Y0 - 10, "#fff", "center", "700 13px Inter, sans-serif");
    for (let i = 1; i <= 3; i++) { text(x, String(i * 100), X0 - 7, Y0 - i * 100 * sy + 4, "#b9c6de", "right", "600 11px Inter, sans-serif"); text(x, fmt(i * 0.05, 2), X0 + i * 0.05 * sx, Y0 + 16, "#b9c6de", "center", "600 11px Inter, sans-serif"); linie(x, X0, Y0 - i * 100 * sy, X0 + GW, Y0 - i * 100 * sy, "rgba(255,255,255,.12)", 1); linie(x, X0 + i * 0.05 * sx, Y0, X0 + i * 0.05 * sx, Y0 - GH, "rgba(255,255,255,.12)", 1); }
    linie(x, X0, Y0, X0 + Cc * Um * sx, Y0 - Um * sy, "rgba(126,224,245,.55)", 1.5, true);
    if (q > 0) { const xx = X0 + q * sx, yy = Y0 - U * sy; x.fillStyle = "rgba(255,154,77,.45)"; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(xx, yy); x.lineTo(xx, Y0); x.closePath(); x.fill(); linieF(x, X0, Y0, xx, yy, "#7ee0f5", 3); disc(x, xx, yy, 5, "#fff"); textF(x, "W = " + TR(fmt(W, 1) + " J"), xx + 10, Math.min(Y0 - 12, yy + (Y0 - yy) * 0.6), "#ffd166", "left", B); }
    // tubul blițului și condensatorul
    const TX = 404, TY = 18, TW = 212, TH = 119, a = foto("tubS"), b = foto("tubA");
    [[404, 98, 388, 98], [388, 98, 388, 214], [388, 214, 488, 214], [616, 57, 630, 57], [630, 57, 630, 214], [630, 214, 532, 214]].forEach((L) => linieF(x, ...L, "#c9d3e6", 3));
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(TX, TY, TW, TH, 10); else x.rect(TX, TY, TW, TH); x.clip(); x.fillStyle = "#05080f"; x.fillRect(TX, TY, TW, TH); if (a) x.drawImage(a, TX, TY, TW, TH); if (b && lum > 0.01) { x.globalAlpha = lum; x.drawImage(b, TX, TY, TW, TH); } x.restore();
    if (lum > 0.02) { const gl = x.createRadialGradient(510, 78, 6, 510, 78, 60 + 120 * lum); gl.addColorStop(0, `rgba(225,235,255,${(0.6 * lum).toFixed(2)})`); gl.addColorStop(1, "rgba(150,180,255,0)"); x.fillStyle = gl; x.fillRect(330, 0, 310, 260); }
    cutieR(x, 486, 172, 9, 84, 3, "#2f6fd0", "#b9d6ff"); cutieR(x, 525, 172, 9, 84, 3, "#d8322f", "#ffc4bb");
    const n = Math.round(7 * Math.sqrt(q / 0.15) * (q > 0 ? 1 : 0)); for (let i = 0; i < n; i++) { const y = 214 + (i - (n - 1) / 2) * 11.5; bila41(x, 479, y, 5.5, -1); bila41(x, 541, y, 5.5, 1); }
    if (U > 5) for (let i = -1; i <= 1; i++) sageata(x, 522, 214 + i * 26, 498, 214 + i * 26, "#7ee0f5", 2);
    textF(x, "U = " + TR(fmt(U, 0) + " V"), 510, 276, "#fff", "center", B);
    if (tw > 0 && st !== 1) textF(x, TR("energia cedată") + ": " + TR(fmt(Wd, 1) + " J"), 510, 156, "#ffd166", "center", B);
    r.q.textContent = fmt(q, 3) + " C"; r.u.textContent = fmt(U, 0) + " V"; r.w.textContent = fmt(W, 1) + " J";
  });
};

/* ---------- 4.8 Suprafețele echipotențiale ---------- */
S.echipot = (el) => {
  const C = culori(), box = cutie(el, "Simulare: suprafețele echipotențiale");
  indemn(box, "Alege sarcinile și trage punctul de probă. Apoi apasă „Mergi pe linia echipotențială”: vectorul E rămâne perpendicular pe drum, potențialul nu se schimbă, iar lucrul câmpului este zero.");
  const P = panza(box, 640, 320, "Linii echipotențiale și liniile de câmp ale unor sarcini");
  const r = afisaj(box, [["p", "Potențialul în punctul de probă"], ["e", "Intensitatea câmpului E"], ["l", "Lucrul de la A, pentru q₀ = 1 nC"]]);
  const ctl = controale(box, `<label>Sarcinile <select data-k="s"><option value="p">o sarcină pozitivă</option><option value="d">două sarcini de semne opuse</option><option value="pp">două sarcini pozitive</option><option value="pl">două plăci încărcate</option></select></label><button class="btn" data-k="go">Mergi pe linia echipotențială</button>`);
  const sel = ctl.querySelector('[data-k="s"]'), PXM = 1000, Q = 1e-9;   // 1000 px = 1 m; |Q| = 1 nC
  const off = document.createElement("canvas"); off.width = 640 * DPR; off.height = 320 * DPR;
  let Z = [], probe = [420, 100], A = [420, 100], drum = null, urma = [];
  const phi = (px, py) => {
    if (sel.value === "pl") return px < 110 ? 400 : px > 530 ? 0 : 400 * (530 - px) / 420;
    let s = 0; Z.forEach(([zx, zy, q]) => { s += KC * q * Q / Math.max(0.006, Math.hypot(px - zx, py - zy) / PXM); }); return s;
  };
  const camp = (px, py) => { const h = 0.5, ex = -(phi(px + h, py) - phi(px - h, py)) / (2 * h / PXM), ey = -(phi(px, py + h) - phi(px, py - h)) / (2 * h / PXM); return [ex, ey]; };
  const eticheta = (o, s, px, py) => { o.font = "800 11px Inter, system-ui, sans-serif"; o.textAlign = "center"; o.lineJoin = "round"; o.lineWidth = 4; o.strokeStyle = "rgba(5,14,40,.9)"; o.strokeText(s, px, py); o.fillStyle = "#ffd166"; o.fillText(s, px, py); };
  const config = () => {
    const s = sel.value, pl = s === "pl", y0 = pl ? 40 : 0, y1 = pl ? 280 : 320;
    Z = s === "p" ? [[320, 160, 1]] : s === "d" ? [[230, 160, 1], [410, 160, -1]] : s === "pp" ? [[230, 160, 1], [410, 160, 1]] : [];
    const o = off.getContext("2d"); o.setTransform(DPR, 0, 0, DPR, 0, 0); o.clearRect(0, 0, 640, 320);
    // liniile de câmp: pornesc de pe sarcinile pozitive și urmează vectorul E
    if (pl) for (let j = 0; j < 7; j++) { const y = 58 + j * 34; linie(o, 112, y, 528, y, "rgba(126,224,245,.7)", 1.8); sageata(o, 200, y, 212, y, "#7ee0f5", 1.8); sageata(o, 440, y, 452, y, "#7ee0f5", 1.8); }
    Z.filter((z) => z[2] > 0).forEach(([zx, zy]) => { const n = s === "p" ? 12 : 14; for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * PI2 / n; let px = zx + 15 * Math.cos(a), py = zy + 15 * Math.sin(a); const L = [[px, py]];
      for (let k = 0; k < 700; k++) { const [ex, ey] = camp(px, py), m = Math.hypot(ex, ey); if (!m) break; px += 2 * ex / m; py += 2 * ey / m; L.push([px, py]); if (px < -40 || px > 680 || py < -160 || py > 480 || Z.some((z) => z[2] < 0 && Math.hypot(px - z[0], py - z[1]) < 14)) break; }
      o.strokeStyle = "rgba(126,224,245,.7)"; o.lineWidth = 1.8; o.beginPath(); L.forEach(([u, v], j) => (j ? o.lineTo(u, v) : o.moveTo(u, v))); o.stroke();
      const q = Math.min(26, L.length - 5); if (q > 2) sageata(o, L[q][0], L[q][1], L[q + 4][0], L[q + 4][1], "#7ee0f5", 1.8);
    } });
    const N = 4, nx = 160, ny = 80, V = []; for (let j = 0; j <= ny; j++) { V.push([]); for (let i = 0; i <= nx; i++) V[j].push(phi(i * N, j * N)); }
    const niv = pl ? [50, 100, 150, 200, 250, 300, 350] : s === "p" ? [60, 90, 135, 200, 300] : s === "pp" ? [130, 160, 200, 260, 350, 500] : [-300, -150, -75, -30, 0, 30, 75, 150, 300], scrie = [];
    niv.forEach((L) => {
      let sus = null; o.strokeStyle = "#ffd166"; o.lineWidth = 1.8; o.setLineDash([6, 4]); o.beginPath();
      for (let j = y0 / N; j < y1 / N; j++) for (let i = 0; i < nx; i++) {                         // pătratele în care curba de nivel trece
        const a = V[j][i] - L || 1e-9, b = V[j][i + 1] - L || 1e-9, c = V[j + 1][i + 1] - L || 1e-9, d = V[j + 1][i] - L || 1e-9, p = [];
        const t = (u, v) => u / (u - v);
        if (a * b < 0) p.push([(i + t(a, b)) * N, j * N]);
        if (b * c < 0) p.push([(i + 1) * N, (j + t(b, c)) * N]);
        if (d * c < 0) p.push([(i + t(d, c)) * N, (j + 1) * N]);
        if (a * d < 0) p.push([i * N, (j + t(a, d)) * N]);
        if (p.length >= 2) { o.moveTo(p[0][0], p[0][1]); o.lineTo(p[1][0], p[1][1]); if (p.length === 4) { o.moveTo(p[2][0], p[2][1]); o.lineTo(p[3][0], p[3][1]); } if (p[0][1] >= 12 && p[0][0] > 24 && p[0][0] < 616 && (!sus || p[0][1] < sus[1])) sus = p[0]; }
      }
      o.stroke(); o.setLineDash([]); if (sus) scrie.push([L, sus]);
    });
    scrie.forEach(([L, q]) => eticheta(o, TR(String(L).replace("-", "−") + " V"), q[0], pl ? 32 : q[1] + 4));
    drum = null; urma = []; A = probe.slice();
  };
  sel.onchange = config; config();
  ctl.querySelector('[data-k="go"]').onclick = () => { A = probe.slice(); drum = { f: phi(A[0], A[1]), s: 0, sens: 1 }; urma = [A.slice()]; };
  tragere(P, { start: (a, b) => { const ok = Math.hypot(a - probe[0], b - probe[1]) < 28; if (ok) { drum = null; urma = []; A = probe.slice(); } return ok; }, muta: (a, b) => { probe = [Math.max(10, Math.min(630, a)), Math.max(10, Math.min(310, b))]; }, lasa: () => {} });
  return bucla(P.c, (dt) => {
    const x = P.x, bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 320); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 320); }
    if (drum) for (let k = 0, n = Math.max(1, Math.round(dt * 110)); k < n && drum; k++) {        // pași de 1 px, perpendicular pe E
      const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey); if (!E) { drum = null; break; }
      let px = probe[0] - drum.sens * ey / E, py = probe[1] + drum.sens * ex / E;
      const e2 = camp(px, py), E2 = Math.hypot(e2[0], e2[1]); if (E2) { const c = (phi(px, py) - drum.f) / E2 * PXM; px += c * e2[0] / E2; py += c * e2[1] / E2; }     // corecția care ține potențialul constant
      const pl = sel.value === "pl", iese = px < 12 || px > 628 || py < (pl ? 46 : 12) || py > (pl ? 274 : 308);
      if (iese) { if (drum.sens === 1 && drum.s < 4000) { drum.sens = -1; drum.s = 4000; continue; } drum = null; break; }
      probe = [px, py]; drum.s++; urma.push(probe); if (drum.s > 40 && drum.s < 4000 && Math.hypot(px - A[0], py - A[1]) < 1.2) { drum = null; }
    }
    if (sel.value === "pl") { cutieR(x, 96, 40, 14, 240, 3, "#d8322f", "#ffc4bb"); cutieR(x, 530, 40, 14, 240, 3, "#2f6fd0", "#b9d6ff"); for (let j = 0; j < 7; j++) { text(x, "+", 103, 63 + j * 34, "#fff", "center", "900 14px Inter, sans-serif"); text(x, "−", 537, 63 + j * 34, "#fff", "center", "900 14px Inter, sans-serif"); } }
    x.drawImage(off, 0, 0, 640, 320);
    if (urma.length > 1) { x.strokeStyle = "#7ee787"; x.lineWidth = 4; x.lineJoin = "round"; x.beginPath(); urma.forEach(([u, v], i) => (i ? x.lineTo(u, v) : x.moveTo(u, v))); x.stroke(); }
    Z.forEach(([zx, zy, s]) => bila41(x, zx, zy, 15, s));
    const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey), ph = phi(probe[0], probe[1]), fA = phi(A[0], A[1]);
    if (Math.hypot(probe[0] - A[0], probe[1] - A[1]) > 14 || urma.length > 1) { disc(x, A[0], A[1], 5, "#fff"); textF(x, "A", A[0] - 12, A[1] - 9, "#fff", "center", "800 14px Inter, sans-serif"); }
    if (E > 0) { const L = Math.max(22, Math.min(80, 20 * Math.log10(E / 2))); sageataF(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, "#ff9a4d", 4); textF(x, "E", probe[0] + L * ex / E + 10, probe[1] + L * ey / E - 6, "#ff9a4d", "left", "italic 700 18px 'Times New Roman', serif"); }
    bila41(x, probe[0], probe[1], 8, 1);
    const W = 1e-9 * (fA - ph); r.p.textContent = fmt(ph, 0).replace(/^-0$/, "0") + " V"; r.e.textContent = sci(E) + " V/m"; r.l.textContent = Math.abs(fA - ph) < 0.4 ? "0 J" : sci(W) + " J";
  });
};

/* ---------- 4.9 Capacitatea sferei conductoare izolate ---------- */
S.sferaC = (el) => {
  const box = cutie(el, "Simulare: capacitatea unui conductor izolat");
  indemn(box, "Schimbă raza sferei, sarcina și mediul. Vasul din dreapta arată același lucru cu apă: lățimea este capacitatea, apa turnată este sarcina, iar nivelul este potențialul. La sfârșit alege Pământul.");
  const P = panza(box, 640, 320, "O sferă metalică încărcată și un vas cu apă, comparația pentru capacitate, sarcină și potențial");
  const r = afisaj(box, [["c", "Capacitatea C"], ["q", "Sarcina q"], ["p", "Potențialul φ = q/C"]]);
  const ctl = controale(box, `<label>Conductorul <select data-k="s"><option value="s">sferă metalică</option><option value="p">Pământul</option></select></label><label>Mediul (εr) <select data-k="m"><option value="1">aer</option><option value="2.1">petrol</option></select></label>` + rng("r", "Raza, cm", 5, 30, 1, 10) + rng("q", "Sarcina, nC", 0, 20, 1, 10));
  const $ = (k) => ctl.querySelector(`[data-k="${k}"]`), sel = $("s"), med = $("m"), SR = $("r"), SQ = $("q");
  let rp = null, w = 33, h = 0, T = 0;
  return bucla(P.c, (dt) => {
    const pam = sel.value === "p"; med.disabled = SR.disabled = pam; if (pam) med.value = "1";
    const er = +med.value, cm = +SR.value, q = +SQ.value * 1e-9, R = pam ? 6.4e6 : cm / 100, Cc = er * R / KC, ph = q / Cc, x = P.x; T += dt;
    ctl.querySelector('[data-v="r"]').textContent = pam ? "—" : fmt(cm, 0); ctl.querySelector('[data-v="q"]').textContent = fmt(+SQ.value, 0);
    const tR = pam ? 92 : cm * 2.8, tW = pam ? 292 : 3.3 * cm * er, tH = pam ? 0 : ph / 3600 * 190, a = rp === null ? 1 : 1 - Math.exp(-dt * 9);
    rp = (rp === null ? tR : rp) + (tR - (rp === null ? tR : rp)) * a; w += (tW - w) * a; h += (tH - h) * a;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 320); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 320); }
    // conductorul
    const cx = 150, cy = pam ? 150 : 190 - rp;
    if (!pam && er > 1) { const g = x.createLinearGradient(0, 12, 0, 308); g.addColorStop(0, "rgba(222,190,96,.30)"); g.addColorStop(1, "rgba(196,150,54,.42)"); cutieR(x, 14, 12, 272, 296, 10, g, "rgba(255,226,150,.55)"); }
    const sup = foto("sup49"), sf = foto("sfera49"), pm = foto("pamantS");
    if (!pam && sup) x.drawImage(sup, cx - 31, cy + rp - 1, 62, 118);
    const im = pam ? pm : sf; if (im) x.drawImage(im, cx - rp, cy - rp, 2 * rp, 2 * rp); else sfera(x, cx, cy, rp, "#e8f0ff", "#7b8aa8");
    const n = Math.round(+SQ.value); for (let i = 0; i < n; i++) { const u = i * PI2 / n - Math.PI / 2, d = rp - 1; textF(x, "+", cx + d * Math.cos(u), cy + d * Math.sin(u) + 6, "#ff7a6b", "center", "900 17px Inter, sans-serif"); }
    if (!pam) { linieF(x, cx, cy, cx + rp * .72, cy - rp * .5, "#ffd166", 2.5); disc(x, cx, cy, 2.5, "#ffd166"); if (rp > 45) textF(x, "R = " + fmt(cm, 0) + " cm", cx, cy + 24, "#ffd166", "center", "800 14px Inter, sans-serif"); else textF(x, "R = " + fmt(cm, 0) + " cm", cx + Math.max(rp, 20) + 8, cy + 5, "#ffd166", "left", "800 13px Inter, sans-serif"); }
    else textF(x, "R = 6400 km", cx, 268, "#ffd166", "center", "800 14px Inter, sans-serif");
    // vasul cu apă
    const X = 470, Y1 = 262, Y0 = 56, ya = Y1 - h;
    const ap = x.createLinearGradient(X - w / 2, 0, X + w / 2, 0); ap.addColorStop(0, "rgba(60,150,205,.85)"); ap.addColorStop(.35, "rgba(140,215,245,.8)"); ap.addColorStop(1, "rgba(45,125,185,.88)");
    if (q > 0) { x.fillStyle = ap; x.fillRect(X - w / 2, Math.min(ya, Y1 - 1.5), w, Math.max(1.5, h)); x.fillStyle = "rgba(210,242,255,.95)"; x.beginPath(); x.ellipse(X, ya, w / 2, Math.min(5, w / 12), 0, 0, PI2); x.fill(); }
    x.strokeStyle = "rgba(225,240,255,.9)"; x.lineWidth = 3; x.lineJoin = "round"; x.beginPath(); x.moveTo(X - w / 2, Y0); x.lineTo(X - w / 2, Y1); x.lineTo(X + w / 2, Y1); x.lineTo(X + w / 2, Y0); x.stroke();
    x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; x.beginPath(); x.moveTo(X - w / 2 + Math.min(7, w / 4), Y0 + 6); x.lineTo(X - w / 2 + Math.min(7, w / 4), Y1 - 8); x.stroke();
    if (h > 6) { const xs = X + w / 2 + 12; sageataF(x, xs, Y1, xs, ya, "#ff9a4d", 3); textF(x, "φ", xs + 8, (Y1 + ya) / 2 + 6, "#ff9a4d", "left", "italic 700 19px 'Times New Roman', serif"); }
    if (w > 24) { sageataF(x, X, Y1 + 14, X - w / 2, Y1 + 14, "#7ee787", 2.5); sageataF(x, X, Y1 + 14, X + w / 2, Y1 + 14, "#7ee787", 2.5); }
    textF(x, "C", X, Y1 + 36, "#7ee787", "center", "italic 700 19px 'Times New Roman', serif");
    textF(x, pam ? "vas uriaș: nivelul aproape nu crește" : "aceeași apă, alt vas: alt nivel", X, 34, "#fff", "center", "700 13px Inter, sans-serif");
    r.c.textContent = pam ? "711 μF" : fmt(Cc * 1e12, 1) + " pF"; r.q.textContent = fmt(+SQ.value, 0) + " nC"; r.p.textContent = pam ? sci(ph) + " V" : fmt(ph, 0) + " V";
  });
};

/* ---------- 4.10 Particula încărcată în câmp electric omogen ---------- */
S.particula = (el) => {
  const box = cutie(el, "Simulare: mișcarea particulei încărcate în câmp electric omogen");
  indemn(box, "Alege particula și modul, apoi schimbă tensiunea. Protonul este împins în sensul lui E, iar electronul în sens opus. Săgeata portocalie este forța, cea galbenă este viteza.");
  const P = panza(box, 640, 320, "Particulă încărcată între armăturile unui condensator plan");
  const r = afisaj(box, [["a", "Accelerația a = qE/m"], ["v", "Viteza la ieșire"], ["y", "Rezultatul"]]);
  const ctl = controale(box, `<label>Particula <select data-k="p"><option value="e">electron</option><option value="p">proton</option></select></label><label>Modul <select data-k="m"><option value="a">accelerare din repaus</option><option value="d">deviere (intră paralel cu plăcile)</option></select></label>${rng("u", "U, V", 0, 200, 10, 100)}<button class="btn" data-k="s">Lansează</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`); g("m").value = "d";
  const mic = r.y.previousElementSibling, et = (s) => { s = TR(s); s = s[0].toUpperCase() + s.slice(1); if (mic.textContent !== s) mic.textContent = s; };
  let t = 0; g("s").onclick = g("p").onchange = g("m").onchange = () => { t = 0; };
  const D = 0.02, L = 0.05;                   // distanța dintre plăci 2 cm, lungimea plăcilor 5 cm
  /* placă orizontală din fotografie; pe verticală este aceeași placă rotită */
  const plac = (x, k, X, Y, w, h, rot) => { const im = foto(k); x.save(); x.translate(X, Y); if (rot) x.rotate(-Math.PI / 2); if (im) x.drawImage(im, 0, 0, w, h); else cutieR(x, 0, 0, w, h, 3, "#b8c2d0"); x.restore(); };
  const semne = (x, s, f) => { for (let i = 0; i < 6; i++) { const [a, b] = f(i); textF(x, s > 0 ? "+" : "−", a, b + 6, s > 0 ? "#ff7a6b" : "#7db8ff", "center", "900 19px Inter, sans-serif"); } };
  const lit = (x, s, a, b, c) => textF(x, s, a, b, c, "center", "italic 700 18px 'Times New Roman', serif");
  return bucla(P.c, (dt) => {
    const el2 = g("p").value === "e", q = el2 ? -QE : QE, m = el2 ? ME : MP, U = +g("u").value, E = U / D, a = Math.abs(q) * E / m, x = P.x, sg = el2 ? -1 : 1;
    ctl.querySelector('[data-v="u"]').textContent = U; t += dt / 2.2; if (t > 1.45) t = 0;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 320); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 320); }
    if (g("m").value === "a") {
      // plăcile verticale: stânga +, dreapta −; protonul pleacă de la +, electronul de la −
      const XL = 140, XR = 500, YM = 160;
      plac(x, "placaSus", XL - 26, 285, 250, 26, true); plac(x, "placaJos", XR, 285, 250, 26, true);
      if (U > 0) { semne(x, 1, (i) => [XL - 42, 55 + i * 42]); semne(x, -1, (i) => [XR + 42, 55 + i * 42]);
        for (let j = 0; j < 5; j++) { x.globalAlpha = .25 + .6 * U / 200; linieF(x, XL + 14, 70 + j * 45, XR - 16, 70 + j * 45, "#7ee0f5", 1.8); sageataF(x, 300, 70 + j * 45, 330, 70 + j * 45, "#7ee0f5", 1.8); x.globalAlpha = 1; } lit(x, "E", 470, 60, "#7ee0f5"); }
      const A = el2 ? XR - 14 : XL + 14, w = (XR - XL - 28) * sg, tf = U ? Math.sqrt(2 * D / a) : 0, vf = Math.sqrt(2 * Math.abs(q) * U / m), tau = U ? Math.min(1, t) : 0;
      for (let i = 0; i <= 8; i++) if (U && i / 8 <= tau) { x.globalAlpha = .4; bila41(x, A + w * i * i / 64, YM, 9, sg); x.globalAlpha = 1; }
      const px = A + w * tau * tau; bila41(x, px, YM, 12, sg);
      if (U) { sageataF(x, px, YM - 22, px + sg * (16 + 24 * U / 200), YM - 22, "#ff9a4d", 4); lit(x, "F", px, YM - 30, "#ff9a4d"); if (tau > .1) { sageataF(x, px, YM + 24, px + sg * 75 * tau * Math.sqrt(U / 200), YM + 24, "#ffd166", 4); lit(x, "v", px, YM + 46, "#ffd166"); } }
      r.a.textContent = U ? sci(a) + " m/s²" : "0"; r.v.textContent = U ? sci(vf) + " m/s" : "0"; et("timpul de zbor"); r.y.textContent = U ? sci(tf) + " s" : "—";
    } else {
      // plăcile orizontale: sus +, jos −; E în jos; protonul deviază în jos, electronul în sus
      const XL = 170, XR = 470, YT = 78, YB = 242, YM = 160, XE = 590, sx = (XR - XL) / L, sy = (YB - YT) / D, v0 = el2 ? 2e7 : 5e5;
      plac(x, "placaSus", XL, YT - 24, XR - XL, 24); plac(x, "placaJos", XL, YB, XR - XL, 24);
      if (U > 0) { semne(x, 1, (i) => [XL + 25 + i * 50, YT - 38]); semne(x, -1, (i) => [XL + 25 + i * 50, YB + 40]);
        for (let i = 0; i < 6; i++) { x.globalAlpha = .25 + .6 * U / 200; sageataF(x, XL + 25 + i * 50, YT + 8, XL + 25 + i * 50, YB - 6, "#7ee0f5", 1.8); x.globalAlpha = 1; } lit(x, "E", XR + 14, YB - 12, "#7ee0f5"); }
      const tL = L / v0, yE = a * tL * tL / 2, lovit = yE > D / 2, tM = lovit ? Math.sqrt(D / a) : tL, kf = sg * a * tL / v0 * sy / sx;
      const poz = (X) => { const tt = (X - XL) / sx / v0; return X <= XL ? YM : X <= XR ? YM + sg * a * tt * tt / 2 * sy : YM + sg * yE * sy + kf * (X - XR); };
      const XF = lovit ? XL + v0 * tM * sx : XE, X0 = 48, px = X0 + (XF - X0) * Math.min(1, t), py = poz(px);
      linieF(x, X0, YM, XE, YM, "rgba(255,255,255,.45)", 1.5, true);
      const ec = x.createLinearGradient(XE, 0, XE + 14, 0); ec.addColorStop(0, "#d9efe0"); ec.addColorStop(1, "#6f8f80"); cutieR(x, XE, 28, 13, 264, 6, ec, "rgba(255,255,255,.5)"); textF(x, "ecran", XE + 4, 20, "#fff", "center", "700 12px Inter, sans-serif");
      x.lineJoin = "round"; [["rgba(92,255,150,.25)", 9], ["#7dffb0", 2.6]].forEach(([c, w]) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(X0, YM); for (let X = XL; X < XF; X += 5) x.lineTo(X, poz(X)); x.lineTo(XF, poz(XF)); x.stroke(); });
      if (!lovit) { const yS = poz(XE); x.fillStyle = "rgba(92,255,150,.35)"; x.beginPath(); x.arc(XE + 2, yS, 13, 0, PI2); x.fill(); disc(x, XE + 2, yS, 5, "#c9ffdc"); }
      if (px > XL && px < XR && U) { const h = 18 + 30 * U / 200; sageataF(x, px, py, px, py + sg * h, "#ff9a4d", 4); lit(x, "F", px - 14, py + sg * h * .7 + 5, "#ff9a4d"); }
      if (px < XE - 40) { const pa = (poz(px + 1) - poz(px - 1)) / 2, n = Math.hypot(1, pa); sageataF(x, px, py, px + 46 / n, py + 46 * pa / n, "#ffd166", 4); lit(x, "v", px + 50 / n, py + 46 * pa / n - 10 * (sg > 0 ? 1 : -2.2), "#ffd166"); }
      bila41(x, px, py, 11, sg);
      const vy = a * tM;
      r.a.textContent = U ? sci(a) + " m/s²" : "0"; r.v.textContent = sci(Math.hypot(v0, vy)) + " m/s";
      et(lovit ? "lovește placa" : "deviere la ieșire"); r.y.textContent = lovit ? (el2 ? "+" : "−") : fmt(yE * 1000, 2) + " mm";
    }
  });
};

/* ---------- Lucrarea de laborator*: determinarea capacității condensatoarelor (microampermetru) ---------- */
S.labCapacitate = (el, extra) => {
  const id = "labCapacitate", st = LABST(id), C = culori(), C0 = 4, K = 5 / 3;   // K: diviziuni pe microcoulomb
  const CH = ["C0", "C1", "C2", "Cp", "Cs"], NM = { C0: "n₀", C1: "n₁", C2: "n₂", Cp: "nₚ", Cs: "nₛ" };
  st.rows = st.rows || { C0: [], C1: [], C2: [], Cp: [], Cs: [] }; st.v = st.v || {};
  if (!st.c1) { st.c1 = Math.round(25 + Math.random() * 10) / 10; st.c2 = Math.round(12 + Math.random() * 6) / 10; }
  const cap = (k) => (k === "C0" ? C0 : k === "C1" ? st.c1 : k === "C2" ? st.c2 : k === "Cp" ? st.c1 + st.c2 : st.c1 * st.c2 / (st.c1 + st.c2));
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Alege tensiunea sursei. Ea rămâne aceeași în toată lucrarea, ca să poți compara sarcinile.",
    "Alege condensatorul. Pune întrerupătorul K în poziția 1: condensatorul se încarcă de la sursă.",
    "Treci întrerupătorul K în poziția 2: condensatorul se descarcă prin microampermetru. Citește numărul maxim de diviziuni <i>n</i> la care deviază acul.",
    "Notează rezultatul în tabel. Fă câte 3 măsurări pentru <i>C</i>₀, <i>C</i>₁, <i>C</i>₂ și pentru grupările lor în paralel și în serie.",
    "Calculează capacitățile cu formula <i>C</i> = (<i>n</i>/<i>n</i>₀)·<i>C</i>₀, valorile medii și erorile absolute medii ale lui <i>C</i>₁ și <i>C</i>₂."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 300, "Schema: sursă, întrerupător cu două poziții, condensator și microampermetru");
  const ctl = controale(box, `<label>Tensiunea sursei <select class="inp" data-k="u">${[6, 9, 12].map((u) => `<option value="${u}">${u} V</option>`).join("")}</select></label>
    <label>Condensatorul <select class="inp" data-k="c"><option value="C0">C₀ = 4 μF (cunoscut)</option><option value="C1">C₁ (necunoscut)</option><option value="C2">C₂ (necunoscut)</option><option value="Cp">C₁ și C₂ în paralel</option><option value="Cs">C₁ și C₂ în serie</option></select></label>
    <button class="btn" data-k="k1">K în poziția 1</button><button class="btn" data-k="k2">K în poziția 2</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let K1 = 0, inc = false, ac = 0, tinta = 0, tD = -1, ultima = null;   // K1: poziția întrerupătorului (0, 1 sau 2)
  const nrec = () => CH.reduce((s, k) => s + st.rows[k].length, 0);
  if (st.U) g("u").value = String(st.U);
  const blocheaza = () => { g("u").disabled = nrec() > 0; };
  blocheaza();
  g("c").onchange = () => { inc = false; K1 = 0; ultima = null; info.innerHTML = ""; };
  g("u").onchange = () => { inc = false; K1 = 0; };
  g("k1").onclick = () => { K1 = 1; inc = true; tD = -1; ac = 0; info.innerHTML = `<span class="small">${TR("Condensatorul este încărcat. Treci întrerupătorul în poziția 2.")}</span>`; };
  g("k2").onclick = () => {
    if (K1 === 2) return;
    K1 = 2;
    if (!inc) { info.innerHTML = `<span class="small">${TR("Condensatorul nu este încărcat: pune mai întâi întrerupătorul în poziția 1.")}</span>`; return; }
    inc = false; const U = +g("u").value, k = g("c").value;
    const ideal = K * cap(k) * U, n = Math.round(ideal + (Math.random() - 0.5) * 2.4);
    tinta = Math.min(n, 105); tD = 0;
    const peste = n > 100, folosit = st.rows[k].length >= 3;
    ultima = peste ? null : { k, n, U };
    setTimeout(() => {
      info.innerHTML = peste ? `<span>${TR("Acul a ieșit din scală. Golește tabelul și alege o tensiune mai mică.")}</span>`
        : `<span>${TR("Acul a deviat maximum la")} <b><i>n</i> = ${n} ${TR("diviziuni")}</b>.</span>` + (folosit ? `<span class="small muted">${TR("Ai deja 3 măsurări pentru acest condensator.")}</span>` : `<button class="btn warm" data-k="a">${TR("Notează în tabel")}</button>`) +
          (!peste && k === "C0" && n < 50 ? `<span class="small muted">${TR("Acul deviază doar în prima jumătate a scalei: o tensiune mai mare dă o citire mai precisă.")}</span>` : "");
      const bA = info.querySelector('[data-k="a"]');
      if (bA) bA.onclick = () => { st.U = U; st.rows[ultima.k].push(ultima.n); FIZ8.salveaza(); blocheaza(); info.innerHTML = ""; ultima = null; tabel(); };
    }, 900);
  };
  const ok = (k, corect, tol, abs) => { const s = st.v[k]; if (s == null || s === "") return false; const v = window.num(s); return abs ? Math.abs(v - corect) <= Math.max(abs, Math.abs(corect) * tol) : window.aproape(v, corect, tol); };
  const camp = (k, corect, tol, abs) => { const s = st.v[k] || ""; const c = s === "" ? "" : ok(k, corect, tol, abs) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${c}" inputmode="decimal" aria-label="${k}" style="width:74px">`; };
  const val = (k, i) => st.rows[k][i] / st.rows.C0[i] * C0;
  const med = (k) => (val(k, 0) + val(k, 1) + val(k, 2)) / 3;
  const dev = (k) => { const m = med(k); return (Math.abs(val(k, 0) - m) + Math.abs(val(k, 1) - m) + Math.abs(val(k, 2) - m)) / 3; };
  function tabel() {
    const plin = CH.every((k) => st.rows[k].length === 3), X = ["C1", "C2", "Cp", "Cs"];
    const rowsOk = plin && X.every((k) => [0, 1, 2].every((i) => ok(k + i, val(k, i), 0.02)));
    const medOk = rowsOk && X.every((k) => ok(k + "m", med(k), 0.015));
    const devOk = medOk && ok("d1", dev("C1"), 0.15, 0.015) && ok("d2", dev("C2"), 0.15, 0.015);
    const cel = (k, i) => (st.rows[k][i] != null ? st.rows[k][i] : `<span class="muted">—</span>`);
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>C</i>₀, μF</th>${CH.map((k) => `<th><i>${NM[k][0]}</i>${NM[k].slice(1)}</th>`).join("")}<th><i>C</i>₁, μF</th><th><i>C</i>₂, μF</th><th><i>C</i>ₚ, μF</th><th><i>C</i>ₛ, μF</th></tr></thead><tbody>`;
    for (let i = 0; i < 3; i++) {
      const gata = CH.every((k) => st.rows[k][i] != null);
      h += `<tr><td>${i + 1}</td><td>${C0}</td>${CH.map((k) => `<td>${cel(k, i)}</td>`).join("")}${X.map((k) => `<td>${gata && plin ? camp(k + i, val(k, i), 0.02) : ""}</td>`).join("")}</tr>`;
    }
    if (rowsOk) h += `<tr><th>${TR("Media")}</th><td></td>${CH.map(() => "<td></td>").join("")}${X.map((k) => `<td>${camp(k + "m", med(k), 0.015)}</td>`).join("")}</tr>`;
    h += `</tbody></table></div>`;
    if (medOk) h += `<p style="margin:12px 0 6px"><b>${TR("Erorile absolute medii")}</b> (Δ<i>C</i> = (|Δ<i>C</i>₁| + |Δ<i>C</i>₂| + |Δ<i>C</i>₃|)/3, ${TR("unde")} Δ<i>C</i>ᵢ = <i>C</i>ᵢ − <i>C</i><sub>med</sub>)</p>
      <div class="acts"><label>Δ<i>C</i>₁, μF ${camp("d1", dev("C1"), 0.15, 0.015)}</label><label>Δ<i>C</i>₂, μF ${camp("d2", dev("C2"), 0.15, 0.015)}</label></div>`;
    h += `<div class="acts">${nrec() ? `<button class="btn" data-k="v">${TR("Verifică tabelul")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button>${nrec() ? `<button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}</div>
      <p class="small muted">${!plin ? TR("Măsurări în tabel") + ": " + nrec() + " " + TR("din") + " 15." : !rowsOk ? TR("Calculează capacitățile din fiecare rând cu formula C = (n/n₀)·C₀, rotunjite la două zecimale, și apasă „Verifică tabelul”.") : !medOk ? TR("Calculează valorile medii ale celor patru capacități.") : !devOk ? TR("Calculează erorile absolute medii ale lui C₁ și C₂.") : TR("Tabelul este corect.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => i.oninput = () => { st.v[i.dataset.v] = i.value; });
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("v")) b("v").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { CH.forEach((k) => (st.rows[k] = [])); st.v = {}; st.gata = false; st.U = null; FIZ8.salveaza(); blocheaza(); tabel(); };
    b("pf").onclick = () => {
      if (plin) { X.forEach((k) => { [0, 1, 2].forEach((i) => (st.v[k + i] = fmt(val(k, i), 3))); st.v[k + "m"] = fmt(med(k), 3); }); st.v.d1 = fmt(dev("C1"), 3); st.v.d2 = fmt(dev("C2"), 3); }
      tabel();
    };
    if (devOk) {
      const c1 = med("C1"), c2 = med("C2"), [v1, e1] = rezultat(c1, dev("C1")), [v2, e2] = rezultat(c2, dev("C2"));
      const cpt = c1 + c2, cst = c1 * c2 / (c1 + c2);
      incheiere(zona2, st, `<p><b><i>C</i>₁ = (${v1} ± ${e1})&nbsp;μF; <i>ε</i>₁ = ${fmt(100 * dev("C1") / c1, 1)}&nbsp;%</b></p>
        <p><b><i>C</i>₂ = (${v2} ± ${e2})&nbsp;μF; <i>ε</i>₂ = ${fmt(100 * dev("C2") / c2, 1)}&nbsp;%</b></p>
        <p>${TR("Gruparea în paralel")}: <i>C</i>ₚ = ${fmt(med("Cp"), 2)}&nbsp;μF, ${TR("iar teoretic")} <i>C</i>ₚ,ₜ = <i>C</i>₁ + <i>C</i>₂ = ${fmt(cpt, 2)}&nbsp;μF.</p>
        <p>${TR("Gruparea în serie")}: <i>C</i>ₛ = ${fmt(med("Cs"), 2)}&nbsp;μF, ${TR("iar teoretic")} <i>C</i>ₛ,ₜ = <i>C</i>₁<i>C</i>₂/(<i>C</i>₁ + <i>C</i>₂) = ${fmt(cst, 2)}&nbsp;μF.</p>`, extra);
    } else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, (dt) => {
    const x = P.x, U = +g("u").value; x.clearRect(0, 0, 640, 300);
    // schema: sursa (stânga), întrerupătorul K, condensatorul, microampermetrul
    const col = C.ink;
    linie(x, 60, 120, 60, 160, col, 3); linie(x, 72, 130, 72, 150, col, 5); text(x, "+", 50, 116, "#ff9b8f", "center", "900 14px Inter, sans-serif"); text(x, U + " V", 66, 185, C.muted, "center", "700 13px Inter, sans-serif");
    linie(x, 60, 120, 60, 60, col, 2); linie(x, 60, 60, 150, 60, col, 2); disc(x, 150, 60, 4, col); text(x, "1", 150, 46, C.muted, "center", "700 13px Inter, sans-serif");
    disc(x, 250, 60, 4, col); text(x, "2", 250, 46, C.muted, "center", "700 13px Inter, sans-serif");
    disc(x, 200, 110, 4, col); text(x, "K", 214, 116, C.ink, "left", "700 15px Inter, sans-serif");
    linie(x, 200, 110, K1 === 1 ? 152 : K1 === 2 ? 248 : 200, K1 ? 62 : 70, C.acc, 3);
    linie(x, 200, 110, 200, 150, col, 2);
    // condensatorul (plăci orizontale)
    linie(x, 178, 150, 222, 150, col, 4); linie(x, 178, 162, 222, 162, col, 4); text(x, g("c").value.replace("0", "₀").replace("1", "₁").replace("2", "₂").replace("p", "ₚ").replace("s", "ₛ"), 232, 162, C.ink, "left", "italic 700 15px 'Times New Roman', serif");
    linie(x, 200, 162, 200, 230, col, 2); linie(x, 72, 140, 72, 230, col, 2); linie(x, 72, 230, 200, 230, col, 2);
    linie(x, 250, 60, 330, 60, col, 2); linie(x, 330, 60, 330, 230, col, 2); linie(x, 200, 230, 330, 230, col, 2);
    disc(x, 330, 145, 16, "#13233f"); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.arc(330, 145, 16, 0, PI2); x.stroke(); text(x, "μA", 330, 150, col, "center", "800 12px Inter, sans-serif");
    // cadranul microampermetrului
    const CX = 500, CY = 240, R = 150, a0 = Math.PI * 1.17, a1 = Math.PI * 1.83;
    x.fillStyle = "#f4f1e8"; x.beginPath(); x.moveTo(CX, CY); x.arc(CX, CY, R + 14, a0 - 0.05, a1 + 0.05); x.closePath(); x.fill();
    for (let i = 0; i <= 100; i += 2) { const a = a0 + (a1 - a0) * i / 100, L2 = i % 10 ? 8 : 15; linie(x, CX + (R - L2) * Math.cos(a), CY + (R - L2) * Math.sin(a), CX + R * Math.cos(a), CY + R * Math.sin(a), "#1b2a44", i % 10 ? 1 : 2); if (!(i % 20)) text(x, String(i), CX + (R - 28) * Math.cos(a), CY + (R - 28) * Math.sin(a) + 4, "#1b2a44", "center", "700 12px Inter, sans-serif"); }
    text(x, "μA", CX, CY - 40, "#1b2a44", "center", "800 15px Inter, sans-serif");
    if (tD >= 0) { tD += dt; ac = tD < 0.35 ? tinta * Math.sin(tD / 0.35 * Math.PI / 2) : tinta * Math.exp(-(tD - 0.35) * 1.4); if (tD > 5) { tD = -1; ac = 0; } }
    const a = a0 + (a1 - a0) * Math.min(105, ac) / 100;
    linie(x, CX, CY, CX + (R - 6) * Math.cos(a), CY + (R - 6) * Math.sin(a), "#c7362b", 2.5); disc(x, CX, CY, 7, "#1b2a44");
  });
};

/* ===================== Capitolul V: electrocinetica ===================== */
/* Rezistor orizontal, sursă (placa lungă + în stânga), aparat rotund */
function rzC(x, X, Y, w, C, et, h = 20) { cutieR(x, X, Y - h / 2, w, h, 3, "#13233f", C.ink); if (et) text(x, et, X + w / 2, Y - h / 2 - 8, C.ink, "center", "italic 700 15px 'Times New Roman', serif"); }
function batC(x, X, Y, C) { linie(x, X, Y - 18, X, Y + 18, C.ink, 3); linie(x, X + 12, Y - 10, X + 12, Y + 10, C.ink, 6); text(x, "+", X - 10, Y - 20, "#ff9b8f", "center", "900 13px Inter, sans-serif"); }
function apC(x, X, Y, l, C) { disc(x, X, Y, 15, "#13233f"); x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.arc(X, Y, 15, 0, PI2); x.stroke(); text(x, l, X, Y + 5, C.ink, "center", "800 14px Inter, sans-serif"); }
function fire(x, pts, col, w = 2) { x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); x.restore(); }
/* Puncte care curg de-a lungul unui fir (sensul curentului); faza crește cu viteza curentului */
function curgere(x, pts, faza, col, pas = 26, r = 2.6) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([pts[i - 1], pts[i], l, L]); L += l; }
  if (L <= 0) return;
  for (let s0 = ((faza % pas) + pas) % pas, s = s0; s < L; s += pas) {
    const g = seg.find((q) => s >= q[3] && s <= q[3] + q[2]); if (!g || !g[2]) continue;
    const t = (s - g[3]) / g[2]; disc(x, g[0][0] + (g[1][0] - g[0][0]) * t, g[0][1] + (g[1][1] - g[0][1]) * t, r, col);
  }
}
const OHM = " Ω";

/* ---------- 5.1 Curentul electric și intensitatea lui ---------- */
S.drude = (el) => {
  const box = cutie(el, "Simulare: electronul între două ciocniri");
  indemn(box, "Schimbă tensiunea și temperatura firului. Câmpul accelerează electronii, iar la fiecare ciocnire cu un ion ei pornesc din nou cu viteza zero. La încălzire ciocnirile devin mai dese. Electronul încercuit este cel din grafic.");
  const P = panza(box, 640, 360, "Interiorul unui fir de cupru: ionii oscilează, electronii sunt accelerați de câmp și se ciocnesc cu ionii; alături, graficul vitezei unui electron");
  const r = afisaj(box, [["t", "Intervalul mediu τ"], ["v", "Viteza medie υ"], ["r", "Rezistivitatea ρ"], ["i", "Intensitatea I"]]);
  const ctl = controale(box, `${rng("u", "U, V", 0, 0.2, 0.01, 0.1)}${rng("t", "t, °C", 0, 200, 10, 20)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const N = 8.4e28, E0 = 1.6e-19, M0 = 9.1e-31, S0 = 1e-6, tauDe = (t) => 2 * M0 / (N * E0 * E0 * 1.6e-8 * (1 + 4.3e-3 * t)), T20 = tauDe(20);   // fir de cupru: l = 1 m, S = 1 mm²
  const X0 = 20, Y0 = 92, W = 368, H = 156, ION = [], EL = [];
  for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) ION.push({ x: X0 + 22 + i * 36 + (j % 2) * 18, y: Y0 + 24 + j * 36, f: i * 2.3 + j * 1.7, c: 0 });
  for (let i = 0; i < 18; i++) EL.push({ x: X0 + 12 + Math.random() * (W - 24), y: Y0 + 14 + Math.random() * (H - 28), v: 0, r: Math.random(), k: .4 + Math.random() * 1.2, h: Math.random() * PI2 });
  EL[0].k = 1; EL[0].y = Y0 + 78; EL[0].x = X0 + W - 60;
  let ts = 0, urma = [], ultim = "";
  return bucla(P.c, (dt) => {
    const U = +g("u").value, t = +g("t").value, tau = tauDe(t), ts0 = 1.25 * tau / T20, vm = E0 * U / M0 * tau, v = vm / 2, I = N * E0 * S0 * v, rho = 2 * M0 / (N * E0 * E0 * tau), x = P.x; ts += dt;
    ctl.querySelector('[data-v="u"]').textContent = fmt(U, 2); ctl.querySelector('[data-v="t"]').textContent = t; if (ultim !== U + "/" + t) { ultim = U + "/" + t; urma = []; EL[0].r = 0; }
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), lt = (s, X, Y, c = "#fff", al = "center") => textF(x, s, X, Y, c, al, "italic 700 19px 'Times New Roman', serif");
    // firul din fotografie și porțiunea mărită
    const fir = foto("fir66"); if (fir) x.drawImage(fir, 0, 24, 640, 30); else cutieR(x, 0, 24, 640, 30, 0, "#b9683a"); if (t > 60) { x.fillStyle = `rgba(255,70,20,${(t - 60) / 420})`; x.fillRect(0, 24, 640, 30); }
    x.save(); x.setLineDash([5, 5]); linieF(x, 190, 54, X0, Y0, "rgba(255,255,255,.65)", 1.5); linieF(x, 214, 54, X0 + W, Y0, "rgba(255,255,255,.65)", 1.5); x.restore(); cutieR(x, 190, 22, 24, 34, 3, null, "#fff");
    cutieR(x, X0, Y0, W, H, 12, "rgba(9,18,46,.92)", "#ffcda5"); x.save(); x.beginPath(); x.rect(X0, Y0, W, H); x.clip();
    { const q = x.createLinearGradient(0, Y0, 0, Y0 + H); q.addColorStop(0, `rgba(205,110,60,${.2 + t / 900})`); q.addColorStop(.5, `rgba(205,110,60,${.08 + t / 900})`); q.addColorStop(1, `rgba(205,110,60,${.2 + t / 900})`); x.fillStyle = q; x.fillRect(X0, Y0, W, H); }
    const am = 1 + t / 200 * 4.2; ION.forEach((o) => { o.c *= Math.exp(-dt * 5); const A = am + 4 * o.c, a = o.x + A * Math.sin(ts * 17 + o.f), b = o.y + A * Math.cos(ts * 15 + o.f * 1.7); if (o.c > .05) { x.fillStyle = `rgba(255,190,80,${.55 * o.c})`; x.beginPath(); x.arc(a, b, 15, 0, PI2); x.fill(); } sfera(x, a, b, 9, "#ffd9b8", "#a4552a"); });
    EL.forEach((e, i) => {
      const T = ts0 * e.k; e.r += dt / T; if (e.r >= 1) { e.r = 0; if (i) { e.k = .4 + Math.random() * 1.2; } let m = null, d = 1e9; ION.forEach((o) => { const q = Math.hypot(o.x - e.x, o.y - e.y); if (q < d) { d = q; m = o; } }); if (m && U > 0) m.c = Math.min(1.3, .35 + U * 5); e.h = Math.random() * PI2; }
      const vs = U / .1 * 62 * e.r * e.k * ts0 / 1.25; e.x -= vs * dt; e.h += dt * 3; if (!i) e.y += (Y0 + 78 - e.y) * dt; else { e.x += Math.cos(e.h * 2.3) * 16 * dt; e.y += Math.sin(e.h * 1.9) * 16 * dt; } e.y = Math.max(Y0 + 9, Math.min(Y0 + H - 9, e.y)); if (e.x < X0 - 8) e.x = X0 + W + 6; if (e.x > X0 + W + 8) e.x = X0 - 6;
      if (vs > 6) sageataF(x, e.x - 6, e.y, e.x - 8 - vs * .28, e.y, i ? "rgba(126,224,245,.75)" : "#ffd166", 2); disc(x, e.x, e.y, 6.4, "#0a1a3c"); disc(x, e.x, e.y, 5.2, i ? "#5aa8ff" : "#ffd166"); linie(x, e.x - 2.6, e.y, e.x + 2.6, e.y, i ? "#fff" : "#0a1a3c", 1.8); if (!i) { x.strokeStyle = "#fff"; x.lineWidth = 1.6; x.beginPath(); x.arc(e.x, e.y, 10.5, 0, PI2); x.stroke(); }
    });
    x.restore();
    if (U > 0) { sageataF(x, 420, 70, 500, 70, "#ffd166", 3.5); lt("E", 514, 76, "#ffd166"); sageataF(x, 14, 14, 60, 14, "#ff9a4d", 3); lt("I", 74, 20, "#ff9a4d"); }
    // graficul vitezei electronului încercuit
    const GX = 440, GY = 226, GW = 178, GH = 104, F = 6, vM = E0 * .2 / M0 * tauDe(0) * 1000; cutieR(x, 400, 92, 230, 156, 12, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)");
    const vt = vm * EL[0].r * 1000; urma.push([ts, vt]); urma = urma.filter((q) => ts - q[0] < F); const px = (q) => GX + GW * (1 - (ts - q) / F), py = (q) => GY - q / vM * GH;
    linieF(x, GX, GY, GX + GW + 6, GY, "#fff", 2); linieF(x, GX, GY, GX, GY - GH - 8, "#fff", 2); et("υ, mm/s", GX + 6, 106, "#fff", "left", 12); lt("t", GX + GW + 2, GY + 17); [1, 2].forEach((q) => { if (q < vM) et(String(q), GX - 8, py(q) + 4, "#d6e2f7", "right", 11); }); et("0", GX - 8, GY + 6, "#d6e2f7", "right", 11);
    for (let i = 1; i < urma.length; i++) linie(x, px(urma[i - 1][0]), py(urma[i - 1][1]), px(urma[i][0]), py(urma[i][1]), "#ffd166", 2.6); if (U > 0) { x.save(); x.setLineDash([6, 4]); linieF(x, GX, py(v * 1000), GX + GW, py(v * 1000), "#7ee0f5", 2); x.restore(); et("viteza medie", GX + GW + 6, Math.max(120, py(vm * 1000) - 8), "#7ee0f5", "right", 11); }
    disc(x, px(ts), py(vt), 4.5, "#fff");
    // valorile
    cutieR(x, 20, 262, 608, 84, 12, "rgba(6,16,44,.78)", "rgba(255,255,255,.25)"); x.save(); x.translate(84, 316); x.rotate(-Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et(fmt(U, 2) + " V", 84, 290, "#ffd166");
    cutieR(x, 150, 286, 110, 42, 7, "#2b303b", "#626a79"); lcd52(x, 156, 292, 98, 30, fx(I, 1) + " A");
    et("intervalul dintre ciocniri", 366, 286, "#d6e2f7", "center", 12); { const w = 150 * tau / tauDe(0); cutieR(x, 291, 298, 150, 14, 4, "rgba(255,255,255,.12)"); cutieR(x, 291, 298, w, 14, 4, "#ffd166"); }
    et("rezistivitatea", 546, 286, "#d6e2f7", "center", 12); cutieR(x, 476, 298, 140, 14, 4, "rgba(255,255,255,.12)"); cutieR(x, 476, 298, 140 * rho / 3e-8, 14, 4, "#ff9a4d"); et(t + " °C", 366, 336, t > 100 ? "#ffb1a6" : "#fff"); et(sci(rho, 2) + " Ω·m", 546, 336, "#ff9a4d");
    [r.t, r.v, r.r, r.i].forEach((q) => { q.style.fontSize = ".78em"; }); r.t.textContent = sci(tau, 2) + " s"; r.v.textContent = fmt(v * 1000, 2) + " mm/s"; r.r.textContent = sci(rho, 2) + " Ω·m"; r.i.textContent = fmt(I, 1) + " A";
  });
};

S.tranz = (el) => {
  const box = cutie(el, "Simulare: tranzistorul ca întrerupător și ca amplificator");
  indemn(box, "Mărește curentul bazei și urmărește banda LED: un curent de câțiva miliamperi comandă unul de o sută de ori mai mare. Alege apoi difuzorul: semnalul slab al microfonului se regăsește amplificat în circuitul colectorului.");
  const P = panza(box, 640, 360, "Un tranzistor n–p–n: în circuitul bazei este o sursă de curent mic, iar în circuitul colectorului, o baterie și banda LED sau difuzorul; alături, graficele celor doi curenți");
  const r = afisaj(box, [["b", "Curentul bazei"], ["c", "Curentul colectorului"], ["e", "Curentul emitorului"], ["s", "Tranzistorul"]]);
  const ctl = controale(box, `<label>În circuitul colectorului <select data-k="m"><option value="0">banda LED</option><option value="1">difuzorul</option></select></label>${rng("i", "I bază, mA", 0, 8, 0.25, 2.5)}${rng("k", "β", 50, 200, 10, 100)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const IM = 500, XE = 146, XB = 162, XC = 178, YL = 278;   // curentul maxim lăsat de sarcină la 5 V, în mA; picioarele tranzistorului
  let ts = 0, fb = 0, fc = 0, urma = [], cheie = "";
  return bucla(P.c, (dt) => {
    const m = +g("m").value, i0 = +g("i").value, k = +g("k").value, x = P.x; ts += dt;
    ctl.querySelector('[data-v="i"]').textContent = fmt(i0, 2); ctl.querySelector('[data-v="k"]').textContent = k; if (cheie !== "" + m) { cheie = "" + m; urma = []; }
    const ib = m ? Math.max(0, i0 + Math.sin(ts * 5)) : i0, ic = Math.min(k * ib, IM), sat = k * ib >= IM, a = ic / IM; fb += ib * dt * 9; fc += ic * dt * .3;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`);
    // circuitul colectorului: plusul bateriei, sarcina, C, E, minusul bateriei
    const mare = [[104, 50], [352, 50], [352, 290], [XC, 290], [XC, YL - 6]], mare2 = [[XE, YL - 6], [XE, 290], [28, 290], [28, 50], [66, 50]], mic = [[100, 336], [XB, 336], [XB, YL - 6]], mic2 = [[XE, 290], [28, 290], [28, 336], [50, 336]];
    fir52(x, mare, "#e2574c", 4); fir52(x, mare2, "#59657c", 4); fir52(x, mic, "#5aa8ff", 3.4); fir52(x, [[28, 290], [28, 336], [50, 336]], "#59657c", 3.4); disc(x, 28, 290, 5, "#fff");
    if (ic > 0) { curgere(x, mare, fc, "#ffe08a", 26, 2 + 1.6 * a); curgere(x, mare2, fc, "#ffe08a", 26, 2 + 1.6 * a); } if (ib > 0) { curgere(x, mic, fb, "#bfe3ff", 26, 1.7); }
    x.save(); x.translate(80, 50); x.rotate(Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et("5 V", 80, 92, "#ffd166"); et("+", 116, 40, "#ff9a8f", "center", 18); et("−", 48, 40, "#a9cdff", "center", 18);
    if (!m) { cutieR(x, 150, 36, 186, 28, 5, "#e9edf2", "#9aa3b2"); if (a > 0) { const q = x.createRadialGradient(243, 50, 10, 243, 50, 150); q.addColorStop(0, `rgba(235,245,255,${.62 * a})`); q.addColorStop(1, "rgba(235,245,255,0)"); x.fillStyle = q; x.save(); x.beginPath(); x.ellipse(243, 50, 150, 46, 0, 0, PI2); x.clip(); x.fillRect(90, 0, 306, 110); x.restore(); }
      for (let i = 0; i < 9; i++) { const X = 161 + i * 20.5; cutieR(x, X - 7, 43, 14, 14, 2, "#cfd5de", "#8a93a3"); disc(x, X, 50, 5, a > 0 ? `rgb(${Math.round(200 + 55 * a)},${Math.round(190 + 65 * a)},${Math.round(90 + 165 * a)})` : "#d9c25a"); if (a > 0) { x.save(); x.shadowColor = "#fff"; x.shadowBlur = 16 * a; disc(x, X, 50, 2 + 3.4 * a, `rgba(255,255,255,${.25 + .75 * a})`); x.restore(); } } }
    else { const cx = 243, cy = 50, d = 5 * (a - .5); disc(x, cx, cy, 42, "#0b0f18"); sfera(x, cx, cy, 40, "#6b7484", "#1c222d"); disc(x, cx, cy, 33, "#0f131b"); sfera(x, cx, cy, 30 + d * .4, "#454c5a", "#12161e"); sfera(x, cx, cy, 11 + d, "#9aa4b5", "#2a303c");
      const vr = urma.length ? k * Math.min(1, i0) * (sat ? .5 : 1) / 200 : 0; for (let i = 0; i < 3; i++) { const q = (ts * .8 + i / 3) % 1; [-1, 1].forEach((s) => { x.strokeStyle = `rgba(126,224,245,${(1 - q) * Math.min(1, vr * 1.6)})`; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 48 + q * 36, s < 0 ? Math.PI - .5 : -.5, s < 0 ? Math.PI + .5 : .5); x.stroke(); }); } }
    // tranzistorul
    const tr = foto("tranzistor"), h = 186, w = h * 224 / 652; if (tr) x.drawImage(tr, XB - w * .504, 96, w, h); else cutieR(x, XB - 32, 96, 64, 70, 8, "#16181d", "#555"); et("E", XE - 14, 246); et("C", XC + 15, 246); et("B", XB + 13, 312, "#9fd0ff");
    // sursa curentului de bază și ampermetrele
    if (!m) { cutieR(x, 42, 316, 70, 38, 4, "#1d4f8f", "#7fb2ee"); for (let i = 0; i < 6; i++) disc(x, 50 + i * 11, 322, 1.8, "#e8c66a"); et("placa", 77, 343, "#fff", "center", 13); }
    else { cutieR(x, 42, 320, 70, 32, 6, "#2b303b", "#8a93a3"); sfera(x, 60, 336, 13, "#d6dde8", "#4d5667"); for (let i = -1; i < 2; i++) linie(x, 51, 336 + i * 6, 69, 336 + i * 6, "rgba(20,26,38,.7)", 1.2); linie(x, 78, 336, 106, 336, "#7ee0f5", 2); }
    cutieR(x, 196, 316, 106, 38, 7, "#2b303b", "#5aa8ff"); lcd52(x, 201, 321, 96, 28, fmt(ib, 1) + " mA"); et("I bază", 312, 340, "#9fd0ff", "left", 13);
    cutieR(x, 238, 160, 122, 42, 7, "#2b303b", "#ff9a4d"); lcd52(x, 244, 166, 110, 30, fmt(ic, 0) + " mA"); et("I colector", 299, 152, "#ffb98a", "center", 13);
    // graficele curenților
    const F = 5, GX = 440, GW = 184; urma.push([ts, ib, ic]); urma = urma.filter((q) => ts - q[0] < F); const px = (q) => GX + GW * (1 - (ts - q) / F);
    [[106, 9, 1, "I bază, mA", "#7ec0ff", [0, 4, 8]], [250, 520, 2, "I colector, mA", "#ff9a4d", [0, 250, 500]]].forEach(([Y, M, n, t, c, L]) => { cutieR(x, 396, Y - 94, 238, 116, 10, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); et(t, GX + 8, Y - 78, c, "left", 12); L.forEach((q) => { const y = Y - q / M * 72; linie(x, GX, y, GX + GW, y, "rgba(255,255,255,.16)", 1); et(String(q), GX - 6, y + 4, "#d6e2f7", "right", 11); });
      linieF(x, GX, Y, GX + GW + 4, Y, "#fff", 1.8); linieF(x, GX, Y, GX, Y - 80, "#fff", 1.8); for (let i = 1; i < urma.length; i++) linie(x, px(urma[i - 1][0]), Y - urma[i - 1][n] / M * 72, px(urma[i][0]), Y - urma[i][n] / M * 72, c, 2.8); et("t", GX + GW - 2, Y + 15, "#fff", "center", 13); });
    cutieR(x, 396, 288, 238, 62, 10, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); et(ib > 0 ? fmt(ic, 0) + " : " + fmt(ib, 1) + (m || sat ? " ≈ " : " = ") + fmt(ic / ib, sat && !m ? 1 : 0) : "0", 515, 312, "#ffd166", "center", 16); const st = ic <= 0 ? "circuit întrerupt" : sat ? "curentul nu mai poate crește" : "I colector = β · I bază"; et(st, 515, 336, "#fff", "center", 13);
    r.b.textContent = fmt(ib, 1) + " mA"; r.c.textContent = fmt(ic, 0) + " mA"; r.e.textContent = fmt(ib + ic, 1) + " mA"; r.s.textContent = TR(ic <= 0 ? "blocat" : sat ? "deschis complet" : "amplifică"); r.s.style.fontSize = ".78em";
  });
};

S.curent = (el) => {
  const box = cutie(el, "Simulare: intensitatea curentului electric");
  indemn(box, "Schimbă intensitatea curentului. Electronii se mișcă împotriva câmpului, acul ampermetrului se deplasează, iar sarcina trecută prin secțiunea S crește uniform în timp. Mișcarea electronilor este arătată mult accelerat.");
  const P = panza(box, 640, 340, "Un conductor cu electroni liberi care se deplasează sub acțiunea câmpului electric");
  const r = afisaj(box, [["t", "Timpul Δt"], ["q", "Sarcina Δq"], ["i", "I = Δq/Δt"]]);
  const ctl = controale(box, `${rng("i", "I, A", 0, 3, 0.5, 1.5)}<button class="btn" data-k="p">Oprește cronometrul</button><button class="btn alt" data-k="z">De la zero</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let merge = true, t = 0, q = 0, ac = 0;
  const E = []; for (let i = 0; i < 40; i++) E.push([34 + i * 14.4, 68 + Math.random() * 56, Math.random() * PI2, 0.75 + Math.random() * 0.5]);
  const ION = []; for (let i = 0; i < 23; i++) for (let j = 0; j < 3; j++) ION.push([40 + i * 24.5 + (j % 2) * 12, 72 + j * 24]);
  g("p").onclick = () => { merge = !merge; g("p").textContent = TR(merge ? "Oprește cronometrul" : "Pornește cronometrul"); };
  g("z").onclick = g("i").oninput = () => { t = 0; q = 0; };
  const lit = (x, s, a, b, c, al = "left") => textF(x, s, a, b, c, al, "italic 700 18px 'Times New Roman', serif");
  return bucla(P.c, (dt) => {
    const I = +g("i").value, x = P.x; ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1); ac += (I - ac) * (1 - Math.exp(-dt * 7));
    if (merge) { t += dt; q += I * dt; } if (t > 20) { t = 0; q = 0; }
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 340); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 340); }
    // firul de cupru, desenat transparent: ionii rețelei și electronii liberi
    const cu = x.createLinearGradient(0, 56, 0, 136); cu.addColorStop(0, "#6e3417"); cu.addColorStop(.25, "#e39a68"); cu.addColorStop(.5, "#b9683a"); cu.addColorStop(1, "#4a2110");
    x.globalAlpha = .62; cutieR(x, 22, 56, 596, 80, 12, cu); x.globalAlpha = 1; x.strokeStyle = "rgba(255,205,165,.8)"; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(22, 56, 596, 80, 12); else x.rect(22, 56, 596, 80); x.stroke();
    const f = performance.now() / 90; ION.forEach(([a, b], i) => { x.globalAlpha = .55; sfera(x, a + Math.sin(f + i * 2.1) * .7, b + Math.cos(f * 1.1 + i) * .7, 7, "#ffd9b8", "#a4552a"); x.globalAlpha = 1; });
    let trec = 0;
    E.forEach((e) => {
      const v = e[0]; e[2] += dt * 7; e[0] -= I * 34 * e[3] * dt + Math.cos(e[2]) * 0.8; e[1] += Math.sin(e[2] * 1.3) * 0.6;
      if (v >= 320 && e[0] < 320) trec = 1; if (e[0] < 32) e[0] += 576; if (e[0] > 608) e[0] -= 576; e[1] = Math.max(66, Math.min(126, e[1]));
      bila41(x, e[0], e[1], 6, -1);
    });
    x.save(); x.setLineDash([6, 4]); x.strokeStyle = trec ? "#ffd166" : "#fff"; x.lineWidth = 2.5; x.fillStyle = "rgba(255,255,255,.10)"; x.beginPath(); x.ellipse(320, 96, 13, 44, 0, 0, PI2); x.fill(); x.stroke(); x.restore();
    lit(x, "S", 320, 44, "#fff", "center");
    if (I > 0) { sageataF(x, 390, 34, 540, 34, "#7ee0f5", 3); lit(x, "E", 548, 40, "#7ee0f5"); sageataF(x, 60, 34, 60 + 40 + I * 35, 34, "#ff9a4d", 4); lit(x, "I", 108 + I * 35, 40, "#ff9a4d"); }
    else textF(x, "fără câmp: doar mișcare haotică", 160, 38, "#fff", "center", "700 13px Inter, sans-serif");
    // ampermetrul
    cutieR(x, 40, 158, 210, 168, 14, "#23262e", "#5b616e"); const cd = x.createLinearGradient(0, 168, 0, 280); cd.addColorStop(0, "#fffdf4"); cd.addColorStop(1, "#e6e0cf"); cutieR(x, 52, 168, 186, 118, 8, cd, "#0d0f14");
    const ox = 145, oy = 276, un = (v) => Math.PI * (1.2 + .6 * v / 3 - 0) - 0; // de la 216° la 324°
    for (let v = 0; v <= 3.001; v += .1) { const u = un(v), m = Math.abs(v * 2 - Math.round(v * 2)) < .01, R1 = 88, R2 = m ? 76 : 82; linie(x, ox + R1 * Math.cos(u), oy + R1 * Math.sin(u), ox + R2 * Math.cos(u), oy + R2 * Math.sin(u), "#1a1a1a", m ? 2 : 1); }
    [0, 1, 2, 3].forEach((v) => { const u = un(v); text(x, String(v), ox + 65 * Math.cos(u), oy + 65 * Math.sin(u) + 5, "#1a1a1a", "center", "800 13px Inter, sans-serif"); });
    text(x, "A", ox, oy - 26, "#1a1a1a", "center", "900 18px Inter, sans-serif"); { const u = un(ac); linie(x, ox, oy, ox + 82 * Math.cos(u), oy + 82 * Math.sin(u), "#d2311f", 2.5); } disc(x, ox, oy, 9, "#23262e");
    bila41(x, 80, 308, 8, 1); bila41(x, 210, 308, 8, -1);
    // graficul sarcinii
    const gx = 330, gy = 304, gw = 270, gh = 128, X = (s) => gx + s / 20 * gw, Y = (c) => gy - c / 60 * gh; cutieR(x, 284, 158, 338, 172, 12, "rgba(6,16,44,.72)", "rgba(255,255,255,.22)");
    for (let c = 0; c <= 60; c += 20) { linie(x, gx, Y(c), gx + gw, Y(c), "rgba(255,255,255,.16)", 1); textF(x, String(c), gx - 6, Y(c) + 4, "#d6e2f7", "right", "700 11px Inter, sans-serif"); }
    for (let s = 5; s <= 20; s += 5) { linie(x, X(s), gy, X(s), gy - gh, "rgba(255,255,255,.16)", 1); textF(x, String(s), X(s), gy + 15, "#d6e2f7", "center", "700 11px Inter, sans-serif"); }
    linie(x, gx, gy, gx, gy - gh - 6, "#fff", 2); linie(x, gx, gy, gx + gw + 6, gy, "#fff", 2); textF(x, "Δq, C", gx + 8, 174, "#fff", "left", "800 12px Inter, sans-serif"); textF(x, "Δt, s", gx + gw + 8, gy - 8, "#fff", "right", "800 12px Inter, sans-serif");
    linieF(x, gx, gy, X(20), Y(20 * I), "rgba(255,154,77,.5)", 2, true); if (t > 0.05) { linieF(x, gx, gy, X(t), Y(q), "#ff9a4d", 4); disc(x, X(t), Y(q), 5, "#fff"); }
    r.t.textContent = fmt(t, 1) + " s"; r.q.textContent = fmt(q, 1) + " C"; r.i.textContent = t > 0.3 ? fmt(q / t, 1) + " A" : "—";
  });
};

/* ---------- 5.2 Legea lui Ohm și rezistența firului ---------- */
/* 5.2: fir cu contur, rezistor din fotografie, afișaj digital, graficul pe fundal închis */
function fir52(x, pts, col = "#d5dbe6", w = 4) { fire(x, pts, "rgba(5,14,40,.7)", w + 4); fire(x, pts, col, w); }
function rez52(x, X, Y, w, et, h = w * .42) { const im = foto("rezistor"); if (im) x.drawImage(im, X, Y - h / 2, w, h); else cutieR(x, X, Y - h / 2, w, h, 6, "#d9c9a3"); if (et) textF(x, et, X + w / 2, Y - h / 2 - 7, "#fff", "center", "italic 700 17px 'Times New Roman', serif"); }
function lcd52(x, X, Y, w, h, s, col = "#0f2415") { cutieR(x, X, Y, w, h, 5, "#b9cfae", "#1b1f27"); text(x, TR(s), X + w - 7, Y + h / 2 + 6, col, "right", "800 16px 'Courier New', monospace"); }
function axe52(x, GX, GY, GW, GH, nx, ny, a, b, mx, my, ly = null) {
  cutieR(x, GX - 40, GY - GH - 28, GW + 62, GH + 56, 12, "rgba(6,16,44,.72)", "rgba(255,255,255,.22)");
  for (let k = 0; k <= nx; k++) { linie(x, GX + k / nx * GW, GY, GX + k / nx * GW, GY - GH, "rgba(255,255,255,.14)", 1); textF(x, fmt(k * mx / nx, 1), GX + k / nx * GW, GY + 15, "#d6e2f7", "center", "700 11px Inter, sans-serif"); }
  for (let k = 0; k <= ny; k++) { linie(x, GX, GY - k / ny * GH, GX + GW, GY - k / ny * GH, "rgba(255,255,255,.14)", 1); if (k && my) textF(x, fmt(k * my / ny, 1), GX - 6, GY - k / ny * GH + 4, "#d6e2f7", "right", "700 11px Inter, sans-serif"); }
  linie(x, GX, GY, GX + GW + 6, GY, "#fff", 2); linie(x, GX, GY, GX, GY - GH - 6, "#fff", 2); textF(x, a, GX + GW + 14, GY - 8, "#fff", "right", "800 12px Inter, sans-serif"); if (b) textF(x, b, GX + 7, GY - GH - 12, "#fff", "left", "800 12px Inter, sans-serif");
}

S.ohm = (el) => {
  const box = cutie(el, "Simulare: legea lui Ohm și rezistența unui fir");
  indemn(box, "Alege substanța firului, lungimea, aria secțiunii și tensiunea. Rezistența nu se schimbă când schimbi tensiunea: crește doar curentul.");
  const P = panza(box, 640, 340, "Un fir conectat la o sursă reglabilă și graficul intensității în funcție de tensiune");
  const r = afisaj(box, [["r", "Rezistența R = ρl/S"], ["i", "Intensitatea I = U/R"], ["p", "Puterea P = IU"]]);
  const MAT = [["nicrom", 1.1e-6, ["#e8eaee", "#8d929c", "#4b4f58"]], ["nichelină", 4.2e-7, ["#f1ead6", "#a79f86", "#5b5542"]], ["fier", 1.0e-7, ["#d9dce2", "#747a86", "#33363e"]], ["aluminiu", 2.8e-8, ["#ffffff", "#c3c9d4", "#7d8490"]], ["cupru", 1.7e-8, ["#ffd0ac", "#c9713c", "#6a3215"]]];
  const ctl = controale(box, `<label>Substanța <select data-k="m">${MAT.map(([n, v], i) => `<option value="${i}">${n} (ρ = ${sci(v)} Ω·m)</option>`).join("")}</select></label>${rng("l", "l, m", 1, 10, 1, 4)}${rng("s", "S, mm²", 0.1, 1, 0.1, 0.5)}${rng("u", "U, V", 0, 12, 0.5, 6)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let faza = 0, cald = 0;
  return bucla(P.c, (dt) => {
    const M = MAT[+g("m").value], rho = M[1], l = +g("l").value, S2 = +g("s").value * 1e-6, U = +g("u").value, R = rho * l / S2, I = U / R, Pw = I * U, x = P.x;
    ctl.querySelector('[data-v="l"]').textContent = l; ctl.querySelector('[data-v="s"]').textContent = fmt(+g("s").value, 1); ctl.querySelector('[data-v="u"]').textContent = fmt(U, 1);
    faza += Math.min(I, 6) * 34 * dt; cald += (Math.max(0, Math.min(1, (Pw / l - 40) / 90)) - cald) * (1 - Math.exp(-dt * 4));
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 340); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 340); }
    // firul între doi suporți izolatori: lungimea desenată crește cu l, grosimea cu aria secțiunii
    const Lp = 70 + 19 * l, th = 5 + 12 * Math.sqrt(+g("s").value), xm = 158, X0 = xm - Lp / 2, X1 = xm + Lp / 2, Y = 78;
    fir52(x, [[96, 262], [96, 296], [12, 296], [12, Y], [X0, Y]], "#e0574a"); fir52(x, [[222, 262], [222, 296], [304, 296], [304, Y], [X1, Y]], "#5b93e6");
    [X0, X1].forEach((a) => { const gg = x.createLinearGradient(a - 9, 0, a + 9, 0); gg.addColorStop(0, "#6f8299"); gg.addColorStop(.4, "#e8f2fb"); gg.addColorStop(1, "#54667c"); cutieR(x, a - 9, Y + 4, 18, 40, 4, gg); disc(x, a, Y, 9, "#c9ced8"); disc(x, a, Y, 5, "#767d8a"); });
    if (cald > .02) { x.save(); x.shadowColor = `rgba(255,${90 + 90 * cald | 0},40,${cald})`; x.shadowBlur = 26 * cald; x.fillStyle = `rgba(255,110,40,${cald * .6})`; x.fillRect(X0 + 6, Y - th / 2, Lp - 12, th); x.restore(); }
    const mg = x.createLinearGradient(0, Y - th / 2, 0, Y + th / 2); M[2].forEach((c, i) => mg.addColorStop([.15, .5, 1][i], c)); x.fillStyle = mg; x.fillRect(X0 + 4, Y - th / 2, Lp - 8, th);
    if (cald > .02) { const hg = x.createLinearGradient(0, Y - th / 2, 0, Y + th / 2); hg.addColorStop(0, `rgba(255,90,30,${cald * .85})`); hg.addColorStop(.45, `rgba(255,${150 + 90 * cald | 0},${60 + 100 * cald | 0},${cald * .95})`); hg.addColorStop(1, `rgba(200,40,10,${cald * .85})`); x.fillStyle = hg; x.fillRect(X0 + 4, Y - th / 2, Lp - 8, th); }
    if (U > 0) curgere(x, [[96, 296], [12, 296], [12, Y], [X0, Y], [X1, Y], [304, Y], [304, 296], [222, 296]], faza, "#ffd166", 26, 3);
    sageataF(x, xm, 34, X0 + 6, 34, "#7ee0f5", 2.5); sageataF(x, xm, 34, X1 - 6, 34, "#7ee0f5", 2.5); textF(x, "l = " + l + " m", xm, 24, "#7ee0f5", "center", "800 14px Inter, sans-serif");
    if (Pw / l > 300) textF(x, "în realitate un astfel de fir s-ar topi", xm, 146, "#ffb1a6", "center", "800 13px Inter, sans-serif");
    // sursa reglabilă
    cutieR(x, 48, 164, 222, 104, 12, "#2b303b", "#626a79"); lcd52(x, 62, 178, 92, 34, fmt(U, 1) + " V"); lcd52(x, 164, 178, 92, 34, (I >= 100 ? fmt(I, 0) : fmt(I, 2)) + " A", I > 20 ? "#a3150c" : "#0f2415");
    disc(x, 96, 244, 11, "#d8322f"); disc(x, 96, 244, 5, "#6d0c12"); disc(x, 222, 244, 11, "#2f6fd0"); disc(x, 222, 244, 5, "#0c2a63"); textF(x, "+", 122, 251, "#ff9b8f", "center", "900 18px Inter, sans-serif"); textF(x, "−", 196, 251, "#8fc2ff", "center", "900 18px Inter, sans-serif");
    // graficul I(U)
    const GX = 368, GY = 296, GW = 240, GH = 236, Im = 5; axe52(x, GX, GY, GW, GH, 4, 5, "U, V", "I, A", 12, 5);
    const Uc = Math.min(12, Im * R); linieF(x, GX, GY, GX + Uc / 12 * GW, GY - Math.min(Im, 12 / R) / Im * GH, "#7ee0f5", 4);
    if (I <= Im) { const px = GX + U / 12 * GW, py = GY - I / Im * GH; linie(x, px, py, px, GY, "#ffd166", 2, true); linie(x, px, py, GX, py, "#ffd166", 2, true); disc(x, px, py, 7, "#ff9a4d"); disc(x, px, py, 3, "#fff"); }
    else textF(x, "curentul iese din grafic", GX + GW / 2 + 8, GY - 26, "#ffb1a6", "center", "800 13px Inter, sans-serif");
    r.r.textContent = (R < 0.1 ? sci(R, 2) : fmt(R, 2)) + OHM; r.i.textContent = (I > 1e3 ? sci(I, 2) : fmt(I, 2)) + " A"; r.p.textContent = I > 20 ? TR("aproape de scurtcircuit") : fmt(Pw, 1) + " W";
  });
};

/* ---------- 5.2 Gruparea rezistoarelor ---------- */
S.grupareR = (el) => {
  const box = cutie(el, "Simulare: gruparea rezistoarelor în serie și în paralel");
  indemn(box, "Alege rezistențele, tensiunea și modul de grupare. Punctele arată cât de repede circulă sarcina în fiecare ramură.");
  const P = panza(box, 640, 320, "Două rezistoare legate în serie sau în paralel la o sursă");
  const r = afisaj(box, [["e", "Rezistența echivalentă"], ["i", "Curenții I₁ și I₂"], ["u", "Tensiunile U₁ și U₂"]]);
  const ctl = controale(box, `${rng("a", "R₁, Ω", 1, 20, 1, 4)}${rng("b", "R₂, Ω", 1, 20, 1, 12)}${rng("u", "U, V", 2, 24, 2, 12)}<label>Gruparea <select data-k="m"><option value="s">în serie</option><option value="p">în paralel</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let f1 = 0, f2 = 0;
  return bucla(P.c, (dt) => {
    const R1 = +g("a").value, R2 = +g("b").value, U = +g("u").value, par = g("m").value === "p", x = P.x, OR = "#ffb35c", CY = "#7ee0f5";
    ["a", "b", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const Re = par ? R1 * R2 / (R1 + R2) : R1 + R2, I = U / Re, I1 = par ? U / R1 : I, I2 = par ? U / R2 : I, v = (i) => 90 * i / (i + 4);
    f1 += v(I1) * dt; f2 += v(I2) * dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 320); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 320); }
    const et = (s, a, b, c = "#fff") => textF(x, s, a, b, c, "center", "800 14px Inter, sans-serif");
    if (!par) {
      fir52(x, [[70, 118], [70, 70], [580, 70], [580, 262], [70, 262], [70, 204]]); curgere(x, [[70, 118], [70, 70], [580, 70], [580, 262], [70, 262], [70, 204]], f1, OR, 26, 3.4);
      rez52(x, 170, 70, 120, "R₁ = " + R1 + " Ω"); rez52(x, 390, 70, 120, "R₂ = " + R2 + " Ω");
      et("U₁ = " + fmt(I1 * R1, 1) + " V", 230, 122, "#ffd166"); et("U₂ = " + fmt(I2 * R2, 1) + " V", 450, 122, "#ffd166"); et("I = " + fmt(I, 2) + " A", 340, 246, OR);
      // tensiunile împart lungimea barei
      const w = 330, a = w * R1 / (R1 + R2); cutieR(x, 175, 156, a, 26, 4, "#d9803a"); cutieR(x, 175 + a, 156, w - a, 26, 4, "#2f86b8"); if (a > 34) et("U₁", 175 + a / 2, 174); if (w - a > 34) et("U₂", 175 + a + (w - a) / 2, 174); et("U = U₁ + U₂ = " + U + " V", 340, 206);
      et("același curent I", 340, 296, OR);
    } else {
      fir52(x, [[70, 118], [70, 52], [190, 52], [190, 206]]); fir52(x, [[190, 100], [500, 100]]); fir52(x, [[190, 206], [500, 206]]); fir52(x, [[500, 100], [500, 270], [70, 270], [70, 204]]);
      curgere(x, [[70, 118], [70, 52], [190, 52], [190, 100]], (f1 + f2) / 2, "#ffd166", 26, 3.6); curgere(x, [[190, 100], [500, 100], [500, 206]], f1, OR, 26, 3.4); curgere(x, [[190, 100], [190, 206], [500, 206]], f2, CY, 26, 3.4); curgere(x, [[500, 206], [500, 270], [70, 270], [70, 204]], (f1 + f2) / 2, "#ffd166", 26, 3.6);
      rez52(x, 285, 100, 120, "R₁ = " + R1 + " Ω"); rez52(x, 285, 206, 120, "R₂ = " + R2 + " Ω"); disc(x, 190, 100, 6, "#fff"); disc(x, 500, 206, 6, "#fff");
      et("I₁ = " + fmt(I1, 2) + " A", 568, 106, OR); et("I₂ = " + fmt(I2, 2) + " A", 568, 212, CY); et("I = I₁ + I₂ = " + fmt(I, 2) + " A", 300, 298, "#ffd166"); et("aceeași tensiune U", 345, 34, "#fff");
    }
    baterie46(x, 70, 161, U + " V");
    r.e.textContent = fmt(Re, 2) + OHM; r.i.textContent = fmt(I1, 2) + "; " + fmt(I2, 2) + " A"; r.u.textContent = fmt(I1 * R1, 1) + "; " + fmt(I2 * R2, 1) + " V";
  });
};

/* ---------- 5.2 Legea lui Ohm pentru circuitul întreg, puterea și randamentul ---------- */
S.circuitIntreg = (el) => {
  const box = cutie(el, "Simulare: circuitul întreg, puterea și randamentul");
  indemn(box, "Schimbă rezistența exterioară R. Urmărește cum scade tensiunea la borne când crește curentul și pentru ce valoare a lui R puterea din consumator este maximă.");
  const P = panza(box, 640, 340, "Circuit cu sursă, rezistență interioară și consumator, alături de graficul puterii în funcție de rezistența exterioară");
  const r = afisaj(box, [["i", "I = ℰ/(R + r)"], ["u", "U = IR; u = Ir"], ["p", "Puterea P = I²R"], ["e", "Randamentul η"]]);
  const ctl = controale(box, `${rng("e", "ℰ, V", 1.5, 12, 0.5, 6)}${rng("r", "r, Ω", 0.5, 4, 0.5, 1)}${rng("R", "R, Ω", 0, 20, 0.5, 4)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let faza = 0;
  return bucla(P.c, (dt) => {
    const E = +g("e").value, ri = +g("r").value, R = +g("R").value, I = E / (R + ri), U = I * R, P2 = I * I * R, eta = R / (R + ri), x = P.x;
    ["e", "r", "R"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(+g(k).value, 1)));
    faza += 110 * I / (I + 3) * dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 340); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 340); }
    // circuitul: sursa (ℰ și r) în chenar, consumatorul R sus, voltmetrul pe bornele sursei
    const sc = R === 0; fir52(x, [[60, 170], [60, 52], [290, 52], [290, 300], [60, 300], [60, 262]], sc ? "#ff7a6b" : "#d5dbe6");
    x.save(); x.setLineDash([7, 5]); x.strokeStyle = "rgba(255,255,255,.6)"; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(16, 118, 196, 200, 12); else x.rect(16, 118, 196, 200); x.stroke(); x.restore();
    curgere(x, [[60, 170], [60, 52], [290, 52], [290, 300], [60, 300], [60, 262]], faza, "#ffd166", 26, 3.4);
    if (sc) textF(x, "scurtcircuit", 175, 36, "#ffb1a6", "center", "800 15px Inter, sans-serif"); else rez52(x, 122, 52, 106, "R = " + fmt(R, 1) + " Ω");
    baterie46(x, 60, 216, "ℰ"); rez52(x, 112, 300, 72, "r = " + fmt(ri, 1) + " Ω");
    textF(x, "ℰ = " + fmt(E, 1) + " V", 148, 222, "#fff", "center", "800 14px Inter, sans-serif");
    fir52(x, [[60, 100], [100, 100]], "#5b93e6", 3); fir52(x, [[206, 100], [290, 100]], "#5b93e6", 3); cutieR(x, 98, 82, 110, 36, 6, "#2b303b", "#626a79"); lcd52(x, 103, 87, 100, 26, fmt(U, 2) + " V");
    // ampermetrul
    disc(x, 290, 200, 19, "#23262e"); disc(x, 290, 200, 16, "#f6f1e2"); text(x, "A", 290, 206, "#1a1a1a", "center", "900 16px Inter, sans-serif"); textF(x, fmt(I, 2) + " A", 266, 250, "#ffd166", "right", "800 14px Inter, sans-serif");
    // graficele P(R) și η(R)
    const GX = 364, GY = 296, GW = 246, GH = 220, Rm = 20, Pm = E * E / (4 * ri), H = GH * .92; axe52(x, GX, GY, GW, GH, 4, 4, "R, Ω", null, 20, 0);
    const cb = (f, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); for (let k = 0; k <= 200; k++) { const RR = k / 10, X = GX + RR / Rm * GW, Y = GY - f(RR) * H; k ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); };
    const fp = (q) => 4 * ri * q / ((q + ri) * (q + ri)), fe = (q) => q / (q + ri); cb(fe, "#7ee0f5", 3); cb(fp, "#ff9a4d", 4);
    const Xm = GX + ri / Rm * GW; linie(x, Xm, GY, Xm, GY - H, "rgba(255,255,255,.6)", 1.5, true); textF(x, "R = r", Xm + 4, GY - H - 9, "#fff", "left", "800 12px Inter, sans-serif");
    textF(x, "P", GX + GW - 4, GY - fp(20) * H - 10, "#ff9a4d", "right", "italic 700 18px 'Times New Roman', serif"); textF(x, "η", GX + GW - 4, GY - fe(20) * H - 8, "#7ee0f5", "right", "italic 700 18px 'Times New Roman', serif");
    const px = GX + R / Rm * GW; disc(x, px, GY - fe(R) * H, 6, "#7ee0f5"); disc(x, px, GY - fp(R) * H, 8, "#ff9a4d"); disc(x, px, GY - fp(R) * H, 3.5, "#fff");
    r.i.textContent = fmt(I, 2) + " A"; r.u.textContent = fmt(U, 2) + "; " + fmt(I * ri, 2) + " V"; r.p.textContent = fmt(P2, 2) + " W"; r.e.textContent = fmt(100 * eta, 1) + " %";
  });
};

/* ---------- 5.3 Multimetrul digital ---------- */
S.multimetru = (el) => {
  const box = cutie(el, "Simulare: măsurări cu multimetrul digital");
  indemn(box, "În circuit sunt o baterie de 9 V și rezistoarele R₁ = 100 Ω și R₂ = 200 Ω, legate în serie. Alege mărimea, domeniul și locul în care pui sondele, apoi citește ecranul.");
  const P = panza(box, 640, 370, "Circuitul cu baterie și două rezistoare, multimetrul și ecranul lui");
  const r = afisaj(box, [["s", "Ce se întâmplă"]]);
  const DOM = { V: [["200 mV", 0.2, 1, "mV", 1e3], ["2 V", 2, 3, "V", 1], ["20 V", 20, 2, "V", 1], ["200 V", 200, 1, "V", 1]],
    A: [["20 mA", 0.02, 2, "mA", 1e3], ["200 mA", 0.2, 1, "mA", 1e3], ["10 A", 10, 2, "A", 1]],
    O: [["200 Ω", 200, 1, "Ω", 1], ["2 kΩ", 2000, 3, "kΩ", 1e-3], ["20 kΩ", 2e4, 2, "kΩ", 1e-3], ["200 kΩ", 2e5, 1, "kΩ", 1e-3]] };
  const ctl = controale(box, `<label>Mărimea <select data-k="f"><option value="V">V⎓ tensiune</option><option value="A">A⎓ intensitate</option><option value="O">Ω rezistență</option></select></label>
    <label>Domeniul <select data-k="d"></select></label>
    <label>Sondele <select data-k="c"><option value="p">în paralel cu R₁</option><option value="b">la bornele bateriei</option><option value="s">în serie, în locul firului dintre R₁ și R₂</option></select></label>
    <label>Bateria <select data-k="b"><option value="1">în circuit</option><option value="0">scoasă din circuit</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const dom = () => { const f = g("f").value; g("d").innerHTML = DOM[f].map((d, i) => `<option value="${i}">${d[0]}</option>`).join(""); g("d").value = String(DOM[f].length - 1); };
  dom(); g("d").value = "2"; g("f").onchange = dom; r.s.style.cssText = "white-space:normal;font:600 15px/1.45 Inter,system-ui,sans-serif;display:block;min-height:44px";
  let faza = 0, rot = 0, T = 0; const S0 = {};
  const cablu = (x, a, b, col) => { const d = () => { x.beginPath(); x.moveTo(a[0], a[1]); x.bezierCurveTo(a[2], a[3], b[2], b[3], b[0], b[1]); }; x.lineCap = "round"; x.strokeStyle = "rgba(5,10,28,.65)"; x.lineWidth = 9; d(); x.stroke(); x.strokeStyle = col; x.lineWidth = 5; d(); x.stroke(); x.lineCap = "butt"; };
  const sonda = (x, px, py, u, col) => { x.save(); x.translate(px, py); x.rotate(u); linie(x, 0, 0, 0, 14, "#dfe4ec", 3); cutieR(x, -5, 13, 10, 40, 4, col, "rgba(5,10,28,.7)"); cutieR(x, -8, 20, 16, 5, 2, col, "rgba(5,10,28,.7)"); x.restore(); };
  return bucla(P.c, (dt) => {
    const f = g("f").value, d = DOM[f][+g("d").value], c = g("c").value, bat = g("b").value === "1", x = P.x; T += dt;
    let val = null, mes = "", curent = 0, ars = false;
    if (f === "V") {
      if (!bat) { val = 0; mes = TR("Bateria este scoasă: în circuit nu există tensiune."); }
      else if (c === "p") { val = 3; curent = 0.03; mes = TR("Voltmetrul legat în paralel arată tensiunea pe R₁: U₁ = IR₁ = 3 V."); }
      else if (c === "b") { val = 9; curent = 0.03; mes = TR("La bornele bateriei voltmetrul arată tensiunea ei, practic egală cu ℰ."); }
      else { val = 9; mes = TR("Voltmetrul legat în serie are rezistența foarte mare: curentul aproape dispare, iar aparatul arată tensiunea bateriei. Măsurarea este greșită."); }
    } else if (f === "A") {
      if (!bat) { val = 0; mes = TR("Fără baterie prin circuit nu trece curent."); }
      else if (c === "s") { val = 0.03; curent = 0.03; mes = TR("Ampermetrul legat în serie arată curentul din circuit: I = 9 V / 300 Ω = 30 mA."); }
      else if (c === "p") { val = 0.04500001; curent = 0.045; mes = TR("Greșit! Ampermetrul legat în paralel scurtcircuitează rezistorul R₁, iar curentul crește la 45 mA."); }
      else { ars = true; mes = TR("Scurtcircuit! Ampermetrul legat direct la bornele bateriei are rezistența foarte mică, iar siguranța lui se arde."); }
    } else {
      if (bat) { val = NaN; mes = TR("Rezistența nu se măsoară cu bateria în circuit: scoate mai întâi bateria."); }
      else if (c === "p") { val = 100; mes = TR("Cu bateria scoasă, circuitul este deschis și multimetrul arată rezistența lui R₁."); }
      else if (c === "b") { val = 300; mes = TR("În locul bateriei multimetrul arată rezistența grupării în serie R₁ + R₂ = 300 Ω."); }
      else { val = Infinity; mes = TR("Între capetele firului întrerupt circuitul este deschis: rezistența este foarte mare."); }
    }
    faza += curent * 900 * dt;
    // ecranul: 3½ cifre, cel mult 1999 de unități
    let ecr;
    if (ars) ecr = "- - - -";
    else if (val === null || isNaN(val)) ecr = "Err";
    else if (Math.abs(val) > d[1] || !isFinite(val)) { ecr = "1"; mes += " " + TR("Pe ecran apare „1”: valoarea depășește domeniul ales."); }
    else ecr = fx(val * d[4], d[2]);
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 370); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 370); }
    // circuitul
    const L = [[50, 160], [50, 70], [216, 70]], D = [[250, 70], [396, 70], [396, 318], [50, 318], [50, 246]];
    fir52(x, L); fir52(x, D); if (c !== "s") fir52(x, [[214, 70], [252, 70]]);
    if (curent > 0 && !ars) { if (c === "s") { curgere(x, L, faza, "#ffd166", 26, 3.4); curgere(x, D, faza, "#ffd166", 26, 3.4); } else curgere(x, [...L, ...D], faza, "#ffd166", 26, 3.4); }
    rez52(x, 86, 70, 100, "R₁ = 100 Ω"); rez52(x, 278, 70, 100, "R₂ = 200 Ω");
    if (bat) baterie46(x, 50, 206, "9 V"); else { x.save(); x.globalAlpha = .35; x.translate(150, 206); x.rotate(.5); baterie46(x, 0, 0, "9 V"); x.restore(); textF(x, "bateria scoasă", 150, 276, "#d6e2f7", "center", "700 13px Inter, sans-serif"); disc(x, 50, 160, 5, "#fff"); disc(x, 50, 246, 5, "#fff"); }
    if (c === "s") { disc(x, 216, 70, 5, "#fff"); disc(x, 250, 70, 5, "#fff"); }
    // multimetrul: fotografia, comutatorul rotit, domeniile și ecranul
    const X = 436, Y = 6, k = .555, im = foto("multim"); if (im) x.drawImage(im, X, Y, 336 * k, 636 * k); else cutieR(x, X, Y, 336 * k, 636 * k, 18, "#262b35", "#f0a92a");
    const kx = X + 167 * k, ky = Y + 357 * k, n = DOM[f].length, ung = (i) => (i - (n - 1) / 2) * (n > 3 ? .62 : .72), tinta = ung(+g("d").value); rot += (tinta - rot) * (1 - Math.exp(-dt * 10));
    const ko = foto("comut"); x.save(); x.translate(kx, ky); x.rotate(rot); if (ko) x.drawImage(ko, -78 * k, -78 * k, 156 * k, 156 * k); x.restore();
    DOM[f].forEach((q, i) => { const u = ung(i), a = i === +g("d").value; textF(x, q[0].replace(/ .*/, ""), kx + 60 * Math.sin(u), ky - 60 * Math.cos(u) + 5, a ? "#ffd166" : "#c6cedd", "center", (a ? "900 14px" : "700 11px") + " Inter, sans-serif"); });
    textF(x, d[0].replace(/^\S+ /, "") + (f === "O" ? "" : " ⎓"), kx, ky + 62, "#ffd166", "center", "800 13px Inter, sans-serif");
    if (ars) { x.fillStyle = `rgba(190,40,30,${.45 + .3 * Math.sin(T * 9)})`; x.fillRect(X + 61 * k, Y + 84 * k, 216 * k, 104 * k); }
    text(x, ecr === "1" || ars || ecr === "Err" ? ecr : ecr + " " + d[3], ecr === "1" ? X + 84 * k : X + 268 * k, Y + 150 * k, "#16211b", ecr === "1" ? "center" : "right", "800 19px 'Courier New', monospace");
    // sondele: neagra în COM, roșia în VΩmA sau în 10A
    const amp = f === "A" && d[1] >= 10, sy = Y + 528 * k, sN = X + 167 * k, sR = X + (amp ? 83 : 250) * k;
    ["10A", "COM", "VΩmA"].forEach((s, i) => text(x, s, X + (83 + 83.5 * i) * k, sy - 20, "#e8edf6", "center", "800 9px Inter, sans-serif"));
    const p = c === "p" ? [[78, 70, -.12], [196, 70, .12]] : c === "b" ? [[50, 148, -1.25], [50, 262, -1.75]] : [[218, 70, .12], [248, 70, -.12]];
    [[p[1], sN, "#2a2e38", 26], [p[0], sR, "#d8322f", 0]].forEach(([q, s, col, e]) => { const ex = q[0] - 53 * Math.sin(q[2]), ey = q[1] + 53 * Math.cos(q[2]); cablu(x, [ex, ey, ex - 90 * Math.sin(q[2]), ey + 90 * Math.cos(q[2])], [s, sy, s - 10, sy + 90 - e], col === "#2a2e38" ? "#4a5160" : col); disc(x, s, sy, 7, col); sonda(x, q[0], q[1], q[2], col); disc(x, q[0], q[1], 4, "#fff"); });
    if (ars) for (let i = 0; i < 7; i++) { const u = Math.random() * PI2, l = 10 + Math.random() * 16; linie(x, 50, 148, 50 + l * Math.cos(u), 148 + l * Math.sin(u), "#fff2a8", 2); }
    r.s.textContent = mes;
  });
};

/* ---------- 5.4 (e) Teoremele lui Kirchhoff ---------- */
S.kirchhoff = (el) => {
  const box = cutie(el, "Simulare: curenții dintr-un circuit ramificat");
  indemn(box, "Schimbă tensiunile electromotoare și rezistențele. Sensurile alese sunt cele din figura temei; dacă un curent iese negativ, săgeata se întoarce.");
  const P = panza(box, 640, 350, "Circuit ramificat cu două surse și trei rezistoare");
  const r = afisaj(box, [["i1", "I₁"], ["i2", "I₂"], ["i3", "I₃"], ["n", "Nodul A: I₁ + I₃ − I₂"]]);
  const ctl = controale(box, `${rng("e1", "ℰ₁, V", 0, 12, 1, 12)}${rng("e2", "ℰ₂, V", 0, 12, 1, 6)}${rng("a", "R₁, Ω", 1, 10, 1, 2)}${rng("b", "R₂, Ω", 1, 10, 1, 4)}${rng("c", "R₃, Ω", 1, 10, 1, 2)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let f1 = 0, f2 = 0, f3 = 0;
  const rezV = (x, X, Y, w) => { x.save(); x.translate(X, Y); x.rotate(Math.PI / 2); rez52(x, -w / 2, 0, w); x.restore(); };
  return bucla(P.c, (dt) => {
    const E1 = +g("e1").value, E2 = +g("e2").value, R1 = +g("a").value, R2 = +g("b").value, R3 = +g("c").value, x = P.x;
    ["e1", "e2", "a", "b", "c"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const det = (R1 + R2) * (R2 + R3) - R2 * R2, z = (q) => Math.abs(q) < 1e-9 ? 0 : q, I1 = z((E1 * (R2 + R3) - R2 * E2) / det), I3 = z(((R1 + R2) * E2 - R2 * E1) / det), I2 = z(I1 + I3), v = (i) => 100 * i / (Math.abs(i) + 2);
    f1 += v(I1) * dt; f2 += v(I2) * dt; f3 += v(I3) * dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 350); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 350); }
    const XL = 96, XM = 320, XR = 544, YT = 62, YB = 306, c1 = "#ff9a4d", c2 = "#7ee787", c3 = "#7ee0f5";
    fir52(x, [[XL, YT], [XR, YT], [XR, YB], [XL, YB], [XL, YT]]); fir52(x, [[XM, YT], [XM, YB]]);
    curgere(x, [[XM, YB], [XL, YB], [XL, YT], [XM, YT]], f1, c1, 26, 3.6); curgere(x, [[XM, YT], [XM, YB]], f2, c2, 26, 3.6); curgere(x, [[XM, YB], [XR, YB], [XR, YT], [XM, YT]], f3, c3, 26, 3.6);
    baterie46(x, XL, 134, E1 + " V"); baterie46(x, XR, 134, E2 + " V"); rezV(x, XL, 238, 88); rezV(x, XM, 206, 100); rezV(x, XR, 238, 88);
    const et = (s, a, b, c = "#fff", al = "center") => textF(x, s, a, b, c, al, "800 14px Inter, sans-serif"), lt = (s, a, b, al) => textF(x, s, a, b, "#fff", al, "italic 700 17px 'Times New Roman', serif");
    lt("ℰ₁", XL - 28, 140, "right"); lt("ℰ₂", XR + 28, 140, "left"); lt("R₁ = " + R1 + " Ω", XL + 30, 244, "left"); lt("R₂ = " + R2 + " Ω", XM + 32, 212, "left"); lt("R₃ = " + R3 + " Ω", XR - 30, 244, "right");
    [[YT, "A", -14], [YB, "B", 26]].forEach(([Y, s, d]) => { x.fillStyle = "rgba(255,209,102,.35)"; x.beginPath(); x.arc(XM, Y, 13, 0, PI2); x.fill(); disc(x, XM, Y, 7, "#ffd166"); et(s, XM, Y + d - (d < 0 ? 4 : 0), "#ffd166"); });
    // săgeata arată sensul real; lungimea ei crește cu intensitatea
    const L = (i) => 16 + 22 * Math.abs(i) / (Math.abs(i) + 1.5), sag = (X, Y, dx, dy, i, c) => { if (!i) return; const s = Math.sign(i), l = L(i); sageataF(x, X - s * dx * l, Y - s * dy * l, X + s * dx * l, Y + s * dy * l, c, 5); };
    sag(208, YT, 1, 0, I1, c1); et("I₁ = " + fmt(Math.abs(I1), 2) + " A", 208, 34, c1); sag(432, YT, -1, 0, I3, c3); et("I₃ = " + fmt(Math.abs(I3), 2) + " A", 432, 34, c3); sag(XM, 112, 0, 1, I2, c2); et("I₂ = " + fmt(Math.abs(I2), 2) + " A", XM + 18, 118, c2, "left");
    if (I1 < 0 && E1 > 0) et("sursa ℰ₁ se încarcă", 208, 338, "#ffd166"); if (I3 < 0 && E2 > 0) et("sursa ℰ₂ se încarcă", 432, 338, "#ffd166");
    r.i1.textContent = fmt(I1, 2) + " A"; r.i2.textContent = fmt(I2, 2) + " A"; r.i3.textContent = fmt(I3, 2) + " A"; r.n.textContent = fmt(z(I1 + I3 - I2), 2) + " A";
  });
};

/* ---------- 5.5 (e) Șuntul și rezistența adițională ---------- */
S.sunt = (el) => {
  const box = cutie(el, "Simulare: lărgirea domeniului de măsurare");
  indemn(box, "Aparatul de bază măsoară cel mult 10 mA și are rezistența de 5 Ω. Alege noul domeniu: simularea calculează rezistorul necesar, iar acul arată ce parte din curent trece prin aparat.");
  const P = panza(box, 640, 340, "Aparatul de măsurat cu șunt sau cu rezistență adițională și scala lui");
  const r = afisaj(box, [["n", "De câte ori crește domeniul n"], ["x", "Rezistorul necesar"], ["a", "Prin aparat"]]);
  const Im = 0.01, R0 = 5, Um = Im * R0;
  const ctl = controale(box, `<label>Folosim aparatul ca <select data-k="m"><option value="A">ampermetru cu șunt</option><option value="V">voltmetru cu rezistență adițională</option></select></label><label>Noul domeniu <select data-k="d"></select></label>${rng("x", "valoarea măsurată, % din domeniu", 0, 100, 5, 60)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const DA = [0.05, 0.1, 0.5, 1, 5], DV = [1, 5, 10, 50, 100];
  const dom = () => { const A = g("m").value === "A"; g("d").innerHTML = (A ? DA : DV).map((v, i) => `<option value="${i}">${A ? fmt(v, 2) + " A" : v + " V"}</option>`).join(""); g("d").value = "1"; };
  dom(); g("m").onchange = dom;
  let f1 = 0, f2 = 0, ac = 0;
  const ohmi = (R) => (R < 1000 ? sci(R, 3) + " Ω" : fmt(R / 1000, 2) + " kΩ");
  return bucla(P.c, (dt) => {
    const A = g("m").value === "A", max = (A ? DA : DV)[+g("d").value], n = max / (A ? Im : Um), fr2 = +g("x").value / 100, x = P.x;
    ctl.querySelector('[data-v="x"]').textContent = g("x").value;
    const Rx = A ? R0 / (n - 1) : R0 * (n - 1), ia = fr2 * Im; ac += (fr2 - ac) * (1 - Math.exp(-dt * 8)); f1 += fr2 * 26 * dt; f2 += fr2 * 90 * dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 340); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 340); }
    const et = (s, a, b, c = "#fff", al = "center") => textF(x, s, a, b, c, al, "800 14px Inter, sans-serif");
    const mic = (X, Y, l) => { disc(x, X, Y, 23, "#e0a21b"); disc(x, X, Y, 18, "#f6f1e2"); text(x, l, X, Y + 7, "#1a1a1a", "center", "900 20px Inter, sans-serif"); };
    if (A) {
      const N1 = [100, 170], N2 = [280, 170], sus = [N1, [100, 88], [280, 88], N2], jos = [N1, [100, 246], [280, 246], N2];
      fir52(x, [[14, 170], N1]); fir52(x, [N2, [334, 170]]); fir52(x, sus); fir52(x, jos);
      if (fr2) { curgere(x, [[14, 170], N1], f2, "#ffd166", 20, 4); curgere(x, jos, f2, "#ff9a4d", 20, 4); curgere(x, [N2, [334, 170]], f2, "#ffd166", 20, 4); curgere(x, sus, f1, "#7ee0f5", 34, 3); }
      disc(x, ...N1, 7, "#ffd166"); disc(x, ...N2, 7, "#ffd166"); mic(190, 88, "A"); rez52(x, 130, 246, 120);
      et("I = " + fmt(fr2 * max, 3) + " A", 8, 150, "#ffd166", "left"); et("I = " + fmt(ia * 1000, 1) + " mA", 190, 52, "#7ee0f5"); et("I = " + fmt(fr2 * max - ia, 3) + " A", 190, 212, "#ff9a4d"); et("Rș = " + ohmi(Rx), 190, 294);
    } else {
      const f = [[14, 170], [334, 170]]; fir52(x, f); if (fr2) curgere(x, f, f1, "#7ee0f5", 30, 3); disc(x, 20, 170, 7, "#ffd166"); disc(x, 328, 170, 7, "#ffd166"); rez52(x, 50, 170, 130); mic(256, 170, "V");
      et("Rad = " + ohmi(Rx), 115, 134); et("I = " + fmt(ia * 1000, 1) + " mA", 256, 134, "#7ee0f5");
      sageataF(x, 115, 222, 24, 222, "#ff9a4d", 2.5); sageataF(x, 115, 222, 206, 222, "#ff9a4d", 2.5); et(fmt(fr2 * (max - Um), 2) + " V", 115, 246, "#ff9a4d");
      sageataF(x, 268, 222, 212, 222, "#7ee0f5", 2.5); sageataF(x, 268, 222, 324, 222, "#7ee0f5", 2.5); et(fmt(fr2 * Um * 1000, 0) + " mV", 268, 246, "#7ee0f5"); et("U = " + fmt(fr2 * max, 2) + " V", 174, 292, "#ffd166");
    }
    // aparatul din fotografie: scala nouă sus, scala lui proprie dedesubt
    const k = .52, X = 360, Y = 22, im = foto("aparat"); if (im) x.drawImage(im, X, Y, 514 * k, 562 * k); else cutieR(x, X, Y, 267, 264, 14, "#e8ebef", "#222");
    const CX = X + 256 * k, CY = Y + 400 * k, R = 142, a0 = Math.PI * 1.29, a1 = Math.PI * 1.71, u = (q) => a0 + (a1 - a0) * q, pt = (q, rr) => [CX + rr * Math.cos(u(q)), CY + rr * Math.sin(u(q))];
    x.strokeStyle = "#1b2a44"; x.lineWidth = 2; x.beginPath(); x.arc(CX, CY, R, a0, a1); x.stroke(); x.strokeStyle = "#0b7fa0"; x.lineWidth = 1.5; x.beginPath(); x.arc(CX, CY, R - 34, a0, a1); x.stroke();
    for (let i = 0; i <= 50; i++) { const q = i / 50, m = i % 10 === 0, [a, b] = pt(q, R), [c, d] = pt(q, R + (m ? 11 : i % 5 ? 5 : 8)); linie(x, a, b, c, d, "#1b2a44", m ? 2 : 1); if (m) { const [p, s] = pt(q, R + 22); text(x, fmt(max * q, 2), p, s + 4, "#1b2a44", "center", "800 11.5px Inter, sans-serif"); const [e, h] = pt(q, R - 34), [o, l] = pt(q, R - 40); linie(x, e, h, o, l, "#0b7fa0", 1.5); const [v, w] = pt(q, R - 50); text(x, String(10 * q), v, w + 4, "#0b7fa0", "center", "700 10px Inter, sans-serif"); } }
    text(x, A ? "A" : "V", CX, CY - 52, "#1b2a44", "center", "900 22px Inter, sans-serif"); text(x, "mA", CX + 62, CY - 48, "#0b7fa0", "center", "800 11px Inter, sans-serif");
    { const [a, b] = pt(ac, R + 4); linie(x, CX, CY, a, b, "#c7362b", 2.5); } disc(x, CX, CY, 9, "#1b2a44");
    r.n.textContent = fmt(n, 0); r.x.textContent = (A ? "Rș = " : "Rad = ") + ohmi(Rx); r.a.textContent = fmt(ia * 1000, 2) + " mA";
  });
};

/* 5.5 (e) Potențiometrul: cursorul se trage pe reostatul din fotografie */
S.potentiometru = (el) => {
  const box = cutie(el, "Simulare: potențiometrul");
  indemn(box, "Trage cursorul de-a lungul bobinei. Tensiunea de pe bec crește lin de la zero până la tensiunea sursei.");
  const P = panza(box, 640, 360, "Reostat legat ca potențiometru, cu sursă, bec și voltmetru");
  const r = afisaj(box, [["x", "Partea din bobină, x"], ["u", "Tensiunea pe bec"], ["p", "Puterea becului"]]);
  const ctl = controale(box, rng("u", "Tensiunea sursei, V", 6, 12, 1, 12)), SU = ctl.querySelector('[data-k="u"]');
  const K = 640 / 1344, A0 = 326, A1 = 1010, R0 = 10, RB = 100; let q = .5, f = 0;
  const muta = (a) => { q = Math.max(0, Math.min(1, (a / K - A0) / (A1 - A0))); };
  tragere(P, { start: (a, b) => { const ok = b > 70 && b < 245 && a > 120 && a < 520; if (ok) muta(a); return ok; }, muta: (a) => muta(a), lasa: () => {} });
  return bucla(P.c, (dt) => {
    const x = P.x, U0 = +SU.value, a = q * R0, Rp = a * RB / (a + RB) || 0, U = U0 * Rp / (Rp + R0 - a), Pb = U * U / RB, lum = Math.pow(U / 12, 2); ctl.querySelector('[data-v="u"]').textContent = U0; f += 40 * dt;
    const bg = foto("reostat"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#1a1512"; x.fillRect(0, 0, 640, 360); cutieR(x, 138, 152, 364, 86, 8, "#6b625c"); }
    const cx = (A0 + (A1 - A0) * q) * K, im = foto("cursor"); 
    const ro = [[116, 206], [116, 322], [522, 322], [522, 206]], al = [[512, 92], [512, 34], [28, 34], [28, 203], [106, 203]];
    fir52(x, ro, "#d9493d"); fir52(x, al, "#4c86dc"); curgere(x, ro.slice().reverse(), -f, "#ffd166", 26, 3); if (U > .05) curgere(x, al, f * U / 12, "#ffd166", 26, 3);
    if (im) x.drawImage(im, cx - 68 * K, 162 * K, 138 * K, 222 * K); else cutieR(x, cx - 20, 80, 40, 100, 5, "#444");
    x.save(); x.translate(320, 322); x.rotate(Math.PI / 2); baterie46(x, 0, 0, ""); x.restore();
    // becul
    const bx = 230, by = 40; if (lum > .002) { const g = x.createRadialGradient(bx, by, 4, bx, by, 80); g.addColorStop(0, `rgba(255,214,120,${.95 * Math.sqrt(lum)})`); g.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = g; x.fillRect(bx - 80, 0, 160, 120); }
    cutieR(x, bx - 34, by - 12, 18, 24, 3, "#b9a26a", "#5c4d28"); x.fillStyle = `rgba(255,${225 + 25 * lum | 0},${150 + 90 * lum | 0},${.22 + .75 * Math.sqrt(lum)})`; x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 2; x.beginPath(); x.arc(bx + 6, by, 23, 0, PI2); x.fill(); x.stroke(); fire(x, [[bx - 16, by - 5], [bx + 4, by - 8], [bx + 10, by], [bx + 4, by + 8], [bx - 16, by + 5]], lum > .02 ? "#fff6d8" : "#8a6a3a", 2);
    cutieR(x, 340, 12, 112, 44, 7, "#2b303b", "#626a79"); lcd52(x, 346, 18, 100, 32, fmt(U, 1) + " V");
    const et = (s, a, b, c) => textF(x, s, a, b, c, "center", "800 14px Inter, sans-serif"); 
    if (q > .06) sageataF(x, A0 * K + 8, 262, cx, 262, "#7ee0f5", 3); et("U = " + fmt(U, 1) + " V", Math.max(200, (A0 * K + cx) / 2), 286, "#7ee0f5"); et("U₀ = " + U0 + " V", 446, 346, "#ffd166");
    r.x.textContent = fmt(q * 100, 0) + " %"; r.u.textContent = fmt(U, 1) + " V"; r.p.textContent = fmt(Pb, 2) + " W";
  });
};

/* ---------- 5.6 (e) Clasa de precizie și alegerea domeniului ---------- */
S.clasaPrecizie = (el) => {
  const box = cutie(el, "Simulare: eroarea unui voltmetru analogic");
  indemn(box, "Alege clasa de precizie și domeniul. Eroarea absolută depinde doar de clasă și de domeniu, dar eroarea relativă a citirii este mai mică când acul deviază mai mult.");
  const P = panza(box, 640, 360, "Scala unui voltmetru analogic cu acul deviat");
  const r = afisaj(box, [["d", "Eroarea absolută ΔU = εUmax"], ["e", "Eroarea relativă a citirii"], ["c", "Valoarea unei diviziuni"]]);
  const ctl = controale(box, `<label>Clasa de precizie <select data-k="k"><option value="0.5">${fmt(.5, 1)}</option><option value="1.5">${fmt(1.5, 1)}</option><option value="2.5" selected>${fmt(2.5, 1)}</option></select></label><label>Domeniul <select data-k="d"><option value="3">3 V</option><option value="15">15 V</option><option value="45">45 V</option></select></label>${rng("u", "U, V", 0.5, 40, 0.1, 2.4)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`); let ac = 0;
  return bucla(P.c, (dt) => {
    const k = +g("k").value / 100, Um = +g("d").value, U = +g("u").value, x = P.x, dU = k * Um, iese = U > Um; ctl.querySelector('[data-v="u"]').textContent = fmt(U, 1);
    ac += (Math.min(U / Um, 1.05) - ac) * (1 - Math.exp(-dt * 8));
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const s = .62, X = 14, Y = 8, im = foto("aparat"); if (im) x.drawImage(im, X, Y, 514 * s, 562 * s); else cutieR(x, X, Y, 319, 316, 14, "#e8ebef", "#222");
    const CX = X + 256 * s, CY = Y + 410 * s, R = 172, a0 = Math.PI * 1.29, a1 = Math.PI * 1.71, u = (q) => a0 + (a1 - a0) * q, pt = (q, w) => [CX + w * Math.cos(u(q)), CY + w * Math.sin(u(q))];
    if (!iese) { x.fillStyle = "rgba(255,130,50,.42)"; x.beginPath(); x.moveTo(CX, CY); x.arc(CX, CY, R, u(ac - k), u(ac + k)); x.closePath(); x.fill(); }
    x.strokeStyle = "#1b2a44"; x.lineWidth = 2; x.beginPath(); x.arc(CX, CY, R, a0, a1); x.stroke();
    for (let i = 0; i <= 30; i++) { const q = i / 30, m = i % 10 === 0, [a, b] = pt(q, R), [c, d] = pt(q, R + (m ? 14 : i % 5 ? 7 : 10)); linie(x, a, b, c, d, "#1b2a44", m ? 2.6 : 1.4); if (m) { const [p, w] = pt(q, R + 27); text(x, fmt(Um * q, 0), p, w + 5, "#1b2a44", "center", "800 14px Inter, sans-serif"); } }
    text(x, "V", CX, CY - 62, "#1b2a44", "center", "900 26px Inter, sans-serif"); text(x, fmt(100 * k, 1), CX + 92, CY + 34, "#1b2a44", "center", "800 18px Inter, sans-serif"); text(x, "⎓", CX - 92, CY + 34, "#1b2a44", "center", "800 20px Inter, sans-serif");
    { const [a, b] = pt(ac, R + 5); linie(x, CX, CY, a, b, "#c7362b", 3); } disc(x, CX, CY, 11, "#1b2a44");
    // rezultatul și mărimea erorii relative
    const et = (t, a, b, c = "#fff", f = "800 15px") => textF(x, t, a, b, c, "center", f + " Inter, sans-serif"), B0 = 370, B1 = 616, M = (B0 + B1) / 2; cutieR(x, 350, 24, 280, 312, 14, "rgba(6,16,44,.72)", "rgba(255,255,255,.22)");
    if (iese) { et("Acul a ieșit din scală:", M, 160, "#ffb1a6"); et("alege un domeniu mai mare.", M, 184, "#ffb1a6"); }
    else { const e = dU / U, col = e < .05 ? "#7ee787" : e < .15 ? "#ffd166" : "#ff7a6b", sc = (v) => B0 + (B1 - B0) * v / (2 * U), lo = Math.max(B0, sc(U - dU)), hi = Math.min(B1, sc(U + dU)), n = dU < .3 ? 3 : 2, uV = TR("1 V").slice(1);
      et("U = (" + fx(U, n) + " ± " + fx(dU, n) + ")" + uV, M, 62, "#fff", "800 17px");
      et("valoarea adevărată se află aici", M, 104, "#d6e2f7", "700 13px"); linieF(x, B0, 150, B1, 150, "#fff", 2); cutieR(x, lo, 136, Math.max(3, hi - lo), 28, 4, "rgba(255,154,77,.7)", "#ffb35c"); linieF(x, sc(U), 130, sc(U), 170, "#ff5a4d", 3); et(fx(U, n) + " V", sc(U), 190, "#ff9a4d", "800 13px");
      et("eroarea relativă", M, 236, "#d6e2f7", "700 13px"); cutieR(x, B0, 250, B1 - B0, 22, 5, "rgba(255,255,255,.12)"); cutieR(x, B0, 250, Math.max(4, (B1 - B0) * Math.min(1, e / .5)), 22, 5, col); et(fmt(100 * e, 1) + " %", M, 306, col, "900 24px"); }
    r.d.textContent = "± " + fmt(dU, 3) + " V"; r.e.textContent = iese ? "—" : fmt(100 * dU / U, 1) + " %"; r.c.textContent = fmt(Um / 30, 2) + " V";
  });
};

/* ---------- Lucrarea de laborator 1: ℰ și r ale unei surse ---------- */
S.labTEM = (el, extra) => {
  const id = "labTEM", st = LABST(id), C = culori();
  if (!st.E) { st.E = Math.round(400 + Math.random() * 80) / 100; st.r = Math.round(8 + Math.random() * 8) / 10; }
  st.rows = st.rows || []; st.v = st.v || {};
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Cu întrerupătorul K deschis, măsoară tensiunea electromotoare ℰ₀ cu voltmetrul legat direct la bornele sursei.",
    "Pune cursorul reostatului în poziția cu rezistența cea mai mare și închide întrerupătorul.",
    "Mută cursorul în cel puțin cinci poziții, pe trei sferturi din lungimea reostatului, și notează de fiecare dată tensiunea <i>U</i> și intensitatea <i>I</i>.",
    "Privește graficul <i>U</i>(<i>I</i>) și determină din el tensiunea electromotoare ℰ, rezistența interioară <i>r</i> și intensitatea de scurtcircuit <i>I</i><sub>sc</sub>.",
    "Compară ℰ obținut din grafic cu ℰ₀ măsurat direct și scrie concluzia."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 260, "Schema: sursa, întrerupătorul, reostatul, ampermetrul și voltmetrul");
  const ctl = controale(box, `<button class="btn" data-k="e0">Măsoară ℰ₀ (K deschis)</button><button class="btn" data-k="k">Închide / deschide K</button>${rng("x", "cursorul reostatului, %", 5, 100, 5, 100)}<button class="btn warm" data-k="a">Notează U și I</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let K = false;
  const Rreo = () => 0.4 + 19.6 * (+g("x").value) / 100;               // rezistența reostatului: 0,4…20 Ω
  const citire = () => { const R = Rreo(), I = st.E / (R + st.r); return [Math.round((I * R + (Math.random() - 0.5) * 0.02) * 100) / 100, Math.round((I + (Math.random() - 0.5) * 0.01) * 100) / 100]; };
  g("e0").onclick = () => { if (K) { info.innerHTML = `<span class="small">${TR("Deschide mai întâi întrerupătorul K.")}</span>`; return; } st.E0 = Math.round(st.E * 5000 / (5000 + st.r) * 100) / 100; FIZ8.salveaza(); info.innerHTML = `<span>ℰ₀ = <b>${fmt(st.E0, 2)} V</b></span>`; tabel(); };
  g("k").onclick = () => { K = !K; info.innerHTML = `<span class="small">${TR(K ? "Întrerupătorul este închis: prin circuit trece curent." : "Întrerupătorul este deschis.")}</span>`; };
  g("a").onclick = () => {
    if (!K) { info.innerHTML = `<span class="small">${TR("Închide întrerupătorul K, altfel prin circuit nu trece curent.")}</span>`; return; }
    if (+g("x").value < 25) { info.innerHTML = `<span class="small">${TR("Nu folosi pozițiile cu rezistență foarte mică: curentul ar fi prea mare și sursa s-ar încălzi.")}</span>`; return; }
    if (st.rows.length >= 8) { info.innerHTML = `<span class="small">${TR("Ai destule măsurări în tabel.")}</span>`; return; }
    const [U, I] = citire(); st.rows.push([U, I]); FIZ8.salveaza(); info.innerHTML = ""; tabel();
  };
  const fit = () => { const n = st.rows.length, sx = st.rows.reduce((s, r) => s + r[1], 0), sy = st.rows.reduce((s, r) => s + r[0], 0), sxx = st.rows.reduce((s, r) => s + r[1] * r[1], 0), sxy = st.rows.reduce((s, r) => s + r[1] * r[0], 0);
    const m = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - m * sx) / n; return { r: -m, E: b, Isc: b / -m }; };
  const ok = (k, corect, tol, abs) => { const s = st.v[k]; if (s == null || s === "") return false; const v = window.num(s); return abs ? Math.abs(v - corect) <= Math.max(abs, Math.abs(corect) * tol) : window.aproape(v, corect, tol); };
  const camp = (k, corect, tol, abs) => { const s = st.v[k] || ""; const c = s === "" ? "" : ok(k, corect, tol, abs) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${c}" inputmode="decimal" aria-label="${k}" style="width:74px">`; };
  function tabel() {
    const n = st.rows.length, plin = n >= 5 && st.E0, F = n >= 2 ? fit() : null;
    const okR = plin && ok("r", F.r, 0.12, 0.1), okE = plin && ok("e", F.E, 0.03, 0.05), okI = plin && ok("i", F.Isc, 0.12, 0.2);
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0">ℰ₀ = ${st.E0 ? fmt(st.E0, 2) + " V" : "—"}</p><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>U</i>, V</th><th><i>I</i>, A</th><th><i>R</i> = <i>U</i>/<i>I</i>, Ω</th></tr></thead><tbody>`;
    st.rows.forEach((rw, i) => { h += `<tr><td>${i + 1}</td><td>${fmt(rw[0], 2)}</td><td>${fmt(rw[1], 2)}</td><td>${fmt(rw[0] / rw[1], 1)}</td></tr>`; });
    if (!n) h += `<tr><td colspan="4" class="muted">—</td></tr>`;
    h += `</tbody></table></div>`;
    if (n >= 2) h += `<canvas data-gr width="560" height="260" style="width:100%;max-width:560px;display:block;margin:10px 0" aria-label="${TR("Graficul tensiunii în funcție de intensitatea curentului")}"></canvas>`;
    if (plin) h += `<p style="margin:12px 0 6px"><b>${TR("Din grafic")}</b> (${TR("prelungește dreapta până la axe")}):</p><div class="acts"><label>ℰ, V ${camp("e", F.E, 0.03, 0.05)}</label><label><i>r</i>, Ω ${camp("r", F.r, 0.12, 0.1)}</label><label><i>I</i><sub>sc</sub>, A ${camp("i", F.Isc, 0.12, 0.2)}</label></div>`;
    h += `<div class="acts">${n ? `<button class="btn" data-k="vf">${TR("Verifică")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button>${n ? `<button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}</div>
      <p class="small muted">${!st.E0 ? TR("Măsoară mai întâi ℰ₀ cu întrerupătorul deschis.") : n < 5 ? TR("Măsurări în tabel") + ": " + n + " " + TR("din") + " 5." : !(okE && okR && okI) ? TR("Citește din grafic ℰ (unde dreapta taie axa U), r = (U₁ − U₂)/(I₂ − I₁) din două puncte depărtate și Isc (unde dreapta taie axa I).") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (st.rows.length >= 2) { const f = fit(); st.v.e = fmt(f.E, 2); st.v.r = fmt(f.r, 2); st.v.i = fmt(f.Isc, 2); } tabel(); };
    const cv = zona.querySelector("[data-gr]");
    if (cv && F) {
      const x = cv.getContext("2d"), W = 560, H = 260, Imx = Math.max(F.Isc * 1.05, 0.5), Umx = Math.ceil(Math.max(F.E, 1)) + 0.5, X = (i) => 50 + i / Imx * (W - 70), Y = (u) => H - 34 - u / Umx * (H - 60);
      x.fillStyle = C.bg; x.fillRect(0, 0, W, H);
      linie(x, 50, H - 34, W - 10, H - 34, C.ink, 1.5); linie(x, 50, H - 34, 50, 14, C.ink, 1.5);
      text(x, "I, A", W - 12, H - 12, C.ink, "right", "700 12px Inter, sans-serif"); text(x, "U, V", 56, 22, C.ink, "left", "700 12px Inter, sans-serif");
      for (let u = 1; u <= Umx; u++) text(x, String(u), 44, Y(u) + 4, C.muted, "right", "600 11px Inter, sans-serif");
      for (let k2 = 1; k2 <= 5; k2++) { const ii = Imx * k2 / 5; text(x, fmt(ii, 1), X(ii), H - 18, C.muted, "center", "600 11px Inter, sans-serif"); }
      linie(x, X(0), Y(F.E), X(F.Isc), Y(0), "rgba(255,154,77,.6)", 1.5, true);
      st.rows.forEach((rw) => disc(x, X(rw[1]), Y(rw[0]), 5, C.acc));
    }
    if (plin && okE && okR && okI) {
      incheiere(zona2, st, `<p><b>ℰ = ${fmt(F.E, 2)}&nbsp;V</b> (${TR("din grafic")}); ℰ₀ = ${fmt(st.E0, 2)}&nbsp;V (${TR("măsurat direct")})</p><p><b><i>r</i> = ${fmt(F.r, 2)}&nbsp;Ω</b>; <i>I</i><sub>sc</sub> = ${fmt(F.Isc, 2)}&nbsp;A</p>`, extra);
    } else zona2.innerHTML = "";
  }
  tabel();
  let faza = 0;
  return bucla(P.c, (dt) => {
    const x = P.x, R = Rreo(), I = K ? st.E / (R + st.r) : 0, U = K ? I * R : 0; ctl.querySelector('[data-v="x"]').textContent = g("x").value;
    faza += I * 40 * dt;
    x.clearRect(0, 0, 640, 260);
    fire(x, [[60, 200], [40, 200], [40, 60], [150, 60]], C.ink, 2); fire(x, [[190, 60], [500, 60], [500, 200], [86, 200]], C.ink, 2);
    batC(x, 62, 200, C); text(x, "ℰ, r", 104, 188, C.muted, "center", "italic 700 14px 'Times New Roman', serif");
    // întrerupătorul K
    disc(x, 150, 60, 4, C.ink); disc(x, 190, 60, 4, C.ink); linie(x, 150, 60, K ? 190 : 184, K ? 60 : 36, C.acc, 3); text(x, "K", 170, 30, C.ink, "center", "700 14px Inter, sans-serif");
    // reostatul cu cursor
    cutieR(x, 260, 48, 160, 24, 4, "#13233f", C.ink); for (let i = 0; i < 16; i++) linie(x, 266 + i * 9.5, 50, 266 + i * 9.5, 70, C.line, 1.5);
    const cx = 262 + 156 * (+g("x").value) / 100; linie(x, cx, 30, cx, 46, C.acc, 3); text(x, "R", 340, 96, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    // ampermetrul și voltmetrul
    apC(x, 500, 130, "A", C); fire(x, [[40, 130], [20, 130], [20, 234], [110, 234], [110, 200]], C.muted, 1.5);
    apC(x, 60, 234, "V", C);
    if (I > 0) curgere(x, [[50, 200], [40, 200], [40, 60], [500, 60], [500, 200], [86, 200]], faza, C.acc);
    // afișajele
    cutieR(x, 540, 90, 90, 36, 6, "#c7d9c0", null); text(x, fx(I, 2) + " A", 622, 114, "#1f2937", "right", "700 16px 'Courier New', monospace");
    cutieR(x, 130, 214, 90, 36, 6, "#c7d9c0", null); text(x, fx(K ? U : st.E * 5000 / (5000 + st.r), 2) + " V", 212, 238, "#1f2937", "right", "700 16px 'Courier New', monospace");
  });
};

/* ---------- Lucrarea de laborator 2 (profilul real): rezistivitatea unui conductor ---------- */
S.labRezistivitate = (el, extra) => {
  const id = "labRezistivitate", st = LABST(id), C = culori();
  const RHO = 1.1e-6, E = 4, R0 = 7.6, DU = 0.05, DI = 0.01, DL = 0.001, DD = 0.01e-3;
  if (!st.d) st.d = Math.round(39 + Math.random() * 2) / 100;           // diametrul, în mm
  st.rows = st.rows || []; st.v = st.v || {};
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Măsoară diametrul firului cu micrometrul.",
    "Mută contactul alunecător C și alege lungimea <i>l</i> a porțiunii de fir din circuit.",
    "Închide întrerupătorul și notează indicațiile ampermetrului și ale voltmetrului. Fă cel puțin 3 măsurări, cu lungimi diferite.",
    "Calculează rezistivitatea pentru fiecare măsurare cu formula ρ = π<i>Ud</i>²/(4<i>Il</i>), apoi valoarea medie.",
    "Calculează eroarea relativă pentru prima măsurare (ΔU = 0,05 V, ΔI = 0,01 A, Δl = 1 mm, Δd = 0,01 mm, π = 3,14, Δπ = 0,0016) și eroarea absolută Δρ = ερ."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 240, "Schema: sursa, reostatul, ampermetrul, potențiometrul cu fir și voltmetrul");
  const ctl = controale(box, `<button class="btn" data-k="d">Măsoară diametrul</button>${rng("l", "l, m", 0.2, 1, 0.1, 1)}<button class="btn warm" data-k="a">Notează l, I și U</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const Sd = (d) => Math.PI * d * d / 4;
  const masura = (l) => { const Rw = RHO * l / Sd(st.d * 1e-3), I = E / (R0 + Rw); return [Math.round(I * 100) / 100, Math.round(I * Rw * 100) / 100]; };
  g("d").onclick = () => { st.dm = true; FIZ8.salveaza(); info.innerHTML = `<span><i>d</i> = <b>${fmt(st.d, 2)} mm</b></span>`; tabel(); };
  g("a").onclick = () => {
    const l = Math.round(+g("l").value * 10) / 10;
    if (st.rows.some((r) => r[0] === l)) { info.innerHTML = `<span class="small">${TR("Ai deja o măsurare cu această lungime: alege alta.")}</span>`; return; }
    if (st.rows.length >= 5) { info.innerHTML = `<span class="small">${TR("Ai destule măsurări în tabel.")}</span>`; return; }
    st.rows.push([l, ...masura(l)]); FIZ8.salveaza(); info.innerHTML = ""; tabel();
  };
  const ro = (i) => { const [l, I, U] = st.rows[i]; return Math.PI * U * Math.pow(st.d * 1e-3, 2) / (4 * I * l) * 1e8; };   // în 10⁻⁸ Ω·m
  const med = () => st.rows.reduce((s, _, i) => s + ro(i), 0) / st.rows.length;
  const eps = () => { const [l, I, U] = st.rows[0]; return DU / U + DI / I + DL / l + 2 * DD / (st.d * 1e-3) + 0.0016 / 3.14; };
  const ok = (k, corect, tol) => { const s = st.v[k]; if (s == null || s === "") return false; return window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; const c = s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${c}" inputmode="decimal" aria-label="${k}" style="width:74px">`; };
  function tabel() {
    const n = st.rows.length, plin = n >= 3 && st.dm;
    const rowsOk = plin && st.rows.every((_, i) => ok("r" + i, ro(i), 0.03));
    const medOk = rowsOk && ok("m", med(), 0.02), epsOk = medOk && ok("e", 100 * eps(), 0.08), dOk = epsOk && ok("dr", eps() * med(), 0.1);
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0"><i>d</i> = ${st.dm ? fmt(st.d, 2) + " mm" : "—"}</p><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>l</i>, m</th><th><i>I</i>, A</th><th><i>U</i>, V</th><th>ρ, 10⁻⁸ Ω·m</th></tr></thead><tbody>`;
    st.rows.forEach((rw, i) => { h += `<tr><td>${i + 1}</td><td>${fmt(rw[0], 1)}</td><td>${fmt(rw[1], 2)}</td><td>${fmt(rw[2], 2)}</td><td>${plin ? camp("r" + i, ro(i), 0.03) : ""}</td></tr>`; });
    if (!n) h += `<tr><td colspan="5" class="muted">—</td></tr>`;
    if (rowsOk) h += `<tr><th>${TR("Media")}</th><td></td><td></td><td></td><td>${camp("m", med(), 0.02)}</td></tr>`;
    h += `</tbody></table></div>`;
    if (medOk) h += `<p style="margin:12px 0 6px"><b>${TR("Erorile")}</b> (${TR("pentru prima măsurare")})</p><div class="acts"><label><i>ε</i>, % ${camp("e", 100 * eps(), 0.08)}</label><label>Δρ, 10⁻⁸ Ω·m ${camp("dr", eps() * med(), 0.1)}</label></div>`;
    h += `<div class="acts">${n ? `<button class="btn" data-k="vf">${TR("Verifică tabelul")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button>${n ? `<button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}</div>
      <p class="small muted">${!st.dm ? TR("Măsoară mai întâi diametrul firului.") : n < 3 ? TR("Măsurări în tabel") + ": " + n + " " + TR("din") + " 3." : !rowsOk ? TR("Calculează ρ pentru fiecare rând, în 10⁻⁸ Ω·m (d se transformă în metri), și apasă „Verifică tabelul”.") : !medOk ? TR("Calculează valoarea medie a rezistivității.") : !dOk ? TR("Calculează eroarea relativă ε și eroarea absolută Δρ = ερ.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (st.rows.length && st.dm) { st.rows.forEach((_, i) => (st.v["r" + i] = fmt(ro(i), 2))); st.v.m = fmt(med(), 2); st.v.e = fmt(100 * eps(), 2); st.v.dr = fmt(eps() * med(), 2); } tabel(); };
    if (dOk) {
      const [v, e] = rezultat(med(), eps() * med());
      incheiere(zona2, st, `<p><b>ρ = (${v} ± ${e})·10⁻⁸&nbsp;Ω·m; <i>ε</i> = ${fmt(100 * eps(), 1)}&nbsp;%</b></p><p>${TR("Valoarea din tabel pentru nicrom")}: 110·10⁻⁸&nbsp;Ω·m.</p>`, extra);
    } else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, () => {
    const x = P.x, l = +g("l").value; ctl.querySelector('[data-v="l"]').textContent = fmt(l, 1);
    const [I, U] = masura(l);
    x.clearRect(0, 0, 640, 240);
    fire(x, [[70, 190], [40, 190], [40, 60], [140, 60]], C.ink, 2); batC(x, 72, 190, C);
    cutieR(x, 140, 50, 100, 20, 4, "#13233f", C.ink); text(x, TR("reostat"), 190, 40, C.muted, "center", "700 12px Inter, sans-serif");
    fire(x, [[240, 60], [300, 60]], C.ink, 2); apC(x, 315, 60, "A", C); fire(x, [[330, 60], [380, 60], [380, 120], [400, 120]], C.ink, 2);
    // potențiometrul cu fir: A–B pe o riglă, cursorul C
    cutieR(x, 390, 128, 220, 14, 3, "#8a5a33", null); linie(x, 400, 120, 600, 120, "#c084fc", 3);
    for (let i = 0; i <= 10; i++) linie(x, 400 + i * 20, 128, 400 + i * 20, 134, "#f4f1e8", 1);
    text(x, "A", 400, 108, C.ink, "center", "700 13px Inter, sans-serif"); text(x, "B", 600, 108, C.ink, "center", "700 13px Inter, sans-serif");
    const xc = 400 + 200 * l; linie(x, xc, 100, xc, 118, C.acc, 3); text(x, "C", xc + 10, 98, C.acc, "left", "700 13px Inter, sans-serif");
    fire(x, [[xc, 100], [xc, 84], [620, 84], [620, 190], [86, 190]], C.ink, 2);
    // voltmetrul între A și C
    fire(x, [[400, 142], [400, 200]], C.muted, 1.5); fire(x, [[xc, 142], [xc, 200]], C.muted, 1.5); fire(x, [[400, 200], [xc / 2 + 185, 200]], C.muted, 1.5); fire(x, [[xc / 2 + 215, 200], [xc, 200]], C.muted, 1.5); apC(x, xc / 2 + 200, 200, "V", C);
    text(x, "l = " + fmt(l, 1) + " m", (400 + xc) / 2, 162, C.ink, "center", "700 12px Inter, sans-serif");
    cutieR(x, 260, 90, 96, 32, 6, "#c7d9c0", null); text(x, fx(I, 2) + " A", 348, 112, "#1f2937", "right", "700 15px 'Courier New', monospace");
    cutieR(x, 120, 206, 96, 30, 6, "#c7d9c0", null); text(x, fx(U, 2) + " V", 208, 227, "#1f2937", "right", "700 15px 'Courier New', monospace");
  });
};


/* ===================== Capitolul VI: curentul electric în diferite medii ===================== */
const FARADAY = 96500;
/* Grafic simplu: axe, etichete, o curbă dată ca funcție și punctul curent */
function graf6(x, C, o) {
  const { X, Y, W, H, xm, ym, f, et = ["", ""], x0 = 0, col = C.acc, pt } = o;
  linie(x, X, Y, X + W + 8, Y, C.ink, 1.5); linie(x, X, Y, X, Y - H - 10, C.ink, 1.5);
  text(x, et[0], X + W + 6, Y + 18, C.ink, "right", "700 12px Inter, sans-serif"); text(x, et[1], X + 6, Y - H - 12, C.ink, "left", "700 12px Inter, sans-serif");
  const px = (u) => X + (u - x0) / (xm - x0) * W, py = (v) => Y - Math.max(0, Math.min(1.05, v / ym)) * H;
  x.save(); x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath();
  for (let k = 0; k <= 200; k++) { const u = x0 + (xm - x0) * k / 200, v = f(u); k ? x.lineTo(px(u), py(v)) : x.moveTo(px(u), py(v)); }
  x.stroke(); x.restore();
  if (pt) { disc(x, px(pt[0]), py(pt[1]), 6, C.ink); linie(x, px(pt[0]), py(pt[1]), px(pt[0]), Y, C.line, 1, true); }
  return { px, py };
}

/* ---------- 6.1 Rezistența conductorului metalic la încălzire ---------- */
S.rezTemp = (el) => {
  const box = cutie(el, "Simulare: rezistența unui conductor metalic la încălzire");
  indemn(box, "Alege metalul și încălzește spirala. Rezistența crește liniar cu temperatura, curentul scade și becul luminează mai slab. Compară cu constantanul.");
  const P = panza(box, 640, 360, "Un bec și o spirală metalică legate în serie la o sursă; spirala este încălzită de o flacără");
  const r = afisaj(box, [["r", "R = R₀(1 + αt)"], ["i", "Intensitatea I"], ["k", "R/R₀"]]);
  const MAT = [["cupru", 4.3e-3], ["aluminiu", 3.9e-3], ["wolfram", 4.8e-3], ["oțel", 6e-3], ["constantan", 1e-5]];
  const ctl = controale(box, `<label>Metalul <select data-k="m">${MAT.map(([n, a], i) => `<option value="${i}">${n} (α = ${sci(a)} K⁻¹)</option>`).join("")}</select></label>${rng("r0", "R₀, Ω", 5, 30, 1, 10)}${rng("t", "t, °C", 0, 600, 10, 200)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), Ub = 12, Rb = 10, K = 640 / 1344;
  let faza = 0, ts = 0;
  return bucla(P.c, (dt) => {
    const [, a] = MAT[+g("m").value], R0 = +g("r0").value, t = +g("t").value, R = R0 * (1 + a * t), I = Ub / (Rb + R), x = P.x; ts += dt; faza += I * 50 * dt;
    ctl.querySelector('[data-v="r0"]').textContent = R0; ctl.querySelector('[data-v="t"]').textContent = t;
    const bg = foto("spirala61"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#101a30"; x.fillRect(0, 0, 640, 360); }
    // metalul începe să lumineze roșiatic abia pe la 500 °C
    const ro = foto("spiralaR"), al = Math.max(0, Math.min(.85, (t - 460) / 165)); if (ro && al) { x.save(); x.globalAlpha = al; x.drawImage(ro, 230 * K, 240 * K, 884 * K, 92 * K); x.restore(); }
    if (t > 0) { const h = 26 + t / 600 * 44 + 2 * Math.sin(ts * 13), fl = (w, hh, c1, c2) => { const q = x.createLinearGradient(0, 184, 0, 184 - hh); q.addColorStop(0, c1); q.addColorStop(1, c2); x.fillStyle = q; x.beginPath(); x.moveTo(320 - w, 184); x.bezierCurveTo(320 - w * 1.7, 184 - hh * .45, 320 - w * .3, 184 - hh * .75, 320, 184 - hh); x.bezierCurveTo(320 + w * .3, 184 - hh * .75, 320 + w * 1.7, 184 - hh * .45, 320 + w, 184); x.fill(); }; fl(9, h, "rgba(70,130,255,.9)", "rgba(120,170,255,.12)"); fl(5, h * .5, "rgba(190,230,255,.95)", "rgba(120,200,255,.35)"); }
    const D = [[563, 112], [563, 36], [79, 36], [79, 112]]; fir52(x, D); curgere(x, D.slice().reverse(), -faza, "#ffd166", 26, 3);
    x.save(); x.translate(160, 36); x.rotate(-Math.PI / 2); baterie46(x, 0, 0, ""); x.restore();
    const et = (s, X, Y, c = "#fff", al2 = "center", z = 14) => textF(x, s, X, Y, c, al2, `800 ${z}px Inter, sans-serif`); et("12 V", 160, 76, "#ffd166");
    const lum = Math.min(1, (I * I * Rb) / (.8 * .8 * Rb)), bx = 300, by = 36; { const q = x.createRadialGradient(bx, by, 4, bx, by, 62); q.addColorStop(0, `rgba(255,214,120,${.95 * lum})`); q.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = q; x.fillRect(bx - 62, 0, 124, 100); }
    cutieR(x, bx - 36, by - 11, 18, 22, 3, "#b9a26a", "#5c4d28"); x.fillStyle = `rgba(255,${225 + 25 * lum | 0},${150 + 90 * lum | 0},${.2 + .75 * lum})`; x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 2; x.beginPath(); x.arc(bx + 4, by, 21, 0, PI2); x.fill(); x.stroke(); fire(x, [[bx - 18, by - 5], [bx + 2, by - 8], [bx + 8, by], [bx + 2, by + 8], [bx - 18, by + 5]], lum > .03 ? "#fff6d8" : "#8a6a3a", 2);
    cutieR(x, 390, 14, 112, 44, 7, "#2b303b", "#626a79"); lcd52(x, 396, 20, 100, 32, fx(I, 2) + " A");
    // graficul R(t) în dreapta, valorile în stânga
    const X0 = 408, Y0 = 322, W = 190, H = 118, Rm = Math.max(R0 * 1.15, R0 * (1 + a * 600)) * 1.12, px = (u) => X0 + u / 600 * (W - 14), py = (v) => Y0 - v / Rm * H;
    cutieR(x, 366, 176, 262, 174, 12, "rgba(6,16,44,.86)", "rgba(255,255,255,.22)");
    linieF(x, X0, Y0, X0 + W, Y0, "#fff", 2); linieF(x, X0, Y0, X0, Y0 - H - 6, "#fff", 2); et("t, °C", X0 + W + 2, Y0 + 18, "#fff", "right", 12); et("R, Ω", X0 + 6, Y0 - H - 8, "#fff", "left", 12); et("0", X0 - 10, Y0 + 14, "#fff", "center", 12); et("300", px(300), Y0 + 18, "#d6e2f7", "center", 12);
    linieF(x, px(0), py(R0), px(600), py(R0 * (1 + a * 600)), "#ff9a4d", 3); x.save(); x.setLineDash([5, 4]); linieF(x, px(t), py(R), px(t), Y0, "#ffd166", 1.5); linieF(x, px(t), py(R), X0, py(R), "#ffd166", 1.5); x.restore(); disc(x, px(t), py(R), 6, "#fff"); et(fmt(R0, 0), X0 - 6, py(R0) + 5, "#d6e2f7", "right", 12);
    cutieR(x, 12, 266, 236, 82, 12, "rgba(6,16,44,.86)", "rgba(255,255,255,.22)"); et("t = " + t + " °C", 130, 296, "#ffd166", "center", 17); et("R = " + fmt(R, 1) + " Ω", 130, 328, "#ff9a4d", "center", 20);
    r.r.textContent = fmt(R, 2) + " Ω"; r.i.textContent = fmt(I, 3) + " A"; r.k.textContent = fmt(R / R0, 3);
  });
};

/* ---------- 6.1* Supraconductibilitatea ---------- */
S.supra = (el) => {
  const box = cutie(el, "Simulare: trecerea în starea supraconductoare");
  indemn(box, "Alege proba și răcește-o. La temperatura critică rezistența devine zero, iar câmpul magnetic este respins: magnetul plutește deasupra probei.");
  const P = panza(box, 640, 360, "Graficul rezistenței în funcție de temperatură și un magnet deasupra unei probe răcite");
  const r = afisaj(box, [["t", "Temperatura T"], ["r", "Rezistența R"], ["s", "Starea"]]);
  const M = [{ n: "ceramică specială", tc: 98, a: 60, b: 150, st: 1, v: 130, pas: 30, R: (T) => .06 + .0016 * T }, { n: "mercur", tc: 4.15, a: 1, b: 10, st: .05, v: 8, pas: 2, R: (T) => .08 + .006 * T * T }];
  const ctl = controale(box, `<label>Proba <select data-k="m">${M.map((m, i) => `<option value="${i}">${m.n}</option>`).join("")}</select></label>${rng("t", "T, K", 60, 150, 1, 130)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), ST = g("t");
  g("m").onchange = () => { const m = M[+g("m").value]; ST.min = m.a; ST.max = m.b; ST.step = m.st; ST.value = m.v; };
  let h = 0, ts = 0; const K = 360 / 756, DX = 300 - 315 * K;
  return bucla(P.c, (dt) => {
    const m = M[+g("m").value], T = +ST.value, sup = T < m.tc, R = sup ? 0 : m.R(T), x = P.x, z = m.tc < 10 ? 2 : 0; ts += dt; ctl.querySelector('[data-v="t"]').textContent = fmt(T, z);
    h += ((sup ? 1 : 0) - h) * (1 - Math.exp(-dt * 4));
    x.fillStyle = "#081226"; x.fillRect(0, 0, 640, 360); x.save(); x.beginPath(); x.rect(300, 0, 340, 360); x.clip();
    const bg = foto("vas61"), mg = foto("magnetC"); if (bg) x.drawImage(bg, DX, 0, 640, 360); else cutieR(x, 380, 180, 180, 60, 8, "#222a36");
    if (z) { const q = x.createLinearGradient(368, 0, 574, 0); q.addColorStop(0, "rgba(190,200,214,.55)"); q.addColorStop(.45, "rgba(240,244,250,.75)"); q.addColorStop(1, "rgba(150,160,176,.55)"); x.fillStyle = q; x.beginPath(); x.ellipse(DX + 672 * K, 403 * K, 214 * K, 46 * K, 0, 0, PI2); x.fill(); }
    const jos = (1 - h) * 27 + (sup ? 1.6 * Math.sin(ts * 2) * h : 0); x.fillStyle = `rgba(0,0,0,${.55 - .25 * h})`; x.beginPath(); x.ellipse(DX + 672 * K, 405 * K - (1 - h) * 9, 54, 12, 0, 0, PI2); x.fill();
    if (mg) x.drawImage(mg, DX + 555 * K, 142 * K + jos, 235 * K, 216 * K); else cutieR(x, 420, 75 + jos, 100, 90, 6, "#b9b2a6"); x.restore();
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), cx = DX + 672 * K;
    et(sup ? "magnetul levitează" : "magnetul stă pe probă", cx, 40, sup ? "#7ee787" : "#ffd166", "center", 16); et(z ? "răcire cu heliu lichid" : "răcire cu azot lichid", cx, 346, "#fff", "center", 13);
    // graficul
    const X0 = 46, Y0 = 300, W = 224, H = 210, xm = z ? 10 : 150, Rm = m.R(xm) * 1.08, px = (u) => X0 + u / xm * W, py = (v) => Y0 - v / Rm * H;
    linieF(x, X0, Y0, X0 + W + 12, Y0, "#fff", 2); linieF(x, X0, Y0, X0, Y0 - H - 14, "#fff", 2); et("T, K", X0 + W + 14, Y0 + 36, "#fff", "right", 13); et("R, Ω", X0 + 8, Y0 - H - 14, "#fff", "left", 13);
    for (let u = 0; u <= xm; u += m.pas) { linieF(x, px(u), Y0 - 3, px(u), Y0 + 4, "#fff", 1.5); et(String(u), px(u), Y0 + 20, "#d6e2f7", "center", 12); }
    x.save(); x.setLineDash([5, 4]); linieF(x, px(m.tc), Y0, px(m.tc), 66, "#7ee0f5", 1.5); x.restore(); et("Tc = " + fmt(m.tc, 2) + " K", px(m.tc), 56, "#7ee0f5", "center", 13);
    linieF(x, px(0), Y0, px(m.tc), Y0, "#7ee0f5", 4); linieF(x, px(m.tc), Y0, px(m.tc), py(m.R(m.tc)), "#ff9a4d", 3); let u0 = m.tc; for (let i = 1; i <= 24; i++) { const u1 = m.tc + (xm - m.tc) * i / 24; linieF(x, px(u0), py(m.R(u0)), px(u1), py(m.R(u1)), "#ff9a4d", 3); u0 = u1; }
    disc(x, px(T), py(R), 7, "#fff"); disc(x, px(T), py(R), 4, "#c7362b");
    r.t.textContent = fmt(T, z) + " K"; r.r.textContent = sup ? "0" : fmt(R, 3) + " Ω"; r.s.textContent = TR(sup ? "supraconductoare" : "normală"); r.s.style.cssText = "font-size:.8em";
  });
};

/* ---------- 6.2 Termistorul și fotorezistorul ---------- */
S.semicond = (el) => {
  const box = cutie(el, "Simulare: termistorul, fotorezistorul și conductorul metalic");
  indemn(box, "Alege elementul din circuit, apoi schimbă temperatura și iluminarea. Urmărește indicația ampermetrului și numărul de purtători liberi.");
  const P = panza(box, 640, 360, "Un circuit cu sursă, ampermetru și un element semiconductor sau metalic, încălzit sau iluminat");
  const r = afisaj(box, [["r", "Rezistența R"], ["i", "Intensitatea I"]]);
  const ctl = controale(box, `<label>Elementul <select data-k="e"><option value="0">termistor</option><option value="1">fotorezistor</option><option value="2">fir metalic</option></select></label>${rng("t", "t, °C", -20, 120, 5, 20)}${rng("l", "Iluminarea, %", 0, 100, 5, 0)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), U = 6, P0 = []; for (let i = 0; i < 60; i++) P0.push([Math.random(), Math.random(), Math.random() * PI2]);
  const Rf = (e, t, L) => { const T = t + 273; return e === 0 ? 1000 * Math.exp(3500 * (1 / T - 1 / 298)) : e === 1 ? 100000 / (1 + 0.49 * L) * Math.exp(1500 * (1 / T - 1 / 298)) : 100 * (1 + 0.004 * t); };
  let faza = 0, ts = 0;
  return bucla(P.c, (dt) => {
    const e = +g("e").value, t = +g("t").value, L = +g("l").value, x = P.x, R = Rf(e, t, L), I = U / R; ts += dt;
    ctl.querySelector('[data-v="t"]').textContent = t; ctl.querySelector('[data-v="l"]').textContent = L;
    const nr = e === 2 ? 60 : Math.max(2, Math.min(60, Math.round(60 * Math.log10(1 + 2000 / R) / Math.log10(5)))); faza += (I < 1e-5 ? 0 : 8 + 60 * Math.min(1, I / .06)) * dt;
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), CX = 190, YB = 250;
    // lumina cade de sus, căldura vine de jos
    if (L > 0) { const q = x.createLinearGradient(0, 0, 0, 170); q.addColorStop(0, `rgba(255,232,150,${.12 + L / 170})`); q.addColorStop(1, "rgba(255,225,130,0)"); x.fillStyle = q; x.beginPath(); x.moveTo(CX - 26, 0); x.lineTo(CX + 26, 0); x.lineTo(CX + 104, 170); x.lineTo(CX - 104, 170); x.fill(); }
    { const q = x.createRadialGradient(CX, 96, 10, CX, 96, 100), k = t > 20 ? (t - 20) / 100 : (20 - t) / 40; q.addColorStop(0, t > 20 ? `rgba(255,96,40,${.65 * k})` : `rgba(120,200,255,${.6 * k})`); q.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = q; x.fillRect(CX - 100, 0, 200, 200); }
    const im = foto(e ? "fotorez62" : "termist62"), K = .345, d = e === 2 ? 60 : e ? 66 * K : 47.5 * K;
    const D1 = [[CX - d, YB], [50, YB], [50, 322], [330, 322], [330, YB], [CX + d, YB]]; fir52(x, D1); if (I >= 1e-5) curgere(x, D1, faza, "#ffd166", 24, 3);
    if (e < 2) { if (im) x.drawImage(im, CX - im.naturalWidth * K / 2, YB - 622 * K + 2, im.naturalWidth * K, 622 * K); else cutieR(x, CX - 35, 50, 70, 70, 35, "#2d4a44"); }
    else { fir52(x, [[CX - 60, YB], [CX - 60, 110]]); fir52(x, [[CX + 60, YB], [CX + 60, 110]]); for (const [c, w] of [["#4d2410", 9], ["#d98148", 5]]) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= 160; i++) { const u = i / 160, X = CX - 60 + 120 * u + 7 * Math.sin(u * 9 * PI2), Y = 110 - 24 * Math.sin(u * 9 * PI2 + 1.57) + 24; i ? x.lineTo(X, Y - 24) : x.moveTo(X, Y - 24); } x.stroke(); } x.lineCap = "butt"; }
    x.save(); x.translate(120, 322); x.rotate(-Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et("6 V", 120, 292, "#ffd166"); cutieR(x, 196, 300, 114, 44, 7, "#2b303b", "#626a79"); lcd52(x, 202, 306, 102, 32, fx(I * 1000, 2) + " mA");
    // termometrul
    cutieR(x, 26, 40, 22, 150, 11, "rgba(230,240,255,.22)", "rgba(255,255,255,.7)"); const hy = 178 - (t + 20) / 140 * 126; x.fillStyle = t > 20 ? "#e5462f" : "#3f8fe0"; x.fillRect(33, hy, 8, 190 - hy); disc(x, 37, 194, 14, t > 20 ? "#e5462f" : "#3f8fe0"); et(t + " °C", 37, 228, "#fff");
    // în interior: rețeaua și purtătorii liberi
    cutieR(x, 366, 14, 262, 128, 12, "rgba(6,16,44,.8)", "rgba(255,255,255,.3)"); et("în interior: purtătorii liberi", 497, 34, "#d6e2f7", "center", 12.5);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const am = Math.max(0, t + 20) / 140 * 2.4; disc(x, 386 + i * 32 + am * Math.sin(ts * 17 + i * 3 + j), 58 + j * 32 + am * Math.cos(ts * 19 + i + j * 2), 7, e === 2 ? "#a9683f" : "#66758f"); }
    P0.slice(0, nr).forEach((p) => { p[2] += dt * 5; const xx = 374 + 246 * (((p[0] - faza / 500) % 1 + 1) % 1), yy = 48 + 84 * p[1] + Math.sin(p[2]) * 3; disc(x, xx, yy, 3.4, "#7ee0f5"); });
    // graficul rezistenței
    const X0 = 408, Y0 = 326, W = 196, H = 134, fl = e === 1, a0 = fl ? 0 : -20, a1 = fl ? 100 : 120, f = (u) => (fl ? Rf(1, t, u) : Rf(e, u, L)), M = e === 2 ? 170 : f(a0), px = (u) => X0 + (u - a0) / (a1 - a0) * W, py = (v) => Y0 - v / M * H * .94;
    cutieR(x, 366, 154, 262, 194, 12, "rgba(6,16,44,.8)", "rgba(255,255,255,.3)"); linieF(x, X0, Y0, X0 + W + 8, Y0, "#fff", 2); linieF(x, X0, Y0, X0, Y0 - H - 8, "#fff", 2); et("R", X0 - 16, Y0 - H + 4, "#fff"); et(fl ? "Iluminarea, %" : "t, °C", X0 + W + 8, Y0 - H - 6, "#d6e2f7", "right", 12);
    (fl ? [0, 50, 100] : [-20, 50, 120]).forEach((u) => et((u < 0 ? "−" : "") + Math.abs(u), px(u), Y0 + 16, "#d6e2f7", "center", 11));
    for (let i = 0; i < 40; i++) { const u = a0 + (a1 - a0) * i / 40, v = a0 + (a1 - a0) * (i + 1) / 40; linieF(x, px(u), py(f(u)), px(v), py(f(v)), e === 2 ? "#ff9a4d" : "#7ee0f5", 3); }
    disc(x, px(fl ? L : t), py(R), 7, "#fff"); disc(x, px(fl ? L : t), py(R), 4, "#c7362b");
    r.r.textContent = (R >= 1000 ? fmt(R / 1000, R < 1e4 ? 2 : 1) + " kΩ" : fmt(R, 0) + " Ω"); r.i.textContent = fmt(I * 1000, 2) + " mA";
  });
};

/* ---------- 6.2* Dioda semiconductoare ---------- */
S.dioda = (el) => {
  const box = cutie(el, "Simulare: joncțiunea p–n în sens direct și în sens invers");
  indemn(box, "Schimbă polaritatea sursei și tensiunea. În sens direct stratul de baraj se îngustează și curentul crește repede; în sens invers stratul se lărgește și curentul aproape lipsește.");
  const P = panza(box, 640, 360, "O joncțiune p–n conectată la o sursă reglabilă și caracteristica ei curent-tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["s", "Sensul"]]);
  const ctl = controale(box, `<button class="btn" data-k="p">Inversează polaritatea</button>${rng("u", "|U|, V", 0, 0.9, 0.02, 0.86)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let dir = true, f1 = 0, W0 = 16; g("p").onclick = () => { dir = !dir; };
  const Id = (u) => 1e-9 * (Math.exp(u / 0.045) - 1);
  return bucla(P.c, (dt) => {
    const a = +g("u").value, U = dir ? a : -a * 10, I = Math.min(0.5, Id(U)), x = P.x, trece = I > 1e-4;
    ctl.querySelector('[data-v="u"]').textContent = fmt(dir ? a : a * 10, 2);
    f1 += (trece ? 14 + 80 * Math.min(1, I / .3) : 0) * dt; W0 += ((dir ? Math.max(4, 18 - a * 16) : 18 + a * 30) - W0) * (1 - Math.exp(-dt * 6));
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`);
    const A = 24, B = 396, C0 = 210, D = [[A, 48], [A, 318], [B, 318], [B, 48]]; fir52(x, D); if (trece) curgere(x, D, -f1, "#ffd166", 24, 3);
    const im = foto("dioda62"); if (im) x.drawImage(im, A - 2, 28, B - A + 4, 40); else cutieR(x, 180, 30, 66, 36, 4, "#111");
    // interiorul diodei, mărit
    x.save(); x.setLineDash([5, 5]); linieF(x, 176, 66, 52, 112, "rgba(255,255,255,.6)", 1.5); linieF(x, 245, 66, 368, 112, "rgba(255,255,255,.6)", 1.5); x.restore();
    const Y = 112, H = 112, X1 = 52, X2 = 368, w = W0; cutieR(x, X1, Y, C0 - X1, H, 6, "rgba(214,92,76,.55)", "#fff"); cutieR(x, C0, Y, X2 - C0, H, 6, "rgba(58,116,204,.55)", "#fff"); x.fillStyle = "rgba(242,179,61,.75)"; x.fillRect(C0 - w, Y + 1, 2 * w, H - 2);
    if (w > 12) for (let j = 0; j < 4; j++) { et("−", C0 - w / 2, Y + 24 + j * 26, "#fff", "center", 15); et("+", C0 + w / 2, Y + 24 + j * 26, "#fff", "center", 15); }
    const Lp = C0 - w - X1 - 18; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const q = ((i + (j % 2) * .5) * Lp / 5 + f1) % Lp, yy = Y + 17 + j * 26, hx = X1 + 9 + q, ex = X2 - 9 - q; x.strokeStyle = "#ffd2cb"; x.lineWidth = 2; x.beginPath(); x.arc(hx, yy, 6, 0, PI2); x.stroke(); linie(x, hx - 3, yy, hx + 3, yy, "#ffd2cb", 1.6); linie(x, hx, yy - 3, hx, yy + 3, "#ffd2cb", 1.6); disc(x, ex, yy, 6, "#7ec1ff"); linie(x, ex - 3, yy, ex + 3, yy, "#0a1a3c", 2); }
    et("p", X1 + 12, Y - 8, "#ffb1a6", "center", 17); et("n", X2 - 12, Y - 8, "#a9d3ff", "center", 17); et("goluri", X1 + 50, Y + H + 18, "#ffd2cb", "center", 13); et("electroni", X2 - 50, Y + H + 18, "#a9d3ff", "center", 13); et("stratul de baraj", C0, Y + H + 18, "#ffd166", "center", 13);
    x.save(); x.translate(130, 318); x.rotate(dir ? -Math.PI / 2 : Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et(fmt(Math.abs(U), 2) + " V", 130, 288, "#ffd166"); cutieR(x, 236, 296, 122, 44, 7, "#2b303b", "#626a79"); lcd52(x, 242, 302, 110, 32, fmt(I * 1000, 1) + " mA");
    et(trece ? "curentul trece" : "curentul nu trece", 210, 262, trece ? "#7ee787" : "#ffb1a6", "center", 15);
    // caracteristica
    cutieR(x, 414, 24, 216, 312, 12, "rgba(6,16,44,.8)", "rgba(255,255,255,.3)"); const OX = 512, OY = 288, sx = (u) => OX + (u < 0 ? u / 10 * 84 : u * 100), sy = (i) => OY - i / .5 * 212; linieF(x, 422, OY, 624, OY, "#fff", 2); linieF(x, OX, 312, OX, 56, "#fff", 2); et("I, mA", OX, 46, "#fff"); et("U, V", 624, OY + 38, "#fff", "right"); et("−10", sx(-10), OY + 18, "#d6e2f7", "center", 12); et("1", sx(1), OY + 18, "#d6e2f7", "center", 12); et(fmt(.5, 1), sx(.5), OY + 18, "#d6e2f7", "center", 12);
    [250, 500].forEach((i) => { linieF(x, OX - 4, sy(i / 1000), OX + 4, sy(i / 1000), "#fff", 2); et(String(i), OX - 10, sy(i / 1000) + 5, "#d6e2f7", "right", 12); });
    linieF(x, sx(-10), OY + 1.5, OX, OY, "#ff9a4d", 3); let u0 = 0; for (let i = 1; i <= 60; i++) { const u1 = .901 * i / 60; linieF(x, sx(u0), sy(Id(u0)), sx(u1), sy(Id(u1)), "#ff9a4d", 3); u0 = u1; } const up = U > .901 ? .901 : U; disc(x, sx(up), sy(Math.max(0, I)), 7, "#fff"); disc(x, sx(up), sy(Math.max(0, I)), 4, "#c7362b");
    r.u.textContent = (U < 0 ? "−" : "") + fmt(Math.abs(U), 2) + " V"; r.i.textContent = I < 1e-6 ? TR("practic zero") : fmt(I * 1000, 1) + " mA"; r.s.textContent = TR(dir ? "direct" : "invers");
  });
};

/* ---------- 6.3 Electroliza ---------- */
const ELECTROLITI = [["CuSO₄ (cupru, n = 2)", 0.064, 2, "#c87533"], ["AgNO₃ (argint, n = 1)", 0.108, 1, "#d6dde8"], ["ZnSO₄ (zinc, n = 2)", 0.0654, 2, "#9ca3af"], ["NiSO₄ (nichel, n = 2)", 0.0587, 2, "#b8c4b0"]];
S.electroliza = (el) => {
  const box = cutie(el, "Simulare: electroliza unei soluții de sare");
  indemn(box, "Alege soluția și intensitatea curentului, apoi pornește electroliza. Ionii pozitivi merg spre catod, cei negativi spre anod, iar pe catod se depune metal.");
  const P = panza(box, 640, 360, "O baie electrolitică cu anod și catod; ionii se deplasează spre electrozi, iar pe catod se depune un strat de metal");
  const r = afisaj(box, [["t", "Timpul t"], ["q", "Sarcina q = It"], ["m", "Masa depusă m"]]);
  const ctl = controale(box, `<label>Soluția <select data-k="s">${ELECTROLITI.map((e, i) => `<option value="${i}">${e[0]}</option>`).join("")}</select></label>${rng("i", "I, A", 0.5, 5, 0.5, 2)}<button class="btn" data-k="p">Pornește</button><button class="btn alt" data-k="z">De la zero</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), AP = ["rgba(40,130,225,.40)", "rgba(190,215,240,.20)", "rgba(200,220,240,.20)", "rgba(40,190,120,.34)"], ION = ["Cu²⁺", "Ag⁺", "Zn²⁺", "Ni²⁺"], NEG = ["SO₄²⁻", "NO₃⁻", "SO₄²⁻", "SO₄²⁻"];
  let merge = false, t = 0, q = 0, faza = 0, ist = [[0, 0]];
  const IONI = []; for (let i = 0; i < 26; i++) IONI.push([148 + Math.random() * 150, 152 + Math.random() * 140, i % 2 ? 1 : -1, Math.random() * PI2]);
  const zero = () => { t = 0; q = 0; ist = [[0, 0]]; };
  g("p").onclick = () => { merge = !merge; g("p").textContent = TR(merge ? "Oprește" : "Pornește"); }; g("z").onclick = zero; g("s").onchange = zero;
  return bucla(P.c, (dt) => {
    const s = +g("s").value, [, M, n, col] = ELECTROLITI[s], I = +g("i").value, k = M / (FARADAY * n), x = P.x;
    ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1);
    if (merge) { t += dt * 60; q += I * dt * 60; faza += (10 + I * 14) * dt; if (t - ist[ist.length - 1][0] > 20) ist.push([t, k * q]); }   // un minut pe secundă
    const m = k * q, bg = foto("cuva63"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#101a2e"; x.fillRect(0, 0, 640, 360); cutieR(x, 20, 100, 403, 242, 4, null, "#8fd0d0"); }
    const et = (z, X, Y, c = "#fff", al = "center", f = 14) => textF(x, z, X, Y, c, al, `800 ${f}px Inter, sans-serif`), XA = 104, XC = 340, W = 60, H = 214, Y0 = 62;
    const D = [[XC, Y0 + 10], [XC, 30], [XA, 30], [XA, Y0 + 10]]; fir52(x, D); if (merge) curgere(x, D, faza, "#ffd166", 24, 3);
    const placi = (v) => { x.save(); x.globalAlpha = v;
    const a = foto("elCu"), c = foto("elOt"); if (a) x.drawImage(a, XA - W / 2, Y0, W, H); else cutieR(x, XA - W / 2, Y0 + 26, W, H - 26, 4, "#c87533"); if (c) x.drawImage(c, XC - W / 2, Y0, W, H); else cutieR(x, XC - W / 2, Y0 + 26, W, H - 26, 4, "#8a929c");
    if (s) { x.save(); x.globalAlpha = .72 * v; cutieR(x, XA - W / 2, Y0 + 42, W, H - 43, 4, col); x.restore(); }   // anodul este din metalul care se depune
    // stratul depus: întâi acoperă placa, apoi se îngroașă
    const ap = Math.min(.9, m * 1000 / .8), gr = Math.min(11, m * 1000 * .55); if (m > 0) { x.save(); x.globalAlpha = ap * v; x.fillStyle = col; x.fillRect(XC - W / 2 - gr, 142, W + 2 * gr, H + Y0 - 142 + gr * .6); x.globalAlpha = ap * .55 * v; x.fillStyle = "#fff"; x.fillRect(XC - W / 2 - gr, 142, 3, H + Y0 - 142 + gr * .6); x.restore(); }
    x.restore(); };
    placi(1);
    x.fillStyle = "rgba(170,220,255,.30)"; x.beginPath(); x.moveTo(53, 120); x.lineTo(389, 120); x.lineTo(416, 142); x.lineTo(26, 142); x.fill(); x.fillStyle = AP[s]; x.fillRect(26, 142, 390, 194);
    x.save(); x.beginPath(); x.rect(0, 142, 440, 200); x.clip(); placi(.6); x.restore();   // plăcile se văd prin apă
    IONI.forEach((o) => {
      o[3] += dt * 4; if (merge) o[0] += o[2] * (16 + I * 13) * dt; else o[0] += Math.cos(o[3] * 1.3) * 9 * dt; o[1] += Math.sin(o[3]) * .3;
      if (o[0] > 298) o[0] = 146; if (o[0] < 144) o[0] = 296; o[1] = Math.max(158, Math.min(286, o[1])); bila41(x, o[0], o[1], 8, o[2]);
    });
    x.save(); x.translate(168, 30); x.rotate(-Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); cutieR(x, 224, 9, 96, 42, 7, "#2b303b", "#626a79"); lcd52(x, 230, 15, 84, 30, fx(merge ? I : 0, 1) + " A");
    et("anod (+)", XA, 322, "#ffb1a6"); et("catod (−)", XC, 322, "#a9d3ff"); et(ION[s] + " →", 222, 332, "#ffc4bb", "center", 13); et("← " + NEG[s], 222, 311, "#b9d6ff", "center", 13);
    // masa depusă în timp
    cutieR(x, 440, 14, 190, 332, 12, "rgba(6,16,44,.82)", "rgba(255,255,255,.3)"); et("masa depusă", 535, 38, "#d6e2f7", "center", 13); et(fmt(m * 1000, m * 1000 < 10 ? 2 : 1) + " g", 535, 64, "#ffd166", "center", 20);
    const tm = [10, 20, 30, 60, 120, 240, 480, 960].find((v) => t / 60 <= v) || Math.ceil(t / 960) * 16, mm = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((v) => m * 1000 <= v * .95) || Math.ceil(m * 1100), X1 = 484, Y1 = 274, GW = 132, GH = 172, px = (u) => X1 + u / 60 / tm * GW, py = (v) => Y1 - v * 1000 / mm * GH;
    linieF(x, X1, Y1, X1 + GW + 6, Y1, "#fff", 2); linieF(x, X1, Y1, X1, Y1 - GH - 8, "#fff", 2); et("t, min", X1 + GW + 6, Y1 + 32, "#fff", "right", 12); et("m, g", X1 + 8, Y1 - GH - 2, "#fff", "left", 12); et("0", X1 - 8, Y1 + 14, "#d6e2f7", "center", 11); et(String(tm), X1 + GW, Y1 + 16, "#d6e2f7", "center", 11); et(String(tm / 2), X1 + GW / 2, Y1 + 16, "#d6e2f7", "center", 11); et(String(mm), X1 - 7, Y1 - GH + 5, "#d6e2f7", "right", 11); et(fmt(mm / 2, 1), X1 - 7, Y1 - GH / 2 + 5, "#d6e2f7", "right", 11);
    const Q = ist.concat([[t, m]]); for (let i = 1; i < Q.length; i++) linieF(x, px(Q[i - 1][0]), py(Q[i - 1][1]), px(Q[i][0]), py(Q[i][1]), "#ff9a4d", 3); disc(x, px(t), py(m), 6, "#fff"); disc(x, px(t), py(m), 3.5, "#c7362b");
    et("1 s = 1 min", 535, 334, "#d6e2f7", "center", 12);
    r.t.textContent = fmt(t / 60, 1) + " min"; r.q.textContent = fmt(q, 0) + " C"; r.m.textContent = fmt(m * 1000, 3) + " g";
  });
};

/* ---------- 6.4 și 6.9 Descărcarea electrică în gaze ---------- */
S.avalansa = (el) => {
  const box = cutie(el, "Simulare: avalanșa de electroni");
  indemn(box, "Schimbă tensiunea și presiunea gazului. Între două ciocniri electronul primește energia eEλ. Dacă ea atinge 15 eV, ciocnirea produce un electron nou și numărul lor se dublează. Drumurile sunt desenate mult mărit.");
  const P = panza(box, 640, 360, "Un gaz între doi electrozi: electronul pornește de la catod, ionizează moleculele prin ciocniri și produce o avalanșă; alături, energia primită pe drumul liber, comparată cu energia de ionizare");
  const r = afisaj(box, [["e", "Câmpul E"], ["l", "Drumul liber λ"], ["w", "Energia eEλ"], ["n", "Electroni la anod"]]);
  const ctl = controale(box, `${rng("u", "U, V", 0, 3000, 50, 1000)}${rng("p", "p, kPa", 1, 10, 0.5, 2)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const X0 = 52, X1 = 418, Y0 = 62, Y1 = 262, W0 = 15, MOL = []; for (let i = 0; i < 130; i++) MOL.push([X0 + 14 + Math.random() * (X1 - X0 - 28), Y0 + 8 + Math.random() * (Y1 - Y0 - 16), Math.random() * PI2]);
  let E = [], IO = [], FL = [], ts = 0, pauza = .3, sosit = 0, ultim = "–", cheie = "";
  const porneste = () => { E = [{ x: X0 + 8, y: 162, x0: X0 + 8, y0: 162, y1: 162, u: 0, g: 0 }]; sosit = 0; };
  return bucla(P.c, (dt) => {
    const U = +g("u").value, p = +g("p").value, lam = 5e-4 / p, Ec = U / .01, w = Ec * lam, da = w >= W0, x = P.x, pas = 40 + 34 / Math.sqrt(p); ts += dt; dt = Math.min(dt, .05);   // d = 1 cm; λ = 5 μm la presiunea atmosferică (circa 100 kPa)
    ctl.querySelector('[data-v="u"]').textContent = U; ctl.querySelector('[data-v="p"]').textContent = fmt(p, 1); if (cheie !== U + "/" + p) { cheie = U + "/" + p; E = []; IO = []; ultim = "–"; pauza = .15; }
    if (!E.length) { pauza -= dt; if (pauza <= 0 && U > 0) porneste(); }
    const nou = []; E.forEach((e) => {
      e.u += dt * (.85 + .45 * Math.min(2, w / W0)); const k = Math.min(1, e.u); e.x = e.x0 + pas * (e.f || 1) * k * k; e.y = e.y0 + (e.y1 - e.y0) * k; e.w = Math.min(1.2, w / W0) * k * k;
      if (e.x >= X1 - 8) { sosit++; return; } nou.push(e);
      if (e.u >= 1) { const s = 74 / 2 ** (e.g * .72 + .4); FL.push([e.x, e.y, 1, da]); e.u = 0; e.x0 = e.x; e.y0 = e.y; e.g++; e.f = .78 + Math.random() * .44; const lim = (v) => Math.max(Y0 + 10, Math.min(Y1 - 10, v)); if (da && nou.length + E.length < 420) { IO.push([e.x, e.y]); nou.push({ x: e.x, y: e.y, x0: e.x, y0: e.y, y1: lim(e.y + s * (.8 + Math.random() * .4)), u: 0, g: e.g, f: .78 + Math.random() * .44 }); e.y1 = lim(e.y - s * (.8 + Math.random() * .4)); } else e.y1 = lim(e.y + (Math.random() - .5) * 34); }
    });
    if (E.length && !nou.length) { ultim = String(sosit); pauza = 1.4; } E = nou; IO.forEach((o) => (o[0] -= (6 + U / 130) * dt)); IO = IO.filter((o) => o[0] > X0 + 6); FL.forEach((f) => (f[2] -= dt * 3.4)); FL = FL.filter((f) => f[2] > 0);
    const bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), it = (s, X, Y, c = "#fff") => textF(x, s, X, Y, c, "center", "italic 700 19px 'Times New Roman', serif");
    // vasul cu gaz: moleculele sunt cu atât mai multe cu cât presiunea este mai mare
    cutieR(x, X0 - 8, Y0 - 6, X1 - X0 + 16, Y1 - Y0 + 12, 12, "rgba(120,170,230,.10)", "rgba(200,225,255,.6)"); MOL.slice(0, Math.round(8 + 12 * p)).forEach((m) => { m[2] += .03; sfera(x, m[0] + 2 * Math.cos(m[2]), m[1] + 2 * Math.sin(m[2] * 1.3), 5.2, "#9fb4d6", "#33486e"); });
    [[X0 - 6, "#6aa5ea", "#1d4a86"], [X1 - 4, "#f08a80", "#8e2a22"]].forEach(([a, c1, c2]) => { const q = x.createLinearGradient(a, 0, a + 10, 0); q.addColorStop(0, c1); q.addColorStop(1, c2); cutieR(x, a, Y0, 10, Y1 - Y0, 3, q, "#e6ecf5"); });
    et("C (−)", X0, 46, "#a9d3ff"); et("A (+)", X1, 46, "#ffb1a6"); if (U > 0) { sageataF(x, 270, 40, 270 - 40 - U / 40, 40, "#ffd166", 3.5); it("E", 286, 46, "#ffd166"); }
    IO.slice(-160).forEach((o) => bila41(x, o[0], o[1], 5.6, 1)); FL.forEach(([a, b, k, z]) => { x.fillStyle = z ? `rgba(255,220,120,${.7 * k})` : `rgba(180,200,235,${.4 * k})`; x.beginPath(); x.arc(a, b, z ? 6 + 10 * (1 - k) : 8, 0, PI2); x.fill(); });
    E.forEach((e) => { linie(x, e.x0, e.y0, e.x, e.y, "rgba(126,224,245,.55)", 1.6); }); E.forEach((e) => { disc(x, e.x, e.y, 5, "#0a1a3c"); disc(x, e.x, e.y, 4, "#7ee0f5"); });
    // circuitul
    const D = [[X0 - 6, 180], [18, 180], [18, 330], [436, 330], [436, 180], [X1 + 6, 180]]; fir52(x, D); x.save(); x.translate(150, 330); x.rotate(Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et(U + " V", 150, 300, "#ffd166"); et(E.length ? "electroni liberi:" : "la anod au ajuns:", 316, 296, "#d6e2f7", "center", 13); cutieR(x, 262, 308, 108, 42, 7, "#2b303b", "#626a79"); lcd52(x, 268, 314, 96, 30, E.length ? String(E.length + sosit) : ultim);
    // energia primită pe drumul liber
    cutieR(x, 452, 14, 176, 332, 12, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); et("energia primită", 540, 38, "#d6e2f7", "center", 13); et("între două ciocniri", 540, 55, "#d6e2f7", "center", 13);
    const BY = 288, BH = 210, M = 30, h = Math.min(1, w / M) * BH; cutieR(x, 474, BY - BH, 40, BH, 5, "rgba(255,255,255,.1)", "rgba(255,255,255,.45)"); { const q = x.createLinearGradient(0, BY, 0, BY - BH); q.addColorStop(0, da ? "#2fbf71" : "#4a78c9"); q.addColorStop(1, da ? "#b6f7c8" : "#a9d3ff"); if (h > 1) cutieR(x, 474, BY - h, 40, h, 5, q); }
    x.save(); x.setLineDash([6, 4]); linieF(x, 466, BY - BH / 2, 620, BY - BH / 2, "#ffd166", 2.4); x.restore(); et("ionizare: 15 eV", 520, BY - BH / 2 - 9, "#ffd166", "left", 11.5); et((w > 999 ? ">999" : fmt(w, 1)) + " eV", 570, BY - 22, da ? "#7ee787" : "#a9d3ff", "center", 18); et(U === 0 ? "nu există câmp" : da ? "avalanșă de electroni" : "energia nu ajunge", 540, 326, da ? "#7ee787" : "#ffb1a6", "center", 13);
    r.e.textContent = Ec ? sci(Ec, 1) + " V/m" : "0"; r.l.textContent = fmt(lam * 1e6, 0) + " μm"; r.w.textContent = fmt(w, 1) + " eV"; r.n.textContent = ultim; r.e.style.fontSize = ".85em";
  });
};

S.descarcare = (el) => {
  const box = cutie(el, "Simulare: descărcarea electrică într-un gaz");
  indemn(box, "Pornește sau oprește ionizatorul și mărește tensiunea dintre electrozi. Urmărește când descărcarea este neautonomă și când devine autonomă.");
  const P = panza(box, 640, 360, "Un tub cu gaz și doi electrozi, un ionizator și graficul intensității curentului în funcție de tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["d", "Descărcarea"]]);
  const GAZ = [["neon", "255,92,40"], ["argon", "110,150,255"], ["azot", "205,120,255"]];
  const ctl = controale(box, `<label><input type="checkbox" data-k="z" checked> Ionizatorul pornit</label><label>Gazul <select data-k="g">${GAZ.map((v, i) => `<option value="${i}">${v[0]}</option>`).join("")}</select></label>${rng("u", "U, V", 0, 1000, 10, 300)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), UC = 720, IS = 2;
  const curent = (U, ion) => { const nea = ion ? IS * Math.tanh(U / 140) : 0; return U >= UC ? IS * Math.exp((U - 600) / 60) : U > 600 ? nea * Math.exp((U - 600) / 60) : nea; };
  const PT = []; for (let i = 0; i < 44; i++) PT.push([Math.random(), Math.random(), i % 2 ? -1 : 1]);
  let ts = 0, lum = 0, faza = 0;
  return bucla(P.c, (dt) => {
    const U = +g("u").value, ion = g("z").checked, I = curent(U, ion), aut = U > UC, x = P.x, rgb = GAZ[+g("g").value][1]; ts += dt; ctl.querySelector('[data-v="u"]').textContent = U;
    lum += ((aut ? .45 + .55 * (U - UC) / (1000 - UC) : 0) - lum) * (1 - Math.exp(-dt * 7)); faza += (I < .005 ? 0 : 8 + 9 * Math.min(8, I)) * dt;
    const bg = foto("tub64"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#141d2f"; x.fillRect(0, 0, 640, 360); cutieR(x, 80, 51, 480, 75, 37, "rgba(255,255,255,.1)", "#aab4c4"); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), YT = 88, XC = 124, XA = 516;
    // lumina descărcării autonome
    if (lum > .01) { const k = lum * (.94 + .06 * Math.sin(ts * 31)); let q = x.createRadialGradient(320, YT, 20, 320, YT, 330); q.addColorStop(0, `rgba(${rgb},${.42 * k})`); q.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = q; x.save(); x.translate(0, YT); x.scale(1, .42); x.translate(0, -YT); x.fillRect(0, -200, 640, 600); x.restore(); q = x.createLinearGradient(0, 54, 0, 123); q.addColorStop(0, `rgba(${rgb},${.35 * k})`); q.addColorStop(.5, `rgba(${rgb},${.95 * k})`); q.addColorStop(1, `rgba(${rgb},${.35 * k})`); cutieR(x, XC, 55, XA - XC, 67, 12, q, null); q = x.createLinearGradient(0, 74, 0, 102); q.addColorStop(0, "rgba(255,255,255,0)"); q.addColorStop(.5, `rgba(255,250,240,${.7 * k})`); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(XC, 74, XA - XC, 28); }
    // ionizatorul: o lampă cu raze ultraviolete
    if (ion) { const q = x.createLinearGradient(0, 196, 0, 62); q.addColorStop(0, "rgba(190,130,255,.55)"); q.addColorStop(1, "rgba(190,130,255,.06)"); x.fillStyle = q; x.beginPath(); x.moveTo(142, 196); x.lineTo(198, 196); x.lineTo(290, 124); x.lineTo(280, 60); x.lineTo(150, 60); x.lineTo(130, 124); x.fill(); }
    cutieR(x, 134, 196, 72, 13, 6, ion ? "#d9b8ff" : "#5a6272", "#8d96a8"); cutieR(x, 126, 208, 88, 17, 5, "#2b303b", "#626a79"); et("ionizator", 170, 244, ion ? "#d9b8ff" : "#9aa6bd", "center", 13);
    // purtătorii de sarcină
    const nv = Math.min(44, Math.round(ion || aut ? 10 + Math.min(34, I * 5) : 0)), v = U / 1000;
    PT.slice(0, nv).forEach((p, i) => { p[0] += (p[2] < 0 ? 1.7 : -.45) * v * dt + (U < 20 ? Math.sin(ts * 3 + i) * .02 * dt : 0); if (p[0] > 1) p[0] = 0; if (p[0] < 0) p[0] = 1; const X = XC + 12 + (XA - XC - 24) * p[0], Y = 62 + 52 * p[1]; if (p[2] > 0) bila41(x, X, Y, 6.5, 1); else { disc(x, X, Y, 4, "#0a1a3c"); disc(x, X, Y, 3.2, "#7ee0f5"); } });
    et("C (−)", 100, 40, "#a9d3ff"); et("A (+)", 540, 40, "#ffb1a6");
    const D = [[38, YT], [16, YT], [16, 334], [624, 334], [624, YT], [602, YT]]; fir52(x, D); if (I >= .005) curgere(x, D, faza, "#ffd166", 24, 3);
    x.save(); x.translate(80, 334); x.rotate(Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et(U + " V", 80, 306, "#ffd166"); cutieR(x, 150, 312, 116, 42, 7, "#2b303b", "#626a79"); lcd52(x, 156, 318, 104, 30, (I < .005 ? "0" : I > 99 ? ">99" : fmt(I, 2)) + " μA");
    et(aut ? "descărcare autonomă" : I >= .005 ? "descărcare neautonomă" : "nu există descărcare", 172, 276, aut ? "#7ee787" : I >= .005 ? "#ffd166" : "#c4cee0", "center", 15);
    // graficul I(U)
    cutieR(x, 334, 146, 276, 170, 12, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); const X0 = 366, Y0 = 290, W = 226, H = 112, px = (u) => X0 + u / 1000 * W, py = (i) => Y0 - Math.min(8, i) / 8 * H;
    linieF(x, X0, Y0, X0 + W + 8, Y0, "#fff", 2); linieF(x, X0, Y0, X0, Y0 - H - 6, "#fff", 2); et("I, μA", X0 + 8, Y0 - H - 8, "#fff", "left", 12); et("U, V", X0 + W + 10, Y0 - 8, "#fff", "right", 12);
    [0, 500, 1000].forEach((u) => et(String(u), px(u), Y0 + 17, "#d6e2f7", "center", 11)); [2, 4, 6, 8].forEach((i) => et(String(i), X0 - 7, py(i) + 4, "#d6e2f7", "right", 11));
    x.save(); x.setLineDash([5, 4]); linieF(x, px(UC), Y0, px(UC), Y0 - H, "#7ee787", 1.5); x.restore(); et("autonomă", X0 + W + 12, Y0 - H - 8, "#7ee787", "right", 12); if (ion) et("saturație", px(330), py(IS) - 9, "#d6e2f7", "center", 11);
    for (let i = 0; i < 100; i++) { const u = i * 10, a = curent(u, ion), b = curent(u + 10, ion); if (a > 8) break; linieF(x, px(u), py(a), px(u + 10), py(b), "#ff9a4d", 3); }
    disc(x, px(U), py(I), 7, "#fff"); disc(x, px(U), py(I), 4, "#c7362b");
    r.u.textContent = U + " V"; r.i.textContent = I < 0.005 ? "0" : (I > 99 ? ">99" : fmt(I, 2)) + " μA";
    r.d.textContent = TR(aut ? "autonomă" : I < .005 ? "nu există" : U > 400 ? "neautonomă, saturație" : "neautonomă"); r.d.style.cssText = "font-size:.8em;white-space:normal";
  });
};

/* ---------- 6.5 Dioda cu vid ---------- */
S.diodaVid = (el) => {
  const box = cutie(el, "Simulare: dioda cu vid");
  indemn(box, "Schimbă tensiunea dintre anod și catod și temperatura catodului. Curentul trece doar când anodul este pozitiv și nu poate depăși valoarea de saturație.");
  const P = panza(box, 640, 360, "O diodă cu vid cu catod încălzit și anod; norul de electroni și caracteristica curent-tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["s", "Curentul de saturație Iₛ"]]);
  const TT = [["1800 K", 8], ["2000 K", 16], ["2200 K", 30]], COL = ["255,120,40", "255,170,60", "255,214,130"];
  const ctl = controale(box, `${rng("u", "U, V", -20, 160, 2, 40)}<label>Catodul <select data-k="t">${TT.map((t, i) => `<option value="${i}"${i === 1 ? " selected" : ""}>${t[0]}</option>`).join("")}</select></label>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const Iu = (u, Is) => (u <= -1.5 ? 0 : Math.min(Is, u <= 0 ? 0.05 * (u + 1.5) / 1.5 : 0.05 + 0.025 * Math.pow(u, 1.5)));
  const N = [], J = []; for (let i = 0; i < 46; i++) N.push([Math.random(), Math.random(), Math.random() * PI2]); for (let i = 0; i < 44; i++) J.push([Math.random(), Math.random()]);
  let ts = 0, faza = 0;
  return bucla(P.c, (dt) => {
    const U = +g("u").value, nt = +g("t").value, Is = TT[nt][1], I = Iu(U, Is), x = P.x, XC = 174, XA = 460; ts += dt; faza += (I < .02 ? 0 : 10 + I * 2.2) * dt; ctl.querySelector('[data-v="u"]').textContent = U;
    const bg = foto("dioda65"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#141d2f"; x.fillRect(0, 0, 640, 360); cutieR(x, 80, 32, 480, 138, 66, "rgba(255,255,255,.08)", "#aab4c4"); cutieR(x, XA, 42, 14, 118, 3, "#8a929c"); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 14) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`);
    // catodul incandescent
    { const q = x.createRadialGradient(XC, 100, 4, XC, 100, 74); q.addColorStop(0, `rgba(${COL[nt]},${.34 + nt * .14})`); q.addColorStop(1, `rgba(${COL[nt]},0)`); x.fillStyle = q; x.fillRect(XC - 76, 24, 152, 152); }
    for (const [c, w] of [[`rgba(${COL[nt]},.95)`, 2.6], ["rgba(255,250,235,.8)", 1]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let i = 0; i <= 168; i++) { const X = XC + 5.4 * Math.sin(i / 8 * PI2), Y = 63 + 74 * i / 168; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    const el = (X, Y) => { disc(x, X, Y, 4, "#0a1a3c"); disc(x, X, Y, 3.1, "#7ee0f5"); };
    // norul electronic: mai dens la temperaturi înalte, se rărește când curentul ajunge la saturație
    const gol = U > 0 ? 1 - .8 * I / Is : 1, nn = Math.round((14 + nt * 14) * gol), raza = U < 0 ? 26 - Math.abs(U) * .5 : 40;
    N.slice(0, nn).forEach((n) => { n[2] += dt * (1.5 + n[0]); el(XC + 11 + raza * n[0] * n[0] + 4 * Math.sin(n[2]), 58 + 84 * n[1] + 4 * Math.cos(n[2] * 1.3)); });
    // electronii care ajung la anod
    const nz = I < .02 ? 0 : Math.max(2, Math.round(I / 30 * 44)); J.slice(0, nz).forEach((j) => { j[0] += dt * (.45 + Math.sqrt(Math.max(0, U)) / 11); if (j[0] > 1) { j[0] = 0; j[1] = Math.random(); } el(XC + 12 + (XA - XC - 16) * Math.pow(j[0], 1.7), 62 + 76 * j[1] + (j[1] - .5) * 24 * j[0]); });
    et("C " + (U > 0 ? "(−)" : U < 0 ? "(+)" : ""), 138, 26, "#ffc98a"); et("A " + (U > 0 ? "(+)" : U < 0 ? "(−)" : ""), 470, 26, U > 0 ? "#ffb1a6" : "#a9d3ff");
    // încălzirea catodului și circuitul anodic
    cutieR(x, 6, 82, 22, 36, 5, "#e08a2c", "#0a1230"); text(x, "~", 17, 106, "#fff", "center", "900 18px Inter, sans-serif"); et("încălzire", 8, 68, "#ffc98a", "left", 12);
    const D = [[34, 110], [34, 334], [628, 334], [628, 100]]; fir52(x, D); if (I >= .02) curgere(x, D, faza, "#ffd166", 24, 3);
    x.save(); x.translate(104, 334); x.rotate(U < 0 ? -Math.PI / 2 : Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); et(Math.abs(U) + " V", 104, 306, "#ffd166"); cutieR(x, 172, 312, 116, 42, 7, "#2b303b", "#626a79"); lcd52(x, 178, 318, 104, 30, fx(I, 1) + " mA");
    et(I < .02 ? "curentul nu trece" : I >= Is ? "saturație" : "curentul crește cu tensiunea", 184, 226, I < .02 ? "#ffb1a6" : I >= Is ? "#7ee787" : "#ffd166", "center", 15); et("norul electronic", 226, 188, "#7ee0f5", "center", 13);
    // caracteristica
    cutieR(x, 334, 180, 282, 142, 12, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); const X0 = 392, Y0 = 298, px = (u) => X0 + u * 1.28, py = (i) => Y0 - i / 32 * 92;
    linieF(x, 350, Y0, 606, Y0, "#fff", 2); linieF(x, X0, Y0, X0, 196, "#fff", 2); et("I, mA", X0 + 8, 200, "#fff", "left", 12); et("U, V", 608, Y0 - 8, "#fff", "right", 12); [-20, 0, 50, 100, 150].forEach((u) => et((u < 0 ? "−" : "") + Math.abs(u), px(u), Y0 + 16, "#d6e2f7", "center", 11)); [10, 20, 30].forEach((i) => et(String(i), X0 - 7, py(i) + 4, "#d6e2f7", "right", 11));
    TT.forEach(([, s], k) => { x.save(); x.globalAlpha = k === nt ? 1 : .32; for (let u = -20; u < 160; u += 4) linieF(x, px(u), py(Iu(u, s)), px(u + 4), py(Iu(u + 4, s)), `rgb(${COL[k]})`, k === nt ? 3 : 2); x.restore(); });
    disc(x, px(U), py(I), 7, "#fff"); disc(x, px(U), py(I), 4, "#c7362b");
    r.u.textContent = (U < 0 ? "−" : "") + Math.abs(U) + " V"; r.i.textContent = I < 0.001 ? "0" : fmt(I, 2) + " mA"; r.s.textContent = fmt(Is, 0) + " mA";
  });
};

/* ---------- 6.5* Tubul cu fascicul electronic ---------- */
S.tubCatodic = (el) => {
  const box = cutie(el, "Simulare: devierea fasciculului de electroni");
  indemn(box, "Schimbă tensiunile dintre plăcile de deviere. Electronii sunt atrași de placa cu potențialul mai mare, iar spotul luminos se deplasează pe ecran.");
  const P = panza(box, 640, 360, "Tubul cu fascicul electronic: tunul electronic, plăcile de deviere și ecranul cu spotul luminos");
  const r = afisaj(box, [["y", "Devierea pe verticală"], ["x", "Devierea pe orizontală"]]);
  const ctl = controale(box, `${rng("v", "U pe plăcile PV, V", -100, 100, 5, 40)}${rng("o", "U pe plăcile PO, V", -100, 100, 5, 0)}<label><input type="checkbox" data-k="b"> Baleiaj pe orizontală</label><label><input type="checkbox" data-k="a"> Tensiune alternativă pe PV</label>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let urma = [], ts = 0, faza = 0;
  return bucla(P.c, (dt) => {
    const bal = g("b").checked, alt = g("a").checked, U0 = +g("v").value, Uo0 = +g("o").value, x = P.x, Uvt = (t) => (alt ? U0 * Math.sin(t * PI2 * 1.6) : U0), Uot = (t) => (bal ? 100 * (((t * .8) % 1) * 2 - 1) : Uo0), t0 = ts; ts += dt; faza += 260 * dt;
    ctl.querySelector('[data-v="v"]').textContent = U0; ctl.querySelector('[data-v="o"]').textContent = Uo0;
    const Uv = Uvt(ts), Uo = Uot(ts), dy = -Uv * .8, dz = Uo * .6, bg = foto("fond41"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, 360); }
    const et = (s, X, Y, c = "#fff", al = "center", q = 13) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`), Y0 = 180, RO = "#ff8f80", AL = "#6fb4ff";
    const met = (X, w, h) => { const q = x.createLinearGradient(0, Y0 - h, 0, Y0 + h); q.addColorStop(0, "#5a6272"); q.addColorStop(.35, "#e4e9f1"); q.addColorStop(1, "#4a5262"); cutieR(x, X, Y0 - h, w, 2 * h, 3, q, "#0a1230"); };
    // balonul de sticlă
    { const q = x.createLinearGradient(0, 60, 0, 300); q.addColorStop(0, "rgba(207,230,255,.30)"); q.addColorStop(.5, "rgba(207,230,255,.05)"); q.addColorStop(1, "rgba(207,230,255,.24)"); x.fillStyle = q; x.strokeStyle = "#cfe0f2"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(14, Y0 - 34); x.lineTo(178, Y0 - 34); x.bezierCurveTo(212, Y0 - 34, 232, Y0 - 104, 306, Y0 - 110); x.quadraticCurveTo(322, Y0, 306, Y0 + 110); x.bezierCurveTo(232, Y0 + 104, 212, Y0 + 34, 178, Y0 + 34); x.lineTo(14, Y0 + 34); x.quadraticCurveTo(8, Y0, 14, Y0 - 34); x.fill(); x.stroke(); }
    { const q = x.createRadialGradient(24, Y0, 2, 24, Y0, 24); q.addColorStop(0, "rgba(255,170,60,.8)"); q.addColorStop(1, "rgba(255,170,60,0)"); x.fillStyle = q; x.fillRect(4, Y0 - 24, 44, 48); fire(x, [[24, Y0 - 13], [20, Y0 - 9], [28, Y0 - 4], [20, Y0], [28, Y0 + 5], [20, Y0 + 9], [24, Y0 + 13]], "#ffd27a", 2.4); }
    met(33, 5, 13); met(44, 20, 19); met(71, 18, 16); met(96, 27, 19); x.fillStyle = "rgba(10,18,48,.6)"; x.fillRect(38, Y0 - 3, 85, 6);
    const p1 = Uv >= 0 ? RO : AL, p2 = Uv >= 0 ? AL : RO; cutieR(x, 134, Y0 - 25, 32, 6, 2, Uv ? p1 : "#aab4c4", "#0a1230"); cutieR(x, 134, Y0 + 19, 32, 6, 2, Uv ? p2 : "#aab4c4", "#0a1230"); if (Uv) { et(Uv > 0 ? "+" : "−", 150, Y0 - 38, "#fff", "center", 13); et(Uv > 0 ? "−" : "+", 150, Y0 + 47, "#fff", "center", 13); }
    const o1 = Uo > 0 ? AL : Uo < 0 ? RO : "#aab4c4", o2 = Uo > 0 ? RO : Uo < 0 ? AL : "#aab4c4", par = (pts, c) => { x.fillStyle = c; x.strokeStyle = "#0a1230"; x.lineWidth = 1.5; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); x.stroke(); }; par([[174, Y0 - 16], [200, Y0 - 24], [200, Y0 - 12], [174, Y0 - 4]], o1);
    // fasciculul
    const D = [[38, Y0], [134, Y0]]; for (let i = 1; i <= 8; i++) { const u = i / 8; D.push([134 + 32 * u, Y0 + dy * .1 * u * u]); } D.push([311 + 3 * (1 - Math.abs(dy) / 80), Y0 + dy]); x.lineJoin = "round"; fire(x, D, "rgba(126,224,245,.28)", 9); fire(x, D, "#7ee0f5", 2.2); curgere(x, D, faza, "#eafcff", 22, 2.4);
    par([[174, Y0 + 6], [200, Y0 + 12], [200, Y0 + 24], [174, Y0 + 16]], o2);
    x.strokeStyle = "rgba(95,227,154,.9)"; x.lineWidth = 5; x.beginPath(); x.moveTo(306, Y0 - 108); x.quadraticCurveTo(322, Y0, 306, Y0 + 108); x.stroke(); const spot = (X, Y, R) => { const q = x.createRadialGradient(X, Y, 1, X, Y, R); q.addColorStop(0, "rgba(225,255,235,1)"); q.addColorStop(.3, "rgba(140,255,180,.8)"); q.addColorStop(1, "rgba(95,227,154,0)"); x.fillStyle = q; x.beginPath(); x.arc(X, Y, R, 0, PI2); x.fill(); }; spot(D[D.length - 1][0], Y0 + dy, 11);
    et("tunul electronic", 72, Y0 - 50); et("PV", 150, Y0 + 63); et("PO", 190, Y0 - 50);
    // ecranul văzut din față, pe osciloscopul din fotografie
    const K = .62, os = foto("oscil65"), SX = 487, SY = 180, RS = 101; if (os) { x.save(); x.beginPath(); x.roundRect(340, 26, 290, 307, 8); x.clip(); x.drawImage(os, 10, 0, 468, 496, 340, 26, 290, 307); x.restore(); } else { cutieR(x, 340, 26, 290, 307, 8, "#6d7679"); disc(x, SX, SY, RS, "#23451f"); }
    x.save(); x.beginPath(); x.arc(SX, SY, RS - 3, 0, PI2); x.clip(); for (let k = -4; k <= 4; k++) { linie(x, SX + k * 24, SY - RS, SX + k * 24, SY + RS, k ? "rgba(200,255,210,.13)" : "rgba(200,255,210,.3)", 1); linie(x, SX - RS, SY + k * 20, SX + RS, SY + k * 20, k ? "rgba(200,255,210,.13)" : "rgba(200,255,210,.3)", 1); }
    if (bal || alt) { const n = Math.max(1, Math.ceil(dt / .004)); for (let i = 1; i <= n; i++) { const t = t0 + dt * i / n; urma.push([SX + Uot(t) * .92, SY - Uvt(t) * .8, t]); } } urma = bal || alt ? urma.filter((u) => ts - u[2] < 1.3) : [];
    for (let i = 1; i < urma.length; i++) { const a = urma[i - 1], b = urma[i]; if (Math.abs(b[0] - a[0]) > 60) continue; const q = 1 - (ts - b[2]) / 1.3; x.strokeStyle = `rgba(120,255,165,${.95 * q})`; x.lineWidth = 3; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
    spot(SX + Uo * .92, SY + dy, 14); x.restore(); et("ecranul", SX, 350);
    r.y.style.cssText = r.x.style.cssText = "font-size:.8em;white-space:normal"; r.y.textContent = (!dy ? "" : (dy < 0 ? TR("în sus") : TR("în jos")) + " ") + fmt(Math.abs(dy) / 10, 1) + " cm"; r.x.textContent = (!dz ? "" : (dz > 0 ? TR("spre dreapta") : TR("spre stânga")) + " ") + fmt(Math.abs(dz) / 10, 1) + " cm";
  });
};

/* ---------- 6.8 Galvanostegia: legile lui Faraday ---------- */
S.galvanizare = (el) => {
  const box = cutie(el, "Simulare: acoperirea unui obiect cu un strat de metal");
  indemn(box, "Apasă „Pornește” sau mută cursorul timpului: lingurița capătă culoarea metalului ales, iar stratul se îngroașă. Compară la aceeași sarcină masele de argint, cupru și aur.");
  const P = panza(box, 640, 360, "O cuvă cu soluție: anodul este o placă din metalul ales, iar catodul, o linguriță de oțel pe care se depune metalul; alături, stratul mărit și un fir de păr");
  const r = afisaj(box, [["q", "Sarcina q = It"], ["k", "k = M/(Fn)"], ["m", "Masa m = kIt"], ["h", "Grosimea stratului"]]);
  const MET = [["argint", .108, 1, 10500, "#eef2f8", "Ag⁺", "rgba(190,215,240,.20)"], ["cupru", .064, 2, 8900, "#d9793c", "Cu²⁺", "rgba(40,130,225,.40)"], ["nichel", .0587, 2, 8900, "#c9c39a", "Ni²⁺", "rgba(40,190,120,.34)"], ["zinc", .0654, 2, 7130, "#a9bccb", "Zn²⁺", "rgba(200,220,240,.20)"], ["aur", .197, 1, 19300, "#ffc62e", "Au⁺", "rgba(235,215,130,.20)"]];
  const ctl = controale(box, `<label>Metalul <select data-k="m">${MET.map((m, i) => `<option value="${i}">${m[0]}</option>`).join("")}</select></label>${rng("i", "I, A", 0.2, 2, 0.1, 1)}${rng("t", "t, min", 0, 120, 1, 20)}<button class="btn" data-k="p">Pornește</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), Sa = 50e-4, cache = {}; let merge = false, tt = 20, faza = 0;   // aria linguriței: 50 cm²
  const IONI = []; for (let i = 0; i < 20; i++) IONI.push([150 + Math.random() * 140, 162 + Math.random() * 130, Math.random() * PI2]);
  const stare = (v) => { merge = v; g("p").textContent = TR(v ? "Oprește" : "Pornește"); };
  g("t").oninput = () => { tt = +g("t").value; stare(false); }; g("p").onclick = () => { if (!merge && tt >= 120) tt = 0; stare(!merge); };
  const vopsit = (im, j) => { if (cache[j]) return cache[j]; const c = document.createElement("canvas"), y = c.getContext("2d"); c.width = im.width; c.height = im.height; y.drawImage(im, 0, 0); y.globalCompositeOperation = "multiply"; y.fillStyle = MET[j][4]; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = "soft-light"; y.fillStyle = "rgba(255,255,255,.75)"; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = "destination-in"; y.drawImage(im, 0, 0); return (cache[j] = c); };
  return bucla(P.c, (dt) => {
    const j = +g("m").value, [nume, M, n, rho, col, ion, apa] = MET[j], I = +g("i").value, x = P.x;
    if (merge) { tt = Math.min(120, tt + dt * 8); g("t").value = Math.round(tt); if (tt >= 120) stare(false); }
    const act = tt > 0, q = I * tt * 60, k = M / (FARADAY * n), m = k * q, h = m / (rho * Sa) * 1e6; faza += I * 26 * dt;
    ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1); ctl.querySelector('[data-v="t"]').textContent = Math.round(tt);
    const bg = foto("cuva63"); if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#101a2e"; x.fillRect(0, 0, 640, 360); cutieR(x, 20, 100, 403, 242, 4, null, "#8fd0d0"); }
    const et = (z, X, Y, c = "#fff", al = "center", f = 14) => textF(x, z, X, Y, c, al, `800 ${f}px Inter, sans-serif`), XA = 100, XC = 340, YL = 60, HL = 252, WL = HL * 152 / 657, D = [[XC, YL + 8], [XC, 30], [XA, 30], [XA, 72]];
    fir52(x, D); if (act) curgere(x, D, faza, "#ffd166", 24, 3);
    const lg = foto("lingurita"), ap = Math.min(1, h / 3);
    const obiecte = (v) => { x.save(); x.globalAlpha = v; const a = foto(j === 1 ? "elCu" : "elOt"), W = 58, H = 207; if (a) { x.drawImage(a, XA - W / 2, 62, W, H); if (j !== 1) { x.globalAlpha = .62 * v; cutieR(x, XA - W / 2, 103, W, H - 42, 4, col); } } else cutieR(x, XA - W / 2, 88, W, H - 26, 4, col);
      x.globalAlpha = v; const X = XC - WL / 2; if (lg) { x.drawImage(lg, X, YL, WL, HL); if (ap > 0) { x.globalAlpha = v * ap; const gr = Math.min(4, h / 60), c = vopsit(lg, j); x.save(); x.beginPath(); x.rect(X - 20, 142, WL + 40, 200); x.clip(); x.drawImage(c, X - gr, YL - gr * .2, WL + 2 * gr, HL + gr); x.restore(); } } else { x.fillStyle = "#9aa3b0"; x.beginPath(); x.ellipse(XC, 262, 28, 48, 0, 0, PI2); x.fill(); cutieR(x, XC - 6, YL, 12, 160, 5, "#9aa3b0"); } x.restore(); };
    obiecte(1); x.fillStyle = "rgba(170,220,255,.30)"; x.beginPath(); x.moveTo(53, 120); x.lineTo(389, 120); x.lineTo(416, 142); x.lineTo(26, 142); x.fill(); x.fillStyle = apa; x.fillRect(26, 142, 390, 194);
    x.save(); x.beginPath(); x.rect(0, 142, 440, 200); x.clip(); obiecte(.72); x.restore();
    IONI.forEach((o) => { o[2] += dt * 4; o[0] += (act ? 24 + I * 34 : Math.cos(o[2] * 1.3) * 9) * dt; o[1] += Math.sin(o[2]) * .3; if (o[0] > 300) o[0] = 140; if (o[0] < 138) o[0] = 298; o[1] = Math.max(160, Math.min(290, o[1])); bila41(x, o[0], o[1], 8, 1); });
    x.save(); x.translate(168, 30); x.rotate(-Math.PI / 2); baterie46(x, 0, 0, ""); x.restore(); cutieR(x, 224, 9, 96, 42, 7, "#2b303b", "#626a79"); lcd52(x, 230, 15, 84, 30, fx(act ? I : 0, 1) + " A");
    et("anod (+)", XA, 326, "#ffb1a6"); et("catod (−)", XC, 332, "#a9d3ff"); et(ion + " →", 220, 326, "#ffc4bb");
    // masa și stratul mărit
    cutieR(x, 440, 12, 190, 336, 12, "rgba(6,16,44,.84)", "rgba(255,255,255,.3)"); et("masa depusă", 535, 34, "#d6e2f7", "center", 13); et(fmt(m * 1000, 2) + " g", 535, 60, "#ffd166", "center", 21);
    et("stratul, mult mărit", 535, 92, "#d6e2f7", "center", 13); const YS = 104, HS = 130, XS = 486, LS = tt > 0 ? Math.max(1.5, h * .34) : 0; x.save(); x.beginPath(); x.rect(452, YS, 166, HS); x.clip(); x.fillStyle = "#16345e"; x.fillRect(452, YS, 166, HS); x.fillStyle = apa; x.fillRect(452, YS, 166, HS);
    { const q1 = x.createLinearGradient(452, 0, XS, 0); q1.addColorStop(0, "#5d6672"); q1.addColorStop(1, "#9aa4b1"); x.fillStyle = q1; x.fillRect(452, YS, XS - 452, HS); if (LS) { const q2 = x.createLinearGradient(XS, YS, XS, YS + HS); q2.addColorStop(0, "#fff"); q2.addColorStop(.25, col); q2.addColorStop(1, col); x.fillStyle = q2; x.fillRect(XS, YS, LS, HS); } }
    sfera(x, 602, YS + HS - 16, 11.9, "#b98a5e", "#3a2110"); x.restore(); cutieR(x, 452, YS, 166, HS, 4, null, "rgba(255,255,255,.55)"); et("oțel", 469, YS + 16, "#fff", "center", 11);
    et("●", 459, 257, "#b98a5e", "center", 14); et("fir de păr, 70 μm", 470, 256, "#e8d3bd", "left", 12); et("strat:", 456, 288, "#d6e2f7", "left", 13); et(fmt(h, 1) + " μm", 616, 289, "#7ee0f5", "right", 19); et("timp:", 456, 324, "#d6e2f7", "left", 13); et(Math.round(tt) + " min", 616, 325, "#fff", "right", 19);
    r.q.textContent = fmt(q, 0) + " C"; r.k.textContent = sci(k, 2) + " kg/C"; r.m.textContent = fmt(m * 1000, 2) + " g"; r.h.textContent = fmt(h, 1) + " μm"; r.k.style.cssText = "font-size:.78em;white-space:normal";
  });
};

/* ================= Capitolul I: noțiuni termodinamice de bază ================= */
const KB1 = 1.38e-23, RG1 = 8.31, RHOW = 1000;
const rnd1 = (a, b) => a + Math.random() * (b - a);
/* apa și un vas transparent */
function vas1(x, C, X, Y, w, h, nivel, col = "rgba(90,168,255,.28)") {
  x.fillStyle = col; x.fillRect(X, Y + h - nivel, w, nivel);
  x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X, Y + h); x.lineTo(X + w, Y + h); x.lineTo(X + w, Y); x.stroke();
}
/* afișaj digital mic */
function ecran1(x, X, Y, s, w = 96) { cutieR(x, X, Y, w, 30, 6, "#c7d9c0", null); text(x, s, X + w - 8, Y + 21, "#1f2937", "right", "700 15px 'Courier New', monospace"); }

/* ---------- 1.2 Mișcarea browniană ---------- */
S.brownSim = (el) => {
  const C = culori(), box = cutie(el, "Simulare: mișcarea browniană");
  indemn(box, "Particula mare este lovită din toate părțile de moleculele lichidului. Poziția ei se notează la intervale egale de timp. Încălzește lichidul sau alege o particulă mai mare și compară traiectoriile.");
  const P = panza(box, 640, 300, "O particulă mare în lichid, lovită de molecule mici; traiectoria ei este o linie frântă");
  const r = afisaj(box, [["n", "Poziții notate"], ["d", "Drumul (suma segmentelor)"], ["s", "Deplasarea totală s"]]);
  const ctl = controale(box, `${rng("t", "t, °C", 0, 90, 5, 20)}<label>Particula <select data-k="m"><option value="1">mică</option><option value="2.2">mare</option></select></label>
    <label><input type="checkbox" data-k="v" checked> arată moleculele</label><button class="btn" data-k="z">Începe din nou</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const mol = Array.from({ length: 140 }, () => ({ x: rnd1(0, 640), y: rnd1(0, 300), a: rnd1(0, PI2) }));
  let p = { x: 320, y: 150, vx: 0, vy: 0 }, urma = [[320, 150]], ceas = 0, drum = 0;
  g("z").onclick = () => { p = { x: 320, y: 150, vx: 0, vy: 0 }; urma = [[320, 150]]; ceas = 0; drum = 0; };
  return bucla(P.c, (dt) => {
    const T = +g("t").value + 273, m = +g("m").value, rad = 9 * m, x = P.x, vm = 140 * Math.sqrt(T / 293);
    ctl.querySelector('[data-v="t"]').textContent = g("t").value;
    /* lovituri la întâmplare: impulsul primit crește cu temperatura și scade cu masa particulei */
    const k = 900 * Math.sqrt(T / 293) / (m * m);
    p.vx += (Math.random() - 0.5) * k * dt * 6; p.vy += (Math.random() - 0.5) * k * dt * 6;
    p.vx *= 1 - 2.5 * dt; p.vy *= 1 - 2.5 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.x < 20 || p.x > 620) { p.vx = -p.vx; p.x = Math.max(20, Math.min(620, p.x)); }
    if (p.y < 20 || p.y > 280) { p.vy = -p.vy; p.y = Math.max(20, Math.min(280, p.y)); }
    ceas += dt;
    if (ceas > 0.6 && urma.length < 80) { ceas = 0; const [a, b] = urma[urma.length - 1]; drum += Math.hypot(p.x - a, p.y - b); urma.push([p.x, p.y]);  }
    x.fillStyle = "rgba(90,168,255,.12)"; x.fillRect(0, 0, 640, 300);
    if (g("v").checked) mol.forEach((q) => { q.a += (Math.random() - 0.5) * 0.8; q.x = (q.x + Math.cos(q.a) * vm * dt + 640) % 640; q.y = (q.y + Math.sin(q.a) * vm * dt + 300) % 300; disc(x, q.x, q.y, 2.2, C.muted); });
    fire(x, urma, C.sky, 1.8); urma.forEach(([a, b], i) => disc(x, a, b, i ? 3 : 5, i ? C.ink : C.acc));
    const [a0, b0] = urma[0], [a1, b1] = urma[urma.length - 1];
    if (urma.length > 1) linie(x, a0, b0, a1, b1, C.acc, 2, true);
    disc(x, p.x, p.y, rad, "#ffd166");
    const UM = 0.05; /* 1 px = 0,05 μm */
    r.n.textContent = String(urma.length); r.d.textContent = fmt(drum * UM, 2) + " μm"; r.s.textContent = fmt(Math.hypot(a1 - a0, b1 - b0) * UM, 2) + " μm";
  });
};

/* ---------- 1.3 Stările de agregare ---------- */
S.stariSim = (el) => {
  const C = culori(), box = cutie(el, "Simulare: moleculele în cele trei stări de agregare");
  indemn(box, "Alege starea și mărește agitația termică. Urmărește distanța dintre molecule, ordinea lor și cum ocupă vasul.");
  const P = panza(box, 640, 280, "Un vas cu molecule: în solid ordonate, în lichid apropiate și dezordonate, în gaz depărtate");
  const r = afisaj(box, [["f", "Forma"], ["v", "Volumul"], ["d", "Distanța dintre molecule"]]);
  const ctl = controale(box, `<label>Starea <select data-k="s"><option value="0">solidă</option><option value="1">lichidă</option><option value="2">gazoasă</option></select></label>${rng("a", "agitația termică", 1, 10, 1, 4)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), N = 42, R = 9, X0 = 170, Y0 = 30, W = 300, H = 230;
  const nod = Array.from({ length: N }, (_, i) => [X0 + 45 + (i % 7) * 2 * R + 6, Y0 + H - 12 - Math.floor(i / 7) * 2 * R]);
  const m = nod.map(([a, b]) => ({ x: a, y: b, vx: rnd1(-1, 1), vy: rnd1(-1, 1), ax: a, ay: b }));
  let faza = 0, s0 = -1;
  return bucla(P.c, (dt) => {
    const s = +g("s").value, A = +g("a").value, x = P.x; faza += dt;
    ctl.querySelector('[data-v="a"]').textContent = g("a").value;
    if (s !== s0) { m.forEach((q, i) => { q.x = nod[i][0]; q.y = nod[i][1]; q.ax = q.x; q.ay = q.y; }); s0 = s; }
    x.clearRect(0, 0, 640, 280);
    x.strokeStyle = C.ink; x.lineWidth = 2.5; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X0, Y0 + H); x.lineTo(X0 + W, Y0 + H); x.lineTo(X0 + W, Y0); x.stroke();
    m.forEach((q, i) => {
      if (s === 0) { q.x = q.ax + Math.sin(faza * 9 + i * 1.7) * A * 0.35; q.y = q.ay + Math.cos(faza * 11 + i * 2.3) * A * 0.35; }
      else if (s === 1) {
        /* lichid: moleculele se țin aproape, dar alunecă unele pe lângă altele */
        q.ax += (Math.random() - 0.5) * A * 0.9 * dt * 10; q.ay += (Math.random() - 0.5) * A * 0.6 * dt * 10;
        q.ax = Math.max(X0 + R + 2, Math.min(X0 + W - R - 2, q.ax)); q.ay = Math.max(Y0 + H - 3 * 2 * R - 4, Math.min(Y0 + H - R - 2, q.ay));
        q.x = q.ax + Math.sin(faza * 9 + i) * A * 0.3; q.y = q.ay + Math.cos(faza * 10 + i) * A * 0.3;
      } else {
        const v = 30 + A * 18; const n = Math.hypot(q.vx, q.vy) || 1;
        q.x += q.vx / n * v * dt; q.y += q.vy / n * v * dt;
        if (q.x < X0 + R || q.x > X0 + W - R) { q.vx = -q.vx; q.x = Math.max(X0 + R, Math.min(X0 + W - R, q.x)); }
        if (q.y < Y0 + R || q.y > Y0 + H - R) { q.vy = -q.vy; q.y = Math.max(Y0 + R, Math.min(Y0 + H - R, q.y)); }
      }
      disc(x, q.x, q.y, R - 1, s === 2 ? C.sky : "#5aa8ff");
    });
    text(x, TR(["solid", "lichid", "gaz"][s]), X0 + W / 2, 276, C.muted, "center", "700 13px Inter, sans-serif");
    r.f.textContent = TR(s === 0 ? "proprie" : "ia forma vasului"); r.v.textContent = TR(s === 2 ? "ocupă tot vasul" : "propriu");
    r.d.textContent = TR(s === 2 ? "mult mai mare decât r₀" : "aproximativ r₀");
  });
};

/* ---------- 1.4 Presiunea gazului ---------- */
S.gazPresiune = (el) => {
  const C = culori(), box = cutie(el, "Simulare: presiunea gazului ideal");
  indemn(box, "Moleculele lovesc pistonul. Schimbă numărul de molecule, volumul și temperatura și urmărește cum se schimbă numărul de lovituri pe secundă și presiunea.");
  const P = panza(box, 640, 260, "Un cilindru cu gaz închis de un piston; moleculele se mișcă haotic și lovesc pereții");
  const r = afisaj(box, [["n", "Concentrația n"], ["e", "Energia cinetică medie Ē"], ["l", "Lovituri în piston pe secundă"], ["p", "Presiunea p = (2/3)nĒ"]]);
  const ctl = controale(box, `${rng("N", "molecule", 10, 120, 10, 60)}${rng("V", "volumul, %", 40, 100, 5, 100)}${rng("t", "T, K", 100, 600, 10, 300)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), X0 = 40, Y0 = 40, H = 180, Wm = 460;
  const M = Array.from({ length: 120 }, () => { const a = rnd1(0, PI2), f = rnd1(0.6, 1.4); return { x: rnd1(X0 + 10, X0 + 200), y: rnd1(Y0 + 10, Y0 + H - 10), vx: Math.cos(a) * f, vy: Math.sin(a) * f }; });
  let lov = [], tm = 0;
  return bucla(P.c, (dt) => {
    const N = +g("N").value, Vr = +g("V").value / 100, T = +g("t").value, x = P.x, Xp = X0 + Wm * Vr, v = 120 * Math.sqrt(T / 300);
    ["N", "V", "t"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    tm += dt; x.clearRect(0, 0, 640, 260);
    cutieR(x, X0, Y0, Xp - X0, H, 4, "rgba(90,168,255,.10)", null);
    linie(x, X0, Y0, X0 + Wm + 20, Y0, C.ink, 3); linie(x, X0, Y0 + H, X0 + Wm + 20, Y0 + H, C.ink, 3); linie(x, X0, Y0, X0, Y0 + H, C.ink, 3);
    cutieR(x, Xp, Y0 + 2, 14, H - 4, 3, "#8ea3c4", null); cutieR(x, Xp + 14, Y0 + H / 2 - 6, 120, 12, 3, "#8ea3c4", null);
    for (let i = 0; i < N; i++) {
      const q = M[i]; q.x += q.vx * v * dt; q.y += q.vy * v * dt;
      if (q.x < X0 + 5) { q.vx = Math.abs(q.vx); q.x = X0 + 5; }
      if (q.x > Xp - 5) { q.vx = -Math.abs(q.vx); q.x = Xp - 5; lov.push(tm); }
      if (q.y < Y0 + 5 || q.y > Y0 + H - 5) { q.vy = -q.vy; q.y = Math.max(Y0 + 5, Math.min(Y0 + H - 5, q.y)); }
      disc(x, q.x, q.y, 4, C.sky);
    }
    lov = lov.filter((u) => tm - u < 2);
    /* concentrația reală corespunzătoare: 60 de molecule în tot volumul la 300 K dau 100 kPa */
    const n = 2.415e25 * (N / 60) / Vr, E = 1.5 * KB1 * T, p = (2 / 3) * n * E;
    text(x, "p", Xp + 150, Y0 + H / 2 + 5, C.ink, "left", "italic 700 16px 'Times New Roman', serif");
    r.n.textContent = sci(n) + " m⁻³"; r.e.textContent = sci(E) + " J"; r.l.textContent = String(Math.round(lov.length / Math.min(2, tm || 1)));
    r.p.textContent = fmt(p / 1000, 1) + " " + TR("kPa");
  });
};

/* ---------- 1.5 Scările de temperatură ---------- */
S.termometre = (el) => {
  const C = culori(), box = cutie(el, "Simulare: trei termometre, trei scări");
  indemn(box, "Schimbă temperatura și citește-o pe scările Celsius, Kelvin și Fahrenheit. Găsește temperatura la care scările Celsius și Fahrenheit arată același număr.");
  const P = panza(box, 640, 300, "Trei termometre gradate în grade Celsius, kelvini și grade Fahrenheit");
  const r = afisaj(box, [["c", "Celsius"], ["k", "Kelvin: T = t + 273"], ["f", "Fahrenheit: (9/5)t + 32"]]);
  const ctl = controale(box, `${rng("t", "t, °C", -273, 300, 1, 20)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const term = (x, X, fr, et, val) => {
    cutieR(x, X - 9, 30, 18, 210, 9, "#13233f", C.ink); disc(x, X, 248, 15, "#ff5a4d");
    const h = 4 + fr * 200; x.fillStyle = "#ff5a4d"; x.fillRect(X - 4, 244 - h, 8, h);
    text(x, et, X, 20, C.ink, "center", "800 14px Inter, sans-serif"); ecran1(x, X - 48, 270 - 4, val, 96);
  };
  return bucla(P.c, () => {
    const t = +g("t").value, T = t + 273, F = 1.8 * t + 32, x = P.x, fr = (t + 273) / 573;
    ctl.querySelector('[data-v="t"]').textContent = t;
    x.clearRect(0, 0, 640, 300);
    [[100, "°C", fx(t, 0)], [320, "K", fx(T, 0)], [540, "°F", fx(F, 0)]].forEach(([X, e, v]) => term(x, X, fr, e, v));
    /* repere: zero absolut, gheața, apa care fierbe */
    [[0, TR("zero absolut")], [273 / 573, TR("gheața se topește")], [373 / 573, TR("apa fierbe")]].forEach(([f, s]) => { const y = 240 - f * 200; linie(x, 120, y, 520, y, C.line, 1, true); text(x, s, 210, y - 4, C.muted, "center", "600 11px Inter, sans-serif"); });
    r.c.textContent = fx(t, 0) + " °C"; r.k.textContent = fx(T, 0) + " K"; r.f.textContent = fx(F, 0) + " °F";
  });
};

/* ---------- 1.6 Viteza termică ---------- */
S.vitezeT = (el) => {
  const C = culori(), box = cutie(el, "Simulare: viteza termică a moleculelor");
  indemn(box, "Alege gazul și temperatura. Viteza termică crește cu temperatura și este mai mare pentru moleculele mai ușoare; energia cinetică medie depinde numai de temperatură.");
  const P = panza(box, 640, 270, "Moleculele unui gaz în mișcare și diagrama vitezelor termice ale mai multor gaze");
  const r = afisaj(box, [["m", "Masa molară M"], ["v", "Viteza termică √(3RT/M)"], ["e", "Ē = (3/2)kT"]]);
  const G = [["hidrogen", "H₂", 2e-3], ["heliu", "He", 4e-3], ["azot", "N₂", 28e-3], ["oxigen", "O₂", 32e-3], ["dioxid de carbon", "CO₂", 44e-3]];
  const ctl = controale(box, `<label>Gazul <select data-k="g">${G.map((q, i) => `<option value="${i}"${i === 2 ? " selected" : ""}>${q[0]} (${q[1]})</option>`).join("")}</select></label>${rng("t", "T, K", 50, 1000, 10, 300)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const M = Array.from({ length: 30 }, () => { const a = rnd1(0, PI2), f = rnd1(0.5, 1.5); return { x: rnd1(30, 270), y: rnd1(30, 240), vx: Math.cos(a) * f, vy: Math.sin(a) * f }; });
  return bucla(P.c, (dt) => {
    const [, , Mm] = G[+g("g").value], T = +g("t").value, v = Math.sqrt(3 * RG1 * T / Mm), x = P.x, vp = Math.min(600, v * 0.12);
    ctl.querySelector('[data-v="t"]').textContent = g("t").value;
    x.clearRect(0, 0, 640, 270); cutieR(x, 20, 20, 260, 230, 8, "rgba(90,168,255,.08)", C.ink);
    M.forEach((q) => { q.x += q.vx * vp * dt; q.y += q.vy * vp * dt;
      if (q.x < 26 || q.x > 274) { q.vx = -q.vx; q.x = Math.max(26, Math.min(274, q.x)); } if (q.y < 26 || q.y > 244) { q.vy = -q.vy; q.y = Math.max(26, Math.min(244, q.y)); }
      disc(x, q.x, q.y, 3 + Mm * 120, C.sky); });
    /* diagrama: viteza termică a fiecărui gaz la aceeași temperatură */
    const vmax = Math.sqrt(3 * RG1 * 1000 / 2e-3);
    text(x, TR("viteza termică la aceeași temperatură"), 460, 30, C.muted, "center", "700 12px Inter, sans-serif");
    G.forEach(([, f, mm], i) => { const vv = Math.sqrt(3 * RG1 * T / mm), w = vv / vmax * 230, y = 50 + i * 40, sel = i === +g("g").value;
      text(x, f, 340, y + 16, sel ? C.acc : C.ink, "right", "700 14px Inter, sans-serif"); cutieR(x, 350, y, Math.max(2, w), 22, 4, sel ? C.acc : C.band, null);
      text(x, fmt(vv, 0) + " m/s", 356 + w, y + 16, C.muted, "left", "600 11px Inter, sans-serif"); });
    r.m.textContent = fmt(Mm * 1000, 0) + " g/mol"; r.v.textContent = fmt(v, 0) + " m/s"; r.e.textContent = sci(1.5 * KB1 * T) + " J";
  });
};

/* ---------- 1.7 Transformările izoterma, izobara, izocora ---------- */
/* ν = 0,1 mol: la 300 K și 100 kPa gazul ocupă 2,49 L */
const NU1 = 0.1;
const stare1 = (proc, u) => {   /* u ∈ [0, 1]: parametrul care se schimbă */
  if (proc === "T") { const V = 1 + 4 * u, T = 300; return { V, T, p: NU1 * RG1 * T / (V * 1e-3) / 1000 }; }
  if (proc === "p") { const T = 150 + 450 * u, p = 100; return { T, p, V: NU1 * RG1 * T / (p * 1000) * 1000 }; }
  const T = 150 + 450 * u, V = 2.49; return { T, V, p: NU1 * RG1 * T / (V * 1e-3) / 1000 };
};
const PROC1 = { T: "izotermă (T = const)", p: "izobară (p = const)", V: "izocoră (V = const)" };
S.transformari = (el) => {
  const C = culori(), box = cutie(el, "Simulare: transformările izoterme, izobare și izocore");
  indemn(box, "Alege transformarea și schimbă parametrul de comandă. Masa gazului este constantă (0,1 mol). Urmărește pistonul, termometrul, manometrul și graficul p(V).");
  const P = panza(box, 640, 280, "Un cilindru cu gaz și piston, alături de graficul presiunii în funcție de volum");
  const r = afisaj(box, [["p", "Presiunea p"], ["v", "Volumul V"], ["t", "Temperatura T"], ["k", "pV/T"]]);
  const ctl = controale(box, `<label>Transformarea <select data-k="pr">${Object.entries(PROC1).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>${rng("u", "parametrul de comandă", 0, 100, 1, 37)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const pr = g("pr").value, u = +g("u").value / 100, s = stare1(pr, u), x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = pr === "T" ? fmt(s.V, 2) + " L" : fmt(s.T, 0) + " K";
    x.clearRect(0, 0, 640, 280);
    /* cilindrul: lungimea gazului proporțională cu volumul */
    const L = 20 + s.V * 38, X0 = 30, Y0 = 80, H = 110;
    const cul = s.T > 350 ? "rgba(255,154,77,.25)" : s.T < 250 ? "rgba(90,168,255,.25)" : "rgba(190,210,255,.14)";
    cutieR(x, X0, Y0, L, H, 4, cul, null); linie(x, X0, Y0, X0 + 230, Y0, C.ink, 3); linie(x, X0, Y0 + H, X0 + 230, Y0 + H, C.ink, 3); linie(x, X0, Y0, X0, Y0 + H, C.ink, 3);
    cutieR(x, X0 + L, Y0 + 2, 12, H - 4, 3, pr === "V" ? "#ff8f80" : "#8ea3c4", null);
    if (pr === "V") text(x, TR("pistonul este blocat"), X0 + 115, Y0 + H + 26, C.bad, "center", "700 12px Inter, sans-serif");
    ecran1(x, X0, 30, fmt(s.p, 1) + " " + TR("kPa"), 110); ecran1(x, X0 + 120, 30, fmt(s.T, 0) + " K", 90);
    text(x, TR("manometrul"), X0 + 55, 24, C.muted, "center", "600 11px Inter, sans-serif"); text(x, TR("termometrul"), X0 + 165, 24, C.muted, "center", "600 11px Inter, sans-serif");
    /* graficul p(V) */
    const gx = 330, gy = 250, gw = 280, gh = 210, Vm = 5.5, pm = 260, X = (V) => gx + V / Vm * gw, Y = (p) => gy - Math.min(1.05, p / pm) * gh;
    linie(x, gx, gy, gx + gw + 10, gy, C.ink, 1.5); linie(x, gx, gy, gx, gy - gh - 12, C.ink, 1.5);
    text(x, TR("V, L"), gx + gw + 8, gy + 18, C.ink, "right", "700 12px Inter, sans-serif"); text(x, TR("p, kPa"), gx + 6, gy - gh - 14, C.ink, "left", "700 12px Inter, sans-serif");
    x.save(); x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath();
    for (let k = 0; k <= 100; k++) { const q = stare1(pr, k / 100); k ? x.lineTo(X(q.V), Y(q.p)) : x.moveTo(X(q.V), Y(q.p)); } x.stroke(); x.restore();
    disc(x, X(s.V), Y(s.p), 6, C.acc);
    r.p.textContent = fmt(s.p, 1) + " " + TR("kPa"); r.v.textContent = fmt(s.V, 2) + " L"; r.t.textContent = fmt(s.T, 0) + " K"; r.k.textContent = fmt(s.p * s.V / s.T, 3) + " J/K";
  });
};

/* ---------- 1.8 Aceeași transformare în trei sisteme de coordonate ---------- */
S.reprezentari = (el) => {
  const C = culori(), box = cutie(el, "Simulare: o transformare în coordonatele p, V; V, T și p, T");
  indemn(box, "Alege transformarea și mută punctul. Același proces arată diferit în fiecare pereche de coordonate.");
  const P = panza(box, 640, 250, "Trei grafice: presiune–volum, volum–temperatură, presiune–temperatură, cu aceeași stare a gazului");
  const ctl = controale(box, `<label>Transformarea <select data-k="pr">${Object.entries(PROC1).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>${rng("u", "starea", 0, 100, 1, 30)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const ax = { p: [0, 260], V: [0, 5.5], T: [0, 650] }, et = { p: "p", V: "V", T: "T" };
  const panou = (x, X0, a, b, pr, s) => {
    const gw = 170, gh = 180, gy = 220, PX = (v) => X0 + v / ax[a][1] * gw, PY = (v) => gy - Math.min(1.05, v / ax[b][1]) * gh;
    linie(x, X0, gy, X0 + gw + 10, gy, C.ink, 1.5); linie(x, X0, gy, X0, gy - gh - 10, C.ink, 1.5);
    text(x, et[a], X0 + gw + 8, gy + 18, C.ink, "right", "italic 700 15px 'Times New Roman', serif"); text(x, et[b], X0 + 8, gy - gh - 10, C.ink, "left", "italic 700 15px 'Times New Roman', serif");
    x.save(); x.strokeStyle = C.line; x.lineWidth = 2.5; x.beginPath();
    for (let k = 0; k <= 100; k++) { const q = stare1(pr, k / 100); k ? x.lineTo(PX(q[a]), PY(q[b])) : x.moveTo(PX(q[a]), PY(q[b])); } x.stroke(); x.restore();
    disc(x, PX(s[a]), PY(s[b]), 6, C.acc);
  };
  return bucla(P.c, () => {
    const pr = g("pr").value, s = stare1(pr, +g("u").value / 100), x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = `p = ${fmt(s.p, 0)} kPa, V = ${fmt(s.V, 2)} L, T = ${fmt(s.T, 0)} K`;
    x.clearRect(0, 0, 640, 250);
    panou(x, 20, "V", "p", pr, s); panou(x, 230, "T", "V", pr, s); panou(x, 440, "T", "p", pr, s);
  });
};

/* ---------- Lucrarea de laborator 1: transformarea izotermă ---------- */
S.labIzoterm = (el, extra) => {
  const id = "labIzoterm", st = LABST(id), C = culori(), RG = RHOW * GT;
  if (!st.l) { st.l = Math.round(rnd1(600, 700)) / 1000; st.p0 = Math.round(rnd1(99.0, 102.5) * 10) / 10; }
  st.rows = st.rows || []; st.v = st.v || {};
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Măsoară lungimea <i>l</i> a tubului și citește presiunea atmosferică <i>p</i>₀ la barometru.",
    "Coboară tubul, cu deschizătura în jos, la cel puțin cinci adâncimi <i>H</i> diferite. De fiecare dată notează <i>H</i> și înălțimea <i>h</i> a apei intrate în tub.",
    "Calculează pentru fiecare măsurare presiunea <i>p</i> = <i>p</i>₀ + ρ<i>g</i>(<i>H</i> − <i>h</i>) și produsul <i>p</i>(<i>l</i> − <i>h</i>).",
    "Compară media produselor <i>p</i>(<i>l</i> − <i>h</i>) cu <i>p</i>₀<i>l</i>, calculează abaterea relativă și scrie concluzia."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 300, "Un vas înalt cu apă în care este coborât un tub de sticlă cu deschizătura în jos");
  const ctl = controale(box, `${rng("H", "adâncimea H, cm", 0, 50, 1, 0)}<button class="btn warm" data-k="a">Notează H și h</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona); const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  /* p₀l = (p₀ + ρg(H − h))(l − h)  →  ρg·h² − (ρgH + ρgl + p₀)h + ρgHl = 0 */
  const hReal = (H) => { const p0 = st.p0 * 1000, l = st.l, b = RG * H + RG * l + p0; return (b - Math.sqrt(b * b - 4 * RG * RG * H * l)) / (2 * RG); };
  const pres = (H, h) => st.p0 + RG * (H - h) / 1000;   /* kPa */
  g("a").onclick = () => {
    const H = +g("H").value / 100;
    if (H < 0.05) { info.innerHTML = `<span class="small">${TR("Coboară tubul mai adânc: la adâncimi mici apa abia intră în tub.")}</span>`; return; }
    if (st.rows.some((rw) => Math.abs(rw[0] - H) < 0.005)) { info.innerHTML = `<span class="small">${TR("Ai notat deja această adâncime. Alege alta.")}</span>`; return; }
    if (st.rows.length >= 8) { info.innerHTML = `<span class="small">${TR("Ai destule măsurări în tabel.")}</span>`; return; }
    st.rows.push([H, Math.round(hReal(H) * 1000) / 1000]); st.rows.sort((a, b) => a[0] - b[0]); FIZ8.salveaza(); info.innerHTML = ""; tabel();
  };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"}" inputmode="decimal" aria-label="${k}" style="width:84px">`; };
  function tabel() {
    const n = st.rows.length, A = st.p0 * st.l, prod = st.rows.map(([H, h]) => pres(H, h) * (st.l - h)), med = n ? prod.reduce((s, v) => s + v, 0) / n : 0, eps = n ? Math.abs(med - A) / A * 100 : 0;
    const plin = n >= 5, okA = plin && ok("a", A, 0.005), okM = plin && ok("m", med, 0.005), okE = plin && st.v.e != null && st.v.e !== "" && Math.abs(window.num(st.v.e) - eps) <= 0.15;
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0"><i>l</i> = ${fmt(st.l * 100, 1)} cm; <i>p</i>₀ = ${fmt(st.p0, 1)} kPa; ρ = 1000 kg/m³; <i>g</i> = 9,81 N/kg</p>
      <div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>H</i>, cm</th><th><i>h</i>, cm</th><th><i>p</i>, kPa</th><th><i>p</i>(<i>l</i> − <i>h</i>), kPa·m</th></tr></thead><tbody>`;
    st.rows.forEach(([H, hh], i) => { h += `<tr><td>${i + 1}</td><td>${fmt(H * 100, 0)}</td><td>${fx(hh * 100, 1)}</td><td>${fx(pres(H, hh), 2)}</td><td>${fx(prod[i], 2)}</td></tr>`; });
    if (!n) h += `<tr><td colspan="5" class="muted">—</td></tr>`;
    h += `</tbody></table></div>`;
    if (plin) h += `<div class="acts"><label><i>p</i>₀<i>l</i>, kPa·m ${camp("a", A, 0.005)}</label><label>${TR("media")} <i>p</i>(<i>l</i> − <i>h</i>), kPa·m ${camp("m", med, 0.005)}</label><label>ε, % ${camp("e", eps, 10)}</label></div>`;
    h += `<div class="acts">${n ? `<button class="btn" data-k="vf">${TR("Verifică")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button>${n ? `<button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}</div>
      <p class="small muted">${n < 5 ? TR("Măsurări în tabel") + ": " + n + " " + TR("din") + " 5." : !(okA && okM && okE) ? TR("Calculează p₀l, media produselor p(l − h) și abaterea relativă ε = |media − p₀l| : p₀l · 100%.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (n) { st.v.a = fx(A, 3); st.v.m = fx(med, 3); st.v.e = fx(eps, 2); } tabel(); };
    if (plin && okA && okM && okE) incheiere(zona2, st, `<p><i>p</i>₀<i>l</i> = <b>${fx(A, 3)}&nbsp;kPa·m</b>; ${TR("media")} <i>p</i>(<i>l</i> − <i>h</i>) = <b>${fx(med, 3)}&nbsp;kPa·m</b>; ε = ${fx(eps, 2)}&nbsp;%</p>`, extra);
    else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, () => {
    const H = +g("H").value / 100, hh = H > 0 ? hReal(H) : 0, x = P.x, K = 2.2;   /* 2,2 px = 1 cm */
    ctl.querySelector('[data-v="H"]').textContent = g("H").value;
    x.clearRect(0, 0, 640, 300);
    const ns = 165;   /* nivelul apei din vas */
    vas1(x, C, 200, 150, 150, 140, 125);
    /* tubul: capătul deschis la adâncimea H */
    const gura = ns + H * 100 * K, sus = gura - st.l * 100 * K, apa = gura - hh * 100 * K;
    x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(262, sus, 26, gura - sus); x.fillStyle = "rgba(90,168,255,.5)"; x.fillRect(262, apa, 26, gura - apa);
    x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(262, gura); x.lineTo(262, sus); x.lineTo(288, sus); x.lineTo(288, gura); x.stroke();
    text(x, TR("aer"), 275, (sus + apa) / 2, C.muted, "center", "700 12px Inter, sans-serif");
    /* cote */
    if (H > 0) { linie(x, 360, ns, 360, gura, C.acc, 1.5); text(x, "H", 368, (ns + gura) / 2, C.acc, "left", "italic 700 16px 'Times New Roman', serif");
      linie(x, 250, apa, 250, gura, C.sky, 1.5); text(x, "h", 242, (apa + gura) / 2 + 5, C.sky, "right", "italic 700 16px 'Times New Roman', serif"); }
    text(x, TR("barometrul"), 520, 40, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 470, 48, fmt(st.p0, 1) + " " + TR("kPa"), 104);
    text(x, TR("rigla"), 520, 120, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 470, 128, "h = " + fx(Math.round(hh * 1000) / 10, 1) + " cm", 104);
  });
};

/* ---------- Lucrarea de laborator 2 (profilul real): transformarea izobară ---------- */
S.labIzobar = (el, extra) => {
  const id = "labIzobar", st = LABST(id), C = culori(), RG = RHOW * GT;
  if (!st.l1) { st.l1 = Math.round(rnd1(220, 280)) / 1000; st.p0 = Math.round(rnd1(99.0, 102.5) * 10) / 10; st.t2 = Math.round(rnd1(20, 24)); }
  st.rows = st.rows || []; st.v = st.v || {}; st.f = st.f || 0;
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Ține tubul deschis câteva minute în apa fierbinte și citește temperatura <i>t</i>₁ a apei. Aerul din tub are lungimea <i>l</i>₁ (lungimea tubului).",
    "Astupă tubul cu dopul și mută-l în paharul cu apă la temperatura camerei <i>t</i>₂.",
    "Scoate dopul sub apă și coboară tubul până când nivelul apei din tub este egal cu cel din pahar. Măsoară lungimea <i>l</i>₂ a coloanei de aer.",
    "Calculează <i>l</i>₁/<i>l</i>₂ și <i>T</i>₁/<i>T</i>₂, compară-le și scrie concluzia."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 290, "Un tub de sticlă încălzit în apă fierbinte, apoi răcit într-un pahar cu apă la temperatura camerei");
  const ctl = controale(box, `<button class="btn" data-k="h">1. Încălzește tubul</button><button class="btn" data-k="s">2. Astupă și mută-l</button>${rng("d", "adâncimea gurii tubului, cm", 0, 30, 0.1, 0)}<button class="btn warm" data-k="a">3. Măsoară l₂</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona); const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t1 = st.t1c || 0;
  /* lungimea aerului x când gura tubului e la adâncimea d: p·x = p₀·l₂, p = p₀ + ρg(d − (l₁ − x)) */
  const lEch = () => st.l1 * (st.t2 + 273) / (t1 + 273);
  const xAer = (d) => { const p0 = st.p0 * 1000, c = p0 + RG * (d - st.l1); return (-c + Math.sqrt(c * c + 4 * RG * p0 * lEch())) / (2 * RG); };
  g("h").onclick = () => { t1 = Math.round(rnd1(55, 70)); st.t1c = t1; st.f = 1; g("d").value = 0; info.innerHTML = `<span>${TR("Aerul din tub s-a încălzit")}: <i>t</i>₁ = <b>${t1} °C</b>; <i>l</i>₁ = <b>${fmt(st.l1 * 1000, 0)} mm</b></span>`; };
  g("s").onclick = () => { if (st.f < 1) { info.innerHTML = `<span class="small">${TR("Încălzește mai întâi tubul în apa fierbinte.")}</span>`; return; } st.f = 2; info.innerHTML = `<span>${TR("Tubul astupat este în apa rece")}: <i>t</i>₂ = <b>${st.t2} °C</b>. ${TR("Scoate dopul sub apă și coboară tubul.")}</span>`; };
  g("a").onclick = () => {
    if (st.f < 2) { info.innerHTML = `<span class="small">${TR("Fă mai întâi pașii 1 și 2.")}</span>`; return; }
    const d = +g("d").value / 100, x = xAer(d), dif = d - (st.l1 - x);
    if (Math.abs(dif) > 0.0015) { info.innerHTML = `<span class="small">${TR(dif > 0 ? "Nivelul apei din tub este sub cel din pahar: ridică puțin tubul." : "Nivelul apei din tub este deasupra celui din pahar: coboară tubul.")}</span>`; return; }
    if (st.rows.length >= 3) { info.innerHTML = `<span class="small">${TR("Ai destule măsurări în tabel.")}</span>`; return; }
    st.rows.push([st.l1, Math.round(xAer(d) * 1000) / 1000, t1, st.t2]); st.f = 0; FIZ8.salveaza(); info.innerHTML = `<span>${TR("Măsurarea a fost notată. Poți repeta experiența cu altă apă fierbinte.")}</span>`; tabel();
  };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"}" inputmode="decimal" aria-label="${k}" style="width:74px">`; };
  function tabel() {
    const n = st.rows.length, R = n ? st.rows[0] : null, rl = R ? R[0] / R[1] : 0, rT = R ? (R[2] + 273) / (R[3] + 273) : 0, eps = R ? Math.abs(rl - rT) / rT * 100 : 0;
    const okL = n && ok("l", rl, 0.004), okT = n && ok("t", rT, 0.004), okE = n && st.v.e != null && st.v.e !== "" && Math.abs(window.num(st.v.e) - eps) <= 0.3;
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>l</i>₁, mm</th><th><i>l</i>₂, mm</th><th><i>t</i>₁, °C</th><th><i>t</i>₂, °C</th><th><i>T</i>₁, K</th><th><i>T</i>₂, K</th></tr></thead><tbody>`;
    st.rows.forEach((rw, i) => { h += `<tr><td>${i + 1}</td><td>${fmt(rw[0] * 1000, 0)}</td><td>${fmt(rw[1] * 1000, 0)}</td><td>${rw[2]}</td><td>${rw[3]}</td><td>${rw[2] + 273}</td><td>${rw[3] + 273}</td></tr>`; });
    if (!n) h += `<tr><td colspan="7" class="muted">—</td></tr>`;
    h += `</tbody></table></div>`;
    if (n) h += `<p style="margin:12px 0 6px"><b>${TR("Pentru măsurarea 1")}:</b></p><div class="acts"><label><i>l</i>₁/<i>l</i>₂ ${camp("l", rl, 0.004)}</label><label><i>T</i>₁/<i>T</i>₂ ${camp("t", rT, 0.004)}</label><label>ε, % ${camp("e", eps, 10)}</label></div>`;
    h += `<div class="acts">${n ? `<button class="btn" data-k="vf">${TR("Verifică")}</button><button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button></div>
      <p class="small muted">${!n ? TR("Fă experiența: încălzește tubul, mută-l în apa rece și egalează nivelurile.") : !(okL && okT && okE) ? TR("Calculează rapoartele cu trei zecimale și abaterea relativă ε = |l₁/l₂ − T₁/T₂| : (T₁/T₂) · 100%.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (n) { st.v.l = fx(rl, 3); st.v.t = fx(rT, 3); st.v.e = fx(eps, 2); } tabel(); };
    if (n && okL && okT && okE) incheiere(zona2, st, `<p><i>l</i>₁/<i>l</i>₂ = <b>${fx(rl, 3)}</b>; <i>T</i>₁/<i>T</i>₂ = <b>${fx(rT, 3)}</b>; ε = ${fx(eps, 2)}&nbsp;%</p>`, extra);
    else zona2.innerHTML = "";
  }
  tabel();
  return bucla(P.c, () => {
    const x = P.x, d = +g("d").value / 100, K = 4;   /* 4 px = 1 cm */
    ctl.querySelector('[data-v="d"]').textContent = fmt(+g("d").value, 1);
    x.clearRect(0, 0, 640, 290);
    /* vasul cu apă fierbinte și paharul cu apă rece */
    vas1(x, C, 40, 60, 150, 220, 200, "rgba(255,120,80,.25)"); text(x, st.f >= 1 || t1 ? (t1 || "?") + " °C" : "", 115, 52, C.acc, "center", "700 13px Inter, sans-serif");
    vas1(x, C, 300, 120, 200, 160, 110); text(x, st.t2 + " °C", 400, 112, C.sky, "center", "700 13px Inter, sans-serif");
    const ns = 170, L = st.l1 * 100 * K;
    if (st.f === 2) {
      const xa = xAer(d), gura = ns + d * 100 * K, sus = gura - L, apa = sus + xa * 100 * K;
      x.fillStyle = "rgba(90,168,255,.55)"; x.fillRect(388, apa, 24, gura - apa);
      x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(388, gura); x.lineTo(388, sus); x.lineTo(412, sus); x.lineTo(412, gura); x.stroke();
      linie(x, 370, ns, 430, ns, C.sky, 1, true); linie(x, 430, sus, 430, apa, C.acc, 1.5); text(x, "l₂", 438, (sus + apa) / 2 + 5, C.acc, "left", "italic 700 16px 'Times New Roman', serif");
      const ega = Math.abs(d - (st.l1 - xa)) <= 0.0015; text(x, TR(ega ? "nivelurile sunt egale" : "nivelurile diferă"), 560, 270, ega ? C.ok : C.muted, "center", "700 12px Inter, sans-serif");
    } else {
      const sus = 70, gura = sus + L;
      x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(103, sus, 24, L);
      x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(103, gura); x.lineTo(103, sus); x.lineTo(127, sus); x.lineTo(127, gura); x.stroke();
      linie(x, 20, sus, 20, gura, C.acc, 1.5); text(x, "l₁", 26, (sus + gura) / 2, C.acc, "left", "italic 700 16px 'Times New Roman', serif");
    }
  });
};

/* ---------- Lucrarea de laborator 3 (profilul real): transformarea izocoră ---------- */
S.labIzocor = (el, extra) => {
  const id = "labIzocor", st = LABST(id), C = culori(), RG = RHOW * GT;
  if (!st.l) { st.l = Math.round(rnd1(400, 450)) / 1000; st.p0 = Math.round(rnd1(99.0, 102.5) * 10) / 10; st.t1 = Math.round(rnd1(20, 22)); }
  st.rows = st.rows || []; st.v = st.v || {}; st.f = st.f || 0;
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Citește temperatura camerei <i>t</i>₁ și presiunea atmosferică <i>p</i>₀. Aerul din tub are inițial temperatura camerei.",
    "Introdu tubul adânc, cu deschizătura în jos, în vasul cu apă caldă și așteaptă 3–5 minute: aerul ajunge la temperatura <i>t</i>₂ a apei.",
    "Ridică încet tubul până când în el rămâne numai aer (apa ajunge exact la gura tubului). Măsoară adâncimea <i>h</i> a gurii tubului. Dacă ridici prea mult, aerul iese în bule și trebuie să reiei.",
    "Calculează <i>p</i>₂ = <i>p</i>₀ + ρ<i>gh</i>, rapoartele <i>p</i>₁/<i>p</i>₂ și <i>T</i>₁/<i>T</i>₂ și scrie concluzia."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 300, "Un vas înalt cu apă caldă în care un tub de sticlă cu aer este ridicat treptat");
  const ctl = controale(box, `<button class="btn" data-k="i">Introdu tubul în apa caldă</button><button class="btn" data-k="w">Așteaptă 3 minute</button>${rng("d", "adâncimea gurii tubului, cm", 5, 50, 0.1, 50)}<button class="btn warm" data-k="a">Măsoară h</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona); const zona2 = document.createElement("div"); el.appendChild(zona2);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t2 = st.t2c || 0, Tc = st.t1 + 273, m = 1;   /* m: fracțiunea de aer rămasă (bulele scad masa) */
  /* aerul ocupă lungimea x: p·x = p₀·l·(T/T₁)·m,  p = p₀ + ρg(d − (l − x)) */
  const xAer = (d) => { const p0 = st.p0 * 1000, c = p0 + RG * (d - st.l), k = p0 * st.l * Tc / (st.t1 + 273) * m; return (-c + Math.sqrt(c * c + 4 * RG * k)) / (2 * RG); };
  g("i").onclick = () => { t2 = st.t1 + Math.round(rnd1(6, 10)); st.t2c = t2; st.f = 1; m = 1; Tc = st.t1 + 273; g("d").value = 50; info.innerHTML = `<span>${TR("Tubul este în apa caldă")}: <i>t</i>₂ = <b>${t2} °C</b>. ${TR("Așteaptă ca aerul să se încălzească.")}</span>`; };
  g("w").onclick = () => { if (st.f < 1) { info.innerHTML = `<span class="small">${TR("Introdu mai întâi tubul în apa caldă.")}</span>`; return; } st.f = 2; info.innerHTML = `<span>${TR("Aerul din tub are acum temperatura apei. Ridică încet tubul.")}</span>`; };
  g("a").onclick = () => {
    if (st.f < 2) { info.innerHTML = `<span class="small">${TR("Fă mai întâi pașii 1 și 2.")}</span>`; return; }
    if (m < 0.999) { info.innerHTML = `<span class="small">${TR("O parte din aer a ieșit în bule: masa nu mai este aceeași. Reia experiența.")}</span>`; return; }
    const d = +g("d").value / 100, x = xAer(d);
    if (st.l - x > 0.0003) { info.innerHTML = `<span class="small">${TR("În tub mai este apă: ridică puțin tubul.")}</span>`; return; }
    if (st.rows.length >= 3) { info.innerHTML = `<span class="small">${TR("Ai destule măsurări în tabel.")}</span>`; return; }
    st.rows.push([Math.round(d * 1000) / 1000, st.t1, t2]); st.f = 0; FIZ8.salveaza(); info.innerHTML = `<span>${TR("Măsurarea a fost notată. Poți repeta experiența cu apă de altă temperatură.")}</span>`; tabel();
  };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"}" inputmode="decimal" aria-label="${k}" style="width:74px">`; };
  function tabel() {
    const n = st.rows.length, R = n ? st.rows[0] : null, p2 = R ? st.p0 + RG * R[0] / 1000 : 0, rp = R ? st.p0 / p2 : 0, rT = R ? (R[1] + 273) / (R[2] + 273) : 0, eps = R ? Math.abs(rp - rT) / rT * 100 : 0;
    const okP = n && ok("p", p2, 0.002), okR = n && ok("r", rp, 0.002), okT = n && ok("t", rT, 0.002), okE = n && st.v.e != null && st.v.e !== "" && Math.abs(window.num(st.v.e) - eps) <= 0.2;
    let h = `<div class="sim"><h4 style="margin:0">${TR("Tabelul de măsurări")}</h4><p class="small" style="margin:6px 0"><i>p</i>₀ = <i>p</i>₁ = ${fmt(st.p0, 1)} kPa; ρ = 1000 kg/m³; <i>g</i> = 9,81 N/kg</p><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>h</i>, cm</th><th><i>t</i>₁, °C</th><th><i>t</i>₂, °C</th><th><i>T</i>₁, K</th><th><i>T</i>₂, K</th></tr></thead><tbody>`;
    st.rows.forEach((rw, i) => { h += `<tr><td>${i + 1}</td><td>${fx(rw[0] * 100, 1)}</td><td>${rw[1]}</td><td>${rw[2]}</td><td>${rw[1] + 273}</td><td>${rw[2] + 273}</td></tr>`; });
    if (!n) h += `<tr><td colspan="6" class="muted">—</td></tr>`;
    h += `</tbody></table></div>`;
    if (n) h += `<p style="margin:12px 0 6px"><b>${TR("Pentru măsurarea 1")}:</b></p><div class="acts"><label><i>p</i>₂, kPa ${camp("p", p2, 0.002)}</label><label><i>p</i>₁/<i>p</i>₂ ${camp("r", rp, 0.002)}</label><label><i>T</i>₁/<i>T</i>₂ ${camp("t", rT, 0.002)}</label><label>ε, % ${camp("e", eps, 10)}</label></div>`;
    h += `<div class="acts">${n ? `<button class="btn" data-k="vf">${TR("Verifică")}</button><button class="btn alt" data-k="g">${TR("Golește tabelul")}</button>` : ""}<button class="btn alt prof-only" data-k="pf">${TR("Completează (profesor)")}</button></div>
      <p class="small muted">${!n ? TR("Fă experiența: introdu tubul în apa caldă, așteaptă, apoi ridică-l până rămâne în el numai aer.") : !(okP && okR && okT && okE) ? TR("Calculează p₂, rapoartele cu trei zecimale și abaterea relativă ε = |p₁/p₂ − T₁/T₂| : (T₁/T₂) · 100%.") : TR("Rezultatele sunt corecte. Scrie concluzia.")}</p></div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => (i.oninput = () => { st.v[i.dataset.v] = i.value; }));
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("vf")) b("vf").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { if (n) { st.v.p = fx(p2, 2); st.v.r = fx(rp, 3); st.v.t = fx(rT, 3); st.v.e = fx(eps, 2); } tabel(); };
    if (n && okP && okR && okT && okE) incheiere(zona2, st, `<p><i>p</i>₁/<i>p</i>₂ = <b>${fx(rp, 3)}</b>; <i>T</i>₁/<i>T</i>₂ = <b>${fx(rT, 3)}</b>; ε = ${fx(eps, 2)}&nbsp;%</p>`, extra);
    else zona2.innerHTML = "";
  }
  tabel();
  let bule = [];
  return bucla(P.c, (dt) => {
    const x = P.x, d = +g("d").value / 100, K = 4.4;   /* 4,4 px = 1 cm */
    ctl.querySelector('[data-v="d"]').textContent = fmt(+g("d").value, 1);
    /* aerul se încălzește treptat după pasul 2 */
    if (st.f === 2) Tc += (t2 + 273 - Tc) * Math.min(1, dt * 1.5);
    x.clearRect(0, 0, 640, 300);
    vas1(x, C, 200, 34, 160, 260, 250, st.f ? "rgba(255,150,90,.22)" : "rgba(90,168,255,.22)");
    text(x, st.f ? (t2 + " °C") : "", 280, 26, C.acc, "center", "700 13px Inter, sans-serif");
    const ns = 44;
    if (st.f) {
      let xa = xAer(d);
      if (xa > st.l + 0.0001) { m *= (st.l / xa); xa = st.l; if (bule.length < 30) bule.push({ x: 280 + rnd1(-8, 8), y: ns + d * 100 * K }); }
      const gura = ns + d * 100 * K, sus = gura - st.l * 100 * K, apa = sus + xa * 100 * K;
      x.fillStyle = "rgba(90,168,255,.55)"; x.fillRect(268, apa, 24, Math.max(0, gura - apa));
      x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(268, gura); x.lineTo(268, sus); x.lineTo(292, sus); x.lineTo(292, gura); x.stroke();
      linie(x, 380, ns, 380, gura, C.acc, 1.5); text(x, "h", 388, (ns + gura) / 2, C.acc, "left", "italic 700 16px 'Times New Roman', serif");
      if (m < 0.999) text(x, TR("aerul iese în bule!"), 540, 280, C.bad, "center", "700 12px Inter, sans-serif");
    }
    bule = bule.filter((b) => b.y > ns); bule.forEach((b) => { b.y -= 60 * dt; disc(x, b.x, b.y, 3, "rgba(255,255,255,.7)"); });
    text(x, TR("barometrul"), 520, 40, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 470, 48, fmt(st.p0, 1) + " " + TR("kPa"), 104);
    text(x, TR("temperatura camerei"), 520, 110, C.muted, "center", "600 11px Inter, sans-serif"); ecran1(x, 470, 118, st.t1 + " °C", 104);
  });
};

window.SIMS = S;
}
