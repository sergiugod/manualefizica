/* Simulări interactive pentru manualul clasei a XII-a (capitolul 1 „Electromagnetismul”) și simulări comune moștenite.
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

/* ---------- 2.4 Legea lui Coulomb ---------- */
S.coulomb = (el) => {
  const C = culori(), box = cutie(el, "Simulare: interacțiunea a două sarcini electrice");
  indemn(box, "Schimbă sarcinile și mediul, apoi trage sarcina din dreapta ca să modifici distanța.");
  const P = panza(box, 640, 230, "Două sarcini electrice punctiforme care se atrag sau se resping");
  const r = afisaj(box, [["r", "Distanța r"], ["e", "Mediul (εr)"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("q1", "q₁, μC", -5, 5, 1, 3)}${rng("q2", "q₂, μC", -5, 5, 1, -2)}
    <label>Mediul <select data-k="e"><option value="1">vid sau aer</option><option value="2.1">petrol</option><option value="81">apă</option></select></label>`);
  const Q1 = ctl.querySelector('[data-k="q1"]'), Q2 = ctl.querySelector('[data-k="q2"]'), SE = ctl.querySelector('[data-k="e"]');
  const X1 = 140, Y = 105, PXM = 500;     // 500 px = 1 m
  let x2 = 290;
  tragere(P, { start: (a, b) => Math.abs(a - x2) < 35 && Math.abs(b - Y) < 40, muta: (a) => { x2 = Math.max(X1 + 50, Math.min(610, a)); }, lasa: () => {} });
  return bucla(P.c, () => {
    const q1 = +Q1.value, q2 = +Q2.value, er = +SE.value, rr = (x2 - X1) / PXM, F = KC * Math.abs(q1 * q2) * 1e-12 / (er * rr * rr);
    ctl.querySelector('[data-v="q1"]').textContent = (q1 > 0 ? "+" : "") + q1; ctl.querySelector('[data-v="q2"]').textContent = (q2 > 0 ? "+" : "") + q2;
    const x = P.x; x.clearRect(0, 0, 640, 230);
    if (er > 1) { x.fillStyle = er > 10 ? "rgba(90,168,255,.18)" : "rgba(255,209,102,.12)"; x.fillRect(0, 0, 640, 230); text(x, er > 10 ? "apă" : "petrol", 620, 24, C.muted, "right", "600 13px Inter, sans-serif"); }
    linie(x, X1, Y + 60, x2, Y + 60, C.line, 1.5, true); linie(x, X1, Y + 52, X1, Y + 68, C.line, 1.5); linie(x, x2, Y + 52, x2, Y + 68, C.line, 1.5);
    text(x, "r = " + fx(rr, 2) + " m", (X1 + x2) / 2, Y + 86, C.ink, "center");
    const atr = q1 * q2 < 0, L = Math.max(5, Math.min(110, atr ? (x2 - X1) / 2 - 26 : 110, 60 * F / 0.4));
    if (q1 * q2 !== 0) {
      const s = atr ? 1 : -1;
      sageata(x, X1, Y, X1 + s * L, Y, C.acc, 4); sageata(x, x2, Y, x2 - s * L, Y, C.acc, 4);
    }
    sarcina(x, X1, Y, q1, 18); sarcina(x, x2, Y, q2, 18);
    if (q1 === 0) { x.strokeStyle = C.muted; x.lineWidth = 2; x.beginPath(); x.arc(X1, Y, 18, 0, PI2); x.stroke(); }
    if (q2 === 0) { x.strokeStyle = C.muted; x.lineWidth = 2; x.beginPath(); x.arc(x2, Y, 18, 0, PI2); x.stroke(); }
    text(x, "q₁", X1, Y - 30, C.muted, "center", "italic 700 15px 'Times New Roman', serif"); text(x, "q₂", x2, Y - 30, C.muted, "center", "italic 700 15px 'Times New Roman', serif");
    r.r.textContent = fx(rr, 2) + " m"; r.e.textContent = String(er); r.F.textContent = q1 * q2 === 0 ? "0 N" : sci(F) + " N";
    r.t.textContent = q1 * q2 === 0 ? "nu există" : atr ? "atracție" : "respingere";
  });
};

/* ---------- 2.5 Câmpul electrostatic: liniile de câmp ---------- */
S.campE = (el) => {
  const C = culori(), box = cutie(el, "Simulare: liniile câmpului electrostatic");
  indemn(box, "Alege sarcinile, apoi trage punctul de probă și urmărește vectorul intensității câmpului.");
  const P = panza(box, 640, 320, "Liniile de câmp ale unor sarcini electrice și un punct de probă");
  const r = afisaj(box, [["E", "Intensitatea E"], ["F", "Forța asupra sarcinii de probă q = 1 nC"]]);
  const ctl = controale(box, `<label>Sarcinile <select data-k="s"><option value="p">o sarcină pozitivă</option><option value="n">o sarcină negativă</option><option value="d">două sarcini de semne opuse</option><option value="pp">două sarcini pozitive</option><option value="pl">două plăci încărcate</option></select></label>`);
  const sel = ctl.querySelector('[data-k="s"]'), PXM = 100, Q = 1e-6;   // 100 px = 1 m; |Q| = 1 μC
  let Z = [], linii = [], probe = [470, 110];
  const config = () => {
    const s = sel.value;
    Z = s === "p" ? [[320, 160, 1]] : s === "n" ? [[320, 160, -1]] : s === "d" ? [[230, 160, 1], [410, 160, -1]] : s === "pp" ? [[230, 160, 1], [410, 160, 1]] : [];
    linii = [];
    if (s === "pl") return;
    const poz = Z.filter((z) => z[2] > 0), sursa = poz.length ? poz : Z, sens = poz.length ? 1 : -1;
    sursa.forEach(([zx, zy]) => {
      const n = Z.length === 1 ? 16 : 14;
      for (let i = 0; i < n; i++) {
        const a = i * PI2 / n + 0.12; let px = zx + 14 * Math.cos(a), py = zy + 14 * Math.sin(a); const L = [[px, py]];
        for (let k = 0; k < 500; k++) {
          const [ex, ey] = camp(px, py), m = Math.hypot(ex, ey); if (!m) break;
          px += sens * 3 * ex / m; py += sens * 3 * ey / m; L.push([px, py]);
          if (px < -10 || px > 650 || py < -10 || py > 330) break;
          if (Z.some((z) => z[2] * sens < 0 && Math.hypot(px - z[0], py - z[1]) < 13)) break;
        }
        linii.push(L);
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
  tragere(P, { start: (a, b) => Math.hypot(a - probe[0], b - probe[1]) < 28, muta: (a, b) => { probe = [Math.max(10, Math.min(630, a)), Math.max(10, Math.min(310, b))]; }, lasa: () => {} });
  return bucla(P.c, () => {
    const x = P.x; x.clearRect(0, 0, 640, 320);
    if (sel.value === "pl") {
      cutieR(x, 110, 58, 420, 12, 3, "#c7362b", null); cutieR(x, 110, 250, 420, 12, 3, "#1f5fbf", null);
      for (let i = 0; i < 14; i++) { text(x, "+", 125 + i * 30, 54, "#ff9b8f", "center", "900 14px Inter, sans-serif"); text(x, "−", 125 + i * 30, 280, "#8fc2ff", "center", "900 14px Inter, sans-serif"); }
      for (let i = 0; i < 11; i++) { const lx = 130 + i * 38; linie(x, lx, 72, lx, 248, "rgba(126,224,245,.5)", 1.5); sageata(x, lx, 150, lx, 168, C.sky, 2); }
    } else {
      linii.forEach((L) => {
        x.strokeStyle = "rgba(126,224,245,.5)"; x.lineWidth = 1.5; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
        const j = Math.min(L.length - 2, 18); if (j > 2) { const [a, b] = L[j], [c2, d2] = L[j + 1], s = Z.some((z) => z[2] > 0) ? 1 : -1; sageata(x, a, b, a + (c2 - a) * 4 * s, b + (d2 - b) * 4 * s, C.sky, 2); }
      });
      Z.forEach(([zx, zy, s]) => sarcina(x, zx, zy, s, 14));
    }
    const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey);
    if (E > 0) { const L = Math.max(10, Math.min(90, 22 * Math.log10(E / 100))); sageata(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, C.acc, 3.5); text(x, "E", probe[0] + L * ex / E + 8, probe[1] + L * ey / E - 6, C.acc, "left", "italic 700 16px 'Times New Roman', serif"); }
    disc(x, probe[0], probe[1], 6, "#ffd166");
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
  } else if (tip === "magnet") {
    for (let k = 1; k <= 3; k++) { x.strokeStyle = cy; x.globalAlpha = 0.7; x.lineWidth = 2; x.beginPath(); x.ellipse(160, 90, 50 + 30 * k, 18 + 16 * k, 0, 0, PI2); x.stroke(); }
    x.globalAlpha = 1; x.fillStyle = "#d93b3b"; x.fillRect(110, 78, 50, 24); x.fillStyle = "#2f6fd6"; x.fillRect(160, 78, 50, 24);
    text(x, "N", 135, 96, "#fff", "center", "900 15px Inter, sans-serif"); text(x, "S", 185, 96, "#fff", "center", "900 15px Inter, sans-serif");
  } else if (tip === "amper") {
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) text(x, "×", 50 + i * 37, 38 + j * 38, sl, "center", "700 15px Inter, sans-serif");
    linie(x, 40, 120, 280, 120, "#e8a25a", 7); sageata(x, 60, 140, 120, 140, alb, 2.5); sageata(x, 160, 120, 160, 50, or, 4);
    text(x, "Fm = IlB sin α", 232, 66, alb, "center", ser);
  } else if (tip === "lorentzA") {
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) text(x, "×", 50 + i * 37, 38 + j * 38, sl, "center", "700 15px Inter, sans-serif");
    sageata(x, 110, 120, 200, 120, cy, 3); sageata(x, 110, 120, 110, 50, or, 3); sarcina(x, 110, 120, 1, 12);
    text(x, "υ", 210, 126, cy, "left", ser); text(x, "FL", 124, 58, or, "left", ser);
  } else if (tip === "ciclotron") {
    x.fillStyle = "rgba(126,224,245,.12)"; x.beginPath(); x.arc(152, 90, 72, Math.PI / 2, Math.PI * 1.5); x.fill(); x.beginPath(); x.arc(168, 90, 72, -Math.PI / 2, Math.PI / 2); x.fill();
    x.strokeStyle = or; x.lineWidth = 2; x.beginPath(); let yy = 96, rr = 6; x.moveTo(160, yy);
    for (let i = 0; i < 6; i++) { if (i % 2 === 0) { x.arc(160, yy - rr, rr, Math.PI / 2, -Math.PI / 2, true); yy -= 2 * rr; } else { x.arc(160, yy + rr, rr, -Math.PI / 2, Math.PI / 2, true); yy += 2 * rr; } rr += 10; }
    x.stroke();
  } else if (tip === "materie") {
    [[60, 5], [160, 5], [260, 12]].forEach(([cx, n], k) => { x.strokeStyle = sl; x.lineWidth = 1.5; x.strokeRect(cx - 40, 50, 80, 80); for (let i = 0; i < n; i++) linie(x, cx - 40, 56 + (i + 0.5) * 68 / n, cx + 40, 56 + (i + 0.5) * 68 / n, cy, k === 2 ? 1.5 : 2); });
    text(x, "μr", 160, 160, alb, "center", ser);
  } else if (tip === "inductie") {
    for (let i = 0; i < 6; i++) { x.strokeStyle = "#e8a25a"; x.lineWidth = 3; x.beginPath(); x.ellipse(190 + i * 16, 90, 7, 40, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    x.fillStyle = "#2f6fd6"; x.fillRect(40, 78, 45, 24); x.fillStyle = "#d93b3b"; x.fillRect(85, 78, 45, 24);
    text(x, "S", 62, 96, "#fff", "center", "900 14px Inter, sans-serif"); text(x, "N", 107, 96, "#fff", "center", "900 14px Inter, sans-serif");
    sageata(x, 60, 60, 120, 60, alb, 2.5); text(x, "ℰi = −ΔΦ/Δt", 234, 162, or, "center", ser);
  } else if (tip === "autoind") {
    x.strokeStyle = "#e8a25a"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i < 5; i++) x.arc(70 + i * 20, 60, 10, Math.PI, 0); x.stroke();
    linie(x, 40, 150, 290, 150, sl, 1.5); linie(x, 40, 150, 40, 30, sl, 1.5);
    x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 50; i++) { const t = i / 50; x.lineTo(40 + t * 240, 150 - 100 * (1 - Math.exp(-4 * t))); } x.stroke();
    text(x, "L", 110, 40, alb, "center", ser);
  } else if (tip === "energieB") {
    x.strokeStyle = "#e8a25a"; x.lineWidth = 3; for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(60 + i * 14, 90, 6, 40, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    for (let k = 0; k < 4; k++) linie(x, 40, 66 + k * 16, 170, 66 + k * 16, cy, 1.5);
    text(x, "Wm = LI²/2", 240, 96, or, "center", ser);
  } else if (tip === "alternativ") {
    x.strokeStyle = cy; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 120; i++) { const xx = 30 + i * 2.2; x.lineTo(xx, 90 - 50 * Math.sin(i / 120 * 2 * PI2)); } x.stroke(); linie(x, 30, 90, 300, 90, sl, 1.5);
  } else if (tip === "unda") {
    x.strokeStyle = cy; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= 140; i++) x.lineTo(20 + i * 2, 90 - 40 * Math.sin(i / 140 * 3 * PI2)); x.stroke();
    x.strokeStyle = or; x.beginPath(); for (let i = 0; i <= 140; i++) x.lineTo(20 + i * 2, 90 + 22 * Math.sin(i / 140 * 3 * PI2)); x.stroke();
  } else if (tip === "relativ") {
    text(x, "E = mc²", 160, 100, or, "center", "italic 700 30px 'Times New Roman', serif"); linie(x, 60, 130, 260, 130, sl, 1.5);
  } else if (tip === "cuantic") {
    for (let i = 0; i < 3; i++) { x.strokeStyle = or; x.lineWidth = 2; x.beginPath(); for (let k = 0; k <= 40; k++) x.lineTo(40 + k * 2.5 + i * 12, 40 + i * 35 + 10 * Math.sin(k / 3)); x.stroke(); }
    x.fillStyle = "rgba(255,255,255,.15)"; x.fillRect(190, 40, 16, 110); disc(x, 240, 70, 5, cy); sageata(x, 214, 70, 280, 50, cy, 2); text(x, "hν", 110, 160, alb, "center", ser);
  } else if (tip === "atom") {
    for (let k = 0; k < 3; k++) { x.strokeStyle = sl; x.lineWidth = 1.5; x.beginPath(); x.ellipse(160, 90, 90, 32, k * Math.PI / 3, 0, PI2); x.stroke(); }
    disc(x, 160, 90, 10, or); disc(x, 250, 90, 5, cy); disc(x, 115, 63, 5, cy);
  } else if (tip === "nucleu") {
    [[150, 82, or], [168, 86, cy], [158, 100, or], [142, 98, cy], [172, 102, or], [160, 70, cy]].forEach(([a, b, c]) => disc(x, a, b, 11, c));
    for (let i = 0; i < 3; i++) sageata(x, 190 + i * 10, 80 + i * 10, 260 + i * 10, 50 + i * 20, alb, 2);
  } else if (tip === "stea") {
    for (let i = 0; i < 40; i++) disc(x, (i * 73) % 320, (i * 47) % 180, 1 + (i % 3) * 0.6, "rgba(232,240,255,.8)");
    const g2 = x.createRadialGradient(160, 90, 4, 160, 90, 40); g2.addColorStop(0, "rgba(255,230,150,1)"); g2.addColorStop(1, "rgba(255,180,60,0)"); x.fillStyle = g2; x.beginPath(); x.arc(160, 90, 40, 0, PI2); x.fill();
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
  const cy = "#7ee0f5";
  let t = 0;
  const desen = () => {
    x.clearRect(0, 0, 640, 480);
    // 1. liniile câmpului magnetic al barei magnetice; punctele arată sensul liniilor (de la N la S)
    const N = [240, 150], Sx = [400, 150];
    for (let k = 1; k <= 4; k++) {
      const h = 26 * k + 14, dy = 6 * k;
      for (const s of [-1, 1]) {
        const P0 = [N[0], 150 + s * dy], P1 = [N[0] - 62 * k, 150 + s * h], P2 = [Sx[0] + 62 * k, 150 + s * h], P3 = [Sx[0], 150 + s * dy];
        x.strokeStyle = "rgba(126,224,245,.45)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(...P0); x.bezierCurveTo(...P1, ...P2, ...P3); x.stroke();
        const u = (t * 0.25 + k * 0.17 + (s > 0 ? 0.5 : 0)) % 1, b = (a0, a1, a2, a3) => (1 - u) ** 3 * a0 + 3 * u * (1 - u) ** 2 * a1 + 3 * u * u * (1 - u) * a2 + u ** 3 * a3;
        disc(x, b(P0[0], P1[0], P2[0], P3[0]), b(P0[1], P1[1], P2[1], P3[1]), 3, cy);
      }
    }
    magnetBara(x, 320, 150, 160, 34, false);
    // 2. un proton se rotește într-un câmp magnetic care intră în desen
    campX(x, 150, 300, 490, 470, 34, false, ".28");
    const a = -t * 1.3, px = 320 + 70 * Math.cos(a), py = 385 + 70 * Math.sin(a);
    x.strokeStyle = "rgba(255,138,92,.55)"; x.lineWidth = 2; x.setLineDash([5, 5]); x.beginPath(); x.arc(320, 385, 70, 0, PI2); x.stroke(); x.setLineDash([]);
    sageata(x, px, py, px + 40 * Math.sin(a), py - 40 * Math.cos(a), cy, 3);
    sageata(x, px, py, px - 34 * Math.cos(a), py - 34 * Math.sin(a), "#ffd166", 3);
    sarcina(x, px, py, 1, 9);
    x.fillStyle = "rgba(255,255,255,.82)"; x.font = "600 15px Inter, sans-serif"; x.textAlign = "left";
    x.fillText(window.I18N.T("câmpul magnetului"), 380, 268); x.fillText(window.I18N.T("forța Lorentz"), 450, 330);
  };
  if (redus()) { t = 0.8; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- 4.1 Conservarea sarcinii: contactul a două sfere identice ---------- */
S.contact = (el) => {
  const C = culori(), box = cutie(el, "Simulare: două sfere metalice identice se ating");
  indemn(box, "Alege sarcinile sferelor și apasă „Pune în contact”. Urmărește suma sarcinilor înainte și după contact.");
  const P = panza(box, 640, 240, "Două sfere metalice pe suporturi izolatoare, înainte și după contact");
  const r = afisaj(box, [["s1", "Suma înainte"], ["s2", "Suma după"], ["q", "Sarcina fiecărei sfere după"], ["n", "Electroni transferați"]]);
  const ctl = controale(box, `${rng("q1", "q₁, nC", -8, 8, 1, 6)}${rng("q2", "q₂, nC", -8, 8, 1, -2)}<button class="btn" data-k="c">Pune în contact</button><button class="btn alt" data-k="r">Reia</button>`);
  const Q1 = ctl.querySelector('[data-k="q1"]'), Q2 = ctl.querySelector('[data-k="q2"]'), bC = ctl.querySelector('[data-k="c"]');
  let faza = 0, u = 0, a1 = 0, a2 = 0;          // 0: separate; 1: se apropie; 2: depărtate după contact
  const reia = () => { faza = 0; u = 0; Q1.disabled = Q2.disabled = false; bC.disabled = false; };
  bC.onclick = () => { if (faza) return; a1 = +Q1.value; a2 = +Q2.value; faza = 1; u = 0; Q1.disabled = Q2.disabled = true; bC.disabled = true; };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const semne = (x, cx, cy, q) => {
    const n = Math.min(10, Math.round(Math.abs(q)));
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * PI2 / Math.max(n, 1); text(x, q > 0 ? "+" : "−", cx + 26 * Math.cos(a), cy + 26 * Math.sin(a) + 5, q > 0 ? "#c7362b" : "#1f5fbf", "center", "900 15px Inter, sans-serif"); }
  };
  return bucla(P.c, (dt) => {
    const q1 = faza ? a1 : +Q1.value, q2 = faza ? a2 : +Q2.value, qf = (q1 + q2) / 2;
    ctl.querySelector('[data-v="q1"]').textContent = (q1 > 0 ? "+" : "") + q1; ctl.querySelector('[data-v="q2"]').textContent = (q2 > 0 ? "+" : "") + q2;
    if (faza === 1) { u += dt / 1.2; if (u >= 2) { u = 2; faza = 2; } }
    const ap = faza === 1 ? (u < 1 ? u : 2 - u) : 0, dupa = faza === 2 || (faza === 1 && u >= 1);
    const X1 = 200, X2 = 440 - 160 * ap, Y = 110, x = P.x;
    x.clearRect(0, 0, 640, 240);
    [X1, X2].forEach((cx) => { x.fillStyle = "#55607a"; x.fillRect(cx - 4, Y + 40, 8, 70); x.fillRect(cx - 34, Y + 108, 68, 8); });
    sfera(x, X1, Y, 40, "#e8f0ff", "#7b8aa8"); sfera(x, X2, Y, 40, "#e8f0ff", "#7b8aa8");
    semne(x, X1, Y, dupa ? qf : q1); semne(x, X2, Y, dupa ? qf : q2);
    text(x, "1", X1, Y - 52, C.muted, "center", "700 15px Inter, sans-serif"); text(x, "2", X2, Y - 52, C.muted, "center", "700 15px Inter, sans-serif");
    const tr = q1 - qf;                         // > 0: sfera 1 primește electroni de la sfera 2
    if (faza === 1 && u > 0.85 && u < 1.15 && tr !== 0) {
      const dir = tr > 0 ? -1 : 1;              // electronii merg spre sfera care pierde sarcină pozitivă
      for (let i = 0; i < 3; i++) { const px = (X1 + X2) / 2 + dir * ((performance.now() / 8 + i * 12) % 36 - 18); disc(x, px, Y, 3.5, "#5aa8ff"); }
    }
    text(x, TR("suport izolator"), 320, 232, C.muted, "center", "600 13px Inter, sans-serif");
    const fq = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), 1) + " nC";
    r.s1.textContent = fq(q1 + q2); r.s2.textContent = dupa ? fq(2 * qf) : "—"; r.q.textContent = dupa ? fq(qf) : "—";
    r.n.textContent = dupa ? (tr === 0 ? "0" : sci(Math.abs(tr) * 1e-9 / QE) + " (" + TR(tr > 0 ? "de pe sfera 2 pe sfera 1" : "de pe sfera 1 pe sfera 2") + ")") : "—";
  });
};

/* ---------- 4.3 Lucrul câmpului omogen și potențialul ---------- */
S.potential = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lucrul câmpului electrostatic omogen");
  indemn(box, "Trage punctele A și B. Lucrul câmpului depinde doar de potențialele punctelor A și B, nu și de drumul ales.");
  const P = panza(box, 640, 300, "Câmp electric omogen între două plăci; sarcina de probă se deplasează din A în B");
  const r = afisaj(box, [["pa", "Potențialul în A"], ["pb", "Potențialul în B"], ["u", "Tensiunea U = φA − φB"], ["l", "Lucrul L = q₀U"]]);
  const ctl = controale(box, `${rng("U", "Tensiunea dintre plăci, V", 50, 500, 50, 300)}${rng("q", "q₀, nC", -5, 5, 1, 2)}<label>Drumul <select data-k="d"><option value="0">drept</option><option value="1">frânt</option><option value="2">curb</option></select></label>`);
  const SU = ctl.querySelector('[data-k="U"]'), SQ = ctl.querySelector('[data-k="q"]'), SD = ctl.querySelector('[data-k="d"]');
  const XL = 90, XR = 550, YT = 30, YB = 270, D = 0.1, PXM = (XR - XL) / D;   // 10 cm între plăci
  let A = [170, 210], B = [440, 90], ag = null;
  tragere(P, { start: (a, b) => { ag = Math.hypot(a - A[0], b - A[1]) < 22 ? A : Math.hypot(a - B[0], b - B[1]) < 22 ? B : null; return !!ag; },
    muta: (a, b) => { if (!ag) return; ag[0] = Math.max(XL + 12, Math.min(XR - 12, a)); ag[1] = Math.max(YT + 12, Math.min(YB - 12, b)); }, lasa: () => { ag = null; } });
  return bucla(P.c, () => {
    const U = +SU.value, q0 = +SQ.value, E = U / D, phi = (px) => E * (XR - px) / PXM;   // placa − are potențialul 0
    ctl.querySelector('[data-v="U"]').textContent = U; ctl.querySelector('[data-v="q"]').textContent = (q0 > 0 ? "+" : "") + q0;
    const x = P.x; x.clearRect(0, 0, 640, 300);
    placi(x, XL, YT, XR, YB, true, 9);
    for (let i = 1; i < 10; i++) { const xx = XL + i * (XR - XL) / 10; linie(x, xx, YT + 4, xx, YB - 4, "rgba(255,209,102,.28)", 1, true); text(x, Math.round(phi(xx)) + " V", xx, YB + 22, "rgba(255,209,102,.8)", "center", "600 11px Inter, sans-serif"); }
    for (let j = 0; j < 5; j++) sageata(x, XL + 14, YT + 24 + j * 48, XL + 50, YT + 24 + j * 48, C.sky, 2.5);
    text(x, "E", XL + 60, YT + 22, C.sky, "left", "italic 700 18px 'Times New Roman', serif");
    // drumul de la A la B
    x.save(); x.strokeStyle = C.ok; x.lineWidth = 2.5; x.setLineDash([7, 5]); x.beginPath(); x.moveTo(A[0], A[1]);
    const d = +SD.value;
    if (d === 0) x.lineTo(B[0], B[1]);
    else if (d === 1) { x.lineTo(A[0], B[1]); x.lineTo(B[0], B[1]); }
    else x.bezierCurveTo(A[0] + 160, A[1] + 60, B[0] - 200, B[1] - 80, B[0], B[1]);
    x.stroke(); x.restore();
    const L = q0 * 1e-9 * (phi(A[0]) - phi(B[0]));
    // forța asupra sarcinii din A: F = q0E, spre placa − dacă q0 > 0
    if (q0 !== 0) sageata(x, A[0], A[1], A[0] + Math.sign(q0) * (18 + 8 * Math.abs(q0)) * Math.min(1.4, U / 300), A[1], C.acc, 3.5);
    if (q0 !== 0) sarcina(x, A[0], A[1], q0, 12); else { disc(x, A[0], A[1], 10, C.muted); }
    disc(x, B[0], B[1], 6, C.ink);
    text(x, "A", A[0] - 18, A[1] - 14, C.ink, "center", "700 15px Inter, sans-serif"); text(x, "B", B[0] + 14, B[1] - 12, C.ink, "center", "700 15px Inter, sans-serif");
    text(x, "φ = " + Math.round(phi(XL)) + " V", XL - 6, YT - 10, "#ff9b8f", "left", "700 12px Inter, sans-serif"); text(x, "φ = 0", XR + 6, YT - 10, "#8fc2ff", "right", "700 12px Inter, sans-serif");
    r.pa.textContent = fmt(phi(A[0]), 1) + " V"; r.pb.textContent = fmt(phi(B[0]), 1) + " V"; r.u.textContent = fmt(phi(A[0]) - phi(B[0]), 1) + " V";
    r.l.textContent = L === 0 ? "0 J" : sci(L) + " J";
  });
};

/* ---------- 4.4* Conductorul în câmp electrostatic ---------- */
S.conductor = (el) => {
  const C = culori(), box = cutie(el, "Simulare: conductorul în câmpul electrostatic");
  indemn(box, "Pornește câmpul exterior: electronii liberi se deplasează, apar sarcini induse, iar în interiorul conductorului câmpul dispare. În modul „sferă încărcată” urmărește graficele E(r) și φ(r).");
  const P = panza(box, 640, 300, "O sferă metalică în câmp electric exterior și graficele intensității și potențialului");
  const r = afisaj(box, [["ei", "E în interiorul conductorului"], ["es", "E la suprafață"], ["ph", "Potențialul conductorului"]]);
  const ctl = controale(box, `<label>Situația <select data-k="m"><option value="0">sferă neîncărcată în câmp exterior</option><option value="1">sferă încărcată (grafice)</option></select></label>${rng("e", "E₀ (câmpul exterior), kV/m", 0, 10, 1, 6)}${rng("q", "q, nC", 1, 20, 1, 10)}`);
  const SM = ctl.querySelector('[data-k="m"]'), SE = ctl.querySelector('[data-k="e"]'), SQ = ctl.querySelector('[data-k="q"]');
  const CX = 320, CY = 150, RR = 62;
  // câmpul în jurul sferei conductoare (secțiune): câmpul exterior plus câmpul sarcinilor induse
  const camp = (px, py) => {
    const dx = (px - CX) / RR, dy = (py - CY) / RR, r2 = dx * dx + dy * dy;
    if (r2 < 1) return [0, 0];
    const r5 = Math.pow(r2, 2.5);
    return [1 + (3 * dx * dx - r2) / r5, (3 * dx * dy) / r5];
  };
  let linii = null;
  const calc = () => {
    linii = [];
    for (let j = -6; j <= 6; j++) {
      let px = 2, py = CY + j * 23 + 0.5; const L = [[px, py]]; let atinge = false;
      for (let k = 0; k < 900; k++) {
        const [ex, ey] = camp(px, py), m = Math.hypot(ex, ey); if (!m) { atinge = true; break; }
        px += 2 * ex / m; py += 2 * ey / m;
        if (Math.hypot(px - CX, py - CY) <= RR) { atinge = true; break; }
        L.push([px, py]); if (px > CX) break;            // a doua jumătate se obține prin simetrie
      }
      linii.push({ L, atinge });
    }
  };
  calc();
  let u = 0;
  return bucla(P.c, (dt) => {
    const mod = +SM.value, E0 = +SE.value * 1000, q = +SQ.value * 1e-9, x = P.x;
    ctl.querySelector('[data-v="e"]').textContent = SE.value; ctl.querySelector('[data-v="q"]').textContent = SQ.value;
    SE.closest("label").style.display = mod ? "none" : ""; SQ.closest("label").style.display = mod ? "" : "none";
    x.clearRect(0, 0, 640, 300);
    if (mod === 0) {
      u = Math.max(0, Math.min(1, u + (E0 > 0 ? dt : -dt) * 1.5));
      const vis = E0 > 0 ? 0.25 + 0.5 * E0 / 10000 : 0;
      if (E0 > 0) linii.forEach(({ L }) => {
        x.strokeStyle = `rgba(126,224,245,${vis.toFixed(2)})`; x.lineWidth = 1.6;
        x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
        x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(2 * CX - a, b) : x.moveTo(2 * CX - a, b))); x.stroke();
        const m = Math.min(L.length - 2, 30); if (m > 1) { sageata(x, L[m][0], L[m][1], L[m + 1][0] + (L[m + 1][0] - L[m][0]) * 4, L[m + 1][1] + (L[m + 1][1] - L[m][1]) * 4, C.sky, 2); sageata(x, 2 * CX - L[m + 1][0], L[m + 1][1], 2 * CX - L[m][0] + (L[m + 1][0] - L[m][0]) * 4, L[m][1] + (L[m][1] - L[m + 1][1]) * 4, C.sky, 2); }
      });
      sfera(x, CX, CY, RR, "#e8f0ff", "#7b8aa8");
      const n = Math.round(u * (3 + 5 * E0 / 10000));
      for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * (2.2 / Math.max(n, 1)); text(x, "−", CX - (RR - 11) * Math.cos(a), CY + (RR - 11) * Math.sin(a) + 5, "#1f5fbf", "center", "900 16px Inter, sans-serif"); text(x, "+", CX + (RR - 11) * Math.cos(a), CY + (RR - 11) * Math.sin(a) + 5, "#c7362b", "center", "900 16px Inter, sans-serif"); }
      text(x, "E = 0", CX, CY + 6, "#0b1d4a", "center", "italic 700 18px 'Times New Roman', serif");
      if (E0 > 0) { sageata(x, 30, 28, 90, 28, C.sky, 3); text(x, "E₀", 98, 34, C.sky, "left", "italic 700 17px 'Times New Roman', serif"); }
      r.ei.textContent = "0"; r.es.textContent = E0 ? TR("perpendicular pe suprafață") : "0"; r.ph.textContent = TR("același în toate punctele");
    } else {
      // graficele E(r) și φ(r) pentru o sferă încărcată de rază R = 10 cm
      const R = 0.1, X0 = 70, W = 230, H = 190, Y0 = 250, rM = 0.4, Ek = KC * q / (R * R), Pk = KC * q / R;
      const grafic = (ox, titlu, f, max, unit) => {
        linie(x, ox, Y0, ox + W + 10, Y0, C.ink, 1.5); linie(x, ox, Y0, ox, Y0 - H - 10, C.ink, 1.5);
        text(x, titlu, ox + 6, Y0 - H - 14, C.ink, "left", "italic 700 16px 'Times New Roman', serif"); text(x, "r", ox + W + 16, Y0 + 5, C.ink, "left", "italic 700 16px 'Times New Roman', serif");
        const xR = ox + W * R / rM; linie(x, xR, Y0, xR, Y0 - H, C.line, 1, true); text(x, "R", xR, Y0 + 18, C.muted, "center", "italic 700 14px 'Times New Roman', serif");
        x.strokeStyle = C.acc; x.lineWidth = 3; x.beginPath();
        for (let i = 0; i <= W; i++) { const rr = i / W * rM, v = f(rr) / max, yy = Y0 - H * v; i ? x.lineTo(ox + i, yy) : x.moveTo(ox, yy); }
        x.stroke(); text(x, sci(max) + " " + unit, ox + 4, Y0 - H + 2, C.muted, "left", "600 11px Inter, sans-serif");
      };
      // E sare la suprafață de la 0 la kq/R² (linia verticală arată saltul)
      grafic(X0, "E", (rr) => (rr < R ? 0 : KC * q / (rr * rr)), Ek, "V/m");
      linie(x, X0 + W * R / rM, Y0, X0 + W * R / rM, Y0 - H, C.acc, 1.5, true);
      grafic(X0 + 290, "φ", (rr) => (rr < R ? Pk : KC * q / rr), Pk, "V");
      r.ei.textContent = "0"; r.es.textContent = sci(Ek) + " V/m"; r.ph.textContent = sci(Pk) + " V";
    }
  });
};

/* ---------- 4.5* Dielectricul în câmp electrostatic ---------- */
S.dielectric = (el) => {
  const C = culori(), box = cutie(el, "Simulare: polarizarea dielectricului");
  indemn(box, "Alege dielectricul și intensitatea câmpului exterior. Moleculele polare se orientează în lungul câmpului, iar câmpul din dielectric scade de εr ori.");
  const P = panza(box, 640, 290, "Dielectric cu molecule polare între armăturile unui condensator");
  const r = afisaj(box, [["e0", "Câmpul exterior E₀"], ["er", "Permitivitatea εr"], ["e", "Câmpul în dielectric E = E₀/εr"]]);
  const MED = [["aer", 1.0006], ["petrol", 2.1], ["sticlă", 7], ["alcool", 25.8], ["apă", 81]];
  const ctl = controale(box, `<label>Dielectricul <select data-k="m">${MED.map(([n, e], i) => `<option value="${i}"${i === 4 ? " selected" : ""}>${n} (εr = ${fmt(e, e < 2 ? 4 : 1)})</option>`).join("")}</select></label>${rng("e", "E₀, kV/m", 0, 10, 1, 6)}`);
  const SM = ctl.querySelector('[data-k="m"]'), SE = ctl.querySelector('[data-k="e"]');
  const mol = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) mol.push({ x: 150 + i * 42, y: 60 + j * 42, a: Math.random() * PI2, f: Math.random() * PI2 });
  return bucla(P.c, (dt, now) => {
    const k = +SM.value, er = MED[k][1], E0 = +SE.value, x = P.x;
    ctl.querySelector('[data-v="e"]').textContent = E0;
    x.clearRect(0, 0, 640, 290);
    placi(x, 100, 25, 540, 265, true, 9);
    x.fillStyle = k ? "rgba(126,224,245,.10)" : "rgba(126,224,245,.03)"; x.fillRect(128, 32, 384, 226);
    const ord = k ? Math.min(0.95, E0 / 10 * (k >= 3 ? 0.95 : 0.6)) : 0;   // gradul de orientare al moleculelor
    mol.forEach((m) => {
      const zg = Math.sin(now / 400 + m.f) * (1 - ord) * 1.2, tinta = 0;       // ținta: capătul + spre placa −, adică spre dreapta
      let d = ((tinta - m.a + Math.PI) % PI2 + PI2) % PI2 - Math.PI;
      m.a += d * ord * dt * 3 + zg * dt * 2;
      if (k) dipol(x, m.x, m.y, m.a, 18); else disc(x, m.x, m.y, 2, "rgba(232,240,255,.25)");
    });
    if (k && E0) {   // sarcinile legate de la suprafața dielectricului
      const n = Math.round(ord * 8);
      for (let i = 0; i < n; i++) { const yy = 45 + i * 205 / Math.max(n - 1, 1); text(x, "−", 136, yy + 5, "#8fc2ff", "center", "900 13px Inter, sans-serif"); text(x, "+", 504, yy + 5, "#ff9b8f", "center", "900 13px Inter, sans-serif"); }
    }
    const E = E0 / er, L = (v) => 14 + 46 * v / 10;
    if (E0) { sageata(x, 20, 140, 20 + L(E0), 140, C.sky, 3); text(x, "E₀", 22, 128, C.sky, "left", "italic 700 16px 'Times New Roman', serif"); sageata(x, 300, 280, 300 + Math.max(4, L(E)), 280, C.acc, 3); text(x, "E", 290, 284, C.acc, "right", "italic 700 16px 'Times New Roman', serif"); }
    r.e0.textContent = fmt(E0, 0) + " kV/m"; r.er.textContent = fmt(er, er < 2 ? 4 : 1); r.e.textContent = sci(E, 2) + " kV/m";
  });
};

/* ---------- 4.6 Condensatorul plan ---------- */
S.condensator = (el) => {
  const C = culori(), box = cutie(el, "Simulare: capacitatea condensatorului plan");
  indemn(box, "Schimbă aria armăturilor, distanța dintre ele, dielectricul și tensiunea. Urmărește capacitatea, sarcina și intensitatea câmpului.");
  const P = panza(box, 640, 280, "Condensator plan conectat la o sursă de tensiune");
  const r = afisaj(box, [["c", "Capacitatea C = ε₀εrS/d"], ["q", "Sarcina q = CU"], ["e", "Intensitatea E = U/d"]]);
  const MED = [["aer", 1], ["parafină", 2.2], ["porțelan", 5], ["sticlă", 7]];
  const ctl = controale(box, `${rng("s", "S, cm²", 50, 400, 10, 200)}${rng("d", "d, mm", 1, 10, 0.5, 4)}<label>Dielectricul <select data-k="m">${MED.map(([n, e], i) => `<option value="${i}">${n} (εr = ${fmt(e, 1)})</option>`).join("")}</select></label>${rng("u", "U, V", 0, 200, 10, 100)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const S2 = +g("s").value * 1e-4, d = +g("d").value * 1e-3, er = MED[+g("m").value][1], U = +g("u").value;
    const Cc = EPS0 * er * S2 / d, q = Cc * U, E = U / d, x = P.x;
    ["s", "d", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(+g(k).value, k === "d" ? 1 : 0)));
    x.clearRect(0, 0, 640, 280);
    const Lp = 160 + 260 * Math.sqrt(S2 / 0.04), gap = 30 + 14 * d * 1000, X1 = 290 - Lp / 2, X2 = 290 + Lp / 2, Y1 = 140 - gap / 2, Y2 = 140 + gap / 2;
    if (er > 1) { x.fillStyle = `rgba(126,224,245,${(0.06 + er * 0.025).toFixed(2)})`; x.fillRect(X1, Y1, Lp, gap); }
    const n = q > 0 ? Math.max(1, Math.min(16, Math.round(4 * (Math.log10(q) + 10)))) : 0;     // numărul de semne crește cu sarcina
    cutieR(x, X1, Y1 - 6, Lp, 8, 3, "#c7362b", null); cutieR(x, X1, Y2 - 2, Lp, 8, 3, "#1f5fbf", null);
    for (let i = 0; i < n; i++) { const xx = X1 + 10 + i * (Lp - 20) / Math.max(n - 1, 1); text(x, "+", xx, Y1 - 12, "#ff9b8f", "center", "900 13px Inter, sans-serif"); text(x, "−", xx, Y2 + 22, "#8fc2ff", "center", "900 13px Inter, sans-serif"); }
    if (U > 0) { const m = Math.max(2, Math.min(12, Math.round(E / 4000))); for (let i = 0; i < m; i++) { const xx = X1 + 14 + i * (Lp - 28) / Math.max(m - 1, 1); sageata(x, xx, Y1 + 4, xx, Y2 - 4, C.sky, 2); } }
    // sursa și firele
    linie(x, X2, Y1 - 2, 590, Y1 - 2, C.ink, 2); linie(x, X2, Y2 + 2, 590, Y2 + 2, C.ink, 2); linie(x, 590, Y1 - 2, 590, 120, C.ink, 2); linie(x, 590, Y2 + 2, 590, 160, C.ink, 2);
    linie(x, 570, 120, 610, 120, C.ink, 3); linie(x, 580, 134, 600, 134, C.ink, 5); text(x, "+", 618, 126, "#ff9b8f", "left", "900 14px Inter, sans-serif");
    linie(x, 590, 134, 590, 160, C.ink, 2); text(x, "U = " + U + " V", 600, 175, C.muted, "center", "700 13px Inter, sans-serif");
    linie(x, X1 - 18, Y1, X1 - 18, Y2, C.muted, 1.5); text(x, "d", X1 - 26, 146, C.muted, "right", "italic 700 16px 'Times New Roman', serif");
    r.c.textContent = sci(Cc) + " F"; r.q.textContent = sci(q) + " C"; r.e.textContent = sci(E) + " V/m";
  });
};

/* ---------- 4.6 c* Gruparea condensatoarelor ---------- */
S.grupare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: gruparea condensatoarelor în paralel și în serie");
  indemn(box, "Alege capacitățile și modul de grupare. La gruparea în paralel tensiunea este aceeași, iar la gruparea în serie sarcina este aceeași.");
  const P = panza(box, 640, 250, "Două condensatoare grupate în paralel sau în serie, conectate la o sursă");
  const r = afisaj(box, [["c", "Capacitatea echivalentă"], ["q", "Sarcinile q₁ și q₂"], ["u", "Tensiunile U₁ și U₂"]]);
  const ctl = controale(box, `${rng("c1", "C₁, μF", 1, 10, 1, 2)}${rng("c2", "C₂, μF", 1, 10, 1, 6)}${rng("u", "U, V", 2, 24, 2, 12)}<label>Gruparea <select data-k="m"><option value="p">în paralel</option><option value="s">în serie</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const cond = (x, cx, cy, et, col) => { linie(x, cx - 6, cy - 24, cx - 6, cy + 24, col, 5); linie(x, cx + 6, cy - 24, cx + 6, cy + 24, col, 5); text(x, et, cx, cy - 32, C.ink, "center", "italic 700 16px 'Times New Roman', serif"); };
  return bucla(P.c, () => {
    const c1 = +g("c1").value, c2 = +g("c2").value, U = +g("u").value, par = g("m").value === "p";
    ["c1", "c2", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const Ce = par ? c1 + c2 : c1 * c2 / (c1 + c2), q1 = par ? c1 * U : Ce * U, q2 = par ? c2 * U : Ce * U, U1 = q1 / c1, U2 = q2 / c2, x = P.x;
    x.clearRect(0, 0, 640, 250);
    const col = C.ink;
    // sursa în stânga
    linie(x, 60, 105, 60, 145, col, 3); linie(x, 72, 115, 72, 135, col, 5); text(x, "U", 66, 175, C.muted, "center", "italic 700 16px 'Times New Roman', serif");
    if (par) {
      linie(x, 60, 105, 60, 50, col, 2); linie(x, 60, 50, 500, 50, col, 2); linie(x, 72, 125, 72, 210, col, 2); linie(x, 72, 210, 500, 210, col, 2);
      [[250, c1, "C₁"], [430, c2, "C₂"]].forEach(([cx, , et], i) => { linie(x, cx, 50, cx, 106, col, 2); linie(x, cx, 154, cx, 210, col, 2); x.save(); x.translate(cx, 130); x.rotate(Math.PI / 2); cond(x, 0, 0, "", i ? "#5fe39a" : "#ffb066"); x.restore(); text(x, et, cx + 34, 136, C.ink, "left", "italic 700 16px 'Times New Roman', serif"); });
      text(x, TR("aceeași tensiune U"), 340, 238, C.acc, "center", "700 13px Inter, sans-serif");
    } else {
      linie(x, 60, 105, 60, 60, col, 2); linie(x, 60, 60, 600, 60, col, 2); linie(x, 600, 60, 600, 200, col, 2); linie(x, 72, 135, 72, 200, col, 2);
      linie(x, 72, 200, 600, 200, col, 2);
      x.clearRect(244, 196, 24, 8); x.clearRect(424, 196, 24, 8);
      cond(x, 256, 200, "C₁", "#ffb066"); cond(x, 436, 200, "C₂", "#5fe39a");
      text(x, TR("aceeași sarcină q"), 340, 238, C.acc, "center", "700 13px Inter, sans-serif");
    }
    r.c.textContent = fmt(Ce, 2) + " μF"; r.q.textContent = fmt(q1, 1) + " μC; " + fmt(q2, 1) + " μC"; r.u.textContent = fmt(U1, 2) + " V; " + fmt(U2, 2) + " V";
  });
};

/* ---------- 4.7 Energia condensatorului ---------- */
S.energieC = (el) => {
  const C = culori(), box = cutie(el, "Simulare: energia câmpului condensatorului");
  indemn(box, "Încarcă condensatorul, apoi descarcă-l prin bec. Energia acumulată este egală cu aria triunghiului de sub graficul U(q).");
  const P = panza(box, 640, 280, "Graficul tensiunii în funcție de sarcină la încărcarea condensatorului și un bec");
  const r = afisaj(box, [["q", "Sarcina q"], ["u", "Tensiunea U"], ["w", "Energia W = CU²/2"]]);
  const ctl = controale(box, `${rng("c", "C, μF", 100, 1000, 100, 500)}${rng("u", "U, V", 10, 100, 10, 60)}<button class="btn" data-k="i">Încarcă</button><button class="btn warm" data-k="d">Descarcă prin bec</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let f = 0, st = 0, lum = 0, Wd = 0;     // f: fracțiunea de încărcare; st: 1 se încarcă, −1 se descarcă
  g("i").onclick = () => { st = 1; }; g("d").onclick = () => { if (f > 0.02) { Wd = 0.5 * (+g("c").value * 1e-6) * Math.pow(f * +g("u").value, 2); st = -1; } };
  g("c").oninput = g("u").oninput = () => { f = 0; st = 0; };
  return bucla(P.c, (dt) => {
    const Cc = +g("c").value * 1e-6, Um = +g("u").value, x = P.x;
    ctl.querySelector('[data-v="c"]').textContent = g("c").value; ctl.querySelector('[data-v="u"]').textContent = Um;
    if (st === 1) { f = Math.min(1, f + dt * 0.6); if (f >= 1) st = 0; }
    if (st === -1) { f = Math.max(0, f - dt * 1.2); lum = Math.min(1, Wd / 2.5); if (f <= 0) st = 0; } else lum = Math.max(0, lum - dt * 1.5);
    const U = f * Um, q = Cc * U, W = q * U / 2;
    x.clearRect(0, 0, 640, 280);
    const X0 = 60, Y0 = 245, GW = 300, GH = 200, qM = 1e-3 * 100, sx = GW / qM, sy = GH / 100;   // scara: 0,1 C și 100 V
    linie(x, X0, Y0, X0 + GW + 16, Y0, C.ink, 1.5); linie(x, X0, Y0, X0, Y0 - GH - 14, C.ink, 1.5);
    text(x, "U, V", X0 + 6, Y0 - GH - 18, C.ink, "left", "700 13px Inter, sans-serif"); text(x, "q, C", X0 + GW + 20, Y0 + 5, C.ink, "left", "700 13px Inter, sans-serif");
    for (let i = 1; i <= 4; i++) { text(x, String(i * 25), X0 - 6, Y0 - i * 25 * sy + 4, C.muted, "right", "600 11px Inter, sans-serif"); text(x, fmt(i * 0.025, 3), X0 + i * 0.025 * sx, Y0 + 16, C.muted, "center", "600 11px Inter, sans-serif"); }
    const qMax = Cc * Um; linie(x, X0, Y0, X0 + qMax * sx, Y0 - Um * sy, C.line, 1.5, true);
    if (q > 0) { x.fillStyle = "rgba(255,154,77,.35)"; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X0 + q * sx, Y0 - U * sy); x.lineTo(X0 + q * sx, Y0); x.closePath(); x.fill(); linie(x, X0, Y0, X0 + q * sx, Y0 - U * sy, C.acc, 3); text(x, "W", X0 + q * sx * 0.66, Y0 - U * sy * 0.28, C.ink, "center", "italic 700 18px 'Times New Roman', serif"); }
    // condensatorul și becul
    placi(x, 430, 70, 520, 140, false, Math.max(1, Math.round(6 * f)));
    linie(x, 520, 70, 590, 70, C.ink, 2); linie(x, 590, 70, 590, 92, C.ink, 2); linie(x, 520, 140, 590, 140, C.ink, 2); linie(x, 590, 140, 590, 128, C.ink, 2);
    if (lum > 0.02) { const gl = x.createRadialGradient(590, 110, 4, 590, 110, 30 + 60 * lum); gl.addColorStop(0, `rgba(255,230,140,${(0.4 + 0.6 * lum).toFixed(2)})`); gl.addColorStop(1, "rgba(255,200,60,0)"); x.fillStyle = gl; x.beginPath(); x.arc(590, 110, 30 + 60 * lum, 0, PI2); x.fill(); }
    sfera(x, 590, 110, 16, lum > 0.02 ? "#fff6c2" : "#c9d1dc", lum > 0.02 ? "#f5b120" : "#55607a");
    text(x, TR("bec"), 590, 160, C.muted, "center", "600 12px Inter, sans-serif");
    r.q.textContent = sci(q) + " C"; r.u.textContent = fmt(U, 1) + " V"; r.w.textContent = sci(W) + " J";
  });
};

/* ---------- 4.8 Suprafețele echipotențiale ---------- */
S.echipot = (el) => {
  const C = culori(), box = cutie(el, "Simulare: suprafețele echipotențiale");
  indemn(box, "Alege sarcinile și trage punctul de probă. Liniile punctate unesc punctele cu același potențial; vectorul E este mereu perpendicular pe ele.");
  const P = panza(box, 640, 320, "Linii echipotențiale și liniile de câmp ale unor sarcini");
  const r = afisaj(box, [["p", "Potențialul în punctul de probă"], ["e", "Intensitatea câmpului E"]]);
  const ctl = controale(box, `<label>Sarcinile <select data-k="s"><option value="p">o sarcină pozitivă</option><option value="d">două sarcini de semne opuse</option><option value="pp">două sarcini pozitive</option><option value="pl">două plăci încărcate</option></select></label>`);
  const sel = ctl.querySelector('[data-k="s"]'), PXM = 1000, Q = 1e-9;   // 1000 px = 1 m; |Q| = 1 nC
  const off = document.createElement("canvas"); off.width = 640 * DPR; off.height = 320 * DPR;
  let Z = [], probe = [450, 100];
  const phi = (px, py) => {
    if (sel.value === "pl") return px < 110 ? 400 : px > 530 ? 0 : 400 * (530 - px) / 420;
    let s = 0; Z.forEach(([zx, zy, q]) => { s += KC * q * Q / Math.max(0.006, Math.hypot(px - zx, py - zy) / PXM); }); return s;
  };
  const camp = (px, py) => { const h = 1, ex = -(phi(px + h, py) - phi(px - h, py)) / (2 * h / PXM), ey = -(phi(px, py + h) - phi(px, py - h)) / (2 * h / PXM); return [ex, ey]; };
  const config = () => {
    const s = sel.value;
    Z = s === "p" ? [[320, 160, 1]] : s === "d" ? [[230, 160, 1], [410, 160, -1]] : s === "pp" ? [[230, 160, 1], [410, 160, 1]] : [];
    const o = off.getContext("2d"); o.setTransform(DPR, 0, 0, DPR, 0, 0); o.clearRect(0, 0, 640, 320);
    const N = 4, nx = 160, ny = 80, V = []; for (let j = 0; j <= ny; j++) { V.push([]); for (let i = 0; i <= nx; i++) V[j].push(phi(i * N, j * N)); }
    const niv = s === "pl" ? [50, 100, 150, 200, 250, 300, 350] : s === "p" ? [60, 90, 135, 200, 300] : s === "pp" ? [130, 160, 200, 260, 350, 500] : [-300, -150, -75, -30, 0, 30, 75, 150, 300];
    o.strokeStyle = "rgba(255,209,102,.75)"; o.lineWidth = 1.6; o.setLineDash([5, 4]);
    niv.forEach((L) => {
      o.beginPath();
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {                         // pătratele în care curba de nivel trece
        const a = V[j][i] - L, b = V[j][i + 1] - L, c = V[j + 1][i + 1] - L, d = V[j + 1][i] - L, p = [];
        const t = (u, v) => u / (u - v);
        if (a * b < 0) p.push([(i + t(a, b)) * N, j * N]);
        if (b * c < 0) p.push([(i + 1) * N, (j + t(b, c)) * N]);
        if (d * c < 0) p.push([(i + t(d, c)) * N, (j + 1) * N]);
        if (a * d < 0) p.push([i * N, (j + t(a, d)) * N]);
        if (p.length >= 2) { o.moveTo(p[0][0], p[0][1]); o.lineTo(p[1][0], p[1][1]); if (p.length === 4) { o.moveTo(p[2][0], p[2][1]); o.lineTo(p[3][0], p[3][1]); } }
      }
      o.stroke();
    });
    o.setLineDash([]);
  };
  sel.onchange = config; config();
  tragere(P, { start: (a, b) => Math.hypot(a - probe[0], b - probe[1]) < 28, muta: (a, b) => { probe = [Math.max(10, Math.min(630, a)), Math.max(10, Math.min(310, b))]; }, lasa: () => {} });
  return bucla(P.c, () => {
    const x = P.x; x.clearRect(0, 0, 640, 320);
    if (sel.value === "pl") { placi(x, 110, 40, 530, 280, true, 10); for (let j = 0; j < 6; j++) sageata(x, 130, 60 + j * 40, 170, 60 + j * 40, C.sky, 2); }
    x.drawImage(off, 0, 0, 640, 320);
    Z.forEach(([zx, zy, s]) => sarcina(x, zx, zy, s, 14));
    const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey), ph = phi(probe[0], probe[1]);
    if (E > 0) { const L = Math.max(14, Math.min(80, 20 * Math.log10(E / 2))); sageata(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, C.acc, 3.5); text(x, "E", probe[0] + L * ex / E + 8, probe[1] + L * ey / E - 6, C.acc, "left", "italic 700 16px 'Times New Roman', serif"); }
    disc(x, probe[0], probe[1], 6, "#ffd166");
    r.p.textContent = fmt(ph, 0) + " V"; r.e.textContent = sci(E) + " V/m";
  });
};

/* ---------- 4.9 Capacitatea sferei conductoare izolate ---------- */
S.sferaC = (el) => {
  const C = culori(), box = cutie(el, "Simulare: capacitatea unei sfere conductoare izolate");
  indemn(box, "Mută glisorul ca să schimbi raza sferei, de la o bilă până la Pământ. Capacitatea crește proporțional cu raza: C = 4πε₀R.");
  const P = panza(box, 640, 230, "Sferă conductoare izolată de rază variabilă");
  const r = afisaj(box, [["r", "Raza R"], ["c", "Capacitatea C"], ["q", "Sarcina pentru φ = 1000 V"]]);
  const ctl = controale(box, rng("r", "Raza (scara logaritmică)", -2, 6.8, 0.1, -1));
  const SR = ctl.querySelector('[data-k="r"]');
  const exemple = [[-2, "o bilă de 1 cm"], [-1, "o sferă de 10 cm"], [0, "o sferă de 1 m"], [4, "un deal (10 km)"], [6.8, "Pământul"]];
  return bucla(P.c, () => {
    const e = +SR.value, R = e >= 6.8 ? 6.37e6 : Math.pow(10, e), Cc = 4 * Math.PI * EPS0 * R, x = P.x;
    ctl.querySelector('[data-v="r"]').textContent = R >= 1000 ? fmt(R / 1000, 0) + " km" : R >= 1 ? fmt(R, 1) + " m" : fmt(R * 100, 1) + " cm";
    x.clearRect(0, 0, 640, 230);
    const rp = 14 + (e + 2) / 8.8 * 86;
    if (e >= 6.8) pamant(x, 220, 115, rp); else sfera(x, 220, 115, rp, "#e8f0ff", "#7b8aa8");
    x.fillStyle = "#55607a"; if (e < 6.8) { x.fillRect(216, 115 + rp, 8, Math.max(4, 112 - rp)); }
    const ex = exemple.reduce((b, a) => (Math.abs(a[0] - e) < Math.abs(b[0] - e) ? a : b));
    text(x, TR(ex[1]), 400, 80, C.ink, "left", "700 16px Inter, sans-serif");
    text(x, "C = 4πε₀R", 400, 120, C.acc, "left", "italic 700 20px 'Times New Roman', serif");
    r.r.textContent = R >= 1 ? sci(R) + " m" : fmt(R, 2) + " m"; r.c.textContent = sci(Cc) + " F"; r.q.textContent = sci(Cc * 1000) + " C";
  });
};

/* ---------- 4.10 Particula încărcată în câmp electric omogen ---------- */
S.particula = (el) => {
  const C = culori(), box = cutie(el, "Simulare: mișcarea particulei încărcate în câmp electric omogen");
  indemn(box, "Alege particula și modul. Câmpul acționează asupra protonului în sensul lui E, iar asupra electronului în sens opus.");
  const P = panza(box, 640, 300, "Particulă încărcată între armăturile unui condensator plan");
  const r = afisaj(box, [["a", "Accelerația a = qE/m"], ["v", "Viteza la ieșire"], ["y", "Rezultatul"]]);
  const ctl = controale(box, `<label>Particula <select data-k="p"><option value="e">electron</option><option value="p">proton</option></select></label><label>Modul <select data-k="m"><option value="a">accelerare din repaus</option><option value="d">deviere (intră paralel cu plăcile)</option></select></label>${rng("u", "U, V", 0, 200, 10, 100)}<button class="btn" data-k="s">Lansează</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t = -1;
  g("s").onclick = () => { t = 0; }; g("p").onchange = g("m").onchange = g("u").oninput = () => { t = -1; };
  const D = 0.02, L = 0.05;                   // distanța dintre plăci 2 cm, lungimea plăcilor 5 cm
  return bucla(P.c, (dt) => {
    const el2 = g("p").value === "e", q = el2 ? -QE : QE, m = el2 ? ME : MP, U = +g("u").value, E = U / D, a = Math.abs(q) * E / m, mod = g("m").value, x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = U;
    x.clearRect(0, 0, 640, 300);
    if (mod === "a") {
      // plăcile verticale: stânga +, dreapta −; protonul pleacă de la +, electronul de la −
      const XL = 140, XR = 500, sx = (XR - XL) / D;
      placi(x, XL, 50, XR, 250, true, 8);
      for (let j = 0; j < 4; j++) sageata(x, XL + 20, 80 + j * 46, XL + 60, 80 + j * 46, C.sky, 2);
      const tf = Math.sqrt(2 * D / a), vf = Math.sqrt(2 * Math.abs(q) * U / m);
      if (t >= 0) t += dt / 2.5;
      const tau = Math.min(1, Math.max(0, t)), s = D * tau * tau, px = el2 ? XR - 12 - (s * sx - 24 * tau) : XL + 12 + (s * sx - 24 * tau);
      if (U > 0) { sarcina(x, px, 150, el2 ? -1 : 1, 10); sageata(x, px, 150, px + (el2 ? -36 : 36), 150, C.acc, 3); }
      r.a.textContent = sci(a) + " m/s²"; r.v.textContent = U ? sci(vf) + " m/s" : "0"; r.y.textContent = U ? TR("timpul de zbor") + ": " + sci(tf) + " s" : "—";
    } else {
      // plăcile orizontale: sus +, jos −; E în jos; protonul deviază în jos, electronul în sus
      const XL = 180, XR = 540, YT = 80, YB = 220, sx = (XR - XL) / L, sy = (YB - YT) / D, v0 = el2 ? 2e7 : 5e5;
      placi(x, XL, YT, XR, YB, false, 9);
      for (let i = 0; i < 6; i++) sageata(x, XL + 30 + i * 60, YT + 10, XL + 30 + i * 60, YB - 10, "rgba(126,224,245,.45)", 2);
      sarcina(x, 50, 150, el2 ? -1 : 1, 9); linie(x, 60, 150, XL, 150, C.line, 1, true);
      const tL = L / v0, sgn = el2 ? -1 : 1;                 // sgn = 1: deviere în jos, spre placa −
      const yE = a * tL * tL / 2, lovit = yE > D / 2, tMax = lovit ? Math.sqrt(D / a) : tL;
      x.strokeStyle = C.acc; x.lineWidth = 2.5; x.beginPath(); x.moveTo(60, 150);
      for (let i = 0; i <= 60; i++) { const tt = tMax * i / 60, xx = XL + v0 * tt * sx, yy = 150 + sgn * a * tt * tt / 2 * sy; i ? x.lineTo(xx, yy) : x.lineTo(XL, 150); }
      if (!lovit) { const vy = a * tL, k = vy / v0; x.lineTo(620, 150 + sgn * (yE * sy + k * (620 - XR) * sy / sx)); }
      x.stroke();
      if (t >= 0) { t += dt / 2; const tt = Math.min(t, 1) * tMax; disc(x, XL + v0 * tt * sx, 150 + sgn * a * tt * tt / 2 * sy, 6, el2 ? "#5aa8ff" : "#ff7a6b"); }
      const vy = a * Math.min(tL, tMax);
      r.a.textContent = sci(a) + " m/s²"; r.v.textContent = sci(Math.hypot(v0, vy)) + " m/s";
      r.y.textContent = lovit ? TR("lovește placa") + (el2 ? " +" : " −") : TR("deviere la ieșire") + ": " + fmt(yE * 1000, 2) + " mm";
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
S.curent = (el) => {
  const C = culori(), box = cutie(el, "Simulare: intensitatea curentului electric");
  indemn(box, "Alege intensitatea curentului și pornește cronometrul. Electronii se mișcă împotriva câmpului, iar sarcina care trece prin secțiune crește uniform în timp.");
  const P = panza(box, 640, 230, "Un conductor cu electroni liberi care se deplasează sub acțiunea câmpului electric");
  const r = afisaj(box, [["t", "Timpul Δt"], ["q", "Sarcina Δq"], ["i", "I = Δq/Δt"]]);
  const ctl = controale(box, `${rng("i", "I, A", 0, 3, 0.5, 1.5)}<button class="btn" data-k="p">Pornește cronometrul</button><button class="btn alt" data-k="z">De la zero</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let merge = false, t = 0, q = 0;
  const E = []; for (let i = 0; i < 46; i++) E.push([40 + Math.random() * 560, 80 + Math.random() * 60, Math.random() * PI2]);
  g("p").onclick = () => { merge = !merge; g("p").textContent = TR(merge ? "Oprește cronometrul" : "Pornește cronometrul"); };
  g("z").onclick = () => { t = 0; q = 0; };
  g("i").oninput = () => { t = 0; q = 0; };
  return bucla(P.c, (dt) => {
    const I = +g("i").value, x = P.x; ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1);
    if (merge) { t += dt; q += I * dt; }
    x.clearRect(0, 0, 640, 230);
    cutieR(x, 30, 70, 580, 80, 40, "rgba(255,255,255,.06)", C.line);
    x.save(); x.setLineDash([5, 5]); x.strokeStyle = C.muted; x.lineWidth = 2; x.beginPath(); x.ellipse(320, 110, 14, 40, 0, 0, PI2); x.stroke(); x.restore();
    text(x, "S", 320, 62, C.muted, "center", "italic 700 16px 'Times New Roman', serif");
    E.forEach((e) => {
      e[2] += dt * 6; e[0] -= I * 28 * dt + Math.cos(e[2]) * 0.6; e[1] += Math.sin(e[2] * 1.3) * 0.5;
      if (e[0] < 40) e[0] += 560; if (e[0] > 600) e[0] -= 560; e[1] = Math.max(80, Math.min(140, e[1]));
      disc(x, e[0], e[1], 5, "#5aa8ff"); text(x, "−", e[0], e[1] + 4, "#fff", "center", "900 10px Inter, sans-serif");
    });
    if (I > 0) {
      sageata(x, 200, 40, 440, 40, C.sky, 3); text(x, "E", 452, 46, C.sky, "left", "italic 700 17px 'Times New Roman', serif");
      sageata(x, 200, 185, 440, 185, C.acc, 4); text(x, "I", 452, 191, C.acc, "left", "italic 700 17px 'Times New Roman', serif");
      text(x, TR("electronii"), 120, 205, "#5aa8ff", "center", "700 12px Inter, sans-serif"); sageata(x, 150, 215, 90, 215, "#5aa8ff", 2);
    } else text(x, TR("fără câmp: doar mișcare haotică"), 320, 195, C.muted, "center", "600 13px Inter, sans-serif");
    r.t.textContent = fmt(t, 1) + " s"; r.q.textContent = fmt(q, 2) + " C"; r.i.textContent = t > 0.05 ? fmt(q / t, 2) + " A" : "—";
  });
};

/* ---------- 5.2 Legea lui Ohm și rezistența firului ---------- */
S.ohm = (el) => {
  const C = culori(), box = cutie(el, "Simulare: legea lui Ohm și rezistența unui fir");
  indemn(box, "Alege substanța firului, lungimea, aria secțiunii și tensiunea. Rezistența nu se schimbă când schimbi tensiunea: crește doar curentul.");
  const P = panza(box, 640, 260, "Un fir conectat la o sursă reglabilă și graficul intensității în funcție de tensiune");
  const r = afisaj(box, [["r", "Rezistența R = ρl/S"], ["i", "Intensitatea I = U/R"]]);
  const MAT = [["nicrom", 1.1e-6], ["nichelină", 4.2e-7], ["fier", 1.0e-7], ["aluminiu", 2.8e-8], ["cupru", 1.7e-8]];
  const ctl = controale(box, `<label>Substanța <select data-k="m">${MAT.map(([n, v], i) => `<option value="${i}">${n} (ρ = ${sci(v)} Ω·m)</option>`).join("")}</select></label>${rng("l", "l, m", 1, 10, 1, 4)}${rng("s", "S, mm²", 0.1, 1, 0.1, 0.5)}${rng("u", "U, V", 0, 12, 0.5, 6)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let faza = 0;
  return bucla(P.c, (dt) => {
    const rho = MAT[+g("m").value][1], l = +g("l").value, S2 = +g("s").value * 1e-6, U = +g("u").value, R = rho * l / S2, I = U / R, x = P.x;
    ctl.querySelector('[data-v="l"]').textContent = l; ctl.querySelector('[data-v="s"]').textContent = fmt(+g("s").value, 1); ctl.querySelector('[data-v="u"]').textContent = fmt(U, 1);
    faza += Math.min(I, 5) * 40 * dt;
    x.clearRect(0, 0, 640, 260);
    // firul: lungimea desenată crește cu l, grosimea cu aria
    const L = 60 + 22 * l, th = 4 + 10 * Math.sqrt(+g("s").value), X0 = 40, X1 = X0 + L;
    fire(x, [[X0, 130], [X0, 60], [X1, 60], [X1, 130]], C.ink, 2);
    x.save(); x.strokeStyle = ["#c084fc", "#9ca3af", "#94a3b8", "#cbd5e1", "#f59e0b"][+g("m").value]; x.lineWidth = th; x.lineCap = "round"; x.beginPath(); x.moveTo(X0 + 10, 130); x.lineTo(X1 - 10, 130); x.stroke(); x.restore();
    fire(x, [[X0, 130], [X0 + 10, 130]], C.ink, 2); fire(x, [[X1 - 10, 130], [X1, 130]], C.ink, 2);
    batC(x, X0 + L / 2 - 6, 60, C);
    if (U > 0) curgere(x, [[X0 + L / 2 - 30, 60], [X0, 60], [X0, 130], [X1, 130], [X1, 60], [X0 + L / 2 + 20, 60]], faza, C.acc);
    text(x, "l = " + l + " m", X0 + L / 2, 165, C.muted, "center", "700 13px Inter, sans-serif"); text(x, "U = " + fmt(U, 1) + " V", X0 + L / 2, 34, C.muted, "center", "700 13px Inter, sans-serif");
    // graficul I(U)
    const GX = 330, GY = 230, GW = 280, GH = 190, Im = 5;
    linie(x, GX, GY, GX + GW + 10, GY, C.ink, 1.5); linie(x, GX, GY, GX, GY - GH - 10, C.ink, 1.5);
    text(x, "U, V", GX + GW + 8, GY + 18, C.ink, "right", "700 12px Inter, sans-serif"); text(x, "I, A", GX + 6, GY - GH - 12, C.ink, "left", "700 12px Inter, sans-serif");
    for (let k = 0; k <= 12; k += 3) text(x, String(k), GX + k / 12 * GW, GY + 16, C.muted, "center", "600 11px Inter, sans-serif");
    for (let k = 1; k <= 5; k++) text(x, String(k), GX - 6, GY - k / Im * GH + 4, C.muted, "right", "600 11px Inter, sans-serif");
    const Uc = Math.min(12, Im * R);
    linie(x, GX, GY, GX + Uc / 12 * GW, GY - Math.min(Im, 12 / R) / Im * GH, C.acc, 2.5);
    if (I <= Im) { disc(x, GX + U / 12 * GW, GY - I / Im * GH, 6, C.ink); linie(x, GX + U / 12 * GW, GY - I / Im * GH, GX + U / 12 * GW, GY, C.line, 1, true); }
    else text(x, TR("curentul iese din grafic"), GX + GW / 2, GY - GH + 10, C.bad, "center", "700 12px Inter, sans-serif");
    r.r.textContent = (R < 0.1 ? sci(R, 2) : fmt(R, 2)) + OHM; r.i.textContent = (I > 1e3 ? sci(I, 2) : fmt(I, 3)) + " A" + (I > 20 ? " · " + TR("aproape de scurtcircuit") : "");
  });
};

/* ---------- 5.2 Gruparea rezistoarelor ---------- */
S.grupareR = (el) => {
  const C = culori(), box = cutie(el, "Simulare: gruparea rezistoarelor în serie și în paralel");
  indemn(box, "Alege rezistențele, tensiunea și modul de grupare. Punctele arată cât de repede circulă sarcina în fiecare ramură.");
  const P = panza(box, 640, 250, "Două rezistoare legate în serie sau în paralel la o sursă");
  const r = afisaj(box, [["e", "Rezistența echivalentă"], ["i", "Curenții I₁ și I₂"], ["u", "Tensiunile U₁ și U₂"]]);
  const ctl = controale(box, `${rng("a", "R₁, Ω", 1, 20, 1, 4)}${rng("b", "R₂, Ω", 1, 20, 1, 12)}${rng("u", "U, V", 2, 24, 2, 12)}<label>Gruparea <select data-k="m"><option value="s">în serie</option><option value="p">în paralel</option></select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let f1 = 0, f2 = 0;
  return bucla(P.c, (dt) => {
    const R1 = +g("a").value, R2 = +g("b").value, U = +g("u").value, par = g("m").value === "p", x = P.x;
    ["a", "b", "u"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const Re = par ? R1 * R2 / (R1 + R2) : R1 + R2, I = U / Re, I1 = par ? U / R1 : I, I2 = par ? U / R2 : I;
    f1 += I1 * 30 * dt; f2 += I2 * 30 * dt;
    x.clearRect(0, 0, 640, 250);
    batC(x, 54, 125, C); text(x, "U = " + U + " V", 60, 170, C.muted, "center", "700 13px Inter, sans-serif");
    if (!par) {
      fire(x, [[54, 107], [54, 50], [600, 50], [600, 210], [66, 210], [66, 125]], C.ink, 2);
      rzC(x, 200, 50, 90, C, "R₁"); rzC(x, 390, 50, 90, C, "R₂");
      curgere(x, [[54, 107], [54, 50], [200, 50]], f1, C.acc); curgere(x, [[290, 50], [390, 50]], f1 - 4, C.acc); curgere(x, [[480, 50], [600, 50], [600, 210], [66, 210], [66, 136]], f1 - 8, C.acc);
      text(x, TR("același curent I"), 340, 236, C.acc, "center", "700 13px Inter, sans-serif");
    } else {
      fire(x, [[54, 107], [54, 50], [200, 50]], C.ink, 2); fire(x, [[66, 136], [66, 210], [200, 210]], C.ink, 2);
      fire(x, [[200, 50], [200, 210]], C.ink, 2); fire(x, [[520, 90], [520, 170]], C.ink, 2);
      fire(x, [[200, 90], [320, 90]], C.ink, 2); fire(x, [[410, 90], [520, 90]], C.ink, 2); fire(x, [[200, 170], [320, 170]], C.ink, 2); fire(x, [[410, 170], [520, 170]], C.ink, 2);
      fire(x, [[520, 130], [600, 130], [600, 230], [200, 230], [200, 210]], C.ink, 2);
      rzC(x, 320, 90, 90, C, "R₁"); rzC(x, 320, 170, 90, C, "R₂");
      disc(x, 200, 130, 4, C.ink); disc(x, 520, 130, 4, C.ink);
      curgere(x, [[200, 90], [320, 90]], f1, C.acc); curgere(x, [[410, 90], [520, 90]], f1, C.acc);
      curgere(x, [[200, 170], [320, 170]], f2, C.sky); curgere(x, [[410, 170], [520, 170]], f2, C.sky);
      text(x, TR("aceeași tensiune U"), 365, 30, C.acc, "center", "700 13px Inter, sans-serif");
    }
    r.e.textContent = fmt(Re, 2) + OHM; r.i.textContent = fmt(I1, 2) + " A; " + fmt(I2, 2) + " A"; r.u.textContent = fmt(I1 * R1, 2) + " V; " + fmt(I2 * R2, 2) + " V";
  });
};

/* ---------- 5.2 Legea lui Ohm pentru circuitul întreg, puterea și randamentul ---------- */
S.circuitIntreg = (el) => {
  const C = culori(), box = cutie(el, "Simulare: circuitul întreg, puterea și randamentul");
  indemn(box, "Schimbă rezistența exterioară R. Urmărește cum scade tensiunea la borne când crește curentul și pentru ce valoare a lui R puterea din consumator este maximă.");
  const P = panza(box, 640, 270, "Circuit cu sursă, rezistență interioară și consumator, alături de graficul puterii în funcție de rezistența exterioară");
  const r = afisaj(box, [["i", "I = ℰ/(R + r)"], ["u", "U = IR; u = Ir"], ["p", "Puterea P = I²R"], ["e", "Randamentul η"]]);
  const ctl = controale(box, `${rng("e", "ℰ, V", 1.5, 12, 0.5, 6)}${rng("r", "r, Ω", 0.5, 4, 0.5, 1)}${rng("R", "R, Ω", 0, 20, 0.5, 4)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let faza = 0;
  return bucla(P.c, (dt) => {
    const E = +g("e").value, ri = +g("r").value, R = +g("R").value, I = E / (R + ri), U = I * R, P2 = I * I * R, eta = R / (R + ri), x = P.x;
    ["e", "r", "R"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = fmt(+g(k).value, 1)));
    faza += Math.min(I, 8) * 22 * dt;
    x.clearRect(0, 0, 640, 270);
    // circuitul
    fire(x, [[40, 220], [40, 60], [120, 60]], C.ink, 2); fire(x, [[210, 60], [280, 60], [280, 220], [190, 220]], C.ink, 2); fire(x, [[134, 220], [40, 220]], C.ink, 2);
    if (R > 0) rzC(x, 120, 60, 90, C, "R"); else { fire(x, [[120, 60], [210, 60]], C.bad, 3); text(x, TR("scurtcircuit"), 165, 44, C.bad, "center", "800 13px Inter, sans-serif"); }
    batC(x, 122, 220, C); rzC(x, 150, 220, 40, C, null, 14); text(x, "ℰ, r", 150, 252, C.muted, "center", "italic 700 14px 'Times New Roman', serif");
    x.save(); x.setLineDash([4, 4]); x.strokeStyle = C.muted; x.strokeRect(108, 196, 92, 48); x.restore();
    curgere(x, [[110, 220], [40, 220], [40, 60], [120, 60]], faza, C.acc); curgere(x, [[210, 60], [280, 60], [280, 220], [190, 220]], faza, C.acc);
    // graficul P(R)
    const GX = 340, GY = 240, GW = 270, GH = 190, Rm = 20, Pm = E * E / (4 * ri);
    linie(x, GX, GY, GX + GW + 8, GY, C.ink, 1.5); linie(x, GX, GY, GX, GY - GH - 10, C.ink, 1.5);
    text(x, "R, Ω", GX + GW + 6, GY + 18, C.ink, "right", "700 12px Inter, sans-serif"); text(x, "P", GX + 8, GY - GH - 8, C.acc, "left", "italic 700 14px 'Times New Roman', serif");
    for (let k = 0; k <= 20; k += 5) text(x, String(k), GX + k / Rm * GW, GY + 16, C.muted, "center", "600 11px Inter, sans-serif");
    x.save(); x.strokeStyle = C.acc; x.lineWidth = 2.5; x.beginPath();
    for (let k = 0; k <= 200; k++) { const RR = k / 10, pp = E * E * RR / ((RR + ri) * (RR + ri)), X = GX + RR / Rm * GW, Y = GY - pp / Pm * GH * 0.9; k ? x.lineTo(X, Y) : x.moveTo(X, Y); }
    x.stroke(); x.restore();
    x.save(); x.strokeStyle = C.sky; x.lineWidth = 2; x.setLineDash([6, 4]); x.beginPath();
    for (let k = 0; k <= 200; k++) { const RR = k / 10, X = GX + RR / Rm * GW, Y = GY - RR / (RR + ri) * GH * 0.9; k ? x.lineTo(X, Y) : x.moveTo(X, Y); }
    x.stroke(); x.restore(); text(x, "η", GX + GW - 4, GY - GH * 0.9 + 14, C.sky, "right", "italic 700 14px 'Times New Roman', serif");
    const Xm = GX + ri / Rm * GW; linie(x, Xm, GY, Xm, GY - GH * 0.9, C.line, 1, true); text(x, "R = r", Xm, GY - GH * 0.9 - 8, C.muted, "center", "700 11px Inter, sans-serif");
    disc(x, GX + R / Rm * GW, GY - P2 / Pm * GH * 0.9, 6, C.ink);
    r.i.textContent = fmt(I, 2) + " A"; r.u.textContent = fmt(U, 2) + " V; " + fmt(I * ri, 2) + " V"; r.p.textContent = fmt(P2, 2) + " W" + (Math.abs(R - ri) < 0.01 ? " (max)" : ""); r.e.textContent = fmt(100 * eta, 1) + " %";
  });
};

/* ---------- 5.3 Multimetrul digital ---------- */
S.multimetru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: măsurări cu multimetrul digital");
  indemn(box, "În circuit sunt o baterie de 9 V și rezistoarele R₁ = 100 Ω și R₂ = 200 Ω, legate în serie. Alege mărimea, domeniul și locul în care pui sondele, apoi citește ecranul.");
  const P = panza(box, 640, 260, "Circuitul cu baterie și două rezistoare, multimetrul și ecranul lui");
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
  dom(); g("f").onchange = dom;
  let faza = 0;
  return bucla(P.c, (dt) => {
    const f = g("f").value, d = DOM[f][+g("d").value], c = g("c").value, bat = g("b").value === "1", x = P.x;
    let val = null, mes = "", curent = 0, ars = false;
    if (f === "V") {
      if (!bat) { val = 0; mes = TR("Bateria este scoasă: în circuit nu există tensiune."); }
      else if (c === "p") { val = 3; curent = 0.03; mes = TR("Voltmetrul legat în paralel arată tensiunea pe R₁: U₁ = IR₁ = 3 V."); }
      else if (c === "b") { val = 9; curent = 0.03; mes = TR("La bornele bateriei voltmetrul arată tensiunea ei, practic egală cu ℰ."); }
      else { val = 9; mes = TR("Voltmetrul legat în serie are rezistența foarte mare: curentul aproape dispare, iar aparatul arată tensiunea bateriei. Măsurarea este greșită."); }
    } else if (f === "A") {
      if (!bat) { val = 0; mes = TR("Fără baterie prin circuit nu trece curent."); }
      else if (c === "s") { val = 0.03; curent = 0.03; mes = TR("Ampermetrul legat în serie arată curentul din circuit: I = 9 V / 300 Ω = 30 mA."); }
      else if (c === "p") { val = 0.045; curent = 0.045; mes = TR("Greșit! Ampermetrul legat în paralel scurtcircuitează rezistorul R₁, iar curentul crește la 45 mA."); }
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
    x.clearRect(0, 0, 640, 260);
    // circuitul
    fire(x, [[70, 200], [40, 200], [40, 60], [130, 60]], C.ink, 2); fire(x, [[220, 60], [255, 60]], C.ink, 2);
    if (c !== "s") fire(x, [[255, 60], [300, 60]], C.ink, 2);
    fire(x, [[390, 60], [430, 60], [430, 200], [96, 200]], C.ink, 2);
    rzC(x, 130, 60, 90, C, "R₁"); rzC(x, 300, 60, 90, C, "R₂");
    if (bat) batC(x, 72, 200, C); else { fire(x, [[70, 200], [96, 200]], "rgba(0,0,0,0)", 2); text(x, TR("bateria scoasă"), 84, 230, C.muted, "center", "700 12px Inter, sans-serif"); disc(x, 70, 200, 3, C.ink); disc(x, 96, 200, 3, C.ink); }
    if (curent > 0 && !ars) curgere(x, [[60, 200], [40, 200], [40, 60], [130, 60]], faza, C.acc);
    // sondele
    const sp = c === "p" ? [[130, 60], [220, 60]] : c === "b" ? [[70, 200], [96, 200]] : [[255, 60], [300, 60]];
    const M = [560, 150];
    fire(x, [sp[0], [sp[0][0], sp[0][1] + (c === "b" ? 35 : -30)], [M[0] - 14, M[1] + 40]], "#ff6b6b", 2.5);
    fire(x, [sp[1], [sp[1][0], sp[1][1] + (c === "b" ? 35 : -30)], [M[0] + 14, M[1] + 40]], "#cbd5e1", 2.5);
    disc(x, sp[0][0], sp[0][1], 4, "#ff6b6b"); disc(x, sp[1][0], sp[1][1], 4, "#cbd5e1");
    cutieR(x, M[0] - 60, 20, 120, 190, 14, "#f59e0b", null); cutieR(x, M[0] - 52, 28, 104, 174, 10, "#1f2937", null);
    cutieR(x, M[0] - 44, 38, 88, 46, 4, ars ? "#7f1d1d" : "#c7d9c0", null);
    text(x, ecr, M[0] + 38, 72, "#1f2937", "right", "700 24px 'Courier New', monospace");
    text(x, ars ? "" : d[3], M[0] + 40, 100, "#e5e7eb", "right", "700 12px Inter, sans-serif");
    text(x, (f === "O" ? "Ω " : f + "⎓ ") + d[0], M[0], 130, "#facc15", "center", "700 13px Inter, sans-serif");
    r.s.textContent = mes;
  });
};

/* ---------- 5.4 (e) Teoremele lui Kirchhoff ---------- */
S.kirchhoff = (el) => {
  const C = culori(), box = cutie(el, "Simulare: curenții dintr-un circuit ramificat");
  indemn(box, "Schimbă tensiunile electromotoare și rezistențele. Sensurile alese sunt cele din figura temei; dacă un curent iese negativ, săgeata se întoarce.");
  const P = panza(box, 640, 260, "Circuit ramificat cu două surse și trei rezistoare");
  const r = afisaj(box, [["i1", "I₁"], ["i2", "I₂"], ["i3", "I₃"], ["n", "Nodul A: I₁ + I₃ − I₂"]]);
  const ctl = controale(box, `${rng("e1", "ℰ₁, V", 0, 12, 1, 12)}${rng("e2", "ℰ₂, V", 0, 12, 1, 6)}${rng("a", "R₁, Ω", 1, 10, 1, 2)}${rng("b", "R₂, Ω", 1, 10, 1, 4)}${rng("c", "R₃, Ω", 1, 10, 1, 2)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let f1 = 0, f2 = 0, f3 = 0;
  return bucla(P.c, (dt) => {
    const E1 = +g("e1").value, E2 = +g("e2").value, R1 = +g("a").value, R2 = +g("b").value, R3 = +g("c").value, x = P.x;
    ["e1", "e2", "a", "b", "c"].forEach((k) => (ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value));
    const det = (R1 + R2) * (R2 + R3) - R2 * R2, I1 = (E1 * (R2 + R3) - R2 * E2) / det, I3 = ((R1 + R2) * E2 - R2 * E1) / det, I2 = I1 + I3;
    f1 += I1 * 30 * dt; f2 += I2 * 30 * dt; f3 += I3 * 30 * dt;
    x.clearRect(0, 0, 640, 260);
    const XL = 100, XM = 320, XR = 540, YT = 50, YB = 220;
    fire(x, [[XL, YT], [XR, YT]], C.ink, 2); fire(x, [[XL, YB], [XR, YB]], C.ink, 2);
    [XL, XR].forEach((X) => { fire(x, [[X, YT], [X, 95]], C.ink, 2); fire(x, [[X, 111], [X, 140]], C.ink, 2); fire(x, [[X, 190], [X, YB]], C.ink, 2); });
    fire(x, [[XM, YT], [XM, 110]], C.ink, 2); fire(x, [[XM, 160], [XM, YB]], C.ink, 2);
    // sursele (placa lungă + sus) și rezistoarele verticale
    [[XL, "ℰ₁"], [XR, "ℰ₂"]].forEach(([X, et]) => { linie(x, X - 18, 95, X + 18, 95, C.ink, 3); linie(x, X - 10, 111, X + 10, 111, C.ink, 6); text(x, et, X - 26, 108, C.ink, "right", "italic 700 15px 'Times New Roman', serif"); });
    [[XL, 140, "R₁"], [XM, 110, "R₂"], [XR, 140, "R₃"]].forEach(([X, Y, et]) => { cutieR(x, X - 10, Y, 20, 50, 3, "#13233f", C.ink); text(x, et, X + 18, Y + 30, C.ink, "left", "italic 700 15px 'Times New Roman', serif"); });
    disc(x, XM, YT, 5, C.ink); disc(x, XM, YB, 5, C.ink); text(x, "A", XM - 10, YT - 10, C.ink, "right", "700 14px Inter, sans-serif"); text(x, "B", XM - 10, YB + 20, C.ink, "right", "700 14px Inter, sans-serif");
    // curgerea: sensul real al fiecărui curent
    curgere(x, [[XL, YB], [XL, YT], [XM, YT]], f1, C.acc); curgere(x, [[XM, YT], [XM, YB]], f2, C.acc); curgere(x, [[XR, YB], [XR, YT], [XM, YT]], f3, C.acc);
    const sg = (X, Y, v, oriz, et) => {
      const s = v >= 0 ? 1 : -1, L = 22;
      if (oriz) sageata(x, X - s * L * (oriz === "st" ? -1 : 1), Y, X + s * L * (oriz === "st" ? -1 : 1), Y, C.acc, 3); else sageata(x, X, Y - s * L, X, Y + s * L, C.acc, 3);
      text(x, et + " = " + fmt(Math.abs(v), 2) + " A", oriz ? X : X + 18, oriz ? Y - 14 : Y + 4, C.acc, oriz ? "center" : "left", "700 12px Inter, sans-serif");
    };
    sg(210, YT, I1, "dr", "I₁"); sg(430, YT, I3, "st", "I₃"); sg(XM, 80, I2, null, "I₂");
    r.i1.textContent = fmt(I1, 3) + " A"; r.i2.textContent = fmt(I2, 3) + " A"; r.i3.textContent = fmt(I3, 3) + " A"; r.n.textContent = fmt(I1 + I3 - I2, 3) + " A";
  });
};

/* ---------- 5.5 (e) Șuntul și rezistența adițională ---------- */
S.sunt = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lărgirea domeniului de măsurare");
  indemn(box, "Aparatul de bază măsoară cel mult 10 mA și are rezistența de 5 Ω. Alege noul domeniu: simularea calculează rezistorul necesar, iar acul arată ce parte din curent trece prin aparat.");
  const P = panza(box, 640, 250, "Aparatul de măsurat cu șunt sau cu rezistență adițională și scala lui");
  const r = afisaj(box, [["n", "De câte ori crește domeniul n"], ["x", "Rezistorul necesar"], ["a", "Prin aparat"]]);
  const Im = 0.01, R0 = 5, Um = Im * R0;
  const ctl = controale(box, `<label>Folosim aparatul ca <select data-k="m"><option value="A">ampermetru cu șunt</option><option value="V">voltmetru cu rezistență adițională</option></select></label><label>Noul domeniu <select data-k="d"></select></label>${rng("x", "valoarea măsurată, % din domeniu", 0, 100, 5, 60)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const DA = [0.05, 0.1, 0.5, 1, 5], DV = [1, 5, 10, 50, 100];
  const dom = () => { const A = g("m").value === "A"; g("d").innerHTML = (A ? DA : DV).map((v, i) => `<option value="${i}">${A ? fmt(v, 2) + " A" : v + " V"}</option>`).join(""); g("d").value = "1"; };
  dom(); g("m").onchange = dom;
  return bucla(P.c, () => {
    const A = g("m").value === "A", max = (A ? DA : DV)[+g("d").value], n = max / (A ? Im : Um), fr2 = +g("x").value / 100, x = P.x;
    ctl.querySelector('[data-v="x"]').textContent = g("x").value;
    const Rx = A ? R0 / (n - 1) : R0 * (n - 1), ia = fr2 * Im;
    x.clearRect(0, 0, 640, 250);
    // schema
    if (A) {
      fire(x, [[30, 120], [80, 120]], C.ink, 2); fire(x, [[80, 70], [80, 170]], C.ink, 2); fire(x, [[280, 70], [280, 170]], C.ink, 2); fire(x, [[280, 120], [330, 120]], C.ink, 2);
      fire(x, [[80, 70], [165, 70]], C.ink, 2); fire(x, [[195, 70], [280, 70]], C.ink, 2); apC(x, 180, 70, "A", C);
      fire(x, [[80, 170], [135, 170]], C.ink, 2); rzC(x, 135, 170, 90, C, null); fire(x, [[225, 170], [280, 170]], C.ink, 2);
      text(x, "Rș = " + sci(Rx, 3) + OHM, 180, 205, C.acc, "center", "700 13px Inter, sans-serif");
      text(x, "I = " + fmt(fr2 * max, 3) + " A", 40, 104, C.acc, "left", "700 12px Inter, sans-serif");
    } else {
      fire(x, [[30, 120], [70, 120]], C.ink, 2); rzC(x, 70, 120, 110, C, null); fire(x, [[180, 120], [225, 120]], C.ink, 2); apC(x, 240, 120, "V", C); fire(x, [[255, 120], [320, 120]], C.ink, 2);
      text(x, "Rad = " + sci(Rx, 3) + OHM, 125, 98, C.acc, "center", "700 13px Inter, sans-serif");
      linie(x, 30, 160, 320, 160, C.muted, 1.5); text(x, "U = " + fmt(fr2 * max, 2) + " V", 175, 182, C.acc, "center", "700 12px Inter, sans-serif");
    }
    // scala aparatului: cifrele noi sunt de n ori mai mari
    const CX = 490, CY = 210, R = 130, a0 = Math.PI * 1.15, a1 = Math.PI * 1.85;
    x.fillStyle = "#f4f1e8"; x.beginPath(); x.moveTo(CX, CY); x.arc(CX, CY, R + 12, a0 - 0.05, a1 + 0.05); x.closePath(); x.fill();
    for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10, L2 = i % 5 ? 8 : 14; linie(x, CX + (R - L2) * Math.cos(a), CY + (R - L2) * Math.sin(a), CX + R * Math.cos(a), CY + R * Math.sin(a), "#1b2a44", 2);
      if (i % 5 === 0) text(x, fmt(max * i / 10, 2), CX + (R - 30) * Math.cos(a), CY + (R - 30) * Math.sin(a) + 4, "#1b2a44", "center", "700 12px Inter, sans-serif"); }
    text(x, A ? "A" : "V", CX, CY - 40, "#1b2a44", "center", "800 15px Inter, sans-serif");
    const a = a0 + (a1 - a0) * fr2; linie(x, CX, CY, CX + (R - 6) * Math.cos(a), CY + (R - 6) * Math.sin(a), "#c7362b", 2.5); disc(x, CX, CY, 7, "#1b2a44");
    r.n.textContent = fmt(n, 0); r.x.textContent = (A ? "Rș = " : "Rad = ") + sci(Rx, 3) + OHM; r.a.textContent = fmt(ia * 1000, 2) + " mA (" + TR("cel mult") + " 10 mA)";
  });
};

/* ---------- 5.6 (e) Clasa de precizie și alegerea domeniului ---------- */
S.clasaPrecizie = (el) => {
  const C = culori(), box = cutie(el, "Simulare: eroarea unui voltmetru analogic");
  indemn(box, "Alege clasa de precizie și domeniul. Eroarea absolută depinde doar de clasă și de domeniu, dar eroarea relativă a citirii este mai mică când acul deviază mai mult.");
  const P = panza(box, 640, 240, "Scala unui voltmetru analogic cu acul deviat");
  const r = afisaj(box, [["d", "Eroarea absolută ΔU = εUmax"], ["e", "Eroarea relativă a citirii"], ["c", "Valoarea unei diviziuni"]]);
  const ctl = controale(box, `<label>Clasa <select data-k="k"><option value="0.5">0,5</option><option value="1.5">1,5</option><option value="2.5" selected>2,5</option></select></label><label>Domeniul <select data-k="d"><option value="3">3 V</option><option value="15">15 V</option><option value="45">45 V</option></select></label>${rng("u", "U, V", 0.5, 40, 0.1, 2.4)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const k = +g("k").value / 100, Umax = +g("d").value, U = +g("u").value, x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = fmt(U, 1);
    const dU = k * Umax, iese = U > Umax, fr2 = Math.min(U / Umax, 1.04);
    x.clearRect(0, 0, 640, 240);
    const CX = 320, CY = 225, R = 190, a0 = Math.PI * 1.15, a1 = Math.PI * 1.85;
    x.fillStyle = "#f4f1e8"; x.beginPath(); x.moveTo(CX, CY); x.arc(CX, CY, R + 14, a0 - 0.06, a1 + 0.06); x.closePath(); x.fill();
    for (let i = 0; i <= 30; i++) { const a = a0 + (a1 - a0) * i / 30, L2 = i % 5 ? 9 : 16; linie(x, CX + (R - L2) * Math.cos(a), CY + (R - L2) * Math.sin(a), CX + R * Math.cos(a), CY + R * Math.sin(a), "#1b2a44", i % 5 ? 1.5 : 2.2);
      if (i % 10 === 0) text(x, fmt(Umax * i / 30, 1), CX + (R - 34) * Math.cos(a), CY + (R - 34) * Math.sin(a) + 4, "#1b2a44", "center", "700 13px Inter, sans-serif"); }
    // zona de incertitudine în jurul acului
    if (!iese) { const da = (a1 - a0) * dU / Umax, a = a0 + (a1 - a0) * fr2; x.fillStyle = "rgba(255,154,77,.35)"; x.beginPath(); x.moveTo(CX, CY); x.arc(CX, CY, R - 4, a - da, a + da); x.closePath(); x.fill(); }
    text(x, "V", CX, CY - 60, "#1b2a44", "center", "800 18px Inter, sans-serif"); text(x, fmt(100 * k, 1), CX + 60, CY - 30, "#1b2a44", "center", "700 13px Inter, sans-serif");
    const a = a0 + (a1 - a0) * fr2; linie(x, CX, CY, CX + (R - 8) * Math.cos(a), CY + (R - 8) * Math.sin(a), "#c7362b", 2.5); disc(x, CX, CY, 8, "#1b2a44");
    if (iese) text(x, TR("Acul a ieșit din scală: alege un domeniu mai mare."), CX, 30, C.bad, "center", "800 14px Inter, sans-serif");
    r.d.textContent = "± " + fmt(dU, 3) + " V"; r.e.textContent = iese ? "—" : fmt(100 * dU / U, 1) + " %"; r.c.textContent = fmt(Umax / 30, 2) + " V/div";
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
  const C = culori(), box = cutie(el, "Simulare: rezistența unui conductor metalic la încălzire");
  indemn(box, "Alege metalul și încălzește spirala. Rezistența crește liniar cu temperatura, curentul scade și becul luminează mai slab. Compară cu constantanul.");
  const P = panza(box, 640, 260, "Un bec și o spirală metalică legate în serie la o sursă; spirala este încălzită de o flacără");
  const r = afisaj(box, [["r", "R = R₀(1 + αt)"], ["i", "Intensitatea I"], ["k", "R/R₀"]]);
  const MAT = [["cupru", 4.3e-3], ["aluminiu", 3.9e-3], ["wolfram", 4.8e-3], ["oțel", 6e-3], ["constantan", 1e-5]];
  const ctl = controale(box, `<label>Metalul <select data-k="m">${MAT.map(([n, a], i) => `<option value="${i}">${n} (α = ${sci(a)} K⁻¹)</option>`).join("")}</select></label>${rng("r0", "R₀, Ω", 5, 30, 1, 10)}${rng("t", "t, °C", 0, 800, 10, 0)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const Ub = 12, Rb = 10;
  let faza = 0;
  return bucla(P.c, (dt) => {
    const [, a] = MAT[+g("m").value], R0 = +g("r0").value, t = +g("t").value, R = R0 * (1 + a * t), I = Ub / (Rb + R), I0 = Ub / (Rb + R0), x = P.x;
    ctl.querySelector('[data-v="r0"]').textContent = R0; ctl.querySelector('[data-v="t"]').textContent = t;
    faza += I * 50 * dt;
    x.clearRect(0, 0, 640, 260);
    fire(x, [[40, 200], [40, 60], [120, 60]], C.ink, 2); fire(x, [[180, 60], [280, 60], [280, 200], [190, 200]], C.ink, 2); fire(x, [[166, 200], [40, 200]], C.ink, 2);
    batC(x, 162, 200, C); text(x, "12 V", 168, 236, C.muted, "center", "700 12px Inter, sans-serif");
    // becul: strălucirea crește cu puterea
    const pw = Math.min(1, (I * I * Rb) / (I0 * I0 * Rb)), gl = x.createRadialGradient(150, 60, 3, 150, 60, 40);
    gl.addColorStop(0, `rgba(255,230,140,${0.25 + 0.7 * pw})`); gl.addColorStop(1, "rgba(255,200,60,0)"); x.fillStyle = gl; x.beginPath(); x.arc(150, 60, 40, 0, PI2); x.fill();
    disc(x, 150, 60, 16, `rgba(255,${200 + 40 * pw},${90 + 60 * pw},${0.35 + 0.6 * pw})`); x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.arc(150, 60, 16, 0, PI2); x.stroke();
    // spirala, colorată după temperatură
    const cul = t < 400 ? "#c0c7d4" : `rgb(255,${Math.max(60, 200 - (t - 400) / 3)},${Math.max(20, 120 - (t - 400) / 4)})`;
    x.save(); x.strokeStyle = cul; x.lineWidth = 3; x.beginPath(); for (let k = 0; k <= 60; k++) { const yy = 90 + k * 1.5, xx = 280 + 12 * Math.sin(k * 0.8); k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); x.restore();
    if (t > 0) { const h = 10 + Math.min(30, t / 25); x.fillStyle = "rgba(255,160,40,.85)"; x.beginPath(); x.moveTo(266, 200); x.quadraticCurveTo(280, 200 - h * 2, 294, 200); x.fill(); }
    text(x, "R", 306, 140, C.ink, "left", "italic 700 16px 'Times New Roman', serif");
    curgere(x, [[40, 200], [40, 60], [134, 60]], faza, C.acc); curgere(x, [[166, 60], [280, 60], [280, 90]], faza, C.acc);
    // graficul R(t)
    const Rm = 30 * (1 + 6e-3 * 800);
    graf6(x, C, { X: 360, Y: 230, W: 250, H: 190, xm: 800, ym: Rm, f: (u) => R0 * (1 + a * u), et: ["t, °C", "R, Ω"], pt: [t, R] });
    r.r.textContent = fmt(R, 2) + OHM; r.i.textContent = fmt(I, 3) + " A"; r.k.textContent = fmt(R / R0, 3);
  });
};

/* ---------- 6.1* Supraconductibilitatea ---------- */
S.supra = (el) => {
  const C = culori(), box = cutie(el, "Simulare: trecerea mercurului în starea supraconductoare");
  indemn(box, "Răcește proba de mercur. La temperatura critică rezistența devine zero, iar câmpul magnetic este respins: magnetul plutește deasupra probei.");
  const P = panza(box, 640, 250, "Graficul rezistenței mercurului în funcție de temperatură și un magnet deasupra unei probe răcite");
  const r = afisaj(box, [["t", "Temperatura T"], ["r", "Rezistența R"], ["s", "Starea"]]);
  const ctl = controale(box, `${rng("t", "T, K", 1, 10, 0.05, 8)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), TC = 4.15, Rn = (T) => 0.08 + 0.006 * T * T;
  let h = 0, ts = 0;
  return bucla(P.c, (dt) => {
    const T = +g("t").value, sup = T < TC, R = sup ? 0 : Rn(T), x = P.x; ts += dt;
    ctl.querySelector('[data-v="t"]').textContent = fmt(T, 2);
    x.clearRect(0, 0, 640, 250);
    graf6(x, C, { X: 50, Y: 220, W: 290, H: 170, xm: 10, ym: Rn(10), f: (u) => (u < TC ? 0 : Rn(u)), et: ["T, K", "R, Ω"], pt: [T, R] });
    const tcx = 50 + TC / 10 * 290; linie(x, tcx, 220, tcx, 50, C.line, 1, true); text(x, "Tc = 4,15 K", tcx, 42, C.sky, "center", "700 12px Inter, sans-serif");
    // proba și magnetul
    h += ((sup ? 46 : 0) - h) * Math.min(1, dt * 3);
    cutieR(x, 420, 170, 170, 30, 8, sup ? "rgba(90,209,239,.35)" : "rgba(255,255,255,.08)", C.ink);
    text(x, TR("mercur"), 505, 190, C.ink, "center", "700 12px Inter, sans-serif");
    const my = 152 - h + (sup ? Math.sin(ts * 2) * 2 : 0);
    linie(x, 505, 20, 505, my - 16, sup ? "rgba(190,210,255,.25)" : C.ink, 1.5, sup);
    cutieR(x, 480, my - 16, 25, 30, 3, "#ff8f80", null); cutieR(x, 505, my - 16, 25, 30, 3, "#5aa8ff", null);
    text(x, "N", 492, my + 4, "#fff", "center", "800 12px Inter, sans-serif"); text(x, "S", 517, my + 4, "#fff", "center", "800 12px Inter, sans-serif");
    if (sup) text(x, TR("magnetul levitează"), 505, 236, C.ok, "center", "700 12px Inter, sans-serif");
    r.t.textContent = fmt(T, 2) + " K"; r.r.textContent = sup ? "0" : fmt(R, 3) + OHM; r.s.textContent = TR(sup ? "supraconductoare" : "normală");
  });
};

/* ---------- 6.2 Termistorul și fotorezistorul ---------- */
S.semicond = (el) => {
  const C = culori(), box = cutie(el, "Simulare: termistorul, fotorezistorul și conductorul metalic");
  indemn(box, "Alege elementul din circuit, apoi schimbă temperatura și iluminarea. Urmărește indicația ampermetrului și numărul de purtători liberi.");
  const P = panza(box, 640, 240, "Un circuit cu sursă, ampermetru și un element semiconductor sau metalic, încălzit sau iluminat");
  const r = afisaj(box, [["r", "Rezistența R"], ["i", "Intensitatea I"]]);
  const ctl = controale(box, `<label>Elementul <select data-k="e"><option value="0">termistor</option><option value="1">fotorezistor</option><option value="2">fir metalic</option></select></label>${rng("t", "t, °C", -20, 120, 5, 20)}${rng("l", "Iluminarea, %", 0, 100, 5, 0)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), U = 6;
  const P0 = []; for (let i = 0; i < 60; i++) P0.push([Math.random(), Math.random(), Math.random() * PI2]);
  let faza = 0;
  return bucla(P.c, (dt) => {
    const e = +g("e").value, t = +g("t").value, L = +g("l").value, T = t + 273, x = P.x;
    ctl.querySelector('[data-v="t"]').textContent = t; ctl.querySelector('[data-v="l"]').textContent = L;
    const R = e === 0 ? 1000 * Math.exp(3500 * (1 / T - 1 / 298)) : e === 1 ? 100000 / (1 + 0.49 * L) * Math.exp(1500 * (1 / T - 1 / 298)) : 100 * (1 + 0.004 * t);
    const I = U / R, nr = e === 2 ? 60 : Math.max(2, Math.min(60, Math.round(60 * Math.log10(1 + 2000 / R) / Math.log10(3)))); faza += Math.min(1, I * 200) * 40 * dt;
    x.clearRect(0, 0, 640, 240);
    fire(x, [[60, 190], [60, 60], [230, 60]], C.ink, 2); fire(x, [[470, 60], [580, 60], [580, 190], [326, 190]], C.ink, 2); fire(x, [[282, 190], [60, 190]], C.ink, 2);
    batC(x, 290, 190, C); text(x, "6 V", 298, 226, C.muted, "center", "700 12px Inter, sans-serif"); apC(x, 580, 125, "mA", C);
    cutieR(x, 230, 30, 240, 60, 10, e === 2 ? "rgba(203,213,225,.25)" : "rgba(126,224,245,.15)", C.ink);
    text(x, TR(["termistor", "fotorezistor", "fir metalic"][e]), 350, 22, C.muted, "center", "700 12px Inter, sans-serif");
    P0.slice(0, nr).forEach((p) => { p[2] += dt * 4; const xx = 240 + 220 * ((p[0] + faza / 220) % 1), yy = 40 + 40 * p[1] + Math.sin(p[2]) * 3; disc(x, xx, yy, 3.2, "#5aa8ff"); });
    if (L > 0) for (let k = 0; k < 5; k++) sageata(x, 250 + k * 45, 130, 268 + k * 45, 98, `rgba(255,214,102,${0.3 + L / 150})`, 2.5);
    if (t > 40) { const h = Math.min(26, (t - 30) / 3); x.fillStyle = "rgba(255,140,40,.8)"; x.beginPath(); x.moveTo(420, 132); x.quadraticCurveTo(436, 132 - h * 2, 452, 132); x.fill(); }
    if (t < 0) text(x, "❄", 436, 130, C.sky, "center", "700 18px Inter, sans-serif");
    curgere(x, [[60, 190], [60, 60], [230, 60]], faza, C.acc); curgere(x, [[470, 60], [580, 60], [580, 190], [326, 190]], faza, C.acc);
    r.r.textContent = (R >= 1e4 ? sci(R, 2) : fmt(R, R < 100 ? 1 : 0)) + OHM; r.i.textContent = (I * 1000 < 0.01 ? sci(I * 1000, 2) : fmt(I * 1000, 2)) + " mA";
  });
};

/* ---------- 6.2* Dioda semiconductoare ---------- */
S.dioda = (el) => {
  const C = culori(), box = cutie(el, "Simulare: joncțiunea p–n în sens direct și în sens invers");
  indemn(box, "Schimbă polaritatea sursei și tensiunea. În sens direct stratul de baraj se îngustează și curentul crește repede; în sens invers stratul se lărgește și curentul aproape lipsește.");
  const P = panza(box, 640, 250, "O joncțiune p–n conectată la o sursă reglabilă și caracteristica ei curent-tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["s", "Sensul"]]);
  const ctl = controale(box, `<button class="btn" data-k="p">Inversează polaritatea</button>${rng("u", "|U|, V", 0, 1, 0.02, 0.5)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let dir = true, faza = 0;
  g("p").onclick = () => { dir = !dir; };
  const Id = (u) => 1e-9 * (Math.exp(u / 0.045) - 1);
  return bucla(P.c, (dt) => {
    const a = +g("u").value, U = dir ? a : -a * 10, I = Math.min(0.5, Id(U)), x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = fmt(dir ? a : a * 10, 2);
    faza += Math.min(1, Math.max(0, I) * 20) * 60 * dt;
    x.clearRect(0, 0, 640, 250);
    const w = dir ? Math.max(3, 16 - a * 16) : 16 + a * 22;
    cutieR(x, 40, 70, 130, 70, 6, "rgba(255,143,128,.15)", C.ink); cutieR(x, 170, 70, 130, 70, 6, "rgba(90,168,255,.15)", C.ink);
    x.fillStyle = "rgba(245,158,11,.4)"; x.fillRect(170 - w, 70, 2 * w, 70);
    text(x, "p", 52, 62, "#ff9b8f", "center", "800 15px Inter, sans-serif"); text(x, "n", 288, 62, "#8fc2ff", "center", "800 15px Inter, sans-serif");
    for (let i = 0; i < 6; i++) { const xx = 52 + (i * 19 + (dir ? faza * 0.4 : 0)) % Math.max(10, 118 - w), yy = 88 + (i % 2) * 30; x.strokeStyle = "#ff9b8f"; x.lineWidth = 2; x.beginPath(); x.arc(xx, yy, 5, 0, PI2); x.stroke(); }
    for (let i = 0; i < 6; i++) { const xx = 288 - (i * 19 + (dir ? faza * 0.4 : 0)) % Math.max(10, 118 - w), yy = 88 + ((i + 1) % 2) * 30; disc(x, xx, yy, 5, "#5aa8ff"); }
    fire(x, [[40, 105], [20, 105], [20, 210], [150, 210]], C.ink, 2); fire(x, [[300, 105], [320, 105], [320, 210], [180, 210]], C.ink, 2);
    if (dir) batC(x, 156, 210, C); else { linie(x, 168, 192, 168, 228, C.ink, 3); linie(x, 156, 200, 156, 220, C.ink, 6); text(x, "+", 178, 190, "#ff9b8f", "center", "900 13px Inter, sans-serif"); }
    if (I > 1e-4) curgere(x, [[150, 210], [20, 210], [20, 105], [40, 105]], faza, C.acc);
    graf6(x, C, { X: 470, Y: 160, W: 150, H: 130, x0: -1, xm: 1, ym: 0.5, f: (u) => (u < 0 ? 0 : Id(u)), et: ["U", "I"], pt: [Math.max(-1, U / 10), Math.max(0, I)] });
    linie(x, 395, 160, 470, 160, C.ink, 1.5);
    r.u.textContent = (U < 0 ? "−" : "") + fmt(Math.abs(U), 2) + " V"; r.i.textContent = I < 1e-6 ? TR("practic zero") : fmt(I * 1000, 1) + " mA"; r.s.textContent = TR(dir ? "direct" : "invers");
  });
};

/* ---------- 6.3 Electroliza ---------- */
const ELECTROLITI = [["CuSO₄ (cupru, n = 2)", 0.064, 2, "#c87533"], ["AgNO₃ (argint, n = 1)", 0.108, 1, "#d6dde8"], ["ZnSO₄ (zinc, n = 2)", 0.0654, 2, "#9ca3af"], ["NiSO₄ (nichel, n = 2)", 0.0587, 2, "#b8c4b0"]];
S.electroliza = (el) => {
  const C = culori(), box = cutie(el, "Simulare: electroliza unei soluții de sare");
  indemn(box, "Alege soluția și intensitatea curentului, apoi pornește electroliza. Ionii pozitivi merg spre catod, cei negativi spre anod, iar pe catod se depune metal.");
  const P = panza(box, 640, 260, "O baie electrolitică cu anod și catod; ionii se deplasează spre electrozi, iar pe catod se depune un strat de metal");
  const r = afisaj(box, [["t", "Timpul t"], ["q", "Sarcina q = It"], ["m", "Masa depusă m"]]);
  const ctl = controale(box, `<label>Soluția <select data-k="s">${ELECTROLITI.map((e, i) => `<option value="${i}">${e[0]}</option>`).join("")}</select></label>${rng("i", "I, A", 0.5, 5, 0.5, 2)}<button class="btn" data-k="p">Pornește</button><button class="btn alt" data-k="z">De la zero</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let merge = false, t = 0, q = 0;
  const IONI = []; for (let i = 0; i < 28; i++) IONI.push([200 + Math.random() * 240, 110 + Math.random() * 120, i % 2 ? 1 : -1, Math.random() * PI2]);
  g("p").onclick = () => { merge = !merge; g("p").textContent = TR(merge ? "Oprește" : "Pornește"); };
  g("z").onclick = () => { t = 0; q = 0; }; g("s").onchange = () => { t = 0; q = 0; };
  return bucla(P.c, (dt) => {
    const [, M, n, col] = ELECTROLITI[+g("s").value], I = +g("i").value, k = M / (FARADAY * n), x = P.x;
    ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1);
    if (merge) { t += dt * 60; q += I * dt * 60; }   // un minut pe secundă
    const m = k * q;
    x.clearRect(0, 0, 640, 260);
    cutieR(x, 150, 90, 340, 150, 10, "rgba(90,168,255,.18)", C.ink);
    cutieR(x, 170, 70, 22, 150, 3, "#d9473a", null); cutieR(x, 448, 70, 22, 150, 3, "#2f6fd6", null);
    const st = Math.min(10, 1 + m * 400); x.fillStyle = col; x.fillRect(448 - st, 90, st, 128);
    fire(x, [[181, 70], [181, 30], [312, 30]], C.ink, 2); batC(x, 314, 30, C); fire(x, [[326, 30], [459, 30], [459, 70]], C.ink, 2);
    text(x, TR("anod (+)"), 181, 254, "#ff9b8f", "center", "700 12px Inter, sans-serif"); text(x, TR("catod (−)"), 459, 254, "#8fc2ff", "center", "700 12px Inter, sans-serif");
    IONI.forEach((o) => {
      o[3] += dt * 5; if (merge) o[0] += o[2] * I * 14 * dt; o[1] += Math.sin(o[3]) * 0.4;
      if (o[0] > 440) o[0] = 200; if (o[0] < 200) o[0] = 440; o[1] = Math.max(104, Math.min(232, o[1]));
      disc(x, o[0], o[1], 7, o[2] > 0 ? "#d9473a" : "#2f6fd6"); text(x, o[2] > 0 ? "+" : "−", o[0], o[1] + 4, "#fff", "center", "900 10px Inter, sans-serif");
    });
    text(x, "k = M/(Fn) = " + sci(k, 3) + " kg/C", 560, 120, C.muted, "center", "700 12px Inter, sans-serif");
    r.t.textContent = fmt(t / 60, 1) + " min"; r.q.textContent = fmt(q, 0) + " C"; r.m.textContent = fmt(m * 1000, 3) + " g";
  });
};

/* ---------- 6.4 și 6.9 Descărcarea electrică în gaze ---------- */
S.descarcare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: descărcarea electrică într-un gaz");
  indemn(box, "Pornește sau oprește ionizatorul și mărește tensiunea dintre electrozi. Urmărește când descărcarea este neautonomă și când devine autonomă.");
  const P = panza(box, 640, 260, "Un tub cu gaz și doi electrozi, un ionizator și graficul intensității curentului în funcție de tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["d", "Descărcarea"]]);
  const ctl = controale(box, `<label><input type="checkbox" data-k="z" checked> Ionizatorul pornit</label>${rng("u", "U, V", 0, 1000, 10, 300)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), UC = 720, IS = 2;
  const curent = (U, ion) => { const nea = ion ? IS * Math.tanh(U / 140) : 0; return U >= UC ? IS * Math.exp((U - 600) / 60) : U > 600 ? nea * Math.exp((U - 600) / 60) : nea; };
  const PT = []; for (let i = 0; i < 40; i++) PT.push([Math.random(), Math.random(), i % 3 ? -1 : 1]);
  return bucla(P.c, (dt) => {
    const U = +g("u").value, ion = g("z").checked, I = curent(U, ion), aut = U > UC, x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = U;
    x.clearRect(0, 0, 640, 260);
    cutieR(x, 30, 70, 250, 110, 50, aut ? "rgba(196,132,252,.28)" : "rgba(255,255,255,.06)", C.ink);
    cutieR(x, 50, 90, 12, 70, 2, "#2f6fd6", null); cutieR(x, 248, 90, 12, 70, 2, "#d9473a", null);
    text(x, "C", 56, 84, C.ink, "center", "700 12px Inter, sans-serif"); text(x, "A", 254, 84, C.ink, "center", "700 12px Inter, sans-serif");
    if (ion) { for (let k = 0; k < 4; k++) sageata(x, 110 + k * 30, 230, 120 + k * 30, 186, "rgba(255,214,102,.7)", 2); text(x, TR("ionizator"), 155, 248, "#ffd666", "center", "700 12px Inter, sans-serif"); }
    const nv = Math.min(40, Math.round(ion || aut ? 8 + Math.min(32, I * 6) : 0)), v = U / 1000;
    PT.slice(0, nv).forEach((p) => { p[0] += (p[2] < 0 ? 1.5 : -0.5) * (0.2 + v) * dt; if (p[0] > 1) p[0] = 0; if (p[0] < 0) p[0] = 1; disc(x, 70 + 170 * p[0], 96 + 58 * p[1], p[2] > 0 ? 4.5 : 3, p[2] > 0 ? "#ff8f80" : "#5aa8ff"); });
    const G = graf6(x, C, { X: 340, Y: 230, W: 270, H: 190, xm: 1000, ym: 8, f: (u) => curent(u, ion), et: ["U, V", "I, μA"], pt: [U, Math.min(8, I)] });
    linie(x, G.px(UC), 230, G.px(UC), 40, C.line, 1, true); text(x, TR("autonomă"), G.px(UC) + 6, 52, "#c084fc", "left", "700 11px Inter, sans-serif");
    r.u.textContent = U + " V"; r.i.textContent = I < 0.005 ? "0" : (I > 99 ? ">99" : fmt(I, 2)) + " μA";
    r.d.textContent = TR(aut ? "autonomă" : ion ? (U > 400 ? "neautonomă, saturație" : "neautonomă") : "nu există");
  });
};

/* ---------- 6.5 Dioda cu vid ---------- */
S.diodaVid = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dioda cu vid");
  indemn(box, "Schimbă tensiunea dintre anod și catod și temperatura catodului. Curentul trece doar când anodul este pozitiv și nu poate depăși valoarea de saturație.");
  const P = panza(box, 640, 260, "O diodă cu vid cu catod încălzit și anod; norul de electroni și caracteristica curent-tensiune");
  const r = afisaj(box, [["u", "Tensiunea U"], ["i", "Intensitatea I"], ["s", "Curentul de saturație Iₛ"]]);
  const TT = [["1800 K", 8], ["2000 K", 16], ["2200 K", 30]];
  const ctl = controale(box, `${rng("u", "U, V", -20, 160, 2, 40)}<label>Catodul <select data-k="t">${TT.map((t, i) => `<option value="${i}"${i === 1 ? " selected" : ""}>${t[0]}</option>`).join("")}</select></label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const Iu = (u, Is) => (u <= -1.5 ? 0 : Math.min(Is, u <= 0 ? 0.05 * (u + 1.5) / 1.5 : 0.05 + 0.025 * Math.pow(u, 1.5)));
  const E = []; for (let i = 0; i < 30; i++) E.push([Math.random(), Math.random() * PI2, Math.random()]);
  return bucla(P.c, (dt) => {
    const U = +g("u").value, [, Is] = TT[+g("t").value], I = Iu(U, Is), x = P.x;
    ctl.querySelector('[data-v="u"]').textContent = U;
    x.clearRect(0, 0, 640, 260);
    cutieR(x, 30, 30, 260, 200, 90, "rgba(255,255,255,.04)", C.line);
    x.strokeStyle = C.ink; x.lineWidth = 6; x.strokeRect(80, 70, 160, 120);
    const nt = +g("t").value; x.save(); x.strokeStyle = ["#ff8a3d", "#ffb347", "#ffd27a"][nt]; x.lineWidth = 4; x.beginPath(); for (let k = 0; k <= 8; k++) { const yy = 60 + k * 17, xx = 160 + (k % 2 ? 8 : -8); k ? x.lineTo(xx, yy) : x.moveTo(160, 60); } x.stroke(); x.restore();
    const nnor = 10 + nt * 8;
    E.slice(0, nnor).forEach((e) => {
      if (U > 0 && I > 0) { e[0] += dt * (0.4 + U / 120); if (e[0] > 1) e[0] = 0; }
      const rad = 14 + (U > 0 ? e[0] * 62 : 18 * e[2]), a = e[1] + (U > 0 ? 0 : Math.sin(performance.now() / 600 + e[1]) * 0.3);
      disc(x, 160 + rad * Math.cos(a), 130 + Math.max(-55, Math.min(55, rad * Math.sin(a))), 3, "#5aa8ff");
    });
    text(x, "A " + (U >= 0 ? "(+)" : "(−)"), 245, 62, C.ink, "left", "700 12px Inter, sans-serif"); text(x, "C", 172, 56, "#ffb347", "left", "700 12px Inter, sans-serif");
    graf6(x, C, { X: 360, Y: 230, W: 250, H: 180, x0: -20, xm: 160, ym: 32, f: (u) => Iu(u, Is), et: ["U, V", "I, mA"], pt: [U, I] });
    r.u.textContent = U + " V"; r.i.textContent = I < 0.001 ? "0" : fmt(I, 2) + " mA"; r.s.textContent = fmt(Is, 0) + " mA" + (I >= Is ? " · " + TR("saturație") : "");
  });
};

/* ---------- 6.5* Tubul cu fascicul electronic ---------- */
S.tubCatodic = (el) => {
  const C = culori(), box = cutie(el, "Simulare: devierea fasciculului de electroni");
  indemn(box, "Schimbă tensiunile dintre plăcile de deviere. Electronii sunt atrași de placa cu potențialul mai mare, iar spotul luminos se deplasează pe ecran.");
  const P = panza(box, 640, 250, "Tubul cu fascicul electronic: tunul electronic, plăcile de deviere și ecranul cu spotul luminos");
  const r = afisaj(box, [["y", "Devierea pe verticală"], ["x", "Devierea pe orizontală"]]);
  const ctl = controale(box, `${rng("v", "U pe plăcile PV, V", -100, 100, 5, 40)}${rng("o", "U pe plăcile PO, V", -100, 100, 5, 0)}<label><input type="checkbox" data-k="b"> Baleiaj pe orizontală</label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const urma = []; let ts = 0;
  return bucla(P.c, (dt) => {
    ts += dt;
    const Uv = +g("v").value, Uo0 = +g("o").value, Uo = g("b").checked ? 100 * (((ts * 0.8) % 1) * 2 - 1) : Uo0, x = P.x;
    ctl.querySelector('[data-v="v"]').textContent = Uv; ctl.querySelector('[data-v="o"]').textContent = Uo0;
    const dy = -Uv * 0.8, dz = Uo * 0.8;
    x.clearRect(0, 0, 640, 250);
    x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(20, 105); x.lineTo(300, 105); x.lineTo(440, 25); x.lineTo(440, 225); x.lineTo(300, 145); x.lineTo(20, 145); x.closePath(); x.stroke();
    linie(x, 30, 125, 40, 125, "#ffb347", 3); cutieR(x, 50, 113, 26, 24, 3, null, C.ink); cutieR(x, 88, 113, 24, 24, 3, null, C.ink); cutieR(x, 124, 110, 34, 30, 3, null, C.ink);
    linie(x, 180, 112, 220, 112, Uv >= 0 ? "#ff8f80" : "#5aa8ff", 5); linie(x, 180, 138, 220, 138, Uv >= 0 ? "#5aa8ff" : "#ff8f80", 5); text(x, "PV", 200, 100, C.muted, "center", "700 11px Inter, sans-serif");
    cutieR(x, 236, 112, 12, 10, 2, Uo >= 0 ? "#ff8f80" : "#5aa8ff", null); cutieR(x, 252, 128, 12, 10, 2, Uo >= 0 ? "#5aa8ff" : "#ff8f80", null); text(x, "PO", 250, 160, C.muted, "center", "700 11px Inter, sans-serif");
    x.save(); x.strokeStyle = "rgba(90,209,239,.8)"; x.lineWidth = 2; x.beginPath(); x.moveTo(40, 125); x.lineTo(200, 125); x.quadraticCurveTo(260, 125 + dy * 0.12, 438, 125 + dy); x.stroke(); x.restore();
    // ecranul văzut din față
    cutieR(x, 470, 25, 150, 200, 12, "rgba(95,227,154,.08)", C.ink);
    const sx = 545 + dz * 0.75, sy = 125 + dy;
    if (g("b").checked) { urma.push([sx, sy]); if (urma.length > 40) urma.shift(); urma.forEach(([a, b], i) => disc(x, a, b, 2, `rgba(95,227,154,${i / 40})`)); } else urma.length = 0;
    const gl = x.createRadialGradient(sx, sy, 1, sx, sy, 14); gl.addColorStop(0, "rgba(180,255,210,1)"); gl.addColorStop(1, "rgba(95,227,154,0)"); x.fillStyle = gl; x.beginPath(); x.arc(sx, sy, 14, 0, PI2); x.fill();
    text(x, TR("ecranul"), 545, 244, C.muted, "center", "700 12px Inter, sans-serif");
    r.y.textContent = (dy <= 0 ? TR("în sus") : TR("în jos")) + " " + fmt(Math.abs(dy) / 10, 1) + " cm"; r.x.textContent = (dz >= 0 ? TR("spre dreapta") : TR("spre stânga")) + " " + fmt(Math.abs(dz) * 0.75 / 10, 1) + " cm";
  });
};

/* ---------- 6.8 Galvanostegia: legile lui Faraday ---------- */
S.galvanizare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: acoperirea unui obiect cu un strat de metal");
  indemn(box, "Alege metalul, intensitatea curentului și durata. Masa depusă este m = kIt, iar grosimea stratului se află din masă, densitate și aria suprafeței (50 cm²).");
  const P = panza(box, 640, 220, "Un obiect, legat la catod, pe care se depune un strat de metal");
  const r = afisaj(box, [["k", "k = M/(Fn)"], ["m", "Masa m = kIt"], ["h", "Grosimea stratului"]]);
  const MET = [["cupru", 0.064, 2, 8900, "#c87533"], ["argint", 0.108, 1, 10500, "#d6dde8"], ["nichel", 0.0587, 2, 8900, "#b8c4b0"], ["crom", 0.052, 3, 7200, "#a5b4c8"], ["aur", 0.197, 3, 19300, "#f5c542"]];
  const ctl = controale(box, `<label>Metalul <select data-k="m">${MET.map((m, i) => `<option value="${i}">${m[0]}</option>`).join("")}</select></label>${rng("i", "I, A", 0.5, 5, 0.5, 2)}${rng("t", "t, min", 5, 120, 5, 30)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), Sa = 50e-4;
  return bucla(P.c, () => {
    const [, M, n, rho, col] = MET[+g("m").value], I = +g("i").value, t = +g("t").value * 60, k = M / (FARADAY * n), m = k * I * t, h = m / (rho * Sa), x = P.x;
    ctl.querySelector('[data-v="i"]').textContent = fmt(I, 1); ctl.querySelector('[data-v="t"]').textContent = +g("t").value;
    x.clearRect(0, 0, 640, 220);
    cutieR(x, 120, 70, 400, 130, 10, "rgba(90,168,255,.18)", C.ink);
    cutieR(x, 160, 50, 22, 130, 3, col, null); text(x, TR("anod din") + " " + TR(MET[+g("m").value][0]), 171, 214, C.muted, "center", "700 12px Inter, sans-serif");
    // obiectul (o cheie) la catod
    const st = Math.min(8, 1 + h * 1e5);
    x.save(); x.fillStyle = "#6b7280"; x.strokeStyle = col; x.lineWidth = st; x.beginPath(); x.arc(420, 110, 26, 0, PI2); x.moveTo(420, 136); x.rect(414, 136, 12, 50); x.fill(); x.stroke(); x.restore();
    fire(x, [[171, 50], [171, 24], [300, 24]], C.ink, 2); batC(x, 302, 24, C); fire(x, [[314, 24], [420, 24], [420, 84]], C.ink, 2);
    text(x, TR("obiectul (catod)"), 420, 214, C.muted, "center", "700 12px Inter, sans-serif");
    r.k.textContent = sci(k, 3) + " kg/C"; r.m.textContent = fmt(m * 1000, 3) + " g"; r.h.textContent = fmt(h * 1e6, 1) + " μm";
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

S.campB = (el) => {
  const C = culori(), box = cutie(el, "Simulare: câmpul magnetic al conductorului parcurs de curent");
  indemn(box, "Privește conductorul de sus. Pornește curentul, schimbă-i sensul și trage busola mare prin jur.");
  const P = panza(box, 640, 300, "Conductor perpendicular pe desen, înconjurat de busole");
  const r = afisaj(box, [["I", "Intensitatea curentului I"], ["r", "Distanța r"], ["B", "Inducția magnetică B"]]);
  const ctl = controale(box, `${rng("I", "I, A", 0, 30, 1, 15)}<button class="btn alt" data-k="s">Schimbă sensul curentului</button>`);
  const SI = ctl.querySelector('[data-k="I"]');
  let sens = 1, pr = [420, 150];             // sens 1: curentul iese din desen (spre noi)
  ctl.querySelector('[data-k="s"]').onclick = () => { sens = -sens; };
  const CX = 320, CY = 150, PXM = 1000;      // 100 px = 10 cm
  tragere(P, { start: (a, b) => Math.hypot(a - pr[0], b - pr[1]) < 26, muta: (a, b) => { pr = [Math.max(20, Math.min(620, a)), Math.max(20, Math.min(280, b))]; }, lasa: () => {} });
  const unghi = (px, py, I) => { if (!I) return -Math.PI / 2; const a = Math.atan2(py - CY, px - CX); return a - sens * Math.PI / 2; };
  return bucla(P.c, () => {
    const I = +SI.value; ctl.querySelector('[data-v="I"]').textContent = I;
    const x = P.x; x.clearRect(0, 0, 640, 300);
    if (I) [50, 95, 140].forEach((R) => { x.strokeStyle = "rgba(126,224,245,.28)"; x.lineWidth = 1.5; x.beginPath(); x.arc(CX, CY, R, 0, PI2); x.stroke();
      const a = Math.PI / 4, px = CX + R * Math.cos(a), py = CY + R * Math.sin(a), t = a - sens * Math.PI / 2; sageata(x, px, py, px + 14 * Math.cos(t), py + 14 * Math.sin(t), C.sky, 2); });
    for (let i = 0; i < 12; i++) for (const R of [70, 120]) { const a = i * PI2 / 12 + (R > 100 ? 0.26 : 0), px = CX + R * Math.cos(a), py = CY + R * Math.sin(a); busola(x, px, py, unghi(px, py, I), 10); }
    sfera(x, CX, CY, 16, "#ffcf9a", "#b8601c");
    if (sens > 0) disc(x, CX, CY, 4, "#1b1b1b"); else { linie(x, CX - 7, CY - 7, CX + 7, CY + 7, "#1b1b1b", 3); linie(x, CX + 7, CY - 7, CX - 7, CY + 7, "#1b1b1b", 3); }
    busola(x, pr[0], pr[1], unghi(pr[0], pr[1], I), 20);
    const d = Math.max(16, Math.hypot(pr[0] - CX, pr[1] - CY)) / PXM, B = I ? MU0 * I / (PI2 * d) : 0;
    text(x, TR(sens > 0 ? "curentul iese din desen" : "curentul intră în desen"), 16, 288, C.muted, "left", "600 13px Inter, sans-serif");
    r.I.textContent = I + " A"; r.r.textContent = fmt(d * 100, 1) + " cm"; r.B.textContent = B ? sci(B) + " T" : "0 T";
  });
};


/* ---------- 1.3 Particula încărcată în câmp magnetic sau electric (preluată din manualul clasei a IX-a) ---------- */
S.lorentz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: particula încărcată în câmp magnetic și în câmp electric");
  indemn(box, "Alege câmpul și particula, apoi lansează particula și urmărește forța care o deviază.");
  const P = panza(box, 640, 320, "O particulă încărcată intră într-un câmp și își schimbă direcția mișcării");
  const r = afisaj(box, [["q", "Sarcina particulei"], ["v", "Viteza υ"], ["c", "Câmpul"], ["F", "Forța F"]]);
  const ctl = controale(box, `<label>Câmpul <select data-k="m"><option value="b">magnetic (intră în desen)</option><option value="e">electric (între plăci)</option></select></label>
    <label>Particula <select data-k="p"><option value="1">proton</option><option value="-1">electron</option></select></label>
    ${rng("v", "υ, ·10⁶ m/s", 1, 5, 1, 3)}<span data-k="sb">${rng("B", "B, T", 0.01, 0.1, 0.01, 0.05)}</span><span data-k="se" hidden>${rng("E", "E, ·10⁴ N/C", 1, 5, 1, 2)}</span>
    <button class="btn" data-k="l">Lansează</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const lans = () => ({ x: 20, y: 160, vx: 1, vy: 0, urma: [], gata: 0 });
  let pt = lans();
  g("m").onchange = () => { g("sb").hidden = g("m").value !== "b"; g("se").hidden = g("m").value === "b"; pt = lans(); };
  g("p").onchange = () => { pt = lans(); }; g("l").onclick = () => { pt = lans(); };
  const SP = 150;       // viteza pe desen, px/s
  return bucla(P.c, (dt) => {
    const mag = g("m").value === "b", q = +g("p").value, v = +g("v").value, B = +g("B").value, E = +g("E").value;
    ctl.querySelector('[data-v="v"]').textContent = v; ctl.querySelector('[data-v="B"]').textContent = fx(B, 2); ctl.querySelector('[data-v="E"]').textContent = E;
    const F = mag ? QE * v * 1e6 * B : QE * E * 1e4;
    const x = P.x; x.clearRect(0, 0, 640, 320);
    if (mag) { x.fillStyle = "rgba(126,224,245,.06)"; x.fillRect(150, 10, 480, 300); for (let i = 170; i < 630; i += 38) for (let j = 30; j < 310; j += 38) text(x, "×", i, j + 5, "rgba(190,210,255,.45)", "center", "700 15px Inter, sans-serif"); text(x, "B", 160, 26, C.sky, "left", "italic 700 16px 'Times New Roman', serif"); }
    else { cutieR(x, 180, 40, 360, 10, 3, "#c7362b", null); cutieR(x, 180, 270, 360, 10, 3, "#1f5fbf", null); for (let i = 0; i < 12; i++) { text(x, "+", 195 + i * 30, 36, "#ff9b8f", "center", "900 13px Inter, sans-serif"); text(x, "−", 195 + i * 30, 298, "#8fc2ff", "center", "900 13px Inter, sans-serif"); } for (let i = 0; i < 9; i++) sageata(x, 205 + i * 40, 70, 205 + i * 40, 98, "rgba(126,224,245,.5)", 1.5); text(x, "E", 552, 92, C.sky, "left", "italic 700 16px 'Times New Roman', serif"); }
    // mișcarea
    const dtt = Math.min(dt, 0.03), sp = SP * (0.6 + v * 0.16);
    let fx2 = 0, fy2 = 0;
    const inCamp = mag ? pt.x > 150 && pt.y > 10 && pt.y < 310 : pt.x > 180 && pt.x < 540 && pt.y > 50 && pt.y < 270;
    if (!pt.gata) {
      if (inCamp && mag) {
        const R = 300 * v * 0.01 / B * (q > 0 ? 1 : 0.35), w = sp / R * (q > 0 ? -1 : 1), a = w * dtt, c = Math.cos(a), s = Math.sin(a);
        const vx = pt.vx * c - pt.vy * s, vy = pt.vx * s + pt.vy * c; pt.vx = vx; pt.vy = vy;
        fx2 = q > 0 ? pt.vy : -pt.vy; fy2 = q > 0 ? -pt.vx : pt.vx;     // perpendiculară pe viteză, spre centrul cercului
      } else if (inCamp) {
        const acc = E * (q > 0 ? 0.35 : -0.9) / sp; pt.vy += acc * dtt * 6; const m = Math.hypot(pt.vx, pt.vy); pt.vx /= m; pt.vy /= m; fx2 = 0; fy2 = q > 0 ? 1 : -1;
      }
      pt.x += pt.vx * sp * dtt; pt.y += pt.vy * sp * dtt; pt.urma.push([pt.x, pt.y]); if (pt.urma.length > 900) pt.urma.shift();
      if (pt.x > 660 || pt.x < -20 || pt.y < -20 || pt.y > 340 || pt.urma.length > 880) pt.gata = 1;
    }
    x.strokeStyle = q > 0 ? "rgba(255,138,92,.6)" : "rgba(126,224,245,.6)"; x.lineWidth = 2; x.beginPath(); pt.urma.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
    if (!pt.gata) {
      sageata(x, pt.x, pt.y, pt.x + pt.vx * 46, pt.y + pt.vy * 46, C.sky, 3);
      if (fx2 || fy2) { const m = Math.hypot(fx2, fy2); sageata(x, pt.x, pt.y, pt.x + fx2 / m * 40, pt.y + fy2 / m * 40, "#ffd166", 3); }
      sarcina(x, pt.x, pt.y, q, 8);
    }
    text(x, "υ", 20, 300, C.sky, "left", "italic 700 15px 'Times New Roman', serif"); text(x, TR("viteza"), 32, 300, C.sky, "left", "600 12px Inter, sans-serif");
    text(x, "F", 92, 300, "#ffd166", "left", "italic 700 15px 'Times New Roman', serif"); text(x, TR("forța"), 104, 300, "#ffd166", "left", "600 12px Inter, sans-serif");
    r.q.textContent = (q > 0 ? "+" : "−") + "1,6·10⁻¹⁹ C".replace(",", ZEC); r.v.textContent = v + "·10⁶ m/s";
    r.c.textContent = mag ? "B = " + fx(B, 2) + " T" : "E = " + E + "·10⁴ N/C"; r.F.textContent = sci(F) + " N";
  });
};


/* ======================================================================
   Capitolul 1 „Electromagnetismul” (clasa a XII-a)
   ====================================================================== */
const UA = 1.66e-27;
/* magnet-bară pe pânză: polul N roșu, S albastru; nDreapta: polul N în dreapta */
function magnetBara(x, cx, cy, w, h, nDreapta) {
  const st = nDreapta ? ["#2f6fd6", "S", "#d93b3b", "N"] : ["#d93b3b", "N", "#2f6fd6", "S"];
  cutieR(x, cx - w / 2, cy - h / 2, w / 2, h, 4, st[0], null); cutieR(x, cx, cy - h / 2, w / 2, h, 4, st[2], null);
  text(x, st[1], cx - w / 4, cy + 6, "#fff", "center", "900 16px Inter, sans-serif"); text(x, st[3], cx + w / 4, cy + 6, "#fff", "center", "900 16px Inter, sans-serif");
}
/* semne ⊙ (spre noi) sau ⊗ (în desen) */
function semnB(x, cx, cy, iese, col, r = 7) {
  x.strokeStyle = col; x.lineWidth = 1.6; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.stroke();
  if (iese) disc(x, cx, cy, 2.2, col); else { linie(x, cx - r * 0.6, cy - r * 0.6, cx + r * 0.6, cy + r * 0.6, col, 1.6); linie(x, cx + r * 0.6, cy - r * 0.6, cx - r * 0.6, cy + r * 0.6, col, 1.6); }
}
function campX(x, X0, Y0, X1, Y1, pas, iese, alfa = ".4") {
  for (let i = X0 + pas / 2; i < X1; i += pas) for (let j = Y0 + pas / 2; j < Y1; j += pas)
    text(x, iese ? "•" : "×", i, j + 5, `rgba(190,210,255,${alfa})`, "center", "700 15px Inter, sans-serif");
}
/* bec: strălucirea b între 0 și 1 */
function bec(x, cx, cy, b, r = 14) {
  if (b > 0.02) { const g = x.createRadialGradient(cx, cy, 2, cx, cy, r * 3.2); g.addColorStop(0, `rgba(255,224,120,${Math.min(0.95, 0.25 + b)})`); g.addColorStop(1, "rgba(255,200,60,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 3.2, 0, PI2); x.fill(); }
  x.fillStyle = b > 0.02 ? `rgba(255,230,140,${0.35 + 0.65 * Math.min(1, b)})` : "rgba(255,255,255,.08)"; x.strokeStyle = "rgba(232,240,255,.7)"; x.lineWidth = 1.5;
  x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.fill(); x.stroke();
  linie(x, cx - r * 0.7, cy - r * 0.7, cx + r * 0.7, cy + r * 0.7, "rgba(40,40,60,.7)", 1.5); linie(x, cx + r * 0.7, cy - r * 0.7, cx - r * 0.7, cy + r * 0.7, "rgba(40,40,60,.7)", 1.5);
}
/* galvanometru: d între −1 și 1 */
function galvanometru(x, C, cx, cy, d, r = 34) {
  x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = C.muted; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.fill(); x.stroke();
  for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.22; linie(x, cx + (r - 10) * Math.cos(a), cy - 4 + (r - 10) * Math.sin(a), cx + (r - 4) * Math.cos(a), cy - 4 + (r - 4) * Math.sin(a), C.muted, 1.5); }
  const a = -Math.PI / 2 + Math.max(-1, Math.min(1, d)) * 0.9; linie(x, cx, cy + 4, cx + (r - 6) * Math.cos(a), cy + 4 + (r - 6) * Math.sin(a), C.acc, 3); disc(x, cx, cy + 4, 4, C.ink);
  text(x, "G", cx, cy + 24, C.ink, "center", "800 13px Inter, sans-serif");
}
const nice = (v) => { const e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * Math.pow(10, e); };
const lung = (m) => m >= 1 ? fx(m, m < 10 ? 1 : 0).replace(/[.,]0$/, "") + " m" : m >= 0.01 ? taie(fx(m * 100, 1)) + " cm" : m >= 1e-3 ? taie(fx(m * 1000, 1)) + " mm" : taie(fx(m * 1e6, 0)) + " μm";

/* ---------- 1.1 Câmpul magnetic al barei magnetice și al solenoidului ---------- */
S.campMagnet = (el) => {
  const C = culori(), box = cutie(el, "Simulare: liniile câmpului magnetic și acul magnetic");
  indemn(box, "Alege sursa câmpului și trage acul magnetic mare prin jur. Vârful roșu al acului arată sensul liniilor de câmp.");
  const P = panza(box, 640, 300, "Bara magnetică sau solenoidul, cu liniile câmpului magnetic și un ac magnetic care poate fi mutat");
  const r = afisaj(box, [["s", "Sursa"], ["n", "Polul nord al sursei"], ["c", "Câmpul în locul acului"]]);
  const ctl = controale(box, `<label>Sursa <select data-k="s"><option value="m">bara magnetică</option><option value="b">solenoidul</option></select></label><button class="btn alt" data-k="i">Inversează polii</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let inv = 1, ac = [470, 70], linii = [], cheie = "";
  g("i").onclick = () => { inv = -inv; };
  const CX = 320, CY = 150, HW = 70;                // polii la ±HW
  const camp = (px, py) => {                        // două „sarcini magnetice” la capete (în afara sursei)
    const nX = CX + inv * HW, sX = CX - inv * HW;
    const f = (x0, s) => { const dx = px - x0, dy = py - CY, d = Math.max(8, Math.hypot(dx, dy)); return [s * dx / d ** 3, s * dy / d ** 3]; };
    const a = f(nX, 1), b = f(sX, -1); return [a[0] + b[0], a[1] + b[1]];
  };
  const inSursa = (px, py, sol) => Math.abs(px - CX) < HW && Math.abs(py - CY) < (sol ? 34 : 18);
  const calcLinii = () => {
    linii = [];
    const nX = CX + inv * HW;
    for (let k = 0; k < 14; k++) {
      const a = (k + 0.5) / 14 * PI2; let px = nX + 6 * Math.cos(a), py = CY + 6 * Math.sin(a);
      if (inSursa(px, py, false) && Math.abs(Math.sin(a)) < 0.95) continue;
      const pts = [[px, py]];
      for (let s = 0; s < 900; s++) {
        const [bx, by] = camp(px, py), m = Math.hypot(bx, by); if (!m) break;
        px += 3 * bx / m; py += 3 * by / m; pts.push([px, py]);
        if (px < -30 || px > 670 || py < -30 || py > 330) break;
        if (Math.hypot(px - (CX - inv * HW), py - CY) < 6) break;
      }
      linii.push(pts);
    }
  };
  tragere(P, { start: (a, b) => Math.hypot(a - ac[0], b - ac[1]) < 30, muta: (a, b) => { ac = [Math.max(24, Math.min(616, a)), Math.max(24, Math.min(276, b))]; }, lasa: () => {} });
  return bucla(P.c, () => {
    const sol = g("s").value === "b";
    if (cheie !== inv + "") { cheie = inv + ""; calcLinii(); }
    const x = P.x; x.clearRect(0, 0, 640, 300);
    // liniile exterioare, cu săgeți
    x.lineWidth = 1.6;
    linii.forEach((pts) => {
      x.strokeStyle = "rgba(126,224,245,.45)"; x.beginPath(); pts.forEach(([a, b], i) => { if (i && inSursa(a, b, sol)) { x.moveTo(a, b); return; } i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke();
      const m = Math.floor(pts.length / 2); if (pts.length > 20 && !inSursa(...pts[m], sol)) sageata(x, pts[m - 4][0], pts[m - 4][1], pts[m + 2][0], pts[m + 2][1], "rgba(126,224,245,.8)", 1.6);
    });
    // interiorul: de la S la N
    for (const d of sol ? [-24, -8, 8, 24] : [0]) { linie(x, CX - HW + 4, CY + d, CX + HW - 4, CY + d, sol ? "rgba(126,224,245,.75)" : "rgba(126,224,245,.35)", 1.6, !sol); sageata(x, CX - inv * 16, CY + d, CX + inv * 16, CY + d, "rgba(126,224,245,.9)", 1.6); }
    if (sol) {
      for (let i = 0; i < 11; i++) { const X = CX - HW + 6 + i * 13; x.strokeStyle = "rgba(232,162,90,.35)"; x.lineWidth = 3; x.beginPath(); x.ellipse(X, CY, 5, 36, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); x.strokeStyle = "#e8a25a"; x.beginPath(); x.ellipse(X, CY, 5, 36, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
      for (let i = 0; i < 11; i += 2) { const X = CX - HW + 11 + i * 13; inv > 0 ? sageata(x, X, CY - 12, X, CY + 6, "#ffb066", 1.5) : sageata(x, X, CY + 12, X, CY - 6, "#ffb066", 1.5); }
      text(x, TR(inv > 0 ? "în spirele din față curentul coboară" : "în spirele din față curentul urcă"), CX, 286, C.muted, "center", "600 12px Inter, sans-serif");
      text(x, "N", CX + inv * (HW + 18), CY + 6, "#ff7a6e", "center", "900 16px Inter, sans-serif"); text(x, "S", CX - inv * (HW + 18), CY + 6, "#8fc2ff", "center", "900 16px Inter, sans-serif");
    } else magnetBara(x, CX, CY, 2 * HW, 32, inv > 0);
    // ace mici, fixe
    for (const [px, py] of [[90, 60], [90, 240], [200, 30], [440, 30], [550, 60], [550, 240], [200, 270], [440, 270], [40, 150], [600, 150], [320, 60], [320, 240]]) {
      const [bx, by] = camp(px, py); busola(x, px, py, Math.atan2(by, bx), 10);
    }
    // acul mare
    const [bx, by] = inSursa(ac[0], ac[1], sol) ? [inv, 0] : camp(ac[0], ac[1]);
    busola(x, ac[0], ac[1], Math.atan2(by, bx), 22);
    const d = Math.min(Math.hypot(ac[0] - CX - HW, ac[1] - CY), Math.hypot(ac[0] - CX + HW, ac[1] - CY));
    r.s.textContent = sol ? "solenoidul parcurs de curent" : "bara magnetică";
    r.n.textContent = inv > 0 ? "în dreapta" : "în stânga";
    r.c.textContent = inSursa(ac[0], ac[1], sol) ? (sol ? "omogen, în interiorul solenoidului" : "în interiorul magnetului") : d < 70 ? "puternic (lângă un pol)" : d < 170 ? "mediu" : "slab (departe de poli)";
  });
};

/* ---------- 1.2 Forța electromagnetică: cadrul suspendat de dinamometru ---------- */
S.fortaEM = (el) => {
  const lg = (window.I18N && window.I18N.limba) || "ro", L = (ro, ru, en) => (lg === "ru" ? ru : lg === "en" ? en : ro);
  const C = culori(), box = cutie(el, L("Simulare: cântărim forța electromagnetică", "Симуляция: взвешиваем электромагнитную силу", "Simulation: weighing the electromagnetic force"));
  indemn(box, L("Un cadru de sârmă atârnă de un dinamometru, cu latura de jos între doi magneți. Apasă pe rând pașii 1–4 sau trage direct în desen: de magneți, ca să-i rotești, și de butonul I, ca să schimbi curentul.",
    "Проволочная рамка висит на динамометре, её нижняя сторона находится между двумя магнитами. Нажимай шаги 1–4 по порядку или тяни прямо на рисунке: магниты — чтобы повернуть, ползунок I — чтобы изменить ток.",
    "A wire frame hangs from a spring balance, with its lower side between two magnets. Press steps 1–4 in turn or drag in the drawing: the magnets, to turn them, and the I knob, to change the current."));
  const pasi = controale(box, [L("1. Fără curent", "1. Без тока", "1. No current"), L("2. Pornește curentul", "2. Включи ток", "2. Switch the current on"), L("3. Inversează curentul", "3. Измени направление тока", "3. Reverse the current"), L("4. Rotește magneții", "4. Поверни магниты", "4. Turn the magnets")].map((t, i) => `<button class="btn alt" data-p="${i + 1}">${t}</button>`).join(""));
  pasi.style.marginBottom = "14px";
  const mic = el.clientWidth && el.clientWidth < 480, W = mic ? 390 : 640, H = 450, P = panza(box, W, H, L("Un cadru de sârmă suspendat de un dinamometru, între polul nord și polul sud a doi magneți; alături, forțele care acționează asupra cadrului", "Проволочная рамка на динамометре между северным и южным полюсами магнитов; рядом силы, действующие на рамку", "A wire frame hanging from a spring balance between the north and south poles of two magnets; beside it, the forces acting on the frame"));
  const expl = document.createElement("p"); expl.setAttribute("aria-live", "polite"); expl.style.cssText = "margin:12px 0;padding:12px 14px;border-radius:12px;border-left:4px solid #f59e0b;background:rgba(245,158,11,.12);line-height:1.5"; box.appendChild(expl);
  const r = afisaj(box, [["G", L("Greutatea cadrului G", "Вес рамки G", "Weight of the frame G")], ["F", L("Forța electromagnetică Fm = NIlB sin α", "Электромагнитная сила Fm = NIlB sin α", "Electromagnetic force Fm = NIlB sin α")], ["d", L("Dinamometrul arată", "Динамометр показывает", "The balance shows")]]);
  const ctl = controale(box, `${rng("I", "I, A", 0, 5, 0.5, 0)}${rng("a", L("Unghiul dintre latură și B, °", "Угол между стороной и B, °", "Angle between the side and B, °"), 0, 90, 5, 90)}<label>${L("Latura l", "Сторона l", "Side l")} <select data-k="n"><option value="3">3 cm</option><option value="6" selected>6 cm</option><option value="9">9 cm</option></select></label><button class="btn alt" data-k="s">${L("Schimbă sensul curentului", "Изменить направление тока", "Reverse the current")}</button>`);
  if (lg === "ru") ctl.querySelectorAll("option").forEach((o) => { o.textContent = o.value + " см"; });
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`), N = 20, B = 0.1, G = 1, u = L(" N", " Н", " N");
  let sens = 1, unghi = 90, faza = 0, ind = G, tinta = null, ultim = "";
  g("s").onclick = () => { sens = -sens; };
  g("a").addEventListener("input", () => { tinta = null; });
  pasi.onclick = (e) => {
    const p = +(e.target.dataset.p || 0); if (!p) return;
    if (p === 1) { g("I").value = 0; tinta = 90; }
    if (p === 2) { g("I").value = 3; sens = 1; tinta = 90; }
    if (p === 3) { if (!+g("I").value) g("I").value = 3; sens = -sens; tinta = 90; }
    if (p === 4) { if (!+g("I").value) g("I").value = 3; tinta = +g("a").value > 0 ? 0 : 90; }
  };
  // proiecția: X de-a lungul laturii, Y în sus, Z spre privitor
  const CX = 205, CY = 335, K = 1.35, FI = 28 * RAD, cp = 0.78, sp = 0.62, cf = Math.cos(FI), sf = Math.sin(FI);
  const pr = (X, Y, Z) => { const a = X * cf + Z * sf, b = -X * sf + Z * cf; return [CX + a * K, CY - (Y * cp - b * sp) * K]; };
  const poli = (x, pts, fill, st) => { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.fillStyle = fill; x.fill(); if (st) { x.strokeStyle = st; x.lineWidth = 1.2; x.stroke(); } };
  const et = (x, s, X, Y, col, al = "center", f = "700 13px Inter, sans-serif") => { x.save(); x.lineJoin = "round"; x.strokeStyle = "#0b1730"; x.lineWidth = 4; x.font = f; x.textAlign = al; x.strokeText(s, X, Y); x.restore(); text(x, s, X, Y, col, al, f); };
  const IT = "italic 700 19px 'Times New Roman', serif", HP = 42;
  // magnet: placă dreptunghiulară la distanța d de centru pe direcția (ux, uz)
  const magnet = (x, ux, uz, cul, lit) => {
    const v = (d, w, Y) => pr(ux * d - uz * w, Y, uz * d + ux * w), d0 = 66, d1 = 84, w = 56;
    const fete = [[[d0, -w], [d0, w], -ux, -uz], [[d1, w], [d1, -w], ux, uz], [[d0, w], [d1, w], -uz, ux], [[d1, -w], [d0, -w], uz, -ux]];
    fete.forEach(([p, q, nx, nz], i) => { const spre = -nx * sf + nz * cf; if (spre > 0) poli(x, [v(...p, 0), v(...q, 0), v(...q, HP), v(...p, HP)], cul[spre > 0.6 ? 0 : 1], "rgba(5,12,30,.45)"); });
    poli(x, [v(d0, -w, HP), v(d0, w, HP), v(d1, w, HP), v(d1, -w, HP)], cul[2], "rgba(5,12,30,.45)");
    const fata = -ux * sf + uz * cf > 0 ? d1 : d0, [a, b] = v(fata, lit === "S" ? 34 : 0, HP / 2); et(x, lit, a, b + 8, "#fff", "center", "900 23px Inter, sans-serif");
  };
  const RX = [28, 178], RY = 428, xI = () => RX[0] + (RX[1] - RX[0]) * g("I").value / 5;
  let ce = "", u0 = 0, a0 = 0;
  const ung = (px, py) => { const a = (px - CX) / K, b = (py - CY) / K / sp; return Math.atan2(b, a); };
  tragere(P, {
    start(px, py) {
      if (py > 404 && px < RX[1] + 22) { ce = "I"; return true; }
      if (py > 250 && py < 404 && Math.abs(px - CX) < 165) { ce = "a"; tinta = null; u0 = ung(px, py); a0 = +g("a").value; return true; }
      return false;
    },
    muta(px, py) {
      if (ce === "I") g("I").value = Math.max(0, Math.min(5, (px - RX[0]) / (RX[1] - RX[0]) * 5));
      else { let d = (u0 - ung(px, py)) / RAD; d = ((d + 540) % 360) - 180; g("a").value = Math.max(0, Math.min(90, a0 + d)); }
    },
    lasa() { ce = ""; }
  });
  return bucla(P.c, (dt) => {
    if (tinta !== null) { unghi += Math.sign(tinta - unghi) * Math.min(Math.abs(tinta - unghi), dt * 70); g("a").value = Math.round(unghi); if (unghi === tinta) tinta = null; } else unghi = +g("a").value;
    const I = +g("I").value, a = Math.round(unghi), l = +g("n").value / 100, F = N * I * l * B * Math.sin(a * RAD), D = G - sens * F, are = F > 0.0005;
    g("I").nextElementSibling.textContent = fx(I, 1); g("a").nextElementSibling.textContent = a;
    ind += (D - ind) * Math.min(1, dt * 6);
    const alf = sens > 0 ? a : 180 - a, x = P.x, up = -(ind - G) * 9, h = l * 1000 / 2, yb = 24 + up, yt = 128 + up; x.clearRect(0, 0, W, H);
    // masa rotativă
    x.save(); x.fillStyle = "#1d2f52"; x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.ellipse(CX, CY + 9, 108 * K, 108 * K * sp, 0, 0, PI2); x.fill(); x.fillStyle = "#273d68"; x.beginPath(); x.ellipse(CX, CY, 108 * K, 108 * K * sp, 0, 0, PI2); x.fill(); x.stroke(); x.restore();
    const bx = Math.cos(unghi * RAD), bz = -Math.sin(unghi * RAD);        // sensul lui B: de la N la S
    magnet(x, bx, bz, ["#2f6fd6", "#2457ad", "#6ea3f5"], "S");
    // liniile câmpului, la înălțimea laturii de jos
    [-34, 0, 34].forEach((w) => { const p = pr(-bx * 58 - bz * w, 24, -bz * 58 + bx * w), q = pr(bx * 58 - bz * w, 24, bz * 58 + bx * w); sageata(x, ...p, ...q, "rgba(90,209,239,.9)", 2.4); });
    // cadrul
    const c1 = pr(-h, yb, 0), c2 = pr(h, yb, 0), t1 = pr(-h, yt, 0), t2 = pr(h, yt, 0), v0 = pr(0, yt + 26, 0);
    x.save(); x.lineJoin = "round"; x.lineCap = "round";
    for (const [lw, col] of [[9, "#7a4218"], [6, "#e8a25a"], [1.6, "#ffd9a8"]]) { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); x.moveTo(...t1); x.lineTo(...c1); x.lineTo(...c2); x.lineTo(...t2); x.closePath(); x.stroke(); }
    x.restore();
    linie(x, ...t1, ...v0, "#c9d6ea", 1.6); linie(x, ...t2, ...v0, "#c9d6ea", 1.6);
    // sarcinile în mișcare pe cadru și sensul curentului
    if (I) { const dr = [t1, c1, c2, t2], ln = [], tot = [0, 1, 2, 3].reduce((s, i) => { const q = dr[(i + 1) % 4], z = Math.hypot(q[0] - dr[i][0], q[1] - dr[i][1]); ln.push(z); return s + z; }, 0); faza = (faza + dt * sens * (14 + I * 22) + tot) % tot;
      for (let i = 0; i < 10; i++) { let s = (faza + i * tot / 10) % tot, j = 0; while (s > ln[j] && j < 3) { s -= ln[j]; j++; } const q = dr[(j + 1) % 4], z = s / ln[j]; disc(x, dr[j][0] + (q[0] - dr[j][0]) * z, dr[j][1] + (q[1] - dr[j][1]) * z, 3.4, "#fff"); } }
    magnet(x, -bx, -bz, ["#d93b3b", "#ab2b2b", "#f58a7e"], "N");
    if (I) { const [p, q] = sens > 0 ? [c1, c2] : [c2, c1], m = 0.16; sageata(x, p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m, q[0] + (q[0] - p[0]) * 0.22, q[1] + (q[1] - p[1]) * 0.22, "#ffffff", 3.4); et(x, "I", q[0] + (q[0] - p[0]) * 0.22 + sens * 13, q[1] + (q[1] - p[1]) * 0.22 + 5, "#fff", "center", IT); }
    { const q = pr(-bx * 34 - bz * 50, 24, -bz * 34 + bx * 50); et(x, "B", q[0] + 4, q[1] + 6, C.sky, "center", IT); }
    const m = pr(0, yb, 0); if (are) { const lf = 20 + F * 70; sageata(x, m[0], m[1], m[0], m[1] - sens * lf, "#ffd166", 6); et(x, "Fm", m[0] - 20, m[1] - sens * (sens > 0 ? lf : lf / 2) + 6, "#ffd166", "center", IT); }
    // dinamometrul cu cadran
    const DY = 66, R0 = 52, uD = (v) => (150 + v / 2 * 240) * RAD; linie(x, CX, 0, CX, DY - R0, "#c9d6ea", 4); linie(x, CX, DY + R0, ...v0, "#c9d6ea", 2);
    disc(x, CX, DY, R0, "#c9d6ea"); disc(x, CX, DY, R0 - 4, "#f8fafc");
    for (let i = 0; i <= 20; i++) { const q = uD(i / 10), e = i % 5 === 0; linie(x, CX + Math.cos(q) * (R0 - 7), DY + Math.sin(q) * (R0 - 7), CX + Math.cos(q) * (R0 - (e ? 15 : 11)), DY + Math.sin(q) * (R0 - (e ? 15 : 11)), "#334155", e ? 2 : 1); if (i % 10 === 0) text(x, String(i / 10), CX + Math.cos(q) * (R0 - 23), DY + Math.sin(q) * (R0 - 23) + 4, "#334155", "center", "700 12px Inter, sans-serif"); }
    { const q = uD(ind); linie(x, CX, DY, CX + Math.cos(q) * (R0 - 12), DY + Math.sin(q) * (R0 - 12), "#dc2626", 3); disc(x, CX, DY, 4.5, "#dc2626"); }
    text(x, fx(ind, 2) + u, CX, DY + 37, "#0f172a", "center", "800 14px Inter, sans-serif");
    text(x, L("dinamometrul", "динамометр", "spring balance"), CX - R0 - 10, DY + 5, C.ink, "right", "700 13px Inter, sans-serif");
    text(x, L("cadrul: 20 de spire", "рамка: 20 витков", "frame: 20 turns"), 14, 190, "#e8a25a", "left", "700 13px Inter, sans-serif"); linie(x, 40, 197, t1[0] - 6, t1[1] + 26, "rgba(232,162,90,.6)", 1.3);
    // butonul curentului
    linie(x, RX[0], RY, RX[1], RY, "#50648c", 6); linie(x, RX[0], RY, xI(), RY, "#ff9a4d", 6); disc(x, xI(), RY, 11, "#fff"); disc(x, xI(), RY, 7, "#ff9a4d"); text(x, "I = " + fx(I, 1) + L(" A", " А", " A"), RX[1] + 18, RY + 5, C.ink, "left", "700 14px Inter, sans-serif");
    text(x, "α = " + alf + "°" + (mic ? "" : "  " + L("(între I și B)", "(между I и B)", "(between I and B)")), mic ? 300 : 392, RY + 5, C.sky, "left", "700 14px Inter, sans-serif");
    // balanța forțelor, la scară
    if (!mic) {
    cutieR(x, 392, 16, 236, 380, 14, "rgba(255,255,255,.05)", C.line); text(x, L("Forțele asupra cadrului", "Силы, действующие на рамку", "Forces on the frame"), 510, 42, C.ink, "center", "700 14px Inter, sans-serif");
    const OX = 510, OY = 222, SC = 72, fo = (dx, v, col, nume, val, jos) => { sageata(x, OX + dx, OY, OX + dx, OY + v * SC, col, 6); const y = OY + v * SC + (v < 0 ? -26 : 22); et(x, nume, OX + dx, y, col, "center", "italic 700 18px 'Times New Roman', serif"); et(x, fx(val, 2) + u, OX + dx, y + 16, col, "center", "700 12px Inter, sans-serif"); };
    linie(x, 412, OY, 608, OY, "#e8a25a", 7); fo(-66, G, "#e8f0ff", "G", G); fo(66, -Math.max(0.05, ind), "#5fe39a", "T", ind); if (are) fo(0, -sens * Math.max(F, 0.16), "#ffd166", "Fm", F);
    }
    // explicația
    const E = fx(D, 2) + u, f = fx(F, 2) + u, n1 = fx(G, 2) + u;
    const t = !I ? L(`<b>Curentul este oprit.</b> Câmpul magnetic nu acționează asupra cadrului: dinamometrul arată numai greutatea lui, ${n1}.`, `<b>Тока нет.</b> Магнитное поле не действует на рамку: динамометр показывает только её вес, ${n1}.`, `<b>The current is off.</b> The magnetic field does not act on the frame: the balance shows only its weight, ${n1}.`)
      : !are ? L(`<b>Curentul este paralel cu liniile câmpului (α = ${alf}°).</b> Deși curentul trece, forța electromagnetică este nulă, iar dinamometrul arată din nou ${n1}.`, `<b>Ток параллелен линиям поля (α = ${alf}°).</b> Ток идёт, но электромагнитная сила равна нулю, и динамометр снова показывает ${n1}.`, `<b>The current is parallel to the field lines (α = ${alf}°).</b> Although the current flows, the electromagnetic force is zero and the balance shows ${n1} again.`)
      : sens > 0 ? L(`<b>Forța electromagnetică împinge latura de jos în sus.</b> Cadrul pare mai ușor: T = G − Fm = ${n1} − ${f} = <b>${E}</b>.`, `<b>Электромагнитная сила толкает нижнюю сторону вверх.</b> Рамка кажется легче: T = G − Fm = ${n1} − ${f} = <b>${E}</b>.`, `<b>The electromagnetic force pushes the lower side up.</b> The frame seems lighter: T = G − Fm = ${n1} − ${f} = <b>${E}</b>.`)
      : L(`<b>Forța electromagnetică trage latura de jos în jos.</b> Cadrul pare mai greu: T = G + Fm = ${n1} + ${f} = <b>${E}</b>.`, `<b>Электромагнитная сила тянет нижнюю сторону вниз.</b> Рамка кажется тяжелее: T = G + Fm = ${n1} + ${f} = <b>${E}</b>.`, `<b>The electromagnetic force pulls the lower side down.</b> The frame seems heavier: T = G + Fm = ${n1} + ${f} = <b>${E}</b>.`);
    if (t !== ultim) { expl.innerHTML = t; ultim = t; }
    r.G.textContent = n1; r.F.textContent = f; r.d.textContent = E;
  });
};

/* ---------- 1.4 Particula încărcată pe cerc în câmp magnetic omogen ---------- */
S.cercB = (el) => {
  const C = culori(), box = cutie(el, "Simulare: raza și perioada de rotație în câmp magnetic");
  indemn(box, "Alege particula, viteza și inducția. Urmărește cum se schimbă raza cercului și verifică dacă perioada depinde de viteză.");
  const P = panza(box, 640, 300, "O particulă încărcată se rotește pe un cerc într-un câmp magnetic omogen; vectorii viteză și forță sunt perpendiculari");
  const r = afisaj(box, [["r", "Raza r"], ["T", "Perioada T"], ["n", "Frecvența ν"], ["F", "Forța Lorentz"]]);
  const ctl = controale(box, `<label>Particula <select data-k="p"><option value="p">proton</option><option value="e">electron</option><option value="a">particula α</option></select></label>${rng("v", "υ, ·10⁶ m/s", 1, 10, 1, 4)}${rng("B", "B, T", 0.05, 0.5, 0.05, 0.2)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const PART = { p: [MP, QE], e: [ME, -QE], a: [6.64e-27, 2 * QE] };
  let fi = Math.PI / 2;
  return bucla(P.c, (dt) => {
    const [m, q] = PART[g("p").value], v = +g("v").value * 1e6, B = +g("B").value, Q = Math.abs(q);
    g("v").nextElementSibling.textContent = g("v").value; g("B").nextElementSibling.textContent = fx(B, 2);
    const R = m * v / (Q * B), T = 2 * Math.PI * m / (Q * B), F = Q * v * B;
    const Rmax = m * 1e7 / (Q * 0.05), sc = 120 / Rmax, Rp = Math.max(3, R * sc);
    const om = (q > 0 ? -1 : 1) * 2.4 * (0.4 + 0.6 * (v / 1e7));   // pe ecran: proton în sens trigonometric (B intră în desen)
    fi += om * dt * 1.2 * (40 / Math.max(25, Rp)) ** 0.3;
    const x = P.x; x.clearRect(0, 0, 640, 300);
    campX(x, 0, 0, 640, 300, 40, false, ".3");
    text(x, "B", 618, 22, C.sky, "center", "italic 700 16px 'Times New Roman', serif");
    const CXc = 300, CYc = 150;
    x.strokeStyle = q > 0 ? "rgba(255,138,92,.7)" : "rgba(126,224,245,.7)"; x.lineWidth = 2; x.setLineDash([5, 5]); x.beginPath(); x.arc(CXc, CYc, Rp, 0, PI2); x.stroke(); x.setLineDash([]);
    disc(x, CXc, CYc, 3, C.muted); linie(x, CXc, CYc, CXc + Rp, CYc, C.muted, 1, true); text(x, "r", CXc + Rp / 2, CYc - 6, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    const px = CXc + Rp * Math.cos(fi), py = CYc + Rp * Math.sin(fi), s = Math.sign(om);
    const tx = -Math.sin(fi) * s, ty = Math.cos(fi) * s;           // direcția vitezei pe ecran
    sageata(x, px, py, px + tx * 46, py + ty * 46, C.sky, 3);
    sageata(x, px, py, px - Math.cos(fi) * 40, py - Math.sin(fi) * 40, "#ffd166", 3);
    sarcina(x, px, py, q > 0 ? 1 : -1, 8);
    // bara de scară
    const bar = nice(Rmax / 2), bp = bar * sc;
    linie(x, 470, 270, 470 + bp, 270, C.ink, 2); linie(x, 470, 264, 470, 276, C.ink, 2); linie(x, 470 + bp, 264, 470 + bp, 276, C.ink, 2);
    text(x, lung(bar), 470 + bp / 2, 258, C.ink, "center", "600 12px Inter, sans-serif");
    text(x, "υ", 20, 292, C.sky, "left", "italic 700 15px 'Times New Roman', serif"); text(x, TR("viteza"), 32, 292, C.sky, "left", "600 12px Inter, sans-serif");
    text(x, "FL", 92, 292, "#ffd166", "left", "italic 700 15px 'Times New Roman', serif"); text(x, TR("forța Lorentz"), 112, 292, "#ffd166", "left", "600 12px Inter, sans-serif");
    r.r.textContent = lung(R); r.T.textContent = sci(T) + " s"; r.n.textContent = sci(1 / T) + " Hz"; r.F.textContent = sci(F) + " N";
  });
};

/* ---------- 1.4 Spectrograful de masă ---------- */
S.spectrograf = (el) => {
  const C = culori(), box = cutie(el, "Simulare: spectrograful de masă separă izotopii");
  indemn(box, "Reglează filtrul de viteze și câmpul magnetic. Ionii trec prin filtru doar cu viteza υ = E₀/B₀, apoi descriu semicercuri și lasă urme pe film.");
  const P = panza(box, 640, 300, "Ionii trec printr-un filtru de viteze, apoi descriu semicercuri în câmp magnetic și lasă urme pe un film fotografic");
  const r = afisaj(box, [["v", "Viteza υ = E₀/B₀"], ["r1", "Raza pentru ²⁰Ne⁺"], ["r2", "Raza pentru ²²Ne⁺"], ["d", "Distanța dintre urme"]]);
  const ctl = controale(box, `${rng("E", "E₀, ·10³ V/m", 2, 8, 1, 5)}${rng("B0", "B₀, T", 0.05, 0.1, 0.01, 0.05)}${rng("B", "B, T", 0.2, 0.4, 0.05, 0.25)}<button class="btn" data-k="l">Lansează ionii</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t = 0, urme = [];
  g("l").onclick = () => { t = 0; urme = []; };
  const ION = [[20, "²⁰Ne⁺", "#ff9a4d"], [22, "²²Ne⁺", "#5ad1ef"]];
  return bucla(P.c, (dt) => {
    const E0 = +g("E").value * 1e3, B0 = +g("B0").value, B = +g("B").value, v = E0 / B0;
    g("E").nextElementSibling.textContent = g("E").value; g("B0").nextElementSibling.textContent = fx(B0, 2); g("B").nextElementSibling.textContent = fx(B, 2);
    const R = ION.map(([A]) => A * UA * v / (QE * B)), PXM = 600;           // 6 px pe centimetru
    t += dt;
    const x = P.x; x.clearRect(0, 0, 640, 300);
    // filtrul
    cutieR(x, 60, 214, 240, 8, 3, "#d93b3b", null); cutieR(x, 60, 270, 240, 8, 3, "#2f6fd6", null);
    campX(x, 60, 222, 300, 270, 24, false, ".35");
    text(x, TR("filtrul de viteze"), 180, 206, C.muted, "center", "700 12px Inter, sans-serif");
    linie(x, 16, 246, 320, 246, "rgba(255,255,255,.25)", 1.5, true);
    // regiunea cu B
    x.fillStyle = "rgba(126,224,245,.05)"; x.fillRect(322, 8, 310, 238); campX(x, 322, 8, 632, 246, 30, false, ".3");
    text(x, "B", 616, 26, C.sky, "center", "italic 700 16px 'Times New Roman', serif");
    cutieR(x, 312, 10, 8, 236, 2, "rgba(232,240,255,.55)", null); text(x, TR("film"), 300, 24, C.muted, "right", "600 12px Inter, sans-serif");
    // ionii: întâi prin filtru, apoi pe semicerc (B intră în desen: ionii pozitivi cotesc în sus)
    const viz = 120 + 60 * Math.min(1, v / 1.5e5), lungF = 304;
    ION.forEach(([A, nume, col], i) => {
      const Rp = R[i] * PXM, cx = 320, cy = 246 - Rp;
      x.strokeStyle = col; x.lineWidth = 2; x.globalAlpha = 0.5; x.beginPath(); x.arc(cx, cy, Rp, Math.PI / 2, -Math.PI / 2, true); x.stroke(); x.globalAlpha = 1;
      const s = (t * viz) - i * 26;
      let px, py;
      if (s < 0) return;
      if (s < lungF) { px = 16 + s; py = 246; }
      else { const fi = Math.min(Math.PI, (s - lungF) / Math.max(Rp, 1)); px = cx + Rp * Math.sin(fi); py = cy + Rp * Math.cos(fi); if (fi >= Math.PI && !urme.includes(i)) urme.push(i); }
      disc(x, px, py, 5, col);
    });
    urme.forEach((i) => { const yy = 246 - 2 * R[i] * PXM; linie(x, 308, yy, 324, yy, ION[i][2], 4); text(x, ION[i][1], 304, yy + 4, ION[i][2], "right", "700 12px Inter, sans-serif"); });
    if (t * viz > 2000) { t = 0; }
    linie(x, 470, 270, 530, 270, C.ink, 2); linie(x, 470, 264, 470, 276, C.ink, 2); linie(x, 530, 264, 530, 276, C.ink, 2); text(x, "10 cm", 500, 290, C.ink, "center", "600 12px Inter, sans-serif");
    r.v.textContent = sci(v) + " m/s"; r.r1.textContent = lung(R[0]); r.r2.textContent = lung(R[1]); r.d.textContent = lung(2 * (R[1] - R[0]));
  });
};

/* ---------- 1.5* Substanța în interiorul solenoidului ---------- */
S.permeab = (el) => {
  const C = culori(), box = cutie(el, "Simulare: substanța din interiorul solenoidului schimbă inducția");
  indemn(box, "Alege miezul solenoidului și schimbă intensitatea curentului. Compară inducția B cu inducția B₀ din vid.");
  const P = panza(box, 640, 260, "Un solenoid cu miez din diferite substanțe; densitatea liniilor arată inducția câmpului din interior");
  const r = afisaj(box, [["b0", "Inducția în vid B₀"], ["mu", "Permeabilitatea μr"], ["b", "Inducția B = μr·B₀"], ["t", "Substanța este"]]);
  const ctl = controale(box, `<label>Miezul <select data-k="m"><option value="1">vid (aer)</option><option value="1.000023">aluminiu</option><option value="1.000176">wolfram</option><option value="0.99999">cupru</option><option value="0.999824">bismut</option><option value="4000">fier</option></select></label>${rng("I", "I, A", 0, 2, 0.1, 1)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const mu = +g("m").value, I = +g("I").value, B0 = 4 * Math.PI * 1e-7 * 100 * I / 0.5, B = mu * B0, fero = mu > 10;
    g("I").nextElementSibling.textContent = fx(I, 1);
    const x = P.x; x.clearRect(0, 0, 640, 260);
    const X0 = 140, X1 = 500, CY = 120;
    if (mu !== 1) { x.fillStyle = fero ? "rgba(140,150,170,.55)" : mu > 1 ? "rgba(170,190,220,.35)" : "rgba(210,160,110,.35)"; x.fillRect(X0 + 6, CY - 34, X1 - X0 - 12, 68); }
    const n = I < 0.05 ? 0 : fero ? 15 : 5;
    for (let k = 0; k < n; k++) { const y = CY - 30 + (k + 0.5) * 60 / n; linie(x, X0 - 20, y, X1 + 20, y, "rgba(126,224,245,.75)", fero ? 1.4 : 2); sageata(x, 310, y, 330, y, "rgba(126,224,245,.95)", 1.4); }
    for (let i = 0; i < 18; i++) { const X = X0 + 8 + i * 20; x.strokeStyle = "rgba(232,162,90,.35)"; x.lineWidth = 3; x.beginPath(); x.ellipse(X, CY, 6, 44, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); x.strokeStyle = "#e8a25a"; x.beginPath(); x.ellipse(X, CY, 6, 44, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    // bara inducției, pe scară logaritmică
    const lg = (b) => b > 0 ? Math.max(0, Math.min(1, (Math.log10(b) + 6) / 6.5)) : 0;
    cutieR(x, 80, 200, 480, 14, 6, "rgba(255,255,255,.08)", null); cutieR(x, 80, 200, 480 * lg(B), 14, 6, fero ? "#ffb066" : "#5ad1ef", null);
    linie(x, 80 + 480 * lg(B0), 194, 80 + 480 * lg(B0), 220, "#fff", 2);
    text(x, TR("inducția B (scară logaritmică); linia albă: B₀"), 320, 244, C.muted, "center", "600 12px Inter, sans-serif");
    const pr = mu === 1 || fero ? 2 : 6; r.b0.textContent = (B0 ? sci(B0, pr) : "0") + " T"; r.mu.textContent = mu === 1 ? "1" : fero ? "≈ 4000" : fx(mu, 6);
    r.b.textContent = (B ? sci(B, pr) : "0") + " T";
    r.t.textContent = mu === 1 ? "vid: B = B₀" : fero ? "feromagnetică" : mu > 1 ? "paramagnetică" : "diamagnetică";
  });
};

/* ---------- 1.6 Inducția electromagnetică și regula lui Lenz ---------- */
S.lenz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: magnetul, bobina și regula lui Lenz");
  indemn(box, "Trage magnetul spre bobină și înapoi sau pornește mișcarea automată. Urmărește semnul lui ΔΦ, câmpul indus Bi, sensul curentului și polul care apare pe fața bobinei.");
  const P = panza(box, 640, 290, "Un magnet se mișcă în fața unei bobine legate la un galvanometru; câmpul indus se opune variației fluxului");
  const r = afisaj(box, [["m", "Magnetul"], ["d", "Variația fluxului ΔΦ"], ["b", "Câmpul indus Bi"], ["f", "Fața bobinei spre magnet"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="a">Mișcă magnetul singur</button><button class="btn alt" data-k="i">Întoarce magnetul</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let mx = 150, prev = 150, auto = false, ta = 0, pol = 1, ac = 0, dfl = 0;          // pol 1: polul N spre bobină
  g("a").onclick = () => { auto = !auto; g("a").textContent = auto ? "Oprește mișcarea" : "Mișcă magnetul singur"; };
  g("i").onclick = () => { pol = -pol; };
  tragere(P, { start: (a, b) => Math.abs(a - mx) < 70 && Math.abs(b - 120) < 30 ? ((auto = false), (g("a").textContent = "Mișcă magnetul singur"), true) : false,
    muta: (a) => { mx = Math.max(70, Math.min(310, a)); }, lasa: () => {} });
  const flux = (m) => pol / Math.pow((370 - (m + 60)) / 60 + 0.6, 3);           // spre dreapta (+x), unități relative
  return bucla(P.c, (dt) => {
    const d = Math.max(dt, 0.001);
    if (auto) { ta += d; mx = 190 + 110 * Math.sin(ta * 1.8); }
    const dF = (flux(mx) - flux(prev)) / d; prev = mx;
    dfl += (dF - dfl) * Math.min(1, d * 8);
    const sz = Math.abs(dfl) > 0.08 ? Math.sign(dfl) : 0;          // semnul lui ΔΦ (fluxul spre dreapta)
    ac += (Math.max(-1, Math.min(1, -dfl / 3)) - ac) * Math.min(1, d * 10);
    const x = P.x; x.clearRect(0, 0, 640, 290);
    // bobina: spire cu jumătatea din față în dreapta
    const X0 = 380, CY = 120;
    for (let i = 0; i < 8; i++) { const X = X0 + i * 16; x.strokeStyle = "rgba(232,162,90,.35)"; x.lineWidth = 3; x.beginPath(); x.ellipse(X, CY, 7, 46, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); x.strokeStyle = "#e8a25a"; x.beginPath(); x.ellipse(X, CY, 7, 46, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    linie(x, X0, 166, X0, 236, "#e8a25a", 2.5); linie(x, X0 + 112, 166, X0 + 112, 236, "#e8a25a", 2.5); linie(x, X0, 236, 520, 236, "#e8a25a", 2.5); linie(x, X0 + 112, 236, 600, 236, "#e8a25a", 2.5);
    galvanometru(x, C, 560, 236, ac, 30);
    // câmpul magnetului în bobină (B) și câmpul indus (Bi)
    const f = flux(mx), Lb = Math.min(90, Math.abs(f) * 60);
    if (Lb > 4) { sageata(x, 436 - pol * Lb / 2, 112, 436 + pol * Lb / 2, 112, C.sky, 3); text(x, "B", 436 + pol * (Lb / 2 + 12), 108, C.sky, "center", "italic 700 15px 'Times New Roman', serif"); }
    if (sz) {
      sageata(x, 436 + sz * 40, 140, 436 - sz * 40, 140, "#ffd166", 3); text(x, "Bi", 436 - sz * 54, 146, "#ffd166", "center", "italic 700 15px 'Times New Roman', serif");
      // Bi spre stânga (−x): pe spirele din față curentul urcă; spre dreapta: coboară
      for (let i = 0; i < 8; i += 2) { const X = X0 + i * 16 + 7; sz > 0 ? sageata(x, X, CY + 14, X, CY - 8, "#ff8a5c", 2) : sageata(x, X, CY - 14, X, CY + 8, "#ff8a5c", 2); }
      text(x, sz > 0 ? "N" : "S", X0 - 22, 60, sz > 0 ? "#ff7a6e" : "#8fc2ff", "center", "900 20px Inter, sans-serif");
      // forța asupra magnetului: respingere dacă fețele au același nume
      const resp = (sz > 0) === (pol > 0); sageata(x, mx, 160, mx + (resp ? -40 : 40), 160, "#ffd166", 2.5); text(x, TR(resp ? "respingere" : "atracție"), mx, 182, "#ffd166", "center", "600 12px Inter, sans-serif");
    }
    magnetBara(x, mx, CY, 120, 32, pol > 0);
    text(x, TR("bobina"), 436, 22, C.muted, "center", "600 13px Inter, sans-serif");
    const m = Math.abs(dfl) > 0.08;
    r.m.textContent = !m ? "stă pe loc" : (dfl * pol > 0 ? "se apropie de bobină" : "se îndepărtează de bobină");
    r.d.textContent = !sz ? "ΔΦ = 0: curent indus nu există" : (sz * pol > 0 ? "|Φ| crește" : "|Φ| scade");
    r.b.textContent = !sz ? "nu există" : (sz * pol > 0 ? "opus câmpului magnetului" : "în același sens cu câmpul magnetului");
    r.f.textContent = !sz ? "—" : sz > 0 ? "pol nord" : "pol sud";
  });
};

/* ---------- 1.6 Fluxul magnetic prin spiră ---------- */
S.flux = (el) => {
  const C = culori(), box = cutie(el, "Simulare: fluxul magnetic prin cadru");
  indemn(box, "Rotește cadrul în câmpul magnetic omogen și schimbă inducția, aria și numărul de spire. Cadrul este văzut din lateral.");
  const P = panza(box, 640, 280, "Un cadru plan este rotit într-un câmp magnetic omogen; fluxul depinde de unghiul dintre normală și liniile de inducție");
  const r = afisaj(box, [["a", "Unghiul α dintre normală și B"], ["s", "Aria proiecției Sn"], ["f", "Fluxul Φ = NBS cos α"]]);
  const ctl = controale(box, `${rng("a", "α, °", 0, 180, 5, 30)}${rng("B", "B, T", 0.1, 1, 0.1, 0.5)}${rng("S", "S, cm²", 20, 200, 10, 100)}${rng("N", "N, spire", 1, 100, 1, 1)}<label><input type="checkbox" data-k="r"> rotește uniform</label>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let ung = 30;
  return bucla(P.c, (dt) => {
    if (g("r").checked) { ung = (ung + dt * 40) % 360; g("a").value = Math.round(ung > 180 ? 360 - ung : ung); } else ung = +g("a").value;
    const a = ung * Math.PI / 180, B = +g("B").value, S2 = +g("S").value * 1e-4, N = +g("N").value, Fl = N * B * S2 * Math.cos(a);
    g("a").nextElementSibling.textContent = Math.round(ung > 180 ? 360 - ung : ung); g("B").nextElementSibling.textContent = fx(B, 1); g("S").nextElementSibling.textContent = g("S").value; g("N").nextElementSibling.textContent = N;
    const x = P.x; x.clearRect(0, 0, 640, 280);
    const nl = Math.round(3 + B * 9), CX = 190, CY = 140, H = 40 + Math.sqrt(+g("S").value) * 8;
    for (let k = 0; k < nl; k++) { const y = 20 + (k + 0.5) * 240 / nl; linie(x, 10, y, 370, y, "rgba(126,224,245,.45)", 1.5); sageata(x, 40, y, 60, y, "rgba(126,224,245,.8)", 1.5); }
    text(x, "B", 352, 16, C.sky, "center", "italic 700 16px 'Times New Roman', serif");
    // cadrul văzut din lateral: un segment; normala face unghiul α cu B
    const nx = Math.cos(a), ny = -Math.sin(a), tx = -ny, ty = nx;         // direcția cadrului ⟂ normală
    linie(x, CX - tx * H / 2, CY - ty * H / 2, CX + tx * H / 2, CY + ty * H / 2, "#e8a25a", 7);
    sageata(x, CX, CY, CX + nx * 70, CY + ny * 70, C.ink, 2.5); text(x, "n", CX + nx * 84, CY + ny * 84 + 5, C.ink, "center", "italic 700 16px 'Times New Roman', serif");
    const hp = Math.abs(H * Math.cos(a));
    linie(x, CX + 120, CY - hp / 2, CX + 120, CY + hp / 2, "#ffd166", 4, false); text(x, "Sn", CX + 136, CY + 5, "#ffd166", "left", "italic 700 15px 'Times New Roman', serif");
    if (a > 0.05 && a < Math.PI - 0.05) { x.strokeStyle = C.muted; x.lineWidth = 1.5; x.beginPath(); x.arc(CX, CY, 34, -a, 0); x.stroke(); text(x, "α", CX + 46, CY - 6, C.ink, "center", "italic 700 15px 'Times New Roman', serif"); }
    // graficul Φ(α)
    const GX = 400, GY = 140, GW = 220, GH = 90;
    linie(x, GX, GY, GX + GW, GY, C.muted, 1.5); linie(x, GX, GY - GH - 10, GX, GY + GH + 10, C.muted, 1.5);
    text(x, "Φ", GX - 10, GY - GH - 12, C.ink, "center", "italic 700 15px 'Times New Roman', serif"); text(x, "α", GX + GW, GY + 18, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    text(x, "180°", GX + GW / 2, GY + 18, C.muted, "center", "600 11px Inter, sans-serif"); text(x, "360°", GX + GW - 18, GY - 6, C.muted, "center", "600 11px Inter, sans-serif");
    x.strokeStyle = "#ffd166"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= 100; i++) { const t = i / 100 * PI2, yy = GY - GH * Math.cos(t); i ? x.lineTo(GX + i / 100 * GW, yy) : x.moveTo(GX, yy); } x.stroke();
    disc(x, GX + ((ung % 360) / 360) * GW, GY - GH * Math.cos(a), 6, C.ink);
    r.a.textContent = Math.round(ung > 180 ? 360 - ung : ung) + "°"; r.s.textContent = taie(fx(Math.abs(+g("S").value * Math.cos(a)), 1)) + " cm²";
    r.f.textContent = (Math.abs(Fl) < 1e-9 ? "0" : sci(Fl)) + " Wb";
  });
};

/* ---------- 1.6 Bara care se deplasează în câmp magnetic: ℰ = Blυ ---------- */
S.baraMobila = (el) => {
  const C = culori(), box = cutie(el, "Simulare: t.e.m. de inducție în conductorul care se mișcă");
  indemn(box, "Bara alunecă pe șine perpendicular pe liniile câmpului (B intră în desen). Schimbă viteza, inducția, lungimea barei și rezistența circuitului.");
  const P = panza(box, 640, 280, "O bară conductoare se deplasează pe două șine într-un câmp magnetic; în circuit apare curentul indus");
  const r = afisaj(box, [["e", "T.e.m. ℰi = Blυ"], ["i", "Curentul Ii = ℰi/R"], ["f", "Forța de frânare IilB"], ["s", "Sensul curentului în bară"]]);
  const ctl = controale(box, `${rng("v", "υ, m/s", 0, 5, 0.5, 2)}${rng("B", "B, T", 0.1, 1, 0.1, 0.5)}${rng("l", "l, m", 0.1, 0.5, 0.05, 0.3)}${rng("R", "R, Ω", 1, 10, 1, 2)}<button class="btn alt" data-k="s">Schimbă sensul vitezei</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let bx = 260, sens = 1, t = 0;
  g("s").onclick = () => { sens = -sens; };
  return bucla(P.c, (dt) => {
    const v = +g("v").value, B = +g("B").value, l = +g("l").value, R = +g("R").value, E = B * l * v, I = E / R, F = I * l * B;
    ["v", "B", "R"].forEach((k) => g(k).nextElementSibling.textContent = fx(+g(k).value, k === "R" ? 0 : 1)); g("l").nextElementSibling.textContent = fx(l, 2);
    t += dt; bx += sens * v * dt * 40; if (bx > 600) bx = 170; if (bx < 170) bx = 600;
    const x = P.x; x.clearRect(0, 0, 640, 280);
    const Ys = 140 - l * 200, Yj = 140 + l * 200;
    x.fillStyle = "rgba(126,224,245,.05)"; x.fillRect(110, 10, 520, 260); campX(x, 110, 10, 630, 270, 34, false, ".35");
    text(x, "B", 616, 28, C.sky, "center", "italic 700 16px 'Times New Roman', serif");
    linie(x, 50, Ys, 630, Ys, C.muted, 3); linie(x, 50, Yj, 630, Yj, C.muted, 3);
    linie(x, 50, Ys, 50, 120, C.muted, 3); linie(x, 50, 160, 50, Yj, C.muted, 3); cutieR(x, 38, 120, 24, 40, 4, "rgba(255,255,255,.1)", C.ink); text(x, "R", 74, 146, C.ink, "left", "italic 700 15px 'Times New Roman', serif");
    linie(x, bx, Ys - 10, bx, Yj + 10, "#e8a25a", 8);
    if (v > 0) {
      sageata(x, bx, 140, bx + sens * 70, 140, C.sky, 3); text(x, "υ", bx + sens * 82, 146, C.sky, "center", "italic 700 16px 'Times New Roman', serif");
      // B intră în desen; viteza spre dreapta: forța Lorentz pe sarcinile + este în sus, curentul urcă prin bară
      const up = sens > 0;
      text(x, "+", bx + 16, (up ? Ys : Yj) + (up ? 22 : -8), "#ff7a6e", "center", "900 18px Inter, sans-serif"); text(x, "−", bx + 16, (up ? Yj : Ys) + (up ? -8 : 22), "#8fc2ff", "center", "900 18px Inter, sans-serif");
      for (let k = 0; k < 6; k++) {                    // curentul în circuit (sens trigonometric pentru υ spre dreapta)
        const u = ((t * (0.15 + I * 0.08) + k / 6) % 1 + 1) % 1, per = 2 * (bx - 50) + 2 * (Yj - Ys), s = (up ? u : 1 - u) * per;
        let px, py; if (s < Yj - Ys) { px = bx; py = Yj - s; } else if (s < Yj - Ys + bx - 50) { px = bx - (s - (Yj - Ys)); py = Ys; } else if (s < 2 * (Yj - Ys) + bx - 50) { px = 50; py = Ys + (s - (Yj - Ys) - (bx - 50)); } else { px = 50 + (s - 2 * (Yj - Ys) - (bx - 50)); py = Yj; }
        disc(x, px, py, 3.5, "#fff6c2");
      }
      sageata(x, bx - 18, up ? 190 : 90, bx - 18, up ? 90 : 190, "#ffd166", 2.5); text(x, "Ii", bx - 34, 146, "#ffd166", "center", "italic 700 15px 'Times New Roman', serif");
      sageata(x, bx, 210, bx - sens * Math.min(60, 12 + F * 200), 210, "#ff8a5c", 3); text(x, "F", bx - sens * 70, 228, "#ff8a5c", "center", "italic 700 14px 'Times New Roman', serif");
    }
    r.e.textContent = fx(E, 2) + " V"; r.i.textContent = fx(I, 2) + " A"; r.f.textContent = sci(F) + " N";
    r.s.textContent = v === 0 ? "nu există curent" : sens > 0 ? "în sus (spre șina de sus)" : "în jos (spre șina de jos)";
  });
};

/* ---------- 1.7 Autoinducția la închiderea și deschiderea circuitului ---------- */
S.autoind = (el) => {
  const C = culori(), box = cutie(el, "Simulare: autoinducția la închiderea și la deschiderea circuitului");
  indemn(box, "Închide și deschide întrerupătorul. Becul B₁ este legat în serie cu bobina, iar becul B₂ cu un reostat de aceeași rezistență. Timpul este încetinit de 20 de ori.");
  const P = panza(box, 640, 300, "Două ramuri în paralel: una cu bobină și becul B1, alta cu reostat și becul B2; graficul arată curenții în timp");
  const r = afisaj(box, [["t", "Constanta de timp τ = L/R"], ["i1", "Curentul prin B₁ (bobina)"], ["i2", "Curentul prin B₂ (reostatul)"], ["e", "T.e.m. de autoinducție"]]);
  const ctl = controale(box, `<button class="btn" data-k="k">Închide K</button>${rng("L", "L, H", 0.5, 4, 0.5, 2)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const EM = 6, R = 10, I0 = EM / R, LENT = 20;
  let inchis = false, i1 = 0, i2 = 0, ea = 0, istoric = [], timp = 0;
  g("k").onclick = () => { inchis = !inchis; g("k").textContent = inchis ? "Deschide K" : "Închide K"; };
  return bucla(P.c, (dt) => {
    const L = +g("L").value; g("L").nextElementSibling.textContent = fx(L, 1);
    const h = dt / LENT; timp += dt;
    if (inchis) { ea = EM - i1 * R; i1 += ea / L * h; i2 = I0; }                                                           // ramura cu bobina crește treptat
    else { ea = -i1 * 2 * R; i1 += ea / L * h; i2 = -i1; }                                                               // după deschidere: bucla bobină–becuri
    if (Math.abs(i1) < 1e-4) i1 = 0; if (!inchis && Math.abs(i2) < 1e-4) i2 = 0;
    istoric.push([i1, i2]); if (istoric.length > 360) istoric.shift();
    const x = P.x; x.clearRect(0, 0, 640, 300);
    // schema
    const fir = (pts) => { x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
    fir([[90, 50], [30, 50], [30, 118]]); fir([[30, 132], [30, 170]]); fir([[30, 200], [30, 270], [300, 270], [300, 230]]);
    linie(x, 14, 118, 46, 118, C.ink, 2); linie(x, 22, 132, 38, 132, C.ink, 6);
    disc(x, 30, 170, 3, C.ink); disc(x, 30, 200, 3, C.ink); inchis ? linie(x, 30, 170, 30, 200, C.acc, 3) : linie(x, 30, 170, 48, 192, C.ink, 2.5); text(x, "K", 54, 192, C.ink, "left", "700 14px Inter, sans-serif");
    fir([[90, 50], [90, 230]]); fir([[90, 50], [120, 50]]); fir([[90, 230], [120, 230]]);
    x.strokeStyle = "#e8a25a"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i < 5; i++) x.arc(130 + i * 16, 50, 8, Math.PI, 0); x.stroke(); text(x, "L", 162, 32, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    fir([[194, 50], [230, 50]]); bec(x, 246, 50, Math.min(1, (i1 / I0) ** 2)); fir([[262, 50], [300, 50], [300, 230]]); text(x, "B₁", 246, 84, C.ink, "center", "700 13px Inter, sans-serif");
    cutieR(x, 120, 222, 76, 16, 3, "rgba(255,255,255,.1)", C.ink); text(x, "R", 158, 256, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    fir([[196, 230], [230, 230]]); bec(x, 246, 230, Math.min(1, (i2 / I0) ** 2)); fir([[262, 230], [300, 230]]); text(x, "B₂", 246, 204, C.ink, "center", "700 13px Inter, sans-serif");
    // graficul curenților
    const GX = 350, GY = 190, GW = 270, GH = 150, KI = 85;
    linie(x, GX, GY, GX + GW, GY, C.muted, 1.5); linie(x, GX, GY + 95, GX, GY - 105, C.muted, 1.5);
    linie(x, GX, GY - KI, GX + GW, GY - KI, "rgba(255,255,255,.15)", 1, true);
    text(x, "I", GX - 10, GY - 108, C.ink, "center", "italic 700 15px 'Times New Roman', serif"); text(x, "t", GX + GW, GY + 18, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    const curba = (j, col) => { x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath(); istoric.forEach((p, i) => { const xx = GX + i * GW / 360, yy = GY - KI * p[j] / I0; i ? x.lineTo(xx, yy) : x.moveTo(xx, yy); }); x.stroke(); };
    curba(1, "#5ad1ef"); curba(0, "#ff9a4d");
    text(x, TR("B₁, cu bobina"), GX + 10, 24, "#ff9a4d", "left", "700 12px Inter, sans-serif"); text(x, TR("B₂, cu reostatul"), GX + 140, 24, "#5ad1ef", "left", "700 12px Inter, sans-serif");
    r.t.textContent = sci(L / R) + " s"; r.i1.textContent = fx(i1, 2) + " A"; r.i2.textContent = fx(i2, 2) + " A"; r.e.textContent = fx(Math.abs(ea), 2) + " V";
  });
};

/* ---------- 1.8 Energia câmpului magnetic al bobinei ---------- */
S.energieB = (el) => {
  const C = culori(), box = cutie(el, "Simulare: energia câmpului magnetic al bobinei");
  indemn(box, "Schimbă inductanța și intensitatea curentului. Compară energia câmpului magnetic Wm = LI²/2 cu energia cinetică mυ²/2.");
  const P = panza(box, 640, 260, "O bobină parcursă de curent; graficul energiei câmpului magnetic în funcție de intensitatea curentului");
  const r = afisaj(box, [["f", "Fluxul propriu Φ = LI"], ["w", "Energia Wm = LI²/2"], ["a", "Analogia mecanică"]]);
  const ctl = controale(box, `${rng("L", "L, mH", 10, 500, 10, 80)}${rng("I", "I, A", 0, 4, 0.1, 0.5)}`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  return bucla(P.c, () => {
    const L = +g("L").value / 1000, I = +g("I").value, W = L * I * I / 2;
    g("L").nextElementSibling.textContent = g("L").value; g("I").nextElementSibling.textContent = fx(I, 1);
    const x = P.x; x.clearRect(0, 0, 640, 260);
    const n = Math.round(I * 3);
    for (let k = 0; k < n; k++) { const y = 70 + (k + 0.5) * 80 / Math.max(n, 1); linie(x, 40, y, 300, y, "rgba(126,224,245,.6)", 1.6); sageata(x, 160, y, 178, y, "rgba(126,224,245,.9)", 1.4); }
    const nsp = Math.round(6 + L * 1000 / 40);
    for (let i = 0; i < Math.min(nsp, 18); i++) { const X = 60 + i * 13; x.strokeStyle = "rgba(232,162,90,.35)"; x.lineWidth = 3; x.beginPath(); x.ellipse(X, 110, 5, 46, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); x.strokeStyle = "#e8a25a"; x.beginPath(); x.ellipse(X, 110, 5, 46, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    text(x, TR("mai multe spire: inductanță mai mare"), 170, 190, C.muted, "center", "600 12px Inter, sans-serif");
    // graficul W(I) pentru L ales
    const GX = 360, GY = 220, GW = 250, GH = 170, Wm = L * 16 / 2;
    linie(x, GX, GY, GX + GW, GY, C.muted, 1.5); linie(x, GX, GY, GX, GY - GH - 8, C.muted, 1.5);
    text(x, "Wm", GX - 4, GY - GH - 14, C.ink, "center", "italic 700 14px 'Times New Roman', serif"); text(x, "I", GX + GW, GY + 18, C.ink, "center", "italic 700 15px 'Times New Roman', serif");
    x.strokeStyle = "#ffd166"; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= 80; i++) { const ii = 4 * i / 80, yy = GY - GH * (L * ii * ii / 2) / Wm; i ? x.lineTo(GX + i / 80 * GW, yy) : x.moveTo(GX, yy); } x.stroke();
    disc(x, GX + I / 4 * GW, GY - GH * W / Wm, 6, C.ink);
    text(x, "4 A", GX + GW - 10, GY + 18, C.muted, "center", "600 11px Inter, sans-serif");
    r.f.textContent = sci(L * I) + " Wb"; r.w.textContent = sci(W) + " J"; r.a.textContent = "L ↔ m, I ↔ υ";
  });
};

window.SIMS = S;
}
