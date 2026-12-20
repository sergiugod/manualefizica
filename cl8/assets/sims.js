/* Simulări interactive pentru Capitolul I (oscilații și unde).
   Fiecare simulare primește un element container și întoarce o funcție care o oprește.
   Notă: în simulări g = π² ≈ 9,87 N/kg, astfel încât un pendul de 1 m are exact T = 2 s. */
{
const DPR = Math.min(window.devicePixelRatio || 1, 2);
const PI2 = Math.PI * 2;
const G = Math.PI * Math.PI;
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
/* Desenează un pendul: punct de suspensie, fir, bilă */
function deseneazaPendul(x, C, px, py, lpx, th, r = 13) {
  const bx = px + lpx * Math.sin(th), by = py + lpx * Math.cos(th);
  x.fillStyle = C.muted; x.fillRect(px - 50, py - 8, 100, 8);
  linie(x, px, py, bx, by, C.ink, 2);
  disc(x, bx, by, r, C.acc);
  return [bx, by];
}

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

const S = {};


/* ---------- Desene mici pentru cardurile temelor (statice) ---------- */
S.arta = (c, tip, k) => {
  const W = 320, H = 180; c.width = W * DPR; c.height = H * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0f2148"); g.addColorStop(1, "#081430");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1;
  for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
  for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066";
  const pend = (px, py, L, th, col, a = 1) => {
    x.globalAlpha = a; const bx = px + L * Math.sin(th), by = py + L * Math.cos(th);
    linie(x, px, py, bx, by, alb, 2); disc(x, bx, by, 11, col); x.globalAlpha = 1;
  };
  const sinus = (x0, x1, y0, A, lam, col, w = 3, f = 0) => {
    x.strokeStyle = col; x.lineWidth = w; x.beginPath();
    for (let X = x0; X <= x1; X += 2) { const y = y0 - A * Math.sin(PI2 * (X - x0) / lam + f); X === x0 ? x.moveTo(X, y) : x.lineTo(X, y); }
    x.stroke();
  };
  if (tip === "pendul") {
    x.fillStyle = sl; x.fillRect(110, 26, 100, 6);
    linie(x, 160, 32, 160, 160, sl, 1, true);
    pend(160, 32, 112, -0.45, k, .35); pend(160, 32, 112, 0.45, k, .35); pend(160, 32, 112, 0.2, or);
    x.strokeStyle = cy; x.lineWidth = 2; x.beginPath(); x.arc(160, 32, 128, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); x.stroke();
  } else if (tip === "energie") {
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.moveTo(30, 40); x.quadraticCurveTo(160, 230, 290, 40); x.stroke();
    disc(x, 62, 72, 10, or); disc(x, 160, 134, 10, cy);
    [["Ep", 220, 30, or], ["Ec", 250, 70, cy]].forEach(([t, bx, hh, col]) => { x.fillStyle = col; x.fillRect(bx, 150 - hh, 22, hh); text(x, t, bx + 11, 166, alb, "center", "700 11px Inter, sans-serif"); });
  } else if (tip === "unda") {
    sinus(20, 300, 95, 36, 120, cy, 3);
    linie(x, 50, 40, 170, 40, or, 2); text(x, "λ", 110, 32, or, "center", "italic 700 16px 'Times New Roman', serif");
    disc(x, 140, 95 - 36 * Math.sin(PI2 * 120 / 120), 6, or);
  } else if (tip === "sunet") {
    x.fillStyle = sl; x.fillRect(40, 70, 26, 40); x.beginPath(); x.moveTo(66, 70); x.lineTo(96, 46); x.lineTo(96, 134); x.lineTo(66, 110); x.fill();
    for (let i = 1; i <= 5; i++) { x.strokeStyle = i % 2 ? cy : or; x.globalAlpha = 1 - i * 0.14; x.lineWidth = 3; x.beginPath(); x.arc(96, 90, 22 * i + 10, -0.6, 0.6); x.stroke(); }
    x.globalAlpha = 1;
  } else if (tip === "rezumat") {
    [[40, 40, cy], [120, 54, or], [200, 40, "#5fe39a"]].forEach(([px, py, col]) => { x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(px, py, 76, 92, 10) : x.rect(px, py, 76, 92); x.fill(); x.stroke(); x.fillStyle = col; x.fillRect(px + 12, py + 18, 40, 6); x.fillStyle = sl; x.fillRect(px + 12, py + 34, 52, 4); x.fillRect(px + 12, py + 46, 46, 4); });
  } else if (tip === "evaluare") {
    for (let i = 0; i < 4; i++) { const y = 42 + i * 30; x.strokeStyle = i < 3 ? "#5fe39a" : sl; x.lineWidth = 2; x.strokeRect(70, y - 10, 18, 18); if (i < 3) linie(x, 73, y, 78, y + 5, "#5fe39a", 3), linie(x, 78, y + 5, 86, y - 6, "#5fe39a", 3); x.fillStyle = sl; x.fillRect(100, y - 3, 140 - i * 14, 6); }
    text(x, "25 p", 262, 100, or, "center", "900 24px Inter, sans-serif");
  } else if (tip === "lab") {
    x.fillStyle = sl; x.fillRect(50, 26, 80, 6); pend(90, 32, 108, 0.3, or);
    x.strokeStyle = cy; x.lineWidth = 3; x.beginPath(); x.arc(230, 96, 44, 0, PI2); x.stroke();
    linie(x, 230, 96, 230, 64, alb, 3); linie(x, 230, 96, 254, 108, or, 3); x.fillStyle = cy; x.fillRect(222, 42, 16, 8);
  } else if (tip === "termic") {
    x.strokeStyle = alb; x.lineWidth = 3; x.beginPath(); x.roundRect ? x.roundRect(150, 24, 20, 112, 10) : x.rect(150, 24, 20, 112); x.stroke();
    disc(x, 160, 146, 18, "#ff7a59"); x.fillStyle = "#ff7a59"; x.fillRect(155, 70, 10, 70);
    for (let i = 0; i < 3; i++) sinus(40 + i * 24, 70 + i * 24, 120 - i * 30, 5, 15, or, 2);
  } else if (tip === "circuit") {
    x.strokeStyle = cy; x.lineWidth = 3; x.strokeRect(60, 40, 200, 100);
    x.fillStyle = "#0b1a38"; x.fillRect(140, 30, 40, 20); x.strokeStyle = or; x.strokeRect(140, 30, 40, 20);
    linie(x, 150, 132, 150, 148, alb, 3); linie(x, 162, 126, 162, 154, alb, 3);
    disc(x, 260, 90, 14, "#ffe27a");
  } else if (tip === "magnet") {
    x.fillStyle = "#ff6b6b"; x.fillRect(110, 76, 50, 28); x.fillStyle = "#5aa8ff"; x.fillRect(160, 76, 50, 28);
    text(x, "N", 135, 96, "#fff", "center", "900 15px Inter, sans-serif"); text(x, "S", 185, 96, "#fff", "center", "900 15px Inter, sans-serif");
    for (let i = 1; i <= 3; i++) { x.strokeStyle = sl; x.lineWidth = 1.5; x.beginPath(); x.ellipse(160, 90, 60 + i * 22, 14 + i * 16, 0, Math.PI, 0); x.stroke(); x.beginPath(); x.ellipse(160, 90, 60 + i * 22, 14 + i * 16, 0, 0, Math.PI); x.stroke(); }
  }
  return null;
};

/* ---------- Animația de pe prima pagină ---------- */
S.hero = (c) => {
  c.width = 640 * DPR; c.height = 480 * DPR;
  const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const alb = "rgba(255,255,255,.95)", slab = "rgba(255,255,255,.35)", acc = "#ff8a5c";
  let t = 0;
  const desen = () => {
    x.clearRect(0, 0, 640, 480);
    const th = 0.42 * Math.cos(PI2 * t / 2.4), px = 150, py = 60, L = 260;
    const bx = px + L * Math.sin(th), by = py + L * Math.cos(th);
    x.fillStyle = slab; x.fillRect(px - 60, py - 10, 120, 10);
    linie(x, px, py, px, py + L + 30, slab, 1, true);
    linie(x, px, py, bx, by, alb, 2);
    disc(x, bx, by, 20, acc);
    // unda produsă de oscilator
    const y0 = 330, A = 44, lam = 160;
    x.strokeStyle = "#7ee0f5"; x.lineWidth = 3; x.beginPath();
    for (let X = 0; X <= 330; X += 3) {
      const faza = PI2 * (t / 2.4 - X / lam);
      const y = X <= (t / 2.4) * lam ? y0 - A * Math.sin(faza) : y0;
      X ? x.lineTo(300 + X, y) : x.moveTo(300 + X, y);
    }
    x.stroke();
    disc(x, 300, y0 - A * Math.sin(PI2 * t / 2.4), 7, acc);
    x.fillStyle = "rgba(255,255,255,.8)"; x.font = "600 15px Inter, sans-serif";
    x.fillText("oscilație", px - 30, 440); x.fillText("undă", 450, 420);
  };
  if (redus()) { t = 0.3; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- Pendulul gravitațional (tema 1.1) ---------- */
S.pendul = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: pendulul gravitațional și graficul oscilației");
  const rand = document.createElement("div"); rand.className = "simrow"; box.appendChild(rand);
  const P = panza(rand, 360, 330, "Pendul gravitațional care oscilează");
  const G2 = panza(rand, 460, 330, "Graficul elongației în funcție de timp, desenat în timp ce pendulul oscilează");
  box.insertAdjacentHTML("beforeend", `<p class="small muted leg"><span class="lk" style="--c:#8ea3c4"></span>linia punctată: poziția de echilibru O &nbsp; <span class="lk" style="--c:#5ad1ef"></span>amplitudinea <i>A</i> &nbsp; <span class="lk" style="--c:#ff9a4d"></span>elongația <i>x</i></p>`);
  const ctl = controale(box, `<label>Lungimea firului, <i>l</i> <input type="range" min="0.25" max="1.5" step="0.05" value="1" data-k="l"> <span data-v="l"></span></label>
    <label>Abaterea inițială <input type="range" min="2" max="20" step="1" value="12" data-k="a"> <span data-v="a"></span></label>
    <button class="btn alt" data-k="p">Pauză</button>`);
  const R = afisaj(box, [["T", "Perioada <i>T</i>"], ["nu", "Frecvența 𝜈"], ["A", "Amplitudinea <i>A</i>"], ["x", "Elongația <i>x</i>"], ["n", "Oscilații complete <i>N</i>"]]);
  let l = 1, Ag = 12, t = 0, merge = true, ist = [], sg = 1, tras = null;
  const upd = () => {
    l = +ctl.querySelector('[data-k="l"]').value; Ag = +ctl.querySelector('[data-k="a"]').value;
    ctl.querySelector('[data-v="l"]').textContent = fmt(l, 2) + " m";
    ctl.querySelector('[data-v="a"]').textContent = Ag + "°";
    t = 0; ist = [];
  };
  ctl.querySelectorAll("input").forEach((i) => i.oninput = upd); upd();
  const bP = ctl.querySelector('[data-k="p"]'), slA = ctl.querySelector('[data-k="a"]');
  bP.onclick = () => { merge = !merge; bP.textContent = merge ? "Pauză" : "Continuă"; };
  indemn(box, "Trage bila cu cursorul într-o parte și las-o liberă: pendulul pornește din poziția aleasă.");
  const MAXA = 20 * Math.PI / 180;
  tragere(P, {
    start: (x, y) => y > 18,
    muta: (x, y) => {
      tras = Math.max(-MAXA, Math.min(MAXA, Math.atan2(x - 180, y - 18)));
      slA.value = Math.max(2, Math.round(Math.abs(tras) * 180 / Math.PI)); ctl.querySelector('[data-v="a"]').textContent = slA.value + "°";
    },
    lasa: () => { Ag = +slA.value; sg = tras < 0 ? -1 : 1; tras = null; t = 0; ist = []; merge = true; bP.textContent = "Pauză"; }
  });
  const sc = 170;                                         // pixeli pe metru: firul de 1,5 m încape
  const it = (x, s, px, py, c, al = "left", m = 15) => text(x, s, px, py, c, al, `italic 600 ${m}px 'Times New Roman', serif`);
  /* sageată orizontală cu vârfuri la ambele capete */
  const sageata = (x, x1, x2, y, c) => {
    linie(x, x1, y, x2, y, c, 2);
    for (const [a, d] of [[x1, 1], [x2, -1]]) { x.fillStyle = c; x.beginPath(); x.moveTo(a, y); x.lineTo(a + 7 * d, y - 4); x.lineTo(a + 7 * d, y + 4); x.fill(); }
  };
  return bucla(P.c, (dt) => {
    if (merge && tras === null) t += dt;
    const T = PI2 * Math.sqrt(l / G), A = tras === null ? Ag * Math.PI / 180 : Math.abs(tras), th = tras === null ? sg * A * Math.cos(PI2 * t / T) : tras;
    const Acm = 100 * l * Math.sin(A), xcm = 100 * l * Math.sin(th);
    /* --- pendulul --- */
    const x = P.x, px = 180, py = 18, lpx = l * sc;
    x.clearRect(0, 0, 360, 330);
    linie(x, px, py, px, py + lpx + 16, C.muted, 1, true);
    for (const s of [-1, 1]) {
      const ex = px + lpx * Math.sin(s * A), ey = py + lpx * Math.cos(A);
      x.save(); x.globalAlpha = 0.22; disc(x, ex, ey, 12, C.acc); x.restore();
    }
    const amp = lpx * Math.sin(A), ya = py + lpx + 30;     // săgeata amplitudinii stă sub bilă, fără să se suprapună
    sageata(x, px, px + amp, ya, C.sky);
    it(x, "A", px + amp + 8, ya + 5, C.sky);
    text(x, "O", px - 8, ya + 5, C.muted, "right");
    const [bx, by] = deseneazaPendul(x, C, px, py, lpx, th, 12);
    if (Math.abs(bx - px) > 16) { linie(x, px, by, bx - Math.sign(bx - px) * 13, by, C.acc, 2); }
    /* --- graficul x(t), cu fereastra ultimelor 3 perioade --- */
    if (merge && tras === null) { ist.push([t, xcm]); while (ist.length > 2 && ist[0][0] < t - 3.2 * T) ist.shift(); }
    const g = G2.x, W = 460, H = 330, ml = 48, mr = 16, mt = 40, mb = 40, pw = W - ml - mr, ph = H - mt - mb;
    g.clearRect(0, 0, W, H);
    const ym = Math.max(10, Math.ceil(Acm / 10) * 10), t0 = Math.max(0, t - 3 * T), span = 3 * T;
    const X = (v) => ml + (v - t0) / span * pw, Y = (v) => mt + (ym - v) / (2 * ym) * ph;
    for (let k = -2; k <= 2; k++) {                          // grila orizontală
      const v = ym * k / 2; linie(g, ml, Y(v), ml + pw, Y(v), C.line, 1);
      text(g, fmt(v, 0).replace("-", "−"), ml - 8, Y(v) + 4, C.muted, "right", "600 12px Inter, system-ui, sans-serif");
    }
    const pasT = span / 6, prim = Math.ceil(t0 / pasT - 1e-9) * pasT;
    for (let v = prim; v <= t0 + span + 1e-9; v += pasT) {   // grila verticală, din jumătate în jumătate de perioadă
      linie(g, X(v), mt, X(v), mt + ph, C.line, 1);
      text(g, fmt(v, 1), X(v), mt + ph + 18, C.muted, "center", "600 12px Inter, system-ui, sans-serif");
    }
    linie(g, ml, Y(0), ml + pw, Y(0), C.ink, 1.5);           // axe
    linie(g, ml, mt - 10, ml, mt + ph, C.ink, 1.5);
    it(g, "x", ml + 8, mt - 18, C.ink); text(g, ", cm", ml + 16, mt - 18, C.ink);
    it(g, "t", W - mr - 34, mt + ph + 34, C.ink); text(g, ", s", W - mr - 28, mt + ph + 34, C.ink);
    for (const s of [-1, 1]) linie(g, ml, Y(s * Acm), ml + pw, Y(s * Acm), C.sky, 1, true);
    g.fillStyle = C.bg; g.fillRect(ml + pw - 22, Y(Acm) - 20, 20, 17); it(g, "A", ml + pw - 12, Y(Acm) - 6, C.sky, "center");
    if (ist.length > 1) {
      g.save(); g.strokeStyle = C.acc; g.lineWidth = 2.5; g.beginPath();
      ist.forEach(([a, b], i) => i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b))); g.stroke(); g.restore();
      const [ua, ub] = ist[ist.length - 1]; disc(g, X(ua), Y(ub), 5, C.acc);
    }
    const kmax = Math.floor(t / T);                           // perioada: între două maxime vecine, deasupra graficului
    if (kmax >= 1 && (kmax - 1) * T >= t0 - 1e-6) {
      const a = X((kmax - 1) * T), b = X(kmax * T), y = mt - 22;
      sageata(g, a, b, y, C.ok); g.fillStyle = C.bg; g.fillRect((a + b) / 2 - 10, y - 17, 20, 14); it(g, "T", (a + b) / 2, y - 5, C.ok, "center");
      linie(g, a, y + 4, a, Y(Acm), C.ok, 1, true); linie(g, b, y + 4, b, Y(Acm), C.ok, 1, true);
    }
    R.T.textContent = fmt(T, 2) + " s"; R.nu.textContent = fmt(1 / T, 2) + " Hz";
    R.A.textContent = fmt(Acm, 1) + " cm"; R.x.textContent = fmt(xcm, 1) + " cm"; R.n.textContent = Math.floor(t / T);
  });
};

/* ---------- Energia sistemului oscilant (tema 1.2) ---------- */
S.energie = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: transformarea energiei pendulului (m = 100 g)");
  const P = panza(box, 640, 300, "Pendul și transformarea energiei potențiale în energie cinetică");
  const ctl = controale(box, `<label><input type="radio" name="em" value="i" checked> Fără frecare (ideal)</label>
    <label><input type="radio" name="em" value="f"> Cu frecare (oscilații amortizate)</label>
    <label><input type="radio" name="em" value="o"> Oscilații forțate</label>
    <button class="btn alt" data-k="r">Reia</button>`);
  const bars = document.createElement("div"); bars.className = "ebars"; box.appendChild(bars);
  const randuri = [["Ep", "Energie potențială", "sky"], ["Ec", "Energie cinetică", "acc"], ["E", "Energie mecanică", "band"], ["Q", "Energie internă (căldură)", "bad"]];
  bars.innerHTML = randuri.map(([k, l]) => `<div class="row"><span>${l}</span><div class="track"><i data-b="${k}"></i></div><b data-t="${k}"></b></div>`).join("");
  randuri.forEach(([k, , c]) => bars.querySelector(`[data-b="${k}"]`).style.background = C[c]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  const m = 0.1, g = 10, L = 1, w = PI2 / 2, gam = 0.12, MAXT = Math.acos(1 - 0.1 / L), MINT = Math.acos(1 - 0.01 / L);
  let th0 = Math.acos(1 - 0.05 / L), E0 = m * g * 0.05 * 1000;   // E0 în mJ; la început h = 5 cm
  let mod = "i", thA, fi, Q, W, tras = null, fi0 = 0;
  const reia = () => { thA = th0; fi = fi0; Q = 0; W = 0; };
  indemn(box, "Trage bila cu cursorul ca s-o ridici la înălțimea dorită (cel mult 10 cm), apoi las-o liberă.");
  tragere(P, {
    start: (x, y) => y > 20,
    muta: (x, y) => { tras = Math.max(-MAXT, Math.min(MAXT, Math.atan2(x - 320, y - 20))); },
    lasa: () => {
      th0 = Math.max(MINT, Math.abs(tras)); fi0 = tras < 0 ? Math.PI : 0;
      E0 = m * g * L * (1 - Math.cos(th0)) * 1000; tras = null; reia();
    }
  });
  reia();
  ctl.querySelectorAll("input").forEach((i) => i.onchange = () => { mod = i.value; reia(); });
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const Emec = () => m * g * L * (1 - Math.cos(thA)) * 1000;
  return bucla(P.c, (dt) => {
    if (tras !== null) { thA = Math.abs(tras); fi = tras < 0 ? Math.PI : 0; Q = 0; W = 0; E0 = Math.max(1e-6, m * g * L * (1 - Math.cos(thA)) * 1000); }
    else fi += w * dt;
    if (tras === null && mod !== "i") { Q += 2 * gam * Emec() * dt; thA *= Math.exp(-gam * dt); }
    if (tras === null && mod === "o") { const e1 = Emec(); thA += (th0 - thA) * (1 - Math.exp(-0.8 * dt)); W += Emec() - e1; }
    const th = thA * Math.cos(fi), h = L * (1 - Math.cos(th));
    const Ep = m * g * h * 1000, E = Emec(), Ec = Math.max(0, E - Ep);
    const x = P.x; x.clearRect(0, 0, 640, 300);
    const px = 320, py = 20, lpx = 230, ylow = py + lpx, thS = tras === null ? th0 : Math.abs(tras), yh = py + lpx * Math.cos(thS);
    linie(x, 120, ylow + 13, 520, ylow + 13, C.line, 1, true); text(x, "h = 0", 528, ylow + 17, C.muted);
    if (ylow - yh > 14) { linie(x, 120, yh + 13, 520, yh + 13, C.line, 1, true); text(x, "h = " + fmt(L * (1 - Math.cos(thS)) * 100, 1) + " cm", 528, yh + 17, C.muted); }
    const [bx, by] = deseneazaPendul(x, C, px, py, lpx, th);
    if (mod === "o" && Math.cos(fi) > 0.97) {     // împingerea periodică
      x.save(); x.fillStyle = C.ok; x.beginPath(); x.moveTo(bx + 40, by); x.lineTo(bx + 20, by - 8); x.lineTo(bx + 20, by + 8); x.fill(); x.restore();
      linie(x, bx + 70, by, bx + 22, by, C.ok, 3); text(x, "împingere", bx + 46, by - 14, C.ok, "center");
    }
    const v = Math.sqrt(2 * Ec / 1000 / m);
    text(x, "v = " + fmt(v, 2) + " m/s", 20, 30, C.ink); text(x, "h = " + fmt(h * 100, 1) + " cm", 20, 52, C.ink);
    const set = (k, val) => { bars.querySelector(`[data-b="${k}"]`).style.width = Math.min(100, 100 * val / E0) + "%"; bars.querySelector(`[data-t="${k}"]`).textContent = fmt(val, 1) + " mJ"; };
    set("Ep", Ep); set("Ec", Ec); set("E", E); set("Q", Q);
    nota.textContent = tras !== null ? `Ai ridicat bila la h = ${fmt(h * 100, 1)} cm și i-ai comunicat energia potențială Ep = ${fmt(Ep, 1)} mJ. Acum las-o liberă.` :
      mod === "i" ? `Fără frecare, energia mecanică rămâne constantă: Ep + Ec = ${fmt(E0, 1)} mJ în orice moment.` :
      mod === "f" ? "Forțele de rezistență transformă treptat energia mecanică în energie internă. Amplitudinea scade, iar oscilațiile se sting." :
      `Forța exterioară periodică a efectuat până acum lucrul L = ${fmt(W, 1)} mJ și compensează pierderile: amplitudinea rămâne constantă.`;
  });
};

/* ---------- Unda transversală pe o coardă (tema 1.3) ---------- */
S.unda = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: unda pe o coardă");
  const P = panza(box, 640, 260, "Undă care se propagă de-a lungul unei corzi");
  indemn(box, "Trage capătul albastru al corzii în sus și în jos cu cursorul: tu devii sursa undei. Butonul „Sursa automată” pornește din nou oscilațiile regulate.");
  const ctl = controale(box, `<label>Frecvența sursei ν <input type="range" min="0.25" max="1.5" step="0.05" value="0.5" data-k="f"> <span data-v="f"></span></label>
    <label>Viteza undei v <input type="range" min="0.5" max="3" step="0.1" value="1.5" data-k="v"> <span data-v="v"></span></label>
    <button class="btn alt" data-k="p">Pauză</button><button class="btn alt" data-k="r">Reia</button><button class="btn alt" data-k="a">Sursa automată</button>`);
  const R = afisaj(box, [["T", "Perioada T = 1/ν"], ["l", "Lungimea de undă λ = v/ν"], ["d", "Distanța parcursă de undă"]]);
  const X0 = 30, sc = 96, Lm = 6, A = 42, Y0 = 150, roșie = 20, pas = 0.15;
  // ist: valorile sursei în timp {t, y}; unda în punctul xm repetă ce a făcut sursa cu xm/v secunde mai devreme
  let f, v, t = 0, merge = true, mod = "auto", tA = 0, ys = 0, tinta = 0, ist = [];
  const reset = () => { t = 0; tA = 0; ys = 0; ist = []; mod = "auto"; };
  const upd = () => {
    f = +ctl.querySelector('[data-k="f"]').value; v = +ctl.querySelector('[data-k="v"]').value;
    ctl.querySelector('[data-v="f"]').textContent = fmt(f, 2) + " Hz"; ctl.querySelector('[data-v="v"]').textContent = fmt(v, 1) + " m/s"; reset();
  };
  ctl.querySelectorAll("input").forEach((i) => i.oninput = upd); upd();
  ctl.querySelector('[data-k="p"]').onclick = (e) => { merge = !merge; e.target.textContent = merge ? "Pauză" : "Continuă"; };
  ctl.querySelector('[data-k="r"]').onclick = reset;
  ctl.querySelector('[data-k="a"]').onclick = () => { mod = "auto"; tA = t; };
  const sursa = (tt) => {                                  // valoarea sursei la momentul tt (interpolare în istoric)
    if (!ist.length || tt < ist[0].t) return 0;
    let a = 0, b = ist.length - 1;
    if (tt >= ist[b].t) return ist[b].y;
    while (b - a > 1) { const m = (a + b) >> 1; if (ist[m].t <= tt) a = m; else b = m; }
    const p = ist[a], q = ist[b]; return p.y + (q.y - p.y) * (tt - p.t) / (q.t - p.t || 1);
  };
  const y = (xm) => sursa(t - xm / v);
  tragere(P, {
    start: (px, py) => { if (px > X0 + 40 || Math.abs(py - (Y0 - ys)) > 70) return false; mod = "mana"; },
    muta: (px, py) => { tinta = Math.max(-1.3 * A, Math.min(1.3 * A, Y0 - py)); },
    lasa: () => { mod = "liber"; }
  });
  return bucla(P.c, (dt) => {
    if (merge) {
      t += dt;
      if (mod === "auto") ys = A * Math.sin(PI2 * f * (t - tA));
      else if (mod === "mana") ys += (tinta - ys) * Math.min(1, dt * 18);
      else ys *= Math.max(0, 1 - dt * 6);                  // lăsată liber, sursa revine în poziția de echilibru
      ist.push({ t, y: ys });
      while (ist.length > 2 && ist[1].t < t - Lm / v - 1) ist.shift();
    }
    const x = P.x; x.clearRect(0, 0, 640, 260);
    linie(x, X0, Y0, X0 + Lm * sc, Y0, C.line, 1, true);
    x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath();
    for (let xm = 0; xm <= Lm + 1e-9; xm += 0.02) { const px = X0 + xm * sc, py = Y0 - y(xm); xm ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.stroke();
    for (let i = 0; i * pas <= Lm + 1e-9; i++) { const xm = i * pas; disc(x, X0 + xm * sc, Y0 - y(xm), i === roșie ? 7 : 3, i === roșie ? C.acc : C.ink); }
    const xr = X0 + roșie * pas * sc; linie(x, xr, Y0 - A - 6, xr, Y0 + A + 6, C.acc, 1, true);
    // sursa: mânerul albastru care se poate trage
    x.fillStyle = C.sky; x.fillRect(X0 - 16, Y0 - ys - 12, 14, 24); text(x, "sursa", X0 - 8, Y0 + A + 46, C.muted);
    const atins = Math.min(Lm, v * t), lam = v / f;
    if (mod === "auto") {
      const creste = [];
      for (let k = 0; k < 40; k++) { const xm = v * (t - tA - (0.25 + k) / f); if (xm < 0) break; if (xm <= atins) creste.push(xm); }
      if (creste.length >= 2 && lam < Lm) {
        const a = X0 + creste[1] * sc, b = X0 + creste[0] * sc, yb = Y0 - A - 22;
        if (a > X0) {
          linie(x, a, yb, b, yb, C.sky, 2); linie(x, a, yb - 6, a, yb + 6, C.sky, 2); linie(x, b, yb - 6, b, yb + 6, C.sky, 2);
          text(x, "λ", (a + b) / 2, yb - 8, C.sky, "center", "700 16px Inter, sans-serif");
        }
      }
      R.T.textContent = fmt(1 / f, 2) + " s"; R.l.textContent = fmt(lam, 2) + " m";
    } else { R.T.textContent = "sursa e mișcată de tine"; R.l.textContent = "—"; }
    R.d.textContent = fmt(atins, 1) + " m";
  });
};

/* ---------- Cursa sunetului în aer, apă și oțel (tema 1.4) ---------- */
S.cursa = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: cât îi trebuie sunetului ca să parcurgă 1 km?");
  const P = panza(box, 640, 230, "Sunetul parcurge 1 km prin aer, apă și oțel");
  const ctl = controale(box, `<button class="btn" data-k="s">Pornește sunetul</button>
    <label><input type="checkbox" data-k="l" checked> încetinit de 5 ori</label>`);
  const medii = [["aer", 340], ["apă", 1450], ["oțel", 5000]], d = 1000;
  let t = -1, inc = 5;
  ctl.querySelector('[data-k="s"]').onclick = () => { t = 0; inc = ctl.querySelector('[data-k="l"]').checked ? 5 : 1; };
  return bucla(P.c, (dt) => {
    if (t >= 0) t += dt / inc;
    const x = P.x; x.clearRect(0, 0, 640, 230);
    const x0 = 90, x1 = 560;
    medii.forEach(([n, v], i) => {
      const y = 45 + i * 62;
      text(x, n, 14, y + 5, C.ink); text(x, fmt(v, 0) + " m/s", 14, y + 23, C.muted, "left", "500 12px Inter, sans-serif");
      x.fillStyle = C.bg; x.strokeStyle = C.line; x.lineWidth = 1; x.fillRect(x0, y - 10, x1 - x0, 20); x.strokeRect(x0, y - 10, x1 - x0, 20);
      if (t >= 0) {
        const s = Math.min(d, v * t), px = x0 + (x1 - x0) * s / d;
        x.fillStyle = C.sky; x.fillRect(x0, y - 10, px - x0, 20);
        for (let k = 0; k < 3; k++) { x.strokeStyle = C.acc; x.lineWidth = 2; x.beginPath(); x.arc(px - 6 - k * 6, y, 9 + k * 3, -0.9, 0.9); x.stroke(); }
        if (s >= d) text(x, fmt(d / v, 2) + " s", x1 + 8, y + 5, C.ink, "left", "700 15px Inter, sans-serif");
      }
    });
    text(x, "0", x0, 220, C.muted, "center"); text(x, "1 km", x1, 220, C.muted, "center");
    if (t >= 0) text(x, "t = " + fmt(Math.min(t, 3.2), 2) + " s", 620, 20, C.ink, "right");
  });
};

/* ---------- Generatorul de sunet (tema 1.4) ---------- */
S.sunet = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: frecvența și tăria sunetului");
  const P = panza(box, 640, 200, "Reprezentarea schematică a unei unde sonore");
  indemn(box, "Trage cu cursorul pe desen: spre dreapta crește frecvența, iar cu cât te depărtezi de linia din mijloc, cu atât sunetul e mai tare.");
  const ctl = controale(box, `<label>Frecvența <input type="range" min="0" max="5" step="0.01" value="2.64" data-k="f" style="width:240px"> <span data-v="f"></span></label>
    <label>Amplitudinea (tăria) <input type="range" min="1" max="10" step="1" value="5" data-k="a"></label>
    <button class="btn" data-k="p">Ascultă (1 s)</button>`);
  const R = afisaj(box, [["c", "Tipul undei"], ["T", "Perioada T"], ["l", "λ în aer (v = 340 m/s)"]]);
  const msg = document.createElement("p"); msg.className = "small muted"; box.appendChild(msg);
  let e, a, t = 0, ac = null;
  const frec = () => { const f = Math.pow(10, e); return f < 100 ? Math.round(f * 10) / 10 : Math.round(f); };
  const upd = () => {
    e = +ctl.querySelector('[data-k="f"]').value; a = +ctl.querySelector('[data-k="a"]').value;
    const f = frec(); ctl.querySelector('[data-v="f"]').textContent = fmt(f, 1) + " Hz";
    const tip = f < 16 ? "infrasunet" : f > 20000 ? "ultrasunet" : "sunet audibil";
    R.c.textContent = tip; R.T.textContent = 1 / f >= 0.01 ? fmt(1 / f, 3) + " s" : fmt(1000 / f, 3) + " ms";
    R.l.textContent = 340 / f >= 1 ? fmt(340 / f, 2) + " m" : fmt(34000 / f, 2) + " cm";
    const ok = f >= 50 && f <= 4000; ctl.querySelector('[data-k="p"]').disabled = !ok;
    msg.textContent = f < 16 ? "Urechea omului nu aude infrasunetele. Unele animale, ca elefanții, le folosesc pentru a comunica." :
      f > 20000 ? "Urechea omului nu aude ultrasunetele. Liliecii și delfinii le folosesc pentru orientare (ecolocație)." :
      ok ? "Apasă „Ascultă”. Compară un sunet de 200 Hz cu unul de 2 000 Hz: care este mai înalt?" :
      "Acest sunet este audibil, dar generatorul redă doar sunete între 50 Hz și 4 000 Hz, ca să nu fie neplăcut pentru urechi.";
  };
  ctl.querySelectorAll("input").forEach((i) => i.oninput = upd); upd();
  tragere(P, {
    start: () => {},
    muta: (px, py) => {
      ctl.querySelector('[data-k="f"]').value = Math.max(0, Math.min(5, (px - 20) / 600 * 5)).toFixed(2);
      ctl.querySelector('[data-k="a"]').value = Math.max(1, Math.min(10, Math.round(Math.abs(py - 100) / 8)));
      upd();
    },
    lasa: () => {}
  });
  ctl.querySelector('[data-k="p"]').onclick = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime, vol = 0.02 + 0.012 * a;
      o.type = "sine"; o.frequency.value = frec();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.05); g.gain.setValueAtTime(vol, t0 + 0.9); g.gain.linearRampToValueAtTime(0, t0 + 1);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 1.05);
    } catch (err) { msg.textContent = "Browserul nu poate reda sunetul aici."; }
  };
  const stop = bucla(P.c, (dt) => {
    t += dt;
    const x = P.x, f = frec(); x.clearRect(0, 0, 640, 200);
    const cicluri = 1 + 19 * (e / 5), A = 8 * a, col = f < 16 || f > 20000 ? C.muted : C.sky;
    linie(x, 20, 100, 620, 100, C.line, 1, true);
    x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath();
    for (let X = 0; X <= 600; X += 1) { const y = 100 - A * Math.sin(PI2 * (cicluri * X / 600 - t * 0.5)); X ? x.lineTo(20 + X, y) : x.moveTo(20, y); }
    x.stroke();
    text(x, "desen schematic: mai multe oscilații = frecvență mai mare", 20, 192, C.muted, "left", "500 12px Inter, sans-serif");
  });
  return () => { stop(); if (ac) ac.close().catch(() => {}); };
};

/* ---------- Ecoul: peretele se trage cu cursorul (tema 1.4) ---------- */
S.ecou = (el) => {
  const C = culori(el), box = cutie(el, "Simulare: ecoul");
  const P = panza(box, 640, 220, "Sunetul pleacă de la om, se reflectă de perete și se întoarce");
  indemn(box, "Trage peretele cu cursorul ca să schimbi distanța, apoi apasă „Strigă” și urmărește sunetul dus și întors.");
  const ctl = controale(box, `<label>Distanța până la perete <input type="range" min="10" max="400" step="1" value="170" data-k="d"> <span data-v="d"></span></label>
    <button class="btn" data-k="s">Strigă</button>`);
  const R = afisaj(box, [["t", "Timpul până se aude ecoul"], ["c", "Calcul: d = v·t/2"], ["e", "Se aude separat?"]]);
  const v = 340, XO = 60, XA = 140, XB = 600, D0 = 10, D1 = 400;
  let d, t = 0, t0 = null, gata = null;
  const px = (m) => XO + (XA - XO) + (m - D0) / (D1 - D0) * (XB - XA);   // poziția peretelui pe desen
  const upd = () => { d = +ctl.querySelector('[data-k="d"]').value; ctl.querySelector('[data-v="d"]').textContent = d + " m"; t0 = null; gata = null; arata(); };
  const arata = () => {
    const te = 2 * d / v;
    R.t.textContent = gata === null ? "apasă „Strigă”" : fmt(gata, 2) + " s";
    R.c.textContent = gata === null ? "—" : `${v} m/s × ${fmt(gata, 2)} s / 2 ≈ ${fmt(v * gata / 2, 0)} m`;
    R.e.textContent = te < 0.1 ? `nu (sub ${fx(0.1, 1)} s)` : `da (peste ${fx(0.1, 1)} s)`;
  };
  ctl.querySelector('[data-k="d"]').oninput = upd; upd();
  ctl.querySelector('[data-k="s"]').onclick = () => { t0 = t; gata = null; arata(); };
  tragere(P, {
    start: (x) => { if (Math.abs(x - px(d)) > 40) return false; },
    muta: (x) => { const m = Math.round(D0 + (Math.max(XA, Math.min(XB, x)) - XA) / (XB - XA) * (D1 - D0)); ctl.querySelector('[data-k="d"]').value = m; upd(); },
    lasa: () => {}
  });
  return bucla(P.c, (dt) => {
    t += dt;
    const x = P.x, W = px(d); x.clearRect(0, 0, 640, 220);
    linie(x, 20, 180, 630, 180, C.line, 2);
    // omul
    disc(x, XO, 96, 11, C.acc); linie(x, XO, 107, XO, 145, C.ink, 3); linie(x, XO, 145, XO - 12, 178, C.ink, 3); linie(x, XO, 145, XO + 12, 178, C.ink, 3); linie(x, XO, 118, XO + 18, 108, C.ink, 3);
    // peretele
    x.fillStyle = C.ink; x.fillRect(W, 40, 22, 140); text(x, "perete", W + 11, 32, C.muted, "center");
    // distanța
    linie(x, XO, 200, W, 200, C.sky, 1.5); linie(x, XO, 194, XO, 206, C.sky, 1.5); linie(x, W, 194, W, 206, C.sky, 1.5);
    text(x, "d = " + d + " m", (XO + W) / 2, 214, C.sky, "center", "700 13px Inter, sans-serif");
    if (t0 !== null) {
      const s = v * (t - t0), dus = s <= d, m = dus ? s : 2 * d - s;
      if (s >= 2 * d) { if (gata === null) { gata = 2 * d / v; arata(); } }
      else {
        const X = XO + 20 + (W - XO - 20) * m / d, col = dus ? C.sky : C.acc;
        for (let k = 0; k < 3; k++) { x.strokeStyle = col; x.lineWidth = 3 - k * 0.8; x.beginPath(); const r = 14 + k * 9, a0 = dus ? -0.6 : Math.PI - 0.6; x.arc(X - (dus ? r : -r), 110, r, a0, a0 + 1.2); x.stroke(); }
        text(x, dus ? "sunetul" : "ecoul", X, 70, col, "center", "700 13px Inter, sans-serif");
      }
    }
    if (gata !== null) text(x, "Ecou! " + fmt(gata, 2) + " s", XO + 30, 60, C.acc, "left", "700 15px Inter, sans-serif");
  });
};

/* ---------- Laboratoare: pendul + cronometru + tabel ---------- */
const CONFIG = {
  lab1: {
    pasi: ["Alege lungimea firului.", "Apasă „Pornește”: bila pleacă din poziția extremă și cronometrul pornește în același moment.",
      "Urmărește 10 oscilații complete (contorul te ajută) și oprește cronometrul exact când bila revine a 10-a oară în poziția de plecare.",
      "Adaugă măsurarea în tabel. Fă 3 măsurări.", "Calculează <i>T</i> = <i>t</i>/<i>N</i> și 𝜈 = <i>N</i>/<i>t</i> pentru fiecare măsurare, apoi valorile medii."],
    cols: [{ k: "T", h: "<i>T</i> = <i>t</i>/<i>N</i>, s", v: (r) => r.t / r.n, tol: 0.01 }, { k: "nu", h: "𝜈 = <i>N</i>/<i>t</i>, Hz", v: (r) => r.n / r.t, tol: 0.015 }],
    dev: "T", devU: "s", medii: ["T", "nu"]
  },
  lab2: {
    pasi: ["Firul pendulului are exact lungimea băncii, pe care nu o cunoști.", "Apasă „Pornește” și oprește cronometrul după 10 oscilații complete.",
      "Adaugă măsurarea în tabel. Fă 3 măsurări.", "Calculează perioada <i>T</i> = <i>t</i>/<i>N</i> și lungimea <i>l</i> = (<i>T</i>/<i>T</i>′)² · <i>l</i>′, unde <i>T</i>′ = 2&nbsp;s și <i>l</i>′ = 1&nbsp;m.", "Calculează lungimea medie, apoi verifică rezultatul cu ruleta."],
    cols: [{ k: "T", h: "<i>T</i> = <i>t</i>/<i>N</i>, s", v: (r) => r.t / r.n, tol: 0.01 }, { k: "l", h: "<i>l</i> = (<i>T</i>/<i>T</i>′)²·<i>l</i>′, m", v: (r) => Math.pow(r.t / r.n / 2, 2), tol: 0.02 }],
    dev: "l", devU: "m", medii: ["l"]
  }
};
const SIMB = { T: "<i>T</i>", nu: "𝜈", l: "<i>l</i>" }, UNIT = { T: "s", nu: "Hz", l: "m" };
/* Anexa 2, regula 11: eroarea se rotunjește la o cifră semnificativă (la două, dacă prima cifră este 1 sau 2),
   iar valoarea medie se rotunjește la aceeași poziție zecimală. Întoarce [valoarea, eroarea] ca text. */
function rezultat(a, b) {
  if (!(b > 0)) return [fx(a, 3), "0"];
  const zec = (v) => { const e = Math.floor(Math.log10(v)), c = Math.floor(v / Math.pow(10, e) + 1e-9); return Math.max(0, -(e - (c <= 2 ? 2 : 1) + 1)); };
  let d = zec(b); const br = Math.round(b * Math.pow(10, d)) / Math.pow(10, d); d = zec(br);
  return [fx(a, d), fx(br, d)];
}
window.FIZ8_rezultat = rezultat;

function laborator(el, extra, id) {
  const cfg = CONFIG[id], st = FIZ8.lab(id), C = culori(el);
  st.rows = st.rows || []; st.v = st.v || {};
  if (id === "lab2" && !st.L) { st.L = Math.round((0.9 + Math.random() * 0.7) * 100) / 100; FIZ8.salveaza(); }
  if (id === "lab1") st.L = st.L || 1;
  const box = cutie(el, id === "lab1" ? "Laboratorul virtual" : "Pendulul cu lungimea băncii");
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${cfg.pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 320, "Pendul folosit în lucrarea de laborator");
  const ctl = controale(box, `${id === "lab1" ? `<label>Lungimea firului <select class="inp" data-k="L"><option value="0.5">${fx(0.5, 1)} m</option><option value="1">1 m</option><option value="1.5">${fx(1.5, 1)} m</option></select></label>` : ""}
    <span class="crono" data-k="c">${fx(0, 2)} s</span><span data-k="n" class="muted"></span>
    <button class="btn" data-k="s">Pornește</button><button class="btn alt" data-k="r">Reia</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  const sel = ctl.querySelector('[data-k="L"]');
  let faza = "gata", t0 = 0, tStop = 0, ultima = null;
  const T = () => PI2 * Math.sqrt(st.L / G);
  if (sel) { sel.value = String(st.L); sel.onchange = () => { st.L = +sel.value; FIZ8.salveaza(); reia(); }; }
  const bS = ctl.querySelector('[data-k="s"]');
  const reia = () => { faza = "gata"; bS.textContent = "Pornește"; bS.disabled = false; ultima = null; info.innerHTML = ""; };
  bS.onclick = () => {
    if (faza === "gata") { faza = "merge"; t0 = performance.now(); bS.textContent = "Oprește cronometrul"; }
    else if (faza === "merge") {
      faza = "oprit"; tStop = performance.now(); bS.disabled = true;
      const t = Math.round((tStop - t0) / 10) / 100, n = Math.round(t / T());
      if (n < 3) { info.innerHTML = `<span class="small">Ai măsurat prea puține oscilații. Apasă „Reia” și măsoară 10 oscilații complete.</span>`; return; }
      ultima = { n, t };
      info.innerHTML = `<span>Ai măsurat <b><i>t</i> = ${f2(t)}&nbsp;s</b> pentru <b><i>N</i> = ${n}</b> oscilații complete.</span>` +
        (st.rows.length < 3 ? `<button class="btn warm" data-k="a">Adaugă în tabel</button>` : `<span class="small muted">Tabelul are deja 3 măsurări.</span>`);
      const bA = info.querySelector('[data-k="a"]');
      if (bA) bA.onclick = () => { st.rows.push(ultima); FIZ8.salveaza(); reia(); tabel(); };
    }
  };
  ctl.querySelector('[data-k="r"]').onclick = reia;

  /* tabelul de măsurări și calcule */
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; const c = s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${c}" inputmode="decimal" aria-label="${k}">`; };
  function tabel() {
    const rows = st.rows, gata3 = rows.length === 3;
    const rowsOk = gata3 && rows.every((r, i) => cfg.cols.every((c) => ok(c.k + i, c.v(r), c.tol)));
    const med = {}; cfg.cols.forEach((c) => med[c.k] = rows.length ? rows.reduce((s, r) => s + c.v(r), 0) / rows.length : 0);
    const mediiOk = rowsOk && cfg.medii.every((k) => ok("m" + k, med[k], 0.01));
    const devC = cfg.cols.find((c) => c.k === cfg.dev), devs = rows.map((r) => Math.abs(med[cfg.dev] - devC.v(r)));
    const devM = devs.length ? devs.reduce((a, b) => a + b, 0) / devs.length : 0;
    let h = `<div class="sim"><h4 style="margin:0">Tabelul de măsurări</h4><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>N</i></th><th><i>t</i>, s</th>${cfg.cols.map((c) => `<th>${c.h}</th>`).join("")}<th>Δ${SIMB[cfg.dev]}, ${cfg.devU}</th></tr></thead><tbody>`;
    for (let i = 0; i < 3; i++) {
      const r = rows[i];
      h += r ? `<tr><td>${i + 1}</td><td>${r.n}</td><td>${f2(r.t)}</td>${cfg.cols.map((c) => `<td>${camp(c.k + i, c.v(r), c.tol)}</td>`).join("")}<td>${mediiOk ? fx(devs[i], 3) : ""}</td></tr>`
        : `<tr><td>${i + 1}</td><td class="muted">—</td><td class="muted">—</td>${cfg.cols.map(() => "<td></td>").join("")}<td></td></tr>`;
    }
    if (rowsOk) h += `<tr><th>Media</th><td></td><td></td>${cfg.cols.map((c) => `<td>${cfg.medii.includes(c.k) ? camp("m" + c.k, med[c.k], 0.01) : ""}</td>`).join("")}<td>${mediiOk ? "<b>" + fx(devM, 3) + "</b>" : ""}</td></tr>`;
    h += `</tbody></table></div>
      <div class="acts">${rows.length ? `<button class="btn" data-k="v">Verifică tabelul</button>` : ""}<button class="btn alt prof-only" data-k="pf">Completează (profesor)</button>${rows.length ? `<button class="btn alt" data-k="g">Golește tabelul</button>` : ""}</div>
      <p class="small muted">${!gata3 ? `Măsurări în tabel: ${rows.length} din 3.` : !rowsOk ? "Completează coloanele de calcul și apasă „Verifică tabelul”. Rotunjește la două zecimale." : !mediiOk ? "Calculează valorile medii (media aritmetică a celor trei rezultate)." : ""}</p>`;
    if (mediiOk) {
      h += `<div class="box ret"><h4>Rezultatul</h4>`;
      const [vm, ev] = rezultat(med[cfg.dev], devM);
      const nota = `<p class="small">Δ${SIMB[cfg.dev]} este eroarea absolută medie: media abaterilor rezultatelor de la valoarea medie. Am rotunjit-o la o cifră semnificativă (la două, dacă prima cifră este 1 sau 2), iar valoarea medie, la aceeași poziție zecimală.</p>`;
      if (id === "lab1") h += `<p><b><i>T</i> = (${vm} ± ${ev})&nbsp;s</b> &nbsp; 𝜈<sub>m</sub> ≈ ${fx(med.nu, 2)}&nbsp;Hz</p>${nota}`;
      else {
        h += `<p><b><i>l</i> = (${vm} ± ${ev})&nbsp;m</b></p>${nota}` + (st.vazut
          ? `<p>Măsurată cu ruleta, banca are <b>${fmt(st.L, 2)}&nbsp;m</b>. Eroarea relativă: <i>ε</i> ≈ ${fmt(100 * Math.abs(med.l - st.L) / st.L, 1)}&nbsp;%.</p>`
          : `<button class="btn" data-k="ru">Măsoară banca cu ruleta</button>`);
      }
      h += `</div>`;
      if (id === "lab1" || st.vazut) h += `<label><b>Concluzia ta</b> (ce ai determinat, cât de precis, ce ar putea micșora erorile)</label><textarea data-k="co">${(st.concluzie || "").replace(/</g, "&lt;")}</textarea>
        <div class="acts"><button class="btn warm" data-k="sv">Salvează lucrarea</button><span data-k="sm" class="small">${st.gata ? "Lucrarea este salvată ca realizată." : ""}</span></div>`;
    }
    h += `</div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => i.oninput = () => { st.v[i.dataset.v] = i.value; });
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("v")) b("v").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; st.vazut = false; if (id === "lab2") st.L = Math.round((0.9 + Math.random() * 0.7) * 100) / 100; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => {
      rows.forEach((r, i) => cfg.cols.forEach((c) => st.v[c.k + i] = fmt(c.v(r), 3)));
      if (rows.length === 3) cfg.medii.forEach((k) => st.v["m" + k] = fmt(med[k], 3));
      tabel();
    };
    if (b("ru")) b("ru").onclick = () => { st.vazut = true; FIZ8.salveaza(); tabel(); };
    if (b("co")) b("co").oninput = (e) => { st.concluzie = e.target.value; };
    if (b("sv")) b("sv").onclick = () => {
      const m = b("sm");
      if ((st.concluzie || "").trim().length < 15) { m.textContent = "Scrie mai întâi o concluzie de cel puțin o propoziție."; return; }
      st.gata = true; FIZ8.salveaza(); m.textContent = FIZ8.prof() ? "În regimul profesor lucrarea nu se salvează." : "Lucrarea este salvată ca realizată.";
      extra && extra.gata && extra.gata();
    };
  }
  tabel();
  if (sel && st.rows.length) sel.disabled = true;

  const A = 10 * Math.PI / 180, sc = id === "lab1" ? 160 : 150;
  return bucla(P.c, () => {
    if (sel) sel.disabled = st.rows.length > 0;
    const now = performance.now(), Tp = T();
    const tt = faza === "gata" ? 0 : (now - t0) / 1000, th = A * Math.cos(PI2 * tt / Tp);
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const px = 320, py = 22, lpx = Math.min(270, st.L * sc);
    linie(x, px, py, px, py + lpx + 20, C.line, 1, true);
    deseneazaPendul(x, C, px, py, lpx, th, 11);
    text(x, "l", px + 70, py + 24, C.muted, "left", "italic 600 16px 'Times New Roman', serif");
    text(x, id === "lab1" ? " = " + fmt(st.L, 1) + " m" : " = ? (lungimea băncii)", px + 76, py + 24, C.muted);
    const tc = faza === "merge" ? (now - t0) / 1000 : faza === "oprit" ? (tStop - t0) / 1000 : 0;
    ctl.querySelector('[data-k="c"]').textContent = f2(tc) + " s";
    ctl.querySelector('[data-k="n"]').textContent = faza === "gata" ? "" : "oscilații complete: " + Math.floor(tt / Tp);
  });
}
S.lab1 = (el, extra) => laborator(el, extra, "lab1");
S.lab2 = (el, extra) => laborator(el, extra, "lab2");


/* ====================== Capitolul II. Fenomene termice ====================== */
const CALD = "#ff8a4c", RECE = "#4cc3ff";
/* Grafic simplu: axe, gradații și etichete; întoarce funcțiile de conversie */
function axe(x, C, o) {
  const { x0, y0, w, h, xmin, xmax, ymin, ymax, xp, yp, xl, yl, xf, yf } = o;
  const X = (v) => x0 + (v - xmin) / (xmax - xmin) * w, Y = (v) => y0 + h - (v - ymin) / (ymax - ymin) * h;
  x.strokeStyle = C.line; x.lineWidth = 1;
  for (let v = ymin; v <= ymax + 1e-9; v += yp) { linie(x, x0, Y(v), x0 + w, Y(v), C.line); text(x, (yf || ((u) => fmt(u, 0)))(v), x0 - 6, Y(v) + 4, C.muted, "right", "500 11px Inter, sans-serif"); }
  for (let v = xmin; v <= xmax + 1e-9; v += xp) { linie(x, X(v), y0, X(v), y0 + h, C.line); text(x, (xf || ((u) => fmt(u, 0)))(v), X(v), y0 + h + 15, C.muted, "center", "500 11px Inter, sans-serif"); }
  linie(x, x0, y0 + h, x0 + w, y0 + h, C.ink, 1.5); linie(x, x0, y0, x0, y0 + h, C.ink, 1.5);
  text(x, xl, x0 + w, y0 + h + 30, C.ink, "right", "600 12px Inter, sans-serif");
  text(x, yl, x0, y0 - 8, C.ink, "left", "600 12px Inter, sans-serif");
  return { X, Y };
}
/* Termometru desenat: tub, rezervor și coloană până la temperatura t */
function termometru(x, C, cx, top, bot, t, tmin, tmax, col) {
  x.strokeStyle = C.ink; x.lineWidth = 2;
  x.beginPath(); x.roundRect ? x.roundRect(cx - 7, top, 14, bot - top, 7) : x.rect(cx - 7, top, 14, bot - top); x.stroke();
  disc(x, cx, bot + 6, 11, col);
  const y = bot - (Math.max(tmin, Math.min(tmax, t)) - tmin) / (tmax - tmin) * (bot - top - 8);
  x.fillStyle = col; x.fillRect(cx - 3, y, 6, bot - y + 4);
}
const culT = (t) => t <= 30 ? `hsl(${Math.round(205 - t)},85%,58%)` : `hsl(${Math.round(50 - 40 * Math.min(1, (t - 30) / 60))},90%,58%)`;   // rece: albastru, călduță: galben, fierbinte: portocaliu
const mare = (v, u) => Math.abs(v) >= 1e6 ? fmt(v / 1e6, 2) + " M" + u : Math.abs(v) >= 1e3 ? fmt(v / 1e3, 1) + " k" + u : fmt(v, 0) + " " + u;

/* ---------- Mișcarea moleculelor și temperatura (tema 2.1) ---------- */
S.molecule = (el) => {
  const C = culori(), box = cutie(el, "Simulare: mișcarea moleculelor și temperatura");
  indemn(box, "Schimbă temperatura și urmărește cât de repede se mișcă moleculele. Bifează „Două gaze” ca să vezi difuziunea.");
  const P = panza(box, 640, 300, "Molecule care se mișcă haotic într-un vas");
  const ctl = controale(box, `<label>Temperatura <input type="range" min="-150" max="300" step="10" value="20" data-k="t"></label>
    <label><input type="checkbox" data-k="d"> Două gaze (difuziunea)</label><button class="btn alt" data-k="r">Reia</button>`);
  const R = afisaj(box, [["t", "Temperatura t"], ["T", "Temperatura absolută T"], ["v", "Viteza moleculelor față de 0 °C"]]);
  let mol = [], tC = 20, dif = false;
  const reia = () => {
    mol = [];
    for (let i = 0; i < 70; i++) {
      const a = i < 35 || !dif ? 0 : 1, x0 = dif ? (a ? 330 : 30) + Math.random() * 270 : 30 + Math.random() * 570;
      mol.push({ x: x0, y: 40 + Math.random() * 230, u: Math.random() * PI2, f: 0.55 + Math.random() * 0.9, a });
    }
  };
  reia();
  ctl.querySelector('[data-k="t"]').oninput = (e) => { tC = +e.target.value; };
  ctl.querySelector('[data-k="d"]').onchange = (e) => { dif = e.target.checked; reia(); };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  return bucla(P.c, (dt) => {
    const k = Math.sqrt((tC + 273.15) / 273.15), x = P.x; x.clearRect(0, 0, 640, 300);
    x.strokeStyle = C.ink; x.lineWidth = 2; x.strokeRect(16, 26, 600, 258);
    mol.forEach((p) => {
      p.u += (Math.random() - 0.5) * 1.6 * dt * 4;
      const v = 80 * k * p.f; p.x += v * Math.cos(p.u) * dt; p.y += v * Math.sin(p.u) * dt;
      if (p.x < 24) { p.x = 24; p.u = Math.PI - p.u; } if (p.x > 608) { p.x = 608; p.u = Math.PI - p.u; }
      if (p.y < 34) { p.y = 34; p.u = -p.u; } if (p.y > 276) { p.y = 276; p.u = -p.u; }
      disc(x, p.x, p.y, 6, p.a ? C.acc : C.sky);
    });
    text(x, "t = " + fmt(tC, 0) + " °C", 20, 18, C.ink);
    R.t.textContent = fmt(tC, 0) + " °C"; R.T.textContent = fmt(tC + 273.15, 2) + " K"; R.v.textContent = fmt(k, 2) + " ×";
  });
};

/* ---------- Încălzirea diferitelor substanțe (tema 2.2) ---------- */
S.incalzire = (el) => {
  const C = culori(), box = cutie(el, "Simulare: încălzirea substanțelor cu același încălzitor (P = 500 W)");
  indemn(box, "Alege substanța și masa, apoi apasă Pornește. Curbele rămân pe grafic, ca să compari substanțele.");
  const SUB = [["apă", 4200], ["ulei de floarea-soarelui", 1700], ["aluminiu", 920], ["oțel", 500], ["fier", 460], ["cupru", 380], ["plumb", 140]];
  const P = panza(box, 640, 300, "Corp încălzit și graficul temperaturii în funcție de timp");
  const ctl = controale(box, `<label>Substanța <select data-k="s">${SUB.map(([n, c], i) => `<option value="${i}">${n} (c = ${c})</option>`).join("")}</select></label>
    <label>Masa <input type="range" min="0.2" max="2" step="0.1" value="1" data-k="m"></label>
    <button class="btn primary" data-k="p">Pornește</button><button class="btn alt" data-k="r">Șterge graficul</button>`);
  const R = afisaj(box, [["m", "Masa m"], ["tau", "Timpul τ"], ["Q", "Căldura primită Q"], ["dt", "Δt"], ["t", "Temperatura t"]]);
  const T0 = 20, PW = 500, TMAX = 300;
  let s = 0, m = 1, tau = 0, merge = false, curbe = [], cur = [];
  const temp = () => Math.min(100, T0 + PW * tau / (SUB[s][1] * m));
  const bP = ctl.querySelector('[data-k="p"]');
  const nou = () => { if (cur.length > 1) curbe.push({ s, m, pts: cur }); cur = []; tau = 0; merge = false; bP.textContent = "Pornește"; };
  ctl.querySelector('[data-k="s"]').onchange = (e) => { nou(); s = +e.target.value; };
  ctl.querySelector('[data-k="m"]').oninput = (e) => { nou(); m = +e.target.value; };
  bP.onclick = () => { if (temp() >= 100 || tau >= TMAX) nou(); merge = !merge; bP.textContent = merge ? "Pauză" : "Pornește"; };
  ctl.querySelector('[data-k="r"]').onclick = () => { curbe = []; cur = []; tau = 0; merge = false; bP.textContent = "Pornește"; };
  return bucla(P.c, (dt) => {
    if (merge) { tau = Math.min(TMAX, tau + dt * 20); cur.push([tau, temp()]); if (temp() >= 100 || tau >= TMAX) { merge = false; bP.textContent = "Pornește"; } }
    const x = P.x; x.clearRect(0, 0, 640, 300); const t = temp();
    /* vasul cu corpul și încălzitorul */
    x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(40, 120, 120, 110);
    const col = culT(t);
    x.fillStyle = col; x.globalAlpha = 0.85; x.fillRect(48, 150 + (1 - m / 2) * 40, 104, 74 - (1 - m / 2) * 40); x.globalAlpha = 1;
    x.strokeStyle = C.ink; x.lineWidth = 2; x.strokeRect(40, 120, 120, 110);
    x.fillStyle = C.bad; x.fillRect(30, 236, 140, 12); text(x, "încălzitor 500 W", 100, 288, C.muted, "center", "500 12px Inter, sans-serif");
    if (merge) for (let i = 0; i < 5; i++) { const yy = 254 + 6 * Math.sin(performance.now() / 150 + i); linie(x, 44 + i * 28, yy, 56 + i * 28, yy + 6, CALD, 2); }
    termometru(x, C, 190, 70, 220, t, 0, 100, CALD);
    text(x, fmt(t, 1) + " °C", 190, 56, C.ink, "center");
    text(x, SUB[s][0], 100, 108, C.ink, "center", "600 13px Inter, sans-serif");
    /* graficul */
    const { X, Y } = axe(x, C, { x0: 270, y0: 30, w: 340, h: 220, xmin: 0, xmax: TMAX, ymin: 20, ymax: 100, xp: 60, yp: 20, xl: "τ, s", yl: "t, °C" });
    const traseu = (pts, cl, g) => { x.strokeStyle = cl; x.lineWidth = g; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(X(a), Y(b)) : x.moveTo(X(a), Y(b))); x.stroke(); };
    curbe.forEach((c, i) => { traseu(c.pts, ["#8ea3c4", "#5fe39a", "#c39bff", "#ffd36b", "#ff8f80"][i % 5], 2); const [a, b] = c.pts[c.pts.length - 1]; text(x, SUB[c.s][0].split(" ")[0] + ", " + fmt(c.m, 1) + " kg", Math.min(X(a) + 4, 560), Y(b) - 4, C.muted, "left", "500 11px Inter, sans-serif"); });
    if (cur.length > 1) traseu(cur, C.acc, 3);
    R.m.textContent = fmt(m, 1) + " kg"; R.tau.textContent = fmt(tau, 0) + " s"; R.Q.textContent = mare(PW * tau, "J");
    R.dt.textContent = fmt(t - T0, 1) + " °C"; R.t.textContent = fmt(t, 1) + " °C";
  });
};

/* ---------- Amestecul apei calde cu apa rece (tema 2.2) ---------- */
S.amestec = (el) => {
  const C = culori(), box = cutie(el, "Simulare: amestecul apei calde cu apa rece (fără pierderi)");
  indemn(box, "Alege masele și temperaturile, apoi apasă Amestecă. Urmărește cum se stabilește echilibrul termic.");
  const P = panza(box, 640, 290, "Două cantități de apă care ajung la echilibru termic");
  const ctl = controale(box, `<label>m<sub>1</sub> (caldă) <input type="range" min="0.1" max="2" step="0.1" value="1" data-k="m1"></label>
    <label>t<sub>1</sub> <input type="range" min="40" max="100" step="5" value="80" data-k="t1"></label>
    <label>m<sub>2</sub> (rece) <input type="range" min="0.1" max="2" step="0.1" value="1" data-k="m2"></label>
    <label>t<sub>2</sub> <input type="range" min="0" max="35" step="5" value="20" data-k="t2"></label>
    <button class="btn primary" data-k="a">Amestecă</button>`);
  const R = afisaj(box, [["d", "Datele"], ["tf", "Temperatura de echilibru t"], ["qc", "Căldura cedată de apa caldă"], ["qp", "Căldura primită de apa rece"]]);
  const v = { m1: 1, t1: 80, m2: 1, t2: 20 }; let tau = -1, a = 80, b = 20;
  const tf = () => (v.m1 * v.t1 + v.m2 * v.t2) / (v.m1 + v.m2);
  ["m1", "t1", "m2", "t2"].forEach((k) => ctl.querySelector(`[data-k="${k}"]`).oninput = (e) => { v[k] = +e.target.value; tau = -1; });
  ctl.querySelector('[data-k="a"]').onclick = () => { tau = 0; };
  return bucla(P.c, (dt) => {
    const T = tf();
    if (tau >= 0) tau = Math.min(8, tau + dt);
    const e = tau < 0 ? 1 : Math.exp(-tau * 0.7); a = T + (v.t1 - T) * e; b = T + (v.t2 - T) * e;
    const x = P.x; x.clearRect(0, 0, 640, 290);
    const vas = (cx, mm, t, cl, et) => {
      const h = 30 + mm * 45; x.fillStyle = cl; x.globalAlpha = 0.75; x.fillRect(cx - 50, 240 - h, 100, h); x.globalAlpha = 1;
      x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 54, 130); x.lineTo(cx - 54, 244); x.lineTo(cx + 54, 244); x.lineTo(cx + 54, 130); x.stroke();
      termometru(x, C, cx + 30, 96, 226, t, 0, 100, cl); text(x, fmt(t, 1) + " °C", cx, 118, C.ink, "center");
      text(x, et, cx, 268, C.muted, "center", "500 12px Inter, sans-serif");
    };
    const amest = tau >= 0;
    const ca = culT;
    vas(90, v.m1, a, ca(a), amest ? "apa caldă cedează căldură" : "apa caldă");
    vas(270, v.m2, b, ca(b), amest ? "apa rece primește căldură" : "apa rece");
    if (amest && tau < 7.5) { x.fillStyle = CALD; x.beginPath(); x.moveTo(212, 190); x.lineTo(196, 181); x.lineTo(196, 199); x.fill(); linie(x, 150, 190, 198, 190, CALD, 4); text(x, "Q", 180, 176, CALD, "center"); }
    const { X, Y } = axe(x, C, { x0: 410, y0: 30, w: 210, h: 200, xmin: 0, xmax: 8, ymin: 0, ymax: 100, xp: 2, yp: 20, xl: "timp", yl: "t, °C", xf: () => "" });
    linie(x, X(0), Y(T), X(8), Y(T), C.ok, 1.5, true); text(x, "t = " + fmt(T, 1) + " °C", X(8), Y(T) - 6, C.ok, "right", "600 12px Inter, sans-serif");
    if (amest) {
      [[v.t1, CALD], [v.t2, RECE]].forEach(([t0, cl]) => { x.strokeStyle = cl; x.lineWidth = 3; x.beginPath(); for (let s = 0; s <= tau; s += 0.1) { const y = T + (t0 - T) * Math.exp(-s * 0.7); s ? x.lineTo(X(s), Y(y)) : x.moveTo(X(s), Y(y)); } x.stroke(); });
    }
    const LA = { ru: "при", en: "at" }[window.I18N && window.I18N.limba] || "la";
    R.d.innerHTML = `${fmt(v.m1, 1)} kg ${LA} ${fmt(v.t1, 0)} °C + ${fmt(v.m2, 1)} kg ${LA} ${fmt(v.t2, 0)} °C`;
    R.tf.textContent = fmt(T, 1) + " °C";
    R.qc.textContent = mare(4200 * v.m1 * (v.t1 - T), "J"); R.qp.textContent = mare(4200 * v.m2 * (T - v.t2), "J");
  });
};

/* ---------- Gheața se încălzește, se topește și apa fierbe (tema 2.3) ---------- */
S.gheata = (el) => {
  const C = culori(), box = cutie(el, "Simulare: de la gheață la vapori (m = 0,5 kg, gheața luată la −20 °C)");
  indemn(box, "Apasă Pornește și urmărește graficul. Pe porțiunile orizontale temperatura nu se schimbă, deși corpul primește căldură.");
  const P = panza(box, 640, 300, "Graficul temperaturii gheții care se topește și al apei care fierbe");
  const ctl = controale(box, `<button class="btn primary" data-k="p">Pornește</button><button class="btn alt" data-k="r">Reia</button>
    <label>Viteza <input type="range" min="1" max="6" step="1" value="3" data-k="v"></label>`);
  const R = afisaj(box, [["st", "Ce se întâmplă"], ["t", "Temperatura t"], ["Q", "Căldura primită Q"]]);
  const m = 0.5, Q1 = 2100 * m * 20, Q2 = 3.3e5 * m, Q3 = 4200 * m * 100, Q4 = 2.3e6 * m;
  const L = [Q1, Q1 + Q2, Q1 + Q2 + Q3, Q1 + Q2 + Q3 + Q4], QT = L[3];
  let Q = 0, merge = false, vit = 3;
  const bP = ctl.querySelector('[data-k="p"]');
  bP.onclick = () => { if (Q >= QT) Q = 0; merge = !merge; bP.textContent = merge ? "Pauză" : "Pornește"; };
  ctl.querySelector('[data-k="r"]').onclick = () => { Q = 0; merge = false; bP.textContent = "Pornește"; };
  ctl.querySelector('[data-k="v"]').oninput = (e) => { vit = +e.target.value; };
  const stare = (q) => q < L[0] ? [-20 + q / (2100 * m), "gheața se încălzește", 0] : q < L[1] ? [0, "gheața se topește (0 °C)", (q - L[0]) / Q2] :
    q < L[2] ? [(q - L[1]) / (4200 * m), "apa se încălzește", 1] : q < L[3] ? [100, "apa fierbe (100 °C)", 1] : [100, "toată apa s-a transformat în vapori", 1];
  return bucla(P.c, (dt) => {
    if (merge) { Q = Math.min(QT, Q + dt * vit * 60000); if (Q >= QT) { merge = false; bP.textContent = "Pornește"; } }
    const [t, nume, topit] = stare(Q), x = P.x; x.clearRect(0, 0, 640, 300);
    /* vasul */
    const vap = Q > L[2] ? (Q - L[2]) / Q4 : 0, nivel = 70 * (1 - vap);
    x.fillStyle = "rgba(90,209,239,.55)"; if (topit > 0) x.fillRect(42, 230 - nivel * Math.min(1, topit + 0.15), 116, nivel * Math.min(1, topit + 0.15));
    if (topit < 1) { const s = 60 * Math.cbrt(1 - topit); x.fillStyle = "rgba(220,240,255,.9)"; x.fillRect(100 - s / 2, 230 - s, s, s); }
    if (Q > L[2] && Q < L[3]) for (let i = 0; i < 8; i++) { const yy = 225 - ((performance.now() / 12 + i * 37) % Math.max(10, nivel)); disc(x, 52 + i * 13, yy, 3, "rgba(255,255,255,.7)"); }
    if (vap > 0) for (let i = 0; i < 6; i++) { x.strokeStyle = "rgba(200,215,240,.5)"; x.lineWidth = 3; x.beginPath(); const x0 = 60 + i * 16, y0 = 150 - nivel * 0.2; x.moveTo(x0, y0); x.quadraticCurveTo(x0 + 10, y0 - 25, x0, y0 - 50 - 10 * Math.sin(performance.now() / 300 + i)); x.stroke(); }
    x.strokeStyle = C.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(38, 120); x.lineTo(38, 234); x.lineTo(162, 234); x.lineTo(162, 120); x.stroke();
    x.fillStyle = merge ? C.bad : "rgba(255,143,128,.35)"; x.fillRect(30, 240, 140, 10);
    text(x, fmt(t, 1) + " °C", 100, 280, C.ink, "center");
    /* graficul t(Q) */
    const { X, Y } = axe(x, C, { x0: 240, y0: 30, w: 370, h: 210, xmin: 0, xmax: 1.6, ymin: -20, ymax: 120, xp: 0.2, yp: 20, xl: "Q, MJ", yl: "t, °C", xf: (u) => fmt(u, 1) });
    const pts = [[0, -20], [L[0], 0], [L[1], 0], [L[2], 100], [L[3], 100]];
    x.strokeStyle = C.line; x.lineWidth = 2; x.setLineDash([4, 4]); x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(X(a / 1e6), Y(b)) : x.moveTo(X(a / 1e6), Y(b))); x.stroke(); x.setLineDash([]);
    x.strokeStyle = C.acc; x.lineWidth = 3; x.beginPath(); x.moveTo(X(0), Y(-20));
    pts.slice(1).forEach(([a, b], i) => { const [pa, pb] = pts[i]; if (Q >= a) x.lineTo(X(a / 1e6), Y(b)); else if (Q > pa) x.lineTo(X(Q / 1e6), Y(pb + (b - pb) * (Q - pa) / (a - pa))); });
    x.stroke();
    [["AB", 0, 16, 4], ["BC", 1, 0, -8], ["CD", 2, -16, 0], ["DE", 3, 0, -8]].forEach(([n, k, dx, dy]) => { const a = pts[k], b = pts[k + 1]; text(x, n, X((a[0] + b[0]) / 2e6) + dx, Y((a[1] + b[1]) / 2) + dy, C.muted, "center", "600 11px Inter, sans-serif"); });
    R.st.textContent = nume; R.t.textContent = fmt(t, 1) + " °C"; R.Q.textContent = mare(Q, "J");
  });
};

/* ---------- Arderea combustibililor (tema 2.4) ---------- */
S.ardere = (el) => {
  const C = culori(), box = cutie(el, "Simulare: căldura degajată la arderea combustibililor");
  indemn(box, "Alege combustibilul, masa lui și randamentul sobei. Graficul compară căldura degajată de aceeași masă din fiecare combustibil.");
  const FU = [["lemn uscat", 1.0], ["turbă", 1.4], ["alcool", 2.7], ["cărbune de pământ", 2.7], ["cărbune de lemn", 3.4], ["motorină", 4.2], ["gaz natural", 4.4], ["benzină", 4.6]];
  const P = panza(box, 640, 300, "Căldura degajată la arderea a diferiți combustibili");
  const ctl = controale(box, `<label>Combustibilul <select data-k="f">${FU.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select></label>
    <label>Masa <input type="range" min="0.1" max="5" step="0.1" value="1" data-k="m"></label>
    <label>Randamentul sobei <input type="range" min="10" max="90" step="5" value="50" data-k="e"></label>`);
  const R = afisaj(box, [["q", "Puterea calorică q"], ["m", "Masa m"], ["Q", "Căldura degajată Q = q · m"], ["Qu", "Căldura utilă"], ["ma", "Apă încălzită de la 20 °C la 100 °C"]]);
  let f = 0, m = 1, e = 50;
  ctl.querySelector('[data-k="f"]').onchange = (ev) => { f = +ev.target.value; };
  ctl.querySelector('[data-k="m"]').oninput = (ev) => { m = +ev.target.value; };
  ctl.querySelector('[data-k="e"]').oninput = (ev) => { e = +ev.target.value; };
  return bucla(P.c, () => {
    const x = P.x, now = performance.now() / 1000; x.clearRect(0, 0, 640, 300);
    /* flacăra */
    const hF = 40 + 25 * Math.sqrt(m) * FU[f][1] / 4.6;
    for (let i = 0; i < 3; i++) {
      const w = 38 - i * 11, h = hF * (1 - i * 0.25) * (1 + 0.08 * Math.sin(now * 9 + i)), cl = ["#ff6a3d", "#ffa94d", "#ffe27a"][i];
      x.fillStyle = cl; x.beginPath(); x.moveTo(90 - w, 220); x.quadraticCurveTo(90 - w, 220 - h * 0.6, 90 + 4 * Math.sin(now * 7), 220 - h); x.quadraticCurveTo(90 + w, 220 - h * 0.6, 90 + w, 220); x.closePath(); x.fill();
    }
    x.fillStyle = "#6b4a2e"; x.fillRect(40, 222, 100, 14);
    text(x, FU[f][0] + ", " + fmt(m, 1) + " kg", 90, 262, C.ink, "center", "600 13px Inter, sans-serif");
    /* bare */
    const Qs = FU.map(([, q]) => q * 1e7 * m), Qm = 4.6e7 * 5;
    text(x, "Q, MJ (aceeași masă, " + fmt(m, 1) + " kg)", 200, 24, C.ink, "left", "600 12px Inter, sans-serif");
    FU.forEach(([n], i) => {
      const y = 40 + i * 30, w = 300 * Qs[i] / Qm, sel = i === f;
      text(x, n, 330, y + 14, sel ? C.ink : C.muted, "right", (sel ? "700" : "500") + " 12px Inter, sans-serif");
      x.fillStyle = sel ? C.acc : "rgba(142,163,196,.45)"; x.fillRect(338, y, Math.max(2, w), 20);
      if (sel) { x.fillStyle = C.ok; x.fillRect(338, y + 22, Math.max(2, w * e / 100), 4); }
      text(x, fmt(Qs[i] / 1e6, 0), 344 + w, y + 14, sel ? C.ink : C.muted, "left", "500 11px Inter, sans-serif");
    });
    const Q = Qs[f], Qu = Q * e / 100;
    R.q.innerHTML = fmt(FU[f][1], 1) + "·10<sup>7</sup> J/kg"; R.m.textContent = fmt(m, 1) + " kg";
    R.Q.textContent = mare(Q, "J"); R.Qu.textContent = mare(Qu, "J") + " (" + e + " %)"; R.ma.textContent = fmt(Qu / (4200 * 80), 1) + " kg";
  });
};

/* ---------- Motorul în patru timpi (tema 2.5) ---------- */
S.motor = (el) => {
  const C = culori(), box = cutie(el, "Simulare: motorul cu ardere internă în patru timpi");
  indemn(box, "Pornește motorul sau treci pas cu pas prin cei patru timpi. Urmărește pistonul și cele două supape.");
  const P = panza(box, 640, 320, "Cilindrul unui motor cu ardere internă în patru timpi");
  const ctl = controale(box, `<button class="btn primary" data-k="p">Pornește</button><button class="btn alt" data-k="s">Timpul următor</button>
    <label>Viteza <input type="range" min="0.2" max="2" step="0.1" value="0.6" data-k="v"></label>`);
  const R = afisaj(box, [["t", "Timpul"], ["p", "Pistonul"], ["a", "Supapa A (admisie)"], ["b", "Supapa B (evacuare)"]]);
  const TIMPI = [["I. Admisia", "coboară", "deschisă", "închisă"], ["II. Compresiunea", "urcă", "închisă", "închisă"],
    ["III. Aprinderea și destinderea", "coboară", "închisă", "închisă"], ["IV. Evacuarea", "urcă", "închisă", "deschisă"]];
  let fi = 0.01, merge = false, vit = 0.6, tinta = null;
  const bP = ctl.querySelector('[data-k="p"]');
  bP.onclick = () => { merge = !merge; tinta = null; bP.textContent = merge ? "Pauză" : "Pornește"; };
  ctl.querySelector('[data-k="s"]').onclick = () => { merge = false; bP.textContent = "Pornește"; tinta = (Math.floor(fi / Math.PI) + 1) * Math.PI + 0.01; };
  ctl.querySelector('[data-k="v"]').oninput = (e) => { vit = +e.target.value; };
  return bucla(P.c, (dt) => {
    if (merge) fi += dt * vit * PI2; else if (tinta !== null) { fi = Math.min(tinta, fi + dt * 2 * PI2); if (fi >= tinta) tinta = null; }
    if (fi >= 2 * PI2) { fi -= 2 * PI2; if (tinta !== null) tinta -= 2 * PI2; }
    const k = Math.min(3, Math.floor(fi / Math.PI)), fz = (fi % Math.PI) / Math.PI, x = P.x; x.clearRect(0, 0, 640, 320);
    /* manivela: unghiul 0 = piston sus */
    const cx = 200, cy = 262, r = 34, Lb = 110, ang = fi;
    const px = cx + r * Math.sin(ang), py = cy - r * Math.cos(ang), yP = py - Math.sqrt(Lb * Lb - (px - cx) * (px - cx));
    const top = 84, xs = 150, xd = 250;
    /* gazul din cilindru */
    const gaz = [ "rgba(90,209,239,.35)", "rgba(90,209,239,.6)", fz < 0.15 ? "rgba(255,226,122,.95)" : `rgba(255,${Math.round(140 + 60 * fz)},77,${0.85 - 0.5 * fz})`, "rgba(160,170,190,.45)"][k];
    x.fillStyle = gaz; x.fillRect(xs, top, xd - xs, yP - 14 - top);
    /* pereții cilindrului */
    x.fillStyle = "#3a4f72"; x.fillRect(xs - 14, top - 10, 14, 200); x.fillRect(xd, top - 10, 14, 200); x.fillRect(xs - 14, top - 24, 128, 14);
    /* supapele */
    const sA = k === 0 ? 10 * Math.sin(fz * Math.PI) + 2 : 0, sB = k === 3 ? 10 * Math.sin(fz * Math.PI) + 2 : 0;
    const supapa = (x0, s, cl, et) => { linie(x, x0, top - 50, x0, top - 10 + s, C.ink, 3); x.fillStyle = cl; x.fillRect(x0 - 14, top - 12 + s, 28, 6); text(x, et, x0, top - 56, C.ink, "center", "700 13px Inter, sans-serif"); };
    supapa(170, sA, sA > 0 ? C.ok : C.muted, "A"); supapa(230, sB, sB > 0 ? C.ok : C.muted, "B");
    if (sA > 0) for (let i = 0; i < 3; i++) { const yy = top - 30 + ((performance.now() / 8 + i * 12) % 40); disc(x, 160 + i * 6, yy, 2.5, C.sky); }
    if (sB > 0) for (let i = 0; i < 3; i++) { const yy = top - ((performance.now() / 8 + i * 12) % 40); disc(x, 236 + i * 6, yy, 2.5, "#b9c2d4"); }
    /* bujia */
    linie(x, 200, top - 40, 200, top - 10, C.muted, 4);
    if (k === 2 && fz < 0.12) for (let i = 0; i < 6; i++) { const u = i * Math.PI / 3; linie(x, 200, top - 6, 200 + 12 * Math.cos(u), top - 6 + 12 * Math.sin(u), "#ffe27a", 2); }
    /* pistonul, biela, manivela */
    x.fillStyle = "#9fb3d1"; x.fillRect(xs + 2, yP - 14, xd - xs - 4, 30);
    linie(x, cx, yP + 4, px, py, C.ink, 6); x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.stroke();
    linie(x, cx, cy, px, py, C.acc, 6); disc(x, cx, cy, 6, C.ink); disc(x, px, py, 5, C.acc);
    if (k === 2) { x.fillStyle = C.ok; x.beginPath(); x.moveTo(200, yP - 18); x.lineTo(190, yP - 32); x.lineTo(210, yP - 32); x.fill(); linie(x, 200, yP - 30, 200, yP - 52, C.ok, 4); }
    /* diagrama timpilor */
    TIMPI.forEach(([n], i) => {
      const y = 50 + i * 58, on = i === k;
      x.fillStyle = on ? "rgba(255,154,77,.18)" : "rgba(255,255,255,.04)"; x.fillRect(340, y, 280, 46);
      x.strokeStyle = on ? C.acc : C.line; x.lineWidth = on ? 2 : 1; x.strokeRect(340, y, 280, 46);
      text(x, n, 354, y + 20, on ? C.ink : C.muted, "left", (on ? "700" : "500") + " 13px Inter, sans-serif");
      text(x, ["intră amestecul", "amestecul se comprimă", "gazele efectuează lucru", "ies gazele arse"][i], 354, y + 38, C.muted, "left", "500 11px Inter, sans-serif");
      if (on) { x.fillStyle = C.acc; x.fillRect(340, y + 44, 280 * fz, 3); }
    });
    R.t.textContent = TIMPI[k][0]; R.p.textContent = TIMPI[k][1]; R.a.textContent = TIMPI[k][2]; R.b.textContent = TIMPI[k][3];
  });
};

/* ---------- Combustibilul consumat de un automobil (tema 2.6) ---------- */
S.consum = (el) => {
  const C = culori(), box = cutie(el, "Simulare: ce consumă și ce degajă un automobil la o călătorie");
  indemn(box, "Alege distanța, consumul și randamentul motorului. Vezi câtă căldură devine lucru util, câtă se pierde și cât CO₂ ajunge în aer.");
  const CB = { b: ["benzină", 0.71, 4.6e7, 3.1], m: ["motorină", 0.84, 4.2e7, 3.2] };
  const P = panza(box, 640, 260, "Bilanțul energetic al unei călătorii cu automobilul");
  const ctl = controale(box, `<label>Combustibilul <select data-k="c"><option value="b">benzină</option><option value="m">motorină</option></select></label>
    <label>Distanța <input type="range" min="10" max="500" step="10" value="100" data-k="d"></label>
    <label>Consumul, L la 100 km <input type="range" min="4" max="15" step="0.5" value="7" data-k="k"></label>
    <label>Randamentul motorului <input type="range" min="15" max="45" step="1" value="25" data-k="e"></label>`);
  const R = afisaj(box, [["d", "Distanța"], ["V", "Volumul combustibilului"], ["m", "Masa combustibilului"], ["Q", "Căldura degajată"], ["L", "Lucrul util"], ["co", "CO₂ eliminat (aprox.)"]]);
  const v = { c: "b", d: 100, k: 7, e: 25 };
  ["d", "k", "e"].forEach((k) => ctl.querySelector(`[data-k="${k}"]`).oninput = (ev) => { v[k] = +ev.target.value; });
  ctl.querySelector('[data-k="c"]').onchange = (ev) => { v.c = ev.target.value; };
  return bucla(P.c, () => {
    const [n, rho, q, co2] = CB[v.c], V = v.d * v.k / 100, m = rho * V, Q = q * m, L = Q * v.e / 100;
    const x = P.x; x.clearRect(0, 0, 640, 260);
    text(x, "Căldura degajată la arderea a " + fmt(m, 1) + " kg de " + n, 20, 30, C.ink, "left", "600 13px Inter, sans-serif");
    const W = 600, wL = W * v.e / 100;
    x.fillStyle = C.ok; x.fillRect(20, 46, wL, 44); x.fillStyle = C.bad; x.fillRect(20 + wL, 46, W - wL, 44);
    text(x, "lucru util " + v.e + " %", 28, 74, "#0b1a38", "left", "700 13px Inter, sans-serif");
    text(x, "căldură pierdută " + (100 - v.e) + " %", 612, 74, "#0b1a38", "right", "700 13px Inter, sans-serif");
    text(x, mare(L, "J"), 20 + wL / 2, 110, C.ok, "center", "600 12px Inter, sans-serif");
    text(x, mare(Q - L, "J"), 20 + wL + (W - wL) / 2, 110, C.bad, "center", "600 12px Inter, sans-serif");
    /* CO2: bule proporționale */
    const kg = co2 * m; text(x, "CO₂ eliminat: circa " + fmt(kg, 0) + " kg", 20, 150, C.ink, "left", "600 13px Inter, sans-serif");
    const nb = Math.min(60, Math.round(kg / 5));
    for (let i = 0; i < nb; i++) disc(x, 30 + (i % 30) * 20, 175 + Math.floor(i / 30) * 22, 8, "rgba(160,170,190,.6)");
    text(x, "o bulă ≈ 5 kg de CO₂", 620, 245, C.muted, "right", "500 11px Inter, sans-serif");
    R.d.textContent = fmt(v.d, 0) + " km"; R.V.textContent = fmt(V, 1) + " L"; R.m.textContent = fmt(m, 1) + " kg";
    R.Q.textContent = mare(Q, "J"); R.L.textContent = mare(L, "J") + " (" + v.e + " %)"; R.co.textContent = fmt(kg, 0) + " kg";
  });
};

/* ---------- Desene pentru cardurile temelor capitolului II ---------- */
const artaC1 = S.arta;
S.arta = (c, tip, k) => {
  const r = artaC1(c, tip, k);
  if (!["molecule", "caldura", "topire", "ardere", "motor", "sera"].includes(tip)) return r;
  const x = c.getContext("2d"), alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066";
  if (tip === "molecule") {
    x.strokeStyle = sl; x.lineWidth = 2; x.strokeRect(70, 30, 180, 120);
    [[100, 60], [150, 110], [200, 70], [120, 125], [225, 120], [175, 50], [95, 95]].forEach(([a, b], i) => { disc(x, a, b, 9, i % 2 ? cy : or); linie(x, a, b, a + 18 * Math.cos(i * 1.7), b + 18 * Math.sin(i * 1.7), sl, 2); });
  } else if (tip === "caldura") {
    x.fillStyle = "rgba(255,138,76,.75)"; x.fillRect(50, 70, 80, 70); x.fillStyle = "rgba(76,195,255,.75)"; x.fillRect(190, 70, 80, 70);
    linie(x, 136, 105, 176, 105, or, 4); x.fillStyle = or; x.beginPath(); x.moveTo(186, 105); x.lineTo(172, 96); x.lineTo(172, 114); x.fill();
    text(x, "Q", 158, 92, or, "center", "italic 700 16px 'Times New Roman', serif");
  } else if (tip === "topire") {
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.moveTo(40, 30); x.lineTo(40, 150); x.lineTo(290, 150); x.stroke();
    x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.moveTo(50, 135); x.lineTo(90, 110); x.lineTo(150, 110); x.lineTo(200, 60); x.lineTo(280, 60); x.stroke();
    x.fillStyle = "rgba(220,240,255,.9)"; x.fillRect(110, 86, 18, 18); x.fillStyle = "rgba(90,209,239,.6)"; x.fillRect(230, 66, 26, 10);
  } else if (tip === "ardere") {
    [["#ff6a3d", 40, 90], ["#ffa94d", 28, 66], ["#ffe27a", 16, 44]].forEach(([cl, w, h]) => { x.fillStyle = cl; x.beginPath(); x.moveTo(160 - w, 140); x.quadraticCurveTo(160 - w, 140 - h * 0.6, 160, 140 - h); x.quadraticCurveTo(160 + w, 140 - h * 0.6, 160 + w, 140); x.fill(); });
    x.fillStyle = "#6b4a2e"; x.fillRect(110, 142, 100, 12);
  } else if (tip === "motor") {
    x.fillStyle = "#3a4f72"; x.fillRect(120, 30, 10, 110); x.fillRect(190, 30, 10, 110); x.fillRect(120, 22, 80, 10);
    x.fillStyle = "rgba(255,169,77,.7)"; x.fillRect(130, 32, 60, 40); x.fillStyle = "#9fb3d1"; x.fillRect(132, 72, 56, 22);
    linie(x, 160, 90, 176, 140, alb, 4); x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.arc(160, 148, 18, 0, PI2); x.stroke();
  } else if (tip === "sera") {
    disc(x, 50, 40, 20, "#ffe27a");
    x.strokeStyle = cy; x.lineWidth = 2; x.beginPath(); x.ellipse(160, 200, 190, 120, 0, Math.PI, 0); x.stroke();
    x.fillStyle = "#3d7a4a"; x.fillRect(0, 160, 320, 20);
    linie(x, 70, 55, 150, 158, "#ffe27a", 3); linie(x, 170, 158, 210, 100, or, 3, true); linie(x, 210, 100, 240, 158, or, 3, true);
  }
  return r;
};

window.SIMS = S;
}
