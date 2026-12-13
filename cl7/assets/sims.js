/* Simulări interactive pentru Capitolul 2 „Interacțiuni” (clasa a VII-a).
   Fiecare simulare primește un element container și întoarce o funcție care o oprește.
   Notă: în simulări g = 10 N/kg (pe Pământ), cu excepția dinamometrului, unde g = 9,8 N/kg. */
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

const S = {};

/* ---------- Desene mici pentru cardurile temelor (statice) ---------- */
S.arta = (c, tip, k) => {
  const W = 320, H = 180; c.width = W * DPR; c.height = H * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0d2a2e"); g.addColorStop(1, "#071a24");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1;
  for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
  for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066", ve = "#5fe39a", ro = "#ff8f80";
  const baza = (y) => { x.fillStyle = sl; x.fillRect(30, y, 260, 4); };
  if (tip === "interactiune") {
    x.fillStyle = "#ff6b6b"; x.fillRect(70, 70, 44, 40); x.fillStyle = "#5aa8ff"; x.fillRect(114, 70, 44, 40);
    text(x, "N", 92, 96, "#fff", "center", "900 15px Inter, sans-serif"); text(x, "S", 136, 96, "#fff", "center", "900 15px Inter, sans-serif");
    x.fillStyle = "#cfd8e3"; x.fillRect(210, 86, 70, 8); x.beginPath(); x.moveTo(280, 82); x.lineTo(294, 90); x.lineTo(280, 98); x.fill();
    sageata(x, 240, 90, 206, 90, or, 4); sageata(x, 158, 90, 188, 90, cy, 4);
  } else if (tip === "vector") {
    for (let i = 0; i < 6; i++) linie(x, 60 + i * 40, 128, 60 + i * 40, 136, sl, 2);
    linie(x, 60, 132, 260, 132, sl, 2);
    cutieR(x, 40, 62, 60, 50, 6, BRUN, null);
    sageata(x, 100, 87, 260, 87, or, 5); disc(x, 100, 87, 5, cy);
    text(x, "F", 250, 74, or, "center", "italic 700 20px 'Times New Roman', serif");
  } else if (tip === "echilibru") {
    baza(20); linie(x, 160, 24, 160, 86, alb, 2);
    x.fillStyle = or; x.beginPath(); x.moveTo(130, 110); x.lineTo(190, 110); x.lineTo(172, 86); x.lineTo(148, 86); x.fill();
    sageata(x, 160, 86, 160, 40, cy, 4); sageata(x, 160, 98, 160, 144, ve, 4);
  } else if (tip === "greutate") {
    const gr = x.createRadialGradient(150, 230, 20, 160, 250, 170); gr.addColorStop(0, "#3aa0ff"); gr.addColorStop(1, "#0b3d73");
    x.fillStyle = gr; x.beginPath(); x.arc(160, 260, 150, 0, PI2); x.fill();
    disc(x, 160, 60, 14, "#ff5a5a"); linie(x, 160, 46, 164, 38, ve, 3);
    sageata(x, 160, 60, 160, 98, ve, 4);
    disc(x, 63, 126, 8, "#ff5a5a"); disc(x, 257, 126, 8, "#ff5a5a"); sageata(x, 63, 126, 79, 148, ve, 3); sageata(x, 257, 126, 241, 148, ve, 3);
  } else if (tip === "resort" || tip === "dinamometru") {
    baza(18); resortZ(x, 120, 22, 120, 112, cy, 12, 12, 3);
    cutieR(x, 100, 112, 40, 34, 5, or, null);
    sageata(x, 120, 112, 120, 74, ve, 4); sageata(x, 120, 129, 120, 167, ro, 4);
    if (tip === "dinamometru") {
      cutieR(x, 196, 20, 46, 150, 8, "rgba(255,255,255,.1)", sl);
      for (let i = 0; i <= 6; i++) { linie(x, 204, 36 + i * 20, 216, 36 + i * 20, alb, 2); }
      linie(x, 214, 96, 236, 96, or, 3);
    } else { linie(x, 200, 22, 200, 150, sl, 1, true); linie(x, 190, 112, 210, 112, alb, 2); text(x, "Δl", 216, 100, alb, "left", "italic 700 16px 'Times New Roman', serif"); }
  } else if (tip === "frecare") {
    linie(x, 20, 132, 300, 132, sl, 3);
    for (let i = 24; i < 300; i += 12) linie(x, i, 132, i - 8, 142, sl, 1);
    cutieR(x, 80, 82, 90, 50, 6, BRUN, null);
    sageata(x, 170, 107, 250, 107, cy, 4); sageata(x, 125, 129, 45, 129, ro, 4);
  } else if (tip === "eroare") {
    linie(x, 30, 110, 290, 110, sl, 2);
    for (let i = 0; i <= 13; i++) linie(x, 30 + i * 20, 104, 30 + i * 20, 116, sl, 1);
    x.fillStyle = "rgba(95,227,154,.25)"; x.fillRect(120, 70, 90, 30); linie(x, 165, 60, 165, 104, ve, 2, true);
    [[130, cy], [150, cy], [178, cy], [196, cy]].forEach(([px, cl]) => disc(x, px, 85, 6, cl));
    text(x, "± ΔX", 165, 150, or, "center", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "resortk") {
    linie(x, 50, 150, 290, 150, alb, 2); linie(x, 50, 150, 50, 20, alb, 2);
    linie(x, 50, 150, 270, 40, cy, 3); linie(x, 50, 150, 280, 100, or, 3);
    [[94, 128], [138, 106], [182, 84]].forEach(([a, b]) => disc(x, a, b, 5, cy));
    [[110, 132], [170, 114], [230, 106]].forEach(([a, b]) => disc(x, a, b - 4, 5, or));
  } else if (tip === "cursa") {
    linie(x, 20, 130, 300, 130, sl, 3);
    cutieR(x, 90, 92, 90, 30, 8, cy, null); disc(x, 110, 126, 9, alb); disc(x, 160, 126, 9, alb);
    sageata(x, 180, 107, 260, 107, or, 4);
  } else if (tip === "fluide") {
    cutieR(x, 100, 40, 120, 110, 6, null, sl); x.fillStyle = "rgba(90,168,255,.45)"; x.fillRect(102, 70, 116, 78);
    for (let i = 0; i < 3; i++) sageata(x, 130 + i * 30, 130, 130 + i * 30, 104 - i * 6, cy, 3);
  } else if (tip === "energie") {
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.moveTo(30, 40); x.quadraticCurveTo(160, 230, 290, 40); x.stroke();
    disc(x, 62, 72, 10, or); disc(x, 160, 134, 10, cy);
  } else if (tip === "parghie") {
    x.fillStyle = sl; x.beginPath(); x.moveTo(160, 120); x.lineTo(146, 148); x.lineTo(174, 148); x.fill();
    x.save(); x.translate(160, 118); x.rotate(-0.12); x.fillStyle = or; x.fillRect(-120, -5, 240, 8); x.restore();
    cutieR(x, 50, 106, 34, 26, 4, cy, null); sageata(x, 262, 72, 262, 100, ve, 4);
  } else if (tip === "rezumat") {
    [[40, 40, cy], [120, 54, or], [200, 40, ve]].forEach(([px, py, col]) => { x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(px, py, 76, 92, 10) : x.rect(px, py, 76, 92); x.fill(); x.stroke(); x.fillStyle = col; x.fillRect(px + 12, py + 18, 40, 6); x.fillStyle = sl; x.fillRect(px + 12, py + 34, 52, 4); x.fillRect(px + 12, py + 46, 46, 4); });
  } else if (tip === "evaluare") {
    for (let i = 0; i < 4; i++) { const y = 42 + i * 30; x.strokeStyle = i < 3 ? ve : sl; x.lineWidth = 2; x.strokeRect(70, y - 10, 18, 18); if (i < 3) linie(x, 73, y, 78, y + 5, ve, 3), linie(x, 78, y + 5, 86, y - 6, ve, 3); x.fillStyle = sl; x.fillRect(100, y - 3, 140 - i * 14, 6); }
    text(x, "25 p", 262, 100, or, "center", "900 24px Inter, sans-serif");
  } else {   // lucrare de laborator
    baza(18); resortZ(x, 160, 22, 160, 110, cy, 10, 10, 3); cutieR(x, 142, 110, 36, 30, 5, or, null);
  }
  return null;
};

/* ---------- Animația de pe prima pagină: forța elastică și forța de frecare ---------- */
S.hero = (c) => {
  c.width = 640 * DPR; c.height = 480 * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const alb = "rgba(255,255,255,.95)", slab = "rgba(255,255,255,.35)", acc = "#ff8a5c", cy = "#7ee0f5", ve = "#5fe39a";
  let t = 0;
  const desen = () => {
    x.clearRect(0, 0, 640, 480);
    // resortul cu un corp care oscilează
    const px = 150, py = 40, dl = 150 + 34 * Math.cos(PI2 * t / 1.6) * Math.exp(-0.05 * (t % 12));
    x.fillStyle = slab; x.fillRect(px - 60, py - 10, 120, 10);
    resortZ(x, px, py, px, py + dl, alb, 14, 14, 2.5);
    cutieR(x, px - 28, py + dl, 56, 46, 8, acc, null);
    sageata(x, px, py + dl, px, py + dl - 50 * dl / 150, ve, 4);
    sageata(x, px, py + dl + 23, px, py + dl + 73, "#ff8f80", 4);
    // corpul tras uniform cu dinamometrul
    const yb = 410, s = (t * 40) % 260, bx = 300 + s;
    x.strokeStyle = slab; x.lineWidth = 2; x.beginPath(); x.moveTo(290, yb); x.lineTo(640, yb); x.stroke();
    cutieR(x, bx - 60, yb - 50, 60, 50, 6, "#c58a52", null);
    linie(x, bx, yb - 25, bx + 18, yb - 25, alb, 2);
    resortZ(x, bx + 18, yb - 25, bx + 70, yb - 25, cy, 8, 6, 2);
    cutieR(x, bx + 70, yb - 34, 40, 18, 4, null, slab);
    sageata(x, bx, yb - 25, bx + 70, yb - 25, "#ffd166", 4);
    sageata(x, bx - 30, yb - 3, bx - 100, yb - 3, "#ff8f80", 4);
    x.fillStyle = "rgba(255,255,255,.8)"; x.font = "600 15px Inter, sans-serif";
    x.fillText("forța elastică", px + 60, py + dl - 26); x.fillText("forța de frecare", 340, 466);
  };
  if (redus()) { t = 0.3; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- Deformarea elastică și plastică (tema 2.1) ---------- */
S.deformare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: deformarea elastică și deformarea plastică");
  indemn(box, "Trage de capătul resortului sau apasă bila de plastilină de sus, apoi dă drumul.");
  const P = panza(box, 640, 250, "Un resort și o bilă de plastilină care pot fi deformate cu cursorul");
  const r = afisaj(box, [["c", "Corpul"], ["d", "Deformarea"], ["f", "Forma revine?"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="r">Reia</button>`);
  const X0 = 40, L0 = 170, Y = 120, MASA = 210;
  let ext = 0, v = 0, tR = false, h = 84, tP = false, hStart = 84, ultim = "";
  const reia = () => { ext = 0; v = 0; h = 84; ultim = ""; };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  tragere(P, {
    start: (px, py) => {
      if (px < 330 && Math.abs(px - (X0 + L0 + ext)) < 40 && Math.abs(py - Y) < 45) { tR = true; ultim = "r"; return true; }
      if (px > 360 && py < MASA) { tP = true; hStart = h; ultim = "p"; return true; }
      return false;
    },
    muta: (px, py) => {
      if (tR) { ext = Math.max(-70, Math.min(110, px - X0 - L0)); v = 0; }
      if (tP) h = Math.max(26, Math.min(hStart, MASA - py));
    },
    lasa: () => { tR = false; tP = false; }
  });
  return bucla(P.c, (dt) => {
    if (!tR) { v += (-90 * ext - 2.2 * v) * dt; ext += v * dt; if (Math.abs(ext) < 0.05 && Math.abs(v) < 0.5) { ext = 0; v = 0; } }
    const x = P.x; x.clearRect(0, 0, 640, 250);
    // peretele și resortul
    x.fillStyle = C.muted; x.fillRect(X0 - 14, Y - 50, 14, 100);
    const xe = X0 + L0 + ext;
    resortZ(x, X0, Y, xe, Y, C.sky, 14, 14, 2.5);
    disc(x, xe + 8, Y, 10, C.acc);
    linie(x, X0 + L0 + 8, Y + 40, X0 + L0 + 8, Y + 58, C.line, 1, true);
    if (Math.abs(ext) > 1) text(x, "Δl = " + fx(Math.abs(ext) / 20, 1) + " cm", X0, 36, C.ink);
    if (tR && ext > 4) sageata(x, xe + 18, Y, xe + 68, Y, C.ok, 4);
    if (tR && ext < -4) sageata(x, xe + 68, Y, xe + 18, Y, C.ok, 4);
    text(x, "resort", X0 + L0 / 2, 200, C.muted, "center");
    // masa și plastilina
    linie(x, 360, MASA, 600, MASA, C.muted, 2);
    const w = 84 * 84 / h;
    x.fillStyle = "#e0a35a"; x.beginPath(); x.ellipse(480, MASA - h / 2, w / 2, h / 2, 0, 0, PI2); x.fill();
    if (tP) sageata(x, 480, MASA - h - 50, 480, MASA - h - 4, C.ok, 4);
    text(x, "plastilină", 480, 240, C.muted, "center");
    // afișajul
    if (ultim === "r") { r.c.textContent = "resort"; r.d.textContent = "elastică"; r.f.textContent = tR ? "—" : "da"; }
    else if (ultim === "p") { r.c.textContent = "plastilină"; r.d.textContent = h < 83 ? "plastică" : "—"; r.f.textContent = h < 83 && !tP ? "nu" : "—"; }
    else { r.c.textContent = "—"; r.d.textContent = "—"; r.f.textContent = "—"; }
  });
};

/* ---------- Dinamometrul și forța de greutate (tema 2.4) ---------- */
S.dinamometru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dinamometrul și forța de greutate");
  indemn(box, "Alege masa corpului și locul unde se află. Poți trage corpul în jos cu cursorul.");
  const P = panza(box, 640, 320, "Un corp suspendat de un dinamometru, pe Pământ, pe Lună, pe Marte sau pe Jupiter");
  const ctl = controale(box, `<label>Masa <input type="range" min="100" max="1000" step="100" value="300" data-k="m"> <b data-v="m">300 g</b></label>
    <label>Locul <select data-k="g"><option value="9.8">Pământ</option><option value="1.6">Luna</option><option value="3.7">Marte</option><option value="24.8">Jupiter</option></select></label>`);
  const r = afisaj(box, [["m", "Masa corpului"], ["g", "Intensitatea g"], ["G", "Forța de greutate G = m · g"], ["D", "Dinamometrul arată"]]);
  const nota = document.createElement("p"); nota.className = "small muted";
  nota.textContent = "Masa corpului este aceeași oriunde. Forța de greutate depinde de locul unde se află corpul."; box.appendChild(nota);
  const NUME = { "9.8": "Pământ", "1.6": "Luna", "3.7": "Marte", "24.8": "Jupiter" }, CUL = { "9.8": "#3a8dde", "1.6": "#b8bcc6", "3.7": "#d7663a", "24.8": "#d9a066" };
  const im = ctl.querySelector('[data-k="m"]'), ig = ctl.querySelector('[data-k="g"]');
  let m = 0.3, gv = 9.8, F = 0, vF = 0, extra = 0, tras = false;
  im.oninput = () => { m = +im.value / 1000; ctl.querySelector('[data-v="m"]').textContent = im.value + " g"; };
  ig.onchange = () => { gv = +ig.value; };
  const X = 220, Y0 = 50, PXN = 5, MAX = 30;   // scala: 5 px pentru 1 N, până la 30 N
  tragere(P, {
    start: (px, py) => Math.abs(px - X) < 60 && py > Y0 + 60,
    muta: (px, py) => { tras = true; const G = m * gv; const yb = Y0 + G * PXN + 76; extra = Math.max(0, Math.min(MAX - G, (py - yb) / PXN)); },
    lasa: () => { tras = false; extra = 0; }
  });
  return bucla(P.c, (dt) => {
    const G = m * gv, tinta = Math.min(MAX, G + extra);
    if (tras) { F = tinta; vF = 0; } else { vF += (-60 * (F - tinta) - 5 * vF) * dt; F += vF * dt; }
    const x = P.x; x.clearRect(0, 0, 640, 320);
    suport(x, C, X - 60, X + 60, 20);
    linie(x, X, 20, X, Y0, C.ink, 2);
    cutieR(x, X - 26, Y0, 52, 170, 8, "rgba(255,255,255,.08)", C.line);
    for (let n = 0; n <= MAX; n += 1) {
      const y = Y0 + 10 + n * PXN, lung = n % 5 === 0 ? 12 : 6;
      linie(x, X - 24, y, X - 24 + lung, y, C.muted, 1);
      if (n % 5 === 0) text(x, String(n), X - 34, y + 4, C.muted, "right", "600 11px Inter, sans-serif");
    }
    text(x, "N", X - 34, Y0 - 4, C.muted, "right", "600 11px Inter, sans-serif");
    const yp = Y0 + 10 + Math.max(0, F) * PXN;
    resortZ(x, X + 6, Y0 + 6, X + 6, yp, C.sky, 10, 6, 1.6);
    linie(x, X - 18, yp, X + 18, yp, C.acc, 3);
    linie(x, X + 6, yp, X + 6, yp + 76, C.ink, 2);
    const yc = yp + 76, lat = 26 + m * 24;
    x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.arc(X + 6, yc - 4, 5, 0, Math.PI); x.stroke();
    cutieR(x, X + 6 - lat / 2, yc + 2, lat, 22 + m * 12, 5, BRUN, null);
    const hc = 22 + m * 12, ycc = yc + 2 + hc / 2, lG = Math.max(8, Math.min(70, G * 4));
    sageata(x, X + 6, ycc, X + 6, ycc + lG, C.ok, 3);
    text(x, "G", X + 14, ycc + lG - 2, C.ok, "left", "italic 700 16px 'Times New Roman', serif");
    if (tras && extra > 0.2) sageata(x, X + 6 - lat / 2 + 6, yc + 2 + hc, X + 6 - lat / 2 + 6, yc + 2 + hc + 50, C.acc, 3);
    // planeta
    const k = String(gv); disc(x, 500, 150, 60, CUL[k]);
    text(x, NUME[k], 500, 236, C.ink, "center", "700 15px Inter, sans-serif");
    text(x, "g = " + fmt(gv, 1) + " N/kg", 500, 258, C.muted, "center");
    r.m.textContent = fmt(m * 1000, 0) + " g = " + fmt(m, 1) + " kg";
    r.g.textContent = fmt(gv, 1) + " N/kg";
    r.G.textContent = fmt(G, 2) + " N";
    r.D.textContent = fmt(Math.max(0, F), 2) + " N";
  });
};

/* ---------- Compunerea forțelor coliniare și echilibrul (temele 2.2 și 2.3) ---------- */
S.forte = (el) => {
  const C = culori(), box = cutie(el, "Simulare: compunerea forțelor coliniare");
  indemn(box, "Trage de vârfurile săgeților ca să schimbi forțele. O diviziune = 10 N.");
  const P = panza(box, 640, 280, "O ladă trasă de două forțe și rezultanta lor");
  const ctl = controale(box, `<label><input type="radio" name="fs" value="o" checked> Sensuri opuse</label>
    <label><input type="radio" name="fs" value="s"> Același sens</label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["a", "F1"], ["b", "F2"], ["R", "Rezultanta R"]]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  let F1 = 50, F2 = 30, mod = "o", s = 0, v = 0, tras = 0;
  const PX = 2, BW = 90, CX = 320;
  const reia = () => { s = 0; v = 0; };
  ctl.querySelectorAll("input").forEach((i) => i.onchange = () => { mod = i.value; reia(); });
  ctl.querySelector('[data-k="r"]').onclick = () => { F1 = 50; F2 = 30; reia(); };
  const varf = () => {
    const c = CX + s;
    return { a: [c + BW / 2 + F1 * PX, 146], b: [c - BW / 2 - F2 * PX, 146] };
  };
  tragere(P, {
    start: (px, py) => { const t = varf(); if (Math.hypot(px - t.a[0], py - t.a[1]) < 26) tras = 1; else if (Math.hypot(px - t.b[0], py - t.b[1]) < 26) tras = 2; else return false; return true; },
    muta: (px) => {
      const c = CX + s, val = (d) => Math.max(0, Math.min(100, Math.round(d / PX / 10) * 10));
      if (tras === 1) F1 = val(px - c - BW / 2);
      if (tras === 2) F2 = val(c - BW / 2 - px);
    },
    lasa: () => { tras = 0; }
  });
  return bucla(P.c, (dt) => {
    const R = mod === "o" ? F1 - F2 : F1 + F2;
    if (!tras) { v += R * 0.08 * dt * 10; s += v * dt; if (Math.abs(s) > 60) reia(); }
    const x = P.x; x.clearRect(0, 0, 640, 280);
    const c = CX + s, yP = 190;
    linie(x, 10, yP, 630, yP, C.muted, 2);
    for (let i = -15; i <= 15; i++) linie(x, CX + i * 20, yP + 2, CX + i * 20, yP + (i % 5 ? 6 : 10), C.line, 1);
    cutieR(x, c - BW / 2, yP - 80, BW, 72, 6, BRUN, null);
    disc(x, c - 24, yP - 4, 7, C.muted); disc(x, c + 24, yP - 4, 7, C.muted);
    const t = varf();
    sageata(x, c + BW / 2, t.a[1], t.a[0], t.a[1], C.sky, 4);
    text(x, "F1 = " + F1 + " N", t.a[0] - 6, t.a[1] - 12, C.sky, "right");
    if (mod === "o") sageata(x, c - BW / 2, t.b[1], t.b[0], t.b[1], C.acc, 4); else sageata(x, t.b[0], t.b[1], c - BW / 2 - 2, t.b[1], C.acc, 4);
    text(x, "F2 = " + F2 + " N", t.b[0] + 6, t.b[1] - 12, C.acc, "left");
    disc(x, t.a[0], t.a[1], 7, "rgba(255,255,255,.35)"); disc(x, t.b[0], t.b[1], 7, "rgba(255,255,255,.35)");
    linie(x, c, yP - 44, c, 232, C.line, 1, true); disc(x, c, yP - 44, 4, C.ink);
    if (R !== 0) { sageata(x, c, 240, c + R * PX, 240, C.ok, 5); text(x, "R = " + Math.abs(R) + " N", c + R * PX / 2, 268, C.ok, "center"); }
    else text(x, "R = 0", c, 250, C.ok, "center");
    r.a.textContent = F1 + " N"; r.b.textContent = F2 + " N";
    r.R.textContent = Math.abs(R) + " N" + (R > 0 ? " →" : R < 0 ? " ←" : "");
    nota.textContent = R === 0 ? "R = 0: forțele se echilibrează. Viteza lăzii nu se schimbă: ea rămâne în repaus sau se mișcă uniform." :
      mod === "o" ? "Sensuri opuse: R = F1 − F2, în sensul forței mai mari. Viteza lăzii se schimbă în sensul rezultantei." :
      "Același sens: R = F1 + F2. Viteza lăzii se schimbă în sensul rezultantei.";
  });
};

/* ---------- Legea lui Hooke (tema 2.5) ---------- */
S.resort = (el) => {
  const C = culori(), box = cutie(el, "Simulare: legea lui Hooke");
  indemn(box, "Agață corpuri de câte 50 g sau trage corpul în jos cu cursorul. Urmărește punctul pe grafic.");
  const P = panza(box, 640, 320, "Un resort de care se agață corpuri și graficul forței elastice în funcție de alungire");
  const ctl = controale(box, `<label>Resortul <select data-k="k"><option value="50">A</option><option value="100">B</option><option value="200">C</option></select></label>
    <button class="btn" data-k="p">+ corp</button><button class="btn alt" data-k="m">− corp</button><button class="btn alt" data-k="s">Șterge graficul</button>`);
  const r = afisaj(box, [["n", "Corpuri de 50 g"], ["F", "Forța elastică"], ["d", "Alungirea Δl"], ["k", "k = Fel : Δl"]]);
  const COL = { 50: C.acc, 100: C.sky, 200: C.ok };
  let k = 50, n = 2, dl = 0, v = 0, tras = false, pct = [];
  const sel = ctl.querySelector('[data-k="k"]');
  sel.onchange = () => { k = +sel.value; };
  ctl.querySelector('[data-k="p"]').onclick = () => { n = Math.min(6, n + 1); };
  ctl.querySelector('[data-k="m"]').onclick = () => { n = Math.max(0, n - 1); };
  ctl.querySelector('[data-k="s"]').onclick = () => { pct = []; };
  const PXCM = 20, X = 170, Y0 = 26, L0 = 100;   // 1 cm = 20 px; lungimea inițială 5 cm
  tragere(P, {
    start: (px, py) => Math.abs(px - X) < 50 && Math.abs(py - (Y0 + L0 + dl * PXCM + 20)) < 50,
    muta: (px, py) => { tras = true; v = 0; dl = Math.max(0, Math.min(8, (py - Y0 - L0 - 10) / PXCM)); },
    lasa: () => { tras = false; }
  });
  const gx = (d) => 400 + d * 28, gy = (f) => 280 - f * 60;   // grafic: Δl 0…8 cm, F 0…4 N
  return bucla(P.c, (dt) => {
    const eq = n * 0.5 / k * 100;   // alungirea de echilibru, în cm
    if (!tras) { v += (-120 * (dl - eq) - 6 * v) * dt; dl += v * dt; if (Math.abs(dl - eq) < 0.003 && Math.abs(v) < 0.02) { dl = eq; v = 0; if (n > 0 && !pct.some((p) => p.k === k && p.n === n)) pct.push({ k, n, d: eq, f: n * 0.5 }); } }
    const Fel = k * dl / 100;
    const x = P.x; x.clearRect(0, 0, 640, 320);
    suport(x, C, X - 70, X + 70, Y0);
    // rigla
    linie(x, 80, Y0, 80, Y0 + 14 * PXCM, C.line, 1);
    for (let i = 0; i <= 14; i++) { linie(x, 80, Y0 + i * PXCM, 88, Y0 + i * PXCM, C.muted, 1); if (i % 2 === 0) text(x, String(i), 74, Y0 + i * PXCM + 4, C.muted, "right", "600 11px Inter, sans-serif"); }
    text(x, "cm", 74, Y0 + 14 * PXCM + 18, C.muted, "right", "600 11px Inter, sans-serif");
    const yl0 = Y0 + L0, ye = yl0 + dl * PXCM;
    linie(x, 88, yl0, X + 60, yl0, C.line, 1, true);
    resortZ(x, X, Y0, X, ye, COL[k], 12, 12, 2.5);
    linie(x, X, ye, X, ye + 10, C.ink, 2);
    for (let i = 0; i < n; i++) cutieR(x, X - 20, ye + 10 + i * 13, 40, 12, 3, BRUN, BRUN2);
    if (dl > 0.15) { linie(x, X + 50, yl0, X + 50, ye, C.acc, 2); text(x, "Δl", X + 56, (yl0 + ye) / 2 + 5, C.acc, "left", "italic 700 15px 'Times New Roman', serif"); }
    if (Fel > 0.05) { const lF = Math.min(80, Fel * 24); sageata(x, X, ye + 10, X, ye + 10 - lF, C.ink, 3); text(x, "Fel", X - 12, ye + 6 - lF, C.ink, "right", "italic 700 15px 'Times New Roman', serif"); }
    if (n > 0) { const lG = Math.min(80, n * 0.5 * 24), yg = ye + 10 + (n * 13 - 1) / 2; sageata(x, X, yg, X, yg + lG, C.bad, 3); text(x, "G", X + 10, yg + lG - 2, C.bad, "left", "italic 700 15px 'Times New Roman', serif"); }
    // graficul
    linie(x, gx(0), gy(0), gx(8.4), gy(0), C.ink, 1.5); linie(x, gx(0), gy(0), gx(0), gy(4.3), C.ink, 1.5);
    for (let i = 1; i <= 8; i++) { linie(x, gx(i), gy(0), gx(i), gy(0) + 4, C.muted, 1); text(x, String(i), gx(i), gy(0) + 16, C.muted, "center", "600 11px Inter, sans-serif"); }
    for (let i = 1; i <= 4; i++) { linie(x, gx(0) - 4, gy(i), gx(0), gy(i), C.muted, 1); text(x, String(i), gx(0) - 8, gy(i) + 4, C.muted, "right", "600 11px Inter, sans-serif"); }
    text(x, "Δl, cm", gx(8.4), gy(0) - 8, C.muted, "right", "600 12px Inter, sans-serif");
    text(x, "F, N", gx(0) + 8, gy(4.3) + 4, C.muted, "left", "600 12px Inter, sans-serif");
    [50, 100, 200].forEach((kk) => {
      if (!pct.some((p) => p.k === kk)) return;
      const dm = Math.min(8.4, 430 / kk); linie(x, gx(0), gy(0), gx(dm), gy(kk * dm / 100), COL[kk], 1.5, true);
    });
    pct.forEach((p) => disc(x, gx(p.d), gy(p.f), 5, COL[p.k]));
    if (dl <= 8.4 && Fel <= 4.3) { x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.arc(gx(dl), gy(Fel), 7, 0, PI2); x.stroke(); }
    r.n.textContent = String(n);
    r.F.textContent = fmt(Fel, 2) + " N";
    r.d.textContent = fmt(dl, 2) + " cm";
    r.k.textContent = dl > 0.1 ? fmt(Fel / (dl / 100), 0) + " N/m" : "—";
  });
};

/* ---------- Forța de frecare (tema 2.6) ---------- */
S.frecare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: forța de frecare");
  indemn(box, "Trage mânerul dinamometrului spre dreapta. Corpul pornește doar când forța de tracțiune devine destul de mare.");
  const P = panza(box, 640, 240, "Un corp tras cu dinamometrul pe o suprafață orizontală");
  const ctl = controale(box, `<label>Suprafața <select data-k="s"><option value="0.3">lemn pe lemn</option><option value="0.6">șmirghel</option><option value="0.05">gheață</option><option value="0.02">pe role</option></select></label>
    <label>Masa <select data-k="m"><option value="0.5">0,5 kg</option><option value="1" selected>1 kg</option><option value="2">2 kg</option></select></label>
    <button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["G", "Greutatea G"], ["T", "Dinamometrul arată"], ["F", "Forța de frecare"], ["p", "Frecarea, din G"]]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  const Y = 180, BW = 90, BH = 56, LF = 110, KD = 0.15;   // KD: newtoni pe pixel de întindere a resortului dinamometrului
  let mu = 0.3, m = 1, bx = 130, hx = 130 + BW + LF, merge = false, tras = false;
  const reia = () => { bx = 130; hx = 130 + BW + LF; merge = false; };
  ctl.querySelector('[data-k="s"]').onchange = (e) => { mu = +e.target.value; reia(); };
  ctl.querySelector('[data-k="m"]').onchange = (e) => { m = +e.target.value; reia(); };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  tragere(P, {
    start: (px, py) => px > bx + BW + 30 && Math.abs(py - (Y - BH / 2)) < 50,
    muta: (px) => { tras = true; hx = Math.max(bx + BW + LF, Math.min(625, px)); },
    lasa: () => { tras = false; hx = bx + BW + LF; }
  });
  return bucla(P.c, () => {
    const G = m * 10, Fal = mu * G, Frep = 1.25 * Fal;
    let F = (hx - bx - BW - LF) * KD;
    if (!merge && F > Frep) merge = true;
    if (merge) {
      if (F >= Fal) { bx = Math.max(bx, hx - LF - BW - Fal / KD); F = (hx - bx - BW - LF) * KD; }
      else merge = false;
    }
    const capat = bx > 640 - BW - LF - 30;
    const x = P.x; x.clearRect(0, 0, 640, 240);
    const role = mu < 0.03;
    // suprafața
    const cul = mu >= 0.6 ? "#8b7a5a" : mu <= 0.05 && !role ? "#bfe6ff" : C.muted;
    x.fillStyle = cul; x.globalAlpha = 0.35; x.fillRect(0, Y, 640, 24); x.globalAlpha = 1;
    linie(x, 0, Y, 640, Y, cul, 2);
    const yb = role ? Y - 14 : Y;
    if (role) for (let i = 0; i < 3; i++) disc(x, bx + 18 + i * 27, Y - 7, 7, C.muted);
    cutieR(x, bx, yb - BH, BW, BH, 6, BRUN, null);
    if (m >= 2) cutieR(x, bx + 18, yb - BH - 22, 54, 22, 4, BRUN2, null);
    // dinamometrul: tija, resortul, carcasa și mânerul
    const yd = yb - BH / 2, xs = bx + BW;
    linie(x, xs, yd, xs + 20, yd, C.ink, 2);
    resortZ(x, xs + 20, yd, hx - 40, yd, C.sky, 8, 6, 2);
    cutieR(x, xs + 14, yd - 12, hx - 40 - xs - 4, 24, 6, null, C.line);
    linie(x, hx - 40, yd, hx, yd, C.ink, 3);
    cutieR(x, hx - 4, yd - 16, 14, 32, 5, C.acc, null);
    // forțele
    const L = (f) => Math.min(120, f * 8);
    if (F > 0.05) sageata(x, xs, yd, xs + L(F), yd, C.ok, 4);
    if (F > 0.05) sageata(x, bx + BW / 2, yb - 3, bx + BW / 2 - L(F), yb - 3, C.bad, 4);
    if (F > 0.05) { text(x, "Ft", xs + L(F) - 4, yd - 18, C.ok, "right"); text(x, "Ff", bx + BW / 2 - L(F) - 6, yb - 8, C.bad, "right"); }
    if (capat) text(x, "Apasă „Reia” ca să tragi din nou.", 320, 30, C.ink, "center");
    r.G.textContent = fmt(G, 0) + " N";
    r.T.textContent = fmt(F, 2) + " N";
    r.F.textContent = fmt(F, 2) + " N";
    r.p.textContent = F > 0.01 ? fmt(F / G * 100, 0) + " %" : "—";
    nota.textContent = merge ? "Corpul se mișcă uniform: dinamometrul arată forța de frecare de alunecare." :
      F > 0.01 ? "Corpul stă pe loc: frecarea de repaus echilibrează forța de tracțiune." : "Trage de mâner. Compară suprafețele și masele.";
  });
};

/* ---------- Măsurări repetate și eroarea absolută (tema 2.8) ---------- */
S.eroare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: măsurări repetate și eroarea absolută");
  indemn(box, "Apasă „Măsoară” de mai multe ori. Fiecare măsurare a lungimii creionului iese puțin altfel.");
  const P = panza(box, 640, 150, "Un creion așezat pe o riglă și rezultatul ultimei măsurări");
  const ctl = controale(box, `<label>Instrumentul <select data-k="i"><option value="r">rigla (diviziunea 1 mm)</option><option value="p">panglica (diviziunea 0,5 cm)</option></select></label>
    <button class="btn" data-k="m">Măsoară</button><button class="btn alt" data-k="s">Șterge</button>`);
  const tab = document.createElement("div"); tab.className = "tabwrap"; box.appendChild(tab);
  const ADEV = 14.63;
  let ins = "r", val = [];
  const pas = () => ins === "r" ? 0.1 : 0.5, sd = () => ins === "r" ? 0.12 : 0.4;
  const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += Math.random(); return (s - 3) / Math.sqrt(0.5); };
  const desen = () => {
    const x = P.x; x.clearRect(0, 0, 640, 150);
    const x0 = 40, pc = 35;   // 1 cm = 35 px
    cutieR(x, x0 - 10, 70, 590, 46, 4, "rgba(255,230,150,.15)", C.line);
    for (let i = 0; i <= 160; i++) { const xx = x0 + i * pc / 10, h = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6; linie(x, xx, 70, xx, 70 + h, C.muted, 1); if (i % 10 === 0) text(x, String(i / 10), xx, 104, C.muted, "center", "600 11px Inter, sans-serif"); }
    // creionul
    const xe = x0 + ADEV * pc;
    x.fillStyle = "#f2c14e"; x.fillRect(x0, 46, xe - x0 - 26, 16);
    x.fillStyle = "#e8b987"; x.beginPath(); x.moveTo(xe - 26, 46); x.lineTo(xe, 54); x.lineTo(xe - 26, 62); x.fill();
    x.fillStyle = "#ff8f80"; x.fillRect(x0, 46, 10, 16);
    if (val.length) {
      const u = val[val.length - 1], xu = x0 + u * pc;
      sageata(x, xu, 20, xu, 66, C.ok, 3);
      text(x, fx(u, ins === "r" ? 1 : 1) + " cm", xu + 6, 26, C.ok);
    }
    text(x, "cm", 620, 136, C.muted, "right", "600 11px Inter, sans-serif");
  };
  const scrie = () => {
    if (!val.length) { tab.innerHTML = "<p class='small muted'>Încă nu ai nicio măsurare.</p>"; desen(); return; }
    const n = val.length, med = val.reduce((a, b) => a + b, 0) / n, err = val.map((v) => Math.abs(med - v)), em = err.reduce((a, b) => a + b, 0) / n;
    tab.innerHTML = `<table class="tab"><thead><tr><th>Nr.</th><th><i>X</i>, cm</th><th>Δ<i>X</i>, cm</th></tr></thead><tbody>${val.map((v, i) => `<tr><td>${i + 1}</td><td>${fx(v, 1)}</td><td>${fx(err[i], 2)}</td></tr>`).join("")}</tbody></table>
      <p class="small"><i>X</i><sub>med</sub> = ${fx(med, 2)} cm; &nbsp; Δ<i>X</i><sub>med</sub> = ${fx(em, 2)} cm; &nbsp; <b><i>X</i> = (${fx(med, 2)} ± ${fx(em, 2)}) cm</b></p>`;
    desen();
  };
  ctl.querySelector('[data-k="i"]').onchange = (e) => { ins = e.target.value; val = []; scrie(); };
  ctl.querySelector('[data-k="m"]').onclick = () => {
    if (val.length >= 10) val.shift();
    val.push(Math.round((ADEV + gauss() * sd()) / pas()) * pas()); scrie();
  };
  ctl.querySelector('[data-k="s"]').onclick = () => { val = []; scrie(); };
  scrie();
  return null;
};

window.SIMS = S;
}
