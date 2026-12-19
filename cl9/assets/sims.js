/* Simulări interactive pentru Capitolul II „Interacțiuni prin câmpuri” (clasa a IX-a).
   Fiecare simulare primește un element container și întoarce o funcție care o oprește.
   Numerele foarte mari sau foarte mici se scriu cu puteri ale lui 10 (6,67·10⁻¹¹). */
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

/* ---------- Desene mici pentru cardurile temelor (statice) ---------- */
S.arta = (c, tip, k) => {
  const W = 320, H = 180; c.width = W * DPR; c.height = H * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0d2238"); g.addColorStop(1, "#071526");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1;
  for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
  for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066", ve = "#5fe39a";
  if (tip === "newton") {
    sfera(x, 85, 92, 30, "#9fd0ff", "#1d5fd0"); sfera(x, 238, 92, 20, "#ffd2a8", "#c0611c");
    linie(x, 85, 140, 238, 140, sl, 1.5, true); text(x, "r", 160, 158, alb, "center", "italic 700 17px 'Times New Roman', serif");
    sageata(x, 85, 92, 140, 92, or, 4); sageata(x, 238, 92, 183, 92, or, 4);
  } else if (tip === "solar") {
    const gs = x.createRadialGradient(40, 90, 6, 40, 90, 60); gs.addColorStop(0, "#fff3b0"); gs.addColorStop(0.4, "#ffb020"); gs.addColorStop(1, "rgba(255,140,0,0)");
    x.fillStyle = gs; x.beginPath(); x.arc(40, 90, 60, 0, PI2); x.fill();
    [70, 110, 160, 220, 280].forEach((r, i) => { x.strokeStyle = sl; x.lineWidth = 1; x.beginPath(); x.ellipse(40, 90, r, r * 0.45, 0, -0.6, 0.6); x.stroke();
      disc(x, 40 + r * Math.cos(0.3 - i * 0.12), 90 + r * 0.45 * Math.sin(0.3 - i * 0.12), [4, 5, 4, 10, 8][i], ["#c9a27e", "#5aa8ff", "#ff7a4d", "#e8b27a", "#f2d29b"][i]); });
  } else if (tip === "campg") {
    sfera(x, 160, 230, 110, "#6fc3ff", "#0b3d73");
    for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.32, x1 = 160 + 200 * Math.cos(a), y1 = 230 + 200 * Math.sin(a), x2 = 160 + 128 * Math.cos(a), y2 = 230 + 128 * Math.sin(a); sageata(x, x1, y1, x2, y2, cy, 2.5); }
  } else if (tip === "coulomb") {
    sarcina(x, 95, 90, 1, 22); sarcina(x, 225, 90, -1, 22);
    sageata(x, 117, 90, 160, 90, or, 4); sageata(x, 203, 90, 160, 90, or, 4);
    text(x, "F = k|q₁||q₂|/r²", 160, 152, alb, "center", "italic 700 16px 'Times New Roman', serif");
  } else if (tip === "campe") {
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; sageata(x, 160 + 26 * Math.cos(a), 90 + 26 * Math.sin(a), 160 + 80 * Math.cos(a), 90 + 80 * Math.sin(a), cy, 2.5); }
    sarcina(x, 160, 90, 1, 20);
  } else if (tip === "conductoare") {
    linie(x, 120, 20, 120, 160, or, 5); linie(x, 200, 20, 200, 160, or, 5);
    sageata(x, 120, 120, 120, 50, alb, 3); sageata(x, 200, 120, 200, 50, alb, 3);
    sageata(x, 120, 90, 152, 90, cy, 4); sageata(x, 200, 90, 168, 90, cy, 4);
    text(x, "I", 104, 60, alb, "center", "italic 700 18px 'Times New Roman', serif"); text(x, "I", 216, 60, alb, "center", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "lorentz") {
    for (let i = 30; i < W; i += 40) for (let j = 25; j < H; j += 40) text(x, "×", i, j + 6, sl, "center", "700 16px Inter, sans-serif");
    x.strokeStyle = "rgba(126,224,245,.6)"; x.lineWidth = 2.5; x.beginPath(); x.arc(160, 95, 55, 0, PI2); x.stroke();
    disc(x, 160, 150, 8, "#ff7a6b"); sageata(x, 160, 150, 215, 150, cy, 3.5); sageata(x, 160, 150, 160, 108, or, 3.5);
  } else if (tip === "magnetosfera") {
    for (let i = 0; i < 6; i++) sageata(x, 8, 40 + i * 22, 70, 40 + i * 22, "rgba(255,190,90,.6)", 2);
    x.strokeStyle = "rgba(126,224,245,.55)"; x.lineWidth = 1.5;
    [44, 64, 90].forEach((L) => { for (const s of [1, -1]) { x.beginPath(); for (let t = 0.12; t <= Math.PI - 0.12; t += 0.05) { const r = L * Math.sin(t) * Math.sin(t), px = 200 + s * r * Math.sin(t), py = 90 - r * Math.cos(t); t === 0.12 ? x.moveTo(px, py) : x.lineTo(px, py); } x.stroke(); } });
    pamant(x, 200, 90, 26);
    x.fillStyle = "rgba(95,227,154,.55)"; x.beginPath(); x.ellipse(200, 62, 14, 4, 0, 0, PI2); x.fill(); x.beginPath(); x.ellipse(200, 118, 14, 4, 0, 0, PI2); x.fill();
  } else if (tip === "em") {
    linie(x, 20, 100, 300, 100, sl, 1.5);
    x.lineWidth = 2.5; x.strokeStyle = or; x.beginPath(); for (let i = 0; i <= 280; i += 3) { const y = 100 - 55 * Math.sin(i / 280 * 2 * PI2); i ? x.lineTo(20 + i, y) : x.moveTo(20 + i, y); } x.stroke();
    x.strokeStyle = cy; x.beginPath(); for (let i = 0; i <= 280; i += 3) { const s = Math.sin(i / 280 * 2 * PI2); i ? x.lineTo(20 + i + 22 * s, 100 + 22 * s) : x.moveTo(20, 100); } x.stroke();
    text(x, "E", 64, 36, or, "center", "italic 700 18px 'Times New Roman', serif"); text(x, "B", 100, 140, cy, "center", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "optica") {
    x.fillStyle = "rgba(126,224,245,.25)"; x.beginPath(); x.ellipse(160, 90, 12, 70, 0, 0, PI2); x.fill();
    linie(x, 20, 90, 300, 90, sl, 1.5, true);
    [-40, 0, 40].forEach((d) => { linie(x, 20, 90 + d, 160, 90 + d, "#ffd166", 2); linie(x, 160, 90 + d, 250, 90, "#ffd166", 2); });
    disc(x, 250, 90, 4, or);
  } else if (tip === "nuclear") {
    x.strokeStyle = sl; x.lineWidth = 1.5; [0, 1, 2].forEach((i) => { x.beginPath(); x.ellipse(160, 90, 110, 34, i * Math.PI / 3, 0, PI2); x.stroke(); });
    [[-6, -5, "#ff7a6b"], [6, -5, "#9fb3d1"], [0, 6, "#ff7a6b"], [-9, 6, "#9fb3d1"], [9, 6, "#ff7a6b"], [0, -12, "#9fb3d1"]].forEach(([a, b, cl]) => disc(x, 160 + a, 90 + b, 7, cl));
    disc(x, 270, 90, 5, cy); disc(x, 105, 140, 5, cy);
  } else if (tip === "rezumat") {
    [[40, 40, cy], [120, 54, or], [200, 40, ve]].forEach(([px, py, col]) => { x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(px, py, 76, 92, 10) : x.rect(px, py, 76, 92); x.fill(); x.stroke(); x.fillStyle = col; x.fillRect(px + 14, py + 22, 48, 5); x.fillStyle = sl; x.fillRect(px + 14, py + 40, 40, 4); x.fillRect(px + 14, py + 54, 46, 4); });
  } else if (tip === "evaluare") {
    for (let i = 0; i < 4; i++) { const y = 42 + i * 30; x.strokeStyle = i < 3 ? ve : sl; x.lineWidth = 2; x.strokeRect(70, y - 10, 18, 18); if (i < 3) { linie(x, 73, y, 78, y + 5, ve, 3); linie(x, 78, y + 5, 86, y - 6, ve, 3); } x.fillStyle = sl; x.fillRect(100, y - 3, 110 - i * 12, 6); }
    text(x, "25 p", 262, 100, or, "center", "900 24px Inter, sans-serif");
  } else {   // lucrare de laborator: pendulul
    x.fillStyle = sl; x.fillRect(110, 18, 100, 6); linie(x, 160, 24, 200, 130, alb, 2); disc(x, 200, 130, 12, or); linie(x, 160, 24, 160, 140, sl, 1, true);
  }
  return null;
};

/* ---------- Animația de pe prima pagină: cele trei câmpuri ---------- */
S.hero = (c) => {
  c.width = 640 * DPR; c.height = 480 * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const alb = "rgba(255,255,255,.95)", slab = "rgba(255,255,255,.35)", acc = "#ff8a5c", cy = "#7ee0f5", ve = "#5fe39a";
  let t = 0;
  const desen = () => {
    x.clearRect(0, 0, 640, 480);
    // 1. câmpul gravitațional: o planetă pe orbită în jurul stelei
    const SX = 160, SY = 150;
    const gs = x.createRadialGradient(SX, SY, 4, SX, SY, 46); gs.addColorStop(0, "#fff6c2"); gs.addColorStop(0.45, "#ffc23a"); gs.addColorStop(1, "rgba(255,160,0,0)");
    x.fillStyle = gs; x.beginPath(); x.arc(SX, SY, 46, 0, PI2); x.fill();
    x.strokeStyle = slab; x.lineWidth = 1.5; x.setLineDash([4, 6]); x.beginPath(); x.ellipse(SX, SY, 120, 64, 0, 0, PI2); x.stroke(); x.setLineDash([]);
    const a = t * 0.7, PX = SX + 120 * Math.cos(a), PY = SY + 64 * Math.sin(a);
    pamant(x, PX, PY, 13);
    const dx = SX - PX, dy = SY - PY, d = Math.hypot(dx, dy);
    sageata(x, PX, PY, PX + dx / d * 44, PY + dy / d * 44, ve, 3.5);
    // 2. câmpul electric: liniile de câmp dintre două sarcini de semne opuse
    const A = [420, 120], B = [580, 120];
    for (let k = -2; k <= 2; k++) {
      const h = k * 34;
      x.strokeStyle = "rgba(126,224,245,.5)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(A[0], A[1]); x.quadraticCurveTo(500, 120 + h * 2, B[0], B[1]); x.stroke();
      const u = ((t * 0.35 + (k + 2) * 0.2) % 1), px = (1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * 500 + u * u * B[0], py = (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * (120 + h * 2) + u * u * B[1];
      disc(x, px, py, 3, cy);
    }
    sarcina(x, A[0], A[1], 1, 17); sarcina(x, B[0], B[1], -1, 17);
    // 3. câmpul magnetic: o particulă încărcată se rotește
    for (let i = 300; i <= 620; i += 40) for (let j = 300; j <= 460; j += 40) text(x, "×", i, j + 5, slab, "center", "700 16px Inter, sans-serif");
    const CX = 460, CY = 380, R = 62, b = -t * 1.6, qx = CX + R * Math.cos(b), qy = CY + R * Math.sin(b);
    x.strokeStyle = "rgba(255,138,92,.45)"; x.lineWidth = 2; x.beginPath(); x.arc(CX, CY, R, 0, PI2); x.stroke();
    disc(x, qx, qy, 8, acc);
    sageata(x, qx, qy, qx + 46 * Math.sin(b), qy - 46 * Math.cos(b), cy, 3);
    sageata(x, qx, qy, qx + (CX - qx) * 0.55, qy + (CY - qy) * 0.55, "#ffd166", 3);
    x.fillStyle = "rgba(255,255,255,.82)"; x.font = "600 15px Inter, sans-serif"; x.textAlign = "left";
    x.fillText("câmpul gravitațional", 70, 262); x.fillText("câmpul electric", 440, 60); x.fillText("câmpul magnetic", 300, 470);
  };
  if (redus()) { t = 0.8; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- 2.1 Legea atracției universale ---------- */
S.gravitatie = (el) => {
  const C = culori(), box = cutie(el, "Simulare: legea atracției universale");
  indemn(box, "Trage corpul din dreapta ca să schimbi distanța. Mărește masele cu glisoarele.");
  const P = panza(box, 640, 250, "Două corpuri care se atrag reciproc cu forțe egale și opuse");
  const r = afisaj(box, [["m1", "Masa m₁"], ["m2", "Masa m₂"], ["r", "Distanța r"], ["F", "Forța F"], ["k", "Forța față de început"]]);
  const PR = [
    { m1: 50, m2: 60, r: 1, rmin: 0.4, rmax: 4, c1: ["#9fd0ff", "#1d5fd0"], c2: ["#ffd2a8", "#c0611c"], R: 26 },
    { m1: 158, m2: 0.73, r: 0.23, rmin: 0.1, rmax: 1, c1: ["#d4dbe6", "#5d6b80"], c2: ["#d4dbe6", "#5d6b80"], R: 30 },
    { m1: 6e24, m2: 7.35e22, r: 3.84e8, rmin: 1.5e8, rmax: 6e8, c1: ["#6fc3ff", "#0b4f9c"], c2: ["#e6e6e6", "#8a8a8a"], R: 30 },
    { m1: 2e30, m2: 6e24, r: 1.5e11, rmin: 0.6e11, rmax: 3e11, c1: ["#fff3b0", "#ff9a1f"], c2: ["#6fc3ff", "#0b4f9c"], R: 34 }
  ];
  const ctl = controale(box, `<label>Corpurile <select data-k="p"><option value="0">doi elevi</option><option value="1">bilele de plumb ale lui Cavendish</option><option value="2">Pământul și Luna</option><option value="3">Soarele și Pământul</option></select></label>
    ${rng("k1", "Masa m₁ ×", 1, 4, 1, 1)}${rng("k2", "Masa m₂ ×", 1, 4, 1, 1)}`);
  const sel = ctl.querySelector('[data-k="p"]'), K1 = ctl.querySelector('[data-k="k1"]'), K2 = ctl.querySelector('[data-k="k2"]');
  let p = PR[0], rr = p.r, tras = false;
  const X1 = 120, XMIN = 230, XMAX = 600, Y = 118;
  const xDin = (v) => XMIN + (v - p.rmin) / (p.rmax - p.rmin) * (XMAX - XMIN);
  const rDin = (px) => p.rmin + (px - XMIN) / (XMAX - XMIN) * (p.rmax - p.rmin);
  sel.onchange = () => { p = PR[+sel.value]; rr = p.r; K1.value = 1; K2.value = 1; };
  tragere(P, { start: (px, py) => (Math.abs(px - xDin(rr)) < 45 && Math.abs(py - Y) < 50 ? (tras = true) : false),
    muta: (px) => { rr = rDin(Math.max(XMIN, Math.min(XMAX, px))); }, lasa: () => { tras = false; } });
  return bucla(P.c, () => {
    const k1 = +K1.value, k2 = +K2.value, m1 = p.m1 * k1, m2 = p.m2 * k2, F = GAM * m1 * m2 / (rr * rr), F0 = GAM * p.m1 * p.m2 / (p.r * p.r), rap = F / F0;
    ctl.querySelector('[data-v="k1"]').textContent = k1; ctl.querySelector('[data-v="k2"]').textContent = k2;
    const x = P.x; x.clearRect(0, 0, 640, 250);
    const X2 = xDin(rr), R1 = p.R * Math.cbrt(k1), R2 = p.R * 0.75 * Math.cbrt(k2);
    linie(x, X1, Y + 70, X2, Y + 70, C.line, 1.5, true); linie(x, X1, Y + 62, X1, Y + 78, C.line, 1.5); linie(x, X2, Y + 62, X2, Y + 78, C.line, 1.5);
    text(x, "r = " + sci(rr) + " m", (X1 + X2) / 2, Y + 96, C.ink, "center");
    sfera(x, X1, Y, R1, p.c1[0], p.c1[1]); sfera(x, X2, Y, R2, p.c2[0], p.c2[1]);
    text(x, "m₁", X1, Y - R1 - 10, C.muted, "center"); text(x, "m₂", X2, Y - R2 - 10, C.muted, "center");
    const L = Math.max(6, Math.min((X2 - X1) / 2 - 4, 46 * rap));
    sageata(x, X1, Y, X1 + L, Y, C.acc, 4); sageata(x, X2, Y, X2 - L, Y, C.acc, 4);
    text(x, "F₁₂", X1 + L / 2 + 6, Y - 12, C.acc, "center", "italic 700 16px 'Times New Roman', serif");
    text(x, "F₂₁", X2 - L / 2 - 6, Y - 12, C.acc, "center", "italic 700 16px 'Times New Roman', serif");
    text(x, "F₁₂ = F₂₁", 20, 28, C.sky, "left", "700 15px Inter, sans-serif");
    r.m1.textContent = sci(m1) + " kg"; r.m2.textContent = sci(m2) + " kg"; r.r.textContent = sci(rr) + " m";
    r.F.textContent = sci(F) + " N"; r.k.textContent = "×" + sci(rap);
  });
};

/* ---------- 2.2 Sistemul solar ---------- */
S.sistemSolar = (el) => {
  const C = culori(), box = cutie(el, "Simulare: planetele Sistemului solar");
  indemn(box, "Apasă pe o planetă ca să afli distanța ei până la Soare și cât durează un an pe ea.");
  const P = panza(box, 640, 340, "Sistemul solar văzut oblic: Soarele și cele opt planete pe orbitele lor");
  const r = afisaj(box, [["n", "Planeta"], ["a", "Distanța medie până la Soare"], ["T", "Perioada de revoluție"], ["g", "Grupul"]]);
  const ctl = controale(box, `<label>Viteza animației <select data-k="v"><option value="1">un an al Pământului în 6 s</option><option value="0.15">foarte încet</option><option value="5">foarte repede</option></select></label><button class="btn alt" data-k="p">Pauză</button>`);
  const PL = [
    ["Mercur", 0.39, 0.24, 3, "#c9a27e", 0], ["Venus", 0.72, 0.62, 5, "#f1c27d", 0], ["Pământul", 1, 1, 5, "#5aa8ff", 0], ["Marte", 1.52, 1.88, 4, "#ff7a4d", 0],
    ["Jupiter", 5.2, 11.86, 11, "#e8b27a", 1], ["Saturn", 9.5, 29.5, 9, "#f2d29b", 1], ["Uranus", 19.2, 84, 7, "#9ee7f0", 1], ["Neptun", 30, 165, 7, "#5a7dff", 1]
  ].map(([n, a, T, s, c, gr], i) => ({ n, a, T, s, c, gr, f: i * 0.8 }));
  const CX = 320, CY = 172, rx = (a) => 34 + 50 * Math.sqrt(a), ry = (a) => rx(a) * 0.4;
  let t = 0, alesa = 2, pauza = false;
  const bP = ctl.querySelector('[data-k="p"]'), sv = ctl.querySelector('[data-k="v"]');
  bP.onclick = () => { pauza = !pauza; bP.textContent = pauza ? "Continuă" : "Pauză"; };
  const poz = (p) => { const u = p.f + PI2 * t / (6 * p.T); return [CX + rx(p.a) * Math.cos(u), CY + ry(p.a) * Math.sin(u)]; };
  P.c.classList.add("trage");
  P.c.addEventListener("pointerdown", (e) => { const [px, py] = pctPanza(P, e); let b = -1, bd = 22; PL.forEach((p, i) => { const [qx, qy] = poz(p), d = Math.hypot(qx - px, qy - py); if (d < bd) { bd = d; b = i; } }); if (b >= 0) alesa = b; });
  const arata = () => { const p = PL[alesa]; r.n.textContent = p.n; r.a.textContent = fx(p.a, 2) + " u.a."; r.T.textContent = (p.T < 2 ? fx(p.T, 2) : fx(p.T, p.T < 20 ? 1 : 0)) + " ani"; r.g.textContent = p.gr ? "planetă gigantă" : "planetă telurică"; };
  return bucla(P.c, (dt) => {
    if (!pauza) t += dt * +sv.value;
    const x = P.x; x.clearRect(0, 0, 640, 340);
    // centura de asteroizi
    x.fillStyle = "rgba(190,210,255,.22)";
    for (let i = 0; i < 160; i++) { const u = i * 2.399, aa = 2.3 + (i % 7) * 0.12; disc(x, CX + rx(aa) * Math.cos(u + t * 0.04), CY + ry(aa) * Math.sin(u + t * 0.04), 1, "rgba(190,210,255,.3)"); }
    PL.forEach((p, i) => { x.strokeStyle = i === alesa ? "rgba(255,154,77,.7)" : "rgba(190,210,255,.22)"; x.lineWidth = i === alesa ? 2 : 1; x.beginPath(); x.ellipse(CX, CY, rx(p.a), ry(p.a), 0, 0, PI2); x.stroke(); });
    const pozitii = PL.map(poz);
    const deseneaza = (i) => { const p = PL[i], [px, py] = pozitii[i];
      if (p.n === "Saturn") { x.strokeStyle = "rgba(242,210,155,.8)"; x.lineWidth = 2; x.beginPath(); x.ellipse(px, py, p.s * 1.9, p.s * 0.55, -0.3, 0, PI2); x.stroke(); }
      disc(x, px, py, p.s, p.c); if (i === alesa) { x.strokeStyle = C.acc; x.lineWidth = 2; x.beginPath(); x.arc(px, py, p.s + 5, 0, PI2); x.stroke(); text(x, p.n, px, py - p.s - 9, C.ink, "center", "700 13px Inter, sans-serif"); } };
    PL.forEach((p, i) => { if (pozitii[i][1] < CY) deseneaza(i); });
    const gs = x.createRadialGradient(CX, CY, 3, CX, CY, 30); gs.addColorStop(0, "#fff6c2"); gs.addColorStop(0.5, "#ffb020"); gs.addColorStop(1, "rgba(255,140,0,0)");
    x.fillStyle = gs; x.beginPath(); x.arc(CX, CY, 30, 0, PI2); x.fill();
    PL.forEach((p, i) => { if (pozitii[i][1] >= CY) deseneaza(i); });
    text(x, "Soarele", CX, CY + 40, "#ffd166", "center", "700 13px Inter, sans-serif");
    text(x, "centura de asteroizi", CX + rx(2.6) * 0.72, CY - ry(2.6) - 6, C.muted, "left", "600 12px Inter, sans-serif");
    text(x, "1 u.a. = 150 000 000 km", 16, 330, C.muted, "left", "600 12px Inter, sans-serif");
    text(x, "Distanțele nu sunt la scară.", 624, 330, C.muted, "right", "600 12px Inter, sans-serif");
    arata();
  });
};

/* ---------- 2.3 Câmpul gravitațional al unei planete ---------- */
S.campGrav = (el) => {
  const C = culori(), box = cutie(el, "Simulare: intensitatea câmpului gravitațional");
  indemn(box, "Trage corpul de 1 kg mai departe de planetă și urmărește cum scade forța de atracție.");
  const P = panza(box, 640, 300, "O planetă, liniile câmpului ei gravitațional și un corp de probă");
  const r = afisaj(box, [["h", "Înălțimea h"], ["r", "Distanța până la centru r"], ["G", "Intensitatea Γ"], ["F", "Forța asupra corpului de 1 kg"]]);
  const PL = { p: { M: 5.97e24, R: 6.37e6, c: ["#6fc3ff", "#0b4f9c"] }, l: { M: 7.35e22, R: 1.74e6, c: ["#e6e6e6", "#7d7d7d"] }, m: { M: 6.42e23, R: 3.39e6, c: ["#ffb08a", "#a8401c"] }, j: { M: 1.9e27, R: 7.15e7, c: ["#f3d2a2", "#a86b2d"] } };
  const ctl = controale(box, `<label>Planeta <select data-k="p"><option value="p">Pământul</option><option value="l">Luna</option><option value="m">Marte</option><option value="j">Jupiter</option></select></label>`);
  const sel = ctl.querySelector('[data-k="p"]');
  const CX = 100, CY = 160, RP = 58, Y = 160;
  let px = CX + RP * 2;
  tragere(P, { start: (a, b) => Math.abs(a - px) < 30 && Math.abs(b - Y) < 35, muta: (a) => { px = Math.max(CX + RP + 6, Math.min(600, a)); }, lasa: () => {} });
  return bucla(P.c, () => {
    const pl = PL[sel.value], g0 = GAM * pl.M / (pl.R * pl.R), n = (px - CX) / RP, rr = n * pl.R, G = GAM * pl.M / (rr * rr);
    const x = P.x; x.clearRect(0, 0, 640, 300);
    for (let i = 0; i < 16; i++) { const a = i * PI2 / 16; sageata(x, CX + 205 * Math.cos(a), CY + 205 * Math.sin(a), CX + (RP + 8) * Math.cos(a), CY + (RP + 8) * Math.sin(a), "rgba(126,224,245,.35)", 1.6); }
    sfera(x, CX, CY, RP, pl.c[0], pl.c[1]);
    linie(x, CX, Y, px, Y, C.line, 1, true);
    cutieR(x, px - 11, Y - 11, 22, 22, 4, C.acc, null);
    const L = Math.max(5, 70 * G / g0);
    sageata(x, px - 11, Y, px - 11 - L, Y, C.ok, 4);
    text(x, "1 kg", px, Y - 18, C.ink, "center", "700 13px Inter, sans-serif");
    // graficul Γ(r)
    const gx = 400, gy = 20, gw = 220, gh = 108;
    x.fillStyle = "rgba(255,255,255,.05)"; x.fillRect(gx - 8, gy - 6, gw + 22, gh + 34);
    linie(x, gx, gy + gh, gx + gw, gy + gh, C.muted, 1.5); linie(x, gx, gy, gx, gy + gh, C.muted, 1.5);
    x.strokeStyle = C.sky; x.lineWidth = 2; x.beginPath();
    for (let i = 0; i <= 60; i++) { const q = 1 + i * 6 / 60, yy = gy + gh - gh * 0.95 / (q * q); i ? x.lineTo(gx + gw * (q - 1) / 6, yy) : x.moveTo(gx, yy); } x.stroke();
    const qq = Math.min(7, n); disc(x, gx + gw * (qq - 1) / 6, gy + gh - gh * 0.95 / (qq * qq), 5, C.acc);
    text(x, "Γ", gx - 2, gy - 8, C.ink, "left", "italic 700 15px 'Times New Roman', serif");
    text(x, "r", gx + gw + 4, gy + gh + 4, C.ink, "left", "italic 700 15px 'Times New Roman', serif");
    text(x, "R", gx, gy + gh + 18, C.muted, "center", "italic 600 13px 'Times New Roman', serif");
    text(x, "7R", gx + gw, gy + gh + 18, C.muted, "center", "italic 600 13px 'Times New Roman', serif");
    text(x, "r = " + fx(n, 1) + " R", 20, 288, C.muted, "left", "600 13px Inter, sans-serif");
    r.h.textContent = fmt((rr - pl.R) / 1000, 0) + " km"; r.r.textContent = fmt(rr / 1000, 0) + " km";
    r.G.textContent = sci(G) + " N/kg"; r.F.textContent = sci(G) + " N";
  });
};

/* ---------- 2.4 Legea lui Coulomb ---------- */
S.coulomb = (el) => {
  const C = culori(), box = cutie(el, "Simulare: interacțiunea a două sarcini electrice");
  indemn(box, "Schimbă sarcinile și mediul, apoi trage sarcina din dreapta ca să modifici distanța.");
  const P = panza(box, 640, 230, "Două sarcini electrice punctiforme care se atrag sau se resping");
  const r = afisaj(box, [["r", "Distanța r"], ["e", "Mediul (εr)"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("q1", "q₁, μC", -5, 5, 1, 3)}${rng("q2", "q₂, μC", -5, 5, 1, -2)}
    <label>Mediul <select data-k="e"><option value="1">vid sau aer</option><option value="2">petrol</option><option value="81">apă</option></select></label>`);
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

/* ---------- 2.6 Câmpul magnetic al unui conductor rectiliniu ---------- */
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
    text(x, sens > 0 ? "curentul iese din desen" : "curentul intră în desen", 16, 288, C.muted, "left", "600 13px Inter, sans-serif");
    r.I.textContent = I + " A"; r.r.textContent = fmt(d * 100, 1) + " cm"; r.B.textContent = B ? sci(B) + " T" : "0 T";
  });
};

/* ---------- 2.6 Interacțiunea a două conductoare paralele ---------- */
S.conductoare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: interacțiunea conductoarelor paralele");
  indemn(box, "Schimbă intensitățile curenților, distanța și sensul curentului din conductorul 2.");
  const P = panza(box, 640, 290, "Două conductoare paralele parcurse de curent, care se atrag sau se resping");
  const r = afisaj(box, [["B", "B creat de conductorul 1 la conductorul 2"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("i1", "I₁, A", 0, 30, 1, 25)}${rng("i2", "I₂, A", 0, 30, 1, 30)}${rng("r", "r, cm", 5, 50, 5, 25)}
    <label>Lungimea <select data-k="l"><option value="1">1 m</option><option value="2" selected>2 m</option></select></label><button class="btn alt" data-k="s">Schimbă sensul în conductorul 2</button>`);
  const v = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  let s2 = 1, t = 0;
  ctl.querySelector('[data-k="s"]').onclick = () => { s2 = -s2; };
  return bucla(P.c, (dt) => {
    t += dt;
    const I1 = v("i1"), I2 = v("i2"), rc = v("r"), l = v("l"), rm = rc / 100, F = MU0 * I1 * I2 * l / (PI2 * rm), B = MU0 * I1 / (PI2 * rm), atr = s2 > 0;
    ["i1", "i2", "r"].forEach((k) => ctl.querySelector(`[data-v="${k}"]`).textContent = v(k));
    const x = P.x; x.clearRect(0, 0, 640, 290);
    const gap = 40 + rc * 6, XA = 320 - gap / 2, XB = 320 + gap / 2, Y0 = 34, Y1 = 256, ym = (Y0 + Y1) / 2;
    const ind = I1 && I2 ? Math.min(14, 4 + F * 1500) * (atr ? 1 : -1) : 0;
    const fir = (X, sgn, I, s) => {
      x.strokeStyle = "#e8a25a"; x.lineWidth = 6; x.lineCap = "round"; x.beginPath(); x.moveTo(X, Y0); x.quadraticCurveTo(X + sgn * ind * 2, ym, X, Y1); x.stroke();
      if (I) for (let k = 0; k < 6; k++) { const u = ((k / 6 + s * t * (0.05 + I / 300)) % 1 + 1) % 1, yy = Y1 - u * (Y1 - Y0), xx = X + sgn * ind * 2 * 2 * (1 - u) * u; disc(x, xx, yy, 3, "#fff6c2"); }
      if (I) sageata(x, X - sgn * 22, s > 0 ? 170 : 90, X - sgn * 22, s > 0 ? 90 : 170, C.ink, 2.5);
    };
    fir(XA, 1, I1, 1); fir(XB, -1, I2, s2);
    text(x, "I₁", XA - 46, 136, C.ink, "center", "italic 700 17px 'Times New Roman', serif"); text(x, "I₂", XB + 46, 136, C.ink, "center", "italic 700 17px 'Times New Roman', serif");
    if (I1 && I2) {
      const L = Math.max(8, Math.min(gap / 2 - 8, 10 + F * 9000)), d = atr ? 1 : -1;
      sageata(x, XA + ind, ym, XA + ind + d * L, ym, C.sky, 4); sageata(x, XB - ind, ym, XB - ind - d * L, ym, C.sky, 4);
    }
    linie(x, XA, Y1 + 18, XB, Y1 + 18, C.line, 1.5, true);
    text(x, "r = " + rc + " cm", 320, Y1 + 32, C.muted, "center", "600 13px Inter, sans-serif");
    r.B.textContent = I1 ? sci(B) + " T" : "0 T"; r.F.textContent = I1 && I2 ? sci(F) + " N" : "0 N";
    r.t.textContent = !(I1 && I2) ? "nu există" : atr ? "atracție" : "respingere";
  });
};

/* ---------- 2.7 Particula încărcată în câmp magnetic sau electric ---------- */
S.lorentz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: particula încărcată în câmp magnetic și în câmp electric");
  indemn(box, "Alege câmpul și particula, apoi lansează particula și urmărește forța care o deviază.");
  const P = panza(box, 640, 320, "O particulă încărcată intră într-un câmp și își schimbă direcția mișcării");
  const r = afisaj(box, [["q", "Sarcina particulei"], ["v", "Viteza v"], ["c", "Câmpul"], ["F", "Forța F"]]);
  const ctl = controale(box, `<label>Câmpul <select data-k="m"><option value="b">magnetic (intră în desen)</option><option value="e">electric (între plăci)</option></select></label>
    <label>Particula <select data-k="p"><option value="1">proton</option><option value="-1">electron</option></select></label>
    ${rng("v", "v, ·10⁶ m/s", 1, 5, 1, 3)}<span data-k="sb">${rng("B", "B, T", 0.01, 0.1, 0.01, 0.05)}</span><span data-k="se" hidden>${rng("E", "E, ·10⁴ N/C", 1, 5, 1, 2)}</span>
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
    text(x, "v", 20, 300, C.sky, "left", "italic 700 15px 'Times New Roman', serif"); text(x, "viteza", 32, 300, C.sky, "left", "600 12px Inter, sans-serif");
    text(x, "F", 92, 300, "#ffd166", "left", "italic 700 15px 'Times New Roman', serif"); text(x, "forța", 104, 300, "#ffd166", "left", "600 12px Inter, sans-serif");
    r.q.textContent = (q > 0 ? "+" : "−") + "1,6·10⁻¹⁹ C".replace(",", ZEC); r.v.textContent = v + "·10⁶ m/s";
    r.c.textContent = mag ? "B = " + fx(B, 2) + " T" : "E = " + E + "·10⁴ N/C"; r.F.textContent = sci(F) + " N";
  });
};

/* ---------- 2.8 Câmpul magnetic al Pământului și vântul solar ---------- */
S.magnetosfera = (el) => {
  const C = culori(), box = cutie(el, "Simulare: câmpul magnetic al Pământului ne apără de vântul solar");
  indemn(box, "Oprește și pornește câmpul magnetic al Pământului și urmărește particulele venite de la Soare.");
  const P = panza(box, 640, 320, "Particulele vântului solar ocolesc Pământul; unele ajung la poli și produc aurore polare");
  const r = afisaj(box, [["d", "Particule deviate"], ["p", "Particule ajunse la poli"], ["s", "Particule ajunse la suprafață"]]);
  const ctl = controale(box, `<button class="btn" data-k="c">Oprește câmpul magnetic</button><button class="btn alt" data-k="z">Reia numărătoarea</button>`);
  const EX = 420, EY = 160, ER = 34, RB = 112;
  let on = true, part = [], nd = 0, np = 0, ns = 0, aur = [0, 0], loviri = [], acum = 0;
  const bC = ctl.querySelector('[data-k="c"]');
  bC.onclick = () => { on = !on; bC.textContent = on ? "Oprește câmpul magnetic" : "Pornește câmpul magnetic"; };
  ctl.querySelector('[data-k="z"]').onclick = () => { nd = np = ns = 0; };
  const dipol = (L, s) => { const pts = []; for (let t = 0.2; t <= Math.PI - 0.2; t += 0.04) { const rr = L * Math.sin(t) * Math.sin(t); if (rr < ER) continue; pts.push([EX + s * rr * Math.sin(t), EY - rr * Math.cos(t)]); } return pts; };
  const linii = [];
  [52, 78, 110, 150, 210].forEach((L) => [1, -1].forEach((s) => linii.push(dipol(L, s))));
  return bucla(P.c, (dt) => {
    const d = Math.min(dt, 0.04);
    acum += d; while (acum > 0.06) { acum -= 0.06; part.push({ x: -5, y: 20 + Math.random() * 280, vx: 120 + Math.random() * 40, vy: 0, st: 0 }); }
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const gs = x.createRadialGradient(-60, 160, 20, -60, 160, 140); gs.addColorStop(0, "#fff3b0"); gs.addColorStop(0.4, "#ffb020"); gs.addColorStop(1, "rgba(255,140,0,0)");
    x.fillStyle = gs; x.fillRect(0, 0, 100, 320);
    if (on) {
      linii.forEach((L) => { x.strokeStyle = "rgba(126,224,245,.35)"; x.lineWidth = 1.3; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
      x.strokeStyle = "rgba(95,227,154,.25)"; x.lineWidth = 9; [dipol(60, 1), dipol(60, -1), dipol(105, 1), dipol(105, -1)].forEach((L) => { x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
      x.strokeStyle = "rgba(255,209,102,.35)"; x.lineWidth = 2; x.setLineDash([6, 6]); x.beginPath(); x.arc(EX, EY, RB, Math.PI * 0.55, Math.PI * 1.45); x.stroke(); x.setLineDash([]);
    }
    part = part.filter((p) => {
      if (p.st === 2) {   // particula prinsă coboară spre pol
        p.u += d * 0.9; const k = Math.min(1, p.u), tx = EX + (p.x0 - EX) * (1 - k), ty = p.pol * (ER - 2) + EY;
        const yy = p.y0 + (ty - p.y0) * k, xx = tx + Math.sin(p.u * 30) * 6 * (1 - k);
        disc(x, xx, yy, 2.2, "#ffd166");
        if (k >= 1) { aur[p.pol > 0 ? 1 : 0] = Math.min(1, aur[p.pol > 0 ? 1 : 0] + 0.25); np++; return false; } return true;
      }
      p.x += p.vx * d; p.y += p.vy * d;
      const dx = p.x - EX, dy = p.y - EY, dist = Math.hypot(dx, dy);
      if (on && p.st === 0 && dist < RB) {
        if (Math.abs(dy) > RB * 0.62 && Math.random() < 0.3) { p.st = 2; p.u = 0; p.x0 = p.x; p.y0 = p.y; p.pol = dy > 0 ? 1 : -1; return true; }
        const nx = dx / dist, ny = dy / dist; p.x = EX + nx * RB; p.y = EY + ny * RB;
        const vn = p.vx * nx + p.vy * ny; p.vx -= vn * nx; p.vy -= vn * ny; const m = Math.hypot(p.vx, p.vy) || 1; p.vx *= 140 / m; p.vy *= 140 / m;
        if (Math.abs(p.vy) < 20) p.vy = (dy >= 0 ? 1 : -1) * 60;
        if (!p.dev) { p.dev = 1; nd++; }
      }
      if (!on && dist < ER) { ns++; loviri.push([EX + dx / dist * ER, EY + dy / dist * ER, 1]); return false; }
      disc(x, p.x, p.y, 2, "#ffd166");
      return p.x < 660 && p.y > -10 && p.y < 330;
    });
    pamant(x, EX, EY, ER);
    loviri = loviri.filter((l) => { l[2] -= d * 1.5; disc(x, l[0], l[1], 6 * l[2] + 1, `rgba(255,90,90,${Math.max(0, l[2])})`); return l[2] > 0; });
    aur = aur.map((a) => Math.max(0, a - d * 0.25));
    [[-1, aur[0]], [1, aur[1]]].forEach(([s, a]) => { if (a > 0.01) { x.fillStyle = `rgba(95,227,154,${0.25 + 0.6 * a})`; x.beginPath(); x.ellipse(EX, EY + s * (ER + 2), 16, 5, 0, 0, PI2); x.fill(); } });
    text(x, "vântul solar", 20, 22, "#ffd166", "left", "700 13px Inter, sans-serif");
    text(x, "Pământul", EX, EY + ER + 22, C.ink, "center", "700 13px Inter, sans-serif");
    if (on) { text(x, "aurora polară", EX + 22, EY - ER - 8, C.ok, "left", "600 12px Inter, sans-serif"); text(x, "centurile de radiație", EX + 120, 300, C.ok, "center", "600 12px Inter, sans-serif"); }
    r.d.textContent = nd; r.p.textContent = np; r.s.textContent = ns;
  });
};

/* ---------- 2.9 Câmpul magnetic variabil produce curent (inducția) ---------- */
S.inductie = (el) => {
  const C = culori(), box = cutie(el, "Simulare: câmpul magnetic variabil produce câmp electric");
  indemn(box, "Trage magnetul spre bobină și înapoi. Acul galvanometrului se mișcă doar cât timp magnetul se mișcă.");
  const P = panza(box, 640, 250, "Un magnet mișcat în fața unei bobine produce curent indus, arătat de galvanometru");
  const r = afisaj(box, [["m", "Magnetul"], ["c", "Curentul indus"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="a">Mișcă magnetul singur</button>`);
  let mx = 120, prev = 120, ac = 0, auto = false, ta = 0, tras = false;
  const bA = ctl.querySelector('[data-k="a"]');
  bA.onclick = () => { auto = !auto; bA.textContent = auto ? "Oprește mișcarea" : "Mișcă magnetul singur"; };
  tragere(P, { start: (a, b) => Math.abs(a - mx) < 70 && Math.abs(b - 120) < 30 ? ((auto = false), (bA.textContent = "Mișcă magnetul singur"), (tras = true)) : false,
    muta: (a) => { mx = Math.max(70, Math.min(330, a)); }, lasa: () => { tras = false; } });
  return bucla(P.c, (dt) => {
    const d = Math.max(dt, 0.001);
    if (auto) { ta += d; mx = 200 + 120 * Math.sin(ta * 2.2); }
    const vit = (mx - prev) / d; prev = mx;
    const apr = Math.exp(-Math.pow((mx + 60 - 390) / 90, 2)), tinta = Math.max(-1, Math.min(1, -vit * apr / 260));
    ac += (tinta - ac) * Math.min(1, d * 10);
    const x = P.x; x.clearRect(0, 0, 640, 250);
    // bobina
    x.strokeStyle = "#e8a25a"; x.lineWidth = 3;
    for (let i = 0; i < 9; i++) { const X = 360 + i * 14; x.beginPath(); x.ellipse(X, 120, 6, 40, 0, Math.PI / 2, Math.PI * 1.5); x.stroke(); }
    x.strokeStyle = "rgba(232,162,90,.45)"; for (let i = 0; i < 9; i++) { const X = 360 + i * 14; x.beginPath(); x.ellipse(X, 120, 6, 40, 0, -Math.PI / 2, Math.PI / 2); x.stroke(); }
    linie(x, 360, 160, 360, 215, "#e8a25a", 2.5); linie(x, 360, 215, 560, 215, "#e8a25a", 2.5); linie(x, 472, 80, 560, 80, "#e8a25a", 2.5); linie(x, 560, 80, 560, 105, "#e8a25a", 2.5); linie(x, 560, 185, 560, 215, "#e8a25a", 2.5);
    // galvanometrul
    x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = C.muted; x.lineWidth = 2; x.beginPath(); x.arc(560, 145, 40, 0, PI2); x.fill(); x.stroke();
    for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.22; linie(x, 560 + 30 * Math.cos(a), 145 + 30 * Math.sin(a), 560 + 36 * Math.cos(a), 145 + 36 * Math.sin(a), C.muted, 1.5); }
    const a = -Math.PI / 2 + ac * 0.9; linie(x, 560, 150, 560 + 32 * Math.cos(a), 150 + 32 * Math.sin(a), C.acc, 3); disc(x, 560, 150, 4, C.ink);
    text(x, "G", 560, 176, C.ink, "center", "800 14px Inter, sans-serif");
    // magnetul
    cutieR(x, mx - 60, 104, 60, 32, 4, "#d93b3b", null); cutieR(x, mx, 104, 60, 32, 4, "#2f6fd6", null);
    text(x, "N", mx - 30, 126, "#fff", "center", "900 16px Inter, sans-serif"); text(x, "S", mx + 30, 126, "#fff", "center", "900 16px Inter, sans-serif");
    text(x, "bobina", 423, 58, C.muted, "center", "600 13px Inter, sans-serif"); text(x, "galvanometrul", 560, 240, C.muted, "center", "600 13px Inter, sans-serif");
    const m = Math.abs(vit) > 8;
    r.m.textContent = m ? (vit > 0 ? "se apropie de bobină" : "se îndepărtează de bobină") : "stă pe loc";
    r.c.textContent = Math.abs(ac) < 0.05 ? "nu există" : ac > 0 ? "există, într-un sens" : "există, în sens opus";
  });
};

/* ---------- 2.9 Unda electromagnetică ---------- */
S.undaEM = (el) => {
  const C = culori(), box = cutie(el, "Simulare: câmpul electromagnetic se propagă în spațiu");
  const P = panza(box, 640, 260, "Vectorii E și B oscilează perpendicular unul pe altul și se deplasează cu viteza luminii");
  const r = afisaj(box, [["c", "Viteza de propagare în vid"], ["u", "Unghiul dintre E și B"]]);
  const ctl = controale(box, `${rng("f", "Frecvența oscilațiilor", 1, 4, 1, 2)}<button class="btn alt" data-k="p">Pauză</button>`);
  let t = 0, pauza = false;
  const bP = ctl.querySelector('[data-k="p"]'); bP.onclick = () => { pauza = !pauza; bP.textContent = pauza ? "Continuă" : "Pauză"; };
  return bucla(P.c, (dt) => {
    if (!pauza) t += dt;
    const f = +ctl.querySelector('[data-k="f"]').value; ctl.querySelector('[data-v="f"]').textContent = f;
    const x = P.x; x.clearRect(0, 0, 640, 260);
    const X0 = 40, X1 = 600, Y = 140, k = f * PI2 / 560;
    linie(x, X0, Y, X1 + 20, Y, C.muted, 2); sageata(x, X1 - 10, Y, X1 + 26, Y, C.muted, 2);
    linie(x, X0, Y, X0 - 30, Y + 40, "rgba(190,210,255,.3)", 1.5);
    for (let i = 0; i <= 560; i += 14) {
      const s = Math.sin(k * i - t * 3), px = X0 + i;
      linie(x, px, Y, px, Y - 80 * s, "rgba(255,154,77,.55)", 1.5);
      linie(x, px, Y, px - 30 * s, Y + 40 * s, "rgba(126,224,245,.55)", 1.5);
    }
    x.lineWidth = 2.5; x.strokeStyle = C.acc; x.beginPath(); for (let i = 0; i <= 560; i += 4) { const s = Math.sin(k * i - t * 3); i ? x.lineTo(X0 + i, Y - 80 * s) : x.moveTo(X0, Y - 80 * s); } x.stroke();
    x.strokeStyle = C.sky; x.beginPath(); for (let i = 0; i <= 560; i += 4) { const s = Math.sin(k * i - t * 3); i ? x.lineTo(X0 + i - 30 * s, Y + 40 * s) : x.moveTo(X0 - 30 * s, Y + 40 * s); } x.stroke();
    text(x, "E", 70, 40, C.acc, "left", "italic 700 18px 'Times New Roman', serif"); text(x, "B", 26, 210, C.sky, "left", "italic 700 18px 'Times New Roman', serif");
    text(x, "direcția de propagare", 600, 166, C.muted, "right", "600 13px Inter, sans-serif");
    r.c.textContent = "3·10⁸ m/s"; r.u.textContent = "90°";
  });
};

/* ---------- Lucrarea de laborator (2.3): intensitatea câmpului gravitațional cu pendulul ---------- */
function rezultat(a, b) {
  if (!(b > 0)) return [fx(a, 2), "0"];
  const zec = (v) => { const e = Math.floor(Math.log10(v)), c = Math.floor(v / Math.pow(10, e) + 1e-9); return Math.max(0, -(e - (c <= 2 ? 2 : 1) + 1)); };
  let d = zec(b); const br = Math.round(b * Math.pow(10, d)) / Math.pow(10, d); d = zec(br);
  return [fx(a, d), fx(br, d)];
}
S.labg = (el, extra) => {
  const id = "labg", st = FIZ8.lab(id), C = culori(), NR = 4;
  st.rows = st.rows || []; st.v = st.v || {}; st.L = st.L || 0.8;
  const box = cutie(el, "Laboratorul virtual");
  const pasi = ["Alege lungimea firului <i>l</i>.", "Apasă „Pornește”: bila pleacă din poziția extremă și cronometrul pornește în același moment.",
    "Oprește cronometrul exact când bila revine a 10-a oară în poziția de plecare (contorul te ajută).",
    "Adaugă măsurarea în tabel. Fă 4 măsurări, de fiecare dată cu altă lungime a firului.",
    "Calculează perioada <i>T</i> = <i>t</i>/<i>N</i> și intensitatea câmpului gravitațional <i>g</i> = 4π²<i>l</i>/<i>T</i>², apoi valoarea medie."];
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 320, "Pendul gravitațional folosit în lucrarea de laborator");
  const ctl = controale(box, `<label>Lungimea firului <select class="inp" data-k="L">${[0.4, 0.6, 0.8, 1, 1.2].map((l) => `<option value="${l}">${fx(l, l % 1 ? 1 : 0)} m</option>`).join("")}</select></label>
    <span class="crono" data-k="c">${fx(0, 2)} s</span><span data-k="n" class="muted"></span>
    <button class="btn" data-k="s">Pornește</button><button class="btn alt" data-k="r">Reia</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  const sel = ctl.querySelector('[data-k="L"]'), bS = ctl.querySelector('[data-k="s"]');
  let faza = "gata", t0 = 0, tStop = 0, ultima = null;
  const T = () => PI2 * Math.sqrt(st.L / GT);
  sel.value = String(st.L);
  const reia = () => { faza = "gata"; bS.textContent = "Pornește"; bS.disabled = false; ultima = null; info.innerHTML = ""; sel.disabled = false; };
  sel.onchange = () => { st.L = +sel.value; FIZ8.salveaza(); reia(); };
  bS.onclick = () => {
    if (faza === "gata") { faza = "merge"; t0 = performance.now(); bS.textContent = "Oprește cronometrul"; sel.disabled = true; }
    else if (faza === "merge") {
      faza = "oprit"; tStop = performance.now(); bS.disabled = true;
      const t = Math.round((tStop - t0) / 10) / 100, n = Math.round(t / T());
      if (n < 3) { info.innerHTML = `<span class="small">Ai măsurat prea puține oscilații. Apasă „Reia” și măsoară 10 oscilații complete.</span>`; return; }
      ultima = { l: st.L, n, t };
      const folosita = st.rows.some((q) => q.l === st.L);
      info.innerHTML = `<span>Ai măsurat <b><i>t</i> = ${f2(t)}&nbsp;s</b> pentru <b><i>N</i> = ${n}</b> oscilații complete.</span>` +
        (st.rows.length >= NR ? `<span class="small muted">Tabelul are deja 4 măsurări.</span>` : folosita ? `<span class="small muted">Ai o măsurare cu această lungime. Alege altă lungime a firului.</span>` : `<button class="btn warm" data-k="a">Adaugă în tabel</button>`);
      const bA = info.querySelector('[data-k="a"]');
      if (bA) bA.onclick = () => { st.rows.push(ultima); FIZ8.salveaza(); reia(); tabel(); };
    }
  };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const per = (r) => r.t / r.n, gv = (r) => 4 * Math.PI * Math.PI * r.l / (per(r) * per(r));
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; const c = s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${c}" inputmode="decimal" aria-label="${k}">`; };
  function tabel() {
    const rows = st.rows, plin = rows.length === NR;
    const rowsOk = plin && rows.every((r, i) => ok("T" + i, per(r), 0.01) && ok("g" + i, gv(r), 0.02));
    const med = rows.length ? rows.reduce((s, r) => s + gv(r), 0) / rows.length : 0;
    const medOk = rowsOk && ok("mg", med, 0.01), devs = rows.map((r) => Math.abs(med - gv(r))), devM = devs.length ? devs.reduce((a, b) => a + b, 0) / devs.length : 0;
    let h = `<div class="sim"><h4 style="margin:0">Tabelul de măsurări</h4><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>l</i>, m</th><th><i>N</i></th><th><i>t</i>, s</th><th><i>T</i> = <i>t</i>/<i>N</i>, s</th><th><i>g</i> = 4π²<i>l</i>/<i>T</i>², N/kg</th><th>Δ<i>g</i>, N/kg</th></tr></thead><tbody>`;
    for (let i = 0; i < NR; i++) {
      const r = rows[i];
      h += r ? `<tr><td>${i + 1}</td><td>${fx(r.l, 1)}</td><td>${r.n}</td><td>${f2(r.t)}</td><td>${camp("T" + i, per(r), 0.01)}</td><td>${camp("g" + i, gv(r), 0.02)}</td><td>${medOk ? fx(devs[i], 2) : ""}</td></tr>`
        : `<tr><td>${i + 1}</td><td class="muted">—</td><td class="muted">—</td><td class="muted">—</td><td></td><td></td><td></td></tr>`;
    }
    if (rowsOk) h += `<tr><th>Media</th><td></td><td></td><td></td><td></td><td>${camp("mg", med, 0.01)}</td><td>${medOk ? "<b>" + fx(devM, 2) + "</b>" : ""}</td></tr>`;
    h += `</tbody></table></div>
      <div class="acts">${rows.length ? `<button class="btn" data-k="v">Verifică tabelul</button>` : ""}<button class="btn alt prof-only" data-k="pf">Completează (profesor)</button>${rows.length ? `<button class="btn alt" data-k="g">Golește tabelul</button>` : ""}</div>
      <p class="small muted">${!plin ? `Măsurări în tabel: ${rows.length} din 4.` : !rowsOk ? "Completează coloanele de calcul și apasă „Verifică tabelul”. Ia π² ≈ 9,87 și rotunjește la două zecimale." : !medOk ? "Calculează valoarea medie a lui g (media aritmetică a celor patru rezultate)." : ""}</p>`;
    if (medOk) {
      const [vm, ev] = rezultat(med, devM);
      h += `<div class="box ret"><h4>Rezultatul</h4><p><b><i>g</i> = (${vm} ± ${ev})&nbsp;N/kg</b></p>
        <p class="small">Δ<i>g</i> este eroarea absolută medie: media abaterilor rezultatelor de la valoarea medie. Valoarea din tabele pentru latitudinea Moldovei este <i>g</i> ≈ <span>${fmt(GT, 2)}&nbsp;N/kg</span>; eroarea relativă a rezultatului tău: <i>ε</i> ≈ ${fmt(100 * Math.abs(med - GT) / GT, 1)}&nbsp;%.</p></div>
        <label><b>Concluzia ta</b> (ce ai determinat, cât de precis, ce ar putea micșora erorile)</label><textarea data-k="co">${(st.concluzie || "").replace(/</g, "&lt;")}</textarea>
        <div class="acts"><button class="btn warm" data-k="sv">Salvează lucrarea</button><span data-k="sm" class="small">${st.gata ? "Lucrarea este salvată ca realizată." : ""}</span></div>`;
    }
    h += `</div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => i.oninput = () => { st.v[i.dataset.v] = i.value; });
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("v")) b("v").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => { rows.forEach((r, i) => { st.v["T" + i] = fmt(per(r), 3); st.v["g" + i] = fmt(gv(r), 2); }); if (plin) st.v.mg = fmt(med, 3); tabel(); };
    if (b("co")) b("co").oninput = (e) => { st.concluzie = e.target.value; };
    if (b("sv")) b("sv").onclick = () => {
      const m = b("sm");
      if ((st.concluzie || "").trim().length < 15) { m.textContent = "Scrie mai întâi o concluzie de cel puțin o propoziție."; return; }
      st.gata = true; FIZ8.salveaza(); m.textContent = FIZ8.prof() ? "În regimul profesor lucrarea nu se salvează." : "Lucrarea este salvată ca realizată.";
      extra && extra.gata && extra.gata();
    };
  }
  tabel();
  const A = 9 * Math.PI / 180;
  return bucla(P.c, () => {
    const now = performance.now(), Tp = T(), tt = faza === "gata" ? 0 : (now - t0) / 1000, th = A * Math.cos(PI2 * tt / Tp);
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const px = 320, py = 22, lpx = st.L * 220, bx = px + lpx * Math.sin(th), by = py + lpx * Math.cos(th);
    linie(x, px, py, px, py + lpx + 20, C.line, 1, true);
    x.fillStyle = C.muted; x.fillRect(px - 50, py - 8, 100, 8); linie(x, px, py, bx, by, C.ink, 2); disc(x, bx, by, 11, C.acc);
    text(x, "l = " + fx(st.L, 1) + " m", px + 60, py + 24, C.muted);
    const tc = faza === "merge" ? (now - t0) / 1000 : faza === "oprit" ? (tStop - t0) / 1000 : 0;
    ctl.querySelector('[data-k="c"]').textContent = f2(tc) + " s";
    ctl.querySelector('[data-k="n"]').textContent = faza === "gata" ? "" : "oscilații complete: " + Math.floor(tt / Tp);
  });
};

window.SIMS = S;
}
