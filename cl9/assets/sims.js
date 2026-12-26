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
/* Cursor de sub desen legat de un obiect care se trage și cu mouse-ul: get() și set(u) lucrează cu valori de la 0 la 1 */
function cursorPoz(P, ctl, et, get, set) {
  const l = document.createElement("label"); l.innerHTML = et + ' <input type="range" min="0" max="100" step="1">'; const i = l.querySelector("input"), sinc = () => { i.value = Math.round(100 * get()); };
  l.className = "cpoz"; i.addEventListener("input", () => set(i.value / 100)); ["pointermove", "pointerup"].forEach((e) => P.c.addEventListener(e, sinc)); ctl.addEventListener("change", (e) => { if (e.target !== i) setTimeout(sinc, 0); }); ctl.appendChild(l); sinc();
}
/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  sticla12: "img/t12-sticla.webp",
  perete11: "img/t110-perete.webp",
  curte: "img/t310-curte.webp", dozim: "img/s-dozimetru.webp",
  undeRadio: "img/t34-unde.webp", satelit: "img/s-satelit.webp",
  spRadio: "img/t31-radio.webp", spMicro: "img/t33-cuptor.webp", spIr: "img/t33-termoviziune.webp", spViz: "img/t33-curcubeu.webp", spUv: "img/t33-minerale.webp", spX: "img/t33-radiografie.webp", spG: "img/t33-gama.webp",
  laser: "img/t28-cer.webp",
  bancInd: "img/s-banc-inductie.webp",
  polMagnet: "img/s-pol-magnet.webp", masaNeagra: "img/s-masa-neagra.webp",
  busola: "img/s-busola.webp", ramaLemn: "img/s-rama-lemn.webp",
  spatiu: "img/t21-spatiu.webp", masa: "img/s-masa.webp", elevB: "img/s-elev-b.webp", elevF: "img/s-elev-f.webp",
  plumb: "img/s-plumb.webp", pamant: "img/s-pamant.webp", luna: "img/s-luna.webp", soare: "img/s-soare.webp", sferaR: "img/s-sfera-r.webp", sferaA: "img/s-sfera-a.webp", sferaM: "img/s-sfera-m.webp", etalon: "img/s-etalon.webp", stativ: "img/t11-stativ.webp", bilaOtel: "img/s-bila-otel.webp",
  mercur: "img/s-mercur.webp", venus: "img/s-venus.webp", marte: "img/s-marte.webp", jupiter: "img/s-jupiter.webp", saturn: "img/s-saturn.webp", uranus: "img/s-uranus.webp", neptun: "img/s-neptun.webp"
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
    x.fillText(window.I18N.T("câmpul gravitațional"), 70, 262); x.fillText(window.I18N.T("câmpul electric"), 440, 60); x.fillText(window.I18N.T("câmpul magnetic"), 300, 470);
  };
  if (redus()) { t = 0.8; desen(); return null; }
  return bucla(c, (dt) => { t += dt; desen(); });
};

/* ---------- Legea atracției universale (tema 2.1) ---------- */
S.gravitatie = (el) => {
  const box = cutie(el, "Simulare: legea atracției universale");
  indemn(box, "Trage corpul din dreapta ca să schimbi distanța. Mărește masele cu glisoarele.");
  const P = panza(box, 640, 310, "Două corpuri care se atrag reciproc cu forțe egale și opuse");
  const r = afisaj(box, [["m1", "Masa m₁"], ["m2", "Masa m₂"], ["r", "Distanța r"], ["F", "Forța F"], ["k", "Forța față de început"]]);
  /* loc: "sala" = doi elevi, "masa" = sfere de plumb suspendate, "cer" = corpuri cerești; R = raza desenată (nu la scară) */
  const PR = [
    { m1: 50, m2: 60, r: 1, rmin: 0.4, rmax: 4, loc: "sala", i1: "elevB", i2: "elevF", R1: 26, R2: 26 },
    { m1: 158, m2: 0.73, r: 0.23, rmin: 0.1, rmax: 1, loc: "masa", i1: "plumb", i2: "plumb", R1: 40, R2: 14 },
    { m1: 6e24, m2: 7.35e22, r: 3.84e8, rmin: 1.5e8, rmax: 6e8, loc: "cer", i1: "pamant", i2: "luna", R1: 38, R2: 17 },
    { m1: 2e30, m2: 6e24, r: 1.5e11, rmin: 0.6e11, rmax: 3e11, loc: "cer", i1: "soare", i2: "pamant", R1: 44, R2: 12 }
  ];
  const ctl = controale(box, `<label>Corpurile <select data-k="p"><option value="0">doi elevi</option><option value="1">bilele de plumb ale lui Cavendish</option><option value="2">Pământul și Luna</option><option value="3">Soarele și Pământul</option></select></label>
    ${rng("k1", "Masa m₁ ×", 1, 4, 1, 1)}${rng("k2", "Masa m₂ ×", 1, 4, 1, 1)}`);
  const sel = ctl.querySelector('[data-k="p"]'), K1 = ctl.querySelector('[data-k="k1"]'), K2 = ctl.querySelector('[data-k="k2"]');
  Object.keys(FOTO).forEach(foto);
  let p = PR[0], rr = p.r;
  const X1 = 120, XMIN = 240, XMAX = 585, Y = 138, IT = "italic 700 20px 'Times New Roman', serif";
  const xDin = (v) => XMIN + (v - p.rmin) / (p.rmax - p.rmin) * (XMAX - XMIN);
  const rDin = (px) => p.rmin + (px - XMIN) / (XMAX - XMIN) * (p.rmax - p.rmin);
  sel.onchange = () => { p = PR[+sel.value]; rr = p.r; K1.value = 1; K2.value = 1; };
  tragere(P, { start: (px, py) => Math.abs(px - xDin(rr)) < 50 && py > 40, muta: (px) => { rr = rDin(Math.max(XMIN, Math.min(XMAX, px))); }, lasa: () => {} });
  /* elevii: la o masă de k ori mai mare apar k elevi unul în spatele altuia (spre exterior) */
  const elev = (x, k, X, n, s) => { const i = foto(k); if (!i) return; const h = 196, w = h * i.naturalWidth / i.naturalHeight; for (let j = n - 1; j >= 0; j--) x.drawImage(i, X - w / 2 + s * j * 15, 262 - h - j * 3, w, h); };
  const sferaF = (x, k, X, R) => { const i = foto(k); if (!i) return; const q = k === "soare" ? R * 170 / 124 : R; x.drawImage(i, X - q, Y - q, 2 * q, 2 * q); };
  cursorPoz(P, ctl, "Distanța r", () => (rr - p.rmin) / (p.rmax - p.rmin), (u) => { rr = p.rmin + u * (p.rmax - p.rmin); });
  manevre(P, ctl, [{ semn: 1, at: () => [xDin(rr), 284] }, { next: "p", at: () => [24, 24], et: "alte corpuri" }, { k: "k1", sina: [24, 240, 24, 120], et: "m₁", el: [24, 102, "center"] }, { k: "k2", sina: [616, 240, 616, 120], et: "m₂", el: [616, 102, "center"] }]);
  return bucla(P.c, () => {
    const k1 = +K1.value, k2 = +K2.value, m1 = p.m1 * k1, m2 = p.m2 * k2, F = GAM * m1 * m2 / (rr * rr), F0 = GAM * p.m1 * p.m2 / (p.r * p.r), rap = F / F0;
    ctl.querySelector('[data-v="k1"]').textContent = k1; ctl.querySelector('[data-v="k2"]').textContent = k2;
    const x = P.x, X2 = xDin(rr), R1 = p.R1 * Math.cbrt(k1), R2 = p.R2 * Math.cbrt(k2); x.clearRect(0, 0, 640, 310);
    if (p.loc === "sala") {
      let g = x.createLinearGradient(0, 0, 0, 226); g.addColorStop(0, "#cfd6dd"); g.addColorStop(1, "#e6eaee"); x.fillStyle = g; x.fillRect(0, 0, 640, 226);
      g = x.createLinearGradient(0, 226, 0, 310); g.addColorStop(0, "#a98660"); g.addColorStop(1, "#c9a57c"); x.fillStyle = g; x.fillRect(0, 226, 640, 84); x.fillStyle = "#f4f6f8"; x.fillRect(0, 216, 640, 10); x.fillStyle = "rgba(40,30,20,.28)"; x.fillRect(0, 226, 640, 2);
      for (const X of [X1, X2]) { x.fillStyle = "rgba(30,20,10,.25)"; x.beginPath(); x.ellipse(X, 262, 40, 6, 0, 0, PI2); x.fill(); }
      elev(x, p.i1, X1, k1, -1); elev(x, p.i2, X2, k2, 1);
    } else {
      const i = foto(p.loc === "masa" ? "masa" : "spatiu"); if (i) x.drawImage(i, 0, 0, 640, 360); else { x.fillStyle = "#0a1020"; x.fillRect(0, 0, 640, 310); }
      if (p.loc === "masa") for (const [X, R] of [[X1, R1], [X2, R2]]) { linie(x, X, 0, X, Y - R + 1, "#3a3f47", 2); }
      sferaF(x, p.i1, X1, R1); sferaF(x, p.i2, X2, R2);
    }
    linieF(x, X1, 284, X2, 284, "#38d3ff", 2.4); for (const X of [X1, X2]) { linieF(x, X, 277, X, 291, "#38d3ff", 2.4); linie(x, X, Y + 8, X, 276, p.loc === "cer" ? "rgba(255,255,255,.4)" : "rgba(13,26,51,.45)", 1.3, true); }
    textF(x, "r = " + sci(rr) + " m", (X1 + X2) / 2, 274, "#bdf0ff", "center", "700 16px Inter, system-ui, sans-serif");
    const L = Math.max(8, Math.min((X2 - X1) / 2 - 8, 46 * rap)), O = "#ffb020";
    for (const [X, s] of [[X1, 1], [X2, -1]]) { linie(x, X, Y, X + s * Math.max(4, L - 6), Y, "rgba(5,14,40,.65)", 8); sageata(x, X, Y, X + s * L, Y, O, 4.4); disc(x, X, Y, 4, "#fff"); }
    textF(x, "F₁₂", X1 + L / 2 + 8, Y - 14, "#ffd98a", "center", IT); textF(x, "F₂₁", X2 - L / 2 - 8, Y - 14, "#ffd98a", "center", IT);
    const sus = p.loc === "sala" ? 50 : 0; textF(x, "m₁", X1, (sus || Y - R1 - (p.i1 === "soare" ? 24 : 10)), "#fff", "center", IT); textF(x, "m₂", X2, (sus || Y - R2 - 10), "#fff", "center", IT);
    textF(x, "F₁₂ = F₂₁", 628, 28, "#ffd98a", "right", "700 16px Inter, system-ui, sans-serif");
    r.m1.textContent = sci(m1) + " kg"; r.m2.textContent = sci(m2) + " kg"; r.r.textContent = sci(rr) + " m";
    r.F.textContent = sci(F) + " N"; r.k.textContent = "×" + sci(rap);
  });
};

/* ---------- 2.2 Sistemul solar ---------- */
S.sistemSolar = (el) => {
  const box = cutie(el, "Simulare: planetele Sistemului solar");
  indemn(box, "Apasă pe o planetă ca să afli distanța ei până la Soare și cât durează un an pe ea.");
  const P = panza(box, 640, 360, "Sistemul solar văzut oblic: Soarele și cele opt planete pe orbitele lor");
  const r = afisaj(box, [["n", "Planeta"], ["a", "Distanța medie până la Soare"], ["T", "Perioada de revoluție"], ["g", "Grupul"]]);
  const ctl = controale(box, `<label>Viteza animației <select data-k="v"><option value="1">un an al Pământului în 6 s</option><option value="0.15">foarte încet</option><option value="5">foarte repede</option></select></label><button class="btn alt" data-k="p">Pauză</button>`);
  /* nume, distanța (u.a.), perioada (ani), raza desenată, imaginea, gigantă?, raza orbitei desenate (nu la scară) */
  const PL = [
    ["Mercur", 0.39, 0.24, 6, "mercur", 0, 58], ["Venus", 0.72, 0.62, 9, "venus", 0, 84], ["Pământul", 1, 1, 9.5, "pamant", 0, 112], ["Marte", 1.52, 1.88, 7.5, "marte", 0, 140],
    ["Jupiter", 5.2, 11.86, 17, "jupiter", 1, 200], ["Saturn", 9.5, 29.5, 13, "saturn", 1, 236], ["Uranus", 19.2, 84, 11, "uranus", 1, 270], ["Neptun", 30, 165, 11, "neptun", 1, 302]
  ].map(([n, a, T, s, k, gr, R], i) => ({ n, a, T, s, k, gr, R, f: [0.4, 2.2, 1.15, 3.6, 0.55, 2.7, 5.4, 4.0][i] }));
  r.g.style.cssText = "white-space:normal;font-size:15px;line-height:1.25"; Object.keys(FOTO).forEach(foto);
  const CX = 320, CY = 184, E = 0.46;
  let t = 0, alesa = 2, pauza = false;
  const bP = ctl.querySelector('[data-k="p"]'), sv = ctl.querySelector('[data-k="v"]');
  bP.onclick = () => { pauza = !pauza; bP.textContent = pauza ? "Continuă" : "Pauză"; };
  const poz = (p) => { const u = p.f - PI2 * t / (6 * p.T); return [CX + p.R * Math.cos(u), CY + p.R * E * Math.sin(u)]; };   // văzute dinspre polul nord, planetele se rotesc în sens antiorar
  P.c.classList.add("trage");
  P.c.addEventListener("pointerdown", (e) => { const [px, py] = pctPanza(P, e); let b = -1, bd = 26; PL.forEach((p, i) => { const [qx, qy] = poz(p), d = Math.hypot(qx - px, qy - py); if (d < bd) { bd = d; b = i; } }); if (b >= 0) alesa = b; });
  const arata = () => { const p = PL[alesa]; r.n.textContent = p.n; r.a.textContent = fx(p.a, 2) + " u.a."; r.T.textContent = (p.T < 2 ? fx(p.T, 2) : fmt(p.T, 1)) + " ani"; r.g.textContent = p.gr ? "planetă gigantă" : "planetă telurică"; };
  const glob = (x, k, cx, cy, s) => { const i = foto(k); if (!i) return; if (k === "saturn") { const q = s / 111; x.drawImage(i, cx - 250 * q, cy - 120 * q, 502 * q, 243 * q); } else x.drawImage(i, cx - s, cy - s, 2 * s, 2 * s); };
  manevre(P, ctl, [{ apasa: "p", at: () => [616, 318], et: "pauză / continuă", ep: "s" }, { next: "v", at: () => [24, 318], et: "altă viteză" }]);
  return bucla(P.c, (dt) => {
    if (!pauza) t += dt * +sv.value;
    const x = P.x, bg = foto("spatiu"); x.clearRect(0, 0, 640, 360); if (bg) x.drawImage(bg, 0, 0, 640, 360);
    const g0 = x.createRadialGradient(CX, CY, 10, CX, CY, 260); g0.addColorStop(0, "rgba(255,170,60,.30)"); g0.addColorStop(1, "rgba(255,150,40,0)"); x.fillStyle = g0; x.fillRect(0, 0, 640, 360);
    PL.forEach((p, i) => { x.strokeStyle = i === alesa ? "rgba(255,176,32,.9)" : "rgba(190,210,255,.28)"; x.lineWidth = i === alesa ? 2 : 1; x.beginPath(); x.ellipse(CX, CY, p.R, p.R * E, 0, 0, PI2); x.stroke(); });
    for (let i = 0; i < 240; i++) { const u = i * 2.399 - t * 0.04, R = 160 + ((i * 0.7549) % 1) * 19; disc(x, CX + R * Math.cos(u), CY + R * E * Math.sin(u), i % 4 ? 0.9 : 1.5, "rgba(214,196,168,.75)"); }
    const pozitii = PL.map(poz);
    const deseneaza = (i) => { const p = PL[i], [px, py] = pozitii[i]; glob(x, p.k, px, py, p.s);
      if (i === alesa) { x.strokeStyle = "#ffb020"; x.lineWidth = 2; x.beginPath(); x.arc(px, py, p.s + (p.k === "saturn" ? 18 : 6), 0, PI2); x.stroke(); textF(x, p.n, px, py - p.s - (p.k === "saturn" ? 24 : 13), "#fff", "center", "700 14px Inter, sans-serif"); } };
    PL.forEach((p, i) => { if (pozitii[i][1] < CY) deseneaza(i); });
    const so = foto("soare"); if (so) { const q = 25 * 170 / 124; x.drawImage(so, CX - q, CY - q, 2 * q, 2 * q); }
    PL.forEach((p, i) => { if (pozitii[i][1] >= CY) deseneaza(i); });
    /* portretul planetei alese */
    const pa = PL[alesa]; x.fillStyle = "rgba(10,20,45,.72)"; x.beginPath(); x.roundRect(8, 8, 90, 78, 12); x.fill(); glob(x, pa.k, 53, 38, pa.k === "saturn" ? 17 : 24); text(x, pa.n, 53, 79, "#ffd98a", "center", "800 14px Inter, sans-serif");
    textF(x, "centura de asteroizi", 630, 24, "#e2cfae", "right", "600 13px Inter, sans-serif"); linie(x, 560, 30, CX + 168 * Math.cos(-0.72), CY + 168 * E * Math.sin(-0.72), "rgba(226,207,174,.7)", 1.2, true);
    textF(x, "1 u.a. = 150 000 000 km", 12, 350, "#cfe0ff", "left", "600 12px Inter, sans-serif");
    textF(x, "Distanțele nu sunt la scară.", 628, 350, "#cfe0ff", "right", "600 12px Inter, sans-serif");
    arata();
  });
};

/* ---------- 2.3 Câmpul gravitațional al unei planete ---------- */
S.campGrav = (el) => {
  const box = cutie(el, "Simulare: intensitatea câmpului gravitațional");
  indemn(box, "Trage corpul de 1 kg mai departe de planetă și urmărește cum scade forța de atracție.");
  const P = panza(box, 640, 340, "O planetă, liniile câmpului ei gravitațional și un corp de probă");
  const r = afisaj(box, [["h", "Înălțimea h"], ["r", "Distanța până la centru r"], ["G", "Intensitatea Γ"], ["F", "Forța asupra corpului de 1 kg"]]);
  const PL = { p: { M: 5.97e24, R: 6.37e6, k: "pamant" }, l: { M: 7.35e22, R: 1.74e6, k: "luna" }, m: { M: 6.42e23, R: 3.39e6, k: "marte" }, j: { M: 1.9e27, R: 7.15e7, k: "jupiter" } };
  const ctl = controale(box, `<label>Planeta <select data-k="p"><option value="p">Pământul</option><option value="l">Luna</option><option value="m">Marte</option><option value="j">Jupiter</option></select></label>`);
  const sel = ctl.querySelector('[data-k="p"]'); Object.keys(FOTO).forEach(foto);
  const CX = 112, CY = 196, RP = 60, Y = CY, IT = "italic 700 18px 'Times New Roman', serif";
  let px = CX + RP * 2.4;
  tragere(P, { start: (a, b) => Math.abs(a - px) < 34 && b > Y - 44, muta: (a) => { px = Math.max(CX + RP, Math.min(610, a)); }, lasa: () => {} });
  cursorPoz(P, ctl, "Înălțimea h", () => (px - CX - RP) / (610 - CX - RP), (u) => { px = CX + RP + u * (610 - CX - RP); });
  manevre(P, ctl, [{ semn: 1, at: () => [px, 306] }, { next: "p", at: () => [24, 24], et: "altă planetă" }]);
  return bucla(P.c, () => {
    const pl = PL[sel.value], g0 = GAM * pl.M / (pl.R * pl.R), n = (px - CX) / RP, rr = n * pl.R, G = GAM * pl.M / (rr * rr);
    const x = P.x, bg = foto("spatiu"); x.clearRect(0, 0, 640, 340); if (bg) x.drawImage(bg, 0, -10, 640, 360);
    for (let i = 0; i < 16; i++) { const a = (i + 0.5) * PI2 / 16; sageata(x, CX + 172 * Math.cos(a), CY + 172 * Math.sin(a), CX + (RP + 7) * Math.cos(a), CY + (RP + 7) * Math.sin(a), "rgba(94,214,255,.5)", 1.8); }
    const im = foto(pl.k); if (im) x.drawImage(im, CX - RP, CY - RP, 2 * RP, 2 * RP);
    linie(x, CX, Y, px, Y, "rgba(255,255,255,.55)", 1.2, true); disc(x, CX, CY, 3.5, "#fff");
    /* distanța r, sub desen */
    linieF(x, CX, 306, px, 306, "#4ade80", 2.4); for (const X of [CX, px]) { linieF(x, X, 299, X, 313, "#4ade80", 2.4); linie(x, X, Y + 24, X, 298, "rgba(255,255,255,.4)", 1.2, true); }
    textF(x, "r = " + fx(n, 1) + " R", (CX + px) / 2, 330, "#bbf7d0", "center", "700 15px Inter, sans-serif");
    const e = foto("etalon"); if (e) x.drawImage(e, px - 11, Y - 17, 22, 34); else cutieR(x, px - 11, Y - 11, 22, 22, 4, "#d9a94a", null);
    const L = Math.max(7, 92 * G / g0); const x0 = px - 11; linie(x, x0, Y, x0 - Math.max(3, L - 6), Y, "rgba(5,14,40,.7)", 8); sageata(x, x0, Y, x0 - L, Y, "#ffb020", 4.4); textF(x, "F", x0 - Math.max(14, L * 0.6), Y - 12, "#ffd98a", "center", IT);
    textF(x, "1 kg", px, Y - 26, "#fff", "center", "700 14px Inter, sans-serif");
    // graficul Γ(r)
    const gx = 408, gy = 34, gw = 206, gh = 96;
    x.fillStyle = "rgba(10,20,45,.88)"; x.beginPath(); x.roundRect(gx - 34, 8, gw + 60, gh + 56, 12); x.fill();
    linie(x, gx, gy + gh, gx + gw, gy + gh, "#cfd8e3", 1.5); linie(x, gx, gy - 6, gx, gy + gh, "#cfd8e3", 1.5);
    x.strokeStyle = "#5ad1ef"; x.lineWidth = 2.4; x.beginPath();
    for (let i = 0; i <= 60; i++) { const q = 1 + i * 6 / 60, yy = gy + gh - gh * 0.95 / (q * q); i ? x.lineTo(gx + gw * (q - 1) / 6, yy) : x.moveTo(gx, yy); } x.stroke();
    if (n <= 7) { const X = gx + gw * (n - 1) / 6, yy = gy + gh - gh * 0.95 / (n * n); linie(x, X, yy, X, gy + gh, "rgba(255,176,32,.7)", 1.4, true); disc(x, X, yy, 5.5, "#ffb020"); }
    text(x, "Γ", gx - 16, gy + 6, "#fff", "center", IT); text(x, "r", gx + gw + 12, gy + gh + 5, "#fff", "center", IT);
    for (const k of [1, 3, 5, 7]) { const X = gx + gw * (k - 1) / 6; linie(x, X, gy + gh - 3, X, gy + gh + 3, "#cfd8e3", 1.5); text(x, (k > 1 ? k : "") + "R", X, gy + gh + 19, "#cfd8e3", "center", "italic 600 14px 'Times New Roman', serif"); }
    r.h.textContent = fmt((rr - pl.R) / 1000, 0) + " km"; r.r.textContent = fmt(rr / 1000, 0) + " km";
    r.G.textContent = sci(G) + " N/kg"; r.F.textContent = sci(G) + " N";
  });
};

/* ---------- 2.4 Legea lui Coulomb ---------- */
S.coulomb = (el) => {
  const box = cutie(el, "Simulare: interacțiunea a două sarcini electrice");
  indemn(box, "Schimbă sarcinile și mediul, apoi trage sarcina din dreapta ca să modifici distanța.");
  const P = panza(box, 640, 312, "Două sarcini electrice punctiforme care se atrag sau se resping");
  const r = afisaj(box, [["r", "Distanța r"], ["e", "Mediul (εr)"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("q1", "q₁, μC", -5, 5, 1, 3)}${rng("q2", "q₂, μC", -5, 5, 1, -2)}
    <label>Mediul <select data-k="e"><option value="1">vid sau aer</option><option value="2">petrol</option><option value="81">apă</option></select></label>`);
  const Q1 = ctl.querySelector('[data-k="q1"]'), Q2 = ctl.querySelector('[data-k="q2"]'), SE = ctl.querySelector('[data-k="e"]');
  ["masa", "sferaR", "sferaA", "sferaM"].forEach(foto);
  const X1 = 150, Y = 128, YM = 262, RS = 23, PXM = 500, MC = document.documentElement.lang === "ru" ? " мкКл" : " μC";     // 500 px = 1 m; YM = tăblia mesei
  let x2 = 330;
  tragere(P, { start: (a, b) => Math.abs(a - x2) < 38 && b > Y - 60, muta: (a) => { x2 = Math.max(X1 + 60, Math.min(585, a)); }, lasa: () => {} });
  const sfera1 = (x, X, q) => {      // sferă metalică pe un picior izolator
    x.fillStyle = "rgba(40,30,20,.28)"; x.beginPath(); x.ellipse(X, YM + 3, 30, 5, 0, 0, PI2); x.fill();
    const g = x.createLinearGradient(X - 4, 0, X + 4, 0); g.addColorStop(0, "#c9b48c"); g.addColorStop(0.5, "#fff3d6"); g.addColorStop(1, "#a98f62"); x.fillStyle = g; x.fillRect(X - 3.5, Y + RS - 3, 7, YM - Y - RS); cutieR(x, X - 22, YM - 7, 44, 9, 3, "#3b424d", null);
    const i = foto(q > 0 ? "sferaR" : q < 0 ? "sferaA" : "sferaM"); if (i) x.drawImage(i, X - RS, Y - RS, 2 * RS, 2 * RS); else disc(x, X, Y, RS, q > 0 ? "#d22" : q < 0 ? "#25c" : "#aaa");
    if (q) text(x, q > 0 ? "+" : "−", X, Y + 8, "#fff", "center", "900 24px Inter, sans-serif");
  };
  cursorPoz(P, ctl, "Distanța r", () => (x2 - X1 - 60) / (525 - X1), (u) => { x2 = X1 + 60 + u * (525 - X1); });
  manevre(P, ctl, [{ semn: 1, at: () => [x2, 284] }, { k: "q1", sina: [50, 20, 180, 20], et: "q₁", el: [30, 25, "center"] }, { k: "q2", sina: [260, 20, 390, 20], et: "q₂", el: [240, 25, "center"] }, { next: "e", at: () => [616, 20], et: "alt mediu", ep: "s" }]);
  return bucla(P.c, () => {
    const q1 = +Q1.value, q2 = +Q2.value, er = +SE.value, rr = (x2 - X1) / PXM, F = KC * Math.abs(q1 * q2) * 1e-12 / (er * rr * rr), sm = (q) => (q > 0 ? "+" : q < 0 ? "−" : "") + Math.abs(q);
    ctl.querySelector('[data-v="q1"]').textContent = sm(q1); ctl.querySelector('[data-v="q2"]').textContent = sm(q2);
    const x = P.x, bg = foto("masa"); x.clearRect(0, 0, 640, 312); if (bg) x.drawImage(bg, 0, YM - 302, 640, 360); x.fillStyle = "#c49a68"; if (bg) { x.drawImage(bg, 0, 690, 1344, 60, 0, 300, 640, 12); }
    sfera1(x, X1, q1); sfera1(x, x2, q2);
    if (er > 1) {                    // vasul de sticlă cu lichid
      x.fillStyle = er > 10 ? "rgba(70,150,235,.26)" : "rgba(240,190,70,.26)"; x.fillRect(66, 62, 560, YM - 62); linie(x, 66, 62, 626, 62, er > 10 ? "rgba(210,235,255,.95)" : "rgba(255,240,190,.95)", 2);
      x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 4; x.beginPath(); x.moveTo(66, 34); x.lineTo(66, YM); x.lineTo(626, YM); x.lineTo(626, 34); x.stroke(); x.strokeStyle = "rgba(60,80,110,.45)"; x.lineWidth = 1; x.stroke();
      textF(x, er > 10 ? "apă" : "petrol", 612, 84, "#fff", "right", "700 15px Inter, sans-serif");
    }
    linieF(x, X1, 284, x2, 284, "#38d3ff", 2.4); for (const X of [X1, x2]) linieF(x, X, 277, X, 291, "#38d3ff", 2.4);
    textF(x, "r = " + fx(rr, 2) + " m", (X1 + x2) / 2, 306, "#bdf0ff", "center", "700 15px Inter, sans-serif");
    const atr = q1 * q2 < 0, L = Math.max(9, Math.min(118, 60 * F / 0.4)), sup2 = atr && 2 * L > x2 - X1 - 8 ? 30 : 0, IT = "italic 700 19px 'Times New Roman', serif";
    if (q1 * q2 !== 0) for (const [X, s] of [[X1, atr ? 1 : -1], [x2, atr ? -1 : 1]]) {
      const y = Y - RS - 12 - (X === x2 ? sup2 : 0), a = X;   // săgețile lungi se desenează una deasupra alteia
      linie(x, a, y, a + s * Math.max(4, L - 6), y, "rgba(5,14,40,.65)", 8); sageata(x, a, y, a + s * L, y, "#ffb020", 4.4); textF(x, "F", a + s * (L / 2 + 4), y - 9, "#ffd98a", "center", IT);
    }
    textF(x, "q₁ = " + sm(q1) + MC, X1, Y + RS + 22, "#fff", "center", "700 14px Inter, sans-serif"); textF(x, "q₂ = " + sm(q2) + MC, x2, Y + RS + (x2 - X1 < 110 ? 42 : 22), "#fff", "center", "700 14px Inter, sans-serif");
    r.r.textContent = fx(rr, 2) + " m"; r.e.textContent = String(er); r.F.textContent = q1 * q2 === 0 ? "0 N" : sci(F) + " N";
    r.t.textContent = q1 * q2 === 0 ? "nu există" : atr ? "atracție" : "respingere";
  });
};

/* ---------- 2.5 Câmpul electrostatic: liniile de câmp ---------- */
S.campE = (el) => {
  ["sferaR", "sferaA"].forEach(foto);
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
    /* de la fiecare sarcină pornesc 16 linii; cele care ajung de la „+” la „−” se trasează o singură dată */
    Z.forEach(([zx, zy, sens]) => {
      const n = 16;
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) * PI2 / n; let px = zx + 18 * Math.cos(a), py = zy + 18 * Math.sin(a), gata = false; const L = [[px, py]];
        for (let k = 0; k < 500; k++) {
          const [ex, ey] = camp(px, py), m = Math.hypot(ex, ey); if (!m) break;
          px += sens * 3 * ex / m; py += sens * 3 * ey / m; L.push([px, py]);
          if (px < -10 || px > 650 || py < -10 || py > 330) break;
          if (Z.some((z) => z[2] * sens < 0 && Math.hypot(px - z[0], py - z[1]) < 17)) { gata = true; break; }
        }
        if (sens < 0 && gata) continue;
        linii.push({ L: sens > 0 ? L : L.reverse(), v: gata ? 0.5 : sens > 0 ? Math.min(0.5, 17 / L.length) : Math.max(0.5, 1 - 17 / L.length) });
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
  tragere(P, { start: (a, b) => Math.hypot(a - probe[0], b - probe[1] - 10) < 38, muta: (a, b) => { probe = [Math.max(10, Math.min(630, a)), Math.max(10, Math.min(310, b))]; }, lasa: () => {} });
  cursorPoz(P, ctl, "Punctul: stânga – dreapta", () => (probe[0] - 10) / 620, (u) => { probe[0] = 10 + 620 * u; });
  cursorPoz(P, ctl, "Punctul: sus – jos", () => (probe[1] - 10) / 300, (u) => { probe[1] = 10 + 300 * u; });
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => [probe[0], probe[1] + 24] }, { next: "s", at: () => [24, 24], et: "alte sarcini" }]);
  return bucla(P.c, () => {
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const gf = x.createRadialGradient(320, 150, 20, 320, 160, 400); gf.addColorStop(0, "#1b2f5c"); gf.addColorStop(1, "#070d1f"); x.fillStyle = gf; x.fillRect(0, 0, 640, 320);
    const varf = (X, Y2, u) => { x.save(); x.translate(X, Y2); x.rotate(u); x.fillStyle = "#5ad1ef"; x.beginPath(); x.moveTo(8, 0); x.lineTo(-5, -5); x.lineTo(-2, 0); x.lineTo(-5, 5); x.fill(); x.restore(); };
    if (sel.value === "pl") {
      for (let i = 0; i < 11; i++) { const lx = 130 + i * 38; linie(x, lx, 72, lx, 250, "rgba(90,209,239,.75)", 1.8); varf(lx, 164, Math.PI / 2); }
      const placa = (y, c, s) => { const g = x.createLinearGradient(0, y, 0, y + 16); c.forEach((k, i) => g.addColorStop(i / 2, k)); cutieR(x, 104, y, 432, 16, 3, g, null); for (let i = 0; i < 14; i++) text(x, s, 125 + i * 30, y + 13, "#fff", "center", "900 15px Inter, sans-serif"); };
      placa(56, ["#ff9b8f", "#d8372a", "#8c1d14"], "+"); placa(250, ["#9cc6ff", "#2460c4", "#123a80"], "−");
    } else {
      linii.forEach(({ L, v }) => {
        x.strokeStyle = "rgba(90,209,239,.75)"; x.lineWidth = 1.8; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
        const j = Math.max(1, Math.min(L.length - 2, Math.round(L.length * v))); if (L.length > 6) varf(L[j][0], L[j][1], Math.atan2(L[j + 1][1] - L[j - 1][1], L[j + 1][0] - L[j - 1][0]));
      });
      Z.forEach(([zx, zy, s]) => { const i = foto(s > 0 ? "sferaR" : "sferaA"); if (i) x.drawImage(i, zx - 20, zy - 20, 40, 40); else disc(x, zx, zy, 20, s > 0 ? "#d22" : "#25c"); text(x, s > 0 ? "+" : "−", zx, zy + 8, "#fff", "center", "900 24px Inter, sans-serif"); });
    }
    const [ex, ey] = camp(probe[0], probe[1]), E = Math.hypot(ex, ey);
    if (E > 0) { const L = Math.max(10, Math.min(90, 22 * Math.log10(E / 100))); sageata(x, probe[0], probe[1], probe[0] + L * ex / E, probe[1] + L * ey / E, C.acc, 3.5); textF(x, "E", probe[0] + (L + 16) * ex / E, probe[1] + (L + 16) * ey / E + 6, "#ffc08f", "center", "italic 700 19px 'Times New Roman', serif"); }
    disc(x, probe[0], probe[1], 9, "#0d1a33"); disc(x, probe[0], probe[1], 7.5, "#ffd166"); text(x, "+", probe[0], probe[1] + 4.5, "#0d1a33", "center", "900 13px Inter, sans-serif");
    r.E.textContent = E ? sci(E) + " N/C" : "0 N/C"; r.F.textContent = E ? sci(E * 1e-9) + " N" : "0 N";
  });
};

/* ---------- 2.6 Câmpul magnetic al unui conductor rectiliniu ---------- */
/* Busola reală: corp de alamă și ac magnetic (nordul roșu); a = direcția nordului */
function busolaF(x, cx, cy, a, R) {
  const i = foto("busola"); if (i) x.drawImage(i, cx - R, cy - R, 2 * R, 2 * R); else disc(x, cx, cy, R, "#f3f3ee");
  const lit = R > 24, l = R * (lit ? 0.44 : 0.72), h = R * (lit ? 0.12 : 0.17);   // pe busola mare încap și literele N și S
  if (lit) [["N", "#d8372a", 1], ["S", "#2460c4", -1]].forEach(([s, c, k]) => { const f = Math.round(R * 0.38); text(x, s, cx + k * R * 0.6 * Math.cos(a), cy + k * R * 0.6 * Math.sin(a) + f * 0.36, c, "center", `900 ${f}px Inter, sans-serif`); });
  x.save(); x.translate(cx, cy); x.rotate(a);
  [["#d8372a", 1], ["#2460c4", -1]].forEach(([c, s]) => { x.fillStyle = c; x.beginPath(); x.moveTo(s * l, 0); x.lineTo(0, -h); x.lineTo(0, h); x.fill(); });
  x.restore(); disc(x, cx, cy, Math.max(1.2, R * 0.08), "#caa04a");
}
S.campB = (el) => {
  ["busola"].forEach(foto);
  const C = culori(), box = cutie(el, "Simulare: câmpul magnetic al conductorului parcurs de curent");
  indemn(box, "Privește conductorul de sus. Pornește curentul, schimbă-i sensul și trage busola mare prin jur.");
  const P = panza(box, 640, 300, "Conductor perpendicular pe desen, înconjurat de busole");
  const r = afisaj(box, [["I", "Intensitatea curentului I"], ["r", "Distanța r"], ["B", "Inducția magnetică B"]]);
  const ctl = controale(box, `${rng("I", "I, A", 0, 30, 1, 15)}<button class="btn alt" data-k="s">Schimbă sensul curentului</button>`);
  const SI = ctl.querySelector('[data-k="I"]');
  let sens = 1, pr = [420, 150];             // sens 1: curentul iese din desen (spre noi)
  ctl.querySelector('[data-k="s"]').onclick = () => { sens = -sens; };
  const CX = 320, CY = 150, PXM = 1000;      // 100 px = 10 cm
  tragere(P, { start: (a, b) => Math.hypot(a - pr[0], b - pr[1] - 10) < 56, muta: (a, b) => { const d = Math.hypot(a - 320, b - 150) || 1, k = Math.max(1, 60 / d); pr = [Math.max(42, Math.min(598, 320 + (a - 320) * k)), Math.max(42, Math.min(258, 150 + (b - 150) * k))]; }, lasa: () => {} });
  const unghi = (px, py, I) => { if (!I) return -Math.PI / 2; const a = Math.atan2(py - CY, px - CX); return a - sens * Math.PI / 2; };
  cursorPoz(P, ctl, "Distanța busolei r", () => (Math.min(270, Math.hypot(pr[0] - CX, pr[1] - CY)) - 60) / 210, (u) => { const d = Math.hypot(pr[0] - CX, pr[1] - CY) || 1, k = (60 + 210 * u) / d; pr = Math.abs((pr[1] - CY) * k) > 108 ? [CX + 60 + 210 * u, CY] : [CX + (pr[0] - CX) * k, CY + (pr[1] - CY) * k]; });
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => [pr[0], pr[1] + 50] }, { apasa: "s", at: () => [24, 24], et: "schimbă curentul" }, { k: "I", sina: [24, 60, 150, 60], et: "intensitatea", el: [87, 88, "center"] }]);
  return bucla(P.c, () => {
    const I = +SI.value; ctl.querySelector('[data-v="I"]').textContent = I;
    const x = P.x; x.clearRect(0, 0, 640, 300);
    const gf = x.createRadialGradient(320, 150, 20, 320, 150, 400); gf.addColorStop(0, "#1b2f5c"); gf.addColorStop(1, "#070d1f"); x.fillStyle = gf; x.fillRect(0, 0, 640, 300);
    if (I) [40, 95, 143].forEach((R) => { x.strokeStyle = "rgba(90,209,239,.75)"; x.lineWidth = 1.8; x.beginPath(); x.arc(CX, CY, R, 0, PI2); x.stroke();
      [0, 1, 2].forEach((k) => { const a = k * PI2 / 3 + 0.2, px = CX + R * Math.cos(a), py = CY + R * Math.sin(a), t = a - sens * Math.PI / 2; x.save(); x.translate(px, py); x.rotate(t); x.fillStyle = "#5ad1ef"; x.beginPath(); x.moveTo(9, 0); x.lineTo(-6, -6); x.lineTo(-2, 0); x.lineTo(-6, 6); x.fill(); x.restore(); }); });
    for (let i = 0; i < 12; i++) for (const R of [70, 120]) { const a = i * PI2 / 12 + (R > 100 ? 0.26 : 0), px = CX + R * Math.cos(a), py = CY + R * Math.sin(a); if (Math.hypot(px - pr[0], py - pr[1]) > 55) busolaF(x, px, py, unghi(px, py, I), 14); }
    sfera(x, CX, CY, 18, "#ffd3a6", "#a4501a");
    if (I) {
    if (sens > 0) disc(x, CX, CY, 4, "#1b1b1b"); else { linie(x, CX - 7, CY - 7, CX + 7, CY + 7, "#1b1b1b", 3); linie(x, CX + 7, CY - 7, CX - 7, CY + 7, "#1b1b1b", 3); } }
    busolaF(x, pr[0], pr[1], unghi(pr[0], pr[1], I), 40);
    [["N", "#d8372a", 0], ["S", "#2460c4", 1]].forEach(([s, c, k]) => { const Y = 262 + k * 24; x.fillStyle = c; x.beginPath(); x.moveTo(k ? 572 : 612, Y); x.lineTo(k ? 612 : 572, Y - 6); x.lineTo(k ? 612 : 572, Y + 6); x.fill(); textF(x, s, 620, Y + 6, "#fff", "left", "900 16px Inter, sans-serif"); });
    const d = Math.max(16, Math.hypot(pr[0] - CX, pr[1] - CY)) / PXM, B = I ? MU0 * I / (PI2 * d) : 0;
    if (I) textF(x, sens > 0 ? "curentul iese din desen" : "curentul intră în desen", 14, 288);
    r.I.textContent = I + " A"; r.r.textContent = fmt(d * 100, 1) + " cm"; r.B.textContent = B ? sci(B) + " T" : "0 T";
  });
};

/* ---------- 2.6 Interacțiunea a două conductoare paralele ---------- */
S.conductoare = (el) => {
  ["ramaLemn"].forEach(foto);
  const C = culori(), box = cutie(el, "Simulare: interacțiunea conductoarelor paralele");
  indemn(box, "Schimbă intensitățile curenților, distanța și sensul curentului din conductorul 2.");
  const P = panza(box, 640, 290, "Două conductoare paralele parcurse de curent, care se atrag sau se resping");
  const r = afisaj(box, [["B", "B creat de conductorul 1 la conductorul 2"], ["F", "Forța F"], ["t", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("i1", "I₁, A", 0, 30, 1, 25)}${rng("i2", "I₂, A", 0, 30, 1, 30)}${rng("r", "r, cm", 5, 50, 5, 25)}
    <label>Lungimea <select data-k="l"><option value="1">1 m</option><option value="2" selected>2 m</option></select></label><button class="btn alt" data-k="s">Schimbă sensul în conductorul 2</button>`);
  const v = (k) => +ctl.querySelector(`[data-k="${k}"]`).value;
  let s2 = 1, t = 0;
  ctl.querySelector('[data-k="s"]').onclick = () => { s2 = -s2; };
  manevre(P, ctl, [{ k: "r", at: () => [340 + 3 * v("r"), 262], pune: (X) => (X - 340) / 3 }, { k: "i1", sina: [24, 216, 24, 80], et: "I₁", el: [24, 62, "center"] }, { k: "i2", sina: [616, 216, 616, 80], et: "I₂", el: [616, 62, "center"] }, { next: "l", at: () => [24, 270], et: "altă lungime" }, { apasa: "s", at: () => [616, 270], et: "schimbă sensul", ep: "s" }]);
  return bucla(P.c, (dt) => {
    t += dt;
    const I1 = v("i1"), I2 = v("i2"), rc = v("r"), l = v("l"), rm = rc / 100, F = MU0 * I1 * I2 * l / (PI2 * rm), B = MU0 * I1 / (PI2 * rm), atr = s2 > 0;
    ["i1", "i2", "r"].forEach((k) => ctl.querySelector(`[data-v="${k}"]`).textContent = v(k));
    const x = P.x; x.clearRect(0, 0, 640, 290); const fd = foto("ramaLemn"); if (fd) x.drawImage(fd, 0, 0, 640, 290);
    const gap = 40 + rc * 6, XA = 320 - gap / 2, XB = 320 + gap / 2, Y0 = 32, Y1 = 230, ym = (Y0 + Y1) / 2;
    const ind = I1 && I2 ? Math.min(14, 4 + F * 1500) * (atr ? 1 : -1) : 0;
    const fir = (X, sgn, I, s) => {
      [[13, "#6b3420", 0], [11, "#b8694a", 0], [4, "#dc9a78", -2]].forEach(([w, c, d]) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = "butt"; x.beginPath(); x.moveTo(X + d, Y0 - 6); x.lineTo(X + d, Y0); x.quadraticCurveTo(X + d + sgn * ind * 2, ym, X + d, Y1); x.lineTo(X + d, Y1 + 6); x.stroke(); });
      [[Y0 - 20, 24], [Y1 - 4, 24]].forEach(([y, h]) => { const g = x.createLinearGradient(X - 10, 0, X + 10, 0); g.addColorStop(0, "#7d6328"); g.addColorStop(0.4, "#e3c77c"); g.addColorStop(1, "#7a5f25"); cutieR(x, X - 10, y, 20, h, 2, g, null); disc(x, X, y + h / 2, 3.4, "#5c4517"); });
      if (I) for (let k = 0; k < 6; k++) { const u = ((k / 6 + s * t * (0.05 + I / 300)) % 1 + 1) % 1, yy = Y1 - u * (Y1 - Y0), xx = X + sgn * ind * 2 * 2 * (1 - u) * u; disc(x, xx, yy, 4, "#4a2412"); disc(x, xx, yy, 3, "#ffe680"); }
      if (I) sageata(x, X - sgn * 38, s > 0 ? 212 : 150, X - sgn * 38, s > 0 ? 150 : 212, "#c2410c", 4);
    };
    fir(XA, 1, I1, 1); fir(XB, -1, I2, s2);
    if (I1) textF(x, "I₁", XA - 60, 188, "#ffc08f", "center", "italic 700 20px 'Times New Roman', serif"); if (I2) textF(x, "I₂", XB + 60, 188, "#ffc08f", "center", "italic 700 20px 'Times New Roman', serif");
    if (I1 && I2) {
      const L = Math.max(8, Math.min(80, 14 + F * 9000)), d = atr ? 1 : -1;
      const dy = atr && 2 * L + 20 > gap - 2 * ind ? 1 : 0;   // la distanțe mici săgețile se desenează una sub alta, ca lungimea lor să rămână corectă
      [[XA + ind, d, dy && -34], [XB - ind, -d, dy && -4]].forEach(([X, e, h]) => { const u = X + e * 8; sageata(x, u, ym + h, u + e * L, ym + h, "#1d5fd0", 5); textF(x, "F", dy ? u + e * (L + 13) : u + e * L / 2, ym + h + (dy ? 6 : -13), "#8fd3ff", "center", "italic 700 19px 'Times New Roman', serif"); });
    }
    linieF(x, XA, 262, XB, 262, "#fff", 1.6); [XA, XB].forEach((X) => linieF(x, X, 257, X, 267, "#fff", 1.6));
    textF(x, "r = " + rc + " cm", 320, 282, "#fff", "center");
    r.B.textContent = I1 ? sci(B) + " T" : "0 T"; r.F.textContent = I1 && I2 ? sci(F) + " N" : "0 N";
    r.t.textContent = !(I1 && I2) ? "nu există" : atr ? "atracție" : "respingere";
  });
};

/* ---------- 2.7 Particula încărcată în câmp magnetic sau electric ---------- */
S.lorentz = (el) => {
  ["polMagnet", "masaNeagra", "sferaR", "sferaA"].forEach(foto);
  const C = culori(), box = cutie(el, "Simulare: particula încărcată în câmp magnetic și în câmp electric");
  indemn(box, "Alege câmpul și particula, apoi lansează particula și urmărește forța care o deviază.");
  const P = panza(box, 640, 320, "O particulă încărcată intră într-un câmp și își schimbă direcția mișcării");
  const r = afisaj(box, [["q", "Sarcina particulei"], ["v", "Viteza 𝓋"], ["c", "Câmpul"], ["F", "Forța F"]]);
  const ctl = controale(box, `<label>Câmpul <select data-k="m"><option value="b">magnetic (intră în desen)</option><option value="e">electric (între plăci)</option></select></label>
    <label>Particula <select data-k="p"><option value="1">proton</option><option value="-1">electron</option></select></label>
    ${rng("v", "𝓋, ·10⁶ m/s", 1, 5, 1, 3)}<span data-k="sb">${rng("B", "B, T", 0.01, 0.1, 0.01, 0.05)}</span><span data-k="se" hidden>${rng("E", "E, ·10⁴ N/C", 1, 5, 1, 2)}</span>
    <button class="btn" data-k="l">Lansează</button>`);
  const g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const lans = () => ({ x: 20, y: 160, vx: 1, vy: 0, urma: [], gata: 0 });
  let pt = lans();
  g("m").onchange = () => { g("sb").hidden = g("m").value !== "b"; g("se").hidden = g("m").value === "b"; g("B").disabled = g("sb").hidden; g("E").disabled = g("se").hidden; pt = lans(); };
  g("p").onchange = () => { pt = lans(); }; g("l").onclick = () => { pt = lans(); };
  const SP = 150;       // viteza pe desen, px/s
  g("E").disabled = true;
  manevre(P, ctl, [{ next: "m", at: () => [24, 24], et: "alt câmp" }, { next: "p", at: () => [24, 50], et: "altă particulă" }, { apasa: "l", at: () => [24, 76], et: "lansează" }, { k: "v", sina: [24, 212, 130, 212], et: "viteza", el: [77, 240, "center"] }, { k: "B", sina: [420, 298, 590, 298], et: "B", el: [400, 303, "center"] }, { k: "E", sina: [360, 304, 530, 304], et: "E", el: [340, 309, "center"] }]);
  return bucla(P.c, (dt) => {
    const mag = g("m").value === "b", q = +g("p").value, v = +g("v").value, B = +g("B").value, E = +g("E").value;
    ctl.querySelector('[data-v="v"]').textContent = v; ctl.querySelector('[data-v="B"]').textContent = fx(B, 2); ctl.querySelector('[data-v="E"]').textContent = E;
    const F = mag ? QE * v * 1e6 * B : QE * E * 1e4;
    const x = P.x; x.clearRect(0, 0, 640, 320); const fd = foto(mag ? "polMagnet" : "masaNeagra"); if (fd) x.drawImage(fd, 0, 0, 640, 320);
    const it = (s, X, Y, c, m = 18) => textF(x, s, X, Y, c, "left", `italic 700 ${m}px 'Times New Roman', serif`), iv = (X, Y, c) => textF(x, "𝓋", X, Y, c, "left", "600 21px 'Fiz Viteza', 'Cambria Math', serif");
    if (mag) { for (let i = 170; i < 600; i += 38) for (let j = 32; j < 310; j += 38) text(x, "×", i, j + 5, "rgba(150,205,255,.8)", "center", "700 17px Inter, sans-serif"); it("B", 608, 302, "#8fd3ff"); }
    else {
      const placa = (y, c, s) => { const g = x.createLinearGradient(0, y, 0, y + 16); c.forEach((k, i) => g.addColorStop(i / 2, k)); cutieR(x, 176, y, 368, 16, 3, g, null); for (let i = 0; i < 12; i++) text(x, s, 195 + i * 30, y + 13, "#fff", "center", "900 15px Inter, sans-serif"); };
      for (let i = 0; i < 9; i++) { const X = 200 + i * 40; linie(x, X, 50, X, 270, "rgba(90,209,239,.6)", 1.6); x.fillStyle = "#5ad1ef"; x.beginPath(); x.moveTo(X, 108); x.lineTo(X - 5, 95); x.lineTo(X, 98); x.lineTo(X + 5, 95); x.fill(); }
      placa(34, ["#ff9b8f", "#d8372a", "#8c1d14"], "+"); placa(270, ["#9cc6ff", "#2460c4", "#123a80"], "−"); it("E", 552, 104, "#8fd3ff");
    }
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
        const acc = E * (q > 0 ? 0.35 : -0.9) / sp; pt.vy += acc * dtt * 14; const m = Math.hypot(pt.vx, pt.vy); pt.vx /= m; pt.vy /= m; fx2 = 0; fy2 = q > 0 ? 1 : -1;
      }
      pt.x += pt.vx * sp * dtt; pt.y += pt.vy * sp * dtt; pt.urma.push([pt.x, pt.y]); if (pt.urma.length > 900) pt.urma.shift();
      if (!mag && pt.x > 176 && pt.x < 544 && (pt.y < 63 || pt.y > 257)) pt.gata = 2;      // particula a atins placa
      if (pt.x > 660 || pt.x < -20 || pt.y < -20 || pt.y > 340 || pt.urma.length > 880) pt.gata = 1;
    }
    [["rgba(5,14,40,.6)", 6], [q > 0 ? "#ff9b7a" : "#7ee0f5", 3]].forEach(([c, w]) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); pt.urma.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
    if (!pt.gata) {
      sageata(x, pt.x, pt.y, pt.x + pt.vx * 46, pt.y + pt.vy * 46, "#5ad1ef", 4); iv(pt.x + pt.vx * 60 - 5, pt.y + pt.vy * 60 + 6, "#5ad1ef");
      if (fx2 || fy2) { const m = Math.hypot(fx2, fy2); sageata(x, pt.x, pt.y, pt.x + fx2 / m * 40, pt.y + fy2 / m * 40, "#ffd166", 4); it("F", pt.x + fx2 / m * 54 - 5, pt.y + fy2 / m * 54 + 6, "#ffd166"); }
    }
    if (pt.gata !== 1) {
      const im = foto(q > 0 ? "sferaR" : "sferaA"), R = 13; if (im) x.drawImage(im, pt.x - R, pt.y - R, 2 * R, 2 * R); else disc(x, pt.x, pt.y, R, q > 0 ? "#d22" : "#25c"); text(x, q > 0 ? "+" : "−", pt.x, pt.y + 5.5, "#fff", "center", "900 16px Inter, sans-serif");
    }
    iv(14, 282, "#5ad1ef"); textF(x, "viteza", 30, 282, "#5ad1ef"); it("F", 12, 306, "#ffd166"); textF(x, "forța", 30, 306, "#ffd166");
    if (q < 0) textF(x, "electron: altă scară", 12, 262, "#fff", "left", "600 12px Inter, sans-serif");
    r.q.textContent = (q > 0 ? "+" : "−") + "1,6·10⁻¹⁹ C".replace(",", ZEC); r.v.textContent = v + "·10⁶ m/s";
    r.c.textContent = mag ? "B = " + fx(B, 2) + " T" : "E = " + E + "·10⁴ N/C"; r.F.textContent = sci(F) + " N";
  });
};

/* ---------- 2.8 Câmpul magnetic al Pământului și vântul solar ---------- */
S.magnetosfera = (el) => {
  ["spatiu", "soare", "pamant"].forEach(foto);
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
  const dipol = (L, s) => { const pts = []; for (let t = 0.2; t <= Math.PI - 0.2; t += 0.04) { const rr = L * Math.sin(t) * Math.sin(t); if (rr < ER) continue; const X = s * rr * Math.sin(t); pts.push([EX + (X < 0 ? -104 * Math.tanh(-X / 104) : X * 1.1 + X * X * 0.0015), EY - rr * Math.cos(t)]); } return pts; };
  const linii = [];
  [52, 78, 110, 150, 210].forEach((L) => [1, -1].forEach((s) => linii.push(dipol(L, s))));
  manevre(P, ctl, [{ apasa: "c", at: () => [190, 19], et: "câmpul magnetic" }, { apasa: "z", at: () => [190, 45], et: "reia" }]);
  return bucla(P.c, (dt) => {
    const d = Math.min(dt, 0.04);
    acum += d; while (acum > 0.06) { acum -= 0.06; part.push({ x: -5, y: 20 + Math.random() * 280, vx: 120 + Math.random() * 40, vy: 0, st: 0, q: Math.random() < 0.5 }); }
    const x = P.x; x.clearRect(0, 0, 640, 320);
    x.fillStyle = "#050a18"; x.fillRect(0, 0, 640, 320); const st = foto("spatiu"), so = foto("soare"), pa = foto("pamant");
    if (st) { x.globalAlpha = 0.55; x.drawImage(st, 0, 0, 640, 320); x.globalAlpha = 1; }
    if (so) x.drawImage(so, -165, 40, 240, 240);
    if (on) {
      linii.forEach((L) => { x.strokeStyle = "rgba(90,209,239,.75)"; x.lineWidth = 1.5; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
      x.lineCap = "round"; [[dipol(56, 1), 0], [dipol(56, -1), 0], [dipol(92, 1), 1], [dipol(92, -1), 1]].forEach(([L, k]) => { x.strokeStyle = k ? "rgba(61,220,132,.32)" : "rgba(255,159,67,.42)"; x.lineWidth = k ? 13 : 9; x.beginPath(); L.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
      x.strokeStyle = "rgba(255,255,255,.6)"; x.lineWidth = 2; x.setLineDash([6, 6]); x.beginPath(); x.arc(EX, EY, RB, Math.PI * 0.55, Math.PI * 1.45); x.stroke(); x.setLineDash([]);
    }
    part = part.filter((p) => {
      if (p.st === 2) {   // particula prinsă coboară spre pol
        p.u += d * 0.9; const k = Math.min(1, p.u), tx = EX + (p.x0 - EX) * (1 - k), ty = p.pol * (ER - 2) + EY;
        const yy = p.y0 + (ty - p.y0) * k, xx = tx + Math.sin(p.u * 30) * 6 * (1 - k);
        disc(x, xx, yy, 2.4, p.q ? "#ff8f7a" : "#8fc2ff");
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
      disc(x, p.x, p.y, 2.4, p.q ? "#ff8f7a" : "#8fc2ff");
      return p.x < 660 && p.y > -10 && p.y < 330;
    });
    if (pa) x.drawImage(pa, EX - ER, EY - ER, 2 * ER, 2 * ER); else pamant(x, EX, EY, ER);
    loviri = loviri.filter((l) => { l[2] -= d * 1.5; disc(x, l[0], l[1], 6 * l[2] + 1, `rgba(255,90,90,${Math.max(0, l[2])})`); return l[2] > 0; });
    aur = aur.map((a) => Math.max(0, a - d * 0.25));
    [[-1, aur[0]], [1, aur[1]]].forEach(([s, a]) => { if (a > 0.01) { x.fillStyle = `rgba(95,227,154,${0.25 + 0.6 * a})`; x.beginPath(); x.ellipse(EX, EY + s * (ER - 2), 17, 6, 0, 0, PI2); x.fill(); } });
    textF(x, "vântul solar", 92, 24, "#ffd166"); textF(x, "Pământul", EX, EY + ER + 20, "#fff", "center");
    if (on) { textF(x, "aurora polară", EX + 14, EY - ER - 10, "#5dff8f", "left", "700 13px Inter, sans-serif"); textF(x, "centurile de radiație", 630, 308, "#ffc58a", "right", "700 13px Inter, sans-serif"); }
    r.d.textContent = nd; r.p.textContent = np; r.s.textContent = ns;
  });
};

/* ---------- 2.9 Câmpul magnetic variabil produce curent (inducția) ---------- */
S.inductie = (el) => {
  ["bancInd"].forEach(foto);
  const C = culori(), box = cutie(el, "Simulare: câmpul magnetic variabil produce câmp electric");
  indemn(box, "Trage magnetul spre bobină și înapoi. Acul galvanometrului se mișcă doar cât timp magnetul se mișcă.");
  const P = panza(box, 640, 250, "Un magnet mișcat în fața unei bobine produce curent indus, arătat de galvanometru");
  const r = afisaj(box, [["m", "Magnetul"], ["c", "Curentul indus"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="a">Mișcă magnetul singur</button>`);
  let mx = 400, prev = 400, ac = 0, vs = 0, auto = false, ta = 0, tras = false;
  const bA = ctl.querySelector('[data-k="a"]');
  bA.onclick = () => { auto = !auto; if (auto) ta = Math.asin(Math.max(-1, Math.min(1, (mx - 290) / 115))) / 2.2; bA.textContent = auto ? "Oprește mișcarea" : "Mișcă magnetul singur"; };
  tragere(P, { start: (a, b) => Math.abs(a - mx) < 72 && Math.abs(b - 143) < 36 ? ((auto = false), (bA.textContent = "Mișcă magnetul singur"), (tras = true)) : false,
    muta: (a) => { mx = Math.max(110, Math.min(405, a)); }, lasa: () => { tras = false; } });
  cursorPoz(P, ctl, "Poziția magnetului", () => (mx - 110) / 295, (u) => { auto = false; bA.textContent = "Mișcă magnetul singur"; mx = 110 + 295 * u; });
  manevre(P, ctl, [{ semn: 1, at: () => [mx, 172] }, { apasa: "a", at: () => [24, 24], et: "mișcă singur" }]);
  return bucla(P.c, (dt) => {
    const d = Math.max(dt, 0.001);
    if (auto) { ta += d; mx = 290 + 115 * Math.sin(ta * 2.2); }
    vs += ((mx - prev) / d - vs) * Math.min(1, d * 14); prev = mx; const vit = vs;   // viteza magnetului, netezită
    const z = (mx - 171) / 88, tinta = Math.max(-1, Math.min(1, vit * z * Math.exp(-z * z) / 110));   // curentul indus depinde de viteza de variație a fluxului
    ac += (tinta - ac) * Math.min(1, d * 10);
    const x = P.x; x.clearRect(0, 0, 640, 250);
    const f = foto("bancInd"); if (f) x.drawImage(f, 0, 0, 640, 250);
    const magnet = (al) => { x.save(); x.globalAlpha = al; [["#ef7265", "#c9291c", "#8c1a10", -60, "N"], ["#7aa9ee", "#2a63c4", "#153b80", 0, "S"]].forEach(([a, b, c, dx, s]) => { const g = x.createLinearGradient(0, 127, 0, 159); g.addColorStop(0, a); g.addColorStop(0.35, b); g.addColorStop(1, c); cutieR(x, mx + dx, 127, 60, 32, 3, g, null); text(x, s, mx + dx + 30, 150, "#fff", "center", "900 19px Inter, sans-serif"); }); x.restore(); };
    x.fillStyle = "rgba(40,20,5,.28)"; if (mx + 60 > 318) { x.beginPath(); x.ellipse(Math.max(mx, 318 + (mx + 60 - 318) / 2), 163, Math.min(62, (mx + 60 - 318) / 2), 5, 0, 0, PI2); x.fill(); }
    magnet(1);
    if (f && mx - 60 < 318) { x.save(); x.globalAlpha = 0.42; x.drawImage(f, 0, 0, 636, 500, 0, 0, 318, 250); x.restore(); x.drawImage(f, 182, 150, 318, 214, 91, 75, 159, 107); }   // tubul transparent, apoi bobina în fața magnetului
    // acul și gradațiile galvanometrului
    for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.2; linie(x, 535 + 60 * Math.cos(a), 137 + 60 * Math.sin(a), 535 + (i ? 66 : 70) * Math.cos(a), 137 + (i ? 66 : 70) * Math.sin(a), "#333", i ? 1.3 : 2.2); }
    const a = -Math.PI / 2 + ac * 0.75; linie(x, 535 + 17 * Math.cos(a), 137 + 17 * Math.sin(a), 535 + 60 * Math.cos(a), 137 + 60 * Math.sin(a), "#c22a1e", 2.6);
    textF(x, "bobina", 169, 66, "#fff", "center"); textF(x, "galvanometrul", 537, 212, "#fff", "center");
    const m = Math.abs(vit) > 8;
    r.m.textContent = m ? (vit * (mx - 171) < 0 ? "se apropie de bobină" : "se îndepărtează de bobină") : "stă pe loc";
    r.c.textContent = !m || Math.abs(ac) < 0.05 ? "nu există" : ac > 0 ? "există, într-un sens" : "există, în sens opus";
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
  manevre(P, ctl, [{ k: "f", sina: [160, 246, 300, 246], et: "frecvența", el: [144, 251, "right"] }, { apasa: "p", at: () => [616, 20], et: "pauză / continuă", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (!pauza) t += dt;
    const f = +ctl.querySelector('[data-k="f"]').value; ctl.querySelector('[data-v="f"]').textContent = f;
    const x = P.x; x.clearRect(0, 0, 640, 260); const gf = x.createRadialGradient(320, 120, 20, 320, 130, 400); gf.addColorStop(0, "#1b2f5c"); gf.addColorStop(1, "#070d1f"); x.fillStyle = gf; x.fillRect(0, 0, 640, 260);
    const it = (s, X, Y2, c) => textF(x, s, X, Y2, c, "left", "italic 700 22px 'Times New Roman', serif");
    const X0 = 40, X1 = 600, Y = 140, k = f * PI2 / 560;
    const pt = (i, m) => { const s = Math.sin(k * i - t * 3); return m ? [X0 + i - 36 * s, Y + 58 * s] : [X0 + i, Y - 96 * s]; };
    [[1, "#5ad1ef", "rgba(90,209,239,.2)"], [0, "#ffb020", "rgba(255,176,32,.2)"]].forEach(([m, c, u]) => {
      x.beginPath(); x.moveTo(X0, Y); for (let i = 0; i <= 560; i += 4) x.lineTo(...pt(i, m)); x.lineTo(X0 + 560, Y); x.closePath(); x.fillStyle = u; x.fill();
      for (let i = 14; i < 560; i += 28) { const p = pt(i, m); if (Math.hypot(p[0] - X0 - i, p[1] - Y) > 12) sageata(x, X0 + i, Y, p[0], p[1], c, 1.8); }
      x.lineWidth = 3; x.strokeStyle = c; x.lineJoin = "round"; x.beginPath(); for (let i = 0; i <= 560; i += 4) { const p = pt(i, m); i ? x.lineTo(...p) : x.moveTo(...p); } x.stroke();
    });
    linie(x, X0 - 20, Y, X1 + 10, Y, "#fff", 2); sageata(x, X1 - 10, Y, X1 + 34, Y, "#fff", 3); it("c", 618, Y - 14, "#fff");
    it("E", 12, 34, "#ffc766"); it("B", 12, 246, "#8fe3f7");
    textF(x, "direcția de propagare", 628, 250, "#fff", "right");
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
  tabel(); ["stativ", "bilaOtel"].forEach(foto);
  const A = 9 * Math.PI / 180;
  manevre(P, ctl, [{ apasa: "s", at: () => [616, 250], et: "pornește / oprește", ep: "s" }, { apasa: "r", at: () => [616, 278], et: "reia", ep: "s" }, { next: "L", at: () => [616, 222], et: "altă lungime", ep: "s" }]);
  return bucla(P.c, () => {
    const now = performance.now(), Tp = T(), tt = faza === "gata" ? 0 : (now - t0) / 1000, th = A * Math.cos(PI2 * tt / Tp);
    const x = P.x; x.clearRect(0, 0, 640, 320);
    const px = 332, py = 44, lpx = st.L * 190;
    stativF(x, 640, 320, px, py, 0.4763);
    linie(x, px, py, px, py + lpx + 18, "rgba(13,26,51,.75)", 1.6, true);
    pendulF(x, px, py, lpx, th, 13);
    textF(x, "l = " + fx(st.L, 1) + " m", px + 78, py + 34, "#fff", "left", "700 17px Inter, system-ui, sans-serif");
    const tc = faza === "merge" ? (now - t0) / 1000 : faza === "oprit" ? (tStop - t0) / 1000 : 0;
    ctl.querySelector('[data-k="c"]').textContent = f2(tc) + " s";
    ctl.querySelector('[data-k="n"]').textContent = faza === "gata" ? "" : "oscilații complete: " + Math.floor(tt / Tp);
  });
};


/* =================== Capitolul III: unde electromagnetice și fizica nucleului =================== */
const C0 = 3e8;
/* domeniul scării după lungimea de undă (m) */
function domeniu(l) {
  if (l >= 0.3) return "unde radio";
  if (l >= 1e-3) return "microunde";
  if (l >= 7.6e-7) return "radiație infraroșie";
  if (l >= 3.8e-7) return "lumină vizibilă";
  if (l >= 1e-8) return "radiație ultravioletă";
  if (l >= 1e-11) return "raze X";
  return "radiație gama";
}
/* culoarea luminii vizibile după lungimea de undă */
function culoareLambda(l) {
  const n = l * 1e9; let r = 0, g = 0, b = 0;
  if (n < 440) { r = (440 - n) / 60; b = 1; } else if (n < 490) { g = (n - 440) / 50; b = 1; } else if (n < 510) { g = 1; b = (510 - n) / 20; }
  else if (n < 580) { r = (n - 510) / 70; g = 1; } else if (n < 645) { r = 1; g = (645 - n) / 65; } else r = 1;
  return `rgb(${Math.round(255 * Math.min(1, r))},${Math.round(255 * Math.min(1, g))},${Math.round(255 * Math.min(1, b))})`;
}
/* durată scrisă omenește */
function durata(t) {
  if (t < 1) return sci(t, 2) + " s";
  if (t < 120) return fx(t, t < 10 ? 2 : 1) + " s";
  if (t < 7200) return fx(t / 60, 1) + " min";
  if (t < 86400 * 2) return fx(t / 3600, 1) + " h";
  return fx(t / (365.25 * 86400), 1) + " ani";
}

/* ---------- 3.1 Lungimea de undă și frecvența ---------- */
S.undaLambda = (el) => {
  const C = culori(), box = cutie(el, "Simulare: frecvența și lungimea de undă");
  indemn(box, "Mută glisorul: când frecvența crește, lungimea de undă scade, iar unda trece în alt domeniu al scării.");
  const P = panza(box, 640, 220, "O undă electromagnetică a cărei lungime de undă se schimbă cu frecvența");
  const r = afisaj(box, [["nu", "Frecvența ν"], ["l", "Lungimea de undă λ"], ["T", "Perioada T"], ["d", "Domeniul"]]);
  const ctl = controale(box, `<label>Frecvența (scară logaritmică) <input type="range" data-k="f" min="0" max="100" step="1" value="30"></label>`);
  Object.assign(r.d.style, { fontSize: "13.5px", letterSpacing: "-.02em", lineHeight: "1.25", whiteSpace: "normal" });   // numele domeniului încape în casetă
  const F = ctl.querySelector('[data-k="f"]'); let t = 0;
  manevre(P, ctl, [{ k: "f", sina: [130, 18, 400, 18], et: "frecvența", el: [112, 23, "right"] }]);
  return bucla(P.c, (dt) => {
    t += dt;
    const f = +F.value, nu = Math.pow(10, 4 + f * 0.15), l = C0 / nu, dom = domeniu(l);
    const x = P.x; x.clearRect(0, 0, 640, 220); const gf = x.createRadialGradient(320, 100, 20, 320, 110, 400); gf.addColorStop(0, "#1b2f5c"); gf.addColorStop(1, "#070d1f"); x.fillStyle = gf; x.fillRect(0, 0, 640, 220);
    const px = 260 - f * 2.3, col = dom === "lumină vizibilă" ? culoareLambda(l) : "#ffb020";          // lungimea de undă desenată (în pixeli)
    linie(x, 10, 110, 612, 110, "#fff", 2); sageata(x, 600, 110, 634, 110, "#fff", 3);
    const und = () => { x.beginPath(); for (let i = 0; i <= 580; i += 1) { const y = 110 - 62 * Math.sin(PI2 * (i / px) - t * 4); i ? x.lineTo(20 + i, y) : x.moveTo(20, y); } };
    und(); x.lineTo(600, 110); x.lineTo(20, 110); x.closePath(); x.globalAlpha = 0.18; x.fillStyle = col; x.fill(); x.globalAlpha = 1;
    if (px > 90) for (let i = 10; i < 580; i += 20) { const h = 62 * Math.sin(PI2 * (i / px) - t * 4); if (Math.abs(h) > 14) sageata(x, 20 + i, 110, 20 + i, 110 - h, col, 1.8); }
    und(); x.lineJoin = "round"; x.strokeStyle = col; x.globalAlpha = 0.3; x.lineWidth = 8; x.stroke(); x.globalAlpha = 1; x.lineWidth = 3.2; x.stroke();
    const ph = (t * 4 / PI2 * px) % px, x0 = 20 + ((px / 4 + ph) % px);   // primul maxim vizibil
    if (x0 + px < 600) { linie(x, x0, 40, x0, 196, "rgba(255,255,255,.7)", 1.3, true); linie(x, x0 + px, 40, x0 + px, 196, "rgba(255,255,255,.7)", 1.3, true); sageata(x, x0 + px / 2, 198, x0, 198, "#5ad1ef", 2.4); sageata(x, x0 + px / 2, 198, x0 + px, 198, "#5ad1ef", 2.4); textF(x, "λ", x0 + px / 2, 191, "#8fe3f7", "center", "italic 700 21px 'Times New Roman', serif"); }
    textF(x, dom, 626, 26, "#fff", "right", "800 15px Inter, sans-serif");
    r.nu.textContent = sci(nu, 2) + " Hz"; r.l.textContent = sci(l, 2) + " m"; r.T.textContent = sci(1 / nu, 2) + " s"; r.d.textContent = window.I18N ? window.I18N.t(dom) : dom;
  });
};

/* ---------- 3.2 Cât timp merge lumina ---------- */
S.vitezaLumina = (el) => {
  ["laser", "pamant", "luna", "soare", "marte", "jupiter"].forEach(foto);
  const C = culori(), box = cutie(el, "Simulare: cât timp călătorește lumina");
  indemn(box, "Alege ținta și trimite semnalul. Animația este încetinită, dar timpul afișat este cel real.");
  const P = panza(box, 640, 200, "Un semnal luminos pleacă de pe Pământ spre o țintă aleasă");
  const T = [["Luna", 3.84e8], ["Soarele", 1.5e11], ["Marte (cel mai aproape)", 7.8e10], ["Jupiter", 6.3e11], ["Proxima Centauri", 4.0e16]];
  const r = afisaj(box, [["r", "Distanța"], ["t", "Timpul de propagare"], ["m", "Pe ecran"]]);
  const ctl = controale(box, `<label>Ținta <select class="inp" data-k="t">${T.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select></label><button class="btn" data-k="go">Trimite semnalul</button>`);
  Object.assign(r.m.style, { fontSize: "13px", letterSpacing: "-.02em", lineHeight: "1.25", whiteSpace: "normal" });
  const S1 = ctl.querySelector('[data-k="t"]'); let u = -1;
  ctl.querySelector('[data-k="go"]').onclick = () => { u = 0; };
  S1.onchange = () => { u = -1; };
  manevre(P, ctl, [{ next: "t", at: () => [24, 24], et: "altă țintă" }, { apasa: "go", at: () => [24, 182], et: "trimite semnalul" }]);
  return bucla(P.c, (dt) => {
    const [nume, d] = T[+S1.value], t = d / C0;
    if (u >= 0 && u < 1) u = Math.min(1, u + dt / 2.5);
    const x = P.x, k = +S1.value, tx = 560, R = [26, 62, 34, 52, 15][k], gx = 106, ex = tx - R - 4; x.clearRect(0, 0, 640, 200); x.fillStyle = "#050a18"; x.fillRect(0, 0, 640, 200);
    const cer = foto("laser"); if (cer) x.drawImage(cer, 0, 120, 1344, 420, 0, 0, 640, 200);
    linie(x, gx, 100, ex, 100, "rgba(255,255,255,.55)", 1.6, true);
    if (u >= 0) { const px = gx + (ex - gx) * u; linie(x, gx, 100, px, 100, "rgba(94,255,140,.35)", 10); linie(x, gx, 100, px, 100, "#5dff8f", 3.4); const g = x.createRadialGradient(px, 100, 1, px, 100, 16); g.addColorStop(0, "#fff"); g.addColorStop(0.35, "rgba(120,255,160,.9)"); g.addColorStop(1, "rgba(94,255,140,0)"); x.fillStyle = g; x.beginPath(); x.arc(px, 100, 16, 0, PI2); x.fill(); }
    const pa = foto("pamant"); if (pa) x.drawImage(pa, 24, 62, 76, 76); else pamant(x, 62, 100, 38);
    const im = foto(["luna", "soare", "marte", "jupiter"][k] || "luna");
    if (k === 4) { const g = x.createRadialGradient(tx, 100, 2, tx, 100, 42); g.addColorStop(0, "#fff1e6"); g.addColorStop(0.28, "#ff8a5c"); g.addColorStop(0.45, "rgba(230,70,40,.55)"); g.addColorStop(1, "rgba(230,70,40,0)"); x.fillStyle = g; x.beginPath(); x.arc(tx, 100, 42, 0, PI2); x.fill(); }
    else if (im) { const q = k === 1 ? R * 1.3 : R; x.drawImage(im, tx - q, 100 - q, 2 * q, 2 * q); }
    textF(x, "Pământul", 62, 162, "#fff", "center"); textF(x, nume, k === 2 ? 632 : tx, 186, "#fff", k === 2 ? "right" : "center");
    r.r.textContent = sci(d, 2) + " m"; r.t.textContent = durata(t); r.m.textContent = u < 0 ? "—" : u < 1 ? "semnalul este pe drum" : "semnalul a ajuns";
  });
};

/* ---------- 3.3 Scara undelor ---------- */
S.spectru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: scara undelor electromagnetice");
  indemn(box, "Trage indicatorul de-a lungul scării sau apasă pe un domeniu și citește proprietățile lui.");
  const P = panza(box, 640, 300, "Scara undelor electromagnetice, de la undele radio la razele gama");
  const r = afisaj(box, [["d", "Domeniul"], ["l", "λ"], ["nu", "ν"], ["m", "λ este cât"], ["s", "Sursa"], ["a", "Aplicații"]]);
  ["d", "m", "s", "a"].forEach((k) => Object.assign(r[k].style, { fontSize: "13px", letterSpacing: "-.02em", lineHeight: "1.3", whiteSpace: "normal" }));
  const INFO = {
    "unde radio": ["antene, circuite oscilante", "radio, televiziune, comunicații"],
    "microunde": ["antene speciale, magnetroane", "radar, telefonie mobilă, Wi-Fi, cuptor cu microunde"],
    "radiație infraroșie": ["corpurile încălzite", "telecomenzi, termoviziune, încălzire"],
    "lumină vizibilă": ["Soarele, becurile, flacăra", "vederea, fotografia, iluminatul"],
    "radiație ultravioletă": ["Soarele, lămpile cu mercur", "dezinfectare, bronzare (cu protecție)"],
    "raze X": ["frânarea electronilor rapizi", "radiografie, controlul bagajelor"],
    "radiație gama": ["nucleele atomice", "tratarea tumorilor, sterilizare"]
  };
  const lg = (X) => 3 - (X - 20) / 600 * 17;          // poziția pe scară -> lg(λ/m): de la 10³ m la 10⁻¹⁴ m
  let X = 300;
  const ctl = controale(box, "");
  tragere(P, { start: (a, b) => b > 180, muta: (a) => { X = Math.max(20, Math.min(620, a)); }, lasa: () => {} });
  // fotografia domeniului: [cheia, de unde începe decupajul pe verticală]
  const IMGD = { "unde radio": ["spRadio", 250], "microunde": ["spMicro", 170], "radiație infraroșie": ["spIr", 190], "lumină vizibilă": ["spViz", 60], "radiație ultravioletă": ["spUv", 230], "raze X": ["spX", 180], "radiație gama": ["spG", 191] };
  Object.values(IMGD).forEach(([k]) => foto(k));
  const CUL = { "unde radio": "#5f7fc0", "microunde": "#86a0dc", "radiație infraroșie": "#c94a30", "radiație ultravioletă": "#8a4fd6", "raze X": "#4f78cc", "radiație gama": "#e0b400" };
  // obiecte cu dimensiunea apropiată de λ, pentru puterile lui 10 de la 10³ m la 10⁻¹⁴ m
  const CAT = ["un deal", "un stadion", "o casă", "un copil", "un măr", "o unghie", "vârful unui creion", "grosimea unui fir de păr", "o celulă", "o bacterie", "un virus", "membrana unei celule", "o moleculă", "un atom", "de 10 ori mai puțin decât un atom", "de 100 de ori mai puțin decât un atom", "de 1000 de ori mai puțin decât un atom", "un nucleu atomic"];
  const f12 = "700 12.5px Inter, system-ui, sans-serif", HF = 180; let fz = 0;
  cursorPoz(P, ctl, 'Lungimea de undă', () => (X - 20) / 600, (u) => { X = 20 + 600 * u; });
  manevre(P, ctl, [{ semn: 1, at: () => [X, 222] }]);
  return bucla(P.c, (dt) => {
    const x = P.x, l = Math.pow(10, lg(X)), d = domeniu(l), T = (s) => (window.I18N ? window.I18N.t(s) : s);
    x.clearRect(0, 0, 640, 300); const g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, "#1b2f5c"); g.addColorStop(1, "#070d1f"); x.fillStyle = g; x.fillRect(0, 0, 640, 300);
    const im = foto(IMGD[d][0]); if (im) x.drawImage(im, 0, IMGD[d][1], 1344, 378, 0, 0, 640, HF);
    x.fillStyle = "rgba(5,12,32,.35)"; x.fillRect(0, 0, 640, HF);
    // unda, desenată schematic: perioada desenată scade de la 300 px la 7 px
    const per = 300 * Math.pow(7 / 300, (X - 20) / 600); fz = (fz + Math.min(dt, .05) * 60 / per) % 1;
    x.beginPath(); for (let i = 0; i <= 640; i += Math.min(3, per / 12)) { const y = 104 - 34 * Math.sin(2 * Math.PI * (i / per - fz)); i ? x.lineTo(i, y) : x.moveTo(i, y); }
    x.lineJoin = "round"; x.strokeStyle = "rgba(5,14,40,.7)"; x.lineWidth = per < 14 ? 3 : 7; x.stroke(); x.strokeStyle = d === "lumină vizibilă" ? culoareLambda(l) : "#7ee0f5"; x.lineWidth = per < 14 ? 1.6 : 3.4; x.stroke();
    textF(x, d, 16, 30, "#fff", "left", "800 20px Inter, system-ui, sans-serif"); textF(x, "unda este desenată schematic", 628, 170, "#dbe8ff", "right", f12);
    // scara
    for (let i = 20; i < 620; i += 1) { const li = Math.pow(10, lg(i)), q = domeniu(li); x.fillStyle = CUL[q] || culoareLambda(li); x.fillRect(i, 206, Math.min(2.5, 620 - i), 32); }
    [[3, "1 km"], [0, "1 m"], [-3, "1 mm"], [-6, "1 μm"], [-9, "1 nm"], [-12, "1 pm"]].forEach(([k, t]) => { const px = 20 + (3 - k) / 17 * 600; linie(x, px, 238, px, 247, "#fff", 2); textF(x, t, px, 263, "#fff", px < 40 ? "left" : "center", f12); });
    sageata(x, 200, 290, 440, 290, "#ffb020", 2.5); textF(x, "λ scade, ν crește", 320, 282, "#fff", "center", f12);
    linie(x, X, 202, X, 242, "#071024", 5); linie(x, X, 202, X, 242, "#fff", 2.5); x.fillStyle = "#fff"; x.strokeStyle = "#071024"; x.lineWidth = 2; x.beginPath(); x.moveTo(X, 206); x.lineTo(X - 10, 187); x.lineTo(X + 10, 187); x.closePath(); x.stroke(); x.fill();
    r.d.textContent = T(d); r.l.textContent = sci(l, 2) + " m"; r.nu.textContent = sci(C0 / l, 2) + " Hz"; r.m.textContent = T(CAT[Math.min(17, Math.round(3 - lg(X)))]); r.s.textContent = T(INFO[d][0]); r.a.textContent = T(INFO[d][1]);
  });
};

/* ---------- 3.4 Propagarea undelor radio ---------- */
S.radioUnde = (el) => {
  const C = culori(), box = cutie(el, "Simulare: cum se propagă undele radio");
  indemn(box, "Alege lungimea de undă și urmărește unde ajunge semnalul emis de antenă.");
  const P = panza(box, 640, 300, "Undele radio de diferite lungimi se propagă diferit în jurul Pământului");
  const B = [["unde lungi (1–10 km)", 3000], ["unde medii (100–1000 m)", 300], ["unde scurte (10–100 m)", 30], ["unde ultrascurte (sub 10 m)", 3]];
  const r = afisaj(box, [["l", "λ"], ["nu", "ν"], ["p", "Cum se propagă"]]);
  Object.assign(r.p.style, { fontSize: "13px", letterSpacing: "-.02em", lineHeight: "1.3", whiteSpace: "normal" }); ["undeRadio", "satelit"].forEach(foto);
  const ctl = controale(box, `<label>Banda <select class="inp" data-k="b">${B.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select></label>`);
  const SB = ctl.querySelector('[data-k="b"]'); let t = 0;
  SB.onchange = () => { t = 0; };
  const K = 640 / 1344, sol = (x) => (414 + (x / K - 330) ** 2 / 7240 - 60) * K, iono = (x) => sol(x) - 88, A = 170;   // orizontul din fotografie și stratul ionosferei
  // drumul undei pentru fiecare bandă, perioada și amplitudinea desenate, culoarea
  const pas = (x1, x2, f) => Array.from({ length: 41 }, (_, i) => { const x = x1 + (x2 - x1) * i / 40; return [x, f(x)]; });
  const lipit = pas(A + 6, 606, (x) => sol(x) - 11), Z = [[A, sol(A) - 30], [278, iono(278) + 12], [386, sol(386) - 2], [494, iono(494) + 12], [600, sol(600) - 26]];
  const D = [[lipit, 40, 9, "#ffd166", .35], [lipit, 26, 8, "#ffb066", .6], [Z, 15, 6, "#7ee787", .25], [[[A, sol(A) - 30], [330, 34]], 7, 4, "#5ad1ef", 0]];
  const MSG = ["ocolesc suprafața Pământului", "ocolesc suprafața Pământului", "se reflectă de ionosferă și de Pământ", "trec prin ionosferă în spațiul cosmic"];
  const turn = (x, px, h) => { const y = sol(px); for (const [c, g] of [["#0a1630", 6], ["#fff", 2.4]]) { x.strokeStyle = c; x.lineWidth = g; x.lineCap = "round"; x.beginPath(); x.moveTo(px - 7, y + 3); x.lineTo(px, y - h); x.lineTo(px + 7, y + 3); x.moveTo(px - 4.5, y - h * .28); x.lineTo(px + 4.5, y - h * .28); x.stroke(); } };
  manevre(P, ctl, [{ next: "b", at: () => [24, 24], et: "altă bandă" }]);
  return bucla(P.c, (dt) => {
    t += Math.min(dt, .05);
    const i = +SB.value, l = B[i][1], x = P.x, [L, per, am, col, sl] = D[i], u = Math.min(1, t / 2.4), T = (s) => (window.I18N ? window.I18N.t(s) : s);
    x.clearRect(0, 0, 640, 300); x.fillStyle = "#050a18"; x.fillRect(0, 0, 640, 300); const im = foto("undeRadio"); if (im) x.drawImage(im, 0, 60, 1344, 630, 0, 0, 640, 300);
    x.strokeStyle = "rgba(177,139,255,.42)"; x.lineWidth = 24; x.beginPath(); for (let q = -10; q <= 650; q += 10) q > -10 ? x.lineTo(q, iono(q)) : x.moveTo(q, iono(q)); x.stroke();
    textF(x, "ionosfera", 14, iono(40) + 5);
    let tot = 0; for (let k = 1; k < L.length; k++) tot += Math.hypot(L[k][0] - L[k - 1][0], L[k][1] - L[k - 1][1]);
    x.beginPath(); let s = 0, gata = false;
    for (let k = 1; k < L.length && !gata; k++) { const [x1, y1] = L[k - 1], [x2, y2] = L[k], d = Math.hypot(x2 - x1, y2 - y1); for (let q = 0; q < d; q += .8) { const w = s + q; if (w > tot * u) { gata = true; break; } const f = Math.sin(2 * Math.PI * (w - t * 45) / per) * am * (1 - sl * w / tot) * Math.min(1, w / 14), X = x1 + (x2 - x1) * q / d - (y2 - y1) / d * f, Y = y1 + (y2 - y1) * q / d + (x2 - x1) / d * f; w ? x.lineTo(X, Y) : x.moveTo(X, Y); } s += d; }
    x.lineJoin = "round"; x.lineCap = "round"; x.strokeStyle = "rgba(5,14,40,.75)"; x.lineWidth = i === 3 ? 4.5 : 6; x.stroke(); x.strokeStyle = col; x.lineWidth = i === 3 ? 2 : 3; x.stroke();
    turn(x, A, 30); turn(x, 604, 26); textF(x, "emițător", A, sol(A) + 24, "#fff", "center"); textF(x, "receptor", 598, sol(604) + 24, "#fff", "center");
    const sa = foto("satelit"); if (sa) x.drawImage(sa, 298, 6, 82, 30); textF(x, "satelit", 390, 26);
    if (u >= 1) { const [px, py] = i === 3 ? [339, 21] : [604, sol(604) - 26], R = 12 + (t * 14) % 14; x.strokeStyle = "rgba(126,231,135," + (1 - (R - 12) / 14).toFixed(2) + ")"; x.lineWidth = 3; x.beginPath(); x.arc(px, py, R, 0, PI2); x.stroke(); }
    r.l.textContent = (l >= 1000 ? fx(l / 1000, 0) + " km" : fx(l, 0) + " m") + " (" + T("exemplu") + ")"; r.nu.textContent = sci(C0 / l, 2) + " Hz"; r.p.textContent = T(MSG[i]);
  });
};

/* ---------- 3.5 Experimentul lui Rutherford ---------- */
S.rutherford = (el) => {
  const C = culori(), box = cutie(el, "Simulare: experimentul lui Rutherford");
  indemn(box, "Particulele α zboară spre un atom. Compară modelul planetar cu modelul lui Thomson și numără particulele deviate.");
  const P = panza(box, 640, 300, "Particule α deviate de nucleul unui atom");
  const r = afisaj(box, [["a", "Aproape nedeviate (< 10°)"], ["b", "Deviate (10°–90°)"], ["c", "Întoarse (> 90°)"]]);
  const ctl = controale(box, `<label>Modelul <select class="inp" data-k="m"><option value="r">planetar (Rutherford)</option><option value="t">Thomson</option></select></label>
    <label>Atomul <select class="inp" data-k="z"><option value="79">aur (Z = 79)</option><option value="47">argint (Z = 47)</option><option value="13">aluminiu (Z = 13)</option></select></label><label>Fasciculul <select class="inp" data-k="f"><option value="120">larg</option><option value="16">îngust, spre nucleu</option></select></label><button class="btn alt" data-k="r">Reia numărătoarea</button>`);
  const SM = ctl.querySelector('[data-k="m"]'), SZ = ctl.querySelector('[data-k="z"]'), SF = ctl.querySelector('[data-k="f"]');
  const cx = 330, cy = 150, RT = 80; let parts = [], urme = [], n = [0, 0, 0], tn = 0, fe = 0;
  const reset = () => { parts = []; urme = []; n = [0, 0, 0]; };
  ctl.querySelector('[data-k="r"]').onclick = reset; SM.onchange = reset; SZ.onchange = reset; SF.onchange = reset;
  // un pas de calcul: particule noi, forța de respingere, numărarea celor care au ieșit din cadru
  const pas = (dt) => {
    const Z = +SZ.value, thom = SM.value === "t", K = 86400 * Z / 79;
    const lat = +SF.value, T0 = lat > 50 ? 0.022 : 0.07; tn += dt; while (tn > T0) { tn -= T0; const b = (Math.random() - 0.5) * 2 * lat; parts.push({ x: 0, y: cy + b, vx: 240, vy: 0, tr: [[0, cy + b]] }); }
    for (const p of parts) {
      // forța de respingere dintre particula α și sarcina pozitivă: nucleu punctiform (k/d²) sau sferă încărcată uniform (k·d/R³)
      for (let rest = dt, s = 0; rest > 1e-6 && s < 400; s++) {
        const dx = p.x - cx, dy = p.y - cy, d = Math.max(.4, Math.hypot(dx, dy)), h = Math.min(rest, thom ? .01 : Math.max(.0004, d / 240 * .06));
        const F = thom ? (d < RT ? K * d / (RT * RT * RT) : 0) : (d < 128 ? K / (d * d) : 0);
        p.vx += F * dx / d * h; p.vy += F * dy / d * h; p.x += p.vx * h; p.y += p.vy * h; rest -= h;
      }
      p.tr.push([p.x, p.y]);
    }
    parts = parts.filter((p) => {
      if (p.x > -10 && p.x < 650 && p.y > -10 && p.y < 310) return true;
      const a = Math.abs(Math.atan2(p.vy, p.vx)) * 180 / Math.PI; n[a < 10 ? 0 : a < 90 ? 1 : 2]++;
      if (a >= 10) { urme.push(p.tr); if (urme.length > 14) urme.shift(); }
      return false;
    });
  };
  manevre(P, ctl, [{ next: "m", at: () => [616, 22], et: "alt model", ep: "s" }, { next: "z", at: () => [616, 48], et: "alt nucleu", ep: "s" }, { next: "f", at: () => [24, 254], et: "alt fascicul" }, { apasa: "r", at: () => [24, 280], et: "reia" }]);
  return bucla(P.c, (dt) => {
    if (!parts.length && !n[0]) for (let i = 0; i < 90; i++) pas(1 / 30);      // la pornire fasciculul a ajuns deja la atom
    pas(Math.min(dt, .05));
    const thom = SM.value === "t";
    const x = P.x, g0 = x.createRadialGradient(cx, cy, 20, cx, cy, 420); g0.addColorStop(0, "#1d3364"); g0.addColorStop(1, "#060b1a"); x.fillStyle = g0; x.fillRect(0, 0, 640, 300);
    const bila = (px, py, R, a, b, c, s) => { const g = x.createRadialGradient(px - R * .35, py - R * .4, R * .1, px, py, R); g.addColorStop(0, a); g.addColorStop(.5, b); g.addColorStop(1, c); x.fillStyle = g; x.beginPath(); x.arc(px, py, R, 0, PI2); x.fill(); if (s) { x.fillStyle = "#fff"; x.font = "900 " + R * 1.6 + "px Inter, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, px, py + .5); x.textBaseline = "alphabetic"; } };
    if (thom) {
      const g = x.createRadialGradient(cx - 28, cy - 30, 8, cx, cy, RT); g.addColorStop(0, "rgba(255,200,190,.6)"); g.addColorStop(.65, "rgba(229,90,85,.42)"); g.addColorStop(1, "rgba(150,30,40,.6)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, RT, 0, PI2); x.fill();
      x.fillStyle = "rgba(255,255,255,.8)"; x.font = "900 15px Inter, system-ui, sans-serif"; x.textAlign = "center"; [[-50, -30], [0, -58], [48, -34], [-8, -4], [58, 16], [-56, 26], [-18, 58], [32, 56]].forEach(([a, b]) => x.fillText("+", cx + a, cy + b + 5));
      [[-28, -38], [26, -26], [-34, 8], [14, 22], [44, 38], [-4, 40]].forEach(([a, b]) => bila(cx + a, cy + b, 6.5, "#bfe0ff", "#2f7fe0", "#0d3478", "−"));
    } else {
      [0, 60, 120].forEach((u, i) => { const R = u * Math.PI / 180, rx = 128, ry = 44; x.strokeStyle = "rgba(143,180,234,.5)"; x.lineWidth = 1.3; x.beginPath(); x.ellipse(cx, cy, rx, ry, R, 0, PI2); x.stroke();
        fe += dt * .5; const q = fe + i * 2.1, a = rx * Math.cos(q), b = ry * Math.sin(q); bila(cx + a * Math.cos(R) - b * Math.sin(R), cy + a * Math.sin(R) + b * Math.cos(R), 6, "#bfe0ff", "#2f7fe0", "#0d3478", "−"); });
      const g = x.createRadialGradient(cx, cy, 2, cx, cy, 26); g.addColorStop(0, "rgba(255,143,128,.8)"); g.addColorStop(1, "rgba(255,143,128,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 26, 0, PI2); x.fill(); bila(cx, cy, 7, "#ffd0c8", "#e5484d", "#7a1016", "+");
    }
    x.lineJoin = "round";
    for (const tr of urme) { x.strokeStyle = "rgba(255,143,128,.55)"; x.lineWidth = 1.6; x.beginPath(); tr.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }
    for (const p of parts) { const dv = Math.abs(p.vy) > 42 || p.vx < 0; x.strokeStyle = dv ? "#ff6b5e" : "rgba(255,209,102,.4)"; x.lineWidth = dv ? 3 : 1.6; x.beginPath(); p.tr.slice(dv ? -60 : -9).forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.fillStyle = dv ? "#ff6b5e" : "#ffb020"; x.beginPath(); x.arc(p.x, p.y, dv ? 5 : 3.6, 0, PI2); x.fill(); x.fillStyle = "rgba(255,255,255,.8)"; x.beginPath(); x.arc(p.x - 1.1, p.y - 1.2, 1.2, 0, PI2); x.fill(); }
    textF(x, "particule α", 12, 24); textF(x, thom ? "modelul lui Thomson" : "nucleul", thom ? cx : cx + 14, thom ? cy - RT - 12 : cy - 16, "#fff", thom ? "center" : "left");
    textF(x, "desenul nu este la scară", 630, 290, "#dbe8ff", "right", "700 12.5px Inter, system-ui, sans-serif");
    r.a.textContent = n[0]; r.b.textContent = n[1]; r.c.textContent = n[2];
  });
};

/* ---------- 3.6 Construiește un nucleu ---------- */
const SIMB = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe", "Cs", "Ba", "La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg", "Tl", "Pb", "Bi", "Po", "At", "Rn", "Fr", "Ra", "Ac", "Th", "Pa", "U"];
const NUME = ["", "hidrogen", "heliu", "litiu", "beriliu", "bor", "carbon", "azot", "oxigen", "fluor", "neon"];
S.nucleu = (el) => {
  const C = culori(), box = cutie(el, "Simulare: construiește un nucleu");
  indemn(box, "Adaugă sau scoate protoni și neutroni. Urmărește cum se schimbă elementul și izotopul.");
  const P = panza(box, 640, 300, "Nucleul unui atom construit din protoni și neutroni");
  const r = afisaj(box, [["e", "Elementul"], ["z", "Z (protoni)"], ["n", "N (neutroni)"], ["a", "A (nucleoni)"], ["s", "În natură"]]);
  const ctl = controale(box, `<button class="btn" data-k="p+">+ proton</button><button class="btn alt" data-k="p-">− proton</button><button class="btn" data-k="n+">+ neutron</button><button class="btn alt" data-k="n-">− neutron</button>`);
  ["e", "s"].forEach((q) => Object.assign(r[q].style, { fontSize: "13px", letterSpacing: "-.02em", lineHeight: "1.3", whiteSpace: "normal" }));
  let Z = 3, N = 4;
  const STAB = { "1-0": 1, "1-1": 1, "1-2": 2, "2-1": 1, "2-2": 1, "3-3": 1, "3-4": 1, "4-5": 1, "4-6": 2, "5-5": 1, "5-6": 1, "6-6": 1, "6-7": 1, "6-8": 2, "7-7": 1, "7-8": 1, "8-8": 1, "8-9": 1, "8-10": 1, "9-10": 1, "10-10": 1, "10-11": 1, "10-12": 1 };
  ctl.querySelectorAll("button").forEach((b) => b.onclick = () => { const k = b.dataset.k; if (k === "p+") Z = Math.min(10, Z + 1); if (k === "p-") Z = Math.max(1, Z - 1); if (k === "n+") N = Math.min(12, N + 1); if (k === "n-") N = Math.max(0, N - 1); });
  // locurile nucleonilor: noduri ale unei rețele compacte, de la centru spre margine, rotite apoi încet
  const LOC = []; for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) if ((a + b + c) % 2 === 0) LOC.push([a, b, c]);
  const cen = (q) => (q[0] - .28) ** 2 + (q[1] - .22) ** 2 + (q[2] - .17) ** 2; LOC.sort((p, q) => cen(p) - cen(q));
  const bilaN = (x, px, py, R, c, s) => { const g = x.createRadialGradient(px - R * .35, py - R * .4, R * .1, px, py, R); g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]); x.fillStyle = g; x.beginPath(); x.arc(px, py, R, 0, PI2); x.fill(); if (s) { x.fillStyle = "#fff"; x.font = "900 " + R * 1.45 + "px Inter, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, px, py + .5); x.textBaseline = "alphabetic"; } };
  const CP = ["#ffc4bb", "#d8322f", "#6d0c12"], CN = ["#b9d6ff", "#2f6fd0", "#0c2a63"], CE = ["#eafffb", "#19b8a6", "#07554d"], X0 = 220, Y0 = 146;
  let t = 0;
  manevre(P, ctl, [{ apasa: "p+", at: () => [24, 24], et: "+ proton" }, { apasa: "p-", at: () => [24, 50], et: "− proton" }, { apasa: "n+", at: () => [616, 24], et: "+ neutron", ep: "s" }, { apasa: "n-", at: () => [616, 50], et: "− neutron", ep: "s" }]);
  return bucla(P.c, (dt) => {
    t += Math.min(dt, .05); const x = P.x, tot = Z + N, bg = x.createRadialGradient(X0, Y0, 20, X0, Y0, 430); bg.addColorStop(0, "#1d3364"); bg.addColorStop(1, "#060b1a"); x.fillStyle = bg; x.fillRect(0, 0, 640, 300);
    // electronii: 2 pe primul strat, ceilalți pe al doilea
    const el = []; for (let i = 0; i < Z; i++) { const st = i < 2 ? 0 : 1, nr = st ? Z - 2 : Math.min(2, Z), a = t * (st ? .55 : .9) + (st ? i - 2 : i) * PI2 / nr; el.push([X0 + [118, 178][st] * Math.cos(a), Y0 + [62, 104][st] * Math.sin(a)]); }
    for (let st = 0; st < (Z > 2 ? 2 : 1); st++) { x.strokeStyle = "rgba(111,207,194,.55)"; x.lineWidth = 1.4; x.beginPath(); x.ellipse(X0, Y0, [118, 178][st], [62, 104][st], 0, 0, PI2); x.stroke(); }
    const ca = Math.cos(t * .35), sa = Math.sin(t * .35), cb = Math.cos(.5), sb = Math.sin(.5), D = 18.5; let sx = 0, sy = 0, sz = 0; for (let i = 0; i < tot; i++) { sx += LOC[i][0]; sy += LOC[i][1]; sz += LOC[i][2]; }
    let pz = Z, nn = N; const B = []; for (let i = 0; i < tot; i++) { const pr = nn === 0 || (pz > 0 && pz / (pz + nn) >= (i % 2 ? .5001 : .4)); if (pr) pz--; else nn--; const a = LOC[i][0] - sx / tot, b = LOC[i][1] - sy / tot, c = LOC[i][2] - sz / tot, u = a * ca + c * sa, w = -a * sa + c * ca; B.push([X0 + u * D, Y0 + (b * cb - w * sb) * D, b * sb + w * cb, pr]); }
    B.sort((p, q) => p[2] - q[2]).forEach(([a, b, , pr]) => bilaN(x, a, b, 15, pr ? CP : CN, pr ? "+" : ""));
    el.forEach(([a, b]) => bilaN(x, a, b, 6.5, CE, "−"));
    [[CP, "+", "proton"], [CN, "", "neutron"], [CE, "−", "electron"]].forEach(([c, s, n], i) => { bilaN(x, 24 + i * 118, 280, i === 2 ? 6.5 : 9, c, s); textF(x, n, 40 + i * 118, 285); });
    textF(x, "desenul nu este la scară", 628, 285, "#dbe8ff", "right", "700 12.5px Inter, system-ui, sans-serif");
    const s = SIMB[Z], k = STAB[Z + "-" + N]; x.fillStyle = "#fff"; x.textAlign = "right"; x.font = "700 40px 'Times New Roman', serif"; x.fillText(String(Z + N), 508, 100); x.fillText(String(Z), 508, 168); x.textAlign = "left"; x.font = "700 100px 'Times New Roman', serif"; x.fillText(s, 514, 158);
    textF(x, k === 1 ? "izotop stabil" : k === 2 ? "izotop radioactiv" : "nu se întâlnește", 530, 212, k === 1 ? "#7ee787" : k === 2 ? "#ffd166" : "#ff9b8f", "center");
    r.e.textContent = (window.I18N ? window.I18N.t(NUME[Z]) : NUME[Z]) + " (\u200b" + s + ")"; r.z.textContent = Z; r.n.textContent = N; r.a.textContent = Z + N;
    const st = k === 1 ? "izotop stabil" : k === 2 ? "izotop radioactiv" : "nu se întâlnește (prea instabil)";
    r.s.textContent = window.I18N ? window.I18N.t(st) : st;
  });
};

/* ---------- 3.7 Dezintegrări α și β pe diagrama N–Z ---------- */
S.dezintegrare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dezintegrările α și β");
  indemn(box, "Alege nucleul și aplică dezintegrări. Pe diagramă: α deplasează nucleul cu 2 în jos și 2 la stânga, β cu 1 în sus și 1 la stânga.");
  const P = panza(box, 640, 340, "Drumul nucleului pe diagrama numărul de neutroni – numărul de protoni");
  const ST = [["U", 92, 238], ["Th", 90, 232], ["Ra", 88, 226], ["Rn", 86, 222], ["Bi", 83, 210], ["Tl", 81, 210]];
  const r = afisaj(box, [["x", "Nucleul"], ["z", "Z"], ["a", "A"], ["n", "N"], ["s", "Dezintegrări"]]);
  const ctl = controale(box, `<label>Nucleul inițial <select class="inp" data-k="s">${ST.map((x, i) => `<option value="${i}">${x[0]}-${x[2]}</option>`).join("")}</select></label><button class="btn" data-k="a">Dezintegrare α</button><button class="btn" data-k="b">Dezintegrare β</button><button class="btn alt" data-k="r">Reia</button>`);
  const SS = ctl.querySelector('[data-k="s"]'); let drum = [], na = 0, nb = 0, ev = { t: 9, tip: "" };
  const reset = () => { const [, z, a] = ST[+SS.value]; drum = [[z, a]]; na = 0; nb = 0; ev = { t: 9, tip: "" }; };
  reset(); SS.onchange = reset; ctl.querySelector('[data-k="r"]').onclick = reset;
  ctl.querySelector('[data-k="a"]').onclick = () => { const [z, a] = drum[drum.length - 1]; if (z > 78 && drum.length < 18) { drum.push([z - 2, a - 4]); na++; ev = { t: 0, tip: "a" }; } };
  ctl.querySelector('[data-k="b"]').onclick = () => { const [z, a] = drum[drum.length - 1]; if (z < 92 && drum.length < 18) { drum.push([z + 1, a]); nb++; ev = { t: 0, tip: "b" }; } };
  const bilaN = (x, px, py, R, c, s) => { const g = x.createRadialGradient(px - R * .35, py - R * .4, R * .1, px, py, R); g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]); x.fillStyle = g; x.beginPath(); x.arc(px, py, R, 0, PI2); x.fill(); if (s) { x.fillStyle = "#fff"; x.font = "900 " + R * 1.45 + "px Inter, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, px, py + .5); x.textBaseline = "alphabetic"; } };
  const CP = ["#ffc4bb", "#d8322f", "#6d0c12"], CN = ["#b9d6ff", "#2f6fd0", "#0c2a63"], CE = ["#eafffb", "#19b8a6", "#07554d"], f12 = "700 12px Inter, system-ui, sans-serif";
  manevre(P, ctl, [{ next: "s", at: () => [24, 22], et: "alt nucleu" }, { apasa: "a", at: () => [164, 246], et: "α" }, { apasa: "b", at: () => [164, 274], et: "β" }, { apasa: "r", at: () => [164, 302], et: "reia" }]);
  return bucla(P.c, (dt) => {
    ev.t += Math.min(dt, .05); const x = P.x, [z, a] = drum[drum.length - 1], cx = 112, cy = 128;
    const bg = x.createRadialGradient(cx, cy, 20, cx, cy, 560); bg.addColorStop(0, "#1d3364"); bg.addColorStop(1, "#060b1a"); x.fillStyle = bg; x.fillRect(0, 0, 640, 340);
    // nucleul: ghem de bile, tremură scurt după dezintegrare
    const tr = ev.tip && ev.t < .5 ? Math.sin(ev.t * 70) * 3 * (1 - ev.t * 2) : 0, n = Math.round(a / 3.6), gl = x.createRadialGradient(cx, cy, 20, cx, cy, 96); gl.addColorStop(0, "rgba(255,214,150,.4)"); gl.addColorStop(1, "rgba(255,214,150,0)"); x.fillStyle = gl; x.fillRect(0, 0, 215, 230);
    for (let i = n - 1; i >= 0; i--) { const u = i * 2.39996, q = 8.2 * Math.sqrt(i); bilaN(x, cx + tr + q * Math.cos(u), cy + q * Math.sin(u), 7.6, (i * 7) % 5 < 2 ? CP : CN); }
    // particula emisă
    if (ev.tip && ev.t < 2.2) { const d = 60 + ev.t * (ev.tip === "a" ? 45 : 95), u = -2.25, px = cx + d * Math.cos(u), py = cy + d * Math.sin(u); if (ev.tip === "a") { [[-6, -5, 1], [6, -4, 0], [-5, 6, 0], [6, 7, 1]].forEach(([p, q, k]) => bilaN(x, px + p, py + q, 7.6, k ? CP : CN, k ? "+" : "")); textF(x, "α", px + 18, py + 4, "#ff9a4d", "left", "800 18px Inter, system-ui, sans-serif"); } else { bilaN(x, px, py, 5.5, CE, "−"); textF(x, "β", px + 12, py + 4, "#5ad1ef", "left", "800 18px Inter, system-ui, sans-serif"); } }
    x.fillStyle = "#fff"; x.textAlign = "right"; x.font = "700 24px 'Times New Roman', serif"; x.fillText(String(a), 100, 262); x.fillText(String(z), 100, 298); x.textAlign = "left"; x.font = "700 56px 'Times New Roman', serif"; x.fillText(SIMB[z], 104, 292); textF(x, "desenul nu este la scară", 12, 328, "#dbe8ff", "left", f12);
    // diagrama N – Z
    const N0 = 118, Z0 = 76, X = (q) => 262 + (q - N0) * 11.6, Y = (q) => 296 - (q - Z0) * 16;
    x.fillStyle = "rgba(4,10,26,.55)"; x.beginPath(); x.roundRect(222, 12, 408, 318, 14); x.fill();
    for (let q = N0; q <= 148; q += 2) { linie(x, X(q), Y(92), X(q), 296, "rgba(143,180,234,.28)", 1); if ((q - N0) % 4 === 2) textF(x, String(q), X(q), 314, "#dbe8ff", "center", f12); }
    for (let q = Z0; q <= 92; q++) { linie(x, 262, Y(q), X(148), Y(q), q % 2 ? "rgba(143,180,234,.12)" : "rgba(143,180,234,.28)", 1); if (q % 2 === 0) textF(x, String(q), 255, Y(q) + 4, "#dbe8ff", "right", f12); }
    textF(x, "N", 262, 316, "#fff", "center", "italic 700 17px 'Times New Roman', serif"); textF(x, "Z", 238, 32, "#fff", "center", "italic 700 17px 'Times New Roman', serif");
    for (let i = 1; i < drum.length; i++) { const [z1, a1] = drum[i - 1], [z2, a2] = drum[i]; sageata(x, X(a1 - z1), Y(z1), X(a2 - z2), Y(z2), z2 < z1 ? "#ff9a4d" : "#5ad1ef", 3); }
    drum.forEach(([zz, aa], i) => { const u = i === drum.length - 1; disc(x, X(aa - zz), Y(zz), u ? 8 : 4.5, "#0a1630"); disc(x, X(aa - zz), Y(zz), u ? 6.5 : 3.4, u ? "#5fe39a" : "#e8f0ff"); });
    textF(x, SIMB[z] + "-" + a, X(a - z) + (a - z > 142 ? -12 : 12), Y(z) + (z < 78 ? 5 : 20), "#fff", a - z > 142 ? "right" : "left", "800 15px Inter, system-ui, sans-serif");
    r.x.textContent = SIMB[z] + "-" + a; r.z.textContent = z; r.a.textContent = a; r.n.textContent = a - z; r.s.textContent = na + " α, " + nb + " β";
  });
};

/* ---------- 3.8 Reacția în lanț ---------- */
S.lant = (el) => {
  const C = culori(), box = cutie(el, "Simulare: reacția în lanț");
  indemn(box, "Trimite un neutron în uraniu. Coboară sau ridică barele de control și urmărește dacă reacția crește, rămâne constantă sau se stinge.");
  const P = panza(box, 640, 300, "Neutronii provoacă fisiunea nucleelor de uraniu și eliberează noi neutroni");
  const r = afisaj(box, [["f", "Fisiuni"], ["n", "Neutroni în mișcare"], ["k", "Regimul"]]);
  Object.assign(r.k.style, { fontSize: "14px", letterSpacing: "-.02em", lineHeight: "1.3", whiteSpace: "normal" });
  const ctl = controale(box, `${rng("b", "Barele de control (absorbție, %)", 0, 100, 5, 30)}<button class="btn" data-k="go">Trimite un neutron</button><button class="btn alt" data-k="r">Reia</button>`);
  const SB = ctl.querySelector('[data-k="b"]');
  const clamp0 = (v, m) => Math.max(0, Math.min(m, v)), TINE = 3, BARE = Array.from({ length: 6 }, (_, i) => 70 + i * 100);     // după TINE secunde nucleul consumat este înlocuit cu unul nou; pozițiile barelor
  let U = [], N = [], fis = 0, hist = [], T = 0, tick = 0;
  const reset = () => { U = []; for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) U.push({ x: 40 + i * 42 + (j % 2) * 21, y: 30 + j * 34, f: 0, u: Math.random() * 6 }); N = []; fis = 0; hist = []; };
  reset(); ctl.querySelector('[data-k="r"]').onclick = reset;
  ctl.querySelector('[data-k="go"]').onclick = () => N.push({ x: 4, y: 30 + 34 * (1 + 2 * Math.floor(Math.random() * 4)), vx: 160, vy: 0, p: 1 });   // neutronul trimis merge pe un rând de nuclee și nu e absorbit
  // desene pregătite o singură dată: nucleul (ghem de bile) și neutronul
  const pin = (w, f) => { const c = document.createElement("canvas"); c.width = c.height = w * 3; const q = c.getContext("2d"); q.scale(3, 3); f(q); return c; };
  const bl = (q, x, y, R, c) => { const g = q.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R); c.forEach((k, i) => g.addColorStop(i / 2, k)); q.fillStyle = g; q.beginPath(); q.arc(x, y, R, 0, PI2); q.fill(); };
  const CP = ["#ffc4bb", "#d8322f", "#6d0c12"], CN = ["#b9d6ff", "#2f6fd0", "#0c2a63"], CL = ["#ffffff", "#8fd3ff", "#1f6fc0"];
  const gh = (n, r) => pin(28, (q) => { for (let i = n - 1; i >= 0; i--) { const a = i * 2.39996, d = r * .98 * Math.sqrt(i); bl(q, 14 + d * Math.cos(a), 14 + d * Math.sin(a), r, (i * 7) % 5 < 2 ? CP : CN); } });
  const NU = gh(26, 2.2), FR = gh(11, 2.1), NE = pin(28, (q) => bl(q, 14, 14, 8, CL));
  manevre(P, ctl, [{ k: "b", dir: "v", at: () => [BARE[2], Math.max(12, Math.min(288, 3 * SB.value))], pune: (X, Y) => Y / 3, et: "barele de control" }, { apasa: "go", at: () => [24, 258], et: "trimite un neutron" }, { apasa: "r", at: () => [24, 284], et: "reia" }]);
  return bucla(P.c, (dt) => {
    dt = Math.min(dt, .05); T += dt;
    const ab = +SB.value / 100, noi = []; ctl.querySelector('[data-v="b"]').textContent = SB.value;
    for (const u of U) if (u.f && T - u.f > TINE) u.f = 0;
    N = N.filter((n) => {
      n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.x < 0 || n.x > 640 || n.y < 0 || n.y > 300) {                          // marginea: reflectorul întoarce circa 70 % din neutroni
        if (Math.random() > .7) return false;
        if (n.x < 0 || n.x > 640) { n.vx *= -1; n.x = clamp0(n.x, 640); } if (n.y < 0 || n.y > 300) { n.vy *= -1; n.y = clamp0(n.y, 300); }
      }
      if (!n.p && n.y < 300 * ab && BARE.some((b) => Math.abs(n.x - b) < 7)) return false;              // neutronul a lovit o bară de control
      const u = U.find((q) => !q.f && Math.hypot(q.x - n.x, q.y - n.y) < 9);
      if (u) { u.f = T; u.a = Math.random() * PI2; fis++; const k = Math.random() < 0.5 ? 2 : 3; for (let i = 0; i < k; i++) { const a = Math.random() * PI2; noi.push({ x: u.x, y: u.y, vx: 150 * Math.cos(a), vy: 150 * Math.sin(a) }); } return false; }
      return true;
    });
    N.push(...noi); if (N.length > 400) N.length = 400;
    tick += dt; if (tick > 0.25) { tick = 0; hist.push(N.length); if (hist.length > 16) hist.shift(); }
    const x = P.x, g = x.createRadialGradient(320, 150, 40, 320, 150, 400); g.addColorStop(0, "#1b4f86"); g.addColorStop(1, "#06142b"); x.fillStyle = g; x.fillRect(0, 0, 640, 300);
    for (const u of U) {
      if (!u.f) { x.drawImage(NU, u.x - 14, u.y - 14, 28, 28); continue; }
      const t = T - u.f, d = 5 + 8 * (1 - Math.exp(-t * 5)), al = Math.max(0, 1 - t / TINE), cx = Math.cos(u.a) * d, cy = Math.sin(u.a) * d;
      if (t < .35) { const q = x.createRadialGradient(u.x, u.y, 1, u.x, u.y, 26); q.addColorStop(0, "rgba(255,244,200," + (1 - t / .35).toFixed(2) + ")"); q.addColorStop(1, "rgba(255,150,40,0)"); x.fillStyle = q; x.fillRect(u.x - 26, u.y - 26, 52, 52); }
      x.globalAlpha = .15 + .75 * al; x.drawImage(FR, u.x + cx - 11, u.y + cy - 11, 22, 22); x.drawImage(FR, u.x - cx - 11, u.y - cy - 11, 22, 22); x.globalAlpha = 1;
    }
    for (const b of BARE) { const h = 300 * ab, m = x.createLinearGradient(b - 7, 0, b + 7, 0); m.addColorStop(0, "#1a1f2b"); m.addColorStop(.4, "#a3aec3"); m.addColorStop(1, "#1a1f2b"); if (h > 0) { x.fillStyle = m; x.beginPath(); x.roundRect(b - 7, -6, 14, h + 6, 5); x.fill(); x.strokeStyle = "rgba(230,238,250,.55)"; x.lineWidth = 1; x.stroke(); } }
    for (const n of N) { x.strokeStyle = "rgba(143,211,255,.55)"; x.lineWidth = 2; x.beginPath(); x.moveTo(n.x - n.vx * .07, n.y - n.vy * .07); x.lineTo(n.x, n.y); x.stroke(); x.drawImage(NE, n.x - 7, n.y - 7, 14, 14); }
    textF(x, "nucleele consumate sunt înlocuite treptat", 628, 294, "#dbe8ff", "right", "700 12px Inter, system-ui, sans-serif");
    r.f.textContent = fis; r.n.textContent = N.length;
    const med = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), h0 = med(hist.slice(0, 8)), h1 = med(hist.slice(-8));
    const reg = N.length === 0 ? (fis ? "reacția s-a stins" : "—") : !fis ? "—" : hist.length < 12 || h1 > h0 * 1.35 + 1 ? "reacția crește" : h1 < h0 * 0.65 ? "reacția scade" : "aproape constantă";
    r.k.textContent = window.I18N ? window.I18N.t(reg) : reg;
  });
};

/* ---------- 3.9 Fuziunea: temperatura învinge respingerea ---------- */
S.fuziune = (el) => {
  const box = cutie(el, "Simulare: fuziunea deuteriului cu tritiul (model simplificat)");
  indemn(box, "Mută cursorul temperaturii și urmărește nucleele: la temperatură mică ele se resping, la temperatură mare se unesc. Apoi alege „Plasmă” și vezi cum crește numărul de reacții.");
  const P = panza(box, 640, 300, "Nuclee de deuteriu și de tritiu se ciocnesc, se resping sau se unesc în heliu și un neutron");
  const r = afisaj(box, [["T", "Temperatura"], ["f", "Fuziuni"], ["e", "Ce se întâmplă"]]);
  Object.assign(r.e.style, { fontSize: "14px", letterSpacing: "-.02em", lineHeight: "1.3", whiteSpace: "normal" });
  const ctl = controale(box, `<label>Ce privim <select class="inp" data-k="m"><option value="0">Două nuclee</option><option value="1">Plasmă</option></select></label>${rng("T", "Temperatura, milioane de grade", 10, 150, 5, 30)}<button class="btn" data-k="r">Reia</button>`);
  const ST = ctl.querySelector('[data-k="T"]'), SM = ctl.querySelector('[data-k="m"]'), tr = (s) => window.I18N ? window.I18N.t(s) : s;
  // desene pregătite o singură dată
  const pin = (w, f) => { const c = document.createElement("canvas"); c.width = c.height = w * 3; const q = c.getContext("2d"); q.scale(3, 3); f(q); return c; };
  const bl = (q, x, y, R, c, s) => { const g = q.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R); c.forEach((k, i) => g.addColorStop(i / 2, k)); q.fillStyle = g; q.beginPath(); q.arc(x, y, R, 0, PI2); q.fill(); if (s) { q.fillStyle = "#fff"; q.font = `900 ${R * 1.5}px Inter, system-ui, sans-serif`; q.textAlign = "center"; q.fillText("+", x, y + R * .52); } };
  const CP = ["#ffc4bb", "#d8322f", "#6d0c12"], CN = ["#b9d6ff", "#2f6fd0", "#0c2a63"], CE = ["#eafffb", "#19b8a6", "#07554d"];
  const LD = [[-.7, 0, 1], [.7, 0, 0]], LT = [[0, -.72, 0], [.72, .5, 0], [-.72, .5, 1]], LH = [[-.72, -.72, 1], [.72, -.72, 0], [-.72, .72, 0], [.72, .72, 1]], LN = [[0, 0, 0]];
  const nuc = (L, R) => pin(R * 4, (q) => L.forEach(([a, b, p]) => bl(q, R * 2 + a * R, R * 2 + b * R, R, p ? CP : CN, p && R > 7)));
  const G = [LD, LT, LH, LN].map((L) => nuc(L, 13)), M = [LD, LT, LH, LN].map((L) => nuc(L, 5)), EL = pin(8, (q) => bl(q, 4, 4, 2.6, CE));
  const pune = (x, im, a, b, w) => x.drawImage(im, a - w / 2, b - w / 2, w, w);
  // 1) două nuclee: energia crește proporțional cu temperatura, respingerea este invers proporțională cu pătratul distanței
  const RA = 46, K = 4.14e6, D0 = 470, TP = 58;                    // RA: raza de acțiune a forțelor nucleare; TP: temperatura de la care nucleele o ating (în model)
  let s, fis, msg, B, H, blz, ist, tt;
  const lans = () => { const T = +ST.value, E = K / RA * T / TP; s = { d: D0, v: -Math.sqrt(Math.max(0, 2 * (E - K / D0))), t: 0, f: 0, m: D0 }; msg = "nucleele se apropie"; };
  // 2) plasma: nuclee și electroni cu viteze întâmplătoare, ținute de câmpul magnetic într-un oval
  const gs = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(PI2 * Math.random()), sig = () => 12 * Math.sqrt(+ST.value), CX = 320, CY = 137, RX = 262, RY = 102;
  const nou = (k) => { const a = Math.random() * PI2, q = Math.sqrt(Math.random()) * .92; return { k, x: CX + RX * q * Math.cos(a), y: CY + RY * q * Math.sin(a), a: gs(), b: gs(), t: 0 }; };
  const reset = () => { fis = 0; ist = []; tt = 0; H = []; blz = []; B = []; for (let i = 0; i < 60; i++) B.push(nou(i % 2)); for (let i = 0; i < 60; i++) B.push(nou(2)); lans(); };
  reset(); ctl.querySelector('[data-k="r"]').onclick = reset; SM.onchange = reset; ST.addEventListener("input", () => { ist = []; tt = 0; if (SM.value === "0") lans(); });
  const lum = (x, a, b, R, o) => { const g = x.createRadialGradient(a, b, 1, a, b, R); g.addColorStop(0, `rgba(255,250,220,${o})`); g.addColorStop(.4, `rgba(255,190,80,${o * .6})`); g.addColorStop(1, "rgba(255,120,30,0)"); x.fillStyle = g; x.fillRect(a - R, b - R, 2 * R, 2 * R); };
  manevre(P, ctl, [{ next: "m", at: () => [616, 24], et: "altă vedere", ep: "s" }, { apasa: "r", at: () => [616, 50], et: "reia", ep: "s" }, { k: "T", sina: [420, 252, 610, 252], et: "temperatura", el: [515, 280, "center"] }]);
  return bucla(P.c, (dt) => {
    dt = Math.min(dt, .05); const T = +ST.value, x = P.x; ctl.querySelector('[data-v="T"]').textContent = T;
    const g = x.createRadialGradient(320, 150, 30, 320, 150, 400); g.addColorStop(0, "#173f70"); g.addColorStop(1, "#050f24"); x.fillStyle = g; x.fillRect(0, 0, 640, 300);
    if (SM.value === "0") {
      s.t += dt;
      if (!s.f) {
        for (let i = 0; i < 12 && !s.f; i++) { const h = dt / 12; s.v += K / (s.d * s.d) * h; s.d += s.v * h; s.m = Math.min(s.m, s.d); if (s.d <= RA) { s.f = 1; s.t = 0; fis++; msg = "fuziune: heliu + neutron"; } }
        if (s.v > 0 && !s.f) msg = "nucleele s-au respins";
        if (s.d > D0 && s.v > 0) lans();
      }
      if (s.f) {
        const k = s.t * 60; lum(x, 320, 150, 60 + s.t * 160, Math.max(0, 1 - s.t * .9));
        pune(x, G[2], 320 - k, 150, 52); pune(x, G[3], 320 + k * 4, 150, 52);                 // neutronul pleacă de 4 ori mai repede decât heliul
        textF(x, "heliu", 320 - k, 204, "#fff", "center"); textF(x, "neutron", 320 + k * 4, 188, "#fff", "center"); if (s.t > .3) textF(x, "energie", 320, 90, "#ffd166", "center", "800 16px Inter, system-ui, sans-serif");
        if (320 + k * 4 > 690) lans();
      } else {
        const a = 320 - s.d / 2, b = 320 + s.d / 2, F = Math.min(70, 9e5 / (s.d * s.d));
        x.setLineDash([6, 6]); x.strokeStyle = "rgba(126,231,135,.75)"; x.lineWidth = 2; for (const q of [a, b]) { x.beginPath(); x.arc(q, 150, RA / 2, 0, PI2); x.stroke(); } x.setLineDash([]);
        pune(x, G[0], a, 150, 52); pune(x, G[1], b, 150, 52);
        if (F > 6) { sageata(x, a - 28, 150, a - 34 - F, 150, "#ffd166", 4); sageata(x, b + 28, 150, b + 34 + F, 150, "#ffd166", 4); }
        textF(x, "deuteriu", a, 204, "#fff", "center"); textF(x, "tritiu", b, 204, "#fff", "center");
        textF(x, "galben: forța de respingere electrostatică", 12, 24, "#ffd166", "left", "700 13px Inter, system-ui, sans-serif");
        textF(x, "verde: distanța la care acționează forțele nucleare", 12, 288, "#7ee787", "left", "700 13px Inter, system-ui, sans-serif");
      }
      r.e.textContent = tr(msg);
    } else {
      const S0 = sig(); tt += dt;
      x.save(); x.translate(CX, CY); x.scale(1, (RY + 16) / (RX + 16)); const q = x.createRadialGradient(0, 0, 40, 0, 0, RX + 16); q.addColorStop(0, `rgba(255,150,220,${.12 + T / 700})`); q.addColorStop(.85, `rgba(240,90,200,${.18 + T / 500})`); q.addColorStop(1, "rgba(200,60,220,0)"); x.fillStyle = q; x.beginPath(); x.arc(0, 0, RX + 16, 0, PI2); x.fill(); x.restore();
      x.strokeStyle = "rgba(180,200,230,.75)"; x.lineWidth = 7; x.beginPath(); x.ellipse(CX, CY, 308, 129, 0, 0, PI2); x.stroke();
      for (const n of B) {
        const v = n.k === 2 ? S0 * 2.2 : S0; n.x += n.a * v * dt; n.y += n.b * v * dt; n.t += dt;
        const ex = (n.x - CX) / RX, ey = (n.y - CY) / RY, e = ex * ex + ey * ey;
        if (e > 1) { const nx = ex / RX, ny = ey / RY, l = Math.hypot(nx, ny), d = (n.a * nx + n.b * ny) / l; if (d > 0) { n.a -= 2 * d * nx / l; n.b -= 2 * d * ny / l; } const f = 1 / Math.sqrt(e); n.x = CX + (n.x - CX) * f; n.y = CY + (n.y - CY) * f; }
      }
      const V = B.filter((n) => n.k < 2);
      for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
        const p = V[i], o = V[j]; if (p.z || o.z) continue; const dx = o.x - p.x, dy = o.y - p.y, d = Math.hypot(dx, dy); if (d > 15 || d < .01) continue;
        const u = ((p.a - o.a) * dx + (p.b - o.b) * dy) / d; if (u <= 0) continue;
        if (p.k !== o.k && u * S0 > 330) { p.z = o.z = 1; fis++; ist.push(tt); const X = (p.x + o.x) / 2, Y = (p.y + o.y) / 2, a = Math.random() * PI2; blz.push({ x: X, y: Y, t: 0 }); H.push({ k: 3, x: X, y: Y, a: 330 * Math.cos(a), b: 330 * Math.sin(a), t: 0 }, { k: 2, x: X, y: Y, a: -82 * Math.cos(a), b: -82 * Math.sin(a), t: 0 }); }
        else { p.a -= u * dx / d; p.b -= u * dy / d; o.a += u * dx / d; o.b += u * dy / d; }    // ciocnire elastică
      }
      B = B.map((n) => n.z ? nou(n.k) : n);                                                     // locul nucleelor unite îl iau altele noi
      for (const n of B) pune(x, n.k === 2 ? EL : M[n.k], n.x, n.y, n.k === 2 ? 8 : 20);
      blz = blz.filter((z) => (z.t += dt) < .5); for (const z of blz) lum(x, z.x, z.y, 34 + z.t * 40, 1 - z.t * 2);
      H = H.filter((n) => { n.t += dt; n.x += n.a * dt; n.y += n.b * dt; const e = ((n.x - CX) / RX) ** 2 + ((n.y - CY) / RY) ** 2; if (n.k === 2 && e > 1) { n.a *= -1; n.b *= -1; } return n.k === 3 ? n.x > -20 && n.x < 660 && n.y > -20 && n.y < 320 : n.t < 2.5; });
      for (const n of H) { if (n.k === 3) { x.strokeStyle = "rgba(143,211,255,.6)"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(n.x - n.a * .07, n.y - n.b * .07); x.lineTo(n.x, n.y); x.stroke(); } else x.globalAlpha = Math.max(0, 1 - n.t / 2.5); pune(x, M[n.k], n.x, n.y, 24); x.globalAlpha = 1; }
      textF(x, "câmpul magnetic ține plasma departe de pereți", 320, 291, "#dbe8ff", "center", "700 12px Inter, system-ui, sans-serif");
      ist = ist.filter((q) => tt - q < 6); const n = ist.length / Math.max(1, Math.min(6, tt));
      r.e.textContent = tr(tt < 1 ? "nucleele se ciocnesc" : n < .3 ? "nucleele se resping, fuziunile sunt foarte rare" : n < 2 ? "unele nuclee se unesc" : "fuziuni foarte dese");
    }
    r.T.textContent = T + " · 10⁶ °C"; r.f.textContent = fis;
  });
};

/* ---------- 3.10 Doza de radiație: distanța, ecranul, timpul ---------- */
S.doza = (el) => {
  const box = cutie(el, "Simulare: cum micșorăm doza de radiație");
  indemn(box, "Schimbă distanța până la sursă, adăpostul și timpul petrecut. Valorile sunt orientative, pentru o sursă γ.");
  const P = panza(box, 640, 360, "Un om la o anumită distanță de o sursă de radiație, cu sau fără adăpost");
  const r = afisaj(box, [["h", "Doza pe oră"], ["D", "Doza în timpul ales"], ["c", "Față de limita anuală (5 mSv)"]]);
  const AD = [["fără adăpost", 1], ["casă de lemn (de 7 ori mai puțin)", 7], ["casă de piatră (de 30 de ori mai puțin)", 30], ["subsol (de 50 de ori mai puțin)", 50]];
  const ctl = controale(box, `${rng("r", "Distanța, m", 1, 10, 0.5, 2)}${rng("t", "Timpul, ore", 0.5, 12, 0.5, 2)}<label>Adăpostul <select class="inp" data-k="a">${AD.map((x, i) => `<option value="${i}">${x[0]}</option>`).join("")}</select></label>`);
  const SR = ctl.querySelector('[data-k="r"]'), STm = ctl.querySelector('[data-k="t"]'), SA = ctl.querySelector('[data-k="a"]');
  const SX = 40, SOL = 282, M = 38;                                                // locul sursei, nivelul solului, pixeli pentru un metru
  let R = [], cat = 0;
  SA.addEventListener("change", () => { SR.min = SA.value === "0" ? 1 : 2; if (+SR.value < +SR.min) SR.value = SR.min; });   // casa nu poate sta peste sursă
  const casa = (x, px, tip) => {                                                   // casa secționată: se vede grosimea pereților
    const w = tip === 1 ? 5 : 13, L = 40, y0 = SOL - 84, zid = tip === 1 ? ["#c08a52", "#7a4d22"] : ["#a9a498", "#6d685d"];
    x.fillStyle = "#e9dcc3"; x.fillRect(px - L, y0, 2 * L, 84);
    for (const s of [-1, 1]) { const a = s < 0 ? px - L : px + L - w; x.fillStyle = zid[0]; x.fillRect(a, y0, w, 84); x.strokeStyle = zid[1]; x.lineWidth = 1; for (let q = 0; q < 84; q += tip === 1 ? 7 : 12) { x.beginPath(); x.moveTo(a, y0 + q); x.lineTo(a + w, y0 + q); x.stroke(); if (tip > 1) { const m = a + (q / 12 % 2 ? 4 : 9); x.beginPath(); x.moveTo(m, y0 + q); x.lineTo(m, y0 + q + 12); x.stroke(); } } x.strokeRect(a, y0, w, 84); }
    const g = x.createLinearGradient(0, y0 - 34, 0, y0); g.addColorStop(0, tip === 1 ? "#8a5a2c" : "#a5452f"); g.addColorStop(1, tip === 1 ? "#5f3b18" : "#6f2a1b"); x.fillStyle = g; x.beginPath(); x.moveTo(px - L - 8, y0 + 2); x.lineTo(px, y0 - 34); x.lineTo(px + L + 8, y0 + 2); x.closePath(); x.fill();
  };
  manevre(P, ctl, [{ k: "r", at: () => [SX + SR.value * M, SA.value === "3" ? 160 : 312], pune: (X) => (X - SX) / M }, { k: "t", sina: [470, 234, 622, 234], et: "timpul", el: [546, 262, "center"] }, { next: "a", at: () => [24, 24], et: "alt adăpost" }]);
  return bucla(P.c, (dt) => {
    dt = Math.min(dt, .05);
    const d = +SR.value, ore = +STm.value, tip = +SA.value, f = AD[tip][1], h = 2 / (d * d) / f, D = h * ore;   // mSv pe oră la 1 m: 2
    ctl.querySelector('[data-v="r"]').textContent = fx(d, 1); ctl.querySelector('[data-v="t"]').textContent = fx(ore, 1);
    const x = P.x, px = SX + d * M, jos = tip === 3 ? 356 : SOL, fo = foto("curte"), om = foto("elevF"), dz = foto("dozim");
    if (fo) x.drawImage(fo, 0, 0, 640, 360); else { x.fillStyle = "#cfd8e2"; x.fillRect(0, 0, 640, 360); }
    if (tip === 3) {
      x.fillStyle = "#6b4a2f"; x.fillRect(0, SOL, 640, 78); x.fillStyle = "#54381f"; for (let i = 0; i < 60; i++) x.fillRect((i * 97) % 640, SOL + 6 + (i * 31) % 70, 4 + i % 4, 3);
      x.fillStyle = "#8d8f92"; x.fillRect(px - 48, SOL, 96, 78); x.fillStyle = "#cfc6b4"; x.fillRect(px - 38, SOL + 7, 76, 67);
    }
    if (tip) casa(x, px, tip === 1 ? 1 : 2);
    if (om) x.drawImage(om, px - 7, jos - 68, 68 * om.width / om.height, 68);
    // sursa: container de metal deschis, cu semnul ☢ desenat
    const g = x.createLinearGradient(SX - 16, 0, SX + 16, 0); g.addColorStop(0, "#3f4a5c"); g.addColorStop(.4, "#c5cedb"); g.addColorStop(1, "#3f4a5c"); x.fillStyle = g; x.fillRect(SX - 16, SOL - 34, 32, 34); x.strokeStyle = "#1b2438"; x.lineWidth = 1.5; x.strokeRect(SX - 16, SOL - 34, 32, 34);
    disc(x, SX, SOL - 16, 11, "#ffd21f"); x.fillStyle = "#111"; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + Math.PI + i * PI2 / 3; x.beginPath(); x.moveTo(SX, SOL - 16); x.arc(SX, SOL - 16, 9, a - .52, a + .52); x.fill(); } disc(x, SX, SOL - 16, 3, "#ffd21f"); disc(x, SX, SOL - 16, 1.8, "#111");
    const lu = x.createRadialGradient(SX, SOL - 38, 1, SX, SOL - 38, 24); lu.addColorStop(0, "rgba(255,240,170,.95)"); lu.addColorStop(1, "rgba(255,190,40,0)"); x.fillStyle = lu; x.fillRect(SX - 24, SOL - 62, 48, 48);
    // fotonii γ: pleacă în toate direcțiile; pereții lasă să treacă doar unul din f
    cat += dt * 46; while (cat > 1) { cat--; const a = -Math.PI * 1.02 + Math.random() * Math.PI * 1.24; R.push({ x: SX, y: SOL - 38, a: Math.cos(a), b: Math.sin(a), z: 0, k: Math.random() < 1 / f }); }
    const x0 = px - (tip === 3 ? 48 : 40), x1 = px + (tip === 3 ? 48 : 40);
    R = R.filter((q) => {
      q.x += q.a * 230 * dt; q.y += q.b * 230 * dt; if (q.st) return (q.st -= dt) > 0;
      if (tip && !q.z && q.x > x0 && q.x < x1 && q.y > SOL - 88) { q.z = 1; if (!q.k) { q.st = .18; q.a = q.b = 0; return true; } }
      if (q.y > SOL && !(tip === 3 && q.z)) return Math.random() < (tip === 3 ? .8 : 1) && q.y < 358;
      if (q.x > px - 4 && q.x < px + 8 && q.y > jos - 66 && q.y < jos && Math.random() < .5) { q.st = .25; q.a = q.b = 0; q.om = 1; return true; }
      return q.x > -20 && q.x < 660 && q.y > -20;
    });
    for (const q of R) {
      if (q.st) { disc(x, q.x, q.y, q.om ? 5 : 3.5, q.om ? "rgba(255,60,40,.85)" : "rgba(255,190,40,.8)"); continue; }
      x.beginPath(); for (let i = 0; i <= 14; i++) { const s = -i * 1.5, u = 3 * Math.sin(i * .95), X = q.x + q.a * s - q.b * u, Y = q.y + q.b * s + q.a * u; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }
      x.strokeStyle = "rgba(90,40,0,.45)"; x.lineWidth = 3.6; x.stroke(); x.strokeStyle = "#ffb300"; x.lineWidth = 2; x.stroke();
    }
    const yc = tip === 3 ? SOL - 100 : 312; if (tip !== 3) { linieF(x, SX, yc, px, yc, "#fff", 2); linieF(x, SX, yc - 6, SX, yc + 6, "#fff", 2); linieF(x, px, yc - 6, px, yc + 6, "#fff", 2); textF(x, fx(d, 1) + " m", (SX + px) / 2, yc + 22, "#fff", "center"); } else textF(x, fx(d, 1) + " m", 14, 54, "#fff");
    // dozimetrul din mâna omului, mărit
    x.save(); x.beginPath(); x.roundRect(476, 8, 156, 146, 12); x.clip(); if (dz) x.drawImage(dz, 476, 8, 156, 146); x.restore(); x.strokeStyle = "#fff"; x.lineWidth = 3; x.beginPath(); x.roundRect(476, 8, 156, 146, 12); x.stroke();
    x.save(); x.translate(476 + 172 * .503, 8 + 115 * .503); x.rotate(-.22); x.fillStyle = "#0d2413"; x.textAlign = "center"; x.font = "800 18px 'JetBrains Mono', ui-monospace, monospace"; x.fillText(fmt(h * 1000, 1), 0, 3); x.font = "700 10px Inter, system-ui, sans-serif"; x.fillText(window.I18N ? window.I18N.t("μSv pe oră") : "μSv pe oră", 1, 15); x.restore();
    const b = Math.min(1, D / 5), c = D > 5 ? "#e5382f" : D > 1 ? "#f59e0b" : "#22a45d"; x.fillStyle = "rgba(5,14,40,.78)"; x.beginPath(); x.roundRect(476, 162, 156, 42, 9); x.fill(); text(x, "limita anuală: 5 mSv", 554, 178, "#fff", "center", "700 12px Inter, system-ui, sans-serif"); x.fillStyle = "#33415e"; x.fillRect(486, 186, 136, 10); x.fillStyle = c; x.fillRect(486, 186, 136 * b, 10);
    r.h.textContent = fmt(h, 4) + " mSv"; r.D.textContent = fmt(D, 3) + " mSv"; r.c.textContent = fmt(D / 5 * 100, 1) + " %"; r.c.style.color = D > 5 ? "#d92d20" : "";
  });
};

/* desenele cardurilor temelor din capitolul III */
const ARTA3 = S.arta;
S.arta = (c, tip, k) => {
  if (!["lumina", "spectru", "radio", "atom", "nucleu", "radiatii", "fisiune", "fuziune", "protectie"].includes(tip)) return ARTA3(c, tip, k);
  ARTA3(c, "__fundal", k);                                  // fundalul cu grilă (ramura implicită desenează pendulul, o acoperim)
  const W = 320, H = 180, x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0d2238"); g.addColorStop(1, "#071526"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1; for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const sl = "rgba(232,240,255,.3)", cy = "#7ee0f5", or = "#ffb066", ve = "#5fe39a";
  if (tip === "lumina") { pamant(x, 50, 90, 26); sfera(x, 280, 90, 30, "#fff3b0", "#f59e0b"); linie(x, 80, 90, 246, 90, "#ffd166", 3, true); text(x, "c", 160, 78, "#fff", "center", "italic 700 18px 'Times New Roman', serif"); }
  else if (tip === "spectru") { for (let i = 0; i < 280; i++) { const l = Math.pow(10, -2 - i / 280 * 10); x.fillStyle = domeniu(l) === "lumină vizibilă" ? culoareLambda(l) : `hsl(${220 + i / 4},45%,${30 + i / 20}%)`; x.fillRect(20 + i, 70, 1, 40); } x.strokeStyle = cy; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= 280; i += 2) { const y = 40 - 14 * Math.sin(0.0008 * i * i); i ? x.lineTo(20 + i, y) : x.moveTo(20, y); } x.stroke(); }
  else if (tip === "radio") { sfera(x, 160, 300, 170, "#3b82f6", "#0b3d73"); x.strokeStyle = "rgba(126,224,245,.3)"; x.lineWidth = 12; x.beginPath(); x.arc(160, 300, 260, -2.3, -0.84); x.stroke(); linie(x, 160, 130, 160, 108, "#fff", 3); [16, 28, 40].forEach((rr) => { x.strokeStyle = or; x.lineWidth = 2; x.beginPath(); x.arc(160, 112, rr, -2.4, -0.7); x.stroke(); }); }
  else if (tip === "atom") { [0, 1, 2].forEach((i) => { x.strokeStyle = sl; x.lineWidth = 1.5; x.beginPath(); x.ellipse(160, 90, 110, 34, i * Math.PI / 3, 0, PI2); x.stroke(); }); disc(x, 160, 90, 7, "#ff7a6b"); disc(x, 268, 84, 5, cy); disc(x, 110, 140, 5, cy); disc(x, 190, 30, 5, cy); }
  else if (tip === "nucleu") { [[-12, -10, 1], [10, -12, 0], [0, 6, 1], [-18, 12, 0], [18, 10, 1], [4, 26, 0], [-8, -28, 0]].forEach(([a, b, p]) => sfera(x, 160 + a * 1.4, 92 + b * 1.4, 13, p ? "#ff9b8f" : "#d6deea", p ? "#c7362b" : "#7b8aa8")); }
  else if (tip === "radiatii") { x.fillStyle = "#7b8aa8"; x.fillRect(130, 140, 60, 30); linie(x, 160, 140, 160, 22, "#ffd166", 3); x.strokeStyle = or; x.lineWidth = 3; x.beginPath(); x.moveTo(160, 140); x.quadraticCurveTo(155, 70, 112, 26); x.stroke(); x.strokeStyle = cy; x.beginPath(); x.moveTo(160, 140); x.quadraticCurveTo(170, 70, 250, 50); x.stroke(); text(x, "α", 100, 30, or, "center", "700 18px Inter, sans-serif"); text(x, "β", 264, 52, cy, "center", "700 18px Inter, sans-serif"); text(x, "γ", 176, 30, "#ffd166", "center", "700 18px Inter, sans-serif"); }
  else if (tip === "fisiune") { disc(x, 30, 90, 6, "#d6deea"); linie(x, 40, 90, 90, 90, sl, 2); sfera(x, 120, 90, 26, "#9fd0ff", "#1d5fd0"); sfera(x, 230, 50, 18, "#ff9b8f", "#c7362b"); sfera(x, 230, 132, 16, "#ff9b8f", "#c7362b"); [[290, 80], [296, 100], [284, 120]].forEach(([a, b]) => disc(x, a, b, 5, "#d6deea")); }
  else if (tip === "fuziune") { sfera(x, 160, 90, 44, "#fff3b0", "#f59e0b"); sfera(x, 80, 60, 10, "#ff9b8f", "#c7362b"); sfera(x, 80, 120, 10, "#ff9b8f", "#c7362b"); linie(x, 92, 64, 120, 78, sl, 2); linie(x, 92, 116, 120, 102, sl, 2); disc(x, 262, 90, 6, "#d6deea"); }
  else if (tip === "protectie") { disc(x, 40, 90, 12, "#ffd166"); x.fillStyle = "#f3efe0"; x.fillRect(110, 30, 5, 120); x.fillStyle = "#c9d1dc"; x.fillRect(180, 30, 10, 120); x.fillStyle = "#55607a"; x.fillRect(250, 30, 28, 120); linie(x, 52, 60, 108, 60, or, 3); linie(x, 52, 90, 178, 90, cy, 3); linie(x, 52, 120, 248, 120, ve, 3); }
  return null;
};

/* ===== Simulările capitolului I „Optica geometrică” (clasa a IX-a) ===== */
const TR = (s) => (window.I18N ? window.I18N.t(s) : s);
const RAD = Math.PI / 180, GR = (r) => r / RAD;
const RAZA = "#ffd166", RAZA2 = "rgba(255,209,102,.45)";
/* rază cu săgeată la mijloc */
function raza(x, x1, y1, x2, y2, col = RAZA, w = 3, punctat = false) {
  linie(x, x1, y1, x2, y2, col, w, punctat);
  if (punctat) return;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1);
  x.fillStyle = col; x.beginPath(); x.moveTo(mx + 8 * Math.cos(a), my + 8 * Math.sin(a));
  x.lineTo(mx - 6 * Math.cos(a) + 5 * Math.sin(a), my - 6 * Math.sin(a) - 5 * Math.cos(a)); x.lineTo(mx - 6 * Math.cos(a) - 5 * Math.sin(a), my - 6 * Math.sin(a) + 5 * Math.cos(a)); x.fill();
}
function arcG(x, cx, cy, r, a1, a2, col) { x.save(); x.strokeStyle = col; x.lineWidth = 1.8; x.beginPath(); x.arc(cx, cy, r, a1, a2); x.stroke(); x.restore(); }
/* lentilă desenată pe pânză */
function lentilaC(x, cx, cy, h, conv, C) {
  const g = x.createLinearGradient(cx - 20, 0, cx + 20, 0); [[0, "rgba(205,240,255,.75)"], [.3, "rgba(130,205,240,.28)"], [.62, "rgba(110,190,230,.16)"], [1, "rgba(225,248,255,.65)"]].forEach(([k, c]) => g.addColorStop(k, c));
  x.save(); x.beginPath();
  if (conv) { x.moveTo(cx, cy - h); x.quadraticCurveTo(cx + 34, cy, cx, cy + h); x.quadraticCurveTo(cx - 34, cy, cx, cy - h); }
  else { x.moveTo(cx - 14, cy - h); x.lineTo(cx + 14, cy - h); x.quadraticCurveTo(cx - 8, cy, cx + 14, cy + h); x.lineTo(cx - 14, cy + h); x.quadraticCurveTo(cx + 8, cy, cx - 14, cy - h); }
  x.closePath(); x.shadowColor = "rgba(120,215,255,.55)"; x.shadowBlur = 16; x.fillStyle = g; x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(235,250,255,.85)"; x.lineWidth = 1.6; x.stroke();
  x.clip(); x.strokeStyle = "rgba(255,255,255,.65)"; x.lineWidth = 2.4; x.beginPath(); if (conv) { x.moveTo(cx - 3, cy - h * .86); x.quadraticCurveTo(cx - 25, cy - h * .2, cx - 11, cy + h * .35); } else { x.moveTo(cx - 9, cy - h * .9); x.quadraticCurveTo(cx + 1, cy - h * .3, cx - 1, cy + h * .1); } x.stroke(); x.restore();
}
/* fondul întunecat al bancului optic */
function fondOptic(x, H, y) { const g = x.createRadialGradient(320, H * .45, 20, 320, H / 2, 420); g.addColorStop(0, "#1b2f5c"); g.addColorStop(1, "#070d1f"); x.fillStyle = g; x.fillRect(0, 0, 640, H); if (y) linie(x, 0, y, 640, y, "rgba(200,216,245,.45)", 1.4); }
/* lumânarea-obiect sau imaginea ei: de la axă (y0) până la vârful flăcării (y1); răsturnată când y1 este sub axă; o = opacitatea */
function lumanareF(x, px, y0, y1, o = 1, blur = 0) {
  const k = (y0 - y1) / 100; if (Math.abs(k) < .02) return; x.save(); x.globalAlpha = o; if (blur > .5) x.filter = `blur(${blur}px)`; x.translate(px, y0); x.scale(Math.abs(k) * 1.15, k);
  const g = x.createLinearGradient(-13, 0, 13, 0); g.addColorStop(0, "#b9a988"); g.addColorStop(.35, "#fffbee"); g.addColorStop(1, "#a8977a"); x.fillStyle = g; x.beginPath(); x.roundRect(-13, -62, 26, 62, 3); x.fill(); x.strokeStyle = "#2b2118"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -62); x.lineTo(0, -70); x.stroke();
  const h = x.createRadialGradient(0, -76, 2, 0, -78, 44); h.addColorStop(0, "rgba(255,190,80,.6)"); h.addColorStop(1, "rgba(255,150,40,0)"); x.fillStyle = h; x.fillRect(-46, -124, 92, 92);
  const f = x.createRadialGradient(0, -72, 1, 0, -76, 24); f.addColorStop(0, "#fffbe0"); f.addColorStop(.45, "#ffd257"); f.addColorStop(1, "#ff7a1a"); x.fillStyle = f; x.beginPath(); x.moveTo(0, -100); x.quadraticCurveTo(16, -76, 0, -64); x.quadraticCurveTo(-16, -76, 0, -100); x.fill(); x.restore();
}
function sagObiect(x, px, y0, y1, col, w = 4, punctat = false) {
  if (Math.abs(y1 - y0) < 2) return;
  linie(x, px, y0, px, y1, col, w, punctat);
  const s = Math.sign(y1 - y0); x.fillStyle = col; x.beginPath(); x.moveTo(px, y1 + s * 2); x.lineTo(px - 7, y1 - s * 11); x.lineTo(px + 7, y1 - s * 11); x.fill();
}
/* prelungește segmentul (x1,y1)→(x2,y2) până iese din dreptunghiul [0,W]×[0,H] */
function pana(x1, y1, x2, y2, W, H) {
  const dx = x2 - x1, dy = y2 - y1; let t = 1e4;
  if (dx > 0) t = Math.min(t, (W - x1) / dx); if (dx < 0) t = Math.min(t, -x1 / dx);
  if (dy > 0) t = Math.min(t, (H - y1) / dy); if (dy < 0) t = Math.min(t, -y1 / dy);
  return [x1 + dx * t, y1 + dy * t];
}
const caract = (real, rast, b) => [TR(real ? "reală" : "virtuală"), TR(rast ? "răsturnată" : "dreaptă"), TR(Math.abs(b - 1) < 0.02 ? "egală cu obiectul" : b > 1 ? "mărită" : "micșorată")].join(", ");

/* Încheierea unei lucrări de laborator: rezultatul, concluzia și salvarea (marchează lucrarea ca realizată) */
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

/* ---------- 1.1 Legile reflexiei ---------- */
S.reflexie = (el) => {
  const box = cutie(el, "Simulare: legile reflexiei");
  indemn(box, "Trage laserul cu mouse-ul sau mută glisorul. Raza reflectată face mereu cu perpendiculara același unghi ca raza incidentă. Apoi pune hârtie în locul oglinzii.");
  const P = panza(box, 640, 360, "O rază de lumină cade pe o oglindă plană și se reflectă");
  const ctl = controale(box, rng("a", "Unghiul de incidență α, °", 0, 85, 1, 40) + `<label>Suprafața <select class="inp" data-k="s"><option value="0">oglindă netedă</option><option value="1">hârtie (aspră)</option></select></label>`);
  const r = afisaj(box, [["a", "Unghiul de incidență α"], ["b", "Unghiul de reflexie β"], ["ab", "Unghiul dintre raze"]]);
  const A = ctl.querySelector('[data-k="a"]'), SS = ctl.querySelector('[data-k="s"]'), O = [320, 292], R = 200, tr = (s) => window.I18N ? window.I18N.t(s) : s;
  const pt = (d, q) => [O[0] + d * Math.sin(q * RAD), O[1] - d * Math.cos(q * RAD)];
  const fas = (x, a, b, o = 1) => { x.lineCap = "round"; for (const [c, w] of [["rgba(255,40,40," + .22 * o + ")", 13], ["rgba(255,70,55," + o + ")", 4.5], ["rgba(255,235,230," + o + ")", 1.6]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } x.lineCap = "butt"; };
  const varf = (x, a, b, t) => { const X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t; x.save(); x.translate(X, Y); x.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); x.fillStyle = "#ffe3df"; x.strokeStyle = "rgba(5,14,40,.7)"; x.lineWidth = 2; x.beginPath(); x.moveTo(9, 0); x.lineTo(-7, -7); x.lineTo(-3, 0); x.lineTo(-7, 7); x.closePath(); x.stroke(); x.fill(); x.restore(); };
  manevre(P, ctl, [{ k: "a", dir: "o", R: 40, at: () => pt(R - 40, -A.value), pune: (X, Y) => Math.atan2(O[0] - X, Math.max(1, O[1] - Y)) / RAD }, { next: "s", at: () => [24, 24], et: "altă suprafață" }]);
  return bucla(P.c, () => {
    const a = +A.value, dif = SS.value === "1", x = P.x, bg = foto("perete11");
    if (bg) x.drawImage(bg, 0, 0, 640, 360); else { x.fillStyle = "#33404c"; x.fillRect(0, 0, 640, 360); }
    // raportorul: discul optic cu gradații față de perpendiculară
    x.fillStyle = "rgba(240,246,252,.13)"; x.strokeStyle = "rgba(240,246,252,.75)"; x.lineWidth = 1.5; x.beginPath(); x.arc(O[0], O[1], R, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
    for (let q = -90; q <= 90; q += 5) { const m = q % 10 === 0, p1 = pt(R, q), p2 = pt(R - (m ? 12 : 7), q); linie(x, p1[0], p1[1], p2[0], p2[1], "rgba(240,246,252,.85)", m ? 1.6 : 1); if (q % 30 === 0 && Math.abs(q) < 90) { const p = pt(R - 24, q); textF(x, Math.abs(q) + "°", p[0], p[1] + 5, "#fff", "center", "700 12px Inter, system-ui, sans-serif"); } }
    linie(x, O[0], O[1], O[0], O[1] - R - 6, "rgba(255,255,255,.9)", 1.6, true);
    // suprafața: oglindă sau hârtie
    const g = x.createLinearGradient(0, O[1], 0, O[1] + 13);
    if (dif) { g.addColorStop(0, "#fffdf4"); g.addColorStop(1, "#cfc7b0"); x.fillStyle = g; x.beginPath(); x.moveTo(100, O[1] + 12); for (let i = 0; i <= 110; i++) x.lineTo(100 + i * 4, O[1] + (i % 2 ? 0 : 2.6) + (i * 7 % 3) * .6); x.lineTo(540, O[1] + 12); x.closePath(); x.fill(); }
    else { g.addColorStop(0, "#f4fcff"); g.addColorStop(.25, "#9cc3d8"); g.addColorStop(1, "#33495a"); x.fillStyle = g; x.fillRect(100, O[1], 440, 13); }
    const Sr = pt(R + 6, -a), B = pt(R + 60, a);
    fas(x, Sr, O); varf(x, Sr, O, .45);
    if (!dif) { fas(x, O, B); varf(x, O, B, .4); }
    else for (let i = -4; i <= 4; i++) { const q = i * 19 + 5 * Math.sin(i * 2.3), p = pt(150, q), k = .35 + .55 * Math.cos(q * RAD); fas(x, O, p, k * .8); varf(x, O, p, .8); }
    x.save(); x.translate(Sr[0], Sr[1]); x.rotate((90 - a) * RAD + Math.PI); const l = x.createLinearGradient(0, -10, 0, 10); l.addColorStop(0, "#20252f"); l.addColorStop(.35, "#c3ccda"); l.addColorStop(1, "#171b23"); x.fillStyle = l; x.beginPath(); x.roundRect(4, -10, 46, 20, 5); x.fill(); x.fillStyle = "#d9a441"; x.fillRect(0, -6, 5, 12); x.restore();
    disc(x, O[0], O[1], 9, "rgba(255,90,70,.45)"); disc(x, O[0], O[1], 3.5, "#fff");
    if (a > 2) { x.lineWidth = 3; x.strokeStyle = "#ffd166"; x.beginPath(); x.arc(O[0], O[1], 62, -Math.PI / 2 - a * RAD, -Math.PI / 2); x.stroke(); if (!dif) { x.strokeStyle = "#7ee0f5"; x.beginPath(); x.arc(O[0], O[1], 70, -Math.PI / 2, -Math.PI / 2 + a * RAD); x.stroke(); }
      const f = "italic 700 22px 'Times New Roman', serif", u = Math.max(a / 2, 11), p = pt(86, -u), q = pt(92, u); textF(x, "α", p[0], p[1] + 6, "#ffd166", "center", f); if (!dif) textF(x, "β", q[0], q[1] + 6, "#7ee0f5", "center", f); }
    ctl.querySelector('[data-v="a"]').textContent = a + "°"; r.a.textContent = a + "°"; r.b.textContent = dif ? tr("diferit") : a + "°"; r.ab.textContent = dif ? tr("diferit") : 2 * a + "°";
    textF(x, dif ? "reflexie difuză: lumina se împrăștie în toate direcțiile" : "reflexie regulată", 320, 346, "#fff", "center", "700 14px Inter, system-ui, sans-serif");
  });
};

/* ---------- 1.2 Refracția și reflexia totală ---------- */
const MEDII = [["aer", 1.00], ["apă", 1.33], ["gheață", 1.31], ["sticlă", 1.60], ["diamant", 2.42]];
function simRefractie(el, lab, extra) {
  const C = culori(), box = cutie(el, lab ? "Laborator virtual: indicele de refracție al sticlei" : "Simulare: refracția luminii și reflexia totală");
  indemn(box, lab ? "Mută glisorul, citește unghiurile pe raportor și apasă „Notează măsurarea”. Fă cel puțin trei măsurări și compară valorile lui n." : "Alege cele două medii și mișcă laserul sau glisorul unghiului. Când lumina trece într-un mediu mai puțin dens optic, la unghiuri mari ea se reflectă total.");
  const P = panza(box, 640, 360, "O rază de lumină trece prin suprafața de separare a două medii");
  const opt = (v) => MEDII.map(([n, k], i) => `<option value="${i}"${i === v ? " selected" : ""}>${n} (n = ${fx(k, 2)})</option>`).join("");
  const ctl = controale(box, (lab ? "" : `<label>Mediul de sus <select class="inp" data-k="m1">${opt(0)}</select></label><label>Mediul de jos <select class="inp" data-k="m2">${opt(3)}</select></label>`) + rng("a", "Unghiul de incidență α, °", 0, 89, 1, 40) + (lab ? `<button class="btn" data-k="nt">Notează măsurarea</button><button class="btn alt" data-k="sterge">Șterge tabelul</button>` : ""));
  const r = afisaj(box, lab ? [["a", "Unghiul de incidență α"], ["g", "Unghiul de refracție γ"], ["n", "sin α / sin γ"], ["m", "Media lui n"]] : [["a", "Unghiul de incidență α"], ["g", "Unghiul de refracție γ"], ["n", "Indicele relativ n₂₁"], ["l", "Unghiul-limită α₀"], ["t", "Reflexie totală"]]);
  const stL = lab ? LABST("refractieLab") : {}; stL.rows = stL.rows || [];
  let tab = null, zona = null; const rows = stL.rows;
  if (lab) { tab = document.createElement("div"); box.appendChild(tab); zona = document.createElement("div"); box.appendChild(zona); }
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const st = { g: null };
  if (lab) {
    q("nt").onclick = () => { if (st.g == null || +q("a").value === 0) return; const a = +q("a").value; if (rows.some((r) => r[0] === a)) return; rows.push([a, +st.g.toFixed(1)]); if (window.FIZ8) window.FIZ8.salveaza(); deseneazaTab(); };
    q("sterge").onclick = () => { rows.length = 0; stL.gata = false; if (window.FIZ8) window.FIZ8.salveaza(); deseneazaTab(); };
  }
  function deseneazaTab() {
    const nM = rows.length ? rows.reduce((s2, [a1, g1]) => s2 + Math.sin(a1 * RAD) / Math.sin(g1 * RAD), 0) / rows.length : 0;
    if (rows.length >= 3) incheiere(zona, stL, `<p><b>${TR("Indicele de refracție al sticlei")}: <i>n</i> ≈ ${fx(nM, 2)}</b></p>`, extra); else zona.innerHTML = `<p class="small muted">${TR("Fă cel puțin trei măsurări cu unghiuri de incidență diferite.")}</p>`;
    tab.innerHTML = rows.length ? `<table class="tab"><tr><th>α</th><th>γ</th><th>sin α</th><th>sin γ</th><th>n</th></tr>${rows.map(([a, g]) => `<tr><td>${a}°</td><td>${fx(g, 1)}°</td><td>${fx(Math.sin(a * RAD), 3)}</td><td>${fx(Math.sin(g * RAD), 3)}</td><td>${fx(Math.sin(a * RAD) / Math.sin(g * RAD), 2)}</td></tr>`).join("")}</table>` : "";
  }
  if (lab) deseneazaTab();
  manevre(P, ctl, [{ k: "a", dir: "o", R: 40, at: () => { const u = q("a").value * RAD, l = lab ? 66 : 134; return [320 - l * Math.sin(u), (lab ? 107.6 : 180) - l * Math.cos(u)]; }, pune: (X, Y) => Math.atan2(320 - X, Math.max(1, (lab ? 107.6 : 180) - Y)) / RAD }, ...(lab ? [{ apasa: "nt", at: () => [616, 300], et: "notează măsurarea", ep: "s" }] : [{ next: "m1", at: () => [616, 60], et: "alt mediu", ep: "s" }, { next: "m2", at: () => [616, 300], et: "alt mediu", ep: "s" }])]);
  return bucla(P.c, () => {
    const n1 = lab ? 1 : MEDII[+q("m1").value][1], n2 = lab ? 1.6 : MEDII[+q("m2").value][1], a = +q("a").value;
    const x = P.x, O = [320, lab ? 107.6 : 180], ab = a * RAD, sg = n1 / n2 * Math.sin(ab), tot = sg > 1, g = tot ? null : GR(Math.asin(sg)), gb = tot ? 0 : g * RAD;
    const NU = lab ? ["aer", "sticlă"] : [MEDII[+q("m1").value][0], MEDII[+q("m2").value][0]], CM = { "aer": "rgba(120,160,220,.03)", "apă": "rgba(40,135,215,.42)", "gheață": "rgba(190,225,245,.26)", "sticlă": "rgba(110,215,195,.26)", "diamant": "rgba(215,228,255,.40)" };
    /* partea de lumină reflectată (formulele lui Fresnel) */
    const c1 = Math.cos(ab), c2 = Math.cos(gb), Rfl = tot ? 1 : n1 === n2 ? 0 : (((n1 * c1 - n2 * c2) / (n1 * c1 + n2 * c2)) ** 2 + ((n1 * c2 - n2 * c1) / (n1 * c2 + n2 * c1)) ** 2) / 2;
    const bg = lab ? foto("sticla12") : null; if (bg) x.drawImage(bg, 0, 0, 640, 360); else { const f = x.createLinearGradient(0, 0, 0, 360); f.addColorStop(0, "#1a2130"); f.addColorStop(1, "#0b1020"); x.fillStyle = f; x.fillRect(0, 0, 640, 360); }
    if (!lab || !bg) { [[0, 0], [O[1], 1]].forEach(([y, k]) => { x.fillStyle = CM[NU[k]]; x.fillRect(0, y, 640, k ? 360 - O[1] : O[1]); }); }
    if (!lab) { const f = x.createLinearGradient(0, O[1] - 5, 0, O[1] + 7); f.addColorStop(0, "rgba(255,255,255,0)"); f.addColorStop(.45, "rgba(235,250,255,.75)"); f.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = f; x.fillRect(0, O[1] - 5, 640, 12); }
    const Rp = lab ? 96 : 150, et = (s, X, Y, c = "#fff", al = "left", f = "800 15px Inter, sans-serif") => textF(x, s, X, Y, c, al, f), it = (s, X, Y, c) => textF(x, s, X, Y, c, "center", "italic 700 22px 'Times New Roman', serif");
    x.save(); x.strokeStyle = "rgba(225,236,255,.42)"; x.lineWidth = 1.2; x.beginPath(); x.arc(O[0], O[1], Rp, 0, PI2); x.stroke();
    for (let k = 0; k < 360; k += 5) { const c = Math.cos(k * RAD), s = Math.sin(k * RAD), l = k % 10 ? 4 : 8; linie(x, O[0] + (Rp - l) * c, O[1] + (Rp - l) * s, O[0] + Rp * c, O[1] + Rp * s, "rgba(225,236,255,.6)", 1.2); }
    x.restore(); linie(x, O[0], O[1] - Rp - 12, O[0], O[1] + Rp + 12, "rgba(255,255,255,.75)", 1.6, true);
    const D = (u, s) => [Math.sin(u), s * Math.cos(u)], las = (p, r, o) => { if (o < .01) return; x.save(); x.lineCap = "round"; [[11, .16], [6, .34], [2.6, 1]].forEach(([w, k]) => linie(x, p[0], p[1], r[0], r[1], w < 3 ? `rgba(255,120,100,${o})` : `rgba(255,40,25,${k * o})`, w)); x.restore(); }, vf = (r, d, s, o) => { const X = O[0] + r * d[0], Y = O[1] + r * d[1], u = Math.atan2(d[1], d[0]) + (s < 0 ? Math.PI : 0); x.save(); x.translate(X, Y); x.rotate(u); x.globalAlpha = o; x.fillStyle = "#ffdcd5"; x.beginPath(); x.moveTo(8, 0); x.lineTo(-7, -6); x.lineTo(-7, 6); x.fill(); x.restore(); }, la = (r, d) => [O[0] + r * d[0], O[1] + r * d[1]];
    const di = [-Math.sin(ab), -Math.cos(ab)], dr = D(ab, -1), dt = D(gb, 1), LS = lab ? 88 : 168, vR = Math.min(1, .16 + Rfl * .9) * (Rfl > 0 ? 1 : 0);
    las(la(LS, di), O, 1); las(O, la(700, dr), vR); vf(LS * .55, di, -1, 1); if (vR) vf(lab ? 70 : 110, dr, 1, Math.max(.35, vR)); if (!tot) { las(O, la(700, dt), Math.max(.25, 1 - Rfl)); vf(lab ? 130 : 112, dt, 1, 1); }
    /* laserul */
    x.save(); x.translate(...la(LS, di)); x.rotate(Math.atan2(-di[1], -di[0])); { const f = x.createLinearGradient(0, -9, 0, 9); f.addColorStop(0, "#5a6475"); f.addColorStop(.35, "#cfd7e4"); f.addColorStop(1, "#272d3a"); cutieR(x, -58, -9, 58, 18, 5, f, "#10151f"); cutieR(x, -6, -6, 8, 12, 2, "#c9a24a", null); cutieR(x, -40, -11, 14, 5, 2, "#d8322f", null); } x.restore();
    if (a > 0) { arcG(x, O[0], O[1], lab ? 44 : 54, -Math.PI / 2 - ab, -Math.PI / 2, "#ffd166"); it("α", O[0] - (lab ? 60 : 72) * Math.sin(ab / 2), O[1] - (lab ? 60 : 72) * Math.cos(ab / 2) + 7, "#ffd166"); }
    if (!tot && g > .5) { arcG(x, O[0], O[1], 62, Math.PI / 2 - gb, Math.PI / 2, "#7ee0f5"); it("γ", O[0] + 80 * Math.sin(gb / 2), O[1] + 80 * Math.cos(gb / 2) + 7, "#7ee0f5"); }
    et(NU[0], 16, 28); et(NU[1], 16, 344); if (!lab) { et("n = " + fx(n1, 2), 16, 48, "#cfe0f7", "left", "700 13px Inter, sans-serif"); et("n = " + fx(n2, 2), 16, 324, "#cfe0f7", "left", "700 13px Inter, sans-serif"); }
    et("α = " + a + "°", 624, 28, "#ffd166", "right"); et(tot ? "reflexie totală" : "γ = " + fx(g, 1) + "°", 624, tot ? O[1] + 30 : 344, tot ? "#ffb1a6" : "#7ee0f5", "right");
    st.g = g;
    ctl.querySelector('[data-v="a"]').textContent = a + "°";
    r.a.textContent = a + "°"; r.g.textContent = g == null ? "—" : fx(g, 1) + "°";
    if (lab) {
      r.n.textContent = g && a ? fx(Math.sin(a * RAD) / Math.sin(g * RAD), 2) : "—";
      r.m.textContent = rows.length ? fx(rows.reduce((s, [a1, g1]) => s + Math.sin(a1 * RAD) / Math.sin(g1 * RAD), 0) / rows.length, 2) + " (" + rows.length + ")" : "—";
    } else {
      r.n.textContent = fx(n2 / n1, 2);
      r.l.textContent = n1 > n2 ? fx(GR(Math.asin(n2 / n1)), 1) + "°" : TR("nu există"); r.l.style.fontSize = n1 > n2 ? "" : ".8em";
      r.t.textContent = TR(tot ? "da" : "nu");
    }
  });
}
S.refractie = (el) => simRefractie(el, false);
S.refractieLab = (el, extra) => simRefractie(el, true, extra);

/* ---------- 1.3–1.4 Imaginea în lentilă ---------- */
function simLentila(el, lab, extra) {
  const C = culori(), box = cutie(el, lab ? "Laborator virtual: distanța focală a lentilei convergente" : "Simulare: imaginea dată de o lentilă");
  indemn(box, lab ? "Alege distanța de la obiect la lentilă, apoi mută ecranul până când imaginea devine clară. Notează d și f și calculează F. Distanța focală a lentilei nu este cunoscută dinainte." : "Mută obiectul și urmărește cele trei raze principale. Când obiectul trece de focar, imaginea reală devine virtuală.");
  const P = panza(box, 640, 300, "Un obiect în fața unei lentile, razele principale și imaginea lui");
  const FL = lab ? [8, 10, 12, 15][Math.floor(Math.random() * 4)] : 10;
  const ctl = controale(box, (lab ? "" : `<label>Lentila <select class="inp" data-k="tip"><option value="1">convergentă</option><option value="0">divergentă</option></select></label>${rng("F", "Distanța focală F, cm", 5, 15, 1, 10)}`) + rng("d", "Distanța obiectului d, cm", lab ? 20 : 2, lab ? 40 : 30, lab ? 1 : 0.5, lab ? 25 : 18) + (lab ? rng("e", "Distanța ecranului, cm", 10, 60, 0.5, 30) + `<button class="btn" data-k="nt">Notează măsurarea</button>` : ""));
  const r = afisaj(box, lab ? [["d", "d"], ["e", "Distanța ecranului"], ["c", "Imaginea pe ecran"], ["F", "F = d·f/(d + f)"]] : [["d", "Distanța obiectului d"], ["f", "Distanța imaginii f"], ["b", "Mărirea liniară β"], ["D", "Puterea optică D"], ["i", "Imaginea"]]);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const stL = lab ? LABST("lentilaLab") : {}; stL.rows = stL.rows || [];
  let tab = null, zona = null; const rows = stL.rows, ultim = { clar: false };
  const deseneaza = () => { if (!rows.length) { tab.innerHTML = ""; zona.innerHTML = ""; return; } tab.innerHTML = `<table class="tab"><tr><th>d, cm</th><th>f, cm</th><th>F, cm</th></tr>${rows.map(([a, b]) => `<tr><td>${fx(a, 1)}</td><td>${fx(b, 1)}</td><td>${fx(a * b / (a + b), 1)}</td></tr>`).join("")}</table>`;
    const Fm = rows.reduce((s2, [a, b]) => s2 + a * b / (a + b), 0) / rows.length;
    if (rows.length >= 3) incheiere(zona, stL, `<p><b>${TR("Distanța focală a lentilei")}: <i>F</i> ≈ ${fx(Fm, 1)} cm; <i>D</i> ≈ ${fx(100 / Fm, 1)} ${TR("dioptrii")}</b></p>`, extra); else zona.innerHTML = `<p class="small muted">${TR("Fă cel puțin trei măsurări cu distanțe diferite ale obiectului.")}</p>`; };
  if (lab) { tab = document.createElement("div"); box.appendChild(tab); zona = document.createElement("div"); box.appendChild(zona);
    q("nt").onclick = () => { const d = +q("d").value, e = +q("e").value; if (!ultim.clar) { zona.innerHTML = `<p class="small muted">${TR("Imaginea nu este clară. Mută ecranul până când imaginea devine clară.")}</p>`; return; } if (rows.some((r) => r[0] === d)) return; rows.push([d, e]); if (window.FIZ8) window.FIZ8.salveaza(); deseneaza(); };
    deseneaza(); }
  const K = lab ? 5 : 10, O = [lab ? 240 : 330, 150], h = lab ? 8 : 4;   // scara desenului: px într-un cm; înălțimea obiectului, cm
  manevre(P, ctl, [{ k: "d", at: () => [O[0] - q("d").value * K, O[1] + 16], pune: (X) => (O[0] - X) / K }, ...(lab ? [{ k: "e", at: () => [O[0] + q("e").value * K, 52], pune: (X) => (X - O[0]) / K, et: "ecranul" }, { apasa: "nt", at: () => [616, 24], et: "notează măsurarea", ep: "s" }] : [{ k: "F", at: () => [O[0] + q("F").value * K, O[1]], pune: (X) => (X - O[0]) / K }, { next: "tip", at: () => [24, 24], et: "altă lentilă" }])]);
  return bucla(P.c, () => {
    const conv = lab ? true : q("tip").value === "1", F = lab ? FL : +q("F").value, Fs = conv ? F : -F, d = +q("d").value;
    const x = P.x; fondOptic(x, 300, O[1]);
    lentilaC(x, O[0], O[1], 120, conv, C);
    if (!lab) [-2, -1, 1, 2].forEach((k) => { const px = O[0] + k * F * K; disc(x, px, O[1], 3.5, "#fff"); textF(x, (Math.abs(k) === 2 ? "2" : "") + "F", px, O[1] + (k === 1 ? 32 : 22), "#dbe6fa", "center"); });
    const xa = O[0] - d * K, yb = O[1] - h * K;
    lumanareF(x, xa, O[1], yb);
    const den = d - Fs, f = Math.abs(den) < 1e-6 ? Infinity : d * Fs / den, b = isFinite(f) ? -f / d : Infinity;
    const xi = O[0] + f * K, yi = O[1] - b * h * K;
    /* raza 1: paralelă, apoi prin focar */
    raza(x, xa, yb, O[0], yb);
    if (Fs > 0) { const e1 = pana(O[0], yb, O[0] + Fs * K, O[1], 640, 300); raza(x, O[0], yb, e1[0], e1[1]); }
    else { const dx = O[0] - (O[0] + Fs * K), dy = yb - O[1]; const e = pana(O[0], yb, O[0] + dx, yb + dy, 640, 300); raza(x, O[0], yb, e[0], e[1]); linie(x, O[0], yb, O[0] + Fs * K, O[1], RAZA2, 1.5, true); }
    /* raza 2: prin centrul optic */
    const e2 = pana(xa, yb, O[0], O[1], 640, 300); raza(x, xa, yb, O[0], O[1]); raza(x, O[0], O[1], e2[0], e2[1]);
    /* prelungirile pentru imaginea virtuală */
    if (isFinite(f) && f < 0) { linie(x, O[0], yb, xi, yi, RAZA2, 1.5, true); linie(x, O[0], O[1], xi, yi, RAZA2, 1.5, true); }
    if (!lab && isFinite(f) && Math.abs(xi) < 2000) lumanareF(x, xi, O[1], Math.max(-400, Math.min(700, yi)), f < 0 ? .55 : .95);
    const ctlv = (k, v) => { const s = ctl.querySelector(`[data-v="${k}"]`); if (s) s.textContent = v; };
    ctlv("d", fx(d, 1)); ctlv("F", F);
    if (lab) {
      const e = +q("e").value, xe = O[0] + e * K; ctlv("e", fx(e, 1));
      { const g = x.createLinearGradient(xe - 5, 0, xe + 5, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#9aa7bd"); cutieR(x, xe - 5, 66, 10, 206, 2, g, null); cutieR(x, xe - 26, 268, 52, 8, 3, "#3b424d", null); }
      const clar = isFinite(f) && f > 0 && Math.abs(e - f) / f < 0.03; ultim.clar = clar;
      if (isFinite(f) && f > 0) { const blur = Math.min(30, Math.abs(e - f) * 2.5); lumanareF(x, xe, O[1], O[1] - b * h * K * (e / f), Math.max(.3, 1 - blur / 40), blur / 3); }
      r.d.textContent = fx(d, 1) + " cm"; r.e.textContent = fx(e, 1) + " cm"; r.c.textContent = TR(clar ? "clară" : "neclară"); r.F.textContent = clar ? fx(d * e / (d + e), 1) + " cm" : "—";
      return;
    }
    r.d.textContent = fx(d, 1) + " cm";
    if (!isFinite(f)) { r.f.textContent = "∞"; r.b.textContent = "∞"; r.i.textContent = TR("nu se formează (razele ies paralele)"); }
    else { r.f.textContent = (f < 0 ? "−" : "") + fx(Math.abs(f), 1) + " cm"; r.b.textContent = fx(Math.abs(b), 2); r.i.textContent = caract(f > 0, b < 0, Math.abs(b)); }
    r.D.textContent = (Fs < 0 ? "−" : "+") + fx(100 / F, 1) + " " + TR("dioptrii");
  });
}
S.lentila = (el) => simLentila(el, false);
S.lentilaLab = (el, extra) => simLentila(el, true, extra);

/* ---------- 1.5 Oglinzi sferice ---------- */
S.oglinda = (el) => {
  const C = culori(), box = cutie(el, "Simulare: imaginea în oglinzi sferice");
  indemn(box, "Alege oglinda și mută obiectul. Raza paralelă se reflectă prin focar, iar raza care trece prin centru se întoarce pe același drum.");
  const P = panza(box, 640, 300, "Un obiect în fața unei oglinzi sferice și imaginea lui");
  const ctl = controale(box, `<label>Oglinda <select class="inp" data-k="tip"><option value="1">concavă</option><option value="0">convexă</option></select></label>${rng("d", "Distanța obiectului d, cm", 2, 40, 0.5, 30)}`);
  const r = afisaj(box, [["d", "Distanța obiectului d"], ["f", "Distanța imaginii f"], ["b", "Mărirea liniară β"], ["i", "Imaginea"]]);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const K = 10, V = [450, 150], R = 20, h = 4;
  manevre(P, ctl, [{ k: "d", at: () => [V[0] - q("d").value * K, V[1] + 16], pune: (X) => (V[0] - X) / K }, { next: "tip", at: () => [24, 24], et: "altă oglindă" }]);
  return bucla(P.c, () => {
    const conc = q("tip").value === "1", F = conc ? R / 2 : -R / 2, d = +q("d").value, x = P.x;
    fondOptic(x, 300, V[1]);
    /* oglinda: arc de cerc cu raza R (desenat în pixeli) */
    const Rp = R * K, cx = conc ? V[0] - Rp : V[0] + Rp;
    x.save(); [[11, "#3c4656", 5], [5, "#cfe6f5", 0], [1.6, "#ffffff", -1.5]].forEach(([w, c, k]) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); if (conc) x.arc(cx, V[1], Rp + k, -0.6, 0.6); else x.arc(cx, V[1], Rp - k, Math.PI - 0.6, Math.PI + 0.6); x.stroke(); }); x.restore();
    disc(x, V[0] - F * K, V[1], 3.5, "#fff"); textF(x, "F", V[0] - F * K, V[1] + 22, "#dbe6fa", "center");
    disc(x, cx, V[1], 3.5, "#fff"); textF(x, "O", cx, V[1] + 22, "#dbe6fa", "center");
    const xa = V[0] - d * K, yb = V[1] - h * K; lumanareF(x, xa, V[1], yb);
    const f = Math.abs(d - F) < 1e-6 ? Infinity : d * F / (d - F), b = -f / d;
    const xi = V[0] - f * K, yi = V[1] - b * h * K;
    /* raza paralelă → prin focar (sau prelungirea ei) */
    raza(x, xa, yb, V[0], yb);
    const Fx = V[0] - F * K, dir = [Fx - V[0], V[1] - yb];
    if (conc) { const e = pana(V[0], yb, V[0] + dir[0], yb + dir[1], 640, 300); raza(x, V[0], yb, e[0], e[1]); }
    else { const e = pana(V[0], yb, V[0] - dir[0], yb - dir[1], 640, 300); raza(x, V[0], yb, e[0], e[1]); linie(x, V[0], yb, Fx, V[1], RAZA2, 1.5, true); }
    /* raza spre vârf → simetrică față de axă */
    const e2 = pana(V[0], V[1], xa, V[1] + (V[1] - yb), 640, 300); raza(x, xa, yb, V[0], V[1]); raza(x, V[0], V[1], e2[0], e2[1]);
    if (isFinite(f) && f < 0) { linie(x, V[0], yb, xi, yi, RAZA2, 1.5, true); linie(x, V[0], V[1], xi, yi, RAZA2, 1.5, true); }
    if (isFinite(f) && Math.abs(xi) < 2000) lumanareF(x, xi, V[1], Math.max(-400, Math.min(700, yi)), f < 0 ? .55 : .95);
    ctl.querySelector('[data-v="d"]').textContent = fx(d, 1);
    r.d.textContent = fx(d, 1) + " cm";
    if (!isFinite(f)) { r.f.textContent = "∞"; r.b.textContent = "∞"; r.i.textContent = TR("nu se formează (razele ies paralele)"); }
    else { r.f.textContent = (f < 0 ? "−" : "") + fx(Math.abs(f), 1) + " cm"; r.b.textContent = fx(Math.abs(b), 2); r.i.textContent = caract(f > 0, b < 0, Math.abs(b)); }
  });
};

/* ---------- 1.7 Ochiul: acomodarea și ochelarii ---------- */
S.ochi = (el) => {
  const C = culori(), box = cutie(el, "Simulare: ochiul și ochelarii");
  indemn(box, "Mută obiectul mai aproape sau mai departe. Cristalinul își schimbă puterea optică doar între anumite limite. Alege un defect al vederii și pune ochelarii potriviți.");
  const P = panza(box, 640, 260, "Razele de la un obiect intră în ochi și formează imaginea pe retină sau lângă ea");
  const ctl = controale(box, `<label>Ochiul <select class="inp" data-k="tip"><option value="0">normal</option><option value="1">miop</option><option value="2">hipermetrop</option></select></label>${rng("x", "Distanța până la obiect", 0, 100, 1, 100)}<label><input type="checkbox" data-k="oc"> Ochelari</label>`);
  const r = afisaj(box, [["x", "Distanța până la obiect"], ["o", "Ochelarii"], ["i", "Imaginea se formează"], ["v", "Vederea"]]);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const Lo = 0.024, D0 = 1 / Lo, AC = 4;            // lungimea ochiului 2,4 cm; amplitudinea acomodării 4 dioptrii
  manevre(P, ctl, [{ k: "x", sina: [40, 230, 240, 230], et: "distanța până la obiect", el: [140, 212, "center"] }, { next: "tip", at: () => [24, 24], et: "alt ochi" }, { apasa: "oc", at: () => [24, 50], et: "ochelari" }]);
  return bucla(P.c, () => {
    const tip = +q("tip").value, s = +q("x").value, dist = s >= 100 ? Infinity : 0.1 * Math.pow(100, s / 100);   // de la 10 cm la ∞
    const Dmin = D0 + [0, 2, -2][tip], Dmax = Dmin + AC, Doc = q("oc").checked ? [0, -2, 2][tip] : 0;
    const Dnec = D0 + (isFinite(dist) ? 1 / dist : 0) - Doc, D = Math.max(Dmin, Math.min(Dmax, Dnec));
    const v = 1 / (D + Doc - (isFinite(dist) ? 1 / dist : 0));   // distanța imaginii în spatele cristalinului
    const x = P.x; fondOptic(x, 260, 0);
    const E = [380, 130], RO = 100, Lp = 200;            // ochiul desenat: cristalinul la E.x - 60, retina la +Lp
    const xl = E[0] - 70, xr = xl + Lp;
    /* ochiul secționat: sclerotica, umoarea vitroasă, corneea, irisul, cristalinul, retina și nervul optic */
    const ex = xl + Lp / 2 - 14, ew = Lp / 2 + 14; x.save(); x.lineCap = "round"; x.strokeStyle = "#d9a07e"; x.lineWidth = 17; x.beginPath(); x.moveTo(ex + ew - 6, E[1] + 26); x.quadraticCurveTo(ex + ew + 26, E[1] + 38, ex + ew + 52, E[1] + 60); x.stroke(); x.strokeStyle = "#f2c9a8"; x.lineWidth = 7; x.stroke();
    const gs = x.createRadialGradient(ex - 20, E[1] - 30, 30, ex, E[1], 128); gs.addColorStop(0, "#4b3a55"); gs.addColorStop(.7, "#3a2740"); gs.addColorStop(1, "#5a2c33"); x.fillStyle = gs; x.beginPath(); x.ellipse(ex, E[1], ew, RO, 0, 0, PI2); x.fill();
    x.strokeStyle = "#f4efe9"; x.lineWidth = 8; x.beginPath(); x.ellipse(ex, E[1], ew, RO, 0, -2.55, 2.55); x.stroke(); x.strokeStyle = "#b8433c"; x.lineWidth = 4; x.beginPath(); x.ellipse(ex, E[1], ew - 6, RO - 6, 0, -2.3, 2.3); x.stroke(); x.strokeStyle = "#ffb09c"; x.lineWidth = 5; x.beginPath(); x.ellipse(ex, E[1], ew - 2, RO - 3, 0, -0.6, 0.6); x.stroke();
    const gc = x.createLinearGradient(ex - ew - 14, 0, ex - ew + 30, 0); gc.addColorStop(0, "rgba(215,240,255,.65)"); gc.addColorStop(1, "rgba(170,215,240,.15)"); x.fillStyle = gc; x.strokeStyle = "rgba(230,245,255,.9)"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(ex - ew * .83, E[1] - 56); x.quadraticCurveTo(ex - ew - 34, E[1], ex - ew * .83, E[1] + 56); x.stroke(); x.fill();
    x.strokeStyle = "#6b8f4e"; x.lineWidth = 7; [-1, 1].forEach((k) => { x.beginPath(); x.moveTo(xl - 13, E[1] + k * 74); x.lineTo(xl - 17, E[1] + k * 41); x.stroke(); });
    const wc = 10 + (D - Dmin) * 2.2, gl = x.createRadialGradient(xl - 4, E[1] - 14, 2, xl, E[1], 46); gl.addColorStop(0, "rgba(255,255,255,.85)"); gl.addColorStop(.5, "rgba(180,225,250,.5)"); gl.addColorStop(1, "rgba(120,190,230,.55)"); x.fillStyle = gl; x.strokeStyle = "rgba(235,250,255,.9)"; x.lineWidth = 1.6; x.beginPath(); x.ellipse(xl, E[1], wc, 44, 0, 0, PI2); x.fill(); x.stroke(); x.restore();
    if (Doc) lentilaC(x, xl - 90, E[1], 56, Doc > 0, C);
    const xv = Math.min(640, xr + (v - Lo) / Lo * Lp * 4);   // abaterea de la retină, mărită de 4 ori ca să se vadă
    const src = isFinite(dist) ? [Math.max(20, xl - 140 - dist * 60), E[1]] : null;
    [-36, 36].forEach((dy) => {
      const y0 = E[1] + dy;
      const start = src ? [src[0], src[1]] : [20, y0];
      raza(x, start[0], start[1], xl - (Doc ? 90 : 0), src ? src[1] + (y0 - src[1]) * ((xl - (Doc ? 90 : 0)) - src[0]) / (xl - src[0]) : y0, RAZA, 2.5);
      if (Doc) { const y1 = src ? src[1] + (y0 - src[1]) * ((xl - 90) - src[0]) / (xl - src[0]) : y0; linie(x, xl - 90, y1, xl, y0, RAZA, 2.5); }
      const yt = E[1];
      if (xv <= xr) { linie(x, xl, y0, xv, yt, RAZA, 2.5); linie(x, xv, yt, xr, yt + (yt - y0) * (xr - xv) / (xv - xl), RAZA, 2.5); }
      else { linie(x, xl, y0, xr, y0 + (yt - y0) * (xr - xl) / (xv - xl), RAZA, 2.5); linie(x, xr, y0 + (yt - y0) * (xr - xl) / (xv - xl), Math.min(xv, 640), yt, RAZA2, 1.5, true); }
    });
    if (src) { disc(x, src[0], src[1], 6, C.acc); disc(x, src[0], src[1], 11, "rgba(255,154,77,.25)"); }
    const pe = Math.abs(v - Lo) < 0.0004;
    const val = isFinite(dist) ? (dist >= 1 ? fx(dist, 1) + " m" : fx(dist * 100, 0) + " cm") : TR("foarte departe");
    ctl.querySelector('[data-v="x"]').textContent = val;
    r.x.textContent = val; r.o.textContent = Doc ? (Doc > 0 ? "+" : "−") + "2 " + TR("dioptrii") : TR("fără");
    r.i.textContent = TR(pe ? "pe retină" : v < Lo ? "în fața retinei" : "în spatele retinei"); r.v.textContent = TR(pe ? "clară" : "neclară");
  });
};

/* ---------- 1.8 Prisma și dispersia ---------- */
S.prisma = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dispersia luminii în prismă");
  indemn(box, "Alege lumina și unghiul de incidență. Lumina albă se descompune în culori, pentru că indicele de refracție al sticlei este diferit pentru fiecare culoare.");
  const P = panza(box, 640, 300, "O rază de lumină trece printr-o prismă triunghiulară de sticlă");
  const CUL = [["roșie", "#ff5a4e", 1.51], ["portocalie", "#ff9a3c", 1.515], ["galbenă", "#ffe14d", 1.52], ["verde", "#5fe36a", 1.527], ["albastră", "#4fc3ff", 1.535], ["indigo", "#6d7bff", 1.542], ["violetă", "#c06bff", 1.55]];
  const ctl = controale(box, `<label>Lumina <select class="inp" data-k="l"><option value="-1">albă</option>${CUL.map((c, i) => `<option value="${i}">${c[0]}</option>`).join("")}</select></label>${rng("a", "Unghiul de incidență, °", 20, 75, 1, 45)}`);
  const r = afisaj(box, [["r", "Devierea luminii roșii"], ["v", "Devierea luminii violete"], ["n", "Indicele de refracție"]]);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const A = [300, 40], B = [180, 248], Cc = [420, 248];   // prismă echilaterală
  const sub = (p, q2) => [p[0] - q2[0], p[1] - q2[1]], dot = (p, q2) => p[0] * q2[0] + p[1] * q2[1], nrm = (p) => { const l = Math.hypot(p[0], p[1]); return [p[0] / l, p[1] / l]; };
  const inters = (p, d, a, b) => { const e = sub(b, a), den = d[0] * e[1] - d[1] * e[0]; if (Math.abs(den) < 1e-9) return null; const t = ((a[0] - p[0]) * e[1] - (a[1] - p[1]) * e[0]) / den, u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den; return t > 1e-6 && u >= 0 && u <= 1 ? [p[0] + d[0] * t, p[1] + d[1] * t] : null; };
  const refr = (d, nOut, n1, n2) => { let n = nOut; let ci = -dot(n, d); if (ci < 0) { n = [-n[0], -n[1]]; ci = -ci; } const k = n1 / n2, s = 1 - k * k * (1 - ci * ci); if (s < 0) return null; const c = k * ci - Math.sqrt(s); return nrm([k * d[0] + c * n[0], k * d[1] + c * n[1]]); };
  const nAB = nrm([-(B[1] - A[1]), B[0] - A[0]]), nAC = nrm([Cc[1] - A[1], -(Cc[0] - A[0])]);
  const urm = (a, n) => {   // drumul unei raze care cade pe fața AB
    const P1 = [A[0] + (B[0] - A[0]) * 0.55, A[1] + (B[1] - A[1]) * 0.55];
    const nIn = [-nAB[0], -nAB[1]]; const rot = (v, g) => [v[0] * Math.cos(g) - v[1] * Math.sin(g), v[0] * Math.sin(g) + v[1] * Math.cos(g)];
    const d0 = rot(nIn, -a * RAD);                         // direcția incidentă, la unghiul a față de normală
    const d1 = refr(d0, nAB, 1, n); if (!d1) return null;
    const P2 = inters(P1, d1, A, Cc); if (!P2) return { P1, d0, d1, P2: null };
    const d2 = refr(d1, nAC, n, 1);
    return { P1, d0, d1, P2, d2 };
  };
  manevre(P, ctl, [{ k: "a", dir: "o", R: 34, at: () => { const u = Math.PI / 6 - q("a").value * RAD; return [234 - 150 * Math.cos(u), 154.4 - 150 * Math.sin(u)]; }, pune: (X, Y) => (Math.PI / 6 - Math.atan2(154.4 - Y, Math.max(1, 234 - X))) / RAD }, { next: "l", at: () => [24, 24], et: "altă lumină" }]);
  return bucla(P.c, () => {
    const a = +q("a").value, li = +q("l").value, x = P.x; fondOptic(x, 300, 0);
    /* prisma de sticlă: fețe cu luciu și muchii teșite */
    { const g = x.createLinearGradient(B[0], B[1], Cc[0], A[1]); [[0, "rgba(200,240,255,.42)"], [.35, "rgba(120,190,225,.14)"], [.6, "rgba(120,190,225,.10)"], [1, "rgba(220,248,255,.4)"]].forEach(([k, c]) => g.addColorStop(k, c)); x.save(); x.lineJoin = "round"; x.beginPath(); x.moveTo(...A); x.lineTo(...B); x.lineTo(...Cc); x.closePath(); x.shadowColor = "rgba(120,215,255,.5)"; x.shadowBlur = 20; x.fillStyle = g; x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(235,250,255,.95)"; x.lineWidth = 2.4; x.stroke(); x.strokeStyle = "rgba(255,255,255,.28)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(A[0], A[1] + 20); x.lineTo(B[0] + 17, B[1] - 9); x.lineTo(Cc[0] - 17, Cc[1] - 9); x.closePath(); x.stroke(); x.restore(); }
    { const g = x.createLinearGradient(610, 0, 622, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "#97a4ba"); cutieR(x, 610, 14, 12, 282, 2, g, null); }
    const lista = li < 0 ? CUL : [CUL[li]], dev = {};
    lista.forEach(([nume, col, n], j) => {
      const u = urm(a, n); if (!u) return;
      const S0 = [u.P1[0] - u.d0[0] * 200, u.P1[1] - u.d0[1] * 200];
      if (j === 0) linie(x, S0[0], S0[1], u.P1[0], u.P1[1], li < 0 ? "#f4f6fb" : col, 4);
      if (!u.P2) return;
      linie(x, u.P1[0], u.P1[1], u.P2[0], u.P2[1], li < 0 ? "rgba(244,246,251,.7)" : col, li < 0 ? 2 : 3);
      if (!u.d2) { text(x, TR("reflexie totală"), 420, 30, C.acc, "right"); return; }
      const e = pana(u.P2[0], u.P2[1], u.P2[0] + u.d2[0], u.P2[1] + u.d2[1], 616, 300);
      linie(x, u.P2[0], u.P2[1], e[0], e[1], col, 3);
      dev[nume] = GR(Math.acos(Math.max(-1, Math.min(1, dot(u.d0, u.d2)))));
    });
    ctl.querySelector('[data-v="a"]').textContent = a + "°";
    const one = li >= 0 ? CUL[li] : null;
    r.r.textContent = dev["roșie"] != null ? fx(dev["roșie"], 1) + "°" : "—"; r.v.textContent = dev["violetă"] != null ? fx(dev["violetă"], 1) + "°" : "—";
    r.n.textContent = one ? fx(one[2], 3) : "1,510 … 1,550".replace(/,/g, ZEC === "." ? "." : ",");
  });
};

/* Ilustrațiile cardurilor pentru temele capitolului I */
const ARTA1 = S.arta;
S.arta = (c, tip, k) => {
  if (!["reflexie", "refractie", "lentila", "formula", "oglinda", "instrumente", "ochiul", "prisma"].includes(tip)) return ARTA1(c, tip, k);
  ARTA1(c, "__fundal", k);
  const W = 320, H = 180, x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a1d08"); g.addColorStop(1, "#140d03"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(255,255,255,.05)"; x.lineWidth = 1; for (let i = 0; i < W; i += 20) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 20) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
  const sl = "rgba(232,240,255,.4)", C2 = { sky: "#7ee0f5" };
  if (tip === "reflexie") { linie(x, 60, 150, 260, 150, "#e8f0ff", 4); linie(x, 160, 150, 160, 30, sl, 1.5, true); raza(x, 80, 60, 160, 150); raza(x, 160, 150, 240, 60); }
  else if (tip === "refractie") { x.fillStyle = "rgba(90,180,230,.3)"; x.fillRect(0, 95, W, 85); linie(x, 0, 95, W, 95, "#e8f0ff", 2); linie(x, 160, 20, 160, 170, sl, 1.5, true); raza(x, 90, 25, 160, 95); raza(x, 160, 95, 196, 170); }
  else if (tip === "lentila") { linie(x, 10, 90, 310, 90, sl, 1.5); lentilaC(x, 150, 90, 66, true, C2); [-40, -20, 20, 40].forEach((d) => { raza(x, 14, 90 + d, 150, 90 + d, RAZA, 2.5); linie(x, 150, 90 + d, 300, 90 - d * 1.15, RAZA, 2.5); }); disc(x, 220, 90, 4, "#ff9a4d"); }
  else if (tip === "formula") { linie(x, 10, 110, 310, 110, sl, 1.5); lentilaC(x, 150, 110, 64, true, C2); sagObiect(x, 70, 110, 70, "#ff9a4d"); sagObiect(x, 250, 110, 160, "#7ee0f5"); text(x, "1/F = 1/d + 1/f", 160, 32, "#e8f0ff", "center", "italic 700 18px 'Times New Roman', serif"); }
  else if (tip === "oglinda") { x.save(); x.strokeStyle = "#e8f0ff"; x.lineWidth = 4; x.beginPath(); x.arc(60, 90, 200, -0.45, 0.45); x.stroke(); x.restore(); [-40, -20, 20, 40].forEach((d) => { raza(x, 20, 90 + d, 256, 90 + d, RAZA, 2.5); linie(x, 256, 90 + d, 160, 90, RAZA, 2.5); }); disc(x, 160, 90, 4, "#ff9a4d"); }
  else if (tip === "instrumente") { x.fillStyle = "#8ea3c4"; x.fillRect(120, 30, 40, 100); x.fillRect(100, 140, 120, 16); x.fillRect(150, 120, 40, 10); lentilaC(x, 140, 26, 14, true, C2); disc(x, 140, 118, 5, "#ff9a4d"); }
  else if (tip === "ochiul") { x.save(); x.strokeStyle = "#e8f0ff"; x.lineWidth = 3; x.beginPath(); x.ellipse(170, 90, 90, 70, 0, 0, PI2); x.stroke(); x.restore(); lentilaC(x, 100, 90, 34, true, C2); raza(x, 10, 70, 100, 70, RAZA, 2.5); raza(x, 10, 110, 100, 110, RAZA, 2.5); linie(x, 100, 70, 258, 90, RAZA, 2.5); linie(x, 100, 110, 258, 90, RAZA, 2.5); }
  else if (tip === "prisma") { x.fillStyle = "rgba(126,224,245,.2)"; x.beginPath(); x.moveTo(150, 20); x.lineTo(90, 150); x.lineTo(210, 150); x.closePath(); x.fill(); linie(x, 10, 110, 118, 100, "#f4f6fb", 4); linie(x, 118, 100, 182, 98, "rgba(244,246,251,.7)", 2); ["#ff5a4e", "#ff9a3c", "#ffe14d", "#5fe36a", "#4fc3ff", "#6d7bff", "#c06bff"].forEach((c2, i) => linie(x, 182, 98, 310, 60 + i * 14, c2, 3)); }
  return null;
};

window.SIMS = S;
}
