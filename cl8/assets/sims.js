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

window.SIMS = S;
}
