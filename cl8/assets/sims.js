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
    if (viz) { fn(dt, now); if (canvas._man) canvas._man(now); }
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

/* ===== manevre:început ===== Manevrarea directă a simulărilor, cu mouse-ul, cu creionul sau cu degetul.
   manevre(P, ctl, lista): fiecare element este un loc din desen pe care elevul îl poate trage sau apăsa.
     k – cheia cursorului schimbat; sina: [x0, y0, x1, y1] – drumul mânerului, de la minim la maxim; at – locul mânerului: () => [x, y] sau null
     pune: (X, Y) => valoarea; rel: (dx, dy) => cu cât se schimbă; apasa – cheia butonului sau o funcție; next – cheia listei din care se trece la următorul element
     zona – (X, Y) => true unde se poate prinde; start / muta / stop – tragere cu reguli proprii; semn – numai semnul, tragerea o face funcția „tragere”
     et – eticheta; ep – locul ei: "s" stânga, "d" dreapta, "j" jos, "u" sus; el: [x, y, aliniere] – loc fix; dir – "h", "v", "o", "a" (apăsare) */
function pctMan(P, e) { const r = P.c.getBoundingClientRect(), s = Math.min(r.width / P.w, r.height / P.h); return [(e.clientX - r.left - (r.width - P.w * s) / 2) / s, (e.clientY - r.top - (r.height - P.h * s) / 2) / s]; }
function manevre(P, ctl, H, txt) {
  const c = P.c, x = P.x, g = (k) => ctl.querySelector(`[data-k="${k}"]`), lim = (v, a, b) => Math.max(a, Math.min(b, v)); let act = null, hov = null, fol = false;
  const p = document.createElement("p"); p.className = "manevre"; p.textContent = txt || "Trage de cercurile galbene sau apasă pe ele, direct în desen, cu mouse-ul ori cu degetul. Merg și butoanele de sub desen."; const cut = c.closest(".sim"), ind = cut.querySelector(".indemn") || cut.querySelector("h4"); if (ind && !cut.querySelector(".manevre")) ind.after(p);
  H.forEach((h) => {
    if (h.sina) { const [a, b, e, f] = h.sina, i = g(h.k), L2 = (e - a) ** 2 + (f - b) ** 2; h.at = () => { const u = (+i.value - +i.min) / (+i.max - +i.min); return [a + (e - a) * u, b + (f - b) * u]; }; h.pune = (X, Y) => +i.min + (+i.max - +i.min) * lim(((X - a) * (e - a) + (Y - b) * (f - b)) / L2, 0, 1); h.dir = h.dir || (Math.abs(e - a) > Math.abs(f - b) ? "h" : "v"); }
    h.trg = !!(h.k || h.muta || h.start || h.stop || h.semn); h.dir = h.dir || (h.trg ? "h" : "a");
  });
  const viu = (h) => !(h.k && g(h.k).disabled) && !(h.next && g(h.next).disabled), loc = (h) => (h.at && viu(h) ? h.at() : null);
  const cauta = (X, Y) => { const s = P.w / Math.max(1, c.getBoundingClientRect().width), R = Math.max(18, 22 * s); let b = null, m = 1e9; H.forEach((h) => { if (h.semn) return; const q = loc(h); if (!q) return; const d = Math.hypot(X - q[0], Y - q[1]); if (d < Math.max(R, h.R || 0) && d < m) { m = d; b = h; } }); return b || H.find((h) => !h.semn && viu(h) && h.zona && h.zona(X, Y)) || null; };
  const scrie = (k, v) => { const i = g(k), a = i.value; i.value = lim(v, +i.min, +i.max); if (i.value !== a) { i.dispatchEvent(new Event("input", { bubbles: true })); i.dispatchEvent(new Event("change", { bubbles: true })); } };
  const apasa = (h, X, Y) => { if (h.next) { const s = g(h.next); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event("input", { bubbles: true })); s.dispatchEvent(new Event("change", { bubbles: true })); } else if (typeof h.apasa === "function") h.apasa(X, Y); else if (h.apasa) { const b = g(h.apasa); if (!b.disabled) b.click(); } };
  c._cauta = cauta; c._manere = H; c.style.touchAction = "auto";
  // pe telefon pagina se derulează normal, în afară de cazul în care degetul a prins un mâner
  c.addEventListener("touchstart", (e) => { if (e.touches.length > 1) return; const h = cauta(...pctMan(P, e.touches[0])); if (h && h.trg) e.preventDefault(); }, { passive: false });
  c.addEventListener("pointerdown", (e) => { fol = true; if (e.button > 0 || act) return; const [X, Y] = pctMan(P, e), h = cauta(X, Y); if (!h) return; act = { h, X, Y, x0: X, y0: Y, id: e.pointerId, mut: false }; if (h.start) act.o = h.start(X, Y, act); const q = loc(h) || [X, Y]; act.ox = q[0] - X; act.oy = q[1] - Y; if (h.k) act.v0 = +g(h.k).value; try { c.setPointerCapture(e.pointerId); } catch (z) {} if (h.trg) { c.style.cursor = "grabbing"; if (e.pointerType === "mouse") e.preventDefault(); } });
  c.addEventListener("pointermove", (e) => { const [X, Y] = pctMan(P, e); if (!act) { hov = cauta(X, Y); c.style.cursor = hov ? (hov.trg ? "grab" : "pointer") : ""; return; } if (e.pointerId !== act.id) return; const h = act.h; if (!act.mut && Math.hypot(X - act.x0, Y - act.y0) < 5) return; act.mut = true; act.X = X; act.Y = Y; if (h.k) scrie(h.k, h.rel ? act.v0 + h.rel(X - act.x0, Y - act.y0) : h.pune(X + act.ox, Y + act.oy)); if (h.muta) h.muta(X + act.ox, Y + act.oy, act); });
  const gata = (e, da) => { if (!act || e.pointerId !== act.id) return; const a = act; act = null; c.style.cursor = ""; if (da && !a.mut && (a.h.apasa || a.h.next)) apasa(a.h, a.X, a.Y); if (a.h.stop) a.h.stop(a.X, a.Y, a); };
  c.addEventListener("pointerup", (e) => gata(e, true)); c.addEventListener("pointercancel", (e) => gata(e, false)); c.addEventListener("pointerleave", () => { if (!act) hov = null; });
  c._man = (now) => {
    const pu = .5 + .5 * Math.sin(now / 380); x.save();
    H.forEach((h) => {
      const q = loc(h); if (!q || h.fara) return; const [X, Y] = q, on = act && act.h === h, ap = h.dir === "a", R = (ap ? 9 : 11) + (on || hov === h ? 2.5 : 0);
      if (h.sina) { linie(x, ...h.sina, "rgba(5,14,40,.6)", 7); linie(x, ...h.sina, "rgba(255,255,255,.75)", 3); }
      if (!fol) disc(x, X, Y, R + 3 + 6 * pu, `rgba(255,209,102,${.34 * (1 - pu * .6)})`);
      disc(x, X, Y, R, "rgba(10,26,60,.88)"); x.strokeStyle = "#ffd166"; x.lineWidth = 2.6; x.setLineDash([]); x.beginPath(); x.arc(X, Y, R, 0, PI2); x.stroke();
      if (ap) disc(x, X, Y, 3.6, "#ffd166"); else { x.fillStyle = "#fff"; const v = (u) => { x.save(); x.translate(X, Y); x.rotate(u); x.beginPath(); x.moveTo(7.6, 0); x.lineTo(2.8, -3.8); x.lineTo(2.8, 3.8); x.closePath(); x.fill(); x.restore(); }; (h.dir === "h" ? [0, 2] : h.dir === "v" ? [1, 3] : [0, 1, 2, 3]).forEach((a) => v(a * Math.PI / 2)); }
      if (h.et) { const t = typeof h.et === "function" ? h.et() : h.et, e = h.ep || "d", F = "800 13px Inter, sans-serif", K = "#ffe9b0"; if (h.el) textF(x, t, h.el[0], h.el[1], K, h.el[2], F); else textF(x, t, X + (e === "d" ? R + 6 : e === "s" ? -R - 6 : 0), Y + (e === "j" ? R + 15 : e === "u" ? -R - 6 : 5), K, e === "d" ? "left" : e === "s" ? "right" : "center", F); }
    });
    x.restore(); if (act && act.h.desen) act.h.desen(x, act.X, act.Y, act);
  };
}
const TRM = (s) => (window.I18N ? window.I18N.t(s) : s);
/* ===== manevre:sfârșit ===== */
/* Tragerea corpului cu cursorul (mouse, creion sau deget).
   fn.start(x, y) întoarce true dacă tragerea începe; fn.muta(x, y); fn.lasa(). Coordonatele sunt în unitățile pânzei. */
function tragere(P, fn) {
  const c = P.c; c.classList.add("trage");
  const pct = (e) => {                          // ține cont că desenul poate fi micșorat și centrat (object-fit: contain)
    const r = c.getBoundingClientRect(), s = Math.min(r.width / P.w, r.height / P.h);
    return [(e.clientX - r.left - (r.width - P.w * s) / 2) / s, (e.clientY - r.top - (r.height - P.h * s) / 2) / s];
  };
  let activ = false;
  c.addEventListener("pointerdown", (e) => { const [x, y] = pct(e); if (c._cauta && c._cauta(x, y)) return; if (fn.start(x, y) === false) return; activ = true; c.classList.add("tras"); c.setPointerCapture(e.pointerId); fn.muta(x, y); e.preventDefault(); });
  c.addEventListener("touchstart", (e) => { if (activ) e.preventDefault(); }, { passive: false });      // pagina se derulează normal dacă degetul nu a prins nimic
  c.addEventListener("pointermove", (e) => { if (activ) fn.muta(...pct(e)); });
  const gata = () => { if (!activ) return; activ = false; c.classList.remove("tras"); fn.lasa(); };
  c.addEventListener("pointerup", gata); c.addEventListener("pointercancel", gata);
}
/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  stativ: "img/t11-stativ.webp", bilaOtel: "img/s-bila-otel.webp",
  camp8: "img/s-camp.webp", stanca8: "img/s-stanca.webp", drumet8: "img/s-drumet.webp", cubGh8: "img/s-cub-gheata.webp", cubAl8: "img/s-cub-aluminiu.webp", cubFe8: "img/s-cub-fier.webp", cubCu8: "img/s-cub-cupru.webp", cubPb8: "img/s-cub-plumb.webp", cubOt8: "img/s-cub-otel.webp", sosea8: "img/s-sosea.webp", auto8: "img/s-auto.webp", busola8: "img/s-busola.webp", birou8: "img/s-birou.webp",
  fond3: "img/s-fond3.webp", rezistor3: "img/s-rezistor.webp", aparat3: "img/s-aparat.webp", cursor3: "img/s-cursor.webp", reostat3: "img/s-reostat.webp", pahar3: "img/s-pahar.webp", spirala3: "img/s-spirala.webp", contor3: "img/s-contor.webp"
};
const _foto = {};
function foto(k) { if (!_foto[k]) { _foto[k] = new Image(); _foto[k].src = FOTO[k]; } const i = _foto[k]; return i.complete && i.naturalWidth ? i : null; }
/* Obiect decupat, cu centrul în (cx, cy), lățimea w și rotit cu unghiul u */
function obiect(x, k, cx, cy, w, u = 0, umbra = 0) {
  const i = foto(k); if (!i) return; const h = w * i.naturalHeight / i.naturalWidth;
  x.save(); x.translate(cx, cy); x.rotate(u); if (umbra) { x.shadowColor = "rgba(8,20,10,.65)"; x.shadowBlur = umbra * DPR; } x.drawImage(i, -w / 2, -h / 2, w, h); x.restore();
}
/* Text cu contur închis, ușor de citit pe fotografie */
function textF(x, s, px, py, culoare = "#fff", al = "left", font = "700 14px Inter, system-ui, sans-serif") {
  if (window.I18N) s = window.I18N.t(s);          // și conturul se scrie în limba paginii
  x.save(); x.font = font; x.textAlign = al; x.lineJoin = "round"; x.lineWidth = 4; x.strokeStyle = "rgba(5,14,40,.85)"; x.strokeText(s, px, py); x.fillStyle = culoare; x.fillText(s, px, py); x.restore();
}
/* Linie cu contur închis */
function linieF(x, x1, y1, x2, y2, col, g = 3, pct = false) { linie(x, x1, y1, x2, y2, "rgba(5,14,40,.6)", g + 2.5, pct); linie(x, x1, y1, x2, y2, col, g, pct); }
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
/* Pendul real: fir, bilă de oțel și umbra ei; întoarce poziția bilei */
function pendulF(x, px, py, lpx, th, r = 14, alfa = 1) {
  const bx = px + lpx * Math.sin(th), by = py + lpx * Math.cos(th), b = foto("bilaOtel");
  x.save(); x.globalAlpha = alfa;
  linie(x, px, py, bx, by, "#3a2f22", 2.8); linie(x, px, py, bx, by, "#f1e6cf", 1.4);
  if (b) x.drawImage(b, bx - r, by - r, 2 * r, 2 * r); else disc(x, bx, by, r, "#aeb6c0");
  x.restore(); return [bx, by];
}
/* Fotografia stativului: clema (697, 153) din imagine ajunge în punctul (px, py) al pânzei, la scara s */
function stativF(x, W, H, px, py, s) { const i = foto("stativ"); if (!i) return; x.drawImage(i, 697 - px / s, 153 - py / s, W / s, H / s, 0, 0, W, H); }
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
  box.insertAdjacentHTML("beforeend", `<p class="small muted leg"><span class="lk" style="--c:#fff;outline:1px solid #8ea3c4"></span>linia punctată: poziția de echilibru O &nbsp; <span class="lk" style="--c:#38d3ff"></span>amplitudinea <i>A</i> &nbsp; <span class="lk" style="--c:#ff9a4d"></span>elongația <i>x</i></p>`);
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
  ["stativ", "bilaOtel"].forEach(foto);
  const bila = () => { const u = tras === null ? sg * Ag * Math.PI / 180 * Math.cos(PI2 * t / (PI2 * Math.sqrt(l / G))) : tras; return [PX + l * sc * Math.sin(u), PY + l * sc * Math.cos(u)]; };
  const MAXA = 20 * Math.PI / 180;
  tragere(P, {
    start: (x, y) => { const b = bila(); return Math.hypot(x - b[0], y - b[1]) < 60; },
    muta: (x, y) => {
      tras = Math.max(-MAXA, Math.min(MAXA, Math.atan2(x - PX, y - PY)));
      slA.value = Math.max(2, Math.round(Math.abs(tras) * 180 / Math.PI)); ctl.querySelector('[data-v="a"]').textContent = slA.value + "°";
    },
    lasa: () => { Ag = +slA.value; sg = tras < 0 ? -1 : 1; tras = null; t = 0; ist = []; merge = true; bP.textContent = "Pauză"; }
  });
  const sc = 150, PX = 230, PY = 33;                      // pixeli pe metru: firul de 1,5 m încape; PX, PY: punctul de suspensie
  const it = (x, s, px, py, c, al = "left", m = 15) => text(x, s, px, py, c, al, `italic 600 ${m}px 'Times New Roman', serif`);
  /* sageată orizontală cu vârfuri la ambele capete */
  const sageata = (x, x1, x2, y, c) => {
    linie(x, x1, y, x2, y, c, 2);
    for (const [a, d] of [[x1, 1], [x2, -1]]) { x.fillStyle = c; x.beginPath(); x.moveTo(a, y); x.lineTo(a + 7 * d, y - 4); x.lineTo(a + 7 * d, y + 4); x.fill(); }
  };
  manevre(P, ctl, [{ semn: 1, at: bila }, { k: "l", sina: [336, 80, 336, 290], et: "lungimea", el: [350, 64, "right"] }, { apasa: "p", at: () => [24, 24], et: "pauză / continuă" }]);
  return bucla(P.c, (dt) => {
    if (merge && tras === null) t += dt;
    const T = PI2 * Math.sqrt(l / G), A = tras === null ? Ag * Math.PI / 180 : Math.abs(tras), th = tras === null ? sg * A * Math.cos(PI2 * t / T) : tras;
    const Acm = 100 * l * Math.sin(A), xcm = 100 * l * Math.sin(th);
    /* --- pendulul --- */
    const x = P.x, px = PX, py = PY, lpx = l * sc;
    x.clearRect(0, 0, 360, 330); stativF(x, 360, 330, px, py, 0.5);
    linie(x, px, py, px, py + lpx + 16, "rgba(13,26,51,.75)", 1.6, true);
    for (const s of [-1, 1]) pendulF(x, px, py, lpx, s * A, 12, 0.32);
    const amp = lpx * Math.sin(A), ya = py + lpx + 32;     // săgeata amplitudinii stă sub bilă, fără să se suprapună
    linie(x, px, ya, px + amp, ya, "rgba(5,14,40,.7)", 6); sageata(x, px, px + amp, ya, "#38d3ff");
    textF(x, "A", px + amp + 8, ya + 6, "#8be6ff", "left", "italic 700 19px 'Times New Roman', serif");
    textF(x, "O", px - 9, ya + 6, "#fff", "right");
    const [bx, by] = pendulF(x, px, py, lpx, th, 13);
    if (Math.abs(bx - px) > 18) { const x2 = bx - Math.sign(bx - px) * 14; linie(x, px, by, x2, by, "rgba(5,14,40,.7)", 6); linie(x, px, by, x2, by, "#ff9a4d", 3); textF(x, "x", (px + x2) / 2, by - 8, "#ffc08f", "center", "italic 700 18px 'Times New Roman', serif"); }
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
    it(g, "x", 3, mt - 18, C.ink); text(g, ", cm", 11, mt - 18, C.ink);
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
  const P = panza(box, 640, 326, "Pendul și transformarea energiei potențiale în energie cinetică");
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
  const bila = () => { const u = tras === null ? thA * Math.cos(fi) : tras; return [332 + 218 * Math.sin(u), 44 + 218 * Math.cos(u)]; };
  const reia = () => { thA = th0; fi = fi0; Q = 0; W = 0; };
  indemn(box, "Trage bila cu cursorul ca s-o ridici la înălțimea dorită (cel mult 10 cm), apoi las-o liberă.");
  tragere(P, {
    start: (x, y) => { const b = bila(); return Math.hypot(x - b[0], y - b[1]) < 60; },
    muta: (x, y) => { tras = Math.max(-MAXT, Math.min(MAXT, Math.atan2(x - 332, y - 44))); },
    lasa: () => {
      th0 = Math.max(MINT, Math.abs(tras)); fi0 = tras < 0 ? Math.PI : 0;
      E0 = m * g * L * (1 - Math.cos(th0)) * 1000; tras = null; reia();
    }
  });
  ["stativ", "bilaOtel"].forEach(foto);
  reia();
  ctl.querySelectorAll("input").forEach((i) => i.onchange = () => { mod = i.value; reia(); });
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const Emec = () => m * g * L * (1 - Math.cos(thA)) * 1000;
  manevre(P, ctl, [{ semn: 1, at: bila }, { apasa: () => { const r = [...ctl.querySelectorAll("input")]; r[(r.findIndex((z) => z.checked) + 1) % 3].click(); }, at: () => [452, 130], et: "alt regim" }, { apasa: "r", at: () => [452, 158], et: "reia" }]);
  return bucla(P.c, (dt) => {
    if (tras !== null) { thA = Math.abs(tras); fi = tras < 0 ? Math.PI : 0; Q = 0; W = 0; E0 = Math.max(1e-6, m * g * L * (1 - Math.cos(thA)) * 1000); }
    else fi += w * dt;
    if (tras === null && mod !== "i") { Q += 2 * gam * Emec() * dt; thA *= Math.exp(-gam * dt); }
    if (tras === null && mod === "o") { const e1 = Emec(); thA += (th0 - thA) * (1 - Math.exp(-0.8 * dt)); W += Emec() - e1; }
    const th = thA * Math.cos(fi), h = L * (1 - Math.cos(th));
    const Ep = m * g * h * 1000, E = Emec(), Ec = Math.max(0, E - Ep);
    const x = P.x; x.clearRect(0, 0, 640, 326);
    const px = 332, py = 44, lpx = 218, ylow = py + lpx, thS = tras === null ? th0 : Math.abs(tras), yh = py + lpx * Math.cos(thS), fo = "700 15px Inter, system-ui, sans-serif";
    stativF(x, 640, 326, px, py, 0.4763);
    linie(x, 206, ylow, 490, ylow, "rgba(13,26,51,.8)", 1.8, true); textF(x, "h = 0", 498, ylow + 5, "#fff", "left", fo);
    if (ylow - yh > 14) { linie(x, 206, yh, 490, yh, "rgba(13,26,51,.8)", 1.8, true); textF(x, "h = " + fmt(L * (1 - Math.cos(thS)) * 100, 1) + " cm", 498, yh + 1, "#ffd166", "left", fo); }
    linie(x, px, py, px, ylow + 18, "rgba(13,26,51,.6)", 1.4, true);
    for (const s of [-1, 1]) pendulF(x, px, py, lpx, s * thA, 12, 0.28);
    const [bx, by] = pendulF(x, px, py, lpx, th, 14);
    if (mod === "o" && tras === null && Math.cos(fi) > 0.97) {     // împingerea periodică
      linie(x, bx + 78, by, bx + 20, by, "rgba(5,14,40,.7)", 7); sageata(x, bx + 78, by, bx + 18, by, "#4ade80", 4.5); textF(x, "împingere", bx + 50, by - 34, "#bbf7d0", "center", fo);
    }
    const v = Math.sqrt(2 * Ec / 1000 / m), sv = -Math.sign(Math.sin(fi)), lv = v * 42;
    if (tras === null && v > 0.15) { const x2 = bx + sv * lv * Math.cos(th), y2 = by - sv * lv * Math.sin(th); linie(x, bx, by, x2, y2, "rgba(5,14,40,.6)", 7); sageata(x, bx, by, x2, y2, "#38bdf8", 4.4); textF(x, "𝓋", x2 + sv * 12, y2 + 6, "#bae6fd", "center", "700 20px 'Fiz Viteza', serif"); }
    textF(x, "𝓋 = " + fmt(v, 2) + " m/s", 452, 60, "#bae6fd", "left", "700 18px Inter, 'Fiz Viteza', system-ui, sans-serif"); textF(x, "h = " + fmt(h * 100, 1) + " cm", 452, 88, "#ffd166", "left", "700 18px Inter, system-ui, sans-serif");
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
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [X0 - 8, Y0 - ys] }, { k: "f", sina: [130, 238, 290, 238], et: "frecvența", el: [118, 243, "right"] }, { k: "v", sina: [440, 238, 600, 238], et: "viteza undei", el: [428, 243, "right"] }, { apasa: "a", at: () => [24, 24], et: "sursa automată" }, { apasa: "p", at: () => [616, 24], et: "pauză / continuă", ep: "s" }, { apasa: "r", at: () => [616, 52], et: "reia", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (merge) {
      t += dt;
      if (mod === "auto") ys = A * Math.sin(PI2 * f * (t - tA));
      else if (mod === "mana") ys += (tinta - ys) * Math.min(1, dt * 18);
      else ys *= Math.max(0, 1 - dt * 6);                  // lăsată liber, sursa revine în poziția de echilibru
      ist.push({ t, y: ys });
      while (ist.length > 2 && ist[1].t < t - Lm / v - 1) ist.shift();
    }
    const x = P.x; fond3(x, 260);
    linie(x, X0, Y0, X0 + Lm * sc, Y0, "rgba(220,232,255,.35)", 1, true);
    const D = []; for (let xm = 0; xm <= Lm + 1e-9; xm += 0.02) D.push([X0 + xm * sc, Y0 - y(xm)]);
    funie(x, D, 8, "#c9b48c", "#fff2d2");
    for (let i = 4; i < D.length - 3; i += 3) { const [a, b] = D[i], [c, d] = D[i + 2], u = Math.atan2(d - b, c - a) + 1; linie(x, a - 4 * Math.cos(u), b - 4 * Math.sin(u), a + 4 * Math.cos(u), b + 4 * Math.sin(u), "rgba(110,82,40,.55)", 1.1); }
    const xr = X0 + roșie * pas * sc, yr = Y0 - y(roșie * pas); linie(x, xr, Y0 - A - 6, xr, Y0 + A + 6, C.acc, 1, true);
    cutieF(x, xr - 6, yr - 7, 12, 14, 3, grad3(x, xr - 6, 0, xr + 6, 0, [["#8c1713", 0], ["#ff8f86", .35], ["#d3312a", 1]]), "rgba(5,14,40,.7)");
    /* capătul prins de inel și mânerul de lemn al sursei */
    const xe = X0 + Lm * sc; cutieF(x, xe + 2, Y0 - 58, 8, 116, 3, metal(x, xe + 2, 0, xe + 10, 0)); x.strokeStyle = "#dfe5ee"; x.lineWidth = 3; x.beginPath(); x.ellipse(xe + 4, Y0, 5, 9, 0, 0, PI2); x.stroke();
    cutieF(x, X0 - 18, Y0 - ys - 21, 16, 42, 5, grad3(x, X0 - 18, 0, X0 - 2, 0, [["#5d3512", 0], ["#d79a5b", .4], ["#7c4a1d", 1]]), "rgba(5,14,40,.7)"); textF(x, "sursa", X0 - 16, Y0 + A + 30, "#dbe6fa", "left", "600 13px Inter, sans-serif");
    const atins = Math.min(Lm, v * t), lam = v / f;
    if (mod === "auto") {
      const creste = [];
      for (let k = 0; k < 40; k++) { const xm = v * (t - tA - (0.25 + k) / f); if (xm < 0) break; if (xm <= atins) creste.push(xm); }
      if (creste.length >= 2 && lam < Lm) {
        const a = X0 + creste[1] * sc, b = X0 + creste[0] * sc, yb = Y0 - A - 22;
        if (a > X0) {
          linie(x, a, yb, b, yb, C.sky, 2); linie(x, a, yb - 6, a, yb + 6, C.sky, 2); linie(x, b, yb - 6, b, yb + 6, C.sky, 2);
          textF(x, "λ", (a + b) / 2, yb - 8, C.sky, "center", "700 16px Inter, sans-serif");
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
  manevre(P, ctl, [{ apasa: "s", at: () => [230, 214], et: "pornește" }, { apasa: "l", at: () => [390, 214], et: "încetinit" }]);
  return bucla(P.c, (dt) => {
    if (t >= 0) t += dt / inc;
    const x = P.x, now = performance.now(); fond3(x, 230);
    const x0 = 90, x1 = 560;
    medii.forEach(([n, v], i) => {
      const y = 45 + i * 62, h = 19;
      textF(x, n, 14, y + 2); textF(x, fmt(v, 0) + " m/s", 14, y + 20, "#cfdcf5", "left", "600 12px Inter, sans-serif");
      x.save(); x.beginPath(); if (x.roundRect) x.roundRect(x0, y - h, x1 - x0, 2 * h, i === 2 ? 4 : 19); else x.rect(x0, y - h, x1 - x0, 2 * h); x.clip();
      if (i === 0) acopera(x, "camp8", x0, y - h, x1 - x0, 2 * h, .1);
      else if (i === 1) { x.fillStyle = grad3(x, 0, y - h, 0, y + h, [["#6fd0ea", 0], ["#1e7fb4", .5], ["#0c4a78", 1]]); x.fillRect(x0, y - h, x1 - x0, 2 * h); for (let b = 0; b < 16; b++) { const bx = x0 + 14 + b * 30 + 5 * Math.sin(now / 700 + b), by = y + h - ((now / (30 + b % 5 * 6) + b * 23) % (2 * h)); x.strokeStyle = "rgba(235,250,255,.6)"; x.lineWidth = 1; x.beginPath(); x.arc(bx, by, 1.6 + b % 3, 0, PI2); x.stroke(); } }
      else { x.fillStyle = metal(x, 0, y - h, 0, y + h); x.fillRect(x0, y - h, x1 - x0, 2 * h); for (let b = 0; b < 40; b++) linie(x, x0 + b * 37 % 470, y - h + b * 7 % 38, x0 + b * 37 % 470 + 60, y - h + b * 7 % 38, "rgba(255,255,255,.12)", 1); }
      if (t >= 0) {
        const s = Math.min(d, v * t), px = x0 + (x1 - x0) * s / d;
        x.fillStyle = "rgba(255,196,80,.20)"; x.fillRect(x0, y - h, px - x0, 2 * h);
        /* comprimările: fâșii dese, care înaintează odată cu sunetul */
        for (let k = 0; k < 7; k++) { const X = px - 5 - k * 13; if (X > x0) { x.strokeStyle = `rgba(255,${230 - k * 14},120,${.95 - k * .12})`; x.lineWidth = 4 - k * .4; x.beginPath(); x.moveTo(X - 3, y - h); x.quadraticCurveTo(X + 5, y, X - 3, y + h); x.stroke(); } }
      }
      x.restore();
      if (i < 2) { x.fillStyle = "rgba(255,255,255,.28)"; x.fillRect(x0 + 16, y - h + 4, x1 - x0 - 32, 3); }
      x.strokeStyle = i < 2 ? "rgba(225,238,255,.85)" : "#20262f"; x.lineWidth = 2; x.beginPath(); if (x.roundRect) x.roundRect(x0, y - h, x1 - x0, 2 * h, i === 2 ? 4 : 19); else x.rect(x0, y - h, x1 - x0, 2 * h); x.stroke();
      if (t >= 0 && v * t >= d) textF(x, fmt(d / v, 2) + " s", x1 + 10, y + 5, "#ffd166", "left", "800 15px Inter, sans-serif");
    });
    textF(x, "0", x0 + 6, 216, "#cfdcf5", "center", "600 13px Inter, sans-serif"); textF(x, "1 km", x1, 216, "#cfdcf5", "center", "600 13px Inter, sans-serif");
    if (t >= 0) textF(x, "t = " + fmt(Math.min(t, 3.2), 2) + " s", 626, 18, "#fff", "right", "800 14px Inter, sans-serif");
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
      ctl.querySelector('[data-k="a"]').value = Math.max(1, Math.min(10, Math.round(Math.abs(py - 86) / 6.6)));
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
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => [20 + 600 * e / 5, 86 - 6.6 * a] }, { apasa: "p", at: () => [616, 182], et: "ascultă", ep: "s" }]);
  const stop = bucla(P.c, (dt) => {
    t += dt;
    const x = P.x, f = frec(); fond3(x, 200);
    /* ecranul osciloscopului */
    cutieF(x, 6, 6, 628, 160, 14, metal(x, 0, 6, 0, 166, "fonta"), "rgba(5,14,40,.8)"); cutieF(x, 14, 13, 612, 146, 10, "#04140d", "#0b0f16");
    const g = x.createRadialGradient(320, 86, 20, 320, 86, 330); g.addColorStop(0, "rgba(40,150,95,.35)"); g.addColorStop(1, "rgba(4,20,13,0)"); x.fillStyle = g; x.fillRect(14, 13, 612, 146);
    for (let k = 1; k < 20; k++) linie(x, 14 + k * 30.6, 14, 14 + k * 30.6, 158, "rgba(110,230,160,.13)", 1); for (let k = 1; k < 6; k++) linie(x, 15, 13 + k * 24.4, 625, 13 + k * 24.4, "rgba(110,230,160,.13)", 1); linie(x, 15, 86, 625, 86, "rgba(110,230,160,.35)", 1);
    const cicluri = 1 + 19 * (e / 5), A = 6.6 * a, col = f < 16 || f > 20000 ? "160,175,200" : "90,255,150";
    [[9, .13], [5, .3], [2.2, 1]].forEach(([w, o]) => { x.strokeStyle = `rgba(${col},${o})`; x.lineWidth = w; x.beginPath(); for (let X = 0; X <= 600; X += 1) { const y = 86 - A * Math.sin(PI2 * (cicluri * X / 600 - t * 0.5)); X ? x.lineTo(20 + X, y) : x.moveTo(20, y); } x.stroke(); });
    textF(x, "desen schematic: mai multe oscilații = frecvență mai mare", 20, 188, "#cfdcf5", "left", "600 12px Inter, sans-serif");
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
  manevre(P, ctl, [{ semn: 1, at: () => [px(d) + 11, 110] }, { apasa: "s", at: () => [24, 24], et: "strigă" }]);
  return bucla(P.c, (dt) => {
    t += dt;
    const x = P.x, W = px(d); acopera(x, "camp8", 0, 0, 640, 220, .62);
    /* stânca se mută odată cu peretele; drumețul din fotografie strigă spre ea */
    const st = foto("stanca8"), dr = foto("drumet8"); if (st) { x.save(); x.shadowColor = "rgba(20,30,10,.5)"; x.shadowBlur = 8 * DPR; for (let X = W - 8, q = 0; X < 640; X += 128, q++) x.drawImage(st, X, [34, 48, 26][q % 3], 176, [164, 152, 174][q % 3]); x.restore(); } else { x.fillStyle = "#8d8577"; x.fillRect(W, 40, 150, 150); }
    x.fillStyle = "rgba(20,34,12,.35)"; x.beginPath(); x.ellipse(XO - 4, 187, 26, 5, 0, 0, PI2); x.fill(); if (dr) x.drawImage(dr, XO - 34, 72, 50, 115); else disc(x, XO, 96, 11, C.acc);
    linieF(x, XO, 204, W, 204, "#fff", 2); linieF(x, XO, 197, XO, 211, "#fff", 2); linieF(x, W, 197, W, 211, "#fff", 2);
    textF(x, "d = " + d + " m", (XO + W) / 2, 196, "#fff", "center", "800 14px Inter, sans-serif"); textF(x, "perete", W + 60, 28, "#fff", "center", "700 13px Inter, sans-serif");
    if (t0 !== null) {
      const s = v * (t - t0), dus = s <= d, m = dus ? s : 2 * d - s;
      if (s >= 2 * d) { if (gata === null) { gata = 2 * d / v; arata(); } }
      else {
        const X = XO + 20 + (W - XO - 20) * m / d, col = dus ? "#ffd166" : "#7ee7ff";
        for (let k = 0; k < 4; k++) { const r = 12 + k * 9, a0 = dus ? -0.7 : Math.PI - 0.7; [["rgba(5,14,40,.45)", 6], [col, 3.6 - k * 0.6]].forEach(([c, w]) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(X - (dus ? r : -r), 92, r, a0, a0 + 1.4); x.stroke(); }); }
        textF(x, dus ? "sunetul" : "ecoul", X, 56, col, "center", "800 14px Inter, sans-serif");
      }
    }
    if (gata !== null) textF(x, "Ecou! " + fmt(gata, 2) + " s", XO + 30, 60, "#7ee7ff", "left", "800 16px Inter, sans-serif");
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
  manevre(P, ctl, [{ apasa: "s", at: () => [616, 250], et: "pornește / oprește", ep: "s" }, { apasa: "r", at: () => [616, 278], et: "reia", ep: "s" }, ...(sel ? [{ next: "L", at: () => [616, 222], et: "altă lungime", ep: "s" }] : [])]);
  return bucla(P.c, () => {
    if (sel) sel.disabled = st.rows.length > 0;
    const now = performance.now(), Tp = T();
    const tt = faza === "gata" ? 0 : (now - t0) / 1000, th = A * Math.cos(PI2 * tt / Tp);
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const px = 332, py = 44, lpx = Math.min(256, st.L * sc);
    stativF(x, 640, 320, px, py, 0.4763);
    linie(x, px, py, px, py + lpx + 18, "rgba(13,26,51,.75)", 1.6, true);
    pendulF(x, px, py, lpx, th, 13);
    textF(x, "l", px + 78, py + 34, "#fff", "left", "italic 700 19px 'Times New Roman', serif");
    textF(x, id === "lab1" ? " = " + fmt(st.L, 1) + " m" : " = ? (lungimea băncii)", px + 86, py + 34, "#fff", "left", "700 16px Inter, system-ui, sans-serif");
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
  manevre(P, ctl, [{ apasa: "d", at: () => [130, 14], et: "două gaze" }, { k: "t", sina: [330, 14, 530, 14], et: "temperatura", el: [316, 19, "right"] }, { apasa: "r", at: () => [616, 14], et: "reia", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const k = Math.sqrt((tC + 273.15) / 273.15), x = P.x; fond3(x, 300);
    cutieF(x, 14, 25, 604, 262, 8, grad3(x, 14, 25, 618, 287, [["rgba(200,225,255,.16)", 0], ["rgba(200,225,255,.04)", .4], ["rgba(200,225,255,.12)", 1]]));
    const q = Math.max(0, Math.min(1, (tC + 150) / 450)); x.fillStyle = grad3(x, 0, 287, 0, 120, [[`rgba(${60 + 195 * q | 0},${130 - 30 * q | 0},${255 - 220 * q | 0},.28)`, 0], ["rgba(0,0,0,0)", 1]]); x.fillRect(16, 60, 600, 226);
    mol.forEach((p) => {
      p.u += (Math.random() - 0.5) * 1.6 * dt * 4;
      const v = 80 * k * p.f, vx = v * Math.cos(p.u), vy = v * Math.sin(p.u); p.x += vx * dt; p.y += vy * dt;
      if (p.x < 26) { p.x = 26; p.u = Math.PI - p.u; } if (p.x > 606) { p.x = 606; p.u = Math.PI - p.u; }
      if (p.y < 37) { p.y = 37; p.u = -p.u; } if (p.y > 275) { p.y = 275; p.u = -p.u; }
      for (let q = 4; q; q--) disc(x, p.x - vx * .035 * q, p.y - vy * .035 * q, 6.5 - q, p.a ? "rgba(255,130,120,.2)" : "rgba(130,190,255,.2)");
      const g = x.createRadialGradient(p.x - 3, p.y - 3, .5, p.x, p.y, 8); g.addColorStop(0, "#fff"); g.addColorStop(.3, p.a ? "#ff8a78" : "#7fc0ff"); g.addColorStop(1, p.a ? "#9a1c12" : "#0f4fae"); disc(x, p.x, p.y, 8, g);
    });
    x.strokeStyle = "rgba(230,241,255,.9)"; x.lineWidth = 3; x.beginPath(); if (x.roundRect) x.roundRect(14, 25, 604, 262, 8); else x.rect(14, 25, 604, 262); x.stroke(); linie(x, 22, 34, 22, 278, "rgba(255,255,255,.4)", 3);
    textF(x, "t = " + fmt(tC, 0) + " °C", 20, 18, "#fff");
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
  manevre(P, ctl, [{ next: "s", at: () => [24, 22], et: "altă substanță" }, { apasa: "p", at: () => [24, 48], et: "pornește" }, { apasa: "r", at: () => [24, 74], et: "șterge" }, { k: "m", sina: [40, 263, 160, 263], et: "masa", el: [174, 268, "left"] }]);
  return bucla(P.c, (dt) => {
    if (merge) { tau = Math.min(TMAX, tau + dt * 20); cur.push([tau, temp()]); if (temp() >= 100 || tau >= TMAX) { merge = false; bP.textContent = "Pornește"; } }
    const x = P.x, now = performance.now(), met = { 2: "cubAl8", 3: "cubOt8", 4: "cubFe8", 5: "cubCu8", 6: "cubPb8" }[s]; fond3(x, 300); const t = temp();
    plitaF(x, 100, 222, 150, merge);
    if (met) { const RO = [0, 0, 2.7, 7.8, 7.8, 8.9, 11.3][s], L = 92 * Math.cbrt(m / 2 * 2.7 / RO) + 14, i = foto(met); if (i) { x.save(); x.drawImage(i, 100 - L / 2, 223 - L, L, L); x.restore(); const r = Math.max(0, (t - 60) / 40); if (r) { x.save(); x.globalCompositeOperation = "lighter"; x.fillStyle = `rgba(255,70,10,${.16 * r})`; x.fillRect(100 - L / 2 + 6, 229 - L, L - 7, L - 7); x.restore(); } } }
    else { const h = 22 + 27 * m; lichidF(x, 100, 224, 104, h, s ? `rgba(240,190,40,${.62})` : apaT(t, .48)); if (t > 85) for (let i = 0; i < 12; i++) disc(x, 64 + i * 6.4, 216 - ((now / 14 + i * 31) % h), 1.5 + i % 3, "rgba(255,255,255,.65)"); sticlaF(x, 100, 224, 104, 116); if (t > 55) aburF(x, 100, 214 - h, 60, 6, now, .2 * (t - 50) / 50); }
    textF(x, "încălzitor 500 W", 100, 291, "#dbe6fa", "center", "600 12px Inter, sans-serif");
    termometru(x, C, 190, 70, 206, t, 0, 100, CALD);
    textF(x, fmt(t, 1) + " °C", 190, 52, "#fff", "center", "800 14px Inter, sans-serif");
    textF(x, SUB[s][0], 100, 100, "#fff", "center", "700 13px Inter, sans-serif");
    const { X, Y } = axe(x, C, { x0: 270, y0: 30, w: 340, h: 220, xmin: 0, xmax: TMAX, ymin: 20, ymax: 100, xp: 60, yp: 20, xl: "τ, s", yl: "t, °C" });
    const traseu = (pts, cl, g) => { x.strokeStyle = cl; x.lineWidth = g; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(X(a), Y(b)) : x.moveTo(X(a), Y(b))); x.stroke(); };
    curbe.forEach((c, i) => { traseu(c.pts, ["#8ea3c4", "#5fe39a", "#c39bff", "#ffd36b", "#ff8f80"][i % 5], 2.5); const [a, b] = c.pts[c.pts.length - 1]; textF(x, SUB[c.s][0].split(" ")[0] + ", " + fmt(c.m, 1) + " kg", Math.min(X(a) + 4, 560), Y(b) - 4, "#dbe6fa", "left", "600 11px Inter, sans-serif"); });
    if (cur.length > 1) traseu(cur, C.acc, 3.5);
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
  manevre(P, ctl, [...[["m1", 60], ["m2", 240]].map(([k, X]) => ({ k, dir: "v", at: () => [X, 210 - 45 * +ctl.querySelector(`[data-k="${k}"]`).value], pune: (a, Y) => (210 - Y) / 45, et: "masa", ep: "d" })), { k: "t1", sina: [168, 232, 168, 116], et: "t₁", el: [168, 98, "center"] }, { k: "t2", sina: [348, 232, 348, 116], et: "t₂", el: [348, 98, "center"] }, { apasa: "a", at: () => [150, 30], et: "amestecă" }]);
  return bucla(P.c, (dt) => {
    const T = tf();
    if (tau >= 0) tau = Math.min(8, tau + dt);
    const e = tau < 0 ? 1 : Math.exp(-tau * 0.7); a = T + (v.t1 - T) * e; b = T + (v.t2 - T) * e;
    const x = P.x, now = performance.now(); fond3(x, 290);
    const amest = tau >= 0;
    cutieF(x, 14, 243, 352, 9, 3, grad3(x, 0, 243, 0, 252, [["#c08a55", 0], ["#6d441c", 1]]), "rgba(5,14,40,.6)");
    const vas = (cx, mm, t, et) => {
      const h = 30 + mm * 45; lichidF(x, cx, 243, 122, h, apaT(t, .55)); sticlaF(x, cx, 243, 122, 142); termometru(x, C, cx + 30, 104, 220, t, 0, 100, CALD); if (t > 55) aburF(x, cx - 8, 232 - h, 60, 5, now, .16 * (t - 45) / 55);
      textF(x, fmt(t, 1) + " °C", cx - 14, 92, "#fff", "center", "800 14px Inter, sans-serif"); textF(x, et, cx, 272, "#dbe6fa", "center", "600 12px Inter, sans-serif");
    };
    vas(90, v.m1, a, amest ? "apa caldă cedează căldură" : "apa caldă");
    vas(270, v.m2, b, amest ? "apa rece primește căldură" : "apa rece");
    if (amest && tau < 7.5) { sageata(x, 152, 190, 214, 190, "rgba(5,14,40,.6)", 10); sageata(x, 152, 190, 212, 190, CALD, 6); textF(x, "Q", 195, 178, "#ffc08a", "center", "italic 700 20px 'Times New Roman', serif"); }
    const { X, Y } = axe(x, C, { x0: 410, y0: 30, w: 210, h: 200, xmin: 0, xmax: 8, ymin: 0, ymax: 100, xp: 2, yp: 20, xl: "timp", yl: "t, °C", xf: () => "" });
    linie(x, X(0), Y(T), X(8), Y(T), C.ok, 1.5, true); textF(x, "t = " + fmt(T, 1) + " °C", X(8), Y(T) - 6, C.ok, "right", "700 12px Inter, sans-serif");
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
  manevre(P, ctl, [{ apasa: "p", at: () => [24, 24], et: "pornește" }, { apasa: "r", at: () => [24, 50], et: "reia" }, { k: "v", sina: [24, 82, 130, 82], et: "viteza", el: [144, 87, "left"] }, { dir: "h", at: () => [240 + Q / 1.6e6 * 370, 30 + 210 * (120 - stare(Q)[0]) / 140], muta: (X) => { merge = false; bP.textContent = "Pornește"; Q = Math.max(0, Math.min(QT, (X - 240) / 370 * 1.6e6)); } }]);
  return bucla(P.c, (dt) => {
    if (merge) { Q = Math.min(QT, Q + dt * vit * 60000); if (Q >= QT) { merge = false; bP.textContent = "Pornește"; } }
    const [t, nume, topit] = stare(Q), x = P.x, now = performance.now(); fond3(x, 300);
    const vap = Q > L[2] ? (Q - L[2]) / Q4 : 0, nivel = 70 * (1 - vap), na = topit > 0 ? nivel * Math.min(1, topit + 0.15) : 0;
    plitaF(x, 100, 234, 150, merge);
    if (topit < 1) { const s = 74 * Math.cbrt(1 - topit), i = foto("cubGh8"); if (i) x.drawImage(i, 100 - s / 2, 231 - s - Math.max(0, na - s * .9), s, s * 1.1); }
    lichidF(x, 100, 235, 124, na, apaT(Math.max(0, t), .45));
    if (Q > L[2] && Q < L[3]) for (let i = 0; i < 16; i++) { const yy = 226 - ((now / 9 + i * 37) % Math.max(6, nivel)); disc(x, 58 + i * 5.6, yy, 1.8 + i % 3, "rgba(255,255,255,.7)"); }
    sticlaF(x, 100, 235, 124, 128);
    if (topit >= 1 && t > 50) aburF(x, 100, 220 - nivel, 70, vap > 0 ? 9 : 5, now, vap > 0 && vap < 1 ? .34 : .1);
    textF(x, fmt(t, 1) + " °C", 100, 284, "#fff", "center", "800 16px Inter, sans-serif");
    const { X, Y } = axe(x, C, { x0: 240, y0: 30, w: 370, h: 210, xmin: 0, xmax: 1.6, ymin: -20, ymax: 120, xp: 0.2, yp: 20, xl: "Q, MJ", yl: "t, °C", xf: (u) => fmt(u, 1) });
    const pts = [[0, -20], [L[0], 0], [L[1], 0], [L[2], 100], [L[3], 100]];
    x.strokeStyle = "rgba(200,216,245,.55)"; x.lineWidth = 2; x.setLineDash([4, 4]); x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(X(a / 1e6), Y(b)) : x.moveTo(X(a / 1e6), Y(b))); x.stroke(); x.setLineDash([]);
    x.strokeStyle = C.acc; x.lineWidth = 3.5; x.beginPath(); x.moveTo(X(0), Y(-20));
    pts.slice(1).forEach(([a, b], i) => { const [pa, pb] = pts[i]; if (Q >= a) x.lineTo(X(a / 1e6), Y(b)); else if (Q > pa) x.lineTo(X(Q / 1e6), Y(pb + (b - pb) * (Q - pa) / (a - pa))); });
    x.stroke();
    [["AB", 0, 16, 4], ["BC", 1, 0, -8], ["CD", 2, -16, 0], ["DE", 3, 0, -8]].forEach(([n, k, dx, dy]) => { const a = pts[k], b = pts[k + 1]; textF(x, n, X((a[0] + b[0]) / 2e6) + dx, Y((a[1] + b[1]) / 2) + dy, "#dbe6fa", "center", "700 11px Inter, sans-serif"); });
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
  manevre(P, ctl, [{ next: "f", at: () => [24, 24], et: "alt combustibil" }, { zona: (X, Y) => X > 200 && Y > 38 && Y < 278, apasa: (X, Y) => { const q = ctl.querySelector('[data-k="f"]'); q.selectedIndex = Math.max(0, Math.min(7, Math.floor((Y - 40) / 30))); q.dispatchEvent(new Event("change")); } }, { k: "e", sina: [24, 56, 150, 56], et: "randamentul", el: [87, 84, "center"] }, { k: "m", sina: [30, 284, 150, 284], et: "masa", el: [164, 289, "left"] }]);
  return bucla(P.c, () => {
    const x = P.x, now = performance.now(); fond3(x, 300);
    const hF = 60 + 45 * Math.sqrt(m / 5) * FU[f][1] / 4.6 * 1.3, cy = 218;
    const lz = x.createRadialGradient(90, 200, 6, 90, 200, 92); lz.addColorStop(0, f === 6 ? "rgba(70,130,255,.35)" : "rgba(255,150,50,.38)"); lz.addColorStop(1, f === 6 ? "rgba(70,130,255,0)" : "rgba(255,120,30,0)"); x.fillStyle = lz; x.fillRect(0, 106, 185, 170);
    const lemn = (X, Y, w, r, u) => { x.save(); x.translate(X, Y); x.rotate(u); cutieF(x, -w / 2, -r, w, 2 * r, r * .7, grad3(x, 0, -r, 0, r, [["#a8713c", 0], ["#6b3f1a", .55], ["#2b170a", 1]]), "rgba(5,10,20,.6)"); for (let k = 0; k < 5; k++) linie(x, -w / 2 + 6 + k * w / 6, -r + 3 + k % 3 * 3, -w / 2 + 14 + k * w / 6 + 6, -r + 3 + k % 3 * 3, "rgba(35,18,8,.6)", 1); const g = x.createRadialGradient(w / 2 - 2, 0, 1, w / 2 - 2, 0, r); g.addColorStop(0, "#e8c08a"); g.addColorStop(1, "#a06a34"); x.fillStyle = g; x.beginPath(); x.ellipse(w / 2 - 2, 0, r * .55, r - 1, 0, 0, PI2); x.fill(); x.restore(); };
    /* combustibilul: lemne, bucăți de turbă sau cărbune, tavă cu lichid, arzător de gaz */
    if (f === 0) { focF(x, 90, cy, 78, hF, now); lemn(72, 226, 74, 8, .22); lemn(108, 226, 74, 8, -.22); lemn(90, 238, 92, 8, 0); }
    else if (f === 1 || f === 3 || f === 4) { focF(x, 90, cy, 78, hF * .9, now); for (let i = 0; i < 15; i++) { const X = 46 + (i * 37) % 90, Y = 240 - (i % 3) * 8, r = 7 + i % 4; x.fillStyle = grad3(x, X - r, Y - r, X + r, Y + r, f === 1 ? [["#7a5a3a", 0], ["#2e1e10", 1]] : [["#8a909c", 0], ["#2a2e37", .5], ["#0c0e13", 1]]); x.beginPath(); for (let q = 0; q < 7; q++) { const u = q * PI2 / 7 + i, w = r * (1 + .14 * Math.sin(i * 3 + q * 2)); q ? x.lineTo(X + w * Math.cos(u), Y + w * Math.sin(u)) : x.moveTo(X + w * Math.cos(u), Y + w * Math.sin(u)); } x.fill(); if (i % 2) disc(x, X, Y - 2, 2.5, `rgba(255,${90 + 60 * Math.sin(now / 200 + i) | 0},30,.75)`); } }
    else if (f === 6) { [-32, -16, 0, 16, 32].forEach((q, i) => focF(x, 90 + q, 224, 15, hF * .55, now + i * 170, 1)); cutieF(x, 44, 224, 92, 9, 4, metal(x, 0, 224, 0, 233, "fonta")); cutieF(x, 82, 232, 16, 16, 2, metal(x, 82, 0, 98, 0, "alama")); }
    else { focF(x, 90, cy + 8, 82, hF, now); cutieF(x, 38, 226, 104, 18, [3, 3, 10, 10], metal(x, 0, 226, 0, 244)); cutieF(x, 43, 227, 94, 5, 2, f === 2 ? "rgba(200,225,255,.8)" : f === 5 ? "rgba(214,150,40,.9)" : "rgba(240,205,120,.9)"); }
    textF(x, FU[f][0] + ", " + fmt(m, 1) + " kg", 90, 266, "#fff", "center", "700 13px Inter, sans-serif");
    const Qs = FU.map(([, q]) => q * 1e7 * m), Qm = 4.6e7 * 5;
    textF(x, "Q, MJ (aceeași masă, " + fmt(m, 1) + " kg)", 200, 24, "#fff", "left", "700 12px Inter, sans-serif");
    FU.forEach(([n], i) => {
      const y = 40 + i * 30, w = 262 * Qs[i] / Qm, sel = i === f;
      textF(x, n, 330, y + 14, sel ? "#fff" : "#c3d1ea", "right", (sel ? "800" : "600") + " 12px Inter, sans-serif");
      cutieF(x, 338, y, 262, 20, 4, "rgba(255,255,255,.06)"); cutieF(x, 338, y, Math.max(3, w), 20, 4, sel ? grad3(x, 0, y, 0, y + 20, [["#ffd08a", 0], ["#ff7a2e", .5], ["#b8420c", 1]]) : grad3(x, 0, y, 0, y + 20, [["#a9b8d2", 0], ["#6d7f9f", .5], ["#3f4e6b", 1]]));
      if (sel) cutieF(x, 338, y + 22, Math.max(2, w * e / 100), 4, 2, C.ok);
      textF(x, fmt(Qs[i] / 1e6, 0), 344 + w, y + 14, sel ? "#fff" : "#c3d1ea", "left", "700 11px Inter, sans-serif");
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
  manevre(P, ctl, [{ dir: "o", at: () => [200 + 34 * Math.sin(fi), 262 - 34 * Math.cos(fi)], zona: (X, Y) => Math.hypot(X - 200, Y - 262) < 56, start: (X, Y) => { merge = false; tinta = null; bP.textContent = "Pornește"; return fi - Math.atan2(X - 200, 262 - Y); }, muta: (X, Y, a) => { let u = Math.atan2(a.X - 200, 262 - a.Y) + a.o - fi; u -= PI2 * Math.round(u / PI2); fi = (fi + u + 2 * PI2) % (2 * PI2); } }, { apasa: "p", at: () => [24, 24], et: "pornește" }, { apasa: "s", at: () => [24, 50], et: "timpul următor" }, { k: "v", sina: [24, 296, 120, 296], et: "viteza", el: [72, 276, "center"] }, { zona: (X, Y) => X > 340 && X < 620 && Y > 50 && Y < 270, apasa: (X, Y) => { merge = false; tinta = null; bP.textContent = "Pornește"; fi = Math.min(3, Math.floor((Y - 50) / 58)) * Math.PI + 0.3; } }]);
  return bucla(P.c, (dt) => {
    if (merge) fi += dt * vit * PI2; else if (tinta !== null) { fi = Math.min(tinta, fi + dt * 2 * PI2); if (fi >= tinta) tinta = null; }
    if (fi >= 2 * PI2) { fi -= 2 * PI2; if (tinta !== null) tinta -= 2 * PI2; }
    const k = Math.min(3, Math.floor(fi / Math.PI)), fz = (fi % Math.PI) / Math.PI, x = P.x, now = performance.now(); fond3(x, 320);
    const cx = 200, cy = 262, r = 34, Lb = 110, ang = fi;
    const px = cx + r * Math.sin(ang), py = cy - r * Math.cos(ang), yP = py - Math.sqrt(Lb * Lb - (px - cx) * (px - cx));
    const top = 84, xs = 150, xd = 250;
    /* carterul, cilindrul cu canale de răcire și chiulasa */
    x.fillStyle = metal(x, 130, 0, 270, 0, "fonta"); x.beginPath(); x.moveTo(136, 190); x.lineTo(136, 232); x.quadraticCurveTo(138, 314, 200, 314); x.quadraticCurveTo(262, 314, 264, 232); x.lineTo(264, 190); x.closePath(); x.fill(); x.strokeStyle = "rgba(5,14,40,.8)"; x.lineWidth = 2; x.stroke();
    x.fillStyle = "#0b111d"; x.beginPath(); x.moveTo(xs, 186); x.lineTo(148, 232); x.quadraticCurveTo(150, 304, 200, 304); x.quadraticCurveTo(250, 304, 252, 232); x.lineTo(xd, 186); x.closePath(); x.fill();
    const gaz = [["rgba(120,215,245,.45)", "rgba(120,215,245,.3)"], ["rgba(120,215,245,.75)", "rgba(150,190,230,.55)"], fz < 0.15 ? ["rgba(255,250,210,1)", "rgba(255,190,60,.95)"] : [`rgba(255,${190 - 60 * fz | 0},70,${0.95 - 0.5 * fz})`, `rgba(255,${120 - 40 * fz | 0},30,${0.8 - 0.5 * fz})`], ["rgba(150,155,168,.6)", "rgba(95,100,112,.6)"]][k];
    x.fillStyle = "#0b111d"; x.fillRect(xs, top - 2, xd - xs, 120); x.fillStyle = grad3(x, 0, top, 0, yP - 12, [[gaz[0], 0], [gaz[1], 1]]); x.fillRect(xs, top, xd - xs, yP - 14 - top);
    [[xs - 18, 1], [xd, 0]].forEach(([X, st]) => { cutieF(x, X, top - 6, 18, 124, 2, metal(x, X, 0, X + 18, 0, "fonta"), "rgba(5,14,40,.7)"); cutieF(x, X + 5, top + 8, 7, 78, 3, "#1f7fb8"); });
    cutieF(x, xs - 18, top - 26, 136, 22, 4, metal(x, 0, top - 26, 0, top - 4, "fonta"), "rgba(5,14,40,.7)");
    const sA = k === 0 ? 10 * Math.sin(fz * Math.PI) + 2 : 0, sB = k === 3 ? 10 * Math.sin(fz * Math.PI) + 2 : 0;
    const supapa = (x0, s, on, et) => {
      cutieF(x, x0 - 11, top - 25, 22, 21, 2, on ? (et === "A" ? "rgba(120,215,245,.7)" : "rgba(150,155,168,.8)") : "#141b29");
      for (let q = 0; q < 6; q++) { const Y = top - 47 + q * (20 - s * .9) / 5 + s; linie(x, x0 - 7, Y, x0 + 7, Y + 2, q % 2 ? "#8c96a8" : "#dfe5ee", 2); }
      cutieF(x, x0 - 2, top - 52 + s, 4, 44, 1, metal(x, x0 - 2, 0, x0 + 2, 0)); cutieF(x, x0 - 9, top - 54 + s, 18, 4, 2, metal(x, 0, top - 54 + s, 0, top - 50 + s));
      x.fillStyle = metal(x, x0 - 15, 0, x0 + 15, 0); x.beginPath(); x.moveTo(x0 - 15, top - 3 + s); x.lineTo(x0 + 15, top - 3 + s); x.lineTo(x0 + 3, top - 12 + s); x.lineTo(x0 - 3, top - 12 + s); x.closePath(); x.fill(); textF(x, et, x0, top - 60, on ? "#8df0b8" : "#fff", "center", "800 14px Inter, sans-serif");
    };
    supapa(170, sA, sA > 0, "A"); supapa(230, sB, sB > 0, "B");
    if (sA > 0) for (let i = 0; i < 9; i++) { const u = (now / 420 + i / 9) % 1; disc(x, 170 + (i % 3 - 1) * (6 + 22 * u), top - 22 + 52 * u, 2, `rgba(150,230,255,${.95 - .6 * u})`); }
    if (sB > 0) for (let i = 0; i < 9; i++) { const u = (now / 420 + i / 9) % 1; disc(x, 230 + (i % 3 - 1) * (22 - 16 * u), top + 30 - 54 * u, 2.6, `rgba(200,204,214,${.35 + .5 * u})`); }
    /* bujia */
    cutieF(x, 196, top - 56, 8, 24, 2, grad3(x, 196, 0, 204, 0, [["#c9ced8", 0], ["#fff", .4], ["#9aa3b3", 1]])); cutieF(x, 194, top - 34, 12, 10, 1, metal(x, 194, 0, 206, 0)); cutieF(x, 197, top - 25, 6, 24, 1, metal(x, 197, 0, 203, 0)); linie(x, 200, top - 2, 200, top + 2, "#dfe5ee", 2);
    if (k === 2 && fz < 0.14) { const g = x.createRadialGradient(200, top + 4, 1, 200, top + 4, 46); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.3, "rgba(170,205,255,.8)"); g.addColorStop(1, "rgba(120,170,255,0)"); x.fillStyle = g; x.fillRect(xs, top, 100, 46); }
    /* arborele cotit cu contragreutate, biela, pistonul */
    x.save(); x.translate(cx, cy); x.rotate(ang); x.fillStyle = metal(x, -34, 0, 34, 0, "fonta"); x.beginPath(); x.arc(0, 0, 38, .35, Math.PI - .35); x.lineTo(-9, -40); x.arc(0, -34, 10, Math.PI, 0); x.closePath(); x.fill(); x.strokeStyle = "rgba(5,14,40,.8)"; x.lineWidth = 1.5; x.stroke(); x.restore(); disc(x, cx, cy, 9, metal(x, cx - 9, cy - 9, cx + 9, cy + 9));
    const ub = Math.atan2(py - yP, px - cx); x.save(); x.translate(cx, yP); x.rotate(ub); x.fillStyle = grad3(x, 0, -9, 0, 9, [["#eef2f8", 0], ["#8f99ab", .5], ["#444c5b", 1]]); x.beginPath(); x.moveTo(0, -6); x.lineTo(Lb, -9); x.arc(Lb, 0, 12, -Math.PI / 2, Math.PI / 2); x.lineTo(0, 6); x.closePath(); x.fill(); x.strokeStyle = "rgba(5,14,40,.7)"; x.lineWidth = 1.2; x.stroke(); cutieF(x, 16, -2.5, Lb - 34, 5, 2, "rgba(40,48,62,.55)"); x.restore(); disc(x, px, py, 6, "#ffd9a8"); disc(x, px, py, 3, "#5b3a12");
    cutieF(x, xs + 1, yP - 14, xd - xs - 2, 34, [3, 3, 6, 6], grad3(x, xs, 0, xd, 0, [["#5d6574", 0], ["#f4f7fb", .28], ["#b9c1ce", .55], ["#59616f", 1]]), "rgba(5,14,40,.7)"); [-9, -4, 1].forEach((q) => linie(x, xs + 1, yP + q, xd - 1, yP + q, "#1b212d", 2)); disc(x, cx, yP + 8, 7, "#2b323f"); disc(x, cx, yP + 8, 4.5, metal(x, cx - 5, yP, cx + 5, yP + 12));
    if (k === 2) { sageata(x, 200, yP - 50, 200, yP - 17, "rgba(5,14,40,.6)", 8); sageata(x, 200, yP - 50, 200, yP - 18, "#8df0b8", 5); }
    TIMPI.forEach(([n], i) => {
      const y = 50 + i * 58, on = i === k;
      cutieF(x, 340, y, 280, 46, 8, on ? "rgba(255,140,50,.28)" : "rgba(255,255,255,.07)", on ? C.acc : "rgba(200,216,245,.3)");
      textF(x, n, 354, y + 20, on ? "#fff" : "#c3d1ea", "left", (on ? "800" : "600") + " 13px Inter, sans-serif");
      textF(x, ["intră amestecul", "amestecul se comprimă", "gazele efectuează lucru", "ies gazele arse"][i], 354, y + 38, "#dbe6fa", "left", "600 11px Inter, sans-serif");
      if (on) { x.fillStyle = C.acc; x.fillRect(346, y + 42, 268 * fz, 3); }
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
  manevre(P, ctl, [{ k: "e", at: () => [20 + 6 * v.e, 68], pune: (X) => (X - 20) / 6 }, { k: "d", sina: [24, 222, 190, 222], et: "distanța", el: [107, 249, "center"] }, { k: "k", sina: [250, 222, 416, 222], et: "consumul la 100 km", el: [333, 249, "center"] }, { next: "c", at: () => [616, 145], et: "alt combustibil", ep: "s" }]);
  return bucla(P.c, () => {
    const [n, rho, q, co2] = CB[v.c], V = v.d * v.k / 100, m = rho * V, Q = q * m, L = Q * v.e / 100;
    const x = P.x, now = performance.now(); fond3(x, 260);
    textF(x, "Căldura degajată la arderea a " + fmt(m, 1) + " kg de " + n, 20, 26, "#fff", "left", "700 13px Inter, sans-serif");
    const W = 600, wL = W * v.e / 100;
    cutieF(x, 20 + wL, 46, W - wL, 44, [0, 8, 8, 0], grad3(x, 0, 46, 0, 90, [["#ffb0a2", 0], ["#f0644e", .5], ["#a52b1a", 1]])); cutieF(x, 20, 46, wL, 44, [8, 0, 0, 8], grad3(x, 0, 46, 0, 90, [["#b6f7cf", 0], ["#36c77c", .5], ["#147a45", 1]]));
    textF(x, "lucru util " + v.e + " %", 28, 73, "#fff", "left", "800 13px Inter, sans-serif");
    textF(x, "căldură pierdută " + (100 - v.e) + " %", 612, 73, "#fff", "right", "800 13px Inter, sans-serif");
    /* drumul, mașina și norișorii de CO₂: câte 5 kg fiecare */
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(20, 97, 600, 104, 8); else x.rect(20, 97, 600, 104); x.clip(); acopera(x, "sosea8", 20, 97, 600, 104, .92);
    const kg = co2 * m, nb = Math.min(60, Math.round(kg / 5)), au = foto("auto8");
    for (let i = 0; i < nb; i++) { const c = i % 15, X = 352 - c * 22 + 4 * Math.sin(now / 700 + i), Y = 172 - Math.floor(i / 15) * 17 - 3 * Math.sin(now / 900 + i * 2), g = x.createRadialGradient(X - 3, Y - 3, 1, X, Y, 14); g.addColorStop(0, "rgba(245,247,250,.95)"); g.addColorStop(.6, "rgba(150,156,168,.75)"); g.addColorStop(1, "rgba(120,126,138,0)"); x.fillStyle = g; x.beginPath(); x.arc(X, Y, 14, 0, PI2); x.fill(); }
    if (au) x.drawImage(au, 372, 128, 134, 62); x.restore();
    textF(x, mare(L, "J"), Math.max(62, 20 + wL / 2), 112, "#8df0b8", "center", "800 13px Inter, sans-serif");
    textF(x, mare(Q - L, "J"), 20 + wL + (W - wL) / 2, 112, "#ffc3b8", "center", "800 13px Inter, sans-serif");
    textF(x, "CO₂ eliminat: circa " + fmt(kg, 0) + " kg", 30, 194, "#fff", "left", "800 13px Inter, sans-serif");
    textF(x, "o bulă ≈ 5 kg de CO₂", 620, 249, "#cfdcf5", "right", "600 11px Inter, sans-serif");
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

/* ====================== Capitolul III. Electrocinetica ====================== */
const FIR = "#c9d6ee", CUR = "#ffd166", ELN = "#5ab4ff";
/* Desenul realist al circuitelor: fond, fire, baterie, bec, aparate cu ac, rezistor, întrerupător, reostat */
function cutieF(x, X, Y, w, h, r, fill, stroke) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); } }
const grad3 = (x, a, b, c, d, L) => { const g = x.createLinearGradient(a, b, c, d); L.forEach(([k, p]) => g.addColorStop(p, k)); return g; };
function fond3(x, H) { const i = foto("fond3"); if (i) x.drawImage(i, 0, 0, 640, H); else { x.fillStyle = "#0a1a3c"; x.fillRect(0, 0, 640, H); } }
function firF(x, x1, y1, x2, y2, col = "#d5dbe6") { x.save(); x.lineCap = "round"; linie(x, x1, y1, x2, y2, "rgba(5,14,40,.7)", 7.5); linie(x, x1, y1, x2, y2, col, 4); x.restore(); }
function lcd3(x, X, Y, w, h, s) { cutieF(x, X, Y, w, h, 5, "#b9cfae", "#1b1f27"); text(x, s, X + w - 7, Y + h / 2 + 6, "#0f2415", "right", "800 16px 'Courier New', monospace"); }
/* Bateria: capătul „+” (portocaliu) este sus */
function sursa(x, C, cx, cy, eticheta) {
  cutieF(x, cx - 7, cy - 46, 14, 10, 3, "#d9dee8"); cutieF(x, cx - 19, cy - 38, 38, 76, 5, grad3(x, cx - 19, 0, cx + 19, 0, [["#2a3346", 0], ["#8794ad", .35], ["#3a455d", .7], ["#151b29", 1]]), "rgba(5,14,40,.6)");
  cutieF(x, cx - 19, cy - 38, 38, 24, 5, grad3(x, cx - 19, 0, cx + 19, 0, [["#7a3a08", 0], ["#ffb35c", .35], ["#b4600f", 1]]));
  textF(x, "+", cx, cy - 20, "#fff", "center", "900 17px Inter, sans-serif"); textF(x, "−", cx, cy + 32, "#fff", "center", "900 17px Inter, sans-serif"); if (eticheta) textF(x, eticheta, cx, cy + 6, "#fff", "center", "800 12px Inter, system-ui, sans-serif");
}
/* Becul cu incandescență în dulie; a (0…1): strălucirea. Firul trece prin dulie, la înălțimea cy */
function becC(x, C, cx, cy, r, a) {
  a = Math.max(0, Math.min(1, a)); const by = cy - 17, l = Math.sqrt(a);
  if (a > 0.004) { const g = x.createRadialGradient(cx, by, 3, cx, by, 34 + 44 * l); g.addColorStop(0, `rgba(255,214,120,${.95 * l})`); g.addColorStop(.35, `rgba(255,190,80,${.42 * l})`); g.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = g; x.fillRect(cx - 80, by - 80, 160, 160); }
  cutieF(x, cx - 15, cy + 2, 30, 14, 4, grad3(x, cx - 15, 0, cx + 15, 0, [["#0e1118", 0], ["#59616f", .35], ["#1b202b", 1]]), "rgba(5,14,40,.7)");      // dulia
  for (let k = 0; k < 4; k++) cutieF(x, cx - 7.5, cy - 7 + k * 3, 15, 3.4, 1.5, grad3(x, cx - 8, 0, cx + 8, 0, [["#7d7a70", 0], ["#f4f0e2", .35], ["#8d8a80", 1]]));      // soclul filetat
  x.save(); x.beginPath(); x.moveTo(cx - 7, cy - 6); x.bezierCurveTo(cx - 8, by + 6, cx - 17, by + 6, cx - 17, by - 6); x.arc(cx, by - 6, 17, Math.PI, 0); x.bezierCurveTo(cx + 17, by + 6, cx + 8, by + 6, cx + 7, cy - 6); x.closePath();
  const g = x.createRadialGradient(cx - 5, by - 12, 2, cx, by - 5, 21); g.addColorStop(0, `rgba(255,${240 + 10 * l | 0},${210 + 20 * l | 0},${.3 + .62 * l})`); g.addColorStop(.7, `rgba(${200 + 55 * l | 0},${215 + 5 * l | 0},${235 - 110 * l | 0},${.14 + .5 * l})`); g.addColorStop(1, "rgba(225,236,255,.42)"); x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(235,243,255,.8)"; x.lineWidth = 1.4; x.stroke(); x.restore();
  linie(x, cx - 3, cy - 6, cx - 6, by - 4, "#a9b0bd", 1.3); linie(x, cx + 3, cy - 6, cx + 6, by - 4, "#a9b0bd", 1.3);
  x.strokeStyle = a > .004 ? `rgb(255,${205 + 50 * l | 0},${110 + 130 * l | 0})` : "#8b6f4a"; x.lineWidth = 1.6 + 1.6 * l; x.beginPath(); x.moveTo(cx - 6, by - 4); x.quadraticCurveTo(cx - 3, by - 13, cx, by - 6); x.quadraticCurveTo(cx + 3, by - 13, cx + 6, by - 4); x.stroke();
  x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(cx - 9, by - 11, 2.4, 5, .5, 0, PI2); x.fill();
}
/* Aparat de măsură cu ac: V sau A; d: ce parte din scală arată acul (dacă lipsește, se calculează din valoare) */
function aparat(x, C, cx, cy, lit, val, dx = 0, dy = -24, d = null) {
  const k = .112, w = 514 * k, h = 562 * k, X = cx - w / 2, Y = cy - 29, im = foto("aparat3"), n = parseFloat(String(val).replace(",", ".")) || 0;
  if (im) x.drawImage(im, X, Y, w, h); else cutieF(x, X, Y, w, w, 6, "#e8ebef", "#222");
  if (d === null) d = lit === "V" ? n / (n > 6 ? 15 : 6) : n / (n > 1 ? 3 : 1);
  const oy = cy + 15, un = (v) => Math.PI * (1.22 + .56 * v), u = un(Math.max(0, Math.min(1, d)));
  for (let v = 0; v <= 1.001; v += .1) { const a = un(v), m = Math.abs(v * 2 - Math.round(v * 2)) < .01; linie(x, cx + 30 * Math.cos(a), oy + 30 * Math.sin(a), cx + (m ? 24 : 27) * Math.cos(a), oy + (m ? 24 : 27) * Math.sin(a), "#1a1a1a", m ? 1.4 : .8); }
  text(x, lit, cx + 14, cy + 15, "#10203f", "center", "900 14px Inter, sans-serif"); linie(x, cx, oy, cx + 27 * Math.cos(u), oy + 27 * Math.sin(u), "#d2311f", 1.8); disc(x, cx, oy, 3, "#23262e");
  if (val) { x.font = "800 14px Inter, sans-serif"; const l = x.measureText(val).width, tx = cx + (dx ? Math.sign(dx) * (w / 2 + 6 + l / 2) : 0), ty = cy + (dx ? 5 : dy < 0 ? -36 : 52); textF(x, val, tx, ty, lit === "V" ? "#ffc98f" : "#8df0b8", "center", "800 14px Inter, sans-serif"); }
}
/* Rezistor din fotografie, pe un fir orizontal sau vertical */
function rezistorC(x, C, cx, cy, vert, et, col) {
  const im = foto("rezistor3"); x.save(); x.translate(cx, cy); if (vert) x.rotate(Math.PI / 2);
  if (col) { cutieF(x, -35, -17, 70, 34, 12, null, col); }
  if (im) x.drawImage(im, -31, -13, 62, 26); else cutieF(x, -31, -11, 62, 22, 6, "#d9c9a3"); x.restore();
  if (et) textF(x, et, vert ? cx + 20 : cx, vert ? cy + 6 : cy - 20, "#fff", vert ? "left" : "center", "italic 700 17px 'Times New Roman', serif");
}
/* Întrerupătorul cu lamă de cupru; bornele sunt la cx − 20 și cx + 20 */
function intrF(x, cx, cy, inchis) {
  cutieF(x, cx - 31, cy + 2, 62, 11, 3, grad3(x, 0, cy + 2, 0, cy + 13, [["#4b5261", 0], ["#1c212c", 1]]), "rgba(5,14,40,.7)"); const cu = (X) => cutieF(x, X - 4, cy - 7, 8, 12, 2, grad3(x, X - 4, 0, X + 4, 0, [["#8a4a22", 0], ["#ffc08c", .4], ["#a55a2a", 1]])); cu(cx - 20); cu(cx + 20);
  const u = inchis ? 0 : -.62; x.save(); x.translate(cx - 20, cy - 4); x.rotate(u); cutieF(x, -3, -3, 46, 6, 2, grad3(x, 0, -3, 0, 3, [["#ffd0a4", 0], ["#c9713c", .5], ["#7a3c18", 1]])); cutieF(x, 40, -4.5, 14, 9, 3, "#11151e", "#3b4250"); x.restore(); disc(x, cx - 20, cy - 4, 3, "#e9eef7");
}
/* Reostat cu cursor: bobina între x0 și x1, axa ei la yc; c (0…1): locul cursorului */
function reostatF(x, x0, x1, yc, c) {
  cutieF(x, x0 - 9, yc - 13, x1 - x0 + 18, 26, 5, grad3(x, 0, yc - 13, 0, yc + 13, [["#8f8a80", 0], ["#f6f2e8", .35], ["#7f7a70", 1]]));
  x.fillStyle = grad3(x, 0, yc - 12, 0, yc + 12, [["#3b3531", 0], ["#b9ada2", .35], ["#5b524b", .7], ["#2b2622", 1]]); x.fillRect(x0, yc - 12, x1 - x0, 24); for (let s = x0 + 2; s < x1; s += 3) linie(x, s, yc - 12, s, yc + 12, "rgba(20,15,12,.55)", 1);
  x.fillStyle = "rgba(255,170,80,.30)"; x.fillRect(x0, yc - 12, c * (x1 - x0), 24);
  cutieF(x, x0 - 12, yc - 26, x1 - x0 + 24, 5, 2, grad3(x, 0, yc - 26, 0, yc - 21, [["#f2f5fa", 0], ["#7a8292", 1]]));
  const cx = x0 + c * (x1 - x0), im = foto("cursor3"); if (im) x.drawImage(im, cx - 13, yc - 44, 26, 34); else cutieF(x, cx - 7, yc - 32, 14, 22, 3, "#2b303b", "#8a92a2");
}
/* ---------- Desen realist pentru temele 1.3, 1.4 și capitolele II și IV ---------- */
/* Fotografie întinsă pe un dreptunghi, decupată la mijloc (fy: cât de jos se ia) */
function acopera(x, k, X, Y, w, h, fy = .5) { const i = foto(k); if (!i) { x.fillStyle = "#0a1a3c"; x.fillRect(X, Y, w, h); return; } const s = Math.max(w / i.naturalWidth, h / i.naturalHeight), a = w / s, b = h / s; x.drawImage(i, (i.naturalWidth - a) / 2, (i.naturalHeight - b) * fy, a, b, X, Y, w, h); }
const metal = (x, a, b, c, d, t = "otel") => grad3(x, a, b, c, d, { otel: [["#4b5363", 0], ["#e9edf4", .3], ["#9aa3b3", .55], ["#3b4250", 1]], fonta: [["#3a4252", 0], ["#7f8b9f", .35], ["#566174", .65], ["#272d3a", 1]], cupru: [["#6d3214", 0], ["#ffc499", .35], ["#c46a35", .6], ["#5b2a10", 1]], alama: [["#6d4e12", 0], ["#ffe9a8", .35], ["#c7973a", .6], ["#5d4210", 1]] }[t]);
/* Termometrul de sticlă: tub, scară fină, lichid și rezervor */
function termometru(x, C, cx, top, bot, t, tmin, tmax, col) {
  cutieF(x, cx - 8, top - 6, 16, bot - top + 14, 8, grad3(x, cx - 8, 0, cx + 8, 0, [["rgba(255,255,255,.55)", 0], ["rgba(220,235,255,.16)", .3], ["rgba(220,235,255,.10)", .7], ["rgba(255,255,255,.4)", 1]]), "rgba(235,243,255,.8)");
  for (let k = 0; k <= 20; k++) { const Y = bot - k / 20 * (bot - top - 8); linie(x, cx + (k % 5 ? 3 : 0), Y, cx + 7, Y, "rgba(255,255,255,.75)", k % 5 ? .8 : 1.4); }
  const y = bot - (Math.max(tmin, Math.min(tmax, t)) - tmin) / (tmax - tmin) * (bot - top - 8); cutieF(x, cx - 3.5, y, 4.5, bot - y + 6, 2, "#e0362a");
  const g = x.createRadialGradient(cx - 3, bot + 4, 1, cx, bot + 7, 11); g.addColorStop(0, "#ff9d92"); g.addColorStop(.4, "#e0362a"); g.addColorStop(1, "#7a0f0a"); disc(x, cx, bot + 7, 10, g); x.strokeStyle = "rgba(235,243,255,.7)"; x.lineWidth = 1; x.beginPath(); x.arc(cx, bot + 7, 10, 0, PI2); x.stroke();
}
/* Paharul gradat din fotografie; interiorul: de la baza by în sus */
function sticlaF(x, cx, by, w, h) { const i = foto("pahar3"); if (i) x.drawImage(i, cx - w / 2, by - h, w, h); else { x.strokeStyle = "#dfe9ff"; x.lineWidth = 2; x.strokeRect(cx - w / 2, by - h, w, h); } }
function lichidF(x, cx, by, w, niv, col) { if (niv <= 1) return; const a = w * .41; cutieF(x, cx - a, by - niv - 5, 2 * a, niv, [2, 2, 12, 12], col); x.fillStyle = "rgba(255,255,255,.38)"; x.beginPath(); x.ellipse(cx, by - niv - 5, a, 3.4, 0, 0, PI2); x.fill(); }
const apaT = (t, o = .5) => { const k = Math.max(0, Math.min(1, t / 100)); return `rgba(${30 + 215 * k * k | 0},${150 - 45 * k | 0},${245 - 165 * k * k | 0},${Math.min(.85, o + .2)})`; };
/* Plita electrică: se înroșește când merge */
function plitaF(x, cx, y, w, on) {
  if (on) { const g = x.createRadialGradient(cx, y + 2, 4, cx, y + 2, w * .75); g.addColorStop(0, "rgba(255,120,40,.6)"); g.addColorStop(1, "rgba(255,90,20,0)"); x.fillStyle = g; x.fillRect(cx - w, y - w, 2 * w, 2 * w); }
  cutieF(x, cx - w / 2 + 6, y, w - 12, 6, 3, on ? grad3(x, 0, y, 0, y + 6, [["#ffd08a", 0], ["#ff5a1f", 1]]) : metal(x, 0, y, 0, y + 6, "fonta")); cutieF(x, cx - w / 2, y + 6, w, 20, 5, metal(x, 0, y + 6, 0, y + 26, "fonta"), "rgba(5,14,40,.7)"); disc(x, cx + w / 2 - 14, y + 16, 5, "#11151e"); disc(x, cx - w / 2 + 12, y + 16, 2.6, on ? "#ff4b2e" : "#5b2320");
}
function aburF(x, cx, y, w, n, now, a = .28) { for (let i = 0; i < n; i++) { const u = ((now / 2600 + i / n) % 1), px = cx + (i / (n - 1 || 1) - .5) * w + 9 * Math.sin(now / 500 + i * 2 + u * 5), r = 7 + 17 * u; const g = x.createRadialGradient(px, y - 70 * u, 1, px, y - 70 * u, r); g.addColorStop(0, `rgba(235,242,255,${a * (1 - u)})`); g.addColorStop(1, "rgba(235,242,255,0)"); x.fillStyle = g; x.beginPath(); x.arc(px, y - 70 * u, r, 0, PI2); x.fill(); } }
/* Flacără din particule luminoase */
function focF(x, cx, y, w, h, now, alb = 0) { x.save(); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 46; i++) { const s = (i * .618) % 1, u = (now / (620 + 380 * s) + i * .37) % 1, px = cx + (s - .5) * w * (1 - .75 * u) + 5 * Math.sin(now / 130 + i), py = y - h * u, r = (1 - u * .75) * w * .2 + 3; const g = x.createRadialGradient(px, py, 0, px, py, r), a = .30 * (1 - u); g.addColorStop(0, alb ? `rgba(50,120,255,${a})` : `rgba(255,${200 - 130 * u | 0},${90 - 80 * u | 0},${a + .08})`); g.addColorStop(1, alb ? "rgba(40,90,255,0)" : "rgba(255,60,0,0)"); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, PI2); x.fill(); } x.restore(); }
/* Pol de magnet vopsit, cu muchii teșite */
function polF(x, X, Y, w, h, nord, lit) { const c = nord ? ["#ff8f86", "#d3312a", "#8c1713"] : ["#8fb6ff", "#2a62cf", "#153a86"], v = h > w; cutieF(x, X, Y, w, h, 5, v ? grad3(x, X, 0, X + w, 0, [[c[0], 0], [c[1], .22], [c[1], .75], [c[2], 1]]) : grad3(x, 0, Y, 0, Y + h, [[c[0], 0], [c[1], .22], [c[1], .75], [c[2], 1]]), "rgba(5,14,40,.8)"); linie(x, X + 4, Y + 2.5, X + w - 4, Y + 2.5, "rgba(255,255,255,.45)", 1.5); textF(x, lit, X + w / 2, Y + h / 2 + 9, "#fff", "center", "900 26px Inter, sans-serif"); }
/* Busolă mică: carcasă de alamă cu cadran și ac */
function busF(x, cx, cy, a, r = 17) { const i = foto("busola8"); if (i) x.drawImage(i, cx - r, cy - r, 2 * r, 2 * r); else disc(x, cx, cy, r, "#e9edf4"); x.save(); x.translate(cx, cy); x.rotate(a); const l = r * .7, g = r * .2; [[1, "#e0362a", "#a81d14"], [-1, "#2f63c9", "#1b3f8c"]].forEach(([q, c1, c2]) => { x.fillStyle = c1; x.beginPath(); x.moveTo(q * l, 0); x.lineTo(0, -g); x.lineTo(0, 0); x.fill(); x.fillStyle = c2; x.beginPath(); x.moveTo(q * l, 0); x.lineTo(0, g); x.lineTo(0, 0); x.fill(); }); disc(x, 0, 0, r * .11, "#d9b25a"); x.restore(); }
/* Funie sau sârmă groasă, cu contur și lumină */
function funie(x, L, g, c1, c2) { const d = (w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); L.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }; x.save(); x.lineCap = x.lineJoin = "round"; d(g + 3, "rgba(5,14,40,.6)"); d(g, c1); x.translate(0, -g * .18); d(g * .42, c2); x.restore(); }
/* Agrafă de birou, din sârmă de oțel */
function agrafaF(x, X, Y, u = 0, s = 1) { x.save(); x.translate(X, Y); x.rotate(u); x.scale(s, s); x.lineCap = "round"; [["rgba(5,14,40,.6)", 2.8], ["#dfe5ee", 1.5]].forEach(([c, w]) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(-2.6, 5); x.lineTo(-2.6, -4); x.arc(0, -4, 2.6, Math.PI, 0); x.lineTo(2.6, 6); x.arc(-.6, 6, 3.2, 0, Math.PI); x.lineTo(-3.8, -5); x.stroke(); }); x.restore(); }
/* Puncte care se mișcă pe un segment: viteza proporțională cu curentul */
function curg(x, a, b, faza, col, r = 3) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1) return;
  for (let s = ((faza % 22) + 22) % 22; s < L; s += 22) disc(x, a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L, r, col);
}
const sag = (x, x1, y1, x2, y2, col, g = 2.5) => {
  linie(x, x1, y1, x2, y2, col, g); const a = Math.atan2(y2 - y1, x2 - x1);
  x.fillStyle = col; x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - 11 * Math.cos(a - 0.4), y2 - 11 * Math.sin(a - 0.4)); x.lineTo(x2 - 11 * Math.cos(a + 0.4), y2 - 11 * Math.sin(a + 0.4)); x.fill();
};
const vV = (v) => fx(v, v < 10 ? 2 : 1) + " V", vA = (v) => fx(v, v < 1 ? 3 : 2) + " A";

/* ---------- Becuri în serie și în paralel: voltmetrul (3.1) și ampermetrul (3.2) ---------- */
function circuitSP(el, mod) {
  const C = culori(), V = mod === "V";
  const box = cutie(el, V ? "Simulare: tensiunea pe becuri legate în serie și în paralel" : "Simulare: intensitatea curentului în serie și în paralel");
  indemn(box, V ? "Alege legarea și locul voltmetrului. Compară tensiunile pe becuri cu tensiunea sursei." : "Alege legarea și locul ampermetrului. Urmărește punctele: ele arată sensul curentului.");
  const P = panza(box, 640, 300, V ? "Două becuri, o sursă și un voltmetru" : "Două becuri, o sursă și un ampermetru");
  const loc = V ? [["b1", "becul 1"], ["b2", "becul 2"], ["s", "sursa (toată gruparea)"]] : [["a", "lângă sursă"], ["b", "lângă becul 1"], ["c", "lângă becul 2"]];
  const ctl = controale(box, `<label>Legarea <select data-k="m"><option value="s">în serie</option><option value="p">în paralel</option></select></label>
    <label>${V ? "Voltmetrul la" : "Ampermetrul"} <select data-k="l">${loc.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
    <label><input type="checkbox" data-k="k" checked> întrerupătorul închis</label>`);
  const R = afisaj(box, V ? [["u1", "Tensiunea pe becul 1"], ["u2", "Tensiunea pe becul 2"], ["u", "Tensiunea sursei"], ["r", "Voltmetrul arată"]]
    : [["i1", "Curentul prin becul 1"], ["i2", "Curentul prin becul 2"], ["i", "Curentul prin sursă"], ["r", "Ampermetrul arată"]]);
  const E = 4.5, R1 = 6, R2 = 12;
  let ser = true, poz = loc[0][0], inchis = true, faza = 0;
  ctl.querySelector('[data-k="m"]').onchange = (e) => { ser = e.target.value === "s"; };
  ctl.querySelector('[data-k="l"]').onchange = (e) => { poz = e.target.value; };
  ctl.querySelector('[data-k="k"]').onchange = (e) => { inchis = e.target.checked; };
  manevre(P, ctl, [{ next: "m", at: () => [24, 22], et: "altă legare" }, { next: "l", at: () => [616, 22], et: "mută aparatul", ep: "s" }, { apasa: "k", at: () => [170, 256], et: "întrerupătorul", zona: (X, Y) => X > 140 && X < 200 && Y > 200 }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 300);
    let I, I1, I2, U1, U2;
    if (!inchis) { I = I1 = I2 = U1 = U2 = 0; }
    else if (ser) { I = I1 = I2 = E / (R1 + R2); U1 = I * R1; U2 = I * R2; }
    else { U1 = U2 = E; I1 = E / R1; I2 = E / R2; I = I1 + I2; }
    faza += dt * 60;
    const top = 70, bot = 230, xs = 80;
    /* sursa și întrerupătorul */
    firF(x, xs, top, xs, 138); firF(x, xs, 162, xs, bot); sursa(x, C, xs, 150, "4,5 V");
    const kx = 170;
    if (ser) {
      const xr = 560, b1 = 250, b2 = 420;
      firF(x, xs, top, xr, top); firF(x, xr, top, xr, bot); firF(x, xr, bot, kx + 20, bot); firF(x, kx - 20, bot, xs, bot);
      const v = I * 70; const tr = [[[xs, 102], [xs, top]], [[xs, top], [xr, top]], [[xr, top], [xr, bot]], [[xr, bot], [kx + 20, bot]], [[kx - 20, bot], [xs, bot]], [[xs, bot], [xs, 190]]];
      if (!V && I > 0) tr.forEach(([a, b]) => curg(x, a, b, faza * v / 60 * 8, CUR));
      becC(x, C, b1, top, 18, Math.min(1, U1 * I1 / 3.4) * 1.6); becC(x, C, b2, top, 18, Math.min(1, U2 * I2 / 3.4) * 1.6);
      text(x, "becul 1", b1, top + 42, C.muted, "center", "600 12px Inter, sans-serif"); text(x, "becul 2", b2, top + 42, C.muted, "center", "600 12px Inter, sans-serif");
      if (V) {
        const [cx, ax, bx, ay] = poz === "b1" ? [b1, b1 - 30, b1 + 30, top] : poz === "b2" ? [b2, b2 - 30, b2 + 30, top] : [140, 0, 0, 0];
        if (poz === "s") { linie(x, xs, top, 140, top, C.acc, 1.5); linie(x, 140, top, 140, 135, C.acc, 1.5, true); linie(x, 140, 165, 140, bot - 40, C.acc, 1.5, true); aparat(x, C, 140, 150, "V", vV(inchis ? E : E), 56, 0); }
        else { linie(x, ax, ay, ax, 160, C.acc, 1.5, true); linie(x, bx, ay, bx, 160, C.acc, 1.5, true); linie(x, ax, 160, bx, 160, C.acc, 1.5, true); aparat(x, C, cx, 160, "V", vV(poz === "b1" ? U1 : U2), 0, 36); }
      } else {
        const [ax, ay] = poz === "a" ? [168, top] : poz === "b" ? [335, top] : [xr, 150];
        aparat(x, C, ax, ay, "A", vA(I), poz === "c" ? -58 : 0, poz === "c" ? 0 : -26);
      }
    } else {
      const p1 = 320, p2 = 490;
      firF(x, xs, top, p2, top); firF(x, p2, bot, kx + 20, bot); firF(x, kx - 20, bot, xs, bot);
      firF(x, p1, top, p1, bot); firF(x, p2, top, p2, bot);
      disc(x, p1, top, 4, FIR); disc(x, p1, bot, 4, FIR);
      if (!V && I > 0) {
        const f = (i) => faza * i * 70 / 60 * 8;
        [[[xs, 102], [xs, top]], [[xs, top], [p1, top]], [[p1, bot], [kx + 20, bot]], [[kx - 20, bot], [xs, bot]], [[xs, bot], [xs, 190]]].forEach(([a, b]) => curg(x, a, b, f(I), CUR));
        curg(x, [p1, top], [p2, top], f(I2), CUR); curg(x, [p2, bot], [p1, bot], f(I2), CUR);
        curg(x, [p1, top], [p1, bot], f(I1), CUR); curg(x, [p2, top], [p2, bot], f(I2), CUR);
      }
      becC(x, C, p1, 176, 18, Math.min(1, U1 * I1 / 3.4)); becC(x, C, p2, 176, 18, Math.min(1, U2 * I2 / 3.4));
      text(x, "becul 1", p1 - 24, 176, "#dbe6fa", "right", "600 12px Inter, sans-serif"); text(x, "becul 2", p2 - 24, 176, "#dbe6fa", "right", "600 12px Inter, sans-serif");
      if (V) {
        if (poz === "s") { linie(x, 140, top, 140, 135, C.acc, 1.5, true); linie(x, 140, 165, 140, bot, C.acc, 1.5, true); aparat(x, C, 140, 150, "V", vV(E), 56, 0); }
        else { const px = poz === "b1" ? p1 : p2, vx = px + 90; linie(x, px, 134, vx, 134, C.acc, 1.5, true); linie(x, px, 212, vx, 212, C.acc, 1.5, true); linie(x, vx, 134, vx, 212, C.acc, 1.5, true); aparat(x, C, vx, 150, "V", vV(poz === "b1" ? U1 : U2), 0, 52); }
      } else {
        const [ax, ay, val] = poz === "a" ? [200, top, I] : poz === "b" ? [p1, 100, I1] : [p2, 100, I2];
        aparat(x, C, ax, ay, "A", vA(val), poz === "a" ? 0 : -60, poz === "a" ? -26 : 0);
      }
    }
    /* întrerupătorul */
    intrF(x, kx, bot, inchis);
    if (V) { R.u1.textContent = vV(U1); R.u2.textContent = vV(U2); R.u.textContent = vV(E); R.r.textContent = vV(poz === "b1" ? U1 : poz === "b2" ? U2 : E); }
    else { R.i1.textContent = vA(I1); R.i2.textContent = vA(I2); R.i.textContent = vA(I); R.r.textContent = vA(ser ? I : poz === "a" ? I : poz === "b" ? I1 : I2); }
  });
}
S.tensiune = (el) => circuitSP(el, "V");
S.curenti = (el) => circuitSP(el, "A");

/* ---------- Electronii în conductor și sensul curentului (3.2) ---------- */
S.curent = (el) => {
  const C = culori(), box = cutie(el, "Simulare: electronii într-un conductor metalic");
  indemn(box, "Alege intensitatea curentului și apasă Pornește. Numără sarcina care trece prin secțiunea marcată.");
  const P = panza(box, 640, 280, "Un fir metalic cu ioni și electroni liberi, legat la o sursă");
  const ctl = controale(box, `<label>Intensitatea curentului <input type="range" min="0.2" max="2" step="0.1" value="1" data-k="i"></label>
    <button class="btn primary" data-k="p">Pornește</button><button class="btn alt" data-k="r">De la zero</button>`);
  const R = afisaj(box, [["i", "Intensitatea I"], ["t", "Timpul t"], ["q", "Sarcina q = I · t"], ["n", "Electroni trecuți N = q : e"]]);
  let I = 1, t = 0, merge = false; const el0 = Array.from({ length: 46 }, (_, k) => [110 + (k * 97) % 420, 112 + (k * 37) % 56]);
  const bP = ctl.querySelector('[data-k="p"]');
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  bP.onclick = () => { merge = !merge; bP.textContent = merge ? "Pauză" : "Pornește"; };
  ctl.querySelector('[data-k="r"]').onclick = () => { t = 0; };
  manevre(P, ctl, [{ apasa: "p", at: () => [24, 20], et: "pornește" }, { apasa: "r", at: () => [24, 48], et: "reia" }, { k: "i", sina: [440, 266, 600, 266], et: "intensitatea", el: [428, 271, "right"] }]);
  const cu3 = [["#6e3417", 0], ["#e39a68", .25], ["#b9683a", .5], ["#4a2110", 1]];
  return bucla(P.c, (dt) => {
    if (merge) t += dt;
    const x = P.x, now = performance.now() / 1000; fond3(x, 280);
    firF(x, 100, 140, 60, 140); firF(x, 60, 140, 60, 245); firF(x, 60, 245, 282, 245); firF(x, 540, 140, 580, 140); firF(x, 580, 140, 580, 245); firF(x, 580, 245, 358, 245);
    /* firul de cupru, desenat transparent: ionii rețelei și electronii liberi */
    x.globalAlpha = .62; cutieF(x, 92, 96, 456, 88, 12, grad3(x, 0, 96, 0, 184, cu3)); x.globalAlpha = 1; cutieF(x, 92, 96, 456, 88, 12, null, "rgba(255,205,165,.8)");
    const bila = (X, Y, r, a, b, s) => { const g = x.createRadialGradient(X - r * .35, Y - r * .35, r * .1, X, Y, r); g.addColorStop(0, a); g.addColorStop(1, b); disc(x, X, Y, r, g); if (s) text(x, s, X, Y + r * .55, "#fff", "center", `900 ${Math.round(r * 1.6)}px Inter, sans-serif`); };
    for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) { x.globalAlpha = .85; bila(120 + i * 40 + .8 * Math.sin(now * 11 + i * 2), 114 + j * 26 + .8 * Math.cos(now * 12 + j + i), 8, "#ffd9b8", "#a4552a", "+"); x.globalAlpha = 1; }
    el0.forEach(([a, b], k) => { const dx = merge || t > 0 ? -((t * I * 40) % 440) : 0; let px = a + dx; while (px < 102) px += 436; bila(px + 3 * Math.sin(now * 7 + k), b + 3 * Math.cos(now * 5 + k * 2), 5, "#cfe6ff", "#1c55b4", "−"); });
    x.save(); x.setLineDash([6, 4]); x.strokeStyle = "#fff"; x.lineWidth = 2.5; x.fillStyle = "rgba(255,255,255,.12)"; x.beginPath(); x.ellipse(320, 140, 12, 50, 0, 0, PI2); x.fill(); x.stroke(); x.restore(); textF(x, "secțiunea", 320, 208, "#fff", "center", "700 13px Inter, sans-serif");
    x.save(); x.translate(320, 245); x.rotate(-Math.PI / 2); sursa(x, C, 0, 0, ""); x.restore();
    if (I > 0) { sag(x, 130, 60, 270, 60, "#ff9a4d", 4); textF(x, "sensul curentului", 200, 44, "#ffb98a", "center", "700 13px Inter, sans-serif"); sag(x, 510, 60, 370, 60, "#7ec3ff", 4); textF(x, "mișcarea electronilor", 440, 44, "#a9d8ff", "center", "700 13px Inter, sans-serif"); }
    const q = I * t;
    R.i.textContent = fx(I, 1) + " A"; R.t.textContent = fx(t, 1) + " s"; R.q.textContent = fx(q, 2) + " C"; R.n.textContent = q > 0 ? fx(q / 1.6e-19 / 1e18, 2) + "·10¹⁸" : "0";
  });

};

/* ---------- R = ρ · l : S (3.3) ---------- */
const MAT = [["cupru", 1.7e-8, "#e08a4e"], ["aluminiu", 2.8e-8, "#c9d3df"], ["fier", 1.0e-7, "#8e9aab"], ["nichelină", 4.2e-7, "#b8c27a"], ["constantan", 5.0e-7, "#d3a96a"], ["nicrom", 1.1e-6, "#9db2b8"]];
S.rezistenta = (el) => {
  const C = culori(), box = cutie(el, "Simulare: de ce depinde rezistența unui conductor");
  indemn(box, "Schimbă materialul, lungimea și aria secțiunii firului. Urmărește cum se schimbă rezistența.");
  const P = panza(box, 640, 220, "Un fir conductor cu lungimea și grosimea alese");
  const ctl = controale(box, `<label>Materialul <select data-k="m">${MAT.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select></label>
    <label>Lungimea <input type="range" min="0.5" max="10" step="0.5" value="5" data-k="l"></label>
    <label>Aria secțiunii <select data-k="s">${[0.1, 0.2, 0.5, 1, 2].map((v) => `<option value="${v}"${v === 0.5 ? " selected" : ""}>${fx(v, v < 1 ? 1 : 0)} mm²</option>`).join("")}</select></label>`);
  const R = afisaj(box, [["r", "Rezistivitatea ρ"], ["l", "Lungimea l"], ["s", "Aria S"], ["R", "Rezistența R = ρ · l : S"]]);
  let m = 0, l = 5, s = 0.5;
  ctl.querySelector('[data-k="m"]').onchange = (e) => { m = +e.target.value; };
  ctl.querySelector('[data-k="l"]').oninput = (e) => { l = +e.target.value; };
  ctl.querySelector('[data-k="s"]').onchange = (e) => { s = +e.target.value; };
  manevre(P, ctl, [{ next: "m", at: () => [24, 22], et: "alt material" }, { next: "s", at: () => [540, 22], et: "altă grosime", ep: "s", zona: (X, Y) => X > 556 && Y < 70 }, { k: "l", at: () => [320 + 20 + 25 * l, 90], pune: (X) => (X - 340) / 25 }]);
  const MET = [["#ffd0ac", "#c9713c", "#6a3215"], ["#ffffff", "#c3c9d4", "#7d8490"], ["#d9dce2", "#747a86", "#33363e"], ["#f1ead6", "#a79f86", "#5b5542"], ["#ffe6bd", "#c79a5c", "#6b4b20"], ["#e8eaee", "#8d929c", "#4b4f58"]];
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 220);
    const Rv = MAT[m][1] * l / (s * 1e-6), w = 40 + l * 50, h = 6 + Math.sqrt(s) * 18, x0 = (640 - w) / 2, y0 = 90 - h / 2, gr = grad3(x, 0, y0, 0, y0 + h, MET[m].map((c, i) => [c, [.12, .5, 1][i]]));
    [x0, x0 + w].forEach((a) => { cutieF(x, a - 9, 94, 18, 34, 4, grad3(x, a - 9, 0, a + 9, 0, [["#6f8299", 0], ["#e8f2fb", .4], ["#54667c", 1]])); });
    x.fillStyle = gr; x.fillRect(x0, y0, w, h); [x0, x0 + w].forEach((a) => { disc(x, a, 90, 10, "#d9b56a"); disc(x, a, 90, 5, "#7a5a20"); });
    linieF(x, x0, 146, x0 + w, 146, "#7ee0f5", 2); linieF(x, x0, 140, x0, 152, "#7ee0f5", 2); linieF(x, x0 + w, 140, x0 + w, 152, "#7ee0f5", 2);
    textF(x, "l = " + fx(l, 1) + " m", 320, 168, "#7ee0f5", "center", "800 14px Inter, sans-serif");
    const ra = Math.sqrt(s) * 12 + 3, cg = x.createRadialGradient(586, 36, 1, 590, 40, ra); MET[m].forEach((c, i) => cg.addColorStop([0, .5, 1][i], c)); disc(x, 590, 40, ra, cg); textF(x, "S = " + fx(s, s < 1 ? 1 : 0) + " mm²", 556, 50, "#fff", "right", "700 13px Inter, sans-serif");
    const lg = Math.max(0, Math.min(1, (Math.log10(Rv) + 3) / 5));
    cutieF(x, 60, 190, 390, 14, 7, "rgba(255,255,255,.16)"); cutieF(x, 60, 190, Math.max(14, 390 * lg), 14, 7, "#ff9a4d"); textF(x, "R", 48, 203, "#fff", "right", "italic 700 18px 'Times New Roman', serif");
    lcd3(x, 470, 180, 130, 32, (Rv < 1 ? fx(Rv, 3) : fx(Rv, 2)) + " Ω"); R.r.textContent = fx(MAT[m][1] * 1e8, MAT[m][1] < 1e-7 ? 1 : 0) + "·10⁻⁸ Ω·m"; R.l.textContent = fx(l, 1) + " m"; R.s.textContent = fx(s, s < 1 ? 1 : 0) + " mm²";
R.R.textContent = Rv < 10 ? fx(Rv, 3) + " Ω" : fx(Rv, 1) + " Ω";
  });

};

/* ---------- Reostatul (3.3) ---------- */
S.reostat = (el) => {
  const C = culori(), box = cutie(el, "Simulare: reostatul într-un circuit cu un bec");
  indemn(box, "Mută cursorul reostatului. Urmărește indicația ampermetrului și strălucirea becului.");
  const P = panza(box, 640, 360, "Circuit cu sursă, bec, ampermetru și reostat cu cursor");
  const ctl = controale(box, `<label>Cursorul reostatului <input type="range" min="0" max="1" step="0.02" value="0.5" data-k="c"></label>`);
  const R = afisaj(box, [["r", "Rezistența reostatului"], ["i", "Ampermetrul arată"], ["b", "Becul"]]);
  const E = 4.5, RB = 6, RMAX = 20; let c = 0.5;
  ctl.querySelector('[data-k="c"]').oninput = (e) => { c = +e.target.value; };
  manevre(P, ctl, [{ k: "c", at: () => [155 + 326 * c, 96], pune: (X) => (X - 155) / 326 }]);
  let faza = 0;
  return bucla(P.c, (dt) => {
    const x = P.x, Rr = c * RMAX, I = E / (RB + Rr), im = foto("reostat3"), cr = foto("cursor3"); faza += dt * I * 90;
    if (im) x.drawImage(im, 0, 0, 640, 360); else fond3(x, 360);
    const cx = 155 + 326 * c; x.fillStyle = "rgba(255,160,70,.26)"; x.fillRect(138, 156, cx - 138, 82);
    const dr = [[116, 206, 116, 322], [116, 322, 610, 322], [610, 322, 610, 34], [610, 34, 28, 34], [28, 34, 28, 124], [28, 124, 66, 124]]; dr.forEach((q) => firF(x, ...q, "#e8743a"));
    dr.forEach(([a, b, d, e]) => curg(x, [d, e], [a, b], -faza, "#ffe08a", 2.6));
    if (cr) x.drawImage(cr, cx - 32, 77, 66, 106); else cutieF(x, cx - 16, 80, 32, 100, 5, "#444");
    x.save(); x.translate(330, 322); x.rotate(Math.PI / 2); sursa(x, C, 0, 0, ""); x.restore(); textF(x, "4,5 V", 330, 352, "#ffd166", "center", "800 14px Inter, sans-serif");
    becC(x, C, 210, 46, 18, Math.min(1, I * I * RB / 3.4)); aparat(x, C, 470, 36, "A", fx(I, 2) + " A", 0, 40);
    textF(x, "C", cx + 40, 92, "#ffd166", "center", "800 16px Inter, sans-serif");
    R.r.textContent = fx(Rr, 1) + " Ω"; R.i.textContent = fx(I, 2) + " A"; R.b.textContent = I > 0.5 ? "luminează puternic" : I > 0.3 ? "luminează" : "luminează slab";
  });

};

/* ---------- Legea lui Ohm: graficul I(U) (3.4) ---------- */
S.ohm = (el) => {
  const C = culori(), box = cutie(el, "Simulare: legea lui Ohm, graficul I(U)");
  indemn(box, "Schimbă tensiunea și rezistența. Pentru fiecare rezistor, punctele stau pe o dreaptă care trece prin origine.");
  const P = panza(box, 640, 300, "Graficul intensității curentului în funcție de tensiune pentru mai multe rezistoare");
  const RS = [2, 4, 6, 10, 20];
  const ctl = controale(box, `<label>Tensiunea U <input type="range" min="0" max="12" step="0.5" value="6" data-k="u"></label>
    <label>Rezistența <select data-k="r">${RS.map((v) => `<option value="${v}"${v === 6 ? " selected" : ""}>${v} Ω</option>`).join("")}</select></label>`);
  const R = afisaj(box, [["u", "Tensiunea U"], ["r", "Rezistența R"], ["i", "Intensitatea I = U : R"]]);
  let U = 6, Rv = 6; const cul = ["#ff8f80", "#ffd36b", "#5fe39a", "#5ad1ef", "#c39bff"];
  ctl.querySelector('[data-k="u"]').oninput = (e) => { U = +e.target.value; };
  ctl.querySelector('[data-k="r"]').onchange = (e) => { Rv = +e.target.value; };
  manevre(P, ctl, [{ k: "u", at: () => [70 + U / 12 * 360, 250 - Math.min(6, U / Rv) / 6 * 220], pune: (X) => (X - 70) / 360 * 12 }, { next: "r", at: () => [616, 268], et: "altă rezistență", ep: "s" }]);
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 300);
    const { X, Y } = axe(x, C, { x0: 70, y0: 30, w: 360, h: 220, xmin: 0, xmax: 12, ymin: 0, ymax: 6, xp: 2, yp: 1, xl: "U, V", yl: "I, A" });
    RS.forEach((r, i) => {
      const um = Math.min(12, 6 * r); x.strokeStyle = cul[i]; x.globalAlpha = r === Rv ? 1 : 0.35; x.lineWidth = r === Rv ? 3 : 2;
      x.beginPath(); x.moveTo(X(0), Y(0)); x.lineTo(X(um), Y(um / r)); x.stroke(); x.globalAlpha = 1;
      text(x, r + " Ω", Math.min(X(um) + 6, 460), Y(um / r) + 4, cul[i], "left", "600 12px Inter, sans-serif");
    });
    const I = U / Rv, k = RS.indexOf(Rv);
    if (I <= 6) { linie(x, X(U), Y(0), X(U), Y(I), C.muted, 1, true); linie(x, X(0), Y(I), X(U), Y(I), C.muted, 1, true); disc(x, X(U), Y(I), 7, cul[k]); }
    /* circuitul mic */
    firF(x, 524, 60, 524, 108); firF(x, 524, 132, 524, 220); sursa(x, C, 524, 150, fx(U, 1) + " V");
    firF(x, 524, 60, 620, 60); firF(x, 620, 60, 620, 220); firF(x, 620, 220, 524, 220);
    rezistorC(x, C, 620, 150, true, "", cul[k]); aparat(x, C, 572, 60, "A", fx(U / Rv, 2) + " A", 0, 42, U / Rv / 6);
    R.u.textContent = fx(U, 1) + " V"; R.r.textContent = Rv + " Ω"; R.i.textContent = fx(I, 2) + " A";
  });
};

/* ---------- Gruparea rezistoarelor (3.4) ---------- */
S.grupare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: două rezistoare în serie și în paralel (U = 12 V)");
  indemn(box, "Alege rezistențele și legarea. Compară rezistența totală cu R₁ și R₂.");
  const P = panza(box, 640, 260, "Două rezistoare legate la o sursă de 12 V");
  const ctl = controale(box, `<label>Legarea <select data-k="m"><option value="s">în serie</option><option value="p">în paralel</option></select></label>
    <label>R₁ <input type="range" min="1" max="20" step="1" value="6" data-k="a"></label><label>R₂ <input type="range" min="1" max="20" step="1" value="12" data-k="b"></label>`);
  const R = afisaj(box, [["r1", "R₁"], ["r2", "R₂"], ["R", "Rezistența totală R"], ["I", "Curentul total I"], ["x1", "Prin R₁ / pe R₁"], ["x2", "Prin R₂ / pe R₂"]]);
  let ser = true, a = 6, b = 12; const E = 12;
  ctl.querySelector('[data-k="m"]').onchange = (e) => { ser = e.target.value === "s"; };
  ctl.querySelector('[data-k="a"]').oninput = (e) => { a = +e.target.value; };
  ctl.querySelector('[data-k="b"]').oninput = (e) => { b = +e.target.value; };
  manevre(P, ctl, [{ next: "m", at: () => [24, 22], et: "altă legare" }, { k: "a", sina: [130, 104, 262, 104], et: "R₁", el: [118, 109, "right"] }, { k: "b", sina: [130, 172, 262, 172], et: "R₂", el: [118, 177, "right"] }]);
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 260);
    const Rt = ser ? a + b : a * b / (a + b), I = E / Rt;
    firF(x, 80, 50, 80, 118); firF(x, 80, 142, 80, 210); sursa(x, C, 80, 130, "12 V");
    if (ser) {
      firF(x, 80, 50, 560, 50); firF(x, 560, 50, 560, 210); firF(x, 560, 210, 80, 210);
      rezistorC(x, C, 260, 50, false, "R₁"); rezistorC(x, C, 420, 50, false, "R₂");
      text(x, fx(I * a, 2) + " V", 260, 86, C.acc, "center", "700 13px Inter, sans-serif"); text(x, fx(I * b, 2) + " V", 420, 86, C.acc, "center", "700 13px Inter, sans-serif");
      text(x, "I = " + fx(I, 2) + " A", 320, 236, C.ok, "center", "700 13px Inter, sans-serif");
      R.x1.textContent = fx(I, 2) + " A / " + fx(I * a, 2) + " V"; R.x2.textContent = fx(I, 2) + " A / " + fx(I * b, 2) + " V";
    } else {
      firF(x, 80, 50, 440, 50); firF(x, 440, 210, 80, 210); firF(x, 300, 50, 300, 210); firF(x, 440, 50, 440, 210);
      disc(x, 300, 50, 4, FIR); disc(x, 300, 210, 4, FIR);
      rezistorC(x, C, 300, 130, true, "R₁"); rezistorC(x, C, 440, 130, true, "R₂");
      text(x, fx(E / a, 2) + " A", 280, 135, C.ok, "right", "700 13px Inter, sans-serif"); text(x, fx(E / b, 2) + " A", 494, 135, C.ok, "left", "700 13px Inter, sans-serif");
      text(x, "I = " + fx(I, 2) + " A", 190, 236, C.ok, "center", "700 13px Inter, sans-serif");
      R.x1.textContent = fx(E / a, 2) + " A / 12 V"; R.x2.textContent = fx(E / b, 2) + " A / 12 V";
    }
    R.r1.textContent = a + " Ω"; R.r2.textContent = b + " Ω"; R.R.textContent = fx(Rt, 2) + " Ω"; R.I.textContent = fx(I, 2) + " A";
  });
};

/* ---------- Legea lui Joule: un încălzitor în apă (3.5) ---------- */
S.joule = (el) => {
  const C = culori(), box = cutie(el, "Simulare: căldura degajată de un încălzitor (legea lui Joule)");
  indemn(box, "Alege curentul și rezistența spiralei, apoi apasă Pornește. Spirala încălzește 1 kg de apă, fără pierderi.");
  const P = panza(box, 640, 280, "O spirală parcursă de curent încălzește apa dintr-un vas");
  const RS = [10, 20, 44];
  const ctl = controale(box, `<label>Intensitatea I <input type="range" min="0.5" max="5" step="0.5" value="2" data-k="i"></label>
    <label>Rezistența spiralei <select data-k="r">${RS.map((v) => `<option value="${v}"${v === 20 ? " selected" : ""}>${v} Ω</option>`).join("")}</select></label>
    <button class="btn primary" data-k="p">Pornește</button><button class="btn alt" data-k="z">De la zero</button>`);
  const R = afisaj(box, [["p", "Puterea P = I² · R"], ["t", "Timpul t"], ["q", "Căldura Q = I² · R · t"], ["w", "Temperatura apei"]]);
  let I = 2, Rv = 20, t = 0, merge = false; const T0 = 20;
  const bP = ctl.querySelector('[data-k="p"]');
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  ctl.querySelector('[data-k="r"]').onchange = (e) => { Rv = +e.target.value; };
  bP.onclick = () => { merge = !merge; bP.textContent = merge ? "Pauză" : "Pornește"; };
  ctl.querySelector('[data-k="z"]').onclick = () => { t = 0; merge = false; bP.textContent = "Pornește"; };
  manevre(P, ctl, [{ apasa: "p", at: () => [24, 22], et: "pornește" }, { apasa: "z", at: () => [24, 50], et: "reia" }, { k: "i", sina: [24, 262, 170, 262], et: "intensitatea", el: [97, 242, "center"] }, { next: "r", at: () => [616, 262], et: "altă spirală", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const Pw = I * I * Rv, tw = () => Math.min(100, T0 + Pw * t / 4200);
    if (merge) { t += dt * 30; if (tw() >= 100) { merge = false; bP.textContent = "Pornește"; } }
    const x = P.x, tc = tw(), gl = merge ? Math.min(1, Math.sqrt(Pw / 1100)) : 0, now = performance.now(); fond3(x, 280);
    /* apa din pahar, spirala și firele ei */
    const k = Math.max(0, (tc - 20) / 80); cutieF(x, 222, 96, 146, 166, [4, 4, 22, 22], `rgba(${90 + 60 * k | 0},${180 - 10 * k | 0},${235 - 30 * k | 0},.42)`); linie(x, 222, 97, 368, 97, "rgba(220,242,255,.8)", 2);
    firF(x, 172, 136, 190, 136, "#e0574a"); firF(x, 190, 136, 190, 22, "#e0574a"); firF(x, 190, 22, 238, 22, "#e0574a"); firF(x, 238, 22, 238, 212, "#e0574a"); firF(x, 172, 176, 180, 176, "#5b93e6"); firF(x, 180, 176, 180, 10, "#5b93e6"); firF(x, 180, 10, 352, 10, "#5b93e6"); firF(x, 352, 10, 352, 212, "#5b93e6");
    if (gl > .02) { const g = x.createRadialGradient(295, 212, 4, 295, 212, 74); g.addColorStop(0, `rgba(255,120,40,${.75 * gl})`); g.addColorStop(1, "rgba(255,90,20,0)"); x.fillStyle = g; x.fillRect(224, 140, 142, 120); }
    const im = foto("spirala3"); if (im) { x.save(); x.filter = `brightness(${1.35 + .8 * gl}) saturate(${1 + .7 * gl})`; x.drawImage(im, 0, 0, 330, im.naturalHeight, 238, 192, 114, 36); x.restore(); } else { x.strokeStyle = "#ff9a5a"; x.lineWidth = 4; x.beginPath(); for (let q = 0; q <= 57; q++) { const px = 238 + q * 2, py = 211 + 10 * Math.sin(q * 0.7); q ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
    if (merge) for (let q = 0; q < 10; q++) { const u = (now / (26 - 14 * k) + q * 31) % 100; if (u / 100 < .35 + .6 * k) disc(x, 244 + q * 11.5 + 3 * Math.sin(u / 9 + q), 200 - u, 2 + 2 * k, "rgba(255,255,255,.55)"); }
    const ph = foto("pahar3"); if (ph) x.drawImage(ph, 200, 28, 182, 247); else { x.strokeStyle = "#cfe4ff"; x.lineWidth = 2; x.strokeRect(220, 60, 150, 204); }
    /* sursa reglabilă: tensiunea și curentul */
    cutieF(x, 24, 84, 148, 118, 12, "#2b303b", "#626a79"); lcd3(x, 36, 94, 124, 30, fx(I, 1) + " A"); lcd3(x, 36, 130, 124, 30, fx(I * Rv, 0) + " V"); disc(x, 60, 180, 9, "#d8322f"); disc(x, 60, 180, 4, "#6d0c12"); disc(x, 136, 180, 9, "#2f6fd0"); disc(x, 136, 180, 4, "#0c2a63"); textF(x, "+", 82, 186, "#ff9b8f", "center", "900 16px Inter, sans-serif"); textF(x, "−", 114, 186, "#8fc2ff", "center", "900 16px Inter, sans-serif");
    termometru(x, C, 450, 70, 220, tc, 0, 100, CALD); textF(x, fx(tc, 1) + " °C", 450, 54, "#fff", "center", "800 15px Inter, sans-serif");
    textF(x, "P = " + fmt(Pw, 0) + " W", 550, 120, "#ffd166", "center", "800 17px Inter, sans-serif"); textF(x, "Q = " + mare(Pw * t, "J"), 550, 150, "#ffb98a", "center", "800 17px Inter, sans-serif"); textF(x, "R = " + Rv + " Ω", 550, 180, "#fff", "center", "800 17px Inter, sans-serif");
    R.p.textContent = fx(Pw, 0) + " W"; R.t.textContent = fx(t, 0) + " s"; R.q.textContent = mare(Pw * t, "J"); R.w.textContent = fx(tc, 1) + " °C";
  });

};

/* ---------- Costul energiei consumate (3.5) ---------- */
S.factura = (el) => {
  const C = culori(), box = cutie(el, "Simulare: cât consumă aparatele într-o lună (30 de zile)");
  indemn(box, "Alege un aparat și câte ore funcționează pe zi, apoi apasă Adaugă. Compară consumul aparatelor.");
  const AP = [["bec LED", 9], ["bec cu incandescență", 100], ["televizor", 120], ["laptop", 65], ["frigider", 150], ["fierbător", 2000], ["mașină de spălat", 2200], ["aspirator", 1400]];
  const P = panza(box, 640, 300, "Bare cu energia consumată de fiecare aparat într-o lună");
  const ctl = controale(box, `<label>Aparatul <select data-k="a">${AP.map(([n, p], i) => `<option value="${i}">${n} (${p} W)</option>`).join("")}</select></label>
    <label>Ore pe zi <input type="range" min="0.5" max="24" step="0.5" value="4" data-k="h"></label>
    <label>Prețul 1 kWh, lei <input class="inp" data-k="p" value="${fx(3, 2)}" inputmode="decimal" style="width:5em"></label>
    <button class="btn primary" data-k="d">Adaugă</button><button class="btn alt" data-k="g">Golește</button>`);
  const R = afisaj(box, [["h", "Ore pe zi"], ["e", "Energia în 30 de zile"], ["c", "Costul"], ["t", "Total pentru listă"]]);
  let a = 0, h = 4, pret = 3, lista = [];
  ctl.querySelector('[data-k="a"]').onchange = (e) => { a = +e.target.value; };
  ctl.querySelector('[data-k="h"]').oninput = (e) => { h = +e.target.value; };
  ctl.querySelector('[data-k="p"]').oninput = (e) => { const v = window.num(e.target.value); if (v > 0) pret = v; };
  ctl.querySelector('[data-k="d"]').onclick = () => { if (lista.length >= 6) lista.shift(); lista.push({ a, h }); };
  ctl.querySelector('[data-k="g"]').onclick = () => { lista = []; };
  const kwh = (o) => AP[o.a][1] * o.h * 30 / 1000;
  manevre(P, ctl, [{ next: "a", at: () => [24, 280], et: "alt aparat" }, { k: "h", sina: [140, 280, 290, 280], et: "ore pe zi", el: [304, 285, "left"] }, { apasa: "d", at: () => [430, 280], et: "adaugă" }, { apasa: "g", at: () => [616, 280], et: "golește", ep: "s" }]);
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 300);
    const arata = lista.concat([{ a, h, nou: true }]), mx = Math.max(10, ...arata.map(kwh)), e = kwh({ a, h }), tot = lista.reduce((s, o) => s + kwh(o), 0);
    arata.forEach((o, i) => {
      const y = 16 + i * 33, w = Math.max(4, 190 * kwh(o) / mx);
      cutieF(x, 178, y, w, 22, 5, o.nou ? grad3(x, 0, y, 0, y + 22, [["#ffc08c", 0], ["#d9702a", 1]]) : grad3(x, 0, y, 0, y + 22, [["#a6ecfb", 0], ["#2f8fb8", 1]]));
      textF(x, AP[o.a][0], 170, y + 16, o.nou ? "#ffc98f" : "#fff", "right", "700 12px Inter, sans-serif"); textF(x, fx(kwh(o), 1) + " kWh", 184 + w, y + 16, "#dbe6fa", "left", "700 12px Inter, sans-serif");
    });
    /* contorul arată totalul listei */
    const im = foto("contor3"); if (im) { x.save(); x.beginPath(); if (x.roundRect) x.roundRect(476, 16, 150, 196, 12); else x.rect(476, 16, 150, 196); x.clip(); x.drawImage(im, 476, 16, 150, 196); x.restore(); } else cutieF(x, 476, 16, 150, 196, 12, "#e6e8ec");
    text(x, fx(tot || e, 1), 590, 74, "#18241c", "right", "800 19px 'Courier New', monospace"); text(x, "kWh", 590, 86, "#18241c", "right", "700 9px Inter, sans-serif"); textF(x, fmt((tot || e) * pret, 0) + " lei", 551, 236, "#ffd166", "center", "800 18px Inter, sans-serif");
    R.h.textContent = fx(h, 1) + " h"; R.e.textContent = fx(e, 1) + " kWh"; R.c.textContent = fx(e * pret, 2) + " lei";
R.t.textContent = fx(tot, 1) + " kWh · " + fx(tot * pret, 2) + " lei";
  });

};

/* ---------- Legea lui Ohm pentru un circuit întreg (3.6) ---------- */
S.circuitint = (el) => {
  const C = culori(), box = cutie(el, "Simulare: sursa cu rezistență interioară");
  indemn(box, "Schimbă rezistența exterioară și rezistența interioară. Urmărește cum se împarte t.e.m. între R și r.");
  const P = panza(box, 640, 260, "O sursă cu t.e.m. și rezistență interioară legată la un rezistor");
  const ctl = controale(box, `<label>T.e.m. <select data-k="e"><option value="4.5">4,5 V</option><option value="12">12 V</option></select></label>
    <label>Rezistența exterioară R <input type="range" min="0" max="20" step="0.5" value="5" data-k="R"></label>
    <label>Rezistența interioară r <input type="range" min="0.1" max="3" step="0.1" value="1" data-k="r"></label>`);
  const R = afisaj(box, [["i", "Curentul I = ℰ : (R + r)"], ["u", "Tensiunea la borne U = I · R"], ["ir", "Pe rezistența interioară I · r"]]);
  let E = 4.5, Re = 5, ri = 1;
  ctl.querySelector('[data-k="e"]').onchange = (e) => { E = +e.target.value; };
  ctl.querySelector('[data-k="R"]').oninput = (e) => { Re = +e.target.value; };
  ctl.querySelector('[data-k="r"]').oninput = (e) => { ri = +e.target.value; };
  manevre(P, ctl, [{ next: "e", at: () => [616, 246], et: "altă sursă", ep: "s" }, { k: "R", sina: [190, 100, 350, 100], et: "rezistența R", el: [270, 78, "center"] }, { k: "r", sina: [190, 176, 350, 176], et: "rezistența r", el: [270, 154, "center"] }]);
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 260);
    const I = E / (Re + ri), U = I * Re;
    x.strokeStyle = C.muted; x.setLineDash([5, 5]); x.lineWidth = 1.5; x.strokeRect(34, 52, 132, 170); x.setLineDash([]);
    text(x, "sursa", 40, 46, "#dbe6fa", "left", "600 12px Inter, sans-serif");
    firF(x, 100, 40, 100, 98); firF(x, 100, 122, 100, 150); sursa(x, C, 100, 106, fx(E, 1) + " V");
    rezistorC(x, C, 100, 182, true, "r"); firF(x, 100, 214, 100, 230);
    firF(x, 100, 40, 380, 40); firF(x, 380, 40, 380, 230); firF(x, 380, 230, 100, 230);
    rezistorC(x, C, 380, 135, true, Re > 0 ? "R" : "");
    if (Re === 0) text(x, "scurtcircuit!", 380, 255, C.bad, "center", "700 13px Inter, sans-serif");
    /* bara t.e.m. împărțită */
    const H = 180, y0 = 40, k = H / E;
    x.fillStyle = "rgba(90,209,239,.8)"; x.fillRect(470, y0 + H - U * k, 50, U * k);
    x.fillStyle = "rgba(255,143,128,.8)"; x.fillRect(470, y0, 50, H - U * k);
    x.strokeStyle = C.ink; x.strokeRect(470, y0, 50, H);
    text(x, "ℰ = " + fx(E, 1) + " V", 495, y0 - 10, C.ink, "center", "700 13px Inter, sans-serif");
    text(x, "U", 530, y0 + H - U * k / 2 + 5, C.sky, "left", "italic 700 15px 'Times New Roman', serif");
    text(x, "I·r", 530, y0 + (H - U * k) / 2 + 5, C.bad, "left", "italic 700 15px 'Times New Roman', serif");
    R.i.textContent = fx(I, 2) + " A"; R.u.textContent = fx(U, 2) + " V"; R.ir.textContent = fx(I * ri, 2) + " V";
  });
};

/* ---------- Laboratoarele 4 și 5: circuit cu reostat, voltmetru și ampermetru ---------- */
const CONF3 = {
  lab4: {
    pasi: ["Rezistorul R are o rezistență necunoscută. Montajul este gata: sursă, întrerupător, reostat, rezistor, ampermetru în serie și voltmetru în paralel cu rezistorul.",
      "Mută cursorul reostatului și citește indicațiile ampermetrului și voltmetrului.", "Apasă „Înregistrează” pentru trei poziții diferite ale cursorului.",
      "Calculează <i>R</i> = <i>U</i>/<i>I</i> pentru fiecare măsurare, apoi valoarea medie. Abaterile Δ<i>R</i> și rezultatul final apar după verificare."],
    cols: [{ k: "R", h: "<i>R</i> = <i>U</i>/<i>I</i>, Ω", v: (r) => r.u / r.i, tol: 0.01 }]
  },
  lab5: {
    pasi: ["Montajul este gata: sursă, întrerupător, reostat, bec, ampermetru în serie și voltmetru în paralel cu becul.",
      "Mută cursorul reostatului, citește indicațiile aparatelor și apasă „Înregistrează”. Fă trei măsurări, la poziții diferite.",
      "Calculează puterea <i>P</i> = <i>U</i> · <i>I</i>, lucrul curentului în 24&nbsp;h <i>L</i> = <i>P</i> · <i>t</i> (în kWh) și costul energiei <i>p</i> = <i>p</i><sub>0</sub> · <i>L</i>, cu <i>p</i><sub>0</sub> = 3&nbsp;lei/kWh."],
    cols: [{ k: "P", h: "<i>P</i> = <i>U</i>·<i>I</i>, W", v: (r) => r.u * r.i, tol: 0.02 },
      { k: "L", h: "<i>L</i> în 24 h, kWh", v: (r) => r.u * r.i * 24 / 1000, tol: 0.02 },
      { k: "p", h: "<i>p</i>, lei", v: (r) => 3 * r.u * r.i * 24 / 1000, tol: 0.03 }]
  }
};
function labCircuit(el, extra, id) {
  const cfg = CONF3[id], st = FIZ8.lab(id), C = culori(), E = id === "lab4" ? 6 : 4.5, rint = 0.5;
  st.rows = st.rows || []; st.v = st.v || {};
  if (id === "lab4" && !st.R) { st.R = Math.round((8 + Math.random() * 7) * 10) / 10; FIZ8.salveaza(); }
  const box = cutie(el, "Laboratorul virtual");
  box.insertAdjacentHTML("beforeend", `<ol class="steps">${cfg.pasi.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>`);
  const P = panza(box, 640, 300, id === "lab4" ? "Montaj pentru măsurarea rezistenței unui rezistor" : "Montaj pentru determinarea puterii unui bec");
  const ctl = controale(box, `<label>Cursorul reostatului <input type="range" min="0" max="1" step="0.05" value="0.3" data-k="c"></label>
    <label><input type="checkbox" data-k="k" checked> întrerupătorul închis</label><button class="btn warm" data-k="a">Înregistrează</button>`);
  const info = document.createElement("div"); info.className = "acts"; box.appendChild(info);
  const zona = document.createElement("div"); el.appendChild(zona);
  let c = 0.3, inchis = true;
  /* curentul: rezistor fix (lab4) sau bec cu rezistența crescând cu temperatura (lab5) */
  const stare = () => {
    if (!inchis) return { i: 0, u: 0 };
    const Rr = c * 20;
    if (id === "lab4") { const i = E / (st.R + Rr + rint); return { i, u: i * st.R }; }
    const a = 10, b = 4 + Rr + rint, i = (-b + Math.sqrt(b * b + 4 * a * E)) / (2 * a); return { i, u: i * (4 + 10 * i) };
  };
  const citire = () => { const s = stare(); return { i: Math.round(s.i * 100) / 100, u: Math.round(s.u * 20) / 20 }; };
  ctl.querySelector('[data-k="c"]').oninput = (e) => { c = +e.target.value; };
  ctl.querySelector('[data-k="k"]').onchange = (e) => { inchis = e.target.checked; };
  ctl.querySelector('[data-k="a"]').onclick = () => {
    const r = citire();
    if (!inchis || r.i <= 0) { info.innerHTML = `<span class="small">Închide întrerupătorul ca să treacă curent.</span>`; return; }
    if (st.rows.length >= 3) { info.innerHTML = `<span class="small muted">Tabelul are deja 3 măsurări.</span>`; return; }
    if (st.rows.some((o) => Math.abs(o.c - c) < 0.04)) { info.innerHTML = `<span class="small">Mută cursorul în altă poziție pentru o măsurare nouă.</span>`; return; }
    st.rows.push({ u: r.u, i: r.i, c }); FIZ8.salveaza(); info.innerHTML = ""; tabel();
  };
  const ok = (k, corect, tol) => { const s = st.v[k]; return s != null && s !== "" && window.aproape(window.num(s), corect, tol); };
  const camp = (k, corect, tol) => { const s = st.v[k] || ""; const cl = s === "" ? "" : ok(k, corect, tol) ? "ok" : "bad"; return `<input data-v="${k}" value="${s.replace(/"/g, "")}" class="${cl}" inputmode="decimal" aria-label="valoare" style="width:6.5em">`; };
  function tabel() {
    const rows = st.rows, gata3 = rows.length === 3;
    const rowsOk = gata3 && rows.every((r, i) => cfg.cols.every((cc) => ok(cc.k + i, cc.v(r), cc.tol)));
    let h = `<div class="sim"><h4 style="margin:0">Tabelul de măsurări</h4><div style="overflow-x:auto"><table class="tab"><thead><tr><th>Nr.</th><th><i>U</i>, V</th><th><i>I</i>, A</th>${cfg.cols.map((cc) => `<th>${cc.h}</th>`).join("")}${id === "lab4" ? "<th>Δ<i>R</i>, Ω</th>" : ""}</tr></thead><tbody>`;
    let medOk = false, Rm = 0, dev = [], dm = 0;
    if (id === "lab4" && rows.length) { Rm = rows.reduce((s, r) => s + r.u / r.i, 0) / rows.length; dev = rows.map((r) => Math.abs(Rm - r.u / r.i)); dm = dev.reduce((a, b) => a + b, 0) / dev.length; medOk = rowsOk && ok("mR", Rm, 0.01); }
    for (let i = 0; i < 3; i++) {
      const r = rows[i];
      h += r ? `<tr><td>${i + 1}</td><td>${fx(r.u, 2)}</td><td>${fx(r.i, 2)}</td>${cfg.cols.map((cc) => `<td>${camp(cc.k + i, cc.v(r), cc.tol)}</td>`).join("")}${id === "lab4" ? `<td>${medOk ? fx(dev[i], 2) : ""}</td>` : ""}</tr>`
        : `<tr><td>${i + 1}</td><td class="muted">—</td><td class="muted">—</td>${cfg.cols.map(() => "<td></td>").join("")}${id === "lab4" ? "<td></td>" : ""}</tr>`;
    }
    if (id === "lab4" && rowsOk) h += `<tr><th>Media</th><td></td><td></td><td>${camp("mR", Rm, 0.01)}</td><td>${medOk ? "<b>" + fx(dm, 2) + "</b>" : ""}</td></tr>`;
    h += `</tbody></table></div>
      <div class="acts">${rows.length ? `<button class="btn" data-k="v">Verifică tabelul</button>` : ""}<button class="btn alt prof-only" data-k="pf">Completează (profesor)</button>${rows.length ? `<button class="btn alt" data-k="g">Reia lucrarea</button>` : ""}</div>
      <p class="small muted">${!gata3 ? `Măsurări în tabel: ${rows.length} din 3.` : !rowsOk ? "Completează coloanele de calcul și apasă „Verifică tabelul”. Rotunjește la două zecimale." : id === "lab4" && !medOk ? "Calculează valoarea medie a rezistenței și verifică din nou." : "Tabelul este corect."}</p>`;
    const gataRez = id === "lab4" ? medOk : rowsOk;
    if (gataRez) {
      h += `<div class="box ret"><h4>Rezultatul</h4>`;
      if (id === "lab4") {
        const [vm, ev] = rezultat(Rm, dm);
        h += `<p><b><i>R</i> = (${vm} ± ${ev})&nbsp;Ω</b></p><p class="small">Δ<i>R</i> este eroarea absolută medie: media abaterilor |<i>R</i><sub>med</sub> − <i>R</i>| ale măsurărilor de la valoarea medie.</p>` +
          (st.vazut ? `<p>Măsurat cu multimetrul, rezistorul are <b>${fmt(st.R, 1)}&nbsp;Ω</b>. Eroarea relativă: <i>ε</i> ≈ ${fmt(100 * Math.abs(Rm - st.R) / st.R, 1)}&nbsp;%.</p>` : `<button class="btn" data-k="mm">Verifică cu multimetrul</button>`);
      } else {
        h += rows.map((r, i) => `<p>Măsurarea ${i + 1}: <b><i>P</i> ≈ ${fx(r.u * r.i, 2)}&nbsp;W; <i>L</i> ≈ ${fx(r.u * r.i * 86400, 0)}&nbsp;J = ${fx(r.u * r.i * 0.024, 4)}&nbsp;kWh; <i>p</i> ≈ ${fx(r.u * r.i * 0.072, 3)}&nbsp;lei</b></p>`).join("") +
          `<p class="small">Puterea becului crește când curentul prin el crește: mutând cursorul spre capăt, rezistența reostatului crește, iar curentul și puterea scad.</p>`;
      }
      h += `</div>`;
      if (id === "lab5" || st.vazut) h += `<label><b>Concluzia ta</b> (ce ai determinat, cum depinde rezultatul de poziția cursorului, ce ar micșora erorile)</label><textarea data-k="co">${(st.concluzie || "").replace(/</g, "&lt;")}</textarea>
        <div class="acts"><button class="btn warm" data-k="sv">Salvează lucrarea</button><span data-k="sm" class="small">${st.gata ? "Lucrarea este salvată ca realizată." : ""}</span></div>`;
    }
    h += `</div>`;
    zona.innerHTML = h;
    zona.querySelectorAll("[data-v]").forEach((i) => i.oninput = () => { st.v[i.dataset.v] = i.value; });
    const b = (k) => zona.querySelector(`[data-k="${k}"]`);
    if (b("v")) b("v").onclick = () => { FIZ8.salveaza(); tabel(); };
    if (b("g")) b("g").onclick = () => { st.rows = []; st.v = {}; st.gata = false; st.vazut = false; if (id === "lab4") st.R = Math.round((8 + Math.random() * 7) * 10) / 10; FIZ8.salveaza(); tabel(); };
    b("pf").onclick = () => {
      rows.forEach((r, i) => cfg.cols.forEach((cc) => st.v[cc.k + i] = fmt(cc.v(r), 4)));
      if (id === "lab4" && rows.length === 3) st.v.mR = fmt(Rm, 3);
      tabel();
    };
    if (b("mm")) b("mm").onclick = () => { st.vazut = true; FIZ8.salveaza(); tabel(); };
    if (b("co")) b("co").oninput = (e) => { st.concluzie = e.target.value; };
    if (b("sv")) b("sv").onclick = () => {
      const m = b("sm");
      if ((st.concluzie || "").trim().length < 15) { m.textContent = "Scrie mai întâi o concluzie de cel puțin o propoziție."; return; }
      st.gata = true; FIZ8.salveaza(); m.textContent = FIZ8.prof() ? "În regimul profesor lucrarea nu se salvează." : "Lucrarea este salvată ca realizată.";
      extra && extra.gata && extra.gata();
    };
  }
  tabel();
  manevre(P, ctl, [{ k: "c", at: () => [180 + 150 * c, 30], pune: (X) => (X - 180) / 150 }, { apasa: "k", at: () => [170, 266], et: "întrerupătorul", zona: (X, Y) => X > 140 && X < 200 && Y > 210 }, { apasa: "a", at: () => [616, 280], et: "înregistrează", ep: "s" }]);
  return bucla(P.c, () => {
    const x = P.x; fond3(x, 300); const s = stare(), r = citire();
    firF(x, 80, 60, 80, 138); firF(x, 80, 162, 80, 240); sursa(x, C, 80, 150, fx(E, 1) + " V");
    firF(x, 80, 60, 580, 60); firF(x, 580, 60, 580, 240); firF(x, 580, 240, 190, 240); firF(x, 150, 240, 80, 240);
    intrF(x, 170, 240, inchis);
    /* reostatul pe latura de sus */
    const x0 = 180, x1 = 330;
    reostatF(x, x0, x1, 60, c); text(x, "reostat", (x0 + x1) / 2, 104, "#dbe6fa", "center", "600 12px Inter, sans-serif");
    /* consumatorul și aparatele */
    if (id === "lab4") rezistorC(x, C, 450, 60, false, "R"); else becC(x, C, 450, 60, 18, Math.min(1, s.u * s.i / 1.8));
    linie(x, 410, 60, 410, 140, C.acc, 1.5, true); linie(x, 490, 60, 490, 140, C.acc, 1.5, true); linie(x, 410, 140, 490, 140, C.acc, 1.5, true);
    aparat(x, C, 450, 140, "V", fx(r.u, 2) + " V", 0, 38);
    aparat(x, C, 580, 160, "A", fx(r.i, 2) + " A", -62, 0);
  });
}
S.lab4 = (el, extra) => labCircuit(el, extra, "lab4");
S.lab5 = (el, extra) => labCircuit(el, extra, "lab5");

/* ---------- Desene pentru cardurile temelor capitolului III ---------- */
const artaC2 = S.arta;
S.arta = (c, tip, k) => {
  const r = artaC2(c, tip, k);
  if (!["volt", "curent", "rezistor", "ohm", "bec", "tem"].includes(tip)) return r;
  const x = c.getContext("2d"), alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066", ve = "#5fe39a";
  const cerc = (cx, cy0, l, col) => { disc(x, cx, cy0, 18, "#eef4ff"); x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy0, 18, 0, PI2); x.stroke(); text(x, l, cx, cy0 + 7, "#0b1a38", "center", "800 18px Inter, sans-serif"); };
  if (tip === "volt") {
    x.strokeStyle = cy; x.lineWidth = 3; x.strokeRect(60, 40, 200, 100); cerc(160, 40, "V", or);
    linie(x, 150, 132, 150, 148, alb, 3); linie(x, 166, 126, 166, 154, alb, 3); disc(x, 60, 90, 14, "#ffe27a");
  } else if (tip === "curent") {
    x.fillStyle = sl; x.fillRect(40, 70, 240, 40);
    for (let i = 0; i < 9; i++) disc(x, 60 + i * 26, 82 + (i % 2) * 16, 5, "#5ab4ff");
    linie(x, 70, 140, 230, 140, or, 4); x.fillStyle = or; x.beginPath(); x.moveTo(244, 140); x.lineTo(228, 131); x.lineTo(228, 149); x.fill();
    cerc(270, 40, "A", ve);
  } else if (tip === "rezistor") {
    x.strokeStyle = alb; x.lineWidth = 3; linie(x, 40, 90, 110, 90, alb, 3); linie(x, 210, 90, 280, 90, alb, 3); x.strokeRect(110, 72, 100, 36);
    for (let s = 120; s < 205; s += 9) linie(x, s, 72, s + 5, 108, "#b8c27a", 2);
    text(x, "R", 160, 140, or, "center", "italic 700 22px 'Times New Roman', serif");
  } else if (tip === "ohm") {
    linie(x, 50, 150, 280, 150, sl, 2); linie(x, 50, 150, 50, 20, sl, 2);
    [[cy, 1.5], [ve, 0.8], [or, 0.45]].forEach(([col, s]) => linie(x, 50, 150, 50 + 220, 150 - 220 * s * 0.55, col, 3));
    text(x, "I = U/R", 210, 40, alb, "center", "italic 700 20px 'Times New Roman', serif");
  } else if (tip === "bec") {
    const g = x.createRadialGradient(160, 80, 4, 160, 80, 80); g.addColorStop(0, "rgba(255,226,122,.9)"); g.addColorStop(1, "rgba(255,226,122,0)"); x.fillStyle = g; x.fillRect(60, 0, 200, 170);
    x.strokeStyle = alb; x.lineWidth = 3; x.beginPath(); x.arc(160, 76, 38, 0.75 * Math.PI, 0.25 * Math.PI); x.stroke();
    x.fillStyle = "#9fb3d1"; x.fillRect(142, 112, 36, 28); linie(x, 148, 90, 172, 90, or, 3);
  } else if (tip === "tem") {
    x.strokeStyle = sl; x.setLineDash([6, 6]); x.lineWidth = 2; x.strokeRect(40, 50, 90, 90); x.setLineDash([]);
    linie(x, 70, 84, 100, 84, alb, 3); linie(x, 78, 98, 92, 98, alb, 6); x.strokeStyle = cy; x.lineWidth = 3; x.strokeRect(76, 112, 18, 22);
    x.strokeStyle = cy; x.strokeRect(130, 30, 150, 120); x.strokeStyle = or; x.lineWidth = 3; x.strokeRect(266, 70, 28, 44);
    text(x, "ℰ", 85, 44, or, "center", "italic 700 20px 'Times New Roman', serif");
  }
  return r;
};


/* ====================== Capitolul IV. Efectul magnetic al curentului electric ====================== */
const RN4 = "#ff6b6b", BS4 = "#4f8dff";
/* Acul magnetic pe pânză: unghiul a (radiani, coordonatele pânzei) este sensul polului nord */
function acMag(x, cx, cy, a, L = 18) {
  const dx = Math.cos(a), dy = Math.sin(a), w = L * 0.3, px = -dy * w, py = dx * w;
  x.fillStyle = RN4; x.beginPath(); x.moveTo(cx + dx * L, cy + dy * L); x.lineTo(cx + px, cy + py); x.lineTo(cx - px, cy - py); x.fill();
  x.fillStyle = "#dbe4f3"; x.beginPath(); x.moveTo(cx - dx * L, cy - dy * L); x.lineTo(cx + px, cy + py); x.lineTo(cx - px, cy - py); x.fill();
  disc(x, cx, cy, 2.5, "#0b1a38");
}
/* Conductor perpendicular pe pânză: s = +1 curent spre noi (⊙), −1 de la noi (⊗), 0 fără curent */
function firSec(x, C, cx, cy, s, r = 13) {
  disc(x, cx, cy, r + 2, "rgba(5,14,40,.65)"); disc(x, cx, cy, r, "#b33a1e"); disc(x, cx, cy, r - 1.5, "#8c2510");
  const g = x.createRadialGradient(cx - r * .3, cy - r * .35, 1, cx, cy, r * .8); g.addColorStop(0, "#ffe0c4"); g.addColorStop(.45, "#e08a4e"); g.addColorStop(1, "#8a4418"); disc(x, cx, cy, r * .78, g);
  if (s > 0) { disc(x, cx, cy, r * .3, "#fff"); disc(x, cx, cy, r * .22, "#10203f"); }
  else if (s < 0) { const d = r * .46; linie(x, cx - d, cy - d, cx + d, cy + d, "#fff", 5); linie(x, cx - d, cy + d, cx + d, cy - d, "#fff", 5); linie(x, cx - d, cy - d, cx + d, cy + d, "#10203f", 3); linie(x, cx - d, cy + d, cx + d, cy - d, "#10203f", 3); }
}
/* Săgeată (vârf) mică, pentru liniile de câmp */
function varfC(x, px, py, a, col, s = 8) {
  x.fillStyle = col; x.beginPath(); x.moveTo(px + s * Math.cos(a), py + s * Math.sin(a));
  x.lineTo(px + s * Math.cos(a + 2.5), py + s * Math.sin(a + 2.5)); x.lineTo(px + s * Math.cos(a - 2.5), py + s * Math.sin(a - 2.5)); x.fill();
}
const rotCatre = (a, b, k) => { let d = b - a; while (d > Math.PI) d -= PI2; while (d < -Math.PI) d += PI2; return a + d * k; };

/* ---------- Experimentul lui Oersted: acele magnetice în jurul unui conductor (4.1) ---------- */
S.oersted = (el) => {
  const C = culori(), box = cutie(el, "Simulare: acele magnetice în jurul unui conductor cu curent");
  indemn(box, "Conductorul este perpendicular pe ecran. Pornește curentul, schimbă-i sensul și mărește-l. Urmărește acele magnetice.");
  const P = panza(box, 640, 320, "Un conductor perpendicular pe ecran, înconjurat de ace magnetice");
  const ctl = controale(box, `<label>Curentul <select data-k="s"><option value="0">oprit</option><option value="1" selected>spre noi (⊙)</option><option value="-1">de la noi (⊗)</option></select></label>
    <label>Intensitatea <input type="range" min="0.5" max="10" step="0.5" value="5" data-k="i"></label>
    <label><input type="checkbox" data-k="l" checked> liniile de câmp</label>`);
  const R = afisaj(box, [["i", "Intensitatea curentului"], ["s", "Liniile de câmp, privite de noi"]]);
  let s = 1, I = 5, lin = true, faza = 0;
  ctl.querySelector('[data-k="s"]').onchange = (e) => { s = +e.target.value; };
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  ctl.querySelector('[data-k="l"]').onchange = (e) => { lin = e.target.checked; };
  const cx = 320, cy = 165, ace = [];
  [[70, 8], [125, 12]].forEach(([r, n]) => { for (let j = 0; j < n; j++) { const t = j * PI2 / n + (r > 100 ? 0.26 : 0); ace.push({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t), a: -Math.PI / 2 }); } });
  manevre(P, ctl, [{ next: "s", at: () => [24, 24], et: "schimbă curentul", zona: (X, Y) => Math.hypot(X - 320, Y - 165) < 34 }, { apasa: "l", at: () => [24, 52], et: "liniile de câmp" }, { k: "i", sina: [24, 296, 150, 296], et: "intensitatea", el: [87, 274, "center"] }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 320); faza += dt * I;
    sageata(x, 600, 60, 600, 18, "#dbe6fa", 3); textF(x, "nord", 590, 44, "#dbe6fa", "right", "700 12px Inter, sans-serif");
    if (s && lin) [45, 100, 150].forEach((r) => {
      x.strokeStyle = "rgba(110,220,250,.2)"; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.stroke(); x.strokeStyle = "rgba(130,228,252,.85)"; x.lineWidth = 1.8; x.beginPath(); x.arc(cx, cy, r, 0, PI2); x.stroke();
    });
    firSec(x, C, cx, cy, s, 19);
    ace.forEach((p) => {
      const dx = p.x - cx, dy = p.y - cy, r = Math.hypot(dx, dy), b = s ? 60 * I / r : 0;
      /* câmpul conductorului (tangent la cerc) + câmpul Pământului (în sus, mărime 1) */
      const tx = s > 0 ? dy / r : -dy / r, ty = s > 0 ? -dx / r : dx / r;
      const bx = b * tx, by = b * ty - 1;
      p.a = rotCatre(p.a, Math.atan2(by, bx), Math.min(1, dt * 6));
      busF(x, p.x, p.y, p.a, 18);
    });
    if (s && lin) [45, 100, 150].forEach((r) => { for (let k = 0; k < 4; k++) { const t = k * Math.PI / 2 + (s > 0 ? -1 : 1) * (faza * 0.15 % (Math.PI / 2)) + 0.4, a = s > 0 ? t - Math.PI / 2 : t + Math.PI / 2; varfC(x, cx + r * Math.cos(t), cy + r * Math.sin(t), a, "#7ee7ff", 9); } });
    R.i.textContent = s ? fx(I, 1) + " A" : "0 A";
    R.s.textContent = !s ? "nu există câmp al curentului" : s > 0 ? "în sens opus acelor de ceasornic" : "în sensul acelor de ceasornic";
  });
};

/* ---------- Polii unei bobine parcurse de curent (4.1) ---------- */
S.solenoid = (el) => {
  const C = culori(), box = cutie(el, "Simulare: polii unei bobine parcurse de curent");
  indemn(box, "Întoarce bateria și urmărește sensul curentului în spire, polii bobinei și acele magnetice.");
  const P = panza(box, 640, 300, "O bobină legată la o baterie, cu ace magnetice la capete și deasupra");
  const ctl = controale(box, `<label><input type="checkbox" data-k="b"> întoarce bateria</label>
    <label><input type="checkbox" data-k="k" checked> întrerupătorul închis</label>
    <label><input type="checkbox" data-k="l" checked> liniile de câmp</label>`);
  const R = afisaj(box, [["c", "Curentul în spirele din față"], ["n", "Polul nord al bobinei"]]);
  let inv = false, on = true, lin = true, faza = 0;
  ctl.querySelector('[data-k="b"]').onchange = (e) => { inv = e.target.checked; };
  ctl.querySelector('[data-k="k"]').onchange = (e) => { on = e.target.checked; };
  ctl.querySelector('[data-k="l"]').onchange = (e) => { lin = e.target.checked; };
  const x0 = 200, x1 = 440, cy = 120, Rb = 46, ns = 10;
  const ace = [{ x: 120, y: cy, a: -Math.PI / 2 }, { x: 520, y: cy, a: -Math.PI / 2 }, { x: 320, y: 40, a: -Math.PI / 2 }];
  manevre(P, ctl, [{ apasa: "b", at: () => [24, 22], et: "întoarce bateria", zona: (X, Y) => X > 290 && X < 350 && Y > 226 }, { apasa: "k", at: () => [24, 50], et: "întrerupătorul", zona: (X, Y) => X > 362 && X < 412 && Y > 226 }, { apasa: "l", at: () => [24, 78], et: "liniile de câmp" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 300); faza += dt * 40;
    /* d = +1: curentul intră prin capătul stâng, iar în spirele din față merge în jos; polul nord este în dreapta */
    const d = on ? (inv ? -1 : 1) : 0, sx = (i) => x0 + 10 + i * (x1 - x0 - 20) / (ns - 1);
    for (let i = 0; i < ns; i++) { const L = []; for (let q = 0; q <= 16; q++) { const u = q / 16; L.push([sx(i) - 6 + 4 * u * (1 - u) * 16, cy - Rb + 2 * Rb * u]); } funie(x, L, 4, "#6d3214", "#a5602f"); }
    cutieF(x, x0 - 12, cy - Rb + 3, x1 - x0 + 24, 2 * Rb - 6, 10, grad3(x, 0, cy - Rb, 0, cy + Rb, [["rgba(255,255,255,.35)", 0], ["rgba(200,225,255,.10)", .3], ["rgba(200,225,255,.06)", .75], ["rgba(255,255,255,.22)", 1]]), "rgba(225,238,255,.6)");
    if (d && lin) {
      [-24, -8, 8, 24].forEach((o) => { linie(x, x0 - 10, cy + o, x1 + 10, cy + o, "rgba(130,228,252,.85)", 1.8); varfC(x, 320 + ((faza % 40) - 20) * d, cy + o, d > 0 ? 0 : Math.PI, "#7ee7ff", 8); });
      [70, 100].forEach((h) => [-1, 1].forEach((sg) => {
        x.strokeStyle = "rgba(130,228,252,.65)"; x.lineWidth = 1.8; x.beginPath(); x.ellipse(320, cy, (x1 - x0) / 2 + 26, h, 0, sg < 0 ? Math.PI : 0, sg < 0 ? PI2 : Math.PI); x.stroke();
        varfC(x, 320, cy + sg * h, d > 0 ? Math.PI : 0, "#7ee7ff", 8);
      }));
    }
    /* circuitul: capătul stâng și cel drept coboară la baterie */
    firF(x, x0 + 4, cy + Rb, x0 + 4, 256); firF(x, x1 - 16, cy + Rb, x1 - 16, 256); firF(x, x0 + 4, 256, 272, 256); firF(x, 344, 256, x1 - 16, 256);
    for (let i = 0; i < ns; i++) {
      const L = []; for (let q = 0; q <= 16; q++) { const u = q / 16; L.push([sx(i) - 6 - 4 * u * (1 - u) * 8, cy - Rb + 2 * Rb * u]); } funie(x, L, 6, "#c46a35", "#ffd0a8");
      if (d && i % 3 === 1) varfC(x, sx(i) - 14, cy + 6 * d, d > 0 ? Math.PI / 2 : -Math.PI / 2, CUR, 11);
    }
    if (d) { textF(x, d > 0 ? "S" : "N", x0 - 36, cy + 9, d > 0 ? "#8fb6ff" : "#ff8f86", "center", "900 28px Inter, sans-serif"); textF(x, d > 0 ? "N" : "S", x1 + 36, cy + 9, d > 0 ? "#ff8f86" : "#8fb6ff", "center", "900 28px Inter, sans-serif"); }
    /* bateria culcată: „+” la stânga, iar întoarsă la dreapta */
    x.save(); x.translate(308, 256); x.rotate(inv ? Math.PI / 2 : -Math.PI / 2); x.scale(.84, .84); sursa(x, C, 0, 0, ""); x.restore(); textF(x, "+", inv ? 350 : 266, 246, "#ffc98f", "center", "900 17px Inter, sans-serif"); textF(x, "−", inv ? 266 : 350, 246, "#a9c8ff", "center", "900 17px Inter, sans-serif");
    intrF(x, 388, 256, on);
    /* acele: în exterior, pe axă câmpul are sensul celui din interior; deasupra bobinei, sens opus */
    ace.forEach((p, j) => {
      const tinta = !d ? -Math.PI / 2 : (j < 2 ? (d > 0 ? 0 : Math.PI) : (d > 0 ? Math.PI : 0));
      p.a = rotCatre(p.a, tinta, Math.min(1, dt * 5)); busF(x, p.x, j === 2 ? 24 : p.y, p.a, 22);
    });
    R.c.textContent = !d ? "nu trece curent" : d > 0 ? "în jos" : "în sus";
    R.n.textContent = !d ? "—" : d > 0 ? "capătul drept" : "capătul stâng";
  });
};

/* ---------- Forța de atracție a electromagnetului (4.2) ---------- */
S.electromagnet = (el) => {
  const C = culori(), box = cutie(el, "Simulare: de ce depinde forța de atracție a electromagnetului");
  indemn(box, "Alege numărul de spire, intensitatea curentului și dacă bobina are miez. Numără agrafele ridicate.");
  const P = panza(box, 640, 300, "Un electromagnet vertical care ține un lanț de agrafe");
  const ctl = controale(box, `<label>Numărul de spire <select data-k="n"><option value="50">50</option><option value="100">100</option><option value="200" selected>200</option><option value="400">400</option></select></label>
    <label>Intensitatea <input type="range" min="0" max="2" step="0.1" value="1" data-k="i"></label>
    <label><input type="checkbox" data-k="m" checked> miez de fier</label>`);
  const R = afisaj(box, [["n", "Numărul de spire"], ["i", "Intensitatea curentului"], ["a", "Agrafe ridicate"]]);
  let n = 200, I = 1, miez = true, k = 0;
  ctl.querySelector('[data-k="n"]').onchange = (e) => { n = +e.target.value; };
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  ctl.querySelector('[data-k="m"]').onchange = (e) => { miez = e.target.checked; };
  manevre(P, ctl, [{ next: "n", at: () => [24, 24], et: "alte spire" }, { apasa: "m", at: () => [24, 52], et: "miez de fier" }, { k: "i", sina: [430, 130, 600, 130], et: "intensitatea", el: [515, 108, "center"] }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 300); acopera(x, "birou8", 0, 262, 640, 38, .7); linie(x, 0, 262, 640, 262, "rgba(255,225,180,.6)", 1.5);
    /* model simplificat: numărul de agrafe crește cu produsul n·I; fără miez, câmpul e mult mai slab */
    const agr = Math.min(14, Math.floor(n * I * (miez ? 1 : 0.03) / 30));
    k += (agr - k) * Math.min(1, dt * 4);
    const cx = 220, top = 30, h = 120;
    cutieF(x, cx - 9, 0, 18, top + 2, 2, metal(x, cx - 9, 0, cx + 9, 0, "fonta"));
    firF(x, cx + 30, top + 8, 340, top + 8, "#e0574a"); firF(x, cx + 30, top + h, 340, top + h, "#5b93e6"); firF(x, 340, top + 8, 340, 50, "#e0574a"); firF(x, 340, top + h, 340, 122, "#5b93e6"); sursa(x, C, 340, 88, "");
    if (miez) cutieF(x, cx - 16, top - 6, 32, h + 22, 3, metal(x, cx - 16, 0, cx + 16, 0), "rgba(5,14,40,.7)");
    else { x.strokeStyle = "rgba(220,232,255,.7)"; x.setLineDash([4, 4]); x.strokeRect(cx - 14, top, 28, h + 16); x.setLineDash([]); }
    const sp = Math.max(6, Math.min(24, n / 16)), gs = Math.min(9, (h - 4) / sp);
    cutieF(x, cx - 36, top - 2, 72, 6, 2, "#171c27"); cutieF(x, cx - 36, top + h + 1, 72, 6, 2, "#171c27");
    for (let j = 0; j < sp; j++) { const y = top + 8 + j * (h - 8) / sp; cutieF(x, cx - 31, y - gs / 2 + 1, 62, gs - .6, gs / 2, metal(x, cx - 31, 0, cx + 31, 0, "cupru")); linie(x, cx - 26, y - gs * .2, cx + 24, y - gs * .2 + 1, "rgba(255,235,210,.35)", 1); }
    if (I > 0 && miez) { const g = x.createRadialGradient(cx, top + h + 18, 2, cx, top + h + 18, 24 + n * I / 8); g.addColorStop(0, "rgba(120,220,255,.32)"); g.addColorStop(1, "rgba(120,220,255,0)"); x.fillStyle = g; x.fillRect(cx - 90, top + h - 40, 180, 130); }
    /* agrafele: lanțuri sub capătul electromagnetului; când n·I scade, cele de jos cad pe masă */
    const yb = top + h + 16, ka = Math.round(k);
    for (let j = 0; j < ka; j++) { const c = j % 3 - 1; agrafaF(x, cx + c * 12, yb + 9 + Math.floor(j / 3) * 14, .12 * Math.sin(j * 2.3), 1.15); }
    for (let j = 0; j < 14 - ka; j++) agrafaF(x, 90 + (j % 7) * 20, 276 + Math.floor(j / 7) * 11, 1.2 + (j * 1.7) % 1.2, 1.15);
    textF(x, "agrafe pe masă", 80, 256, "#dbe6fa", "left", "700 12px Inter, sans-serif");
    textF(x, "Model simplificat: arată doar cum crește forța.", 620, 22, "#cfdcf5", "right", "600 12px Inter, sans-serif");
    R.n.textContent = String(n); R.i.textContent = fx(I, 1) + " A"; R.a.textContent = agr >= 14 ? "toate (14)" : String(agr);
  });
};

/* ---------- Forța electromagnetică: conductor între polii unui magnet (4.3) ---------- */
S.forta = (el) => {
  const C = culori(), box = cutie(el, "Simulare: forța electromagnetică asupra unui conductor cu curent");
  indemn(box, "Conductorul este perpendicular pe ecran. Schimbă sensul curentului, întoarce magnetul și modifică B, I și l. Verifică sensul forței cu regula mâinii stângi.");
  const P = panza(box, 640, 300, "Un conductor perpendicular pe ecran, între polul nord și polul sud ai unui magnet");
  const ctl = controale(box, `<label>Curentul <select data-k="s"><option value="1">spre noi (⊙)</option><option value="-1">de la noi (⊗)</option></select></label>
    <label><input type="checkbox" data-k="m"> întoarce magnetul</label>
    <label>Inducția B <input type="range" min="0.1" max="1" step="0.05" value="0.4" data-k="b"></label>
    <label>Intensitatea I <input type="range" min="0" max="10" step="0.5" value="5" data-k="i"></label>
    <label>Lungimea l <input type="range" min="5" max="50" step="5" value="20" data-k="l"></label>`);
  const R = afisaj(box, [["b", "Inducția B"], ["i", "Intensitatea I"], ["l", "Lungimea l"], ["f", "Forța F = B · I · l"], ["d", "Sensul forței"]]);
  let s = 1, inv = false, B = 0.4, I = 5, L = 20, dx = 0;
  ctl.querySelector('[data-k="s"]').onchange = (e) => { s = +e.target.value; };
  ctl.querySelector('[data-k="m"]').onchange = (e) => { inv = e.target.checked; };
  ctl.querySelector('[data-k="b"]').oninput = (e) => { B = +e.target.value; };
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  ctl.querySelector('[data-k="l"]').oninput = (e) => { L = +e.target.value; };
  manevre(P, ctl, [{ next: "s", at: () => [446, 30], et: "schimbă curentul", zona: (X, Y) => Math.hypot(X - 280 - dx, Y - 150) < 28 }, { apasa: "m", at: () => [446, 58], et: "întoarce magnetul", zona: (X, Y) => X > 140 && X < 420 && (Y < 64 || Y > 236) }, { k: "b", sina: [20, 90, 120, 90], et: "B, T", el: [70, 72, "center"] }, { k: "i", sina: [20, 200, 120, 200], et: "I, A", el: [70, 182, "center"] }, { k: "l", sina: [20, 262, 120, 262], et: "l, cm", el: [70, 244, "center"] }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 300);
    /* polul N sus (B în jos) sau, întors, polul N jos (B în sus) */
    const sb = inv ? -1 : 1, F = B * I * L / 100, sf = F > 0 ? s * sb : 0;
    polF(x, 140, 16, 280, 48, !inv, inv ? "S" : "N"); polF(x, 140, 236, 280, 48, inv, inv ? "N" : "S");
    const al = 0.35 + 0.6 * B, nl = 3 + Math.round(B * 5);
    for (let q = 0; q < nl; q++) { const lx = 156 + q * 248 / (nl - 1); linie(x, lx, 68, lx, 232, `rgba(130,228,252,${al})`, 1.8); varfC(x, lx, sb > 0 ? 206 : 94, sb > 0 ? Math.PI / 2 : -Math.PI / 2, "#7ee7ff", 8); }
    textF(x, "B", 172, 112, "#7ee7ff", "center", "italic 700 20px 'Times New Roman', serif");
    /* conductorul se deplasează puțin în sensul forței (ca un leagăn) */
    dx += (sf * Math.min(40, F * 60) - dx) * Math.min(1, dt * 3);
    firSec(x, C, 280 + dx, 150, I > 0 ? s : 0, 18);
    if (F > 0.0001) {
      const lg = Math.max(26, Math.min(170, F * 160)), x1 = 280 + dx + sf * (22 + lg);
      sageata(x, 280 + dx + sf * 22, 150, x1 + sf * 2, 150, "rgba(5,14,40,.65)", 9); sageata(x, 280 + dx + sf * 22, 150, x1, 150, "#ff9a4d", 5.5);
      textF(x, "F", x1 + sf * 4, 134, "#ffb77d", "center", "italic 700 22px 'Times New Roman', serif");
    }
    textF(x, "vedere din față", 620, 292, "#cfdcf5", "right", "600 12px Inter, sans-serif");
    R.b.textContent = fx(B, 2) + " T"; R.i.textContent = fx(I, 1) + " A"; R.l.textContent = fx(L / 100, 2) + " m";
    R.f.textContent = fx(F, 3) + " N"; R.d.textContent = !(F > 0) ? "—" : sf > 0 ? "spre dreapta" : "spre stânga";
  });
};

/* ---------- Motorul electric de curent continuu (4.4) ---------- */
S.motorElectric = (el) => {
  const C = culori(), box = cutie(el, "Simulare: modelul motorului electric de curent continuu");
  indemn(box, "Pornește curentul. Scoate colectorul și vezi ce se întâmplă. Schimbă sensul curentului și intensitatea lui.");
  const P = panza(box, 640, 320, "Cadrul unui motor electric, văzut de-a lungul axului, între polii unui magnet");
  const ctl = controale(box, `<label><input type="checkbox" data-k="k"> pornește curentul</label>
    <label><input type="checkbox" data-k="c" checked> cu colector</label>
    <label><input type="checkbox" data-k="b"> întoarce bateria</label>
    <label>Intensitatea <input type="range" min="0.5" max="3" step="0.1" value="1.5" data-k="i"></label>`);
  const R = afisaj(box, [["r", "Rotația"], ["v", "Viteza de rotație"], ["s", "Curentul în laturile cadrului"]]);
  let on = false, col = true, inv = false, I = 1.5, phi = 0.9, w = 0;
  ctl.querySelector('[data-k="k"]').onchange = (e) => { on = e.target.checked; };
  ctl.querySelector('[data-k="c"]').onchange = (e) => { col = e.target.checked; };
  ctl.querySelector('[data-k="b"]').onchange = (e) => { inv = e.target.checked; };
  ctl.querySelector('[data-k="i"]').oninput = (e) => { I = +e.target.value; };
  const cx = 320, cy = 150, Rr = 80;
  manevre(P, ctl, [{ dir: "o", at: () => [320 + 80 * Math.cos(phi), 150 - 80 * Math.sin(phi)], zona: (X, Y) => Math.hypot(X - 320, Y - 150) < 100, start: (X, Y) => phi - Math.atan2(150 - Y, X - 320), muta: (X, Y, a) => { phi = Math.atan2(150 - a.Y, a.X - 320) + a.o; w = 0; } }, { apasa: "k", at: () => [24, 290], et: "întrerupătorul", zona: (X, Y) => X > 340 && X < 384 && Y > 274 }, { apasa: "b", at: () => [616, 290], et: "întoarce bateria", ep: "s", zona: (X, Y) => X > 300 && X < 338 && Y > 274 }, { k: "i", sina: [24, 20, 150, 20], et: "intensitatea", el: [164, 25, "left"] }, { apasa: "c", at: () => [616, 20], et: "cu / fără colector", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fond3(x, 320);
    /* phi: unghiul laturii A, în sens matematic (opus acelor de ceasornic), măsurat de la dreapta.
       B este îndreptat spre dreapta (N stânga, S dreapta). Peria din dreapta este legată la „+”.
       sA = +1: curentul prin latura A vine spre noi (⊙); sA = −1: merge de la noi (⊗). */
    const d = inv ? -1 : 1, cA = Math.cos(phi);
    let sA = 0;
    if (on) sA = col ? (cA >= 0 ? -d : d) : -d;
    /* momentul forțelor (sens matematic): latura cu ⊙ este împinsă în sus, cea cu ⊗ în jos */
    const tau = on ? 2 * I * sA * cA * 6 : 0;
    w += (tau - 1.2 * w) * dt; phi += w * dt;
    polF(x, 100, 40, 70, 220, true, "N"); polF(x, 470, 40, 70, 220, false, "S");
    [80, 120, 180, 220].forEach((y) => { linie(x, 172, y, 468, y, "rgba(130,228,252,.5)", 1.6); varfC(x, 455, y, 0, "#7ee7ff", 8); });
    /* circuitul: periile de grafit, firele, bateria și întrerupătorul */
    firF(x, cx - 41, cy, cx - 60, cy); firF(x, cx - 60, cy, cx - 60, 296); firF(x, cx + 42, cy, cx + 60, cy); firF(x, cx + 60, cy, cx + 60, 296); firF(x, cx - 60, 296, cx - 40, 296); firF(x, cx + 14, 296, cx + 60, 296);
    x.save(); x.translate(cx - 14, 296); x.rotate(inv ? -Math.PI / 2 : Math.PI / 2); x.scale(.62, .62); sursa(x, C, 0, 0, ""); x.restore(); textF(x, "+", inv ? cx - 44 : cx + 17, 284, "#ffc98f", "center", "900 15px Inter, sans-serif");
    x.save(); x.translate(cx + 39, 296); x.scale(.72, .72); intrF(x, 0, 0, on); x.restore();
    /* cadrul: latura A și latura B, unite prin mai multe spire de cupru */
    const ax = cx + Rr * Math.cos(phi), ay = cy - Rr * Math.sin(phi), bx = cx - Rr * Math.cos(phi), by = cy + Rr * Math.sin(phi);
    [-4, 0, 4].forEach((q) => funie(x, [[ax + q * Math.sin(phi), ay + q * Math.cos(phi)], [bx + q * Math.sin(phi), by + q * Math.cos(phi)]], 4, "#c46a35", "#ffd0a8"));
    /* colectorul: semiinelul A este centrat pe direcția laturii A; periile stau în stânga și în dreapta */
    const inel = (a, b, c) => { x.lineWidth = 11; x.strokeStyle = "rgba(5,14,40,.7)"; x.beginPath(); x.arc(cx, cy, 21, a, b); x.stroke(); x.lineWidth = 8.5; x.strokeStyle = c; x.beginPath(); x.arc(cx, cy, 21, a, b); x.stroke(); x.lineWidth = 2; x.strokeStyle = "rgba(255,245,215,.6)"; x.beginPath(); x.arc(cx, cy, 23, a, b); x.stroke(); };
    if (col) { inel(-phi - Math.PI / 2 + 0.15, -phi + Math.PI / 2 - 0.15, "#e0a63a"); inel(-phi + Math.PI / 2 + 0.15, -phi + 1.5 * Math.PI - 0.15, "#a8701c"); } else inel(0, PI2, "#e0a63a");
    disc(x, cx, cy, 13, metal(x, cx - 13, cy - 13, cx + 13, cy + 13)); disc(x, cx, cy, 3, "#20262f");
    [[cx - 42], [cx + 27]].forEach(([X]) => cutieF(x, X, cy - 7, 15, 14, 2, grad3(x, 0, cy - 7, 0, cy + 7, [["#6c7482", 0], ["#22272f", 1]]), "rgba(5,14,40,.8)"));
    firSec(x, C, ax, ay, sA, 16); firSec(x, C, bx, by, -sA, 16);
    textF(x, "A", ax + 20, ay - 16, "#ffc98f", "center", "800 15px Inter, sans-serif");
    if (on) {
      const L = 26 + 14 * I;
      [[ax, ay, sA], [bx, by, -sA]].forEach(([px, py, ss]) => { const y1 = py - ss * (18 + L); sageata(x, px, py - ss * 18, px, y1 - ss * 2, "rgba(5,14,40,.65)", 8); sageata(x, px, py - ss * 18, px, y1, "#ff9a4d", 5); });
    }
    const rpm = Math.abs(w) * 60 / PI2;
    R.r.textContent = rpm < 3 ? (on ? "cadrul se oprește în poziția de echilibru" : "oprit") : w < 0 ? "în sensul acelor de ceasornic" : "în sens opus acelor de ceasornic";
    R.v.textContent = rpm < 3 ? "0" : fx(rpm, 0) + " rot/min";
    R.s.textContent = !on ? "nu trece curent" : col ? "se schimbă la fiecare jumătate de rotație" : "nu se schimbă";
  });
};

/* ---------- Desene pentru cardurile temelor capitolului IV ---------- */
const artaC3 = S.arta;
S.arta = (c, tip, k) => {
  const r = artaC3(c, tip, k);
  if (!["oersted", "elmag", "fem", "motorel"].includes(tip)) return r;
  const x = c.getContext("2d"), alb = "rgba(232,240,255,.92)", sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066";
  if (tip === "oersted") {
    [30, 55, 80].forEach((rr) => { x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.arc(160, 90, rr, 0, PI2); x.stroke(); });
    disc(x, 160, 90, 12, "#2b3d5e"); disc(x, 160, 90, 4, alb);
    acMag(x, 215, 90, -Math.PI / 2, 16); acMag(x, 105, 90, Math.PI / 2, 16);
  } else if (tip === "elmag") {
    x.fillStyle = "#94a3b8"; x.fillRect(140, 20, 40, 110);
    for (let y = 30; y < 120; y += 10) { x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.ellipse(160, y, 32, 5, 0, 0, Math.PI); x.stroke(); }
    for (let j = 0; j < 4; j++) { x.strokeStyle = alb; x.lineWidth = 2; x.strokeRect(154, 134 + j * 9, 12, 8); }
  } else if (tip === "fem") {
    x.fillStyle = RN4; x.fillRect(60, 20, 200, 30); x.fillStyle = BS4; x.fillRect(60, 130, 200, 30);
    [90, 230].forEach((lx) => linie(x, lx, 52, lx, 128, cy, 2));
    disc(x, 160, 90, 13, "#2b3d5e"); disc(x, 160, 90, 4, alb); linie(x, 178, 90, 240, 90, or, 4); varfC(x, 244, 90, 0, or, 12);
  } else if (tip === "motorel") {
    x.fillStyle = RN4; x.fillRect(40, 30, 40, 120); x.fillStyle = BS4; x.fillRect(240, 30, 40, 120);
    linie(x, 110, 120, 210, 60, or, 5); disc(x, 110, 120, 10, "#2b3d5e"); disc(x, 210, 60, 10, "#2b3d5e"); disc(x, 160, 90, 14, "#f59e0b"); disc(x, 160, 90, 4, "#0b1a38");
    x.strokeStyle = alb; x.lineWidth = 2; x.beginPath(); x.arc(160, 90, 62, -2.4, -0.9); x.stroke(); varfC(x, 160 + 62 * Math.cos(-0.9), 90 + 62 * Math.sin(-0.9), 0.7, alb, 9);
  }
  return r;
};

window.SIMS = S;
}
