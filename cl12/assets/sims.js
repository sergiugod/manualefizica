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









/* == simulările capitolului 1, refăcute == */
/* Schela comună: pași numerotați, desen, explicație care se schimbă, valori, butoane. Pe telefon panoul al doilea trece sub desen. */
const LX = (a) => (Array.isArray(a) ? a[{ ro: 0, ru: 1, en: 2 }[(window.I18N && window.I18N.limba) || "ro"]] : a);
const UX = { N: LX([" N", " Н", " N"]), A: LX([" A", " А", " A"]), T: LX([" T", " Тл", " T"]), V: LX([" V", " В", " V"]), J: LX([" J", " Дж", " J"]), Wb: LX([" Wb", " Вб", " Wb"]), m: LX([" m", " м", " m"]), cm: LX([" cm", " см", " cm"]), s: LX([" s", " с", " s"]), ms: LX([" m/s", " м/с", " m/s"]) };
const ITX = "italic 700 19px 'Times New Roman', serif", INX = (n, g = 700) => `${g} ${n}px Inter, sans-serif`;
function etX(x, s, X, Y, col, al = "center", f = INX(13)) { x.save(); x.lineJoin = "round"; x.strokeStyle = "#0b1730"; x.lineWidth = 4; x.font = f; x.textAlign = al; x.strokeText(s, X, Y); x.restore(); text(x, s, X, Y, col, al, f); }
function schela(el, o) {
  const C = culori(), box = cutie(el, LX(o.t)); indemn(box, LX(o.i));
  const pasi = controale(box, o.pasi.map((p, i) => `<button class="btn alt" data-p="${i}">${LX(p)}</button>`).join("")); pasi.style.marginBottom = "14px";
  const mic = !!(el.clientWidth && el.clientWidth < 480), W = mic ? 390 : 640, H = mic && o.panou ? o.H + o.panou + 10 : o.H, P = panza(box, W, H, LX(o.alt)); P.c.style.maxHeight = mic ? "none" : "460px";
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = o.rd ? afisaj(box, o.rd.map(([k, l]) => [k, LX(l)])) : {}, ctl = controale(box, o.ctl || ""), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let ult = "";
  return { C, box, P, x: P.x, W, H, mic, r, ctl, g, pasi,
    v: (k) => +g(k).value, pune: (k, a) => { const e = g(k); e.value = a; }, val: (k, t) => { const e = ctl.querySelector(`[data-v="${k}"]`); if (e && e.textContent !== t) e.textContent = t; },
    spune: (a) => { const t = LX(a); if (t !== ult) { expl.innerHTML = t; ult = t; } }, pas: (f) => { pasi.onclick = (e) => { const b = e.target.closest("[data-p]"); if (b) f(+b.dataset.p); }; },
    panou: (titlu, fn) => { const x = P.x; x.save(); mic ? x.translate(8, o.H + 2) : x.translate(394, 10); cutieR(x, 0, 0, mic ? 374 : 238, mic ? o.panou : o.H - 20, 14, "rgba(255,255,255,.05)", C.line); if (titlu) text(x, LX(titlu), mic ? 187 : 119, 24, C.ink, "center", INX(14)); fn(x, mic ? 374 : 238, mic ? o.panou : o.H - 20); x.restore(); },
    inPanou: (a, b) => (mic ? [a - 8, b - o.H - 2] : [a - 394, b - 10]) };
}
/* buton glisant desenat pe pânză, legat de glisorul de sub desen */
function glisX(S1, X, Y, L, k, et, col) {
  const e = S1.g(k), lo = +e.min, hi = +e.max;
  return { des: () => { const x = S1.x, p = X + L * (+e.value - lo) / (hi - lo); linie(x, X, Y, X + L, Y, "#50648c", 6); linie(x, X, Y, p, Y, col, 6); disc(x, p, Y, 11, "#fff"); disc(x, p, Y, 7, col); etX(x, et(+e.value), X, Y - 17, C_INK, "left", INX(13)); },
    prins: (a, b) => a > X - 18 && a < X + L + 18 && Math.abs(b - Y) < 20, trage: (a) => { e.value = lo + (hi - lo) * Math.max(0, Math.min(1, (a - X) / L)); e.dispatchEvent(new Event("input", { bubbles: true })); } };
}
const C_INK = "#e8f0ff";
/* bobină cu umbre; X0–X1, n spire */
function spireX(x, X0, X1, CY, ry, n, fata) { const p = (X1 - X0) / n; for (let i = 0; i < n; i++) { const X = X0 + p * (i + 0.5); for (const [w, c] of fata ? [[7, "#7a4218"], [4.6, "#e08f4e"], [1.4, "#ffd9a8"]] : [[6, "#5a3012"], [3.6, "#8a5226"]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.ellipse(X, CY, 7, ry, 0, fata ? -Math.PI / 2 : Math.PI / 2, fata ? Math.PI / 2 : Math.PI * 1.5); x.stroke(); } } }
function baraX(x, cx, cy, w, h, nDr) { const P1 = (a, b, c1, c2) => { const q = x.createLinearGradient(0, cy - h / 2, 0, cy + h / 2); q.addColorStop(0, c1); q.addColorStop(0.35, c2); q.addColorStop(1, a); return q; }; const R = P1("#8f1f1f", 0, "#f58a7e", "#d93b3b"), A = P1("#1b4a94", 0, "#7fb0fa", "#2f6fd6"); cutieR(x, cx - w / 2, cy - h / 2, w / 2 + 1, h, 3, nDr ? A : R, null); cutieR(x, cx, cy - h / 2, w / 2, h, 3, nDr ? R : A, null); text(x, nDr ? "S" : "N", cx - w / 4, cy + 7, "#fff", "center", INX(19, 900)); text(x, nDr ? "N" : "S", cx + w / 4, cy + 7, "#fff", "center", INX(19, 900)); }

/* ---------- 1.1 Liniile câmpului: bara magnetică și solenoidul ---------- */
S.campMagnet = (el) => {
  const Z = schela(el, { t: ["Simulare: liniile câmpului magnetic și busola", "Симуляция: линии магнитного поля и компас", "Simulation: magnetic field lines and the compass"],
    i: ["Trage busola mare prin jur: linia aprinsă este cea care trece chiar prin ea. Atinge magnetul ca să-l întorci.", "Перемещай большой компас: ярко светится линия, проходящая через него. Коснись магнита, чтобы перевернуть его.", "Drag the large compass around: the bright line is the one passing through it. Tap the magnet to turn it round."],
    alt: ["Un magnet sau un solenoid, liniile câmpului și o busolă mobilă", "Магнит или соленоид, линии поля и подвижный компас", "A magnet or a solenoid, the field lines and a movable compass"], H: 340,
    pasi: [["1. Magnetul-bară", "1. Полосовой магнит", "1. Bar magnet"], ["2. Solenoidul", "2. Соленоид", "2. Solenoid"], ["3. Inversează polii", "3. Поменяй полюса", "3. Swap the poles"], ["4. Busola în solenoid", "4. Компас в соленоиде", "4. Compass inside"]] });
  const { x, W, H, C } = Z, CX = W / 2, CY = 165, HW = 74; let sol = false, inv = 1, ac = [CX + 105, 70], linii = [], cheie = "", sus = null;
  Z.pas((p) => { if (p === 0) { sol = false; if (inS(...ac)) ac = [CX + 105, 70]; } if (p === 1) sol = true; if (p === 2) inv = -inv; if (p === 3) { sol = true; ac = [CX, CY]; } });
  const camp = (px, py) => { const f = (x0, s) => { const dx = px - x0, dy = py - CY, d = Math.max(8, Math.hypot(dx, dy)); return [s * dx / d ** 3, s * dy / d ** 3]; }, a = f(CX + inv * HW, 1), b = f(CX - inv * HW, -1); return [a[0] + b[0], a[1] + b[1]]; };
  const inS = (a, b) => Math.abs(a - CX) < HW && Math.abs(b - CY) < (sol ? 40 : 20);
  const urma = (px, py, s) => { const p = [[px, py]]; for (let k = 0; k < 1200; k++) { const [bx, by] = camp(px, py), m = Math.hypot(bx, by); px += s * 3 * bx / m; py += s * 3 * by / m; if (Math.hypot(px - (CX + s * -inv * HW), py - CY) < 7 || px < -400 || px > W + 400 || py < -400 || py > H + 400 || (k > 4 && inS(px, py))) break; p.push([px, py]); } return p; };
  const calc = () => { linii = []; for (const s of [1, -1]) for (let k = 0; k < 16; k++) { const a = (k + 0.5) / 16 * PI2, X = CX + s * inv * HW + 7 * Math.cos(a), Y = CY + 7 * Math.sin(a); if (inS(X, Y)) continue; const p = urma(X, Y, s); if (s < 0) p.reverse(); linii.push(p); } };
  const trage = (p, col, gr, w) => { x.strokeStyle = col; x.lineWidth = gr; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); const viz = ([a, b]) => a > 8 && a < W - 8 && b > 8 && b < H - 8, M = p.length < 60 ? [Math.floor(p.length / 2)] : [30, p.length - 30]; if (p.length > 12) for (const m of M) if (viz(p[m]) && m > 4 && m + 3 < p.length) sageata(x, ...p[m - 4], ...p[m + 3], w || col, Math.max(2.4, gr)); };
  tragere(Z.P, { start: (a, b) => { sus = [a, b, Math.hypot(a - ac[0], b - ac[1]) < 34]; return sus[2] || inS(a, b); }, muta: (a, b) => { if (sus[2]) ac = [Math.max(26, Math.min(W - 26, a)), Math.max(26, Math.min(H - 26, b))]; }, lasa: () => { if (!sus[2]) inv = -inv; } });
  return bucla(Z.P.c, () => {
    x.clearRect(0, 0, W, H); const ch = inv + "" + sol; if (ch !== cheie) { cheie = ch; calc(); }
    linii.forEach((p) => trage(p, "rgba(126,224,245,.38)", 1.6, "rgba(126,224,245,.75)"));
    for (let i = 40; i < W; i += (W - 80) / 6) for (const j of [28, H - 28]) { const [a, b] = camp(i, j); busola(x, i, j, Math.atan2(b, a), 10); } for (const i of [30, W - 30]) for (const j of [95, 165, 235]) { const [a, b] = camp(i, j); busola(x, i, j, Math.atan2(b, a), 10); }
    const in1 = inS(...ac), [bx, by] = in1 ? [inv, 0] : camp(...ac);
    if (!in1) trage(urma(...ac, -1).reverse().concat(urma(...ac, 1)), "#ffd166", 2.6);
    if (sol) { spireX(x, CX - HW, CX + HW, CY, 40, 12, false); for (const d of [-26, -9, 9, 26]) sageata(x, CX - inv * (HW + 8), CY + d, CX + inv * (HW + 8), CY + d, in1 && Math.abs(ac[1] - CY - d) < 10 ? "#ffd166" : "rgba(126,224,245,.85)", 2); spireX(x, CX - HW, CX + HW, CY, 40, 12, true); for (let i = 1; i < 12; i += 3) { const X = CX - HW + (i + 0.5) * 2 * HW / 12 + 7; sageata(x, X, CY - inv * 13, X, CY + inv * 13, "#fff", 2.4); } etX(x, "N", CX + inv * (HW + 22), CY - 44, "#ff8a7e", "center", INX(20, 900)); etX(x, "S", CX - inv * (HW + 22), CY - 44, "#8fc2ff", "center", INX(20, 900)); }
    else baraX(x, CX, CY, 2 * HW, 38, inv > 0);
    if (in1 && sol) disc(x, ac[0], ac[1], 25, "rgba(11,23,48,.88)");
    busola(x, ac[0], ac[1], Math.atan2(by, bx), 25);
    const dN = Math.hypot(ac[0] - CX - inv * HW, ac[1] - CY), dS = Math.hypot(ac[0] - CX + inv * HW, ac[1] - CY);
    Z.spune(in1 ? ["<b>În interiorul solenoidului</b> liniile sunt paralele și la distanțe egale: câmpul este omogen. Aici ele merg de la S la N.", "<b>Внутри соленоида</b> линии параллельны и идут на равных расстояниях: поле однородное. Здесь они направлены от S к N.", "<b>Inside the solenoid</b> the lines are parallel and equally spaced: the field is uniform. Here they run from S to N."]
      : dN < 70 ? ["<b>Lângă polul nord</b> liniile sunt dese, deci câmpul este puternic. Vârful roșu al acului arată în afară: liniile ies din polul N.", "<b>У северного полюса</b> линии густые, поле сильное. Красный конец стрелки направлен наружу: линии выходят из полюса N.", "<b>Near the north pole</b> the lines are close together, so the field is strong. The red tip points outwards: the lines come out of the N pole."]
      : dS < 70 ? ["<b>Lângă polul sud</b> vârful roșu al acului arată spre magnet: liniile intră în polul S.", "<b>У южного полюса</b> красный конец стрелки направлен к магниту: линии входят в полюс S.", "<b>Near the south pole</b> the red tip points towards the source: the lines enter the S pole."]
      : ["<b>Departe de poli</b> liniile sunt rare, deci câmpul este mai slab. Acul se așază de-a lungul liniei care trece prin el, în sensul de la N spre S.", "<b>Вдали от полюсов</b> линии редкие, поле слабее. Стрелка располагается вдоль линии, проходящей через неё, в направлении от N к S.", "<b>Far from the poles</b> the lines are sparse, so the field is weaker. The needle lies along the line passing through it, in the direction from N to S."]);
  });
};

/* ---------- 1.1 Câmpul conductorului rectiliniu ---------- */
S.campB = (el) => {
  const Z = schela(el, { t: ["Simulare: câmpul magnetic al unui fir cu curent", "Симуляция: магнитное поле провода с током", "Simulation: the magnetic field of a wire carrying a current"],
    i: ["În stânga vezi firul din capăt, în dreapta din lateral. Trage busola mare mai aproape sau mai departe; atinge firul ca să inversezi curentul.", "Слева провод виден с торца, справа — сбоку. Передвигай большой компас ближе или дальше; коснись провода, чтобы изменить направление тока.", "On the left you see the wire end-on, on the right from the side. Drag the large compass closer or farther; tap the wire to reverse the current."],
    alt: ["Un fir cu curent văzut din capăt, cu busole în jur, și același fir văzut din lateral", "Провод с током с торца, с компасами вокруг, и тот же провод сбоку", "A wire with current seen end-on with compasses around it, and the same wire from the side"], H: 340, panou: 230,
    pasi: [["1. Fără curent", "1. Без тока", "1. No current"], ["2. Pornește curentul", "2. Включи ток", "2. Switch the current on"], ["3. Inversează curentul", "3. Измени направление", "3. Reverse the current"], ["4. Depărtează busola", "4. Отодвинь компас", "4. Move the compass away"]],
    rd: [["r", ["Distanța până la fir r", "Расстояние до провода r", "Distance to the wire r"]], ["B", ["Inducția câmpului firului B", "Индукция поля провода B", "Induction of the wire's field B"]], ["c", ["Față de câmpul Pământului (50 μT)", "По сравнению с полем Земли (50 мкТл)", "Compared with the Earth's field (50 μT)"]]], ctl: `${rng("I", "I, A", 0, 30, 1, 0)}<button class="btn alt" data-k="s">${LX(["Schimbă sensul curentului", "Изменить направление тока", "Reverse the current"])}</button>` });
  const { x, C } = Z, CX = 195, CY = 170; let s = 1, pr = [CX + 75, CY - 40], tin = null, mod = 0, f = 0; Z.g("s").onclick = () => { s = -s; };
  Z.pas((p) => { if (p === 0) Z.pune("I", 0); if (p === 1) { Z.pune("I", 15); s = 1; } if (p === 2) { if (!Z.v("I")) Z.pune("I", 15); s = -s; } if (p === 3) { if (!Z.v("I")) Z.pune("I", 15); const a = Math.atan2(pr[1] - CY, pr[0] - CX), d = Math.hypot(pr[0] - CX, pr[1] - CY) > 100 ? 50 : 140; pr = [CX + d * Math.cos(a), CY + d * Math.sin(a)]; } });
  tragere(Z.P, { start: (a, b) => { mod = Math.hypot(a - pr[0], b - pr[1]) < 32 ? 1 : Math.hypot(a - CX, b - CY) < 30 ? 2 : 0; return mod > 0; }, muta: (a, b) => { if (mod === 1) { const d = Math.hypot(a - CX, b - CY) || 1, k = Math.max(38, d) / d; pr = [Math.max(24, Math.min(366, CX + (a - CX) * k)), Math.max(24, Math.min(316, CY + (b - CY) * k))]; } }, lasa: () => { if (mod === 2) s = -s; } });
  const un = (a, b, I) => (I ? Math.atan2(b - CY, a - CX) - s * Math.PI / 2 : -Math.PI / 2);
  return bucla(Z.P.c, (dt) => {
    const I = Z.v("I"); Z.val("I", I + ""); f = (f + dt * I / 12) % 1; x.clearRect(0, 0, Z.W, Z.H);
    if (I) [45, 90, 135].forEach((R) => { x.strokeStyle = "rgba(126,224,245,.4)"; x.lineWidth = 1.8; x.beginPath(); x.arc(CX, CY, R, 0, PI2); x.stroke(); for (const a of [0.8, 3.94]) { const t = a - s * Math.PI / 2, X = CX + R * Math.cos(a), Y = CY + R * Math.sin(a); sageata(x, X - 9 * Math.cos(t), Y - 9 * Math.sin(t), X + 9 * Math.cos(t), Y + 9 * Math.sin(t), C.sky, 2.6); } });
    for (let i = 0; i < 12; i++) for (const R of [67, 112]) { const a = i * PI2 / 12 + (R > 100 ? 0.26 : 0), X = CX + R * Math.cos(a), Y = CY + R * Math.sin(a); if (Math.hypot(X - pr[0], Y - pr[1]) > 36) busola(x, X, Y, un(X, Y, I), 11); }
    linie(x, CX, CY, ...pr, "rgba(255,209,102,.8)", 1.6, true); etX(x, "r", (CX + pr[0]) / 2 + 8, (CY + pr[1]) / 2 - 8, "#ffd166", "center", ITX);
    sfera(x, CX, CY, 20, "#ffcf9a", "#b8601c"); if (I) { if (s > 0) disc(x, CX, CY, 5, "#1b1b1b"); else { linie(x, CX - 8, CY - 8, CX + 8, CY + 8, "#1b1b1b", 3.4); linie(x, CX + 8, CY - 8, CX - 8, CY + 8, "#1b1b1b", 3.4); } }
    busola(x, ...pr, un(...pr, I), 25);
    Z.panou(["Văzut din lateral", "Вид сбоку", "Seen from the side"], (x, w, h) => {
      const X = w / 2, Y = h / 2 + 12, el2 = (R, a0, a1) => { x.beginPath(); x.ellipse(X, Y, R, R * 0.3, 0, a0, a1); x.stroke(); };
      x.strokeStyle = I ? "rgba(126,224,245,.55)" : "rgba(126,224,245,.08)"; x.lineWidth = 2; for (const R of [40, 70, 100]) el2(R, Math.PI, PI2);
      const gr = x.createLinearGradient(X - 9, 0, X + 9, 0); gr.addColorStop(0, "#8a4a1c"); gr.addColorStop(0.4, "#ffcf9a"); gr.addColorStop(1, "#8a4a1c"); cutieR(x, X - 9, 40, 18, h - 54, 4, gr, null);
      if (I) for (let i = 0; i < 6; i++) { const u = ((f + i / 6) % 1), yy = s > 0 ? h - 18 - u * (h - 66) : 46 + u * (h - 66); disc(x, X, yy, 3.4, "#fff"); }
      x.strokeStyle = I ? C.sky : "rgba(126,224,245,.08)"; for (const R of [40, 70, 100]) el2(R, 0, Math.PI);
      if (I) { for (const R of [40, 70, 100]) sageata(x, X - s * 9, Y + R * 0.3, X + s * 11, Y + R * 0.3, C.sky, 2.6); sageata(x, X + 30, s > 0 ? 92 : 48, X + 30, s > 0 ? 48 : 92, "#fff", 4); etX(x, "I", X + 46, 76, "#fff", "center", ITX); etX(x, "B", X + 100, Y + 40, C.sky, "center", ITX); }
    });
    const d = Math.hypot(pr[0] - CX, pr[1] - CY) / 1000, B = MU0 * I / (PI2 * d) * 1e6, mt = LX([" μT", " мкТл", " μT"]), rr = fx(d * 100, 1) + UX.cm;
    Z.r.r.textContent = rr; Z.r.B.textContent = fx(B, 0) + mt; Z.r.c.textContent = I ? LX([`de ${fx(B / 50, 1)} ori`, `в ${fx(B / 50, 1)} раза`, `${fx(B / 50, 1)} times`]) : "0";
    Z.spune(!I ? ["<b>Curentul este oprit.</b> Toate busolele arată spre nord: asupra lor acționează numai câmpul Pământului.", "<b>Тока нет.</b> Все компасы показывают на север: на них действует только поле Земли.", "<b>The current is off.</b> All the compasses point north: only the Earth's field acts on them."]
      : s > 0 ? [`<b>Curentul vine spre tine.</b> Liniile sunt cercuri în jurul firului, iar sensul lor este contrar acelor de ceasornic. Cu degetul mare al mâinii drepte de-a lungul curentului, celelalte degete arată sensul lui B. La ${rr}: B ≈ ${fx(B, 0)} μT.`, `<b>Ток идёт к тебе.</b> Линии — окружности вокруг провода, направленные против часовой стрелки. Если большой палец правой руки направить по току, остальные покажут направление B. На расстоянии ${rr}: B ≈ ${fx(B, 0)} мкТл.`, `<b>The current comes towards you.</b> The lines are circles around the wire, running anticlockwise. With the thumb of your right hand along the current, the other fingers show the direction of B. At ${rr}: B ≈ ${fx(B, 0)} μT.`]
      : [`<b>Curentul se îndepărtează de tine.</b> Liniile sunt aceleași cercuri, dar sensul lor este cel al acelor de ceasornic. La ${rr}: B ≈ ${fx(B, 0)} μT. De două ori mai departe, B este de două ori mai mic.`, `<b>Ток идёт от тебя.</b> Линии — те же окружности, но направлены по часовой стрелке. На расстоянии ${rr}: B ≈ ${fx(B, 0)} мкТл. Вдвое дальше поле B вдвое меньше.`, `<b>The current goes away from you.</b> The lines are the same circles, but they run clockwise. At ${rr}: B ≈ ${fx(B, 0)} μT. Twice as far, B is half as large.`]);
  });
};

/* ---------- 1.3 Particula în câmp magnetic și în câmp electric ---------- */
S.lorentz = (el) => {
  const Z = schela(el, { t: ["Simulare: particula intră în câmp", "Симуляция: частица влетает в поле", "Simulation: a particle enters a field"],
    i: ["Alege un pas. Poți trage direct de particulă, ca să schimbi locul de lansare, și de vârful săgeții υ, ca să schimbi viteza.", "Выбери шаг. Можно тянуть саму частицу, чтобы изменить место запуска, и конец стрелки υ, чтобы изменить скорость.", "Choose a step. You can drag the particle itself to change the launch point, and the tip of the υ arrow to change the speed."],
    alt: ["O particulă încărcată intră în câmp și este deviată de forță", "Заряженная частица влетает в поле и отклоняется силой", "A charged particle enters a field and is deflected by the force"], H: 340,
    pasi: [["1. Proton în câmp magnetic", "1. Протон в магнитном поле", "1. Proton, magnetic field"], ["2. Electron în câmp magnetic", "2. Электрон в магнитном поле", "2. Electron, magnetic field"], ["3. Proton în câmp electric", "3. Протон в электрическом поле", "3. Proton, electric field"], ["4. Electron în câmp electric", "4. Электрон в электрическом поле", "4. Electron, electric field"]],
    rd: [["F", ["Forța asupra particulei", "Сила, действующая на частицу", "Force on the particle"]], ["u", ["Unghiul dintre F și υ", "Угол между F и υ", "Angle between F and υ"]], ["v", ["Viteza", "Скорость", "Speed"]]],
    ctl: `${rng("v", LX(["υ, ·10⁶ m/s", "υ, ·10⁶ м/с", "υ, ·10⁶ m/s"]), 1, 5, 0.5, 3)}<span data-k="sb">${rng("B", LX(["B, T", "B, Тл", "B, T"]), 0.02, 0.1, 0.01, 0.05)}</span><span data-k="se" hidden>${rng("E", LX(["E, ·10⁴ N/C", "E, ·10⁴ Н/Кл", "E, ·10⁴ N/C"]), 1, 5, 1, 3)}</span><button class="btn" data-k="l">${LX(["Lansează din nou", "Запустить снова", "Launch again"])}</button>` });
  const { x, W, H, C } = Z, X0 = Z.mic ? 95 : 150, SX = 34; let mag = true, q = 1, y0 = 170, p = null, ast = 0, mod = "", vf = 1;
  const lans = () => { p = { x: SX, y: y0, a: 0, vx: 1, vy: 0, u: [], stop: 0 }; ast = 0.7; vf = 1; }; lans(); Z.g("l").onclick = lans; ["v", "B", "E"].forEach((k) => Z.g(k).addEventListener("input", lans));
  Z.pas((i) => { mag = i < 2; q = i % 2 ? -1 : 1; Z.g("sb").hidden = !mag; Z.g("se").hidden = mag; y0 = 170; lans(); });
  const LV = () => 22 + Z.v("v") * 13;
  tragere(Z.P, { start: (a, b) => { mod = Math.hypot(a - SX - LV(), b - y0) < 18 ? "v" : Math.hypot(a - SX, b - y0) < 24 ? "p" : ""; return !!mod; }, muta: (a, b) => { if (mod === "v") Z.pune("v", (a - SX - 22) / 13); else y0 = Math.max(60, Math.min(280, b)); lans(); ast = 9; }, lasa: () => { ast = 0.2; } });
  return bucla(Z.P.c, (dt) => {
    const v = Z.v("v"), B = Z.v("B"), E = Z.v("E"), F = mag ? QE * v * 1e6 * B : QE * E * 1e4; Z.val("v", fx(v, 1)); Z.val("B", fx(B, 2)); Z.val("E", E + ""); x.clearRect(0, 0, W, H);
    if (mag) { x.fillStyle = "rgba(126,224,245,.07)"; x.fillRect(X0, 12, W - X0 - 10, H - 24); for (let i = X0 + 22; i < W - 14; i += 40) for (let j = 34; j < H - 14; j += 40) semnB(x, i, j, false, "rgba(126,224,245,.38)", 7); etX(x, LX(["B intră în desen", "B направлено от нас", "B points into the page"]), W - 20, H - 22, C.sky, "right"); }
    else { cutieR(x, X0 + 10, 26, W - X0 - 40, 14, 4, "#d93b3b", null); cutieR(x, X0 + 10, H - 40, W - X0 - 40, 14, 4, "#2f6fd6", null); for (let i = X0 + 30; i < W - 40; i += 36) { text(x, "+", i, 38, "#fff", "center", INX(15, 900)); text(x, "−", i, H - 28, "#fff", "center", INX(15, 900)); sageata(x, i, 52, i, H - 52, "rgba(126,224,245,.28)", 1.6); } etX(x, "E", W - 22, 80, C.sky, "center", ITX); }
    const inC = () => (mag ? p.x > X0 : p.x > X0 + 10 && p.x < W - 30), sp = 60 + v * 32;
    ast -= dt; if (ast < 0 && !p.stop) { const n = 4, d = dt / n; for (let k = 0; k < n; k++) { if (inC()) { if (mag) { const R = (q > 0 ? 150 : 52) * v / 3 * 0.05 / B, w = -q * sp / R * d, c = Math.cos(w), s = Math.sin(w), a = p.vx * c - p.vy * s; p.vy = p.vx * s + p.vy * c; p.vx = a; } else { p.vy += q * E * 95 / sp * d * (q > 0 ? 1 : 2.4) / 3; } } p.x += p.vx * sp * d; p.y += p.vy * sp * d; p.u.push([p.x, p.y]); }
      if (p.u.length > 2600 || p.x > W + 15 || p.x < -15 || p.y < -15 || p.y > H + 15 || (!mag && p.x > X0 + 10 && p.x < W - 30 && (p.y < 48 || p.y > H - 48))) p.stop = 1; }
    vf = Math.hypot(p.vx, p.vy); x.strokeStyle = q > 0 ? "rgba(255,150,100,.85)" : "rgba(140,225,255,.85)"; x.lineWidth = 2.6; x.beginPath(); p.u.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
    // poziția de lansare rămâne vizibilă și se poate trage
    sageata(x, SX, y0, SX + LV(), y0, "rgba(126,224,245,.55)", 4); disc(x, SX + LV(), y0, 5, "#fff"); x.globalAlpha = 0.6; sarcina(x, SX, y0, q, 11); x.globalAlpha = 1; etX(x, "υ", SX + LV() - 4, y0 - 14, C.sky, "center", ITX);
    let ug = null; if (ast < 0 && p.x > -10 && p.x < W + 10) { const L = 24 + v * 9, m = vf; sageata(x, p.x, p.y, p.x + p.vx * L, p.y + p.vy * L, C.sky, 3.6); if (inC()) { const f = mag ? [q * p.vy / m, -q * p.vx / m] : [0, q]; sageata(x, p.x, p.y, p.x + f[0] * 48, p.y + f[1] * 48, "#ffd166", 4.4); etX(x, "F", p.x + f[0] * 62, p.y + f[1] * 62 + 6, "#ffd166", "center", ITX); ug = mag ? 90 : Math.round(Math.acos(Math.max(-1, Math.min(1, q * p.vy / m))) / RAD); } sarcina(x, p.x, p.y, q, 11); }
    if (p.stop && ast < -1.5 && p.t === undefined) p.t = 0; if (p.t !== undefined) { p.t += dt; if (p.t > 2.5) lans(); }
    Z.r.F.textContent = sci(F) + UX.N; if (ug !== null) Z.r.u.textContent = ug + "°"; Z.r.v.textContent = mag ? LX(["rămâne constantă", "остаётся постоянной", "stays constant"]) : LX(["crește", "растёт", "increases"]);
    Z.spune(mag ? (q > 0 ? ["<b>Protonul este deviat în sus, pe un arc de cerc.</b> Regula mâinii stângi: liniile intră în palmă, degetele arată viteza, degetul mare arată forța. F este mereu perpendiculară pe υ, deci schimbă numai direcția vitezei.", "<b>Протон отклоняется вверх по дуге окружности.</b> Правило левой руки: линии входят в ладонь, пальцы указывают скорость, большой палец — силу. F всегда перпендикулярна υ и меняет только направление скорости.", "<b>The proton is deflected upwards along an arc of a circle.</b> Left-hand rule: the lines enter the palm, the fingers show the velocity and the thumb shows the force. F is always perpendicular to υ, so it changes only the direction of the velocity."]
        : ["<b>Electronul este deviat în jos.</b> Sarcina lui este negativă, deci forța are sens opus celui dat de regula mâinii stângi. În realitate cercul electronului este de aproape 2000 de ori mai mic decât al protonului; aici l-am mărit ca să se vadă.", "<b>Электрон отклоняется вниз.</b> Его заряд отрицательный, поэтому сила противоположна той, что даёт правило левой руки. На самом деле его окружность почти в 2000 раз меньше, чем у протона; здесь она увеличена.", "<b>The electron is deflected downwards.</b> Its charge is negative, so the force is opposite to the one given by the left-hand rule. In reality its circle is almost 2000 times smaller than the proton's; it is enlarged here so that you can see it."])
      : (q > 0 ? ["<b>Protonul este atras de placa negativă.</b> În câmp electric forța are mereu aceeași direcție, de-a lungul lui E, și nu depinde de viteză. Traiectoria este o parabolă, iar viteza crește.", "<b>Протон притягивается отрицательной пластиной.</b> В электрическом поле сила всегда направлена одинаково, вдоль E, и не зависит от скорости. Траектория — парабола, скорость растёт.", "<b>The proton is attracted by the negative plate.</b> In an electric field the force always has the same direction, along E, and does not depend on the speed. The path is a parabola and the speed increases."]
        : ["<b>Electronul este atras de placa pozitivă</b>, adică în sens opus lui E. Compară cu pasul 2: acolo forța se rotea odată cu viteza, aici direcția ei nu se schimbă.", "<b>Электрон притягивается положительной пластиной</b>, то есть против E. Сравни с шагом 2: там сила поворачивалась вместе со скоростью, здесь её направление не меняется.", "<b>The electron is attracted by the positive plate</b>, that is, opposite to E. Compare with step 2: there the force turned together with the velocity, here its direction does not change."]));
  });
};
/* ---------- 1.4 Raza și perioada ---------- */
S.cercB = (el) => {
  const Z = schela(el, { t: ["Simulare: raza și perioada de rotație", "Симуляция: радиус и период обращения", "Simulation: radius and period of rotation"],
    i: ["Trage de cerc cu mouse-ul sau cu degetul: când îl mărești, crește viteza particulei. Pasul 2 pune la întrecere două particule.", "Тяни окружность мышью или пальцем: увеличивая её, ты увеличиваешь скорость частицы. Шаг 2 устраивает гонку двух частиц.", "Drag the circle with the mouse or your finger: making it larger increases the particle's speed. Step 2 sets two particles racing."],
    alt: ["Particule încărcate care se rotesc pe cercuri în câmp magnetic", "Заряженные частицы движутся по окружностям в магнитном поле", "Charged particles moving in circles in a magnetic field"], H: 340, panou: 200,
    pasi: [["1. Un proton", "1. Один протон", "1. One proton"], ["2. Cursa: υ și 2υ", "2. Гонка: υ и 2υ", "2. Race: υ and 2υ"], ["3. Câmp de două ori mai puternic", "3. Поле вдвое сильнее", "3. Field twice as strong"], ["4. Un electron", "4. Электрон", "4. An electron"]],
    rd: [["r", ["Raza r = mυ/(|q|B)", "Радиус r = mυ/(|q|B)", "Radius r = mυ/(|q|B)"]], ["T", ["Perioada T = 2πm/(|q|B)", "Период T = 2πm/(|q|B)", "Period T = 2πm/(|q|B)"]], ["F", ["Forța Lorentz", "Сила Лоренца", "Lorentz force"]]],
    ctl: `<label>${LX(["Particula", "Частица", "Particle"])} <select data-k="p"><option value="p">${LX(["proton", "протон", "proton"])}</option><option value="e">${LX(["electron", "электрон", "electron"])}</option><option value="a">${LX(["particula α", "α-частица", "α particle"])}</option></select></label>${rng("v", LX(["υ, ·10⁶ m/s", "υ, ·10⁶ м/с", "υ, ·10⁶ m/s"]), 2, 8, 0.5, 4)}${rng("B", LX(["B, T", "B, Тл", "B, T"]), 0.1, 0.4, 0.05, 0.15)}<label><input type="checkbox" data-k="d"> ${LX(["a doua particulă, cu viteza 2υ", "вторая частица со скоростью 2υ", "a second particle with speed 2υ"])}</label>` });
  const { x, C } = Z, CX = 195, CY = 170, PT = { p: [MP, QE], e: [ME, -QE], a: [6.64e-27, 2 * QE] }; let fi = 0, nr = 0;
  Z.pas((p) => { if (p === 0) { Z.pune("p", "p"); Z.g("d").checked = false; Z.pune("v", 4); Z.pune("B", 0.15); } if (p === 1) { Z.pune("p", "p"); Z.g("d").checked = true; Z.pune("v", 4); Z.pune("B", 0.15); fi = nr = 0; } if (p === 2) { Z.g("d").checked = false; Z.pune("p", "p"); }; if (p === 2) Z.pune("B", Z.v("B") > 0.15 ? 0.15 : 0.3); if (p === 3) { Z.pune("p", "e"); Z.g("d").checked = false; Z.pune("B", 0.15); } });
  const sc = () => { const [m, q] = PT[Z.g("p").value]; return 145 / (m * 8e6 / (Math.abs(q) * 0.1)); };
  const dv = (a, b) => { const [m, q] = PT[Z.g("p").value]; Z.pune("v", Math.max(2, Math.min(8, Math.hypot(a - CX, b - CY) / sc() * Math.abs(q) * Z.v("B") / m / 1e6))); };
  tragere(Z.P, { start: (a, b) => { const d = Math.hypot(a - CX, b - CY); return d > 8 && d < 165; }, muta: dv, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    const k = Z.g("p").value, [m, q] = PT[k], Q = Math.abs(q), v = Z.v("v") * 1e6, B = Z.v("B"), R = m * v / (Q * B), T = 2 * Math.PI * m / (Q * B), s = q > 0 ? -1 : 1, D = Z.g("d").checked; Z.val("v", fx(v / 1e6, 1)); Z.val("B", fx(B, 2));
    const w = B / 0.15 * 1.7; fi += w * dt; nr = fi / PI2; x.clearRect(0, 0, Z.W, Z.H);
    x.save(); x.beginPath(); x.rect(0, 0, 390, 340); x.clip();
    for (let i = 20; i < 390; i += 39) for (let j = 20; j < 340; j += 40) semnB(x, i, j, false, `rgba(126,224,245,${0.14 + B * 0.6})`, 7);
    linie(x, CX, CY, CX + 178, CY, "rgba(255,255,255,.35)", 1.4, true);
    const cerc = (R1, col, dl, et1, ur) => { const rp = Math.max(6, R1 * sc()), a = s * fi, px = CX + rp * Math.cos(a), py = CY + rp * Math.sin(a), tx = -Math.sin(a) * s, ty = Math.cos(a) * s; x.strokeStyle = col; x.globalAlpha = 0.45; x.lineWidth = 2; x.beginPath(); x.arc(CX, CY, rp, 0, PI2); x.stroke(); x.globalAlpha = 1; x.lineWidth = 4; x.beginPath(); x.arc(CX, CY, rp, 0, s * (fi % PI2), s < 0); x.stroke(); sageata(x, px, py, px + tx * dl, py + ty * dl, C.sky, 3.4); etX(x, et1, px + tx * (dl + 14), py + ty * (dl + 14) + 5, C.sky, "center", ITX); const lf = Math.min(ur, Math.max(16, rp * 0.7)); sageata(x, px, py, px - Math.cos(a) * lf, py - Math.sin(a) * lf, "#ffd166", 3.6); sarcina(x, px, py, q > 0 ? 1 : -1, 10); return rp; };
    const rp = cerc(R, "#ff9a4d", 34, "υ", 38); if (D) cerc(2 * R, "#c9a7ff", 62, "2υ", 38); disc(x, CX, CY, 3.5, "#fff"); linie(x, CX, CY, CX + rp * 0.72, CY + rp * 0.69, "#fff", 1.6, true); if (rp > 26) etX(x, "r", CX + rp * 0.36 + 8, CY + rp * 0.36 - 6, "#fff", "center", ITX);
    const b0 = nice(m * 8e6 / (Q * 0.1) / 3), bp = b0 * sc(); linie(x, 18, 322, 18 + bp, 322, "#fff", 2.4); linie(x, 18, 316, 18, 328, "#fff", 2.4); linie(x, 18 + bp, 316, 18 + bp, 328, "#fff", 2.4); etX(x, lung(b0), 18 + bp / 2, 312, "#fff"); x.restore();
    Z.panou(["Cronometrul", "Секундомер", "Stopwatch"], (x, W1, h) => {
      const c = W1 / 2, y = Z.mic ? 98 : 116, r1 = Z.mic ? 52 : 62; disc(x, c, y, r1, "#c9d6ea"); disc(x, c, y, r1 - 5, "#f8fafc"); for (let i = 0; i < 12; i++) { const a = i * PI2 / 12; linie(x, c + (r1 - 8) * Math.cos(a), y + (r1 - 8) * Math.sin(a), c + (r1 - 15) * Math.cos(a), y + (r1 - 15) * Math.sin(a), "#334155", 2); } const a = -Math.PI / 2 + fi; linie(x, c, y, c + (r1 - 14) * Math.cos(a), y + (r1 - 14) * Math.sin(a), "#dc2626", 3.4); disc(x, c, y, 5, "#dc2626");
      etX(x, LX(["o tură a acului = T", "один оборот стрелки = T", "one turn of the hand = T"]), c, y + r1 + 24, "#ffd166"); etX(x, "T = " + sci(T) + UX.s, c, y + r1 + 46, "#fff", "center", INX(15));
      if (!Z.mic) { linie(x, 18, 256, 34, 256, "#ff9a4d", 5); etX(x, "υ:  r = " + lung(R), 42, 261, "#ff9a4d", "left"); if (D) { linie(x, 18, 284, 34, 284, "#c9a7ff", 5); etX(x, "2υ:  r = " + lung(2 * R), 42, 289, "#c9a7ff", "left"); } } });
    Z.r.r.textContent = lung(R); Z.r.T.textContent = sci(T) + UX.s; Z.r.F.textContent = sci(Q * v * B) + UX.N;
    Z.spune(D ? ["<b>Particula cu viteza 2υ merge pe un cerc de două ori mai mare, dar cele două termină tura împreună.</b> Drumul este dublu, viteza este dublă, deci timpul este același: perioada nu depinde de viteză.", "<b>Частица со скоростью 2υ движется по вдвое большей окружности, но обе завершают оборот одновременно.</b> Путь вдвое длиннее, скорость вдвое больше, поэтому время то же: период не зависит от скорости.", "<b>The particle with speed 2υ moves along a circle twice as large, yet both finish the turn together.</b> The path is double and the speed is double, so the time is the same: the period does not depend on the speed."]
      : k === "e" ? ["<b>Electronul se rotește în sens invers</b>, pentru că sarcina lui este negativă. Privește bara de scară: cercul lui este de aproape 2000 de ori mai mic decât al protonului cu aceeași viteză.", "<b>Электрон вращается в обратную сторону</b>, потому что его заряд отрицательный. Посмотри на масштаб: его окружность почти в 2000 раз меньше, чем у протона с той же скоростью.", "<b>The electron turns the other way</b>, because its charge is negative. Look at the scale bar: its circle is almost 2000 times smaller than that of a proton with the same speed."]
      : B > 0.2 ? ["<b>Un câmp mai puternic strânge cercul</b> și scurtează perioada: r și T sunt invers proporționale cu B.", "<b>Более сильное поле сжимает окружность</b> и сокращает период: r и T обратно пропорциональны B.", "<b>A stronger field tightens the circle</b> and shortens the period: r and T are inversely proportional to B."]
      : ["<b>Forța (galben) arată mereu spre centru</b>, iar viteza (albastru) este tangentă la cerc. Mărește cercul: viteza crește, dar acul cronometrului se rotește la fel de repede.", "<b>Сила (жёлтая) всегда направлена к центру</b>, а скорость (голубая) — по касательной. Увеличь окружность: скорость растёт, но стрелка секундомера вращается так же быстро.", "<b>The force (yellow) always points to the centre</b>, and the velocity (blue) is tangent to the circle. Enlarge the circle: the speed grows, but the hand of the stopwatch turns just as fast."]);
  });
};

/* ---------- 1.4 Spectrograful de masă ---------- */
S.spectrograf = (el) => {
  const Z = schela(el, { t: ["Simulare: cum separă spectrograful izotopii", "Симуляция: как масс-спектрограф разделяет изотопы", "Simulation: how a mass spectrograph separates isotopes"],
    i: ["Lansează ionii și urmărește unde lovesc filmul. Poți trage direct de urme în sus sau în jos: se schimbă inducția B.", "Запусти ионы и следи, куда они попадут на плёнке. Следы можно тянуть вверх или вниз: меняется индукция B.", "Launch the ions and watch where they hit the film. You can drag the traces up or down: the induction B changes."],
    alt: ["Ionii trec prin filtrul de viteze, descriu semicercuri și lasă urme pe film", "Ионы проходят фильтр скоростей, описывают полуокружности и оставляют следы на плёнке", "Ions pass through the velocity filter, describe semicircles and leave traces on the film"], H: 370, panou: 210,
    pasi: [["1. Filtrul de viteze", "1. Фильтр скоростей", "1. The velocity filter"], ["2. Doi izotopi ai neonului", "2. Два изотопа неона", "2. Two neon isotopes"], ["3. Slăbește câmpul B", "3. Ослабь поле B", "3. Weaken the field B"]],
    rd: [["v", ["Viteza care trece υ = E₀/B₀", "Проходит скорость υ = E₀/B₀", "Speed that passes υ = E₀/B₀"]], ["r", ["Razele ²⁰Ne⁺ și ²²Ne⁺", "Радиусы ²⁰Ne⁺ и ²²Ne⁺", "Radii of ²⁰Ne⁺ and ²²Ne⁺"]], ["d", ["Distanța dintre urme", "Расстояние между следами", "Distance between traces"]]],
    ctl: `${rng("E", LX(["E₀, ·10³ V/m", "E₀, ·10³ В/м", "E₀, ·10³ V/m"]), 2, 6, 1, 5)}${rng("B0", LX(["B₀, T", "B₀, Тл", "B₀, T"]), 0.05, 0.1, 0.01, 0.05)}${rng("B", LX(["B, T", "B, Тл", "B, T"]), 0.2, 0.4, 0.01, 0.25)}<button class="btn" data-k="l">${LX(["Lansează ionii", "Запустить ионы", "Launch the ions"])}</button>` });
  const { x, C } = Z, XF = 168, YF = 318, PX = 880, ION = [[20, "²⁰Ne⁺", "#ff9a4d"], [22, "²²Ne⁺", "#5ad1ef"]]; let t = 0, filtru = false, lov = [0, 0]; const reia = () => { t = 0; lov = [0, 0]; }; Z.g("l").onclick = reia;
  Z.pas((p) => { filtru = p === 0; if (p === 1) Z.pune("B", 0.25); if (p === 2) Z.pune("B", Z.v("B") > 0.2 ? 0.2 : 0.25); reia(); }); ["E", "B0", "B"].forEach((k) => Z.g(k).addEventListener("input", reia));
  const raza = (A) => A * UA * (Z.v("E") * 1e3 / Z.v("B0")) / (QE * Z.v("B"));
  tragere(Z.P, { start: (a, b) => a > XF - 40 && a < XF + 30 && b < YF - 40 && b > 8, muta: (a, b) => { const R = Math.max(20, YF - b) / 2 / PX, B = Math.max(0.2, Math.min(0.4, 21 * UA * (Z.v("E") * 1e3 / Z.v("B0")) / (QE * R))); Z.pune("B", B); filtru = false; }, lasa: reia });
  return bucla(Z.P.c, (dt) => {
    const E0 = Z.v("E") * 1e3, B0 = Z.v("B0"), B = Z.v("B"), v = E0 / B0, R = ION.map(([A]) => raza(A)); Z.val("E", Z.v("E") + ""); Z.val("B0", fx(B0, 2)); Z.val("B", fx(B, 2)); t += dt; x.clearRect(0, 0, Z.W, Z.H);
    x.fillStyle = "rgba(126,224,245,.07)"; x.fillRect(XF, 10, 214, YF); for (let i = XF + 24; i < 378; i += 38) for (let j = 32; j < YF; j += 40) semnB(x, i, j, false, `rgba(126,224,245,${0.1 + B})`, 7); etX(x, "B", 364, 356, C.sky, "center", ITX);
    cutieR(x, 26, YF - 34, 128, 10, 3, "#d93b3b", null); cutieR(x, 26, YF + 24, 128, 10, 3, "#2f6fd6", null); for (let i = 38; i < 150; i += 26) { text(x, "+", i, YF - 25, "#fff", "center", INX(12, 900)); text(x, "−", i, YF + 33, "#fff", "center", INX(12, 900)); semnB(x, i + 10, YF - 13, false, "rgba(126,224,245,.4)", 5); semnB(x, i + 10, YF + 13, false, "rgba(126,224,245,.4)", 5); } etX(x, LX(["filtrul de viteze", "фильтр скоростей", "velocity filter"]), 90, YF - 44, C_INK);
    cutieR(x, XF - 10, 10, 10, YF - 18, 2, "#e8f0ff", null); cutieR(x, XF - 10, YF + 8, 10, 40, 2, "#e8f0ff", null); etX(x, LX(["filmul", "плёнка", "film"]), XF - 18, 26, C_INK, "right");
    const sp = 95;
    if (filtru) { [[1, 0, "#ff9a4d"], [1.45, 0.9, "#c9a7ff"], [0.62, 1.8, "#5fe39a"]].forEach(([k, d, col], i) => { const s = ((t - d) % 4.2 + 4.2) % 4.2 * sp; if (t < d) return; const X = 6 + s, u = Math.max(0, X - 26), y = YF - (k - 1) * (k > 1 ? 1 : 1.25) * u * u * 0.0052; if (X > 160 && i) return; if (Math.abs(y - YF) > 23) { etX(x, "✕", 26 + Math.sqrt(23 / Math.abs((k - 1) * (k > 1 ? 1 : 1.25) * 0.0052)), y > YF ? YF + 22 : YF - 14, col, "center", INX(16, 900)); return; } let px = X, py = y; if (X > XF) { const Rp = R[0] * PX, f = Math.min(Math.PI, (X - XF) / Rp); px = XF + Rp * Math.sin(f); py = YF - Rp + Rp * Math.cos(f); } disc(x, px, py, 6, col); }); }
    else ION.forEach(([A, nume, col], i) => { const Rp = R[i] * PX, s = t * sp * 1.5 - i * 14, cy = YF - Rp, f = Math.max(0, Math.min(Math.PI, (s - XF) / Rp)); if (s < 0) return; x.strokeStyle = col; x.lineWidth = 2.6; x.beginPath(); x.moveTo(6, YF); x.lineTo(Math.min(XF, s), YF); if (f) x.arc(XF, cy, Rp, Math.PI / 2, Math.PI / 2 - f, true); x.stroke(); disc(x, f ? XF + Rp * Math.sin(f) : s, f ? cy + Rp * Math.cos(f) : YF, 6, col); if (f >= Math.PI) lov[i] = 1; if (lov[i]) { cutieR(x, XF - 12, YF - 2 * Rp - 2.5, 14, 5, 2, col, null); } });
    if (!filtru && lov[0] && lov[1]) { const d = R[0] * PX * 0; linie(x, XF - 16, YF - 2 * R[0] * PX, XF - 28, YF - 2 * R[0] * PX + 8, "#ff9a4d", 1.4); etX(x, "²⁰Ne⁺", XF - 32, YF - 2 * R[0] * PX + 16, "#ff9a4d", "right"); etX(x, "²²Ne⁺", XF - 32, YF - 2 * R[1] * PX - 2, "#5ad1ef", "right"); }
    Z.panou(["Filmul, mărit", "Плёнка крупно", "The film, enlarged"], (x, w, h) => { const X = w / 2 - 34, y0 = 44, y1 = h - 20, dm = 2 * (R[0] + R[1]) / 2, zc = Z.mic ? 26 : 50; cutieR(x, X, y0, 68, y1 - y0, 4, "#e8f0ff", null); const yy = (r) => (y0 + y1) / 2 - (2 * r - dm) * 100 * zc; x.save(); x.beginPath(); x.rect(X - 62, y0, 230, y1 - y0); x.clip(); for (let c = 0; c < 45; c += 0.5) { const Y = yy(c / 200); if (Y < y0 || Y > y1) continue; linie(x, X, Y, X + (c % 1 ? 8 : 15), Y, "#334155", c % 1 ? 1 : 2); if (c % 1 === 0) etX(x, c + UX.cm, X - 8, Y + 5, C_INK, "right"); } ION.forEach(([A, n, col], i) => { if (filtru && i) return; const Y = yy(R[i]); if (lov[i] || filtru) { cutieR(x, X + 18, Y - 4, 48, 8, 3, i ? "#0e7490" : "#c2410c", null); etX(x, n, X + 76, Y + 5, col, "left"); } }); x.restore(); });
    Z.r.v.textContent = sci(v) + UX.ms; Z.r.r.textContent = lung(R[0]) + "; " + lung(R[1]); Z.r.d.textContent = lung(2 * (R[1] - R[0]));
    Z.spune(filtru ? ["<b>Prin filtru trece numai ionul portocaliu, cu υ = E₀/B₀.</b> Pentru el forța electrică (în jos) și forța Lorentz (în sus) sunt egale. Ionul prea rapid (violet) lovește placa de sus, cel prea lent (verde) lovește placa de jos.", "<b>Через фильтр проходит только оранжевый ион с υ = E₀/B₀.</b> Для него электрическая сила (вниз) и сила Лоренца (вверх) равны. Слишком быстрый ион (фиолетовый) попадает в верхнюю пластину, слишком медленный (зелёный) — в нижнюю.", "<b>Only the orange ion, with υ = E₀/B₀, gets through the filter.</b> For it the electric force (down) and the Lorentz force (up) are equal. The ion that is too fast (purple) hits the upper plate, the one that is too slow (green) hits the lower plate."]
      : [`<b>Ionul mai greu, ²²Ne⁺, merge pe un semicerc mai mare.</b> Vitezele și sarcinile sunt egale, deci raza depinde numai de masă. Pe film urmele sunt la ${lung(2 * (R[1] - R[0]))} una de alta: așa se află masele izotopilor.`, `<b>Более тяжёлый ион ²²Ne⁺ движется по большей полуокружности.</b> Скорости и заряды одинаковы, поэтому радиус зависит только от массы. Следы на плёнке отстоят на ${lung(2 * (R[1] - R[0]))}: так находят массы изотопов.`, `<b>The heavier ion, ²²Ne⁺, follows a larger semicircle.</b> The speeds and charges are equal, so the radius depends only on the mass. On the film the traces are ${lung(2 * (R[1] - R[0]))} apart: this is how isotope masses are found.`]);
  });
};

/* ---------- 1.5 Miezul solenoidului ---------- */
const MIEZ = [[1, ["aer", "воздух", "air"], null], [1.000023, ["aluminiu", "алюминий", "aluminium"], ["#eef2f7", "#9aa7b8"]], [1.000176, ["wolfram", "вольфрам", "tungsten"], ["#b9c0cc", "#5c6675"]], [0.99999, ["cupru", "медь", "copper"], ["#ffc79b", "#b8662c"]], [0.999824, ["bismut", "висмут", "bismuth"], ["#f3c9dc", "#8b6aa3"]], [4000, ["fier", "железо", "iron"], ["#8f99a8", "#3b4452"]]];
S.permeab = (el) => {
  const Z = schela(el, { t: ["Simulare: ce face miezul unei bobine", "Симуляция: что делает сердечник катушки", "Simulation: what the core of a coil does"],
    i: ["Trage bara în bobină și scoate-o. Alege apoi alt material și compară inducția.", "Вставь стержень в катушку и вынь его. Затем выбери другой материал и сравни индукцию.", "Drag the bar into the coil and pull it out. Then choose another material and compare the induction."],
    alt: ["O bobină în care se introduce o bară din diferite materiale", "Катушка, в которую вдвигают стержень из разных материалов", "A coil into which a bar of various materials is pushed"], H: 330,
    pasi: MIEZ.slice(1).map(([, n], i) => n.map((s) => `${i + 1}. ${s[0].toUpperCase() + s.slice(1)}`)),
    rd: [["b0", ["Fără miez B₀", "Без сердечника B₀", "Without a core B₀"]], ["mu", ["Permeabilitatea relativă μr", "Относительная проницаемость μr", "Relative permeability μr"]], ["b", ["Cu miez B = μr·B₀", "С сердечником B = μr·B₀", "With the core B = μr·B₀"]]], ctl: rng("I", LX(["I, A", "I, А", "I, A"]), 0, 2, 0.1, 1) });
  const { x, W, C } = Z, X0 = Z.mic ? 170 : 300, X1 = Z.mic ? 372 : 600, CY = 128, LB = X1 - X0 + 10, XO = X0 - LB - 4, XI = X0 - 5; let m = 5, bx = XO, tin = null, off = 0;
  Z.pas((p) => { m = p + 1; bx = XO; tin = XI; });
  tragere(Z.P, { start: (a, b) => { off = a - bx; return Math.abs(b - CY) < 45 && a > bx - 10 && a < bx + LB + 10; }, muta: (a) => { tin = null; bx = Math.max(XO, Math.min(XI, a - off)); }, lasa: () => { tin = bx > (XO + XI) / 2 ? XI : XO; } });
  return bucla(Z.P.c, (dt) => {
    if (tin !== null) { bx += Math.sign(tin - bx) * Math.min(Math.abs(tin - bx), dt * 330); }
    const [mu, nm, cl] = MIEZ[m], I = Z.v("I"), B0 = MU0 * 100 * I / 0.5, k = Math.max(0, Math.min(1, (bx + LB - X0) / (XI + LB - X0))), inn = k > 0.98, B = inn ? mu * B0 : B0, fe = mu > 10; Z.val("I", fx(I, 1)); x.clearRect(0, 0, W, Z.H);
    spireX(x, X0, X1, CY, 52, Z.mic ? 11 : 15, false);
    const gr = x.createLinearGradient(0, CY - 30, 0, CY + 30); gr.addColorStop(0, cl[1]); gr.addColorStop(0.35, cl[0]); gr.addColorStop(1, cl[1]); cutieR(x, bx, CY - 30, LB, 60, 6, gr, "rgba(5,12,30,.5)"); 
    if (I > 0.04) { const n = fe && k > 0.05 ? Math.round(5 + 12 * k) : 5; for (let i = 0; i < n; i++) { const y = CY - 40 + (i + 0.5) * 80 / n; linie(x, X0 - 22, y, X1 + 16, y, fe && k > 0.05 ? "rgba(255,209,102,.8)" : "rgba(126,224,245,.8)", 1.8); if (!(fe && k > 0.05) || i % 3 === 1) sageata(x, (X0 + X1) / 2 + 50, y, (X0 + X1) / 2 + 72, y, fe && k > 0.05 ? "#ffd166" : C.sky, 2); } }
    spireX(x, X0, X1, CY, 52, Z.mic ? 11 : 15, true);
    if (I > 0.04 && fe && k < 0.9 && bx + LB > X0 - 50) { sageata(x, bx + LB / 2, CY - 48, bx + LB / 2 + 54, CY - 48, "#5fe39a", 4.4); etX(x, LX(["este atras puternic", "сильно притягивается", "strongly attracted"]), bx + LB / 2, CY - 62, "#5fe39a"); }
    etX(x, LX(nm), Math.max(bx + LB / 2, 60), k > 0.3 ? CY + 72 : CY + 5, "#fff", "center", INX(16, 800));
    // comparația: coloane orizontale B0 și B
    const Lm = W - 60, bar = (y, v, col, t) => { cutieR(x, 30, y, Lm, 16, 8, "rgba(255,255,255,.08)", null); if (v > 0) cutieR(x, 30, y, Math.max(3, Lm * v), 16, 8, col, null); etX(x, t, 32, y - 7, col, "left"); }, ref = fe && inn ? 4000 : 1.35;
    bar(238, I / 2 * 1 / ref, C.sky, LX(["fără miez: B₀ = ", "без сердечника: B₀ = ", "without a core: B₀ = "]) + (B0 ? sci(B0) : "0") + UX.T); bar(290, I / 2 * (inn ? mu : 1) / ref, fe && inn ? "#ffd166" : "#5fe39a", (inn ? LX(["cu miez: B = ", "с сердечником: B = ", "with the core: B = "]) : LX(["miezul este afară: B = ", "сердечник снаружи: B = ", "the core is outside: B = "])) + (B ? sci(B, fe ? 2 : 6) : "0") + UX.T);
    Z.r.b0.textContent = (B0 ? sci(B0) : "0") + UX.T; Z.r.mu.textContent = fe ? "≈ 4000" : fx(mu, 6); Z.r.b.textContent = (B ? sci(B, fe || !inn ? 2 : 6) : "0") + UX.T;
    Z.spune(I < 0.04 ? ["<b>Fără curent nu există câmp</b> creat de bobină. Mărește curentul.", "<b>Без тока катушка не создаёт поля.</b> Увеличь ток.", "<b>Without a current the coil creates no field.</b> Increase the current."] : !inn ? ["<b>Miezul este afară.</b> În bobină este doar aer, inducția este B₀. Trage bara înăuntru.", "<b>Сердечник снаружи.</b> В катушке только воздух, индукция равна B₀. Вставь стержень внутрь.", "<b>The core is outside.</b> There is only air in the coil and the induction is B₀. Drag the bar in."]
      : fe ? ["<b>Fierul este feromagnetic:</b> inducția crește de mii de ori. Ca să încapă ambele bare pe ecran, scara s-a micșorat, iar B₀ abia se mai vede. De aceea electromagneții au miez de fier.", "<b>Железо — ферромагнетик:</b> индукция возрастает в тысячи раз. Чтобы обе полосы поместились, масштаб уменьшен, и B₀ почти не видна. Поэтому у электромагнитов железный сердечник.", "<b>Iron is ferromagnetic:</b> the induction grows thousands of times. To fit both bars on the screen the scale has shrunk and B₀ is barely visible. That is why electromagnets have an iron core."]
      : mu > 1 ? [`<b>Materialul este paramagnetic</b> (${LX(nm)}): μr este puțin mai mare decât 1. Barele par egale, diferența apare abia la a cincea sau a șasea cifră.`, `<b>Это парамагнетик</b> (${LX(nm)}): μr чуть больше 1. Полосы кажутся равными, разница видна лишь в пятой или шестой цифре.`, `<b>The material is paramagnetic</b> (${LX(nm)}): μr is slightly larger than 1. The bars look equal; the difference shows only in the fifth or sixth digit.`]
      : [`<b>Materialul este diamagnetic</b> (${LX(nm)}): μr este puțin mai mic decât 1, deci el slăbește câmpul, dar foarte puțin.`, `<b>Это диамагнетик</b> (${LX(nm)}): μr чуть меньше 1, поэтому он ослабляет поле, но очень слабо.`, `<b>The material is diamagnetic</b> (${LX(nm)}): μr is slightly smaller than 1, so it weakens the field, but only very little.`]);
  });
};

/* ---------- 1.6 Magnetul, bobina și regula lui Lenz ---------- */
S.lenz = (el) => {
  const Z = schela(el, { t: ["Simulare: magnetul și bobina (regula lui Lenz)", "Симуляция: магнит и катушка (правило Ленца)", "Simulation: the magnet and the coil (Lenz's law)"],
    i: ["Trage magnetul spre bobină și înapoi, repede sau încet, și urmărește acul galvanometrului.", "Двигай магнит к катушке и обратно, быстро или медленно, и следи за стрелкой гальванометра.", "Drag the magnet towards the coil and back, quickly or slowly, and watch the galvanometer needle."],
    alt: ["Un magnet se mișcă în fața unei bobine legate la un galvanometru", "Магнит движется перед катушкой, соединённой с гальванометром", "A magnet moves in front of a coil connected to a galvanometer"], H: 340,
    pasi: [["1. Apropie magnetul", "1. Приблизь магнит", "1. Move it closer"], ["2. Depărtează-l", "2. Отодвинь его", "2. Move it away"], ["3. Întoarce magnetul", "3. Переверни магнит", "3. Turn the magnet round"]],
    rd: [["m", ["Magnetul", "Магнит", "Magnet"]], ["f", ["Fluxul prin bobină", "Поток через катушку", "Flux through the coil"]], ["b", ["Câmpul indus Bi", "Индукционное поле Bi", "Induced field Bi"]]] });
  const { x, W, C } = Z, LM = Z.mic ? 104 : 140, X0 = Z.mic ? 222 : 390, X1 = X0 + (Z.mic ? 110 : 150), CY = 140, MI = LM / 2 + 8, MA = X0 - LM / 2 - 16; let mx = MI + 20, pv = mx, tin = null, pol = 1, ac = 0, sm = 0, st = null, tst = 9, off = 0;
  Z.pas((p) => { if (p === 0) { if (mx > MA - 40) mx = pv = MI; tin = MA; } if (p === 1) { if (mx < MI + 60) mx = pv = MA; tin = MI; } if (p === 2) { pol = -pol; st = null; ac = 0; } });
  tragere(Z.P, { start: (a, b) => { off = a - mx; return Math.abs(off) < LM / 2 + 8 && Math.abs(b - CY) < 44; }, muta: (a) => { tin = null; mx = Math.max(MI, Math.min(MA, a - off)); }, lasa: () => {} });
  const flux = (m) => 1 / Math.pow((X0 - m - LM / 2) / 60 + 0.7, 2);
  return bucla(Z.P.c, (dt) => {
    const d = Math.max(dt, 0.004); if (tin !== null) { mx += Math.sign(tin - mx) * Math.min(Math.abs(tin - mx), d * 130); if (mx === tin) tin = null; }
    const df = (flux(mx) - flux(pv)) / d, dx = mx - pv; pv = mx; sm += (df - sm) * Math.min(1, d * 9); ac += (Math.max(-1, Math.min(1, -sm * pol * 1.1)) - ac) * Math.min(1, d * 9);
    if (Math.abs(sm) > 0.05) { st = [Math.sign(sm), pol]; tst = 0; } else tst += d; if (tst > 5) st = null;
    x.clearRect(0, 0, W, Z.H); const viu = tst < 0.15, cr = st && st[0] > 0, iN = st ? (cr ? pol > 0 : pol < 0) : false;     // fața dinspre magnet: același pol la apropiere, pol opus la depărtare
    // fire și galvanometru
    const GX = (X0 + X1) / 2, GY = 282; x.strokeStyle = "#e08f4e"; x.lineWidth = 3; x.beginPath(); x.moveTo(X0 + 6, CY + 52); x.lineTo(X0 + 6, GY); x.lineTo(GX - 38, GY); x.moveTo(X1 - 6, CY + 52); x.lineTo(X1 - 6, GY); x.lineTo(GX + 38, GY); x.stroke();
    spireX(x, X0, X1, CY, 54, 8, false);
    const lb = Math.min((X1 - X0) * 0.9, 24 + flux(mx) * 60); sageata(x, GX - pol * lb / 2, CY - 18, GX + pol * lb / 2, CY - 18, C.sky, 5);
    if (st) { x.globalAlpha = viu ? 1 : 0.55; const s = iN ? -1 : 1; sageata(x, GX - s * 42, CY + 20, GX + s * 42, CY + 20, "#ffd166", 5); }
    spireX(x, X0, X1, CY, 54, 8, true); etX(x, "B", X1 + 20, CY - 13, C.sky, "center", ITX); if (st) etX(x, "Bi", X1 + 20, CY + 26, "#ffd166", "center", ITX);
    if (st) { const up = iN; for (let i = 0; i < 8; i += 2) { const X = X0 + (X1 - X0) / 8 * (i + 0.5) + 7; sageata(x, X, CY + (up ? 14 : -14), X, CY + (up ? -14 : 14), "#fff", 2.6); } etX(x, iN ? "N" : "S", X0 - 4, CY - 66, iN ? "#ff8a7e" : "#8fc2ff", "center", INX(24, 900)); etX(x, iN ? "S" : "N", X1 + 4, CY - 66, iN ? "#8fc2ff" : "#ff8a7e", "center", INX(24, 900));
      const f = cr ? -1 : 1; sageata(x, mx, CY + 44, mx + f * 52, CY + 44, "#5fe39a", 5); etX(x, cr ? LX(["bobina îl respinge", "катушка отталкивает", "the coil repels it"]) : LX(["bobina îl atrage", "катушка притягивает", "the coil attracts it"]), Math.max(74, mx), CY + 70, "#5fe39a"); x.globalAlpha = 1; }
    baraX(x, mx, CY, LM, 42, pol > 0); if (viu && st) { const s = cr ? 1 : -1; sageata(x, mx - s * 24, CY - 38, mx + s * 34, CY - 38, C.ink, 4); etX(x, "υ", mx + s * 48, CY - 33, C.ink, "center", ITX); }
    galvanometru(x, C, GX, GY, ac, 38);
    Z.r.m.textContent = !viu || !st ? LX(["stă pe loc", "неподвижен", "at rest"]) : cr ? LX(["se apropie", "приближается", "moving closer"]) : LX(["se depărtează", "удаляется", "moving away"]);
    Z.r.f.textContent = !viu || !st ? LX(["nu se schimbă", "не меняется", "does not change"]) : cr ? LX(["crește", "растёт", "increases"]) : LX(["scade", "уменьшается", "decreases"]);
    Z.r.b.textContent = !st ? LX(["nu există", "нет", "none"]) : cr ? LX(["opus lui B", "против B", "opposite to B"]) : LX(["în sensul lui B", "по направлению B", "in the direction of B"]);
    const pp = pol > 0 ? "N" : "S", fata = iN ? "N" : "S", os = viu ? "" : LX([" Acum magnetul stă, deci curentul a încetat; desenul păstrează câteva secunde ultima situație.", " Сейчас магнит неподвижен, и ток исчез; рисунок ещё несколько секунд показывает последнюю ситуацию.", " The magnet is now at rest, so the current has stopped; the drawing keeps the last situation for a few seconds."]);
    Z.spune(!st ? ["<b>Magnetul stă pe loc, fluxul nu se schimbă, deci nu există curent indus</b>, oricât de puternic ar fi magnetul. Mișcă-l.", "<b>Магнит неподвижен, поток не меняется, поэтому индукционного тока нет</b>, каким бы сильным ни был магнит. Двигай его.", "<b>The magnet is at rest, the flux does not change, so there is no induced current</b>, however strong the magnet is. Move it."]
      : cr ? [`<b>Magnetul se apropie, fluxul crește.</b> Curentul indus creează un câmp Bi opus lui B. Fața bobinei dinspre magnet devine pol ${fata}, la fel ca polul ${pp} care vine: bobina se opune apropierii.${os}`, `<b>Магнит приближается, поток растёт.</b> Индукционный ток создаёт поле Bi, направленное против B. Обращённый к магниту торец становится полюсом ${fata}, как и приближающийся полюс ${pp}: катушка противится сближению.${os}`, `<b>The magnet moves closer and the flux increases.</b> The induced current creates a field Bi opposite to B. The face towards the magnet becomes a ${fata} pole, the same as the approaching ${pp} pole: the coil opposes the approach.${os}`]
      : [`<b>Magnetul se depărtează, fluxul scade.</b> Curentul indus își schimbă sensul: Bi are sensul lui B, ca să mențină fluxul. Fața dinspre magnet devine pol ${fata} și atrage polul ${pp}: bobina se opune depărtării.${os}`, `<b>Магнит удаляется, поток уменьшается.</b> Индукционный ток меняет направление: Bi совпадает с B, поддерживая поток. Обращённый к магниту торец становится полюсом ${fata} и притягивает полюс ${pp}: катушка противится удалению.${os}`, `<b>The magnet moves away and the flux decreases.</b> The induced current changes direction: Bi has the direction of B, to maintain the flux. The face towards the magnet becomes a ${fata} pole and attracts the ${pp} pole: the coil opposes the separation.${os}`]);
  });
};
/* ---------- 1.6 Fluxul magnetic prin cadru ---------- */
S.flux = (el) => {
  const Z = schela(el, { t: ["Simulare: câte linii trec prin cadru", "Симуляция: сколько линий проходит через рамку", "Simulation: how many lines pass through the frame"],
    i: ["Trage de cadru la stânga sau la dreapta ca să-l rotești. Liniile galbene sunt cele care trec prin el.", "Тяни рамку влево или вправо, чтобы повернуть её. Жёлтые линии — те, что проходят сквозь неё.", "Drag the frame left or right to turn it. The yellow lines are the ones that pass through it."],
    alt: ["Un cadru se rotește într-un câmp omogen; alături, graficul fluxului", "Рамка вращается в однородном поле; рядом график потока", "A frame turns in a uniform field; beside it, the graph of the flux"], H: 350, panou: 230,
    pasi: [["1. Flux maxim: α = 0°", "1. Наибольший поток: α = 0°", "1. Maximum flux: α = 0°"], ["2. α = 60°", "2. α = 60°", "2. α = 60°"], ["3. α = 90°", "3. α = 90°", "3. α = 90°"], ["4. Rotire uniformă", "4. Равномерное вращение", "4. Uniform rotation"]],
    rd: [["n", ["Linii prin cadru", "Линий через рамку", "Lines through the frame"]], ["f", ["Fluxul Φ = NBS cos α", "Поток Φ = NBS cos α", "Flux Φ = NBS cos α"]]],
    ctl: `${rng("a", "α, °", 0, 180, 1, 30)}${rng("B", LX(["B, T", "B, Тл", "B, T"]), 0.1, 1, 0.1, 0.5)}${rng("S", LX(["S, cm²", "S, см²", "S, cm²"]), 40, 200, 10, 140)}${rng("N", LX(["N, spire", "N, витков", "N, turns"]), 1, 100, 1, 1)}` });
  const { x, C } = Z, CX = 195, CY = 185, FI = 14 * RAD, cf = Math.cos(FI), sf = Math.sin(FI), sp = 0.6, cp = 0.8, pr = (X, Y, Q) => { const a = X * cf + Q * sf, b = -X * sf + Q * cf; return [CX + a, CY - (Y * cp - b * sp)]; };
  let u = 30, tin = null, rot = false, px0 = 0, u0 = 0, gr = false; const om = (e) => { rot = false; tin = null; u = Z.v("a"); }; Z.g("a").addEventListener("input", om);
  Z.pas((p) => { rot = p === 3 ? !rot : false; tin = [0, 60, 90, null][p]; if (u > 180) u = 360 - u; });
  const GR = () => (Z.mic ? [30, 122, 320, 66] : [28, 172, 190, 92]);
  tragere(Z.P, { start: (a, b) => { const [i, j] = Z.inPanou(a, b), q = GR(); gr = i > q[0] - 12 && i < q[0] + q[2] + 12 && Math.abs(j - q[1]) < q[3] + 24; if (!gr && (Math.abs(a - CX) > 130 || Math.abs(b - CY) > 130)) return false; rot = false; tin = null; if (u > 180) u = 360 - u; px0 = a; u0 = u; return true; }, muta: (a, b) => { if (gr) { const q = GR(); u = Math.max(0, Math.min(180, (Z.inPanou(a, b)[0] - q[0]) / q[2] * 360)); } else u = Math.max(0, Math.min(180, u0 + (px0 - a) * 0.8)); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (rot) u = (u + dt * 45) % 360; else if (tin !== null) { u += Math.sign(tin - u) * Math.min(Math.abs(tin - u), dt * 110); if (u === tin) tin = null; }
    const af = u > 180 ? 360 - u : u; Z.pune("a", Math.round(af)); const a = u * RAD, B = Z.v("B"), S2 = Z.v("S"), N = Z.v("N"), c = Math.abs(Math.cos(a)) < 1e-9 ? 0 : Math.cos(a), Fl = N * B * S2 * 1e-4 * c; Z.val("a", Math.round(af) + ""); Z.val("B", fx(B, 1)); Z.val("S", S2 + ""); Z.val("N", N + "");
    x.clearRect(0, 0, Z.W, Z.H); const h = Math.sqrt(S2) * 5.2, nx = Math.cos(a), nq = -Math.sin(a), tx = Math.sin(a), tq = Math.cos(a);     // normala și direcția laturii orizontale, în plan orizontal
    const ny = 3, dY = 42, nz = 9, dQ = 27 / Math.sqrt(B / 0.5), LI = []; for (let i = 0; i < ny; i++) for (let j = -nz; j <= nz; j++) { const Y = (i - 1) * dY, Q = j * dQ; if (Math.abs(Q) > 100) continue; const s = Math.abs(tq) > 1e-6 ? Q / tq : 1e9, tr = Math.abs(Y) < h && Math.abs(s) < h; LI.push([Y, Q, tr, tr ? s * tx : 0]); }
    LI.sort((p, q) => p[1] - q[1]); const nt = LI.filter((l) => l[2]).length;
    const fr = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([s, Y]) => pr(s * tx, Y, s * tq)), spate = c >= 0 ? 1 : -1;
    const lin = (X1, X2, Y, Q, col, g, sag) => { const p = pr(X1, Y, Q), q = pr(X2, Y, Q); sag ? sageata(x, ...p, ...q, col, g) : linie(x, ...p, ...q, col, g); };
    LI.forEach(([Y, Q, tr, X]) => { if (!tr) lin(-150, 150, Y, Q, "rgba(126,224,245,.22)", 1.3, true); else lin(-150, X, Y, Q, "rgba(255,209,102,.85)", 1.8); });
    x.beginPath(); fr.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.fillStyle = "rgba(255,209,102,.16)"; x.fill();
    for (const [g, col] of [[9, "#7a4218"], [6, "#e08f4e"], [1.6, "#ffd9a8"]]) { x.strokeStyle = col; x.lineWidth = g; x.lineJoin = "round"; x.stroke(); }
    LI.forEach(([Y, Q, tr, X]) => { if (tr) { lin(X, 150, Y, Q, "#ffd166", 1.8, true); disc(x, ...pr(X, Y, Q), 2.6, "#fff"); } });
    const o = pr(0, 0, 0), n1 = pr(nx * 118, 0, nq * 118), b1 = pr(118, 0, 0); sageata(x, ...o, ...b1, C.sky, 4.4); etX(x, "B", b1[0] + 6, b1[1] - 14, C.sky, "center", ITX); sageata(x, ...o, ...n1, "#fff", 4.4); if (af > 6) etX(x, "n", n1[0] + (nx < 0 ? -14 : 14), n1[1] + (nq < 0 ? -4 : 14), "#fff", "center", ITX);
    if (af > 8) { x.strokeStyle = "#fff"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= 20; i++) { const t = a * i / 20 - (u > 180 ? PI2 * i / 20 : 0), p = pr(Math.cos(t) * 62, 0, -Math.sin(t) * 62); i ? x.lineTo(...p) : x.moveTo(...p); } x.stroke(); const t = (u > 180 ? a - PI2 : a) / 2, p = pr(Math.cos(t) * 82, 0, -Math.sin(t) * 82); etX(x, "α", p[0], p[1] + 6, "#fff", "center", ITX); }
    Z.panou(["Graficul fluxului", "График потока", "Graph of the flux"], (x) => { const [GX, GY, GW, GH] = GR(), M = N * B * S2 * 1e-4; linie(x, GX, GY, GX + GW + 8, GY, C.muted, 1.6); linie(x, GX, GY - GH - 14, GX, GY + GH + 8, C.muted, 1.6); for (const g of [90, 180, 270, 360]) { linie(x, GX + g / 360 * GW, GY - 4, GX + g / 360 * GW, GY + 4, C.muted, 1.5); etX(x, g + "°", GX + g / 360 * GW, GY + 20, C_INK, "center", INX(11)); } etX(x, "Φ", GX + 14, GY - GH - 12, "#ffd166", "center", ITX); x.strokeStyle = "#ffd166"; x.lineWidth = 2.6; x.beginPath(); for (let i = 0; i <= 90; i++) { const X = GX + i / 90 * GW, Y = GY - GH * Math.cos(i / 90 * PI2); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); const X = GX + u / 360 * GW, Y = GY - GH * c; linie(x, X, GY, X, Y, "#fff", 1.5, true); disc(x, X, Y, 9, "#fff"); disc(x, X, Y, 5.5, "#ff9a4d"); if (!Z.mic) etX(x, "Φ = " + (Math.abs(Fl) < 1e-9 ? "0" : sci(Fl)) + UX.Wb, 119, GY + GH + 40, "#fff", "center", INX(15)); });
    Z.r.n.textContent = nt; Z.r.f.textContent = (Math.abs(Fl) < 1e-9 ? "0" : sci(Fl)) + UX.Wb; const g = Math.round(af);
    Z.spune(g === 90 ? ["<b>α = 90°: cadrul stă de-a lungul liniilor</b> și nicio linie nu trece prin el, deci fluxul este nul.", "<b>α = 90°: рамка расположена вдоль линий</b>, ни одна линия не проходит через неё, поток равен нулю.", "<b>α = 90°: the frame lies along the lines</b> and no line passes through it, so the flux is zero."]
      : g === 0 ? ["<b>α = 0°: cadrul este perpendicular pe linii.</b> Prin el trec cele mai multe linii, fluxul este maxim: Φ = NBS. Atenție: α se măsoară de la normala n, nu de la planul cadrului.", "<b>α = 0°: рамка перпендикулярна линиям.</b> Через неё проходит больше всего линий, поток наибольший: Φ = NBS. Внимание: α отсчитывают от нормали n, а не от плоскости рамки.", "<b>α = 0°: the frame is perpendicular to the lines.</b> The greatest number of lines pass through it and the flux is maximum: Φ = NBS. Note: α is measured from the normal n, not from the plane of the frame."]
      : g > 90 ? [`<b>α = ${g}°: liniile intră prin cealaltă față a cadrului.</b> De aceea cos α și fluxul sunt negative.`, `<b>α = ${g}°: линии входят с другой стороны рамки.</b> Поэтому cos α и поток отрицательны.`, `<b>α = ${g}°: the lines enter through the other face of the frame.</b> That is why cos α and the flux are negative.`]
      : [`<b>α = ${g}°: cadrul este înclinat</b> și prinde mai puține linii. Fluxul este ${fx(Math.cos(g * RAD), 2)} din cel maxim, adică Φ = NBS · cos ${g}°.`, `<b>α = ${g}°: рамка наклонена</b> и захватывает меньше линий. Поток составляет ${fx(Math.cos(g * RAD), 2)} от наибольшего: Φ = NBS · cos ${g}°.`, `<b>α = ${g}°: the frame is tilted</b> and catches fewer lines. The flux is ${fx(Math.cos(g * RAD), 2)} of the maximum: Φ = NBS · cos ${g}°.`]);
  });
};

/* ---------- 1.6 Bara mobilă ---------- */
S.baraMobila = (el) => {
  const Z = schela(el, { t: ["Simulare: bara care produce curent", "Симуляция: стержень, создающий ток", "Simulation: the bar that produces a current"],
    i: ["Prinde bara și mișc-o pe șine: cu cât o tragi mai repede, cu atât becul luminează mai tare.", "Возьми стержень и двигай его по рельсам: чем быстрее тянешь, тем ярче горит лампа.", "Grab the bar and move it along the rails: the faster you pull, the brighter the bulb."],
    alt: ["O bară conductoare alunecă pe două șine într-un câmp magnetic și aprinde un bec", "Проводящий стержень скользит по рельсам в магнитном поле и зажигает лампу", "A conducting bar slides on two rails in a magnetic field and lights a bulb"], H: 320,
    pasi: [["1. Spre dreapta", "1. Вправо", "1. To the right"], ["2. Spre stânga", "2. Влево", "2. To the left"], ["3. De două ori mai repede", "3. Вдвое быстрее", "3. Twice as fast"], ["4. Oprește bara", "4. Останови стержень", "4. Stop the bar"]],
    rd: [["v", ["Viteza barei υ", "Скорость стержня υ", "Speed of the bar υ"]], ["e", ["T.e.m. ℰi = Blυ", "ЭДС ℰi = Blυ", "E.m.f. ℰi = Blυ"]], ["i", ["Curentul Ii = ℰi/R", "Ток Ii = ℰi/R", "Current Ii = ℰi/R"]], ["f", ["Forța de frânare F = IilB", "Тормозящая сила F = IilB", "Braking force F = IilB"]]],
    ctl: `${rng("v", LX(["υ, m/s", "υ, м/с", "υ, m/s"]), 0, 5, 0.5, 2)}${rng("B", LX(["B, T", "B, Тл", "B, T"]), 0.1, 1, 0.1, 0.5)}${rng("l", LX(["l, m", "l, м", "l, m"]), 0.2, 0.5, 0.05, 0.4)}${rng("R", LX(["R, Ω", "R, Ом", "R, Ω"]), 1, 10, 1, 2)}` });
  const { x, W, H, C } = Z, XL = 128, XR = W - 24, CY = 158; let bx = 200, dir = 1, mers = true, vr = 0, tr = false, ultx = 0, f = 0, off = 0;
  Z.pas((p) => { if (p === 3) { mers = false; return; } mers = true; if (!Z.v("v")) Z.pune("v", 2); if (p === 0) { dir = 1; if (bx > XR - 80) bx = XL; } if (p === 1) { dir = -1; if (bx < XL + 80) bx = XR; } if (p === 2) Z.pune("v", Z.v("v") > 2.5 ? 2 : 4); });
  Z.g("v").addEventListener("input", () => { mers = true; });
  tragere(Z.P, { start: (a, b) => { off = a - bx; if (Math.abs(off) > 34) return false; tr = true; mers = false; ultx = bx; return true; }, muta: (a) => { bx = Math.max(XL, Math.min(XR, a - off)); }, lasa: () => { tr = false; } });
  return bucla(Z.P.c, (dt) => {
    const d = Math.max(dt, 0.004), v0 = Z.v("v"), B = Z.v("B"), l = Z.v("l"), R = Z.v("R"); Z.val("v", fx(v0, 1)); Z.val("B", fx(B, 1)); Z.val("l", fx(l, 2)); Z.val("R", R + "");
    if (mers && v0) { bx += dir * v0 * d * 42; if (bx > XR) { bx = XR; dir = -1; } if (bx < XL) { bx = XL; dir = 1; } vr = dir * v0; } else if (tr) { vr += ((bx - ultx) / d / 42 - vr) * Math.min(1, d * 10); ultx = bx; } else vr += -vr * Math.min(1, d * 14); if (Math.abs(vr) < 0.04) vr = 0; vr = Math.max(-9, Math.min(9, vr));
    const E = B * l * vr, I = E / R, F = Math.abs(I) * l * B, s = Math.sign(vr), Ys = CY - l * 230, Yj = CY + l * 230; x.clearRect(0, 0, W, H);
    x.fillStyle = "rgba(126,224,245,.07)"; x.fillRect(104, 8, W - 112, 300); for (let i = 126; i < W - 12; i += 40) for (let j = 30; j < 305; j += 40) semnB(x, i, j, false, `rgba(126,224,245,${0.12 + B * 0.4})`, 7); etX(x, LX(["B intră în desen", "B направлено от нас", "B points into the page"]), W - 18, 26, C.sky, "right");
    for (const [g, c] of [[8, "#475569"], [5, "#cbd5e1"], [1.4, "#fff"]]) { x.strokeStyle = c; x.lineWidth = g; x.beginPath(); x.moveTo(W - 8, Ys); x.lineTo(56, Ys); x.lineTo(56, CY - 24); x.moveTo(W - 8, Yj); x.lineTo(56, Yj); x.lineTo(56, CY + 24); x.stroke(); }
    bec(x, 56, CY, Math.min(1, Math.abs(I) / 0.45), 24);
    if (I) { f += I * d * 1.3; const hh = Yj - Ys, w = bx - 56, per = 2 * w + 2 * hh; for (let k = 0; k < 8; k++) { let q = (((f + k / 8) % 1) + 1) % 1 * per, px, py; if (q < hh) { px = bx; py = Yj - q; } else if (q < hh + w) { px = bx - (q - hh); py = Ys; } else if (q < 2 * hh + w) { px = 56; py = Ys + q - hh - w; } else { px = 56 + q - 2 * hh - w; py = Yj; } disc(x, px, py, 4.4, "#fff6c2"); } }
    const gr = x.createLinearGradient(bx - 9, 0, bx + 9, 0); gr.addColorStop(0, "#8a4a1c"); gr.addColorStop(0.4, "#ffcf9a"); gr.addColorStop(1, "#8a4a1c"); cutieR(x, bx - 9, Ys - 16, 18, Yj - Ys + 32, 8, gr, "rgba(5,12,30,.5)");
    if (s) { const y1 = s > 0 ? CY + 34 : CY - 34; sageata(x, bx - s * 22, y1, bx - s * 22, 2 * CY - y1, "#ffd166", 5); etX(x, "Ii", bx - s * 40, CY + 6, "#ffd166", "center", ITX);
      const lv = 26 + Math.min(5, Math.abs(vr)) * 11, st = bx + s * (lv + 18) > W - 6 || bx + s * (lv + 18) < 8 ? 0.5 : 1; sageata(x, bx, CY - 26, bx + s * lv * st, CY - 26, C.sky, 5); etX(x, "υ", bx + s * (lv * st + 12), CY - 21, C.sky, "center", ITX); const lf = Math.min(78, 18 + F * 130); sageata(x, bx, CY + 48, bx - s * lf, CY + 48, "#ff8a7e", 5); etX(x, "F", bx - s * (lf + 12), CY + 54, "#ff8a7e", "center", ITX);
      etX(x, "+", bx + 20, (s > 0 ? Ys + 24 : Yj - 10), "#ff8a7e", "center", INX(22, 900)); etX(x, "−", bx + 20, (s > 0 ? Yj - 10 : Ys + 24), "#8fc2ff", "center", INX(22, 900)); }
    Z.r.v.textContent = fx(Math.abs(vr), 1) + UX.ms; Z.r.e.textContent = fx(Math.abs(E), 2) + UX.V; Z.r.i.textContent = fx(Math.abs(I), 2) + UX.A; Z.r.f.textContent = (F > 1e-6 ? sci(F, 1) : "0") + UX.N;
    Z.spune(!s ? ["<b>Bara stă pe loc: becul este stins.</b> Sarcinile din bară nu se mișcă față de câmp, deci t.e.m. este nulă. Prinde bara și trage-o.", "<b>Стержень неподвижен: лампа не горит.</b> Заряды в стержне не движутся относительно поля, ЭДС равна нулю. Возьми стержень и потяни его.", "<b>The bar is at rest: the bulb is off.</b> The charges in the bar do not move relative to the field, so the e.m.f. is zero. Grab the bar and pull it."]
      : s > 0 ? ["<b>Bara merge spre dreapta, curentul urcă prin ea.</b> Forța Lorentz împinge sarcinile pozitive în sus, iar bara se comportă ca o baterie cu polul plus sus. Forța F (roșu) se opune mișcării: energia becului vine de la cel care trage bara.", "<b>Стержень движется вправо, ток идёт в нём вверх.</b> Сила Лоренца толкает положительные заряды вверх, и стержень работает как батарейка с плюсом наверху. Сила F (красная) противодействует движению: энергию лампы даёт тот, кто тянет стержень.", "<b>The bar moves to the right and the current flows up through it.</b> The Lorentz force pushes the positive charges upwards, and the bar acts like a battery with its plus at the top. The force F (red) opposes the motion: the energy of the bulb comes from whoever pulls the bar."]
      : ["<b>Bara merge spre stânga, curentul coboară prin ea.</b> S-a inversat viteza, deci s-au inversat polii și curentul. F se opune din nou mișcării.", "<b>Стержень движется влево, ток идёт в нём вниз.</b> Скорость изменила направление, поэтому поменялись полюса и направление тока. F снова противодействует движению.", "<b>The bar moves to the left and the current flows down through it.</b> The velocity is reversed, so the poles and the current are reversed too. F again opposes the motion."]);
  });
};

/* ---------- 1.7 Autoinducția ---------- */
S.autoind = (el) => {
  const Z = schela(el, { t: ["Simulare: becul care se aprinde mai târziu", "Симуляция: лампа, которая загорается позже", "Simulation: the bulb that lights up later"],
    i: ["Atinge întrerupătorul K din desen sau apasă pașii. Timpul este încetinit de 20 de ori.", "Коснись ключа K на рисунке или нажимай шаги. Время замедлено в 20 раз.", "Tap the switch K in the drawing or press the steps. Time is slowed down 20 times."],
    alt: ["Două becuri în paralel, unul în serie cu o bobină; alături, graficul curenților", "Две лампы параллельно, одна последовательно с катушкой; рядом график токов", "Two bulbs in parallel, one in series with a coil; beside it, the graph of the currents"], H: 350, panou: 250,
    pasi: [["1. Închide K", "1. Замкни K", "1. Close K"], ["2. Deschide K", "2. Разомкни K", "2. Open K"], ["3. Bobină mai mare, închide K", "3. Катушка больше, замкни K", "3. Larger coil, close K"]],
    rd: [["i1", ["Curentul prin B₁", "Ток через B₁", "Current through B₁"]], ["i2", ["Curentul prin B₂", "Ток через B₂", "Current through B₂"]], ["e", ["T.e.m. de autoinducție", "ЭДС самоиндукции", "Self-induced e.m.f."]]], ctl: rng("L", LX(["L, H", "L, Гн", "L, H"]), 0.5, 4, 0.5, 2) });
  const { x, C } = Z, EM = 6, R = 10, I0 = 0.6; let on = false, i1 = 0, i2 = 0, ea = 0, is = [], f1 = 0, f2 = 0, ac = 0, tk = 9; const com = (a) => { if (on !== a) { on = a; tk = 0; } };
  Z.pas((p) => { if (p === 0) com(true); if (p === 1) com(false); if (p === 2) { Z.pune("L", 4); on = false; i1 = i2 = 0; is = []; com(true); } });
  tragere(Z.P, { start: (a, b) => a < 100 && b > 210 && b < 310, muta: () => {}, lasa: () => com(!on) });
  return bucla(Z.P.c, (dt) => {
    const L = Z.v("L"); Z.val("L", fx(L, 1)); tk += dt; const h = dt / 20; if (on) { ea = EM - i1 * R; i1 += ea / L * h; i2 = I0; } else { ea = i1 * 2 * R; i1 -= ea / L * h; i2 = -i1; } if (Math.abs(i1) < 5e-4 && !on) { i1 = i2 = ea = 0; }
    if (on || i1 || is.length) { is.push([i1, i2]); if (is.length > 420) is.shift(); if (!on && !i1 && is.every((q) => !q[0] && !q[1])) is = []; }
    f1 = (f1 + i1 * dt * 1.4) % 1; f2 = (f2 + i2 * dt * 1.4 + 1) % 1; x.clearRect(0, 0, Z.W, Z.H); ac += ((on ? 1 : 0) - ac) * Math.min(1, dt * 14);
    const fir = (p, c = "#cbd5e1", g = 3) => { x.strokeStyle = c; x.lineWidth = g; x.lineJoin = "round"; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
    const YA = 78, YB = 236, XA = 118, XB = 362, XK = 44, YS = 322; fir([[XA, YA], [XA, YB]]); fir([[XA, YA], [XB, YA], [XB, YS], [XK, YS], [XK, 290]]); fir([[XA, YB], [XB, YB]]); fir([[XK, 238], [XK, 186]]); fir([[XK, 118], [XK, YA], [XA, YA]]);
    // bateria
    cutieR(x, XK - 17, 122, 34, 60, 5, "#1f2937", "#94a3b8"); cutieR(x, XK - 17, 122, 34, 18, 5, "#f59e0b", null); cutieR(x, XK - 7, 116, 14, 7, 2, "#cbd5e1", null); text(x, "+", XK, 137, "#111827", "center", INX(16, 900)); text(x, "−", XK, 176, "#fff", "center", INX(16, 900)); etX(x, "6" + UX.V, XK + 24, 157, C_INK, "left");
    // întrerupătorul
    const ak = (1 - ac) * 38 * RAD; linie(x, XK, 290, XK + 52 * Math.sin(ak), 290 - 52 * Math.cos(ak), "#ff9a4d", 6); disc(x, XK, 290, 6, "#fff"); disc(x, XK, 238, 6, "#fff"); disc(x, XK + 52 * Math.sin(ak), 290 - 52 * Math.cos(ak), 5, "#ff9a4d"); etX(x, "K", XK - 22, 270, "#ff9a4d", "center", INX(17, 800)); if (tk < 0.25 && !on && i1 > 0.03) { for (let i = 0; i < 5; i++) linie(x, XK + 6 + rnd1(-6, 8), 250 + rnd1(-8, 8), XK + 14 + rnd1(-8, 10), 246 + rnd1(-10, 8), "#c4d4ff", 1.6); }
    // ramura cu bobina
    x.fillStyle = "#0f1f3d"; x.fillRect(148, YA - 20, 92, 40); fir([[148, YA], [152, YA]]); cutieR(x, 146, YA - 7, 96, 14, 3, "#64748b", null); spireX(x, 150, 238, YA, 22, Math.round(5 + L * 1.6), false); if (i1 > 0.02) sageata(x, 194 - 40 * i1 / I0, YA - 36, 194 + 40 * i1 / I0, YA - 36, C.sky, 4); spireX(x, 150, 238, YA, 22, Math.round(5 + L * 1.6), true); etX(x, "L = " + fx(L, 1) + LX([" H", " Гн", " H"]), 194, YA + 44, C_INK);
    x.fillStyle = "#0f1f3d"; x.fillRect(150, YB - 12, 88, 24); cutieR(x, 150, YB - 11, 88, 22, 4, "#d6c7a1", "#7c6a3c"); etX(x, LX(["reostat", "реостат", "rheostat"]), 194, YB + 32, C_INK);
    const pt = (Y, u, s) => { for (let k = 0; k < 6; k++) { const q = ((u + k / 6) % 1 + 1) % 1; disc(x, XA + q * (XB - XA), Y, 4, "#fff6c2"); } }; if (Math.abs(i1) > 0.01) pt(YA, f1); if (Math.abs(i2) > 0.01) pt(YB, f2);
    for (const [Y, i, n, c] of [[YA, i1, "B₁", "#ff9a4d"], [YB, i2, "B₂", "#5ad1ef"]]) { x.fillStyle = "#0f1f3d"; x.beginPath(); x.arc(302, Y, 24, 0, PI2); x.fill(); bec(x, 302, Y, Math.min(1, (i / I0) ** 2), 24); etX(x, n, 302, Y + 46, c, "center", INX(17, 800)); }
    Z.panou(["Curenții în timp", "Токи во времени", "Currents over time"], (x, w, hh) => { const GX = 26, GW = w - 44, GY = Z.mic ? 142 : 184, K = Z.mic ? 84 : 116; linie(x, GX, GY, GX + GW + 6, GY, C.muted, 1.6); linie(x, GX, GY - K - 18, GX, GY + K * 0.9, C.muted, 1.6); linie(x, GX, GY - K, GX + GW, GY - K, "rgba(255,255,255,.25)", 1.2, true); etX(x, "I", GX + 12, GY - K - 14, "#fff", "center", ITX); etX(x, "t", GX + GW, GY + 20, "#fff", "center", ITX); for (const [j, c] of [[1, "#5ad1ef"], [0, "#ff9a4d"]]) { x.strokeStyle = c; x.lineWidth = 3.4; x.beginPath(); is.forEach((q, i) => { const X = GX + i * GW / 420, Y = GY - K * q[j] / I0; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); } etX(x, LX(["B₁ cu bobina", "B₁ с катушкой", "B₁ with the coil"]), GX + GW / 2 + 8, GY + K * 0.52 + 6, "#ff9a4d", "left", INX(12)); etX(x, LX(["B₂ cu reostatul", "B₂ с реостатом", "B₂ with the rheostat"]), GX + GW / 2 + 8, GY + K * 0.52 + 24, "#5ad1ef", "left", INX(12)); });
    Z.r.i1.textContent = fx(i1, 2) + UX.A; Z.r.i2.textContent = (i2 < -0.005 ? "−" : "") + fx(Math.abs(i2), 2) + UX.A; Z.r.e.textContent = fx(on ? EM - i1 * R : ea, 1) + UX.V;
    Z.spune(on ? (i1 < I0 * 0.95 ? ["<b>B₂ s-a aprins imediat, B₁ se aprinde treptat.</b> Curentul crește în bobină, fluxul ei crește, iar t.e.m. de autoinducție se opune acestei creșteri.", "<b>B₂ загорелась сразу, B₁ загорается постепенно.</b> Ток в катушке растёт, её поток растёт, и ЭДС самоиндукции противодействует этому росту.", "<b>B₂ lit up at once, B₁ lights up gradually.</b> The current in the coil grows, its flux grows, and the self-induced e.m.f. opposes this growth."]
        : ["<b>Curentul nu se mai schimbă, deci t.e.m. de autoinducție a dispărut.</b> Bobina se comportă acum ca un fir obișnuit și becurile luminează la fel. Deschide K.", "<b>Ток больше не меняется, поэтому ЭДС самоиндукции исчезла.</b> Катушка ведёт себя как обычный провод, лампы горят одинаково. Разомкни K.", "<b>The current no longer changes, so the self-induced e.m.f. has disappeared.</b> The coil now behaves like an ordinary wire and the bulbs are equally bright. Open K."])
      : i1 > 0.004 ? ["<b>Bateria este deconectată, dar becurile mai luminează.</b> Bobina menține curentul în bucla ei: prin B₁ el are același sens, iar prin B₂ sens opus (sub axă, pe grafic). Energia vine din câmpul magnetic al bobinei.", "<b>Батарея отключена, но лампы ещё горят.</b> Катушка поддерживает ток в своём контуре: через B₁ он идёт в том же направлении, а через B₂ — в обратном (на графике ниже оси). Энергию даёт магнитное поле катушки.", "<b>The battery is disconnected, but the bulbs are still lit.</b> The coil keeps the current going in its loop: through B₁ it has the same direction, through B₂ the opposite one (below the axis on the graph). The energy comes from the coil's magnetic field."]
      : ["<b>Circuitul este deschis.</b> Închide K și privește care bec se aprinde primul.", "<b>Цепь разомкнута.</b> Замкни K и посмотри, какая лампа загорится первой.", "<b>The circuit is open.</b> Close K and see which bulb lights up first."]);
  });
};

/* ---------- 1.8 Energia câmpului magnetic ---------- */
S.energieB = (el) => {
  const Z = schela(el, { t: ["Simulare: energia păstrată în bobină", "Симуляция: энергия, запасённая в катушке", "Simulation: the energy stored in a coil"],
    i: ["Trage punctul de pe grafic sau butonul I din desen. Vezi la ce înălțime ar ridica această energie un măr de 100 g.", "Двигай точку на графике или ползунок I на рисунке. Смотри, на какую высоту эта энергия подняла бы яблоко массой 100 г.", "Drag the point on the graph or the I knob in the drawing. See how high this energy would lift a 100 g apple."],
    alt: ["O bobină cu curent, un măr ridicat și graficul energiei în funcție de curent", "Катушка с током, поднятое яблоко и график энергии от тока", "A coil with a current, a lifted apple and the graph of energy against current"], H: 350, panou: 250,
    pasi: [["1. I = 1 A", "1. I = 1 А", "1. I = 1 A"], ["2. I = 2 A", "2. I = 2 А", "2. I = 2 A"], ["3. I = 4 A", "3. I = 4 А", "3. I = 4 A"], ["4. Bobină cu L dublu", "4. Катушка с двойной L", "4. Coil with double L"]],
    rd: [["w", ["Energia Wm = LI²/2", "Энергия Wm = LI²/2", "Energy Wm = LI²/2"]], ["h", ["Înălțimea la care ar ridica mărul", "Высота подъёма яблока", "Height it would lift the apple"]], ["f", ["Fluxul propriu Φ = LI", "Собственный поток Φ = LI", "Own flux Φ = LI"]]],
    ctl: `${rng("L", LX(["L, mH", "L, мГн", "L, mH"]), 50, 400, 10, 200)}${rng("I", LX(["I, A", "I, А", "I, A"]), 0, 4, 0.1, 1)}` });
  const { x, C } = Z; let tin = null, hv = 0, mod = "", cur = 1; const gI = glisX(Z, 24, 322, 200, "I", (v) => "I = " + fx(v, 1) + UX.A, "#ff9a4d"), GR = () => (Z.mic ? [34, 206, 310, 160] : [34, 282, 180, 220]);
  Z.pas((p) => { if (p < 3) tin = [1, 2, 4][p]; else Z.pune("L", Z.v("L") > 200 ? 200 : 400); }); Z.g("I").addEventListener("input", () => { tin = null; });
  tragere(Z.P, { start: (a, b) => { const [i, j] = Z.inPanou(a, b), q = GR(); mod = gI.prins(a, b) ? "I" : i > q[0] - 14 && i < q[0] + q[2] + 14 && j > q[1] - q[3] - 20 && j < q[1] + 16 ? "G" : ""; return !!mod; }, muta: (a, b) => { if (mod === "I") gI.trage(a); else { const q = GR(); Z.pune("I", Math.max(0, Math.min(4, (Z.inPanou(a, b)[0] - q[0]) / q[2] * 4))); tin = null; } }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (tin !== null) { cur += Math.sign(tin - cur) * Math.min(Math.abs(tin - cur), dt * 2.4); Z.pune("I", cur); if (cur === tin) tin = null; } else cur = Z.v("I");
    const L = Z.v("L") / 1000, I = tin !== null ? cur : Z.v("I"), E = L * I * I / 2, h = E / (0.1 * GT); Z.val("L", Z.v("L") + ""); Z.val("I", fx(I, 1)); hv += (h - hv) * Math.min(1, dt * 7); x.clearRect(0, 0, Z.W, Z.H);
    const n = Math.round(6 + L * 22), X0 = 24, X1 = 224, CY = 140; spireX(x, X0, X1, CY, 60, n, false); const nl = I < 0.05 ? 0 : Math.round(2 + I * 2.5); if (nl) { const g = x.createRadialGradient(124, CY, 5, 124, CY, 110); g.addColorStop(0, `rgba(126,224,245,${Math.min(0.55, E / 6)})`); g.addColorStop(1, "rgba(126,224,245,0)"); x.fillStyle = g; x.fillRect(6, 40, 236, 200); }
    for (let k = 0; k < nl; k++) { const y = CY - 46 + (k + 0.5) * 92 / nl; sageata(x, X0 - 14, y, X1 + 22, y, "rgba(126,224,245,.85)", 2.2); } spireX(x, X0, X1, CY, 60, n, true); etX(x, "L = " + Z.v("L") + LX([" mH", " мГн", " mH"]), 124, 236, C_INK, "center", INX(15)); gI.des();
    // mărul, riglă până la 3,5 m
    const YJ = 316, KH = 70, RX = 292; linie(x, RX, YJ, RX, 26, "#cbd5e1", 2); for (let q = 0; q <= 7; q++) { const y = YJ - q * 0.5 * KH; linie(x, RX, y, RX + (q % 2 ? 7 : 13), y, "#cbd5e1", 2); if (q % 2 === 0) etX(x, q / 2 + UX.m, RX - 8, y + 5, C_INK, "right"); } podea(x, C, 300, 384, YJ); const ym = YJ - hv * KH - 15; linie(x, 340, YJ, 340, ym + 12, "rgba(95,227,154,.6)", 2, true); sfera(x, 340, ym, 15, "#ff9d8a", "#b91c1c"); linie(x, 340, ym - 13, 344, ym - 22, "#7c4a1e", 3); x.fillStyle = "#5fe39a"; x.beginPath(); x.ellipse(351, ym - 20, 8, 4, -0.4, 0, PI2); x.fill(); etX(x, fx(hv, 2) + UX.m, 340, ym - 32, "#5fe39a", "center", INX(14));
    Z.panou(["Energia și curentul", "Энергия и ток", "Energy and current"], (x) => { const [GX, GY, GW, GH] = GR(), M = 3.4, yy = (v) => GY - GH * v / M; linie(x, GX, GY, GX + GW + 8, GY, C.muted, 1.6); linie(x, GX, GY, GX, GY - GH - 6, C.muted, 1.6); for (let q = 1; q <= 4; q++) { etX(x, q + "", GX + q / 4 * GW, GY + 18, C_INK, "center", INX(12)); linie(x, GX + q / 4 * GW, GY - 4, GX + q / 4 * GW, GY + 4, C.muted, 1.5); } for (let q = 1; q <= 3; q++) { etX(x, q + "", GX - 8, yy(q) + 5, C_INK, "right", INX(12)); linie(x, GX, yy(q), GX + GW, yy(q), "rgba(255,255,255,.09)", 1); } etX(x, "Wm," + UX.J, GX + 10, GY - GH + 6, "#ffd166", "left"); etX(x, "I," + UX.A, GX + GW - 4, GY - 10, "#fff", "right");
      x.strokeStyle = "#ffd166"; x.lineWidth = 3.2; x.beginPath(); for (let i = 0; i <= 80; i++) { const q = i / 20, X = GX + q / 4 * GW, Y = yy(L * q * q / 2); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); const X = GX + I / 4 * GW, Y = yy(E); linie(x, X, GY, X, Y, "#fff", 1.4, true); linie(x, GX, Y, X, Y, "#fff", 1.4, true); disc(x, X, Y, 10, "#fff"); disc(x, X, Y, 6, "#ff9a4d"); });
    Z.r.w.textContent = fx(E, E < 0.1 ? 3 : 2) + UX.J; Z.r.h.textContent = fx(h, 2) + UX.m; Z.r.f.textContent = fx(L * I, 2) + UX.Wb; const n1 = fx(E, 2);
    Z.spune(I < 0.05 ? ["<b>Fără curent nu există câmp și nici energie.</b> Mărește curentul.", "<b>Без тока нет ни поля, ни энергии.</b> Увеличь ток.", "<b>Without a current there is no field and no energy.</b> Increase the current."]
      : [`<b>La I = ${fx(I, 1)} A bobina păstrează ${n1} J.</b> Când dublezi curentul, energia crește de 4 ori, pentru că depinde de I². Când dublezi inductanța, energia doar se dublează. La fel se comportă energia cinetică mυ²/2: L ține locul masei, I ține locul vitezei.`, `<b>При I = ${fx(I, 1)} А катушка хранит ${n1} Дж.</b> При удвоении тока энергия растёт в 4 раза, потому что зависит от I². При удвоении индуктивности энергия только удваивается. Так же ведёт себя кинетическая энергия mυ²/2: L играет роль массы, I — роль скорости.`, `<b>At I = ${fx(I, 1)} A the coil stores ${n1} J.</b> When you double the current, the energy grows 4 times, because it depends on I². When you double the inductance, the energy only doubles. Kinetic energy mυ²/2 behaves in the same way: L plays the part of the mass, I that of the speed.`]);
  });
};
/* ---------- 1.6 Inelul lui Faraday ---------- */
const INELK = ["img/t16-inel-k0.webp", "img/t16-inel-k1.webp"].map((s) => { const i = new Image(); i.src = s; return i; });
S.inelFaraday = (el) => {
  const Z = schela(el, { t: ["Simulare: repetă experimentul lui Faraday", "Симуляция: повтори опыт Фарадея", "Simulation: repeat Faraday's experiment"],
    i: ["Atinge întrerupătorul K din imagine sau apasă pașii și urmărește acul galvanometrului.", "Коснись ключа K на картинке или нажимай шаги и следи за стрелкой гальванометра.", "Tap the switch K in the picture or press the steps and watch the galvanometer needle."],
    alt: ["Inelul lui Faraday cu două bobine, baterie, întrerupător și galvanometru; dedesubt, graficul curenților", "Кольцо Фарадея с двумя катушками, батареей, ключом и гальванометром; ниже график токов", "Faraday's ring with two coils, a battery, a switch and a galvanometer; below, the graph of the currents"], H: el.clientWidth && el.clientWidth < 480 ? 350 : 470,
    pasi: [["1. Închide K", "1. Замкни K", "1. Close K"], ["2. Deschide K", "2. Разомкни K", "2. Open K"], ["3. Închide și deschide repede", "3. Быстро замыкай и размыкай", "3. Close and open quickly"]],
    rd: [["i1", ["Curentul din bobina 1", "Ток в катушке 1", "Current in coil 1"]], ["b", ["Câmpul din inel", "Поле в кольце", "Field in the ring"]], ["i2", ["Curentul din bobina 2", "Ток в катушке 2", "Current in coil 2"]]] });
  const { x, W, H, C } = Z, s = W / 1672, HI = 941 * s; Z.P.c.style.maxHeight = "none"; let on = false, i1 = 0, i2 = 0, ac = 0, va = 0, is = [], seria = 0, ts = 0, rec = 9, ult = 0; const com = (a) => { on = a; };
  Z.pas((p) => { seria = 0; if (p === 0) com(true); if (p === 1) com(false); if (p === 2) { seria = 8; ts = 0; } });
  tragere(Z.P, { start: (a, b) => a < 520 * s && b > 420 * s && b < 700 * s, muta: () => {}, lasa: () => { seria = 0; com(!on); } });
  const PQ = [841.5, 418], el2 = (t) => [(PQ[0] + 236 * Math.cos(t)) * s, (PQ[1] + 165 * Math.sin(t)) * s];
  return bucla(Z.P.c, (dt) => {
    if (seria) { ts -= dt; if (ts <= 0) { com(!on); seria--; ts = 0.55; } }
    const v0 = i1; i1 += ((on ? 1 : 0) - i1) * (1 - Math.exp(-dt / 0.22)); if (Math.abs(i1 - (on ? 1 : 0)) < 0.004) i1 = on ? 1 : 0; i2 = dt > 0 ? (i1 - v0) / dt * 0.22 : 0; va += ((i2 * 3 - ac) * 260 - va * 21) * Math.min(dt, 0.03); ac += va * Math.min(dt, 0.03);
    if (Math.abs(i2) > 0.03) { rec = 0; ult = Math.sign(i2); } else rec += dt; is.push([i1, i2]); if (is.length > 420) is.shift();
    x.clearRect(0, 0, W, H); const im = INELK[on ? 1 : 0]; if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI);
    // liniile câmpului prin inel: în față de la stânga la dreapta
    if (i1 > 0.03) { x.save(); x.globalAlpha = i1; x.strokeStyle = "rgba(20,120,170,.55)"; x.lineWidth = 9 * s * 1.6; x.beginPath(); x.ellipse(PQ[0] * s, PQ[1] * s, 236 * s, 165 * s, 0, 0, PI2); x.stroke(); x.strokeStyle = "#7ee0f5"; x.lineWidth = Math.max(1.6, 5 * s); x.stroke(); for (const t of [2.0, 1.15, 5.15, 4.3]) sageata(x, ...el2(t + 0.12), ...el2(t - 0.12), "#7ee0f5", Math.max(2.4, 8 * s)); x.restore(); etX(x, "B", 842 * s, 540 * s, "#7ee0f5", "center", ITX); }
    const a = Math.max(-1, Math.min(1, ac)) * 0.62, px = 1378.7 * s, py = 453 * s; x.lineCap = "round"; linie(x, px, py, px + 104 * Math.sin(a) * s, py - 104 * Math.cos(a) * s, "#dc2626", Math.max(2, 6 * s)); disc(x, px, py, 9 * s, "#1f2937");
    etX(x, "K", 330 * s, 735 * s, "#fff", "center", INX(Z.mic ? 14 : 18, 800)); etX(x, "1", 520 * s, 440 * s, "#fff", "center", INX(Z.mic ? 14 : 18, 800)); etX(x, "2", 1168 * s, 440 * s, "#fff", "center", INX(Z.mic ? 14 : 18, 800)); etX(x, "G", 1378 * s, 600 * s, "#fff", "center", INX(Z.mic ? 14 : 18, 800));
    // graficul curenților
    const y0 = HI, hg = H - HI; x.fillStyle = "#0b1730"; x.fillRect(0, y0, W, hg); const GX = Z.mic ? 104 : 190, GW = W - GX - 14, r1 = y0 + hg * 0.42, r2 = y0 + hg * 0.75, K1 = hg * 0.3, K2 = hg * 0.2; for (const r of [r1, r2]) linie(x, GX, r, GX + GW, r, C.muted, 1.3); etX(x, Z.mic ? LX(["bobina 1", "катушка 1", "coil 1"]) : LX(["curentul din bobina 1", "ток в катушке 1", "current in coil 1"]), GX - 10, r1 - 8, "#ffb066", "right"); etX(x, Z.mic ? LX(["bobina 2", "катушка 2", "coil 2"]) : LX(["curentul din bobina 2", "ток в катушке 2", "current in coil 2"]), GX - 10, r2 + 5, "#ff8a7e", "right");
    for (const [j, r, k, c] of [[0, r1, K1, "#ffb066"], [1, r2, K2, "#ff8a7e"]]) { x.strokeStyle = c; x.lineWidth = 3; x.lineJoin = "round"; x.beginPath(); is.forEach((q, i) => { const X = GX + i * GW / 420, Y = r - k * q[j]; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); }
    const viu = rec < 0.5; Z.r.i1.textContent = on ? (i1 < 0.98 ? LX(["crește", "растёт", "is growing"]) : LX(["constant", "постоянный", "constant"])) : i1 > 0.02 ? LX(["scade", "уменьшается", "is falling"]) : LX(["nu există", "нет", "none"]); Z.r.b.textContent = viu ? LX(["se schimbă", "меняется", "is changing"]) : LX(["nu se schimbă", "не меняется", "is not changing"]); Z.r.i2.textContent = viu ? LX(["există", "есть", "present"]) : LX(["nu există", "нет", "none"]);
    Z.spune(seria ? ["<b>Câmpul din inel apare și dispare mereu, deci acul oscilează într-o parte și în alta.</b> În bobina 2 a apărut un curent care își schimbă mereu sensul. Pe această idee se bazează transformatorul.", "<b>Поле в кольце всё время появляется и исчезает, и стрелка колеблется в обе стороны.</b> В катушке 2 возник ток, постоянно меняющий направление. На этой идее основан трансформатор.", "<b>The field in the ring keeps appearing and disappearing, so the needle swings from side to side.</b> A current that keeps changing direction has appeared in coil 2. The transformer is based on this idea."]
      : rec < 2.2 && ult > 0 ? ["<b>K s-a închis: acul a deviat o clipă.</b> Curentul din bobina 1 a crescut de la zero, câmpul din inel a crescut și el, iar în bobina 2 a apărut un curent indus.", "<b>Ключ K замкнут: стрелка на мгновение отклонилась.</b> Ток в катушке 1 вырос от нуля, поле в кольце тоже выросло, и в катушке 2 возник индукционный ток.", "<b>K has been closed: the needle swung for a moment.</b> The current in coil 1 grew from zero, the field in the ring grew too, and an induced current appeared in coil 2."]
      : rec < 2.2 && ult < 0 ? ["<b>K s-a deschis: acul a deviat în sens opus.</b> Câmpul din inel a dispărut, deci s-a schimbat din nou, dar invers.", "<b>Ключ K разомкнут: стрелка отклонилась в другую сторону.</b> Поле в кольце исчезло, то есть снова изменилось, но в обратную сторону.", "<b>K has been opened: the needle swung the other way.</b> The field in the ring disappeared, so it changed again, but in reverse."]
      : on ? ["<b>Curentul din bobina 1 trece mereu, dar acul stă la zero.</b> Câmpul din inel există, însă nu se mai schimbă. Un câmp constant nu produce curent, oricât de puternic ar fi. Deschide K.", "<b>Ток в катушке 1 идёт, но стрелка стоит на нуле.</b> Поле в кольце есть, но оно больше не меняется. Постоянное поле не создаёт тока, каким бы сильным оно ни было. Разомкни K.", "<b>The current in coil 1 keeps flowing, but the needle stays at zero.</b> There is a field in the ring, but it no longer changes. A constant field produces no current, however strong it is. Open K."]
      : ["<b>K este deschis, nu există nici curent, nici câmp.</b> Bobina 2 nu este legată la baterie. Ce va face acul când închizi K?", "<b>Ключ K разомкнут, нет ни тока, ни поля.</b> Катушка 2 не соединена с батареей. Что сделает стрелка, когда ты замкнёшь K?", "<b>K is open; there is neither current nor field.</b> Coil 2 is not connected to the battery. What will the needle do when you close K?"]);
  });
};
/* == sfârșit simulările capitolului 1 == */
/* == simulările capitolului 2 == */
/* ---------- 2.1 Generatorul: cadrul care se rotește între polii magnetului ---------- */
const GEN = { baza: "img/t21-baza.webp", cadre: "img/t21-cadre.webp" }, genIm = {};
const genPoza = (k) => genIm[k] || (genIm[k] = Object.assign(new Image(), { src: GEN[k] }));
const GP = {"gpiv": [81.31, 71.96], "gv0": [81.91, 56.61], "gv1": [88.48, 62.45], "N": [22.88, 8.91], "S": [59.99, 13.93], "b0": [27.99, 34.28], "b1": [49.58, 37.88], "m0": [31.63, 43.05], "m90": [23.92, 54.93], "mc": [32.32, 56.33]};
/* desenează cadrul cu numărul potrivit unghiului (40 de cadre la o rotație); X, Y, s: locul și scara față de imaginea de 1280 × 720 */
function cadruGen(x, th, X, Y, s) { const im = genPoza("cadre"); if (!im.complete || !im.naturalWidth) return; const k = ((Math.round(th / PI2 * 40) % 40) + 40) % 40; x.drawImage(im, (k % 10) * 440 + 3, Math.floor(k / 10) * 540 + 3, 434, 534, X + 3 * s, Y + 3 * s, 434 * s, 534 * s); }
S.generatorCA = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480;
  const Z = schela(el, { t: ["Simulare: rotește cadrul și produci curent alternativ", "Симуляция: вращай рамку и получай переменный ток", "Simulation: turn the coil and produce alternating current"],
    i: ["Prinde mânerul roșu al manivelei și rotește-l sau apasă pașii. Urmărește acul și graficele.", "Возьмись за красную ручку и вращай её или нажимай шаги. Следи за стрелкой и графиками.", "Grab the red handle of the crank and turn it, or press the steps. Watch the needle and the graphs."],
    alt: ["Generator cu cadru, inele, perii și galvanometru; dedesubt, graficul fluxului și al tensiunii electromotoare", "Генератор с рамкой, кольцами, щётками и гальванометром; ниже графики потока и ЭДС", "A generator with a coil, rings, brushes and a galvanometer; below, the graphs of the flux and the emf"], H: mic0 ? 380 : 540,
    pasi: [["1. Rotește încet", "1. Вращай медленно", "1. Turn slowly"], ["2. Rotește repede", "2. Вращай быстро", "2. Turn fast"], ["3. Oprește cadrul", "3. Останови рамку", "3. Stop the coil"], ["4. Un sfert de rotație", "4. Четверть оборота", "4. A quarter of a turn"]],
    rd: [["a", ["Unghiul dintre normală și B", "Угол между нормалью и B", "Angle between the normal and B"]], ["f", ["Fluxul prin cadru Φ", "Поток через рамку Φ", "Flux through the coil Φ"]], ["e", ["T.e.m. e", "ЭДС e", "Emf e"]]],
    ctl: rng("n", LX(["Turația, rot/min", "Частота вращения, об/мин", "Rotational speed, rpm"]), 0, 60, 1, 12) });
  const { x, W, H, C } = Z, HI = W * 9 / 16, s = W / 1280, FM = 0.05; Z.P.c.style.maxHeight = "none"; Z.val("n", "12");
  let th = 0, w = 0, tinta = null, prins = false, thv = 0, ac = 0, va = 0; const is = [], PX = (k) => [GP[k][0] / 100 * W, GP[k][1] / 100 * HI];
  Z.ctl.addEventListener("input", () => { tinta = null; Z.val("n", String(Z.v("n"))); });
  const tur = (n) => { Z.pune("n", n); Z.val("n", String(n)); };
  Z.pas((p) => { tinta = null; if (p === 0) tur(12); if (p === 1) tur(40); if (p === 2) tur(0); if (p === 3) { tur(0); tinta = (Math.floor(th / (Math.PI / 2) + 1.02)) * Math.PI / 2; } });
  const c0 = PX("mc"), u0 = PX("m0").map((v, i) => v - c0[i]), u1 = PX("m90").map((v, i) => v - c0[i]), det = u0[0] * u1[1] - u0[1] * u1[0];
  const ungh = (a, b) => { const p = a - c0[0], q = b - c0[1]; return Math.atan2((u0[0] * q - u0[1] * p) / det, (p * u1[1] - q * u1[0]) / det); };
  tragere(Z.P, { start: (a, b) => { const d = Math.hypot(a - c0[0], b - c0[1]); if (b > HI || d > 150 * W / 640 || a > 0.5 * W) return false; tur(0); tinta = null; prins = true; }, muta: (a, b) => { if (Math.hypot(a - c0[0], b - c0[1]) < 8) return; let d = ungh(a, b) - th; d -= PI2 * Math.round(d / PI2); th += d; }, lasa: () => { prins = false; } });
  const pv = PX("gpiv"), g0 = PX("gv0").map((v, i) => v - pv[i]), g1 = PX("gv1").map((v, i) => (v - pv[i] - Math.cos(0.8) * g0[i]) / Math.sin(0.8));
  let tb = 0;
  return bucla(Z.P.c, (dt) => {
    if (!prins) { if (tinta !== null) { const d = tinta - th, p = Math.min(Math.abs(d), 1.6 * dt); th += Math.sign(d) * p; if (Math.abs(d) < 1e-3) { th = tinta; } } else th += Z.v("n") / 60 * PI2 * dt; }
    if (dt > 0) { const v = (th - thv) / dt; w += (v - w) * (prins ? Math.min(1, dt * 14) : 1); } thv = th; if (Math.abs(w) < 0.02) w = 0;
    const fi = FM * Math.cos(th), e = FM * w * Math.sin(th);
    va += ((e / 0.314 * 0.8 - ac) * 420 - va * 30) * Math.min(dt, 0.03); ac += va * Math.min(dt, 0.03); ac = Math.max(-0.86, Math.min(0.86, ac));
    tb += dt; while (tb > 1 / 60) { tb -= 1 / 60; is.push([fi, e]); if (is.length > 480) is.shift(); }
    x.clearRect(0, 0, W, H); const im = genPoza("baza"); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI); cadruGen(x, th, 240 * s, 28 * s, s);
    const fN = INX(mic0 ? 17 : 28, 900); etX(x, "N", ...PX("N").map((v, i) => v + (i ? 12 * s * 2 : 0)), "#fff", "center", fN); etX(x, "S", ...PX("S").map((v, i) => v + (i ? 12 * s * 2 : 0)), "#fff", "center", fN);
    x.save(); x.globalAlpha = 0.95; const b0 = PX("b0"), b1 = PX("b1"); for (const j of [-0.17, 0.02]) sageata(x, b0[0] - 6 * s, b0[1] + j * HI - 0.03 * HI, b1[0] + 6 * s, b1[1] + j * HI - 0.03 * HI, "#7ee0f5", mic0 ? 2 : 3); x.restore(); etX(x, "B", (b0[0] + b1[0]) / 2 + 74 * s, b0[1] - 0.2 * HI, "#7ee0f5", "center", ITX);
    const sn = Math.sin(ac), cs = Math.cos(ac); x.lineCap = "round"; linie(x, pv[0], pv[1], pv[0] + cs * g0[0] + sn * g1[0], pv[1] + cs * g0[1] + sn * g1[1], "#dc2626", mic0 ? 2 : 3); disc(x, pv[0], pv[1], 8 * s, "#1f2937"); x.lineCap = "butt";
    const hg = H - HI, GX = mic0 ? 44 : 70, GW = W - GX - 14; x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, hg);
    [[0, "#7ee0f5", "Φ", FM * 1.15], [1, "#ffb066", "e", 0.34]].forEach(([j, c, et, mx]) => { const y = HI + hg * (j ? 0.76 : 0.27), k = hg * 0.21 / mx; linie(x, GX, y, GX + GW, y, C.muted, 1.2); linie(x, GX, y - hg * 0.2, GX, y + hg * 0.2, C.muted, 1.2); etX(x, et, GX - 16, y + 6, c, "center", ITX); x.strokeStyle = c; x.lineWidth = 2.8; x.lineJoin = "round"; x.beginPath(); is.forEach((q, i) => { const X = GX + i * GW / 480, Y = y - k * Math.max(-mx * 1.05, Math.min(mx * 1.05, q[j])); i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); if (is.length) disc(x, GX + (is.length - 1) * GW / 480, y - k * Math.max(-mx, Math.min(mx, is[is.length - 1][j])), 4.5, "#fff"); });
    const gr = (((Math.round(th * 180 / Math.PI)) % 360) + 360) % 360; Z.r.a.textContent = gr + "°"; Z.r.f.textContent = fx(fi * 1000, 0).replace("-", "−").replace("−0", "0").replace(/^0(\d)/, "−0$1") + LX([" mWb", " мВб", " mWb"]); const mv = Math.round(e * 1000); Z.r.e.textContent = String(mv || 0).replace("-", "−") + LX([" mV", " мВ", " mV"]);
    const c1 = Math.abs(Math.cos(th)), incet = Math.abs(w) < 2.2;
    Z.spune(w === 0 ? (c1 > 0.97 ? ["<b>Cadrul stă pe loc cu fluxul maxim, dar t.e.m. este zero.</b> Un flux care nu se schimbă nu produce tensiune. Rotește manivela.", "<b>Рамка неподвижна, поток максимален, но ЭДС равна нулю.</b> Поток, который не меняется, не создаёт напряжения. Поверни рукоятку.", "<b>The coil is at rest with maximum flux, but the emf is zero.</b> A flux that does not change produces no voltage. Turn the crank."] : c1 < 0.1 ? ["<b>Cadrul s-a oprit cu planul de-a lungul liniilor: nicio linie nu îl străbate.</b> Chiar aici, în timpul rotirii, t.e.m. este maximă. Acum însă cadrul stă, deci t.e.m. este zero.", "<b>Рамка остановилась так, что её плоскость идёт вдоль линий: ни одна линия её не пронизывает.</b> Именно здесь при вращении ЭДС максимальна. Но сейчас рамка стоит, и ЭДС равна нулю.", "<b>The coil has stopped with its plane along the lines: no line passes through it.</b> Exactly here the emf is maximum during rotation. But now the coil is at rest, so the emf is zero."] : ["<b>Cadrul este oprit: t.e.m. este zero.</b> Fluxul există, dar nu se schimbă.", "<b>Рамка остановлена: ЭДС равна нулю.</b> Поток есть, но он не меняется.", "<b>The coil is at rest: the emf is zero.</b> There is a flux, but it does not change."])
      : !incet ? ["<b>Rotire rapidă: valorile maxime ale t.e.m. sunt mai mari, iar oscilațiile mai dese.</b> Fluxul maxim a rămas același. T.e.m. își schimbă sensul la fiecare jumătate de rotație.", "<b>Быстрое вращение: максимумы ЭДС больше, а колебания чаще.</b> Максимальный поток остался прежним. ЭДС меняет направление через каждые пол-оборота.", "<b>Fast rotation: the maximum values of the emf are larger and the oscillations more frequent.</b> The maximum flux has stayed the same. The emf changes direction every half turn."]
      : c1 > 0.9 ? ["<b>Fluxul este aproape maxim, t.e.m. trece prin zero.</b> Laturile colorate alunecă de-a lungul liniilor câmpului și nu le taie.", "<b>Поток почти максимален, ЭДС проходит через нуль.</b> Цветные стороны движутся вдоль линий поля и не пересекают их.", "<b>The flux is almost maximum, the emf passes through zero.</b> The coloured sides move along the field lines and do not cut them."]
      : c1 < 0.45 ? ["<b>Fluxul trece prin zero, t.e.m. este maximă.</b> Laturile taie liniile câmpului perpendicular, iar fluxul se schimbă cel mai repede.", "<b>Поток проходит через нуль, ЭДС максимальна.</b> Стороны пересекают линии поля перпендикулярно, и поток меняется быстрее всего.", "<b>The flux passes through zero, the emf is maximum.</b> The sides cut the field lines at right angles and the flux changes fastest."]
      : ["<b>Cadrul se rotește, deci fluxul se schimbă și apare t.e.m.</b> Compară graficele: când unul este la vârf, celălalt trece prin zero.", "<b>Рамка вращается, поток меняется, и возникает ЭДС.</b> Сравни графики: когда один на вершине, другой проходит через нуль.", "<b>The coil rotates, so the flux changes and an emf appears.</b> Compare the graphs: when one is at its peak, the other passes through zero."]);
  });
};

/* ---------- 2.1 De ce depinde valoarea maximă a t.e.m. ---------- */
S.temMaxima = (el) => {
  const Z = schela(el, { t: ["Simulare: de ce depinde t.e.m. maximă", "Симуляция: от чего зависит максимальная ЭДС", "Simulation: what the maximum emf depends on"],
    i: ["Trage curba de pe ecran: în sus sau în jos schimbi câmpul B, spre stânga sau spre dreapta schimbi turația. Linia întreruptă este curba de pornire.", "Тяни кривую на экране: вверх и вниз меняется поле B, влево и вправо — частота вращения. Пунктир — начальная кривая.", "Drag the curve on the screen: up or down changes the field B, left or right changes the rotational speed. The dashed line is the starting curve."],
    alt: ["Ecran de osciloscop cu graficul tensiunii electromotoare și un cadru care se rotește", "Экран осциллографа с графиком ЭДС и вращающаяся рамка", "An oscilloscope screen with the graph of the emf and a rotating coil"], H: 340, panou: 230,
    pasi: [["1. Reglajul de pornire", "1. Начальная настройка", "1. Starting settings"], ["2. Turație dublă", "2. Вдвое быстрее", "2. Twice the speed"], ["3. Spire duble", "3. Вдвое больше витков", "3. Twice the turns"], ["4. Câmp pe jumătate", "4. Вдвое слабее поле", "4. Half the field"]],
    rd: [["E", ["Valoarea maximă ℰm", "Максимальное значение ℰm", "Maximum value ℰm"]], ["v", ["Frecvența ν", "Частота ν", "Frequency ν"]], ["T", ["Perioada T", "Период T", "Period T"]], ["w", ["Viteza unghiulară ω", "Угловая скорость ω", "Angular speed ω"]]],
    ctl: rng("N", LX(["Numărul de spire N", "Число витков N", "Number of turns N"]), 50, 200, 10, 100) + rng("B", LX(["Inducția B, T", "Индукция B, Тл", "Induction B, T"]), 0.05, 0.3, 0.01, 0.2) + rng("S", LX(["Aria S, cm²", "Площадь S, см²", "Area S, cm²"]), 20, 100, 5, 50) + rng("n", LX(["Turația n, rot/s", "Частота вращения n, об/с", "Rotational speed n, rev/s"]), 10, 100, 1, 50) });
  const { x, C } = Z, X0 = 14, Y0 = 14, LW = 362, LH = 312, CY = Y0 + LH / 2, TM = 0.04, REF_ = [100, 0.2, 50, 50]; let th = 0, pr = null;
  const pune = (a) => ["N", "B", "S", "n"].forEach((k, i) => Z.pune(k, a[i]));
  Z.pas((p) => pune([[100, 0.2, 50, 50], [100, 0.2, 50, 100], [200, 0.2, 50, 50], [100, 0.1, 50, 50]][p]));
  tragere(Z.P, { start: (a, b) => { if (a < X0 || a > X0 + LW || b < Y0 || b > Y0 + LH) return false; pr = [Math.max(30, a - X0), Math.max(22, Math.abs(b - CY)), Z.v("n"), Z.v("B")]; }, muta: (a, b) => { const X = Math.max(8, a - X0), Y = Math.max(4, Math.abs(b - CY)); if (Math.abs(X - pr[0]) > 3) Z.pune("n", Math.round(Math.max(10, Math.min(100, pr[2] * pr[0] / X)))); if (Math.abs(Y - pr[1]) > 3) Z.pune("B", Math.max(0.05, Math.min(0.3, pr[3] * Y / pr[1]))); }, lasa: () => { pr = null; } });
  const em = (N, B, A, n) => N * B * A * 1e-4 * PI2 * n, cur = (E, n, k, col, w, pct) => { x.save(); x.strokeStyle = col; x.lineWidth = w; if (pct) x.setLineDash([7, 6]); x.beginPath(); for (let i = 0; i <= LW; i += 1) { const Y = CY - E * k * Math.sin(PI2 * n * i / LW * TM); i ? x.lineTo(X0 + i, Y) : x.moveTo(X0 + i, Y); } x.stroke(); x.restore(); };
  return bucla(Z.P.c, (dt) => {
    const N = Z.v("N"), B = Z.v("B"), A = Z.v("S"), n = Z.v("n"), E = em(N, B, A, n), E0 = em(...REF_); th += n / 100 * PI2 * dt;
    Z.val("N", String(N)); Z.val("B", fx(B, 2)); Z.val("S", String(A)); Z.val("n", String(n));
    const div = E <= 80 ? 20 : E <= 200 ? 50 : 100, k = LH / 8 / div; x.clearRect(0, 0, Z.W, Z.H);
    cutieR(x, X0, Y0, LW, LH, 12, "#07231d", "#2f6f60"); x.save(); x.beginPath(); x.rect(X0, Y0, LW, LH); x.clip();
    for (let i = 1; i < 8; i++) { linie(x, X0, Y0 + i * LH / 8, X0 + LW, Y0 + i * LH / 8, i === 4 ? "rgba(160,240,215,.6)" : "rgba(120,210,185,.2)", i === 4 ? 1.5 : 1); linie(x, X0 + i * LW / 8, Y0, X0 + i * LW / 8, Y0 + LH, "rgba(120,210,185,.2)", 1); }
    const egal = E === E0 && n === 50; if (!egal) cur(E0, 50, k, "rgba(255,255,255,.55)", 1.8, true); cur(E, n, k, "#5fe39a", 3.4);
    if (E * k < LH / 2 - 4) { linie(x, X0, CY - E * k, X0 + LW, CY - E * k, "#ffb066", 1.4, true); etX(x, `ℰm = ${sci(E, 2)}${UX.V}`, X0 + LW - 8, CY - E * k - 7, "#ffb066", "right"); } x.restore();
    etX(x, `${div}${UX.V}${LX(["/diviziune", "/деление", "/division"])}`, X0 + 8, Y0 + LH - 9, "#a7e8d5", "left", INX(12)); etX(x, `5${LX([" ms/diviziune", " мс/деление", " ms/division"])}`, X0 + LW - 8, Y0 + LH - 9, "#a7e8d5", "right", INX(12));
    Z.panou(["Cadrul (încetinit)", "Рамка (замедленно)", "The coil (slowed down)"], (y, w, h) => { const q = Math.min((w - 20) / 330, (h - 48) / 372), X = (w - 330 * q) / 2; y.save(); y.beginPath(); y.rect(X, 38, 330 * q, 372 * q); y.clip(); cadruGen(y, th, X - 95 * q, 38, q); y.restore(); });
    Z.r.E.textContent = sci(E, 2) + UX.V; Z.r.v.textContent = n + LX([" Hz", " Гц", " Hz"]); Z.r.T.textContent = taie(fx(1000 / n, 1)) + LX([" ms", " мс", " ms"]); Z.r.w.textContent = Math.round(PI2 * n) + LX([" rad/s", " рад/с", " rad/s"]);
    const r = E / E0, rt = taie(fx(r >= 1 ? r : 1 / r, 2)), sus = r >= 1, fr1 = n === 50;
    Z.spune(egal ? ["<b>Curba de pornire:</b> 100 de spire de 50 cm², 0,2 T, 50 rot/s. T.e.m. maximă este de 31,4 V, iar o oscilație durează 20 ms, ca în rețea.", "<b>Начальная кривая:</b> 100 витков по 50 см², 0,2 Тл, 50 об/с. Максимальная ЭДС равна 31,4 В, а одно колебание длится 20 мс, как в сети.", "<b>The starting curve:</b> 100 turns of 50 cm², 0.2 T, 50 rev/s. The maximum emf is 31.4 V and one oscillation lasts 20 ms, as in the mains."]
      : Math.abs(r - 1) < 0.005 ? (fr1 ? ["<b>Ai schimbat reglajele, dar produsul NBSω a rămas același,</b> deci și curba este aceeași.", "<b>Настройки изменились, но произведение NBSω осталось прежним,</b> поэтому и кривая та же.", "<b>You have changed the settings, but the product NBSω is the same,</b> so the curve is the same too."] : ["<b>Aceeași t.e.m. maximă, dar altă frecvență.</b> Turația schimbată a fost compensată de N, B sau S.", "<b>Та же максимальная ЭДС, но другая частота.</b> Изменение частоты вращения скомпенсировано величинами N, B или S.", "<b>The same maximum emf but a different frequency.</b> The change of speed has been compensated by N, B or S."])
      : fr1 ? [`<b>T.e.m. maximă este de ${rt} ori mai ${sus ? "mare" : "mică"}, dar perioada a rămas 20 ms.</b> N, B și S schimbă numai înălțimea curbei.`, `<b>Максимальная ЭДС в ${rt} ${/^\d+$/.test(rt) && +rt > 4 ? "раз" : "раза"} ${sus ? "больше" : "меньше"}, но период остался 20 мс.</b> N, B и S меняют только высоту кривой.`, `<b>The maximum emf is ${rt} times ${sus ? "larger" : "smaller"}, but the period is still 20 ms.</b> N, B and S change only the height of the curve.`]
      : [`<b>Turația schimbă două lucruri deodată: înălțimea curbei și frecvența.</b> Acum t.e.m. maximă este de ${rt} ori mai ${sus ? "mare" : "mică"}, iar frecvența este de ${n} Hz.`, `<b>Частота вращения меняет сразу две вещи: высоту кривой и частоту.</b> Сейчас максимальная ЭДС в ${rt} ${/^\d+$/.test(rt) && +rt > 4 ? "раз" : "раза"} ${sus ? "больше" : "меньше"}, а частота равна ${n} Гц.`, `<b>The rotational speed changes two things at once: the height of the curve and the frequency.</b> Now the maximum emf is ${rt} times ${sus ? "larger" : "smaller"} and the frequency is ${n} Hz.`]);
  });
};

/* ---------- 2.2 Două becuri identice: curent continuu și curent alternativ ---------- */
const BEC = { b0: "img/t22-becuri0.webp", b1: "img/t22-becuri1.webp" }, BP = {"Spiv": [21.42, 78.27], "S0": [22.61, 61.89], "S1": [29.53, 66.72], "Slab": [20.85, 86.16], "Sbec": [27.08, 26.37], "Ssoc": [27.5, 53.92], "Ssus": [26.58, 14.63], "Dpiv": [78.58, 78.27], "D0": [77.39, 61.89], "D1": [85.01, 66.72], "Dlab": [79.15, 86.16], "Dbec": [72.92, 26.37], "Dsoc": [72.5, 53.92], "Dsus": [73.42, 14.63]};
Object.assign(GEN, BEC);
S.douaBecuri = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480;
  const Z = schela(el, { t: ["Simulare: găsește tensiunea continuă cu același efect", "Симуляция: найди постоянное напряжение с тем же действием", "Simulation: find the direct voltage with the same effect"],
    i: ["Trage acul din stânga până când becurile luminează la fel. Poți schimba și tensiunea alternativă, trăgând acul din dreapta.", "Тяни левую стрелку, пока лампы не засветят одинаково. Можно изменить и переменное напряжение, потянув правую стрелку.", "Drag the left needle until the bulbs glow equally. You can also change the alternating voltage by dragging the right needle."],
    alt: ["Două becuri identice, unul legat la o sursă de curent continuu, celălalt la una de curent alternativ; dedesubt, graficele tensiunilor", "Две одинаковые лампы: одна подключена к источнику постоянного тока, другая — переменного; ниже графики напряжений", "Two identical bulbs, one connected to a DC source, the other to an AC source; below, the graphs of the voltages"], H: mic0 ? 390 : 530,
    pasi: [["1. Pune la stânga tensiunea maximă", "1. Подай слева максимальное напряжение", "1. Set the left to the maximum"], ["2. Egalează lumina", "2. Уравняй свет", "2. Match the brightness"], ["3. Schimbă tensiunea alternativă", "3. Измени переменное напряжение", "3. Change the AC voltage"]],
    rd: [["c", ["Tensiunea continuă U", "Постоянное напряжение U", "Direct voltage U"]], ["m", ["Tensiunea alternativă maximă Um", "Максимум переменного Um", "Maximum AC voltage Um"]], ["r", ["Raportul Um / U", "Отношение Um / U", "Ratio Um / U"]]],
    ctl: rng("U", LX(["Tensiunea continuă, V", "Постоянное напряжение, В", "Direct voltage, V"]), 0, 20, 0.1, 5) + rng("M", LX(["Amplitudinea tensiunii alternative, V", "Амплитуда переменного напряжения, В", "Amplitude of the AC voltage, V"]), 6, 28, 0.1, 17) });
  const { x, W, H, C } = Z, HI = W * 9 / 16; Z.P.c.style.maxHeight = "none"; let tinta = null, mod = null, th = 0; const PX = (k) => [BP[k][0] / 100 * W, BP[k][1] / 100 * HI], R2 = Math.SQRT2;
  const cad = (l) => { const p = PX(l + "piv"), a = PX(l + "0").map((v, i) => v - p[i]), b = PX(l + "1").map((v, i) => (v - p[i] - Math.cos(0.8) * a[i]) / Math.sin(0.8)), d = a[0] * b[1] - a[1] * b[0]; return { p, la: (t, r) => [p[0] + r * (Math.cos(t) * a[0] + Math.sin(t) * b[0]), p[1] + r * (Math.cos(t) * a[1] + Math.sin(t) * b[1])], ungh: (X, Y) => { const u = X - p[0], v = Y - p[1]; return Math.atan2((a[0] * v - a[1] * u) / d, (u * b[1] - v * b[0]) / d); } }; }, K1 = cad("S"), K2 = cad("D");
  const tV = (t) => Math.max(0, Math.min(20, (t + 0.85) / 1.7 * 20)), Vt = (u) => -0.85 + u / 20 * 1.7;
  Z.ctl.addEventListener("input", (e) => { if (e.target.dataset.k === "U") tinta = null; });
  Z.pas((p) => { if (p === 0) { tinta = Math.min(20, Z.v("M")); if (Z.v("M") > 20) { Z.pune("M", 17); tinta = 17; } } if (p === 1) tinta = Z.v("M") / R2; if (p === 2) { Z.pune("M", Math.abs(Z.v("M") - 24) < 1 ? 11.3 : 24); tinta = null; } });
  tragere(Z.P, { start: (a, b) => { if (b > HI || b < 0.52 * HI) return false; mod = a < W / 2 ? "U" : "M"; tinta = null; return true; }, muta: (a, b) => { const v = tV((mod === "U" ? K1 : K2).ungh(a, b)); if (mod === "U") Z.pune("U", v.toFixed(1)); else Z.pune("M", Math.max(6, Math.min(28, v * R2)).toFixed(1)); }, lasa: () => {} });
  /* imaginea cu becul aprins, tăiată pe jumătăți cu margine moale */
  const jum = [0, 1].map(() => null); const masca = (k) => { const im = genPoza("b1"); if (jum[k] || !im.complete || !im.naturalWidth) return jum[k]; const c = document.createElement("canvas"); c.width = 1280; c.height = 720; const y = c.getContext("2d"); y.drawImage(im, 0, 0, 1280, 720); y.globalCompositeOperation = "destination-in"; const g = y.createLinearGradient(520, 0, 760, 0); g.addColorStop(0, k ? "rgba(0,0,0,0)" : "#000"); g.addColorStop(1, k ? "#000" : "rgba(0,0,0,0)"); y.fillStyle = g; y.fillRect(0, 0, 1280, 720); return (jum[k] = c); };
  return bucla(Z.P.c, (dt) => {
    if (tinta !== null) { const u = Z.v("U"), d = tinta - u, p = Math.max(0.1, Math.min(Math.abs(d), 6 * dt)); if (Math.abs(d) <= 0.1) { Z.pune("U", tinta.toFixed(1)); tinta = null; } else Z.pune("U", (Math.round((u + Math.sign(d) * p) * 10) / 10).toFixed(1)); }
    const U = Z.v("U"), M = Z.v("M"), E = M / R2; th += dt; Z.val("U", fx(U, 1)); Z.val("M", fx(M, 1));
    x.clearRect(0, 0, W, H); const im = genPoza("b0"); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI);
    [[U, "Sbec", 0], [E, "Dbec", 1]].forEach(([u, k, j]) => { const a = Math.pow(u / 17, 2), c = masca(j), q = PX(k); if (u < 0.6) return; if (c) { x.save(); x.globalAlpha = Math.min(1, Math.pow(a, 0.8)); x.drawImage(c, 0, 0, W, HI); x.restore(); } x.save(); x.globalCompositeOperation = "lighter"; const r = W * (0.07 + 0.16 * Math.min(1.4, a)), g = x.createRadialGradient(q[0], q[1], 1, q[0], q[1], r), o = Math.min(0.85, 0.75 * a); g.addColorStop(0, `rgba(255,214,140,${o})`); g.addColorStop(0.35, `rgba(255,170,70,${o * 0.35})`); g.addColorStop(1, "rgba(255,150,50,0)"); x.fillStyle = g; x.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); x.restore(); });
    [[K1, U], [K2, E]].forEach(([K, u]) => { for (const n of [0, 5, 10, 15, 20]) { const q = K.la(Vt(n), 0.84); text(x, String(n), q[0], q[1] + 4, "#222", "center", INX(mic0 ? 8 : 12)); } const v = K.la(Vt(u), 1.02); x.lineCap = "round"; linie(x, ...K.p, ...v, "#dc2626", mic0 ? 2 : 3.2); disc(x, ...K.p, mic0 ? 3.5 : 6, "#1f2937"); x.lineCap = "butt"; });
    const f = INX(mic0 ? 13 : 20, 800); etX(x, LX(["= continuă", "= постоянное", "= direct"]), PX("Slab")[0], PX("Slab")[1] + 6, "#7ee0f5", "center", INX(mic0 ? 10 : 15, 800)); etX(x, LX(["~ alternativă", "~ переменное", "~ alternating"]), PX("Dlab")[0], PX("Dlab")[1] + 6, "#ffb066", "center", INX(mic0 ? 10 : 15, 800));
    const hg = H - HI, GX = mic0 ? 46 : 70, GW = W - GX - 14, y0 = HI + hg / 2, k = hg * 0.44 / 28; x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, hg); linie(x, GX, y0, GX + GW, y0, C.muted, 1.2); linie(x, GX, HI + 8, GX, H - 8, C.muted, 1.2); etX(x, "u", GX - 18, HI + 24, C.ink, "center", ITX);
    x.strokeStyle = "#ffb066"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= GW; i++) { const Y = y0 - k * M * Math.sin(i / GW * 3 * PI2); i ? x.lineTo(GX + i, Y) : x.moveTo(GX, Y); } x.stroke(); linie(x, GX, y0 - k * U, GX + GW, y0 - k * U, "#7ee0f5", 3);
    const eg = Math.abs(U - E) < 0.16, r = U > 0 ? M / U : 0; Z.r.c.textContent = fx(U, 1) + UX.V; Z.r.m.textContent = fx(M, 1) + UX.V; Z.r.r.textContent = U >= 1 ? fx(r, 2) : "—";
    if (eg) { x.save(); x.font = f; etX(x, LX(["aceeași lumină", "одинаковый свет", "equal brightness"]), W / 2, 30 * W / 640 + 4, "#5fe39a", "center", f); x.restore(); }
    Z.spune(eg ? [`<b>Becurile luminează la fel: ${fx(U, 1)} V tensiune continuă are același efect ca tensiunea alternativă cu maximul de ${fx(M, 1)} V.</b> Raportul este de circa 1,41, adică √2. Schimbă tensiunea alternativă și verifică: raportul rămâne același.`, `<b>Лампы светят одинаково: постоянное напряжение ${fx(U, 1)} В действует так же, как переменное с максимумом ${fx(M, 1)} В.</b> Отношение около 1,41, то есть √2. Измени переменное напряжение и проверь: отношение то же.`, `<b>The bulbs glow equally: a direct voltage of ${fx(U, 1)} V has the same effect as an alternating voltage with a maximum of ${fx(M, 1)} V.</b> The ratio is about 1.41, i.e. √2. Change the alternating voltage and check: the ratio stays the same.`]
      : U > E ? (Math.abs(U - M) < 0.3 ? ["<b>În stânga ai pus chiar valoarea maximă, iar becul luminează mai puternic.</b> Tensiunea alternativă atinge maximul doar câte o clipă, în rest este mai mică. Micșoreaz-o pe cea continuă.", "<b>Слева подано именно максимальное значение, и лампа светит ярче.</b> Переменное напряжение достигает максимума лишь на мгновение, в остальное время оно меньше. Уменьши постоянное.", "<b>On the left you have set exactly the maximum value, and the bulb glows more brightly.</b> The alternating voltage reaches its maximum only for an instant; the rest of the time it is smaller. Reduce the direct voltage."] : ["<b>Becul din stânga luminează mai puternic.</b> Micșorează tensiunea continuă.", "<b>Левая лампа светит ярче.</b> Уменьши постоянное напряжение.", "<b>The left bulb glows more brightly.</b> Reduce the direct voltage."])
      : ["<b>Becul din stânga luminează mai slab.</b> Mărește tensiunea continuă.", "<b>Левая лампа светит слабее.</b> Увеличь постоянное напряжение.", "<b>The left bulb glows less brightly.</b> Increase the direct voltage."]);
  });
};

/* ---------- 2.2 Vârfurile umplu golurile: de ce media lui sin² este 1/2 ---------- */
S.varfuriGoluri = (el) => {
  const Z = schela(el, { t: ["Simulare: vârfurile umplu golurile", "Симуляция: вершины заполняют впадины", "Simulation: the peaks fill the gaps"],
    i: ["Trage linia orizontală până când aria vârfurilor de deasupra ei este egală cu aria golurilor de sub ea.", "Тяни горизонтальную линию, пока площадь вершин над ней не станет равна площади впадин под ней.", "Drag the horizontal line until the area of the peaks above it equals the area of the gaps below it."],
    alt: ["Graficul curentului alternativ și al pătratului lui, cu nivelul mediu", "График переменного тока и его квадрата со средним уровнем", "The graph of an alternating current and of its square, with the mean level"], H: 340,
    pasi: [["1. Curentul i", "1. Ток i", "1. The current i"], ["2. Pătratul lui, i²", "2. Его квадрат, i²", "2. Its square, i²"], ["3. Mută vârfurile în goluri", "3. Перенеси вершины во впадины", "3. Move the peaks into the gaps"], ["4. Curentul efectiv", "4. Действующий ток", "4. The effective current"]],
    rd: [["m", ["Valoarea maximă Im", "Максимальное значение Im", "Maximum value Im"]], ["n", ["Nivelul liniei", "Уровень линии", "Level of the line"]], ["s", ["Aria vârfurilor / aria golurilor", "Площадь вершин / впадин", "Area of peaks / area of gaps"]]],
    ctl: rng("I", LX(["Amplitudinea Im, A", "Амплитуда Im, А", "Amplitude Im, A"]), 1, 10, 0.1, 5) + rng("L", LX(["Nivelul liniei, % din Im²", "Уровень линии, % от Im²", "Level of the line, % of Im²"]), 0, 100, 1, 25) });
  const { x, W, C } = Z, X0 = Z.mic ? 62 : 74, LW = W - X0 - 20, YB = 292, HT = 224, YC = YB - HT / 2; let mod = 0, ro = 0;
  const XF = (f) => X0 + LW * f, s2 = (f) => Math.sin(f * 2 * PI2) ** 2, yL = () => YB - HT * Z.v("L") / 100;
  Z.pas((p) => { mod = p; ro = 0; if (p >= 2) Z.pune("L", 50); if (p === 1 && Z.v("L") === 50) Z.pune("L", 25); });
  tragere(Z.P, { start: (a, b) => { if (mod === 0 || a < X0 - 40 || b < 40) return false; if (mod >= 2) { mod = 1; } return true; }, muta: (a, b) => Z.pune("L", Math.round(Math.max(0, Math.min(1, (YB - b) / HT)) * 100)), lasa: () => {} });
  Z.ctl.addEventListener("input", (e) => { if (e.target.dataset.k === "L") mod = 1; });
  const curba = (fn, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); for (let i = 0; i <= LW; i++) { const Y = fn(i / LW); i ? x.lineTo(X0 + i, Y) : x.moveTo(X0, Y); } x.stroke(); };
  return bucla(Z.P.c, (dt) => {
    const I = Z.v("I"), l = Z.v("L") / 100, u2 = LX([" A²", " А²", " A²"]); Z.val("I", fx(I, 1)); Z.val("L", Math.round(l * 100) + "%"); if (mod === 2) ro = Math.min(1, ro + dt / 2.4); const e = ro < 0.5 ? 2 * ro * ro : 1 - (2 - 2 * ro) ** 2 / 2;
    x.clearRect(0, 0, W, Z.H); linie(x, X0, 44, X0, YB + 14, C.muted, 1.4);
    let sus = 0, jos = 0; for (let i = 0; i < 2000; i++) { const v = s2(i / 2000) - l; v > 0 ? (sus += v) : (jos -= v); }
    if (mod === 0 || mod === 3) {
      linie(x, X0, YC, X0 + LW, YC, C.muted, 1.4); etX(x, "i", X0 - 26, 58, "#ffb066", "center", ITX); etX(x, fx(I, 1) + UX.A, X0 - 8, YC - HT / 2 + 5, "#ffb066", "right", INX(12)); etX(x, "−" + fx(I, 1) + UX.A, X0 - 8, YC + HT / 2 + 5, "#ffb066", "right", INX(12)); curba((f) => YC - HT / 2 * Math.sin(f * 2 * PI2), "#ffb066", 3.4);
      if (mod === 3) { const y = YC - HT / 2 / Math.SQRT2; x.fillStyle = "rgba(126,224,245,.16)"; x.fillRect(X0, y, LW, YC - y); linie(x, X0, y, X0 + LW, y, "#7ee0f5", 3); etX(x, `I = Im / √2 = ${sci(I / Math.SQRT2, 2)}${UX.A}`, X0 + LW * 0.5, 32, "#7ee0f5", "center", INX(Z.mic ? 14 : 17, 800)); }
    } else {
      linie(x, X0, YB, X0 + LW, YB, C.muted, 1.4); etX(x, "i²", X0 - 26, 58, "#ffb066", "center", ITX); etX(x, sci(I * I, 2) + u2, X0 - 8, YB - HT + 5, "#ffb066", "right", INX(12)); const YL = yL();
      if (mod === 1) { for (const [c, t] of [["rgba(255,138,126,.6)", 1], ["rgba(126,224,245,.3)", -1]]) { x.fillStyle = c; x.beginPath(); for (let i = 0; i <= LW; i++) { const v = s2(i / LW), Y = YB - HT * v; if ((v - l) * t > 0) x.rect(X0 + i, Math.min(Y, YL), 1.2, Math.abs(Y - YL)); } x.fill(); } }
      else { /* fiecare jumătate de vârf se rotește cu 180° în jurul punctului în care curba taie nivelul de 1/2 */
        x.fillStyle = "rgba(126,224,245,.16)"; x.fillRect(X0, YL, LW, YB - YL); const q = 1 / 16;
        for (let n = 0; n < 4; n++) { const c = n / 4 + 1 / 8; for (const d of [-1, 1]) { const px = XF(c + d * q); x.save(); x.translate(px, YL); x.rotate(d * Math.PI * e); x.fillStyle = "rgba(255,138,126,.72)"; x.beginPath(); x.moveTo(0, 0); for (let i = 0; i <= 24; i++) { const f = c + d * q * (1 - i / 24); x.lineTo(XF(f) - px, YB - HT * s2(f) - YL); } x.lineTo(XF(c) - px, 0); x.closePath(); x.fill(); x.restore(); } } }
      curba((f) => YB - HT * s2(f), mod === 2 ? "rgba(255,176,102,.6)" : "#ffb066", mod === 2 ? 2 : 3.4); linie(x, X0 - 4, YL, X0 + LW, YL, "#7ee0f5", 3); disc(x, X0 + LW, YL, 9, "#fff"); disc(x, X0 + LW, YL, 5.5, "#0e7490"); etX(x, sci(I * I * l, 2) + u2, X0 - 8, YL + 5, "#7ee0f5", "right", INX(12));
      if (Math.abs(l - 0.5) < 0.005 && (mod === 1 || ro === 1)) etX(x, LX(["Im² / 2", "Im² / 2", "Im² / 2"]), X0 + LW / 2, 32, "#5fe39a", "center", INX(17, 800));
    }
    const eg = Math.abs(sus / Math.max(1e-9, jos) - 1) < 0.03; Z.r.m.textContent = fx(I, 1) + UX.A; Z.r.n.textContent = mod === 0 ? "—" : mod === 3 ? "Im² / 2" : sci(I * I * l, 2) + u2; Z.r.s.textContent = mod === 0 ? "—" : jos < 1e-6 ? "—" : sus / jos > 99 ? "> 99" : fx(sus / jos, 2);
    Z.spune(mod === 0 ? ["<b>Curentul este când pozitiv, când negativ.</b> Media lui într-o perioadă este zero și nu ne spune nimic despre căldură. Treci la pătratul lui.", "<b>Ток то положителен, то отрицателен.</b> Его среднее за период равно нулю и ничего не говорит о теплоте. Перейди к его квадрату.", "<b>The current is now positive, now negative.</b> Its average over a period is zero and tells us nothing about the heat. Go to its square."]
      : mod === 3 ? [`<b>Un curent continuu de ${sci(I / Math.SQRT2, 2)} A încălzește la fel ca acest curent alternativ.</b> Din I² = Im²/2 rezultă I = Im/√2. Linia albastră este la 71% din înălțimea vârfului, nu la jumătate.`, `<b>Постоянный ток ${sci(I / Math.SQRT2, 2)} А нагревает так же, как этот переменный.</b> Из I² = Im²/2 следует I = Im/√2. Голубая линия находится на 71% высоты вершины, а не на половине.`, `<b>A direct current of ${sci(I / Math.SQRT2, 2)} A heats just as much as this alternating current.</b> From I² = Im²/2 we get I = Im/√2. The blue line is at 71% of the height of the peak, not at half of it.`]
      : mod === 2 ? (ro < 1 ? ["<b>Vârfurile se rotesc și intră în goluri…</b>", "<b>Вершины поворачиваются и входят во впадины…</b>", "<b>The peaks turn over and slide into the gaps…</b>"] : ["<b>Vârfurile au umplut golurile exact, fără rest.</b> Deci media lui i² este jumătate din valoarea maximă: Im²/2.", "<b>Вершины заполнили впадины точно, без остатка.</b> Значит, среднее значение i² равно половине максимального: Im²/2.", "<b>The peaks have filled the gaps exactly, with nothing left over.</b> So the average of i² is half of its maximum value: Im²/2."])
      : eg ? ["<b>Ariile sunt egale: linia este la jumătate din înălțime.</b> Acesta este nivelul mediu al lui i². Apasă pasul 3 ca să vezi de ce.", "<b>Площади равны: линия на половине высоты.</b> Это средний уровень i². Нажми шаг 3, чтобы увидеть почему.", "<b>The areas are equal: the line is at half the height.</b> This is the mean level of i². Press step 3 to see why."]
      : sus > jos ? ["<b>Linia este prea jos:</b> vârfurile roșii au aria mai mare decât golurile albastre. Ridic-o.", "<b>Линия слишком низко:</b> площадь красных вершин больше площади голубых впадин. Подними её.", "<b>The line is too low:</b> the red peaks have a larger area than the blue gaps. Raise it."]
      : ["<b>Linia este prea sus:</b> golurile albastre au aria mai mare decât vârfurile roșii. Coboar-o.", "<b>Линия слишком высоко:</b> площадь голубых впадин больше площади красных вершин. Опусти её.", "<b>The line is too high:</b> the blue gaps have a larger area than the red peaks. Lower it."]);
  });
};

/* ---------- 2.3 Becul în serie cu un rezistor, o bobină sau un condensator ---------- */
["img/t23-e0.webp", "img/t23-e1.webp", "img/t23-e2.webp", "img/t23-e3.webp", "img/t23-e4.webp", "img/t23-e5.webp"].forEach((s, k) => { GEN["e" + k] = s; });
const MRLC = {"piv": [20.6, 65.98], "v0": [21.66, 51.48], "v1": [27.73, 55.8], "lab": [20.1, 72.88], "bec": [46.93, 19.43], "el": [76.39, 54.29], "elsus": [76.58, 27.27], "eljos": [75.93, 71.1], "becs": [46.99, 44.24]}, defaz = (r, t) => Math.atan2(t, r);
S.elementCA = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480;
  const Z = schela(el, { t: ["Simulare: becul și elementul din circuit", "Симуляция: лампа и элемент цепи", "Simulation: the bulb and the circuit element"],
    i: ["Alege elementul (sau atinge-l în imagine), apoi trage graficul spre stânga sau spre dreapta ca să schimbi frecvența. Tensiunea sursei rămâne mereu 12 V.", "Выбери элемент (или коснись его на картинке), затем тяни график влево или вправо, чтобы изменить частоту. Напряжение источника всегда 12 В.", "Choose the element (or tap it in the picture), then drag the graph left or right to change the frequency. The source voltage is always 12 V."],
    alt: ["Un bec legat în serie cu un rezistor, o bobină sau un condensator la o sursă cu ampermetru; dedesubt, graficele tensiunii și curentului", "Лампа, соединённая последовательно с резистором, катушкой или конденсатором; ниже графики напряжения и тока", "A bulb in series with a resistor, a coil or a capacitor and a source with an ammeter; below, the graphs of voltage and current"], H: mic0 ? 380 : 530,
    pasi: [["Rezistor", "Резистор", "Resistor"], ["Bobină", "Катушка", "Coil"], ["Condensator", "Конденсатор", "Capacitor"], ["Dublează frecvența", "Удвой частоту", "Double the frequency"], ["Curent continuu", "Постоянный ток", "Direct current"]],
    rd: [["x", ["Rezistența elementului", "Сопротивление элемента", "Resistance of the element"]], ["i", ["Curentul efectiv I", "Действующий ток I", "Effective current I"]], ["f", ["Defazajul φ", "Сдвиг фаз φ", "Phase difference φ"]]],
    ctl: rng("n", LX(["Frecvența, Hz", "Частота, Гц", "Frequency, Hz"]), 0, 200, 1, 50) + rng("v", LX(["Mărimea elementului", "Величина элемента", "Size of the element"]), 0, 100, 1, 40) });
  const { x, W, H, C } = Z, HI = W * 9 / 16, RB = 12, UE = 12; Z.P.c.style.maxHeight = "none"; let e = 1, tr = null, iS = 0; const PX = (k) => [MRLC[k][0] / 100 * W, MRLC[k][1] / 100 * HI];
  Z.pas((p) => { if (p < 3) { e = p; if (!Z.v("n")) Z.pune("n", 50); } if (p === 3) { const n = Z.v("n"); Z.pune("n", n === 0 ? 50 : n > 100 ? 25 : n * 2); } if (p === 4) Z.pune("n", 0); });
  tragere(Z.P, { start: (a, b) => { if (b < HI) { if (a < 0.58 * W || b < 0.2 * HI) return false; tr = "el"; return true; } tr = [Math.max(24, a - 60), Math.max(8, Z.v("n"))]; return true; }, muta: (a) => { if (tr === "el") return; const X = Math.max(6, a - 60); if (Math.abs(X - tr[0]) > 3) Z.pune("n", Math.round(Math.max(0, Math.min(200, tr[1] * tr[0] / X)))); }, lasa: () => { if (tr === "el") e = (e + 1) % 3; tr = null; } });
  const K = (() => { const p = PX("piv"), a = PX("v0").map((v, i) => v - p[i]), b = PX("v1").map((v, i) => (v - p[i] - Math.cos(0.8) * a[i]) / Math.sin(0.8)); return { p, la: (t, r) => [p[0] + r * (Math.cos(t) * a[0] + Math.sin(t) * b[0]), p[1] + r * (Math.cos(t) * a[1] + Math.sin(t) * b[1])] }; })();
  return bucla(Z.P.c, (dt) => {
    const n = Z.v("n"), v = Z.v("v") / 100, w = PI2 * n, R = 50 * v, Lb = 0.01 + 0.19 * v, Cd = 20e-6 * Math.pow(50, v); let r = RB, X = 0, inf = false;
    if (e === 0) r += R; if (e === 1) X = w * Lb; if (e === 2) { if (n === 0) inf = true; else X = -1 / (w * Cd); }
    const I = inf ? 0 : UE / Math.hypot(r, X), fi = inf ? 0 : defaz(r, X); iS += (I - iS) * (1 - Math.exp(-dt * 9));
    Z.val("n", String(n)); Z.val("v", e === 0 ? sci(R, 2) + LX([" Ω", " Ом", " Ω"]) : e === 1 ? sci(Lb * 1000, 2) + LX([" mH", " мГн", " mH"]) : sci(Cd * 1e6, 2) + LX([" μF", " мкФ", " μF"]));
    x.clearRect(0, 0, W, H); const im = genPoza("e" + 2 * e), a2 = genPoza("e" + (2 * e + 1)), al = iS * iS; if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI); if (a2.complete && a2.naturalWidth && al > 0.004) { x.save(); x.globalAlpha = Math.min(1, Math.pow(al, 0.5)); x.drawImage(a2, 0, 0, W, HI); x.restore(); }
    if (al > 0.01) { const q = PX("bec"), rr = W * (0.06 + 0.15 * al), g = x.createRadialGradient(q[0], q[1], 1, q[0], q[1], rr), o = 0.8 * Math.pow(al, 0.75); g.addColorStop(0, `rgba(255,214,140,${o})`); g.addColorStop(0.35, `rgba(255,170,70,${o * 0.35})`); g.addColorStop(1, "rgba(255,150,50,0)"); x.save(); x.globalCompositeOperation = "lighter"; x.fillStyle = g; x.fillRect(q[0] - rr, q[1] - rr, 2 * rr, 2 * rr); x.restore(); }
    for (const m of [0, 0.5, 1]) { const q = K.la(-0.85 + m * 1.7, 0.82); text(x, m === 0.5 ? fx(0.5, 1) : String(m), q[0], q[1] + 4, "#222", "center", INX(mic0 ? 8 : 12)); }
    x.lineCap = "round"; linie(x, ...K.p, ...K.la(-0.85 + iS * 1.7, 1.02), "#dc2626", mic0 ? 2 : 3.2); disc(x, ...K.p, mic0 ? 3.5 : 6, "#1f2937"); x.lineCap = "butt"; etX(x, n === 0 ? LX(["= 12 V   A", "= 12 В   A", "= 12 V   A"]) : LX(["~ 12 V   A", "~ 12 В   A", "~ 12 V   A"]), PX("lab")[0], PX("lab")[1] + 6, "#ffb066", "center", INX(mic0 ? 10 : 15, 800));
    const q = PX("elsus"); etX(x, ["R", "L", "C"][e] + " = " + Z.ctl.querySelector('[data-v="v"]').textContent, q[0], q[1] - 6, "#fff", "center", INX(mic0 ? 11 : 16, 800));
    const hg = H - HI, GX = 60, GW = W - GX - 14, y0 = HI + hg / 2, k = hg * 0.4; x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, hg); linie(x, GX, y0, GX + GW, y0, C.muted, 1.2); linie(x, GX, HI + 8, GX, H - 8, C.muted, 1.2); etX(x, "u", 24, HI + 26, "#7ee0f5", "center", ITX); etX(x, "i", 42, HI + 26, "#ffb066", "center", ITX); etX(x, LX(["40 ms", "40 мс", "40 ms"]), GX + GW, H - 8, C.muted, "right", INX(11));
    [["#7ee0f5", 1, 0], ["#ffb066", iS, fi]].forEach(([c, A, f]) => { x.strokeStyle = c; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= GW; i++) { const Y = y0 - k * A * (n === 0 ? 0.71 : Math.sin(w * 0.04 * i / GW - f)); i ? x.lineTo(GX + i, Y) : x.moveTo(GX, Y); } x.stroke(); });
    const om = LX([" Ω", " Ом", " Ω"]); Z.r.x.textContent = inf ? "∞" : ["R = ", "XL = ", "XC = "][e] + sci(e === 0 ? R : Math.abs(X), 2) + om; Z.r.i.textContent = fx(I, 2) + UX.A; Z.r.f.textContent = (e === 0 || n === 0 ? "0°" : (Math.round(fi * 180 / Math.PI) + "°").replace("-", "−"));
    Z.spune(e === 0 ? ["<b>Rezistorul nu ține seama de frecvență.</b> Schimbă frecvența sau treci la curent continuu: lumina rămâne aceeași. Tensiunea și curentul trec prin zero împreună.", "<b>Резистору безразлична частота.</b> Измени частоту или перейди к постоянному току: свет не изменится. Напряжение и ток проходят через нуль вместе.", "<b>The resistor does not care about the frequency.</b> Change the frequency or go to direct current: the light stays the same. Voltage and current pass through zero together."]
      : e === 1 ? (n === 0 ? ["<b>În curent continuu bobina este un simplu fir: becul luminează la maxim.</b> Curentul nu variază, deci nu apare autoinducție și XL = 0.", "<b>На постоянном токе катушка — просто провод: лампа светит ярче всего.</b> Ток не меняется, самоиндукции нет, XL = 0.", "<b>In direct current the coil is just a wire: the bulb is at its brightest.</b> The current does not change, so there is no self-induction and XL = 0."] : ["<b>Cu cât frecvența este mai mare, cu atât bobina se opune mai mult și becul luminează mai slab.</b> Pe grafic curentul (portocaliu) rămâne în urma tensiunii (albastru).", "<b>Чем больше частота, тем сильнее катушка препятствует току и тем слабее светит лампа.</b> На графике ток (оранжевый) отстаёт от напряжения (голубое).", "<b>The higher the frequency, the more the coil opposes the current and the dimmer the bulb.</b> On the graph the current (orange) lags behind the voltage (blue)."])
      : (n === 0 ? ["<b>În curent continuu becul este stins: condensatorul întrerupe circuitul.</b> El s-a încărcat o dată, apoi curentul a încetat.", "<b>На постоянном токе лампа не горит: конденсатор разрывает цепь.</b> Он один раз зарядился, и ток прекратился.", "<b>In direct current the bulb is off: the capacitor breaks the circuit.</b> It has charged once and then the current stopped."] : ["<b>Cu cât frecvența este mai mare, cu atât condensatorul se încarcă și se descarcă mai des și becul luminează mai puternic.</b> Curentul (portocaliu) este înaintea tensiunii (albastru).", "<b>Чем больше частота, тем чаще конденсатор заряжается и разряжается и тем ярче светит лампа.</b> Ток (оранжевый) опережает напряжение (голубое).", "<b>The higher the frequency, the more often the capacitor charges and discharges and the brighter the bulb.</b> The current (orange) is ahead of the voltage (blue)."]));
  });
};

/* ---------- 2.3 Diagrama fazorială a circuitului RLC serie ---------- */
S.fazoriRLC = (el) => {
  const Z = schela(el, { t: ["Simulare: diagrama fazorială a circuitului RLC", "Симуляция: векторная диаграмма RLC-цепи", "Simulation: the phasor diagram of an RLC circuit"],
    i: ["Trage vârfurile fazorilor: cel portocaliu schimbă R, cel violet schimbă XL, cel verde schimbă XC. Amplitudinea curentului este mereu 1 A.", "Тяни концы векторов: оранжевый меняет R, фиолетовый — XL, зелёный — XC. Амплитуда тока всегда 1 А.", "Drag the tips of the phasors: the orange one changes R, the violet one XL, the green one XC. The amplitude of the current is always 1 A."],
    alt: ["Diagrama fazorială a tensiunilor și graficele tensiunii și curentului", "Векторная диаграмма напряжений и графики напряжения и тока", "The phasor diagram of the voltages and the graphs of voltage and current"], H: 360, panou: 220,
    pasi: [["1. Inductiv", "1. Индуктивная", "1. Inductive"], ["2. Capacitiv", "2. Ёмкостная", "2. Capacitive"], ["3. XL = XC", "3. XL = XC", "3. XL = XC"], ["4. Rotește fazorii", "4. Вращай векторы", "4. Rotate the phasors"]],
    rd: [["u", ["Tensiunea sursei Um", "Напряжение источника Um", "Source voltage Um"]], ["z", ["Impedanța Z", "Импеданс Z", "Impedance Z"]], ["f", ["Defazajul φ", "Сдвиг фаз φ", "Phase difference φ"]]],
    ctl: rng("R", LX(["R, Ω", "R, Ом", "R, Ω"]), 5, 100, 1, 60) + rng("L", LX(["XL, Ω", "XL, Ом", "XL, Ω"]), 0, 100, 1, 90) + rng("C", LX(["XC, Ω", "XC, Ом", "XC, Ω"]), 0, 100, 1, 30) });
  const { x, H, C } = Z, W0 = Z.mic ? 390 : 380, O = [Z.mic ? 120 : 130, 180], M = 1.42, cR = "#ffb066", cL = "#b79bff", cC = "#5fe39a", cU = "#7ee0f5"; let rot = false, th = 0, tr = null;
  Z.pas((p) => { if (p < 3) { rot = false; th = 0; const a = [[60, 90, 30], [60, 25, 85], [60, 70, 70]][p]; Z.pune("R", a[0]); Z.pune("L", a[1]); Z.pune("C", a[2]); } else rot = !rot; });
  tragere(Z.P, { start: (a, b) => { const R = Z.v("R"), Lx = Z.v("L"), Cx = Z.v("C"), D = [["R", O[0] + R * M, O[1]], ["L", O[0], O[1] - Lx * M], ["C", O[0], O[1] + Cx * M]].map(([k, X, Y]) => [Math.hypot(a - X, b - Y), k]).sort((p, q) => p[0] - q[0])[0]; if (rot || th) { rot = false; th = 0; } if (D[0] > 34) return false; tr = D[1]; return true; }, muta: (a, b) => { const v = tr === "R" ? (a - O[0]) / M : tr === "L" ? (O[1] - b) / M : (b - O[1]) / M; Z.pune(tr, Math.round(Math.max(tr === "R" ? 5 : 0, Math.min(100, v)))); }, lasa: () => { tr = null; } });
  const rt = (a, b) => [O[0] + (a * Math.cos(th) - b * Math.sin(th)) * M, O[1] - (a * Math.sin(th) + b * Math.cos(th)) * M];
  return bucla(Z.P.c, (dt) => {
    const R = Z.v("R"), Lx = Z.v("L"), Cx = Z.v("C"), d = Lx - Cx, U = Math.hypot(R, d), fi = Math.atan2(d, R), om = LX([" Ω", " Ом", " Ω"]); Z.val("R", String(R)); Z.val("L", String(Lx)); Z.val("C", String(Cx)); if (rot) th = (th + dt * 0.9) % PI2;
    x.clearRect(0, 0, Z.W, Z.H); const ax = rt(150, 0), an = rt(-20, 0); linie(x, ...an, ...ax, C.muted, 1.4, true); sageata(x, ...O, ...rt(128, 0).map((v, i) => v + (i ? 0 : 0)), "rgba(255,255,255,.35)", 2); etX(x, LX(["curentul", "ток", "current"]), ...rt(150, 6), "#fff", "center", INX(12));
    linie(x, ...rt(R, 0), ...rt(R, d), C.muted, 1.4, true); linie(x, ...rt(0, d), ...rt(R, d), C.muted, 1.4, true);
    sageata(x, ...O, ...rt(R, 0), cR, 5); if (Lx > 1) sageata(x, ...O, ...rt(0, Lx), cL, 5); if (Cx > 1) sageata(x, ...O, ...rt(0, -Cx), cC, 5); sageata(x, ...O, ...rt(R, d), cU, 6);
    const e = (s, p, c, a = "center") => etX(x, s, p[0], p[1] + 5, c, a, INX(14, 800)); e("UR", rt(R / 2, d >= 0 ? -11 : 11), cR); e("UL", rt(-15, Math.max(Lx - 6, 8)), cL); e("UC", rt(-15, -Math.max(Cx - 6, 8)), cC); e("Um", rt(R + 15 * Math.cos(fi) + 4, d + 15 * Math.sin(fi)), cU);
    if (Math.abs(fi) > 0.06) { x.strokeStyle = "#fff"; x.lineWidth = 2; x.beginPath(); x.arc(O[0], O[1], 40, -th - Math.max(0, fi), -th - Math.min(0, fi)); x.stroke(); e("φ", rt(38 * Math.cos(fi / 2), 38 * Math.sin(fi / 2)), "#fff"); }
    if (!rot && !th) for (const [p, c] of [[rt(R, 0), cR], [rt(0, Lx), cL], [rt(0, -Cx), cC]]) { disc(x, p[0], p[1], 8, "#fff"); disc(x, p[0], p[1], 5, c); }
    Z.panou(["u și i în timp", "u и i во времени", "u and i over time"], (y, w, h) => { const X0 = 14, L0 = w - 28, Y0 = h / 2 + 10, k = Math.min(0.62, (h / 2 - 34) / 145), c = (A, f, col, g) => { y.strokeStyle = col; y.lineWidth = g; y.beginPath(); for (let i = 0; i <= L0; i++) { const Y = Y0 - A * k * Math.sin(i / L0 * 1.5 * PI2 + f); i ? y.lineTo(X0 + i, Y) : y.moveTo(X0, Y); } y.stroke(); }; linie(y, X0, Y0, X0 + L0, Y0, C.muted, 1.2); c(Lx, Math.PI / 2, "rgba(183,155,255,.45)", 1.6); c(Cx, -Math.PI / 2, "rgba(95,227,154,.45)", 1.6); c(R, 0, "rgba(255,176,102,.5)", 1.6); c(42, 0, "#fff", 2.6); c(U, fi, cU, 3.6); if (rot || th) { const X = X0 + th / PI2 / 1.5 * L0; linie(y, X, 36, X, h - 12, "rgba(255,255,255,.5)", 1.4, true); disc(y, X, Y0 - U * k * Math.sin(th + fi), 5, cU); disc(y, X, Y0 - 42 * k * Math.sin(th), 5, "#fff"); } text(y, "u", X0 + 6, 44, cU, "left", ITX); text(y, "i", X0 + 24, 44, "#fff", "left", ITX); });
    const g = Math.round(fi * 180 / Math.PI); Z.r.u.textContent = sci(U, 2) + UX.V; Z.r.z.textContent = sci(U, 2) + om; Z.r.f.textContent = (g > 0 ? "+" : "") + String(g).replace("-", "−") + "°";
    Z.spune(rot ? ["<b>Toți fazorii se rotesc împreună, cu aceeași viteză unghiulară ω.</b> Înălțimea vârfului lui Um deasupra axei orizontale este tensiunea din acel moment; urmărește punctul de pe grafic.", "<b>Все векторы вращаются вместе с одной угловой скоростью ω.</b> Высота конца Um над горизонтальной осью — это напряжение в данный момент; следи за точкой на графике.", "<b>All the phasors rotate together with the same angular speed ω.</b> The height of the tip of Um above the horizontal axis is the voltage at that moment; follow the point on the graph."]
      : Math.abs(d) < 1.5 ? [`<b>XL = XC: UL și UC se anulează, iar tensiunea sursei este egală cu UR.</b> Defazajul este nul și impedanța este cea mai mică posibilă, Z = R = ${R} Ω. Aceasta este rezonanța.`, `<b>XL = XC: UL и UC компенсируют друг друга, напряжение источника равно UR.</b> Сдвиг фаз равен нулю, импеданс наименьший, Z = R = ${R} Ом. Это резонанс.`, `<b>XL = XC: UL and UC cancel out, and the source voltage equals UR.</b> The phase difference is zero and the impedance is the smallest possible, Z = R = ${R} Ω. This is resonance.`]
      : d > 0 ? [`<b>Circuit preponderent inductiv: tensiunea este înaintea curentului cu ${g}°.</b> Adunate ca numere, tensiunile ar da ${R + Lx + Cx} V, dar sursa are numai ${sci(U, 2)} V: ele nu ajung la maxim în același moment.`, `<b>Преимущественно индуктивная цепь: напряжение опережает ток на ${g}°.</b> Сумма напряжений как чисел дала бы ${R + Lx + Cx} В, но у источника только ${sci(U, 2)} В: максимумы наступают не одновременно.`, `<b>A mainly inductive circuit: the voltage leads the current by ${g}°.</b> Added as numbers, the voltages would give ${R + Lx + Cx} V, but the source has only ${sci(U, 2)} V: they do not reach their maximum at the same moment.`]
      : [`<b>Circuit preponderent capacitiv: tensiunea este în urma curentului cu ${-g}°.</b> Mărește XL până când fazorul albastru ajunge pe axa curentului.`, `<b>Преимущественно ёмкостная цепь: напряжение отстаёт от тока на ${-g}°.</b> Увеличивай XL, пока голубой вектор не ляжет на ось тока.`, `<b>A mainly capacitive circuit: the voltage lags behind the current by ${-g}°.</b> Increase XL until the blue phasor lies on the axis of the current.`]);
  });
};

/* ---------- 2.3 Curba de rezonanță ---------- */
S.rezonantaRLC = (el) => {
  const Z = schela(el, { t: ["Simulare: caută rezonanța", "Симуляция: найди резонанс", "Simulation: find the resonance"],
    i: ["Trage punctul alb de-a lungul curbei ca să schimbi frecvența. Tensiunea sursei este mereu 10 V.", "Тяни белую точку вдоль кривой, чтобы изменить частоту. Напряжение источника всегда 10 В.", "Drag the white point along the curve to change the frequency. The source voltage is always 10 V."],
    alt: ["Curba curentului în funcție de frecvență și barele tensiunilor pe elemente", "Кривая зависимости тока от частоты и столбики напряжений на элементах", "The curve of the current against frequency and the bars of the voltages across the elements"], H: 350, panou: 240,
    pasi: [["1. Sub rezonanță", "1. Ниже резонанса", "1. Below resonance"], ["2. La rezonanță", "2. В резонансе", "2. At resonance"], ["3. Peste rezonanță", "3. Выше резонанса", "3. Above resonance"], ["4. Micșorează R", "4. Уменьши R", "4. Reduce R"]],
    rd: [["r", ["Frecvența de rezonanță νr", "Резонансная частота νr", "Resonance frequency νr"]], ["i", ["Curentul I", "Ток I", "Current I"]], ["z", ["Impedanța Z", "Импеданс Z", "Impedance Z"]], ["q", ["Factorul de calitate Q", "Добротность Q", "Quality factor Q"]]],
    ctl: rng("n", LX(["Frecvența ν, Hz", "Частота ν, Гц", "Frequency ν, Hz"]), 10, 150, 0.5, 30) + rng("R", LX(["R, Ω", "R, Ом", "R, Ω"]), 5, 40, 1, 10) + rng("L", LX(["L, mH", "L, мГн", "L, mH"]), 50, 200, 5, 100) + rng("C", LX(["C, μF", "C, мкФ", "C, μF"]), 50, 200, 5, 100) });
  const { x, C } = Z, X0 = 50, LW = 316, YB = 306, HT = 262, IM = 2.1; let tinta = null, mod = 0;
  const cal = (n, R) => { const w = PI2 * n, a = w * Z.v("L") / 1000, b = 1 / (w * Z.v("C") * 1e-6), zz = Math.hypot(R, a - b); return { a, b, z: zz, I: 10 / zz }; }, nr = () => 1 / (PI2 * Math.sqrt(Z.v("L") * 1e-3 * Z.v("C") * 1e-6)), XN = (n) => X0 + LW * (n - 10) / 140, YI = (i) => YB - HT * i / IM;
  Z.pas((p) => { if (p === 0) tinta = Math.max(12, nr() * 0.55); if (p === 1) tinta = nr(); if (p === 2) tinta = Math.min(148, nr() * 1.8); if (p === 3) Z.pune("R", Z.v("R") > 5 ? 5 : 20); });
  tragere(Z.P, { start: (a, b) => { if (a < X0 - 12 || a > X0 + LW + 12 || b > 340) return false; tinta = null; return true; }, muta: (a) => { let n = 10 + (a - X0) / LW * 140; if (Math.abs(n - nr()) < 1.2) n = nr(); Z.pune("n", Math.max(10, Math.min(150, n))); mod = 1; }, lasa: () => {} }); Z.ctl.addEventListener("input", () => { tinta = null; });
  let ex = null;
  return bucla(Z.P.c, (dt) => {
    const f0 = nr(); if (tinta !== null) { const n = ex === null ? Z.v("n") : ex, d = tinta - n, p = Math.min(Math.abs(d), 45 * dt); ex = n + Math.sign(d) * p; Z.pune("n", ex); if (Math.abs(tinta - ex) < 0.05) { ex = null; Z.pune("n", tinta); tinta = null; } } else ex = null;
    const R = Z.v("R"); let n = Z.v("n"); if (Math.abs(n - f0) < 0.3) n = f0; const q = cal(n, R), rz = Math.abs(n - f0) < 0.35, Q = Math.sqrt(Z.v("L") * 1e-3 / (Z.v("C") * 1e-6)) / R;
    Z.val("n", fx(n, 1)); Z.val("R", String(R)); Z.val("L", String(Z.v("L"))); Z.val("C", String(Z.v("C")));
    x.clearRect(0, 0, Z.W, Z.H); linie(x, X0, YB, X0 + LW + 8, YB, C.muted, 1.5); linie(x, X0, 30, X0, YB, C.muted, 1.5); for (const v of [0.5, 1, 1.5, 2]) { linie(x, X0, YI(v), X0 + LW, YI(v), "rgba(190,210,255,.12)", 1); text(x, sci(v, 2), X0 - 8, YI(v) + 4, C.muted, "right", INX(12)); } for (const v of [10, 50, 100, 150]) text(x, String(v), XN(v), YB + 18, C.muted, "center", INX(12));
    text(x, LX(["I, A", "I, А", "I, A"]), X0 + 6, 26, "#ffb066", "left", INX(13, 800)); text(x, LX(["ν, Hz", "ν, Гц", "ν, Hz"]), X0 + LW + 6, YB + 34, C.ink, "right", INX(13, 800));
    const cv = (r, col, g) => { x.strokeStyle = col; x.lineWidth = g; x.beginPath(); for (let i = 0; i <= LW; i++) { const Y = YI(cal(10 + 140 * i / LW, r).I); i ? x.lineTo(X0 + i, Y) : x.moveTo(X0, Y); } x.stroke(); }; for (const r of [5, 10, 20]) if (r !== R) cv(r, "rgba(255,176,102,.22)", 1.6);
    if (f0 <= 150) { linie(x, XN(f0), 34, XN(f0), YB, "rgba(95,227,154,.8)", 1.6, true); etX(x, "νr", XN(f0), 28, "#5fe39a", "center", INX(14, 800)); } cv(R, "#ffb066", 4); linie(x, XN(n), YI(q.I), XN(n), YB, "rgba(255,255,255,.5)", 1.4, true); disc(x, XN(n), YI(q.I), 11, "#fff"); disc(x, XN(n), YI(q.I), 7, rz ? "#16a34a" : "#e8590c");
    Z.panou(["Tensiunile, V", "Напряжения, В", "Voltages, V"], (y, w, h) => { const B = [["U", 10, "#7ee0f5"], ["UR", q.I * R, "#ffb066"], ["UL", q.I * q.a, "#b79bff"], ["UC", q.I * q.b, "#5fe39a"]], b0 = h - 30, k = (h - 84) / 82, p = (w - 20) / 4; linie(y, 10, b0, w - 10, b0, C.muted, 1.4); linie(y, 10, b0 - 10 * k, w - 10, b0 - 10 * k, "rgba(126,224,245,.5)", 1.2, true); B.forEach(([t, v, c], i) => { const X = 10 + p * (i + 0.5), hh = Math.min(v, 82) * k; cutieR(y, X - p * 0.3, b0 - hh, p * 0.6, Math.max(1, hh), 4, c, null); text(y, t, X, b0 + 19, c, "center", INX(14, 800)); text(y, sci(v, 2), X, b0 - hh - 7, C.ink, "center", INX(12)); }); });
    const om = LX([" Ω", " Ом", " Ω"]); Z.r.r.textContent = fx(f0, 1) + LX([" Hz", " Гц", " Hz"]); Z.r.i.textContent = fx(q.I, 2) + UX.A; Z.r.z.textContent = sci(q.z, 2) + om; Z.r.q.textContent = fx(Q, 1);
    Z.spune(rz ? [`<b>Rezonanță: curentul este maxim, iar Z = R = ${R} Ω.</b> Sursa are numai 10 V, dar pe bobină și pe condensator sunt câte ${sci(q.I * q.a, 2)} V, de ${fx(Q, 1)} ori mai mult.`, `<b>Резонанс: ток максимален, Z = R = ${R} Ом.</b> У источника только 10 В, но на катушке и на конденсаторе по ${sci(q.I * q.a, 2)} В, в ${fx(Q, 1)} раза больше.`, `<b>Resonance: the current is maximum and Z = R = ${R} Ω.</b> The source has only 10 V, but there are ${sci(q.I * q.a, 2)} V across the coil and across the capacitor, ${fx(Q, 1)} times more.`]
      : n < f0 ? ["<b>Sub frecvența de rezonanță predomină condensatorul: XC > XL.</b> Curentul este mic. Mărește frecvența.", "<b>Ниже резонансной частоты преобладает конденсатор: XC > XL.</b> Ток мал. Увеличивай частоту.", "<b>Below the resonance frequency the capacitor dominates: XC > XL.</b> The current is small. Increase the frequency."]
      : ["<b>Peste frecvența de rezonanță predomină bobina: XL > XC.</b> Curentul scade din nou. Micșorează frecvența.", "<b>Выше резонансной частоты преобладает катушка: XL > XC.</b> Ток снова уменьшается. Уменьшай частоту.", "<b>Above the resonance frequency the coil dominates: XL > XC.</b> The current decreases again. Reduce the frequency."]);
  });
};

/* ---------- 2.4 Puterea instantanee: energia merge și se întoarce ---------- */
S.putereInst = (el) => {
  const Z = schela(el, { t: ["Simulare: când se întoarce energia la sursă", "Симуляция: когда энергия возвращается к источнику", "Simulation: when energy returns to the source"],
    i: ["Trage curba portocalie a curentului spre stânga sau spre dreapta ca să schimbi defazajul. Verde: energia merge la consumator. Roșu: se întoarce.", "Тяни оранжевую кривую тока влево или вправо, чтобы изменить сдвиг фаз. Зелёный: энергия идёт к потребителю. Красный: возвращается.", "Drag the orange current curve left or right to change the phase difference. Green: energy goes to the load. Red: it returns."],
    alt: ["Graficele tensiunii, curentului și puterii și sensul în care circulă energia", "Графики напряжения, тока и мощности и направление потока энергии", "The graphs of voltage, current and power and the direction of the energy flow"], H: 360, panou: 200,
    pasi: [["1. Rezistor", "1. Резистор", "1. Resistor"], ["2. Bobină", "2. Катушка", "2. Coil"], ["3. Condensator", "3. Конденсатор", "3. Capacitor"], ["4. Motor", "4. Двигатель", "4. Motor"]],
    rd: [["c", ["Factorul de putere cos φ", "Коэффициент мощности cos φ", "Power factor cos φ"]], ["a", ["Puterea activă Pa", "Активная мощность Pa", "Active power Pa"]], ["r", ["Puterea reactivă Pr", "Реактивная мощность Pr", "Reactive power Pr"]]],
    ctl: rng("f", LX(["Defazajul φ, °", "Сдвиг фаз φ, °", "Phase difference φ, °"]), -90, 90, 1, 0) });
  const { x, C } = Z, X0 = 24, LW = 344, Y0 = 214, KU = 62, KP = 78, UI = 230; let tinta = null, tr = 0, t = 0; const gr = "#5fe39a", ro = "#ff8a7e";
  Z.pas((p) => { tinta = [0, 90, -90, 45][p]; }); Z.ctl.addEventListener("input", () => { tinta = null; });
  tragere(Z.P, { start: (a, b) => { if (a > X0 + LW + 6 || b > 350) return false; tinta = null; tr = [a, Z.v("f")]; return true; }, muta: (a) => { Z.pune("f", Math.round(Math.max(-90, Math.min(90, tr[1] + (a - tr[0]) / LW * 540)))); }, lasa: () => {} });
  let ex = null;
  return bucla(Z.P.c, (dt) => {
    if (tinta !== null) { const v = ex === null ? Z.v("f") : ex, d = tinta - v; ex = v + Math.sign(d) * Math.min(Math.abs(d), 130 * dt); Z.pune("f", ex); if (Math.abs(tinta - ex) < 0.5) { Z.pune("f", tinta); tinta = null; ex = null; } } else ex = null;
    const g = Z.v("f"), f = g * Math.PI / 180, W = 1.5 * PI2, U = (a) => Math.sin(a), I = (a) => Math.sin(a - f), p = (a) => 2 * U(a) * I(a); t = (t + dt * 0.55) % W; Z.val("f", String(g).replace("-", "−"));
    x.clearRect(0, 0, Z.W, Z.H); const cv = (fn, k, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let i = 0; i <= LW; i++) { const Y = Y0 - k * fn(i / LW * W); i ? x.lineTo(X0 + i, Y) : x.moveTo(X0, Y); } x.stroke(); };
    for (const [c, s] of [["rgba(95,227,154,.38)", 1], ["rgba(255,110,96,.55)", -1]]) { x.fillStyle = c; x.beginPath(); for (let i = 0; i <= LW; i++) { const v = p(i / LW * W); if (v * s > 0) x.rect(X0 + i, Math.min(Y0, Y0 - KP * v), 1.2, Math.abs(KP * v)); } x.fill(); }
    linie(x, X0, Y0, X0 + LW, Y0, C.muted, 1.4); cv(p, KP, "rgba(95,227,154,.95)", 2.4); cv(U, KU, "#7ee0f5", 3); cv(I, KU * 0.8, "#ffb066", 3);
    const ym = Y0 - KP * Math.cos(f); linie(x, X0, ym, X0 + LW, ym, "#fff", 2, true); etX(x, "Pₐ", X0 + LW - 4, ym - 7, "#fff", "right", INX(14, 800)); [["u", "#7ee0f5"], ["i", "#ffb066"], ["p", gr]].forEach(([s, c], i) => etX(x, s, X0 + 10 + i * 24, 30, c, "center", ITX));
    const X = X0 + t / W * LW, pp = p(t); linie(x, X, 44, X, 346, "rgba(255,255,255,.45)", 1.4); disc(x, X, Y0 - KP * pp, 5, "#fff");
    Z.panou(["Fluxul de energie", "Поток энергии", "Energy flow"], (y, w, h) => { const m = h / 2 + 8, a = Math.abs(pp) / 2, L0 = 18 + a * 70, c = pp >= 0 ? gr : ro; cutieR(y, 12, m - 34, 62, 68, 10, "#1e3a5f", "#7ee0f5"); cutieR(y, w - 74, m - 34, 62, 68, 10, "#3b2a1a", "#ffb066"); text(y, "~", 43, m + 12, "#7ee0f5", "center", INX(36, 700)); text(y, g === 0 ? "R" : g === 90 ? "L" : g === -90 ? "C" : g > 0 ? "R L" : "R C", w - 43, m + 7, "#ffb066", "center", INX(20, 800)); text(y, LX(["sursa", "источник", "source"]), 43, m + 52, C.ink, "center", INX(12)); text(y, LX(["consumator", "потребитель", "load"]), w - 43, m + 52, C.ink, "center", INX(12)); const xm = w / 2; if (a > 0.03) { const l = Math.min(L0, (w - 160) / 2); y.lineCap = "round"; pp >= 0 ? sageata(y, xm - l, m, xm + l, m, c, 5 + 11 * a) : sageata(y, xm + l, m, xm - l, m, c, 5 + 11 * a); y.lineCap = "butt"; } text(y, pp >= 0 ? LX(["merge", "идёт", "goes"]) : LX(["se întoarce", "возвращается", "returns"]), xm, m - 50, c, "center", INX(14, 800)); });
    const Pa = UI * Math.cos(f), Pr = UI * Math.sin(f), n0 = (v) => String(Math.round(v) || 0).replace("-", "−"); Z.r.c.textContent = fx(Math.cos(f), 2); Z.r.a.textContent = n0(Pa) + LX([" W", " Вт", " W"]); Z.r.r.textContent = n0(Pr) + LX([" VAR", " вар", " VAR"]);
    Z.spune(Math.abs(g) < 2 ? ["<b>Rezistor: puterea nu este niciodată negativă.</b> Tensiunea și curentul au mereu același semn, deci toată energia rămâne la consumator. cos φ = 1.", "<b>Резистор: мощность никогда не отрицательна.</b> Напряжение и ток всегда одного знака, вся энергия остаётся у потребителя. cos φ = 1.", "<b>Resistor: the power is never negative.</b> The voltage and the current always have the same sign, so all the energy stays in the load. cos φ = 1."]
      : Math.abs(g) > 88 ? ["<b>Ariile verzi și cele roșii sunt egale: energia doar se plimbă.</b> Un sfert de perioadă este înmagazinată în câmp, în următorul se întoarce la sursă. Puterea activă este zero, deși prin circuit trece curent.", "<b>Зелёные и красные площади равны: энергия лишь ходит туда и обратно.</b> Четверть периода она запасается в поле, в следующую возвращается к источнику. Активная мощность равна нулю, хотя ток идёт.", "<b>The green and red areas are equal: the energy only goes back and forth.</b> For a quarter of a period it is stored in the field; in the next it returns to the source. The active power is zero although a current flows."]
      : [`<b>Cea mai mare parte a energiei rămâne la consumator, dar o parte se întoarce.</b> Linia albă, puterea activă, a coborât la ${n0(Math.cos(f) * 100)}% din maximul posibil. Micșorează defazajul și zona roșie dispare.`, `<b>Часть энергии остаётся у потребителя, а часть возвращается.</b> Белая линия, активная мощность, опустилась до ${n0(Math.cos(f) * 100)}% от возможного максимума. Уменьши сдвиг фаз, и красная зона исчезнет.`, `<b>Part of the energy stays in the load and part of it returns.</b> The white line, the active power, has dropped to ${n0(Math.cos(f) * 100)}% of the possible maximum. Reduce the phase difference and the red zone disappears.`]);
  });
};

/* ---------- 2.4 Compensarea puterii reactive cu condensatoare ---------- */
GEN.motor = "img/u-2-4.webp"; GEN.cond = "img/t24-cond.webp";
S.compensare = (el) => {
  const Z = schela(el, { t: ["Simulare: ajută motorul cu condensatoare", "Симуляция: помоги двигателю конденсаторами", "Simulation: help the motor with capacitors"],
    i: ["Adaugă condensatoare atingând raftul sau trage în jos vârful triunghiului. Urmărește curentul din cablu și căldura pierdută.", "Добавляй конденсаторы, касаясь полки, или тяни вершину треугольника вниз. Следи за током в кабеле и потерями тепла.", "Add capacitors by tapping the shelf or drag the tip of the triangle down. Watch the current in the cable and the lost heat."],
    alt: ["O stație de pompare legată printr-un cablu la rețea, un raft cu condensatoare și triunghiul puterilor", "Насосная станция, соединённая кабелем с сетью, полка с конденсаторами и треугольник мощностей", "A pumping station connected to the mains by a cable, a shelf with capacitors and the power triangle"], H: 370, panou: 250,
    pasi: [["1. Fără condensatoare", "1. Без конденсаторов", "1. No capacitors"], ["2. Adaugă unul", "2. Добавь один", "2. Add one"], ["3. Compensare completă", "3. Полная компенсация", "3. Full compensation"], ["4. Prea multe", "4. Слишком много", "4. Too many"]],
    rd: [["i", ["Curentul din cablu", "Ток в кабеле", "Current in the cable"]], ["c", ["Factorul de putere cos φ", "Коэффициент мощности cos φ", "Power factor cos φ"]], ["q", ["Căldura pierdută în cablu", "Потери тепла в кабеле", "Heat lost in the cable"]]],
    ctl: rng("C", LX(["Capacitatea totală, μF", "Общая ёмкость, мкФ", "Total capacitance, μF"]), 0, 300, 1, 0) });
  const { x, C } = Z, PA = 2300, QM = 3067, U = 230, RL = 0.5, W2 = PI2 * 50 * U * U, CO = QM / W2 * 1e6, UC = 37; let tinta = null, ex = null, tr = false, f = 0;
  const pune = (v) => { tinta = Math.max(0, Math.min(300, v)); }; Z.pas((p) => pune([0, (Math.floor(Z.v("C") / UC + 0.02) + 1) * UC, CO, 280][p])); Z.ctl.addEventListener("input", () => { tinta = null; });
  const K = 0.043, TX = 40, tipY = () => 150, T = (h) => ({ a: [30, h * 0.52], b: [30 + PA * K * 1.55, h * 0.52] });
  let zona = null;
  tragere(Z.P, { start: (a, b) => { const [p, q] = Z.inPanou(a, b); if (zona && Math.hypot(p - zona[0], q - zona[1]) < 34) { tr = true; tinta = null; return true; } tr = false; return a < 200 && b > 222 && b < 362; }, muta: (a, b) => { if (!tr) return; const q = Z.inPanou(a, b)[1]; const Qn = (zona[2] - q) / zona[3]; Z.pune("C", Math.round(Math.max(0, Math.min(300, (QM - Qn) / W2 * 1e6)))); }, lasa: () => { if (!tr) { const n = Math.floor(Z.v("C") / UC + 0.02) + 1; pune(n > 8 ? 0 : n * UC); } } });
  return bucla(Z.P.c, (dt) => {
    if (tinta !== null) { const v = ex === null ? Z.v("C") : ex, d = tinta - v; ex = v + Math.sign(d) * Math.min(Math.abs(d), 160 * dt); Z.pune("C", ex); if (Math.abs(tinta - ex) < 0.6) { Z.pune("C", Math.round(tinta)); tinta = null; ex = null; } } else ex = null;
    const c = Z.v("C"), Qr = QM - W2 * c * 1e-6, P = Math.hypot(PA, Qr), I = P / U, Qp = I * I * RL, co = PA / P; Z.val("C", String(Math.round(c))); f += dt * (1 + I * 0.25);
    x.clearRect(0, 0, Z.W, Z.H); const im = genPoza("motor"), cm = genPoza("cond"); cutieR(x, 150, 12, 226, 172, 12, "#0b1730", C.line); if (im.complete && im.naturalWidth) { x.save(); x.beginPath(); x.rect(153, 15, 220, 166); x.clip(); x.drawImage(im, 30, 50, 700, 480, 153, 15, 242, 166); x.restore(); }
    /* rețeaua și cablul: culoarea și grosimea arată încălzirea */
    cutieR(x, 14, 62, 62, 66, 10, "#1e3a5f", "#7ee0f5"); text(x, "~", 45, 106, "#7ee0f5", "center", INX(34, 700)); text(x, LX(["rețeaua", "сеть", "mains"]), 45, 54, C.ink, "center", INX(12)); text(x, "230 " + LX(["V", "В", "V"]), 45, 146, C.ink, "center", INX(12));
    const h = Math.max(0, Math.min(1, (I - 10) / 7)), col = `rgb(${Math.round(120 + 135 * h)},${Math.round(190 - 100 * h)},${Math.round(220 - 150 * h)})`, gros = 4 + 7 * h; for (const y of [84, 108]) { if (h > 0.1) { x.save(); x.shadowColor = "#ff5a2a"; x.shadowBlur = 16 * h; linie(x, 76, y, 153, y, col, gros); x.restore(); } linie(x, 76, y, 153, y, col, gros); } const bal = Math.sin(f * 4) * (4 + I * 0.7); for (let i = 0; i < 4; i++) for (const y of [84, 108]) { const X = 86 + i * 18 + bal * (y < 90 ? 1 : -1); if (X > 78 && X < 151) disc(x, X, y, 2.6, "#fff"); } etX(x, sci(I, 3) + UX.A, 114, 72, col, "center", INX(15, 800));
    /* raftul cu condensatoare, legat în paralel cu motorul */
    linie(x, 262, 184, 262, 214, "#8ea3c4", 3); linie(x, 262, 214, 104, 214, "#8ea3c4", 3); linie(x, 104, 214, 104, 226, "#8ea3c4", 3); cutieR(x, 14, 226, 362, 118, 12, "rgba(255,255,255,.05)", C.line); const n = c / UC; for (let i = 0; i < 8; i++) { const X = 22 + i * 44, a = Math.max(0, Math.min(1, n - i)); x.save(); x.globalAlpha = 0.13 + 0.87 * a; if (cm.complete && cm.naturalWidth) x.drawImage(cm, X, 244, 42, 67); x.restore(); } linie(x, 20, 314, 370, 314, "#8a5a33", 5); text(x, LX(["condensatoare legate în paralel cu motorul", "конденсаторы параллельно двигателю", "capacitors in parallel with the motor"]), 195, 335, C.ink, "center", INX(12));
    Z.panou(["Triunghiul puterilor", "Треугольник мощностей", "Power triangle"], (y, w, hh) => { const k = Math.min((w - 84) / PA, (hh * 0.5 - 24) / QM), ax = 34, ay = hh * 0.62, bx = ax + PA * k, by = ay - Qr * k; linie(y, bx, ay, bx, ay - QM * k, "rgba(183,155,255,.35)", 4, true); linie(y, ax, ay, bx, ay - QM * k, "rgba(126,224,245,.3)", 2, true); linie(y, ax, ay, bx, ay, "#5fe39a", 6); linie(y, bx, ay, bx, by, "#b79bff", 6); y.lineCap = "round"; linie(y, ax, ay, bx, by, "#7ee0f5", 6); y.lineCap = "butt"; disc(y, bx, by, 9, "#fff"); disc(y, bx, by, 5.5, "#7c3aed"); zona = [bx, by, ay, k]; etX(y, "Pₐ", (ax + bx) / 2, ay + (Qr < 0 ? -10 : 22), "#5fe39a", "center", INX(14, 800)); etX(y, "Pᵣ", bx + 10, (ay + by) / 2 + 5, "#b79bff", "left", INX(14, 800)); etX(y, "P", (ax + bx) / 2 - 14, (ay + by) / 2 + (Qr < 0 ? 22 : -10), "#7ee0f5", "center", INX(14, 800)); });
    Z.r.i.textContent = fx(I, 1) + UX.A; Z.r.c.textContent = fx(co, 2); Z.r.q.textContent = Math.round(Qp) + LX([" W", " Вт", " W"]);
    Z.spune(c < 3 ? ["<b>Motorul singur: cos φ = 0,60, iar cablul se încălzește.</b> Pompa folosește numai 2300 W, dar pentru energia reactivă rețeaua trimite un curent de 16,7 A.", "<b>Только двигатель: cos φ = 0,60, кабель греется.</b> Насосу нужно лишь 2300 Вт, но из-за реактивной энергии сеть даёт ток 16,7 А.", "<b>The motor alone: cos φ = 0.60 and the cable heats up.</b> The pump uses only 2300 W, but because of the reactive energy the mains sends a current of 16.7 A."]
      : Math.abs(Qr) < 130 ? ["<b>Compensare completă: curentul a scăzut la 10 A, iar pierderile de aproape trei ori.</b> Motorul lucrează la fel ca înainte. Energia reactivă circulă acum numai între el și condensatoare.", "<b>Полная компенсация: ток упал до 10 А, потери — почти втрое.</b> Двигатель работает так же, как раньше. Реактивная энергия ходит теперь только между ним и конденсаторами.", "<b>Full compensation: the current has dropped to 10 A and the losses almost three times.</b> The motor works just as before. The reactive energy now travels only between it and the capacitors."]
      : Qr > 0 ? ["<b>Fiecare condensator scurtează latura reactivă.</b> Puterea activă nu se schimbă, dar curentul din cablu scade. Mai adaugă.", "<b>Каждый конденсатор укорачивает реактивный катет.</b> Активная мощность не меняется, но ток в кабеле уменьшается. Добавь ещё.", "<b>Each capacitor shortens the reactive side.</b> The active power does not change, but the current in the cable decreases. Add more."]
      : ["<b>Prea multe condensatoare: circuitul a devenit capacitiv și curentul crește din nou.</b> De aceea în practică ele sunt conectate automat, după cât lucrează motoarele.", "<b>Слишком много конденсаторов: цепь стала ёмкостной, и ток снова растёт.</b> Поэтому на практике их подключают автоматически, по нагрузке двигателей.", "<b>Too many capacitors: the circuit has become capacitive and the current grows again.</b> That is why in practice they are switched automatically, according to the load of the motors."]);
  });
};

/* ---------- 2.5 Transformatorul: bobine cu număr reglabil de spire ---------- */
GEN.trafo = "img/t25-trafo.webp"; GEN.linie = "img/t25-linie.webp";
S.trafoCA = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480;
  const Z = schela(el, { t: ["Simulare: construiește un transformator", "Симуляция: собери трансформатор", "Simulation: build a transformer"],
    i: ["Prinde o bobină și trage în sus sau în jos ca să adaugi ori să scoți spire. Atinge eticheta sursei ca să schimbi rețeaua cu o baterie.", "Возьмись за катушку и тяни вверх или вниз, чтобы добавить или убрать витки. Коснись метки источника, чтобы заменить сеть батареей.", "Grab a coil and drag up or down to add or remove turns. Tap the source label to swap the mains for a battery."],
    alt: ["Transformator cu miez de fier, bobină primară de cupru, bobină secundară verde și un bec; dedesubt, tensiunile și curenții", "Трансформатор с железным сердечником, медной первичной катушкой, зелёной вторичной катушкой и лампой; ниже — напряжения и токи", "A transformer with an iron core, a copper primary coil, a green secondary coil and a bulb; below, the voltages and currents"], H: mic0 ? 430 : 486,
    pasi: [["1. Spire egale", "1. Витков поровну", "1. Equal turns"], ["2. Coborâtor", "2. Понижающий", "2. Step-down"], ["3. Ridicător", "3. Повышающий", "3. Step-up"], ["4. Baterie la intrare", "4. Батарея на входе", "4. Battery at the input"]],
    rd: [["k", ["Coeficientul K = N₁/N₂", "Коэффициент K = N₁/N₂", "Ratio K = N₁/N₂"]], ["u", ["Tensiunea secundară U₂", "Вторичное напряжение U₂", "Secondary voltage U₂"]], ["p", ["Puterea P₁ ≈ P₂", "Мощность P₁ ≈ P₂", "Power P₁ ≈ P₂"]]],
    ctl: rng("a", LX(["Spire în primar N₁", "Витки первичной N₁", "Primary turns N₁"]), 200, 800, 100, 400) + rng("b", LX(["Spire în secundar N₂", "Витки вторичной N₂", "Secondary turns N₂"]), 200, 800, 100, 400) });
  const { x, W, H, C } = Z, HI = W * 9 / 16, UP = 12, RB = 48, CW = 864, CH = 486, PO = "#ffb066", SV = "#6ee7a0", FL = "#7ee0f5"; Z.P.c.style.maxHeight = "none";
  let cc = false, fl = 0, f = 0, pr = null, b = 0; const halo = document.createElement("canvas"); halo.width = 340; halo.height = CH; let haloOk = false;
  const cel = (n) => { const i = Math.round(n / 50 - 4) / 2; return [(i % 2) * CW, Math.floor(i / 2) * CH]; }, spire = (k, v) => Z.pune(k, Math.max(200, Math.min(800, Math.round(v / 100) * 100))), sursa = (v) => { if (v && !cc) fl = 1; cc = v; f = 0; };
  Z.pas((p) => { const n = [[400, 400], [800, 400], [400, 800], [400, 800]][p]; spire("a", n[0]); spire("b", n[1]); if (p < 3) sursa(false); else { cc = false; sursa(true); } });
  const tag = [0.012 * W, 0.70 * HI, mic0 ? 52 : 74, mic0 ? 26 : 34];
  tragere(Z.P, { start: (a, q) => { if (a > tag[0] && a < tag[0] + tag[2] && q > tag[1] && q < tag[1] + tag[3]) { sursa(!cc); return false; } const X = a / W, Y = q / HI; if (Y < 0.18 || Y > 0.7) return false; const k = X > 0.12 && X < 0.32 ? "a" : X > 0.45 && X < 0.65 ? "b" : null; if (!k) return false; pr = [k, q, Z.v(k)]; return true; }, muta: (a, q) => { if (pr) spire(pr[0], pr[2] + (pr[1] - q) / (HI * 0.075) * 100); }, lasa: () => { pr = null; } });
  const cale = [[20.6, 22.6], [54.9, 22.9], [54.7, 67.6], [21.9, 67.3]].map(([a, q]) => [a / 100 * W, q / 100 * HI]);
  return bucla(Z.P.c, (dt) => {
    const n1 = Z.v("a"), n2 = Z.v("b"), U2 = cc ? 0 : UP * n2 / n1, I2 = U2 / RB, P = U2 * I2, I1 = cc ? 0 : P / UP; f += dt * 1.5; fl = Math.max(0, fl - dt * 1.6); Z.val("a", String(n1)); Z.val("b", String(n2));
    const tb = cc ? fl * 0.9 : Math.pow(Math.min(1, U2 / 24), 1.5); b += (tb - b) * Math.min(1, dt * 7);
    x.clearRect(0, 0, W, H); x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, H - HI); const im = genPoza("trafo");
    if (im.complete && im.naturalWidth) { const s = 0.385, A = cel(n1), B = cel(n2); x.drawImage(im, A[0], A[1], CW * s, CH, 0, 0, W * s, HI); x.drawImage(im, B[0] + CW * s, B[1], CW * (1 - s), CH, W * s, 0, W * (1 - s), HI);
      if (!haloOk) { const y = halo.getContext("2d"); y.drawImage(im, CW + 524, 3 * CH, 340, CH, 0, 0, 340, CH); y.globalCompositeOperation = "destination-in"; const g = y.createLinearGradient(20, 0, 110, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "#000"); y.fillStyle = g; y.fillRect(0, 0, 340, CH); haloOk = true; }
      if (b > 0.01) { x.save(); x.globalAlpha = Math.min(1, b * 1.15); x.drawImage(halo, 524 / CW * W, 0, 340 / CW * W, HI); x.restore(); } }
    if (!cc && U2 > 25) { const h = Math.min(1, (U2 - 24) / 24), g = x.createRadialGradient(0.808 * W, 0.37 * HI, 4, 0.808 * W, 0.37 * HI, HI * 0.42); g.addColorStop(0, `rgba(255,250,225,${0.55 + 0.4 * h})`); g.addColorStop(1, "rgba(255,230,160,0)"); x.fillStyle = g; x.fillRect(0.6 * W, 0, 0.4 * W, HI); }
    /* fluxul din miez: își schimbă sensul la fiecare semiperioadă; la baterie rămâne constant */
    const c = cc ? 1 : Math.cos(f), m = Math.abs(c); x.save(); x.globalAlpha = 0.15 + 0.85 * m; x.strokeStyle = FL; x.lineWidth = mic0 ? 2 : 3.4; x.setLineDash([9, 7]); x.lineJoin = "round"; x.beginPath(); cale.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.stroke(); x.setLineDash([]);
    [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { const p = cale[i], q = cale[j], a = c > 0 ? p : q, d = c > 0 ? q : p, M = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(d[0] - a[0], d[1] - a[1]), e = [(d[0] - a[0]) / l, (d[1] - a[1]) / l], r = mic0 ? 8 : 13; x.fillStyle = FL; x.beginPath(); x.moveTo(M[0] + e[0] * r, M[1] + e[1] * r); x.lineTo(M[0] - e[0] * r * 0.6 - e[1] * r * 0.7, M[1] - e[1] * r * 0.6 + e[0] * r * 0.7); x.lineTo(M[0] - e[0] * r * 0.6 + e[1] * r * 0.7, M[1] - e[1] * r * 0.6 - e[0] * r * 0.7); x.closePath(); x.fill(); }); x.restore(); etX(x, "Φ", 0.378 * W, 0.115 * HI, FL, "center", ITX);
    const fN = INX(mic0 ? 13 : 17, 800); etX(x, "N₁ = " + n1, 0.19 * W, 0.115 * HI, PO, "center", fN); etX(x, "N₂ = " + n2, 0.57 * W, 0.115 * HI, SV, "center", fN);
    cutieR(x, ...tag, 8, "#13233f", cc ? "#ff8a7e" : PO); text(x, "12" + UX.V + (cc ? " =" : " ~"), tag[0] + tag[2] / 2, tag[1] + tag[3] / 2 + 5, "#fff", "center", INX(mic0 ? 12 : 16, 800));
    /* tabloul de jos: primar, secundar și graficele tensiunilor */
    const bw = mic0 ? 178 : 142, bh = mic0 ? 82 : H - HI - 20, by = HI + 10, B2 = mic0 ? W - 8 - bw : W - 10 - bw, B1 = mic0 ? 8 : 10;
    [[B1, PO, ["Primar", "Первичная", "Primary"], "₁", cc ? 12 : UP, I1], [B2, SV, ["Secundar", "Вторичная", "Secondary"], "₂", U2, I2]].forEach(([X, col, t, ix, U, I], k) => { cutieR(x, X, by, bw, bh, 10, "rgba(255,255,255,.05)", col); text(x, LX(t), X + bw / 2, by + 20, col, "center", INX(13, 800)); const L2 = mic0 ? 18 : 26, y0 = by + (mic0 ? 40 : 46); text(x, "U" + ix + " = " + sci(U, 3) + UX.V, X + bw / 2, y0, "#fff", "center", INX(15, 800)); text(x, "I" + ix + " = " + (cc && !k ? LX(["foarte mare!", "очень большой!", "very large!"]) : sci(I, 2) + UX.A), X + bw / 2, y0 + L2, "#fff", "center", INX(cc && !k ? 13 : 15, 700)); if (!(cc && !k)) text(x, "P" + ix + " = " + sci(P, 2) + LX([" W", " Вт", " W"]), X + bw / 2, y0 + 2 * L2, C.muted, "center", INX(14, 700)); });
    const GX = mic0 ? 14 : 166, GW = W - 2 * GX, GY = mic0 ? by + bh + 60 : by + bh / 2, gk = (mic0 ? 46 : 50) / 48; linie(x, GX, GY, GX + GW, GY, C.muted, 1.2);
    [[UP, PO, "u₁"], [U2, SV, "u₂"]].forEach(([U, col, et], k) => { x.strokeStyle = col; x.lineWidth = 2.8; x.beginPath(); for (let i = 0; i <= GW; i += 2) { const y = GY - gk * (cc ? (k ? 0 : 12) : U * Math.sin(i / GW * 4 * Math.PI - f)); i ? x.lineTo(GX + i, y) : x.moveTo(GX, y); } x.stroke(); etX(x, et, GX + 8 + k * 30, by + (mic0 ? bh + 18 : 14), col, "center", ITX); });
    const K = n1 / n2; Z.r.k.textContent = fx(K, 2); Z.r.u.textContent = sci(U2, 3) + UX.V; Z.r.p.textContent = sci(P, 2) + LX([" W", " Вт", " W"]);
    Z.spune(cc ? ["<b>Cu bateria, becul clipește o singură dată și se stinge.</b> Curentul continuu face un flux care nu se schimbă, deci în secundar nu apare t.e.m. Primarul, având rezistență mică, se încălzește periculos.", "<b>С батареей лампа вспыхивает один раз и гаснет.</b> Постоянный ток создаёт неизменный поток, поэтому во вторичной катушке нет ЭДС. Первичная катушка с малым сопротивлением опасно нагревается.", "<b>With the battery the bulb flashes once and goes out.</b> A direct current makes a flux that does not change, so no emf appears in the secondary. The primary, having a small resistance, heats up dangerously."]
      : n1 === n2 ? ["<b>Spire egale: U₂ = U₁.</b> Tensiunea nu se schimbă, dar cele două circuite nu se ating: energia trece numai prin câmpul magnetic din miez.", "<b>Витков поровну: U₂ = U₁.</b> Напряжение не меняется, но цепи не соприкасаются: энергия проходит только через магнитное поле сердечника.", "<b>Equal turns: U₂ = U₁.</b> The voltage does not change, but the two circuits do not touch: the energy passes only through the magnetic field of the core."]
      : n2 < n1 ? ["<b>Transformator coborâtor: K > 1.</b> În secundar sunt mai puține spire, deci tensiunea este mai mică. În schimb, curentul secundar este mai mare decât cel primar.", "<b>Понижающий трансформатор: K > 1.</b> Во вторичной катушке меньше витков, поэтому напряжение меньше. Зато вторичный ток больше первичного.", "<b>Step-down transformer: K > 1.</b> The secondary has fewer turns, so the voltage is lower. In return, the secondary current is larger than the primary one."]
      : U2 > 25 ? ["<b>Prea multe spire: becul de 24 V primește o tensiune prea mare.</b> În realitate s-ar arde. Micșorează N₂ sau mărește N₁.", "<b>Слишком много витков: лампа на 24 В получает слишком большое напряжение.</b> В реальности она бы сгорела. Уменьши N₂ или увеличь N₁.", "<b>Too many turns: the 24 V bulb gets too high a voltage.</b> In reality it would burn out. Reduce N₂ or increase N₁."]
      : ["<b>Transformator ridicător: K < 1.</b> Tensiunea a crescut, dar energia nu apare din nimic: curentul din primar este de tot atâtea ori mai mare decât cel din secundar.", "<b>Повышающий трансформатор: K < 1.</b> Напряжение выросло, но энергия не берётся из ничего: ток в первичной катушке во столько же раз больше вторичного.", "<b>Step-up transformer: K < 1.</b> The voltage has increased, but energy does not come from nothing: the primary current is larger than the secondary one by the same factor."]);
  });
};

/* ---------- 2.5 Linia de înaltă tensiune: de ce ridicăm tensiunea ---------- */
S.linieInalta = (el) => {
  const UK = [10, 35, 110, 220, 330, 400];
  const Z = schela(el, { t: ["Simulare: du energia până la oraș", "Симуляция: доставь энергию в город", "Simulation: bring the energy to the town"],
    i: ["Trage în sus sau în jos butonul de tensiune din dreapta fotografiei. Urmărește firele, bara energiei și ferestrele blocurilor.", "Тяни вверх или вниз ручку напряжения справа на фотографии. Следи за проводами, полосой энергии и окнами домов.", "Drag the voltage knob on the right of the photo up or down. Watch the wires, the energy bar and the windows of the buildings."],
    alt: ["O linie de înaltă tensiune, un reglaj de tensiune și blocuri cu ferestre luminate", "Линия высокого напряжения, регулятор напряжения и дома со светящимися окнами", "A high-voltage line, a voltage control and buildings with lit windows"], H: 360, panou: 270,
    pasi: [["1. Linie de 10 kV", "1. Линия 10 кВ", "1. A 10 kV line"], ["2. Fire de 3 ori mai groase", "2. Провода втрое толще", "2. Wires 3 times thicker"], ["3. Ridică la 110 kV", "3. Подними до 110 кВ", "3. Raise to 110 kV"], ["4. 300 km, la 400 kV", "4. 300 км, 400 кВ", "4. 300 km at 400 kV"]],
    rd: [["i", ["Curentul din linie", "Ток в линии", "Current in the line"]], ["r", ["Rezistența liniei", "Сопротивление линии", "Resistance of the line"]], ["d", ["Puterea pierdută", "Потери мощности", "Power lost"]], ["m", ["Masa firelor de aluminiu", "Масса алюминиевых проводов", "Mass of the aluminium wires"]]],
    ctl: rng("U", LX(["Tensiunea, kV", "Напряжение, кВ", "Voltage, kV"]), 0, 5, 1, 0) + rng("l", LX(["Lungimea liniei, km", "Длина линии, км", "Length of the line, km"]), 10, 300, 10, 50) + rng("S", LX(["Secțiunea firului, mm²", "Сечение провода, мм²", "Wire cross-section, mm²"]), 100, 900, 50, 300) });
  const { x, C } = Z, PT = 1e7, G0 = 318, G1 = 92, GXX = 356, yU = (i) => G0 + (G1 - G0) * i / 5; let f = 0, h = 0, et = 1;
  Z.pas((p) => [[0, 50, 300], [0, 50, 900], [2, 50, 300], [5, 300, 300]][p].forEach((v, i) => Z.pune("UlS"[i], v)));
  tragere(Z.P, { start: (a, b) => a > 318 && a < 388 && b > 50 && b < 340, muta: (a, b) => { Z.pune("U", Math.max(0, Math.min(5, Math.round((b - G0) / (G1 - G0) * 5)))); }, lasa: () => {} });
  const FI = [[[252, 202], [350, 303], [430, 368], [500, 401], [570, 414], [620, 404], [660, 378]], [[252, 293], [300, 343], [400, 405], [480, 445], [560, 458], [620, 440], [660, 405], [690, 375]], [[253, 385], [300, 420], [400, 473], [470, 500], [535, 507], [600, 490], [650, 450], [690, 405]], [[116, 385], [220, 440], [330, 485], [440, 508], [500, 502], [560, 475], [620, 430], [640, 405]], [[0, 444], [125, 418], [253, 385]], [[0, 410], [116, 385]], [[0, 317], [252, 293]], [[0, 207], [252, 202]]].map((p) => p.map(([a, b]) => [a * 390 / 819, b * 360 / 756]));
  const OF = Array.from({ length: 48 }, (_, i) => ((i * 29 + 7) % 48) / 48);
  return bucla(Z.P.c, (dt) => {
    const i = Z.v("U"), U = UK[i] * 1e3, l = Z.v("l"), A = Z.v("S"), R = 2.8e-8 * 2 * l * 1e3 / (A * 1e-6), I = PT / U, D = R * I * I, q = D / PT, ok = q < 1, eta = Math.max(0, 1 - q); f += dt; h += (Math.min(1, q * 1.6) - h) * Math.min(1, dt * 4); et += (eta - et) * Math.min(1, dt * 4);
    Z.val("U", String(UK[i])); Z.val("l", String(l)); Z.val("S", String(A)); x.clearRect(0, 0, Z.W, Z.H); const im = genPoza("linie"); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, 390, 360);
    x.save(); x.lineCap = "round"; x.lineJoin = "round"; const gr = 1.2 + A / 450, tr = (p) => { x.beginPath(); x.moveTo(...p[0]); for (let k = 1; k < p.length - 1; k++) x.quadraticCurveTo(p[k][0], p[k][1], (p[k][0] + p[k + 1][0]) / 2, (p[k][1] + p[k + 1][1]) / 2); x.lineTo(...p[p.length - 1]); x.stroke(); };
    FI.forEach((p) => { if (h > 0.03) { x.strokeStyle = `rgba(255,70,20,${0.9 * h})`; x.lineWidth = gr + 1.5; x.shadowColor = "#ff3a10"; x.shadowBlur = 16 * h; tr(p); x.shadowBlur = 0; } x.strokeStyle = h > 0.03 ? `rgba(255,${Math.round(235 - 60 * h)},${Math.round(200 - 100 * h)},.95)` : "rgba(255,240,215,.9)"; x.lineWidth = gr; tr(p); }); x.restore();
    if (h > 0.25) for (let k = 0; k < 7; k++) { const p = FI[k % 4], s = p[1 + (k * 3) % (p.length - 2)], t = (f * 0.5 + k * 0.37) % 1; x.strokeStyle = `rgba(255,190,150,${0.7 * h * (1 - t)})`; x.lineWidth = 2; x.beginPath(); for (let j = 0; j < 12; j++) { const Y = s[1] - 6 - t * 26 - j * 1.6, X = s[0] + Math.sin(j * 0.8 + f * 5 + k) * 3; j ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    /* reglajul de tensiune */
    cutieR(x, 316, 44, 70, 306, 14, "rgba(11,23,48,.82)", "#7ee0f5"); text(x, LX(["kV", "кВ", "kV"]), 351, 64, "#fff", "center", INX(13, 800)); linie(x, GXX + 14, G0, GXX + 14, G1 + 4, "#50648c", 6); linie(x, GXX + 14, G0, GXX + 14, yU(i), "#7ee0f5", 6); UK.forEach((v, k) => { text(x, String(v), GXX - 6, yU(k) + 5, k === i ? "#fff" : "#a9bad6", "right", INX(k === i ? 15 : 13, k === i ? 900 : 600)); disc(x, GXX + 14, yU(k), 3, "#c7d6f0"); }); disc(x, GXX + 14, yU(i), 11, "#fff"); disc(x, GXX + 14, yU(i), 7, "#e11d48");
    cutieR(x, 8, 8, 210, 30, 9, "rgba(11,23,48,.82)", null); text(x, "I = P/U = " + sci(I, 2) + UX.A, 113, 29, "#fff", "center", INX(15, 800));
    Z.panou(["Din 10 MW ajung la oraș", "Из 10 МВт до города доходит", "Out of 10 MW, the town gets"], (y, w, hh) => { const bx = 16, bw = w - 32, by = 40; cutieR(y, bx, by, bw, 30, 7, "#7f1d1d", null); if (et > 0.01) cutieR(y, bx, by, Math.max(8, bw * et), 30, 7, "#16a34a", null); const pc = eta * 100, pr = ok ? pc > 99 ? fx(pc, 1) : String(Math.round(pc)) : "0"; text(y, pr + "%", et > 0.25 ? bx + 12 : bx + bw - 12, by + 21, "#fff", et > 0.25 ? "left" : "right", INX(16, 900)); text(y, LX(["verde: folosit; roșu: căldură în fire", "зелёный: полезно; красный: тепло", "green: used; red: heat in the wires"]), w / 2, by + 50, C.ink, "center", INX(11, 600));
      const T0 = hh - 16, hB = Math.min(210, T0 - 112), bB = 84, g = (w - 2 * bB) / 3; for (let b = 0; b < 2; b++) { const X = g + b * (bB + g), Y = T0 - hB + b * 14, h0 = hB - b * 14; cutieR(y, X, Y, bB, h0, 5, b ? "#33435f" : "#3b4a66", "#5b6d8f"); for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const k = b * 24 + r * 4 + c, on = OF[k] < et - 0.001; y.fillStyle = on ? (k % 5 ? "#ffd873" : "#fff0b8") : "#0f1a30"; y.fillRect(X + 9 + c * 18, Y + 9 + r * (h0 - 14) / 6, 12, (h0 - 14) / 6 - 8); } } linie(y, 10, T0, w - 10, T0, "#5b6d8f", 3); });
    Z.r.i.textContent = sci(I, 2) + UX.A; Z.r.r.textContent = sci(R, 2) + LX([" Ω", " Ом", " Ω"]); Z.r.d.textContent = ok ? (D < 1e6 ? sci(D / 1e3, 1) + LX([" kW", " кВт", " kW"]) : sci(D / 1e6, 2) + LX([" MW", " МВт", " MW"])) + " (" + (q * 100 < 1 ? fx(q * 100, 2) : fx(q * 100, 1)) + "%)" : LX(["mai mult de 10 MW", "больше 10 МВт", "more than 10 MW"]); Z.r.m.textContent = Math.round(2 * l * 1e3 * A * 1e-6 * 2700 / 1e3) + LX([" t", " т", " t"]);
    Z.spune(!ok ? ["<b>Linia nu poate duce această putere.</b> Pierderile calculate ar depăși tot ce produce centrala. Ridică tensiunea.", "<b>Линия не может передать такую мощность.</b> Расчётные потери превысили бы всё, что даёт станция. Подними напряжение.", "<b>The line cannot carry this power.</b> The calculated losses would exceed everything the plant produces. Raise the voltage."]
      : q > 0.5 ? ["<b>Aproape toată energia încălzește firele, iar orașul rămâne în întuneric.</b> Curentul este foarte mare, iar pierderile cresc cu pătratul lui: ΔP = RI².", "<b>Почти вся энергия нагревает провода, а город остаётся в темноте.</b> Ток очень велик, а потери растут с его квадратом: ΔP = RI².", "<b>Almost all the energy heats the wires and the town stays dark.</b> The current is very large and the losses grow with its square: ΔP = RI²."]
      : i === 0 ? ["<b>Firele groase ajută, dar scump.</b> Pierderile scad doar de atâtea ori de câte ori crește secțiunea, iar masa de metal crește la fel. Încearcă mai bine tensiunea.", "<b>Толстые провода помогают, но дорого.</b> Потери уменьшаются лишь во столько раз, во сколько растёт сечение, и так же растёт масса металла. Лучше попробуй напряжение.", "<b>Thick wires help, but at a high price.</b> The losses fall only by the factor by which the cross-section grows, and the mass of metal grows just as much. Try the voltage instead."]
      : q > 0.05 ? ["<b>Mai bine, dar încă se pierde mult.</b> Tensiune de 2 ori mai mare înseamnă curent de 2 ori mai mic și pierderi de 4 ori mai mici.", "<b>Лучше, но теряется ещё много.</b> Напряжение вдвое больше — ток вдвое меньше, а потери меньше в 4 раза.", "<b>Better, but a lot is still lost.</b> Twice the voltage means half the current and four times smaller losses."]
      : ["<b>Linia lucrează bine: se pierde numai o mică parte din energie.</b> Pierderile scad cu pătratul tensiunii, fără metal în plus. De aceea liniile lungi au sute de kilovolți.", "<b>Линия работает хорошо: теряется лишь малая часть энергии.</b> Потери уменьшаются с квадратом напряжения без лишнего металла. Поэтому на длинных линиях — сотни киловольт.", "<b>The line works well: only a small part of the energy is lost.</b> The losses fall with the square of the voltage, with no extra metal. That is why long lines run at hundreds of kilovolts."]);
  });
};
/* == sfârșit simulările capitolului 2 == */
/* == simulările capitolului 3 == */
/* ---------- 3.1 Circuitul oscilant și pendulul elastic, unul lângă altul ---------- */
Object.assign(GEN, { lc: "img/t31-circuit.webp", mag: "img/t32-magnet.webp", arm: "img/t32-armaturi.webp", spf: "img/t34-foto.webp", rad: "img/t35-radar.webp", avi: "img/t35-avion.webp", rdo: "img/t35-radio.webp" });
const PLC = {"plm1_0": [0.193, 0.619], "plm1_1": [0.1904, 0.5304], "plm1_2": [0.1878, 0.4401], "plm1_3": [0.1852, 0.3484], "plm1_4": [0.1825, 0.2549], "pl1_0": [0.2996, 0.623], "pl1_1": [0.298, 0.5339], "pl1_2": [0.2963, 0.4434], "pl1_3": [0.2946, 0.3512], "pl1_4": [0.2929, 0.2574], "chm1_0": [0.1679, 0.5925], "chm1_1": [0.1637, 0.4575], "chm1_2": [0.1594, 0.3192], "ch1_0": [0.3048, 0.5975], "ch1_1": [0.3025, 0.4619], "ch1_2": [0.3, 0.3226], "ax0": [0.5073, 0.539], "ax1": [0.9463, 0.5539], "cc": [0.7247, 0.5464], "cs": [0.7283, 0.3838], "cl": [0.6085, 0.5424], "cr": [0.8421, 0.5503], "w1": [0.4591, 0.6019], "w0": [0.4554, 0.9083]};
S.circuitOsc = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480;
  const Z = schela(el, { t: ["Simulare: energia se plimbă între condensator și bobină", "Симуляция: энергия ходит между конденсатором и катушкой", "Simulation: energy moves between capacitor and coil"],
    i: ["Trage greutatea pendulului ca să dai drumul oscilațiilor. Sarcina q face exact ce face greutatea. Timpul este încetinit de 1000 de ori.", "Потяни груз маятника, чтобы запустить колебания. Заряд q повторяет движение груза. Время замедлено в 1000 раз.", "Drag the pendulum block to start the oscillations. The charge q does exactly what the block does. Time is slowed down 1000 times."],
    alt: ["Un condensator legat la o bobină; dedesubt, un pendul elastic și graficele sarcinii și curentului", "Конденсатор, соединённый с катушкой; ниже — пружинный маятник и графики заряда и тока", "A capacitor connected to a coil; below, a spring pendulum and the graphs of charge and current"], H: mic0 ? 410 : 540,
    pasi: [["1. Circuit ideal", "1. Идеальный контур", "1. Ideal circuit"], ["2. Capacitate × 4", "2. Ёмкость × 4", "2. Capacitance × 4"], ["3. Circuit real", "3. Реальный контур", "3. Real circuit"], ["4. Cu sursă care ajută", "4. С подпиткой", "4. With a helping source"]],
    rd: [["T", ["Perioada T", "Период T", "Period T"]], ["n", ["Frecvența ν", "Частота ν", "Frequency ν"]], ["w", ["Energia rămasă", "Оставшаяся энергия", "Energy left"]]],
    ctl: rng("L", LX(["Inductanța L, mH", "Индуктивность L, мГн", "Inductance L, mH"]), 5, 40, 1, 10) + rng("C", LX(["Capacitatea C, μF", "Ёмкость C, мкФ", "Capacitance C, μF"]), 10, 160, 10, 40) + rng("R", LX(["Rezistența R, Ω", "Сопротивление R, Ом", "Resistance R, Ω"]), 0, 6, 0.5, 0) });
  const { x, W, H, C } = Z, HI = W * 610 / 1180, s = W / 640, CE = "#ffd166", CB = "#7ee0f5", P = (k) => [PLC[k][0] * W, PLC[k][1] * HI]; Z.P.c.style.maxHeight = "none";
  let A = 1, f = 0, sursa = false, prins = false, is = [], tb = 0; const PY = HI + (mic0 ? 40 : 52), PC = W * 0.60, PA = W * 0.17, bl = mic0 ? 15 : 22;
  Z.pas((p) => { [[10, 40, 0], [10, 160, 0], [10, 40, 1.5], [10, 40, 1.5]][p].forEach((v, i) => Z.pune("LCR"[i], v)); sursa = p === 3; A = 1; f = 0; is = []; }); Z.ctl.addEventListener("input", (e) => { if (e.target.dataset.k === "R") sursa = false; });
  tragere(Z.P, { start: (a, b) => { if (b < HI || b > PY + bl + 16 || Math.abs(a - (PC + PA * A * Math.cos(f))) > 46) return false; prins = true; is = []; }, muta: (a) => { A = Math.max(-1, Math.min(1, (a - PC) / PA)); f = 0; }, lasa: () => { prins = false; } });
  return bucla(Z.P.c, (dt) => {
    const Lh = Z.v("L") * 1e-3, Cf = Z.v("C") * 1e-6, R = Z.v("R"), be = R / (2 * Lh), w0 = 1 / Math.sqrt(Lh * Cf), w = Math.sqrt(Math.max(1, w0 * w0 - be * be)), T = PI2 / w0; Z.val("L", String(Z.v("L"))); Z.val("C", String(Z.v("C"))); Z.val("R", fx(R, 1));
    if (!prins) { f += w * dt * 1e-3; if (!sursa) A *= Math.exp(-be * dt * 1e-3); }
    const q = A * Math.cos(f), i = -A * Math.sin(f), We = q * q, Wb = i * i; tb += dt; while (tb > 1 / 60) { tb -= 1 / 60; is.push([q, i]); if (is.length > 720) is.shift(); }
    x.clearRect(0, 0, W, H); x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, H - HI); const im = genPoza("lc"); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI);
    /* sarcinile și câmpul electric */
    const n = Math.round(Math.abs(q) * 5), sg = q >= 0 ? 1 : -1, ord = [2, 1, 3, 0, 4]; x.save(); x.globalAlpha = Math.min(1, Math.abs(q) * 1.15); for (const j of [1, 2, 3]) { const a = P("chm1_" + (j - 1)), b = P("ch1_" + (j - 1)), x0 = P("plm1_" + j)[0] + 13 * s, x1 = P("pl1_" + j)[0] - 13 * s, y = (a[1] + b[1]) / 2 - 8 * s; sg > 0 ? sageata(x, x0, y, x1, y, CE, mic0 ? 2 : 3) : sageata(x, x1, y, x0, y, CE, mic0 ? 2 : 3); } x.restore(); if (Math.abs(q) > 0.25) etX(x, "E", (P("plm1_2")[0] + P("pl1_2")[0]) / 2, P("plm1_4")[1] + 4 * s, CE, "center", ITX);
    for (let k = 0; k < n; k++) { const j = ord[k]; [["plm1_", sg], ["pl1_", -sg]].forEach(([k0, e]) => { const p = P(k0 + j); disc(x, p[0], p[1], 7.5 * s, e > 0 ? "#dc2626" : "#1d5fd0"); text(x, e > 0 ? "+" : "−", p[0], p[1] + 5 * s, "#fff", "center", INX(Math.max(9, 14 * s), 900)); }); }
    /* câmpul magnetic și curentul */
    const c = P("cc"), l = (P("cr")[0] - P("cl")[0]) / 2, r = c[1] - P("cs")[1], sb = i >= 0 ? 1 : -1; x.save(); x.globalAlpha = Math.min(1, Math.abs(i) * 1.1); sb > 0 ? sageata(x, c[0] - l * 1.45, c[1], c[0] + l * 1.45, c[1], CB, mic0 ? 2.5 : 4) : sageata(x, c[0] + l * 1.45, c[1], c[0] - l * 1.45, c[1], CB, mic0 ? 2.5 : 4); x.strokeStyle = CB; x.lineWidth = mic0 ? 1.6 : 2.4; for (const k of [1.32, 1.62]) { x.beginPath(); x.ellipse(c[0], c[1] - r * 0.62, l * k * 0.98, r * k * 0.62, 0, Math.PI, 0); x.stroke(); } x.restore(); if (Math.abs(i) > 0.25) etX(x, "B", c[0] + l * 1.62, c[1] - 10 * s, CB, "center", ITX);
    if (Math.abs(i) > 0.06) { x.save(); x.globalAlpha = Math.min(1, Math.abs(i) * 1.3); const wy = PLC.w0[1] * HI, wx = PLC.w0[0] * W, h = 34 * s * (0.5 + Math.abs(i) / 2); sb > 0 ? sageata(x, wx + h, wy - 13 * s, wx - h, wy - 13 * s, "#ff8fa3", 3) : sageata(x, wx - h, wy - 13 * s, wx + h, wy - 13 * s, "#ff8fa3", 3); x.restore(); etX(x, "i", wx, wy - 22 * s, "#ff8fa3", "center", ITX); }
    /* barele de energie */
    const bw = W * 0.27; [[W * 0.05, CE, "W_E", We], [W * 0.68, CB, "W_B", Wb]].forEach(([X, col, t, v]) => { cutieR(x, X, 8 * s, bw, 20 * s + 4, 6, "rgba(11,23,48,.75)", col); x.fillStyle = col; x.fillRect(X + 3, 8 * s + 3, (bw - 6) * v, 20 * s - 2); etX(x, t === "W_E" ? LX(["energia electrică", "электрическая", "electric energy"]) : LX(["energia magnetică", "магнитная", "magnetic energy"]), X + bw / 2, 8 * s + 16 * s + 1, "#fff", "center", INX(mic0 ? 10 : 13, 800)); });
    /* pendulul */
    const mx = PC + PA * q, pz = W * 0.09; cutieR(x, pz - 12, PY - bl - 8, 12, 2 * bl + 16, 3, "#64748b", null); linie(x, pz - 12, PY + bl + 4, W * 0.86, PY + bl + 4, "#64748b", 3); spireX(x, pz, mx - bl * 1.4, PY, bl * 0.7, 15, false); spireX(x, pz, mx - bl * 1.4, PY, bl * 0.7, 15, true); const gm = x.createLinearGradient(0, PY - bl, 0, PY + bl); gm.addColorStop(0, "#e2e8f0"); gm.addColorStop(0.5, "#94a3b8"); gm.addColorStop(1, "#475569"); x.fillStyle = gm; x.beginPath(); x.roundRect(mx - bl * 1.4, PY - bl, bl * 2.8, bl * 2, 5); x.fill(); text(x, "m", mx, PY + 6, "#0b1730", "center", INX(mic0 ? 13 : 16, 900)); x.save(); x.setLineDash([4, 5]); linie(x, PC, PY - bl - 9, PC, PY + bl + 4, C.muted, 1.3); x.restore(); if (Math.abs(i) > 0.08) { const v = i * 40 * s; sageata(x, mx, PY - bl - 7, mx + v, PY - bl - 7, "#ff8fa3", 3); }
    /* graficele */
    const g0 = PY + bl + 14, GY = (g0 + H) / 2 + 2, k = (H - g0) / 2 - 12, GX = mic0 ? 26 : 40, GW = W - GX - 12; linie(x, GX, GY, GX + GW, GY, C.muted, 1.2); [[CE, 0, "q"], ["#ff8fa3", 1, "i"]].forEach(([col, j, et], z) => { x.strokeStyle = col; x.lineWidth = 2.6; x.beginPath(); is.forEach((v, a) => { const X = GX + a / 720 * GW, Y = GY - k * v[j]; a ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); if (is.length) disc(x, GX + (is.length - 1) / 720 * GW, GY - k * is[is.length - 1][j], 4, col); etX(x, et, GX - 13, GY - k + 16 + z * 26, col, "center", ITX); });
    Z.r.T.textContent = fx(T * 1e3, 2) + UX.ms.replace("/s", "").replace("/с", "").replace(" m", " ms").replace(" м", " мс"); Z.r.n.textContent = String(Math.round(1 / T)) + LX([" Hz", " Гц", " Hz"]); Z.r.w.textContent = Math.round(A * A * 100) + "%";
    Z.spune(prins ? ["<b>Ai tras greutatea: ai dat energie potențială.</b> La fel, condensatorul a fost încărcat: toată energia este în câmpul electric. Dă-i drumul!", "<b>Ты оттянул груз и сообщил ему потенциальную энергию.</b> Точно так же заряжен конденсатор: вся энергия в электрическом поле. Отпускай!", "<b>You pulled the block and gave it potential energy.</b> In the same way the capacitor has been charged: all the energy is in the electric field. Let go!"]
      : sursa ? ["<b>Oscilații forțate: sursa adaugă în fiecare perioadă exact energia pierdută în rezistență.</b> Amplitudinea nu mai scade, ca la un leagăn împins la timp.", "<b>Вынужденные колебания: источник добавляет за каждый период ровно ту энергию, что теряется в сопротивлении.</b> Амплитуда не уменьшается, как у качелей, которые вовремя подталкивают.", "<b>Forced oscillations: in every period the source adds exactly the energy lost in the resistance.</b> The amplitude no longer falls, like a swing pushed at the right time."]
      : R > 0 ? (A * A < 0.02 ? ["<b>Oscilațiile s-au stins: toată energia s-a transformat în căldură în rezistență.</b> Trage greutatea ca să le pornești din nou.", "<b>Колебания затухли: вся энергия превратилась в теплоту в сопротивлении.</b> Потяни груз, чтобы запустить их снова.", "<b>The oscillations have died out: all the energy has turned into heat in the resistance.</b> Drag the block to start them again."] : ["<b>Circuit real: oscilații amortizate.</b> La fiecare trecere o parte din energie se transformă în căldură în rezistență, iar amplitudinea scade. La pendul același lucru îl face frecarea.", "<b>Реальный контур: затухающие колебания.</b> При каждом проходе часть энергии превращается в теплоту в сопротивлении, и амплитуда уменьшается. У маятника то же делает трение.", "<b>Real circuit: damped oscillations.</b> At every pass part of the energy turns into heat in the resistance and the amplitude falls. For the pendulum, friction does the same."])
      : Z.v("C") >= 160 && Z.v("L") === 10 ? ["<b>Capacitate de 4 ori mai mare: perioada s-a dublat.</b> T = 2π√(LC). La fel oscilează mai rar un pendul cu un resort mai moale.", "<b>Ёмкость в 4 раза больше — период удвоился.</b> T = 2π√(LC). Так же реже колеблется маятник с более мягкой пружиной.", "<b>Four times the capacitance: the period has doubled.</b> T = 2π√(LC). In the same way a pendulum with a softer spring oscillates more slowly."]
      : ["<b>Energia trece din câmpul electric în cel magnetic și înapoi, iar suma lor rămâne aceeași.</b> Când condensatorul este descărcat, curentul este maxim, la fel cum greutatea are viteza maximă în poziția de echilibru.", "<b>Энергия переходит из электрического поля в магнитное и обратно, а их сумма остаётся прежней.</b> Когда конденсатор разряжен, ток максимален, как скорость груза в положении равновесия.", "<b>The energy passes from the electric field to the magnetic one and back, and their sum stays the same.</b> When the capacitor is discharged the current is maximum, just as the block is fastest at the equilibrium position."]);
  });
};

/* ---------- 3.2 Ipotezele lui Maxwell: câmpul care variază naște alt câmp ---------- */
S.maxwellCamp = (el) => {
  const Z = schela(el, { t: ["Simulare: un câmp care se schimbă naște alt câmp", "Симуляция: меняющееся поле рождает другое поле", "Simulation: a changing field creates another field"],
    i: ["Trage în sus sau în jos pe imagine ca să mărești ori să micșorezi câmpul dintre poli. Inelele apar numai cât timp câmpul se schimbă.", "Тяни вверх или вниз по изображению, чтобы усилить или ослабить поле между полюсами. Кольца видны только пока поле меняется.", "Drag up or down on the picture to strengthen or weaken the field between the poles. The rings appear only while the field is changing."],
    alt: ["Câmp între doi poli și linii circulare ale câmpului generat; alături, graficul", "Поле между полюсами и круговые линии возникшего поля; рядом график", "The field between two poles and the circular lines of the generated field; next to it, the graph"], H: 360, panou: 210,
    pasi: [["1. B crește", "1. B растёт", "1. B increases"], ["2. B scade", "2. B убывает", "2. B decreases"], ["3. B alternativ", "3. B переменное", "3. B alternating"], ["4. Condensator: E alternativ", "4. Конденсатор: E переменное", "4. Capacitor: E alternating"]],
    rd: [["a", ["Câmpul dintre poli", "Поле между полюсами", "Field between the poles"]], ["b", ["Viteza lui de variație", "Скорость его изменения", "Its rate of change"]], ["c", ["Câmpul nou", "Новое поле", "The new field"]]],
    ctl: rng("v", LX(["Câmpul, % din maxim", "Поле, % от максимума", "Field, % of the maximum"]), -100, 100, 1, 20) });
  const { x, C } = Z, CB = "#7ee0f5", CE = "#ffd166", CX = 215.5, CY = 170, KX = 38, KY = 12.5; let el0 = false, alt = null, tinta = null, u = 0.2, v = 0, rot = 0, is = [], tb = 0, d0 = 0, f = 0;
  Z.pas((p) => { el0 = p === 3; is = []; alt = p >= 2 ? 0 : null; if (p === 0) { u = 0; v = 0; tinta = 1; } if (p === 1) { u = 1; v = 0; tinta = 0; } if (p >= 2) { u = 0; v = 0; } f = 0; }); Z.ctl.addEventListener("input", () => { alt = null; tinta = null; });
  tragere(Z.P, { start: (a, b) => { if (a > 388 || b > 358) return false; alt = null; tinta = null; d0 = [b, Z.v("v")]; }, muta: (a, b) => Z.pune("v", Math.max(-100, Math.min(100, Math.round(d0[1] + (d0[0] - b) * 0.8)))), lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    let w = Z.v("v") / 100; if (alt !== null) { f += dt * 1.7; w = Math.sin(f); Z.pune("v", Math.round(w * 100)); } else if (tinta !== null) { w = u + Math.sign(tinta - u) * Math.min(Math.abs(tinta - u), dt * 0.28); Z.pune("v", Math.round(w * 100)); if (Math.abs(tinta - w) < 1e-3) tinta = null; }
    if (dt > 0) { const r = (w - u) / dt; v += (r - v) * Math.min(1, dt * 9); } u = w; if (Math.abs(v) < 0.015) v = 0; Z.val("v", String(Math.round(w * 100)).replace("-", "−")); const vm = Math.min(1, Math.abs(v) / 1.2), semn = v > 0 ? 1 : -1; rot += dt * v * (el0 ? 1 : -1) * 2.4;
    tb += dt; while (tb > 1 / 60) { tb -= 1 / 60; is.push([u, v / 1.7]); if (is.length > 420) is.shift(); }
    x.clearRect(0, 0, Z.W, Z.H); const im = genPoza(el0 ? "arm" : "mag"); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, 390, 360); const c1 = el0 ? CE : CB, c2 = el0 ? CB : CE;
    /* inelele: jumătatea din spate, apoi liniile verticale, apoi jumătatea din față */
    const inel = (fata) => { if (vm < 0.02) return; x.save(); x.globalAlpha = Math.min(1, 0.15 + vm * 1.1); x.strokeStyle = c2; for (const R of [1.15, 1.8, 2.45]) { x.lineWidth = 3; x.shadowColor = c2; x.shadowBlur = 9 * vm; x.beginPath(); x.ellipse(CX, CY, R * KX, R * KY, 0, fata ? 0 : Math.PI, fata ? Math.PI : PI2); x.stroke(); x.shadowBlur = 0; for (let k = 0; k < 4; k++) { const a = rot / R + k * Math.PI / 2, s = Math.sin(a); if ((s > 0) !== fata) continue; const px = CX + R * KX * Math.cos(a), py = CY + R * KY * s, dir = (v * (el0 ? 1 : -1)) > 0 ? 1 : -1, tx = -Math.sin(a) * KX * dir, ty = Math.cos(a) * KY * dir, l = Math.hypot(tx, ty), e = [tx / l, ty / l]; x.fillStyle = c2; x.beginPath(); x.moveTo(px + e[0] * 10, py + e[1] * 10); x.lineTo(px - e[0] * 6 - e[1] * 6, py - e[1] * 6 + e[0] * 6); x.lineTo(px - e[0] * 6 + e[1] * 6, py - e[1] * 6 - e[0] * 6); x.closePath(); x.fill(); } } x.restore(); };
    inel(false); const ya = el0 ? 118 : 124, yb = el0 ? 228 : 218, a = Math.abs(u); if (a > 0.03) { x.save(); x.globalAlpha = Math.min(1, 0.25 + a); const nl = 1 + Math.round(a * 4); for (let k = 0; k < nl; k++) { const X = CX + (nl > 1 ? (k / (nl - 1) - 0.5) * 84 : 0); u > 0 ? sageata(x, X, ya, X, yb, c1, 3.4) : sageata(x, X, yb, X, ya, c1, 3.4); } x.restore(); } inel(true);
    if (a > 0.03) etX(x, el0 ? "E" : "B", CX + 62, ya + 16, c1, "left", ITX); if (vm > 0.04) etX(x, el0 ? "B" : "E", CX + 2.45 * KX + 8, CY + 22, c2, "left", ITX);
    if (el0) [["+", 84], ["−", 262]].forEach(([s, y], k) => { if (a > 0.05) { const pz = (k === 0) === (u > 0); disc(x, CX + 128, y, 12, pz ? "#dc2626" : "#1d5fd0"); text(x, pz ? "+" : "−", CX + 128, y + 6, "#fff", "center", INX(18, 900)); } }); else if (a > 0.05) { text(x, u > 0 ? "N" : "S", CX - 2, 98, "#fff", "center", INX(20, 900)); text(x, u > 0 ? "S" : "N", CX - 2, 258, "#fff", "center", INX(20, 900)); }
    Z.panou([el0 ? "E în timp și B generat" : "B în timp și E generat", el0 ? "E(t) и порождённое B" : "B(t) и порождённое E", el0 ? "E in time and the generated B" : "B in time and the generated E"], (y, W, H) => { const GX = 30, GW = W - 42, h = (H - 44) / 2; [[c1, 0, el0 ? "E" : "B"], [c2, 1, el0 ? "B" : "E"]].forEach(([col, j, et], k) => { const Y = 38 + h * (k + 0.5), m = h * 0.4; linie(y, GX, Y, GX + GW, Y, C.muted, 1.2); y.strokeStyle = col; y.lineWidth = 2.6; y.beginPath(); is.forEach((q, i) => { const px = GX + i / 420 * GW, py = Y - m * Math.max(-1.1, Math.min(1.1, q[j])); i ? y.lineTo(px, py) : y.moveTo(px, py); }); y.stroke(); etX(y, et, 15, Y + 6, col, "center", ITX); }); });
    Z.r.a.textContent = Math.round(a * 100) + "%"; Z.r.b.textContent = v === 0 ? "0" : (v > 0 ? "+" : "−") + Math.round(Math.abs(v) * 100) + LX([" %/s", " %/с", " %/s"]); Z.r.c.textContent = vm < 0.02 ? LX(["nu există", "нет", "none"]) : vm > 0.6 ? LX(["puternic", "сильное", "strong"]) : LX(["slab", "слабое", "weak"]);
    Z.spune(vm < 0.02 ? ["<b>Câmpul este constant, deci nu apare niciun câmp nou.</b> Oricât de puternic ar fi, contează numai cât de repede se schimbă.", "<b>Поле постоянно, поэтому новое поле не возникает.</b> Каким бы сильным оно ни было, важно лишь, как быстро оно меняется.", "<b>The field is constant, so no new field appears.</b> However strong it is, what matters is only how fast it changes."]
      : el0 ? ["<b>Ipoteza a doua: câmpul electric variabil naște un câmp magnetic turbionar.</b> Între armături nu trece niciun curent, și totuși acolo există câmp magnetic, ca în jurul unui fir.", "<b>Вторая гипотеза: переменное электрическое поле порождает вихревое магнитное.</b> Между пластинами ток не идёт, но магнитное поле там есть, как вокруг провода.", "<b>The second hypothesis: a changing electric field creates a rotational magnetic field.</b> No current flows between the plates, yet there is a magnetic field there, as around a wire."]
      : v * u >= 0 ? ["<b>Prima ipoteză: câmpul magnetic care crește naște un câmp electric cu linii închise.</b> Nu este nevoie de spiră: o spiră pusă aici ar arăta doar câmpul, prin curentul indus. Sensul se află cu regula lui Lenz.", "<b>Первая гипотеза: растущее магнитное поле порождает электрическое поле с замкнутыми линиями.</b> Виток не нужен: он лишь обнаружил бы поле по индукционному току. Направление даёт правило Ленца.", "<b>The first hypothesis: an increasing magnetic field creates an electric field with closed lines.</b> No loop is needed: a loop placed here would only reveal the field through the induced current. The direction is given by Lenz's rule."]
      : ["<b>Câmpul scade, iar câmpul nou și-a schimbat sensul.</b> Schimbă-l mai repede și inelele devin mai strălucitoare.", "<b>Поле убывает, и новое поле сменило направление.</b> Меняй его быстрее — кольца станут ярче.", "<b>The field is decreasing and the new field has changed direction.</b> Change it faster and the rings become brighter."]);
  });
};

/* ---------- 3.3 Unda electromagnetică în spațiu ---------- */
S.undaEM = (el) => {
  const Z = schela(el, { t: ["Simulare: unda electromagnetică în spațiu", "Симуляция: электромагнитная волна в пространстве", "Simulation: the electromagnetic wave in space"],
    i: ["Trage pe desen ca să rotești unda și s-o privești din orice parte. Schimbă frecvența și mediul.", "Тяни по рисунку, чтобы повернуть волну и рассмотреть её с любой стороны. Меняй частоту и среду.", "Drag on the drawing to rotate the wave and look at it from any side. Change the frequency and the medium."],
    alt: ["Vectorii câmpului electric și ai câmpului magnetic într-o undă care înaintează", "Векторы электрического и магнитного полей в бегущей волне", "The electric and magnetic field vectors in a travelling wave"], H: 340, 
    pasi: [["1. În vid", "1. В вакууме", "1. In vacuum"], ["2. Frecvență dublă", "2. Частота вдвое больше", "2. Twice the frequency"], ["3. În polietilenă", "3. В полиэтилене", "3. In polyethylene"], ["4. Privește din față", "4. Смотри спереди", "4. Look from the front"]],
    rd: [["v", ["Viteza undei υ", "Скорость волны υ", "Wave speed υ"]], ["l", ["Lungimea de undă λ", "Длина волны λ", "Wavelength λ"]], ["T", ["Perioada T", "Период T", "Period T"]]],
    ctl: rng("n", LX(["Frecvența ν, MHz", "Частота ν, МГц", "Frequency ν, MHz"]), 50, 300, 10, 100) + rng("e", LX(["Permitivitatea relativă εr", "Относительная проницаемость εr", "Relative permittivity εr"]), 1, 9, 0.05, 1) });
  const { x, C } = Z, CE = "#ffd166", CB = "#7ee0f5", W = Z.W, H = Z.H, k = Z.mic ? 34 : 56, LX0 = 9; let az = 0.62, le = 0.36, ta = null, f = 0, pr = null;
  Z.pas((p) => { Z.pune("n", p === 1 ? 200 : 100); Z.pune("e", p === 2 ? 2.25 : 1); ta = p === 3 ? [1.5, 0.12] : [0.62, 0.36]; }); tragere(Z.P, { start: (a, b) => { ta = null; pr = [a, b, az, le]; }, muta: (a, b) => { az = Math.max(-1.55, Math.min(1.55, pr[2] - (a - pr[0]) * 0.008)); le = Math.max(-0.3, Math.min(1.35, pr[3] + (b - pr[1]) * 0.008)); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (ta) { az += (ta[0] - az) * Math.min(1, dt * 3); le += (ta[1] - le) * Math.min(1, dt * 3); } const nu = Z.v("n") * 1e6, er = Z.v("e"), v = 3e8 / Math.sqrt(er), lam = v / nu; f += dt * PI2 * (nu / 1e8) * 0.45; Z.val("n", String(Z.v("n"))); Z.val("e", fx(er, 2));
    x.clearRect(0, 0, W, H); if (er > 1.01) { x.fillStyle = `rgba(120,170,255,${0.05 + 0.02 * er})`; x.fillRect(0, 0, W, H); }
    const ca = Math.cos(az), sa = Math.sin(az), cl = Math.cos(le), sl = Math.sin(le), CX = W / 2, CY = H / 2 + 8, pr3 = (X, Y, Zz) => { const u = X * ca - Zz * sa, d = X * sa + Zz * ca; return [CX + u * k * (Z.mic ? 1.1 : 1), CY - (Y * cl - d * sl) * k * (Z.mic ? 1.1 : 1), d]; };
    const o = pr3(-LX0 / 2, 0, 0), e = pr3(LX0 / 2 + 0.6, 0, 0); sageata(x, o[0], o[1], e[0], e[1], "#c7d6f0", 2.4); etX(x, "υ", e[0], e[1] - 12, "#fff", "center", ITX);
    const pas = 0.18, A = 1.75, val = (X) => Math.sin(PI2 * X / lam - f), it = []; for (let X = -LX0 / 2; X <= LX0 / 2 + 1e-6; X += pas) { const s = val(X), b = pr3(X, 0, 0); it.push([X, s, b, pr3(X, A * s, 0), pr3(X, 0, A * s)]); }
    [[4, CB], [3, CE]].forEach(([j, c]) => { x.fillStyle = c; x.globalAlpha = 0.16; x.beginPath(); it.forEach((q, i) => (i ? x.lineTo(q[j][0], q[j][1]) : x.moveTo(q[j][0], q[j][1]))); [...it].reverse().forEach((q) => x.lineTo(q[2][0], q[2][1])); x.fill(); x.globalAlpha = 1; it.forEach((q, i) => { if (i % 2 === 0 && Math.abs(q[1]) > 0.08) sageata(x, q[2][0], q[2][1], q[j][0], q[j][1], c, 2); }); x.strokeStyle = c; x.lineWidth = 2.8; x.beginPath(); it.forEach((q, i) => (i ? x.lineTo(q[j][0], q[j][1]) : x.moveTo(q[j][0], q[j][1]))); x.stroke(); });
    let X0 = (f / PI2 + 0.25) * lam; X0 -= Math.floor((X0 + LX0 / 2) / lam) * lam; const p1 = pr3(X0, A, 0), p2 = pr3(X0 + lam, A, 0), qE = pr3(X0, A + 0.15, 0), qB = pr3(X0, 0, A + 0.25); if (X0 + lam < LX0 / 2 + 0.3 && Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) > 26) { linie(x, p1[0], p1[1] - 14, p2[0], p2[1] - 14, "#fff", 2); [p1, p2].forEach((p) => linie(x, p[0], p[1] - 20, p[0], p[1] - 4, "#fff", 2)); etX(x, "λ", (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 - 20, "#fff", "center", ITX); } etX(x, "E", qE[0] - 12, qE[1] + 4, CE, "center", ITX); etX(x, "B", qB[0], qB[1] + 16, CB, "center", ITX);
    Z.r.v.textContent = sci(v, 2) + LX([" m/s", " м/с", " m/s"]); Z.r.l.textContent = fx(lam, 2) + UX.m; Z.r.T.textContent = fx(1e9 / nu, 1) + LX([" ns", " нс", " ns"]);
    Z.spune(Math.abs(az) > 1.25 ? ["<b>Din față vezi o cruce: E și B sunt mereu perpendiculare între ele și pe direcția de mers.</b> De aceea unda electromagnetică este transversală.", "<b>Спереди видно крест: E и B всегда перпендикулярны друг другу и направлению движения.</b> Поэтому электромагнитная волна поперечная.", "<b>From the front you see a cross: E and B are always perpendicular to each other and to the direction of travel.</b> That is why the electromagnetic wave is transverse."]
      : er > 1.05 ? ["<b>În mediu unda merge mai încet și lungimea de undă se scurtează.</b> Frecvența rămâne aceeași: o stabilește sursa, nu mediul. υ = c/√(εrμr).", "<b>В среде волна идёт медленнее, и длина волны становится короче.</b> Частота прежняя: её задаёт источник, а не среда. υ = c/√(εrμr).", "<b>In a medium the wave travels more slowly and the wavelength gets shorter.</b> The frequency stays the same: it is set by the source, not by the medium. υ = c/√(εrμr)."]
      : nu > 1.4e8 ? ["<b>Frecvență mai mare, undă mai scurtă.</b> Viteza în vid nu se schimbă: λ = c/ν.", "<b>Больше частота — короче волна.</b> Скорость в вакууме не меняется: λ = c/ν.", "<b>Higher frequency, shorter wave.</b> The speed in vacuum does not change: λ = c/ν."]
      : ["<b>E și B ating maximul în același loc și în același moment.</b> Câmpurile se generează unul pe altul, de aceea unda nu are nevoie de nicio substanță și trece prin vid cu viteza luminii.", "<b>E и B достигают максимума в одном месте и в один момент.</b> Поля порождают друг друга, поэтому волне не нужно вещество: она идёт через вакуум со скоростью света.", "<b>E and B reach their maximum at the same place and moment.</b> The fields generate each other, so the wave needs no substance and crosses the vacuum at the speed of light."]);
  });
};

/* ---------- 3.3 Circuitul oscilant deschis: dipolul emite ---------- */
S.dipolEmisie = (el) => {
  const Z = schela(el, { t: ["Simulare: deschide circuitul și emite unde", "Симуляция: раскрой контур и излучай волны", "Simulation: open the circuit and emit waves"],
    i: ["Trage de brațele circuitului ca să le deschizi, apoi plimbă receptorul galben în jurul antenei.", "Тяни за плечи контура, чтобы раскрыть его, затем двигай жёлтый приёмник вокруг антенны.", "Drag the arms of the circuit to open them, then move the yellow receiver around the antenna."],
    alt: ["Un circuit oscilant care se deschide într-o antenă, undele din jurul ei și un receptor", "Колебательный контур, раскрывающийся в антенну, волны вокруг него и приёмник", "An oscillating circuit that opens into an antenna, the waves around it and a receiver"], H: 370, panou: 190,
    pasi: [["1. Circuit închis", "1. Закрытый контур", "1. Closed circuit"], ["2. Circuit deschis", "2. Открытый контур", "2. Open circuit"], ["3. Receptor deasupra", "3. Приёмник сверху", "3. Receiver above"], ["4. Receptor departe", "4. Приёмник далеко", "4. Receiver far away"]],
    rd: [["s", ["Semnalul primit", "Принятый сигнал", "Signal received"]], ["u", ["Unghiul față de antenă", "Угол к антенне", "Angle to the antenna"]], ["d", ["Distanța", "Расстояние", "Distance"]]],
    ctl: rng("o", LX(["Deschiderea circuitului, %", "Раскрытие контура, %", "Opening of the circuit, %"]), 0, 100, 1, 0) + rng("n", LX(["Frecvența, MHz", "Частота, МГц", "Frequency, MHz"]), 60, 200, 10, 100) });
  const { x, C } = Z, CX = 160, CY = 185, NX = 98, NY = 93, cv = document.createElement("canvas"); cv.width = NX; cv.height = NY; const y0 = cv.getContext("2d"), im = y0.createImageData(NX, NY); let rx = 320, ry = 185, ti = null, tr = null, to = null, f = 0, ac = 0;
  Z.pas((p) => { to = p === 0 ? 0 : 100; ti = [[300, 185], [300, 185], [160, 40], [368, 185]][p]; }); Z.ctl.addEventListener("input", (e) => { if (e.target.dataset.k === "o") to = null; });
  const brat = (o) => { const u = o * Math.PI / 2, L = 46 + 20 * o; return [[CX + 34 * (1 - o) * 0, CY]].length && { a: [CX + Math.cos(u) * L * (1 - o * 0.0), CY - 13 * (1 - o) - Math.sin(u) * L], b: [CX + Math.cos(u) * L, CY + 13 * (1 - o) + Math.sin(u) * L], u }; };
  tragere(Z.P, { start: (a, b) => { ti = null; if (Math.hypot(a - rx, b - ry) < 30) { tr = "r"; return true; } if (Math.hypot(a - CX, b - CY) < 82) { tr = "o"; to = null; return true; } return false; }, muta: (a, b) => { if (tr === "r") { rx = Math.max(12, Math.min(378, a)); ry = Math.max(14, Math.min(356, b)); const d = Math.hypot(rx - CX, ry - CY); if (d < 60) { rx = CX + (rx - CX) / (d || 1) * 60; ry = CY + (ry - CY) / (d || 1) * 60; } } else Z.pune("o", Math.round(Math.max(0, Math.min(1, Math.atan2(Math.abs(b - CY), Math.max(0, a - CX)) / (Math.PI / 2))) * 100)); }, lasa: () => { tr = null; } });
  return bucla(Z.P.c, (dt) => {
    if (to !== null) { const v = Z.v("o"), d = to - v; Z.pune("o", v + Math.sign(d) * Math.min(Math.abs(d), Math.max(1, dt * 70))); if (Math.abs(d) < 1) to = null; } if (ti) { rx += (ti[0] - rx) * Math.min(1, dt * 4); ry += (ti[1] - ry) * Math.min(1, dt * 4); if (Math.hypot(ti[0] - rx, ti[1] - ry) < 0.5) ti = null; }
    const o = Z.v("o") / 100, nu = Z.v("n"), lam = 300 / nu, KM = 26, lp = lam * KM, em = o * o; Z.val("o", String(Math.round(o * 100))); Z.val("n", String(nu)); f += dt * PI2 * 0.7 * nu / 100;
    const camp = (dx, dy, t) => { const r = Math.hypot(dx, dy) + 1e-3, s = Math.abs(dx) / r; return em * s * s * Math.sin(PI2 * r / lp - t) * Math.min(1, r / 40) * Math.sqrt(70 / Math.max(70, r)) * (dx < 0 ? 1 : 1); };
    const D = im.data; for (let j = 0, q = 0; j < NY; j++) for (let i = 0; i < NX; i++, q += 4) { const v = camp(i * 4 - CX, j * 4 - CY, f), a = Math.abs(v); D[q] = v > 0 ? 255 : 60; D[q + 1] = v > 0 ? 190 : 170; D[q + 2] = v > 0 ? 80 : 255; D[q + 3] = Math.min(255, a * 235); }
    x.clearRect(0, 0, Z.W, Z.H); y0.putImageData(im, 0, 0); x.imageSmoothingEnabled = true; x.save(); x.beginPath(); x.roundRect(0, 0, 390, 370, 12); x.clip(); x.drawImage(cv, 0, 0, NX * 4, NY * 4); x.restore();
    /* circuitul: bobina la mijloc, două brațe cu armături */
    const B = brat(o), sc = Math.sin(f), n0 = [CX - 30 * (1 - o), CY]; x.lineCap = "round"; x.strokeStyle = "#e08f4e"; x.lineWidth = 6; x.lineJoin = "round"; x.beginPath(); x.moveTo(B.a[0], B.a[1]); x.lineTo(n0[0], CY - 13 * (1 - o) - 4); x.lineTo(n0[0], CY + 13 * (1 - o) + 4); x.lineTo(B.b[0], B.b[1]); x.stroke(); x.lineCap = "butt";
    [[B.a, -1], [B.b, 1]].forEach(([p, s]) => { const pl = 17 * (1 - o * 0.65), dir = [Math.sin(B.u) , 0]; x.strokeStyle = "#cbd5e1"; x.lineWidth = 6; const nx = Math.cos(B.u), ny = s * Math.sin(B.u), h = o < 0.5 ? [1, 0] : [1, 0]; x.beginPath(); x.moveTo(p[0] - h[0] * pl, p[1]); x.lineTo(p[0] + h[0] * pl, p[1]); x.stroke(); const Q = Math.cos(f) * -s; if (Math.abs(Q) > 0.2) { disc(x, p[0] + pl + 11, p[1], 8, Q > 0 ? "#dc2626" : "#1d5fd0"); text(x, Q > 0 ? "+" : "−", p[0] + pl + 11, p[1] + 5, "#fff", "center", INX(14, 900)); } }); disc(x, n0[0], CY, 6, "#ffb066");
    if (o > 0.3 && Math.abs(sc) > 0.15) sageata(x, CX - 16, CY - 22 * sc, CX - 16, CY + 22 * sc, "#ffb066", 3);
    const dx = rx - CX, dy = ry - CY, r = Math.hypot(dx, dy), th = Math.acos(Math.min(1, Math.abs(dy) / r)) * 180 / Math.PI, am = em * (dx / r) ** 2 * Math.sqrt(70 / Math.max(70, r)), s = camp(dx, dy, f); ac += (am - ac) * Math.min(1, dt * 6); linie(x, CX, CY, rx, ry, "rgba(255,255,255,.3)", 1.3, true); x.lineCap = "round"; linie(x, rx, ry - 20, rx, ry + 20, "#ffd166", 5); x.lineCap = "butt"; const g = Math.abs(s); disc(x, rx, ry, 9, "#5b4a12"); x.save(); x.globalAlpha = Math.min(1, g * 1.4); x.shadowColor = "#ffe08a"; x.shadowBlur = 22; disc(x, rx, ry, 9, "#fff3c4"); x.restore();
    Z.panou(["Semnalul din receptor", "Сигнал в приёмнике", "The signal in the receiver"], (y, W, H) => { const GX = 16, GW = W - 32, GY = H * 0.42 + 8; linie(y, GX, GY, GX + GW, GY, C.muted, 1.2); y.strokeStyle = "#ffd166"; y.lineWidth = 2.8; y.beginPath(); for (let i = 0; i <= GW; i += 2) { const v = camp(dx, dy, f - i / GW * 14) / 1, Y = GY - v * H * 0.24; i ? y.lineTo(GX + GW - i, Y) : y.moveTo(GX + GW, Y); } y.stroke(); const by = H * 0.80; cutieR(y, GX, by, GW, 20, 6, "#0b1730", C.line); y.fillStyle = "#ffd166"; y.fillRect(GX + 3, by + 3, (GW - 6) * ac, 14); text(y, LX(["puterea semnalului", "сила сигнала", "signal strength"]), W / 2, by - 8, C.ink, "center", INX(12)); });
    Z.r.s.textContent = Math.round(am * 100) + "%"; Z.r.u.textContent = Math.round(th) + "°"; Z.r.d.textContent = fx(r / KM, 1) + UX.m;
    Z.spune(o < 0.25 ? ["<b>Circuit închis: aproape nimic nu pleacă în spațiu.</b> Câmpul electric stă între armături, cel magnetic în bobină, iar curenții din cele două ramuri au sensuri opuse și câmpurile lor se anulează.", "<b>Закрытый контур: в пространство почти ничего не уходит.</b> Электрическое поле остаётся между пластинами, магнитное — в катушке, а токи в двух ветвях противоположны, и их поля гасят друг друга.", "<b>Closed circuit: almost nothing leaves into space.</b> The electric field stays between the plates, the magnetic one in the coil, and the currents in the two branches are opposite, so their fields cancel."]
      : o < 0.85 ? ["<b>Brațele se depărtează, iar liniile de câmp ocupă tot mai mult spațiu.</b> Undele încep să plece. Deschide circuitul până la capăt.", "<b>Плечи расходятся, и линии поля занимают всё больше места.</b> Волны начинают уходить. Раскрой контур до конца.", "<b>The arms move apart and the field lines take up more and more space.</b> Waves start to leave. Open the circuit all the way."]
      : th < 25 ? ["<b>Pe direcția antenei nu se emite aproape nimic.</b> De aceea antenele posturilor de radio sunt verticale: undele pleacă spre orizont, unde sunt ascultătorii.", "<b>Вдоль антенны почти ничего не излучается.</b> Поэтому антенны радиостанций вертикальны: волны уходят к горизонту, где находятся слушатели.", "<b>Almost nothing is emitted along the antenna.</b> That is why radio station antennas are vertical: the waves go towards the horizon, where the listeners are."]
      : r > 190 ? ["<b>Mai departe, semnalul este mai slab.</b> Aceeași energie se răspândește pe o suprafață tot mai mare.", "<b>Чем дальше, тем слабее сигнал.</b> Та же энергия распределяется по всё большей поверхности.", "<b>Farther away the signal is weaker.</b> The same energy spreads over a larger and larger surface."]
      : ["<b>Circuit deschis: a devenit antenă, adică dipol.</b> Emite cel mai puternic perpendicular pe ea. Receptorul pune în mișcare electronii din antena lui în ritmul undei.", "<b>Открытый контур стал антенной, то есть диполем.</b> Сильнее всего он излучает перпендикулярно себе. В приёмнике волна раскачивает электроны антенны в своём ритме.", "<b>Open circuit: it has become an antenna, i.e. a dipole.</b> It emits most strongly perpendicular to itself. In the receiver the wave moves the electrons of the antenna in its own rhythm."]);
  });
};

/* ---------- 3.4 Călătorie prin spectrul undelor electromagnetice ---------- */
S.spectruEM = (el) => {
  const Z0 = [[4.18, ["Unde de frecvență sonoră", "Волны звуковой частоты", "Audio-frequency waves"], "#64748b", ["curentul alternativ din rețea", "переменный ток сети", "the alternating current of the mains"], ["puterea trece prin cabluri, nu prin aer", "энергия идёт по проводам, а не по воздуху", "the power travels in cables, not through the air"], ["o țară întreagă", "целая страна", "a whole country"]],
    [-0.52, ["Unde radio", "Радиоволны", "Radio waves"], "#2563eb", ["curenți rapizi în antene", "быстрые токи в антеннах", "fast currents in antennas"], ["radio, televiziune, telefonie", "радио, телевидение, телефония", "radio, television, telephony"], ["de la o casă la un munte", "от дома до горы", "from a house to a mountain"]],
    [-3, ["Microunde", "Микроволны", "Microwaves"], "#0891b2", ["circuite electronice speciale", "специальные электронные схемы", "special electronic circuits"], ["cuptor, Wi-Fi, radar, satelit", "печь, Wi-Fi, радар, спутник", "oven, Wi-Fi, radar, satellite"], ["o furnică sau o palmă", "муравей или ладонь", "an ant or a palm"]],
    [-6.108, ["Radiația infraroșie", "Инфракрасное излучение", "Infrared radiation"], "#dc2626", ["orice corp cald, și corpul tău", "любое тёплое тело, и твоё тоже", "any warm body, yours too"], ["termoviziune, telecomandă, încălzire", "тепловизор, пульт, обогрев", "thermal imaging, remote control, heating"], ["o bacterie sau un fir de nisip", "бактерия или песчинка", "a bacterium or a grain of sand"]],
    [-6.42, ["Lumina vizibilă", "Видимый свет", "Visible light"], "#16a34a", ["electronii din atomi", "электроны в атомах", "electrons in atoms"], ["vederea, fotografia, fibra optică", "зрение, фотография, оптоволокно", "sight, photography, optical fibre"], ["mai mică decât o bacterie", "меньше бактерии", "smaller than a bacterium"]],
    [-8, ["Radiația ultravioletă", "Ультрафиолетовое излучение", "Ultraviolet radiation"], "#7c3aed", ["Soarele, descărcări în gaze", "Солнце, разряды в газах", "the Sun, discharges in gases"], ["sterilizare, verificarea bancnotelor", "стерилизация, проверка банкнот", "sterilisation, checking banknotes"], ["un virus", "вирус", "a virus"]],
    [-12, ["Radiația X (Röntgen)", "Рентгеновское излучение", "X-rays"], "#475569", ["electroni rapizi frânați de un metal", "быстрые электроны, тормозимые металлом", "fast electrons stopped by a metal"], ["radiografii, controlul bagajelor", "рентгеновские снимки, проверка багажа", "X-ray images, baggage control"], ["un atom", "атом", "an atom"]],
    [-99, ["Radiația gama", "Гамма-излучение", "Gamma radiation"], "#ca8a04", ["nucleele atomilor", "ядра атомов", "atomic nuclei"], ["tratarea tumorilor, sterilizare", "лечение опухолей, стерилизация", "treating tumours, sterilisation"], ["mai mică decât un atom", "меньше атома", "smaller than an atom"]]];
  const RISC = [["fără pericol la distanță", "на расстоянии безопасно", "safe at a distance"], ["fără pericol la distanță de antene", "безопасно вдали от антенн", "safe away from antennas"], ["încălzesc țesuturile: cuptorul lucrează numai închis", "нагревают ткани: печь работает только закрытой", "they heat tissue: the oven works only when closed"], ["arde la intensitate mare", "обжигает при большой интенсивности", "burns at high intensity"], ["nu privi spre Soare sau spre laser", "не смотри на Солнце и на лазер", "do not look at the Sun or into a laser"], ["arde pielea și ochii: cremă, ochelari, umbră", "обжигает кожу и глаза: крем, очки, тень", "burns skin and eyes: cream, glasses, shade"], ["numai la recomandarea medicului, cu protecție", "только по назначению врача, с защитой", "only on a doctor's advice, with protection"], ["foarte periculoasă: pereți groși de plumb sau beton", "очень опасно: толстый свинец или бетон", "very dangerous: thick lead or concrete walls"]];
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: călătorie prin spectru", "Симуляция: путешествие по спектру", "Simulation: a journey through the spectrum"],
    i: ["Trage marcajul alb de-a lungul benzii, de la undele cele mai lungi la cele mai scurte.", "Тяни белую метку вдоль полосы, от самых длинных волн к самым коротким.", "Drag the white marker along the band, from the longest waves to the shortest."],
    alt: ["Banda spectrului electromagnetic, o fotografie pentru fiecare grupă și o undă", "Полоса электромагнитного спектра, фотография для каждой группы и волна", "The band of the electromagnetic spectrum, a photo for each group and a wave"], H: mic0 ? 560 : 420,
    pasi: [["1. Unde radio", "1. Радиоволны", "1. Radio waves"], ["2. Infraroșu", "2. Инфракрасное", "2. Infrared"], ["3. Lumina", "3. Свет", "3. Light"], ["4. Raze X", "4. Рентген", "4. X-rays"]],
    rd: [["l", ["Lungimea de undă", "Длина волны", "Wavelength"]], ["n", ["Frecvența", "Частота", "Frequency"]], ["g", ["Grupa", "Группа", "Group"]]],
    ctl: rng("p", LX(["Poziția în spectru", "Положение в спектре", "Position in the spectrum"]), -60, 140, 0.2, -3) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let ta = null, f = 0; const BX = 14, BW = W - 28, BY = H - 62, X = (g) => BX + (6 - g) / 20 * BW;
  Z.pas((p) => { ta = [-5, 50, 62.6, 100][p]; }); Z.ctl.addEventListener("input", () => { ta = null; }); tragere(Z.P, { start: (a, b) => { ta = null; return b > BY - 30; }, muta: (a) => Z.pune("p", Math.max(-60, Math.min(140, ((a - BX) / BW * 20 - 6) * 10))), lasa: () => {} });
  const cul = (nm) => { const s = (a, b) => Math.max(0, Math.min(1, (nm - a) / (b - a))); return nm < 380 ? [120, 40, 200] : nm < 440 ? [Math.round(150 * (1 - s(380, 440)) + 40), 30, 255] : nm < 490 ? [20, Math.round(200 * s(440, 490) + 40), 255] : nm < 560 ? [Math.round(140 * s(510, 560)), 235, Math.round(255 * (1 - s(490, 520)))] : nm < 590 ? [Math.round(140 + 115 * s(560, 585)), 235, 0] : nm < 640 ? [255, Math.round(220 * (1 - s(590, 640))), 0] : [235, 20, 20]; };
  const lungime = (l) => { const u = [[1e3, ["km", "км", "km"]], [1, ["m", "м", "m"]], [1e-2, ["cm", "см", "cm"]], [1e-3, ["mm", "мм", "mm"]], [1e-6, ["μm", "мкм", "μm"]], [1e-9, ["nm", "нм", "nm"]], [1e-12, ["pm", "пм", "pm"]], [0, ["pm", "пм", "pm"]]].find(([k]) => l >= k * 0.9995), k = u[0] || 1e-12, v = l / k; return (v >= 100 ? String(Math.round(v)) : sci(v, v < 0.1 ? 3 : v < 10 ? 2 : 1)) + " " + LX(u[1]); };
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = Z.v("p"), d = ta - v; Z.pune("p", v + Math.sign(d) * Math.min(Math.abs(d), Math.max(0.2, dt * 60))); if (Math.abs(d) < 0.3) ta = null; } const lg = -Z.v("p") / 10, l = Math.pow(10, lg), g = Z0.findIndex((q) => lg > q[0]), G = Z0[g], nu = 3e8 / l, eg = Math.floor(Math.log10(nu) + 1e-9), mg = nu / Math.pow(10, eg); Z.val("p", ""); f += dt * 3;
    x.clearRect(0, 0, W, H); const im = genPoza("spf"), pw = mic0 ? W - 28 : 330, ph = pw * 270 / 480, px = 14, py = 14; if (im.complete && im.naturalWidth) { x.save(); x.beginPath(); x.roundRect(px, py, pw, ph, 12); x.clip(); x.drawImage(im, (g % 2) * 480 + 2, Math.floor(g / 2) * 270 + 2, 476, 266, px, py, pw, ph); x.restore(); } cutieR(x, px, py, pw, ph, 12, null, G[2]);
    const tx = mic0 ? 14 : pw + 34, tw = mic0 ? W - 28 : W - pw - 48; let ty = mic0 ? py + ph + 26 : 34; text(x, LX(G[1]), tx, ty, "#fff", "left", INX(mic0 ? 17 : 19, 900));
    const rand = (t, v) => { text(x, LX(t), tx, ty += 23, C.muted, "left", INX(12, 700)); const c = LX(v).split(" "); let s = ""; x.font = INX(13.5, 700); ty += 1; for (const w of c) { if (x.measureText(s + w).width > tw) { text(x, s, tx, ty += 16, "#e8f0ff", "left", INX(13.5, 700)); s = ""; } s += w + " "; } text(x, s, tx, ty += 16, "#e8f0ff", "left", INX(13.5, 700)); };
    rand(["Sursa", "Источник", "Source"], G[3]); rand(["Folosire", "Применение", "Use"], G[4]); if (!mic0) rand(["Lungimea de undă, cât", "Длина волны как", "Wavelength about the size of"], G[5]); rand(["Pericol", "Опасность", "Danger"], RISC[g]);
    /* unda: cu cât λ e mai mică, cu atât e mai deasă */
    const wy = BY - 66, L0 = Math.max(6.5, 150 * Math.pow(0.80, (6 - lg))), col = g === 4 ? `rgb(${cul(l * 1e9).join(",")})` : G[2]; x.strokeStyle = g === 6 ? "#cbd5e1" : col; x.lineWidth = 3; x.beginPath(); for (let a = 0; a <= BW; a += 0.5) { const Y = wy - 17 * Math.sin(PI2 * a / L0 - f); a ? x.lineTo(BX + a, Y) : x.moveTo(BX, Y); } x.stroke();
    Z0.forEach((q, i) => { const a = X(i ? Z0[i - 1][0] : 6), b = X(Math.max(-14, q[0])); if (i === 4) { for (let u = Math.floor(a); u <= b; u++) { x.fillStyle = `rgb(${cul(Math.pow(10, 6 - (u - BX) / BW * 20) * 1e9).join(",")})`; x.fillRect(u, BY, 1.5, 34); } x.fillRect(a, BY, b - a, 0); } else { x.fillStyle = q[2]; x.fillRect(a, BY, b - a + 0.5, 34); } }); const va = X(-6.108), vb = X(-6.42), gr = x.createLinearGradient(va, 0, vb, 0); [[0, "#e11d1d"], [0.35, "#facc15"], [0.6, "#22c55e"], [0.85, "#2563eb"], [1, "#7c3aed"]].forEach(([p, c]) => gr.addColorStop(p, c)); x.fillStyle = gr; x.fillRect(va, BY - 4, vb - va, 42);
    const et = [["sonoră", "звук.", "audio"], ["radio", "радио", "radio"], ["micro", "микро", "micro"], ["IR", "ИК", "IR"], null, ["UV", "УФ", "UV"], ["X", "X", "X"], ["γ", "γ", "γ"]]; et.forEach((t, i) => { if (!t) return; const a = X(i ? Z0[i - 1][0] : 6), b = X(Math.max(-14, Z0[i][0])); text(x, LX(t), (a + b) / 2, BY + 23, "#fff", "center", INX(mic0 ? 10.5 : 14, 800)); }); for (let e = 4; e >= (mic0 ? -8 : -12); e -= mic0 ? 4 : 2) { linie(x, X(e), BY + 34, X(e), BY + 40, C.muted, 1.5); text(x, "10", X(e) - 5, BY + 55, C.ink, "center", INX(11, 700)); text(x, String(e).replace("-", "−"), X(e) + 8, BY + 49, C.ink, "center", INX(9, 700)); } text(x, LX(["λ, m", "λ, м", "λ, m"]), W - 12, BY + 55, C.ink, "right", INX(11, 700));
    const mx = X(lg); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(mx - 9, BY - 16); x.lineTo(mx + 9, BY - 16); x.lineTo(mx, BY - 3); x.closePath(); x.fill(); linie(x, mx, BY - 6, mx, BY + 38, "#fff", 3);
    Z.r.l.textContent = lungime(l); Z.r.n.innerHTML = (eg >= 3 ? `${sci(mg, 1)}·10<sup>${eg}</sup>` : String(Math.round(nu))) + LX([" Hz", " Гц", " Hz"]); Z.r.g.textContent = LX(G[1]);
    Z.spune(g === 4 ? ["<b>Ochiul vede numai această fâșie foarte îngustă.</b> Roșul are unda cea mai lungă, violetul cea mai scurtă. Restul spectrului îl „vedem” doar cu aparate.", "<b>Глаз видит только эту очень узкую полоску.</b> У красного самая длинная волна, у фиолетового самая короткая. Остальной спектр мы «видим» лишь приборами.", "<b>The eye sees only this very narrow strip.</b> Red has the longest wave, violet the shortest. We can “see” the rest of the spectrum only with instruments."]
      : g > 4 ? ["<b>Frecvență foarte mare: radiația poate strica celulele vii.</b> Cu cât unda este mai scurtă, cu atât pătrunde mai adânc și cere protecție mai bună.", "<b>Очень большая частота: излучение может повреждать живые клетки.</b> Чем короче волна, тем глубже она проникает и тем лучшая защита нужна.", "<b>Very high frequency: the radiation can damage living cells.</b> The shorter the wave, the deeper it penetrates and the better the protection needed."]
      : ["<b>Toate sunt unde de același fel și merg prin vid cu aceeași viteză, 3·10⁸ m/s.</b> Diferă numai frecvența, deci și lungimea de undă. Limitele dintre grupe sunt convenționale.", "<b>Все эти волны одной природы и идут в вакууме с одной скоростью 3·10⁸ м/с.</b> Различается только частота, а значит, и длина волны. Границы между группами условны.", "<b>They are all waves of the same kind and travel in vacuum at the same speed, 3·10⁸ m/s.</b> Only the frequency differs, and so does the wavelength. The limits between the groups are conventional."]);
  });
};

/* ---------- 3.5 Modularea și demodularea ---------- */
S.modulareU = (el) => {
  const Z = schela(el, { t: ["Simulare: cum călătorește vocea pe o undă radio", "Симуляция: как голос едет на радиоволне", "Simulation: how a voice rides on a radio wave"],
    i: ["Trage curba albastră a sunetului: în sus sau în jos schimbi tăria, spre stânga sau spre dreapta schimbi înălțimea.", "Тяни синюю кривую звука: вверх и вниз меняется громкость, влево и вправо — высота.", "Drag the blue sound curve: up or down changes the loudness, left or right changes the pitch."],
    alt: ["Patru grafice: sunetul, unda purtătoare, unda emisă și semnalul detectat", "Четыре графика: звук, несущая волна, излучаемая волна и принятый сигнал", "Four graphs: the sound, the carrier wave, the emitted wave and the detected signal"], H: 440,
    pasi: [["1. Numai purtătoarea", "1. Только несущая", "1. Carrier only"], ["2. Modulare AM", "2. Модуляция AM", "2. AM modulation"], ["3. Modulare FM", "3. Модуляция FM", "3. FM modulation"], ["4. Detectare", "4. Детектирование", "4. Detection"]],
    rd: [["t", ["Tipul", "Тип", "Type"]], ["c", ["Ce se schimbă la unda purtătoare", "Что меняется у несущей", "What changes in the carrier"]]],
    ctl: rng("a", LX(["Tăria sunetului, %", "Громкость, %", "Loudness, %"]), 0, 100, 1, 70) + rng("n", LX(["Înălțimea sunetului, Hz", "Высота звука, Гц", "Pitch, Hz"]), 200, 1000, 10, 400) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let mod = 0, det = 0, t = 0, pr = null; const GX = Z.mic ? 12 : 128, GW = W - GX - 12, RH = (H - 12) / 4, FC = 34;
  Z.pas((p) => { mod = [0, 1, 2, 1][p]; det = p === 3 ? 1 : 0; if (p === 0) Z.pune("a", 0); else if (Z.v("a") < 20) Z.pune("a", 70); }); tragere(Z.P, { start: (a, b) => { if (b > RH + 8) return false; pr = [a, b, Z.v("a"), Z.v("n")]; if (!mod) mod = 1; return true; }, muta: (a, b) => { Z.pune("a", Math.round(Math.max(0, Math.min(100, pr[2] + (pr[1] - b) * 1.2)))); Z.pune("n", Math.round(Math.max(200, Math.min(1000, pr[3] - (pr[0] - a) * -2)) / 10) * 10); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    t += dt * 0.12; const A = Z.v("a") / 100, n = Z.v("n") / 200, sun = (u) => A * (0.8 * Math.sin(PI2 * n * u) + 0.2 * Math.sin(PI2 * 2 * n * u + 1)), Asun = (u) => -A * (0.8 * Math.cos(PI2 * n * u) / (PI2 * n) + 0.1 * Math.cos(PI2 * 2 * n * u + 1) / (PI2 * n)); Z.val("a", String(Z.v("a"))); Z.val("n", String(Z.v("n")));
    const pur = (u) => Math.sin(PI2 * FC * u), em = (u) => (mod === 1 ? (1 + 0.85 * sun(u)) / 1.85 * pur(u) : mod === 2 ? 0.8 * Math.sin(PI2 * FC * u + 0.62 * PI2 * FC * Asun(u)) : 0.8 * pur(u));
    const R = [["#7ee0f5", ["Sunetul", "Звук", "The sound"], ["frecvență joasă", "низкая частота", "low frequency"], sun], ["#94a3b8", ["Purtătoarea", "Несущая", "The carrier"], ["frecvență înaltă", "высокая частота", "high frequency"], (u) => 0.8 * pur(u)], ["#ffb066", ["Unda emisă", "Излучаемая волна", "Emitted wave"], mod === 1 ? ["AM: amplitudine", "AM: амплитуда", "AM: amplitude"] : mod === 2 ? ["FM: frecvență", "FM: частота", "FM: frequency"] : ["nemodulată", "без модуляции", "not modulated"], em], ["#5fe39a", ["După detectare", "После детектора", "After detection"], ["diodă + condensator", "диод + конденсатор", "diode + capacitor"], null]];
    x.clearRect(0, 0, W, H); R.forEach(([c, t1, t2, fn], k) => { const Y0 = 6 + RH * k, m = Z.mic ? 24 : 0, Y = Y0 + m + (RH - m) / 2, a = (RH - m) * 0.40; if (k) linie(x, 8, Y0, W - 8, Y0, C.line, 1); if (Z.mic) { text(x, LX(t1), 12, Y0 + 18, c, "left", INX(13, 800)); text(x, LX(t2), W - 12, Y0 + 18, C.muted, "right", INX(11, 600)); } else { text(x, LX(t1), 12, Y - 4, c, "left", INX(14, 800)); text(x, LX(t2), 12, Y + 14, C.muted, "left", INX(11, 600)); } linie(x, GX, Y, GX + GW, Y, "rgba(255,255,255,.18)", 1);
      const cv = (g, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); for (let i = 0; i <= GW * 2; i++) { const v = Y - a * g(i / 2 / GW - t); i ? x.lineTo(GX + i / 2, v) : x.moveTo(GX, v); } x.stroke(); };
      if (fn) { x.globalAlpha = k === 3 && !det ? 0.3 : 1; cv(fn, c, k === 0 ? 3 : 1.7); if (k === 2 && mod === 1) { x.setLineDash([5, 5]); cv((u) => (1 + 0.85 * sun(u)) / 1.85, "#7ee0f5", 1.8); x.setLineDash([]); } x.globalAlpha = 1; } else if (det) { cv((u) => Math.max(0, em(u)) * 2 - 0.9, "rgba(255,176,102,.45)", 1.2); cv((u) => (1 + 0.85 * sun(u)) / 1.85 * 2 - 0.95 , c, 3.2); } else text(x, LX(["apasă pasul 4", "нажми шаг 4", "press step 4"]), GX + GW / 2, Y + 5, C.muted, "center", INX(13, 600)); });
    Z.r.t.textContent = mod === 1 ? "AM" : mod === 2 ? "FM" : LX(["fără modulare", "без модуляции", "no modulation"]); Z.r.c.textContent = mod === 1 ? LX(["amplitudinea", "амплитуда", "the amplitude"]) : mod === 2 ? LX(["frecvența", "частота", "the frequency"]) : LX(["nimic", "ничего", "nothing"]);
    Z.spune(det ? ["<b>Dioda taie jumătatea negativă, iar condensatorul netezește vârfurile.</b> Rămâne curba verde, copia sunetului de la început: ea pune în mișcare membrana căștilor.", "<b>Диод срезает отрицательную половину, а конденсатор сглаживает пики.</b> Остаётся зелёная кривая, копия исходного звука: она приводит в движение мембрану наушников.", "<b>The diode cuts off the negative half and the capacitor smooths the peaks.</b> The green curve remains, a copy of the original sound: it moves the membrane of the headphones."]
      : mod === 1 ? ["<b>AM: sunetul schimbă amplitudinea undei purtătoare.</b> Vârfurile undei emise desenează exact forma sunetului. Paraziții de la fulgere schimbă și ei amplitudinea, de aceea AM pârâie.", "<b>AM: звук меняет амплитуду несущей.</b> Вершины излучаемой волны точно повторяют форму звука. Помехи от молний тоже меняют амплитуду, поэтому AM трещит.", "<b>AM: the sound changes the amplitude of the carrier.</b> The peaks of the emitted wave trace the exact shape of the sound. Interference from lightning also changes the amplitude, so AM crackles."]
      : mod === 2 ? ["<b>FM: sunetul schimbă frecvența, iar amplitudinea rămâne constantă.</b> Unde sunetul este în vârf, unda este mai deasă. Paraziții nu contează, de aceea FM sună curat.", "<b>FM: звук меняет частоту, амплитуда постоянна.</b> Там, где звук на вершине, волна чаще. Помехи не важны, поэтому FM звучит чисто.", "<b>FM: the sound changes the frequency and the amplitude stays constant.</b> Where the sound peaks, the wave is denser. Interference does not matter, so FM sounds clean."]
      : ["<b>Unda purtătoare singură nu spune nimic: la radio s-ar auzi liniște.</b> Sunetul are frecvență joasă și nu poate fi emis direct de o antenă, de aceea îl „așezăm” pe o undă de frecvență înaltă.", "<b>Сама несущая ничего не сообщает: в приёмнике была бы тишина.</b> Частота звука мала, и антенна не может излучить его напрямую, поэтому его «сажают» на волну высокой частоты.", "<b>The carrier alone says nothing: the radio would be silent.</b> Sound has a low frequency and an antenna cannot emit it directly, so we “load” it onto a high-frequency wave."]);
  });
};

/* ---------- 3.5 Radarul ---------- */
S.radarU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: radarul măsoară distanța", "Симуляция: радар измеряет расстояние", "Simulation: the radar measures distance"],
    i: ["Trage avionul pe cer. Radarul trimite un impuls și măsoară după cât timp se întoarce ecoul. Timpul este încetinit de 5000 de ori.", "Тяни самолёт по небу. Радар посылает импульс и измеряет, через какое время вернётся эхо. Время замедлено в 5000 раз.", "Drag the plane across the sky. The radar sends a pulse and measures how long the echo takes to return. Time is slowed down 5000 times."],
    alt: ["O stație radar, un avion, impulsul trimis și ecoul; dedesubt, ecranul cu cele două semnale", "Радиолокатор, самолёт, посланный импульс и эхо; ниже экран с двумя сигналами", "A radar station, a plane, the pulse sent and the echo; below, the screen with the two signals"], H: mic0 ? 350 : 470,
    pasi: [["1. Aproape", "1. Близко", "1. Near"], ["2. Departe", "2. Далеко", "2. Far"], ["3. Avionul zboară", "3. Самолёт летит", "3. The plane flies"], ["4. Cerul gol", "4. Пустое небо", "4. Empty sky"]],
    rd: [["t", ["Timpul dus-întors", "Время туда и обратно", "Round-trip time"]], ["d", ["Distanța d = ct/2", "Расстояние d = ct/2", "Distance d = ct/2"]]],
    ctl: rng("d", LX(["Distanța până la avion, km", "Расстояние до самолёта, км", "Distance to the plane, km"]), 25, 90, 1, 60) });
  const { x, C, W, H } = Z, s = W / 1344, HI = 756 * s, A = [372 * s, 240 * s], KM = 9.6 * s; Z.P.c.style.maxHeight = "none"; let un = -0.02, fly = false, gol = false, ta = null, ph = 0, urma = [];
  const cat = () => Z.v("d"); Z.pas((p) => { fly = p === 2; gol = p === 3; ta = p === 0 ? 32 : p === 1 ? 80 : null; un = -0.02; if (fly) Z.pune("d", 88); }); Z.ctl.addEventListener("input", () => { ta = null; fly = false; gol = false; });
  tragere(Z.P, { start: (a, b) => { const d = cat() * KM, px = A[0] + d * Math.cos(un), py = A[1] + d * Math.sin(un); if (Math.hypot(a - px, b - py) > 70 * Math.max(0.6, W / 640)) return false; ta = null; fly = false; gol = false; return true; }, muta: (a, b) => { un = Math.max(-0.35, Math.min(0.35, Math.atan2(b - A[1], a - A[0]))); Z.pune("d", Math.round(Math.max(25, Math.min(90, Math.hypot(a - A[0], b - A[1]) / KM)))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = cat(), e = ta - v; Z.pune("d", v + Math.sign(e) * Math.min(Math.abs(e), Math.max(1, dt * 60))); if (Math.abs(e) < 1) ta = null; } if (fly) { fly = fly === true ? 88 : fly; fly -= dt * 5; if (fly < 27) fly = 88; Z.pune("d", Math.round(fly)); } const d = fly && fly !== true ? fly : cat(), T = 4.0; Z.val("d", String(Math.round(d)));
    ph += dt; if (ph > T) ph -= T; const r = ph * 60, dus = r < d || gol, ec = !gol && r >= d && r < 2 * d, px = A[0] + d * KM * Math.cos(un), py = A[1] + d * KM * Math.sin(un);
    x.clearRect(0, 0, W, H); x.fillStyle = "#0b1730"; x.fillRect(0, HI, W, H - HI); const im = genPoza("rad"), av = genPoza("avi"); x.save(); x.beginPath(); x.rect(0, 0, W, HI); x.clip(); if (im.complete && im.naturalWidth) x.drawImage(im, 0, 0, W, HI);
    if (!gol && av.complete && av.naturalWidth) { const w = 230 * s * (1.25 - d / 180), h = w * av.height / av.width; x.drawImage(av, px - w * 0.08, py - h * 0.45, w, h); }
    const arc = (cx, cy, R, a, col, al) => { x.save(); x.globalAlpha = al; x.strokeStyle = col; for (let k = 0; k < 3; k++) { const q = R - k * 7 * Math.max(0.6, W / 640); if (q < 4) continue; x.lineWidth = 3.2 - k * 0.7; x.beginPath(); x.arc(cx, cy, q, a - 0.24, a + 0.24); x.stroke(); } x.restore(); };
    if (dus && r < 110) arc(A[0], A[1], r * KM, un, "#fff36b", 1); if (ec) { const q = (r - d) * KM; arc(px, py, q + 8, un + Math.PI, "#ff5a5a", Math.max(0.35, 1 - (r - d) / 200)); if (r - d < 8) { x.save(); x.globalAlpha = 1 - (r - d) / 8; disc(x, px, py, 16 * W / 640, "#fff"); x.restore(); } }
    if (!gol) { x.save(); x.setLineDash([6, 6]); linie(x, A[0], A[1], px, py, "rgba(255,255,255,.75)", 1.6); x.restore(); etX(x, "d = " + Math.round(d) + LX([" km", " км", " km"]), (A[0] + px) / 2, (A[1] + py) / 2 - 12, "#fff", "center", INX(mic0 ? 13 : 16, 900)); } x.restore();
    /* ecranul: impulsul trimis și ecoul pe aceeași axă a timpului */
    const GX = mic0 ? 14 : 24, GW = W - 2 * GX, Y = H - 30, us = (r) => GX + r / 200 * GW; linie(x, GX, Y, GX + GW, Y, "#5fe39a", 1.4); for (let k = 0; k <= (mic0 ? 400 : 600); k += mic0 ? 200 : 100) { const X = us(k * 0.3); linie(x, X, Y, X, Y + 6, C.muted, 1.4); text(x, String(k), X, Y + 20, C.ink, k ? "center" : "left", INX(11, 600)); } text(x, LX(["t, μs", "t, мкс", "t, μs"]), W - GX, Y + 20, C.ink, "right", INX(11, 700));
    x.strokeStyle = "#5fe39a"; x.lineWidth = 2.6; x.beginPath(); const hm = H - HI - 58; for (let i = 0; i <= GW; i++) { const q = i / GW * 200; let v = q <= r ? Math.exp(-(((q - 3) / 1.6) ** 2)) : 0; if (!gol && q <= r) v += 0.55 * Math.exp(-(((q - 2 * d) / 1.6) ** 2)); i ? x.lineTo(GX + i, Y - v * hm) : x.moveTo(GX, Y); } x.stroke(); etX(x, LX(["trimis", "послан", "sent"]), us(3) + 12, Y - hm + 6, "#fff36b", "left", INX(12, 800)); if (!gol && r > 2 * d) etX(x, LX(["ecoul", "эхо", "echo"]), Math.min(us(2 * d), W - 40), Y - hm * 0.55 - 8, "#ff8a7e", "center", INX(12, 800)); linie(x, us(Math.min(200, r)), HI + 8, us(Math.min(200, r)), Y, "rgba(255,255,255,.35)", 1.3);
    Z.r.t.textContent = gol ? "–" : String(Math.round(2 * d / 0.3)) + LX([" μs", " мкс", " μs"]); Z.r.d.textContent = gol ? LX(["nu este niciun ecou", "эха нет", "no echo"]) : Math.round(d) + LX([" km", " км", " km"]);
    Z.spune(gol ? ["<b>Niciun ecou: unda nu a întâlnit nimic și pleacă mai departe.</b> Pe ecran rămâne doar impulsul trimis.", "<b>Эха нет: волна ничего не встретила и ушла дальше.</b> На экране только посланный импульс.", "<b>No echo: the wave met nothing and went on.</b> Only the pulse sent remains on the screen."]
      : fly ? ["<b>Avionul se apropie, iar ecoul vine tot mai repede.</b> Din două măsurări succesive radarul află și viteza avionului.", "<b>Самолёт приближается, и эхо приходит всё раньше.</b> По двум последовательным измерениям радар находит и скорость самолёта.", "<b>The plane is approaching and the echo comes back sooner and sooner.</b> From two successive measurements the radar also finds the speed of the plane."]
      : ["<b>Unda merge până la avion și înapoi, deci parcurge 2d.</b> Din timpul măsurat și viteza luminii aflăm distanța: d = ct/2. Pentru fiecare kilometru ecoul întârzie aproape 7 μs.", "<b>Волна идёт до самолёта и обратно, то есть проходит 2d.</b> По измеренному времени и скорости света находим расстояние: d = ct/2. На каждый километр эхо запаздывает почти на 7 мкс.", "<b>The wave travels to the plane and back, so it covers 2d.</b> From the measured time and the speed of light we find the distance: d = ct/2. For every kilometre the echo is delayed by almost 7 μs."]);
  });
};

/* ---------- 3.5 Acordarea radioului ---------- */
S.acordRadio = (el) => {
  const ST = [[0.65, ["Știri", "Новости", "News"], "#7ee0f5"], [0.9, ["Muzică", "Музыка", "Music"], "#ffd166"], [1.2, ["Teatru", "Театр", "Drama"], "#ff9ac1"], [1.45, ["Sport", "Спорт", "Sport"], "#5fe39a"]], LH = 2e-4;
  const Z = schela(el, { t: ["Simulare: caută un post de radio", "Симуляция: найди радиостанцию", "Simulation: find a radio station"],
    i: ["Rotește butonul din dreapta al aparatului sau trage acul de pe scală. Butonul schimbă capacitatea condensatorului.", "Крути правую ручку приёмника или тяни стрелку по шкале. Ручка меняет ёмкость конденсатора.", "Turn the right-hand knob of the radio or drag the needle on the scale. The knob changes the capacitance of the capacitor."],
    alt: ["Un aparat de radio vechi cu scală și ac și curba de rezonanță a circuitului", "Старый радиоприёмник со шкалой и стрелкой и резонансная кривая контура", "An old radio with a scale and a needle, and the resonance curve of the circuit"], H: 360, panou: 210,
    pasi: [["1. Știri", "1. Новости", "1. News"], ["2. Muzică", "2. Музыка", "2. Music"], ["3. Între posturi", "3. Между станциями", "3. Between stations"], ["4. Sport", "4. Спорт", "4. Sport"]],
    rd: [["n", ["Frecvența circuitului", "Частота контура", "Frequency of the circuit"]], ["l", ["Lungimea de undă", "Длина волны", "Wavelength"]], ["p", ["Se aude", "Слышно", "You hear"]]],
    ctl: rng("C", LX(["Capacitatea C, pF", "Ёмкость C, пФ", "Capacitance C, pF"]), 50, 420, 0.5, 200) });
  const { x, C } = Z, SX = 420, SY = 110, k0 = 390 / 680, DA = [[568, 479], [824, 507], [820, 591], [568, 549]].map(([a, b]) => [(a - SX) * k0, (b - SY) * k0]), KN = [(857 - SX) * k0, (561 - SY) * k0], nuC = (c) => 1 / (PI2 * Math.sqrt(LH * c * 1e-12)) / 1e6, cN = (n) => 1e12 / (LH * (PI2 * n * 1e6) ** 2), fr0 = (n) => (n - 0.53) / (1.62 - 0.53); let ta = null, pr = null, t = 0; const unde = [];
  Z.pas((p) => { ta = [0.65, 0.9, 1.05, 1.45][p]; }); Z.ctl.addEventListener("input", () => { ta = null; }); const pn = (n) => Z.pune("C", Math.max(50, Math.min(420, Math.round(cN(n) * 2) / 2)));
  tragere(Z.P, { start: (a, b) => { ta = null; if (Math.hypot(a - KN[0], b - KN[1]) < 34) { pr = ["k", Math.atan2(b - KN[1], a - KN[0]), nuC(Z.v("C"))]; return true; } if (a > DA[0][0] - 8 && a < DA[1][0] + 8 && b > DA[0][1] - 12 && b < DA[2][1] + 14) { pr = ["d"]; return true; } return false; }, muta: (a, b) => { if (pr[0] === "d") pn(0.53 + 1.09 * Math.max(0, Math.min(1, (a - DA[0][0]) / (DA[1][0] - DA[0][0])))); else { const u = Math.atan2(b - KN[1], a - KN[0]); let d = u - pr[1]; d -= PI2 * Math.round(d / PI2); pr[1] = u; pr[2] = Math.max(0.55, Math.min(1.59, pr[2] + d * 0.09)); pn(pr[2]); } }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    let n = nuC(Z.v("C")); if (ta !== null) { const d = ta - n; n += Math.sign(d) * Math.min(Math.abs(d), dt * 0.45); pn(n); if (Math.abs(d) < 0.002) { pn(ta); ta = null; } } Z.val("C", fx(Z.v("C"), 1)); const rs = (f, f0) => 1 / Math.sqrt(1 + (45 * (f / f0 - f0 / f)) ** 2), au = ST.map((s) => rs(s[0], n)), b = au.indexOf(Math.max(...au)), tare = au[b] > 0.55 ? au[b] : 0; t += dt;
    x.clearRect(0, 0, Z.W, Z.H); const im = genPoza("rdo"); if (im.complete && im.naturalWidth) x.drawImage(im, SX, SY, 680, 628, 0, 0, 390, 360);
    /* scala luminată, cifrele și acul */
    x.save(); x.fillStyle = `rgba(255,214,120,${0.35 + 0.3 * tare})`; x.beginPath(); DA.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.fill(); const pct = (u, v) => { const a = [DA[0][0] + (DA[1][0] - DA[0][0]) * u, DA[0][1] + (DA[1][1] - DA[0][1]) * u], c = [DA[3][0] + (DA[2][0] - DA[3][0]) * u, DA[3][1] + (DA[2][1] - DA[3][1]) * u]; return [a[0] + (c[0] - a[0]) * v, a[1] + (c[1] - a[1]) * v]; }; for (let f = 0.6; f < 1.61; f += 0.1) { const u = fr0(f), a = pct(u, 0.62), c = pct(u, 0.85); linie(x, ...a, ...c, "#3b2410", 1.4); } [0.6, 0.8, 1, 1.2, 1.4].forEach((f) => { const p = pct(fr0(f) * 0.96 + 0.02, 0.46); text(x, fx(f, 1), p[0], p[1], "#3b2410", "center", INX(10.5, 800)); }); linie(x, ...pct(fr0(n), 0.02), ...pct(fr0(n), 0.98), "#dc2626", 3); x.restore();
    const un = -fr0(n) * 4.6 + 3.9; linie(x, KN[0], KN[1], KN[0] + 13 * Math.cos(-un), KN[1] + 13 * Math.sin(-un), "#ffe9b0", 3); x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 1.6; x.setLineDash([4, 4]); x.beginPath(); x.arc(KN[0], KN[1], 19, 0, PI2); x.stroke(); x.setLineDash([]);
    if (tare) { const cx = 145, cy = 128; for (let k = 0; k < 4; k++) { const q = (t * 0.7 + k / 4) % 1; x.strokeStyle = ST[b][2]; x.globalAlpha = (1 - q) * tare; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, 20 + q * 95, 12 + q * 52, 0, 0, PI2); x.stroke(); } x.globalAlpha = 1; etX(x, LX(ST[b][1]), cx, cy + 7, "#fff", "center", INX(20, 900)); } else { for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`; x.fillRect(75 + Math.random() * 145, 95 + Math.random() * 66, 2, 2); } etX(x, LX(["hâșâit", "шипение", "hiss"]), 145, 134, "#cbd5e1", "center", INX(16, 800)); }
    Z.panou(["Curba de rezonanță a circuitului", "Резонансная кривая контура", "Resonance curve of the circuit"], (y, W, H) => { const GX = 16, GW = W - 32, Y = H - 44, h = Y - 62, X = (f) => GX + fr0(f) * GW; ST.forEach((s, i) => { linie(y, X(s[0]), Y, X(s[0]), Y - h * 0.9, s[2], 2, true); x.globalAlpha = 0.25 + 0.75 * au[i]; disc(y, X(s[0]), Y - h * 0.9 * au[i], 6, s[2]); x.globalAlpha = 1; text(y, LX(s[1]), X(s[0]), 50, s[2], "center", INX(11.5, 800)); }); y.strokeStyle = "#fff"; y.lineWidth = 2.6; y.beginPath(); for (let i = 0; i <= GW; i++) { const v = rs(0.53 + 1.09 * i / GW, n); i ? y.lineTo(GX + i, Y - h * 0.9 * v) : y.moveTo(GX, Y - h * 0.9 * v); } y.stroke(); linie(y, GX, Y, GX + GW, Y, C.muted, 1.3); [0.6, 0.8, 1, 1.2, 1.4, 1.6].forEach((f) => text(y, fx(f, 1), X(f), Y + 17, C.ink, "center", INX(11, 600))); text(y, LX(["ν, MHz", "ν, МГц", "ν, MHz"]), W - 12, Y + 34, C.ink, "right", INX(11, 700)); });
    Z.r.n.textContent = fx(n, 3) + LX([" MHz", " МГц", " MHz"]); Z.r.l.textContent = Math.round(300 / n) + UX.m; Z.r.p.textContent = tare ? LX(ST[b][1]) : LX(["numai zgomot", "только шум", "only noise"]);
    Z.spune(tare ? ["<b>Rezonanță: frecvența circuitului este egală cu frecvența postului.</b> Antena prinde toate posturile deodată, dar numai unul dă în circuit un curent mare. Celelalte sunt sub curbă și nu se aud.", "<b>Резонанс: частота контура равна частоте станции.</b> Антенна ловит все станции сразу, но только одна создаёт в контуре большой ток. Остальные под кривой и не слышны.", "<b>Resonance: the frequency of the circuit equals that of the station.</b> The antenna picks up all the stations at once, but only one produces a large current in the circuit. The others are under the curve and are not heard."]
      : ["<b>Circuitul nu este acordat pe niciun post.</b> Rotește butonul: când schimbi capacitatea, se schimbă frecvența ν = 1/(2π√(LC)) și curba albă se mută de-a lungul axei.", "<b>Контур не настроен ни на одну станцию.</b> Поверни ручку: меняется ёмкость, а с ней частота ν = 1/(2π√(LC)), и белая кривая сдвигается вдоль оси.", "<b>The circuit is not tuned to any station.</b> Turn the knob: when you change the capacitance, the frequency ν = 1/(2π√(LC)) changes and the white curve moves along the axis."]);
  });
};

/* ---------- Lumina: culoarea unei lungimi de undă (nm) și compunerea mai multora ---------- */
const culL = (nm) => { let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; const f = nm < 420 ? 0.35 + 0.65 * (nm - 380) / 40 : nm > 700 ? 0.35 + 0.65 * (780 - nm) / 80 : 1; return [r * f, g * f, b * f]; };
const ALB = Array.from({ length: 21 }, (_, i) => 400 + i * 15), ALBS = ALB.reduce((a, l) => culL(l).map((v, k) => v + a[k]), [0, 0, 0]);
/* fn(λ) = intensitatea 0…1; întoarce [r, g, b] 0…255 pentru lumina albă sau pentru o singură culoare */
const compL = (alb, nm, fn) => { let c; if (alb) { c = [0, 0, 0]; for (const l of ALB) { const w = fn(l), q = culL(l); c[0] += w * q[0]; c[1] += w * q[1]; c[2] += w * q[2]; } c = c.map((v, k) => v / ALBS[k]); } else { const w = fn(nm); c = culL(nm).map((v) => v * w); } return c.map((v) => 255 * Math.pow(Math.max(0, Math.min(1, v)), 0.6)); };
const rgbL = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(",")},${a})`;
const cssL = (alb, nm, a = 1) => (alb ? `rgba(255,255,255,${a})` : rgbL(culL(nm).map((v) => 255 * Math.pow(v, 0.6)), a));
const tampon = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), d = x.createImageData(w, h); return { c, w, h, d: d.data, gata: () => { x.putImageData(d, 0, 0); return c; } }; };
const numeCul = (nm) => LX(nm < 450 ? ["violet", "фиолетовый", "violet"] : nm < 480 ? ["indigo", "синий", "indigo"] : nm < 500 ? ["albastru", "голубой", "blue"] : nm < 560 ? ["verde", "зелёный", "green"] : nm < 590 ? ["galben", "жёлтый", "yellow"] : nm < 620 ? ["oranj", "оранжевый", "orange"] : ["roșu", "красный", "red"]);
const U_ = { nm: LX([" nm", " нм", " nm"]), um: LX([" μm", " мкм", " μm"]), mm: LX([" mm", " мм", " mm"]), m: LX([" m", " м", " m"]) };

/* ---------- 3.6 Corpusculi sau unde? ---------- */
S.naturaLuminii = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: corpusculi sau unde?", "Симуляция: частицы или волны?", "Simulation: particles or waves?"],
    i: ["Trage în sus sau în jos una dintre fante ca să schimbi distanța dintre ele. Compară ce prezice fiecare teorie cu ce arată experimentul.", "Тяни одну из щелей вверх или вниз, чтобы изменить расстояние между ними. Сравни предсказания теорий с опытом.", "Drag one of the slits up or down to change the distance between them. Compare what each theory predicts with what the experiment shows."],
    alt: ["Două fante într-un perete, particule sau unde care trec prin ele și ecranul", "Две щели в стенке, частицы или волны, проходящие через них, и экран", "Two slits in a wall, particles or waves passing through them, and the screen"], H: mic0 ? 470 : 380,
    pasi: [["1. Corpusculi (Newton)", "1. Частицы (Ньютон)", "1. Particles (Newton)"], ["2. Unde (Huygens)", "2. Волны (Гюйгенс)", "2. Waves (Huygens)"], ["3. O fantă astupată", "3. Одна щель закрыта", "3. One slit covered"], ["4. Experimentul", "4. Опыт", "4. The experiment"]],
    rd: [["b", ["Benzi luminoase pe ecran", "Светлых полос на экране", "Bright bands on the screen"]], ["v", ["Se potrivește cu experimentul?", "Совпадает с опытом?", "Does it match the experiment?"]]],
    ctl: rng("d", LX(["Distanța dintre fante", "Расстояние между щелями", "Distance between the slits"]), 40, 110, 2, 70) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let mod = 0, una = false, f = 0, B = [], hist = new Float32Array(120);
  const CY = mic0 ? 165 : 190, XW = mic0 ? 130 : 205, XE = mic0 ? 335 : 500, HH = mic0 ? 300 : 340, Y0 = CY - HH / 2, LAM = 26, T = tampon(Math.round((XE - 0) / 3), Math.round(HH / 3)), gol = () => hist.fill(0);
  Z.pas((p) => { mod = p === 0 ? 0 : p === 3 ? 2 : p === 2 ? mod === 2 ? 1 : mod : 1; una = p === 2; B = []; gol(); }); Z.ctl.addEventListener("input", gol);
  tragere(Z.P, { start: (a, b) => Math.abs(a - XW) < 34 && Math.abs(b - CY) < 100, muta: (a, b) => { Z.pune("d", Math.max(40, Math.min(110, 2 * Math.abs(b - CY)))); gol(); }, lasa: () => {} });
  const I = (y, d) => { const r1 = Math.hypot(XE - XW, y + d / 2), r2 = Math.hypot(XE - XW, y - d / 2); return una ? 0.3 + 0.7 * Math.exp(-(((y + d / 2) / 140) ** 2)) : (0.5 + 0.5 * Math.cos(PI2 * (r1 - r2) / LAM)) * Math.exp(-((y / 190) ** 2)); };
  const P = (y, d) => { const k = (XE - 40) / (XW - 40), g = (c) => Math.exp(-(((y - c) / 13) ** 2)); return g(-k * d / 2) + (una ? 0 : g(k * d / 2)); };
  return bucla(Z.P.c, (dt) => {
    f += dt * 5; const d = Z.v("d"), col = "#ff9a4d"; Z.val("d", String(d)); x.clearRect(0, 0, W, H); x.fillStyle = "#081226"; cutieR(x, 0, Y0 - 6, XE + 22, HH + 12, 12, "#081226", null);
    if (mod === 0) { if (B.length < 420) for (let k = 0; k < 5; k++) { const s = Math.random() < 0.5 ? -1 : 1, y = Math.random() < 0.55 ? s * d / 2 + (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 220; B.push({ X: 40, Y: 0, k: y / (XW - 40), t: y }); }
      B = B.filter((p) => { p.X += dt * 260; p.Y = (p.X - 40) * p.k; const oc = Math.abs(Math.abs(p.t) - d / 2) < 6 && !(una && p.t > 0); if (p.X >= XW && !oc) return false; if (p.X >= XE) { const i = Math.round((p.Y + HH / 2) / HH * 119); if (i >= 0 && i < 120) hist[i] += 1; return false; } disc(x, p.X, CY + p.Y, 2.6, "#ffd166"); return true; }); disc(x, 40, CY, 11, "#fff3c4"); }
    else { for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) { const X = i * 3 + 1.5, Y = j * 3 + 1.5 - HH / 2; let v = 0; if (X < XW - 4) { v = Math.sin(PI2 * X / LAM - f) * 0.8; } else if (X > XW + 4) { const r1 = Math.hypot(X - XW, Y + d / 2), r2 = Math.hypot(X - XW, Y - d / 2); v = Math.sin(PI2 * r1 / LAM - f) * 5.4 / Math.sqrt(r1 + 14) + (una ? 0 : Math.sin(PI2 * r2 / LAM - f) * 5.4 / Math.sqrt(r2 + 14)); } const q = (j * T.w + i) * 4, a = Math.max(0, Math.min(1, 0.5 + 0.5 * v)); T.d[q] = 20 + 235 * a * a; T.d[q + 1] = 24 + 140 * a * a; T.d[q + 2] = 46 + 40 * a; T.d[q + 3] = 255; } x.save(); x.beginPath(); x.roundRect(4, Y0, XE - 4, HH, 8); x.clip(); x.imageSmoothingEnabled = true; x.drawImage(T.gata(), 0, Y0, T.w * 3, T.h * 3); x.restore(); }
    /* peretele cu fante */
    const g = x.createLinearGradient(XW - 6, 0, XW + 6, 0); g.addColorStop(0, "#94a3b8"); g.addColorStop(1, "#475569"); x.fillStyle = g; const G = 6; x.fillRect(XW - 6, Y0, 12, HH / 2 - d / 2 - G); x.fillRect(XW - 6, CY - d / 2 + G, 12, d - 2 * G); x.fillRect(XW - 6, CY + d / 2 + G, 12, HH / 2 - d / 2 - G); if (una) { x.fillStyle = "#ef4444"; x.fillRect(XW - 8, CY + d / 2 - G - 3, 16, 2 * G + 6); } for (const s of [-1, 1]) { x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.beginPath(); x.arc(XW, CY + s * d / 2, 15, 0, PI2); x.stroke(); }
    /* ecranul */
    const mh = Math.max(6, ...hist); for (let y = 0; y < HH; y += 2) { const v = mod === 0 ? hist[Math.min(119, Math.floor(y / HH * 120))] / mh : I(y - HH / 2, d); x.fillStyle = `rgba(255,${mod ? 154 : 209},${mod ? 77 : 102},${0.06 + 0.94 * v})`; x.fillRect(XE, Y0 + y, 18, 2.2); }
    /* cele trei benzi de comparat */
    const PX = mic0 ? 12 : XE + 42, PW = mic0 ? W - 24 : W - PX - 10, bd = (k, t, fn, on) => { const X = mic0 ? PX + k * (PW / 3) : PX, w = mic0 ? PW / 3 - 8 : PW, Y = mic0 ? CY + HH / 2 + 26 : 20 + k * 118, h = mic0 ? 100 : 80; text(x, LX(t), X + w / 2, Y + 4, on ? "#fff" : C.muted, "center", INX(mic0 ? 11 : 13, 800)); x.fillStyle = "#050b18"; x.fillRect(X, Y + 10, w, h); for (let i = 0; i < h; i++) { const v = fn((i / h - 0.5) * HH, d); x.fillStyle = `rgba(255,154,77,${Math.max(0, Math.min(1, v))})`; x.fillRect(X, Y + 10 + i, w, 1.2); } x.strokeStyle = on ? "#ffd166" : "rgba(255,255,255,.25)"; x.lineWidth = on ? 3 : 1.5; x.strokeRect(X, Y + 10, w, h); };
    bd(0, ["corpusculii", "частицы", "particles"], P, mod === 0); bd(1, ["undele", "волны", "waves"], I, mod === 1); bd(2, ["experimentul", "опыт", "experiment"], I, mod === 2);
    let n = 0; if (mod === 0) n = una ? 1 : 2; else if (una) n = 1; else { for (let y = -HH / 2 + 2; y < HH / 2 - 2; y++) if (I(y, d) > I(y - 1, d) && I(y, d) >= I(y + 1, d) && I(y, d) > 0.25) n++; } Z.r.b.textContent = String(n); Z.r.v.textContent = LX(una ? ["da, ambele teorii", "да, обе теории", "yes, both theories"] : mod === 0 ? ["nu", "нет", "no"] : ["da", "да", "yes"]);
    Z.spune(una ? ["<b>Cu o singură fantă ambele teorii prevăd o singură pată luminoasă.</b> De aceea timp de un secol nu s-a putut spune cine are dreptate: Newton sau Huygens.", "<b>С одной щелью обе теории предсказывают одно светлое пятно.</b> Поэтому целый век нельзя было решить, кто прав: Ньютон или Гюйгенс.", "<b>With a single slit both theories predict one bright patch.</b> That is why for a century no one could tell who was right: Newton or Huygens."]
      : mod === 0 ? ["<b>Dacă lumina ar fi un șuvoi de corpusculi, pe ecran ar apărea două benzi, câte una în dreptul fiecărei fante.</b> Între ele ar fi întuneric.", "<b>Если бы свет был потоком частиц, на экране появились бы две полосы — по одной напротив каждой щели.</b> Между ними было бы темно.", "<b>If light were a stream of particles, two bands would appear on the screen, one behind each slit.</b> It would be dark between them."]
      : mod === 1 ? ["<b>Dacă lumina este undă, cele două fante trimit unde care se întăresc sau se sting.</b> Pe ecran apar multe benzi, iar cea mai luminoasă este chiar la mijloc, în umbra peretelui.", "<b>Если свет — волна, две щели посылают волны, которые усиливают или гасят друг друга.</b> На экране много полос, а самая яркая — посередине, в тени стенки.", "<b>If light is a wave, the two slits send out waves that strengthen or cancel each other.</b> Many bands appear on the screen, and the brightest is right in the middle, in the shadow of the wall."]
      : ["<b>Experimentul lui Young (1802) arată multe benzi, exact cum prevăd undele.</b> Teoria corpusculilor nu poate explica de ce lumină plus lumină dă întuneric.", "<b>Опыт Юнга (1802) показывает много полос, точно как предсказывают волны.</b> Теория частиц не может объяснить, почему свет плюс свет даёт темноту.", "<b>Young's experiment (1802) shows many bands, exactly as waves predict.</b> The particle theory cannot explain why light plus light gives darkness."]);
  });
};

/* ---------- 3.7 Dispozitivul lui Young ---------- */
S.youngU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: dispozitivul lui Young", "Симуляция: установка Юнга", "Simulation: Young's apparatus"],
    i: ["Trage ecranul alb spre stânga sau spre dreapta. Jos vezi ce apare pe el, cu rigla în milimetri.", "Тяни белый экран влево или вправо. Внизу видно, что на нём получается, и линейка в миллиметрах.", "Drag the white screen left or right. Below you see what appears on it, with a ruler in millimetres."],
    alt: ["Un laser, un paravan cu două fante, un ecran mobil și franjele de interferență", "Лазер, пластина с двумя щелями, подвижный экран и интерференционные полосы", "A laser, a plate with two slits, a movable screen and the interference fringes"], H: 400,
    pasi: [["1. Laser roșu", "1. Красный лазер", "1. Red laser"], ["2. Laser albastru", "2. Синий лазер", "2. Blue laser"], ["3. Fante mai apropiate", "3. Щели ближе", "3. Slits closer"], ["4. Lumină albă", "4. Белый свет", "4. White light"]],
    rd: [["i", ["Interfranja i = λD/d", "Ширина полосы i = λD/d", "Fringe spacing i = λD/d"]], ["z", ["Zece interfranje", "Десять полос", "Ten fringe spacings"]]],
    ctl: rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 400, 700, 5, 650) + rng("d", LX(["Distanța dintre fante d, mm", "Расстояние между щелями d, мм", "Distance between slits d, mm"]), 0.1, 1, 0.05, 0.4) + rng("D", LX(["Distanța până la ecran D, m", "Расстояние до экрана D, м", "Distance to the screen D, m"]), 0.5, 3, 0.05, 2) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let alb = false; const CY = 92, XF = mic0 ? 118 : 170, KX = (W - XF - 26) / 3, XE = () => XF + Z.v("D") * KX;
  Z.pas((p) => { alb = p === 3; Z.pune("l", p === 1 ? 450 : 650); Z.pune("d", p === 2 ? 0.2 : 0.4); Z.pune("D", 2); }); Z.g("l").addEventListener("input", () => { alb = false; });
  tragere(Z.P, { start: (a, b) => b < 190 && a > XF + 20, muta: (a) => Z.pune("D", Math.max(0.5, Math.min(3, (a - XF) / KX))), lasa: () => {} });
  const FX = 14, FW = W - 28, LAT = mic0 ? 24 : 40, T = tampon(FW, 1);
  return bucla(Z.P.c, () => {
    const l = Z.v("l"), d = Z.v("d"), D = Z.v("D"), i = l * 1e-6 * D * 1e3 / d, xe = XE(), c = cssL(alb, l), ca = (a) => cssL(alb, l, a); Z.val("l", alb ? LX(["albă", "белый", "white"]) : String(l)); Z.val("d", fx(d, 2)); Z.val("D", fx(D, 2));
    x.clearRect(0, 0, W, H); cutieR(x, 0, 0, W, 190, 12, "#0a1428", null); x.fillStyle = "#1c2a44"; x.fillRect(8, 160, W - 16, 10); x.fillStyle = "#101a30"; x.fillRect(8, 170, W - 16, 5);
    /* laserul sau lampa */ const LX0 = 12, LW = mic0 ? 62 : 92, g = x.createLinearGradient(0, CY - 20, 0, CY + 20); g.addColorStop(0, "#64748b"); g.addColorStop(0.35, "#cbd5e1"); g.addColorStop(1, "#1e293b"); cutieR(x, LX0, CY - 18, LW, 36, 6, g, null); cutieR(x, LX0 + LW, CY - 7, 7, 14, 2, "#0f172a", null); x.fillStyle = "#334155"; x.fillRect(LX0 + LW / 2 - 4, CY + 18, 8, 50); text(x, LX(alb ? ["lampă", "лампа", "lamp"] : ["laser", "лазер", "laser"]), LX0 + LW / 2, CY + 5, "#0f172a", "center", INX(mic0 ? 11 : 13, 800));
    x.save(); x.shadowColor = c; x.shadowBlur = 10; linie(x, LX0 + LW + 7, CY, XF - 4, CY, c, 5); x.restore();
    /* evantaiul de după fante */ for (const s of [-1, 1]) { const y1 = CY + s * (4 + d * 10), q = x.createLinearGradient(XF, 0, xe, 0); q.addColorStop(0, ca(0.55)); q.addColorStop(1, ca(0.14)); x.fillStyle = q; x.beginPath(); x.moveTo(XF, y1); const e = 10 + (xe - XF) * 0.13; x.lineTo(xe, y1 - e); x.lineTo(xe, y1 + e); x.closePath(); x.fill(); }
    x.fillStyle = "#94a3b8"; const e = 4 + d * 10; x.fillRect(XF - 4, 28, 8, CY - e - 3 - 28); x.fillRect(XF - 4, CY - e + 3, 8, 2 * e - 6); x.fillRect(XF - 4, CY + e + 3, 8, 160 - CY - e - 3); text(x, "S₁", XF + 9, CY - e - 6, "#fff", "left", INX(12, 800)); text(x, "S₂", XF + 9, CY + e + 16, "#fff", "left", INX(12, 800));
    /* ecranul mobil */ x.save(); x.transform(1, 0, 0, 1, xe, 0); x.fillStyle = "#e2e8f0"; x.beginPath(); x.moveTo(0, 34); x.lineTo(14, 24); x.lineTo(14, 160); x.lineTo(0, 160); x.closePath(); x.fill(); x.fillStyle = ca(0.75); for (let k = -3; k <= 3; k++) x.fillRect(0, CY + k * Math.max(3, Math.min(14, i * 2)) - 1, 14, 2.2); x.fillStyle = "#475569"; x.fillRect(-8, 156, 30, 6); x.restore(); sageata(x, xe + 7, 182, Math.min(W - 6, xe + 34), 182, "#fff", 2.5); sageata(x, xe + 7, 182, xe - 22, 182, "#fff", 2.5);
    x.save(); x.setLineDash([4, 4]); linie(x, XF, 146, xe, 146, "#fff", 1.4); x.restore(); etX(x, "D", (XF + xe) / 2, 141, "#fff", "center", ITX);
    /* ecranul văzut din față */ const FY = 222, FH = 74; text(x, LX(["Ce se vede pe ecran", "Что видно на экране", "What is seen on the screen"]), W / 2, FY - 10, C.ink, "center", INX(14, 800));
    const inten = (mm, nm) => { const v = Math.cos(Math.PI * mm / (nm * 1e-6 * D * 1e3 / d)) ** 2; return v * Math.exp(-((mm / (LAT * 0.62)) ** 2)); };
    for (let k = 0; k < FW; k++) { const mm = (k / FW - 0.5) * LAT, q = compL(alb, l, (nm) => inten(mm, nm)); T.d[k * 4] = q[0]; T.d[k * 4 + 1] = q[1]; T.d[k * 4 + 2] = q[2]; T.d[k * 4 + 3] = 255; } x.imageSmoothingEnabled = false; x.drawImage(T.gata(), FX, FY, FW, FH); x.imageSmoothingEnabled = true;
    const PM = FW / LAT; x.fillStyle = "#e9d8a6"; x.fillRect(FX, FY + FH, FW, 26); for (let m = 0; m <= LAT; m++) { const X = FX + m * PM, c5 = (m - LAT / 2) % 5 === 0; linie(x, X, FY + FH, X, FY + FH + (c5 ? 11 : 6), "#3f2d16", 1.2); if (c5 && m && m < LAT) text(x, String(m - LAT / 2 < 0 ? "−" + (LAT / 2 - m) : m - LAT / 2), X, FY + FH + 23, "#3f2d16", "center", INX(10, 700)); } text(x, LX(["mm", "мм", "mm"]), W - 18, FY + FH + 23, "#3f2d16", "right", INX(10, 800));
    /* curba intensității */ const GY = H - 10, GH = 56; x.strokeStyle = alb ? "#fff" : c; x.lineWidth = 2; x.beginPath(); for (let k = 0; k <= FW; k++) { const v = inten((k / FW - 0.5) * LAT, alb ? 550 : l); k ? x.lineTo(FX + k, GY - v * GH) : x.moveTo(FX, GY - v * GH); } x.stroke(); linie(x, FX, GY, FX + FW, GY, C.line, 1); text(x, "I", FX + 2, GY - GH + 8, C.ink, "left", ITX);
    if (i * PM > 14) { const X1 = FX + FW / 2, X2 = X1 + i * PM; linie(x, X1, FY - 4, X1, FY + 8, "#fff", 2); linie(x, X2, FY - 4, X2, FY + 8, "#fff", 2); linie(x, X1, FY, X2, FY, "#fff", 2); etX(x, "i", (X1 + X2) / 2, FY + 20, "#fff", "center", ITX); }
    Z.r.i.textContent = fx(alb ? 550e-6 * D * 1e3 / d : i, 2) + U_.mm + (alb ? LX([" (verde)", " (зелёный)", " (green)"]) : ""); Z.r.z.textContent = fx((alb ? 550e-6 * D * 1e3 / d : i) * 10, 1) + U_.mm;
    Z.spune(alb ? ["<b>Franja din mijloc este albă, celelalte sunt mici spectre, cu violetul spre interior și roșul spre exterior.</b> Fiecare culoare are interfranja ei, iar mai departe de centru culorile se amestecă.", "<b>Средняя полоса белая, остальные — маленькие спектры: фиолетовый внутри, красный снаружи.</b> У каждого цвета своя ширина полосы, и вдали от центра цвета смешиваются.", "<b>The middle fringe is white and the others are small spectra, violet inside and red outside.</b> Each colour has its own spacing, and far from the centre the colours mix."]
      : d <= 0.25 ? ["<b>Fantele mai apropiate dau franje mai late.</b> Interfranja este invers proporțională cu d: la jumătate de distanță, franje de două ori mai late.", "<b>Чем ближе щели, тем шире полосы.</b> Ширина полосы обратно пропорциональна d: вдвое ближе — вдвое шире.", "<b>Closer slits give wider fringes.</b> The spacing is inversely proportional to d: half the distance, twice the width."]
      : l < 500 ? ["<b>Unda albastră este mai scurtă, deci franjele sunt mai înguste.</b> Interfranja este proporțională cu λ. Așa se poate măsura lungimea de undă cu o riglă obișnuită.", "<b>Синяя волна короче, поэтому полосы уже.</b> Ширина полосы пропорциональна λ. Так длину волны можно измерить обычной линейкой.", "<b>The blue wave is shorter, so the fringes are narrower.</b> The spacing is proportional to λ. This is how a wavelength can be measured with an ordinary ruler."]
      : ["<b>Unde cele două unde ajung în fază apare lumină, unde ajung în opoziție apare întuneric.</b> Franjele sunt la distanțe egale. Depărtează ecranul: ele se lățesc.", "<b>Там, где волны приходят в фазе, светло, где в противофазе — темно.</b> Полосы расположены на равных расстояниях. Отодвинь экран: они станут шире.", "<b>Where the two waves arrive in phase there is light; where they arrive in opposite phase there is darkness.</b> The fringes are equally spaced. Move the screen away: they widen."]);
  });
};

/* ---------- 3.7 Culorile peliculei de săpun ---------- */
S.peliculaU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: culorile unei pelicule de săpun", "Симуляция: цвета мыльной плёнки", "Simulation: the colours of a soap film"],
    i: ["Plimbă lupa peste peliculă: afli cât este de groasă acolo și ce culoare se întărește.", "Води лупой по плёнке: узнаешь её толщину в этом месте и какой цвет усиливается.", "Move the magnifier over the film: you find its thickness there and which colour is strengthened."],
    alt: ["O peliculă de săpun colorată, prinsă într-un inel, și drumul celor două raze reflectate", "Цветная мыльная плёнка в кольце и ход двух отражённых лучей", "A coloured soap film in a ring and the paths of the two reflected rays"], H: 370, panou: 250,
    pasi: [["1. Peliculă proaspătă", "1. Свежая плёнка", "1. Fresh film"], ["2. S-a subțiat", "2. Стала тоньше", "2. It has thinned"], ["3. Privită oblic", "3. Взгляд сбоку", "3. Seen at an angle"], ["4. Gata să se spargă", "4. Вот-вот лопнет", "4. About to burst"]],
    rd: [["g", ["Grosimea sub lupă", "Толщина под лупой", "Thickness under the lens"]], ["l", ["Se întărește", "Усиливается", "Strengthened"]]],
    ctl: rng("g", LX(["Grosimea la mijloc, nm", "Толщина в середине, нм", "Thickness in the middle, nm"]), 10, 900, 5, 600) + rng("u", LX(["Unghiul de privire, °", "Угол зрения, °", "Viewing angle, °"]), 0, 70, 1, 0) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const CX = 195, CY = 185, R = 160, N = 170, T = tampon(N, N); let t = 0, ta = null, LP = [CX - 40, CY - 30]; const n = 1.33;
  const LUT = {}; const cul = (d, ur) => { const k = Math.round(d / 2) + "_" + Math.round(ur * 40); if (LUT[k]) return LUT[k]; const c = compL(true, 0, (nm) => Math.sin(PI2 * n * d * Math.cos(ur) / nm) ** 2 * 0.96); return (LUT[k] = c); };
  const gros = (X, Y) => { const v = Y / R, w = 0.10 * Math.sin(X / 26 + 1.4 * Math.sin(Y / 34 + t * 0.35) + t * 0.22) + 0.05 * Math.sin(Y / 11 + 2 * Math.sin(X / 40 - t * 0.3)); return Math.max(6, Z.v("g") * (1 + 0.75 * v + w * (0.5 + 0.5 * (1 - v * v)))); };
  Z.pas((p) => { ta = [[600, 0], [300, 0], [300, 60], [15, 0]][p]; }); Z.ctl.addEventListener("input", () => { ta = null; });
  tragere(Z.P, { start: (a, b) => Math.hypot(a - CX, b - CY) < R + 10, muta: (a, b) => { const q = Math.min(1, (R - 16) / Math.max(1, Math.hypot(a - CX, b - CY))); LP = [CX + (a - CX) * q, CY + (b - CY) * q]; }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    t += dt; if (ta) { let ok = true; [["g", 260], ["u", 60]].forEach(([k, v], i) => { const a = Z.v(k), e = ta[i] - a, s = Math.min(Math.abs(e), Math.max(+Z.g(k).step, v * dt)); if (Math.abs(e) >= +Z.g(k).step) { ok = false; Z.pune(k, a + Math.sign(e) * s); } }); if (ok) ta = null; }
    const u = Z.v("u") * Math.PI / 180, ur = Math.asin(Math.sin(u) / n); Z.val("g", String(Z.v("g"))); Z.val("u", String(Z.v("u"))); x.clearRect(0, 0, Z.W, Z.H);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const X = (i + 0.5) / N * 2 * R - R, Y = (j + 0.5) / N * 2 * R - R, q = (j * N + i) * 4; if (X * X + Y * Y > R * R) { T.d[q + 3] = 0; continue; } const c = cul(gros(X, Y), ur), s = 0.9 + 0.1 * (1 - (X * X + Y * Y) / R / R); T.d[q] = c[0] * s; T.d[q + 1] = c[1] * s; T.d[q + 2] = c[2] * s; T.d[q + 3] = 255; }
    const k = Math.cos(u) * 0.35 + 0.65; x.save(); x.translate(CX, CY); x.scale(k, 1); x.beginPath(); x.arc(0, 0, R - 0.5, 0, PI2); x.clip(); x.drawImage(T.gata(), -R, -R, 2 * R, 2 * R); x.restore(); x.save(); x.translate(CX, CY); x.scale(k, 1); for (const [w, c] of [[13, "#4b5563"], [8, "#9ca3af"], [2.5, "#f3f4f6"]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(0, 0, R + 4, 0, PI2); x.stroke(); } x.restore(); x.fillStyle = "#6b7280"; x.fillRect(CX - 5, CY + R + 8, 10, 24);
    const d = gros((LP[0] - CX) / k, LP[1] - CY), c = cul(d, ur), px = CX + (LP[0] - CX), py = LP[1]; x.save(); x.strokeStyle = "#0b1730"; x.lineWidth = 8; linie(x, px + 18, py + 18, px + 42, py + 42, "#3b2412", 9); x.fillStyle = rgbL(c); x.beginPath(); x.arc(px, py, 24, 0, PI2); x.fill(); x.strokeStyle = "#f8fafc"; x.lineWidth = 4; x.stroke(); x.restore();
    const vis = []; for (let m = 0; m < 12; m++) { const nm = 4 * n * d * Math.cos(ur) / (2 * m + 1); if (nm >= 390 && nm <= 760) vis.push(nm); }
    Z.panou(["Pelicula sub lupă", "Плёнка под лупой", "The film under the lens"], (x, w) => { const Y1 = 128, h = Math.max(5, Math.min(70, d / 13)), X1 = w / 2, a = Math.max(0.22, u * 0.8), L = 76; x.fillStyle = "rgba(120,190,255,.35)"; x.fillRect(14, Y1, w - 28, h); linie(x, 14, Y1, w - 14, Y1, "#bfe3ff", 1.6); linie(x, 14, Y1 + h, w - 14, Y1 + h, "#bfe3ff", 1.6);
      const dx = h * Math.tan(ur) + 5, sx = L * Math.sin(a), sy = L * Math.cos(a); sageata(x, X1 - sx - 14, Y1 - sy, X1 - 14, Y1, "#fff", 2.6); sageata(x, X1 - 14, Y1, X1 - 14 + sx, Y1 - sy, "#ffd166", 2.6); linie(x, X1 - 14, Y1, X1 - 14 + dx, Y1 + h, "#ffb066", 2.2); linie(x, X1 - 14 + dx, Y1 + h, X1 - 14 + 2 * dx, Y1, "#ffb066", 2.2); sageata(x, X1 - 14 + 2 * dx, Y1, X1 - 14 + 2 * dx + sx, Y1 - sy, "#ffb066", 2.6); text(x, "1′", X1 - 20 + sx - 6, Y1 - sy - 2, "#ffd166", "right", INX(13, 800)); text(x, "2′", X1 - 6 + 2 * dx + sx, Y1 - sy - 2, "#ffb066", "left", INX(13, 800));
      const fz = (n * 2 * d * Math.cos(ur) / 550 + 0.5) * PI2, Yv = Z.mic ? 224 : 292; text(x, LX(["Undele 1′ și 2′ (verde, 550 nm)", "Волны 1′ и 2′ (зелёный, 550 нм)", "Waves 1′ and 2′ (green, 550 nm)"]), w / 2, Yv - 34 , C.muted, "center", INX(11.5, 700)); for (const [q, cc] of [[0, "#ffd166"], [fz, "#ffb066"]]) { x.strokeStyle = cc; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= w - 40; i++) { const y = Yv - 13 * Math.sin(i / 17 - t * 3 + q); i ? x.lineTo(20 + i, y) : x.moveTo(20, y); } x.stroke(); }
    });
    Z.r.g.textContent = Math.round(d) + U_.nm; Z.r.l.textContent = d < 45 ? LX(["aproape nimic", "почти ничего", "almost nothing"]) : vis.length > 2 ? LX(["mai multe culori", "несколько цветов", "several colours"]) : vis.length ? vis.map((v) => numeCul(v) + ", " + Math.round(v) + U_.nm).join("; ") : LX(["ultravioletul", "ультрафиолет", "ultraviolet"]);
    Z.spune(Z.v("g") < 90 ? ["<b>Foarte subțire, pelicula pare neagră: undele reflectate de cele două fețe se sting pentru toate culorile.</b> Unda reflectată de prima față se întoarce cu o jumătate de undă decalaj. Peste o clipă balonul se sparge.", "<b>Очень тонкая плёнка кажется чёрной: волны, отражённые от двух поверхностей, гасят друг друга для всех цветов.</b> Волна от первой поверхности сдвинута на полволны. Ещё миг — и пузырь лопнет.", "<b>When very thin, the film looks black: the waves reflected by the two faces cancel for all colours.</b> The wave reflected by the first face is shifted by half a wavelength. A moment later the bubble bursts."]
      : Z.v("u") > 25 ? ["<b>Când privești oblic, culorile se schimbă, deși grosimea a rămas aceeași.</b> Diferența de drum optic scade, deci se întăresc unde mai scurte. De aceea bulele își schimbă culoarea când te miști.", "<b>Если смотреть сбоку, цвета меняются, хотя толщина та же.</b> Оптическая разность хода уменьшается, и усиливаются более короткие волны. Поэтому пузыри меняют цвет, когда ты двигаешься.", "<b>When you look at an angle the colours change although the thickness is the same.</b> The optical path difference decreases, so shorter waves are strengthened. That is why bubbles change colour as you move."]
      : ["<b>Fiecare grosime întărește altă culoare.</b> Apa curge în jos, de aceea pelicula este subțire sus și groasă jos, iar culorile se așază în benzi. Aceleași culori le vezi într-o pată de ulei pe asfalt.", "<b>Каждая толщина усиливает свой цвет.</b> Вода стекает вниз, поэтому вверху плёнка тонкая, а внизу толстая, и цвета ложатся полосами. Такие же цвета у масляного пятна на асфальте.", "<b>Each thickness strengthens a different colour.</b> The water flows down, so the film is thin at the top and thick at the bottom, and the colours form bands. You see the same colours in an oil patch on asphalt."]);
  });
};

/* ---------- 3.7 Inelele lui Newton ---------- */
S.ineleNewton = (el) => {
  const Z = schela(el, { t: ["Simulare: inelele lui Newton", "Симуляция: кольца Ньютона", "Simulation: Newton's rings"],
    i: ["Trage punctul alb pe inele: în dreapta vezi grosimea stratului de aer din acel loc.", "Тяни белую точку по кольцам: справа видна толщина воздушного слоя в этом месте.", "Drag the white dot across the rings: on the right you see the thickness of the air layer at that place."],
    alt: ["Inele luminoase și întunecate și secțiunea lentilei așezate pe placa de sticlă", "Светлые и тёмные кольца и разрез линзы на стеклянной пластине", "Bright and dark rings and a cross-section of the lens on the glass plate"], H: 360, panou: 230,
    pasi: [["1. Lumină verde", "1. Зелёный свет", "1. Green light"], ["2. Lumină roșie", "2. Красный свет", "2. Red light"], ["3. Lentilă mai plată", "3. Линза площе", "3. A flatter lens"], ["4. Lumină albă", "4. Белый свет", "4. White light"]],
    rd: [["r", ["Raza în acel punct", "Радиус в этой точке", "Radius at that point"]], ["g", ["Stratul de aer", "Воздушный слой", "Air layer"]], ["m", ["Ce este acolo", "Что там", "What is there"]]],
    ctl: rng("R", LX(["Raza de curbură R, m", "Радиус кривизны R, м", "Radius of curvature R, m"]), 0.5, 5, 0.1, 1) + rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 400, 700, 5, 530) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const CX = 190, CY = 180, RR = 160, MM = 3.2, N = 200, T = tampon(N, N); let alb = false, r = 1.05, a = -0.5, ch = "";
  Z.pas((p) => { alb = p === 3; Z.pune("l", p === 1 ? 650 : 530); Z.pune("R", p === 2 ? 3 : 1); }); Z.g("l").addEventListener("input", () => { alb = false; });
  tragere(Z.P, { start: (X, Y) => Math.hypot(X - CX, Y - CY) < RR + 8, muta: (X, Y) => { r = Math.min(MM * 0.97, Math.hypot(X - CX, Y - CY) / RR * MM); a = Math.atan2(Y - CY, X - CX); }, lasa: () => {} });
  return bucla(Z.P.c, () => {
    const R = Z.v("R"), l = Z.v("l"), dA = (q) => q * q / (2 * R) * 1e3, I = (q, nm) => Math.sin(PI2 * dA(q) / nm) ** 2; Z.val("R", fx(R, 1)); Z.val("l", alb ? LX(["albă", "белый", "white"]) : String(l)); x.clearRect(0, 0, Z.W, Z.H);
    const k = [R, l, alb].join(); if (k !== ch) { ch = k; const pr = Array.from({ length: 401 }, (_, i) => compL(alb, l, (nm) => I(i / 400 * MM, nm))); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) / (N / 2), o = (j * N + i) * 4, c = pr[Math.min(400, Math.round(q * 400))]; T.d[o] = c[0]; T.d[o + 1] = c[1]; T.d[o + 2] = c[2]; T.d[o + 3] = 255; } T.gata(); }
    x.save(); x.beginPath(); x.arc(CX, CY, RR, 0, PI2); x.clip(); x.drawImage(T.c, CX - RR, CY - RR, 2 * RR, 2 * RR); x.restore(); for (const [w, c] of [[12, "#6b4e16"], [7, "#c79a3a"], [2, "#ffe9b0"]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(CX, CY, RR + 6, 0, PI2); x.stroke(); }
    const px = CX + r / MM * RR * Math.cos(a), py = CY + r / MM * RR * Math.sin(a); linie(x, CX, CY, px, py, "#fff", 2); etX(x, "r", (CX + px) / 2 + 6, (CY + py) / 2 - 8, "#fff", "center", ITX); disc(x, px, py, 9, "#fff"); disc(x, px, py, 5, "#ff6b2c");
    const d = dA(r), h = d / (l / 2);
    Z.panou(["Secțiunea lentilei", "Разрез линзы", "Cross-section of the lens"], (x, w) => { const Y = Z.mic ? 150 : 210, KX = (w - 30) / 2 / MM, cx = w / 2, yL = (q) => Y - Math.min(110, dA(q) * 0.02); x.fillStyle = "rgba(140,205,255,.30)"; x.fillRect(15, Y, w - 30, 30); x.beginPath(); x.moveTo(15, yL(MM)); for (let i = -40; i <= 40; i++) x.lineTo(cx + i / 40 * MM * KX, yL(Math.abs(i / 40 * MM))); x.lineTo(w - 15, 44); x.lineTo(15, 44); x.closePath(); x.fill(); x.strokeStyle = "#cfeaff"; x.lineWidth = 1.8; x.stroke(); linie(x, 15, Y, w - 15, Y, "#cfeaff", 1.8); text(x, LX(["lentilă", "линза", "lens"]), cx, 66, "#dff1ff", "center", INX(13, 700)); text(x, LX(["placă de sticlă", "стеклянная пластина", "glass plate"]), cx, Y + 20, "#dff1ff", "center", INX(12, 700));
      const X = cx + r * KX; linie(x, X, Y, X, yL(r), "#ff6b2c", 4); sageata(x, X, 36, X, yL(r) - 2, alb ? "#fff" : cssL(false, l), 2.5); text(x, "d", X + (r > MM * 0.7 ? -9 : 9), (Y + yL(r)) / 2 + 6, "#ffb58f", r > MM * 0.7 ? "right" : "left", ITX); text(x, LX(["înălțimea este mult mărită", "высота сильно увеличена", "the height is greatly enlarged"]), cx, Y + 48, C.muted, "center", INX(11, 600)); });
    const v = I(r, alb ? 550 : l), mL = Math.floor(h) + 1, mD = Math.round(h); Z.r.r.textContent = fx(r, 2) + U_.mm; Z.r.g.textContent = Math.round(d) + U_.nm; Z.r.m.textContent = alb ? LX(["inele colorate", "цветные кольца", "coloured rings"]) : r < 0.12 ? LX(["pata centrală", "центральное пятно", "the central spot"]) : v > 0.6 ? LX(["inelul luminos ", "светлое кольцо ", "bright ring "]) + mL : v < 0.4 ? (mD ? LX(["inelul întunecat ", "тёмное кольцо ", "dark ring "]) + mD : LX(["pata centrală", "центральное пятно", "the central spot"])) : LX(["între inele", "между кольцами", "between rings"]);
    Z.spune(alb ? ["<b>În lumină albă fiecare inel este un mic spectru: violet la interior, roșu la exterior.</b> După câteva inele culorile se suprapun și imaginea devine aproape albă.", "<b>В белом свете каждое кольцо — маленький спектр: фиолетовый внутри, красный снаружи.</b> Через несколько колец цвета накладываются и картина становится почти белой.", "<b>In white light each ring is a small spectrum: violet inside, red outside.</b> After a few rings the colours overlap and the picture becomes almost white."]
      : R > 1.8 ? ["<b>Lentila mai plată are inele mai mari.</b> Stratul de aer crește mai încet, deci grosimea potrivită se află mai departe de centru. Raza inelului crește ca √R.", "<b>У более плоской линзы кольца крупнее.</b> Воздушный слой растёт медленнее, и нужная толщина находится дальше от центра. Радиус кольца растёт как √R.", "<b>A flatter lens has larger rings.</b> The air layer grows more slowly, so the right thickness lies farther from the centre. The ring radius grows as √R."]
      : l > 600 ? ["<b>În lumină roșie inelele sunt mai mari decât în lumină verde.</b> Unda este mai lungă, deci e nevoie de un strat de aer mai gros.", "<b>В красном свете кольца больше, чем в зелёном.</b> Волна длиннее, поэтому нужен более толстый слой воздуха.", "<b>In red light the rings are larger than in green light.</b> The wave is longer, so a thicker layer of air is needed."]
      : ["<b>În centru stratul de aer este zero, dar pata este întunecată.</b> Unda reflectată de placă pierde o jumătate de undă și o stinge pe cealaltă. Spre margine inelele se îndesesc, pentru că aerul se îngroașă tot mai repede.", "<b>В центре толщина воздуха равна нулю, но пятно тёмное.</b> Волна, отражённая от пластины, теряет полволны и гасит другую. К краю кольца сближаются: слой воздуха растёт всё быстрее.", "<b>At the centre the air layer is zero, yet the spot is dark.</b> The wave reflected by the plate loses half a wavelength and cancels the other. Towards the edge the rings crowd together, because the air thickens faster and faster."]);
  });
};

/* ---------- 3.8 Difracția pe o fantă, un orificiu, un fir ---------- */
const BJ1 = (x) => { let s = 0; for (let k = 0; k < 40; k++) { const t = (k + 0.5) / 40 * Math.PI; s += Math.cos(t - x * Math.sin(t)); } return s / 40; };
S.difractieU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: lumina intră în umbră", "Симуляция: свет заходит в тень", "Simulation: light enters the shadow"],
    i: ["Trage marginea fantei în sus sau în jos ca s-o îngustezi. Urmărește cum se lățește pata de pe ecran.", "Тяни край щели вверх или вниз, чтобы сузить её. Смотри, как расширяется пятно на экране.", "Drag the edge of the slit up or down to narrow it. Watch the patch on the screen grow wider."],
    alt: ["Un laser, un obstacol și figura de difracție de pe ecran", "Лазер, препятствие и дифракционная картина на экране", "A laser, an obstacle and the diffraction pattern on the screen"], H: 410,
    pasi: [["1. Fantă lată", "1. Широкая щель", "1. Wide slit"], ["2. Fantă îngustă", "2. Узкая щель", "2. Narrow slit"], ["3. Orificiu rotund", "3. Круглое отверстие", "3. Round hole"], ["4. Fir de păr", "4. Волос", "4. A hair"]],
    rd: [["w", ["Lățimea petei centrale", "Ширина центрального пятна", "Width of the central patch"]], ["g", ["Umbra geometrică prevedea", "Геометрия предсказывала", "Geometry predicted"]]],
    ctl: rng("a", LX(["Lățimea a, μm", "Ширина a, мкм", "Width a, μm"]), 40, 2000, 10, 2000) + rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 400, 700, 5, 650) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let fel = 0, ta = null, ch = ""; const CY = 88, XF = mic0 ? 150 : 230, XE = W - 40, D = 2, LAT = mic0 ? 70 : 110, FW = W - 28, FH = 130, PM = FW / LAT, T = tampon(Math.round(FW / 2), FH / 2), FR = new Float64Array(Math.round(FW / 2)), KA = 0.042;
  Z.pas((p) => { fel = p < 2 ? 0 : p - 1; ta = [2000, 60, 90, 70][p]; }); Z.g("a").addEventListener("input", () => { ta = null; }); tragere(Z.P, { start: (a, b) => { ta = null; return b < 180 && Math.abs(a - XF) < 50; }, muta: (a, b) => Z.pune("a", Math.max(40, Math.min(2000, 2 * (Math.abs(b - CY) - 4) / KA))), lasa: () => {} });
  const S2 = (u) => (Math.abs(u) < 1e-4 ? 1 : (Math.sin(u) / u) ** 2);
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = Z.v("a"), e = ta - v; Z.pune("a", v + Math.sign(e) * Math.min(Math.abs(e), Math.max(10, dt * 1500))); if (Math.abs(e) < 10) ta = null; } const a = Z.v("a"), l = Z.v("l"), c = cssL(false, l), ca = (q) => cssL(false, l, q), y1 = l * 1e-9 * D / (a * 1e-6) * 1e3 * (fel === 1 ? 1.22 : 1), am = a / 1000, w2 = fel === 2 ? y1 : Math.hypot(y1, am / 2); Z.val("a", String(a)); Z.val("l", String(l));
    const pr = (X, Y) => { if (fel === 1) { const r = Math.hypot(X, Y), u = Math.PI * 1.22 * r / w2; return u < 1e-3 ? 1 : (2 * BJ1(u) / u) ** 2; } const v = (fel ? S2(Math.PI * X / y1) : FR[Math.min(FR.length - 1, Math.max(0, Math.floor((X / LAT + 0.5) * T.w)))]) * Math.exp(-((Y / 1.7) ** 2)); return fel === 2 ? Math.min(1, v * 0.75 + Math.exp(-((X * X + Y * Y) / 5))) : v; };
    const k = [a, l, fel].join(); if (k !== ch) { ch = k; if (!fel) { let M = 0; const ld = l * 1e-6 * D * 1e3, q = 240; for (let i = 0; i < T.w; i++) { let v = 0; for (const o of [0.17, 0.5, 0.83]) { const X = ((i + o) / T.w - 0.5) * LAT; let re = 0, im = 0; for (let s = 0; s < q; s++) { const f = Math.PI * (X - ((s + 0.5) / q - 0.5) * am) ** 2 / ld; re += Math.cos(f); im += Math.sin(f); } v += re * re + im * im; } FR[i] = v; M = Math.max(M, v); } for (let i = 0; i < T.w; i++) FR[i] /= M; } for (let j = 0; j < T.h; j++) for (let i = 0; i < T.w; i++) { const X = ((i + 0.5) / T.w - 0.5) * LAT, Y = ((j + 0.5) / T.h - 0.5) * FH / PM, v = pr(X, Y), q = (j * T.w + i) * 4, w = Math.pow(Math.min(1, v), 0.42), cc = culL(l); T.d[q] = 255 * Math.min(1, cc[0] * w + (v > 0.55 ? (v - 0.55) * 0.9 : 0)) + 10; T.d[q + 1] = 255 * Math.min(1, cc[1] * w + (v > 0.55 ? (v - 0.55) * 0.9 : 0)) + 12; T.d[q + 2] = 255 * Math.min(1, cc[2] * w + (v > 0.55 ? (v - 0.55) * 0.9 : 0)) + 16; T.d[q + 3] = 255; } T.gata(); }
    x.clearRect(0, 0, W, H); cutieR(x, 0, 0, W, 182, 12, "#0a1428", null); const g = x.createLinearGradient(0, CY - 20, 0, CY + 20); g.addColorStop(0, "#64748b"); g.addColorStop(0.35, "#cbd5e1"); g.addColorStop(1, "#1e293b"); const LW = mic0 ? 62 : 92; cutieR(x, 12, CY - 18, LW, 36, 6, g, null); text(x, LX(["laser", "лазер", "laser"]), 12 + LW / 2, CY + 5, "#0f172a", "center", INX(mic0 ? 11 : 13, 800));
    const e = 4 + a * KA / 2, bw = 38; x.fillStyle = ca(0.45); x.fillRect(12 + LW, CY - bw, XF - 12 - LW, 2 * bw);
    const s = Math.min(82, y1 * 1.9), q = x.createLinearGradient(XF, 0, XE, 0); q.addColorStop(0, ca(0.6)); q.addColorStop(1, ca(0.16)); x.fillStyle = q; if (fel === 2) { for (const u of [-1, 1]) { x.beginPath(); x.moveTo(XF, CY + u * e); x.lineTo(XE, CY - u * Math.max(0, s - e) * 0.3); x.lineTo(XE, CY + u * 60); x.lineTo(XF, CY + u * bw); x.fill(); } } else { x.beginPath(); x.moveTo(XF, CY - e); x.lineTo(XE, CY - Math.max(e, s)); x.lineTo(XE, CY + Math.max(e, s)); x.lineTo(XF, CY + e); x.fill(); x.save(); x.setLineDash([5, 5]); linie(x, XF, CY - e, XE, CY - e, "#fff", 1.3); linie(x, XF, CY + e, XE, CY + e, "#fff", 1.3); x.restore(); }
    if (fel === 2) { x.fillStyle = "#7c4a21"; cutieR(x, XF - 5, CY - e, 10, 2 * e, 4, "#7c4a21", "#d6a26b"); } else { x.fillStyle = "#94a3b8"; x.fillRect(XF - 5, 14, 10, CY - e - 14); x.fillRect(XF - 5, CY + e, 10, 168 - CY - e); }
    linie(x, XF + 15, CY - e, XF + 15, CY + e, "#ffd166", 2); etX(x, "a", XF + 26, CY + 6, "#ffd166", "center", ITX); for (const u of [-1, 1]) sageata(x, XF - 18, CY + u * (e + 4), XF - 18, CY + u * (e + 26), "#fff", 2.5); x.fillStyle = "#e2e8f0"; x.fillRect(XE, 14, 10, 154);
    const FX = 14, FY = 214; text(x, LX(["Ce se vede pe ecranul aflat la 2 m", "Что видно на экране в 2 м", "What is seen on the screen 2 m away"]), W / 2, FY - 11, C.ink, "center", INX(14, 800)); x.drawImage(T.c, FX, FY, FW, FH); const MX = FX + FW / 2; x.save(); x.setLineDash([4, 4]); if (fel !== 2) for (const u of [-1, 1]) linie(x, MX + u * am / 2 * PM, FY, MX + u * am / 2 * PM, FY + FH, "rgba(255,255,255,.6)", 1.2); x.restore();
    if (w2 * PM < FW / 2) { const Y = FY + FH - 12; linie(x, MX - w2 * PM, Y, MX + w2 * PM, Y, "#fff", 2); linie(x, MX - w2 * PM, Y - 6, MX - w2 * PM, Y + 6, "#fff", 2); linie(x, MX + w2 * PM, Y - 6, MX + w2 * PM, Y + 6, "#fff", 2); }
    x.fillStyle = "#e9d8a6"; x.fillRect(FX, FY + FH, FW, 26); for (let m = 0; m <= LAT; m++) { const X = FX + m * PM, c5 = m % 10 === LAT / 2 % 10; if (m % 2 && !c5) continue; linie(x, X, FY + FH, X, FY + FH + (c5 ? 11 : 6), "#3f2d16", 1.1); if (c5 && m && m < LAT - 6) text(x, String(m - LAT / 2).replace("-", "−"), X, FY + FH + 23, "#3f2d16", "center", INX(10, 700)); } text(x, LX(["mm", "мм", "mm"]), W - 17, FY + FH + 23, "#3f2d16", "right", INX(10, 800));
    Z.r.w.textContent = "≈ " + fx(2 * w2, 1) + U_.mm; Z.r.g.textContent = fel === 2 ? LX(["o umbră de ", "тень ", "a shadow of "]) + fx(am, 2) + U_.mm : LX(["o pată de ", "пятно ", "a patch of "]) + fx(am, 2) + U_.mm;
    Z.spune(fel === 1 ? ["<b>Un orificiu rotund dă un disc luminos înconjurat de inele.</b> Figura de difracție repetă forma obstacolului. Tot așa se văd stelele prin telescop: un punct devine un mic disc.", "<b>Круглое отверстие даёт светлый диск с кольцами.</b> Дифракционная картина повторяет форму препятствия. Так же видны звёзды в телескоп: точка превращается в маленький диск.", "<b>A round hole gives a bright disc surrounded by rings.</b> The diffraction pattern repeats the shape of the obstacle. Stars look like this through a telescope: a point becomes a small disc."]
      : fel === 2 ? ["<b>Firul de păr dă aceleași franje ca o fantă de aceeași lățime, iar în mijlocul umbrei este lumină.</b> Măsurând pata centrală poți afla grosimea firului: a = 2λD/lățime.", "<b>Волос даёт такие же полосы, как щель той же ширины, а в середине тени светло.</b> Измерив центральное пятно, можно найти толщину волоса: a = 2λD/ширина.", "<b>A hair gives the same fringes as a slit of the same width, and there is light in the middle of its shadow.</b> By measuring the central patch you can find the thickness of the hair: a = 2λD/width."]
      : a > 700 ? ["<b>Prin fanta lată lumina pare să meargă drept.</b> Pata este aproape cât fanta, cum prevede optica geometrică, dar are deja margini cu franje slabe.", "<b>Через широкую щель свет как будто идёт прямо.</b> Пятно почти как щель, как и предсказывает геометрическая оптика, но по краям уже есть слабые полосы.", "<b>Through the wide slit light seems to travel straight.</b> The patch is almost as wide as the slit, as geometrical optics predicts, but its edges already show faint fringes."]
      : ["<b>Cu cât fanta este mai îngustă, cu atât lumina se împrăștie mai mult.</b> Liniile punctate arată până unde ar ajunge lumina dacă ar merge drept. Pe ecran apare o pată lată și franje de o parte și de alta.", "<b>Чем уже щель, тем сильнее расходится свет.</b> Пунктир показывает, куда дошёл бы свет, если бы шёл прямо. На экране широкое пятно и полосы по обе стороны.", "<b>The narrower the slit, the more the light spreads.</b> The dashed lines show how far the light would reach if it travelled straight. The screen shows a wide patch with fringes on both sides."]);
  });
};

/* ---------- 3.8 Rețeaua de difracție ---------- */
S.reteaDif = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: rețeaua de difracție", "Симуляция: дифракционная решётка", "Simulation: the diffraction grating"],
    i: ["Trage acul raportorului până pe un fascicul: citești unghiul de difracție și ordinul maximului.", "Поверни стрелку транспортира на луч: прочтёшь угол дифракции и порядок максимума.", "Drag the protractor needle onto a beam: you read the diffraction angle and the order of the maximum."],
    alt: ["Un fascicul de lumină cade pe o rețea și iese sub mai multe unghiuri, măsurate cu un raportor", "Луч света падает на решётку и выходит под несколькими углами, измеряемыми транспортиром", "A beam of light falls on a grating and leaves at several angles, measured with a protractor"], H: mic0 ? 430 : 420,
    pasi: [["1. Laser roșu", "1. Красный лазер", "1. Red laser"], ["2. Laser verde", "2. Зелёный лазер", "2. Green laser"], ["3. Rețea mai deasă", "3. Решётка гуще", "3. A finer grating"], ["4. Lumină albă", "4. Белый свет", "4. White light"]],
    rd: [["d", ["Constanta rețelei d", "Период решётки d", "Grating constant d"]], ["n", ["Numărul de maxime", "Число максимумов", "Number of maxima"]], ["f", ["Sub ac", "Под стрелкой", "Under the needle"]]],
    ctl: rng("n", LX(["Zgârieturi pe milimetru", "Штрихов на миллиметр", "Lines per millimetre"]), 100, 1200, 10, 300) + rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 400, 700, 5, 650) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; let alb = false, ac = 11, ta = null; const G = [mic0 ? 92 : 175, 170], R = mic0 ? 215 : 300, RY = 150, FX = 14, FW = W - 28, FY = H - 74;
  Z.pas((p) => { alb = p === 3; Z.pune("l", p === 1 ? 530 : 650); ta = p === 2 ? 600 : 300; }); Z.g("l").addEventListener("input", () => { alb = false; }); Z.g("n").addEventListener("input", () => { ta = null; });
  const P = (f, r) => [G[0] + r * Math.cos(f), G[1] - r * Math.sin(f)]; tragere(Z.P, { start: (a, b) => b < 330 && a > G[0] - 5, muta: (a, b) => { ac = Math.max(-88, Math.min(88, Math.atan2(G[1] - b, Math.max(1, a - G[0])) * 180 / Math.PI)); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = Z.v("n"), e = ta - v; Z.pune("n", v + Math.sign(e) * Math.min(Math.abs(e), Math.max(10, dt * 420))); if (Math.abs(e) < 10) ta = null; } const n = Z.v("n"), l = Z.v("l"), d = 1e6 / n, L = alb ? [400, 430, 460, 490, 520, 550, 580, 610, 650, 700] : [l]; Z.val("n", String(n)); Z.val("l", alb ? LX(["albă", "белый", "white"]) : String(l));
    x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, 340, 12); x.fillStyle = "#081226"; x.fill(); x.clip();
    x.fillStyle = "rgba(148,163,184,.10)"; x.beginPath(); x.moveTo(...G); x.arc(G[0], G[1], R, -Math.PI / 2, Math.PI / 2); x.fill(); for (let k = -90; k <= 90; k += 5) { const f = k * Math.PI / 180, m = k % 30 === 0, [a, b] = P(f, R), [c, e] = P(f, R - (m ? 14 : k % 10 === 0 ? 9 : 5)); linie(x, a, b, c, e, "#94a3b8", m ? 2 : 1); if (m && Math.abs(k) < 90) { const [u, v] = P(f, R + 16); text(x, Math.abs(k) + "°", u, v + 4, "#cbd5e1", "center", INX(12, 700)); } }
    const c0 = cssL(alb, l); x.save(); x.shadowColor = c0; x.shadowBlur = 12; linie(x, 0, G[1], G[0], G[1], c0, 7); x.restore(); let N = 0, sub = null;
    x.save(); x.globalCompositeOperation = "lighter"; for (const nm of L) for (let m = -20; m <= 20; m++) { const q = m * nm / d; if (Math.abs(q) >= 1) continue; const f = Math.asin(q); if (alb && m === 0) { if (nm !== 550) continue; const [a, b] = P(0, R); linie(x, ...G, a, b, "rgba(255,255,255,.95)", 6); continue; } const [a, b] = P(f, R), w = Math.max(0.25, 1 - Math.abs(m) * 0.12); linie(x, ...G, a, b, cssL(false, nm, alb ? 0.55 * w : w), alb ? 3 : 6 - Math.min(3, Math.abs(m) * 0.6)); if (!alb) N++; if (Math.abs(f * 180 / Math.PI - ac) < (alb ? 1.2 : 1.6) && (!sub || Math.abs(f * 180 / Math.PI - ac) < sub[2])) sub = [m, nm, Math.abs(f * 180 / Math.PI - ac)]; } x.restore(); if (alb) for (let m = -20; m <= 20; m++) if (Math.abs(m) * 400 / d < 1) N++; if (alb && Math.abs(ac) < 1.6) sub = [0, 0, 0];
    if (!alb) for (let m = -20; m <= 20; m++) { const q = m * l / d; if (Math.abs(q) >= 1 || (mic0 && Math.abs(m) > 3) || Math.abs(m) > 5) continue; const [a, b] = P(Math.asin(q), R * 0.80); etX(x, "m = " + String(m).replace("-", "−"), a, b - 6, "#fff", "center", INX(11, 800)); }
    const gg = x.createLinearGradient(G[0] - 5, 0, G[0] + 5, 0); gg.addColorStop(0, "#bfe3ff"); gg.addColorStop(1, "#5b8bb5"); x.fillStyle = gg; x.fillRect(G[0] - 5, G[1] - 62, 10, 124); x.strokeStyle = "rgba(10,25,50,.8)"; x.lineWidth = 1; const pas = Math.max(2, 700 / n); for (let y = -60; y < 62; y += pas) { x.beginPath(); x.moveTo(G[0] - 5, G[1] + y); x.lineTo(G[0] + 5, G[1] + y); x.stroke(); }
    const [ax, ay] = P(ac * Math.PI / 180, R + 2); linie(x, ...G, ax, ay, "#fff", 1.8); disc(x, ax, ay, 12, "#fff"); disc(x, ax, ay, 7, "#ff6b2c"); etX(x, "φ = " + fx(Math.abs(ac), 1) + "°", mic0 ? 14 : 24, 34, "#ffd166", "left", INX(mic0 ? 15 : 18, 900)); x.restore();
    /* ecranul desfășurat pe unghiuri */ x.fillStyle = "#04070f"; x.fillRect(FX, FY, FW, 40); const X = (f) => FX + FW / 2 + f / 90 * FW / 2; x.save(); x.globalCompositeOperation = "lighter"; const LL = alb ? Array.from({ length: 61 }, (_, i) => 400 + i * 5) : [l]; for (const nm of LL) for (let m = -20; m <= 20; m++) { const q = m * nm / d; if (Math.abs(q) >= 1) continue; if (alb && !m) { if (nm === 550) { x.fillStyle = "#fff"; x.fillRect(X(0) - 2.5, FY, 5, 40); } continue; } const f = Math.asin(q) * 180 / Math.PI; x.fillStyle = cssL(false, nm, (alb ? 0.5 : 1) * Math.max(0.25, 1 - Math.abs(m) * 0.12)); x.fillRect(X(f) - (alb ? 1 : 2), FY, alb ? 2.4 : 4, 40); } x.restore(); for (let k = -90; k <= 90; k += 30) text(x, Math.abs(k) + "°", Math.max(24, Math.min(W - 24, X(k))), FY + 58, C.ink, "center", INX(11, 700)); linie(x, X(ac), FY - 5, X(ac), FY + 45, "#ff6b2c", 2);
    Z.r.d.textContent = fx(d / 1000, 2) + U_.um; Z.r.n.textContent = String(N) + (alb ? LX([" (în violet)", " (фиолетовых)", " (in violet)"]) : ""); Z.r.f.textContent = sub ? (sub[0] === 0 ? LX(["maximul central", "центральный максимум", "the central maximum"]) : LX(["ordinul ", "порядок ", "order "]) + Math.abs(sub[0]) + (alb ? ", " + numeCul(sub[1]) : "")) : LX(["întuneric", "темно", "darkness"]);
    Z.spune(alb ? ["<b>Rețeaua desface lumina albă în spectre.</b> În fiecare ordin violetul este mai aproape de centru, iar roșul mai departe, invers decât la prismă. De la ordinul 2 în sus spectrele încep să se suprapună.", "<b>Решётка разлагает белый свет в спектры.</b> В каждом порядке фиолетовый ближе к центру, а красный дальше — наоборот, чем в призме. Начиная со второго порядка спектры начинают перекрываться.", "<b>The grating splits white light into spectra.</b> In each order violet is closer to the centre and red farther away, the opposite of a prism. From order 2 upwards the spectra begin to overlap."]
      : n >= 500 ? ["<b>Rețea mai deasă: d este mai mic, deci unghiurile sunt mai mari și încap mai puține maxime.</b> Ordinul cel mai mare se află din condiția sin φ ≤ 1: m ≤ d/λ.", "<b>Решётка гуще: d меньше, поэтому углы больше, а максимумов помещается меньше.</b> Наибольший порядок находят из условия sin φ ≤ 1: m ≤ d/λ.", "<b>A finer grating: d is smaller, so the angles are larger and fewer maxima fit.</b> The highest order comes from the condition sin φ ≤ 1: m ≤ d/λ."]
      : l < 580 ? ["<b>Unda verde este mai scurtă decât cea roșie, deci toate maximele se apropie de centru.</b> Din unghi se poate afla lungimea de undă: λ = d sin φ/m.", "<b>Зелёная волна короче красной, поэтому все максимумы ближе к центру.</b> По углу можно найти длину волны: λ = d sin φ/m.", "<b>The green wave is shorter than the red one, so all the maxima move towards the centre.</b> The angle gives the wavelength: λ = d sin φ/m."]
      : ["<b>Lumina iese numai sub anumite unghiuri: d sin φ = mλ.</b> Pe celelalte direcții undele venite de la sute de fante se sting între ele, de aceea fasciculele sunt atât de înguste.", "<b>Свет выходит только под определёнными углами: d sin φ = mλ.</b> В остальных направлениях волны от сотен щелей гасят друг друга, поэтому лучи такие узкие.", "<b>Light leaves only at certain angles: d sin φ = mλ.</b> In all other directions the waves from hundreds of slits cancel out, which is why the beams are so narrow."]);
  });
};

/* ---------- 3.9 Doi polaroizi ---------- */
S.polaroiziU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: rotește un polaroid în fața altuia", "Симуляция: поворачивай один поляроид перед другим", "Simulation: turn one polaroid in front of another"],
    i: ["Trage mânerul portocaliu ca să rotești analizorul. Privește partea în care cele două filtre se suprapun.", "Тяни оранжевую ручку, чтобы повернуть анализатор. Смотри на область, где два фильтра перекрываются.", "Drag the orange handle to turn the analyser. Look at the part where the two filters overlap."],
    alt: ["Un peisaj privit prin două filtre polarizante care se suprapun", "Пейзаж, видимый сквозь два перекрывающихся поляризационных фильтра", "A landscape seen through two overlapping polarising filters"], H: 330, panou: 210,
    pasi: [["1. Axe paralele", "1. Оси параллельны", "1. Parallel axes"], ["2. La 45°", "2. Под 45°", "2. At 45°"], ["3. Axe perpendiculare", "3. Оси перпендикулярны", "3. Crossed axes"], ["4. Se rotește singur", "4. Вращается сам", "4. Turns by itself"]],
    rd: [["f", ["Unghiul dintre axe φ", "Угол между осями φ", "Angle between the axes φ"]], ["p", ["Trece de primul filtru", "Проходит первый фильтр", "Passes the first filter"]], ["a", ["Trece și de al doilea", "Проходит и второй", "Passes the second too"]]],
    ctl: rng("f", LX(["Unghiul analizorului, °", "Угол анализатора, °", "Analyser angle, °"]), 0, 180, 1, 0) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; let ta = null, rot = false, t = 0; const W0 = 380, H0 = 330, A = [138, 165], B = [232, 165], R = 104;
  Z.pas((p) => { rot = p === 3; ta = rot ? null : [0, 45, 90][p]; }); Z.g("f").addEventListener("input", () => { ta = null; rot = false; }); tragere(Z.P, { start: (a, b) => { if (Math.hypot(a - B[0], b - B[1]) > R + 34 || a < 150) return false; ta = null; rot = false; return true; }, muta: (a, b) => { let g = 90 + Math.atan2(b - B[1], a - B[0]) * 180 / Math.PI; Z.pune("f", ((Math.round(g) % 180) + 180) % 180); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    t += dt; let f = Z.v("f"); if (rot) { f = (f + dt * 40 + (dt * 40 < 1 ? 1 : 0)) % 180; Z.pune("f", f); } if (ta !== null) { const e = ta - f; Z.pune("f", f + Math.sign(e) * Math.min(Math.abs(e), Math.max(1, dt * 90))); if (Math.abs(e) < 1) ta = null; } f = Z.v("f"); Z.val("f", String(f)); const F = f * Math.PI / 180, k = Math.cos(F) ** 2; x.clearRect(0, 0, Z.W, Z.H);
    x.save(); x.beginPath(); x.roundRect(4, 4, W0 - 8, H0 - 8, 12); x.clip(); const im = genPoza("mun"); if (im.complete && im.naturalWidth) { const s = Math.max(W0 / im.width, H0 / im.height); x.drawImage(im, -im.width * s * 0.12, 0, im.width * s, im.height * s); }
    const cerc = (P) => { x.beginPath(); x.arc(P[0], P[1], R, 0, PI2); }; x.fillStyle = "rgba(16,20,28,.36)"; cerc(A); x.fill(); cerc(B); x.fill(); x.save(); cerc(A); x.clip(); x.fillStyle = `rgba(6,8,14,${0.97 * (1 - Math.pow(k, 0.45))})`; cerc(B); x.fill(); x.restore(); x.restore();
    const ram = (P, ang, c, nume, mn) => { for (const [w, q] of [[9, "#1f2937"], [5, "#64748b"], [1.6, "#e2e8f0"]]) { x.strokeStyle = q; x.lineWidth = w; x.beginPath(); x.arc(P[0], P[1], R, 0, PI2); x.stroke(); } const s = Math.sin(ang), q = -Math.cos(ang); for (const u of [-1, 1]) linie(x, P[0] + u * s * (R - 22), P[1] + u * q * (R - 22), P[0] + u * s * (R + 5), P[1] + u * q * (R + 5), c, 5); x.save(); x.setLineDash([3, 6]); linie(x, P[0] - s * (R - 22), P[1] - q * (R - 22), P[0] + s * (R - 22), P[1] + q * (R - 22), c, 1.6); x.restore(); if (mn) { disc(x, P[0] + s * (R + 12), P[1] + q * (R + 12), 14, "#fff"); disc(x, P[0] + s * (R + 12), P[1] + q * (R + 12), 9, "#ff6b2c"); } };
    ram(A, 0, "#7ee0f5"); ram(B, F, "#ff9a4d", "", true); etX(x, LX(["polarizor", "поляризатор", "polariser"]), A[0] - 34, H0 - 26, "#7ee0f5", "center", INX(13, 800)); etX(x, LX(["analizor", "анализатор", "analyser"]), B[0] + 40, H0 - 26, "#ffb58f", "center", INX(13, 800));
    Z.panou(["Vectorul E pe drum", "Вектор E на пути", "The vector E on its way"], (x, w, h) => { const col = [w / 6 + 4, w / 2, w * 5 / 6 - 4], y = Z.mic ? 96 : 120, L = 30; const st = (X, a, c, l) => { if (l < 1.5) { disc(x, X, y, 2.5, c); return; } sageata(x, X, y, X + l * Math.sin(a), y - l * Math.cos(a), c, 2.6); sageata(x, X, y, X - l * Math.sin(a), y + l * Math.cos(a), c, 2.6); };
      for (let q = 0; q < 6; q++) st(col[0], q * Math.PI / 6 + 0.05, "#ffe08a", L * 0.8); st(col[1], 0, "#7ee0f5", L); st(col[2], F, "#ff9a4d", L * Math.abs(Math.cos(F))); [["naturală", "естественный", "natural"], ["după P", "после P", "after P"], ["după A", "после A", "after A"]].forEach((q, i) => text(x, LX(q), col[i], y + 52, C.ink, "center", INX(11, 700)));
      const Y = Z.mic ? 180 : 222, bw = w - 40; [[1, "#ffe08a"], [0.5, "#7ee0f5"], [0.5 * k, "#ff9a4d"]].forEach(([v, c], i) => { const yy = Z.mic ? 0 : i * 24; if (Z.mic) return; cutieR(x, 20, Y + yy, bw, 13, 5, "rgba(255,255,255,.08)", null); if (v > 0.004) cutieR(x, 20, Y + yy, bw * v, 13, 5, c, null); }); if (Z.mic) { cutieR(x, 20, Y - 8, bw, 13, 5, "rgba(255,255,255,.08)", null); if (k > 0.01) cutieR(x, 20, Y - 8, bw * 0.5 * k, 13, 5, "#ff9a4d", null); } else text(x, LX(["energia luminii care trece", "энергия прошедшего света", "energy of the light that passes"]), w / 2, Y - 10, C.muted, "center", INX(11.5, 700)); });
    Z.r.f.textContent = Math.min(f, 180 - f) + "°"; Z.r.p.textContent = "50%"; Z.r.a.textContent = fx(50 * k, 1) + "%";
    Z.spune(k > 0.97 ? ["<b>Axele sunt paralele: lumina care a trecut de primul filtru trece și de al doilea.</b> Ochiul observă numai că imaginea s-a întunecat puțin; polarizarea nu o vede.", "<b>Оси параллельны: свет, прошедший первый фильтр, проходит и второй.</b> Глаз замечает только, что изображение немного потемнело; поляризацию он не видит.", "<b>The axes are parallel: the light that passed the first filter passes the second as well.</b> The eye only notices that the picture is a little darker; it cannot see polarisation."]
      : k < 0.03 ? ["<b>Axele sunt perpendiculare: aproape nicio lumină nu mai trece.</b> Unda ieșită din primul filtru oscilează vertical, iar al doilea lasă numai oscilațiile orizontale. O undă longitudinală nu ar putea fi oprită așa: lumina este undă transversală.", "<b>Оси перпендикулярны: свет почти не проходит.</b> Волна после первого фильтра колеблется вертикально, а второй пропускает только горизонтальные колебания. Продольную волну так остановить нельзя: свет — поперечная волна.", "<b>The axes are perpendicular: almost no light passes.</b> The wave leaving the first filter oscillates vertically, while the second lets through only horizontal oscillations. A longitudinal wave could not be stopped like this: light is a transverse wave."]
      : ["<b>Trece numai componenta lui E de-a lungul axei analizorului.</b> Amplitudinea se înmulțește cu cos φ, iar energia luminii cu cos²φ. La 45° trece exact jumătate din lumina polarizată.", "<b>Проходит только составляющая E вдоль оси анализатора.</b> Амплитуда умножается на cos φ, а энергия света — на cos²φ. При 45° проходит ровно половина поляризованного света.", "<b>Only the component of E along the analyser's axis passes.</b> The amplitude is multiplied by cos φ and the energy of the light by cos²φ. At 45° exactly half of the polarised light passes."]);
  });
};

/* ---------- 3.9 Unghiul lui Brewster ---------- */
S.brewsterU = (el) => {
  const Z = schela(el, { t: ["Simulare: polarizarea prin reflexie", "Симуляция: поляризация при отражении", "Simulation: polarisation by reflection"],
    i: ["Trage lampa pe arc ca să schimbi unghiul de incidență. Caută unghiul la care raza reflectată este polarizată total.", "Двигай лампу по дуге, чтобы менять угол падения. Найди угол, при котором отражённый луч полностью поляризован.", "Drag the lamp along the arc to change the angle of incidence. Find the angle at which the reflected ray is completely polarised."],
    alt: ["O rază cade pe apă sau pe sticlă; raza reflectată și cea refractată, cu oscilațiile lor", "Луч падает на воду или стекло; отражённый и преломлённый лучи с их колебаниями", "A ray falls on water or glass; the reflected and refracted rays with their oscillations"], H: 360, panou: 190,
    pasi: [["1. Aproape vertical", "1. Почти отвесно", "1. Almost vertical"], ["2. Apă, 53°", "2. Вода, 53°", "2. Water, 53°"], ["3. Sticlă, 56°", "3. Стекло, 56°", "3. Glass, 56°"], ["4. Razant", "4. Скользящий луч", "4. Grazing"]],
    rd: [["i", ["Incidența i / refracția r", "Падение i / преломление r", "Incidence i / refraction r"]], ["s", ["Suma i + r", "Сумма i + r", "Sum i + r"]], ["p", ["Gradul de polarizare al razei reflectate", "Степень поляризации отражённого луча", "Degree of polarisation of the reflected ray"]]],
    ctl: rng("i", LX(["Unghiul de incidență i, °", "Угол падения i, °", "Angle of incidence i, °"]), 0, 88, 0.5, 10) + rng("n", LX(["Indicele de refracție n₂", "Показатель преломления n₂", "Refractive index n₂"]), 1.2, 2.4, 0.01, 1.33) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const O = [190, 195], R = 158; let ta = null; Z.pas((p) => { ta = [5, 53, 56.5, 85][p]; Z.pune("n", p === 2 ? 1.52 : 1.33); }); Z.ctl.addEventListener("input", () => { ta = null; });
  tragere(Z.P, { start: (a, b) => { if (a > 380 || b > O[1] + 10 || a > O[0] + 12) return false; ta = null; return true; }, muta: (a, b) => Z.pune("i", Math.max(0, Math.min(88, Math.atan2(O[0] - a, Math.max(1, O[1] - b)) * 180 / Math.PI))), lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = Z.v("i"), e = ta - v; Z.pune("i", v + Math.sign(e) * Math.min(Math.abs(e), Math.max(0.5, dt * 55))); if (Math.abs(e) < 0.5) ta = null; } const id = Z.v("i"), n = Z.v("n"), i = Math.max(0.0005, id * Math.PI / 180), r = Math.asin(Math.sin(i) / n), Rs = (Math.sin(i - r) / Math.sin(i + r)) ** 2, Rp = (Math.tan(i - r) / Math.tan(i + r)) ** 2, P = (Rs - Rp) / (Rs + Rp), sm = id + r * 180 / Math.PI; Z.val("i", fx(id, 1)); Z.val("n", fx(n, 2));
    x.clearRect(0, 0, Z.W, Z.H); x.save(); x.beginPath(); x.roundRect(4, 4, 372, 352, 12); x.clip(); let g = x.createLinearGradient(0, 0, 0, O[1]); g.addColorStop(0, "#0c1a33"); g.addColorStop(1, "#1b3358"); x.fillStyle = g; x.fillRect(0, 0, 380, O[1]); g = x.createLinearGradient(0, O[1], 0, 360); const st = n > 1.42; g.addColorStop(0, st ? "#7fb5a8" : "#2f7fae"); g.addColorStop(1, st ? "#2c5c55" : "#0b2f4d"); x.fillStyle = g; x.fillRect(0, O[1], 380, 170); linie(x, 0, O[1], 380, O[1], "#dff4ff", 2); x.save(); x.setLineDash([6, 6]); linie(x, O[0], 14, O[0], 346, "rgba(255,255,255,.55)", 1.4); x.restore();
    const A = [O[0] - R * Math.sin(i), O[1] - R * Math.cos(i)], B = [O[0] + R * Math.sin(i), O[1] - R * Math.cos(i)], D = [O[0] + 150 * Math.sin(r), O[1] + 150 * Math.cos(r)], gl = (Rs + Rp) / 2;
    linie(x, ...A, ...O, "#ffe08a", 5); sageata(x, ...O, ...B, `rgba(255,224,138,${Math.min(1, 0.35 + gl * 1.6)})`, 2 + 5 * Math.sqrt(gl)); sageata(x, ...O, ...D, "rgba(255,224,138,.9)", 4.5);
    /* oscilațiile: săgeți în planul figurii, puncte perpendiculare pe el */ const osc = (P1, P2, ps, pp) => { const L = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]), ux = (P2[0] - P1[0]) / L, uy = (P2[1] - P1[1]) / L; for (let k = 0; k < 4; k++) { const q = 34 + k * (L - 62) / 3.6, a = P1[0] + ux * q, b = P1[1] + uy * q; if (k % 2) { if (ps > 0.06) { disc(x, a, b, 3 + 4.5 * ps, "#fff"); disc(x, a, b, 1.5 + 3.2 * ps, "#ef4444"); } } else if (pp > 0.06) { const h = 15 * pp; sageata(x, a, b, a - uy * h, b + ux * h, "#7ee0f5", 2.4); sageata(x, a, b, a + uy * h, b - ux * h, "#7ee0f5", 2.4); } } };
    osc(A, O, 1, 1); const M = Math.max(Rs, Rp, 1e-6); osc(O, B, Math.sqrt(Rs / M), Math.sqrt(Rp / M)); const Ts = 1 - Rs, Tp = 1 - Rp, Mt = Math.max(Ts, Tp, 1e-3); osc(O, D, Math.sqrt(Ts / Mt), Math.sqrt(Tp / Mt));
    x.strokeStyle = "#fff"; x.lineWidth = 1.8; if (id > 3) { x.beginPath(); x.arc(O[0], O[1], 42, -Math.PI / 2 - i, -Math.PI / 2); x.stroke(); etX(x, "i", O[0] - 54 * Math.sin(i / 2), O[1] - 54 * Math.cos(i / 2), "#fff", "center", ITX); x.beginPath(); x.arc(O[0], O[1], 46, Math.PI / 2 - r, Math.PI / 2); x.stroke(); etX(x, "r", O[0] + 60 * Math.sin(r / 2), O[1] + 62 * Math.cos(r / 2) + 4, "#fff", "center", ITX); }
    const u = 1.2; if (Math.abs(sm - 90) < u) { const f1 = [Math.sin(i), -Math.cos(i)], f2 = [Math.sin(r), Math.cos(r)], q = 17; x.strokeStyle = "#5fe39a"; x.lineWidth = 3; x.beginPath(); x.moveTo(O[0] + f1[0] * q, O[1] + f1[1] * q); x.lineTo(O[0] + (f1[0] + f2[0]) * q, O[1] + (f1[1] + f2[1]) * q); x.lineTo(O[0] + f2[0] * q, O[1] + f2[1] * q); x.stroke(); }
    g = x.createRadialGradient(...A, 2, ...A, 24); g.addColorStop(0, "#fff"); g.addColorStop(0.4, "#ffe08a"); g.addColorStop(1, "rgba(255,224,138,0)"); x.fillStyle = g; x.beginPath(); x.arc(...A, 24, 0, PI2); x.fill(); x.restore(); text(x, LX(st ? ["sticlă", "стекло", "glass"] : ["apă", "вода", "water"]), 18, 344, "#fff", "left", INX(14, 800)); text(x, LX(["aer", "воздух", "air"]), 18, 184, "#cfe0f5", "left", INX(14, 800));
    Z.panou(["Raza reflectată", "Отражённый луч", "The reflected ray"], (x, w) => { const bl = Z.mic ? 86 : 150, Y = 52 + bl, m = Math.max(0.001, Rs, Rp); [[Rs, "#ef4444", ["perpendicular", "поперёк", "crosswise"]], [Rp, "#7ee0f5", ["în plan", "в плоскости", "in the plane"]]].forEach(([v, c, s], k) => { const X = w * (k ? 0.68 : 0.32); cutieR(x, X - 24, 48, 48, bl + 4, 6, "rgba(255,255,255,.07)", null); cutieR(x, X - 24, Y - bl * v / m, 48, Math.max(1, bl * v / m), 5, c, null); text(x, LX(s), X, Y + 20, C.ink, "center", INX(12, 700)); text(x, (v * 100 < 0.05 ? "0" : fx(v * 100, 1)) + "%", X, Y + 37, C.muted, "center", INX(12, 700)); });
      if (!Z.mic) { const YB = Y + 82; text(x, LX(["gradul de polarizare P", "степень поляризации P", "degree of polarisation P"]), w / 2, YB - 10, C.muted, "center", INX(12, 700)); cutieR(x, 20, YB, w - 40, 16, 6, "rgba(255,255,255,.08)", null); if (P > 0.01) cutieR(x, 20, YB, (w - 40) * P, 16, 6, P > 0.995 ? "#5fe39a" : "#ffd166", null); } });
    Z.r.i.textContent = fx(id, 1) + "° / " + fx(r * 180 / Math.PI, 1) + "°"; Z.r.s.textContent = fx(sm, 1) + "°"; Z.r.p.textContent = fx(Math.abs(P) * 100, 1) + "%";
    Z.spune(Math.abs(sm - 90) < u ? ["<b>Unghiul lui Brewster: raza reflectată și cea refractată sunt perpendiculare, iar lumina reflectată este polarizată total.</b> Au rămas numai oscilațiile perpendiculare pe planul figurii, adică paralele cu suprafața. tg i = n₂/n₁.", "<b>Угол Брюстера: отражённый и преломлённый лучи перпендикулярны, а отражённый свет полностью поляризован.</b> Остались только колебания поперёк плоскости рисунка, то есть параллельные поверхности. tg i = n₂/n₁.", "<b>Brewster's angle: the reflected and refracted rays are perpendicular and the reflected light is completely polarised.</b> Only the oscillations perpendicular to the plane of the figure remain, that is, parallel to the surface. tan i = n₂/n₁."]
      : id < 12 ? ["<b>La incidență aproape normală raza reflectată nu este polarizată.</b> Ambele feluri de oscilații se reflectă la fel de slab, câteva procente.", "<b>При почти отвесном падении отражённый луч не поляризован.</b> Оба вида колебаний отражаются одинаково слабо, на несколько процентов.", "<b>At almost normal incidence the reflected ray is not polarised.</b> Both kinds of oscillation are reflected equally weakly, a few per cent."]
      : id > 78 ? ["<b>La unghiuri foarte mari se reflectă aproape toată lumina, iar polarizarea scade din nou.</b> De aceea Soarele aflat jos deasupra lacului orbește.", "<b>При очень больших углах отражается почти весь свет, а поляризация снова уменьшается.</b> Поэтому низкое Солнце над озером слепит.", "<b>At very large angles almost all the light is reflected and the polarisation decreases again.</b> That is why a low Sun over a lake is blinding."]
      : ["<b>Raza reflectată este parțial polarizată: oscilațiile paralele cu suprafața se reflectă mai bine.</b> Ochelarii polarizanți, cu axa verticală, opresc tocmai aceste oscilații.", "<b>Отражённый луч частично поляризован: колебания, параллельные поверхности, отражаются лучше.</b> Поляризационные очки с вертикальной осью задерживают именно их.", "<b>The reflected ray is partially polarised: oscillations parallel to the surface are reflected better.</b> Polarising glasses, with a vertical axis, stop exactly these oscillations."]);
  });
};

/* ---------- 3.10 De ce este cerul albastru ---------- */
S.cerulU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: culoarea cerului și a Soarelui", "Симуляция: цвет неба и Солнца", "Simulation: the colour of the sky and of the Sun"],
    i: ["Trage Soarele pe cer, de la amiază până la apus. Culorile sunt calculate din legea lui Rayleigh.", "Веди Солнце по небу от полудня до заката. Цвета рассчитаны по закону Рэлея.", "Drag the Sun across the sky, from noon to sunset. The colours are computed from Rayleigh's law."],
    alt: ["Cerul deasupra unor dealuri, cu Soarele la diferite înălțimi", "Небо над холмами и Солнце на разной высоте", "The sky above hills, with the Sun at different heights"], H: mic0 ? 400 : 420,
    pasi: [["1. Amiază", "1. Полдень", "1. Noon"], ["2. După-amiază", "2. После полудня", "2. Afternoon"], ["3. Apus", "3. Закат", "3. Sunset"], ["4. Pe Lună", "4. На Луне", "4. On the Moon"]],
    rd: [["d", ["Drumul prin atmosferă", "Путь в атмосфере", "Path through the atmosphere"]], ["b", ["Albastru care ajunge direct", "Синий, дошедший напрямую", "Blue that arrives directly"]], ["r", ["Roșu care ajunge direct", "Красный, дошедший напрямую", "Red that arrives directly"]]],
    ctl: rng("h", LX(["Înălțimea Soarelui, °", "Высота Солнца, °", "Height of the Sun, °"]), 0, 65, 0.5, 60) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; const HS = H - 96, NW = 96, NH = 60, T = tampon(NW, NH), OR = HS - 46, SY = (h) => OR - h / 70 * (OR - 26); const RGB = [0, 0, 0]; let ta = null, luna = false, SX = W * 0.62, ch = "", ca = 0;
  Z.pas((p) => { luna = p === 3; ta = [60, 25, 3, 40][p]; }); Z.g("h").addEventListener("input", () => { ta = null; }); tragere(Z.P, { start: (a, b) => { if (b > HS) return false; ta = null; return true; }, muta: (a, b) => { SX = Math.max(26, Math.min(W - 26, a)); Z.pune("h", Math.max(0, Math.min(65, (OR - b) / (OR - 26) * 70))); }, lasa: () => {} });
  const am = (h) => 1 / (Math.sin(Math.max(0, h) * Math.PI / 180) + 0.15 * Math.pow(Math.max(0, h) + 3.885, -1.253)), LA = [680, 535, 450], TA = LA.map((l) => 0.0084 * Math.pow(l / 1000, -4.08)), AE = [0.05, 0.06, 0.08];
  return bucla(Z.P.c, (dt) => {
    if (ta !== null) { const v = Z.v("h"), e = ta - v; Z.pune("h", v + Math.sign(e) * Math.min(Math.abs(e), Math.max(0.5, dt * 32))); if (Math.abs(e) < 0.5) ta = null; } const h = Z.v("h"), m = am(h); Z.val("h", fx(h, 1)); ca += ((luna ? 1 : 0) - ca) * Math.min(1, dt * 4); const at = 1 - ca;
    const k = [h, Math.round(SX), Math.round(ca * 50)].join(); if (k !== ch) { ch = k; for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) { const X = (i + 0.5) / NW * W, Y = (j + 0.5) / NH * HS, e = Math.max(0.3, (OR - Y) / (OR - 26) * 70), mv = Math.min(am(e), 26), q = (j * NW + i) * 4, ds = Math.hypot((X - SX) / W * 120, e - h), cs = Math.cos(ds * Math.PI / 180), fz = 0.75 * (1 + cs * cs); for (let c = 0; c < 3; c++) { const t1 = TA[c], tt = t1 + AE[c] * 0.25, jos = Math.exp(-e / 11), me = Math.min(m, 13) * (0.10 + 0.90 * jos); let v = t1 * fz * Math.exp(-tt * me) * (1 - Math.exp(-tt * mv)) / tt * 1.15 + (0.35 * Math.exp(-ds / 6) + 0.16 * Math.exp(-ds / 24)) * Math.exp(-tt * Math.min(m, 13) * 0.8) * (1 + 1.6 * (1 - Math.min(1, h / 14))); RGB[c] = v; } { const g = (0.55 + 0.45 * Math.min(1, h / 16)) * at, L = (RGB[0] + RGB[1] + RGB[2]) / 3; for (let c = 0; c < 3; c++) { const v = Math.max(0, L + (RGB[c] - L) * 1.55) * g; T.d[q + c] = 255 * Math.pow(1 - Math.exp(-2.9 * v), 0.72) + (c === 2 ? 8 : 3); } } T.d[q + 3] = 255; } T.gata(); }
    x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, HS, 12); x.clip(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(T.c, 0, 0, W, HS); if (ca > 0.4) { x.globalAlpha = (ca - 0.4) / 0.6; for (let i = 0; i < 70; i++) disc(x, (i * 137.5) % W, (i * 71.3) % (OR - 10), i % 7 ? 0.9 : 1.5, "#fff"); x.globalAlpha = 1; }
    const tr = LA.map((l, c) => Math.exp(-(TA[c] + AE[c]) * m * at)), sc = tr.map((v) => 255 * Math.pow(Math.min(1, v / Math.max(tr[0], 0.001)), 0.55)), sy = SY(h), g = x.createRadialGradient(SX, sy, 4, SX, sy, 46); g.addColorStop(0, rgbL(sc)); g.addColorStop(0.32, rgbL(sc, 0.9)); g.addColorStop(0.42, rgbL(sc, 0.32 * at)); g.addColorStop(1, rgbL(sc, 0)); x.fillStyle = g; x.beginPath(); x.arc(SX, sy, 46, 0, PI2); x.fill(); disc(x, SX, sy, 15, rgbL(sc));
    const lum = 0.16 + 0.84 * Math.min(1, h / 35); [[0, 24, [70, 92, 110], 0.011, 0.4], [14, 20, [52, 88, 58], 0.017, 2], [32, 14, [34, 66, 34], 0.012, 4]].forEach(([dy, A, c, f, p]) => { const cc = luna ? [92, 92, 96].map((v) => v * (1 - dy / 90)) : c.map((v, i) => v * lum * (0.6 + 0.4 * sc[i] / 255)); x.fillStyle = rgbL(cc); x.beginPath(); x.moveTo(0, HS); for (let X = 0; X <= W + 6; X += 6) x.lineTo(X, OR + 9 + dy + A * 0.3 - A * (0.5 + 0.5 * Math.sin(X * f + p) * Math.cos(X * f * 0.43 + p * 2))); x.lineTo(W, HS); x.fill(); }); x.restore();
    /* ce rămâne din lumina directă */ const Y0 = HS + 30, BW = (W - 40) / 3; text(x, LX(["Ce rămâne din lumina venită direct de la Soare", "Что остаётся от прямого солнечного света", "What remains of the light coming straight from the Sun"]), W / 2, HS + 21, C.ink, "center", INX(mic0 ? 12 : 13.5, 800)); [["albastru", "синий", "blue"], ["verde", "зелёный", "green"], ["roșu", "красный", "red"]].forEach((n, i) => { const c = 2 - i, X = 10 + i * (BW + 10), v = tr[c]; cutieR(x, X, Y0, BW, 22, 6, "rgba(255,255,255,.08)", null); if (v > 0.004) cutieR(x, X, Y0, Math.max(3, BW * v), 22, 6, ["#ef4444", "#22c55e", "#3b82f6"][c], null); text(x, LX(n) + ": " + Math.round(v * 100) + "%", X + BW / 2, Y0 + 42, C.ink, "center", INX(12.5, 700)); });
    Z.r.d.textContent = luna ? "0" : LX(["de ", "в ", ""]) + fx(m, 1) + LX([" ori mai lung decât vertical", " раза длиннее отвесного", " times the vertical path"]); Z.r.b.textContent = Math.round(tr[2] * 100) + "%"; Z.r.r.textContent = Math.round(tr[0] * 100) + "%";
    Z.spune(luna ? ["<b>Pe Lună nu este atmosferă, deci lumina nu are pe ce să se împrăștie.</b> Cerul este negru chiar ziua, iar Soarele este alb.", "<b>На Луне нет атмосферы, и свету не на чем рассеиваться.</b> Небо чёрное даже днём, а Солнце белое.", "<b>There is no atmosphere on the Moon, so light has nothing to scatter on.</b> The sky is black even in daytime and the Sun is white."]
      : h < 8 ? ["<b>La apus lumina străbate un strat de aer de peste zece ori mai gros.</b> Albastrul s-a împrăștiat aproape tot pe drum. Până la tine ajung direct mai ales oranjul și roșul.", "<b>На закате свет проходит слой воздуха более чем в десять раз толще.</b> Синий почти весь рассеялся по дороге. Напрямую до тебя доходят в основном оранжевый и красный.", "<b>At sunset the light crosses a layer of air more than ten times thicker.</b> Almost all the blue has been scattered on the way. Mostly orange and red reach you directly."]
      : h < 35 ? ["<b>Soarele coboară, drumul prin aer se lungește și discul devine mai galben.</b> Cerul de deasupra rămâne albastru, iar lângă orizont este mai albicios.", "<b>Солнце опускается, путь в воздухе удлиняется, и диск желтеет.</b> Небо над головой остаётся синим, а у горизонта белёсое.", "<b>The Sun is going down, the path through the air gets longer and the disc turns yellower.</b> The sky overhead stays blue, while near the horizon it is whitish."]
      : ["<b>Moleculele aerului împrăștie albastrul de peste patru ori mai puternic decât roșul.</b> De aceea, oriunde te uiți pe cer, în afară de Soare, vine spre tine lumină albastră împrăștiată.", "<b>Молекулы воздуха рассеивают синий свет в четыре с лишним раза сильнее красного.</b> Поэтому, куда ни посмотри на небе, кроме Солнца, к тебе идёт рассеянный синий свет.", "<b>Air molecules scatter blue more than four times as strongly as red.</b> So wherever you look in the sky, except at the Sun, scattered blue light comes to you."]);
  });
};

/* ---------- 3.10 Cerul într-un acvariu: apă cu lapte ---------- */
S.lapteU = (el) => {
  const mic0 = el.clientWidth && el.clientWidth < 480, Z = schela(el, { t: ["Simulare: cerul într-un acvariu", "Симуляция: небо в аквариуме", "Simulation: the sky in an aquarium"],
    i: ["Atinge pipeta ca să mai cadă o picătură de lapte. Trage ochiul de-a lungul vasului: ce culoare vede din lateral?", "Коснись пипетки, чтобы упала ещё капля молока. Веди глаз вдоль сосуда: какой цвет виден сбоку?", "Tap the dropper to add another drop of milk. Drag the eye along the tank: what colour does it see from the side?"],
    alt: ["Un vas lung cu apă și lapte, o lanternă, un ecran și un ochi care privește din lateral", "Длинный сосуд с водой и молоком, фонарь, экран и глаз, смотрящий сбоку", "A long tank of water and milk, a torch, a screen and an eye looking from the side"], H: 340,
    pasi: [["1. Apă curată", "1. Чистая вода", "1. Clean water"], ["2. Câteva picături", "2. Несколько капель", "2. A few drops"], ["3. Mai mult lapte", "3. Больше молока", "3. More milk"], ["4. Privește de la capăt", "4. Смотри с торца", "4. Look from the end"]],
    rd: [["v", ["Ochiul vede", "Глаз видит", "The eye sees"]], ["e", ["Pata de pe ecran", "Пятно на экране", "Patch on the screen"]]],
    ctl: rng("n", LX(["Picături de lapte", "Капли молока", "Drops of milk"]), 0, 20, 1, 0) });
  const { x, C, W, H } = Z; Z.P.c.style.maxHeight = "none"; const X1 = mic0 ? 84 : 130, X2 = W - (mic0 ? 66 : 100), Y1 = 96, Y2 = 206, CY = 152; let n = 0, ta = 0, eye = 0.15, tE = null, pic = null; const DR = [mic0 ? 200 : 330, 44];
  Z.pas((p) => { ta = [0, 5, 14, 14][p]; tE = [0.15, 0.12, 0.12, 0.96][p]; Z.pune("n", ta); }); Z.g("n").addEventListener("input", () => { ta = Z.v("n"); });
  tragere(Z.P, { start: (a, b) => { if (Math.abs(a - DR[0]) < 34 && b < 88) { pic = 0; ta = Math.min(20, ta + 1); Z.pune("n", ta); return false; } if (b > 212) { tE = null; return true; } return false; }, muta: (a) => { eye = Math.max(0, Math.min(1, (a - X1) / (X2 - X1))); }, lasa: () => {} });
  const K = (l) => 0.0095 * Math.pow(l / 1000, -4), LA = [620, 560, 455]; const tr = (u) => LA.map((l) => Math.exp(-K(l) * n * u * 0.9)), im = (u) => LA.map((l, c) => K(l) * n * tr(u)[c]);
  const cS = (s) => { const m = Math.max(...s, 1e-9), b = 1 - Math.exp(-m * 1.1); return s.map((v) => 255 * b * (0.32 + 0.68 * v / m)); }; const vz = (v, g) => { const m = Math.max(...v, 1e-6); return v.map((q) => 255 * Math.pow(q / m, 0.75) * g); };
  return bucla(Z.P.c, (dt) => {
    n += (ta - n) * Math.min(1, dt * 2.5); if (Math.abs(ta - n) < 0.01) n = ta; if (tE !== null) eye += (tE - eye) * Math.min(1, dt * 3); Z.val("n", String(Math.round(ta))); if (pic !== null) { pic += dt * 260; if (pic > 60) pic = null; }
    x.clearRect(0, 0, W, H); cutieR(x, 0, 0, W, H, 12, "#0a0f1c", null); x.fillStyle = "#2a1c12"; x.fillRect(0, Y2 + 6, W, 10);
    /* lanterna */ const LW = X1 - 30; let g = x.createLinearGradient(0, CY - 18, 0, CY + 18); g.addColorStop(0, "#334155"); g.addColorStop(0.35, "#94a3b8"); g.addColorStop(1, "#0f172a"); cutieR(x, 6, CY - 13, LW - 12, 26, 5, g, null); x.fillStyle = g; x.beginPath(); x.moveTo(LW - 8, CY - 13); x.lineTo(LW + 8, CY - 22); x.lineTo(LW + 8, CY + 22); x.lineTo(LW - 8, CY + 13); x.fill(); x.fillStyle = "rgba(255,252,240,.9)"; x.fillRect(LW + 8, CY - 16, X1 - LW - 8, 32);
    /* vasul: fiecare fâșie are culoarea luminii împrăștiate acolo */ const N = X2 - X1; for (let i = 0; i < N; i += 2) { const u = i / N, s = im(u), t = tr(u), sg = cS(s); x.fillStyle = rgbL(sg.map((v, c) => v * 0.42 + [10, 24, 40][c] * 0.8)); x.fillRect(X1 + i, Y1 + 8, 2.4, Y2 - Y1 - 8); const g2 = x.createLinearGradient(0, CY - 24, 0, CY + 24), c1 = sg.map((v, c) => Math.min(255, v * 1.3 + 14 * t[c])); g2.addColorStop(0, rgbL(c1, 0)); g2.addColorStop(0.3, rgbL(c1, 1)); g2.addColorStop(0.7, rgbL(c1, 1)); g2.addColorStop(1, rgbL(c1, 0)); x.fillStyle = g2; x.fillRect(X1 + i, CY - 24, 2.4, 48); }
    x.strokeStyle = "rgba(190,225,255,.75)"; x.lineWidth = 3; x.strokeRect(X1, Y1, X2 - X1, Y2 - Y1); linie(x, X1, Y1 + 8, X2, Y1 + 8, "rgba(210,235,255,.6)", 1.6);
    /* ecranul de la capăt */ const te = tr(1), sc = vz(te, Math.min(1, 0.45 + te[0])); x.fillStyle = "#cbd5e1"; x.fillRect(W - (mic0 ? 30 : 46), 74, 12, 138); x.fillStyle = rgbL(sc, 0.16 + 0.5 * te[0]); x.beginPath(); x.moveTo(X2 + 2, CY - 16); x.lineTo(W - (mic0 ? 30 : 46), CY - 22); x.lineTo(W - (mic0 ? 30 : 46), CY + 22); x.lineTo(X2 + 2, CY + 16); x.fill(); x.save(); x.shadowColor = rgbL(sc); x.shadowBlur = 16; x.fillStyle = rgbL(sc); x.fillRect(W - (mic0 ? 31 : 47), CY - 23, 9, 46); x.restore();
    /* pipeta */ cutieR(x, DR[0] - 6, 26, 12, 34, 4, "rgba(230,240,255,.65)", "#e2e8f0"); x.fillStyle = "#fff"; x.fillRect(DR[0] - 4, 40, 8, 18); x.beginPath(); x.moveTo(DR[0] - 5, 60); x.lineTo(DR[0] + 5, 60); x.lineTo(DR[0], 74); x.fillStyle = "#e2e8f0"; x.fill(); cutieR(x, DR[0] - 9, 6, 18, 24, 8, "#ef4444", null); etX(x, LX(["lapte", "молоко", "milk"]), DR[0] + 16, 36, "#fff", "left", INX(12, 800)); if (pic !== null) disc(x, DR[0], 76 + pic * 0.4, 5, "#fff");
    /* ochiul și ce vede */ const ex = X1 + eye * N, s = im(eye), cv = n < 0.3 ? [16, 24, 36] : (() => { const m = Math.max(...s, 1e-9), b = 0.55 + 0.45 * (1 - Math.exp(-m * 1.1)); return s.map((v) => 255 * b * (0.32 + 0.68 * v / m)); })(); x.save(); x.setLineDash([4, 5]); linie(x, ex, CY + 20, ex, 262, "#fff", 1.5); x.restore(); x.fillStyle = "#fff"; x.beginPath(); x.ellipse(ex, 278, 26, 15, 0, 0, PI2); x.fill(); disc(x, ex, 278, 11, "#2b6cb0"); disc(x, ex, 278, 5.5, "#0b1020"); sageata(x, ex + 34, 278, ex + 56, 278, "#fff", 2.5); sageata(x, ex - 34, 278, ex - 56, 278, "#fff", 2.5); const bx = ex > W / 2 ? 20 : W - 130; cutieR(x, bx, 230, 110, 66, 10, rgbL(cv), "#fff"); text(x, LX(["ochiul vede", "глаз видит", "the eye sees"]), bx + 55, 316, C.ink, "center", INX(12, 700));
    const nv = n < 0.3 ? ["aproape nimic", "почти ничего", "almost nothing"] : cv[2] > cv[0] * 1.35 ? ["albăstrui", "голубоватый", "bluish"] : cv[2] > cv[0] * 1.02 ? ["alb-albăstrui", "бело-голубой", "bluish white"] : cv[2] > cv[0] * 0.93 ? ["albicios", "белёсый", "whitish"] : ["gălbui", "желтоватый", "yellowish"]; Z.r.v.textContent = LX(nv); Z.r.e.textContent = LX(n < 0.3 ? ["albă", "белое", "white"] : te[2] / te[0] > 0.75 ? ["alb-gălbuie", "желтоватое", "yellowish white"] : te[2] / te[0] > 0.4 ? ["galben-oranj", "жёлто-оранжевое", "yellow-orange"] : ["roșiatică", "красноватое", "reddish"]);
    Z.spune(n < 0.3 ? ["<b>În apa foarte curată fasciculul aproape nu se vede din lateral.</b> Mediul este omogen: undele împrăștiate de molecule se sting între ele în toate direcțiile, în afară de cea înainte.", "<b>В очень чистой воде луч сбоку почти не виден.</b> Среда однородна: волны, рассеянные молекулами, гасят друг друга во всех направлениях, кроме прямого.", "<b>In very clean water the beam is almost invisible from the side.</b> The medium is homogeneous: the waves scattered by the molecules cancel in all directions except forward."]
      : eye > 0.72 && n > 8 ? ["<b>Spre capătul vasului și lumina împrăștiată devine gălbuie.</b> Albastrul s-a pierdut pe drum. Așa se colorează norii aflați lângă Soarele care apune.", "<b>К концу сосуда и рассеянный свет желтеет.</b> Синий потерялся по дороге. Так окрашиваются облака возле заходящего Солнца.", "<b>Towards the end of the tank even the scattered light turns yellowish.</b> The blue was lost on the way. This is how clouds near the setting Sun get their colour."]
      : ["<b>Din lateral laptele diluat pare albăstrui, iar pata de pe ecran devine galbenă, apoi roșiatică.</b> Picăturile minuscule de grăsime împrăștie mai ales albastrul. Fă experimentul acasă cu un pahar, o lanternă și câteva picături de lapte.", "<b>Сбоку разбавленное молоко кажется голубоватым, а пятно на экране желтеет, затем краснеет.</b> Крошечные капельки жира рассеивают в основном синий. Проделай опыт дома: стакан, фонарик и несколько капель молока.", "<b>From the side the diluted milk looks bluish, while the patch on the screen turns yellow and then reddish.</b> The tiny droplets of fat scatter mostly blue. Do the experiment at home with a glass, a torch and a few drops of milk."]);
  });
};
Object.assign(GEN, { mun: "img/u-3-10.webp" });

/* == sfârșit simulările capitolului 3 == */
/* == simulările capitolului 4 == */
/* ---------- Capitolul 4: teoria relativității restrânse ---------- */
const gamR = (b) => 1 / Math.sqrt(1 - b * b), CZ = "c";
/* alunecă lin spre o valoare țintă */
const spre = (Z, k, T, dt, vit) => { if (T.v === null) return; const e = Z.g(k), a = +e.value, d = T.v - a, p = Math.max(+e.step, dt * vit); if (Math.abs(d) <= p) { Z.pune(k, T.v); T.v = null; } else Z.pune(k, a + Math.sign(d) * p); };
const cerS = (x, W, H, st) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#050b1c"); g.addColorStop(1, "#13224a"); cutieR(x, 0, 0, W, H, 12, g, null); for (const [a, b, r] of st) disc(x, a * W, b * H, r, "rgba(255,255,255,.75)"); };
const STELE = Array.from({ length: 60 }, (_, i) => [((i * 73) % 101) / 101, ((i * 37) % 89) / 89, 0.5 + (i % 4) * 0.35]);
/* obiecte realiste (randări 3D proprii) */
Object.assign(GEN, { vagon: "img/r4-vagon.webp", vagonn: "img/r4-vagonn.webp", cale: "img/r4-cale.webp", fundal: "img/r4-fundal.webp", bila: "img/r4-bila.webp", lanterna: "img/r4-lanterna.webp", camera: "img/r4-camera.webp", ceas4: "img/r4-ceas.webp", lespede: "img/r4-lespede.webp", cuva: "img/r4-cuva.webp", nava: "img/r4-nava.webp", sonda: "img/r4-sonda.webp", rigla: "img/r4-rigla.webp", orbita: "img/r4-orbita.webp", cantar: "img/r4-cantar.webp", mar: "img/r4-mar.webp", moneda: "img/r4-moneda.webp", agrafa: "img/r4-agrafa.webp", graunte: "img/r4-graunte.webp", carbune: "img/r4-carbune.webp", tub: "img/r4-tub.webp", ceasd: "img/r4-ceasd.webp", masa: "img/r4-masa.webp" });
const im4 = (k) => { const m = genPoza(k); return m.complete && m.naturalWidth ? m : null; };
/* desenează obiectul k centrat în (X, Y); înălțimea lipsă se ia din proporții */
const ob4 = (x, k, X, Y, w, h) => { const m = im4(k); if (!m) return 0; const hh = h || w * m.naturalHeight / m.naturalWidth; x.drawImage(m, X - w / 2, Y - hh / 2, w, hh); return hh; };
const inal4 = (k, w) => { const m = im4(k); return m ? w * m.naturalHeight / m.naturalWidth : w / 3; };
/* orbita: o fâșie din fotografie; yt = de unde începe tăietura (0…1) */
const orb4 = (x, W, H, yt = 0.25, um = 0) => { x.save(); x.beginPath(); x.roundRect(0, 0, W, H, 12); x.clip(); x.fillStyle = "#04070f"; x.fillRect(0, 0, W, H); const m = im4("orbita"); if (m) { const s = Math.max(W / m.naturalWidth, H / (m.naturalHeight * (1 - yt))); x.drawImage(m, 0, -m.naturalHeight * s * yt, m.naturalWidth * s, m.naturalHeight * s); } if (um) { x.fillStyle = `rgba(3,7,18,${um})`; x.fillRect(0, 0, W, H); } x.restore(); };
/* câmp, copaci, cale ferată și peron; k = pixeli pe metru, Yr = nivelul șinei din față, d = cât s-a deplasat observatorul */
const cale4 = (x, W, Yr, k, d) => { const m = im4("cale"); if (!m) return; const w = 6.4 * k, h = w * 0.36, o = ((d % w) + w) % w; for (let X = -o; X < W; X += w) x.drawImage(m, X, Yr - 0.478 * h, w + 0.6, h); };
const camp4 = (x, W, Yr, k, d, hf) => { const g = x.createLinearGradient(0, 0, 0, Yr); g.addColorStop(0, "#5c9fdb"); g.addColorStop(1, "#dcebf6"); x.fillStyle = g; x.fillRect(0, 0, W, Yr + 60); const m = im4("fundal"); if (m) { const w = hf * m.naturalWidth / m.naturalHeight, o = (((d * 0.3) % w) + w) % w; for (let X = -o; X < W; X += w) x.drawImage(m, X, Yr - 0.45 * 2.3 * k - hf + 3, w + 0.6, hf); } cale4(x, W, Yr, k, d); };
/* vagonul: X = capătul din stânga, w = lungimea văzută, kv = pixeli pe metru pe verticală */
const vag4 = (x, key, X, Yr, w, kv) => { const m = im4(key); if (m) { const kx = w / 15, h = 17 * kv * m.naturalHeight / m.naturalWidth; x.drawImage(m, X - kx, Yr - 0.847 * h, 17 * kx, h); } };
const YMASA = (Yr, kv) => Yr - (0.847 - 0.536) * 6.056 * kv;
const flac4 = (x, X, Y, l, h) => { const g = x.createLinearGradient(X - l, 0, X, 0); g.addColorStop(0, "rgba(80,160,255,0)"); g.addColorStop(0.55, "rgba(110,200,255,.45)"); g.addColorStop(1, "rgba(235,250,255,.95)"); x.save(); x.filter = "blur(2px)"; x.fillStyle = g; x.beginPath(); x.moveTo(X, Y - h / 2); x.quadraticCurveTo(X - l * 0.4, Y - h * 0.6, X - l, Y); x.quadraticCurveTo(X - l * 0.4, Y + h * 0.6, X, Y + h / 2); x.fill(); x.restore(); };
const foton4 = (x, X, Y, r, c = "255,236,150") => { const g = x.createRadialGradient(X, Y, 0, X, Y, r * 3.2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, `rgba(${c},.95)`); g.addColorStop(1, `rgba(${c},0)`); disc(x, X, Y, r * 3.2, g); };

/* ---------- 4.1 Trenul: cine cu ce viteză se mișcă ---------- */
S.trenU = (el) => {
  const Z = schela(el, { t: ["Simulare: aceeași mișcare, doi observatori", "Симуляция: одно движение, два наблюдателя", "Simulation: one motion, two observers"],
    i: ["Trage de vârful săgeților albastră și portocalie ca să schimbi vitezele. Butoanele schimbă locul din care privești.", "Тяни за концы синей и оранжевой стрелок, чтобы менять скорости. Кнопки меняют место наблюдения.", "Drag the tips of the blue and orange arrows to change the speeds. The buttons change the place you watch from."],
    alt: ["O minge se rostogolește pe masa unui vagon în mișcare; jos sunt săgețile vitezelor", "Мяч катится по столу движущегося вагона; внизу стрелки скоростей", "A ball rolls along the table of a moving carriage; the velocity arrows are below"], H: 350,
    pasi: [["1. Privești de pe peron", "1. Смотришь с платформы", "1. Watch from the platform"], ["2. Privești din tren", "2. Смотришь из поезда", "2. Watch from the train"], ["3. Mingea merge înapoi", "3. Мяч катится назад", "3. The ball rolls back"], ["4. Aprinde lanterna", "4. Включи фонарик", "4. Turn on the torch"]],
    rd: [["a", ["Față de tren", "Относительно поезда", "Relative to the train"]], ["b", ["Față de peron", "Относительно платформы", "Relative to the platform"]]],
    ctl: rng("u", LX(["Viteza trenului u, m/s", "Скорость поезда u, м/с", "Speed of the train u, m/s"]), 0, 30, 1, 15) + rng("w", LX(["Viteza mingii în tren υ′, m/s", "Скорость мяча в поезде υ′, м/с", "Speed of the ball in the train υ′, m/s"]), -5, 5, 0.5, 2) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; let tr = false, lum = false, tx0 = 0, om = 0, dr = 0, f = 0, pr = null, raz = 0; const wv = mic ? 285 : 430, kv = wv / 15, Yr = 214 - 1.2 * kv, Ym = YMASA(Yr, kv), X0 = mic ? 132 : 240, K = (W - X0 - 24) / 35;
  Z.pas((p) => { tr = p === 1; lum = p === 3; if (p === 0) { Z.pune("u", 15); Z.pune("w", 2); } if (p === 2) { Z.pune("u", 15); Z.pune("w", -3); } if (p === 3) { raz = 0; Z.pune("w", 0); } });
  const vf = () => [X0 + Z.v("u") * K, X0 + Z.v("w") * K];
  tragere(Z.P, { start: (a, b) => { const [p, q] = vf(); pr = Math.abs(b - 252) < 18 && Math.abs(a - p) < 40 ? "u" : Math.abs(b - 284) < 18 && Math.abs(a - q) < 40 ? "w" : null; return !!pr; }, muta: (a) => { const e = Z.g(pr); Z.pune(pr, Math.max(+e.min, Math.min(+e.max, (a - X0) / K))); }, lasa: () => { pr = null; } });
  return bucla(Z.P.c, (dt) => {
    const u = Z.v("u"), w = Z.v("w"); Z.val("u", String(u)); Z.val("w", fx(w, 1).replace("-", "−")); const s = mic ? 5 : 7; if (!tr) tx0 += dt * u * s; else dr += dt * u * s; om += dt * w * s * 1.6; f += dt * Math.abs(w) * 3; raz += dt * 260; const rb = mic ? 9 : 12, L0 = wv - 60; om = ((om % L0) + L0) % L0;
    x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, 214, 12); x.clip(); camp4(x, W, Yr, kv, dr, mic ? 118 : 150);
    const X = tr ? (W - wv) / 2 : ((tx0 + (W - wv) / 2 + wv + kv) % (W + wv + 2 * kv)) - wv - kv, xm = X + 30 + om, um = x.createLinearGradient(0, Yr - 3, 0, Yr + 7); um.addColorStop(0, "rgba(0,0,0,.45)"); um.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = um; x.fillRect(X + 4, Yr - 3, wv - 8, 10); vag4(x, "vagon", X, Yr, wv, kv);
    if (lum) { const xl = X + 0.18 * wv, w1 = mic ? 44 : 64, hl = inal4("lanterna", w1), y1 = Ym - hl / 2 + 1, x1 = xl + w1 / 2, r = Math.min(raz % (W + 260), W - x1 + 20); if (r > 0) { const g = x.createLinearGradient(x1, 0, x1 + Math.max(r, 1), 0); g.addColorStop(0, "rgba(255,244,190,.95)"); g.addColorStop(1, "rgba(255,238,150,.55)"); x.fillStyle = g; x.beginPath(); x.moveTo(x1, y1 - hl * 0.4); x.lineTo(x1 + r, y1 - hl * 0.55 - r * 0.02); x.lineTo(x1 + r, y1 + hl * 0.55 + r * 0.02); x.lineTo(x1, y1 + hl * 0.4); x.fill(); } ob4(x, "lanterna", xl, y1, w1); }
    else { x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(xm, Ym + 1, rb, 2.5, 0, 0, PI2); x.fill(); x.save(); x.translate(xm, Ym - rb + 1); x.rotate(om / rb); ob4(x, "bila", 0, 0, 2 * rb, 2 * rb); x.restore(); }
    /* stâlpii ferestrelor rămân în fața mingii */ const mv = im4("vagon"); if (mv) for (const q of [-3.5, 0, 3.5]) { const sw = mv.naturalWidth / 17, hv = 17 * kv * mv.naturalHeight / mv.naturalWidth; x.drawImage(mv, (8.5 + q - 0.09) * sw, 0.28 * mv.naturalHeight, 0.18 * sw, 0.27 * mv.naturalHeight, X + (7.5 + q - 0.09) * kv, Yr - 0.847 * hv + 0.28 * hv, 0.18 * kv, 0.27 * hv); }
    if (w && !lum) sageata(x, xm, Ym - 2 * rb - 7, xm + Math.sign(w) * (16 + Math.abs(w) * 5), Ym - 2 * rb - 7, "#ff8a3d", 3.5);
    const xp = tr ? ((-dr % (W + 120)) + W + 120) % (W + 120) - 60 : mic ? 34 : 60, hc = mic ? 92 : 118, mc = im4("camera"); if (mc) x.drawImage(mc, xp - hc * mc.naturalWidth / mc.naturalHeight / 2, 211 - hc, hc * mc.naturalWidth / mc.naturalHeight, hc); x.restore();
    /* săgețile vitezelor */ const y = [252, 284, 318], sum = u + w, et = (Y, t, c) => text(x, LX(t), 10, Y + 5, c, "left", INX(mic ? 11 : 13, 800)); et(y[0], mic ? ["trenul, u", "поезд, u", "the train, u"] : ["trenul față de peron, u", "поезд отн. платформы, u", "train to platform, u"], "#8fc2ff"); et(y[1], mic ? ["în tren, υ′", "в поезде, υ′", "in the train, υ′"] : ["mingea față de tren, υ′", "мяч отн. поезда, υ′", "ball to train, υ′"], "#ffb066"); et(y[2], lum ? ["lumina", "свет", "the light"] : mic ? ["pe peron, υ", "с платформы, υ", "platform, υ"] : ["mingea față de peron, υ", "мяч отн. платформы, υ", "ball to platform, υ"], lum ? "#ffe08a" : "#7ee787");
    linie(x, X0, 234, X0, 334, "rgba(255,255,255,.35)", 1.5, true); const ar = (Y, v, k, c, mn) => { const e = X0 + v * k; if (Math.abs(v) > 0.2) sageata(x, X0, Y, e, Y, c, 5); if (mn) { disc(x, e, Y, 9, "#fff"); disc(x, e, Y, 5.5, c); } }; ar(y[0], u, K, "#5aa8ff", true); ar(y[1], w, K, "#ff9a4d", true); if (!lum) ar(y[2], sum, K, "#5fe39a"); else { sageata(x, X0, y[2], W - 70, y[2], "#ffe08a", 5); text(x, "c", W - 58, y[2] + 7, "#ffe08a", "left", ITX); }
    const M = LX([" m/s", " м/с", " m/s"]); Z.r.a.textContent = lum ? "c = 300 000 000" + M : fx(w, 1).replace("-", "−") + M; Z.r.b.textContent = lum ? "c = 300 000 000" + M : fx(sum, 1) + M;
    Z.spune(lum ? ["<b>Lumina lanternei are aceeași viteză, c, și pentru cel din tren, și pentru camera de pe peron.</b> Viteza trenului nu se adună la ea. Acesta este postulatul al doilea al lui Einstein.", "<b>Свет фонарика имеет одну и ту же скорость c и в поезде, и для камеры на платформе.</b> Скорость поезда к ней не прибавляется. Это второй постулат Эйнштейна.", "<b>The light of the torch has the same speed, c, inside the train and for the camera on the platform.</b> The speed of the train is not added to it. This is Einstein's second postulate."]
      : tr ? ["<b>Din tren totul pare invers: vagonul stă, iar peronul și copacii fug înapoi.</b> Niciun experiment din vagon nu poate arăta cine „se mișcă de fapt”.", "<b>Из поезда всё наоборот: вагон стоит, а платформа и деревья убегают назад.</b> Никакой опыт в вагоне не покажет, кто «на самом деле» движется.", "<b>From the train everything looks reversed: the carriage is at rest while the platform and the trees run backwards.</b> No experiment in the carriage can show who is “really” moving."]
      : w < 0 ? ["<b>Mingea se rostogolește spre coada trenului, dar față de peron tot înainte se mișcă.</b> Vitezele se adună cu semnul lor: υ = υ′ + u.", "<b>Мяч катится к хвосту поезда, но относительно платформы всё равно движется вперёд.</b> Скорости складываются со знаками: υ = υ′ + u.", "<b>The ball rolls towards the tail, but relative to the platform it still moves forward.</b> The velocities add up with their signs: υ = υ′ + u."]
      : ["<b>Camera de pe peron vede ambele mișcări deodată.</b> Viteza mingii față de ea este suma celor două viteze: săgeata verde.", "<b>Камера на платформе видит оба движения сразу.</b> Скорость мяча относительно неё — сумма двух скоростей: зелёная стрелка.", "<b>The camera on the platform sees both motions at once.</b> The ball's speed relative to it is the sum of the two speeds: the green arrow."]);
  });
};

/* ---------- 4.1 Interferometrul lui Michelson ---------- */
S.michelsonU = (el) => {
  const Z = schela(el, { t: ["Simulare: căutăm vântul de eter", "Симуляция: ищем эфирный ветер", "Simulation: looking for the ether wind"],
    i: ["Trage una dintre oglinzi în jur ca să rotești lespedea cu aparatul. Compară ce se aștepta cu ce s-a văzut.", "Тяни одно из зеркал по кругу, чтобы повернуть плиту с прибором. Сравни ожидаемое с увиденным.", "Drag one of the mirrors around to turn the slab with the device. Compare what was expected with what was seen."],
    alt: ["Interferometrul văzut de sus și franjele de interferență", "Интерферометр, вид сверху, и интерференционные полосы", "The interferometer seen from above and the interference fringes"], H: 340, panou: 230,
    pasi: [["1. La pornire", "1. В начале", "1. At the start"], ["2. Rotim cu 45°", "2. Поворот на 45°", "2. Turn by 45°"], ["3. Rotim cu 90°", "3. Поворот на 90°", "3. Turn by 90°"], ["4. O tură întreagă", "4. Полный оборот", "4. A full turn"]],
    rd: [["u", ["Rotirea aparatului", "Поворот прибора", "Rotation of the device"]], ["a", ["Deplasarea așteptată, franje", "Ожидаемое смещение, полос", "Expected shift, fringes"]], ["v", ["Deplasarea observată", "Наблюдаемое смещение", "Observed shift"]]],
    ctl: rng("u", LX(["Unghiul de rotire, °", "Угол поворота, °", "Angle of rotation, °"]), 0, 360, 1, 0) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, CX = 192, CY = 172, R = 112; let t = 0, da = 0; Z.g("u").addEventListener("input", () => { T.v = null; });
  Z.pas((p) => { if (p === 3) Z.pune("u", 0); T.v = [0, 45, 90, 360][p]; }); const un = (a, b) => Math.atan2(b - CY, a - CX) * 180 / Math.PI;
  tragere(Z.P, { start: (a, b) => { const d = Math.hypot(a - CX, b - CY); if (d < 40 || d > 170 || a > 384 && !Z.mic) return false; T.v = null; da = Z.v("u") - un(a, b); return true; }, muta: (a, b) => Z.pune("u", ((Math.round(un(a, b) + da) % 360) + 360) % 360), lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    t += dt; spre(Z, "u", T, dt, 70); const a = Z.v("u"), F = a * Math.PI / 180, N = 0.4 * (1 - Math.cos(2 * F)) / 2; Z.val("u", String(a)); x.clearRect(0, 0, Z.W, Z.H); const pd = x.createRadialGradient(CX, CY, 90, CX, CY, 230); pd.addColorStop(0, "#5a5048"); pd.addColorStop(1, "#1d1916"); cutieR(x, 4, 4, 376, 332, 14, pd, C.line); ob4(x, "cuva", CX, CY, 344, 344);
    { const g = x.createRadialGradient(CX - 60, CY - 70, 10, CX, CY, 140); g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(0.5, "rgba(255,255,255,.08)"); g.addColorStop(1, "rgba(10,20,40,.45)"); disc(x, CX, CY, 136, g); }
    x.save(); x.translate(CX, CY); x.save(); x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 14; x.shadowOffsetX = 5; x.shadowOffsetY = 8; x.rotate(F); ob4(x, "lespede", 0, 0, 320, 320); x.restore(); x.rotate(F); const lz = "#ff2f2f", r0 = -R + 17, r1 = R - 22; x.shadowColor = lz; x.shadowBlur = 9; linie(x, r0, 0, R - 2, 0, lz, 2.6); linie(x, 0, -R + 2, 0, r1, lz, 2.6); x.shadowBlur = 0; for (let k = 0; k < 2; k++) { const p = ((t * 0.5 + k * 0.5) % 1) * 4; const P = p < 1 ? [[r0 * (1 - p), 0]] : p < 2 ? [[(p - 1) * R, 0], [0, -(p - 1) * R]] : p < 3 ? [[(3 - p) * R, 0], [0, -(3 - p) * R]] : [[0, (p - 3) * r1]]; P.forEach((q) => foton4(x, q[0], q[1], 4.5, "255,120,110")); } x.restore();
    for (let k = 0; k < 6; k++) { const y = 34 + k * 54, X = ((t * 60 + k * 77) % 420) - 40; x.save(); x.globalAlpha = 0.5; sageata(x, Math.max(8, X), y, Math.min(376, X + 46), y, "#7ee0f5", 2.5); x.restore(); } etX(x, LX(["„vântul de eter” presupus", "предполагаемый «эфирный ветер»", "the supposed “ether wind”"]), 192, 26, "#9cecff", "center", INX(12.5, 800));
    const m1 = [CX + Math.cos(F) * (R + 22), CY + Math.sin(F) * (R + 22)]; disc(x, m1[0], m1[1], 9, "#fff"); disc(x, m1[0], m1[1], 5.5, "#ff6b2c");
    Z.panou(["Ce se vede în lunetă", "Что видно в трубу", "What is seen in the telescope"], (x, w) => { const fr1 = (y, h, s, t1, c) => { text(x, LX(t1), w / 2, y - 8, c, "center", INX(13, 800)); x.fillStyle = "#050b18"; x.fillRect(20, y, w - 40, h); for (let i = 0; i < w - 40; i++) { const q = Math.pow(Math.cos(Math.PI * ((i - (w - 40) / 2) / 34 - s)), 2); x.fillStyle = `rgba(255,77,77,${q})`; x.fillRect(20 + i, y, 1.3, h); } linie(x, w / 2, y - 3, w / 2, y + h + 3, "#fff", 1.6); x.strokeStyle = c; x.lineWidth = 2; x.strokeRect(20, y, w - 40, h); }; const h = Z.mic ? 54 : 74; fr1(Z.mic ? 56 : 62, h, N, ["dacă ar exista eter", "если бы эфир был", "if there were an ether"], "#7ee0f5"); fr1(Z.mic ? 142 : 176, h, 0, ["ce s-a văzut în 1887", "что увидели в 1887 году", "what was seen in 1887"], "#ffd166"); text(x, LX(["linia albă marchează mijlocul", "белая черта — середина", "the white line marks the middle"]), w / 2, Z.mic ? 218 : 280, C.muted, "center", INX(12, 700)); });
    Z.r.u.textContent = a + "°"; Z.r.a.textContent = fx(N, 2); Z.r.v.textContent = "0";
    Z.spune(N > 0.33 ? ["<b>La 90° brațele și-au schimbat rolurile: aici s-ar fi văzut cea mai mare deplasare, circa 0,4 dintr-o franjă.</b> Aparatul putea simți și 0,01. Franjele au rămas pe loc.", "<b>При 90° плечи поменялись ролями: здесь смещение было бы наибольшим, около 0,4 полосы.</b> Прибор замечал и 0,01. Полосы остались на месте.", "<b>At 90° the arms have swapped roles: here the shift would have been the largest, about 0.4 of a fringe.</b> The device could detect even 0.01. The fringes stayed in place."]
      : N > 0.03 ? ["<b>Dacă Pământul ar trece prin eter, lumina ar merge altfel de-a lungul „vântului” decât de-a curmezișul lui.</b> Când rotim aparatul, banda de sus se deplasează. Cea reală nu se mișcă.", "<b>Если бы Земля двигалась сквозь эфир, вдоль «ветра» свет шёл бы иначе, чем поперёк.</b> При повороте верхняя картина смещается. Настоящая — нет.", "<b>If the Earth moved through an ether, light would travel differently along the “wind” and across it.</b> When we turn the device, the upper pattern shifts. The real one does not."]
      : ["<b>Raza se împarte în două, merge pe două brațe egale și se întoarce.</b> Cele două jumătăți interferează și dau franje. Rotește aparatul și urmărește linia albă.", "<b>Луч делится на два, идёт по двум равным плечам и возвращается.</b> Две половины интерферируют и дают полосы. Поверни прибор и следи за белой чертой.", "<b>The ray is split in two, travels along two equal arms and comes back.</b> The two halves interfere and give fringes. Turn the device and watch the white line."]);
  });
};

/* ---------- 4.2 Simultaneitatea ---------- */
S.simultanU = (el) => {
  const Z = schela(el, { t: ["Simulare: cele două sosiri ale luminii", "Симуляция: свет доходит до двух стенок", "Simulation: the light arrives at two walls"],
    i: ["Trage vagonul spre dreapta sau spre stânga ca să-i dai viteză. Apoi urmărește când ajunge lumina la fiecare perete.", "Тяни вагон вправо или влево, чтобы придать ему скорость. Затем следи, когда свет дойдёт до каждой стенки.", "Drag the carriage right or left to give it speed. Then watch when the light reaches each wall."],
    alt: ["Un vagon cu un bec la mijloc; lumina merge spre ambii pereți", "Вагон с лампочкой посередине; свет идёт к обеим стенкам", "A carriage with a bulb in the middle; light travels to both walls"], H: 300,
    pasi: [["1. Privești din tren", "1. Смотришь из поезда", "1. Watch from the train"], ["2. De pe peron, 0,5c", "2. С платформы, 0,5c", "2. From the platform, 0.5c"], ["3. Mai repede, 0,8c", "3. Быстрее, 0,8c", "3. Faster, 0.8c"], ["4. Trenul merge invers", "4. Поезд едет обратно", "4. The train reverses"]],
    rd: [["a", ["Lumina ajunge la peretele A", "Свет дошёл до стенки A", "Light reaches wall A"]], ["d", ["Lumina ajunge la peretele D", "Свет дошёл до стенки D", "Light reaches wall D"]], ["s", ["Simultan?", "Одновременно?", "Simultaneous?"]]],
    ctl: rng("b", LX(["Viteza trenului față de observator u/c", "Скорость поезда относительно наблюдателя u/c", "Speed of the train relative to the observer u/c"]), -0.9, 0.9, 0.01, 0) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let t = 0, bx = 0, a0 = 0; Z.pas((p) => { T.v = [0, 0.5, 0.8, -0.5][p]; t = 0; }); Z.g("b").addEventListener("input", () => { T.v = null; t = 0; });
  tragere(Z.P, { start: (a, b) => { if (b < 50 || b > 220) return false; a0 = a; bx = Z.v("b"); T.v = null; return true; }, muta: (a) => { Z.pune("b", Math.max(-0.9, Math.min(0.9, bx + (a - a0) / 200))); t = 0; }, lasa: () => {} });
  const LP = mic ? 210 : 300, cp = LP / 2 / 1.6;   // drumul luminii pe secundă; în repaus 1,6 s = 1 μs
  return bucla(Z.P.c, (dt) => {
    spre(Z, "b", T, dt, 1.2); const b = Z.v("b"); Z.val("b", fx(b, 2).replace("-", "−")); const Lg = LP / gamR(b), tA = Lg / 2 / (1 + b) / cp, tD = Lg / 2 / (1 - b) / cp, tm = Math.max(tA, tD) + 1.4; if (T.v === null) t += dt; if (t > tm) t = 0;
    const X0 = W / 2 - b * cp * Math.min(tm, 3) / 2, Xc = X0 + b * cp * t, Y = 92, h = 100, kv = LP / 15, Yr = Y + h + 14; x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, H, 12); x.clip(); x.fillStyle = "#070d1c"; x.fillRect(0, 0, W, H); camp4(x, W, Yr, kv, b * cp * t, mic ? 120 : 150); x.fillStyle = "rgba(5,10,30,.74)"; x.fillRect(0, 0, W, Yr + 1.2 * kv + 2); x.fillStyle = "#070d1c"; x.fillRect(0, Yr + 1.2 * kv, W, H); x.restore();
    vag4(x, "vagonn", Xc - Lg / 2, Yr, Lg, kv); const bec = X0, yl = Yr - 2.62 * kv, r = cp * t; linie(x, bec, Y - 26, bec, Yr + 1.1 * kv, "rgba(255,255,255,.4)", 1.5, true); etX(x, LX(["aici s-a aprins becul", "здесь вспыхнула лампа", "the bulb lit up here"]), Math.max(90, Math.min(W - 90, bec)), Y - 36, "#ffe08a", "center", INX(mic ? 11 : 12.5, 800));
    const st = Math.max(bec - r, Xc - Lg / 2 + 8), dq = Math.min(bec + r, Xc + Lg / 2 - 8), hA = t >= tA, hD = t >= tD; for (const [p, q] of [[st, hA], [dq, hD]]) if (!q) { const s = Math.sign(p - bec) || 1, g = x.createLinearGradient(p - s * 60, 0, p, 0); g.addColorStop(0, "rgba(255,224,120,0)"); g.addColorStop(1, "rgba(255,236,150,.95)"); x.fillStyle = g; x.fillRect(Math.min(p, p - s * Math.min(60, r)), yl - 8, Math.min(60, r), 16); foton4(x, p, yl, 6); }
    linie(x, Xc, yl - 1.05 * kv, Xc, yl - 5, "#0b0f18", 2); { const g = x.createRadialGradient(Xc - 2, yl - 2, 0, Xc, yl, 7); g.addColorStop(0, "#fff"); g.addColorStop(1, t < 0.18 ? "#ffe27a" : "#8a6a2c"); disc(x, Xc, yl, 6.5, g); cutieR(x, Xc - 3.5, yl - 11, 7, 6, 1.5, "#b9a06a", null); } if (t < 0.18) foton4(x, Xc, yl, 16); for (const [p, q, n] of [[Xc - Lg / 2 + 6, hA, "A"], [Xc + Lg / 2 - 6, hD, "D"]]) { cutieR(x, p - 4, yl - 1.0 * kv, 8, 2 * kv, 2.5, q ? "#5fe39a" : "#27303f", q ? "#d9ffe8" : "#7d8aa0"); if (q) { x.save(); x.globalAlpha = 0.35; disc(x, p, yl, 26, "#5fe39a"); x.restore(); } etX(x, n, p + (n === "A" ? -4 : 4), Yr - 4.6 * kv, q ? "#5fe39a" : "#fff", "center", INX(17, 900)); }
    if (Math.abs(b) > 0.02) sageata(x, Xc - Math.sign(b) * 10, Y + h + 14 + 1.2 * kv + 12, Xc + Math.sign(b) * (20 + Math.abs(b) * 60), Y + h + 14 + 1.2 * kv + 12, "#5aa8ff", 4); const YB = H - 26, sc = (W - 60) / Math.max(4, tm / 1.6 + 0.3); linie(x, 30, YB, W - 30, YB, "rgba(255,255,255,.4)", 2); disc(x, 30 + t / 1.6 * sc, YB, 5, "#fff"); for (const [q, n, on, dy] of [[tA, "A", hA, -10], [tD, "D", hD, Math.abs(tA - tD) < 0.2 ? 20 : -10]]) { const X = 30 + q / 1.6 * sc; linie(x, X, YB - 7, X, YB + 7, on ? "#5fe39a" : "#8ea3c4", 3); text(x, n, X, YB + dy, on ? "#5fe39a" : "#8ea3c4", "center", INX(13, 900)); } text(x, LX(["timpul", "время", "time"]), W - 30, YB + 20, C.muted, "right", INX(11.5, 700));
    const M = LX([" μs", " мкс", " μs"]); Z.r.a.textContent = fx(tA / 1.6, 2) + M; Z.r.d.textContent = fx(tD / 1.6, 2) + M; const sim = Math.abs(b) < 0.005; Z.r.s.textContent = LX(sim ? ["da", "да", "yes"] : ["nu", "нет", "no"]);
    Z.spune(sim ? ["<b>Pentru călător vagonul stă pe loc, iar pereții sunt la aceeași distanță de bec.</b> Lumina ajunge la A și la D în același moment: evenimentele sunt simultane. (Vagonul imaginar are 600 m.)", "<b>Для пассажира вагон покоится, и стенки находятся на равном расстоянии от лампы.</b> Свет доходит до A и D в один момент: события одновременны. (Длина воображаемого вагона 600 м.)", "<b>For the passenger the carriage is at rest and the walls are equally far from the bulb.</b> The light reaches A and D at the same moment: the events are simultaneous. (The imaginary carriage is 600 m long.)"]
      : b > 0 ? ["<b>De pe peron: peretele A vine spre lumină, iar D fuge de ea.</b> Viteza luminii este aceeași în ambele părți, deci A este luminat primul. Aceleași două evenimente nu mai sunt simultane.", "<b>С платформы: стенка A идёт навстречу свету, а D убегает.</b> Скорость света в обе стороны одинакова, поэтому A освещается первой. Те же два события уже не одновременны.", "<b>From the platform: wall A comes to meet the light while D runs away.</b> The speed of light is the same both ways, so A is lit first. The same two events are no longer simultaneous."]
      : ["<b>Trenul merge acum spre stânga, deci D vine spre lumină și este luminat primul.</b> Ordinea sosirilor depinde de observator.", "<b>Теперь поезд идёт влево, поэтому D движется навстречу свету и освещается первой.</b> Порядок событий зависит от наблюдателя.", "<b>Now the train moves to the left, so D comes to meet the light and is lit first.</b> The order of the arrivals depends on the observer."]);
  });
};

/* ---------- 4.2 Ceasul cu lumină ---------- */
S.ceasU = (el) => {
  const Z = schela(el, { t: ["Simulare: ceasul cu lumină", "Симуляция: световые часы", "Simulation: the light clock"],
    i: ["Trage butonul alb de pe linia vitezei. Compară câte bătăi face ceasul de sus și câte face cel care zboară.", "Тяни белую кнопку на шкале скорости. Сравни число «тиков» верхних и летящих часов.", "Drag the white knob on the speed line. Compare how many ticks the upper clock and the flying clock make."],
    alt: ["Două ceasuri cu lumină: unul în repaus, altul în mișcare", "Двое световых часов: неподвижные и движущиеся", "Two light clocks: one at rest, the other moving"], H: 390,
    pasi: [["1. Ambele stau", "1. Оба покоятся", "1. Both at rest"], ["2. u = 0,6c", "2. u = 0,6c", "2. u = 0.6c"], ["3. u = 0,87c", "3. u = 0,87c", "3. u = 0.87c"], ["4. u = 0,95c", "4. u = 0,95c", "4. u = 0.95c"]],
    rd: [["n", ["Bătăi: ceasul fix / ceasul în zbor", "Тиков: неподвижные / летящие", "Ticks: clock at rest / flying clock"]], ["g", ["O bătaie durează mai mult de", "«Тик» длится дольше в", "One tick lasts longer by a factor of"]]],
    ctl: rng("b", LX(["Viteza ceasului u/c", "Скорость часов u/c", "Speed of the clock u/c"]), 0, 0.98, 0.01, 0) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, D = 92, cp = D; let t1 = 0, t2 = 0, X2 = 60, ur = []; const zero = () => { t1 = 0; t2 = 0; X2 = 60; ur = []; }; Z.pas((p) => { T.v = [0, 0.6, 0.87, 0.95][p]; zero(); }); Z.g("b").addEventListener("input", () => { T.v = null; zero(); });
  const G = glisX(Z, 26, 366, W - 52, "b", (v) => LX(["viteza ceasului de jos: ", "скорость нижних часов: ", "speed of the lower clock: "]) + fx(v, 2) + "c", "#5aa8ff"); tragere(Z.P, { start: (a, b) => G.prins(a, b), muta: (a) => { T.v = null; G.trage(a); }, lasa: () => {} });
  const ceas = (X, Y, f, c) => { ob4(x, "ceas4", X, Y, 92.5, 158); const p = f % 1, y = Y + D / 2 - 3 - (p < 0.5 ? p * 2 : 2 - p * 2) * (D - 6); foton4(x, X, y, 7, c); if (p < 0.05 || p > 0.95 || Math.abs(p - 0.5) < 0.05) { const ys = p > 0.25 && p < 0.75 ? Y - D / 2 + 3 : Y + D / 2 - 3; x.save(); x.globalAlpha = 0.6; x.fillStyle = `rgb(${c})`; x.beginPath(); x.ellipse(X, ys, 26, 4, 0, 0, PI2); x.fill(); x.restore(); } return y; };
  return bucla(Z.P.c, (dt) => {
    spre(Z, "b", T, dt, 1); const b = Z.v("b"), g = gamR(b); Z.val("b", fx(b, 2)); dt = Math.min(dt, 0.05); if (T.v === null) { t1 += dt / 2; t2 += dt / 2 / g; X2 += b * cp * dt; } x.clearRect(0, 0, W, H); orb4(x, W, 344, 0.06, 0.42); const Y1 = 84, Y2 = 246; linie(x, 0, 166, W, 166, "rgba(190,210,255,.25)", 1.5, true);
    const X1 = 60; linie(x, X1, Y1 - D / 2 + 3, X1, Y1 + D / 2 - 3, "rgba(255,209,102,.8)", 2.5); ceas(X1, Y1, t1, "255,209,102"); const tab = (Y, n, e, c) => { const X = W - (mic ? 92 : 130), w = mic ? 82 : 116; cutieR(x, X, Y - 30, w, 60, 10, "#0b1730", c); text(x, String(n), X + w / 2, Y + 8, c, "center", INX(28, 900)); text(x, LX(e), X + w / 2, Y + 24, C.muted, "center", INX(11, 700)); };
    if (X2 > W - 140 - 20) { X2 = 60; ur = []; } const y2 = ceas(X2, Y2, t2, "255,154,77"); ur.push([X2, y2]); x.strokeStyle = "#ff9a4d"; x.lineWidth = 2.5; x.beginPath(); ur.forEach(([a, c], i) => (i ? x.lineTo(a, c) : x.moveTo(a, c))); x.stroke(); if (ur.length > 900) ur.shift(); if (b > 0.02) sageata(x, X2 + 48, Y2, X2 + 60 + b * 30, Y2, "#5aa8ff", 4);
    tab(Y1, Math.floor(t1 + 1e-6), ["bătăi", "тиков", "ticks"], "#ffd166"); tab(Y2, Math.floor(t2 + 1e-6), ["bătăi", "тиков", "ticks"], "#ff9a4d"); etX(x, LX(["ceasul fix", "неподвижные часы", "the clock at rest"]), mic ? 116 : 130, Y1 + 4, "#ffe08a", "left", INX(mic ? 12 : 14, 800)); etX(x, LX(["ceasul care zboară", "летящие часы", "the flying clock"]), W - 14, Y2 + 52, "#ffb58f", "right", INX(mic ? 12 : 14, 800)); G.des();
    Z.r.n.textContent = Math.floor(t1 + 1e-6) + " / " + Math.floor(t2 + 1e-6); Z.r.g.textContent = fx(g, 2) + LX([" ori", " раза", ""]);
    Z.spune(b < 0.02 ? ["<b>Ambele ceasuri stau pe loc și bat la fel.</b> Lumina urcă și coboară drept între oglinzi. Acum dă viteză ceasului de jos.", "<b>Оба прибора покоятся и тикают одинаково.</b> Свет идёт прямо вверх и вниз между зеркалами. Теперь разгони нижние часы.", "<b>Both clocks are at rest and tick alike.</b> The light goes straight up and down between the mirrors. Now give the lower clock some speed."]
      : ["<b>Lumina din ceasul care zboară are de parcurs un drum oblic, mai lung, cu aceeași viteză c.</b> De aceea bătaia durează mai mult: ceasul în mișcare rămâne în urmă. Cu cât u este mai aproape de c, cu atât mai mult.", "<b>Свету в летящих часах нужно пройти наклонный, более длинный путь с той же скоростью c.</b> Поэтому «тик» длится дольше: движущиеся часы отстают. Чем ближе u к c, тем сильнее.", "<b>The light in the flying clock has a slanted, longer path to cover at the same speed c.</b> That is why a tick lasts longer: the moving clock falls behind. The closer u is to c, the more it does so."]);
  });
};

/* ---------- 4.2 Contracția lungimii ---------- */
const navaR = (x, X, Y, L, h) => { x.save(); x.translate(X, Y); x.scale(L / 300, h / 90); let g = x.createLinearGradient(0, -45, 0, 45); g.addColorStop(0, "#f8fafc"); g.addColorStop(0.45, "#cbd5e1"); g.addColorStop(1, "#475569"); x.fillStyle = "#b91c1c"; x.beginPath(); x.moveTo(-140, -18); x.lineTo(-150, -45); x.lineTo(-100, -26); x.moveTo(-140, 18); x.lineTo(-150, 45); x.lineTo(-100, 26); x.fill(); x.fillStyle = g; x.beginPath(); x.moveTo(-140, -24); x.lineTo(40, -28); x.quadraticCurveTo(110, -24, 150, 0); x.quadraticCurveTo(110, 24, 40, 28); x.lineTo(-140, 24); x.closePath(); x.fill(); x.fillStyle = "#334155"; x.fillRect(-148, -17, 10, 34); x.fillStyle = "#1d5fd0"; x.fillRect(-120, 10, 170, 5); for (const p of [-90, -40, 10, 60]) { x.fillStyle = "#0b1a3a"; x.beginPath(); x.arc(p, -6, 11, 0, PI2); x.fill(); x.strokeStyle = "#e2e8f0"; x.lineWidth = 3; x.stroke(); } x.restore(); };
S.contractieU = (el) => {
  const Z = schela(el, { t: ["Simulare: nava care se scurtează", "Симуляция: корабль, который укорачивается", "Simulation: the ship that gets shorter"],
    i: ["Trage de vârful navei ca să-i schimbi lungimea văzută de pe Pământ: vei afla ce viteză trebuie să aibă.", "Тяни за нос корабля, чтобы изменить его видимую с Земли длину: узнаешь нужную скорость.", "Drag the nose of the ship to change its length as seen from the Earth: you will find out the speed it needs."],
    alt: ["O navă cosmică deasupra unei rigle, scurtată pe direcția mișcării", "Космический корабль над линейкой, сокращённый вдоль движения", "A spaceship above a ruler, shortened along its motion"], H: 320,
    pasi: [["1. Pe rampă, u = 0", "1. На старте, u = 0", "1. On the ramp, u = 0"], ["2. u = 0,6c", "2. u = 0,6c", "2. u = 0.6c"], ["3. u = 0,87c", "3. u = 0,87c", "3. u = 0.87c"], ["4. u = 0,99c", "4. u = 0,99c", "4. u = 0.99c"]],
    rd: [["l", ["Lungimea față de Pământ", "Длина относительно Земли", "Length relative to the Earth"]], ["p", ["Lungimea față de echipaj", "Длина относительно экипажа", "Length relative to the crew"]], ["h", ["Înălțimea navei", "Высота корабля", "Height of the ship"]]],
    ctl: rng("b", LX(["Viteza navei u/c", "Скорость корабля u/c", "Speed of the ship u/c"]), 0, 0.99, 0.01, 0) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, LM = W - (mic ? 60 : 110), XS = mic ? 30 : 55; let of = 0; Z.pas((p) => { T.v = [0, 0.6, 0.87, 0.99][p]; }); Z.g("b").addEventListener("input", () => { T.v = null; });
  const lun = () => LM / gamR(Z.v("b")); tragere(Z.P, { start: (a, b) => b > 40 && b < 215 && Math.abs(a - XS - lun()) < 50, muta: (a) => { T.v = null; const k = Math.max(0.14, Math.min(1, (a - XS) / LM)); Z.pune("b", Math.sqrt(1 - k * k)); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "b", T, dt, 0.8); const b = Z.v("b"), L1 = LM / gamR(b); Z.val("b", fx(b, 2)); of += dt * b * 520; x.clearRect(0, 0, W, H); orb4(x, W, H, 0.02, 0.1); const yN = mic ? 126 : 120, hN = inal4("nava", LM); STELE.slice(0, 34).forEach(([a, c, r]) => { const X = ((a * W - of * (0.5 + r)) % (W + 60) + W + 60) % (W + 60) - 30; if (b > 0.05) linie(x, X, c * 130, X + b * 34, c * 130, "rgba(255,255,255,.4)", r); });
    x.save(); x.globalAlpha = 0.22; ob4(x, "nava", XS + LM / 2, yN, LM, hN); x.restore(); if (b > 0.03) { flac4(x, XS + 4, yN - hN * 0.075, 26 + b * 14, hN * 0.12); flac4(x, XS + 4, yN + hN * 0.085, 26 + b * 14, hN * 0.12); } ob4(x, "nava", XS + L1 / 2, yN, L1, hN); const yv = yN;
    disc(x, XS + L1, yv, 10, "#fff"); disc(x, XS + L1, yv, 6, "#ff6b2c"); const YR = 246; if (!ob4(x, "rigla", XS + LM / 2, YR + 13, LM + 16, 28)) cutieR(x, XS - 8, YR, LM + 16, 26, 4, "#cbd5e1", null); for (let k = 0; k <= 50; k++) { const X = XS + LM * k / 50; linie(x, X, YR, X, YR + (k % 5 ? 6 : 12), "#141a24", 1.4); if (k % 10 === 0) text(x, String(k * 2), X, YR + 23, "#141a24", "center", INX(11, 800)); } text(x, LX(["rigla de pe Pământ, m", "линейка на Земле, м", "the ruler on the Earth, m"]), XS, YR + 46, "#e6eefc", "left", INX(12, 800)); linie(x, XS + L1, 137, XS + L1, YR, "#ff9a4d", 2, true); sageata(x, XS, 226, XS + L1, 226, "#5fe39a", 3); etX(x, "l = " + fx(100 / gamR(b), 0) + UX.m, XS + Math.max(40, L1 / 2), 218, "#5fe39a", "center", INX(15, 900));
    if (b > 0.03) { sageata(x, XS + 10, 22, XS + 40 + b * 110, 22, "#5aa8ff", 4); etX(x, "u = " + fx(b, 2) + "c", XS + 52 + b * 110, 27, "#8fc2ff", "left", INX(15, 800)); } Z.r.l.textContent = fx(100 / gamR(b), 1) + UX.m; Z.r.p.textContent = "100" + UX.m; Z.r.h.textContent = LX(["37 m, nu se schimbă", "37 м, не меняется", "37 m, unchanged"]);
    Z.spune(b < 0.02 ? ["<b>Pe rampă nava are 100 m: aceasta este lungimea proprie l′.</b> Silueta ștearsă va rămâne ca să poți compara.", "<b>На старте длина корабля 100 м — это собственная длина l′.</b> Бледный силуэт останется для сравнения.", "<b>On the ramp the ship is 100 m long: this is the proper length l′.</b> The faint outline will stay so that you can compare."]
      : b < 0.95 ? ["<b>Măsurată de pe Pământ, nava este mai scurtă de-a lungul vitezei.</b> Hublourile devin ovale, dar înălțimea rămâne aceeași. Pentru echipaj nimic nu s-a schimbat.", "<b>Если измерять с Земли, корабль короче вдоль скорости.</b> Иллюминаторы становятся овальными, но высота прежняя. Для экипажа ничего не изменилось.", "<b>Measured from the Earth, the ship is shorter along its velocity.</b> The portholes become oval, but the height stays the same. For the crew nothing has changed."]
      : ["<b>La 0,99c nava are numai 14 m din cei 100.</b> Echipajul ar spune același lucru despre Pământ: el s-ar turti, nu nava.", "<b>При 0,99c от 100 м остаётся только 14 м.</b> Экипаж сказал бы то же о Земле: сплющилась она, а не корабль.", "<b>At 0.99c only 14 m of the 100 are left.</b> The crew would say the same about the Earth: it would be flattened, not the ship."]);
  });
};

/* ---------- 4.3 Un eveniment, două rigle cu ceasuri ---------- */
S.lorentzU = (el) => {
  const Z = schela(el, { t: ["Simulare: același eveniment, două rigle cu ceasuri", "Симуляция: одно событие, две линейки с часами", "Simulation: the same event, two rulers with clocks"],
    i: ["Trage fulgerul ca să alegi locul evenimentului și butonul de jos ca să alegi momentul. Trage nava ca să-i schimbi viteza.", "Тяни вспышку, чтобы выбрать место события, и нижнюю кнопку, чтобы выбрать момент. Тяни корабль, чтобы изменить его скорость.", "Drag the flash to choose the place of the event and the knob below to choose the moment. Drag the ship to change its speed."],
    alt: ["O riglă cu ceasuri în repaus și o riglă cu ceasuri dusă de o navă; între ele se produce un fulger", "Неподвижная линейка с часами и линейка с часами на корабле; между ними происходит вспышка", "A ruler with clocks at rest and a ruler with clocks carried by a ship; a flash happens between them"], H: 392,
    pasi: [["1. S′ stă pe loc", "1. S′ покоится", "1. S′ at rest"], ["2. S′ are 0,5c", "2. S′: 0,5c", "2. S′ at 0.5c"], ["3. Simultane în S", "3. Одновременны в S", "3. Simultaneous in S"], ["4. Problema din manual", "4. Задача из учебника", "4. The textbook problem"]],
    rd: [["a", ["În S: x, t", "В S: x, t", "In S: x, t"]], ["b", ["În S′: x′, t′", "В S′: x′, t′", "In S′: x′, t′"]]],
    ctl: rng("b", LX(["Viteza navei (a sistemului S′), u/c", "Скорость корабля (системы S′), u/c", "Speed of the ship (of the frame S′), u/c"]), 0, 0.9, 0.01, 0) + rng("x", LX(["Locul evenimentului x, km", "Место события x, км", "Place of the event x, km"]), 0, 100, 1, 60) + rng("t", LX(["Momentul evenimentului t, μs", "Момент события t, мкс", "Moment of the event t, μs"]), 0, 300, 1, 150) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const X0 = mic ? 26 : 40, K = (W - (mic ? 50 : 80)) / 100, YP = 132, YS = 232, HR = 24, YE = 194, cw = mic ? 42 : 52, CK = 0.3; let doi = false, ph = 9, pr = null;
  const G = glisX(Z, 26, 368, W - 52, "t", (v) => LX(["momentul evenimentului: ", "момент события: ", "moment of the event: "]) + fx(v, 0) + LX([" μs", " мкс", " μs"]), "#ffd166"), fin = () => { ph = 9; }; for (const k of ["b", "x", "t"]) Z.g(k).addEventListener("input", fin);
  Z.pas((p) => { doi = p === 2; Z.pune("b", [0, 0.5, 0.5, 0.8][p]); Z.pune("x", [60, 60, 75, 78][p]); Z.pune("t", [150, 150, 180, 250][p]); ph = 0; });
  tragere(Z.P, { start: (a, b) => { const xe = X0 + Z.v("x") * K, xo = X0 + Z.v("b") * CK * Z.v("t") * K; pr = G.prins(a, b) ? "t" : b > YP + HR && b < YS + HR && Math.abs(a - xe) < 34 ? "x" : b > 20 && b < YP + HR && a > xo - 30 && a < xo + 150 ? "b" : null; if (pr) fin(); return !!pr; },
    muta: (a) => { if (pr === "t") G.trage(a); else if (pr === "x") Z.pune("x", Math.max(0, Math.min(100, (a - X0) / K))); else Z.pune("b", Math.max(0, Math.min(0.9, (a - 60 - X0) / K / (CK * Math.max(20, Z.v("t")))))); }, lasa: () => { pr = null; } });
  const ceas = (X, Y, v, c, tare) => { const w = tare ? cw + 10 : cw; if (tare) { x.save(); x.shadowColor = c; x.shadowBlur = 14; ob4(x, "ceasd", X, Y, w); x.restore(); } else ob4(x, "ceasd", X, Y, w); text(x, fx(Math.abs(v) < 0.5 ? 0 : v, 0).replace("-", "−"), X, Y + (tare ? 6 : 5), c, "center", INX(tare ? (mic ? 14 : 17) : mic ? 11.5 : 14, 800)); };
  const rigla = (Y, xo, kk, a, b, c) => { const p = Math.max(4, xo + a * kk), q = Math.min(W - 4, xo + b * kk); const e = a === 0 ? 14 : 0; if (!ob4(x, "rigla", (p + q) / 2, Y + HR / 2, q - p + 2 * e, HR)) cutieR(x, p - e, Y, q - p + 2 * e, HR, 3, "#cbd5e1", null); const pas = kk * 5 < 9 ? 10 : 5; for (let k = a; k <= b; k += pas) { const X = xo + k * kk; if (X < p - 1 || X > q + 1) continue; const m = k % 20 === 0; linie(x, X, Y, X, Y + (m ? 9 : 5), "#111827", m ? 1.8 : 1.1); if (m && X > p - e + 9 && X < q + e - 9) text(x, String(k).replace("-", "−"), X, Y + 20, c, "center", INX(mic ? 10.5 : 12, 800)); } };
  return bucla(Z.P.c, (dt) => {
    ph += dt; const b = Z.v("b"), g = gamR(b), xe = Z.v("x"), te = Z.v("t"), f = Math.min(1, ph / 2.6), tc = te * f, on = f >= 1, xo = X0 + b * CK * tc * K, kp = K / g; Z.val("b", fx(b, 2)); Z.val("x", String(xe)); Z.val("t", String(te));
    x.clearRect(0, 0, W, H); orb4(x, W, 336, 0.05, 0.25); const EV = doi ? [[xe, "#ff9a4d", "A"], [25, "#5ad1ef", "B"]] : [[xe, "#ffb02e", ""]], inv = (X) => [g * (X - b * CK * te), g * (te - b * X / CK)];
    /* S′: nava duce rigla și ceasurile ei */ const wn = (mic ? 104 : 150) / g, hn = inal4("nava", mic ? 104 : 150); if (b > 0.02) flac4(x, xo + 3, 46, 14 + b * 30, hn * 0.24); ob4(x, "nava", xo + wn / 2, 46, wn, hn); rigla(YP, xo, kp, -80, 200, "#0b6b3a"); linie(x, xo, YP - 6, xo, YP + HR + 5, "#5fe39a", 2.5); etX(x, "O′", xo, YP + HR + 18, "#5fe39a", "center", INX(13, 900));
    rigla(YS, X0, K, 0, 100, "#111827"); etX(x, "O", X0, YS - 6, "#fff", "center", INX(13, 900));
    const loc = on ? EV.map(([X]) => X0 + X * K) : [], liber = (X) => loc.every((q) => Math.abs(q - X) > cw + 8); let ps = 20; while (ps * kp < cw + 5) ps += 20; for (let k = -4 * ps; k <= 200; k += ps) { const X = xo + k * kp; if (X > cw / 2 + 2 && X < W - cw / 2 - 2 && liber(X)) ceas(X, YP - 21, tc / g - b * k / CK, "#8dffb0"); }
    const p2 = mic ? 25 : 20; for (let k = 0; k <= 100; k += p2) if (liber(X0 + k * K)) ceas(Math.max(cw / 2 + 2, Math.min(W - cw / 2 - 2, X0 + k * K)), YS + HR + 20, tc, "#dbe9ff");
    for (const [X, c, n] of EV) { const q = X0 + X * K; linie(x, q, YP + HR, q, YS, on ? c : "rgba(255,255,255,.35)", on ? 2.5 : 1.5, true); if (on) { const o = Math.max(0, 1 - (ph - 2.6) * 1.4); if (ph < 4 && o > 0) { x.save(); x.globalAlpha = o; foton4(x, q, YE, 26); x.restore(); } foton4(x, q, YE, 8 + 1.5 * Math.sin(ph * 5)); x.strokeStyle = c; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI2 / 8; x.moveTo(q + Math.cos(a) * 12, YE + Math.sin(a) * 12); x.lineTo(q + Math.cos(a) * (i % 2 ? 17 : 22), YE + Math.sin(a) * (i % 2 ? 17 : 22)); } x.stroke(); const xc = Math.max(cw / 2 + 8, Math.min(W - cw / 2 - 8, q)), v = inv(X); ceas(xc, YP - 21, v[1], "#8dffb0", true); ceas(xc, YS + HR + 20, te, "#dbe9ff", true); if (n) etX(x, n, q + 26, YE + 6, c, "left", INX(18, 900)); linie(x, q, YP, q, YP + HR, c, 3); linie(x, q, YS, q, YS + HR, c, 3); } else { x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 2; x.beginPath(); x.arc(q, YE, 11, 0, PI2); x.stroke(); } }
    etX(x, LX(mic ? ["S′: rigla navei, km", "S′: линейка корабля, км", "S′: the ship's ruler, km"] : ["S′: rigla și ceasurile navei (km, μs)", "S′: линейка и часы корабля (км, мкс)", "S′: the ruler and clocks of the ship (km, μs)"]), W - 12, 20, "#8dffb0", "right", INX(mic ? 11.5 : 13, 800)); etX(x, LX(mic ? ["S: rigla fixă, km; ceasuri, μs", "S: неподвижная линейка, км; часы, мкс", "S: the fixed ruler, km; clocks, μs"] : ["S: rigla și ceasurile fixe, toate arată același timp (km, μs)", "S: неподвижные линейка и часы, все показывают одно время (км, мкс)", "S: the fixed ruler and clocks, all showing the same time (km, μs)"]), 12, 322, "#fff", "left", INX(mic ? 11.5 : 13, 800)); if (b > 0.01) { const X = Math.min(xo + wn + 14, W - 130); if (!mic || xo < 150) { sageata(x, X, 46, X + 24 + b * 40, 46, "#5aa8ff", 4); etX(x, fx(b, 2) + "c", X + 32 + b * 40, 51, "#8fc2ff", "left", INX(14, 800)); } } G.des();
    const nr = (v) => fx(Math.abs(v) < 0.05 ? 0 : v, 1).replace("-", "−"), UK = LX([" km", " км", " km"]), UT = LX([" μs", " мкс", " μs"]), q = inv(xe), ri = (v) => fx(Math.abs(v) < 0.5 ? 0 : v, 0).replace("-", "−"); Z.r.a.textContent = nr(xe) + UK + "; " + te + UT; Z.r.b.textContent = nr(q[0]) + UK + "; " + ri(q[1]) + UT;
    Z.spune(doi ? ["<b>În S fulgerele A și B au loc în același moment: toate ceasurile de jos arată la fel.</b> Ceasurile navei nu sunt de acord: la A ele arată mai puțin, deci pentru navă A s-a produs mai devreme. Trage A mai departe și diferența crește.", "<b>В S вспышки A и B происходят одновременно: все нижние часы показывают одно и то же.</b> Часы корабля не согласны: у A они показывают меньше, значит, для корабля A произошла раньше. Отодвинь A — разница вырастет.", "<b>In S the flashes A and B happen at the same moment: all the lower clocks agree.</b> The ship's clocks do not: at A they show less, so for the ship A happened earlier. Drag A farther and the difference grows."]
      : b < 0.02 ? ["<b>Când nava stă pe loc, cele două rigle și toate ceasurile arată la fel.</b> Fulgerul are aceleași coordonate în S și în S′. Acum dă viteză navei.", "<b>Когда корабль стоит, обе линейки и все часы показывают одинаково.</b> У вспышки одни и те же координаты в S и в S′. Теперь разгони корабль.", "<b>When the ship is at rest, the two rulers and all the clocks agree.</b> The flash has the same coordinates in S and in S′. Now give the ship some speed."]
      : ["<b>Fulgerul este unul singur, dar îl citesc două rigle și două ceasuri.</b> Văzută din S, rigla navei a înaintat cu ut și este mai scurtă, iar ceasurile ei nu arată același timp. De aceea și x′, și t′ diferă de x și t.", "<b>Вспышка одна, но её отмечают две линейки и двое часов.</b> Если смотреть из S, линейка корабля сместилась на ut и стала короче, а её часы показывают разное время. Поэтому x′ и t′ отличаются от x и t.", "<b>There is one flash, but two rulers and two clocks record it.</b> Seen from S, the ship's ruler has moved on by ut and is shorter, and its clocks do not show the same time. That is why both x′ and t′ differ from x and t."]);
  });
};

/* ---------- 4.3 Compunerea vitezelor ---------- */
S.vitezeU = (el) => {
  const Z = schela(el, { t: ["Simulare: cum se adună vitezele mari", "Симуляция: как складываются большие скорости", "Simulation: how large speeds add up"],
    i: ["Trage capetele barelor albastră și portocalie. Bara verde arată rezultatul adevărat; cea ștearsă, pe cel clasic.", "Тяни концы синей и оранжевой полос. Зелёная показывает настоящий результат, бледная — классический.", "Drag the ends of the blue and orange bars. The green bar shows the true result; the faint one shows the classical result."],
    alt: ["O navă care lansează o sondă și barele vitezelor", "Корабль, выпускающий зонд, и полосы скоростей", "A ship launching a probe and the speed bars"], H: 370,
    pasi: [["1. Viteze mici", "1. Малые скорости", "1. Low speeds"], ["2. 0,6c și 0,9c", "2. 0,6c и 0,9c", "2. 0.6c and 0.9c"], ["3. 0,8c și 0,9c", "3. 0,8c и 0,9c", "3. 0.8c and 0.9c"], ["4. Sonda este lumină", "4. Вместо зонда свет", "4. The probe is light"]],
    rd: [["r", ["Relativist (adevărat)", "Релятивистски (верно)", "Relativistic (true)"]], ["c", ["Clasic", "Классически", "Classical"]]],
    ctl: rng("u", LX(["Viteza navei u/c", "Скорость корабля u/c", "Speed of the ship u/c"]), 0, 1, 0.01, 0.05) + rng("w", LX(["Viteza sondei față de navă υ′/c", "Скорость зонда относительно корабля υ′/c", "Speed of the probe relative to the ship υ′/c"]), 0, 1, 0.01, 0.05) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const A = { v: null }, B = { v: null }, X0 = 24, K = (W - 60) / 2; let t = 0, pr = null; Z.pas((p) => { A.v = [0.05, 0.6, 0.8, 0.8][p]; B.v = [0.05, 0.9, 0.9, 1][p]; t = 0; }); for (const k of ["u", "w"]) Z.g(k).addEventListener("input", () => { A.v = B.v = null; });
  tragere(Z.P, { start: (a, b) => { pr = Math.abs(b - 178) < 16 && Math.abs(a - X0 - Z.v("u") * K) < 42 ? "u" : Math.abs(b - 226) < 16 && Math.abs(a - X0 - Z.v("w") * K) < 42 ? "w" : null; if (pr) A.v = B.v = null; return !!pr; }, muta: (a) => Z.pune(pr, Math.max(0, Math.min(1, (a - X0) / K))), lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "u", A, dt, 1); spre(Z, "w", B, dt, 1); const u = Z.v("u"), w = Z.v("w"), r = (u + w) / (1 + u * w), cl = u + w; Z.val("u", fx(u, 2)); Z.val("w", fx(w, 2)); t += dt; const D = W - 110, tm = 3.4; if (t > tm) t = 0; x.clearRect(0, 0, W, H); orb4(x, W, 140, 0.3, 0.12); const xs = 52 + u * D * t / tm, xp = 52 + r * D * t / tm, xl = 52 + D * t / tm; linie(x, 52, 24, 52, 128, "rgba(255,255,255,.3)", 1.5, true); foton4(x, xl, 34, 5); linie(x, Math.max(52, xl - 60), 34, xl, 34, "#ffe08a", 3); text(x, LX(["lumina, c", "свет, c", "light, c"]), Math.max(60, xl - 66), 24, "#ffe08a", "left", INX(11.5, 800)); { const wn = mic ? 92 : 128; if (u > 0.02) flac4(x, xs - wn / 2 + 2, 104, 10 + u * 22, 11); ob4(x, "nava", xs, 104, wn); } if (w >= 0.995) { linie(x, xs + 30, 72, Math.max(xs + 30, xp), 72, "#ff9a4d", 4); foton4(x, xp, 72, 5, "255,154,77"); } else { flac4(x, xp - 13, 66, 6 + r * 12, 6); ob4(x, "sonda", xp, 64, mic ? 30 : 38); }
    const br = (y, v, c, e, mn, val) => { text(x, LX(e), X0, y - 14, c, "left", INX(mic ? 11.5 : 13, 800)); cutieR(x, X0, y - 9, 2 * K, 18, 9, "rgba(255,255,255,.08)", "rgba(255,255,255,.14)"); if (v > 0.004) { cutieR(x, X0, y - 9, v * K, 18, Math.min(9, v * K / 2), c, null); const g = x.createLinearGradient(0, y - 9, 0, y + 9); g.addColorStop(0, "rgba(255,255,255,.45)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.28)"); cutieR(x, X0, y - 9, v * K, 18, Math.min(9, v * K / 2), g, null); } if (mn) { disc(x, X0 + v * K, y, 11, "#fff"); disc(x, X0 + v * K, y, 7, c); } etX(x, val, Math.min(X0 + v * K + 17, W - 56), y + 5, "#fff", "left", INX(13, 800)); };
    br(178, u, "#5aa8ff", ["nava față de Pământ, u", "корабль относительно Земли, u", "ship relative to the Earth, u"], true, fx(u, 2) + "c"); br(226, w, "#ff9a4d", ["sonda față de navă, υ′", "зонд относительно корабля, υ′", "probe relative to the ship, υ′"], true, fx(w, 2) + "c"); br(280, cl, "rgba(142,163,196,.55)", ["suma clasică u + υ′", "классическая сумма u + υ′", "the classical sum u + υ′"], false, fx(cl, 2) + "c"); br(330, r, "#5fe39a", ["sonda față de Pământ, υ (adevărat)", "зонд относительно Земли, υ (верно)", "probe relative to the Earth, υ (true)"], false, fx(r, 3) + "c"); linie(x, X0 + K, 150, X0 + K, 346, "#ff5d5d", 2.5, true); text(x, "c", X0 + K, 364, "#ff8f80", "center", ITX);
    Z.r.r.textContent = fx(r, 3) + "c"; Z.r.c.textContent = fx(cl, 3) + "c" + (cl > 1.0001 ? LX([" (imposibil)", " (невозможно)", " (impossible)"]) : "");
    Z.spune(w >= 0.995 ? ["<b>Dacă nava trimite lumină, rezultatul este exact c, oricât de repede ar merge nava.</b> Formula relativistă conține în ea postulatul al doilea.", "<b>Если корабль посылает свет, результат ровно c, как бы быстро ни летел корабль.</b> Релятивистская формула содержит в себе второй постулат.", "<b>If the ship sends out light, the result is exactly c, however fast the ship goes.</b> The relativistic formula contains the second postulate."]
      : cl < 0.25 ? ["<b>La viteze mici cele două bare de jos sunt practic egale.</b> De aceea la trenuri și avioane adunăm simplu vitezele.", "<b>При малых скоростях две нижние полосы практически равны.</b> Поэтому для поездов и самолётов мы просто складываем скорости.", "<b>At low speeds the two lower bars are practically equal.</b> That is why we simply add the speeds for trains and planes."]
      : ["<b>Suma clasică trece de linia roșie, dar viteza adevărată se oprește înaintea ei.</b> Numitorul 1 + uυ′/c² micșorează rezultatul: două viteze mai mici decât c dau mereu una mai mică decât c.", "<b>Классическая сумма переходит красную черту, а настоящая скорость останавливается перед ней.</b> Знаменатель 1 + uυ′/c² уменьшает результат: две скорости меньше c всегда дают скорость меньше c.", "<b>The classical sum crosses the red line, but the true speed stops before it.</b> The denominator 1 + uυ′/c² reduces the result: two speeds below c always give a speed below c."]);
  });
};

/* ---------- 4.4 Masa și energia ---------- */
S.emcU = (el) => {
  const Z = schela(el, { t: ["Simulare: câtă energie se ascunde în masă", "Симуляция: сколько энергии скрыто в массе", "Simulation: how much energy is hidden in mass"],
    i: ["Trage butonul alb de sub balanță ca să schimbi masa. În dreapta vezi câte vagoane de cărbune ar trebui arse pentru aceeași energie.", "Тяни белую кнопку под весами, чтобы менять массу. Справа видно, сколько вагонов угля нужно сжечь для той же энергии.", "Drag the white knob under the balance to change the mass. On the right you see how many wagons of coal must be burned for the same energy."],
    alt: ["O balanță cu un corp mic și un tren cu vagoane de cărbune", "Весы с маленьким телом и поезд с вагонами угля", "A balance with a small body and a train of coal wagons"], H: 340,
    pasi: [["1. Un grăunte, 1 mg", "1. Крупинка, 1 мг", "1. A grain, 1 mg"], ["2. O agrafă, 0,5 g", "2. Скрепка, 0,5 г", "2. A paper clip, 0.5 g"], ["3. O monedă, 5 g", "3. Монета, 5 г", "3. A coin, 5 g"], ["4. Un măr, 200 g", "4. Яблоко, 200 г", "4. An apple, 200 g"]],
    rd: [["e", ["Energia de repaus", "Энергия покоя", "Rest energy"]], ["k", ["Cărbune ars", "Сожжённый уголь", "Coal burned"]], ["c", ["Ajunge unei case (2 MWh pe an)", "Хватит одному дому (2 МВт·ч в год)", "Enough for a house (2 MWh a year)"]]],
    ctl: rng("m", LX(["Masa (scară logaritmică)", "Масса (логарифмическая шкала)", "Mass (logarithmic scale)"]), -3, 2.4, 0.001, -3) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let t = 0; Z.pas((p) => { T.v = [-3, -0.301, 0.699, 2.301][p]; }); Z.g("m").addEventListener("input", () => { T.v = null; });
  const mas = (l) => { const g = Math.pow(10, l); return g < 0.0995 ? fx(g * 1000, g < 0.00995 ? 1 : 0) + LX([" mg", " мг", " mg"]) : fx(g, g < 9.95 ? 1 : 0) + LX([" g", " г", " g"]); }, G = glisX(Z, 26, 318, W - 52, "m", (v) => LX(["masa: ", "масса: ", "mass: "]) + mas(v), "#ff9a4d"); tragere(Z.P, { start: (a, b) => G.prins(a, b), muta: (a) => { T.v = null; G.trage(a); }, lasa: () => {} }); const mii = (v) => String(v < 1000 ? Math.round(v) : +v.toPrecision(3)).replace(/\B(?=(\d{3})+$)/g, " ");
  return bucla(Z.P.c, (dt) => {
    spre(Z, "m", T, dt, 2.4); t += dt; const l = Z.v("m"), g = Math.pow(10, l), E = g * 1e-3 * 9e16, to = E / 2e7 / 1000, vg = to / 60; Z.val("m", mas(l)); x.clearRect(0, 0, W, H); const s = mic ? 0.86 : 1.18, Lx = mic ? 142 : 214, BX = Lx / 2; x.save(); x.beginPath(); x.roundRect(0, 0, Lx, 280, 12); x.clip(); { const g = x.createLinearGradient(0, 0, 0, 176); g.addColorStop(0, "#9fb0c0"); g.addColorStop(1, "#dfe6ec"); x.fillStyle = g; x.fillRect(0, 0, Lx, 280); const m = im4("masa"); if (m) x.drawImage(m, 0, 176, Lx, 104); }
    const wc = 146 * s, hc = inal4("cantar", wc), yc = 246; x.save(); x.filter = "blur(5px)"; x.fillStyle = "rgba(20,10,4,.55)"; x.beginPath(); x.ellipse(BX, yc - 2, wc * 0.5, 7, 0, 0, PI2); x.fill(); x.restore(); ob4(x, "cantar", BX, yc - hc / 2, wc); text(x, mas(l), BX - wc * 0.09, yc - hc * 0.175, "#8dffb0", "center", INX(mic ? 12 : 16, 800));
    const yt = yc - hc * 0.78, umb = (r) => { x.save(); x.filter = "blur(2px)"; x.fillStyle = "rgba(0,0,0,.4)"; x.beginPath(); x.ellipse(BX, yt + 2, r, r * 0.2, 0, 0, PI2); x.fill(); x.restore(); }; if (l < -1.5) { const w = 5 + (l + 3) * 5; umb(w * 0.6); ob4(x, "graunte", BX, yt - w * 0.3, w); } else if (l < 0.2) { umb(18 * s); ob4(x, "agrafa", BX, yt, 40 * s); } else if (l < 1.5) { umb(25 * s); ob4(x, "moneda", BX, yt - 4, 50 * s); } else { const w = 62 * s; umb(w * 0.36); ob4(x, "mar", BX, yt + 3 - inal4("mar", w) / 2, w); } x.restore();
    etX(x, "=", Lx + (mic ? 13 : 17), 150, "#ffe08a", "center", INX(mic ? 24 : 32, 900));
    /* vagoanele */ const VX = Lx + (mic ? 28 : 36); x.save(); x.beginPath(); x.roundRect(VX, 0, W - VX, 280, 12); x.clip(); camp4(x, W, 269, 9, 0, 215); const vw = mic ? 48 : 68, hw = inal4("carbune", vw), pc = Math.floor((W - VX - 8) / (vw + 2)), nr = Math.min(vg, pc * 4), nran = Math.ceil(nr / pc - 1e-9), pasr = hw + 9; for (let r = nran - 1; r >= 0; r--) { const Yb = 269 - r * pasr; if (r) { const g = x.createLinearGradient(0, Yb - 2, 0, Yb + 8); g.addColorStop(0, "#9aa3ad"); g.addColorStop(0.2, "#5b4a3f"); g.addColorStop(1, "#3a312b"); x.fillStyle = g; x.fillRect(VX, Yb - 1, W - VX, 7); } for (let k = 0; k < pc; k++) { const q = Math.min(1, nr - r * pc - k), X = VX + 4 + vw / 2 + k * (vw + 2); if (q > 0) { x.save(); x.beginPath(); if (q < 1) { x.rect(X - vw / 2, Yb - hw * 0.76, vw, hw); x.rect(X - vw / 2, Yb - hw * 0.76 - hw * 0.26 * q, vw, hw * 0.26 * q + 1); } else x.rect(X - vw, Yb - 2 * hw, 2 * vw, 3 * hw); x.clip(); ob4(x, "carbune", X, Yb - hw / 2 + 1, vw); x.restore(); } } } x.restore();
    if (vg > pc * 4) etX(x, LX(["și încă ", "и ещё ", "and "]) + mii(vg - pc * 4) + LX([(vg - pc * 4) % 100 >= 19.5 || (vg - pc * 4) % 100 < 0.5 ? " de vagoane" : " vagoane", " ваг.", " more wagons"]), VX + (W - VX) / 2 - 6, 28, "#ffe08a", "center", INX(mic ? 13 : 16, 900)); etX(x, LX(["cărbune, vagoane de 60 t", "уголь, вагоны по 60 т", "coal, 60 t wagons"]), VX + (W - VX) / 2 - 4, vg > pc * 4 ? 52 : 24, "#fff", "center", INX(12.5, 800)); G.des();
    const e = Math.floor(Math.log10(E)), sup = String(e).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]); Z.r.e.textContent = fx(E / 10 ** e, 1) + "·10" + sup + UX.J; Z.r.k.textContent = (to < 10 ? fx(to, 1) : mii(to)) + LX([" t", " т", " t"]); Z.r.c.textContent = mii(E / 7.2e9) + LX([" ani", " лет", " years"]);
    Z.spune(l < -2 ? ["<b>Un miligram, cât un grăunte de nisip, are o energie de repaus de 90 de miliarde de jouli.</b> Pentru ea ar trebui arse 4,5 tone de cărbune.", "<b>Миллиграмм, как песчинка, имеет энергию покоя 90 миллиардов джоулей.</b> Чтобы её получить, нужно сжечь 4,5 тонны угля.", "<b>A milligram, like a grain of sand, has a rest energy of 90 billion joules.</b> To get it, 4.5 tonnes of coal would have to be burned."]
      : l < 1.6 ? ["<b>Factorul c² este uriaș: 9·10¹⁶.</b> De aceea o masă foarte mică înseamnă o energie foarte mare. La arderea cărbunelui se transformă mai puțin de o miliardime din masă, de aceea nu observăm scăderea ei.", "<b>Множитель c² огромен: 9·10¹⁶.</b> Поэтому очень малая масса — это очень большая энергия. При горении угля превращается меньше одной миллиардной массы, и мы не замечаем её убыли.", "<b>The factor c² is huge: 9·10¹⁶.</b> That is why a very small mass means a very large energy. When coal burns, less than a billionth of the mass is converted, so we do not notice the loss."]
      : ["<b>Energia de repaus a unui măr ar ajunge unui oraș mare pentru mai mulți ani.</b> Din păcate, nu știm s-o eliberăm toată: în reactoarele nucleare se transformă circa o miime din masa uraniului.", "<b>Энергии покоя яблока хватило бы большому городу на несколько лет.</b> К сожалению, мы не умеем высвобождать её всю: в ядерных реакторах превращается около одной тысячной массы урана.", "<b>The rest energy of an apple would be enough for a large city for several years.</b> Unfortunately we cannot release it all: in nuclear reactors about one thousandth of the uranium's mass is converted."]);
  });
};

/* ---------- 4.4 Acceleratorul: energia și viteza ---------- */
S.dinamicaU = (el) => {
  const Z = schela(el, { t: ["Simulare: accelerează un proton", "Симуляция: разгони протон", "Simulation: accelerate a proton"],
    i: ["Trage punctul portocaliu de pe grafic. Sus vezi protonul în tubul acceleratorului.", "Тяни оранжевую точку на графике. Вверху виден протон в трубе ускорителя.", "Drag the orange dot on the graph. Above you see the proton in the accelerator pipe."],
    alt: ["Un proton într-un tub și graficul energiei cinetice în funcție de viteză", "Протон в трубе и график кинетической энергии от скорости", "A proton in a pipe and the graph of kinetic energy against speed"], H: 390,
    pasi: [["1. 0,1c", "1. 0,1c", "1. 0.1c"], ["2. 0,6c", "2. 0,6c", "2. 0.6c"], ["3. 0,87c", "3. 0,87c", "3. 0.87c"], ["4. 0,99c", "4. 0,99c", "4. 0.99c"]],
    rd: [["m", ["Masa m/m₀", "Масса m/m₀", "Mass m/m₀"]], ["e", ["Energia cinetică relativistă", "Релятивистская кинетическая энергия", "Relativistic kinetic energy"]], ["c", ["După formula lui Newton", "По формуле Ньютона", "By Newton's formula"]]],
    ctl: rng("b", LX(["Viteza protonului υ/c", "Скорость протона υ/c", "Speed of the proton υ/c"]), 0, 0.99, 0.01, 0.1) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, X0 = 48, Y0 = 346, KX = W - X0 - 40, KY = 33; let px = 0; Z.pas((p) => { T.v = [0.1, 0.6, 0.87, 0.99][p]; }); Z.g("b").addEventListener("input", () => { T.v = null; }); const X = (b) => X0 + b * KX, Y = (e) => Y0 - e * KY;
  tragere(Z.P, { start: (a, b) => b > 110 && a > X0 - 20 && Math.abs(a - X(Z.v("b"))) < 60, muta: (a) => { T.v = null; Z.pune("b", Math.max(0, Math.min(0.99, (a - X0) / KX))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "b", T, dt, 0.6); const b = Z.v("b"), g = gamR(b), E = g - 1, N = b * b / 2; Z.val("b", fx(b, 2)); px = (px + dt * b * 560) % (W + 60); x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 8, W, 92, 10); x.clip(); x.fillStyle = "#10151f"; x.fillRect(0, 8, W, 92); { const m = im4("tub"); if (m) { const w = 88 * m.naturalWidth / m.naturalHeight; for (let X = -40; X < W; X += w) x.drawImage(m, X, 10, w + 0.6, 88); } } x.restore();
    const P = px - 30; for (let k = 1; k < 9; k++) disc(x, P - k * 7 * b * 1.6, 56, 9 - k, `rgba(255,154,77,${0.3 * (1 - k / 9)})`); sfera(x, P, 56, 10, "#ffd0a8", "#ea580c"); text(x, "+", P, 61, "#fff", "center", INX(15, 900));
    cutieR(x, 0, 106, W, H - 106, 12, "#0c1730", null); for (let k = 0; k <= 6; k++) { linie(x, X0, Y(k), X(1), Y(k), "rgba(255,255,255,.1)", 1); text(x, String(k), X0 - 8, Y(k) + 4, C.muted, "right", INX(11.5, 700)); } for (const k of [0.2, 0.4, 0.6, 0.8]) { linie(x, X(k), Y0, X(k), Y0 + 5, C.muted, 1.5); text(x, fx(k, 1), X(k), Y0 + 19, C.muted, "center", INX(11.5, 700)); } sageata(x, X0, Y0, W - 14, Y0, "#fff", 2.5); sageata(x, X0, Y0, X0, 118, "#fff", 2.5); text(x, "υ/c", W - 22, Y0 + 24, "#fff", "center", INX(13, 800)); text(x, LX(["energia cinetică, în m₀c²", "кинетическая энергия, в m₀c²", "kinetic energy, in m₀c²"]), X0 + 12, 128, "#fff", "left", INX(12.5, 800)); linie(x, X(1), 120, X(1), Y0, "#ff5d5d", 2.5, true); text(x, "c", X(1), Y0 + 20, "#ff8f80", "center", ITX);
    const cb = (f, c, w, m) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let k = 0; k <= 200; k++) { const s = m * k / 200; k ? x.lineTo(X(s), Y(f(s))) : x.moveTo(X(s), Y(f(s))); } x.stroke(); }; cb((s) => s * s / 2, "#5aa8ff", 3, 1); cb((s) => gamR(s) - 1, "#ff9a4d", 4, 0.99); etX(x, LX(["Newton", "Ньютон", "Newton"]), X(0.5), Y(0.125) + (mic ? -8 : -10), "#8fc2ff", "center", INX(12.5, 800)); etX(x, LX(["Einstein", "Эйнштейн", "Einstein"]), X(0.93), Y(3.4), "#ffb58f", "right", INX(12.5, 800));
    linie(x, X(b), Y(E), X(b), Y0, "rgba(255,255,255,.5)", 1.5, true); disc(x, X(b), Y(N), 6, "#5aa8ff"); disc(x, X(b), Y(E), 12, "#fff"); disc(x, X(b), Y(E), 8, "#ff6b2c"); Z.r.m.textContent = fx(g, 2); Z.r.e.textContent = fx(E, 3) + " m₀c²"; Z.r.c.textContent = fx(N, 3) + " m₀c²";
    Z.spune(b < 0.3 ? ["<b>La viteze mici cele două curbe se suprapun.</b> Formula m₀υ²/2 este bună pentru mașini, rachete și planete: acesta este principiul de corespondență.", "<b>При малых скоростях кривые совпадают.</b> Формула m₀υ²/2 годится для машин, ракет и планет: это принцип соответствия.", "<b>At low speeds the two curves overlap.</b> The formula m₀υ²/2 is good for cars, rockets and planets: this is the correspondence principle."]
      : b < 0.93 ? ["<b>Curbele se despart: protonul are nevoie de mai multă energie decât spune Newton.</b> La 0,87c energia cinetică ajunge egală cu energia de repaus, iar masa relativistă se dublează.", "<b>Кривые расходятся: протону нужно больше энергии, чем говорит Ньютон.</b> При 0,87c кинетическая энергия равна энергии покоя, а релятивистская масса удваивается.", "<b>The curves separate: the proton needs more energy than Newton says.</b> At 0.87c the kinetic energy equals the rest energy and the relativistic mass doubles."]
      : ["<b>Energia crește enorm, iar viteza aproape deloc.</b> Curba urcă de-a lungul liniei roșii, dar nu o atinge: pentru viteza c ar fi nevoie de energie infinită.", "<b>Энергия растёт огромно, а скорость почти нет.</b> Кривая поднимается вдоль красной черты, но не касается её: для скорости c нужна бесконечная энергия.", "<b>The energy grows enormously, the speed hardly at all.</b> The curve climbs along the red line but never touches it: the speed c would need infinite energy."]);
  });
};

/* == sfârșit simulările capitolului 4 == */
/* == simulările capitolului 5 == */
/* ---------- Capitolul 5: elemente de fizică cuantică ---------- */
Object.assign(GEN, { fier: "img/r5-fier.webp", fierm: "img/r5-fierm.webp", bec5: "img/r5-bec.webp", becm: "img/r5-becm.webp", soare5: "img/r5-soare.webp", forja: "img/u-5-1.webp", foto5: "img/r5-foto.webp", laser5: "img/r5-laser.webp", felinar: "img/r5-felinar.webp", lebedev: "img/r5-lebedev.webp", vela5: "img/r5-vela.webp", tube5: "img/r5-tube.webp", tun5: "img/r5-tun.webp", virus5: "img/r5-virus.webp" });
const EV5 = (nm) => 1240 / nm, SUP = (e) => String(e).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).replace("-", "⁻"), stiint = (v, d = 1) => { if (!v) return "0"; let e = Math.floor(Math.log10(Math.abs(v))), m = +(v / 10 ** e).toFixed(d); if (Math.abs(m) >= 10) { m /= 10; e++; } return fx(m, d) + (e ? "·10" + SUP(e) : ""); };
const UE = LX([" eV", " эВ", " eV"]), UNM5 = LX([" nm", " нм", " nm"]), UMU = LX([" μA", " мкА", " μA"]), UVV = LX([" V", " В", " V"]);
/* culoarea unei lungimi de undă, și pentru ultraviolet (violet palid) sau infraroșu (roșu stins) */
const col5 = (nm) => (nm < 385 ? [168, 128, 255] : nm > 775 ? [120, 20, 20] : culL(Math.max(385, Math.min(775, nm))).map((v) => Math.round(255 * Math.pow(v, 0.7))));
const banda5 = (x, X, Y, L, h, lo, hi) => { for (let i = 0; i < L; i++) { const nm = lo + (hi - lo) * i / L; x.fillStyle = `rgb(${nm < 385 ? "70,52,110" : nm > 775 ? "60,20,20" : col5(nm).join(",")})`; x.fillRect(X + i, Y - h / 2, 1.4, h); } };
/* buton glisant peste o fâșie cu spectrul */
const glisS = (Z, X, Y, L, k, et) => { const G = glisX(Z, X, Y, L, k, et, "#fff"), e = Z.g(k); return { ...G, des: () => { G.des(); banda5(Z.x, X, Y, L, 12, +e.min, +e.max); const p = X + L * (+e.value - +e.min) / (+e.max - +e.min); disc(Z.x, p, Y, 11, "#fff"); disc(Z.x, p, Y, 7, `rgb(${col5(+e.value).join(",")})`); } }; };
/* culoarea și strălucirea unui corp încălzit */
const cald5 = (T) => { const t = Math.max(10, T / 100), l = (v) => Math.max(0, Math.min(255, v)); return [l(t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332)), l(t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755)), l(t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305)]; };
const arde5 = {}; function luceste(k, T, st) { const m = im4(k); if (!m) return null; const ch = k + Math.round(T / 25) + "_" + Math.round(st * 20); if (arde5[k] && arde5[k].ch === ch) return arde5[k].c; const c = (arde5[k] && arde5[k].c) || document.createElement("canvas"); c.width = m.naturalWidth; c.height = m.naturalHeight; const y = c.getContext("2d"); y.globalCompositeOperation = "source-over"; y.drawImage(m, 0, 0); y.globalCompositeOperation = "multiply"; y.fillStyle = `rgb(${cald5(T).map((v) => Math.round(v * st)).join(",")})`; y.fillRect(0, 0, c.width, c.height); arde5[k] = { ch, c }; return c; }

/* ---------- 5.1 Corpul încălzit și curba lui Planck ---------- */
S.radiatieU = (el) => {
  const Z = schela(el, { t: ["Simulare: ce radiație emite un corp încălzit", "Симуляция: какое излучение испускает нагретое тело", "Simulation: what radiation a hot body gives off"],
    i: ["Trage vârful curbei spre dreapta ca să încălzești corpul. Privește culoarea lui și partea curbei care intră în spectrul vizibil.", "Тяни вершину кривой вправо, чтобы нагреть тело. Следи за его цветом и за частью кривой, попавшей в видимый спектр.", "Drag the top of the curve to the right to heat the body. Watch its colour and the part of the curve that enters the visible spectrum."],
    alt: ["Un corp încălzit și graficul energiei emise în funcție de frecvență", "Нагретое тело и график излучаемой энергии от частоты", "A hot body and the graph of the emitted energy against frequency"], H: 360, panou: 250,
    pasi: [["1. Fierul rece, 300 K", "1. Холодное железо, 300 К", "1. Cold iron, 300 K"], ["2. În forjă, 1200 K", "2. В горне, 1200 К", "2. In the forge, 1200 K"], ["3. Becul, 2700 K", "3. Лампа, 2700 К", "3. The bulb, 2700 K"], ["4. Soarele, 5800 K", "4. Солнце, 5800 К", "4. The Sun, 5800 K"]],
    rd: [["m", ["Frecvența maximului", "Частота максимума", "Frequency of the maximum"]], ["e", ["Energia emisă de 1 m² în 1 s", "Энергия с 1 м² за 1 с", "Energy from 1 m² in 1 s"]], ["v", ["Partea vizibilă", "Видимая часть", "Visible part"]]],
    ctl: rng("T", LX(["Temperatura T, K", "Температура T, К", "Temperature T, K"]), 300, 6000, 10, 300) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, X0 = 34, Y0 = 306, KX = 0.332, A = 232, hk = 47.99; Z.pas((p) => { T.v = [300, 1200, 2700, 5800][p]; }); Z.g("T").addEventListener("input", () => { T.v = null; });
  const pl = (nu, t) => { const q = nu * hk / t; return q < 1e-6 ? 0 : q > 60 ? 0 : q ** 3 / (Math.exp(q) - 1) / 1.4214; }, viz = (t) => { let s = 0; for (let n = 385; n < 770; n += 5) s += pl(n + 2.5, t) * 5; return s * 1.4214 * hk / t / 6.4939; }; let pr = false;
  tragere(Z.P, { start: (a, b) => { pr = a > X0 - 14 && a < 380 && b > 40 && b < Y0 + 10; return pr; }, muta: (a) => { T.v = null; Z.pune("T", Math.max(300, Math.min(6000, (a - X0) / KX / 0.0588))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "T", T, dt, 2600); const t = Z.v("T"), nm = 0.0588 * t; Z.val("T", String(t)); x.clearRect(0, 0, Z.W, Z.H); cutieR(x, 4, 4, 380, 352, 14, "#0c1730", C.line);
    /* spectrul vizibil */ for (let n = 385; n < 770; n += 2) { x.fillStyle = `rgba(${col5(299792 / n).join(",")},.16)`; x.fillRect(X0 + n * KX, 46, 2 * KX + 0.5, Y0 - 46); } for (let n = 385; n < 770; n += 2) { const y = pl(n, t) * A; x.fillStyle = `rgb(${col5(299792 / n).join(",")})`; x.fillRect(X0 + n * KX, Y0 - y, 2 * KX + 0.5, y); } text(x, LX(["infraroșu", "инфракрасное", "infrared"]), X0 + 192 * KX, 38, "#ff9b8f", "center", INX(12, 700)); text(x, LX(["vizibil", "видимое", "visible"]), X0 + 577 * KX, 38, "#fff", "center", INX(12, 800)); text(x, "UV", X0 + 880 * KX, 38, "#c4a8ff", "center", INX(12, 700));
    x.save(); x.beginPath(); x.rect(X0, 46, 1010 * KX, Y0 - 44); x.clip(); x.strokeStyle = "rgba(142,163,196,.85)"; x.lineWidth = 2.5; x.setLineDash([7, 6]); x.beginPath(); for (let n = 0; n <= 1000; n += 4) { const q = n * hk / t, y = Y0 - q * q / 1.4214 * A; n ? x.lineTo(X0 + n * KX, y) : x.moveTo(X0, y); } x.stroke(); x.setLineDash([]); x.strokeStyle = "#ffb02e"; x.lineWidth = 3.5; x.beginPath(); for (let i = 0; i <= 500; i++) { const n = i * 2, y = Y0 - pl(n, t) * A; i ? x.lineTo(X0 + n * KX, y) : x.moveTo(X0, y); } x.stroke(); x.restore();
    sageata(x, X0, Y0, 380, Y0, "#fff", 2.5); sageata(x, X0, Y0, X0, 44, "#fff", 2.5); for (const n of [200, 400, 600, 800]) { linie(x, X0 + n * KX, Y0, X0 + n * KX, Y0 + 5, C.muted, 1.5); text(x, String(n), X0 + n * KX, Y0 + 19, C.muted, "center", INX(11.5, 700)); } text(x, LX(["frecvența ν, THz", "частота ν, ТГц", "frequency ν, THz"]), 372, Y0 + 38, "#fff", "right", INX(12.5, 800)); text(x, "rᵥ", X0 + 9, 60, "#fff", "left", ITX);
    const xm = X0 + nm * KX, xc = Math.min(330, X0 + Math.sqrt(1.4214 * 0.86) * t / hk * KX); etX(x, LX(["- - - teoria clasică", "- - - классическая теория", "- - - classical theory"]), Math.max(X0 + 400 * KX, xm + 40), 82, "#b7c6e0", "left", INX(12, 700)); etX(x, LX(["— experiment = Planck", "— опыт = Планк", "— experiment = Planck"]), Math.max(X0 + 400 * KX, xm + 40), 62, "#ffcf70", "left", INX(12, 800)); disc(x, xm, Y0 - A, 11, "#fff"); disc(x, xm, Y0 - A, 7, "#ff6b2c");
    Z.panou([t < 1900 ? "Bara de fier" : t < 3900 ? "Filamentul becului" : "O stea", t < 1900 ? "Железный брус" : t < 3900 ? "Нить лампы" : "Звезда", t < 1900 ? "The iron bar" : t < 3900 ? "The bulb filament" : "A star"], (x, w, h) => { const y0 = 34, hh = h - y0 - 8; x.save(); x.beginPath(); x.roundRect(8, y0, w - 16, hh, 10); x.clip(); x.fillStyle = "#07090f"; x.fillRect(0, y0, w, hh); const st = Math.max(0, Math.min(1, Math.pow(Math.max(0, t - 740) / 700, 0.9)));
      if (t < 1900) { const f = im4("forja"); if (f) { x.globalAlpha = 0.5; x.drawImage(f, 470, 0, 490, 540, 8, y0, w - 16, Math.max(hh, (w - 16) * 1.1)); x.globalAlpha = 1; x.fillStyle = "rgba(6,6,10,.45)"; x.fillRect(0, y0, w, hh); } const fw = w * 1.12, fh = fw * 0.56, X = (w - fw) / 2, Y = y0 + hh * 0.62 - fh / 2, m = im4("fier"); if (m) x.drawImage(m, X, Y, fw, fh); const g = st > 0 ? luceste("fierm", t, st) : null; if (g) { x.globalCompositeOperation = "lighter"; x.drawImage(g, X, Y, fw, fh); x.globalCompositeOperation = "source-over"; } }
      else if (t < 3900) { const bh = hh * 0.98, bw = bh * 460 / 620, X = (w - bw) / 2, Y = y0 + hh * 0.01, c = cald5(t), cy = Y + bh * 0.295, q = Math.min(1, (t - 1500) / 1500), g = x.createRadialGradient(w / 2, cy, 0, w / 2, cy, bh * 0.75); g.addColorStop(0, `rgba(${c.map(Math.round).join(",")},${0.75 * q})`); g.addColorStop(0.25, `rgba(${c.map(Math.round).join(",")},${0.28 * q})`); g.addColorStop(1, `rgba(${c.map(Math.round).join(",")},0)`); x.fillStyle = g; x.fillRect(0, y0, w, hh); const m = im4("bec5"); if (m) x.drawImage(m, X, Y, bw, bh); const l = luceste("becm", t, 1); if (l) { x.globalCompositeOperation = "lighter"; x.drawImage(l, X, Y, bw, bh); x.drawImage(l, X, Y, bw, bh); x.globalCompositeOperation = "source-over"; } }
      else { STELE.forEach(([a, b, r]) => disc(x, a * w, y0 + b * hh, r, "rgba(255,255,255,.7)")); const r = Math.min(w, hh) * 1.02, c = cald5(t), g = x.createRadialGradient(w / 2, y0 + hh / 2, r * 0.3, w / 2, y0 + hh / 2, r * 0.75); g.addColorStop(0, `rgba(${c.map(Math.round).join(",")},.55)`); g.addColorStop(1, `rgba(${c.map(Math.round).join(",")},0)`); x.fillStyle = g; x.fillRect(0, y0, w, hh); const l = luceste("soare5", t, 1); if (l) { x.globalCompositeOperation = "lighter"; x.globalAlpha = 0.72; x.drawImage(l, w / 2 - r / 2, y0 + hh / 2 - r / 2, r, r); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; } }
      etX(x, t + " K = " + Math.round(t - 273) + " °C", w / 2, y0 + hh - 10, "#fff", "center", INX(14, 800)); x.restore(); });
    const E = 5.67e-8 * t ** 4, p = viz(t) * 100; Z.r.m.textContent = Math.round(nm) + LX([" THz", " ТГц", " THz"]); Z.r.e.textContent = E < 1e4 ? Math.round(E) + UX.J : stiint(E, 1) + UX.J; Z.r.v.textContent = p < 0.01 ? LX(["practic 0", "почти 0", "almost 0"]) : fx(p, p < 1 ? 2 : 0) + "%";
    Z.spune(t < 780 ? ["<b>Și corpurile reci emit radiație, dar numai infraroșie, pe care nu o vedem.</b> Toată curba este în stânga spectrului vizibil. Camera termică o „vede”.", "<b>Холодные тела тоже излучают, но только инфракрасное излучение, которого мы не видим.</b> Вся кривая левее видимого спектра. Тепловизор её «видит».", "<b>Cold bodies give off radiation too, but only infrared, which we cannot see.</b> The whole curve is to the left of the visible spectrum. A thermal camera “sees” it."]
      : t < 1900 ? ["<b>Pe la 500–600 °C fierul începe să lumineze roșu, apoi oranj și galben.</b> Coada curbei a intrat în vizibil dinspre roșu. Cea mai mare parte a energiei rămâne infraroșie: o simți ca dogoare.", "<b>Примерно при 500–600 °C железо начинает светиться красным, затем оранжевым и жёлтым.</b> Хвост кривой вошёл в видимую область со стороны красного. Большая часть энергии остаётся инфракрасной: это жар.", "<b>At about 500–600 °C iron starts to glow red, then orange and yellow.</b> The tail of the curve has entered the visible part from the red side. Most of the energy stays infrared: you feel it as heat."]
      : t < 3900 ? ["<b>Filamentul de wolfram luminează galben-alb, dar risipește mult.</b> Numai o mică parte din energie este lumină, restul este căldură. De aceea becurile cu filament au fost înlocuite cu LED-uri.", "<b>Вольфрамовая нить светит жёлто-белым, но расходует много впустую.</b> Лишь малая часть энергии — свет, остальное — тепло. Поэтому лампы накаливания заменили светодиодами.", "<b>The tungsten filament gives yellow-white light but wastes a lot.</b> Only a small part of the energy is light, the rest is heat. That is why filament bulbs were replaced by LEDs."]
      : ["<b>La temperatura Soarelui maximul ajunge lângă spectrul vizibil și corpul pare alb.</b> Compară cu linia întreruptă: teoria clasică dă energie tot mai mare la frecvențe mari, ceea ce nu se întâmplă. Planck a rezolvat problema cu ipoteza cuantelor.", "<b>При температуре Солнца максимум подходит к видимому спектру, и тело кажется белым.</b> Сравни с пунктиром: классическая теория даёт всё большую энергию на высоких частотах, чего не бывает. Планк решил задачу гипотезой квантов.", "<b>At the temperature of the Sun the maximum comes next to the visible spectrum and the body looks white.</b> Compare it with the dashed line: the classical theory gives more and more energy at high frequencies, which does not happen. Planck solved the problem with the quantum hypothesis."]);
  });
};

/* ---------- 5.1 Lumina în porții ---------- */
S.cuanteU = (el) => {
  const Z = schela(el, { t: ["Simulare: lumina vine în porții", "Симуляция: свет приходит порциями", "Simulation: light comes in portions"],
    i: ["Trage butonul de pe spectru ca să alegi culoarea. Cu butonul de jos slăbește fasciculul până rămân puține cuante.", "Тяни кнопку на спектре, чтобы выбрать цвет. Нижней кнопкой ослабляй луч, пока не останется несколько квантов.", "Drag the knob on the spectrum to choose the colour. With the lower knob weaken the beam until only a few quanta are left."],
    alt: ["Un indicator laser trimite cuante de lumină spre un ecran sensibil", "Лазерная указка посылает кванты света на чувствительный экран", "A laser pointer sends quanta of light to a sensitive screen"], H: 366,
    pasi: [["1. Laser roșu, 1 mW", "1. Красный лазер, 1 мВт", "1. Red laser, 1 mW"], ["2. Laser verde, 1 mW", "2. Зелёный лазер, 1 мВт", "2. Green laser, 1 mW"], ["3. Slăbim fasciculul", "3. Ослабляем луч", "3. Weaken the beam"], ["4. Cuantă cu cuantă", "4. Квант за квантом", "4. Quantum by quantum"]],
    rd: [["e", ["Energia unei cuante ε = hν", "Энергия кванта ε = hν", "Energy of one quantum ε = hν"]], ["n", ["Cuante într-o secundă", "Квантов в секунду", "Quanta in one second"]]],
    ctl: rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 390, 760, 1, 650) + rng("p", LX(["Puterea fasciculului (scară logaritmică)", "Мощность луча (логарифмическая шкала)", "Power of the beam (logarithmic scale)"]), -18.5, -3, 0.01, -3) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const A = { v: null }, B = { v: null }, cuv = document.createElement("canvas"); cuv.width = 240; cuv.height = 240; const y = cuv.getContext("2d"); let rest = 0, zb = [], pr = null; const sters = () => { y.clearRect(0, 0, 240, 240); zb = []; };
  Z.pas((p) => { A.v = [650, 532, 532, 532][p]; B.v = [-3, -3, -16.2, -18][p]; sters(); }); for (const k of ["l", "p"]) Z.g(k).addEventListener("input", () => { A.v = B.v = null; sters(); });
  const GL = glisS(Z, 26, 276, W - 52, "l", (v) => "λ = " + v + UNM5), GP = glisX(Z, 26, 338, W - 52, "p", (v) => LX(["puterea: ", "мощность: ", "power: "]) + stiint(10 ** v, 1) + LX([" W", " Вт", " W"]), "#ffd166"); tragere(Z.P, { start: (a, b) => { pr = GL.prins(a, b) ? GL : GP.prins(a, b) ? GP : null; return !!pr; }, muta: (a) => pr.trage(a), lasa: () => {} });
  const lw = mic ? 128 : 220, Y = 124, SX = W - (mic ? 82 : 112), R = mic ? 72 : 92, x1 = 14 + lw;
  return bucla(Z.P.c, (dt) => {
    spre(Z, "l", A, dt, 260); spre(Z, "p", B, dt, 12); dt = Math.min(dt, 0.05); const l = Z.v("l"), P = 10 ** Z.v("p"), e = 1.986e-25 / (l * 1e-9), n = P / e, c = col5(l), cc = c.join(","); Z.val("l", String(l)); Z.val("p", stiint(P, 1) + LX([" W", " Вт", " W"])); x.clearRect(0, 0, W, H); const g0 = x.createLinearGradient(0, 0, 0, 236); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#141d33"); cutieR(x, 0, 0, W, 236, 12, g0, null);
    /* ecranul */ x.save(); x.shadowColor = "rgba(0,0,0,.8)"; x.shadowBlur = 16; cutieR(x, SX - R - 8, Y - R - 8, 2 * R + 16, 2 * R + 16, 10, "#2b3345", "#5a6680"); x.restore(); cutieR(x, SX - R, Y - R, 2 * R, 2 * R, 5, "#0a0d15", null); const cont = Math.max(0, Math.min(1, (Math.log10(n) - 3) / 2));
    if (cont < 1) { rest += Math.min(n, 1500) * dt; while (rest >= 1) { rest--; const a = Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * 30, u = Math.random() * PI2; zb.push([0, Math.cos(u) * a, Math.sin(u) * a]); } } y.fillStyle = "rgba(0,0,0,1)"; if (n > 60) { y.globalCompositeOperation = "destination-out"; y.fillStyle = `rgba(0,0,0,${Math.min(0.08, dt * 0.7)})`; y.fillRect(0, 0, 240, 240); y.globalCompositeOperation = "source-over"; }
    const vz = 420; zb = zb.filter((q) => { q[0] += dt * vz; const d = SX - R - x1; if (q[0] >= d) { const X = 120 + q[1], YY = 120 + q[2], g = y.createRadialGradient(X, YY, 0, X, YY, 5); g.addColorStop(0, "#fff"); g.addColorStop(0.4, `rgba(${cc},.9)`); g.addColorStop(1, `rgba(${cc},0)`); y.fillStyle = g; y.beginPath(); y.arc(X, YY, 5, 0, PI2); y.fill(); return false; } if (cont < 0.6) foton4(x, x1 + q[0], Y + (q[2] / 30) * 2, 3.2, cc); return true; });
    x.save(); x.beginPath(); x.rect(SX - R, Y - R, 2 * R, 2 * R); x.clip(); x.drawImage(cuv, SX - R, Y - R, 2 * R, 2 * R); if (cont > 0) { const g = x.createRadialGradient(SX, Y, 0, SX, Y, R * 0.8); g.addColorStop(0, `rgba(255,255,255,${cont})`); g.addColorStop(0.22, `rgba(${cc},${cont})`); g.addColorStop(1, `rgba(${cc},0)`); x.fillStyle = g; x.fillRect(SX - R, Y - R, 2 * R, 2 * R); } x.restore();
    if (cont > 0) { x.save(); x.globalAlpha = cont; x.globalCompositeOperation = "lighter"; for (const [w, a] of [[13, 0.18], [6, 0.45], [2, 0.9]]) linie(x, x1, Y, SX - R, Y, `rgba(${cc},${a})`, w); x.restore(); } ob4(x, "laser5", 14 + lw / 2, Y, lw); etX(x, LX(["indicator laser", "лазерная указка", "laser pointer"]), 14 + lw / 2, Y + 44, "#cfdcf5", "center", INX(12, 700)); text(x, LX(["ecran sensibil", "чувств. экран", "sensitive screen"]), SX, Y - R - 14, C.muted, "center", INX(11.5, 700)); GL.des(); GP.des();
    Z.r.e.textContent = fx(e * 1e19, 2) + "·10⁻¹⁹" + UX.J + " = " + fx(EV5(l), 2) + UE; Z.r.n.textContent = n < 1000 ? (n < 20 ? fx(n, 1) : String(Math.round(n))) : stiint(n, 1);
    Z.spune(n > 1e8 ? (l > 590 ? ["<b>Un indicator de 1 mW trimite milioane de miliarde de cuante pe secundă.</b> De aceea lumina pare continuă, ca apa care curge din robinet, deși este făcută din „picături”.", "<b>Указка мощностью 1 мВт посылает миллионы миллиардов квантов в секунду.</b> Поэтому свет кажется непрерывным, как вода из крана, хотя состоит из «капель».", "<b>A 1 mW pointer sends millions of billions of quanta a second.</b> That is why light seems continuous, like water from a tap, although it is made of “drops”."] : ["<b>O cuantă verde sau albastră are mai multă energie decât una roșie.</b> La aceeași putere, laserul trimite deci mai puține cuante. Compară cele două afișaje.", "<b>Зелёный или синий квант несёт больше энергии, чем красный.</b> Поэтому при той же мощности лазер посылает меньше квантов. Сравни показания.", "<b>A green or blue quantum has more energy than a red one.</b> So at the same power the laser sends fewer quanta. Compare the two readings."])
      : n > 60 ? ["<b>Am slăbit fasciculul de mii de miliarde de ori și se văd grăunțe.</b> Ecranul nu primește „puțină energie peste tot”, ci lovituri separate, fiecare cu aceeași energie hν.", "<b>Мы ослабили луч в тысячи миллиардов раз, и видны зёрна.</b> Экран получает не «понемногу энергии везде», а отдельные удары, каждый с одной и той же энергией hν.", "<b>We have weakened the beam thousands of billions of times and grains appear.</b> The screen does not receive “a little energy everywhere” but separate hits, each with the same energy hν."]
      : ["<b>Acum cuantele sosesc una câte una.</b> Nu există jumătate de cuantă: ecranul primește una întreagă sau niciuna. Fasciculul mai slab are mai puține cuante, nu cuante mai mici.", "<b>Теперь кванты приходят по одному.</b> Половины кванта не бывает: экран получает целый квант или ничего. В слабом луче меньше квантов, а не меньшие кванты.", "<b>Now the quanta arrive one by one.</b> There is no half quantum: the screen receives a whole one or none. A weaker beam has fewer quanta, not smaller ones."]);
  });
};

/* ---------- 5.2 Efectul fotoelectric ---------- */
const MET5 = [[["potasiu", "калий", "potassium"], 2.2, "#b7a6ff"], [["litiu", "литий", "lithium"], 2.3, "#ff8f8f"], [["zinc", "цинк", "zinc"], 4.0, "#8fd0ff"], [["argint", "серебро", "silver"], 4.3, "#e5e7eb"], [["platină", "платина", "platinum"], 5.3, "#ffd98a"]];
S.fotoefectU = (el) => {
  const Z = schela(el, { t: ["Simulare: lumina scoate electroni din metal", "Симуляция: свет вырывает электроны из металла", "Simulation: light knocks electrons out of a metal"],
    i: ["Trage cele trei butoane: tensiunea, culoarea luminii și fluxul. În dreapta se vede punctul de lucru pe caracteristica curent–tensiune.", "Тяни три кнопки: напряжение, цвет света и поток. Справа видна рабочая точка на вольт-амперной характеристике.", "Drag the three knobs: the voltage, the colour of the light and the flux. On the right you see the working point on the current–voltage curve."],
    alt: ["Tub cu vid cu catod și anod, luminat din lateral, și graficul curentului", "Вакуумная трубка с катодом и анодом, освещённая сбоку, и график тока", "A vacuum tube with a cathode and an anode, lit from the side, and the graph of the current"], H: 410, panou: 240,
    pasi: [["1. Ultraviolet pe zinc", "1. Ультрафиолет на цинк", "1. Ultraviolet on zinc"], ["2. Roșu puternic", "2. Сильный красный", "2. Strong red light"], ["3. Violet pe potasiu", "3. Фиолетовый на калий", "3. Violet on potassium"], ["4. Oprim electronii", "4. Останавливаем электроны", "4. Stop the electrons"]],
    rd: [["f", ["Energia fotonului", "Энергия фотона", "Photon energy"]], ["k", ["Energia cinetică maximă", "Макс. кинетическая энергия", "Max. kinetic energy"]], ["i", ["Fotocurentul", "Фототок", "Photocurrent"]]],
    ctl: rng("M", LX(["Metalul catodului", "Металл катода", "Metal of the cathode"]), 0, 4, 1, 2) + rng("U", LX(["Tensiunea U, V", "Напряжение U, В", "Voltage U, V"]), -4, 6, 0.05, 2) + rng("l", LX(["Lungimea de undă λ, nm", "Длина волны λ, нм", "Wavelength λ, nm"]), 200, 700, 1, 250) + rng("F", LX(["Fluxul luminii, %", "Световой поток, %", "Light flux, %"]), 0, 100, 1, 60) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const TU = { v: null }, TL = { v: null }, TF = { v: null }; let el_ = [], rest = 0, pr = null, tt = 0; const fara = () => { TU.v = TL.v = TF.v = null; }; for (const k of ["M", "U", "l", "F"]) Z.g(k).addEventListener("input", fara);
  Z.pas((p) => { Z.pune("M", [2, 0, 0, 0][p]); TU.v = [2, 2, 2, -0.9][p]; TL.v = [250, 650, 400, 400][p]; TF.v = [60, 100, 60, 60][p]; });
  const GU = glisX(Z, 26, 268, 336, "U", (v) => "U = " + fx(v, 2).replace("-", "−") + UVV, "#5fe39a"), GL = glisS(Z, 26, 326, 336, "l", (v) => "λ = " + v + UNM5 + (v < 390 ? " (UV)" : "")), GF = glisX(Z, 26, 384, 336, "F", (v) => LX(["fluxul: ", "поток: ", "flux: "]) + v + "%", "#ffd166"); tragere(Z.P, { start: (a, b) => { pr = [GU, GL, GF].find((g) => g.prins(a, b)) || null; return !!pr; }, muta: (a) => pr.trage(a), lasa: () => {} });
  const s = 372 / 11, Xc = 8 + (-2.66 + 5.5) * s, Xa = 8 + (2.7 + 5.5) * s, Yx = 32 + (2.8 - 0.45) * s, KV = 88, D = Xa - Xc;
  const cur = (U, Ec, Is) => (Is <= 0 ? 0 : U >= 0 ? Is * (0.45 + 0.55 * (1 - Math.exp(-U / 1.1))) : -U >= Ec ? 0 : Is * 0.45 * Math.pow(1 + U / Ec, 1.6));
  return bucla(Z.P.c, (dt) => {
    spre(Z, "U", TU, dt, 5); spre(Z, "l", TL, dt, 420); spre(Z, "F", TF, dt, 110); dt = Math.min(dt, 0.04); tt += dt; const M = MET5[Z.v("M")], U = Z.v("U"), l = Z.v("l"), F = Z.v("F"), Ef = EV5(l), Ec = Math.max(0, Ef - M[1]), are = Ef > M[1], Is = are ? 10 * F / 100 * l / 400 : 0, I = cur(U, Ec, Is); Z.val("M", LX(M[0]) + ", " + fx(M[1], 1) + UE); Z.val("U", fx(U, 2).replace("-", "−")); Z.val("l", String(l)); Z.val("F", String(F));
    x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 232); g0.addColorStop(0, "#0b1222"); g0.addColorStop(1, "#18243d"); cutieR(x, 4, 4, 380, 232, 14, g0, C.line);
    const c = col5(l).join(","), fl = F / 100; x.save(); x.beginPath(); x.roundRect(4, 4, 380, 232, 14); x.clip(); x.globalCompositeOperation = "lighter"; const gb = x.createLinearGradient(236, 4, Xc, Yx); gb.addColorStop(0, `rgba(${c},${0.75 * fl})`); gb.addColorStop(1, `rgba(${c},${0.35 * fl})`); x.fillStyle = gb; x.beginPath(); x.moveTo(214, 2); x.lineTo(262, 2); x.lineTo(Xc + 3, Yx + 30); x.lineTo(Xc + 3, Yx - 30); x.fill(); const gp = x.createRadialGradient(Xc, Yx, 0, Xc, Yx, 40); gp.addColorStop(0, `rgba(${c},${0.6 * fl})`); gp.addColorStop(1, `rgba(${c},0)`); x.fillStyle = gp; x.fillRect(Xc - 40, Yx - 40, 80, 80); x.globalCompositeOperation = "source-over";
    { const m = im4("foto5"); if (m) x.drawImage(m, 8, 32, 372, 372 * m.naturalHeight / m.naturalWidth); }
    /* fotonii */ if (fl > 0) for (let k = 0; k < 3 + Math.round(fl * 7); k++) { const q = ((tt * 0.9 + k * 0.137) % 1), z0 = ((k * 53) % 48) - 24, X = 238 + z0 * 0.9 + (Xc - 238 - z0 * 0.9) * q, Y = 4 + (Yx + z0 - 4) * q; foton4(x, X, Y, 2.4, c); }
    /* electronii */ rest += Math.min(26, Is * 3.4) * dt * (are ? 1 : 0); while (rest >= 1) { rest--; const E = Ec * (0.12 + 0.88 * Math.sqrt(Math.random())), a = (Math.random() - 0.5) * 0.9; el_.push([Xc + 5, Yx + (Math.random() - 0.5) * 50, Math.sqrt(E) * KV * Math.cos(a), Math.sqrt(E) * KV * Math.sin(a) * 0.35]); } const ac = KV * KV * U / (2 * D); if (!are) el_ = el_.filter((q) => (q[4] = (q[4] || 0) + dt) < 0.25); el_ = el_.filter((q) => { q[2] += ac * dt; q[0] += q[2] * dt; q[1] += q[3] * dt; if (Math.abs(q[1] - Yx) > 40) q[3] *= -1; return q[0] < Xa - 2 && q[0] > Xc; }); for (const q of el_) foton4(x, q[0], q[1], 2.6, "120,190,255"); x.restore();
    etX(x, LX(["catod: ", "катод: ", "cathode: "]) + LX(M[0]), 12, 228, "#fff", "left", INX(12, 800)); etX(x, LX(["anod", "анод", "anode"]), Xa, 228, "#fff", "center", INX(12, 800)); etX(x, U >= 0 ? "−" : "+", 30, 62, "#8fc2ff", "center", INX(22, 900)); etX(x, U >= 0 ? "+" : "−", 358, 62, "#ff9b8f", "center", INX(22, 900)); if (!are && F) etX(x, LX(["niciun electron nu iese", "электроны не вылетают", "no electron comes out"]), 194, Yx + 6, "#ffcf70", "center", INX(14, 800)); GU.des(); GL.des(); GF.des();
    Z.panou(["Caracteristica curent–tensiune", "Вольт-амперная характеристика", "The current–voltage curve"], (x, w, h) => { const X0 = 24, L = w - 40, y0 = h - 74, A = y0 - 62, X = (u) => X0 + (u + 4) / 10 * L, Y = (i) => y0 - i / 16 * A; sageata(x, X0 - 8, y0, w - 8, y0, "#fff", 2.2); sageata(x, X(0), y0 + 8, X(0), 44, "#fff", 2.2); text(x, "U, " + UVV.trim(), w - 10, y0 + 32, "#fff", "right", INX(12, 800)); text(x, "I, " + UMU.trim(), X(0) + 10, 52, "#fff", "left", INX(12, 800)); for (const u of [-4, -2, 2, 4]) { linie(x, X(u), y0, X(u), y0 + 5, C.muted, 1.5); text(x, String(u).replace("-", "−"), X(u), y0 + 17, C.muted, "center", INX(11, 700)); } for (const i of [4, 8, 12]) { linie(x, X(0) - 4, Y(i), X(0), Y(i), C.muted, 1.5); text(x, String(i), X(0) - 7, Y(i) + 4, C.muted, "right", INX(11, 700)); }
      x.strokeStyle = "#ffb02e"; x.lineWidth = 3.2; x.beginPath(); for (let k = 0; k <= 160; k++) { const u = -4 + k / 16, i = cur(u, Ec, Is); k ? x.lineTo(X(u), Y(i)) : x.moveTo(X(u), Y(i)); } x.stroke(); if (are && Is) { linie(x, X(0), Y(Is), X(6), Y(Is), "rgba(255,255,255,.4)", 1.4, true); text(x, "Iₛ", X(6) - 4, Y(Is) - 6, "#ffcf70", "right", ITX); if (Ec < 4) { disc(x, X(-Ec), y0, 5, "#ff6b6b"); etX(x, LX(["U", "U", "U"]) + "f", X(-Ec), y0 - 10, "#ff9b8f", "center", ITX); } } disc(x, X(U), Y(I), 9, "#fff"); disc(x, X(U), Y(I), 6, "#5fe39a"); const cy = h - 24; ob4(x, "ceasd", w / 2, cy, 84); text(x, fx(I, 1) + UMU, w / 2, cy + 5, "#8dffb0", "center", INX(14, 800)); });
    Z.r.f.textContent = fx(Ef, 2) + UE; Z.r.k.textContent = are ? fx(Ec, 2) + UE : LX(["nu iese niciunul", "не вылетают", "none comes out"]); Z.r.i.textContent = fx(I, 1) + UMU;
    Z.spune(!are ? ["<b>Fotonul are mai puțină energie decât lucrul de extracție, deci niciun electron nu iese.</b> Mărește fluxul cât vrei: vin mai mulți fotoni, dar fiecare electron primește energia unuia singur. Micșorează λ.", "<b>Энергия фотона меньше работы выхода, поэтому ни один электрон не вылетает.</b> Увеличивай поток сколько угодно: фотонов больше, но каждый электрон получает энергию только одного. Уменьши λ.", "<b>The photon has less energy than the work function, so no electron comes out.</b> Increase the flux as much as you like: more photons come, but each electron gets the energy of only one. Make λ smaller."]
      : U < 0 && I < 0.02 ? ["<b>Tensiunea inversă a oprit și cei mai rapizi electroni: am găsit tensiunea de frânare.</b> Ea ne dă energia lor cinetică maximă: E = eU. Schimbă fluxul: tensiunea de frânare rămâne aceeași.", "<b>Обратное напряжение остановило даже самые быстрые электроны: найдено задерживающее напряжение.</b> Оно даёт их максимальную кинетическую энергию: E = eU. Измени поток: задерживающее напряжение не изменится.", "<b>The reverse voltage has stopped even the fastest electrons: we have found the stopping voltage.</b> It gives their maximum kinetic energy: E = eU. Change the flux: the stopping voltage stays the same."]
      : U < 0 ? ["<b>Acum câmpul electric îi întoarce pe electronii lenți.</b> Ajung la anod numai cei cu energie cinetică mare, iar curentul scade.", "<b>Теперь электрическое поле возвращает медленные электроны.</b> До анода долетают только самые энергичные, и ток падает.", "<b>Now the electric field turns the slow electrons back.</b> Only those with a large kinetic energy reach the anode, and the current drops."]
      : ["<b>Fiecare foton scoate cel mult un electron.</b> Când U crește, tot mai mulți electroni ajung la anod, până la curentul de saturație. Mai mult flux înseamnă mai mulți electroni; o frecvență mai mare înseamnă electroni mai rapizi.", "<b>Каждый фотон вырывает не более одного электрона.</b> С ростом U до анода доходит всё больше электронов, вплоть до тока насыщения. Больше поток — больше электронов; выше частота — быстрее электроны.", "<b>Each photon knocks out at most one electron.</b> As U grows, more and more electrons reach the anode, up to the saturation current. More flux means more electrons; a higher frequency means faster electrons."]);
  });
};

/* ---------- 5.2 Ecuația lui Einstein pe grafic ---------- */
S.einsteinU = (el) => {
  const Z = schela(el, { t: ["Simulare: graficul lui Einstein", "Симуляция: график Эйнштейна", "Simulation: Einstein's graph"],
    i: ["Trage punctul alb spre stânga și spre dreapta. Atinge altă dreaptă ca să schimbi metalul.", "Тяни белую точку влево и вправо. Коснись другой прямой, чтобы сменить металл.", "Drag the white point left and right. Tap another line to change the metal."],
    alt: ["Drepte paralele: energia cinetică maximă în funcție de frecvență pentru cinci metale", "Параллельные прямые: максимальная кинетическая энергия от частоты для пяти металлов", "Parallel lines: the maximum kinetic energy against frequency for five metals"], H: 390,
    pasi: [["1. Sub prag", "1. Ниже порога", "1. Below the threshold"], ["2. Exact la prag", "2. Ровно на пороге", "2. Exactly at the threshold"], ["3. Peste prag", "3. Выше порога", "3. Above the threshold"], ["4. Alt metal: zinc", "4. Другой металл: цинк", "4. Another metal: zinc"]],
    rd: [["f", ["Energia fotonului hν", "Энергия фотона hν", "Photon energy hν"]], ["l", ["Lucrul de extracție Lₑ", "Работа выхода Lₑ", "Work function Lₑ"]], ["k", ["Ce rămâne: Ec max", "Остаток: Ec max", "What is left: Ec max"]]],
    ctl: rng("M", LX(["Metalul", "Металл", "The metal"]), 0, 4, 1, 0) + rng("n", LX(["Frecvența ν, ·10¹⁴ Hz", "Частота ν, ·10¹⁴ Гц", "Frequency ν, ·10¹⁴ Hz"]), 1, 20, 0.01, 4) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, X0 = 46, Y0 = 268, KX = (W - X0 - 26) / 20, KE = 42, eV = (n) => n * 0.41357; Z.pas((p) => { Z.pune("M", p === 3 ? 2 : 0); T.v = [4, 5.32, 9, 13][p]; }); for (const k of ["M", "n"]) Z.g(k).addEventListener("input", () => { T.v = null; });
  const X = (n) => X0 + n * KX, Y = (e) => Y0 - e * KE; let pr = false; tragere(Z.P, { start: (a, b) => { const n = Z.v("n"), M = Z.v("M"), e = Math.max(0, eV(n) - MET5[M][1]); pr = Math.hypot(a - X(n), b - Y(e)) < 40; if (pr) return true; if (b < Y0 + 14 && b > 20) { let best = null; MET5.forEach((m, i) => { const d = Math.abs(eV((a - X0) / KX) - m[1] - (Y0 - b) / KE); if (d < 0.3 && (!best || d < best[1])) best = [i, d]; }); if (best) Z.pune("M", best[0]); T.v = null; Z.pune("n", Math.max(1, Math.min(20, (a - X0) / KX))); pr = true; return true; } return false; }, muta: (a) => { T.v = null; Z.pune("n", Math.max(1, Math.min(20, (a - X0) / KX))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "n", T, dt, 9); const n = Z.v("n"), mi = Z.v("M"), M = MET5[mi], Ef = eV(n), Ec = Ef - M[1], are = Ec >= -0.004, n0 = M[1] / 0.41357; Z.val("M", LX(M[0])); Z.val("n", fx(n, 2)); x.clearRect(0, 0, W, H); cutieR(x, 0, 0, W, H, 12, "#0c1730", null);
    for (let q = 3.85; q < 7.7; q += 0.02) { x.fillStyle = `rgb(${col5(2997.92 / q).join(",")})`; x.fillRect(X(q), Y0 + 2, 0.02 * KX + 0.6, 8); } for (let e = 1; e <= 5; e++) { linie(x, X0, Y(e), X(20), Y(e), "rgba(255,255,255,.09)", 1); text(x, String(e), X0 - 8, Y(e) + 4, C.muted, "right", INX(11.5, 700)); } for (const q of [5, 10, 15, 20]) text(x, String(q), X(q), Y0 + 26, C.muted, "center", INX(11.5, 700)); sageata(x, X0, Y0, W - 8, Y0, "#fff", 2.5); sageata(x, X0, Y0, X0, 16, "#fff", 2.5); text(x, LX(["Ec max, eV", "Ec max, эВ", "Ec max, eV"]), X0 + 10, 26, "#fff", "left", INX(12.5, 800)); text(x, LX(["ν, ·10¹⁴ Hz", "ν, ·10¹⁴ Гц", "ν, ·10¹⁴ Hz"]), W - 10, Y0 - 10, "#fff", "right", INX(12.5, 800));
    x.save(); x.beginPath(); x.rect(X0, 14, W, Y0 - 12); x.clip(); MET5.forEach((m, i) => { const a = m[1] / 0.41357, on = i === mi; x.save(); x.globalAlpha = on ? 1 : 0.4; linie(x, X(a), Y0, X(20), Y(eV(20) - m[1]), m[2], on ? 4.5 : 2.5); x.restore(); }); x.restore(); linie(x, X(n0), Y0, X(n0), Y0 + 40, M[2], 2, true); etX(x, "ν₀ = " + fx(n0, 1), X(n0), Y0 + 54, M[2], "center", INX(13, 800)); etX(x, LX(M[0]), Math.min(X(16.3), W - 60), Math.max(34, Y(eV(16.3) - M[1]) - 16), M[2], "right", INX(15, 900));
    const py = Y(Math.max(0, Ec)); linie(x, X(n), py, X(n), Y0, "rgba(255,255,255,.5)", 1.6, true); if (are) linie(x, X0, py, X(n), py, "rgba(255,255,255,.5)", 1.6, true); disc(x, X(n), py, 12, "#fff"); disc(x, X(n), py, 8, are ? M[2] : "#64748b");
    /* bara energiei */ const BY = 344, k = (W - 60) / 8.4, bx = 30; text(x, LX(["energia fotonului hν", "энергия фотона hν", "photon energy hν"]), bx, BY - 10 + 46, "#fff", "left", INX(12, 800)); const c = col5(2997.92 / n).join(","); cutieR(x, bx, BY + 0, M[1] * k, 18, 5, "rgba(148,163,184,.25)", "#94a3b8"); x.fillStyle = "rgba(148,163,184,.9)"; x.fillRect(bx, BY, Math.min(Ef, M[1]) * k, 18); if (Ec > 0.01) cutieR(x, bx + M[1] * k, BY, Ec * k, 18, 4, "#5fe39a", null); disc(x, bx + Ef * k, BY + 9, 7, `rgb(${c})`); text(x, "Lₑ", bx + M[1] * k / 2, BY + 14, "#0b1730", "center", INX(13, 900)); if (Ec > 0.5) text(x, "Ec", bx + (M[1] + Ec / 2) * k, BY + 14, "#0b1730", "center", INX(13, 900));
    Z.r.f.textContent = fx(Ef, 2) + UE; Z.r.l.textContent = fx(M[1], 1) + UE; Z.r.k.textContent = Ec > 0.004 ? fx(Ec, 2) + UE : LX(are ? ["0 (abia iese)", "0 (едва вылетает)", "0 (just gets out)"] : ["electronul nu iese", "электрон не вылетает", "the electron stays in"]);
    Z.spune(!are ? ["<b>Bara gri nu este plină: energia fotonului nu ajunge pentru „taxa de ieșire” din metal.</b> Electronul rămâne înăuntru, oricât de multă lumină ar fi.", "<b>Серая полоса не заполнена: энергии фотона не хватает на «плату за выход» из металла.</b> Электрон остаётся внутри, сколько бы света ни было.", "<b>The grey bar is not full: the photon energy does not cover the “exit fee” of the metal.</b> The electron stays inside, however much light there is."]
      : Ec < 0.06 ? ["<b>Acesta este pragul roșu: hν₀ = Lₑ.</b> Electronul abia iese, fără energie cinetică. Fiecare metal are pragul lui, acolo unde dreapta atinge axa.", "<b>Это красная граница: hν₀ = Lₑ.</b> Электрон едва выходит, без кинетической энергии. У каждого металла своя граница — там, где прямая касается оси.", "<b>This is the threshold: hν₀ = Lₑ.</b> The electron just gets out, with no kinetic energy. Each metal has its own threshold, where the line meets the axis."]
      : ["<b>Ce rămâne după plata lucrului de extracție este energia cinetică: Ec = hν − Lₑ.</b> Toate dreptele sunt paralele, pentru că panta lor este aceeași constantă h. Așa a măsurat-o Millikan în 1916.", "<b>То, что остаётся после оплаты работы выхода, — кинетическая энергия: Ec = hν − Lₑ.</b> Все прямые параллельны: их наклон — одна и та же постоянная h. Так её измерил Милликен в 1916 году.", "<b>What is left after paying the work function is the kinetic energy: Ec = hν − Lₑ.</b> All the lines are parallel because their slope is the same constant h. That is how Millikan measured it in 1916."]);
  });
};

/* ---------- 5.2 Celula fotoelectrică aprinde felinarul ---------- */
S.felinarU = (el) => {
  const Z = schela(el, { t: ["Simulare: felinarul care se aprinde singur", "Симуляция: фонарь, который включается сам", "Simulation: the street lamp that turns itself on"],
    i: ["Trage Soarele pe cer. Celula fotoelectrică de pe stâlp măsoară lumina, iar releul aprinde sau stinge lampa.", "Тяни Солнце по небу. Фотоэлемент на столбе измеряет свет, а реле включает или выключает лампу.", "Drag the Sun across the sky. The photocell on the post measures the light, and the relay turns the lamp on or off."],
    alt: ["Un felinar cu celulă fotoelectrică într-un parc, ziua și noaptea", "Фонарь с фотоэлементом в парке, днём и ночью", "A street lamp with a photocell in a park, by day and by night"], H: 350,
    pasi: [["1. Ziua, ora 12", "1. День, 12 часов", "1. Daytime, 12 o'clock"], ["2. Amurgul, ora 18", "2. Сумерки, 18 часов", "2. Dusk, 6 p.m."], ["3. Noaptea, ora 22", "3. Ночь, 22 часа", "3. Night, 10 p.m."], ["4. Reglaj mai sensibil", "4. Более чуткая настройка", "4. A more sensitive setting"]],
    rd: [["i", ["Curentul celulei", "Ток фотоэлемента", "Current of the photocell"]], ["r", ["Releul", "Реле", "The relay"]], ["l", ["Lampa", "Лампа", "The lamp"]]],
    ctl: rng("h", LX(["Ora", "Час", "Time of day"]), 4, 24, 0.05, 12) + rng("s", LX(["Curentul de prag al releului, μA", "Порог реле, мкА", "Threshold current of the relay, μA"]), 1, 20, 0.5, 5) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let ap = 0; Z.pas((p) => { T.v = [12, 18, 22, 17.6][p]; Z.pune("s", p === 3 ? 12 : 5); }); for (const k of ["h", "s"]) Z.g(k).addEventListener("input", () => { T.v = null; }); const XS = (h) => 40 + (h - 6) / 12 * (W - 80), YS_ = (h) => 176 - 138 * Math.sin(Math.PI * (h - 6) / 12); let pr = null; const G = glisX(Z, 26, 330, W - 52, "h", (v) => LX(["ora ", "время ", "time "]) + Math.floor(v % 24) + ":" + String(Math.floor((v % 1) * 60)).padStart(2, "0"), "#ffd166");
  tragere(Z.P, { start: (a, b) => { const h = Z.v("h"); pr = G.prins(a, b) ? "g" : b < 240 ? "s" : null; return !!pr; }, muta: (a) => { T.v = null; pr === "g" ? G.trage(a) : Z.pune("h", Math.max(4.5, Math.min(20, 6 + (a - 40) / (W - 80) * 12))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "h", T, dt, 6); const h = Z.v("h"), el0 = Math.sin(Math.PI * (h - 6) / 12), B = h > 20.5 || h < 4.6 ? 0 : Math.max(0, Math.min(1, (el0 + 0.16) / 0.75)), lum = B * B * (3 - 2 * B), I = 40 * lum, pg = Z.v("s"), on = I < pg; Z.val("h", Math.floor(h % 24) + ":" + String(Math.floor((h % 1) * 60)).padStart(2, "0")); Z.val("s", fx(pg, 1)); ap += ((on ? 1 : 0) - ap) * Math.min(1, dt * 7);
    const HP = 296; x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, HP, 12); x.clip(); const g = x.createLinearGradient(0, 0, 0, 220); g.addColorStop(0, "#4f97da"); g.addColorStop(1, "#d6e8f6"); x.fillStyle = g; x.fillRect(0, 0, W, HP); const as = Math.max(0, 1 - Math.abs(el0) / 0.42) * (h > 20.5 ? 0 : 1); if (as > 0) { const q = x.createLinearGradient(0, 20, 0, 200); q.addColorStop(0, "rgba(120,70,140,0)"); q.addColorStop(0.55, `rgba(255,130,80,${0.45 * as})`); q.addColorStop(1, `rgba(255,190,90,${0.85 * as})`); x.fillStyle = q; x.fillRect(0, 0, W, HP); }
    if (el0 > -0.25 && h < 20.5) { const X = XS(h), Y = YS_(h), q = x.createRadialGradient(X, Y, 0, X, Y, 80); q.addColorStop(0, "rgba(255,255,240,1)"); q.addColorStop(0.2, `rgba(255,${Math.round(150 + 95 * lum)},${Math.round(70 + 130 * lum)},1)`); q.addColorStop(0.26, "rgba(255,220,140,.4)"); q.addColorStop(1, "rgba(255,220,140,0)"); disc(x, X, Y, 80, q); }
    const m = im4("fundal"), hf = mic ? 176 : 214; if (m) { const w = hf * m.naturalWidth / m.naturalHeight; for (let X = -60; X < W; X += w) x.drawImage(m, X, HP - hf + 8, w + 0.6, hf); } const nt = 1 - lum; x.fillStyle = `rgba(6,10,30,${0.84 * nt})`; x.fillRect(0, 0, W, HP); if (nt > 0.75) STELE.forEach(([a, b, r]) => disc(x, a * W, b * 110, r * 0.9, `rgba(255,255,255,${(nt - 0.75) * 3})`));
    const hs = 262, ws = hs * 0.4, XF = mic ? 120 : 200, YT = HP - hs - 2, lx = XF - ws / 2 + ws * 0.71, ly = YT + hs * 0.135; if (ap > 0.02) { x.save(); x.globalCompositeOperation = "lighter"; const q = x.createLinearGradient(0, ly, 0, HP); q.addColorStop(0, `rgba(255,214,140,${0.5 * ap * (0.25 + 0.75 * nt)})`); q.addColorStop(1, `rgba(255,190,100,${0.07 * ap * nt})`); x.fillStyle = q; x.beginPath(); x.moveTo(lx - 12, ly + 2); x.lineTo(lx + 12, ly + 2); x.lineTo(lx + 120, HP); x.lineTo(lx - 120, HP); x.fill(); const p = x.createRadialGradient(lx, HP - 8, 0, lx, HP - 8, 130); p.addColorStop(0, `rgba(255,196,110,${0.55 * ap * nt})`); p.addColorStop(1, "rgba(255,196,110,0)"); x.save(); x.translate(0, HP - 8); x.scale(1, 0.2); x.translate(0, -(HP - 8)); x.fillStyle = p; x.fillRect(lx - 140, HP - 150, 280, 300); x.restore(); foton4(x, lx, ly, 13 * ap + 3, "255,214,140"); x.restore(); }
    ob4(x, "felinar", XF, YT + hs / 2, ws, hs); if (nt > 0.4 && ap < 0.5) { /* contur slab noaptea */ } if (ap > 0.05) foton4(x, lx, ly + 1, 6 * ap, "255,236,190"); const cx = XF - ws / 2 + ws * 0.34, cy = YT + hs * 0.318; x.strokeStyle = "#ffd166"; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, 12, 0, PI2); x.stroke();
    const bw = mic ? 172 : 226, bx = W - bw - 12, by = 14; linie(x, cx + 12, cy, bx, by + 60, "rgba(255,209,102,.8)", 1.6, true); cutieR(x, bx, by, bw, 118, 10, "rgba(9,17,36,.86)", "#ffd166"); text(x, LX(["celula fotoelectrică", "фотоэлемент", "the photocell"]), bx + bw / 2, by + 20, "#ffd166", "center", INX(12.5, 800)); const bl = bw - 24, k = bl / 40; cutieR(x, bx + 12, by + 34, bl, 14, 6, "rgba(255,255,255,.12)", null); if (I > 0.4) cutieR(x, bx + 12, by + 34, I * k, 14, 6, "#5fe39a", null); linie(x, bx + 12 + pg * k, by + 29, bx + 12 + pg * k, by + 53, "#ff6b6b", 3); text(x, "I = " + fx(I, 1) + UMU, bx + bw - 12, by + 70, "#fff", "right", INX(13, 800)); text(x, LX(["prag", "порог", "threshold"]), bx + 12 + pg * k + 6, by + 66, "#ff9b8f", "left", INX(10.5, 700)); const ry = by + 98; linie(x, bx + 14, ry, bx + 46, ry, "#cbd5e1", 3); linie(x, bx + 46, ry, bx + 76, ry - (on ? 0 : 15), "#ffd166", 4); disc(x, bx + 46, ry, 4, "#fff"); disc(x, bx + 78, ry, 4, "#fff"); linie(x, bx + 78, ry, bx + 104, ry, "#cbd5e1", 3); disc(x, bx + 116, ry, 11, on ? "#ffd98a" : "#334155"); text(x, LX(on ? ["închis", mic ? "замкн." : "замкнуто", "closed"] : ["deschis", "разомкн.", "open"]), bx + 132, ry + 4, "#fff", "left", INX(mic ? 9.5 : 12, 700)); x.restore(); G.des();
    Z.r.i.textContent = fx(I, 1) + UMU; Z.r.r.textContent = LX(on ? ["închide circuitul lămpii", "замыкает цепь лампы", "closes the lamp circuit"] : ["ține circuitul deschis", "держит цепь разомкнутой", "keeps the circuit open"]); Z.r.l.textContent = LX(on ? ["aprinsă", "горит", "on"] : ["stinsă", "не горит", "off"]);
    Z.spune(!on ? ["<b>Lumina scoate mulți electroni din catodul celulei, curentul trece peste prag, iar releul ține lampa stinsă.</b> Trage Soarele spre asfințit și urmărește bara verde.", "<b>Свет вырывает много электронов из катода, ток превышает порог, и реле держит лампу выключенной.</b> Тяни Солнце к закату и следи за зелёной полосой.", "<b>The light knocks many electrons out of the cathode, the current is above the threshold and the relay keeps the lamp off.</b> Drag the Sun towards sunset and watch the green bar."]
      : pg > 9 ? ["<b>Cu un prag mai mare lampa se aprinde mai devreme, încă pe lumină.</b> Reglajul se face după nevoie: la o trecere de pietoni siguranța contează mai mult decât economia.", "<b>При более высоком пороге лампа включается раньше, ещё засветло.</b> Настройка зависит от нужд: на переходе безопасность важнее экономии.", "<b>With a higher threshold the lamp turns on earlier, while it is still light.</b> The setting depends on the need: at a pedestrian crossing safety matters more than saving."]
      : ["<b>S-a întunecat: cad puțini fotoni, curentul scade sub prag și releul închide circuitul lămpii.</b> Nimeni nu apasă pe niciun buton. La fel funcționează porțile automate și contoarele de pe benzi rulante.", "<b>Стемнело: фотонов мало, ток упал ниже порога, и реле замкнуло цепь лампы.</b> Никто не нажимает кнопок. Так же работают автоматические ворота и счётчики на конвейере.", "<b>It is dark: few photons fall, the current drops below the threshold and the relay closes the lamp circuit.</b> Nobody presses a button. Automatic gates and counters on conveyor belts work in the same way."]);
  });
};

/* ---------- 5.3 Balanța lui Lebedev ---------- */
S.lebedevU = (el) => {
  const Z = schela(el, { t: ["Simulare: lumina împinge", "Симуляция: свет давит", "Simulation: light pushes"],
    i: ["Trage butonul de sub balon ca să faci lumina mai puternică. Cu glisorul R schimbi cât de lucioase sunt discurile din dreapta.", "Тяни кнопку под колбой, чтобы усилить свет. Ползунком R меняй, насколько блестят диски справа.", "Drag the knob under the bulb to make the light stronger. With the slider R change how shiny the discs on the right are."],
    alt: ["O balanță de torsiune cu discuri negre și lucioase într-un balon de sticlă", "Крутильные весы с чёрными и блестящими дисками в стеклянной колбе", "A torsion balance with black and shiny discs in a glass bulb"], H: 390, panou: 270,
    pasi: [["1. Întuneric", "1. Темнота", "1. Darkness"], ["2. Lumină slabă", "2. Слабый свет", "2. Weak light"], ["3. Lumină puternică", "3. Сильный свет", "3. Strong light"], ["4. Toate negre", "4. Все чёрные", "4. All black"]],
    rd: [["n", ["Presiunea pe discul negru", "Давление на чёрный диск", "Pressure on the black disc"]], ["o", ["Presiunea pe discul din dreapta", "Давление на правый диск", "Pressure on the right disc"]], ["u", ["Unghiul de răsucire", "Угол закручивания", "Angle of twist"]]],
    ctl: rng("I", LX(["Intensitatea luminii, W/m²", "Интенсивность света, Вт/м²", "Intensity of the light, W/m²"]), 0, 5000, 10, 0) + rng("R", LX(["Coeficientul de reflexie R (dreapta)", "Коэффициент отражения R (справа)", "Reflection coefficient R (right)"]), 0, 1, 0.01, 1) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let th = 0, om = 0, tt = 0; Z.pas((p) => { T.v = [0, 1500, 5000, 5000][p]; Z.pune("R", p === 3 ? 0 : 1); }); for (const k of ["I", "R"]) Z.g(k).addEventListener("input", () => { T.v = null; });
  const G = glisX(Z, 26, 362, 336, "I", (v) => LX(["lumina: ", "свет: ", "light: "]) + v + LX([" W/m²", " Вт/м²", " W/m²"]), "#ffd166"); tragere(Z.P, { start: (a, b) => G.prins(a, b), muta: (a) => { T.v = null; G.trage(a); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "I", T, dt, 3500); dt = Math.min(dt, 0.04); tt += dt; const I = Z.v("I"), R = Z.v("R"), w = I / 3e8 * 1e6, eq = 50 * (I / 5000) * R; Z.val("I", String(I)); Z.val("R", fx(R, 2)); for (let k = 0; k < 4; k++) { om += ((eq - th) * 9 - om * 4.2) * dt / 4; th += om * dt / 4; } const s = Math.min(1, I / 5000);
    x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 324); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#1b2740"); cutieR(x, 4, 4, 380, 324, 14, g0, C.line); const m = im4("lebedev"), i = Math.max(0, Math.min(18, Math.round((th + 54) / 6))); if (m) x.drawImage(m, (i % 7) * 300 + 1, Math.floor(i / 7) * 336 + 1, 298, 334, 50, 6, 286, 320);
    /* lumina care cade pe discuri */ const u = 320 / 5.3, cs = Math.cos(th * Math.PI / 180), cx = 193, zc = 166; if (s > 0) { x.save(); x.beginPath(); x.roundRect(4, 4, 380, 324, 14); x.clip(); x.globalCompositeOperation = "lighter"; for (const d of [-1, 1]) for (const z of [0.25, -0.45]) { const X = cx + d * 1.02 * cs * u, Y = zc - (z - 0.35) * u, q = x.createRadialGradient(X, Y, 0, X, Y, 32); const r = d < 0 ? 0.16 : 0.25 + 0.6 * R; q.addColorStop(0, `rgba(255,232,170,${s * r})`); q.addColorStop(1, "rgba(255,232,170,0)"); x.fillStyle = q; x.beginPath(); x.ellipse(X, Y, 32 * Math.max(0.4, cs), 32, 0, 0, PI2); x.fill(); } const q = x.createLinearGradient(0, 324, 0, 60); q.addColorStop(0, `rgba(255,226,150,${0.24 * s})`); q.addColorStop(1, "rgba(255,226,150,0)"); x.fillStyle = q; x.beginPath(); x.moveTo(60, 330); x.lineTo(328, 330); x.lineTo(270, 110); x.lineTo(116, 110); x.fill(); x.restore(); }
    etX(x, LX(["negru", "чёрный", "black"]), 92, 262, "#cbd5e1", "center", INX(12.5, 800)); etX(x, LX(R > 0.5 ? ["lucios", "блестящий", "shiny"] : R > 0.05 ? ["cenușiu", "серый", "grey"] : ["negru", "чёрный", "black"]), 296, 262, "#fff", "center", INX(12.5, 800)); etX(x, "θ = " + (Math.round(th) || 0) + "°", 20, 32, "#8dffb0", "left", INX(16, 900)); G.des();
    Z.panou(["Ce face fiecare foton", "Что делает каждый фотон", "What each photon does"], (x, w1, h) => { const L = w1 - 46, rand = (y, neg, r, t, c) => { text(x, LX(t), 14, y - 38, c, "left", INX(12, 800)); const gx = x.createLinearGradient(L, 0, L + 16, 0); if (neg) { gx.addColorStop(0, "#1c1f26"); gx.addColorStop(1, "#050608"); } else { const v = Math.round(40 + 200 * r); gx.addColorStop(0, `rgb(${v},${v + 6},${Math.min(255, v + 12)})`); gx.addColorStop(1, "#64748b"); } cutieR(x, L, y - 30, 14, 60, 3, gx, "#94a3b8"); if (s > 0) for (let k = 0; k < 4; k++) { const q = (tt * 0.55 + k * 0.25 + (neg ? 0 : 0.1)) % 1, yy = y - 18 + k * 12, d = L - 20; if (q < 0.5) foton4(x, 16 + d * q * 2, yy, 3.2, "255,226,150"); else if (!neg && ((k * 0.25 + 0.12) < r)) foton4(x, 16 + d * (1 - (q - 0.5) * 2), yy, 3.2, "255,226,150"); else if (q < 0.6) { x.save(); x.globalAlpha = 1 - (q - 0.5) * 10; disc(x, L - 2, yy, 6, "#ff9a4d"); x.restore(); } } const F = (1 + (neg ? 0 : r)) * s * 13; if (F > 1) sageata(x, L + 15, y, L + 17 + F, y, "#5fe39a", 5); };
      rand(92, true, 0, ["negru: fotonul este absorbit", "чёрный: фотон поглощён", "black: the photon is absorbed"], "#cbd5e1"); text(x, "Δp = p", 14, 142, "#8dffb0", "left", ITX); rand(208, false, R, R > 0.95 ? ["oglindă: fotonul se întoarce", "зеркало: фотон отскакивает", "mirror: the photon bounces back"] : R < 0.05 ? ["negru: fotonul este absorbit", "чёрный: фотон поглощён", "black: the photon is absorbed"] : ["o parte dintre fotoni se întorc", "часть фотонов отскакивает", "some photons bounce back"], "#fff"); text(x, "Δp = " + (R > 0.95 ? "2p" : R < 0.05 ? "p" : "(1 + R)p"), 14, 258, "#8dffb0", "left", ITX); });
    const MP = LX([" μPa", " мкПа", " μPa"]); Z.r.n.textContent = fx(w, 1) + MP; Z.r.o.textContent = fx(w * (1 + R), 1) + MP; Z.r.u.textContent = (Math.round(th) || 0) + "°";
    Z.spune(I < 20 ? ["<b>Fără lumină balanța stă nemișcată.</b> Balonul este vidat, ca moleculele de aer încălzite să nu împingă și ele discurile.", "<b>Без света весы неподвижны.</b> Из колбы откачан воздух, чтобы нагретые молекулы не толкали диски.", "<b>Without light the balance is at rest.</b> The air has been pumped out of the bulb so that heated molecules do not push the discs too."]
      : R < 0.05 ? ["<b>Când toate discurile sunt la fel, presiunile sunt egale și balanța nu se răsucește.</b> Lumina le împinge pe toate, dar forțele din stânga și din dreapta se compensează.", "<b>Когда все диски одинаковы, давления равны и весы не поворачиваются.</b> Свет толкает все диски, но силы слева и справа уравновешены.", "<b>When all the discs are alike, the pressures are equal and the balance does not turn.</b> The light pushes them all, but the forces on the left and right cancel out."]
      : ["<b>Discul lucios este împins mai tare: fotonul se întoarce, deci impulsul lui se schimbă de două ori mai mult.</b> Firul se răsucește până când elasticitatea lui echilibrează lumina. Presiunea este de miliarde de ori mai mică decât cea a aerului.", "<b>Блестящий диск толкает сильнее: фотон отскакивает, и его импульс меняется вдвое больше.</b> Нить закручивается, пока её упругость не уравновесит свет. Давление в миллиарды раз меньше атмосферного.", "<b>The shiny disc is pushed harder: the photon comes back, so its momentum changes twice as much.</b> The thread twists until its elasticity balances the light. The pressure is billions of times smaller than that of the air."]);
  });
};

/* ---------- 5.3 Vela solară ---------- */
S.velaU = (el) => {
  const Z = schela(el, { t: ["Simulare: vela solară", "Симуляция: солнечный парус", "Simulation: the solar sail"],
    i: ["Trage vela mai aproape sau mai departe de Soare. Cu butonul de jos îi schimbi dimensiunea.", "Тяни парус ближе к Солнцу или дальше от него. Нижней кнопкой меняй его размер.", "Drag the sail closer to the Sun or farther away. With the lower knob change its size."],
    alt: ["O velă solară pătrată, Soarele în stânga și planeta Pământ", "Квадратный солнечный парус, слева Солнце, вдали Земля", "A square solar sail, the Sun on the left and the Earth"], H: 370,
    pasi: [["1. Lângă Pământ", "1. У Земли", "1. Near the Earth"], ["2. Lângă Mercur", "2. У Меркурия", "2. Near Mercury"], ["3. Velă uriașă", "3. Огромный парус", "3. A huge sail"], ["4. Spre Marte", "4. К Марсу", "4. Towards Mars"]],
    rd: [["p", ["Presiunea luminii", "Давление света", "Light pressure"]], ["f", ["Forța asupra velei", "Сила на парус", "Force on the sail"]], ["v", ["Viteza câștigată într-o zi", "Прирост скорости за сутки", "Speed gained in a day"]]],
    ctl: rng("r", LX(["Distanța până la Soare, u.a.", "Расстояние до Солнца, а. е.", "Distance to the Sun, AU"]), 0.35, 1.6, 0.01, 1) + rng("a", LX(["Latura velei, m", "Сторона паруса, м", "Side of the sail, m"]), 10, 100, 1, 32) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const A = { v: null }, B = { v: null }; let tt = 0, pr = null; Z.pas((p) => { A.v = [1, 0.39, 1, 1.52][p]; B.v = [32, 32, 100, 32][p]; }); for (const k of ["r", "a"]) Z.g(k).addEventListener("input", () => { A.v = B.v = null; });
  const XR = (r) => (mic ? 92 : 150) + (r - 0.35) / 1.25 * (W - (mic ? 160 : 260)), G = glisX(Z, 26, 348, W - 52, "a", (v) => LX(["latura velei: ", "сторона паруса: ", "side of the sail: "]) + v + UX.m, "#5fe39a"); tragere(Z.P, { start: (a, b) => { pr = G.prins(a, b) ? "a" : b < 310 && Math.abs(a - XR(Z.v("r"))) < 80 ? "r" : null; return !!pr; }, muta: (a) => { A.v = B.v = null; pr === "a" ? G.trage(a) : Z.pune("r", Math.max(0.35, Math.min(1.6, 0.35 + (a - XR(0.35)) / (XR(1.6) - XR(0.35)) * 1.25))); }, lasa: () => {} });
  const fot = Array.from({ length: 46 }, (_, i) => [Math.random(), Math.random(), Math.random()]);
  return bucla(Z.P.c, (dt) => {
    spre(Z, "r", A, dt, 0.7); spre(Z, "a", B, dt, 50); tt += dt; const r = Z.v("r"), a = Z.v("a"), I = 1361 / r / r, p = 1.9 * I / 3e8, F = p * a * a, m = 20 + 0.01 * a * a, dv = F / m * 86400, X = XR(r), Y = 156, HP = 312; Z.val("r", fx(r, 2)); Z.val("a", String(a)); x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, HP, 12); x.clip(); x.fillStyle = "#04060d"; x.fillRect(0, 0, W, HP); STELE.forEach(([s, b, q]) => disc(x, s * W, b * HP, q, "rgba(255,255,255,.7)"));
    /* Soarele */ const q = x.createRadialGradient(-26, Y, 20, -26, Y, 190); q.addColorStop(0, "rgba(255,244,214,.95)"); q.addColorStop(0.3, "rgba(255,190,90,.35)"); q.addColorStop(1, "rgba(255,170,70,0)"); x.fillStyle = q; x.fillRect(0, 0, 220, HP); const l = luceste("soare5", 5800, 1); if (l) { x.save(); x.globalCompositeOperation = "lighter"; x.drawImage(l, -118, Y - 92, 184, 184); x.restore(); }
    for (const [t, d, c, s] of [[["Mercur", "Меркурий", "Mercury"], 0.39, "#a8a29e", 4], [["Venus", "Венера", "Venus"], 0.72, "#f1d9a0", 7], [["Pământ", "Земля", "Earth"], 1, "#5aa8ff", 7.5], [["Marte", "Марс", "Mars"], 1.52, "#e0744a", 5]]) { const X1 = XR(d); linie(x, X1, HP - 44, X1, HP - 36, "rgba(255,255,255,.5)", 1.5); sfera(x, X1, HP - 52, s, "#fff", c); text(x, LX(t), X1, HP - 20, C.muted, "center", INX(mic ? 9.5 : 11.5, 700)); } linie(x, XR(0.35), HP - 40, XR(1.6), HP - 40, "rgba(255,255,255,.35)", 1.5);
    /* fotonii */ const n = Math.min(46, Math.round(12 / r / r + 4)), dl = (mic ? 0.62 : 0.9) * (52 + a * 1.15), xs = X - dl * 0.28; for (let k = 0; k < n; k++) { const f = fot[k], y = Y + (f[1] - 0.5) * dl * 0.86, d0 = xs - 60, u = (tt * (0.5 + 0.1 * f[2]) + f[0]) % 2; if (u < 1) foton4(x, 60 + d0 * u, y, 2.4, "255,226,150"); else foton4(x, xs - d0 * (u - 1), y - (u - 1) * 26, 2, "255,200,120"); }
    ob4(x, "vela5", X, Y, dl); const fl = Math.min(W - X - 60, 18 + Math.min(120, F * 1500)); sageata(x, X + dl * 0.2, Y, X + dl * 0.2 + fl, Y, "#5fe39a", 5.5); etX(x, "F", X + dl * 0.2 + fl + 12, Y + 6, "#8dffb0", "left", ITX); etX(x, "r = " + fx(r, 2) + LX([" u.a.", " а. е.", " AU"]), Math.max(60, Math.min(W - 60, X)), 24, "#fff", "center", INX(13, 800)); x.restore(); G.des();
    Z.r.p.textContent = fx(p * 1e6, 1) + LX([" μPa", " мкПа", " μPa"]); Z.r.f.textContent = F < 0.1 ? fx(F * 1000, 1) + LX([" mN", " мН", " mN"]) : fx(F, 2) + UX.N; Z.r.v.textContent = fx(dv, dv < 10 ? 1 : 0) + LX([" m/s", " м/с", " m/s"]);
    Z.spune(r < 0.6 ? ["<b>De 2,5 ori mai aproape de Soare lumina este de peste 6 ori mai puternică.</b> Intensitatea scade cu pătratul distanței, la fel și presiunea luminii.", "<b>В 2,5 раза ближе к Солнцу свет более чем в 6 раз сильнее.</b> Интенсивность убывает с квадратом расстояния, как и давление света.", "<b>2.5 times closer to the Sun the light is more than 6 times stronger.</b> The intensity falls with the square of the distance, and so does the light pressure."]
      : a > 80 ? ["<b>O velă cât un teren de fotbal și jumătate primește o forță cât greutatea a două lingurițe cu apă.</b> Totuși, în spațiu nimic n-o frânează, iar viteza se adună zi după zi, fără combustibil.", "<b>На парус размером с полтора футбольных поля действует сила, равная весу двух чайных ложек воды.</b> Но в космосе его ничто не тормозит, и скорость растёт день за днём без топлива.", "<b>A sail the size of one and a half football pitches gets a force equal to the weight of two teaspoonfuls of water.</b> Yet nothing slows it down in space, and the speed adds up day after day without fuel."]
      : ["<b>Fotonii se reflectă pe folia lucioasă și o împing dinspre Soare.</b> Forța este foarte mică, de aceea vela trebuie să fie mare și foarte ușoară. În calcul am luat R = 0,9 și masa de 20 kg plus 10 g pe fiecare metru pătrat.", "<b>Фотоны отражаются от блестящей плёнки и толкают её от Солнца.</b> Сила очень мала, поэтому парус должен быть большим и лёгким. В расчёте R = 0,9, масса 20 кг плюс 10 г на каждый квадратный метр.", "<b>The photons are reflected by the shiny film and push it away from the Sun.</b> The force is very small, so the sail must be large and very light. In the calculation R = 0.9 and the mass is 20 kg plus 10 g per square metre."]);
  });
};

/* ---------- 5.4 Difracția electronilor ---------- */
const LB5 = (U) => 1226.4 / Math.sqrt(U * (1 + 0.9785e-6 * U));   // lungimea de undă de Broglie, pm
S.difractieE = (el) => {
  const Z = schela(el, { t: ["Simulare: electronii fac inele", "Симуляция: электроны рисуют кольца", "Simulation: electrons make rings"],
    i: ["Trage butonul tensiunii. Inelele de pe ecran se strâng când electronii sunt mai rapizi.", "Тяни кнопку напряжения. Кольца на экране сжимаются, когда электроны быстрее.", "Drag the voltage knob. The rings on the screen shrink when the electrons are faster."],
    alt: ["Tub cu fascicul de electroni, foiță de grafit și ecran fluorescent cu inele", "Трубка с пучком электронов, графитовой фольгой и флуоресцентным экраном с кольцами", "A tube with an electron beam, a graphite foil and a fluorescent screen with rings"], H: 300, panou: 250,
    pasi: [["1. U = 2 kV", "1. U = 2 кВ", "1. U = 2 kV"], ["2. U = 5 kV", "2. U = 5 кВ", "2. U = 5 kV"], ["3. U = 10 kV", "3. U = 10 кВ", "3. U = 10 kV"], ["4. Dacă ar fi doar bile", "4. Если бы были просто шарики", "4. If they were just balls"]],
    rd: [["v", ["Viteza electronilor", "Скорость электронов", "Speed of the electrons"]], ["l", ["Lungimea de undă λB", "Длина волны λB", "Wavelength λB"]], ["r", ["Raza primului inel", "Радиус первого кольца", "Radius of the first ring"]]],
    ctl: rng("U", LX(["Tensiunea acceleratoare U, kV", "Ускоряющее напряжение U, кВ", "Accelerating voltage U, kV"]), 1.5, 10, 0.05, 2) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let bile = false, tt = 0; Z.pas((p) => { T.v = [2, 5, 10, 2][p]; bile = p === 3; }); Z.g("U").addEventListener("input", () => { T.v = null; bile = false; }); const G = glisX(Z, 26, 272, 336, "U", (v) => "U = " + fx(v, 2) + LX([" kV", " кВ", " kV"]), "#5fe39a"); tragere(Z.P, { start: (a, b) => G.prins(a, b), muta: (a) => { T.v = null; bile = false; G.trage(a); }, lasa: () => {} });
  const LT = 135, s = 372 / 9.6, Xf = 8 + (-1.05 + 5.4) * s, Xe = 8 + (3.26 + 5.4) * s, Yx = 28 + (2.24 - 0.25) * s, KR = 1.12 * s / 52;   // px pe mm: ecranul are raza de 52 mm
  return bucla(Z.P.c, (dt) => {
    spre(Z, "U", T, dt, 5); tt += dt; const U = Z.v("U"), l = LB5(U * 1000), r1 = LT * l / 213, r2 = LT * l / 123; Z.val("U", fx(U, 2)); x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 236); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#18243d"); cutieR(x, 4, 4, 380, 236, 14, g0, C.line);
    const m = im4("tube5"); if (m) x.drawImage(m, 8, 28, 372, 372 * m.naturalHeight / m.naturalWidth); x.save(); x.globalCompositeOperation = "lighter"; for (const [w, a] of [[7, 0.12], [3, 0.35], [1.2, 0.8]]) linie(x, 8 + 1.9 * s, Yx, Xf, Yx, `rgba(110,190,255,${a})`, w); const con = (r, a) => { for (const d of [-1, 1]) linie(x, Xf, Yx, Xe, Yx + d * r * KR, `rgba(110,255,170,${a})`, 1.6); }; if (bile) { x.fillStyle = "rgba(110,255,170,.2)"; x.beginPath(); x.moveTo(Xf, Yx); x.lineTo(Xe, Yx - 16); x.lineTo(Xe, Yx + 16); x.fill(); } else { linie(x, Xf, Yx, Xe, Yx, "rgba(110,255,170,.6)", 2); con(r1, 0.6); con(r2, 0.35); } for (let k = 0; k < 7; k++) { const q = (tt * (0.6 + U / 14) + k / 7) % 1; foton4(x, 8 + 1.9 * s + (Xf - 8 - 1.9 * s) * q, Yx, 2.2, "130,200,255"); const d = bile ? (((k * 37) % 13) - 6) / 6 * 13 : [0, r1, -r1, r2, -r2, r1, -r1][k] * KR; foton4(x, Xf + (Xe - Xf) * q, Yx + d * q, 2, "140,255,180"); } x.restore();
    etX(x, LX(["tunul electronic", "электронная пушка", "the electron gun"]), 76, 52, "#cfdcf5", "center", INX(11.5, 700)); etX(x, LX(["foiță de grafit", "графитовая фольга", "graphite foil"]), Xf, 86, "#ffd98a", "center", INX(11.5, 700)); linie(x, Xf, 90, Xf, Yx - 14, "rgba(255,217,138,.7)", 1.5, true); etX(x, LX(["ecran", "экран", "screen"]), Xe - 6, 228, "#8dffb0", "center", INX(11.5, 700)); G.des();
    Z.panou(["Ecranul, văzut din față", "Экран, вид спереди", "The screen, seen from the front"], (x, w, h) => { const R = Math.min(w / 2 - 16, (h - 44) / 2 - 2), cx = w / 2, cy = 36 + R + 2, k = R / 52; const b = x.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R); b.addColorStop(0, "#1a2b26"); b.addColorStop(1, "#0a1412"); disc(x, cx, cy, R, b); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.clip(); x.globalCompositeOperation = "lighter"; if (bile) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, 34); g.addColorStop(0, "rgba(190,255,205,1)"); g.addColorStop(0.4, "rgba(90,240,140,.7)"); g.addColorStop(1, "rgba(60,220,120,0)"); disc(x, cx, cy, 34, g); } else { for (const [r, a, gr] of [[r1, 0.95, 5], [r2, 0.6, 6]]) { const q = r * k, g = x.createRadialGradient(cx, cy, Math.max(0, q - gr), cx, cy, q + gr); g.addColorStop(0, "rgba(70,235,130,0)"); g.addColorStop(0.5, `rgba(110,255,160,${a})`); g.addColorStop(1, "rgba(70,235,130,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, q + gr, 0, PI2); x.arc(cx, cy, Math.max(0, q - gr), 0, PI2, true); x.fill("evenodd"); } const g = x.createRadialGradient(cx, cy, 0, cx, cy, 13); g.addColorStop(0, "#fff"); g.addColorStop(0.35, "rgba(150,255,185,.95)"); g.addColorStop(1, "rgba(60,220,120,0)"); disc(x, cx, cy, 13, g); } x.restore(); x.strokeStyle = "#8a93a6"; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.stroke(); if (!bile) { linie(x, cx, cy, cx + r1 * k, cy, "#ffcf70", 2); etX(x, "r₁", cx + r1 * k + 5, cy + 16, "#ffcf70", "left", ITX); } });
    const v = 299792458 * Math.sqrt(1 - 1 / (1 + U * 1000 / 510999) ** 2); Z.r.v.textContent = stiint(v, 1) + LX([" m/s", " м/с", " m/s"]); Z.r.l.textContent = fx(l, 1) + LX([" pm", " пм", " pm"]); Z.r.r.textContent = bile ? LX(["nu există inele", "колец нет", "no rings"]) : fx(r1, 1) + LX([" mm", " мм", " mm"]);
    Z.spune(bile ? ["<b>Dacă electronii ar fi doar bile minuscule, foița i-ar împrăștia la întâmplare și am vedea o singură pată.</b> Experimentul arată inele. Apasă pe oricare alt pas ca să vezi ce se întâmplă de fapt.", "<b>Если бы электроны были просто крошечными шариками, фольга рассеяла бы их как попало, и мы увидели бы одно пятно.</b> Опыт показывает кольца. Нажми любой другой шаг, чтобы увидеть, как на самом деле.", "<b>If electrons were just tiny balls, the foil would scatter them at random and we would see a single spot.</b> The experiment shows rings. Press any other step to see what really happens."]
      : U > 7 ? ["<b>Electronii mai rapizi au impuls mai mare, deci lungime de undă mai mică: λ = h/p.</b> Inelele se strâng, exact cum se strâng franjele luminii când trecem de la roșu la violet.", "<b>У более быстрых электронов больше импульс, а значит, меньше длина волны: λ = h/p.</b> Кольца сжимаются, как сближаются полосы света при переходе от красного к фиолетовому.", "<b>Faster electrons have a larger momentum, so a smaller wavelength: λ = h/p.</b> The rings shrink, just as light fringes move closer when we go from red to violet."]
      : ["<b>Atomii grafitului sunt așezați la distanțe de 0,123 și 0,213 nm și formează o rețea de difracție naturală.</b> Fiecare distanță dă un inel. Inelele dovedesc că electronii se comportă ca o undă.", "<b>Атомы графита расположены на расстояниях 0,123 и 0,213 нм и образуют природную дифракционную решётку.</b> Каждое расстояние даёт кольцо. Кольца доказывают, что электроны ведут себя как волна.", "<b>The atoms of graphite are 0.123 and 0.213 nm apart and form a natural diffraction grating.</b> Each distance gives a ring. The rings prove that electrons behave like a wave."]);
  });
};

/* ---------- 5.4 Electron cu electron prin două fante ---------- */
S.fanteE = (el) => {
  const Z = schela(el, { t: ["Simulare: electron cu electron prin două fante", "Симуляция: электрон за электроном через две щели", "Simulation: electron by electron through two slits"],
    i: ["Atinge o fantă ca s-o închizi sau s-o deschizi. Așteaptă să se adune punctele: ele apar unul câte unul.", "Коснись щели, чтобы закрыть или открыть её. Подожди, пока соберутся точки: они появляются по одной.", "Tap a slit to close or open it. Wait for the dots to build up: they appear one by one."],
    alt: ["Un tun electronic, o placă cu două fante și un ecran pe care apar puncte", "Электронная пушка, пластина с двумя щелями и экран, на котором появляются точки", "An electron gun, a plate with two slits and a screen on which dots appear"], H: 380,
    pasi: [["1. Unul câte unul", "1. По одному", "1. One by one"], ["2. Mii de electroni", "2. Тысячи электронов", "2. Thousands of electrons"], ["3. O singură fantă", "3. Одна щель", "3. A single slit"], ["4. Punem un detector", "4. Ставим детектор", "4. Add a detector"]],
    rd: [["n", ["Electroni ajunși pe ecran", "Электронов на экране", "Electrons on the screen"]], ["i", ["Distanța dintre franje", "Расстояние между полосами", "Fringe spacing"]]],
    ctl: rng("r", LX(["Electroni pe secundă (scară logaritmică)", "Электронов в секунду (логарифм. шкала)", "Electrons per second (logarithmic scale)"]), 0.3, 3.3, 0.01, 0.6) + rng("d", LX(["Distanța dintre fante d, nm", "Расстояние между щелями d, нм", "Distance between the slits d, nm"]), 100, 400, 5, 200) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const YC = 158, PX = mic ? 158 : 262, SX = mic ? 214 : 380, SW = mic ? 104 : 168, SH = 272, DW = W - SX - SW - 8, cuv = document.createElement("canvas"); cuv.width = SW * 2; cuv.height = SH * 2; const y = cuv.getContext("2d"), hist = new Array(68).fill(0); let sus = true, jos = true, det = false, n = 0, rest = 0, zb = [], cum = [], ch = "";
  const sters = () => { y.clearRect(0, 0, cuv.width, cuv.height); hist.fill(0); n = 0; zb = []; rest = 0; }; Z.pas((p) => { sus = true; jos = p !== 2; det = p === 3; Z.pune("r", [0.6, 3.2, 3.2, 3.2][p]); sters(); }); Z.g("d").addEventListener("input", sters);
  const dp = () => 14 + Z.v("d") * 0.1, G = glisX(Z, 26, 356, W - 52, "r", (v) => Math.round(10 ** v) + LX([" electroni pe secundă", " электронов в секунду", " electrons per second"]), "#8dffb0"); let pg = false; tragere(Z.P, { start: (a, b) => { pg = G.prins(a, b); if (pg) return true; if (Math.abs(a - PX) < 34 && Math.abs(b - YC) < 60) { b < YC ? (sus = !sus) : (jos = !jos); sters(); return true; } return false; }, muta: (a) => { if (pg) G.trage(a); }, lasa: () => {} });
  /* λ = 50 pm, ecranul la 1 m: i = λL/d; 1 mm = 90 px */ const pas_ = () => 50 / Z.v("d"), dens = (Y) => { const mm = Y / 90, i = pas_(), sinc = (q) => (Math.abs(q) < 1e-6 ? 1 : Math.sin(q) / q) ** 2, s = Z.v("d") * 0.1, a = sus ? sinc(Math.PI * (mm) / 1.0) : 0, b = jos ? sinc(Math.PI * (mm) / 1.0) : 0; return sus && jos && !det ? 2 * a * (1 + Math.cos(2 * Math.PI * mm / i)) / 2 : (a + b) / 2; };
  const tab = () => { const k = sus + "" + jos + det + Z.v("d"); if (k === ch) return; ch = k; cum = []; let s = 0; for (let i = 0; i < 272; i++) { s += dens(i - 136 + 0.5); cum.push(s); } }, tras = () => { const q = Math.random() * cum[271]; let a = 0, b = 271; while (a < b) { const m = (a + b) >> 1; cum[m] < q ? (a = m + 1) : (b = m); } return a + Math.random(); };
  const punct = (Y) => { n++; hist[Math.min(67, Math.floor(Y / 4))]++; const X = 8 + Math.random() * (SW * 2 - 16), YY = Y * 2; y.fillStyle = "rgba(90,240,140,.35)"; y.beginPath(); y.arc(X, YY, 3.6, 0, PI2); y.fill(); y.fillStyle = "rgba(225,255,232,.95)"; y.beginPath(); y.arc(X, YY, 1.5, 0, PI2); y.fill(); };
  return bucla(Z.P.c, (dt) => {
    dt = Math.min(dt, 0.05); tab(); const r = 10 ** Z.v("r"), d = dp(), des = sus || jos; Z.val("r", String(Math.round(r))); Z.val("d", String(Z.v("d"))); if (des && n < 40000) { rest += r * dt; while (rest >= 1) { rest--; const Y = tras(); if (r < 60) zb.push([0, Y, sus && (!jos || Math.random() < 0.5) ? -1 : 1]); else punct(Y); } }
    x.clearRect(0, 0, W, H); const g0 = x.createLinearGradient(0, 0, 0, 316); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#141f38"); cutieR(x, 0, 0, W, 316, 12, g0, null); const x0 = mic ? 74 : 128;
    /* unda */ if (des) { x.save(); x.globalCompositeOperation = "lighter"; const ph = (performance.now() / 1000 * 26) % 13; for (let q = ph; q < PX - x0; q += 13) { x.strokeStyle = `rgba(110,190,255,${0.22})`; x.lineWidth = 2; x.beginPath(); x.moveTo(x0 + q, YC - 40); x.lineTo(x0 + q, YC + 40); x.stroke(); } for (const [o, s] of [[sus, -1], [jos, 1]]) if (o) for (let q = ph; q < SX - PX + 30; q += 13) { x.strokeStyle = `rgba(110,255,170,${det ? 0.1 : 0.26 * (1 - q / (SX - PX + 60))})`; x.beginPath(); x.save(); x.beginPath(); x.rect(PX + 5, 20, SX - PX - 5, 280); x.clip(); x.beginPath(); x.arc(PX, YC + s * d / 2, q, -1.2, 1.2); x.stroke(); x.restore(); } x.restore(); }
    /* tunul */ x.save(); x.translate((mic ? 38 : 66), YC); ob4(x, "tun5", 0, 0, mic ? 74 : 124); x.restore(); etX(x, LX(["tun electronic", "эл. пушка", "electron gun"]), mic ? 40 : 66, YC + (mic ? 32 : 40), "#cfdcf5", "center", INX(mic ? 9.5 : 12, 700));
    /* placa cu fante */ const pl = x.createLinearGradient(PX - 7, 0, PX + 7, 0); pl.addColorStop(0, "#8b95a7"); pl.addColorStop(0.35, "#dfe5ee"); pl.addColorStop(1, "#4b5568"); const sl = 9, buc = [[24, YC - d / 2 - sl / 2], [YC - d / 2 + sl / 2, YC + d / 2 - sl / 2], [YC + d / 2 + sl / 2, 296]]; buc.forEach(([a, b]) => { x.fillStyle = pl; x.fillRect(PX - 7, a, 14, b - a); }); for (const [o, s] of [[sus, -1], [jos, 1]]) { const Y = YC + s * d / 2; if (!o) { x.fillStyle = "#b45309"; x.fillRect(PX - 9, Y - sl / 2 - 2, 18, sl + 4); } x.strokeStyle = o ? "rgba(141,255,176,.9)" : "#ff9a4d"; x.lineWidth = 2; x.beginPath(); x.arc(PX, Y, 12, 0, PI2); x.stroke(); if (det && o) { cutieR(x, PX + 12, Y - 7, 20, 14, 4, "#7c2d12", "#ffb066"); disc(x, PX + 22, Y, 3.2, "#ffe08a"); } }
    /* electronii în zbor */ const vz = 360; zb = zb.filter((e) => { e[0] += vz * dt; const X = x0 + e[0], a = PX - x0, b = SX - PX, ys = YC + e[2] * d / 2, yf = YC - SH / 2 + e[1]; if (e[0] >= a + b) { punct(e[1]); return false; } if (det || !(sus && jos)) foton4(x, X, e[0] < a ? YC + (ys - YC) * e[0] / a : ys + (yf - ys) * (e[0] - a) / b, 3, "150,210,255"); else if (e[0] < a) foton4(x, X, YC, 3, "150,210,255"); return true; });
    /* ecranul */ x.save(); x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 14; cutieR(x, SX - 5, YC - SH / 2 - 5, SW + 10, SH + 10, 8, "#39435a", "#6b7690"); x.restore(); cutieR(x, SX, YC - SH / 2, SW, SH, 3, "#0b1512", null); x.drawImage(cuv, SX, YC - SH / 2, SW, SH);
    /* histograma */ const mx = Math.max(4, ...hist), hx = SX + SW + 8; x.fillStyle = "rgba(95,227,154,.75)"; hist.forEach((q, i) => x.fillRect(hx, YC - SH / 2 + i * 4, q / mx * (DW - 8), 3.2)); if (des) { let md = 0; for (let i = 0; i < 272; i++) md = Math.max(md, dens(i - 136)); x.strokeStyle = "#ffcf70"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 272; i += 1) { const X = hx + dens(i - 136) / md * (DW - 8), Y = YC - SH / 2 + i; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); } G.des();
    Z.r.n.textContent = String(n); Z.r.i.textContent = sus && jos && !det ? fx(pas_(), 2) + LX([" mm", " мм", " mm"]) : LX(["nu sunt franje", "полос нет", "no fringes"]);
    Z.spune(!des ? ["<b>Ambele fante sunt închise.</b> Atinge una dintre ele ca s-o deschizi.", "<b>Обе щели закрыты.</b> Коснись одной из них, чтобы открыть.", "<b>Both slits are closed.</b> Tap one of them to open it."]
      : det ? ["<b>Detectorul află prin care fantă trece fiecare electron, iar franjele dispar.</b> Când măsurăm drumul, electronul se comportă ca o particulă. Nu poți vedea ambele laturi în același timp.", "<b>Детектор узнаёт, через какую щель прошёл электрон, и полосы исчезают.</b> Когда мы измеряем путь, электрон ведёт себя как частица. Обе стороны сразу увидеть нельзя.", "<b>The detector finds out which slit each electron goes through, and the fringes disappear.</b> When we measure the path, the electron behaves like a particle. You cannot see both sides at once."]
      : !(sus && jos) ? ["<b>Cu o singură fantă apare numai o pată lată.</b> Franjele au nevoie de ambele fante deschise, chiar dacă electronii trec unul câte unul.", "<b>С одной щелью получается только широкое пятно.</b> Полосам нужны обе открытые щели, хотя электроны проходят по одному.", "<b>With a single slit only a wide patch appears.</b> The fringes need both slits open, even though the electrons pass one at a time."]
      : n < 120 ? ["<b>Fiecare electron lasă un singur punct, ca o particulă.</b> Locul pare la întâmplare. Mărește numărul de electroni pe secundă și așteaptă.", "<b>Каждый электрон оставляет одну точку, как частица.</b> Место кажется случайным. Увеличь число электронов в секунду и подожди.", "<b>Each electron leaves a single dot, like a particle.</b> The place seems random. Increase the number of electrons per second and wait."]
      : ["<b>Punctele s-au așezat în franje, ca la lumină în dispozitivul lui Young.</b> Un electron sosește ca o particulă, dar probabilitatea locului o dă unda lui. Linia galbenă arată această probabilitate.", "<b>Точки сложились в полосы, как свет в опыте Юнга.</b> Электрон приходит как частица, но вероятность места определяет его волна. Жёлтая линия показывает эту вероятность.", "<b>The dots have formed fringes, like light in Young's experiment.</b> An electron arrives as a particle, but its wave gives the probability of the place. The yellow line shows this probability."]);
  });
};

/* ---------- 5.4 Microscopul optic și cel electronic ---------- */
S.microscopU = (el) => {
  const Z = schela(el, { t: ["Simulare: cât de mic poți vedea", "Симуляция: насколько мелкое можно увидеть", "Simulation: how small can you see"],
    i: ["Trage linia albă peste imagine: în stânga este microscopul optic, în dreapta cel electronic. Butonul de jos schimbă tensiunea.", "Тяни белую линию по изображению: слева оптический микроскоп, справа электронный. Нижняя кнопка меняет напряжение.", "Drag the white line across the picture: on the left is the optical microscope, on the right the electron one. The lower knob changes the voltage."],
    alt: ["Aceleași virusuri văzute printr-un microscop optic și printr-unul electronic", "Одни и те же вирусы в оптическом и электронном микроскопах", "The same viruses seen through an optical and an electron microscope"], H: 400,
    pasi: [["1. Electroni lenți, 20 V", "1. Медленные электроны, 20 В", "1. Slow electrons, 20 V"], ["2. U = 1 kV", "2. U = 1 кВ", "2. U = 1 kV"], ["3. U = 100 kV", "3. U = 100 кВ", "3. U = 100 kV"], ["4. Numai optic", "4. Только оптический", "4. Optical only"]],
    rd: [["o", ["Microscopul optic: λ, detaliul minim", "Оптический: λ, мин. деталь", "Optical: λ, smallest detail"]], ["e", ["Microscopul electronic: λB, detaliul minim", "Электронный: λB, мин. деталь", "Electron: λB, smallest detail"]]],
    ctl: rng("u", LX(["Tensiunea acceleratoare U (scară logaritmică)", "Ускоряющее напряжение U (логарифм. шкала)", "Accelerating voltage U (logarithmic scale)"]), 1.3, 5, 0.01, 3) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, HI = mic ? 320 : 336, sc = mic ? HI / 640 : W / 1000; let D = W * 0.42, TD = null, pr = null, bl = {}; Z.pas((p) => { T.v = [1.3, 3, 5, 5][p]; TD = p === 3 ? W - 24 : W * 0.36; }); Z.g("u").addEventListener("input", () => { T.v = null; });
  const G = glisX(Z, 26, 382, W - 52, "u", (v) => { const U = 10 ** v; return "U = " + (U < 1000 ? Math.round(U) + UVV : fx(U / 1000, U < 1e4 ? 1 : 0) + LX([" kV", " кВ", " kV"])); }, "#5fe39a"); tragere(Z.P, { start: (a, b) => { pr = G.prins(a, b) ? "g" : b < HI ? "d" : null; if (pr === "d") { TD = null; D = Math.max(16, Math.min(W - 16, a)); } return !!pr; }, muta: (a) => { if (pr === "g") { T.v = null; G.trage(a); } else D = Math.max(16, Math.min(W - 16, a)); }, lasa: () => {} });
  /* imagine neclară: micșorăm și mărim la loc (merge în orice browser) */ const nec = (cheie, sg) => { const m = im4("virus5"); if (!m) return null; const k = Math.round(sg * 4); if (bl[cheie] && bl[cheie].k === k) return bl[cheie].c; const c = (bl[cheie] && bl[cheie].c) || document.createElement("canvas"); c.width = 1000; c.height = 640; const y = c.getContext("2d"); y.imageSmoothingEnabled = true; y.imageSmoothingQuality = "high"; if (sg < 0.7) y.drawImage(m, 0, 0); else { let a = m, w = 1000, h = 640; const f = Math.max(1, sg * 1.5); while (w / 2 > 1000 / f && w > 12) { const q = document.createElement("canvas"); q.width = Math.max(4, Math.round(w / 2)); q.height = Math.max(3, Math.round(h / 2)); q.getContext("2d").drawImage(a, 0, 0, q.width, q.height); a = q; w = q.width; h = q.height; } const q = document.createElement("canvas"); q.width = Math.max(4, Math.round(1000 / f)); q.height = Math.max(3, Math.round(640 / f)); q.getContext("2d").drawImage(a, 0, 0, q.width, q.height); a = q; while (a.width * 2 < 1000) { const z = document.createElement("canvas"); z.width = a.width * 2; z.height = a.height * 2; const zz = z.getContext("2d"); zz.imageSmoothingQuality = "high"; zz.drawImage(a, 0, 0, z.width, z.height); a = z; } y.drawImage(a, 0, 0, 1000, 640); } bl[cheie] = { k, c }; return c; };
  return bucla(Z.P.c, (dt) => {
    spre(Z, "u", T, dt, 2.2); if (TD !== null) { const e = TD - D; D += Math.sign(e) * Math.min(Math.abs(e), dt * 500); if (Math.abs(TD - D) < 1) TD = null; } const U = 10 ** Z.v("u"), l = LB5(U), dE = 75 * l / 1000, NP = 575 / 1000, sO = 85 / NP, sE = dE * 0.42 / NP; Z.val("u", U < 1000 ? Math.round(U) + UVV : fx(U / 1000, 1) + LX([" kV", " кВ", " kV"])); x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, HI, 12); x.clip(); x.fillStyle = "#222"; x.fillRect(0, 0, W, HI); const iw = 1000 * sc, ih = 640 * sc, ix = (W - iw) / 2, iy = (HI - ih) / 2, pn = (a, b, s, tint) => { const c = nec(tint ? "o" : "e", s); if (!c) return; x.save(); x.beginPath(); x.rect(a, 0, b - a, HI); x.clip(); x.drawImage(c, ix, iy, iw, ih); if (tint) { x.globalCompositeOperation = "multiply"; x.fillStyle = "#c9f0d2"; x.fillRect(a, 0, b - a, HI); } x.restore(); }; pn(0, D, sO, true); pn(D, W, sE, false);
    linie(x, D, 0, D, HI, "#fff", 3); disc(x, D, HI / 2, 17, "#fff"); sageata(x, D - 2, HI / 2, D - 13, HI / 2, "#1d5fd0", 3); sageata(x, D + 2, HI / 2, D + 13, HI / 2, "#1d5fd0", 3); if (D > (mic ? 100 : 120)) etX(x, LX(["microscop optic", mic ? "оптический" : "оптический микроскоп", "optical microscope"]), D - 12, 26, "#fff", "right", INX(mic ? 11 : 14, 800)); if (W - D > 130) etX(x, LX(["microscop electronic", "электронный микроскоп", "electron microscope"]), D + 12, 26, "#fff", "left", INX(mic ? 11 : 14, 800)); const b = 100 / NP * sc; linie(x, W - 20 - b, HI - 18, W - 20, HI - 18, "#fff", 5); etX(x, "100" + UNM5, W - 20 - b / 2, HI - 26, "#fff", "center", INX(13, 800)); x.restore(); G.des();
    const PM = LX([" pm", " пм", " pm"]); Z.r.o.textContent = "550" + UNM5 + "; ≈ 200" + UNM5; Z.r.e.textContent = fx(l, l < 10 ? 1 : 0) + PM + "; ≈ " + fx(dE, dE < 1 ? 1 : dE < 10 ? 1 : 0) + UNM5;
    Z.spune(D > W * 0.8 ? ["<b>Prin microscopul optic se vede doar o ceață cenușie.</b> Virusurile au cam 100 nm, iar lumina, cu λ de circa 550 nm, nu poate deosebi detalii mai mici de vreo 200 nm. O lupă mai puternică n-ar ajuta.", "<b>В оптический микроскоп видна лишь серая дымка.</b> Вирусы имеют размер около 100 нм, а свет с λ около 550 нм не различает деталей меньше примерно 200 нм. Более сильная лупа не поможет.", "<b>Through the optical microscope only a grey haze is seen.</b> The viruses are about 100 nm across, while light with λ of about 550 nm cannot tell details smaller than about 200 nm apart. A stronger lens would not help."]
      : U < 200 ? ["<b>Chiar și electronii lenți văd mai bine decât lumina, dar imaginea este încă neclară.</b> Mărește tensiunea: impulsul crește, iar lungimea de undă scade.", "<b>Даже медленные электроны видят лучше света, но изображение ещё нечёткое.</b> Увеличь напряжение: импульс растёт, длина волны уменьшается.", "<b>Even slow electrons see better than light, but the picture is still blurred.</b> Increase the voltage: the momentum grows and the wavelength drops."]
      : ["<b>Lungimea de undă a electronilor este de mii de ori mai mică decât a luminii, deci se văd detalii de câțiva nanometri.</b> Lentilele magnetice nu sunt perfecte, de aceea detaliul minim rămâne mai mare decât λB.", "<b>Длина волны электронов в тысячи раз меньше, чем у света, поэтому видны детали в несколько нанометров.</b> Магнитные линзы не идеальны, и наименьшая деталь больше λB.", "<b>The wavelength of the electrons is thousands of times smaller than that of light, so details of a few nanometres are visible.</b> Magnetic lenses are not perfect, so the smallest detail stays larger than λB."]);
  });
};

/* == sfârșit simulările capitolului 5 == */
/* == simulările capitolului 6 == */
/* ---------- Capitolul 6: elemente de fizică a atomului ---------- */
Object.assign(GEN, { tub6: "img/r6-tub.webp", tub6m: "img/r6-tubm.webp", spec6: "img/r6-spec.webp", catod6: "img/r6-catod.webp", ruth6: "img/r6-ruth.webp", micro6: "img/r6-micro.webp", rubin6: "img/r6-rubin.webp", rubin6b: "img/r6-rubinm.webp", rubin6r: "img/r6-rubinrm.webp" });
const GAZ6 = [
  { n: ["bec cu filament", "лампа накаливания", "filament bulb"], c: [255, 214, 150], l: null },
  { n: ["hidrogen", "водород", "hydrogen"], c: [255, 86, 140], l: [[656.3, 1], [486.1, 0.75], [434, 0.5], [410.2, 0.35]] },
  { n: ["heliu", "гелий", "helium"], c: [255, 186, 140], l: [[447.1, 0.55], [471.3, 0.3], [492.2, 0.4], [501.6, 0.7], [587.6, 1], [667.8, 0.7], [706.5, 0.45]] },
  { n: ["neon", "неон", "neon"], c: [255, 74, 24], l: [[540.1, 0.35], [585.2, 0.9], [594.5, 0.6], [603, 0.5], [607.4, 0.6], [614.3, 0.9], [621.7, 0.5], [626.6, 0.6], [633.4, 0.7], [640.2, 1], [650.7, 0.8], [659.9, 0.5], [667.8, 0.5], [692.9, 0.5], [703.2, 0.7]] },
  { n: ["sodiu", "натрий", "sodium"], c: [255, 170, 30], l: [[589, 1], [589.6, 1]] },
  { n: ["mercur", "ртуть", "mercury"], c: [150, 190, 255], l: [[404.7, 0.5], [435.8, 0.85], [546.1, 1], [577, 0.7], [579.1, 0.7]] }];
const L6 = [390, 720], XN6 = (X, L, nm) => X + (nm - L6[0]) / (L6[1] - L6[0]) * L;
/* fâșia cu spectrul: "c" continuu, "e" linii de emisie, "a" linii de absorbție */
const banda6 = (x, X, Y, L, h, li, mod, al = 1) => { x.save(); x.globalAlpha = al; if (mod !== "e") banda5(x, X, Y + h / 2, L, h, L6[0], L6[1]); else { x.fillStyle = "#05070d"; x.fillRect(X, Y, L, h); } if (li) for (const [nm, i] of li) { const p = XN6(X, L, nm); if (mod === "a") { x.fillStyle = `rgba(3,4,8,${0.55 + 0.45 * i})`; x.fillRect(p - 1.5, Y, 3, h); } else if (mod === "e") { const c = col5(nm).join(","), g = x.createLinearGradient(p - 7, 0, p + 7, 0); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.5, `rgba(${c},${0.45 * i})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(p - 7, Y, 14, h); x.fillStyle = `rgba(${c},${0.45 + 0.55 * i})`; x.fillRect(p - 1.5, Y, 3, h); } } x.restore(); };
const scala6 = (x, X, Y, L, C) => { for (let n = 400; n <= 700; n += 50) { const p = XN6(X, L, n); linie(x, p, Y, p, Y + (n % 100 ? 4 : 7), C.muted, 1.5); if (n % 100 === 0) text(x, n + (n === 700 ? UNM5 : ""), p, Y + 20, C.muted, "center", INX(11.5, 700)); } };
/* fotonul ca pachet de undă, îndreptat în direcția a */
const foton6 = (x, X, Y, a, len, c, ph = 0, am = 6, w = 2.6) => { x.save(); x.translate(X, Y); x.rotate(a); x.strokeStyle = `rgb(${c})`; x.lineWidth = w; x.lineCap = "round"; x.shadowColor = `rgb(${c})`; x.shadowBlur = 7; x.beginPath(); for (let i = 0; i <= 28; i++) { const q = i / 28, v = Math.sin(q * PI2 * 3 + ph) * am * Math.sin(q * Math.PI); i ? x.lineTo((q - 0.5) * len, v) : x.moveTo(-len / 2, v); } x.stroke(); x.shadowBlur = 0; x.fillStyle = `rgb(${c})`; x.beginPath(); x.moveTo(len / 2 + 8, 0); x.lineTo(len / 2 - 1, -5); x.lineTo(len / 2 - 1, 5); x.fill(); x.restore(); };
/* masca luminoasă colorată (gazul din tub, lampa, rubinul) */
const tenta6 = {}; const masca6 = (k, c) => { const m = im4(k), ch = k + c; if (!m) return null; if (tenta6[ch]) return tenta6[ch]; const a = document.createElement("canvas"); a.width = m.naturalWidth; a.height = m.naturalHeight; const y = a.getContext("2d"); y.drawImage(m, 0, 0); y.globalCompositeOperation = "multiply"; y.fillStyle = `rgb(${c})`; y.fillRect(0, 0, a.width, a.height); y.globalCompositeOperation = "destination-in"; y.drawImage(m, 0, 0); return (tenta6[ch] = a); };

/* ---------- 6.1 Spectroscopul ---------- */
S.spectruU = (el) => {
  const Z = schela(el, { t: ["Simulare: amprenta de lumină a atomilor", "Симуляция: световой отпечаток атомов", "Simulation: the light fingerprint of atoms"],
    i: ["Trage acul alb de-a lungul spectrului ca să măsori liniile. Atinge lampa ca s-o schimbi.", "Тяни белую стрелку вдоль спектра, чтобы измерить линии. Коснись лампы, чтобы сменить её.", "Drag the white needle along the spectrum to measure the lines. Tap the lamp to change it."],
    alt: ["O lampă cu gaz, un spectroscop cu prismă și spectrul obținut", "Газовая лампа, призменный спектроскоп и полученный спектр", "A gas lamp, a prism spectroscope and the spectrum obtained"], H: 400,
    pasi: [["1. Becul", "1. Лампа накаливания", "1. The bulb"], ["2. Hidrogenul", "2. Водород", "2. Hydrogen"], ["3. Neonul", "3. Неон", "3. Neon"], ["4. Sodiul", "4. Натрий", "4. Sodium"]],
    rd: [["s", ["Lampa", "Лампа", "The lamp"]], ["l", ["Acul arată", "Стрелка показывает", "The needle shows"]], ["c", ["În acel loc este", "В этом месте", "At that place there is"]]],
    ctl: rng("s", LX(["Lampa", "Лампа", "The lamp"]), 0, 5, 1, 0) + rng("l", LX(["Acul, nm", "Стрелка, нм", "The needle, nm"]), 392, 718, 0.5, 550) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, X0 = 22, L = W - 44, YS = 284, HS = 66; let tr = false, q1 = 0; Z.pas((p) => { Z.pune("s", [0, 1, 3, 4][p]); T.v = [550, 656.5, 640, 589.5][p]; }); Z.g("l").addEventListener("input", () => { T.v = null; });
  tragere(Z.P, { start: (a, b) => { tr = b > YS - 46; if (tr) return true; if (a < (mic ? 120 : 170)) { Z.pune("s", (Z.v("s") + 1) % 6); return true; } return false; }, muta: (a) => { if (tr) { T.v = null; Z.pune("l", Math.max(392, Math.min(718, L6[0] + (a - X0) / L * (L6[1] - L6[0])))); } }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "l", T, dt, 260); q1 += dt; const s = Z.v("s"), G = GAZ6[s], l = Z.v("l"), c = G.c.join(","), fl = 0.94 + 0.06 * Math.sin(q1 * 31) * Math.sin(q1 * 7); Z.val("s", LX(G.n)); Z.val("l", fx(l, 1)); x.clearRect(0, 0, W, H); const g0 = x.createLinearGradient(0, 0, 0, 236); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#162036"); cutieR(x, 0, 0, W, 236, 12, g0, null);
    /* lampa */ const lx = mic ? 58 : 92, th = 214; { const g = x.createRadialGradient(lx, 92, 4, lx, 92, 120); g.addColorStop(0, `rgba(${c},${0.42 * fl})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, lx + 120, 236); }
    if (s) { ob4(x, "tub6", lx, 118, th / 2, th); const m = masca6("tub6m", c); if (m) { x.save(); x.globalCompositeOperation = "lighter"; x.globalAlpha = fl; x.shadowColor = `rgb(${c})`; x.shadowBlur = 14; x.drawImage(m, lx - th / 4, 118 - th / 2, th / 2, th); x.shadowBlur = 0; x.globalAlpha = 0.5; x.drawImage(m, lx - th / 4, 118 - th / 2, th / 2, th); x.restore(); } } else { const bh = 196, bw = bh * 460 / 620; ob4(x, "bec5", lx, 114, bw, bh); const m = luceste("becm", 2700, 1); if (m) { x.save(); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 2; i++) x.drawImage(m, lx - bw / 2, 114 - bh / 2, bw, bh); x.restore(); } }
    /* spectroscopul */ const sw = mic ? 266 : 428, sx = W - sw / 2 - (mic ? 2 : 12), sy = 132, sh = sw * 560 / 1100, P = (u, v) => [sx - sw / 2 + u * sw, sy - sh / 2 + v * sh]; const [fx0, fy0] = P(0.085, 0.29), [px, py] = P(0.49, 0.3), [ex, ey] = P(0.9, 0.5);
    x.save(); x.globalCompositeOperation = "lighter"; const gb = x.createLinearGradient(lx, 0, fx0, 0); gb.addColorStop(0, `rgba(${c},.5)`); gb.addColorStop(1, `rgba(${c},.75)`); x.fillStyle = gb; x.beginPath(); x.moveTo(lx + 8, 60); x.lineTo(fx0, fy0 - 5); x.lineTo(fx0, fy0 + 5); x.lineTo(lx + 8, 124); x.fill(); x.restore(); ob4(x, "spec6", sx, sy, sw, sh);
    /* razele prin prismă */ x.save(); x.globalCompositeOperation = "lighter"; const [ax, ay] = P(0.395, 0.29), [bx, by] = P(0.635, 0.345); linie(x, ax, ay, px - sw * 0.015, py, `rgba(${c},.85)`, 3); const li = G.l || Array.from({ length: 14 }, (_, i) => [400 + i * 23, 0.5]); li.forEach(([nm, i]) => { const k = (nm - 390) / 330; linie(x, px + sw * 0.012, py, bx, by + (0.5 - k) * sh * 0.09, `rgba(${col5(nm).join(",")},${0.3 + 0.6 * i})`, 1.8); }); x.restore();
    etX(x, LX(G.n), lx, 230, "#fff", "center", INX(mic ? 11.5 : 13, 800)); etX(x, LX(["spectroscop", "спектроскоп", "spectroscope"]), sx + sw * 0.1, 230, "#cfdcf5", "center", INX(mic ? 11 : 12.5, 700)); etX(x, LX(["prisma", "призма", "prism"]), px, py - sh * 0.24, "#cfdcf5", "center", INX(11.5, 700));
    /* spectrul */ text(x, LX(["Ce se vede prin lunetă", "Что видно в трубу", "What is seen through the telescope"]), X0, YS - 16, "#cfdcf5", "left", INX(13, 800)); cutieR(x, X0 - 4, YS - 4, L + 8, HS + 8, 6, "#0f172a", "#50648c"); banda6(x, X0, YS, L, HS, G.l, G.l ? "e" : "c"); scala6(x, X0, YS + HS + 5, L, C); const nx = XN6(X0, L, l); linie(x, nx, YS - 8, nx, YS + HS + 6, "#fff", 2); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(nx, YS - 2); x.lineTo(nx - 8, YS - 16); x.lineTo(nx + 8, YS - 16); x.fill(); disc(x, nx, YS + HS + 12, 7, "#fff");
    const p = G.l && G.l.find((e) => Math.abs(e[0] - l) < 1.6); Z.r.s.textContent = LX(G.n); Z.r.l.textContent = fx(l, 1) + UNM5; Z.r.c.textContent = !G.l ? LX(["lumină", "свет", "light"]) : p ? LX(["o linie", "линия", "a line"]) + ": " + fx(p[0], 1) + UNM5 : LX(["întuneric", "темнота", "darkness"]);
    Z.spune(!G.l ? ["<b>Un corp solid incandescent dă un spectru continuu: toate culorile, fără goluri.</b> În ordine: roșu, oranj, galben, verde, albastru, indigo, violet (ROGVAIV). Așa arată și lumina oricărui metal topit.", "<b>Раскалённое твёрдое тело даёт непрерывный спектр: все цвета без пропусков.</b> По порядку: красный, оранжевый, жёлтый, зелёный, голубой, синий, фиолетовый (каждый охотник желает знать, где сидит фазан).", "<b>A glowing solid gives a continuous spectrum: all the colours, with no gaps.</b> In order: red, orange, yellow, green, blue, indigo, violet. The light of any molten metal looks like this."]
      : s === 4 ? ["<b>Sodiul se trădează printr-o linie galbenă, de fapt două foarte apropiate: 589,0 și 589,6 nm.</b> Aruncă puțină sare în flacăra aragazului și vei vedea aceeași culoare.", "<b>Натрий выдаёт себя жёлтой линией, а точнее двумя очень близкими: 589,0 и 589,6 нм.</b> Брось щепотку соли в пламя плиты — увидишь тот же цвет.", "<b>Sodium gives itself away by a yellow line, in fact two very close ones: 589.0 and 589.6 nm.</b> Throw a pinch of salt into a gas flame and you will see the same colour."]
      : s === 1 ? ["<b>Hidrogenul dă în vizibil numai patru linii: roșie, albastră și două violete.</b> Între ele este întuneric. Liniile acestea le va explica Bohr.", "<b>Водород даёт в видимой области всего четыре линии: красную, голубую и две фиолетовые.</b> Между ними темнота. Эти линии объяснит Бор.", "<b>Hydrogen gives only four lines in the visible part: a red one, a blue one and two violet ones.</b> Between them there is darkness. Bohr will explain these lines."]
      : ["<b>Fiecare gaz are liniile lui, mereu în aceleași locuri, ca o amprentă.</b> Culoarea pe care o vedem cu ochiul liber este amestecul acestor linii.", "<b>У каждого газа свои линии, всегда на одних и тех же местах, как отпечаток пальца.</b> Цвет, который видит глаз, — смесь этих линий.", "<b>Each gas has its own lines, always in the same places, like a fingerprint.</b> The colour we see with the naked eye is the mixture of these lines."]);
  });
};

/* ---------- 6.1 Spectrul de absorbție ---------- */
S.absorbtieU = (el) => {
  const Z = schela(el, { t: ["Simulare: cum afli din ce este făcută o stea", "Симуляция: как узнать, из чего состоит звезда", "Simulation: how to find out what a star is made of"],
    i: ["Trage fâșia de jos în sus, peste spectrul stelei. Atinge norul de gaz ca să-l schimbi.", "Тяни нижнюю полосу вверх, на спектр звезды. Коснись газового облака, чтобы сменить его.", "Drag the lower strip up, over the spectrum of the star. Tap the gas cloud to change it."],
    alt: ["Lumina unei stele trece printr-un nor de gaz și ajunge la spectroscop; două spectre unul sub altul", "Свет звезды проходит через газовое облако; два спектра один под другим", "Starlight passes through a gas cloud; two spectra one below the other"], H: 420,
    pasi: [["1. Fără nor", "1. Без облака", "1. No cloud"], ["2. Nor de hidrogen", "2. Облако водорода", "2. Hydrogen cloud"], ["3. Vapori de sodiu", "3. Пары натрия", "3. Sodium vapour"], ["4. Suprapunem", "4. Накладываем", "4. Put them together"]],
    rd: [["g", ["Gazul din cale", "Газ на пути", "The gas in the way"]], ["s", ["Spectrul de sus", "Верхний спектр", "The upper spectrum"]], ["n", ["Linii întunecate în vizibil", "Тёмных линий в видимой области", "Dark lines in the visible part"]]],
    ctl: rng("g", LX(["Gazul din nor", "Газ в облаке", "The gas in the cloud"]), 0, 5, 1, 1) + rng("d", LX(["Ridică fâșia de jos, %", "Подними нижнюю полосу, %", "Lift the lower strip, %"]), 0, 100, 1, 0) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, X0 = 22, L = W - 44, YA = 212, YE = 320, HS = 54; let mv = null, tt = 0; Z.pune("g", 0); Z.pas((p) => { if (p < 3) Z.pune("g", [0, 1, 4][p]); else if (!Z.v("g")) Z.pune("g", 1); T.v = p === 3 ? 100 : 0; }); Z.g("d").addEventListener("input", () => { T.v = null; });
  const yE = () => YE - (YE - YA) * Z.v("d") / 100; tragere(Z.P, { start: (a, b) => { if (b > yE() - 14 && b < yE() + HS + 14) { mv = b - yE(); return true; } if (b < 176) { Z.pune("g", (Z.v("g") + 1) % 6); mv = null; return true; } return false; }, muta: (a, b) => { if (mv !== null) { T.v = null; Z.pune("d", Math.max(0, Math.min(100, (YE - b + mv) / (YE - YA) * 100))); } }, lasa: () => {} });
  const at = Array.from({ length: 46 }, (_, i) => [((i * 71) % 97) / 97, ((i * 43) % 89) / 89, (i * 1.7) % 6.28]);
  return bucla(Z.P.c, (dt) => {
    spre(Z, "d", T, dt, 110); tt += dt; const g = Z.v("g"), G = GAZ6[g], d = Z.v("d"), c = G.c.join(","), nr = g ? G.l.filter((e) => e[0] > 390 && e[0] < 720).length : 0; Z.val("g", g ? LX(G.n) : "—"); Z.val("d", String(d)); x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, 172, 12); x.clip(); x.fillStyle = "#04060d"; x.fillRect(0, 0, W, 172); STELE.forEach(([a, b, r]) => disc(x, a * W, b * 172, r, "rgba(255,255,255,.6)"));
    const sx = mic ? 40 : 70, sy = 86, r = mic ? 104 : 136, gs = x.createRadialGradient(sx, sy, r * 0.3, sx, sy, r * 1.1); gs.addColorStop(0, "rgba(255,236,200,.8)"); gs.addColorStop(1, "rgba(255,220,160,0)"); x.fillStyle = gs; x.fillRect(0, 0, sx + r * 1.2, 172); const m = luceste("soare5", 5800, 1); if (m) { x.save(); x.globalAlpha = 0.75; x.globalCompositeOperation = "lighter"; x.drawImage(m, sx - r / 2, sy - r / 2, r, r); x.restore(); }
    const nx = mic ? 190 : 312, cx = W - (mic ? 60 : 108); x.save(); x.globalCompositeOperation = "lighter"; const gr = x.createLinearGradient(sx + r * 0.4, 0, cx, 0); gr.addColorStop(0, "rgba(255,240,215,.42)"); gr.addColorStop(1, "rgba(255,240,215,.20)"); x.fillStyle = gr; x.fillRect(sx + r * 0.42, sy - 13, cx - 34 - sx - r * 0.42, 26); x.restore();
    if (g) { const R = mic ? 46 : 62; for (const [a, b, q, k] of [[0, 0, 1, 0.34], [-0.5, 0.25, 0.7, 0.26], [0.5, -0.2, 0.75, 0.26], [0.25, 0.4, 0.6, 0.2], [-0.3, -0.42, 0.55, 0.2]]) { const X = nx + a * R, Y = sy + b * R, u = x.createRadialGradient(X, Y, 0, X, Y, R * q * 1.25); u.addColorStop(0, `rgba(${c},${k})`); u.addColorStop(1, `rgba(${c},0)`); x.fillStyle = u; x.fillRect(X - R * 1.4, Y - R * 1.4, R * 2.8, R * 2.8); } at.forEach(([a, b, f]) => { const u = a * PI2 + Math.sin(tt * 0.3 + f) * 0.2, q = Math.sqrt(b) * R * 1.05; sfera(x, nx + Math.cos(u) * q * 1.15, sy + Math.sin(u) * q, 2.6, "#fff", `rgb(${c})`); }); etX(x, LX(["nor de gaz: ", "облако газа: ", "gas cloud: "]) + LX(G.n), nx, 162, "#fff", "center", INX(mic ? 11 : 12.5, 800)); } else etX(x, LX(["atinge aici ca să pui gaz", "коснись, чтобы добавить газ", "tap here to add gas"]), nx, 162, "#8ea3c4", "center", INX(mic ? 10.5 : 12, 700));
    ob4(x, "spec6", cx, sy + 8, mic ? 118 : 186); etX(x, LX(["o stea", "звезда", "a star"]), sx, 162, "#fff", "center", INX(12, 800)); x.restore();
    text(x, LX(["Lumina stelei, după ce a trecut prin gaz", "Свет звезды, прошедший через газ", "Starlight after passing through the gas"]), X0, YA - 12, "#cfdcf5", "left", INX(mic ? 12 : 13, 800)); cutieR(x, X0 - 4, YA - 4, L + 8, HS + 8, 6, "#0f172a", "#50648c"); banda6(x, X0, YA, L, HS, G.l, g ? "a" : "c");
    const y = yE(); if (d < 72) text(x, LX(["Lumina emisă de gazul însuși, în laborator", "Свет самого газа в лаборатории", "The light of the gas itself, in the laboratory"]), X0, y - 12, "#cfdcf5", "left", INX(mic ? 12 : 13, 800)); if (d > 92 && g) { banda6(x, X0, YA, L, HS, null, "c"); x.strokeStyle = "#5fe39a"; x.lineWidth = 3; x.strokeRect(X0 - 4, YA - 4, L + 8, HS + 8); } else { cutieR(x, X0 - 4, y - 4, L + 8, HS + 8, 6, "rgba(15,23,42,.35)", "#8ea3c4"); if (g) { x.save(); if (d > 0) x.globalCompositeOperation = "lighter"; banda6(x, X0, y, L, HS, G.l, "e", d > 30 ? 0.9 : 1); x.restore(); } else { x.fillStyle = "#05070d"; x.fillRect(X0, y, L, HS); } for (let i = -1; i < 2; i++) linie(x, W / 2 - 14, y + HS / 2 + i * 6, W / 2 + 14, y + HS / 2 + i * 6, "rgba(255,255,255,.75)", 2); }
    scala6(x, X0, YE + HS + 8, L, C); Z.r.g.textContent = g ? LX(G.n) : LX(["niciunul", "нет", "none"]); Z.r.s.textContent = !g ? LX(["continuu", "непрерывный", "continuous"]) : d > 92 ? LX(["din nou continuu", "снова непрерывный", "continuous again"]) : LX(["de absorbție", "поглощения", "absorption"]); Z.r.n.textContent = String(d > 92 ? 0 : nr);
    Z.spune(!g ? ["<b>Fără gaz în cale spectrul este continuu.</b> Pune un nor de gaz între stea și spectroscop și privește ce dispare.", "<b>Без газа на пути спектр непрерывный.</b> Помести облако газа между звездой и спектроскопом и посмотри, что исчезнет.", "<b>With no gas in the way the spectrum is continuous.</b> Put a gas cloud between the star and the spectroscope and see what disappears."]
      : d > 92 ? ["<b>Liniile luminoase au umplut exact golurile întunecate.</b> Gazul absoarbe tocmai lungimile de undă pe care le emite: aceasta este legea lui Kirchhoff.", "<b>Светлые линии точно заполнили тёмные промежутки.</b> Газ поглощает именно те длины волн, которые испускает: это закон Кирхгофа.", "<b>The bright lines have filled the dark gaps exactly.</b> The gas absorbs just those wavelengths that it emits: this is Kirchhoff's law."]
      : ["<b>Atomii din nor au oprit câteva lungimi de undă, iar în locul lor au rămas linii negre.</b> Compară cu fâșia de jos: liniile stau unele sub altele. Așa s-a aflat din ce este făcut Soarele, fără să ajungă nimeni acolo.", "<b>Атомы облака задержали несколько длин волн, и на их месте остались тёмные линии.</b> Сравни с нижней полосой: линии стоят друг под другом. Так узнали состав Солнца, не побывав там.", "<b>The atoms in the cloud have stopped a few wavelengths, and dark lines are left in their place.</b> Compare with the lower strip: the lines stand one below the other. This is how we learned what the Sun is made of without going there."]);
  });
};

/* ---------- 6.1 Razele catodice ---------- */
S.catodicU = (el) => {
  const Z = schela(el, { t: ["Simulare: cum a găsit Thomson electronul", "Симуляция: как Томсон открыл электрон", "Simulation: how Thomson found the electron"],
    i: ["Trage pata verde de pe ecran în sus și în jos sau folosește cele două butoane. Încearcă s-o readuci în centru.", "Тяни зелёное пятно на экране вверх и вниз или используй две кнопки. Попробуй вернуть его в центр.", "Drag the green spot on the screen up and down or use the two knobs. Try to bring it back to the centre."],
    alt: ["Tub cu raze catodice cu plăci și bobină, iar în dreapta ecranul văzut din față", "Катодная трубка с пластинами и катушкой, справа экран спереди", "A cathode-ray tube with plates and a coil, and on the right the screen seen from the front"], H: 372, panou: 262,
    pasi: [["1. Fără câmpuri", "1. Без полей", "1. No fields"], ["2. Câmp electric", "2. Электрическое поле", "2. Electric field"], ["3. Câmp magnetic", "3. Магнитное поле", "3. Magnetic field"], ["4. Le echilibrăm", "4. Уравновешиваем", "4. Balance them"]],
    rd: [["y", ["Devierea petei", "Смещение пятна", "Shift of the spot"]], ["v", ["Viteza v = E/B", "Скорость v = E/B", "Speed v = E/B"]], ["q", ["Sarcina specifică e/m", "Удельный заряд e/m", "Specific charge e/m"]]],
    ctl: rng("U", LX(["Tensiunea pe plăci, V", "Напряжение на пластинах, В", "Voltage on the plates, V"]), -300, 300, 5, 0) + rng("B", LX(["Câmpul magnetic, mT", "Магнитное поле, мТл", "Magnetic field, mT"]), -0.6, 0.6, 0.01, 0) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const TU = { v: null }, TB = { v: null }; let pr = null, tt = 0; Z.pas((p) => { TU.v = [0, 200, 0, 300][p]; TB.v = [0, 0, 0.3, 0.5][p]; }); for (const k of ["U", "B"]) Z.g(k).addEventListener("input", () => { TU.v = TB.v = null; });
  const GU = glisX(Z, 26, 284, 336, "U", (v) => LX(["tensiunea pe plăci: ", "напряжение: ", "voltage on the plates: "]) + String(v).replace("-", "−") + UVV, "#ffd166"), GB = glisX(Z, 26, 342, 336, "B", (v) => LX(["câmpul magnetic: ", "магнитное поле: ", "magnetic field: "]) + fx(v, 2).replace("-", "−") + LX([" mT", " мТл", " mT"]), "#7cc4ff");
  const v0 = 3e7, dv = (U, B) => { const a = 1.758e11 * (U / 0.02 - v0 * B * 1e-3), l = 0.05; return [a, a * l / v0 / v0, a * l * l / 2 / v0 / v0 + a * l / v0 / v0 * 0.18]; }, YP = () => Z.v("U"); const s = 372 / 11, X = (u) => 8 + (u + 5.8) * s, Y0 = 118 - 10, sc = 1250;
  tragere(Z.P, { start: (a, b) => { if (GU.prins(a, b)) pr = GU; else if (GB.prins(a, b)) pr = GB; else { const [u, w] = Z.inPanou(a, b); pr = u > 0 && u < 374 && w > 34 && w < 270 && (Z.mic ? b > 372 : a > 394) ? "s" : null; } return !!pr; }, muta: (a, b) => { if (pr !== "s") return pr.trage(a); TU.v = TB.v = null; const w = Z.inPanou(a, b)[1], y = -(w - 142) / 2300, a0 = y / (0.0025 / 2 / v0 / v0 + 0.05 * 0.18 / v0 / v0); Z.pune("U", Math.max(-300, Math.min(300, (a0 / 1.758e11 + v0 * Z.v("B") * 1e-3) * 0.02))); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "U", TU, dt, 320); spre(Z, "B", TB, dt, 0.5); tt += dt; const U = Z.v("U"), B = Z.v("B"), [a, tg, y] = dv(U, B); Z.val("U", String(U).replace("-", "−")); Z.val("B", fx(B, 2).replace("-", "−")); x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 246); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#18243d"); cutieR(x, 4, 4, 380, 246, 14, g0, C.line); x.save(); x.beginPath(); x.roundRect(4, 4, 380, 246, 14); x.clip(); ob4(x, "catod6", 194, 118, 372);
    /* fasciculul */ const xa = X(-2.2), xb = X(-0.2), xe = X(4.4), px = (k) => (k < xa ? 0 : k < xb ? 0.05 * (k - xa) / (xb - xa) : 0.05 + 0.18 * (k - xb) / (xe - xb)), yy = (k) => { const d = px(k); return Y0 - sc * Math.max(-0.036, Math.min(0.036, d <= 0.05 ? a * d * d / 2 / v0 / v0 : a * 0.00125 / v0 / v0 + tg * (d - 0.05))); }; x.globalCompositeOperation = "lighter"; for (const [w, al] of [[9, 0.14], [4, 0.4], [1.8, 0.95]]) { x.strokeStyle = `rgba(95,227,154,${al})`; x.lineWidth = w; x.beginPath(); x.moveTo(X(-4.3), Y0); for (let k = X(-4.2); k <= xe; k += 3) x.lineTo(k, yy(k)); x.stroke(); } for (let i = 0; i < 9; i++) { const k = X(-4.3) + ((tt * 0.5 + i / 9) % 1) * (xe - X(-4.3)); foton4(x, k, yy(k), 2.3, "150,210,255"); } foton4(x, xe, yy(xe), 5, "95,227,154"); x.globalCompositeOperation = "source-over";
    if (U) { const sg = U > 0 ? 1 : -1; etX(x, sg > 0 ? "+" : "−", X(-2.45), Y0 - 16, "#ff9b8f", "center", INX(17, 900)); etX(x, sg > 0 ? "−" : "+", X(-2.45), Y0 + 26, "#8fc2ff", "center", INX(17, 900)); } if (Math.abs(B) > 0.005) for (const u of [-1.7, -1.2, -0.7]) { const q = X(u); x.strokeStyle = "#7cc4ff"; x.lineWidth = 1.6; x.beginPath(); x.arc(q, Y0 - 27, 5, 0, PI2); x.stroke(); if (B > 0) { linie(x, q - 3, Y0 - 30, q + 3, Y0 - 24, "#7cc4ff", 1.6); linie(x, q + 3, Y0 - 30, q - 3, Y0 - 24, "#7cc4ff", 1.6); } else disc(x, q, Y0 - 27, 1.8, "#7cc4ff"); }
    etX(x, LX(["catod", "катод", "cathode"]), X(-4.6), 40, "#cfdcf5", "center", INX(11.5, 700)); etX(x, LX(["plăci", "пластины", "plates"]), X(-1.2), 40, "#ffd166", "center", INX(11.5, 700)); etX(x, LX(["bobina", "катушка", "coil"]), X(-1.2), 186, "#7cc4ff", "center", INX(11.5, 700)); etX(x, LX(["ecran", "экран", "screen"]), X(4.3), 34, "#8dffb0", "center", INX(11.5, 700)); x.restore(); GU.des(); GB.des();
    Z.panou(["Ecranul, văzut din față", "Экран, вид спереди", "The screen from the front"], (x, w, h) => { const cx = w / 2, cy = 142, R = 98, g = x.createRadialGradient(cx, cy, 4, cx, cy, R); g.addColorStop(0, "#0e2318"); g.addColorStop(1, "#07110c"); disc(x, cx, cy, R, g); x.strokeStyle = "#8ea3c4"; x.lineWidth = 4; x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.stroke(); for (let k = -4; k <= 4; k++) linie(x, cx - (k % 2 ? 6 : 10), cy + k * 23, cx + (k % 2 ? 6 : 10), cy + k * 23, "rgba(200,225,210,.45)", 1.4); linie(x, cx, cy - 92, cx, cy + 92, "rgba(200,225,210,.3)", 1.2); const Y = Math.max(cy - 88, Math.min(cy + 88, cy - y * 2300)); foton4(x, cx, Y, 8, "95,227,154"); disc(x, cx, Y, 4, "#eafff2"); etX(x, LX(["1 diviziune = 1 cm", "1 деление = 1 см", "1 division = 1 cm"]), cx, h - (Z.mic ? 4 : 88), "#cfdcf5", "center", INX(12, 700)); if (!Z.mic) { const F = (yy, l, v, c) => { text(x, l, 16, yy, "#cfdcf5", "left", INX(12, 700)); if (Math.abs(v) > 0.02) (c === "#ffd166" ? sageata(x, 150, yy - 4, 150 + v * 66, yy - 4, c, 5) : sageata(x, 216, yy - 4, 216 - v * 66, yy - 4, c, 5)); else text(x, "0", 150, yy, C.muted, "center", INX(12, 800)); }; F(h - 54, LX(["forța electrică", "электр. сила", "electric force"]), Math.abs(U) / 300, "#ffd166"); F(h - 28, LX(["forța magnetică", "магнитная сила", "magnetic force"]), Math.abs(B) / 0.5, "#7cc4ff"); } });
    const ech = Math.abs(y) < 0.0012 && Math.abs(U) > 40; Z.r.y.textContent = fx(y * 100, 1).replace("-", "−") + UX.cm; Z.r.v.textContent = ech ? stiint(U / 0.02 / (B * 1e-3), 1) + UX.ms : "?"; Z.r.q.textContent = ech ? "1,76·10¹¹".replace(",", ZEC) + LX([" C/kg", " Кл/кг", " C/kg"]) : "?";
    Z.spune(ech ? ["<b>Forța electrică și cea magnetică se anulează: pata s-a întors în centru.</b> Atunci eE = eυB, deci υ = E/B. Din viteză și din devierea cu un singur câmp Thomson a aflat raportul e/m: de aproape 2000 de ori mai mare decât la ionul de hidrogen.", "<b>Электрическая и магнитная силы уравновешены: пятно вернулось в центр.</b> Тогда eE = eυB, значит, υ = E/B. По скорости и отклонению в одном поле Томсон нашёл отношение e/m: почти в 2000 раз больше, чем у иона водорода.", "<b>The electric and magnetic forces cancel out: the spot is back in the centre.</b> Then eE = eυB, so υ = E/B. From the speed and the shift with a single field Thomson found the ratio e/m: almost 2000 times larger than for the hydrogen ion."]
      : Math.abs(U) < 5 && Math.abs(B) < 0.01 ? ["<b>Fără câmpuri razele catodice merg drept și lovesc centrul ecranului.</b> Pornește câmpul electric sau pe cel magnetic.", "<b>Без полей катодные лучи идут прямо и попадают в центр экрана.</b> Включи электрическое или магнитное поле.", "<b>With no fields the cathode rays go straight and hit the centre of the screen.</b> Switch on the electric or the magnetic field."]
      : Math.abs(B) < 0.01 ? ["<b>Fasciculul se curbează spre placa pozitivă: razele catodice au sarcină negativă.</b> Lumina nu ar devia deloc, deci sunt particule.", "<b>Пучок изгибается к положительной пластине: катодные лучи заряжены отрицательно.</b> Свет не отклонился бы, значит, это частицы.", "<b>The beam bends towards the positive plate: cathode rays carry a negative charge.</b> Light would not bend at all, so they are particles."]
      : Math.abs(U) < 5 ? ["<b>Și câmpul magnetic curbează fasciculul, prin forța Lorentz.</b> Schimbă sensul câmpului și devierea se inversează.", "<b>Магнитное поле тоже изгибает пучок — силой Лоренца.</b> Смени направление поля, и отклонение изменит знак.", "<b>The magnetic field bends the beam too, through the Lorentz force.</b> Reverse the field and the shift is reversed."]
      : ["<b>Acționează ambele câmpuri.</b> Potrivește unul dintre butoane până când pata ajunge exact în centru.", "<b>Действуют оба поля.</b> Подбери одну из кнопок так, чтобы пятно попало точно в центр.", "<b>Both fields are acting.</b> Adjust one of the knobs until the spot is exactly in the centre."]);
  });
};

/* ---------- 6.2 Experimentul lui Rutherford ---------- */
S.rutherfordU = (el) => {
  const Z = schela(el, { t: ["Simulare: experimentul lui Rutherford", "Симуляция: опыт Резерфорда", "Simulation: Rutherford's experiment"],
    i: ["Trage microscopul în jurul camerei și numără scânteierile de pe ecran.", "Тяни микроскоп вокруг камеры и считай вспышки на экране.", "Drag the microscope round the chamber and count the flashes on the screen."],
    alt: ["Camera văzută de sus: sursa în bloc de plumb, foița de aur, ecranul circular și microscopul", "Камера сверху: источник в свинцовом блоке, золотая фольга, круговой экран и микроскоп", "The chamber from above: the source in a lead block, the gold foil, the circular screen and the microscope"], H: 392, panou: 330,
    pasi: [["1. Drept înainte", "1. Прямо вперёд", "1. Straight ahead"], ["2. La 45°", "2. Под 45°", "2. At 45°"], ["3. Înapoi, la 150°", "3. Назад, под 150°", "3. Backwards, at 150°"], ["4. Ce aștepta Thomson", "4. Чего ждал Томсон", "4. What Thomson expected"]],
    rd: [["t", ["Unghiul de împrăștiere", "Угол рассеяния", "Scattering angle"]], ["n", ["Scânteieri, față de 150°", "Вспышек по сравнению с 150°", "Flashes compared with 150°"]], ["m", ["Atomul din calcul", "Модель атома", "The atom used"]]],
    ctl: rng("t", LX(["Unghiul microscopului, °", "Угол микроскопа, °", "Angle of the microscope, °"]), -160, 160, 1, 10) + rng("m", LX(["Atomul", "Атом", "The atom"]), 0, 1, 1, 0) });
  const { x, C, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, CX = 194, CY = 198, K = 292 / 9, RI = 3.2 * K; let fl = [], sc = [], pa = [], r1 = 0, r2 = 0; Z.pas((p) => { T.v = [6, 45, 150, 45][p]; Z.pune("m", p === 3 ? 1 : 0); sc = []; }); Z.g("t").addEventListener("input", () => { T.v = null; }); Z.g("m").addEventListener("input", () => { sc = []; pa = []; });
  tragere(Z.P, { start: (a, b) => { const r = Math.hypot(a - CX, b - CY); return a < 388 && b < 392 && r > 60; }, muta: (a, b) => { T.v = null; Z.pune("t", Math.max(-160, Math.min(160, Math.round(-Math.atan2(b - CY, a - CX) * 180 / Math.PI)))); }, lasa: () => {} });
  const rel = (t) => { const h = Math.sin(Math.max(4, Math.abs(t)) * Math.PI / 360) ** 4; return Math.sin(75 * Math.PI / 180) ** 4 / h; }, un = (th) => { if (th) return (Math.random() + Math.random() + Math.random() - 1.5) * 4; const u = Math.random(), k = 0.03; return 2 * Math.atan(k * Math.sqrt((1 - u) / (u + 1e-4)) * (u < 0.02 ? 6 : 1)) * 180 / Math.PI * (Math.random() < 0.5 ? -1 : 1); };
  return bucla(Z.P.c, (dt) => {
    spre(Z, "t", T, dt, 170); dt = Math.min(dt, 0.04); const t = Z.v("t"), th = Z.v("m") === 1; Z.val("t", String(t).replace("-", "−")); Z.val("m", LX(th ? ["Thomson", "Томсон", "Thomson"] : ["real (aur)", "реальный (золото)", "real (gold)"])); x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 392); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#18243d"); cutieR(x, 4, 4, 380, 384, 14, g0, C.line); ob4(x, "ruth6", CX, CY, 292); x.save(); x.beginPath(); x.roundRect(4, 4, 380, 384, 14); x.clip();
    /* particulele */ r1 += dt * 26; while (r1 >= 1) { r1--; pa.push([0, un(th) * Math.PI / 180, (Math.random() - 0.5) * 3]); } x.globalCompositeOperation = "lighter"; linie(x, CX - 2.95 * K, CY, CX, CY, "rgba(120,255,160,.18)", 5); pa = pa.filter((q) => { q[0] += dt * 260; const d = q[0] - 2.95 * K; let X, Y; if (d < 0) { X = CX + d; Y = CY + q[2]; } else { X = CX + Math.cos(q[1]) * d; Y = CY - Math.sin(q[1]) * d + q[2]; } if (d >= RI) { if (Math.abs(q[1]) < 2.79) fl.push([q[1], 0]); return false; } foton4(x, X, Y, 1.9, "150,255,170"); return true; }); fl = fl.filter((q) => { q[1] += dt; if (q[1] > 0.45) return false; x.globalAlpha = 1 - q[1] / 0.45; foton4(x, CX + Math.cos(q[0]) * RI, CY - Math.sin(q[0]) * RI, 4.4, "190,255,170"); x.globalAlpha = 1; return true; }); x.globalCompositeOperation = "source-over";
    /* microscopul */ const a = -t * Math.PI / 180, m = im4("micro6"); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 1.4; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(CX, CY); x.lineTo(CX + Math.cos(a) * RI, CY + Math.sin(a) * RI); x.moveTo(CX, CY); x.lineTo(CX + RI, CY); x.stroke(); x.setLineDash([]); if (Math.abs(t) > 5) { x.strokeStyle = "#ffd166"; x.lineWidth = 2.4; x.beginPath(); x.arc(CX, CY, 44, Math.min(0, a), Math.max(0, a)); x.stroke(); etX(x, "θ", CX + Math.cos(a / 2) * 60, CY + Math.sin(a / 2) * 60 + 6, "#ffd166", "center", ITX); } x.save(); x.translate(CX, CY); x.rotate(a); if (m) { x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 9; x.drawImage(m, RI + 6, -17, 84, 34); } x.restore();
    etX(x, LX(["sursa de particule α", "источник α-частиц", "source of α particles"]), 12, 24, "#8dffb0", "left", INX(12, 800)); linie(x, 62, 30, CX - 2.95 * K, CY - 12, "rgba(141,255,176,.6)", 1.4); etX(x, LX(["foița de aur", "золотая фольга", "gold foil"]), 376, 24, "#ffd166", "right", INX(12, 800)); linie(x, 330, 30, CX + 5, CY - 22, "rgba(255,209,102,.6)", 1.4); etX(x, LX(["ecran cu sulfură de zinc", "экран с сульфидом цинка", "zinc sulphide screen"]), CX, 380, "#b9e6b4", "center", INX(12, 800)); x.restore();
    Z.panou(["Ce vezi prin microscop", "Что видно в микроскоп", "What you see through the microscope"], (x, w, h) => { const cx = mic ? 92 : w / 2, cy = mic ? 128 : 112, R = 72; disc(x, cx, cy, R, "#07110c"); x.strokeStyle = "#64748b"; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.stroke(); const N = th ? 4e4 * Math.exp(-t * t / 18) : rel(t); r2 += dt * Math.min(46, 0.42 * Math.pow(N, 0.62)); while (r2 >= 1) { r2--; const f = Math.random() * PI2, q = Math.sqrt(Math.random()) * (R - 10); sc.push([Math.cos(f) * q, Math.sin(f) * q, 0]); } sc = sc.filter((q) => { q[2] += dt; if (q[2] > 0.5) return false; x.globalAlpha = 1 - q[2] / 0.5; foton4(x, cx + q[0], cy + q[1], 3.2, "190,255,170"); x.globalAlpha = 1; return true; });
      /* graficul */ const X0 = mic ? 204 : 40, L = mic ? 154 : w - 56, y0 = mic ? 262 : h - 46, A = mic ? 200 : 118, X = (v) => X0 + v / 180 * L, Y = (n) => y0 - Math.max(0, Math.min(1, Math.log10(Math.max(n, 0.5)) / 5)) * A; sageata(x, X0, y0, X0 + L + 8, y0, "#fff", 2); sageata(x, X0, y0, X0, y0 - A - 14, "#fff", 2); text(x, "θ", X0 + L + 4, y0 + 18, "#fff", "right", ITX); text(x, "N", X0 + 8, y0 - A - 4, "#fff", "left", ITX); for (const v of [45, 90, 135]) { linie(x, X(v), y0, X(v), y0 + 5, C.muted, 1.4); text(x, v + "°", X(v), y0 + 18, C.muted, "center", INX(10.5, 700)); } for (const e of [1, 3, 5]) text(x, "10" + SUP(e), X0 - 4, Y(10 ** e) + 4, C.muted, "right", INX(10.5, 700)); for (const [k, c] of [[0, "#5fe39a"], [1, "#ff9b8f"]]) { x.strokeStyle = c; x.lineWidth = 2.8; x.globalAlpha = (k === 1) === th ? 1 : 0.35; x.beginPath(); for (let v = 4; v <= 175; v += 2) { const n = k ? 4e4 * Math.exp(-v * v / 18) : rel(v); if (n < 0.5) break; v > 4 ? x.lineTo(X(v), Y(n)) : x.moveTo(X(v), Y(n)); } x.stroke(); x.globalAlpha = 1; } const n = th ? 4e4 * Math.exp(-t * t / 18) : rel(t); disc(x, X(Math.max(4, Math.abs(t))), Y(n), 7, "#fff"); disc(x, X(Math.max(4, Math.abs(t))), Y(n), 4.4, th ? "#ff6b5c" : "#22c55e"); });
    const n = th ? 4e4 * Math.exp(-t * t / 18) : rel(t); Z.r.t.textContent = Math.abs(t) + "°"; Z.r.n.textContent = n < 0.5 ? LX(["niciuna", "ни одной", "none"]) : "× " + (n < 1e4 ? fx(n, n < 10 ? 1 : 0) : stiint(n, 1)); Z.r.m.textContent = LX(th ? ["„chifla” lui Thomson", "«булка» Томсона", "Thomson's “bun”"] : ["cel real", "реальный", "the real one"]);
    Z.spune(th ? ["<b>Dacă sarcina pozitivă ar fi întinsă în tot atomul, particulele α ar trece aproape drept.</b> La 45° sau la 150° microscopul n-ar vedea nicio scânteie. Dar experimentul a arătat altceva.", "<b>Если бы положительный заряд был размазан по всему атому, α-частицы проходили бы почти прямо.</b> Под 45° или 150° микроскоп не увидел бы ни одной вспышки. Но опыт показал другое.", "<b>If the positive charge were spread over the whole atom, the α particles would go almost straight through.</b> At 45° or 150° the microscope would see no flashes. But the experiment showed something else."]
      : Math.abs(t) > 90 ? ["<b>Câteva particule se întorc înapoi!</b> Rutherford a spus că este ca și cum ai trage cu un obuz într-o foaie de hârtie și el ar sări înapoi spre tine. Numai un nucleu mic, greu și pozitiv poate face asta.", "<b>Некоторые частицы летят назад!</b> Резерфорд сравнил это со снарядом, который отскочил от листа бумаги. Так может подействовать только маленькое, тяжёлое, положительное ядро.", "<b>A few particles come back!</b> Rutherford compared it to a shell fired at a sheet of paper that bounces back at you. Only a small, heavy, positive nucleus can do this."]
      : Math.abs(t) < 20 ? ["<b>Aproape toate particulele trec prin foiță fără să devieze.</b> Atomul este deci aproape gol. Mută microscopul mai departe de direcția înainte.", "<b>Почти все частицы проходят сквозь фольгу, не отклоняясь.</b> Значит, атом почти пуст. Отведи микроскоп дальше от прямого направления.", "<b>Almost all the particles pass through the foil without bending.</b> So the atom is almost empty. Move the microscope away from the forward direction."]
      : ["<b>Cu cât unghiul este mai mare, cu atât scânteierile sunt mai rare.</b> Geiger și Marsden le-au numărat luni de zile, cu ochiul liber, într-o cameră întunecată.", "<b>Чем больше угол, тем реже вспышки.</b> Гейгер и Марсден считали их месяцами, глазом, в тёмной комнате.", "<b>The larger the angle, the rarer the flashes.</b> Geiger and Marsden counted them for months, by eye, in a dark room."]);
  });
};

/* ---------- 6.2 Particula α și nucleul ---------- */
S.nucleuU = (el) => {
  const Z = schela(el, { t: ["Simulare: particula α lângă nucleu", "Симуляция: α-частица возле ядра", "Simulation: the α particle near the nucleus"],
    i: ["Trage particula α din stânga în sus sau în jos: schimbi distanța b la care ar trece pe lângă nucleu.", "Тяни α-частицу слева вверх или вниз: так меняется расстояние b, на котором она прошла бы мимо ядра.", "Drag the α particle on the left up or down: you change the distance b at which it would pass the nucleus."],
    alt: ["Traiectoria unei particule alfa deviate de un nucleu", "Траектория альфа-частицы, отклонённой ядром", "The path of an alpha particle bent by a nucleus"], H: 400,
    pasi: [["1. Trece departe", "1. Проходит далеко", "1. Passes far away"], ["2. Trece aproape", "2. Проходит близко", "2. Passes close"], ["3. Drept spre nucleu", "3. Прямо в ядро", "3. Straight at the nucleus"], ["4. Foiță de aluminiu", "4. Алюминиевая фольга", "4. Aluminium foil"]],
    rd: [["t", ["Unghiul de deviere", "Угол отклонения", "Angle of deflection"]], ["r", ["Cel mai aproape de centru", "Ближе всего к центру", "Closest to the centre"]], ["z", ["Sarcina nucleului", "Заряд ядра", "Charge of the nucleus"]]],
    ctl: rng("b", LX(["Distanța b, fm", "Расстояние b, фм", "Distance b, fm"]), -100, 100, 1, 90) + rng("E", LX(["Energia particulei α, MeV", "Энергия α-частицы, МэВ", "Energy of the α particle, MeV"]), 3, 9, 0.1, 5.5) + rng("z", LX(["Foița", "Фольга", "The foil"]), 0, 2, 1, 2) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, NU = [["aluminiu", "алюминий", "aluminium"], ["argint", "серебро", "silver"], ["aur", "золото", "gold"]], ZZ = [13, 47, 79], AA = [27, 108, 197], HP = 336, k = mic ? 1.05 : 1.5, CX = W * 0.56, CY = HP / 2; let urme = [], ch = "", dr = [], s = 0; Z.pas((p) => { Z.pune("z", p === 3 ? 0 : 2); Z.pune("E", 5.5); T.v = [90, 20, 0, 20][p]; }); Z.g("b").addEventListener("input", () => { T.v = null; });
  const G = glisX(Z, 26, 378, W - 52, "E", (v) => LX(["energia particulei α: ", "энергия α-частицы: ", "energy of the α particle: "]) + fx(v, 1) + LX([" MeV", " МэВ", " MeV"]), "#ffd166"); let pr = null; tragere(Z.P, { start: (a, b) => { pr = G.prins(a, b) ? "E" : b < HP ? "b" : null; return !!pr; }, muta: (a, b) => { if (pr === "E") G.trage(a); else { T.v = null; Z.pune("b", Math.max(-100, Math.min(100, (CY - b) / k))); } }, lasa: () => {} });
  const calc = (b, E, z) => { const d0 = 2 * z * 1.44 / E, p = []; let X = -CX / k - 6, Y = b, vx = 1, vy = 0; for (let i = 0; i < 2600; i++) { const r = Math.hypot(X, Y), h = Math.min(1.2, Math.max(0.1, r * 0.02)), f = d0 / 2 / r ** 3; vx += f * X * h; vy += f * Y * h; X += vx * h; Y += vy * h; if (i % 3 === 0) p.push([X, Y]); if (X > (W - CX) / k + 8 || X < -CX / k - 10 || Math.abs(Y) > CY / k + 12) break; } return p; };
  const nuc = Array.from({ length: 60 }, (_, i) => { const f = i * 2.39996, r = Math.sqrt((i + 0.5) / 60); return [Math.cos(f) * r, Math.sin(f) * r, i % 5 < 2]; });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "b", T, dt, 150); const b = Z.v("b"), E = Z.v("E"), iz = Z.v("z"), z = ZZ[iz], c = b + "|" + E + "|" + iz; if (c !== ch) { if (dr.length && T.v === null) { urme.push(dr); if (urme.length > 9) urme.shift(); } if (ch && ch.split("|").slice(1).join() !== c.split("|").slice(1).join()) urme = []; ch = c; dr = calc(b, E, z); s = 0; } s += dt * 190; if (s > dr.length + 60) s = 0; Z.val("b", String(b).replace("-", "−")); Z.val("E", fx(E, 1)); Z.val("z", LX(NU[iz])); const d0 = 2 * z * 1.44 / E, th = Math.abs(b) < 0.5 ? 180 : 2 * Math.atan(d0 / 2 / Math.abs(b)) * 180 / Math.PI, rm = d0 / 2 * (1 + 1 / Math.sin(th * Math.PI / 360));
    x.clearRect(0, 0, W, H); x.save(); x.beginPath(); x.roundRect(0, 0, W, HP, 12); x.clip(); x.fillStyle = "#070b16"; x.fillRect(0, 0, W, HP); for (const [r, a] of [[150, 0.1], [95, 0.16], [52, 0.24]]) { const g = x.createRadialGradient(CX, CY, 0, CX, CY, r * z / 60); g.addColorStop(0, `rgba(255,120,90,${a})`); g.addColorStop(1, "rgba(255,120,90,0)"); x.fillStyle = g; x.fillRect(0, 0, W, HP); }
    const P = ([a, y]) => [CX + a * k, CY - y * k], tr = (p, st, w) => { x.strokeStyle = st; x.lineWidth = w; x.beginPath(); p.forEach((q, i) => { const [a, y] = P(q); i ? x.lineTo(a, y) : x.moveTo(a, y); }); x.stroke(); }; urme.forEach((p) => tr(p, "rgba(140,170,220,.28)", 1.6)); linie(x, 0, CY - b * k, W, CY - b * k, "rgba(255,255,255,.25)", 1.3, true); linie(x, 0, CY, W, CY, "rgba(255,255,255,.14)", 1.2, true); tr(dr, "rgba(125,255,170,.35)", 2.2); tr(dr.slice(0, Math.max(1, Math.floor(s))), "#7dffaa", 3.2);
    /* nucleul */ const R = 1.25 * Math.cbrt(AA[iz]) * k; nuc.slice(0, Math.max(14, Math.round(60 * AA[iz] / 197))).forEach(([a, y, p]) => sfera(x, CX + a * R * 0.86, CY + y * R * 0.86, Math.max(2, R * 0.24), "#fff", p ? "#e2553f" : "#8a97ad")); etX(x, LX(["nucleu de ", "ядро: ", "nucleus of "]) + LX(NU[iz]), CX, CY + R + 22, "#ffb4a6", "center", INX(12.5, 800)); etX(x, "+" + z + "e", CX, CY + R + 38, "#ffb4a6", "center", INX(12, 800));
    /* particula */ const [ax, ay] = P(dr[Math.min(dr.length - 1, Math.max(0, Math.floor(s)))]); for (const [a, y, c] of [[-3, -2, "#e2553f"], [3, 2, "#e2553f"], [3, -3, "#8a97ad"], [-3, 3, "#8a97ad"]]) sfera(x, ax + a, ay + y, 4, "#fff", c); const hx = 22, hy = CY - b * k; disc(x, hx, hy, 13, "rgba(255,255,255,.18)"); for (const [a, y, c] of [[-4, -3, "#e2553f"], [4, 3, "#e2553f"], [4, -4, "#8a97ad"], [-4, 4, "#8a97ad"]]) sfera(x, hx + a, hy + y, 5.2, "#fff", c); etX(x, "α", hx, hy + (hy > HP - 40 ? -18 : 30), "#8dffb0", "center", ITX); if (Math.abs(b) > 8) { sageata(x, 58, CY, 58, hy, "#ffd166", 2.6); etX(x, "b", 68, (CY + hy) / 2 + 6, "#ffd166", "left", ITX); }
    linie(x, W - 20 - 50 * k, HP - 16, W - 20, HP - 16, "#fff", 4); etX(x, "50" + LX([" fm", " фм", " fm"]), W - 20 - 25 * k, HP - 24, "#fff", "center", INX(12, 800)); x.restore(); G.des();
    Z.r.t.textContent = fx(th, th < 10 ? 1 : 0) + "°"; Z.r.r.textContent = fx(rm, 0) + LX([" fm", " фм", " fm"]); Z.r.z.textContent = "+" + z + "e";
    Z.spune(iz === 0 && Math.abs(b) < 60 ? ["<b>Nucleul de aluminiu are sarcina de 6 ori mai mică decât cel de aur și deviază mai slab.</b> Din astfel de comparații s-a văzut că sarcina nucleului este chiar numărul de ordine din tabelul periodic.", "<b>Заряд ядра алюминия в 6 раз меньше, чем у золота, и отклоняет оно слабее.</b> Такие сравнения показали, что заряд ядра равен порядковому номеру в таблице Менделеева.", "<b>The aluminium nucleus has a charge 6 times smaller than that of gold and bends less.</b> Such comparisons showed that the charge of the nucleus is the atomic number in the periodic table."]
      : Math.abs(b) < 3 ? ["<b>Lovitură frontală: particula se oprește o clipă, apoi este aruncată înapoi.</b> Distanța la care se oprește a dat prima estimare a mărimii nucleului: sub 10⁻¹³ m, pe când atomul are 10⁻¹⁰ m.", "<b>Лобовое столкновение: частица на миг останавливается и отлетает назад.</b> Расстояние остановки дало первую оценку размера ядра: меньше 10⁻¹³ м, тогда как атом — 10⁻¹⁰ м.", "<b>A head-on hit: the particle stops for a moment and is thrown back.</b> The distance at which it stops gave the first estimate of the size of the nucleus: below 10⁻¹³ m, while the atom is 10⁻¹⁰ m."]
      : Math.abs(b) < 45 ? ["<b>Trece aproape și este respinsă puternic: și ea, și nucleul au sarcină pozitivă.</b> Mărește energia: o particulă mai rapidă deviază mai puțin.", "<b>Она проходит близко и сильно отталкивается: и у неё, и у ядра положительный заряд.</b> Увеличь энергию: быстрая частица отклоняется меньше.", "<b>It passes close and is strongly repelled: both it and the nucleus are positive.</b> Increase the energy: a faster particle bends less."]
      : ["<b>La distanță mai mare devierea scade.</b> La scara acestui desen atomul întreg ar avea zeci de metri, deci aproape toate particulele trec mult mai departe decât aici.", "<b>На большем расстоянии отклонение уменьшается.</b> В масштабе этого рисунка весь атом был бы размером в десятки метров, поэтому почти все частицы проходят намного дальше, чем здесь.", "<b>At a larger distance the deflection gets smaller.</b> On the scale of this drawing the whole atom would be tens of metres wide, so almost all the particles pass much farther away than here."]);
  });
};

/* ---------- 6.3 Atomul lui Bohr ---------- */
const EB6 = (n) => -13.6 / n / n, cul6 = (nm) => (nm < 385 ? "176,132,255" : nm > 775 ? "214,84,64" : col5(nm).join(","));
S.bohrU = (el) => {
  const Z = schela(el, { t: ["Simulare: atomul de hidrogen după Bohr", "Симуляция: атом водорода по Бору", "Simulation: the hydrogen atom according to Bohr"],
    i: ["Trage electronul pe altă orbită sau atinge un nivel din dreapta. Liniile emise se adună în spectrul de jos.", "Перетащи электрон на другую орбиту или коснись уровня справа. Испущенные линии собираются в спектре внизу.", "Drag the electron to another orbit or tap a level on the right. The emitted lines gather in the spectrum below."],
    alt: ["Atomul de hidrogen cu cinci orbite și schema nivelurilor energetice", "Атом водорода с пятью орбитами и схема уровней энергии", "The hydrogen atom with five orbits and the energy level diagram"], H: 440, panou: 330,
    pasi: [["1. Salt 3 → 2", "1. Переход 3 → 2", "1. Jump 3 → 2"], ["2. Salt 4 → 2", "2. Переход 4 → 2", "2. Jump 4 → 2"], ["3. Salt 2 → 1", "3. Переход 2 → 1", "3. Jump 2 → 1"], ["4. Absorbție 1 → 3", "4. Поглощение 1 → 3", "4. Absorption 1 → 3"]],
    rd: [["t", ["Saltul", "Переход", "The jump"]], ["e", ["Energia fotonului", "Энергия фотона", "Photon energy"]], ["l", ["Lungimea de undă", "Длина волны", "Wavelength"]]],
    ctl: rng("n", LX(["Orbita (n)", "Орбита (n)", "Orbit (n)"]), 1, 5, 1, 3) });
  const { x, C, mic } = Z; Z.P.c.style.maxHeight = "none"; const CX = 194, CY = 176, RO = [0, 9, 28, 60, 104, 160]; let n = 3, r = RO[3], f = 0, ev = null, fot = [], lin = [], coada = [], tr = null, pau = 0;
  const salt = (m) => { if (m === n) return; const a = n; n = m; Z.pune("n", m); const E = Math.abs(EB6(a) - EB6(m)), l = 1240 / E, em = m < a; ev = { a, b: m, E, l, em }; if (em) { fot.push([RO[a] * 0.7 + 8, Math.random() * PI2, 1, l, 0]); if (l > 390 && l < 720 && !lin.some((q) => Math.abs(q[0] - l) < 2)) lin.push([l, 1]); } else fot.push([190, f, -1, l, 0]); };
  Z.g("n").addEventListener("input", () => { coada = []; salt(Z.v("n")); }); Z.pas((p) => { const [a, b] = [[3, 2], [4, 2], [2, 1], [1, 3]][p]; coada = []; fot = []; n = a; r = RO[a]; Z.pune("n", a); ev = null; coada = [b]; pau = 0.6; });
  const niv = (i) => 52 + (mic ? 250 : 340) * (1 - (EB6(i) + 13.6) / 13.6); tragere(Z.P, { start: (a, b) => { const d = Math.hypot(a - CX, b - CY); if ((mic || a < 388) && d < 178 && b < 356) { tr = "o"; return true; } const [u, w] = Z.inPanou(a, b); if (u > 0 && w > 30 && (mic ? b > 440 : a > 394)) { let q = 1; for (let i = 1; i < 6; i++) if (Math.abs(niv(i) - w) < Math.abs(niv(q) - w)) q = i; coada = []; salt(q); tr = "n"; return true; } return false; }, muta: (a, b) => { if (tr !== "o") return; coada = []; const d = Math.hypot(a - CX, b - CY); f = Math.atan2(b - CY, a - CX); let q = 1; for (let i = 1; i < 6; i++) if (Math.abs(RO[i] - d) < Math.abs(RO[q] - d)) q = i; salt(q); }, lasa: () => { tr = null; } });
  return bucla(Z.P.c, (dt) => {
    if (coada.length) { pau -= dt; if (pau <= 0) salt(coada.shift()); } r += (RO[n] - r) * Math.min(1, dt * 9); if (tr !== "o") f += dt * 5.2 / Math.pow(n, 1.2); Z.val("n", String(n)); x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createRadialGradient(CX, CY, 10, CX, CY, 230); g0.addColorStop(0, "#14233f"); g0.addColorStop(1, "#070b16"); cutieR(x, 4, 4, 380, 350, 14, g0, C.line); x.save(); x.beginPath(); x.roundRect(4, 4, 380, 350, 14); x.clip();
    for (let i = 1; i < 6; i++) { x.strokeStyle = i === n ? "#7cc4ff" : "rgba(140,165,210,.38)"; x.lineWidth = i === n ? 2.4 : 1.4; x.beginPath(); x.arc(CX, CY, RO[i], 0, PI2); x.stroke(); if (i > 1) etX(x, "n=" + i, CX + RO[i] * 0.7071 + 3, CY + RO[i] * 0.7071 + 10, i === n ? "#cfe6ff" : "#8ea3c4", "left", INX(11.5, 800)); } { const g = x.createRadialGradient(CX, CY, 0, CX, CY, 20); g.addColorStop(0, "rgba(255,120,90,.8)"); g.addColorStop(1, "rgba(255,120,90,0)"); x.fillStyle = g; x.fillRect(CX - 20, CY - 20, 40, 40); sfera(x, CX, CY, 3, "#fff", "#e2553f"); }
    for (let i = 14; i > 0; i--) { const a = f - i * 0.06; disc(x, CX + Math.cos(a) * r, CY + Math.sin(a) * r, 4.5 * (1 - i / 15), `rgba(124,196,255,${0.35 * (1 - i / 15)})`); } const ex = CX + Math.cos(f) * r, ey = CY + Math.sin(f) * r; foton4(x, ex, ey, n === 1 ? 2.4 : 5, "124,196,255"); sfera(x, ex, ey, n === 1 ? 3.6 : 6.5, "#fff", "#3b8be8");
    fot = fot.filter((q) => { q[0] += q[2] * dt * (q[2] > 0 ? 170 : 330); q[4] += dt * 14; if (q[0] > 250 || (q[2] < 0 && q[0] < r)) return false; foton6(x, CX + Math.cos(q[1]) * q[0], CY + Math.sin(q[1]) * q[0], q[1] + (q[2] < 0 ? Math.PI : 0), 46, cul6(q[3]), q[4], 7, 3); return true; }); etX(x, LX(["nucleu +e", "ядро +e", "nucleus +e"]), 14, 26, "#ffb4a6", "left", INX(12, 800)); etX(x, LX(["electron −e", "электрон −e", "electron −e"]), 374, 26, "#9fd0ff", "right", INX(12, 800)); x.restore();
    text(x, LX(["Spectrul obținut până acum", "Спектр, полученный до сих пор", "The spectrum obtained so far"]), 12, 376, "#cfdcf5", "left", INX(12.5, 800)); cutieR(x, 8, 384, 372, 34, 5, "#0f172a", "#50648c"); banda6(x, 12, 388, 364, 26, lin, "e"); for (const v of [400, 500, 600, 700]) text(x, v + (v === 700 ? UNM5 : ""), Math.min(364, XN6(12, 364, v)), 434, C.muted, "center", INX(11, 700));
    Z.panou(["Nivelurile de energie", "Уровни энергии", "Energy levels"], (x, w, h) => { const A = 58, B = w - 74; for (let i = 1; i < 6; i++) { const y = niv(i); linie(x, A, y, B, y, i === n ? "#7cc4ff" : "#8ea3c4", i === n ? 4 : 2); if (i < 5) { text(x, "n=" + i, A - 8, y + 5, i === n ? "#cfe6ff" : "#cfdcf5", "right", INX(12, 800)); text(x, fx(EB6(i), 2).replace("-", "−") + UE, B + 6, y + 5, "#cfdcf5", "left", INX(11, 700)); } else text(x, "n=5", A - 8, y - 2, i === n ? "#cfe6ff" : "#cfdcf5", "right", INX(11, 800)); } linie(x, A, niv(1e6), B, niv(1e6), "rgba(255,255,255,.4)", 1.3, true); if (ev) { const X = (A + B) / 2 - 10, c = `rgb(${cul6(ev.l)})`; sageata(x, X, niv(ev.a), X, niv(ev.b), c, 5); etX(x, fx(ev.E, 2) + UE, X + 14, (niv(ev.a) + niv(ev.b)) / 2 + 5, "#fff", "left", INX(12.5, 800)); } disc(x, A + 16, niv(n), 7, "#3b8be8"); disc(x, A + 14, niv(n) - 2, 2.4, "#fff"); });
    Z.r.t.textContent = ev ? ev.a + " → " + ev.b : "—"; Z.r.e.textContent = ev ? fx(ev.E, 2) + UE : "—"; Z.r.l.textContent = ev ? fx(ev.l, 0) + UNM5 + (ev.l < 385 ? " (UV)" : ev.l > 775 ? LX([" (IR)", " (ИК)", " (IR)"]) : "") : "—";
    Z.spune(!ev ? ["<b>Pe orbita lui electronul se rotește fără să emită nimic: este primul postulat.</b> Mută-l pe altă orbită.", "<b>На своей орбите электрон вращается, ничего не излучая: это первый постулат.</b> Перемести его на другую орбиту.", "<b>On its orbit the electron goes round without giving off anything: this is the first postulate.</b> Move it to another orbit."]
      : !ev.em ? ["<b>Ca să urce, electronul absoarbe un foton cu energia exact egală cu diferența dintre niveluri.</b> Un foton cu altă energie trece pe lângă atom, ca și cum acesta n-ar exista.", "<b>Чтобы подняться, электрон поглощает фотон с энергией, точно равной разности уровней.</b> Фотон другой энергии проходит мимо, словно атома нет.", "<b>To go up, the electron absorbs a photon whose energy is exactly equal to the difference between the levels.</b> A photon of another energy passes by as if the atom did not exist."]
      : ev.b === 2 ? ["<b>Coborârea pe nivelul 2 dă linii vizibile: seria Balmer.</b> 3 → 2 este linia roșie, 4 → 2 cea albastră, 5 → 2 cea violetă. Adună-le pe toate în spectrul de jos.", "<b>Переходы на уровень 2 дают видимые линии: серию Бальмера.</b> 3 → 2 — красная линия, 4 → 2 — голубая, 5 → 2 — фиолетовая. Собери их все в спектре внизу.", "<b>Falling to level 2 gives visible lines: the Balmer series.</b> 3 → 2 is the red line, 4 → 2 the blue one, 5 → 2 the violet one. Collect them all in the spectrum below."]
      : ev.b === 1 ? ["<b>Salturile pe nivelul 1 sunt cele mai mari: fotonii sunt ultravioleți (seria Lyman).</b> Ochiul nu îi vede, dar o placă fotografică da.", "<b>Переходы на уровень 1 самые большие: фотоны ультрафиолетовые (серия Лаймана).</b> Глаз их не видит, а фотопластинка видит.", "<b>The jumps to level 1 are the largest: the photons are ultraviolet (the Lyman series).</b> The eye does not see them, but a photographic plate does."]
      : ["<b>Salturile pe nivelul 3 sau 4 sunt mici: fotonii sunt infraroșii.</b> Seria care se termină pe nivelul 3 se numește seria Paschen.", "<b>Переходы на уровень 3 или 4 малы: фотоны инфракрасные.</b> Серия, заканчивающаяся на уровне 3, называется серией Пашена.", "<b>The jumps to level 3 or 4 are small: the photons are infrared.</b> The series that ends on level 3 is called the Paschen series."]);
  });
};

/* ---------- 6.3 Fotonul potrivit ---------- */
S.absorbU = (el) => {
  const Z = schela(el, { t: ["Simulare: ce foton primește atomul", "Симуляция: какой фотон принимает атом", "Simulation: which photon the atom accepts"],
    i: ["Trage vârful săgeții din dreapta: îi schimbi energia fotonului. Găsește energiile pe care atomul le acceptă.", "Тяни вершину стрелки справа: так меняется энергия фотона. Найди энергии, которые атом принимает.", "Drag the tip of the arrow on the right: you change the photon energy. Find the energies that the atom accepts."],
    alt: ["Fotoni trimiși spre un atom de hidrogen aflat în starea fundamentală", "Фотоны летят к атому водорода в основном состоянии", "Photons sent to a hydrogen atom in the ground state"], H: 344, panou: 344,
    pasi: [["1. 9,0 eV", "1. 9,0 эВ", "1. 9.0 eV"], ["2. 10,2 eV", "2. 10,2 эВ", "2. 10.2 eV"], ["3. 12,09 eV", "3. 12,09 эВ", "3. 12.09 eV"], ["4. 15 eV", "4. 15 эВ", "4. 15 eV"]],
    rd: [["l", ["Lungimea de undă", "Длина волны", "Wavelength"]], ["r", ["Ce face atomul", "Что делает атом", "What the atom does"]], ["k", ["Energia rămasă electronului", "Остаток энергии электрона", "Energy left to the electron"]]],
    ctl: rng("e", LX(["Energia fotonului, eV", "Энергия фотона, эВ", "Photon energy, eV"]), 1, 16, 0.01, 9) });
  const { x, C, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, CX = 212, CY = 150, RO = [0, 26, 62, 104], NV = [[2, 10.2], [3, 12.09], [4, 12.75], [5, 13.06]]; let s = 0, st = "z", r = 26, f = 0, tE = 0, esc = 0; Z.pas((p) => { T.v = [9, 10.2, 12.09, 15][p]; s = 0; st = "z"; }); Z.g("e").addEventListener("input", () => { T.v = null; }); const G = glisX(Z, 26, 326, 336, "e", (v) => LX(["energia fotonului: ", "энергия фотона: ", "photon energy: "]) + fx(v, 2) + UE, "#c4a8ff"), y0 = () => (mic ? 316 : 296), Y = (e) => y0() - e / 16 * 250; let pr = null;
  tragere(Z.P, { start: (a, b) => { if (G.prins(a, b)) { pr = "g"; return true; } const [u] = Z.inPanou(a, b); pr = mic ? b > 350 : u > 0; return pr; }, muta: (a, b) => { if (pr === "g") return G.trage(a); T.v = null; let e = Math.max(1, Math.min(16, (y0() - Z.inPanou(a, b)[1]) / 250 * 16)); for (const [, q] of NV) if (Math.abs(q - e) < 0.12) e = q; Z.pune("e", e); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "e", T, dt, 9); const e = Z.v("e"), hit = NV.find((q) => Math.abs(q[1] - e) < 0.025), ion = e >= 13.6, l = 1240 / e, c = cul6(l), gata = T.v === null; Z.val("e", fx(e, 2)); f += dt * 3.6; s += dt; const XF = -20 + s * 190; const R0 = hit ? RO[Math.min(3, hit[0])] : 26; if (st === "z" && gata && XF > CX - 40 && (hit || ion)) { st = ion ? "i" : "e"; tE = 0; } if (st !== "z") { tE += dt; if (st === "i") { esc = 26 + tE * (120 + 60 * Math.sqrt(e - 13.6)); } } if (s > (st === "z" ? 2.6 : 3.4)) { s = 0; st = "z"; } r += ((st === "e" && tE < 1.5 ? R0 : 26) - r) * Math.min(1, dt * 9);
    x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createRadialGradient(CX, CY, 10, CX, CY, 230); g0.addColorStop(0, "#14233f"); g0.addColorStop(1, "#070b16"); cutieR(x, 4, 4, 380, 290, 14, g0, C.line); x.save(); x.beginPath(); x.roundRect(4, 4, 380, 290, 14); x.clip(); for (let i = 1; i < 4; i++) { x.strokeStyle = i === 1 ? "#7cc4ff" : "rgba(140,165,210,.4)"; x.lineWidth = 1.8; x.beginPath(); x.arc(CX, CY, RO[i], 0, PI2); x.stroke(); etX(x, i === 3 ? "n=3…" : "n=" + i, CX + RO[i] * 0.7071 + 3, CY + RO[i] * 0.7071 + 10, "#a9bcdc", "left", INX(11, 800)); } foton4(x, CX, CY, 5, "255,120,90"); sfera(x, CX, CY, 6, "#fff", "#e2553f");
    if (st === "i") { const a = 0.55; if (esc < 260) { foton4(x, CX + esc * Math.cos(a), CY - esc * Math.sin(a), 5, "124,196,255"); sfera(x, CX + esc * Math.cos(a), CY - esc * Math.sin(a), 7, "#fff", "#3b8be8"); } etX(x, LX(["ion H⁺", "ион H⁺", "H⁺ ion"]), CX, CY - 34, "#ffb4a6", "center", INX(12.5, 800)); } else { foton4(x, CX + Math.cos(f) * r, CY + Math.sin(f) * r, 5, "124,196,255"); sfera(x, CX + Math.cos(f) * r, CY + Math.sin(f) * r, 7, "#fff", "#3b8be8"); } if (st === "z") foton6(x, XF, CY - (hit || ion ? 0 : 0), 0, 50, c, s * 14, 7, 3); else if (st === "e" && tE > 1.5) { const d = (tE - 1.5) * 190; foton6(x, CX - 0.6 * d, CY - 0.8 * d, Math.atan2(-0.8, -0.6), 46, c, s * 14, 7, 3); } etX(x, l < 385 ? LX(["foton ultraviolet", "ультрафиолетовый фотон", "ultraviolet photon"]) : l > 775 ? LX(["foton infraroșu", "инфракрасный фотон", "infrared photon"]) : LX(["foton vizibil", "видимый фотон", "visible photon"]), 14, 28, `rgb(${c})`, "left", INX(13, 800)); x.restore(); G.des();
    Z.panou(["Atomul în starea fundamentală", "Атом в основном состоянии", "The atom in the ground state"], (x, w, h) => { const A = 46, B = w - 62; const gz = x.createLinearGradient(0, Y(16), 0, Y(13.6)); gz.addColorStop(0, "rgba(255,155,143,.05)"); gz.addColorStop(1, "rgba(255,155,143,.30)"); x.fillStyle = gz; x.fillRect(A, Y(16), B - A, Y(13.6) - Y(16)); text(x, LX(["electron liber", "свободный электрон", "free electron"]), B - 2, Y(14.5), "#ffb4a6", "right", INX(9.5, 700)); linie(x, A, Y(0), B, Y(0), "#7cc4ff", 4); text(x, "n=1", A - 6, Y(0) + 5, "#cfe6ff", "right", INX(12, 800)); text(x, "0", B + 6, Y(0) + 4, "#cfdcf5", "left", INX(11, 700)); for (const [n, q] of NV) { const y = Y(q), ac = hit && hit[0] === n; linie(x, A, y, B, y, ac ? "#5fe39a" : "#8ea3c4", ac ? 4 : 2); if (n < 4) { text(x, "n=" + n, A - 6, y + 5, "#cfdcf5", "right", INX(12, 800)); text(x, fx(q, 2), B + 6, y + 5, "#cfdcf5", "left", INX(11, 700)); } } linie(x, A, Y(13.6), B, Y(13.6), "#ff9b8f", 2, true); text(x, fx(13.6, 1), B + 6, Y(13.6) - 1, "#ffb4a6", "left", INX(11, 700)); const X = A + 20; sageata(x, X, Y(0), X, Y(e), hit ? "#5fe39a" : ion ? "#ff9b8f" : `rgb(${c})`, 5); disc(x, X, Y(e), 10, "rgba(255,255,255,.22)"); disc(x, X, Y(e), 4, "#fff"); etX(x, fx(e, 2) + UE, X + 14, Math.max(Y(13.6) + 40, Y(e / 2)), "#fff", "left", INX(12.5, 800)); });
    Z.r.l.textContent = fx(l, 0) + UNM5; Z.r.r.textContent = LX(ion ? ["se ionizează", "ионизуется", "it is ionized"] : hit ? ["urcă pe n = " + hit[0], "переходит на n = " + hit[0], "goes up to n = " + hit[0]] : ["nimic", "ничего", "nothing"]); Z.r.k.textContent = ion ? fx(e - 13.6, 2) + UE : "—";
    Z.spune(ion ? ["<b>Peste 13,6 eV electronul este smuls din atom: acesta se ionizează.</b> Ce rămâne din energia fotonului devine energie cinetică, ca la efectul fotoelectric.", "<b>Выше 13,6 эВ электрон вырывается из атома: атом ионизуется.</b> Остаток энергии фотона становится кинетической энергией, как при фотоэффекте.", "<b>Above 13.6 eV the electron is torn out of the atom: the atom is ionized.</b> What is left of the photon energy becomes kinetic energy, as in the photoelectric effect."]
      : hit ? ["<b>Energia se potrivește exact cu un nivel: fotonul este absorbit.</b> După o clipă (circa 10⁻⁸ s) atomul revine și emite un foton, de obicei în altă direcție. De aceea apare o linie neagră în spectrul de absorbție.", "<b>Энергия точно совпала с уровнем: фотон поглощён.</b> Через миг (около 10⁻⁸ с) атом возвращается и испускает фотон, обычно в другую сторону. Поэтому в спектре поглощения появляется тёмная линия.", "<b>The energy fits a level exactly: the photon is absorbed.</b> A moment later (about 10⁻⁸ s) the atom returns and gives off a photon, usually in another direction. That is why a dark line appears in the absorption spectrum."]
      : ["<b>Fotonul trece mai departe: nu există niciun nivel la această energie.</b> Nu contează că energia este mare, ci că trebuie să se potrivească. Încearcă 10,2 eV.", "<b>Фотон летит дальше: при такой энергии нет ни одного уровня.</b> Важна не величина энергии, а точное совпадение. Попробуй 10,2 эВ.", "<b>The photon goes on: there is no level at this energy.</b> What matters is not that the energy is large but that it fits. Try 10.2 eV."]);
  });
};

/* ---------- 6.3 Unda electronului pe orbită (profil real) ---------- */
S.orbitaU = (el) => {
  const Z = schela(el, { t: ["Simulare: de ce numai anumite orbite", "Симуляция: почему только некоторые орбиты", "Simulation: why only certain orbits"],
    i: ["Trage electronul mai aproape sau mai departe de nucleu. Unda lui trebuie să se închidă perfect.", "Тяни электрон ближе к ядру или дальше от него. Его волна должна точно замкнуться.", "Drag the electron closer to the nucleus or farther away. Its wave must close up perfectly."],
    alt: ["Unda de Broglie a electronului înfășurată pe orbită", "Волна де Бройля электрона, намотанная на орбиту", "The de Broglie wave of the electron wrapped round the orbit"], H: 400, panou: 220,
    pasi: [["1. Orbita n = 1", "1. Орбита n = 1", "1. Orbit n = 1"], ["2. Între orbite", "2. Между орбитами", "2. Between orbits"], ["3. Orbita n = 3", "3. Орбита n = 3", "3. Orbit n = 3"], ["4. Orbita n = 5", "4. Орбита n = 5", "4. Orbit n = 5"]],
    rd: [["r", ["Raza orbitei", "Радиус орбиты", "Radius of the orbit"]], ["l", ["Unda electronului λ", "Волна электрона λ", "Wave of the electron λ"]], ["n", ["Câte unde încap: 2πr/λ", "Сколько волн: 2πr/λ", "Waves that fit: 2πr/λ"]]],
    ctl: rng("n", LX(["Câte unde încap pe orbită", "Сколько волн помещается", "Waves that fit on the orbit"]), 1, 6, 0.01, 1) });
  const { x, C, mic } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }, CX = 194, CY = 200, RD = (n) => 44 + (n - 1) * 24; let t = 0; Z.pas((p) => { T.v = [1, 2.45, 3, 5][p]; }); Z.g("n").addEventListener("input", () => { T.v = null; });
  tragere(Z.P, { start: (a, b) => a < 388 && b < 400, muta: (a, b) => { T.v = null; let n = Math.max(1, Math.min(6, 1 + (Math.hypot(a - CX, b - CY) - 44) / 24)); const q = Math.round(n); if (Math.abs(n - q) < 0.09) n = q; Z.pune("n", n); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "n", T, dt, 2.4); t += dt; const n = Z.v("n"), r = 0.0529 * n * n, l = PI2 * r / n, R = RD(n), fr = Math.abs(n - Math.round(n)), ok = fr < 0.012, am = ok ? 17 : 12; Z.val("n", fx(n, 2)); x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createRadialGradient(CX, CY, 10, CX, CY, 240); g0.addColorStop(0, "#14233f"); g0.addColorStop(1, "#070b16"); cutieR(x, 4, 4, 380, 392, 14, g0, C.line); for (let i = 1; i < 7; i++) { x.strokeStyle = "rgba(140,165,210,.22)"; x.lineWidth = 1.2; x.setLineDash([3, 5]); x.beginPath(); x.arc(CX, CY, RD(i), 0, PI2); x.stroke(); x.setLineDash([]); } x.strokeStyle = "rgba(200,220,255,.55)"; x.lineWidth = 1.6; x.beginPath(); x.arc(CX, CY, R, 0, PI2); x.stroke(); foton4(x, CX, CY, 6, "255,120,90"); sfera(x, CX, CY, 7, "#fff", "#e2553f");
    const nt = ok ? 1 : 5; for (let k = nt - 1; k >= 0; k--) { x.strokeStyle = ok ? "#5fe39a" : `rgba(255,176,46,${k ? 0.24 : 1})`; x.lineWidth = k ? 1.8 : 3.4; if (ok) { x.shadowColor = "#5fe39a"; x.shadowBlur = 10; } x.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * PI2, q = R + am * Math.sin(n * (a + k * PI2) - t * 4); const X = CX + Math.cos(a) * q, Y = CY - Math.sin(a) * q; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.shadowBlur = 0; } if (!ok) { const q = R + am * Math.sin(n * PI2 - t * 4); disc(x, CX + q, CY, 6, "#ff6b5c"); { const q0 = R + am * Math.sin(-t * 4); disc(x, CX + q0, CY, 6, "#ff6b5c"); linie(x, CX + q, CY, CX + q0, CY, "#ff6b5c", 3); }; etX(x, LX(["nu se leagă", "не смыкается", "does not join up"]), Math.min(376, CX + R + 14), CY - 16, "#ff9b8f", CX + R > 280 ? "right" : "left", INX(12, 800)); }
    etX(x, ok ? "n = " + Math.round(n) : LX(["nu este orbită permisă", "запрещённая орбита", "not an allowed orbit"]), 16, 30, ok ? "#5fe39a" : "#ff9b8f", "left", INX(15, 900));
    Z.panou(["Unda după mai multe ture", "Волна после многих оборотов", "The wave after many turns"], (x, w, h) => { const X0 = 30, L = w - 46, y0 = h - 46, A = h - 108, X = (v) => X0 + (v - 0.8) / 5.4 * L, F = (v) => { const q = Math.sin(Math.PI * v); return Math.abs(q) < 1e-3 ? 1 : Math.min(1, 1 / (12 * Math.abs(q))); }; sageata(x, X0, y0, X0 + L + 8, y0, "#fff", 2); sageata(x, X0, y0, X0, y0 - A - 18, "#fff", 2); text(x, LX(["amplitudinea", "амплитуда", "amplitude"]), X0 + 8, y0 - A - 10, "#fff", "left", INX(11.5, 700)); x.strokeStyle = "#7cc4ff"; x.lineWidth = 2.6; x.beginPath(); for (let i = 0; i <= 420; i++) { const v = 0.8 + 5.4 * i / 420, y = y0 - F(v) * A; i ? x.lineTo(X(v), y) : x.moveTo(X(v), y); } x.stroke(); for (let i = 1; i < 7; i++) text(x, String(i), X(i), y0 + 18, C.muted, "center", INX(12, 800)); text(x, "2πr/λ", X0 + L + 6, y0 + 36, "#fff", "right", INX(12.5, 800)); disc(x, X(n), y0 - F(n) * A, 8, "#fff"); disc(x, X(n), y0 - F(n) * A, 5, ok ? "#22c55e" : "#ff8a3c"); });
    Z.r.r.textContent = fx(r, 3) + UNM5; Z.r.l.textContent = fx(l, 3) + UNM5; Z.r.n.textContent = fx(n, 2);
    Z.spune(ok ? ["<b>Pe orbită încape un număr întreg de unde: capătul undei se leagă de început, iar unda se întărește singură.</b> Aceasta este o orbită staționară: 2πr = nλ. Este regula lui Bohr, explicată de de Broglie.", "<b>На орбите помещается целое число волн: конец волны смыкается с началом, и она усиливает сама себя.</b> Это стационарная орбита: 2πr = nλ. Правило Бора, объяснённое де Бройлем.", "<b>A whole number of waves fits on the orbit: the end of the wave joins the beginning and the wave reinforces itself.</b> This is a stationary orbit: 2πr = nλ. It is Bohr's rule, explained by de Broglie."]
      : ["<b>Unda nu se închide: la fiecare tură vine cu altă fază și se stinge singură.</b> Electronul nu poate rămâne aici. Trage-l până la cel mai apropiat număr întreg.", "<b>Волна не замыкается: на каждом обороте приходит в другой фазе и гасит сама себя.</b> Электрон не может здесь оставаться. Перетащи его к ближайшему целому числу.", "<b>The wave does not close up: on each turn it arrives with a different phase and cancels itself out.</b> The electron cannot stay here. Drag it to the nearest whole number."]);
  });
};

/* ---------- 6.4 Absorbție, emisie spontană, emisie stimulată (profil real) ---------- */
S.emisieU = (el) => {
  const Z = schela(el, { t: ["Simulare: un foton face altul la fel", "Симуляция: один фотон рождает такой же", "Simulation: one photon makes another just like it"],
    i: ["Atinge un atom ca să-l exciți sau să-l liniștești. Atinge lampa din stânga ca să trimiți un foton.", "Коснись атома, чтобы возбудить или успокоить его. Коснись лампы слева, чтобы послать фотон.", "Tap an atom to excite it or calm it down. Tap the lamp on the left to send a photon."],
    alt: ["Atomi în stare fundamentală sau excitată și fotoni care trec printre ei", "Атомы в основном или возбуждённом состоянии и летящие между ними фотоны", "Atoms in the ground or excited state and photons passing among them"], H: 372,
    pasi: [["1. Absorbția", "1. Поглощение", "1. Absorption"], ["2. Emisia spontană", "2. Спонтанное излучение", "2. Spontaneous emission"], ["3. Emisia stimulată", "3. Вынужденное излучение", "3. Stimulated emission"], ["4. Jumătate excitați", "4. Половина возбуждена", "4. Half excited"]],
    rd: [["i", ["Fotoni trimiși", "Послано фотонов", "Photons sent"]], ["o", ["Fotoni ieșiți prin dreapta", "Вышло справа", "Photons out on the right"]], ["e", ["Atomi excitați", "Возбуждённых атомов", "Excited atoms"]]],
    ctl: `<button class="btn" data-k="foc">${LX(["Trimite un foton", "Послать фотон", "Send a photon"])}</button>` + rng("p", LX(["Excită atomii, %", "Возбудить атомы, %", "Excite the atoms, %"]), 0, 100, 1, 0) });
  const { x, C, W, H, mic } = Z; Z.P.c.style.maxHeight = "none"; const NX = mic ? 6 : 9, NY = 4, X0 = mic ? 92 : 128, DX = (W - X0 - 62) / (NX - 1), YA = 62, DY = 62, AT = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) AT.push({ x: X0 + i * DX, y: YA + j * DY, e: 0, g: 0 }); let F = [], ni = 0, no = 0, mod = 0, tt = 0, sp = 0;
  const pune = (p) => { const k = Math.round(p / 100 * AT.length), o = AT.map((_, i) => i).sort((a, b) => ((a * 7919) % 31) - ((b * 7919) % 31)); AT.forEach((a) => (a.e = 0)); o.slice(0, k).forEach((i) => (AT[i].e = 1)); }, foc = (j) => { ni++; F.push({ x: 56, y: YA + (j === undefined ? Math.floor(Math.random() * NY) : j) * DY, a: 0, u: -1 }); };
  Z.g("p").addEventListener("input", () => { mod = 0; pune(Z.v("p")); }); Z.g("foc").onclick = () => foc(); Z.pas((p) => { F = []; ni = no = 0; mod = p; const v = [0, 100, 100, 50][p]; Z.pune("p", v); pune(v); sp = 0.5; if (p !== 1) [1, 2].slice(0, p === 2 ? 1 : 2).forEach((j) => foc(j)); });
  tragere(Z.P, { start: (a, b) => { if (a < 70 && b < 330) { foc(Math.max(0, Math.min(NY - 1, Math.round((b - YA) / DY)))); return true; } const q = AT.find((t) => Math.hypot(t.x - a, t.y - b) < 24); if (q) { q.e = 1 - q.e; q.g = 1; return true; } return false; }, muta: () => {}, lasa: () => {} });
  const RSU = "255,72,72"; return bucla(Z.P.c, (dt) => {
    tt += dt; const ex = AT.filter((a) => a.e).length; Z.val("p", Math.round(ex / AT.length * 100) + ""); if (mod === 1 && ex) { sp -= dt; if (sp <= 0) { sp = 0.22 + Math.random() * 0.4; const l = AT.filter((a) => a.e), q = l[Math.floor(Math.random() * l.length)]; q.e = 0; q.g = 1; F.push({ x: q.x, y: q.y, a: Math.random() * PI2, u: AT.indexOf(q), s: 1 }); } }
    x.clearRect(0, 0, W, H); const g0 = x.createLinearGradient(0, 0, W, 0); g0.addColorStop(0, "#0a1020"); g0.addColorStop(1, "#1a1830"); cutieR(x, 0, 0, W, 312, 12, g0, null); cutieR(x, X0 - 30, 26, W - X0 + 14, YA + 3 * DY, 12, "rgba(255,120,150,.06)", "rgba(255,150,170,.35)");
    /* lampa */ const gl = x.createLinearGradient(0, 40, 0, 270); gl.addColorStop(0, "#475569"); gl.addColorStop(0.3, "#cbd5e1"); gl.addColorStop(1, "#334155"); cutieR(x, 10, 40, 34, 230, 7, gl, "#1e293b"); for (let j = 0; j < NY; j++) { cutieR(x, 44, YA + j * DY - 7, 9, 14, 3, "#0f172a", "#64748b"); disc(x, 27, YA + j * DY, 6, "#ff5252"); }
    F = F.filter((f) => { f.x += Math.cos(f.a) * 175 * dt; f.y += Math.sin(f.a) * 175 * dt; for (let i = 0; i < AT.length; i++) { const a = AT[i]; if (i === f.u || a.r > 0 || Math.hypot(a.x - f.x, a.y - f.y) > 7) continue; a.r = 0.7; f.u = i; if (a.e) { a.e = 0; a.g = 1; F2.push({ x: f.x - 4, y: f.y, o: (Math.random() - 0.5) * 40, a: f.a, u: i }); } else if (!f.lib) { a.e = 1; a.g = 1; return false; } } if (f.x > W + 20) { if (Math.abs(Math.sin(f.a)) < 0.05) no++; return false; } return f.x > -30 && f.y > -30 && f.y < 342; }); F.push(...F2); F2.length = 0;
    AT.forEach((a) => { a.g = Math.max(0, a.g - dt * 2.4); a.r = Math.max(0, (a.r || 0) - dt); const v = a.e ? Math.sin(tt * 11 + a.x) * 1.4 : 0; if (a.e) foton4(x, a.x, a.y, 8, "255,120,90"); sfera(x, a.x, a.y, 11 + v + a.g * 4, "#fff", a.e ? "#ff6a3d" : "#4b6a9c"); linie(x, a.x + 16, a.y + 9, a.x + 28, a.y + 9, "#8ea3c4", 2); linie(x, a.x + 16, a.y - 9, a.x + 28, a.y - 9, "#8ea3c4", 2); disc(x, a.x + 22, a.y + (a.e ? -12.5 : 5.5), 3.4, "#7cc4ff"); }); x.save(); x.beginPath(); x.rect(0, 0, W, 312); x.clip(); F.forEach((f) => foton6(x, f.x, f.y + (f.o || 0), f.a, 34, RSU, tt * 16 - f.x * 0.2 * 0, 5, 2.6)); x.restore();
    const yL = 340; sfera(x, 24, yL, 9, "#fff", "#4b6a9c"); text(x, LX(["stare fundamentală", "основное состояние", "ground state"]), 40, yL + 5, C.ink, "left", INX(mic ? 11 : 12.5, 700)); const x2 = mic ? 200 : 230; sfera(x, x2, yL, 9, "#fff", "#ff6a3d"); text(x, LX(["stare excitată", "возбуждённое состояние", "excited state"]), x2 + 16, yL + 5, C.ink, "left", INX(mic ? 11 : 12.5, 700));
    Z.r.i.textContent = String(ni); Z.r.o.textContent = String(no); Z.r.e.textContent = ex + " / " + AT.length;
    Z.spune(mod === 1 ? ["<b>Atomii excitați revin singuri, la întâmplare, și trimit fotoni în toate direcțiile.</b> Aceasta este emisia spontană. Așa luminează becul, flacăra și Soarele.", "<b>Возбуждённые атомы возвращаются сами, случайно, и посылают фотоны во все стороны.</b> Это спонтанное излучение. Так светят лампа, пламя и Солнце.", "<b>The excited atoms return by themselves, at random, and send photons in all directions.</b> This is spontaneous emission. The bulb, the flame and the Sun shine in this way."]
      : no > ni ? ["<b>Au ieșit mai mulți fotoni decât au intrat: lumina s-a amplificat.</b> Fiecare atom excitat a adăugat un foton identic: aceeași direcție, aceeași frecvență, aceeași fază. Aceasta este emisia stimulată, inima laserului.", "<b>Вышло больше фотонов, чем вошло: свет усилился.</b> Каждый возбуждённый атом добавил такой же фотон: то же направление, та же частота, та же фаза. Это вынужденное излучение — сердце лазера.", "<b>More photons came out than went in: the light has been amplified.</b> Each excited atom added an identical photon: the same direction, frequency and phase. This is stimulated emission, the heart of the laser."]
      : ex > AT.length * 0.55 ? ["<b>Cei mai mulți atomi sunt excitați: inversiune de populație.</b> Trimite un foton și urmărește cum se înmulțește.", "<b>Большинство атомов возбуждено: инверсная населённость.</b> Пошли фотон и смотри, как он размножается.", "<b>Most of the atoms are excited: population inversion.</b> Send a photon and watch it multiply."]
      : ["<b>Un atom din starea fundamentală absoarbe fotonul și urcă pe nivelul excitat.</b> Când puțini atomi sunt excitați, lumina slăbește pe drum. Ca s-o amplifici, ai nevoie de mai mult de jumătate.", "<b>Атом в основном состоянии поглощает фотон и переходит на возбуждённый уровень.</b> Если возбуждённых мало, свет по пути слабеет. Чтобы его усилить, их должно быть больше половины.", "<b>An atom in the ground state absorbs the photon and goes up to the excited level.</b> When few atoms are excited, the light gets weaker on the way. To amplify it you need more than half."]);
  });
}; const F2 = [];

/* ---------- 6.4 Laserul cu rubin (profil real) ---------- */
S.rubinU = (el) => {
  const Z = schela(el, { t: ["Simulare: laserul cu rubin", "Симуляция: рубиновый лазер", "Simulation: the ruby laser"],
    i: ["Trage butonul ca să mărești energia lămpii. Atinge oglinda din dreapta ca s-o scoți sau s-o pui.", "Тяни кнопку, чтобы увеличить энергию лампы. Коснись правого зеркала, чтобы убрать или вернуть его.", "Drag the knob to increase the energy of the lamp. Tap the mirror on the right to remove it or put it back."],
    alt: ["Laser cu rubin: cristal roșu, lampă spirală, două oglinzi, și schema cu trei niveluri", "Рубиновый лазер: красный кристалл, спиральная лампа, два зеркала и схема трёх уровней", "A ruby laser: a red crystal, a spiral lamp, two mirrors, and the three-level diagram"], H: 330, panou: 250,
    pasi: [["1. Lampa stinsă", "1. Лампа выключена", "1. Lamp off"], ["2. Pompaj slab", "2. Слабая накачка", "2. Weak pumping"], ["3. Peste prag", "3. Выше порога", "3. Above the threshold"], ["4. Fără oglindă", "4. Без зеркала", "4. Without a mirror"]],
    rd: [["n", ["Atomi pe nivelul E₂", "Атомов на уровне E₂", "Atoms on level E₂"]], ["i", ["Inversiune", "Инверсия", "Inversion"]], ["f", ["Fasciculul laser", "Лазерный луч", "Laser beam"]]],
    ctl: rng("w", LX(["Energia lămpii, %", "Энергия лампы, %", "Energy of the lamp, %"]), 0, 100, 1, 0) + rng("o", LX(["Oglinda din dreapta", "Правое зеркало", "The mirror on the right"]), 0, 1, 1, 1) });
  const { x, C } = Z; Z.P.c.style.maxHeight = "none"; const T = { v: null }; let t = 2.1, n2 = 0.04, bl = 0, fa = 0, g3 = 0, tt = 0; Z.pas((p) => { T.v = [0, 38, 85, 85][p]; Z.pune("o", p === 3 ? 0 : 1); t = 1.9; n2 = 0.04; fa = 0; }); Z.g("w").addEventListener("input", () => { T.v = null; }); const w0 = 376, ih = w0 * 560 / 1200, IX0 = 6, IY = 28, P = (u, v) => [IX0 + u / 1200 * w0, IY + v / 1200 * w0], G = glisX(Z, 26, 306, 336, "w", (v) => LX(["energia lămpii: ", "энергия лампы: ", "energy of the lamp: "]) + v + "%", "#ffd166"); let pr = null;
  tragere(Z.P, { start: (a, b) => { pr = G.prins(a, b); if (pr) return true; const [mx, my] = P(987, 221); if (Math.abs(a - mx) < 26 && Math.abs(b - my) < 60) { Z.pune("o", 1 - Z.v("o")); return true; } return false; }, muta: (a) => { if (pr) G.trage(a); }, lasa: () => {} });
  return bucla(Z.P.c, (dt) => {
    spre(Z, "w", T, dt, 130); tt += dt; const w = Z.v("w"), og = Z.v("o") === 1; Z.val("w", String(w)); Z.val("o", LX(og ? ["pusă", "установлено", "in place"] : ["scoasă", "убрано", "removed"])); t += dt; if (t > 2.4 && T.v === null) { t = 0; if (w > 0) { bl = 1; g3 = 0.35 * w / 100; } } bl = Math.max(0, bl - dt * 3.4); if (t < 0.45 && w > 0) n2 = Math.min(0.9 * w / 100 + 0.04, n2 + dt * 2.4 * w / 100); g3 = Math.max(0, g3 - dt * 0.6); if (t > 0.6 && t < 1.6 && n2 > 0.5 && og) { fa = Math.min(1, fa + dt * 5); if (fa > 0.9) n2 = Math.max(0.5, n2 - dt * 0.75); } else { fa = Math.max(0, fa - dt * 3.5); if (t > 0.6) n2 = Math.max(0.04, n2 - dt * 0.35 * n2); }
    x.clearRect(0, 0, Z.W, Z.H); const g0 = x.createLinearGradient(0, 0, 0, 268); g0.addColorStop(0, "#0a0e1b"); g0.addColorStop(1, "#1a2138"); cutieR(x, 4, 4, 380, 268, 14, g0, C.line); x.save(); x.beginPath(); x.roundRect(4, 4, 380, 268, 14); x.clip(); ob4(x, "rubin6", IX0 + w0 / 2, IY + ih / 2, w0, ih); x.globalCompositeOperation = "lighter"; const L1 = masca6("rubin6b", "210,228,255"), L2 = masca6("rubin6r", "255,30,60"); if (L1 && bl > 0) { x.globalAlpha = Math.min(1, bl * (0.35 + 0.65 * w / 100) * 1.3); x.shadowColor = "#dbe8ff"; x.shadowBlur = 26; x.drawImage(L1, IX0, IY, w0, ih); x.shadowBlur = 0; const [cx, cy] = P(600, 250), g = x.createRadialGradient(cx, cy, 10, cx, cy, 170); g.addColorStop(0, "rgba(220,232,255,.75)"); g.addColorStop(1, "rgba(220,232,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 390, 272); } if (L2) { x.globalAlpha = Math.min(1, n2 * 0.75 + fa * 0.4); x.shadowColor = "#ff2846"; x.shadowBlur = 16; x.drawImage(L2, IX0, IY, w0, ih); x.shadowBlur = 0; } x.globalAlpha = 1;
    const A = P(212.8, 279.5), B = P(987.2, 221.6), E = P(1260, 201), D = P(877, 230), S0 = P(322, 271.5); if (fa > 0) { for (const [q, a] of [[13, 0.2], [7, 0.5], [2.6, 1]]) { linie(x, A[0], A[1], S0[0], S0[1], `rgba(255,50,70,${a * fa})`, q); linie(x, D[0], D[1], E[0], E[1], `rgba(255,50,70,${a * fa})`, q); } linie(x, B[0], B[1], E[0], E[1], `rgba(255,235,235,${0.8 * fa})`, 1.6); } if (n2 > 0.3 && fa < 0.2 && t > 0.3) for (let i = 0; i < 7; i++) { const q = (tt * 0.9 + i * 0.143) % 1, u = ((i * 37) % 10) / 10, a = i * 2.1 + 0.6, X = S0[0] + (D[0] - S0[0]) * u, Y = S0[1] + (D[1] - S0[1]) * u; x.globalAlpha = 1 - q; foton6(x, X + Math.cos(a) * q * 80, Y + Math.sin(a) * q * 70, a, 20, "255,80,90", tt * 14, 3, 1.8); x.globalAlpha = 1; } x.globalCompositeOperation = "source-over";
    if (!og) { cutieR(x, B[0] - 15, B[1] - 30, 30, 62, 6, "#141b2e", "rgba(255,255,255,.5)"); etX(x, "✕", B[0], B[1] + 7, "#ff9b8f", "center", INX(18, 900)); } etX(x, LX(["oglindă", "зеркало", "mirror"]), A[0] - 4, 246, "#cfdcf5", "center", INX(11, 700)); etX(x, LX(["oglindă semitransparentă", "полупрозрачное зеркало", "half-silvered mirror"]), 378, 26, "#cfdcf5", "right", INX(11, 700)); etX(x, LX(["lampă cu xenon", "ксеноновая лампа", "xenon lamp"]), 100, 26, "#dbe8ff", "center", INX(12, 800)); etX(x, LX(["cristal de rubin", "кристалл рубина", "ruby crystal"]), 194, 246, "#ff9bab", "center", INX(12, 800)); x.restore(); G.des();
    Z.panou(["Atomii de crom", "Атомы хрома", "The chromium atoms"], (x, w1, h) => { const X = 44, L = w1 - 92, y1 = h - 34, y3 = 62, y2 = y1 - (y1 - y3) * 0.72, N = 24, a2 = Math.round(n2 * N), a3 = Math.round(g3 * N); for (const [y, t, c] of [[y1, "E₁", "#8ea3c4"], [y2, "E₂", "#ff8a9a"], [y3, "E₃", "#c4a8ff"]]) { linie(x, X, y, X + L, y, c, 3); text(x, t, X - 8, y + 5, "#fff", "right", INX(14, 800)); } text(x, LX(["metastabil", "метастаб.", "metastable"]), X + 2, y2 + 17, "#ffb4c0", "left", INX(11, 700)); const pc = (n, y, c) => { for (let i = 0; i < n; i++) disc(x, X + 9 + (i % 12) * (L - 18) / 11, y - 8 - Math.floor(i / 12) * 11, 4.2, c); }; pc(Math.max(0, N - a2 - a3), y1, "#7c93bd"); pc(a2, y2, "#ff5a70"); pc(a3, y3, "#c4a8ff"); if (bl > 0.05) sageata(x, X + 22, y1 - 34, X + 22, y3 + 8, "#c4a8ff", 4); if (g3 > 0.02) sageata(x, X + 46, y3 + 6, X + 46, y2 - 30, "#ffd166", 3); if (fa > 0.1) { sageata(x, X + L - 26, y2 + 8, X + L - 26, y1 - 34, "#ff3b55", 6); etX(x, "694" + UNM5, X + L - 40, (y1 + y2) / 2, "#ff9bab", "right", INX(12.5, 800)); } });
    const inv = n2 > 0.5; Z.r.n.textContent = Math.round(n2 * 100) + "%"; Z.r.i.textContent = LX(inv ? ["da", "да", "yes"] : ["nu", "нет", "no"]); Z.r.f.textContent = LX(fa > 0.15 ? ["impuls!", "импульс!", "a pulse!"] : ["nu", "нет", "no"]);
    Z.spune(w < 3 ? ["<b>Fără pompaj aproape toți atomii de crom stau pe nivelul fundamental.</b> Rubinul doar absoarbe lumină. Aprinde lampa.", "<b>Без накачки почти все атомы хрома на основном уровне.</b> Рубин только поглощает свет. Включи лампу.", "<b>Without pumping almost all the chromium atoms are on the ground level.</b> The ruby only absorbs light. Switch on the lamp."]
      : !og ? ["<b>Atomii sunt excitați, dar fără oglindă fotonii ies din cristal după o singură trecere.</b> Avalanșa nu are timp să crească: vezi doar o strălucire roșie în toate direcțiile.", "<b>Атомы возбуждены, но без зеркала фотоны выходят из кристалла после одного прохода.</b> Лавина не успевает вырасти: видно лишь красное свечение во все стороны.", "<b>The atoms are excited, but without a mirror the photons leave the crystal after a single pass.</b> The avalanche has no time to grow: you see only a red glow in all directions."]
      : w * 0.9 + 4 <= 52 ? ["<b>Pompaj prea slab: pe nivelul E₂ sunt mai puțin de jumătate din atomi.</b> Absorbția învinge, iar rubinul doar luminează slab. Mărește energia lămpii.", "<b>Слишком слабая накачка: на уровне E₂ меньше половины атомов.</b> Побеждает поглощение, рубин лишь слабо светится. Увеличь энергию лампы.", "<b>The pumping is too weak: fewer than half of the atoms are on level E₂.</b> Absorption wins and the ruby only glows faintly. Increase the energy of the lamp."]
      : ["<b>Peste jumătate din atomi au ajuns pe nivelul metastabil E₂: inversiune de populație.</b> Un singur foton pornit de-a lungul axei declanșează avalanșa dintre oglinzi, iar prin cea semitransparentă iese un impuls roșu de 694 nm.", "<b>Больше половины атомов на метастабильном уровне E₂: инверсная населённость.</b> Один фотон вдоль оси запускает лавину между зеркалами, и через полупрозрачное выходит красный импульс 694 нм.", "<b>More than half of the atoms have reached the metastable level E₂: population inversion.</b> A single photon along the axis starts the avalanche between the mirrors, and a red pulse of 694 nm comes out through the half-silvered one."]);
  });
}; const mic6 = (Z) => Z.mic;

/* == sfârșit simulările capitolului 6 == */
window.SIMS = S;
}
