/* Simulări interactive pentru capitolele 2 „Interacțiuni” și 3 „Statica fluidelor” (clasa a VII-a).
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
/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  pajiste: "img/s-pajiste.webp", sosea: "img/s-sosea.webp", camp: "img/s-camp.webp", sina: "img/s-sina.webp",
  scoala: "img/s-scoala.webp", casa: "img/s-casa.webp", fantana: "img/s-fantana.webp", copacSus: "img/s-copac-sus.webp", pod: "img/s-pod.webp",
  autobuz: "img/s-autobuz.webp", elev: "img/s-elev.webp", tei: "img/s-tei.webp", autoSus: "img/s-auto-sus.webp",
  pieton: "img/s-pieton.webp", bicicleta: "img/s-bicicleta.webp", auto: "img/s-auto.webp", locomotiva: "img/s-locomotiva.webp",
  deformare: "img/s-deformare.webp", lemn: "img/s-lemn.webp", resortSpire: "img/s-resort-spire.webp", resortJos: "img/s-resort-jos.webp",
  plastBila: "img/s-plast-bila.webp", plastDisc: "img/s-plast-disc.webp", mana: "img/s-mana.webp", masaLat: "img/t53-masa.webp", carut: "img/s-carut.webp", suportLat: "img/t52-suport.webp", scripeteR: "img/s-scripete.webp", suport: "img/t51-suport.webp", greutate: "img/s-greutate.webp", skater: "img/s-skater.webp", bilaOtel: "img/s-bila-otel.webp", macarale: "img/t42-macarale.webp", cubPin: "img/s-cub-pin.webp", cubStejar: "img/s-cub-stejar.webp", cubGheata: "img/s-cub-gheata.webp", cubCaramida: "img/s-cub-caramida.webp", cubAluminiu: "img/s-cub-aluminiu.webp", cubFier: "img/s-cub-fier.webp", motocicleta: "img/s-motocicleta.webp", cilindru: "img/s-cilindru.webp", munte: "img/s-munte.webp", acvariu: "img/s-acvariu.webp", caramida: "img/s-caramida.webp", nisip: "img/s-nisip.webp", birou: "img/s-birou.webp", creion: "img/s-creion.webp", bloc: "img/s-bloc.webp", smirghel: "img/s-smirghel.webp", gheata: "img/s-gheata.webp", masa: "img/s-masa.webp", locPamant: "img/s-loc-pamant.webp", locLuna: "img/s-loc-luna.webp", locMarte: "img/s-loc-marte.webp", locJupiter: "img/s-loc-jupiter.webp", lada: "img/s-lada.webp", depozit: "img/s-depozit.webp"
};
const _foto = {};
function foto(k) { if (!_foto[k]) { _foto[k] = new Image(); _foto[k].src = FOTO[k]; } const i = _foto[k]; return i.complete && i.naturalWidth ? i : null; }
/* Obiect decupat, cu centrul în (cx, cy), lățimea w și rotit cu unghiul u */
function obiect(x, k, cx, cy, w, u = 0, umbra = 0) {
  const i = foto(k); if (!i) return; const h = w * i.naturalHeight / i.naturalWidth;
  x.save(); x.translate(cx, cy); x.rotate(u); if (umbra) { x.shadowColor = "rgba(8,20,10,.65)"; x.shadowBlur = umbra * DPR; } x.drawImage(i, -w / 2, -h / 2, w, h); x.restore();
}
/* Obiect văzut din lateral: xf = partea din față (dreapta), y = nivelul solului */
function lateral(x, k, xf, y, w) { const i = foto(k); if (!i) return; const h = w * i.naturalHeight / i.naturalWidth; x.drawImage(i, xf - w, y - h, w, h); }
/* Roata care se învârte: porțiunea rotundă (cx, cy, r) din imagine se desenează rotită */
function roata(x, k, xf, y, w, cx, cy, r, u) {
  const i = foto(k); if (!i) return; const s = w / i.naturalWidth, X = xf - w + cx * s, Y = y - i.naturalHeight * s + cy * s;
  x.save(); x.beginPath(); x.arc(X, Y, r * s, 0, PI2); x.clip(); x.translate(X, Y); x.rotate(u); x.drawImage(i, cx - r, cy - r, 2 * r, 2 * r, -r * s, -r * s, 2 * r * s, 2 * r * s); x.restore();
}
/* Text cu contur închis, ușor de citit pe fotografie */
function textF(x, s, px, py, culoare = "#fff", al = "left", font = "700 14px Inter, system-ui, sans-serif") {
  if (window.I18N) s = window.I18N.t(s);          // și conturul se scrie în limba paginii
  x.save(); x.font = font; x.textAlign = al; x.lineJoin = "round"; x.lineWidth = 4; x.strokeStyle = "rgba(5,14,40,.85)"; x.strokeText(s, px, py); x.fillStyle = culoare; x.fillText(s, px, py); x.restore();
}
/* Linie cu contur închis */
function linieF(x, x1, y1, x2, y2, col, g = 3, pct = false) { linie(x, x1, y1, x2, y2, "rgba(5,14,40,.6)", g + 2.5, pct); linie(x, x1, y1, x2, y2, col, g, pct); }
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
  } else if (tip === "lucru") {
    baza(140); cutieR(x, 70, 94, 64, 46, 5, or, null); x.save(); x.globalAlpha = 0.3; cutieR(x, 20, 94, 64, 46, 5, or, null); x.restore();
    sageata(x, 134, 117, 200, 117, ve, 4); linie(x, 52, 160, 102, 160, alb, 2); text(x, "d", 77, 156, alb, "center", "italic 700 16px 'Times New Roman', serif");
    text(x, "L = F · d", 214, 70, cy, "left", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "putere") {
    baza(150); linie(x, 90, 150, 90, 30, alb, 5); linie(x, 80, 34, 200, 34, alb, 4); linie(x, 180, 34, 180, 70, sl, 2);
    cutieR(x, 164, 70, 32, 28, 4, or, null); sageata(x, 180, 70, 180, 44, ve, 3);
    text(x, "P = L : t", 214, 120, cy, "left", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "conservare") {
    x.fillStyle = sl; x.fillRect(130, 16, 60, 4); linie(x, 160, 20, 100, 110, alb, 2); disc(x, 100, 110, 11, or);
    x.strokeStyle = sl; x.setLineDash([4, 5]); x.beginPath(); x.arc(160, 20, 108, 0.55 * Math.PI, 0.95 * Math.PI, false); x.stroke(); x.setLineDash([]);
    [[230, 60, or], [256, 30, cy], [282, 90, ve]].forEach(([bx, hgt, col]) => { x.fillStyle = col; x.fillRect(bx, 150 - hgt, 18, hgt); });
  } else if (tip === "parghie") {
    x.fillStyle = sl; x.beginPath(); x.moveTo(160, 120); x.lineTo(146, 148); x.lineTo(174, 148); x.fill();
    x.save(); x.translate(160, 118); x.rotate(-0.12); x.fillStyle = or; x.fillRect(-120, -5, 240, 8); x.restore();
    cutieR(x, 50, 106, 34, 26, 4, cy, null); sageata(x, 262, 72, 262, 100, ve, 4);
  } else if (tip === "scripete") {
    x.fillStyle = sl; x.fillRect(90, 16, 140, 4); linie(x, 120, 20, 120, 100, alb, 2); disc(x, 156, 100, 30, "rgba(232,240,255,.25)"); disc(x, 156, 100, 4, alb);
    linie(x, 156, 100, 156, 120, alb, 2); cutieR(x, 136, 120, 40, 30, 4, or, null); linie(x, 192, 100, 192, 56, alb, 2); sageata(x, 192, 56, 192, 30, ve, 4);
    text(x, "F = G : 2", 214, 120, cy, "left", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "plan" || tip === "planlab") {
    x.fillStyle = "rgba(232,240,255,.18)"; x.beginPath(); x.moveTo(30, 150); x.lineTo(250, 150); x.lineTo(250, 62); x.closePath(); x.fill(); baza(150);
    x.save(); x.translate(130, 110); x.rotate(-Math.atan2(88, 220)); cutieR(x, -22, -28, 44, 28, 4, or, null); x.restore();
    sageata(x, 152, 98, 196, 80, ve, 4);
    if (tip === "planlab") { linie(x, 196, 80, 230, 66, alb, 2); cutieR(x, 228, 54, 44, 14, 3, cy, null); text(x, "L = F · d", 230, 140, cy, "left", "italic 700 16px 'Times New Roman', serif"); }
    else text(x, "F = G · h : l", 176, 40, cy, "left", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "pozitie") {
    x.strokeStyle = sl; x.lineWidth = 2; x.beginPath(); x.arc(220, 90, 56, 0, Math.PI * 2); x.stroke(); text(x, "N", 220, 26, alb, "center", "700 15px Inter, sans-serif");
    sageata(x, 220, 90, 262, 114, or, 4); disc(x, 220, 90, 5, alb); x.fillStyle = sl; x.fillRect(30, 140, 120, 4); cutieR(x, 40, 112, 26, 26, 3, cy, null); disc(x, 128, 140, 7, or);
  } else if (tip === "miscare") {
    x.fillStyle = sl; x.fillRect(30, 150, 260, 4); cutieR(x, 120, 96, 130, 46, 10, cy, null); disc(x, 150, 146, 9, alb); disc(x, 220, 146, 9, alb); disc(x, 60, 108, 18, ve); x.fillStyle = "#8a5a33"; x.fillRect(56, 124, 8, 26);
    sageata(x, 254, 80, 300, 80, or, 4);
  } else if (tip === "traiectorie") {
    x.strokeStyle = cy; x.lineWidth = 4; x.beginPath(); x.moveTo(40, 150); x.bezierCurveTo(90, 30, 190, 40, 200, 100); x.stroke();
    linie(x, 40, 150, 280, 40, or, 4); disc(x, 40, 150, 6, alb); disc(x, 280, 40, 6, alb);
  } else if (tip === "viteza") {
    for (let i = 0; i < 6; i++) disc(x, 50 + i * 44, 120, 6, ve);
    cutieR(x, 250, 70, 50, 28, 6, or, null); text(x, "𝓋 = d : t", 50, 60, cy, "left", "italic 700 20px 'Times New Roman', serif");
  } else if (tip === "vitezalab") {
    x.strokeStyle = alb; x.lineWidth = 4; x.beginPath(); x.moveTo(40, 70); x.lineTo(280, 140); x.stroke(); disc(x, 70, 70, 10, or);
    x.strokeStyle = cy; x.lineWidth = 3; x.beginPath(); x.arc(250, 60, 22, 0, Math.PI * 2); x.stroke(); linie(x, 250, 60, 250, 44, cy, 3);
  } else if (tip === "grafic") {
    linie(x, 50, 150, 290, 150, alb, 2); linie(x, 50, 150, 50, 30, alb, 2); linie(x, 50, 150, 270, 46, or, 4); linie(x, 50, 150, 270, 100, cy, 4);
    text(x, "d", 58, 36, alb, "left", "italic 700 18px 'Times New Roman', serif"); text(x, "t", 282, 168, alb, "left", "italic 700 18px 'Times New Roman', serif");
  } else if (tip === "rezumat") {
    [[40, 40, cy], [120, 54, or], [200, 40, ve]].forEach(([px, py, col]) => { x.fillStyle = "rgba(255,255,255,.08)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(px, py, 76, 92, 10) : x.rect(px, py, 76, 92); x.fill(); x.stroke(); x.fillStyle = col; x.fillRect(px + 12, py + 18, 40, 6); x.fillStyle = sl; x.fillRect(px + 12, py + 34, 52, 4); x.fillRect(px + 12, py + 46, 46, 4); });
  } else if (tip === "evaluare") {
    for (let i = 0; i < 4; i++) { const y = 42 + i * 30; x.strokeStyle = i < 3 ? ve : sl; x.lineWidth = 2; x.strokeRect(70, y - 10, 18, 18); if (i < 3) linie(x, 73, y, 78, y + 5, ve, 3), linie(x, 78, y + 5, 86, y - 6, ve, 3); x.fillStyle = sl; x.fillRect(100, y - 3, 140 - i * 14, 6); }
    text(x, "25 p", 262, 100, or, "center", "900 24px Inter, sans-serif");
  } else if (tip === "presiune") {
    x.fillStyle = "rgba(201,164,106,.45)"; x.fillRect(20, 120, 280, 50); linie(x, 20, 120, 300, 120, "#c9a46a", 2);
    cutieR(x, 50, 92, 110, 32, 4, "#c0603a", null); cutieR(x, 220, 30, 32, 104, 4, "#c0603a", null);
    sageata(x, 105, 124, 105, 150, or, 3); sageata(x, 236, 134, 236, 160, or, 3);
  } else if (tip === "hidro") {
    cutieR(x, 90, 30, 110, 130, 6, null, sl); x.fillStyle = "rgba(90,168,255,.4)"; x.fillRect(92, 50, 106, 108);
    [[70, 8], [100, 16], [130, 24]].forEach(([y, L]) => sageata(x, 90, y, 90 - L, y, or, 3));
    x.strokeStyle = cy; x.lineWidth = 4; [[80, 40], [115, 75], [148, 110]].forEach(([y, L]) => { x.beginPath(); x.moveTo(200, y); x.quadraticCurveTo(200 + L * 0.6, y, 200 + L, 165); x.stroke(); });
  } else if (tip === "atmosfera") {
    x.fillStyle = "#9aa6b8"; x.fillRect(90, 132, 150, 34); linie(x, 84, 110, 84, 168, alb, 2); linie(x, 246, 110, 246, 168, alb, 2);
    x.fillStyle = "#9aa6b8"; x.fillRect(156, 48, 18, 110); x.strokeStyle = alb; x.lineWidth = 2; x.strokeRect(154, 20, 22, 140);
    [110, 200, 220].forEach((xa) => sageata(x, xa, 132, xa, 156, cy, 3)); text(x, "760 mm", 190, 90, or, "left", "700 15px Inter, sans-serif");
  } else if (tip === "pascal") {
    x.fillStyle = "rgba(90,168,255,.4)"; x.beginPath(); x.arc(190, 90, 38, 0, PI2); x.fill(); x.fillRect(60, 80, 100, 20);
    cutieR(x, 60, 76, 10, 28, 2, alb, null); sageata(x, 30, 90, 70, 90, or, 4);
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + k * Math.PI / 4; if (Math.abs(a - Math.PI) < 0.1) continue; linie(x, 190 + 38 * Math.cos(a), 90 + 38 * Math.sin(a), 190 + 70 * Math.cos(a), 90 + 70 * Math.sin(a), cy, 3); }
  } else if (tip === "vase") {
    x.fillStyle = "rgba(90,168,255,.4)"; x.fillRect(60, 80, 24, 80); x.fillRect(84, 140, 150, 20); x.fillRect(150, 80, 60, 60); x.fillRect(234, 80, 20, 80);
    linie(x, 40, 80, 290, 80, or, 2, true);
  } else if (tip === "arhimede") {
    x.fillStyle = "rgba(90,168,255,.35)"; x.fillRect(60, 60, 200, 110);
    cutieR(x, 140, 84, 40, 40, 4, "#cfd8e3", null);
    sageata(x, 160, 104, 160, 150, ro, 4); sageata(x, 160, 104, 160, 74, ve, 4);
  } else if (tip === "densitate") {
    baza(14); resortZ(x, 120, 18, 120, 82, cy, 9, 8, 3); linie(x, 120, 82, 120, 100, alb, 2);
    x.strokeStyle = alb; x.lineWidth = 2; x.strokeRect(96, 80, 48, 90); x.fillStyle = "rgba(90,168,255,.35)"; x.fillRect(97, 110, 46, 59);
    cutieR(x, 108, 100, 24, 30, 3, or, null);
    for (let i = 0; i < 6; i++) linie(x, 220, 40 + i * 22, 236, 40 + i * 22, sl, 2); text(x, "ρ = ?", 240, 100, or, "left", "italic 700 18px 'Times New Roman', serif");
  } else {   // lucrare de laborator
    baza(18); resortZ(x, 160, 22, 160, 110, cy, 10, 10, 3); cutieR(x, 142, 110, 36, 30, 5, or, null);
  }
  return null;
};

/* ---------- Animația de pe prima pagină: forța elastică și forța de frecare ---------- */

/* ---------- Deformarea elastică și plastică (tema 2.1) ---------- */
S.deformare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: deformarea elastică și deformarea plastică");
  indemn(box, "Trage de capătul resortului sau apasă bila de plastilină de sus, apoi dă drumul.");
  const P = panza(box, 640, 360, "Un resort și o bilă de plastilină care pot fi deformate cu cursorul");
  const r = afisaj(box, [["c", "Corpul"], ["d", "Deformarea"], ["f", "Forma revine?"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="r">Reia</button>`);
  const XR = 110, Y0 = 92, L0 = 90, CM = 20;                 // resortul: axa, începutul spirelor, lungimea nedeformată; 20 px = 1 cm
  const XP = 470, JOS = 326, SM = 0.6;                       // plastilina: axa și nivelul mesei; SM – scara mâinii
  let ext = 0, v = 0, tR = false, dy = 0, q = 0, tP = false, my = 0, ultim = "";     // q: cât de turtită e plastilina (0–1); my: cât a coborât mâna
  const reia = () => { ext = 0; v = 0; q = 0; my = 0; ultim = ""; };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  const sus = (k) => JOS - (131 - 14 * k) + 8 + 34 * k;      // unde ajung vârfurile degetelor pe plastilină
  const lib = 118;                                           // vârfurile degetelor când mâna e ridicată
  tragere(P, {
    start: (px, py) => {
      if (px < 318) { if (Math.abs(px - XR) > 60 || Math.abs(py - (Y0 + L0 + ext + 40)) > 60) return false; tR = true; dy = py - ext; ultim = "r"; return true; }
      tP = true; dy = py - my; ultim = "p"; return true;
    },
    muta: (px, py) => {
      if (tR) { ext = Math.max(0, Math.min(100, py - dy)); v = 0; }
      if (tP) { my = Math.max(0, Math.min(sus(1) - lib, py - dy)); while (q < 1 && lib + my > sus(q)) q = Math.min(1, q + 0.01); }   // plastilina se turtește și nu mai revine
    },
    lasa: () => { tR = false; tP = false; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [XR + 34, Y0 + L0 + ext + 40] }, { semn: 1, dir: "v", at: () => [XP, 60 + my] }, { apasa: "r", at: () => [342, 24], et: "reia" }]);
  return bucla(P.c, (dt) => {
    if (!tR) { v += (-90 * ext - 2.2 * v) * dt; ext += v * dt; if (Math.abs(ext) < 0.05 && Math.abs(v) < 0.5) { ext = 0; v = 0; } }
    if (!tP) my = Math.max(0, my - 260 * dt);
    const x = P.x, bg = foto("deformare"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    // rigla: zero la capătul resortului nedeformat
    const le = foto("lemn"), yz = Y0 + L0; x.save(); x.shadowColor = "rgba(20,20,30,.4)"; x.shadowBlur = 6 * DPR; if (le) x.drawImage(le, 196, 70, 44, 270); x.restore();
    for (let i = -8; i <= 14; i++) { const y = yz + i * CM / 2; linie(x, 196, y, i % 2 ? 205 : 212, y, "#3a2b1a", i % 2 ? 1.2 : 2); if (i % 2 === 0 && i >= 0) text(x, String(i / 2), 226, y + 5, "#3a2b1a", "center", "700 13px Inter, sans-serif"); }
    text(x, document.documentElement.lang === "ru" ? "см" : "cm", 218, 88, "#3a2b1a", "center", "700 12px Inter, sans-serif");
    // resortul: spirele se depărtează, sârma rămâne la fel de groasă pe orizontală
    const L = L0 + ext, ye = Y0 + L, sp = foto("resortSpire"), jo = foto("resortJos");
    if (sp) x.drawImage(sp, XR - 30, Y0, 60, L); if (jo) x.drawImage(jo, XR - 30, ye, 60, 29);
    x.save(); x.lineWidth = 6; x.strokeStyle = "#8f1010"; x.beginPath(); x.arc(XR, ye + 40, 13, 0, PI2); x.stroke(); x.lineWidth = 3.4; x.strokeStyle = "#ef4444"; x.stroke(); x.restore();   // inelul de care tragem
    linie(x, XR + 16, ye, 196, ye, "#d92323", 2.5); x.fillStyle = "#d92323"; x.beginPath(); x.moveTo(198, ye); x.lineTo(188, ye - 5); x.lineTo(188, ye + 5); x.fill();
    if (tR && ext > 3) { linie(x, XR, ye + 56, XR, Math.min(352, ye + 92), "rgba(5,14,40,.55)", 7); sageata(x, XR, ye + 56, XR, Math.min(352, ye + 92), C.sky, 4); textF(x, "F", XR + 14, Math.min(346, ye + 84), "#fff", "left", "italic 700 18px 'Times New Roman', serif"); }
    textF(x, "Δl = " + fx(Math.max(0, ext) / CM, 1) + " cm", 16, 62, "#fff");
    textF(x, "resort", 44, 346, "#fff", "center");
    // plastilina: de la bilă la disc, treptat
    x.save(); x.beginPath(); x.rect(322, 0, 318, 360); x.clip();
    const w = 131 + 57 * q, h = 131 - 14 * q, bi = foto("plastBila"), di = foto("plastDisc"), k = Math.max(0, Math.min(1, (q - 0.25) / 0.5));
    x.save(); x.shadowColor = "rgba(20,25,40,.75)"; x.shadowBlur = 16 * DPR; x.shadowOffsetX = 8 * DPR; x.fillStyle = "rgba(30,40,70,.5)"; x.beginPath(); x.ellipse(XP, JOS - 12, w / 2 - 14, 9, 0, 0, PI2); x.fill(); x.restore();
    if (bi && k < 1) x.drawImage(bi, XP - w / 2, JOS - h, w, h);
    if (di && k > 0) { x.globalAlpha = k; x.drawImage(di, XP - w / 2, JOS - h, w, h); x.globalAlpha = 1; }
    const ma = foto("mana"), yd = lib + my; if (ma) x.drawImage(ma, XP - 62, yd - 448 * SM, ma.naturalWidth * SM, ma.naturalHeight * SM);
    if (tP) { linie(x, 352, yd - 50, 352, yd - 8, "rgba(5,14,40,.55)", 7); sageata(x, 352, yd - 50, 352, yd - 8, C.sky, 4); textF(x, "F", 362, yd - 26, "#fff", "left", "italic 700 18px 'Times New Roman', serif"); }
    x.restore();
    textF(x, "plastilină", 600, 350, "#fff", "right");
    // afișajul
    if (ultim === "r") { r.c.textContent = "resort"; r.d.textContent = "elastică"; r.f.textContent = tR ? "—" : "da"; }
    else if (ultim === "p") { r.c.textContent = "plastilină"; r.d.textContent = q > 0.02 ? "plastică" : "—"; r.f.textContent = q > 0.02 && !tP ? "nu" : "—"; }
    else { r.c.textContent = "—"; r.d.textContent = "—"; r.f.textContent = "—"; }
  });
};

/* ---------- Dinamometrul și forța de greutate (tema 2.4) ---------- */
S.dinamometru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: dinamometrul și forța de greutate");
  indemn(box, "Alege masa corpului și locul unde se află. Poți trage corpul în jos cu cursorul.");
  const P = panza(box, 640, 400, "Un corp suspendat de un dinamometru, pe Pământ, pe Lună, pe Marte sau pe Jupiter");
  const ctl = controale(box, `<label>Masa <input type="range" min="100" max="1000" step="100" value="300" data-k="m"> <b data-v="m">300 g</b></label>
    <label>Locul <select data-k="g"><option value="9.8">Pământ</option><option value="1.6">Luna</option><option value="3.7">Marte</option><option value="24.8">Jupiter</option></select></label>`);
  const r = afisaj(box, [["m", "Masa corpului"], ["g", "Intensitatea g"], ["G", "Forța de greutate G = m · g"], ["D", "Dinamometrul arată"]]);
  const nota = document.createElement("p"); nota.className = "small muted";
  nota.textContent = "Masa corpului este aceeași oriunde. Forța de greutate depinde de locul unde se află corpul."; box.appendChild(nota);
  const LOC = { "9.8": "locPamant", "1.6": "locLuna", "3.7": "locMarte", "24.8": "locJupiter" }, NUME = { "9.8": "Pământ", "1.6": "Luna", "3.7": "Marte", "24.8": "Jupiter" };
  Object.values(LOC).forEach(foto);          // peisajele se încarcă din timp
  const im = ctl.querySelector('[data-k="m"]'), ig = ctl.querySelector('[data-k="g"]');
  let m = 0.3, gv = 9.8, F = 0, vF = 0, extra = 0, tras = false;
  im.oninput = () => { m = +im.value / 1000; ctl.querySelector('[data-v="m"]').textContent = im.value + " g"; };
  ig.onchange = () => { gv = +ig.value; };
  const X = 190, Y0 = 34, PXN = 4.5, MAX = 30, TIJA = 152;   // scala: 4,5 px pentru 1 N, până la 30 N; TIJA: de la ac la cârlig
  tragere(P, {
    start: (px, py) => Math.abs(px - X) < 60 && py > Y0 + 60,
    muta: (px, py) => { tras = true; const G = m * gv; const yb = Y0 + 10 + G * PXN + TIJA; extra = Math.max(0, Math.min(MAX - G, (py - yb) / PXN)); },
    lasa: () => { tras = false; extra = 0; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [X + 42, Y0 + 10 + Math.min(MAX, m * gv + extra) * PXN + TIJA + 20] }, { k: "m", sina: [350, 196, 600, 196], et: "masa", ep: "j" }, { next: "g", at: () => [350, 246], et: "alt loc" }]);
  return bucla(P.c, (dt) => {
    const G = m * gv, tinta = Math.min(MAX, G + extra);
    if (tras) { F = tinta; vF = 0; } else { vF += (-60 * (F - tinta) - 5 * vF) * dt; F += vF * dt; }
    const x = P.x, k = String(gv), bg = foto(LOC[k]); x.clearRect(0, 0, 640, 400);
    x.fillStyle = "#1b2438"; x.fillRect(0, 0, 640, 400);
    if (bg) x.drawImage(bg, 74, 0, 1210, 756, 0, 0, 640, 400);
    const metal = (x0, x1, c = ["#7b828c", "#eef1f4", "#8d949d"]) => { const g = x.createLinearGradient(x0, 0, x1, 0); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); return g; };
    // bara de susținere și inelul dinamometrului
    const gb = x.createLinearGradient(0, 4, 0, 16); gb.addColorStop(0, "#eef1f4"); gb.addColorStop(1, "#5f6671"); x.fillStyle = gb; x.fillRect(0, 4, X + 80, 12);
    x.strokeStyle = "#9aa1ab"; x.lineWidth = 4; x.beginPath(); x.arc(X, 24, 9, 0, PI2); x.stroke();
    // corpul dinamometrului: ramă metalică, placă albă cu diviziuni, tub transparent
    const H = 10 + MAX * PXN + 14, yp = Y0 + 10 + Math.max(0, F) * PXN, yc = yp + TIJA;
    x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 10 * DPR; x.shadowOffsetY = 4 * DPR; x.fillStyle = metal(X - 40, X + 40); x.beginPath(); x.roundRect(X - 40, Y0, 80, H, 9); x.fill(); x.restore();
    x.fillStyle = "#fbfbf8"; x.beginPath(); x.roundRect(X - 34, Y0 + 5, 68, H - 10, 5); x.fill();
    for (let n = 0; n <= MAX; n += 1) {
      const y = Y0 + 10 + n * PXN, z = n % 5 === 0;
      linie(x, X - 14, y, X - 14 + (z ? 11 : 6), y, "#1b2438", z ? 1.6 : 0.9);
      if (z) text(x, String(n), X - 18, y + 3.6, "#1b2438", "right", "700 10.5px Inter, sans-serif");
    }
    text(x, document.documentElement.lang === "ru" ? "Н" : "N", X + 27, Y0 + 17, "#1b2438", "center", "800 11px Inter, sans-serif");
    // tija, cârligul și greutatea
    x.fillStyle = metal(X + 8, X + 12); x.fillRect(X + 8, yp, 4, TIJA - 12);
    x.strokeStyle = "#8d949d"; x.lineWidth = 3.4; x.lineCap = "round"; x.beginPath(); x.arc(X + 10, yc - 6, 6, -Math.PI / 2, Math.PI * 0.8); x.stroke();
    const sp = foto("resortSpire"); if (sp) x.drawImage(sp, X - 4, Y0 + 5, 28, Math.max(5, yp - Y0 - 5));
    x.fillStyle = "rgba(190,215,240,.16)"; x.fillRect(X - 1, Y0 + 5, 22, H - 10);
    x.fillStyle = metal(X - 40, X + 40); x.fillRect(X - 40, Y0 + H - 7, 80, 7);
    x.fillStyle = "#e02424"; x.beginPath(); x.moveTo(X - 15, yp); x.lineTo(X - 5, yp - 4); x.lineTo(X + 21, yp - 4); x.lineTo(X + 21, yp + 4); x.lineTo(X - 5, yp + 4); x.fill();
    const lat = 32 + m * 24, hc = 26 + m * 20, ycc = yc + 4 + hc / 2, lG = 24 + G * 1.8;
    x.strokeStyle = "#8d949d"; x.lineWidth = 3; x.beginPath(); x.arc(X + 10, yc + 2, 5, 0, PI2); x.stroke();
    x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 8 * DPR; x.fillStyle = metal(X + 10 - lat / 2, X + 10 + lat / 2, ["#4b5058", "#d9dee3", "#8f959d", "#5b6068", "#33373e"]);
    x.beginPath(); x.roundRect(X + 10 - lat / 2, yc + 4, lat, hc, [4, 4, 7, 7]); x.fill(); x.restore();
    x.fillStyle = "#c7ccd2"; x.beginPath(); x.ellipse(X + 10, yc + 6, lat / 2 - 1, 4, 0, 0, PI2); x.fill();
    linie(x, X + 10, ycc, X + 10, ycc + lG, "rgba(5,14,40,.6)", 8); sageata(x, X + 10, ycc, X + 10, ycc + lG, "#ffb020", 5); disc(x, X + 10, ycc, 4, "#fff");
    textF(x, "G", X + 16 + lat / 2, Math.min(388, ycc + lG + 4), "#ffb020", "left", "italic 700 20px 'Times New Roman', serif");
    if (tras && extra > 0.2) { const xf = X - 8 - lat / 2; linie(x, xf, ycc, xf, ycc + Math.max(10, extra * 2.4), "rgba(5,14,40,.6)", 8); sageata(x, xf, ycc, xf, ycc + Math.max(10, extra * 2.4), "#38d3ff", 5); }
    // locul și valorile
    textF(x, NUME[k], 340, 62, "#fff", "left", "800 30px Inter, sans-serif");
    textF(x, "g = " + fmt(gv, 1) + " N/kg", 340, 94, "#fff", "left", "700 18px Inter, sans-serif");
    textF(x, "m = " + fmt(m, 1) + " kg", 340, 120, "#fff", "left", "700 18px Inter, sans-serif");
    textF(x, "G = " + fmt(G, 2) + " N", 340, 152, "#ffb020", "left", "800 22px Inter, sans-serif");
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
  const P = panza(box, 640, 360, "O ladă trasă de două forțe și rezultanta lor");
  const ctl = controale(box, `<label><input type="radio" name="fs" value="o" checked> Sensuri opuse</label>
    <label><input type="radio" name="fs" value="s"> Același sens</label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["a", "F1"], ["b", "F2"], ["R", "Rezultanta R"]]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  let F1 = 50, F2 = 30, mod = "o", s = 0, v = 0, tras = 0;
  const PX = 2, BW = 110, LW = 130, CX = 320, YF = 262;      // BW: distanța dintre inele; LW: lățimea lăzii; YF: linia forțelor; 1 N = 2 px
  const reia = () => { s = 0; v = 0; };
  ctl.querySelectorAll("input").forEach((i) => i.onchange = () => { mod = i.value; reia(); });
  ctl.querySelector('[data-k="r"]').onclick = () => { F1 = 50; F2 = 30; reia(); };
  const varf = () => {
    const c = CX + s;
    return { a: [c + BW / 2 + F1 * PX, YF], b: [c - BW / 2 - F2 * PX, YF] };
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
  manevre(P, ctl, [{ semn: 1, at: () => [varf().a[0], YF] }, { semn: 1, at: () => [varf().b[0], YF] }, { apasa: () => { const i = [...ctl.querySelectorAll("input")].find((z) => !z.checked); i.click(); }, at: () => [26, 72], et: "schimbă sensul" }, { apasa: "r", at: () => [26, 100], et: "reia" }]);
  return bucla(P.c, (dt) => {
    const R = mod === "o" ? F1 - F2 : F1 + F2;
    if (!tras) { v += R * 0.08 * dt * 10; s += v * dt; if (Math.abs(s) > 55) reia(); }
    const x = P.x, bg = foto("depozit"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    const c = CX + s, yP = 292, t = varf();
    for (let i = -14; i <= 14; i++) linieF(x, CX + i * 20, yP + 12, CX + i * 20, yP + (i % 5 ? 17 : 23), "#fff", 1.6);     // o diviziune = 10 N
    x.save(); x.fillStyle = "rgba(15,20,30,.4)"; x.beginPath(); x.ellipse(c, yP - 1, LW / 2 + 5, 5, 0, 0, PI2); x.fill(); x.restore();
    lateral(x, "lada", c + LW / 2, yP, LW);
    const vec = (x1, x2, y, col, g) => { if (Math.abs(x2 - x1) < 2) return; linie(x, x1, y, x2, y, "rgba(5,14,40,.6)", g + 3); sageata(x, x1, y, x2, y, col, g); };
    const maner = (p, col) => { x.save(); x.beginPath(); x.arc(p[0], p[1], 10, 0, PI2); x.fillStyle = "rgba(255,255,255,.35)"; x.fill(); x.lineWidth = 2; x.strokeStyle = col; x.stroke(); x.restore(); };
    vec(c + BW / 2, t.a[0], YF, C.sky, 5); maner(t.a, C.sky);
    if (mod === "o") vec(c - BW / 2, t.b[0], YF, C.acc, 5); else vec(t.b[0], c - BW / 2 - 2, YF, C.acc, 5);
    maner(t.b, C.acc);
    textF(x, "F1 = " + F1 + " N", Math.min(628, Math.max(c + LW / 2 + 92, t.a[0])), YF - 20, C.sky, "right");
    textF(x, "F2 = " + F2 + " N", Math.max(12, Math.min(c - LW / 2 - 92, t.b[0])), YF - 20, C.acc, "left");
    if (R !== 0) { vec(c, Math.max(6, Math.min(634, c + R * PX)), 206, C.ok, 6); textF(x, "R = " + Math.abs(R) + " N", Math.max(60, Math.min(580, c + R * PX / 2)), 188, C.ok, "center", "800 17px Inter, sans-serif"); }
    else textF(x, "R = 0", c, 196, C.ok, "center", "800 17px Inter, sans-serif");
    disc(x, c, 206, 4.5, "#fff");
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
  const P = panza(box, 640, 400, "Un resort de care se agață corpuri și graficul forței elastice în funcție de alungire");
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
  const PXCM = 20, X = 176, Y0 = 30, L0 = 100;   // 1 cm = 20 px; lungimea inițială 5 cm
  tragere(P, {
    start: (px, py) => Math.abs(px - X) < 50 && Math.abs(py - (Y0 + L0 + dl * PXCM + 34)) < 50,
    muta: (px, py) => { tras = true; v = 0; dl = Math.max(0, Math.min(8, (py - Y0 - L0 - 28) / PXCM)); },
    lasa: () => { tras = false; }
  });
  const gx = (d) => 362 + d * 29, gy = (f) => 278 - f * 54;   // grafic: Δl 0…8 cm, F 0…4 N
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [X + 40, Y0 + L0 + dl * PXCM + 34] }, { apasa: "p", at: () => [250, 268], et: "adaugă" }, { apasa: "m", at: () => [250, 296], et: "scoate" }, { next: "k", at: () => [204, 40], et: "alt resort" }, { apasa: "s", at: () => [604, 376], et: "șterge", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const eq = n * 0.5 / k * 100;   // alungirea de echilibru, în cm
    if (!tras) { v += (-120 * (dl - eq) - 6 * v) * dt; dl += v * dt; if (Math.abs(dl - eq) < 0.003 && Math.abs(v) < 0.02) { dl = eq; v = 0; if (n > 0 && !pct.some((p) => p.k === k && p.n === n)) pct.push({ k, n, d: eq, f: n * 0.5 }); } }
    const Fel = k * dl / 100;
    const x = P.x, bg = foto("masa"), sp = foto("resortSpire"), jo = foto("resortJos"), le = foto("lemn"), CR = "#1b2438"; x.clearRect(0, 0, 640, 400);
    const KC = { 50: "#d2500f", 100: "#1d5fd0", 200: "#15803d" }, ru = document.documentElement.lang === "ru";
    if (bg) x.drawImage(bg, 74, 0, 1210, 756, 0, 0, 640, 400);
    // bara de susținere și rigla: zero la capătul de sus al resortului
    const gb = x.createLinearGradient(0, Y0 - 14, 0, Y0 - 2); gb.addColorStop(0, "#eef1f4"); gb.addColorStop(1, "#5f6671"); x.fillStyle = gb; x.fillRect(0, Y0 - 14, X + 84, 12);
    x.save(); x.shadowColor = "rgba(20,20,30,.4)"; x.shadowBlur = 6 * DPR; if (le) x.drawImage(le, 58, Y0 - 8, 44, 14.8 * PXCM); x.restore();
    for (let i = 0; i <= 28; i++) { const y = Y0 + i * PXCM / 2; linie(x, 102, y, i % 2 ? 95 : 90, y, "#3a2b1a", i % 2 ? 1 : 1.8); if (i % 4 === 0) text(x, String(i / 2), 84, y + 4, "#3a2b1a", "right", "700 12px Inter, sans-serif"); }
    text(x, ru ? "см" : "cm", 71, Y0 + 13 * PXCM + 4, "#3a2b1a", "center", "700 11px Inter, sans-serif");
    const yl0 = Y0 + L0, ye = yl0 + dl * PXCM;
    linie(x, 102, yl0, X + 74, yl0, "#1d5fd0", 1.6, true); linie(x, 102, ye, X + 74, ye, "#d2500f", 1.6, true);
    if (sp) x.drawImage(sp, X - 24, Y0 - 2, 48, ye - Y0 + 2); if (jo) x.drawImage(jo, X - 24, ye, 48, 23);
    disc(x, X, Y0 - 8, 9, KC[k]); text(x, { 50: "A", 100: "B", 200: "C" }[k], X, Y0 - 4, "#fff", "center", "800 11px Inter, sans-serif");
    // corpurile de câte 50 g: discuri metalice pe un cârlig
    const yw = ye + 20, HW = 11.5;
    for (let i = 0; i < n; i++) {
      const g = x.createLinearGradient(X - 23, 0, X + 23, 0); [[0, "#6d4a12"], [.28, "#f1d58a"], [.55, "#c2933a"], [1, "#5b3c0c"]].forEach(([p, c]) => g.addColorStop(p, c));
      x.fillStyle = g; x.beginPath(); x.roundRect(X - 23, yw + i * HW, 46, HW - 1, 3); x.fill();
    }
    if (dl > 0.15) { sageata(x, X + 60, yl0, X + 60, ye, "#d2500f", 3); text(x, "Δl", X + 68, (yl0 + ye) / 2 + 6, "#b23f06", "left", "italic 700 19px 'Times New Roman', serif"); }
    const vf = (x1, y1, y2, c) => { linie(x, x1, y1, x1, y2, "rgba(5,14,40,.5)", 7); sageata(x, x1, y1, x1, y2, c, 4.5); };
    if (Fel > 0.05) { const lF = Math.min(80, Fel * 24); vf(X - 5, yw + 2, yw + 2 - lF, "#38d3ff"); text(x, "Fel", X - 34, yw + 4 - lF / 2, "#0b63a5", "right", "italic 700 17px 'Times New Roman', serif"); }
    if (n > 0) { const lG = Math.min(80, n * 0.5 * 24), yg = yw + n * HW / 2; vf(X + 5, yg, yg + lG, "#ff6b5e"); text(x, "G", X + 32, Math.min(392, yg + lG), "#c02616", "left", "italic 700 18px 'Times New Roman', serif"); }
    // graficul, desenat pe o foaie prinsă pe perete
    x.save(); x.shadowColor = "rgba(20,20,40,.35)"; x.shadowBlur = 10 * DPR; x.shadowOffsetY = 3 * DPR; x.fillStyle = "#fdfdfb"; x.fillRect(326, 16, 300, 300); x.restore();
    disc(x, 476, 23, 4, "#d92323");
    for (let i = 1; i <= 8; i++) { linie(x, gx(i), gy(0), gx(i), gy(4.2), "#dfe6f0", 1); text(x, String(i), gx(i), gy(0) + 15, CR, "center", "600 11px Inter, sans-serif"); }
    for (let i = 1; i <= 4; i++) { linie(x, gx(0), gy(i), gx(8.4), gy(i), "#dfe6f0", 1); text(x, String(i), gx(0) - 8, gy(i) + 4, CR, "right", "600 11px Inter, sans-serif"); }
    linie(x, gx(0), gy(0), gx(8.7), gy(0), CR, 1.8); linie(x, gx(0), gy(0), gx(0), gy(4.4), CR, 1.8);
    text(x, "Δl, cm", gx(8.7), gy(0) + 30, CR, "right", "700 12px Inter, sans-serif"); text(x, "F, N", gx(0) + 7, gy(4.4) + 8, CR, "left", "700 12px Inter, sans-serif");
    [50, 100, 200].forEach((kk) => {
      if (!pct.some((p) => p.k === kk)) return;
      const dm = Math.min(8.4, 420 / kk); linie(x, gx(0), gy(0), gx(dm), gy(kk * dm / 100), KC[kk], 2, true);
      text(x, { 50: "A", 100: "B", 200: "C" }[kk], gx(dm) + (kk === 50 ? -4 : 7), gy(kk * dm / 100) + (kk === 50 ? -8 : 4), KC[kk], "left", "800 13px Inter, sans-serif");
    });
    pct.forEach((p) => disc(x, gx(p.d), gy(p.f), 5, KC[p.k]));
    if (dl <= 8.4 && Fel <= 4.3) { x.strokeStyle = CR; x.lineWidth = 2; x.beginPath(); x.arc(gx(dl), gy(Fel), 7, 0, PI2); x.stroke(); }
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
  const P = panza(box, 640, 300, "Un corp tras cu dinamometrul pe o suprafață orizontală");
  const ctl = controale(box, `<label>Suprafața <select data-k="s"><option value="0.3">lemn pe lemn</option><option value="0.6">șmirghel</option><option value="0.05">gheață</option><option value="0.02">pe role</option></select></label>
    <label>Masa <select data-k="m"><option value="0.5">0,5 kg</option><option value="1" selected>1 kg</option><option value="2">2 kg</option></select></label>
    <button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["G", "Greutatea G"], ["T", "Dinamometrul arată"], ["F", "Forța de frecare"], ["p", "Frecarea, din G"]]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  const Y = 266, BW = 110, BH = 57, LF = 160, KD = 0.2, X0 = 95;   // KD: newtoni pe pixel de întindere a resortului (1 N = 5 px)
  ["bloc", "smirghel", "gheata", "masa", "resortSpire"].forEach(foto);
  let mu = 0.3, m = 1, bx = X0, hx = X0 + BW + LF, merge = false, tras = false;
  const reia = () => { bx = X0; hx = X0 + BW + LF; merge = false; };
  ctl.querySelector('[data-k="s"]').onchange = (e) => { mu = +e.target.value; reia(); };
  ctl.querySelector('[data-k="m"]').onchange = (e) => { m = +e.target.value; reia(); };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  tragere(P, {
    start: (px, py) => px > bx + BW + 30 && Math.abs(py - (Y - BH / 2)) < 60,
    muta: (px) => { tras = true; hx = Math.max(bx + BW + LF, Math.min(625, px)); },
    lasa: () => { tras = false; hx = bx + BW + LF; }
  });
  manevre(P, ctl, [{ semn: 1, at: () => [Math.min(626, hx), Y - BH / 2] }, { next: "s", at: () => [24, 26], et: "altă suprafață" }, { next: "m", at: () => [24, 54], et: "altă masă" }, { apasa: "r", at: () => [24, 82], et: "reia" }]);
  return bucla(P.c, () => {
    const G = m * 10, Fal = mu * G, Frep = 1.25 * Fal;
    let F = (hx - bx - BW - LF) * KD;
    if (!merge && F > Frep) merge = true;
    if (merge) {
      if (F >= Fal) { bx = Math.max(bx, hx - LF - BW - Fal / KD); F = (hx - bx - BW - LF) * KD; }
      else merge = false;
    }
    const capat = bx > 640 - BW - LF - 30;
    const x = P.x, role = mu < 0.03, bg = foto("masa"), bl = foto("bloc"), tx = foto(mu >= 0.6 ? "smirghel" : "gheata"); x.clearRect(0, 0, 640, 300);
    if (bg) x.drawImage(bg, 0, -60, 640, 360);
    // foaia de șmirghel sau placa de gheață, așezată pe masă
    if (tx && (mu >= 0.6 || (mu <= 0.05 && !role))) {
      const g = mu >= 0.6 ? 3 : 9; x.save(); x.beginPath(); x.moveTo(14, 249); x.lineTo(626, 249); x.lineTo(640, 280); x.lineTo(0, 280); x.closePath(); x.clip(); x.drawImage(tx, 0, 0, 896, 300, 0, 240, 640, 44); x.restore();
      x.fillStyle = mu >= 0.6 ? "#5b3d22" : "rgba(150,185,215,.95)"; x.fillRect(0, 280, 640, g);
    }
    const yb = role ? Y - 16 : Y, yd = yb - BH * 0.5, xs = bx + BW, xc = hx - 12, x0 = xc - 110;       // x0–xc: tubul dinamometrului
    x.fillStyle = "rgba(25,20,15,.35)"; x.beginPath(); x.ellipse(bx + BW / 2, Y + 1, BW / 2 + 4, 4, 0, 0, PI2); x.fill();
    if (role) for (let i = 0; i < 3; i++) {
      const rx = bx + 20 + i * 35, un = bx / 8; const g = x.createRadialGradient(rx - 2, Y - 11, 1, rx, Y - 8, 8); g.addColorStop(0, "#f2f5f8"); g.addColorStop(1, "#6f7883"); x.fillStyle = g; x.beginPath(); x.arc(rx, Y - 8, 8, 0, PI2); x.fill();
      linie(x, rx - 6 * Math.cos(un), Y - 8 - 6 * Math.sin(un), rx + 6 * Math.cos(un), Y - 8 + 6 * Math.sin(un), "#4b535e", 1.6);
    }
    if (bl) x.drawImage(bl, bx, yb - BH, BW * bl.naturalWidth / (bl.naturalWidth * 0.893), BH);
    // greutățile de 0,5 kg așezate pe bloc
    for (let i = 0; i < Math.round(m / 0.5) - 1; i++) {
      const g = x.createLinearGradient(bx + 28, 0, bx + 82, 0); [[0, "#6d4a12"], [.28, "#f1d58a"], [.55, "#c2933a"], [1, "#5b3c0c"]].forEach(([p, c]) => g.addColorStop(p, c));
      x.fillStyle = g; x.beginPath(); x.roundRect(bx + 28, yb - BH - 13 - i * 15, 54, 14, 3); x.fill(); text(x, document.documentElement.lang === "ru" ? "0,5 кг" : "0,5 kg", bx + 55, yb - BH - 2.5 - i * 15, "#3b2708", "center", "800 10px Inter, sans-serif");
    }
    // dinamometrul: tija prinsă de cârlig, resortul și acul în tubul transparent, inelul de care tragem
    const xa = xc - 18 - Math.max(0, F) / KD;
    x.fillStyle = "rgba(255,255,255,.78)"; x.beginPath(); x.roundRect(x0, yd - 13, 110, 26, 6); x.fill();
    linie(x, xs + 12, yd, xa, yd, "#7b828c", 3.4); x.strokeStyle = "#7b828c"; x.lineWidth = 3; x.beginPath(); x.arc(xs + 13, yd, 5, 0, PI2); x.stroke();
    const sp = foto("resortSpire"); if (sp) { x.save(); x.translate(xa, yd); x.rotate(-Math.PI / 2); x.drawImage(sp, -12, 0, 24, xc - 4 - xa); x.restore(); }
    for (let n = 0; n <= 16; n++) { const px = xc - 18 - n * 5; linie(x, px, yd - 13, px, yd - (n % 5 ? 9 : 5), "#1b2438", n % 5 ? 1 : 1.8); if (n % 5 === 0) textF(x, String(n), px, yd - 18, "#fff", "center", "800 12px Inter, sans-serif"); }
    x.fillStyle = "#e02424"; x.fillRect(xa - 1.5, yd - 11, 3, 22);
    x.strokeStyle = "rgba(90,100,115,.9)"; x.lineWidth = 1.6; x.beginPath(); x.roundRect(x0, yd - 13, 110, 26, 6); x.stroke(); x.fillStyle = "#c9ced5"; x.fillRect(x0 - 3, yd - 15, 7, 30); x.fillRect(xc - 4, yd - 15, 7, 30);
    linie(x, xc + 3, yd, xc + 8, yd, "#7b828c", 5); x.strokeStyle = tras ? "#f06d1a" : "#1d5fd0"; x.lineWidth = 5; x.beginPath(); x.arc(xc + 21, yd, 13, 0, PI2); x.stroke();
    // forțele
    const L = (f) => Math.min(125, f * 8), vf = (x1, x2, y, c) => { linie(x, x1, y, x2, y, "rgba(5,14,40,.55)", 8); sageata(x, x1, y, x2, y, c, 5); };
    if (F > 0.05) {
      vf(xs, xs + Math.max(10, L(F)), yd, "#ffb020"); vf(bx + BW / 2, bx + BW / 2 - Math.max(10, L(F)), yb - 3, "#ff6b5e");
      textF(x, "Ft = " + fmt(F, 1) + " N", xs + 14, yd + 36, "#ffb020", "left", "800 15px Inter, sans-serif"); textF(x, "Ff = " + fmt(F, 1) + " N", bx - 8, yb - 14, "#ff9d92", "right", "800 15px Inter, sans-serif");
    }
    if (merge && tras) { vf(bx + BW / 2 - 30, bx + BW / 2 + 40, yb - BH - 66, "#fff"); textF(x, "𝓋", bx + BW / 2 + 4, yb - BH - 78, "#fff", "center", "700 20px 'Fiz Viteza', serif"); }
    if (capat) textF(x, "Apasă „Reia” ca să tragi din nou.", 320, 40, "#fff", "center", "700 17px Inter, sans-serif");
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
  const P = panza(box, 640, 240, "Un creion așezat pe o riglă și rezultatul ultimei măsurări");
  const ctl = controale(box, `<label>Instrumentul <select data-k="i"><option value="r">rigla (diviziunea 1 mm)</option><option value="p">panglica (diviziunea 0,5 cm)</option></select></label>
    <button class="btn" data-k="m">Măsoară</button><button class="btn alt" data-k="s">Șterge</button>`);
  const tab = document.createElement("div"); tab.className = "tabwrap"; box.appendChild(tab);
  const ADEV = 14.63;
  let ins = "r", val = [];
  const pas = () => ins === "r" ? 0.1 : 0.5, sd = () => ins === "r" ? 0.12 : 0.4;
  const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += Math.random(); return (s - 3) / Math.sqrt(0.5); };
  const desen = () => {
    const x = P.x, bg = foto("birou"), le = foto("lemn"), cr = foto("creion"), CR = "#2a1d10"; x.clearRect(0, 0, 640, 240);
    if (bg) x.drawImage(bg, 0, 0, 640, 240);
    const x0 = 40, pc = 35, yr = 138, hr = ins === "r" ? 58 : 40;   // 1 cm = 35 px; yr: marginea gradată
    // rigla de lemn cu diviziuni de 1 mm sau panglica de croitorie cu diviziuni de 0,5 cm
    x.save(); x.shadowColor = "rgba(30,20,10,.45)"; x.shadowBlur = 8 * DPR; x.shadowOffsetY = 3 * DPR;
    if (ins === "r") { x.fillStyle = "#d9b27c"; x.fillRect(x0 - 14, yr, 594, hr); x.restore(); if (le) { x.save(); x.beginPath(); x.rect(x0 - 14, yr, 594, hr); x.clip(); x.translate(x0 - 14, yr + hr); x.rotate(-Math.PI / 2); x.drawImage(le, 0, 0, hr, 594); x.restore(); } }
    else { x.fillStyle = "#f7d64a"; x.fillRect(x0, yr, 600, hr); x.restore(); x.fillStyle = "#b9bfc6"; x.fillRect(x0 - 3, yr - 1, 7, hr + 2); }
    const pd = ins === "r" ? 1 : 5;
    for (let i = 0; i <= 160; i += pd) { const xx = x0 + i * pc / 10, h = i % 10 === 0 ? 19 : i % 5 === 0 ? 13 : 7; linie(x, xx, yr, xx, yr + h, CR, i % 10 === 0 ? 1.7 : 1); if (i % 10 === 0) text(x, String(i / 10), xx + (i ? 0 : 6), yr + 33, CR, "center", "700 12.5px Inter, sans-serif"); }
    text(x, document.documentElement.lang === "ru" ? "см" : "cm", ins === "r" ? 612 : 632, yr + (ins === "r" ? 50 : 33), CR, "right", "700 11px Inter, sans-serif");
    // creionul, cu guma la zero
    const L = ADEV * pc, xe = x0 + L; if (cr) { const h = L * cr.naturalHeight / cr.naturalWidth; x.save(); x.shadowColor = "rgba(30,20,10,.5)"; x.shadowBlur = 6 * DPR; x.shadowOffsetY = 3 * DPR; x.drawImage(cr, x0, yr - h - 5, L, h); x.restore(); }
    linie(x, x0, yr - 52, x0, yr, "rgba(255,255,255,.85)", 1.6, true); linie(x, xe, yr - 52, xe, yr, "rgba(255,255,255,.85)", 1.6, true);
    if (val.length) {
      const u = val[val.length - 1], xu = x0 + u * pc;
      linie(x, xu, 50, xu, yr - 2, "rgba(5,14,40,.6)", 7); sageata(x, xu, 50, xu, yr - 2, "#d92323", 4);
      textF(x, fx(u, 1) + " cm", Math.min(590, xu), 38, "#fff", "center", "800 22px Inter, sans-serif");
    }
  };
  const scrie = () => {
    if (!val.length) { tab.innerHTML = "<p class='small muted'>Încă nu ai nicio măsurare.</p>"; desen(); return; }
    const n = val.length, med = val.reduce((a, b) => a + b, 0) / n, err = val.map((v) => Math.abs(med - v)), em = err.reduce((a, b) => a + b, 0) / n;
    tab.innerHTML = `<table class="tab"><thead><tr><th>Nr.</th><th><i>X</i>, cm</th><th>Δ<i>X</i>, cm</th></tr></thead><tbody>${val.map((v, i) => `<tr><td>${i + 1}</td><td>${fx(v, 1)}</td><td>${fx(err[i], 2)}</td></tr>`).join("")}</tbody></table>
      <p class="small"><i>X</i><sub>med</sub> = ${fx(med, 2)} cm; &nbsp; Δ<i>X</i><sub>med</sub> = ${fx(em, 2)} cm; &nbsp; <b><i>X</i> = (${fx(med, 2)} ± ${fx(em, 2)}) ${document.documentElement.lang === "ru" ? "см" : "cm"}</b></p>`;
    desen();
  };
  ctl.querySelector('[data-k="i"]').onchange = (e) => { ins = e.target.value; val = []; scrie(); };
  ctl.querySelector('[data-k="m"]').onclick = () => {
    if (val.length >= 10) val.shift();
    val.push(Math.round((ADEV + gauss() * sd()) / pas()) * pas()); scrie();
  };
  ctl.querySelector('[data-k="s"]').onclick = () => { val = []; scrie(); };
  ["birou", "lemn", "creion"].forEach((k) => { if (!foto(k)) _foto[k].addEventListener("load", desen); });
  scrie();
  manevre(P, ctl, [{ apasa: "m", at: () => [616, 22], et: "măsoară", ep: "s", zona: (X, Y) => X > 36 && X < 560 && Y > 70 && Y < 134 }, { next: "i", at: () => [24, 220], et: "alt instrument" }, { apasa: "s", at: () => [616, 220], et: "șterge", ep: "s" }]);
  return bucla(P.c, () => desen());
};

/* ===================== Capitolul 3 „Statica fluidelor” ===================== */
const APA = "rgba(90,168,255,.32)", APA2 = "rgba(90,168,255,.6)";
const LICHIDE = { "1000": "apă", "1030": "apă de mare", "1200": "apă foarte sărată", "900": "ulei", "800": "alcool", "13600": "mercur" };
const optLichid = (lista, sel) => lista.map((r) => `<option value="${r}"${r === sel ? " selected" : ""}>${LICHIDE[r]} (${r} kg/m³)</option>`).join("");

/* ---------- Presiunea solidelor: cărămida pe nisip (tema 3.1) ---------- */
S.presiune = (el) => {
  const C = culori(), box = cutie(el, "Simulare: presiunea unei cărămizi pe nisip");
  indemn(box, "Alege fața pe care stă cărămida și masa ei. Urmărește cât de adânc se afundă în nisip.");
  const P = panza(box, 640, 360, "O cărămidă așezată pe nisip pe fețe diferite");
  const ctl = controale(box, `<label>Fața de sprijin <select data-k="f"><option value="0">fața mare (25 cm × 12 cm)</option><option value="1">fața laterală (25 cm × 6,5 cm)</option><option value="2">fața mică (12 cm × 6,5 cm)</option></select></label>
    <label>Masa <input type="range" data-k="m" min="1" max="10" step="0.5" value="3.5"> <span data-k="mv">3,5 kg</span></label>`);
  const r = afisaj(box, [["F", "Forța de apăsare Fn"], ["S", "Aria S"], ["p", "Presiunea p"]]);
  const FETE = [[25, 6.5, 0.03], [25, 12, 0.01625], [12, 25, 0.0078]];    // lățimea și înălțimea desenului (cm), aria fețelor (m²)
  let f = 0, m = 3.5, d = 0;
  ctl.querySelector('[data-k="f"]').onchange = (e) => { f = +e.target.value; };
  ctl.querySelector('[data-k="m"]').oninput = (e) => { m = +e.target.value; ctl.querySelector('[data-k="mv"]').textContent = fmt(m, 1) + " kg"; };
  const Y = 246, K = 6;            // nivelul nisipului; pixeli pe centimetru; d este adâncimea urmei, în cm
  ["caramida", "nisip"].forEach(foto);
  manevre(P, ctl, [{ next: "f", at: () => [612, 28], et: "altă față", ep: "s", zona: (X, Y) => Math.abs(X - 320) < 80 && Y > 110 && Y < 262 }, { k: "m", sina: [430, 62, 610, 62], et: "masa", ep: "j" }]);
  return bucla(P.c, (dt) => {
    const [w, h, S0] = FETE[f], F = m * 10, p = F / S0, tinta = Math.min(6, p / 2000);
    d += (tinta - d) * Math.min(1, dt * 4);
    const x = P.x, bg = foto("nisip"), cr = foto("caramida"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    const W = w * K, H = h * K, X0 = 320 - W / 2, yb = Y + d * K;
    const caramida = () => { if (!cr) return; x.save(); x.translate(320, yb - H / 2); if (h > w) { x.rotate(-Math.PI / 2); x.drawImage(cr, -H / 2, -W / 2, H, W); } else x.drawImage(cr, -W / 2, -H / 2, W, H); x.restore(); };
    x.save(); x.globalAlpha = 0.55; x.filter = "blur(5px)"; x.fillStyle = "#6b4a22"; x.beginPath(); x.ellipse(332, Y + 3, W / 2 + 22, 9, 0, 0, PI2); x.fill(); x.restore();
    x.save(); x.beginPath(); x.rect(0, 0, 640, Y + 2); x.clip(); caramida(); x.restore();
    x.save(); x.beginPath(); x.rect(0, Y + 2, 640, 120); x.clip(); x.globalAlpha = 0.34; caramida(); x.restore();             // partea îngropată, văzută prin nisip
    if (d > 0.15) { x.save(); x.setLineDash([6, 5]); x.lineWidth = 2; x.strokeStyle = "#fff"; x.strokeRect(X0, Y + 2, W, d * K - 2); x.restore(); }
    // nisipul ridicat pe margini
    const m0 = Math.min(13, 2 + d * 2.6); [-1, 1].forEach((s) => { const cx = 320 + s * (W / 2 + 9), g = x.createLinearGradient(0, Y - m0, 0, Y + 7); g.addColorStop(0, "#e6cb98"); g.addColorStop(1, "#c39f67"); x.fillStyle = g; x.beginPath(); x.moveTo(cx - 24, Y + 6); x.quadraticCurveTo(cx - 8, Y - m0, cx, Y - m0); x.quadraticCurveTo(cx + 8, Y - m0, cx + 24, Y + 6); x.closePath(); x.fill(); });
    if (d > 0.3) { const xm = X0 - 46; linie(x, xm - 8, Y, X0 - 6, Y, "#fff", 1.6, true); linie(x, xm - 8, yb, X0 - 4, yb, "#fff", 1.6, true); linie(x, xm, Y, xm, yb, "#d2500f", 4); }
    const L = Math.min(52, 14 + F * 0.38);
    linie(x, 320, yb, 320, yb + L, "rgba(5,14,40,.6)", 8); sageata(x, 320, yb, 320, yb + L, "#38d3ff", 5); disc(x, 320, yb, 4.5, "#fff"); textF(x, "Fn = " + fmt(F, 0) + " N", 336, yb + L - 2, "#fff", "left", "800 16px Inter, sans-serif");
    textF(x, "adâncimea urmei: " + fmt(d, 1) + " cm", 20, 34, "#fff", "left", "700 17px Inter, sans-serif"); textF(x, "p = " + fmt(Math.round(p), 0) + " Pa", 20, 64, "#ffb020", "left", "800 20px Inter, sans-serif");
    r.F.textContent = fmt(F, 0) + " N";
    r.S.textContent = fmt(S0, 5) + " m²";
    r.p.textContent = fmt(Math.round(p), 0) + " Pa";
  });
};

/* ---------- Presiunea hidrostatică și manometrul (tema 3.2) ---------- */
S.hidro = (el) => {
  const C = culori(), box = cutie(el, "Simulare: presiunea în lichid și manometrul");
  indemn(box, "Trage capsula manometrului în orice loc din lichid. Compară indicațiile la aceeași adâncime și la adâncimi diferite.");
  const P = panza(box, 640, 360, "Un vas cu lichid, capsula manometrului și un manometru cu apă în formă de U");
  const ctl = controale(box, `<label>Lichidul <select data-k="l">${optLichid(["1000", "1030", "900", "800"], "1000")}</select></label>`);
  const r = afisaj(box, [["h", "Adâncimea h"], ["p", "Presiunea p"], ["d", "Denivelarea în manometru"]]);
  const X1 = 57, X2 = 326, YS = 112, YF = 316, K = 5.1;   // vasul; pixeli pe centimetru (40 cm de lichid)
  let rho = 1000, px = 190, py = 190, prins = false;
  ctl.querySelector('[data-k="l"]').onchange = (e) => { rho = +e.target.value; };
  tragere(P, {
    start: (x, y) => { prins = Math.hypot(x - px, y - py) < 40; return prins; },
    muta: (x, y) => { px = Math.max(X1 + 24, Math.min(X2 - 24, x)); py = Math.max(YS + 4, Math.min(YF - 16, y)); },
    lasa: () => { prins = false; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => [px, py + 20] }, { next: "l", at: () => [24, 26], et: "alt lichid" }]);
  return bucla(P.c, () => {
    const hcm = (py - YS) / K, pPa = rho * 10 * hcm / 100, dcm = pPa / (1000 * 10) * 100, dpx = dcm * K;
    const x = P.x, bg = foto("acvariu"), ru = document.documentElement.lang === "ru"; x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    // lichidul din acvariu
    const cl = rho === 900 ? ["rgba(240,190,60,.42)", "rgba(214,150,20,.62)"] : rho === 800 ? ["rgba(214,205,240,.35)", "rgba(180,165,225,.5)"] : rho === 1030 ? ["rgba(60,170,175,.36)", "rgba(15,105,125,.62)"] : ["rgba(80,165,225,.34)", "rgba(20,95,175,.6)"];
    const g = x.createLinearGradient(0, YS, 0, YF); g.addColorStop(0, cl[0]); g.addColorStop(1, cl[1]); x.fillStyle = g; x.fillRect(X1, YS, X2 - X1, YF - YS);
    x.fillStyle = "rgba(255,255,255,.5)"; x.fillRect(X1, YS - 1, X2 - X1, 2.5);
    linie(x, X1, py, X2, py, "rgba(255,255,255,.85)", 1.6, true);
    // adâncimea h, cu diviziuni din 10 în 10 cm
    for (let n = 0; n <= 40; n += 10) { linie(x, X1, YS + n * K, X1 + 8, YS + n * K, "#fff", 2); text(x, String(n), X1 + 12, YS + n * K + (n ? 4 : 13), "#fff", "left", "700 11px Inter, sans-serif"); }
    linie(x, X1 + 44, YS, X1 + 44, py, "rgba(5,14,40,.55)", 6); linie(x, X1 + 44, YS, X1 + 44, py, "#ffb020", 3.4); textF(x, "h", X1 + 52, (YS + py) / 2 + 6, "#ffb020", "left", "italic 700 21px 'Times New Roman', serif");
    // manometrul: panoul alb, tubul de sticlă în formă de U, lichidul colorat
    const A = 460, B = 540, Y0 = 172, YC = 278, sus = Math.min(103, dpx / 2), ro = "rgba(221,42,26,.92)";
    x.save(); x.shadowColor = "rgba(20,20,30,.35)"; x.shadowBlur = 10 * DPR; x.shadowOffsetX = 3 * DPR; x.fillStyle = "#f4f2ee"; x.beginPath(); x.roundRect(412, 26, 206, 312, 6); x.fill(); x.restore();
    x.fillStyle = "#e3dfd8"; x.fillRect(398, 330, 234, 14);
    for (let i = -20; i <= 20; i += 2) { const y = Y0 + i * K; linie(x, 494, y, i % 10 ? 500 : 506, y, "#8a93a3", i % 10 ? 1 : 1.6); }
    // furtunul de cauciuc și capsula
    x.lineCap = "round"; x.lineJoin = "round"; const furtun = () => { x.beginPath(); x.moveTo(px, py - 16); x.lineTo(px, 62); x.quadraticCurveTo(px, 40, px + 26, 40); x.lineTo(A - 24, 40); x.quadraticCurveTo(A, 40, A, 62); x.stroke(); };
    x.strokeStyle = "#1c2026"; x.lineWidth = 8; furtun(); x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = 2; furtun();
    const gm = x.createLinearGradient(px - 24, 0, px + 24, 0); [[0, "#6b727c"], [.3, "#f0f3f6"], [1, "#7d848e"]].forEach(([p, c]) => gm.addColorStop(p, c)); x.fillStyle = gm; x.beginPath(); x.roundRect(px - 24, py - 17, 48, 15, 4); x.fill();
    const ap = Math.min(7, hcm * 0.17); x.fillStyle = "#e8d9b8"; x.beginPath(); x.moveTo(px - 22, py - 2); x.quadraticCurveTo(px, py + 4 - ap * 1.7, px + 22, py - 2); x.lineTo(px + 22, py - 4); x.lineTo(px - 22, py - 4); x.closePath(); x.fill(); x.strokeStyle = "#7a5c2e"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(px - 22, py - 2); x.quadraticCurveTo(px, py + 4 - ap * 1.7, px + 22, py - 2); x.stroke();
    if (prins) { x.strokeStyle = "#f06d1a"; x.lineWidth = 2; x.beginPath(); x.arc(px, py - 8, 32, 0, PI2); x.stroke(); }
    const u = (d, c) => { x.strokeStyle = c; x.lineWidth = d; x.lineCap = "butt"; };
    u(20, "rgba(150,175,200,.42)"); x.beginPath(); x.moveTo(A, 64); x.lineTo(A, YC); x.arc((A + B) / 2, YC, (B - A) / 2, Math.PI, 0, true); x.lineTo(B, 50); x.stroke();
    u(14, "#fbfcfd"); x.beginPath(); x.moveTo(A, 64); x.lineTo(A, YC); x.arc((A + B) / 2, YC, (B - A) / 2, Math.PI, 0, true); x.lineTo(B, 50); x.stroke();
    u(14, ro); x.beginPath(); x.moveTo(A, Y0 + sus); x.lineTo(A, YC); x.arc((A + B) / 2, YC, (B - A) / 2, Math.PI, 0, true); x.lineTo(B, Y0 - sus); x.stroke();
    x.fillStyle = "#1c2026"; x.fillRect(A - 11, 56, 22, 14);
    if (sus > 1.5) {
      linie(x, A + 9, Y0 + sus, 592, Y0 + sus, "#d2500f", 1.6, true); linie(x, B + 9, Y0 - sus, 592, Y0 - sus, "#d2500f", 1.6, true); linie(x, 584, Y0 - sus, 584, Y0 + sus, "#d2500f", 3);
      x.save(); x.translate(604, Y0); x.rotate(-Math.PI / 2); text(x, fmt(dcm, 1) + (ru ? " см" : " cm"), 0, 5, "#b23f06", "center", "800 15px Inter, sans-serif"); x.restore();
    }
    textF(x, "p = " + fmt(Math.round(pPa), 0) + " Pa", 60, 344, "#fff", "left", "800 19px Inter, sans-serif");
    r.h.textContent = fmt(hcm, 1) + " cm";
    r.p.textContent = fmt(Math.round(pPa), 0) + " Pa";
    r.d.textContent = fmt(dcm, 1) + " cm";
  });
};

/* ---------- Experimentul lui Torricelli (tema 3.3) ---------- */
S.torricelli = (el) => {
  const C = culori(), box = cutie(el, "Simulare: experimentul lui Torricelli");
  indemn(box, "Schimbă altitudinea și vremea. Trage de capătul de sus al tubului ca să-l înclini: urmărește înălțimea coloanei pe verticală.");
  const P = panza(box, 640, 360, "Un tub cu mercur cufundat într-un vas cu mercur");
  const ctl = controale(box, `<label>Altitudinea <input type="range" data-k="a" min="0" max="3000" step="50" value="0"> <span data-k="av">0 m</span></label>
    <label>Vremea <select data-k="v"><option value="10">senină</option><option value="0" selected>obișnuită</option><option value="-12">ploioasă</option></select></label>`);
  const r = afisaj(box, [["h", "Coloana pe verticală"], ["p", "Presiunea atmosferică"], ["L", "Mercurul de-a lungul tubului"]]);
  const PX = 190, PY = 326, YM = 302, K = 0.25, LT = 1000;          // punctul de sprijin al tubului; px pe mm; lungimea tubului (mm)
  let alt = 0, vr = 0, ung = 0;
  ctl.querySelector('[data-k="a"]').oninput = (e) => { alt = +e.target.value; ctl.querySelector('[data-k="av"]').textContent = fmt(alt, 0) + " m"; };
  ctl.querySelector('[data-k="v"]').onchange = (e) => { vr = +e.target.value; };
  tragere(P, {
    start: (x, y) => { const tx = PX + Math.sin(ung) * LT * K, ty = PY - Math.cos(ung) * LT * K; return Math.hypot(x - tx, y - ty) < 60; },
    muta: (x, y) => { ung = Math.max(-1.0, Math.min(1.0, Math.atan2(x - PX, PY - y))); },
    lasa: () => {}
  });
  manevre(P, ctl, [{ semn: 1, at: () => [PX + Math.sin(ung) * LT * K, PY - Math.cos(ung) * LT * K] }, { k: "a", sina: [612, 330, 612, 70], et: "altitudinea", el: [628, 50, "right"] }, { next: "v", at: () => [24, 26], et: "altă vreme" }]);
  return bucla(P.c, () => {
    const H = 760 * Math.exp(-alt / 8400) + vr, L = Math.min(LT - (PY - YM) / K / Math.cos(ung), H / Math.cos(ung));
    const x = P.x, bg = foto("munte"), ms = foto("masa"), ru = document.documentElement.lang === "ru"; x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    // locul de pe munte: 0 m la poale, 3000 m în vârf
    const CR = [[62, 310], [119, 288], [190, 255], [252, 200], [329, 162], [381, 133], [429, 100], [476, 81], [519, 48]], ym = 310 - alt / 3000 * 262; let mx = 62;
    for (let i = 1; i < CR.length; i++) if (ym <= CR[i - 1][1] && ym >= CR[i][1]) { const q = (CR[i - 1][1] - ym) / (CR[i - 1][1] - CR[i][1]); mx = CR[i - 1][0] + q * (CR[i][0] - CR[i - 1][0]); }
    x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 5 * DPR; linie(x, mx, ym, mx, ym - 30, "#fff", 3); x.fillStyle = "#e02424"; x.beginPath(); x.moveTo(mx + 1, ym - 31); x.lineTo(mx + 25, ym - 23); x.lineTo(mx + 1, ym - 15); x.fill(); x.restore(); disc(x, mx, ym, 5, "#e02424");
    if (alt > 900) textF(x, fmt(alt, 0) + " m", mx + 12, ym + 16, "#fff", "left", "800 15px Inter, sans-serif");
    // masa și scala verticală în milimetri
    if (ms) x.drawImage(ms, 0, 638, 1344, 118, 0, 338, 404, 34);
    x.save(); x.shadowColor = "rgba(20,20,30,.35)"; x.shadowBlur = 6 * DPR; x.fillStyle = "rgba(255,255,255,.93)"; x.beginPath(); x.roundRect(10, YM - 860 * K - 8, 46, 860 * K + 16, 5); x.fill(); x.restore();
    for (let h = 0; h <= 850; h += 10) { const y = YM - h * K, z = h % 100 === 0, c = h % 50 === 0; if (h % 20 && !c) continue; linie(x, 56, y, 56 - (z ? 12 : c ? 9 : 5), y, "#1b2438", z ? 1.8 : 1); if (z) text(x, String(h), 41, y + 4, "#1b2438", "right", "700 10.5px Inter, sans-serif"); }
    // tubul înclinat, cu mercurul lucios
    const lt = LT * K, s0 = (PY - YM) / Math.cos(ung), lh = Math.min(lt, s0 + L * K), met = (g) => { [[0, "#5c636c"], [.3, "#f3f6f8"], [.6, "#a4acb5"], [1, "#5a6069"]].forEach(([p, c]) => g.addColorStop(p, c)); return g; };
    x.save(); x.translate(PX, PY); x.rotate(ung);
    x.fillStyle = "rgba(235,244,252,.38)"; x.beginPath(); x.roundRect(-11, -lt - 9, 22, lt + 9, [11, 11, 0, 0]); x.fill();
    x.fillStyle = met(x.createLinearGradient(-9, 0, 9, 0)); x.save(); x.beginPath(); x.roundRect(-9, -lt - 7, 18, lt + 7, [9, 9, 0, 0]); x.clip(); x.fillRect(-9, -lh, 18, lh); x.restore();
    x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-11, 0); x.lineTo(-11, -lt + 2); x.arc(0, -lt + 2, 11, Math.PI, 0); x.lineTo(11, 0); x.stroke(); x.strokeStyle = "rgba(60,80,105,.55)"; x.lineWidth = 1; x.beginPath(); x.moveTo(-12.6, 0); x.lineTo(-12.6, -lt + 2); x.arc(0, -lt + 2, 12.6, Math.PI, 0); x.lineTo(12.6, 0); x.stroke();
    if (lh < lt - 14) textF(x, "vid", 18, -lt + 16, "#fff", "left", "700 14px Inter, sans-serif");
    x.restore(); disc(x, PX + Math.sin(ung) * (lt + 6), PY - Math.cos(ung) * (lt + 6), 6, "#f06d1a");
    // vasul cu mercur, în fața tubului
    x.fillStyle = met(x.createLinearGradient(84, 0, 296, 0)); x.globalAlpha = 0.95; x.fillRect(84, YM, 212, 38); x.globalAlpha = 1; x.fillStyle = "#dfe5ea"; x.beginPath(); x.ellipse(190, YM, 106, 5, 0, 0, PI2); x.fill();
    x.strokeStyle = "rgba(240,250,255,.95)"; x.lineWidth = 4; x.beginPath(); x.moveTo(82, YM - 24); x.lineTo(82, 342); x.lineTo(298, 342); x.lineTo(298, YM - 24); x.stroke(); x.strokeStyle = "rgba(60,80,105,.5)"; x.lineWidth = 1; x.beginPath(); x.moveTo(79.5, YM - 24); x.lineTo(79.5, 344.5); x.lineTo(300.5, 344.5); x.lineTo(300.5, YM - 24); x.stroke();
    for (const xa of [108, 272]) { linie(x, xa, YM - 40, xa, YM - 4, "rgba(5,14,40,.55)", 7); sageata(x, xa, YM - 40, xa, YM - 4, "#38d3ff", 4.5); }
    // înălțimea pe verticală
    const yv = YM - H * K; linie(x, 56, yv, 392, yv, "#d2500f", 2, true); linie(x, 302, YM, 392, YM, "#d2500f", 2, true); linie(x, 384, yv, 384, YM, "rgba(5,14,40,.5)", 6); linie(x, 384, yv, 384, YM, "#ffb020", 3.4);
    textF(x, "h = " + fmt(H, 0) + (ru ? " мм" : " mm"), 394, (yv + YM) / 2 + 6, "#ffb020", "left", "800 19px Inter, sans-serif");
    r.h.textContent = fmt(H, 0) + " mm";
    r.p.textContent = fmt(H * 133.3 / 1000, 1) + " kPa";
    r.L.textContent = fmt(L, 0) + " mm";
  });
};

/* ---------- Presiunea gazului: moleculele lovesc pereții (tema 3.4) ---------- */
S.gaz = (el) => {
  const C = culori(), box = cutie(el, "Simulare: presiunea gazului");
  indemn(box, "Trage pistonul ca să micșorezi sau să mărești volumul gazului. Încălzește sau răcește gazul.");
  const P = panza(box, 640, 300, "Un cilindru cu gaz închis de un piston; moleculele lovesc pereții");
  const ctl = controale(box, `<label>Gazul <select data-k="t"><option value="0.85">rece</option><option value="1" selected>la temperatura camerei</option><option value="1.15">încălzit</option></select></label>`);
  const r = afisaj(box, [["V", "Volumul"], ["n", "Lovituri pe secundă"], ["p", "Presiunea"]]);
  const X0 = 50, Y1 = 96, Y2 = 230, XMAX = 570;
  let xp = 570, vt = 1, lov = 0, rata = 0, t0 = 0;
  const mol = Array.from({ length: 36 }, () => { const a = Math.random() * PI2; return { x: X0 + 20 + Math.random() * 400, y: Y1 + 10 + Math.random() * (Y2 - Y1 - 20), vx: Math.cos(a) * 160, vy: Math.sin(a) * 160, f: 0 }; });
  ctl.querySelector('[data-k="t"]').onchange = (e) => { vt = +e.target.value; };
  tragere(P, { start: (x) => Math.abs(x - xp) < 40, muta: (x) => { xp = Math.max(200, Math.min(XMAX, x)); }, lasa: () => {} });
  manevre(P, ctl, [{ semn: 1, at: () => [Math.min(622, xp + 34), 163] }, { next: "t", at: () => [616, 28], et: "altă temperatură", ep: "s" }]);
  return bucla(P.c, (dt, now) => {
    const x = P.x; x.clearRect(0, 0, 640, 300);
    for (const m of mol) {
      m.x += m.vx * vt * dt; m.y += m.vy * vt * dt; m.f = Math.max(0, m.f - dt);
      if (m.x < X0 + 6) { m.x = X0 + 6; m.vx = Math.abs(m.vx); lov++; m.f = 0.15; }
      if (m.x > xp - 6) { m.x = xp - 6; m.vx = -Math.abs(m.vx); lov++; m.f = 0.15; }
      if (m.y < Y1 + 6) { m.y = Y1 + 6; m.vy = Math.abs(m.vy); lov++; m.f = 0.15; }
      if (m.y > Y2 - 6) { m.y = Y2 - 6; m.vy = -Math.abs(m.vy); lov++; m.f = 0.15; }
    }
    if (now - t0 > 1000) { rata = lov * 1000 / (now - t0 || 1); lov = 0; t0 = now; }
    const bg = foto("cilindru"), M = (Y1 + Y2) / 2, H = Y2 - Y1; if (bg) x.drawImage(bg, 40, 119, 1264, 592.5, 0, 0, 640, 300);
    // gazul: cu atât mai colorat, cu cât este mai comprimat; tenta depinde de temperatură
    const c = (XMAX - X0) / (xp - X0), al = Math.min(0.42, 0.09 * c); x.fillStyle = (vt > 1 ? "rgba(255,120,50," : vt < 1 ? "rgba(70,130,255," : "rgba(60,165,225,") + al + ")"; x.fillRect(X0 - 4, Y1, xp - X0 + 4, H);
    for (const m of mol) { const g = x.createRadialGradient(m.x - 1.5, m.y - 1.5, 0.5, m.x, m.y, 5.5); g.addColorStop(0, "#fff"); g.addColorStop(0.35, m.f > 0 ? "#fff3c4" : "#ffc04d"); g.addColorStop(1, m.f > 0 ? "#f59e0b" : "#b45309"); x.fillStyle = g; x.beginPath(); x.arc(m.x, m.y, 5.5, 0, PI2); x.fill(); }
    // pistonul metalic cu garnituri, tija și mânerul
    const mt = x.createLinearGradient(0, Y1, 0, Y2); [[0, "#6b727c"], [.22, "#f3f6f8"], [.55, "#a3abb5"], [1, "#4d545e"]].forEach(([p, q]) => mt.addColorStop(p, q));
    const tj = x.createLinearGradient(0, M - 6, 0, M + 6); [[0, "#5b626c"], [.35, "#f3f6f8"], [1, "#5b626c"]].forEach(([p, q]) => tj.addColorStop(p, q)); x.fillStyle = tj; x.fillRect(xp + 22, M - 6, 640 - xp, 12);
    x.save(); x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 8 * DPR; x.fillStyle = mt; x.beginPath(); x.roundRect(xp, Y1 + 1, 26, H - 2, 4); x.fill(); x.restore(); x.fillStyle = "#1d232b"; x.fillRect(xp + 5, Y1 + 1, 4, H - 2); x.fillRect(xp + 15, Y1 + 1, 4, H - 2);
    linie(x, xp + 44, M - 13, xp + 44, M + 13, "#f06d1a", 7); 
    // manometrul fixat pe capătul cilindrului: 0–500 kPa
    const V0 = (xp - X0) / (XMAX - X0), pg = Math.min(500, 100 / V0 * vt * vt), mx = 112, my = 48, ag = (v) => (-135 + v * 0.54) * Math.PI / 180;
    x.fillStyle = "#b98a3a"; x.fillRect(mx - 6, my + 30, 12, Y1 - my - 28); x.save(); x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 8 * DPR; disc(x, mx, my, 42, "#b98a3a"); x.restore(); disc(x, mx, my, 37, "#fbfbf8");
    for (let v = 0; v <= 500; v += 50) { const s = Math.sin(ag(v)), k = Math.cos(ag(v)), z = v % 100 === 0; linie(x, mx + 35 * s, my - 35 * k, mx + (z ? 28 : 31) * s, my - (z ? 28 : 31) * k, "#1b2438", z ? 1.8 : 1); if (z) text(x, String(v), mx + 20 * s, my - 20 * k + 3, "#1b2438", "center", "700 8.5px Inter, sans-serif"); }
    linie(x, mx, my, mx + 27 * Math.sin(ag(pg)), my - 27 * Math.cos(ag(pg)), "#d92323", 2.6); disc(x, mx, my, 3.4, "#1b2438"); text(x, document.documentElement.lang === "ru" ? "кПа" : "kPa", mx, my + 29, "#1b2438", "center", "700 9px Inter, sans-serif");
    textF(x, "p = " + fmt(pg, 0) + " kPa", 172, 42, "#fff", "left", "800 22px Inter, sans-serif"); textF(x, "V = " + fmt(V0 * 100, 0) + " %", 172, 70, "#fff", "left", "700 17px Inter, sans-serif");
    const V = (xp - X0) / (XMAX - X0), pk = 100 / V * vt * vt;
    r.V.textContent = fmt(V * 100, 0) + " %";
    r.n.textContent = rata ? fmt(Math.round(rata), 0) : "—";
    r.p.textContent = fmt(pk, 0) + " kPa";
  });
};

/* ---------- Presa hidraulică (tema 3.5) ---------- */
S.presa = (el) => {
  const C = culori(), box = cutie(el, "Simulare: presa hidraulică");
  indemn(box, "Alege ariile pistoanelor și forța F₁. Apasă pistonul mic în jos și dă-i drumul de mai multe ori, ca la o pompă.");
  const P = panza(box, 640, 400, "Presa hidraulică cu pistonul mic și pistonul mare");
  const ctl = controale(box, `<label>Pistonul mic S₁ <select data-k="s1"><option value="2">2 cm²</option><option value="4" selected>4 cm²</option></select></label>
    <label>Pistonul mare S₂ <select data-k="s2"><option value="40">40 cm²</option><option value="100" selected>100 cm²</option><option value="200">200 cm²</option></select></label>
    <label>Forța F₁ <input type="range" data-k="f" min="20" max="300" step="10" value="100"> <span data-k="fv">100 N</span></label>
    <label>Corpul <select data-k="m"><option value="200">ladă, 200 kg</option><option value="500" selected>motocicletă, 500 kg</option><option value="1200">automobil, 1200 kg</option></select></label>
    <button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["p", "Presiunea în ulei"], ["F2", "Forța F₂"], ["G", "Greutatea corpului"], ["h", "Corpul s-a ridicat cu"]]);
  let s1 = 4, s2 = 100, F1 = 100, m = 500, d1 = 0, ridicat = 0, prins = false, ultim = 0;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("s1").onchange = (e) => { s1 = +e.target.value; }; q("s2").onchange = (e) => { s2 = +e.target.value; };
  q("f").oninput = (e) => { F1 = +e.target.value; q("fv").textContent = F1 + " N"; };
  q("m").onchange = (e) => { m = +e.target.value; ridicat = 0; };
  q("r").onclick = () => { ridicat = 0; d1 = 0; };
  const XA = 84, XB = 456, Y0 = 212;            // pistonul mic, pistonul mare, nivelul pistoanelor în repaus
  tragere(P, {
    start: (x, y) => { prins = Math.abs(x - XA) < 60 && y < Y0 + d1 + 30; ultim = y; return prins; },
    muta: (x, y) => {
      const F2 = F1 * s2 / s1, poate = F2 >= m * 10;
      if (!poate) return;
      const nou = Math.max(0, Math.min(90, d1 + (y - ultim))); if (nou > d1) ridicat += (nou - d1) * s1 / s2; d1 = nou; ultim = y;
    },
    lasa: () => { prins = false; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [XA, Y0 + d1 - 97] }, { k: "f", sina: [160, 134, 330, 134], et: "forța F₁", ep: "u" }, { next: "s1", at: () => [160, 166], et: "alt piston mic" }, { next: "s2", at: () => [160, 192], et: "alt piston mare" }, { next: "m", at: () => [616, 26], et: "alt corp", ep: "s" }, { apasa: "r", at: () => [616, 54], et: "reia", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (!prins && d1 > 0) d1 = Math.max(0, d1 - dt * 200);              // pistonul mic revine, supapa lasă uleiul din rezervor
    const F2 = F1 * s2 / s1, G = m * 10, pk = F1 / (s1 / 10000) / 1000, hb = Math.min(60, ridicat);
    const x = P.x, bg = foto("depozit"), wa = 22 + s1 * 6, wb = 70 + s2 * 0.85, YC = 316, YB = 352, yb = Y0 - hb, ya = Y0 + d1, yo = yb + 66;   // yo: nivelul uleiului sub pistonul mare
    x.clearRect(0, 0, 640, 400);
    if (bg) x.drawImage(bg, 56, 0, 1210, 756, 0, 0, 640, 400);
    // uleiul: o singură formă, de la pistonul mic la cel mare
    const g = x.createLinearGradient(0, Y0, 0, YB); g.addColorStop(0, "#ffd470"); g.addColorStop(1, "#c98912"); x.fillStyle = "#20262e"; x.fillRect(XA - wa / 2, 150, wa, 200); x.fillRect(XB - wb / 2, 204, wb, 146); x.fillStyle = g;
    x.beginPath(); x.moveTo(XA - wa / 2, ya); x.lineTo(XA + wa / 2, ya); x.lineTo(XA + wa / 2, YC); x.lineTo(XB - wb / 2, YC); x.lineTo(XB - wb / 2, yo); x.lineTo(XB + wb / 2, yo); x.lineTo(XB + wb / 2, YB); x.lineTo(XA - wa / 2, YB); x.closePath(); x.fill();
    // pereții de oțel
    const per = (c, l) => { x.strokeStyle = c; x.lineWidth = l; x.lineJoin = "round"; x.lineCap = "butt"; x.beginPath(); x.moveTo(XA - wa / 2, 150); x.lineTo(XA - wa / 2, YB); x.lineTo(XB + wb / 2, YB); x.lineTo(XB + wb / 2, 204); x.moveTo(XA + wa / 2, 150); x.lineTo(XA + wa / 2, YC); x.lineTo(XB - wb / 2, YC); x.lineTo(XB - wb / 2, 204); x.stroke(); }; per("#39414c", 9); per("#aeb7c2", 5);
    // pistoanele, tija și mânerul
    const met = (x0, x1) => { const q = x.createLinearGradient(x0, 0, x1, 0); [[0, "#6b727c"], [.3, "#f3f6f8"], [.6, "#a3abb5"], [1, "#4d545e"]].forEach(([p, c]) => q.addColorStop(p, c)); return q; };
    x.fillStyle = met(XA - 5, XA + 5); x.fillRect(XA - 5, ya - 92, 10, 82); x.fillStyle = met(XA - wa / 2, XA + wa / 2); x.fillRect(XA - wa / 2 + 3, ya - 14, wa - 6, 14); x.fillStyle = prins ? "#ff8a3c" : "#f06d1a"; x.beginPath(); x.roundRect(XA - 32, ya - 102, 64, 12, 6); x.fill();
    x.fillStyle = met(XB - wb / 2, XB + wb / 2); x.fillRect(XB - wb / 2 + 3, yo - 14, wb - 6, 14); x.fillStyle = met(XB - 24, XB + 24); x.fillRect(XB - 24, yb - 14, 48, yo - yb); x.fillStyle = "#59626e"; x.beginPath(); x.roundRect(XB - 118, yb - 22, 236, 9, 3); x.fill();
    // corpul ridicat
    const [sp, lc] = m >= 1200 ? ["auto", 226] : m >= 500 ? ["motocicleta", 158] : ["lada", 104]; lateral(x, sp, XB + lc / 2, yb - 20, lc);
    // forțele: F1 pe mâner (în jos), F2 pe pistonul mare (în sus)
    const vf = (x1, y1, y2, c) => { linie(x, x1, y1, x1, y2, "rgba(5,14,40,.6)", 8); sageata(x, x1, y1, x1, y2, c, 5); }, LF1 = Math.min(62, 14 + F1 * 0.16), LF2 = Math.min(yo - 30, 40 + F2 * 0.013);
    vf(XA, ya - 104 - LF1, ya - 104, "#ffb020"); textF(x, "F₁ = " + fmt(F1, 0) + " N", XA + 16, Math.max(24, ya - 104 - LF1 / 2), "#ffb020", "left", "800 15px Inter, sans-serif");
    vf(XB, yo - 14, yo - 14 - LF2, "#38d3ff"); disc(x, XB, yo - 14, 4.5, "#fff");
    textF(x, "F₂ = " + fmt(F2, 0) + " N", 142, 244, "#38d3ff", "left", "800 17px Inter, sans-serif"); textF(x, "G = " + fmt(G, 0) + " N", 142, 270, "#ffb3a8", "left", "800 17px Inter, sans-serif"); 
    if (ridicat > 0.5) textF(x, "h = " + fmt(ridicat / 10, 1) + " cm", 142, 295, "#fff", "left", "700 15px Inter, sans-serif");
    textF(x, F2 >= G ? "Apasă pistonul mic în jos" : "F₂ este mai mică decât greutatea corpului", 320, 386, F2 >= G ? "#86efac" : "#ff9d92", "center", "700 16px Inter, sans-serif");
    r.p.textContent = fmt(pk, 0) + " kPa";
    r.F2.textContent = fmt(F2, 0) + " N";
    r.G.textContent = fmt(G, 0) + " N";
    r.h.textContent = fmt(ridicat / 10, 1) + " cm";
  });
};

/* ---------- Forța Arhimede cu dinamometrul (tema 3.6) ---------- */
S.arhimede = (el) => {
  const C = culori(), box = cutie(el, "Simulare: forța Arhimede");
  indemn(box, "Trage corpul în jos, în lichid, și urmărește indicația dinamometrului. Schimbă corpul și lichidul.");
  const P = panza(box, 640, 420, "Un corp suspendat de dinamometru, cufundat într-un vas cu lichid");
  const ctl = controale(box, `<label>Corpul (100 cm³) <select data-k="c"><option value="2700">aluminiu</option><option value="7800">fier</option><option value="700">lemn de stejar</option></select></label>
    <label>Lichidul <select data-k="l">${optLichid(["1000", "1030", "900", "800"], "1000")}</select></label>`);
  const r = afisaj(box, [["P1", "Ponderea în aer P₁"], ["P", "Dinamometrul arată"], ["FA", "Forța Arhimede FA"], ["V", "Volumul cufundat"]]);
  const LAT = 46.4, KD = 4.64;                       // cub de 100 cm³: latura 4,64 cm; 10 px pe cm
  const YS = 240, XV1 = 57, XV2 = 326, XC = 190;               // suprafața lichidului; pereții vasului
  let rc = 2700, rl = 1000, yb = 236, prins = false, dy = 0; // yb: fața de jos a corpului (corpul atârnă sub dinamometru)
  ctl.querySelector('[data-k="c"]').onchange = (e) => { rc = +e.target.value; };
  ctl.querySelector('[data-k="l"]').onchange = (e) => { rl = +e.target.value; };
  tragere(P, { start: (x, y) => { prins = Math.abs(x - XC) < 60 && y > yb - LAT - 190 && y < yb + 20; dy = yb - y; return prins; }, muta: (x, y) => { yb = Math.max(236, Math.min(330, y + dy)); }, lasa: () => { prins = false; } });
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => [XC + 40, yb - LAT / 2] }, { next: "c", at: () => [360, 270], et: "alt corp" }, { next: "l", at: () => [360, 300], et: "alt lichid" }]);
  return bucla(P.c, () => {
    const V = 0.0001, G = rc * V * 10;
    let f = Math.max(0, Math.min(1, (yb - YS) / LAT));
    let FA = rl * 10 * V * f, pl = false;
    if (FA >= G && rc < rl) { f = rc / rl; FA = G; pl = true; yb = Math.min(yb, YS + f * LAT); }   // corpul plutește: firul nu mai e întins
    const Pd = Math.max(0, G - FA);
    const x = P.x, bg = foto("acvariu"), sp = foto("resortSpire"), cb = foto(rc === 700 ? "cubStejar" : rc === 7800 ? "cubFier" : "cubAluminiu"); x.clearRect(0, 0, 640, 420);
    if (bg) x.drawImage(bg, 0, 0, 1344, 60, 0, 0, 640, 62);
    if (bg) x.drawImage(bg, 0, 0, 1344, 756, 0, 60, 640, 360);
    // dinamometrul coboară odată cu corpul; 6 px pe newton, scala 0–8 N
    const yt = yb - LAT, yh = yt - 10, yp = yh - 96, yd = yp - 14 - Pd * 6, met = (p, q) => { const g = x.createLinearGradient(p, 0, q, 0); [[0, "#6b727c"], [.35, "#f3f6f8"], [1, "#6b727c"]].forEach(([k, c]) => g.addColorStop(k, c)); return g; };
    x.fillStyle = met(XC + 4, XC + 8); x.fillRect(XC + 4, yp, 4, yh - yp);
    x.strokeStyle = prins ? "#f06d1a" : "#1d5fd0"; x.lineWidth = 4; x.beginPath(); x.arc(XC, yd - 9, 7, 0, PI2); x.stroke();
    x.save(); x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 7 * DPR; x.fillStyle = met(XC - 32, XC + 32); x.beginPath(); x.roundRect(XC - 32, yd, 64, 76, 7); x.fill(); x.restore(); x.fillStyle = "#fbfbf8"; x.beginPath(); x.roundRect(XC - 27, yd + 4, 54, 68, 4); x.fill();
    for (let n = 0; n <= 16; n++) { const y = yd + 14 + n * 3, z = n % 4 === 0; linie(x, XC - 11, y, XC - 11 + (z ? 9 : 5), y, "#1b2438", z ? 1.5 : 0.9); if (z) text(x, String(n / 2), XC - 14, y + 3.4, "#1b2438", "right", "700 9.5px Inter, sans-serif"); }
    if (sp) x.drawImage(sp, XC - 4, yd + 5, 20, Math.max(6, yp - yd - 5)); x.fillStyle = met(XC + 4, XC + 8); x.fillRect(XC + 4, yp, 4, yd + 72 - yp); x.fillStyle = "#e02424"; x.fillRect(XC - 10, yp - 1.6, 27, 3.2);
    if (pl) { x.strokeStyle = "#f4f4f0"; x.lineWidth = 1.8; x.beginPath(); x.moveTo(XC + 6, yh); x.quadraticCurveTo(XC + 22, yh + 8, XC, yt); x.stroke(); } else linie(x, XC + 6, yh, XC, yt, "#f4f4f0", 1.8);
    if (cb) x.drawImage(cb, XC - LAT / 2, yt, LAT, LAT);
    // lichidul, puțin mai sus când corpul dezlocuiește lichid
    const ridic = f * LAT * LAT / (XV2 - XV1) * 0.6, cl = rl === 900 ? ["rgba(240,190,60,.42)", "rgba(214,150,20,.6)"] : rl === 800 ? ["rgba(214,205,240,.35)", "rgba(180,165,225,.5)"] : rl === 1030 ? ["rgba(60,170,175,.36)", "rgba(15,105,125,.6)"] : ["rgba(80,165,225,.34)", "rgba(20,95,175,.55)"];
    const gl = x.createLinearGradient(0, YS, 0, 376); gl.addColorStop(0, cl[0]); gl.addColorStop(1, cl[1]); x.fillStyle = gl; x.fillRect(XV1, YS - ridic, XV2 - XV1, 376 - YS + ridic); x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(XV1, YS - ridic - 1, XV2 - XV1, 2.4);
    // forțele: G din centrul corpului, FA din centrul părții cufundate
    const yc = yb - LAT / 2, KF = 22, vf = (x1, y1, y2, c) => { linie(x, x1, y1, x1, y2, "rgba(5,14,40,.6)", 8); sageata(x, x1, y1, x1, y2, c, 5); disc(x, x1, y1, 4, "#fff"); };
    vf(XC + 7, yc, Math.min(408, yc + Math.max(12, G * KF)), "#ff6b5e"); textF(x, "G", XC + 20, Math.min(404, yc + Math.max(12, G * KF)), "#ff9d92", "left", "italic 700 18px 'Times New Roman', serif");
    if (FA > 0.02) { const ya = yb - f * LAT / 2; vf(XC - 8, ya, ya - Math.max(12, FA * KF), "#4ade80"); textF(x, "FA", XC - 20, ya - 8, "#4ade80", "right", "italic 700 17px 'Times New Roman', serif"); }
    textF(x, "P₁ = " + fmt(G, 2) + " N", 372, 150, "#fff", "left", "800 20px Inter, sans-serif"); textF(x, "P₂ = " + fmt(Pd, 2) + " N", 372, 184, "#ffd166", "left", "800 20px Inter, sans-serif"); textF(x, "FA = P₁ − P₂ = " + fmt(FA, 2) + " N", 372, 218, "#4ade80", "left", "800 20px Inter, sans-serif");
    if (pl) textF(x, "Corpul plutește: firul nu mai este întins.", 480, 262, "#fff", "center", "700 14px Inter, sans-serif");
    r.P1.textContent = fmt(G, 2) + " N";
    r.P.textContent = fmt(Pd, 2) + " N";
    r.FA.textContent = fmt(FA, 2) + " N";
    r.V.textContent = fmt(f * 100, 0) + " cm³";
  });
};

/* ---------- Plutirea corpurilor (tema 3.6) ---------- */
S.plutire = (el) => {
  const C = culori(), box = cutie(el, "Simulare: plutirea corpurilor");
  indemn(box, "Trage corpurile în lichid și dă-le drumul. Schimbă lichidul și urmărește care corpuri plutesc și cât de adânc se afundă.");
  const P = panza(box, 640, 360, "Un vas cu lichid și patru corpuri din materiale diferite");
  const ctl = controale(box, `<label>Lichidul <select data-k="l">${optLichid(["1000", "900", "1200", "13600"], "1000")}</select></label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["c", "Corpul ales"], ["rc", "Densitatea corpului"], ["rl", "Densitatea lichidului"], ["f", "Partea cufundată"]]);
  const YS = 146, YF = 320, X1 = 32, X2 = 608, A = 50, IM = ["cubPin", "cubGheata", "cubCaramida", "cubFier"];
  const COR = [["lemn de pin", 500, BRUN], ["gheață", 900, "#bfe6ff"], ["cărămidă", 1800, "#c0603a"], ["oțel", 7800, "#8a94a6"]];
  let rl = 1000, ales = 0, tras = -1;
  const corp = COR.map((c, i) => ({ nume: c[0], rho: c[1], col: c[2], x: 110 + i * 140, y: 49, liber: false }));
  const reia = () => corp.forEach((c, i) => { c.x = 110 + i * 140; c.y = 49; c.liber = false; });
  ctl.querySelector('[data-k="l"]').onchange = (e) => { rl = +e.target.value; corp.forEach((c) => { if (c.y > YS - A) c.liber = true; }); };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  tragere(P, {
    start: (x, y) => { tras = corp.findIndex((c) => Math.abs(x - c.x) < A / 2 + 6 && Math.abs(y - c.y) < A / 2 + 6); if (tras >= 0) ales = tras; return tras >= 0; },
    muta: (x, y) => { const c = corp[tras]; c.x = Math.max(X1 + A / 2, Math.min(X2 - A / 2, x)); c.y = Math.max(A / 2, Math.min(YF - A / 2, y)); c.liber = false; },
    lasa: () => { if (tras >= 0) corp[tras].liber = true; tras = -1; }
  });
  manevre(P, ctl, [...corp.map((c) => ({ semn: 1, dir: "o", at: () => [c.x + 18, c.y + 16] })), { next: "l", at: () => [48, 344], et: "alt lichid" }, { apasa: "r", at: () => [592, 344], et: "reia", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; x.clearRect(0, 0, 640, 360);
    const bg = foto("acvariu"); if (bg) x.drawImage(bg, 90, 40, 625, 700, 0, 0, 640, 360);
    const le = x.createLinearGradient(0, 74, 0, 84); le.addColorStop(0, "#e0b67c"); le.addColorStop(1, "#8a5f2e"); x.fillStyle = le; x.fillRect(8, 74, 624, 9);
    const KF = 34, sageti = [], nume = [];
    corp.forEach((c, i) => {
      if (c.liber && c.y > YS - A / 2 - 1) {                     // în lichid: corpul se mișcă spre poziția de echilibru
        let tinta = c.y;
        if (c.rho > rl) tinta = YF - A / 2;
        else if (c.rho < rl) tinta = YS + A * c.rho / rl - A / 2;
        c.y += (tinta - c.y) * Math.min(1, dt * 2.5);
      } else if (c.liber) c.y = Math.min(YS - A / 2, c.y + dt * 260);   // în aer cade spre lichid
      const sub = Math.max(0, Math.min(1, (c.y + A / 2 - YS) / A));
      { const im = foto(IM[i]); if (im) x.drawImage(im, c.x - A / 2, c.y - A / 2, A, A); if (i === ales) { x.strokeStyle = "#ffb020"; x.lineWidth = 2.4; x.beginPath(); x.roundRect(c.x - A / 2 - 3, c.y - A / 2 - 3, A + 6, A + 6, 7); x.stroke(); } }
      const G = c.rho / 1000, FA = rl / 1000 * sub;               // forțe relative, pentru același volum
      if (c.y > YS - A / 2 && (c.liber || tras === i)) sageti.push([c.x, c.y, Math.min(80, G * KF), c.y + A / 2 - sub * A / 2, FA > 0.01 ? Math.min(80, FA * KF) : 0]);
      nume.push([c.nume, c.x, Math.max(17, c.y - A / 2 - 8)]);
    });
    const cl = rl === 13600 ? ["rgba(214,220,228,.80)", "rgba(120,130,142,.92)"] : rl === 900 ? ["rgba(240,190,60,.42)", "rgba(214,150,20,.6)"] : rl === 1200 ? ["rgba(60,170,175,.36)", "rgba(15,105,125,.6)"] : ["rgba(80,165,225,.34)", "rgba(20,95,175,.55)"];
    const gl = x.createLinearGradient(0, YS, 0, YF); gl.addColorStop(0, cl[0]); gl.addColorStop(1, cl[1]); x.fillStyle = gl; x.fillRect(X1, YS, X2 - X1, YF - YS); x.fillStyle = "rgba(255,255,255,.6)"; x.fillRect(X1, YS - 1, X2 - X1, 2.4);
    for (const [cx, cy, lg, ya, la] of sageti) { const vf = (x1, y1, y2, c) => { linie(x, x1, y1, x1, y2, "rgba(5,14,40,.6)", 7); sageata(x, x1, y1, x1, y2, c, 4.4); disc(x, x1, y1, 3.6, "#fff"); }; vf(cx + 7, cy, Math.min(354, cy + lg), "#ff6b5e"); if (la) vf(cx - 7, ya, ya - la, "#4ade80"); }
    for (const [n, nx, ny] of nume) textF(x, n, nx, ny, "#fff", "center", "700 13px Inter, sans-serif");
    const c = corp[ales], sub = Math.max(0, Math.min(1, (c.y + A / 2 - YS) / A));
    r.c.textContent = c.nume; r.rc.textContent = fmt(c.rho, 0) + " kg/m³"; r.rl.textContent = fmt(rl, 0) + " kg/m³";
    r.f.textContent = fmt(sub * 100, 0) + " %";
  });
};

/* =====================================================================
   Capitolul 4 „Lucrul mecanic, puterea și energia mecanică” (clasa a VII-a)
   ===================================================================== */

/* ---------- Lucrul forței de tracțiune și al forței de frecare (tema 4.1) ---------- */
S.lucru = (el) => {
  const C = culori(), box = cutie(el, "Simulare: lucrul mecanic");
  indemn(box, "Trage mânerul spre dreapta. Lada se mișcă uniform: forța de tracțiune este egală cu forța de frecare. Urmărește distanța și lucrul fiecărei forțe.");
  const P = panza(box, 640, 360, "O ladă trasă uniform pe o suprafață orizontală");
  const ctl = controale(box, `<label>Masa lăzii <select data-k="m"><option value="2">2 kg</option><option value="4" selected>4 kg</option><option value="8">8 kg</option></select></label>
    <label>Suprafața <select data-k="s"><option value="0.3" selected>lemn pe lemn</option><option value="0.6">șmirghel</option><option value="0.05">gheață</option></select></label>
    <button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["F", "Forța de tracțiune F"], ["d", "Distanța d"], ["Lt", "Lucrul forței de tracțiune"], ["Lf", "Lucrul forței de frecare"], ["LG", "Lucrul forței de greutate"]]);
  const Y = 322, BW = 112, BH = 61, X0 = 34, PX = 100, LR = 70;   // 100 px = 1 m; LR: lungimea frânghiei
  ["lada", "masa", "smirghel", "gheata"].forEach(foto);
  let m = 4, mu = 0.3, bx = X0, merge = false;
  const reia = () => { bx = X0; merge = false; };
  ctl.querySelector('[data-k="m"]').onchange = (e) => { m = +e.target.value; reia(); };
  ctl.querySelector('[data-k="s"]').onchange = (e) => { mu = +e.target.value; reia(); };
  ctl.querySelector('[data-k="r"]').onclick = reia;
  tragere(P, {
    start: (px, py) => Math.abs(px - (bx + BW + LR)) < 40 && Math.abs(py - (Y - BH / 2)) < 50,
    muta: (px) => { const nou = Math.min(640 - 34 - LR - BW, px - LR - BW); if (nou > bx) bx = nou; merge = true; },
    lasa: () => { merge = false; }
  });
  manevre(P, ctl, [{ semn: 1, at: () => [bx + BW + LR, Y - BH / 2] }, { next: "m", at: () => [24, 132], et: "altă masă" }, { next: "s", at: () => [24, 160], et: "altă suprafață" }, { apasa: "r", at: () => [24, 188], et: "reia" }]);
  return bucla(P.c, () => {
    const G = m * 10, Ff = mu * G, d = (bx - X0) / PX;
    const x = P.x, bg = foto("masa"), ld = foto("lada"), tx = foto(mu >= 0.6 ? "smirghel" : "gheata"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    if (tx && (mu >= 0.6 || mu <= 0.05)) {   // foaia de șmirghel sau placa de gheață, așezată pe masă
      const g = mu >= 0.6 ? 3 : 9; x.save(); x.beginPath(); x.moveTo(14, 309); x.lineTo(626, 309); x.lineTo(640, 340); x.lineTo(0, 340); x.closePath(); x.clip(); x.drawImage(tx, 0, 0, 896, 300, 0, 300, 640, 44); x.restore();
      x.fillStyle = mu >= 0.6 ? "#5b3d22" : "rgba(150,185,215,.95)"; x.fillRect(0, 340, 640, g);
    }
    const cx = bx + BW / 2, cy = Y - BH / 2, xm = bx + BW + LR, pornit = bx > X0 + 2;
    if (ld && pornit) { x.save(); x.globalAlpha = 0.32; x.drawImage(ld, X0, Y - BH, BW, BH); x.restore(); }
    x.fillStyle = "rgba(25,20,15,.35)"; x.beginPath(); x.ellipse(cx, Y + 1, BW / 2 + 4, 4, 0, 0, PI2); x.fill();
    // funia și mânerul de care tragem
    linie(x, bx + BW - 4, cy, xm - 13, cy, "#6b4a22", 5); linie(x, bx + BW - 4, cy - 0.8, xm - 13, cy - 0.8, "#c79a5b", 2.4);
    x.strokeStyle = merge ? "#f06d1a" : "#1d5fd0"; x.lineWidth = 5; x.beginPath(); x.arc(xm, cy, 13, 0, PI2); x.stroke();
    if (ld) x.drawImage(ld, bx, Y - BH, BW, BH);
    // poziția inițială și distanța parcursă
    if (pornit) {
      for (const p of [X0, bx]) linie(x, p, Y - BH - 34, p, Y - BH - 4, "rgba(255,255,255,.9)", 1.6, true);
      linie(x, X0, Y - BH - 24, bx, Y - BH - 24, "rgba(5,14,40,.55)", 5); linie(x, X0, Y - BH - 24, bx, Y - BH - 24, "#fff", 2.4);
      textF(x, "d = " + fmt(d, 2) + " m", Math.max(X0 + 44, (X0 + bx) / 2), Y - BH - 40, "#fff", "center", "800 15px Inter, sans-serif");
    }
    // forțele, la aceeași scară: F și Ff egale (mișcare uniformă), G și N egale
    const K = 62 / G, vf = (x1, y1, x2, y2, c) => { linie(x, x1, y1, x2, y2, "rgba(5,14,40,.6)", 7); sageata(x, x1, y1, x2, y2, c, 4.4); disc(x, x1, y1, 3.6, "#fff"); }, ser = "italic 700 17px 'Times New Roman', serif";
    vf(cx + 8, cy, cx + 8, cy + G * K, "#ff6b5e"); textF(x, "G", cx + 22, cy + G * K, "#ff9d92", "left", ser);
    vf(cx - 8, Y, cx - 8, Y - G * K, "#38bdf8"); textF(x, "N", cx - 20, Y - G * K + 12, "#7dd3fc", "right", ser);
    if (merge) {
      const l = Math.max(12, Ff * K);
      vf(bx + BW, cy, bx + BW + l, cy, "#4ade80"); textF(x, "F", bx + BW + l / 2, cy - 12, "#4ade80", "center", ser);
      vf(cx - 26, Y - 3, cx - 26 - l, Y - 3, "#ffb020"); textF(x, "Ff", cx - 32 - l, Y - 9, "#ffcf6b", "right", ser);
      if (pornit) { linie(x, bx + 46, Y - BH - 70, bx + 96, Y - BH - 70, "rgba(5,14,40,.6)", 7); sageata(x, bx + 46, Y - BH - 70, bx + 96, Y - BH - 70, "#fff", 4); textF(x, "𝓋", bx + 70, Y - BH - 82, "#fff", "center", "700 20px 'Fiz Viteza', serif"); }
    }
    // lucrul fiecărei forțe, ca bare: 1 px pe joule, cel mult 200 px
    [["F", Ff * d, "#4ade80"], ["Ff", -Ff * d, "#ffb020"], ["G", 0, "#ff6b5e"]].forEach(([n, L, c], i) => {
      const y = 36 + i * 28, l = Math.min(150, Math.abs(L) * 0.8), x0 = 330; textF(x, n, 108, y, c, "right", ser); textF(x, "L = " + (L < -0.04 ? "−" : "") + fmt(Math.abs(L), 1) + " J", 120, y, "#fff", "left", "800 15px Inter, sans-serif");
      if (l > 0.5) { x.fillStyle = c; x.fillRect(L < 0 ? x0 + 150 - l : x0 + 150, y - 12, l, 13); }
    });
    linie(x, 480, 20, 480, 98, "#fff", 2);
    if (bx >= 640 - 34 - LR - BW - 1) textF(x, "Apasă „Reia” ca să tragi din nou.", 320, 128, "#fff", "center", "700 16px Inter, sans-serif");
    r.F.textContent = merge ? fmt(Ff, 1) + " N" : "0 N";
    r.d.textContent = fmt(d, 2) + " m";
    r.Lt.textContent = fmt(Ff * d, 1) + " J";
    r.Lf.textContent = (d > 0.004 ? "−" : "") + fmt(Ff * d, 1) + " J";
    r.LG.textContent = "0 J";
  });
};

/* ---------- Puterea: aceeași ladă ridicată în timpi diferiți (tema 4.2) ---------- */
S.putere = (el) => {
  const C = culori(), box = cutie(el, "Simulare: puterea mecanică");
  indemn(box, "Alege masa și timpul pentru fiecare macara, apoi apasă „Pornește”. Ambele ridică lada la înălțimea de 12 m.");
  const P = panza(box, 640, 360, "Două macarale ridică lăzi la aceeași înălțime");
  const ctl = controale(box, `<label>Masa 1 <select data-k="m1"><option value="100">100 kg</option><option value="200" selected>200 kg</option><option value="400">400 kg</option></select></label>
    <label>Timpul 1 <select data-k="t1"><option value="20">20 s</option><option value="40" selected>40 s</option><option value="60">60 s</option></select></label>
    <label>Masa 2 <select data-k="m2"><option value="100">100 kg</option><option value="200" selected>200 kg</option><option value="400">400 kg</option></select></label>
    <label>Timpul 2 <select data-k="t2"><option value="20">20 s</option><option value="40">40 s</option><option value="60" selected>60 s</option></select></label>
    <button class="btn" data-k="p">Pornește</button>`);
  const r = afisaj(box, [["L1", "Lucrul macaralei 1"], ["P1", "Puterea macaralei 1"], ["L2", "Lucrul macaralei 2"], ["P2", "Puterea macaralei 2"]]);
  const H = 12, Y0 = 324, YS = 102.4, VIT = 10;   // înălțimea, în m; 10 s din simulare trec într-o secundă
  const M = [{ m: 200, t: 40, x: 143.8 }, { m: 200, t: 60, x: 498.6 }];
  ["macarale", "lada"].forEach(foto);
  let ceas = 0, merge = false;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const opreste = () => { merge = false; ceas = 0; };
  ["m1", "t1", "m2", "t2"].forEach((k) => q(k).onchange = (e) => { M[+k[1] - 1][k[0]] = +e.target.value; opreste(); });
  q("p").onclick = () => { ceas = 0; merge = true; };
  manevre(P, ctl, [...M.map((c) => ({ dir: "v", R: 30, at: () => { const f = Math.min(1, ceas / c.t); return [c.x + 40, Y0 - f * (Y0 - YS) - 16]; }, muta: (X, Y) => { merge = false; ceas = Math.max(0, Math.min(1, (Y0 - 16 - Y) / (Y0 - YS))) * c.t; } })), { apasa: "p", at: () => [288, 22], et: "pornește" }, { next: "m1", at: () => [24, 24], et: "masa 1" }, { next: "t1", at: () => [24, 52], et: "timpul 1" }, { next: "m2", at: () => [616, 24], et: "masa 2", ep: "s" }, { next: "t2", at: () => [616, 52], et: "timpul 2", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (merge) { ceas += dt * VIT; if (ceas >= Math.max(M[0].t, M[1].t)) { ceas = Math.max(M[0].t, M[1].t); merge = false; } }
    const x = P.x, bg = foto("macarale"), ld = foto("lada"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    // nivelurile clădirii: o placă la fiecare 4 m
    for (let n = 0; n <= 3; n++) { const y = Y0 - n * (Y0 - YS) / 3; linie(x, 232, y, 408, y, "rgba(255,255,255,.75)", 1.4, true); textF(x, n * 4 + " m", 320, y - 5, "#fff", "center", "700 13px Inter, sans-serif"); }
    M.forEach((c, i) => {
      const f = Math.min(1, ceas / c.t), h = f * H, yb = Y0 - f * (Y0 - YS), w = 46 + c.m / 400 * 26, lat = w * 0.545, yt = yb - lat, yc = Math.max(57, yt - 16);
      if (f < 0.02) { x.fillStyle = "rgba(20,15,10,.4)"; x.beginPath(); x.ellipse(c.x, Y0 + 1, w / 2 + 4, 3.5, 0, 0, PI2); x.fill(); }
      linie(x, c.x, 57, c.x, yc, "#15181d", 2.4); linie(x, c.x, yc, c.x - w * 0.4, yt + 2, "#15181d", 2); linie(x, c.x, yc, c.x + w * 0.4, yt + 2, "#15181d", 2);
      if (ld) x.drawImage(ld, c.x - w / 2, yt, w, lat);
      if (f > 0 && f < 1) { const xv = c.x + w / 2 + 14; linie(x, xv, yb, xv, yb - 42, "rgba(5,14,40,.6)", 7); sageata(x, xv, yb, xv, yb - 42, "#4ade80", 4.4); textF(x, "𝓋", xv + 14, yb - 22, "#4ade80", "center", "700 18px 'Fiz Viteza', serif"); }
      textF(x, "h = " + fmt(h, 1) + " m", c.x - w / 2 - 8, yb - lat / 2 + 5, "#fff", "right", "700 13px Inter, sans-serif");
      textF(x, (i + 1) + ": " + fmt(Math.min(ceas, c.t), 0) + " s", c.x, 350, "#ffd166", "center", "800 17px Inter, sans-serif");
      const L = c.m * 10 * H, Pw = L / c.t;
      r["L" + (i + 1)].textContent = fmt(L / 1000, 0) + " kJ";
      r["P" + (i + 1)].textContent = fmt(Pw, 0) + " W";
      if (f >= 1) textF(x, "P = " + fmt(Pw, 0) + " W", c.x + w / 2 + 10, yb - lat / 2 + 5, "#4ade80", "left", "800 15px Inter, sans-serif");
    });
  });
};

/* ---------- Energia cinetică și energia potențială (tema 4.3) ---------- */
S.energie = (el) => {
  const C = culori(), box = cutie(el, "Simulare: energia mecanică");
  indemn(box, "Trage skaterul pe rampă la înălțimea dorită și dă-i drumul. Urmărește cum se schimbă energia cinetică și energia potențială când coboară și când urcă. Alege apoi frecarea și compară.");
  const P = panza(box, 640, 360, "Un skater care coboară și urcă pe o rampă");
  const ctl = controale(box, `<label>Masa skaterului <input type="range" data-k="m" min="30" max="80" step="5" value="50"> <span data-k="mv">50 kg</span></label>
    <label>Frecarea <select data-k="f"><option value="0" selected>fără frecare</option><option value="0.03">frecare mică</option><option value="0.1">frecare mare</option></select></label>
    <label><input type="checkbox" data-k="l"> Mișcare lentă</label><button class="btn" data-k="p">Pauză</button><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["h", "Înălțimea"], ["v", "Viteza"], ["Ec", "Energia cinetică"], ["Ep", "Energia potențială"], ["E", "Energia mecanică"], ["Q", "Pierdută prin frecare"]]);
  // rampa: o porțiune orizontală de 2·A metri și două arce de cerc cu raza R; s este drumul de-a lungul rampei, măsurat din mijloc
  const A = 1.2, R = 5.2, FM = 1.33, SM = A + R * FM, PXM = 34, XC = 236, Y0 = 322, g = 10;
  const punct = (s) => { const q = Math.abs(s), sg = s < 0 ? -1 : 1; if (q <= A) return { x: s, h: 0, f: 0 }; const f = (q - A) / R; return { x: sg * (A + R * Math.sin(f)), h: R * (1 - Math.cos(f)), f: sg * f }; };
  const px = (p) => XC + p.x * PXM, py = (p) => Y0 - p.h * PXM;
  const HS = 3, S0 = -(A + R * Math.acos(1 - HS / R));   // la început skaterul stă la 3 m, în stânga
  let m = 50, sp = S0, v = 0, h0 = HS, e = g * HS, mu = 0, prins = false,   // e: energia mecanică a unui kilogram; mu: coeficientul de frecare
     pauza = false, lent = false, fata = 1;
  ["sosea", "skater"].forEach(foto);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`), pune = (on) => { pauza = on; q("p").textContent = ((t) => window.I18N ? window.I18N.t(t) : t)(on ? "Continuă" : "Pauză"); };
  q("m").oninput = (e) => { m = +e.target.value; q("mv").textContent = fmt(m, 0) + " kg"; };
  q("f").onchange = (ev) => { mu = +ev.target.value; };
  q("l").onchange = (e) => { lent = e.target.checked; };
  q("p").onclick = () => pune(!pauza);
  q("r").onclick = () => { sp = S0; v = 0; h0 = HS; e = g * h0; fata = 1; pune(false); };
  tragere(P, {
    start: (x, y) => { const p = punct(sp); prins = Math.hypot(x - px(p) + 24 * Math.sin(p.f), y - py(p) + 24 * Math.cos(p.f)) < 40; return prins; },
    muta: (x, y) => { let best = 1e9; for (let i = -200; i <= 200; i++) { const t = i / 200 * SM, p = punct(t), d = Math.hypot(px(p) - x, py(p) - 20 - y); if (d < best) { best = d; sp = t; } } v = 0; h0 = punct(sp).h; e = g * h0; fata = sp > 0 ? -1 : 1; },
    lasa: () => { prins = false; pune(false); }
  });
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => { const p = punct(sp); return [px(p) - 24 * Math.sin(p.f), py(p) - 24 * Math.cos(p.f)]; } }, { k: "m", sina: [24, 26, 170, 26], et: "masa", el: [186, 31, "left"] }, { next: "f", at: () => [24, 56], et: "altă frecare" }, { apasa: "p", at: () => [24, 84], et: "pauză / continuă" }, { apasa: "r", at: () => [24, 112], et: "reia" }]);
  return bucla(P.c, (dt) => {
    if (!prins && !pauza) {
      const n = 30, t = Math.min(dt, 0.05) * (lent ? 0.25 : 1) / n;
      for (let i = 0; i < n; i++) {
        const f = punct(sp).f, ff = mu * g * Math.cos(f);                       // ff: forța de frecare pentru 1 kg, opusă vitezei
        if (mu && Math.abs(v) <= ff * t * 1.5 && Math.abs(g * Math.sin(f)) <= ff) { v = 0; e = g * punct(sp).h; break; }   // s-a oprit
        v -= (g * Math.sin(f) + Math.sign(v) * ff) * t; sp += v * t; e = Math.max(g * punct(0).h, e - ff * Math.abs(v) * t);
      }
      const hm = e / g; if (punct(sp).h > hm) { if (hm > 1e-4) { sp = Math.sign(sp) * (A + R * Math.acos(1 - hm / R)); v = 0; } }   // urcă exact până unde îi ajunge energia
      if (Math.abs(v) > 0.15) fata = v > 0 ? 1 : -1;
    }
    const p = punct(sp), h = p.h, E = m * e, Q = m * (g * h0 - e), Ep = Math.min(E, m * g * h), Ec = Math.max(0, E - Ep), vit = Math.sqrt(2 * Ec / m);
    const x = P.x, bg = foto("sosea"), X = px(p), Y = py(p); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 1138, 640, 0, 0, 640, 360);
    // corpul rampei, placajul și țevile de pe margini
    const XS = px(punct(-SM)), XD = px(punct(SM)), YT = py(punct(SM)), curba = (dy) => { for (let i = 0; i <= 120; i++) { const t = punct(-SM + 2 * SM * i / 120); i ? x.lineTo(px(t), py(t) + dy) : x.moveTo(px(t), py(t) + dy); } };
    x.fillStyle = "rgba(10,15,25,.35)"; x.beginPath(); x.ellipse(XC, 343, 236, 9, 0, 0, PI2); x.fill();
    const cg = x.createLinearGradient(0, YT, 0, 342); cg.addColorStop(0, "#d9dcdf"); cg.addColorStop(1, "#8d949b"); x.fillStyle = cg; x.beginPath(); curba(0); x.lineTo(XD + 18, YT); x.lineTo(XD + 18, 342); x.lineTo(XS - 18, 342); x.lineTo(XS - 18, YT); x.closePath(); x.fill(); x.strokeStyle = "#6b727a"; x.lineWidth = 1; x.stroke();
    x.strokeStyle = "rgba(60,68,78,.35)"; for (const k of [XS + 24, XS + 62, XD - 62, XD - 24]) { const t = Math.asin((Math.abs(k - XC) / PXM - A) / R); linie(x, k, Y0 - R * (1 - Math.cos(t)) * PXM + 6, k, 342, "rgba(60,68,78,.35)", 1); }
    for (const [w, c, dy] of [[7, "#6d4a22", 3.5], [3.4, "#e0b478", 1.7]]) { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); curba(dy); x.stroke(); }
    for (const k of [XS, XD]) { const t = x.createRadialGradient(k - 1.5, YT - 1.5, 0.5, k, YT, 5); t.addColorStop(0, "#fff"); t.addColorStop(1, "#6f7883"); x.fillStyle = t; x.beginPath(); x.arc(k, YT, 4.6, 0, PI2); x.fill(); }
    // nivelurile: din metru în metru
    for (let n = 1; n <= 3; n++) { const w = (A + R * Math.sin(Math.acos(1 - n / R))) * PXM - 6, y = Y0 - n * PXM; linie(x, XC - w, y, XC + w, y, "rgba(255,255,255,.6)", 1.2, true); textF(x, n + " m", XC, y - 4, "#fff", "center", "700 12px Inter, sans-serif"); }
    if (h0 > 0.05) for (const c of [-1, 1]) { const t = punct(c * (A + R * Math.acos(1 - h0 / R))); x.fillStyle = "#ffb020"; x.strokeStyle = "#0d1a33"; x.lineWidth = 1.4; x.beginPath(); x.arc(px(t), py(t), 4.4, 0, PI2); x.fill(); x.stroke(); }
    if (h > 0.12) { linie(x, X, Y, X, Y0, "rgba(5,14,40,.6)", 5); linie(x, X, Y, X, Y0, "#ffb020", 2.4); textF(x, "h", X + (p.x < 0 ? 12 : -12), (Y + Y0) / 2 + 5, "#ffd166", "center", "italic 700 18px 'Times New Roman', serif"); }
    x.save(); x.translate(X, Y); x.rotate(-p.f); x.scale(fata, 1); { const im = foto("skater"); if (im) { x.drawImage(im, -31, -78, 62, 79); }; } x.restore();
    // viteza, tangentă la rampă
    if (vit > 0.2) { const l = 12 + vit * 7, sv = v < 0 ? -1 : 1, nx = -Math.sin(p.f), ny = -Math.cos(p.f), ax = X + nx * 90, ay = Y + ny * 90, bx = ax + sv * l * Math.cos(p.f), by = ay - sv * l * Math.sin(p.f); linie(x, ax, ay, bx, by, "rgba(5,14,40,.6)", 7); sageata(x, ax, ay, bx, by, "#38bdf8", 4.4); textF(x, "𝓋", bx + nx * 13, by + ny * 13 + 5, "#bae6fd", "center", "700 20px 'Fiz Viteza', serif"); }
    // barele energiilor, la aceeași scară
    x.fillStyle = "rgba(10,20,45,.8)"; x.beginPath(); x.roundRect(480, 40, 152, 308, 14); x.fill();
    const YB = 318, Kb = 236 / (80 * g * R * (1 - Math.cos(FM))), bar = (xb, val, col, et) => {
      x.fillStyle = "rgba(255,255,255,.07)"; x.fillRect(xb, YB - 236, 31, 236); x.fillStyle = col; x.beginPath(); x.roundRect(xb, YB - val * Kb, 31, val * Kb, val * Kb > 6 ? [5, 5, 0, 0] : 0); x.fill();
      text(x, et, xb + 15.5, YB + 20, "#fff", "center", "italic 700 17px 'Times New Roman', serif"); text(x, fmt(val, 0), xb + 15.5, YB - val * Kb - 6, "#fff", "center", "800 12px Inter, sans-serif");
    };
    linie(x, 486, YB, 626, YB, "#cfd8e3", 2); text(x, document.documentElement.lang === "ru" ? "Дж" : "J", 556, 60, "#cfd8e3", "center", "700 13px Inter, sans-serif");
    bar(487, Ec, "#38bdf8", "Ec"); bar(523, Ep, "#ffb020", "Ep"); bar(559, E, "#4ade80", "E"); bar(595, Q, "#ff6b5e", "Q");
    if (mu && !prins && v === 0 && E < 1 && h0 > 0.05) { textF(x, "Skaterul s-a oprit.", 240, 40, "#fff", "center", "800 16px Inter, sans-serif"); textF(x, "Energia mecanică s-a transformat în căldură.", 240, 62, "#fff", "center", "700 14px Inter, sans-serif"); }
    r.h.textContent = fmt(h, 1) + " m"; r.v.textContent = fmt(vit, 1) + " m/s"; r.Ec.textContent = fmt(Ec, 0) + " J"; r.Ep.textContent = fmt(Ep, 0) + " J"; r.E.textContent = fmt(E, 0) + " J"; r.Q.textContent = fmt(Q, 0) + " J";
  });
};

/* ---------- Conservarea energiei mecanice: pendulul (tema 4.4) ---------- */
S.conservare = (el) => {
  const C = culori(), box = cutie(el, "Simulare: conservarea energiei mecanice");
  indemn(box, "Trage bila pendulului într-o parte și dă-i drumul. Urmărește cum se transformă energia potențială în energie cinetică și invers.");
  const P = panza(box, 640, 360, "Un pendul care oscilează și barele energiilor lui");
  const ctl = controale(box, `<label><input type="checkbox" data-k="f"> Cu frecarea aerului</label><button class="btn alt" data-k="r">Oprește</button>`);
  const r = afisaj(box, [["Ep", "Energia potențială"], ["Ec", "Energia cinetică"], ["E", "Energia mecanică"], ["Q", "Pierdută prin frecare"]]);
  const OX = 212, OY = 52, LP = 200, PXM = 200, m = 0.5, g = 10;   // lungimea firului: 200 px = 1 m; masa bilei 0,5 kg
  let th = 0, om = 0, fr = false, prins = false, E0 = 0;
  ctl.querySelector('[data-k="f"]').onchange = (e) => { fr = e.target.checked; };
  ctl.querySelector('[data-k="r"]').onclick = () => { th = 0; om = 0; E0 = 0; };
  const L = LP / PXM;
  ["masa", "bilaOtel"].forEach(foto);
  tragere(P, {
    start: (px, py) => { const bx = OX + LP * Math.sin(th), by = OY + LP * Math.cos(th); prins = Math.hypot(px - bx, py - by) < 36; return prins; },
    muta: (px, py) => { th = Math.max(-1.2, Math.min(1.2, Math.atan2(px - OX, Math.max(1, py - OY)))); om = 0; E0 = m * g * L * (1 - Math.cos(th)); },
    lasa: () => { prins = false; }
  });
  manevre(P, ctl, [{ semn: 1, at: () => [OX + LP * Math.sin(th), OY + LP * Math.cos(th)] }, { apasa: "f", at: () => [24, 290], et: "frecarea aerului" }, { apasa: "r", at: () => [24, 318], et: "oprește" }]);
  return bucla(P.c, (dt) => {
    if (!prins) for (let i = 0; i < 20; i++) { const h = dt / 20; om += (-(g / L) * Math.sin(th) - (fr ? 0.35 * om : 0)) * h; th += om * h; }
    const Ep = m * g * L * (1 - Math.cos(th)), Ec = m * (om * L) ** 2 / 2;
    const E = Ep + Ec;
    const Q = Math.max(0, E0 - E);
    const x = P.x, bg = foto("masa"), bl = foto("bilaOtel"), bx = OX + LP * Math.sin(th), by = OY + LP * Math.cos(th), yj = OY + LP; x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    // bara metalică de care este prins firul
    const gm = x.createLinearGradient(0, OY - 16, 0, OY - 4); gm.addColorStop(0, "#8a929c"); gm.addColorStop(0.4, "#f4f6f8"); gm.addColorStop(1, "#6b727c"); x.fillStyle = "rgba(20,25,35,.25)"; x.fillRect(124, OY - 1, 180, 5); x.fillStyle = gm; x.beginPath(); x.roundRect(118, OY - 16, 188, 12, 5); x.fill(); x.fillStyle = "#4b535e"; x.beginPath(); x.roundRect(OX - 7, OY - 19, 14, 20, 3); x.fill();
    // nivelul de zero și arcul descris de bilă
    linie(x, 34, yj, 392, yj, "rgba(255,255,255,.9)", 1.6, true); textF(x, "nivelul de zero", 36, yj + 20, "#fff", "left", "700 13px Inter, sans-serif");
    const tm = Math.acos(Math.max(-1, 1 - E0 / (m * g * L))); if (tm > 0.05) { x.strokeStyle = "rgba(56,189,248,.75)"; x.lineWidth = 2; x.setLineDash([7, 6]); x.beginPath(); x.arc(OX, OY, LP, Math.PI / 2 - tm, Math.PI / 2 + tm); x.stroke(); x.setLineDash([]); for (const c of [-1, 1]) disc(x, OX + c * LP * Math.sin(tm), OY + LP * Math.cos(tm), 3.6, "#ffb020"); }
    if (yj - by > 4) { linie(x, bx, by, bx, yj, "rgba(5,14,40,.6)", 5); linie(x, bx, by, bx, yj, "#ffb020", 2.4); textF(x, "h", bx + (bx < OX ? -13 : 13), (by + yj) / 2 + 8, "#ffd166", "center", "italic 700 18px 'Times New Roman', serif"); }
    linie(x, OX, OY, bx, by, "#2b2f36", 3); linie(x, OX, OY, bx, by, "#f3efe2", 1.5);
    if (bl) x.drawImage(bl, bx - 17, by - 17, 34, 34);
    const vit = Math.abs(om * L); if (vit > 0.15 && !prins) { const l = 14 + vit * 17, sv = Math.sign(om), x2 = bx + sv * l * Math.cos(th), y2 = by - sv * l * Math.sin(th); linie(x, bx, by, x2, y2, "rgba(5,14,40,.6)", 7); sageata(x, bx, by, x2, y2, "#38bdf8", 4.4); textF(x, "𝓋", x2 + sv * 12, y2 - 8, "#bae6fd", "center", "700 20px 'Fiz Viteza', serif"); }
    // barele energiilor, la aceeași scară
    x.fillStyle = "rgba(10,20,45,.8)"; x.beginPath(); x.roundRect(432, 40, 200, 308, 14); x.fill(); text(x, document.documentElement.lang === "ru" ? "Дж" : "J", 532, 60, "#cfd8e3", "center", "700 13px Inter, sans-serif");
    const Y = 318, Emax = m * g * L * (1 - Math.cos(1.2)), Kb = 230 / Emax, bar = (xb, val, col, et) => {
      x.fillStyle = "rgba(255,255,255,.07)"; x.fillRect(xb, Y - 230, 38, 230); x.fillStyle = col; x.beginPath(); x.roundRect(xb, Y - val * Kb, 38, val * Kb, val * Kb > 6 ? [5, 5, 0, 0] : 0); x.fill();
      text(x, et, xb + 19, Y + 20, "#fff", "center", "italic 700 17px 'Times New Roman', serif"); text(x, fmt(val, 2), xb + 19, Y - val * Kb - 6, "#fff", "center", "800 13px Inter, sans-serif");
    };
    linie(x, 438, Y, 626, Y, "#cfd8e3", 2); bar(442, Ep, "#ffb020", "Ep"); bar(488, Ec, "#38bdf8", "Ec"); bar(534, E, "#4ade80", "E"); bar(580, fr ? Q : 0, "#ff6b5e", "Q");
    r.Ep.textContent = fmt(Ep, 2) + " J"; r.Ec.textContent = fmt(Ec, 2) + " J"; r.E.textContent = fmt(E, 2) + " J";
    r.Q.textContent = fr ? fmt(Q, 2) + " J" : "0 J";
  });
};

/* ---------- Pârghia: condiția de echilibru (tema 5.1) ---------- */
S.parghie = (el) => {
  // metrul în limba paginii: regula generală nu traduce o unitate urmată de „=”
  const UM = (window.I18N && window.I18N.exersare && window.I18N.exersare.un && window.I18N.exersare.un.m) || "m";
  const C = culori(), box = cutie(el, "Simulare: echilibrul pârghiei");
  indemn(box, "Alege câte greutăți atârnă de fiecare parte și trage-le de-a lungul barei. Pârghia stă orizontal când produsul dintre forță și braț este același de ambele părți.");
  const P = panza(box, 640, 420, "O pârghie cu greutăți atârnate de ambele părți ale punctului de sprijin");
  const opt = (v) => [1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}"${n === v ? " selected" : ""}>${n} × 1 N</option>`).join("");
  const ctl = controale(box, `<label>Stânga <select data-k="n1">${opt(2)}</select></label><label>Dreapta <select data-k="n2">${opt(1)}</select></label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["s", "Stânga: F · b, în N · m"], ["d", "Dreapta: F · b, în N · m"], ["e", "Starea pârghiei"]]);
  const OX = 320, OY = 112, PAS = 46, NP = 6, PG = 41;   // 6 cârlige de fiecare parte; distanța dintre cârlige 10 cm
  const st = { n: [2, 1], p: [-3, 4] };   // poziția: numărul cârligului (negativ = stânga)
  let ung = 0, prins = -1;
  ["suport", "greutate"].forEach(foto);
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("n1").onchange = (e) => { st.n[0] = +e.target.value; }; q("n2").onchange = (e) => { st.n[1] = +e.target.value; };
  q("r").onclick = () => { st.n = [2, 1]; st.p = [-3, 4]; q("n1").value = 2; q("n2").value = 1; };
  const pct = (k, a) => [OX + k * PAS * Math.cos(a), OY + k * PAS * Math.sin(a)];
  tragere(P, {
    start: (px, py) => { prins = [0, 1].find((i) => { const [hx, hy] = pct(st.p[i], ung); return Math.abs(px - hx) < 26 && py > hy - 10 && py < hy + 40 + st.n[i] * PG; }); if (prins === undefined) prins = -1; return prins >= 0; },
    muta: (px) => { if (prins < 0) return; const k = Math.round((px - OX) / PAS); st.p[prins] = prins === 0 ? Math.max(-NP, Math.min(-1, k)) : Math.max(1, Math.min(NP, k)); },
    lasa: () => { prins = -1; }
  });
  manevre(P, ctl, [...[0, 1].map((i) => ({ semn: 1, at: () => { const [a, b] = pct(st.p[i], ung); return [a, b + 34]; } })), { next: "n1", at: () => [24, 330], et: "alte greutăți" }, { next: "n2", at: () => [616, 330], et: "alte greutăți", ep: "s" }, { apasa: "r", at: () => [616, 300], et: "reia", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const M1 = st.n[0] * -st.p[0], M2 = st.n[1] * st.p[1];   // F · b, în N · (10 cm)
    const tinta = M1 === M2 ? 0 : (M1 > M2 ? -0.16 : 0.16);
    ung += (tinta - ung) * Math.min(1, dt * (redus() ? 30 : 4));
    const x = P.x, bg = foto("suport"), gr = foto("greutate"), ser = "italic 700 18px 'Times New Roman', serif"; x.clearRect(0, 0, 640, 420);
    if (bg) { x.drawImage(bg, 0, 0, 1344, 60, 0, 0, 640, 66); x.drawImage(bg, 0, 63.4, 640, 360); }
    // bara de lemn cu găuri din 10 în 10 cm
    x.save(); x.translate(OX, OY); x.rotate(ung); x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 8 * DPR; x.shadowOffsetY = 3 * DPR;
    const g = x.createLinearGradient(0, -9, 0, 9); g.addColorStop(0, "#f0cd98"); g.addColorStop(0.55, "#cc985c"); g.addColorStop(1, "#8a5f2e"); x.fillStyle = g; x.beginPath(); x.roundRect(-NP * PAS - 18, -9, 2 * NP * PAS + 36, 18, 5); x.fill(); x.shadowColor = "transparent"; x.shadowBlur = 0; x.shadowOffsetY = 0;
    for (let k = -NP; k <= NP; k++) if (k) { disc(x, k * PAS, 0, 3.4, "#3b2708"); textF(x, String(Math.abs(k) * 10), k * PAS, -15, "#fff", "center", "700 11.5px Inter, sans-serif"); }
    x.restore(); disc(x, OX, OY, 9, "#6b727a"); disc(x, OX - 1.5, OY - 1.5, 5.5, "#eef2f5"); textF(x, "O", OX + 16, OY + 28, "#ffd166", "center", "800 15px Inter, sans-serif");
    [0, 1].forEach((i) => {
      const [hx, hy] = pct(st.p[i], ung), n = st.n[i], ap = prins === i;
      linie(x, hx, 34, hx, hy, "rgba(255,255,255,.55)", 1.2, true);
      if (gr) for (let k = n - 1; k >= 0; k--) x.drawImage(gr, hx - 10.6, hy - 3 + k * PG, 20.6, 48.2);
      if (ap) { x.strokeStyle = "#ffb020"; x.lineWidth = 2.2; x.beginPath(); x.roundRect(hx - 17, hy - 6, 34, n * PG + 12, 8); x.stroke(); }
      linie(x, hx, hy, hx, hy + 24 * n, "rgba(5,14,40,.6)", 7); sageata(x, hx, hy, hx, hy + 24 * n, i ? "#38bdf8" : "#ff6b5e", 4.4); disc(x, hx, hy, 3.6, "#fff");   // forța în punctul de suspensie: 24 px pentru 1 N
      const lat = i ? (hx > 540 ? -1 : 1) : (hx < 100 ? 1 : -1); textF(x, "F" + (i + 1) + " = " + n + " N", hx + lat * 18, hy + 44, i ? "#7dd3fc" : "#ff9d92", lat > 0 ? "left" : "right", "800 15px Inter, sans-serif");
      linie(x, OX, 40, hx, 40, "rgba(5,14,40,.5)", 5); linie(x, OX, 40, hx, 40, "#fff", 2); linie(x, hx, 33, hx, 47, "#fff", 2);
      textF(x, "b" + (i + 1) + " = " + fmt(Math.abs(st.p[i]) * 10, 0) + " cm", Math.abs(st.p[i]) < 2 ? OX + (i ? 10 : -10) : (OX + hx) / 2, 27, "#fff", Math.abs(st.p[i]) < 2 ? (i ? "left" : "right") : "center", "800 14px Inter, sans-serif");
    });
    linie(x, OX, 33, OX, 47, "#fff", 2);
    textF(x, M1 === M2 ? "în echilibru" : M1 > M2 ? "se rotește spre stânga" : "se rotește spre dreapta", 320, 411, M1 === M2 ? "#4ade80" : "#ffd166", "center", "800 16px Inter, sans-serif");
    r.s.textContent = st.n[0] + " N × " + fmt(-st.p[0] * 0.1, 1) + " " + UM + " = " + fmt(M1 * 0.1, 1);
    r.d.textContent = st.n[1] + " N × " + fmt(st.p[1] * 0.1, 1) + " " + UM + " = " + fmt(M2 * 0.1, 1);
    r.e.textContent = M1 === M2 ? "în echilibru" : (M1 > M2 ? "se rotește spre stânga" : "se rotește spre dreapta");
  });
};

/* ---------- Scripetele fix și scripetele mobil (tema 5.2) ---------- */
S.scripete = (el) => {
  const C = culori(), box = cutie(el, "Simulare: scripetele");
  indemn(box, "Alege sistemul și numărul de scripeți mobili, apoi trage de inel. Compară forța activă cu greutatea și distanța parcursă de mână cu înălțimea la care urcă corpul.");
  const P = panza(box, 640, 420, "Un corp ridicat cu diferite sisteme de scripeți");
  const ctl = controale(box, `<label>Sistemul <select data-k="t"><option value="fix">un scripete fix</option><option value="mobil" selected>scripeți mobili</option><option value="mf">scripeți mobili + un scripete fix</option><option value="palan">palan: scripeți mobili + ficși</option></select></label>
    <label>Scripeți mobili <select data-k="n"><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select></label>
    <label>Masa corpului <select data-k="m"><option value="0.2">200 g</option><option value="0.4" selected>400 g</option><option value="0.8">800 g</option></select></label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["F1", "Forța activă F1"], ["F2", "Forța rezistentă F2"], ["c", "Câștigul în forță F2 : F1"], ["d", "Distanța parcursă de mână"], ["h", "Înălțimea la care urcă corpul"], ["L1", "Lucrul forței active"], ["L2", "Lucrul forței rezistente"]]);
  const nota = document.createElement("p"); nota.className = "small muted"; box.appendChild(nota);
  const NOTE = {
    fix: "Scripetele fix nu dă câștig în forță, dar schimbă sensul ei: tragem în jos, iar corpul urcă.",
    mobil: "Fiecare scripete mobil atârnă de firul scripetelui următor și înjumătățește forța: câștigul este de 2, de 4 sau de 8 ori.",
    mf: "Scripetele fix schimbă doar sensul forței: tragem în jos. Câștigul în forță îl dau numai scripeții mobili.",
    palan: "Un singur fir trece pe rând peste toți scripeții. Corpul este ținut de 2, de 4 sau de 6 ramuri, deci câștigul este de 2, de 4 sau de 6 ori."
  };
  ["suportLat", "scripeteR", "greutate"].forEach(foto);
  const PX = 150, R = 18, YB = 64, YF = 106, DM = 0.8;   // 150 px = 1 m; YB: bara suportului; YF: axa scripeților ficși; DM: cât poate parcurge mâna, în m
  const Y = { 1: [278], 2: [278, 215], 3: [278, 220, 165] };   // axele scripeților mobili la început, de jos în sus
  let tip = "mobil", n = 1, m = 0.4, d = 0, trage = false;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`), jos = () => tip !== "mobil";
  const castig = (k) => tip === "fix" ? 1 : tip === "palan" ? 2 * k : 2 ** k;
  q("t").onchange = (e) => { tip = e.target.value; d = 0; q("n").disabled = tip === "fix"; };
  q("n").onchange = (e) => { n = +e.target.value; d = 0; }; q("m").onchange = (e) => { m = +e.target.value; d = 0; }; q("r").onclick = () => { d = 0; };
  const xm = (i) => 210 + i * R, X0 = 126;   // xm: axa scripetelui mobil i din lanț; X0: capătul fixat al firului la palan
  const y0m = () => jos() ? 150 : Y[n][n - 1] - 12;
  const mana = () => [tip === "fix" ? 250 + R : tip === "mobil" ? xm(n - 1) + R : tip === "mf" ? xm(n - 1) + 3 * R : X0 + 4 * n * R, y0m() + (jos() ? 1 : -1) * d * PX];
  tragere(P, {
    start: (px, py) => { const [hx, hy] = mana(); return Math.hypot(px - hx, py - hy) < 34; },
    muta: (px, py) => { d = Math.max(d, Math.min(DM, (jos() ? 1 : -1) * (py - y0m()) / PX)); trage = true; },
    lasa: () => { trage = false; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "v", at: () => mana() }, { next: "t", at: () => [24, 26], et: "alt sistem" }, { next: "n", at: () => [170, 26], et: "alți scripeți" }, { next: "m", at: () => [320, 26], et: "altă masă" }, { apasa: "r", at: () => [24, 400], et: "reia" }]);
  return bucla(P.c, () => {
    const G = m * 10, k = castig(n), F1 = G / k, h = d / k, KF = 60 / G, dp = d * PX, hp = h * PX;
    const x = P.x, bg = foto("suportLat"), sc = foto("scripeteR"), gr = foto("greutate"); x.clearRect(0, 0, 640, 420);
    if (bg) x.drawImage(bg, -40, 0, 747, 420);
    const [hx, hy] = mana(), hg = 60 * Math.cbrt(m / 0.4), ser = "800 14px Inter, sans-serif";
    const fir = (f) => { for (const [w, c] of [[4.2, "#1b2438"], [2.2, "#f6e7c4"]]) { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); f(); x.stroke(); } };
    const roata = (cx, cy, un) => { if (!sc) return; x.save(); x.translate(cx, cy); x.rotate(un); x.drawImage(sc, 1.5 - R, 1.5 - R, 2 * R - 3, 2 * R - 3); disc(x, 0, -10, 2, "#e02424"); x.restore(); };   // punctul roșu arată că roata se rotește
    const furca = (cx, y1, y2) => { x.lineCap = "round"; linie(x, cx, y1, cx, y2, "#2b2f36", 7); linie(x, cx, y1, cx, y2, "#9aa3ad", 4.2); disc(x, cx, y1, 3.6, "#eef2f5"); x.lineCap = "butt"; };
    const vf = (x1, y1, y2, c) => { linie(x, x1, y1, x1, y2, "rgba(5,14,40,.6)", 7); sageata(x, x1, y1, x1, y2, c, 4); disc(x, x1, y1, 3.4, "#fff"); };
    const cota = (xc, y1, y2, x1, t, al) => { linie(x, xc, y1, x1, y1, "rgba(255,255,255,.85)", 1.3, true); linie(x, xc, y2, x1, y2, "rgba(255,255,255,.85)", 1.3, true); linie(x, xc, y1, xc, y2, "rgba(5,14,40,.6)", 5); linie(x, xc, y1, xc, y2, "#ffb020", 2.6); textF(x, t, xc + (al === "right" ? -8 : 8), (y1 + y2) / 2 + 5, "#ffd166", al, "800 13px Inter, sans-serif"); };
    let xg, yg, xs;   // cârligul de sus al greutății; marginea din stânga a sistemului
    const prins = [];
    if (tip === "fix") {
      xg = 250 - R; yg = 246 - hp; xs = xg; fir(() => { x.moveTo(xg, yg + 6); x.lineTo(xg, YF); x.arc(250, YF, R, Math.PI, 0); x.lineTo(hx, hy - 9); }); roata(250, YF, dp / R); furca(250, YF, YB + 3);
    } else if (tip === "palan") {
      const yp = Y[1][0] - hp - 14, cm = (i) => X0 + (4 * i + 1) * R, cf = (i) => X0 + (4 * i + 3) * R;
      fir(() => { x.moveTo(X0, YB); for (let i = 0; i < n; i++) { x.lineTo(cm(i) - R, yp); x.arc(cm(i), yp, R, Math.PI, 0, true); x.lineTo(cf(i) - R, YF); x.arc(cf(i), YF, R, Math.PI, 0); } x.lineTo(hx, hy - 9); }); prins.push(X0);
      for (let i = 0; i < n; i++) { roata(cm(i), yp, -hp * (2 * i + 1) / R); roata(cf(i), YF, hp * (2 * i + 2) / R); furca(cf(i), YF, YB + 3); furca(cm(i), yp, yp + R + 9); }
      xg = X0 + (2 * n - 1) * R; yg = yp + R + 8; xs = X0;
      if (n > 1) { x.lineCap = "round"; linie(x, cm(0), yp + R + 9, cm(n - 1), yp + R + 9, "#2b2f36", 8); linie(x, cm(0), yp + R + 9, cm(n - 1), yp + R + 9, "#9aa3ad", 5); x.lineCap = "butt"; }
    } else {
      const ys = Y[n].map((y, i) => y - hp * 2 ** i);   // scripetele i urcă de 2^i ori mai mult decât corpul
      ys.forEach((y, i) => { const cx = xm(i), ult = i === n - 1; prins.push(cx - R); fir(() => { x.moveTo(cx - R, YB); x.lineTo(cx - R, y); x.arc(cx, y, R, Math.PI, 0, true); if (!ult) x.lineTo(cx + R, ys[i + 1] + R + 8); else if (tip === "mf") { x.lineTo(cx + R, YF); x.arc(cx + 2 * R, YF, R, Math.PI, 0); x.lineTo(hx, hy - 9); } else x.lineTo(hx, hy + 9); }); });
      ys.forEach((y, i) => { roata(xm(i), y, -hp * 2 ** i / R); furca(xm(i), y, y + R + 9); });
      if (tip === "mf") { roata(xm(n - 1) + 2 * R, YF, dp / R); furca(xm(n - 1) + 2 * R, YF, YB + 3); }
      xg = xm(0); yg = ys[0] + R + 8; xs = xg - R;
    }
    prins.forEach((p) => disc(x, p, YB, 4, "#ffb020"));
    if (gr) x.drawImage(gr, xg - hg * 0.214, yg, hg * 0.428, hg);
    const yc = yg + hg / 2; vf(xg, yc, yc + G * KF, "#ff6b5e"); textF(x, "F2 = " + fmt(G, 1) + " N", xg - 16, yc + G * KF, "#ff9d92", "right", ser);
    x.strokeStyle = "#0d1a33"; x.lineWidth = 6.4; x.beginPath(); x.arc(hx, hy, 9, 0, PI2); x.stroke(); x.strokeStyle = trage ? "#f0701a" : "#1d5fd0"; x.lineWidth = 4; x.beginPath(); x.arc(hx, hy, 9, 0, PI2); x.stroke();
    if (trage || d > 0) { const s1 = jos() ? 1 : -1, l = Math.max(12, F1 * KF); vf(hx, hy, hy + s1 * l, "#38bdf8"); textF(x, "F1 = " + fmt(F1, 2) + " N", hx + 17, hy + s1 * l + 5, "#7dd3fc", "left", ser); }
    if (d > 0.02) { cota(hx + 28, y0m(), hy, hx + 12, "d = " + fmt(d, 2) + " m", "left"); cota(xs - (tip === "fix" ? 82 : 14), yg + hp, yg, xg - 8, "h = " + fmt(h, 2) + " m", "right"); }
    // panoul de comparație: forța activă pentru 1, 2 și 3 scripeți mobili, față de greutate
    x.fillStyle = "rgba(10,20,45,.86)"; x.beginPath(); x.roundRect(452, 14, 180, 392, 14); x.fill();
    const unu = tip === "fix", B = unu ? [["F2", G, 1, "#ff6b5e", true], ["F1", G, 1, "#38bdf8", true]] : [["F2", G, 1, "#ff6b5e", true], ...[1, 2, 3].map((i) => [String(i), G / castig(i), castig(i), "#38bdf8", i === n])];
    text(x, "Forța, în N", 542, 36, "#cfd8e3", "center", "700 13px Inter, sans-serif");
    const YJ = 312, HB = 240, pas = unu ? 60 : 41, xb0 = 542 - pas * B.length / 2 + pas / 2;
    linie(x, 460, YJ, 624, YJ, "#cfd8e3", 2);
    B.forEach(([nu, F, c, col, act], i) => {
      const cx = xb0 + i * pas, hb = HB * F / G; x.globalAlpha = act ? 1 : 0.45; x.fillStyle = col; x.beginPath(); x.roundRect(cx - 15, YJ - hb, 30, hb, [5, 5, 0, 0]); x.fill();
      text(x, fmt(F, 2), cx, YJ - hb - 6, "#fff", "center", "800 13px Inter, sans-serif"); text(x, nu, cx, YJ + 19, "#fff", "center", /F/.test(nu) ? "italic 700 16px 'Times New Roman', serif" : "800 15px Inter, sans-serif");
      if (nu !== "F2") text(x, (c > 1 ? c : "") + "h", cx, YJ + 76, "#ffd166", "center", "800 14px Inter, sans-serif"); x.globalAlpha = 1;
      if (act && !unu && i) { x.strokeStyle = "#ffb020"; x.lineWidth = 2; x.beginPath(); x.roundRect(cx - 18, YJ + 4, 36, 20, 6); x.stroke(); }
    });
    if (!unu) text(x, "scripeți mobili", 562, YJ + 38, "#cfd8e3", "center", "600 12px Inter, sans-serif");
    text(x, "mâna parcurge", 542, YJ + 58, "#ffd166", "center", "600 12px Inter, sans-serif");
    if (d >= DM - 0.001) textF(x, "Apasă „Reia” ca să tragi din nou.", 230, 413, "#fff", "center", "700 14px Inter, sans-serif");
    r.F1.textContent = fmt(F1, 2) + " N"; r.F2.textContent = fmt(G, 1) + " N"; r.c.textContent = String(k);
    r.d.textContent = fmt(d, 2) + " m"; r.h.textContent = fmt(h, 2) + " m";
    r.L1.textContent = fmt(F1 * d, 2) + " J"; r.L2.textContent = fmt(G * h, 2) + " J";
    if (nota.dataset.t !== tip) { nota.dataset.t = tip; nota.textContent = NOTE[tip]; }
  });
};

/* ---------- Planul înclinat (tema 5.3 și lucrarea 5.4) ---------- */
S.plan = (el) => {
  const C = culori(), box = cutie(el, "Simulare: planul înclinat");
  indemn(box, "Alege înălțimea planului și trage dinamometrul în sus de-a lungul planului. Compară forța activă cu greutatea, apoi lucrul forței active cu lucrul forței rezistente.");
  const P = panza(box, 640, 380, "Un corp tras uniform pe un plan înclinat cu un dinamometru");
  const ctl = controale(box, `<label>Înălțimea planului <select data-k="h"><option value="0.2">0,2 m</option><option value="0.4" selected>0,4 m</option><option value="0.6">0,6 m</option><option value="0.8">0,8 m</option></select></label>
    <label>Masa corpului <select data-k="m"><option value="0.5">0,5 kg</option><option value="1" selected>1 kg</option><option value="2">2 kg</option></select></label>
    <label><input type="checkbox" data-k="f"> Cu frecare</label><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["G", "Greutatea G"], ["F", "Forța activă F"], ["d", "Distanța pe plan d"], ["h", "Înălțimea urcată h"], ["LA", "Lucrul forței active"], ["LR", "Lucrul forței rezistente"]]);
  const LP = 1, PX = 310, A = [48, 308], MU = 0.25;   // lungimea planului 1 m; 310 px = 1 m
  ["masaLat", "carut", "bloc", "greutate", "resortSpire"].forEach(foto);
  let H = 0.4, m = 1, fr = false, s = 0, trage = false;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("h").onchange = (e) => { H = +e.target.value; s = 0; }; q("m").onchange = (e) => { m = +e.target.value; s = 0; };
  q("f").onchange = (e) => { fr = e.target.checked; s = 0; }; q("r").onclick = () => { s = 0; };
  const geom = () => { const sn = H / LP, cs = Math.sqrt(1 - sn * sn); return { sn, cs, u: [cs, -sn], n: [-sn, -cs] }; };
  const BL = 100, FIR = 42, S0 = 0.03, smax = () => H > 0.7 ? 0.36 : 0.48;   // BL: corpul cu tot cu cârlig, în px; FIR: firul până la dinamometru; s: distanța pe plan, în m
  const kc = () => fr ? 24 : 12.3;   // înălțimea cârligului deasupra planului (bloc de lemn sau cărucior)
  const dinam = (gm) => { const a = (S0 + s) * PX + BL + FIR + 66; return [A[0] + a * gm.u[0] + kc() * gm.n[0], A[1] + a * gm.u[1] + kc() * gm.n[1]]; };
  tragere(P, {
    start: (px, py) => { const [dx, dy] = dinam(geom()); return Math.hypot(px - dx, py - dy) < 34; },
    muta: (px, py) => { const gm = geom(), pr = ((px - A[0] - kc() * gm.n[0]) * gm.u[0] + (py - A[1] - kc() * gm.n[1]) * gm.u[1] - BL - FIR - 66) / PX - S0; s = Math.max(s, Math.min(smax(), pr)); trage = true; },
    lasa: () => { trage = false; }
  });
  manevre(P, ctl, [{ semn: 1, dir: "o", at: () => dinam(geom()) }, { dir: "v", at: () => { const gm = geom(); return [A[0] + LP * PX * gm.cs, A[1] - H * PX - 4]; }, muta: (X, Y) => { const h = Math.max(1, Math.min(4, Math.round((A[1] - 4 - Y) / PX / .2))) - 1, e = q("h"); if (e.selectedIndex !== h) { e.selectedIndex = h; e.dispatchEvent(new Event("change")); } } }, { next: "m", at: () => [24, 26], et: "altă masă" }, { apasa: "f", at: () => [24, 54], et: "cu / fără frecare" }, { apasa: "r", at: () => [24, 82], et: "reia" }]);
  return bucla(P.c, () => {
    const gm = geom(), G = m * 10, F = G * gm.sn + (fr ? MU * G * gm.cs : 0), h = s * gm.sn;
    const x = P.x, bg = foto("masaLat"), corp = foto(fr ? "bloc" : "carut"), gr = foto("greutate"), sp = foto("resortSpire"), ser = "italic 700 18px 'Times New Roman', serif"; x.clearRect(0, 0, 640, 380);
    if (bg) { x.drawImage(bg, 0, 0, 1344, 40, 0, 0, 640, 24); x.drawImage(bg, 0, 20, 640, 360); }
    const B = [A[0] + PX * gm.cs, A[1]], Cv = [B[0], A[1] - PX * gm.sn], pt = (a, b) => [A[0] + a * gm.u[0] + b * gm.n[0], A[1] + a * gm.u[1] + b * gm.n[1]], a0 = (S0 + s) * PX, kh = kc();
    const met = (p, w) => { const g = x.createLinearGradient(p, 0, p + w, 0); [[0, "#6b727c"], [.35, "#f3f6f8"], [1, "#6b727c"]].forEach(([k, c]) => g.addColorStop(k, c)); return g; };
    // suportul și scândura
    x.fillStyle = "rgba(30,18,8,.35)"; x.beginPath(); x.ellipse((A[0] + B[0]) / 2, A[1] + 3, (B[0] - A[0]) / 2 + 10, 4, 0, 0, PI2); x.fill();
    x.fillStyle = met(B[0] - 13, 6); x.fillRect(B[0] - 13, Cv[1] + 9, 6, A[1] - Cv[1] - 9); x.fillStyle = "#23272e"; x.beginPath(); x.roundRect(B[0] - 34, A[1] - 5, 48, 7, 2); x.fill();
    const desen = (a, al) => { if (corp) { x.globalAlpha = al; fr ? x.drawImage(corp, a, -48, BL, 48) : x.drawImage(corp, a, -BL * corp.naturalHeight / corp.naturalWidth, BL, BL * corp.naturalHeight / corp.naturalWidth);
      if (gr) { const w = 24 * Math.cbrt(m), hb = w * 1.29; x.drawImage(gr, 0, gr.naturalHeight * 0.229, gr.naturalWidth, gr.naturalHeight * 0.551, a + 46 - w / 2, -(fr ? 47 : 17) - hb, w, hb); } x.globalAlpha = 1; } };
    x.save(); x.translate(...A); x.rotate(-Math.asin(gm.sn));
    const gw = x.createLinearGradient(0, 0, 0, 8); gw.addColorStop(0, "#f0cd98"); gw.addColorStop(0.5, "#cc985c"); gw.addColorStop(1, "#8a5f2e"); x.fillStyle = gw; x.beginPath(); x.roundRect(-3, 0, PX + 3, 8, 2); x.fill();
    for (let k = 0; k <= 10; k++) linie(x, k * PX / 10, 0, k * PX / 10, k % 5 ? 3.5 : 7, "#4a3115", 1.2);
    if (s > 0.02) desen(S0 * PX, 0.28);
    desen(a0, 1);
    // firul și dinamometrul (scala 0–20 N, 2 px pe newton)
    const xs = a0 + BL - 3, xt = a0 + BL + FIR, xi = xt + 8 + F * 2;
    linie(x, xs, -kh, xt, -kh, "#1b2438", 3); linie(x, xs, -kh, xt, -kh, "#f6e7c4", 1.6);
    x.fillStyle = "rgba(255,255,255,.88)"; x.beginPath(); x.roundRect(xt, -kh - 9, 54, 18, 4); x.fill(); if (sp) { x.save(); x.translate(xt + 52 - 0, -kh); x.rotate(Math.PI / 2); x.drawImage(sp, -8, 0, 16, 44 - F * 1.6); x.restore(); }
    for (let k = 0; k <= 20; k += 5) linie(x, xt + 8 + k * 2, -kh - 9, xt + 8 + k * 2, -kh - 4, "#1b2438", 1.2); x.fillStyle = "#e02424"; x.fillRect(xi - 1.2, -kh - 8, 2.4, 16);
    x.strokeStyle = "#5a6473"; x.lineWidth = 1.4; x.beginPath(); x.roundRect(xt, -kh - 9, 54, 18, 4); x.stroke(); x.strokeStyle = "#0d1a33"; x.lineWidth = 6; x.beginPath(); x.arc(xt + 66, -kh, 9, 0, PI2); x.stroke(); x.strokeStyle = trage ? "#f0701a" : "#1d5fd0"; x.lineWidth = 3.8; x.beginPath(); x.arc(xt + 66, -kh, 9, 0, PI2); x.stroke();
    x.restore();
    // înălțimea și lungimea planului
    const cot = (x1, y1, x2, y2, c) => { linie(x, x1, y1, x2, y2, "rgba(5,14,40,.6)", 5); linie(x, x1, y1, x2, y2, c, 2.4); };
    linie(x, Cv[0] + 4, Cv[1], Cv[0] + 32, Cv[1], "#fff", 1.4, true); cot(Cv[0] + 26, Cv[1], Cv[0] + 26, A[1], "#ffb020"); textF(x, "h = " + fmt(H, 1) + " m", Cv[0] + 34, (Cv[1] + A[1]) / 2 + 16, "#ffd166", "left", "800 14px Inter, sans-serif");
    textF(x, "l = 1 m", A[0] + 4, 352, "#fff", "left", "800 14px Inter, sans-serif");
    // forțele, la aceeași scară: greutatea are mereu 52 px
    const K = 52 / G, vf = (o, dx, dy, c) => { linie(x, o[0], o[1], o[0] + dx, o[1] + dy, "rgba(5,14,40,.6)", 7); sageata(x, o[0], o[1], o[0] + dx, o[1] + dy, c, 4); disc(x, o[0], o[1], 3.4, "#fff"); };
    const cc = pt(a0 + 46, fr ? 30 : 16), cn = pt(a0 + 46, 0), fa = pt(a0 + BL - 4, kh), Nl = G * gm.cs * K, Fl = Math.max(9, F * K);
    vf(cn, gm.n[0] * Nl, gm.n[1] * Nl, "#38bdf8"); textF(x, "N", cn[0] + gm.n[0] * Nl - 13, cn[1] + gm.n[1] * Nl + 2, "#7dd3fc", "center", ser);
    vf(cc, 0, G * K, "#ff6b5e"); textF(x, "G", cc[0] + 13, cc[1] + G * K, "#ff9d92", "center", ser);
    if (fr && (trage || s > 0)) { const f1 = Math.max(16, MU * G * gm.cs * K); vf(pt(a0 + 4, 3), -gm.u[0] * f1, -gm.u[1] * f1, "#c084fc"); const pf = pt(a0 - f1 + 4, 20); textF(x, "Ff", pf[0], pf[1], "#e0c3ff", "center", ser); }
    if (trage || s > 0) { vf(fa, gm.u[0] * Fl, gm.u[1] * Fl, "#4ade80"); const pf = pt(a0 + BL + 20, kh + 17); textF(x, "F = " + fmt(F, 1) + " N", pf[0] - 4, pf[1] - 4, "#4ade80", "center", "800 14px Inter, sans-serif"); }
    // panoul de comparație: greutatea și forța activă pentru cele patru înălțimi
    x.fillStyle = "rgba(10,20,45,.86)"; x.beginPath(); x.roundRect(468, 12, 164, 356, 14); x.fill(); text(x, "Forța, în N", 550, 33, "#cfd8e3", "center", "700 13px Inter, sans-serif");
    const YJ = 300, HB = 222, hs = [0.2, 0.4, 0.6, 0.8]; linie(x, 474, YJ, 626, YJ, "#cfd8e3", 2);
    [["G", G, "#ff6b5e", true], ...hs.map((v) => [fmt(v, 1), G * v + (fr ? MU * G * Math.sqrt(1 - v * v) : 0), "#4ade80", v === H])].forEach(([nu, val, c, act], i) => {
      const cx = 490 + i * 30, hb = HB * val / G; x.globalAlpha = act ? 1 : 0.45; x.fillStyle = c; x.beginPath(); x.roundRect(cx - 12, YJ - hb, 24, hb, [4, 4, 0, 0]); x.fill();
      text(x, fmt(val, 1), cx, YJ - hb - 6, "#fff", "center", "800 12px Inter, sans-serif"); text(x, nu, cx, YJ + 18, "#fff", "center", i ? "800 13px Inter, sans-serif" : "italic 700 16px 'Times New Roman', serif"); x.globalAlpha = 1;
      if (act && i) { x.strokeStyle = "#ffb020"; x.lineWidth = 2; x.beginPath(); x.roundRect(cx - 14, YJ + 4, 28, 19, 6); x.stroke(); }
    });
    text(x, "F pentru înălțimea h, în m", 550, YJ + 40, "#cfd8e3", "center", "600 11px Inter, sans-serif");
    if (s >= smax() - 0.001) textF(x, "Apasă „Reia” ca să tragi din nou.", 250, 372, "#fff", "center", "700 14px Inter, sans-serif");
    const LA = F * s, LR = G * h;
    r.G.textContent = fmt(G, 1) + " N"; r.F.textContent = trage || s > 0 ? fmt(F, 2) + " N" : "0 N";
    r.d.textContent = fmt(s, 2) + " m"; r.h.textContent = fmt(h, 2) + " m";
    r.LA.textContent = fmt(LA, 2) + " J"; r.LR.textContent = fmt(LR, 2) + " J";
  });
};

/* ---------- Poziția corpului: azimutul și distanța (tema 1.1) ---------- */
S.azimut = (el) => {
  const C = culori(), box = cutie(el, "Simulare: azimutul și distanța");
  indemn(box, "Corpul de referință este școala. Alege orientarea (azimutul, măsurat de la nord în sensul acelor de ceasornic) și distanța, ca să ajungi la fântână, la copac, la casă și la pod.");
  const P = panza(box, 640, 360, "Harta din jurul școlii cu busola și obiectele de găsit");
  const ctl = controale(box, `<label>Azimutul <input type="range" data-k="a" min="0" max="355" step="5" value="0"> <span data-k="av">0°</span></label>
    <label>Distanța <input type="range" data-k="d" min="0" max="160" step="10" value="0"> <span data-k="dv">0 m</span></label>`);
  const r = afisaj(box, [["A", "Orientarea (azimutul)"], ["d", "Distanța de la școală"], ["g", "Ai ajuns la"], ["n", "Obiecte găsite"]]);
  const O = [320, 186], K = 1.1;   // 1 m pe hartă = 1,1 px; clădirile sunt desenate mărite
  const OB = [["fântâna", 60, 120, "fantana", 28, 0], ["copacul", 200, 80, "copacSus", 50, 0], ["casa", 300, 140, "casa", 42, 0], ["podul", 130, 160, "pod", 44, 0.86]];   // nume, azimut, distanță, imagine, lățime, rotire;
  const gasit = new Set();
  let A = 0, D = 0;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("a").oninput = (e) => { A = +e.target.value; q("av").textContent = A + "°"; };
  q("d").oninput = (e) => { D = +e.target.value; q("dv").textContent = D + " m"; };
  const poz = (az, d) => [O[0] + d * K * Math.sin(az * Math.PI / 180), O[1] - d * K * Math.cos(az * Math.PI / 180)];
  manevre(P, ctl, [{ dir: "o", R: 30, at: () => poz(A, D), muta: (X, Y) => { const dx = X - O[0], dy = O[1] - Y, d = Math.min(160, Math.round(Math.hypot(dx, dy) / K / 10) * 10), a = d ? (Math.round(Math.atan2(dx, dy) * 36 / Math.PI) * 5 + 360) % 360 : A; q("a").value = a; q("d").value = d; ["a", "d"].forEach((k) => q(k).dispatchEvent(new Event("input"))); } }]);
  return bucla(P.c, () => {
    const x = P.x, bg = foto("pajiste"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 0, 0, 640, 360);
    [40, 80, 120, 160].forEach((d) => { x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 1.2; x.setLineDash([4, 6]); x.beginPath(); x.arc(O[0], O[1], d * K, 0, PI2); x.stroke(); x.setLineDash([]); const [ex, ey] = poz(330, d); textF(x, d + " m", ex, ey + 4, "#fff", "center", "700 11px Inter, sans-serif"); });
    /* punctele cardinale, cu azimutul fiecăruia: N 0°, E 90°, S 180°, W 270° */
    const PC = document.documentElement.lang === "ru" ? ["С", "В", "Ю", "З"] : ["N", "E", "S", "W"], R0 = 160 * K;
    linieF(x, O[0], O[1] + R0 - 4, O[0], O[1] - R0, "#fff", 1.5, true); linieF(x, O[0] - R0, O[1], O[0] + R0, O[1], "#fff", 1.5, true);
    [[O[0] + 9, 21, "left"], [O[0] + R0 + 9, O[1] + 6, "left"], [O[0] + 9, 352, "left"], [O[0] - R0 - 9, O[1] + 6, "right"]].forEach(([px, py, al], i) => {
      const g = 90 * i + "°", lit = "800 18px Inter, sans-serif", mic = "700 12px Inter, sans-serif";
      x.save(); x.font = al === "left" ? lit : mic; const w = x.measureText(al === "left" ? PC[i] : g).width + 5; x.restore();
      textF(x, PC[i], al === "left" ? px : px - w, py, "#ffd45a", al, lit); textF(x, g, al === "left" ? px + w : px, py, "#fff", al, mic);
    });
    OB.forEach(([n, az, d, im, w, u]) => { const [px, py] = poz(az, d); obiect(x, im, px, py, w, u, 7); });
    obiect(x, "scoala", O[0], O[1], 62, 0, 7); textF(x, "școala", O[0], O[1] + 36, "#fff", "center");
    OB.forEach(([n, az, d, im, w]) => { const [px, py] = poz(az, d), g = gasit.has(n); if (g) { x.strokeStyle = C.ok; x.lineWidth = 3; x.beginPath(); x.arc(px, py, w * 0.62, 0, PI2); x.stroke(); } textF(x, n, px, n === "copacul" ? py + w * 0.62 + 16 : py - w * 0.62 - 6, g ? C.ok : "#fff", "center"); });
    const [tx, ty] = poz(A, D);
    if (A > 0) { [["rgba(5,14,40,.6)", 5.5], [C.sky, 3]].forEach(([c, g]) => { x.strokeStyle = c; x.lineWidth = g; x.beginPath(); x.arc(O[0], O[1], 46, -Math.PI / 2, -Math.PI / 2 + A * Math.PI / 180); x.stroke(); }); }
    if (D > 0) { linie(x, O[0], O[1], tx, ty, "rgba(5,14,40,.55)", 7); sageata(x, O[0], O[1], tx, ty, C.acc, 4); }
    disc(x, tx, ty, 6, "#fff"); disc(x, tx, ty, 4.5, C.acc);
    const atins = OB.find(([n, az, d]) => { const [px, py] = poz(az, d); return Math.hypot(px - tx, py - ty) < 8; });
    if (atins) gasit.add(atins[0]);
    r.A.textContent = A + "°"; r.d.textContent = D + " m"; r.g.textContent = atins ? atins[0] : "—"; r.n.textContent = gasit.size + " din 4";
  });
};

/* ---------- Mișcarea și repausul sunt relative (tema 1.2) ---------- */
S.relativ = (el) => {
  const C = culori(), box = cutie(el, "Simulare: corpul de referință");
  indemn(box, "Alege corpul de referință și urmărește pasagerul. Față de copac el se mișcă, iar față de autobuz stă în repaus, dacă nu merge prin autobuz.");
  const P = panza(box, 640, 274, "Un autobuz cu un pasager trece pe lângă copaci");
  const ctl = controale(box, `<label>Corpul de referință <select data-k="ref"><option value="c">copacul</option><option value="a">autobuzul</option></select></label>
    <label><input type="checkbox" data-k="m"> Pasagerul merge prin autobuz</label><button class="btn" data-k="p">Pornește</button><button class="btn alt" data-k="r">Reia</button>`);
  const r = afisaj(box, [["t", "Timpul"], ["c", "Distanța pasagerului până la copac"], ["a", "Distanța pasagerului până la șofer"], ["s", "Starea pasagerului față de corpul de referință"]]);
  const V = 5, VP = 1, PX = 17, LB = 12, SF = 10.4, SOL = 228;   // autobuzul: 5 m/s și 12 m lungime; pasagerul: 1 m/s; șoferul e la 10,4 m de spatele autobuzului; 17 px = 1 m
  let ref = "c", merge = false, mers = false, t = 0;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const reia = () => { t = 0; merge = false; };
  q("ref").onchange = (e) => { ref = e.target.value; };
  q("m").onchange = (e) => { mers = e.target.checked; reia(); };
  q("p").onclick = () => { merge = !merge; };
  q("r").onclick = reia;
  manevre(P, ctl, [{ R: 34, at: () => { const xb = 1 + V * t, cam = ref === "c" ? 0 : xb - 12; return [Math.max(30, Math.min(606, 40 + (xb + LB - cam) * PX - 26)), 184]; }, start: () => t, muta: (X, Y, a) => { merge = false; t = Math.max(0, Math.min(4, a.o + (X - a.ox - a.x0) / (V * PX))); }, apasa: "p" }, { apasa: "p", at: () => [616, 24], et: "pornește", ep: "s" }, { apasa: "m", at: () => [616, 50], et: "pasagerul merge / stă", ep: "s" }, { next: "ref", at: () => [616, 76], et: "schimbă reperul", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (merge) { t += dt; if (t >= 4) { t = 4; merge = false; } }
    const xb = 1 + V * t, xp = 2 + (mers ? VP * t : 0);   // în m: spatele autobuzului e la xb de copac, pasagerul la xp de spatele autobuzului
    const cam = ref === "c" ? 0 : xb - 12;                  // fereastra în care desenăm se leagă de corpul de referință
    const X = (m) => 40 + (m - cam) * PX, x = P.x, bg = foto("sosea"); x.clearRect(0, 0, 640, 274);
    /* fundalul: dealurile (departe) trec mai încet decât drumul; imaginea se repetă în oglindă, ca să nu se vadă îmbinarea */
    if (bg) [[0, 467, 0.12], [467, 173, 1]].forEach(([sy, sh, k]) => {
      const dep = cam * PX * k, i0 = Math.floor(dep / 640);
      for (let i = i0; i <= i0 + 1; i++) { x.save(); x.translate(i * 640 - dep, 0); if (i & 1) { x.translate(640, 0); x.scale(-1, 1); } x.drawImage(bg, 0, sy, 1493, sh, 0, sy * 274 / 640, 640.6, sh * 274 / 640 + 0.6); x.restore(); }
    });
    for (let k = -3; k < 8; k++) { const cx = X(k * 20); if (cx < -60 || cx > 700) continue; x.save(); x.globalAlpha = k === 0 ? 1 : 0.8; lateral(x, "tei", cx + 58, 206, 118); x.restore(); }
    const cop = X(0); if (cop > -60 && cop < 700) textF(x, "copacul", Math.max(34, cop), 60, C.ok, "center");
    const bw = LB * PX * 1234 / 1192, fata = X(xb + LB) + LB * PX * 42 / 1192, px = X(xb + xp);
    x.save(); x.fillStyle = "rgba(5,10,20,.35)"; x.beginPath(); x.ellipse(X(xb + LB / 2), SOL - 1, LB * PX / 2, 4, 0, 0, PI2); x.fill(); x.restore();
    lateral(x, "elev", px + 9, SOL - 6, 18);                       // pasagerul se vede prin geamuri
    lateral(x, "autobuz", fata, SOL, bw);
    x.save(); x.beginPath(); x.rect(fata - bw, SOL - bw * 262 / 1234, bw, bw * 132 / 1234); x.clip(); x.globalAlpha = 0.75; lateral(x, "elev", px + 9, SOL - 6, 18); x.restore();   // rămâne vizibil și în dreptul stâlpilor
    [361, 921].forEach((cx) => roata(x, "autobuz", fata, SOL, bw, cx, 272, 50, V * t / 0.5));
    const ys = SOL - bw * 327 / 1234 - 6;                              // semnul de deasupra pasagerului
    x.fillStyle = C.acc; x.strokeStyle = "rgba(5,14,40,.8)"; x.lineWidth = 2; x.beginPath(); x.moveTo(px - 7, ys - 10); x.lineTo(px + 7, ys - 10); x.lineTo(px, ys); x.closePath(); x.stroke(); x.fill();
    textF(x, "pasagerul", px, ys - 16, C.acc, "center");
    const dc = xb + xp, da = SF - xp;
    linieF(x, X(0), 246, px, 246, C.sky, 2.5); linieF(x, X(0), 208, X(0), 252, C.sky, 1.5, true); linieF(x, px, SOL + 2, px, 252, C.sky, 1.5, true);
    textF(x, fmt(dc, 1) + " m", Math.max(34, Math.min(606, (Math.max(0, X(0)) + px) / 2)), 266, C.sky, "center");
    textF(x, ref === "c" ? "corpul de referință: copacul" : "corpul de referință: autobuzul", 12, 24, "#fff");
    r.t.textContent = fmt(t, 1) + " s"; r.c.textContent = fmt(dc, 1) + " m"; r.a.textContent = fmt(da, 1) + " m";
    r.s.textContent = t === 0 ? "—" : (ref === "c" ? "mișcare" : (mers ? "mișcare" : "repaus"));
  });
};

/* ---------- Mișcarea uniformă și neuniformă (tema 1.4) ---------- */
S.uniform = (el) => {
  const C = culori(), box = cutie(el, "Simulare: viteza");
  indemn(box, "Alege două mobile și apasă „Pornește”. La fiecare secundă rămâne pe drum câte un semn. Compară distanțele dintre semne și vitezele.");
  const P = panza(box, 640, 268, "Două mobile pe două benzi lasă câte un semn în fiecare secundă");
  const OP = [["p", "pietonul (1,5 m/s)"], ["b", "biciclistul (5 m/s)"], ["a", "automobilul (12 m/s)"], ["t", "trenul care pleacă din gară"]];
  const sel = (k, v) => `<select data-k="${k}">${OP.map(([a, b]) => `<option value="${a}"${a === v ? " selected" : ""}>${b}</option>`).join("")}</select>`;
  const ctl = controale(box, `<label>Banda 1 ${sel("m1", "b")}</label><label>Banda 2 ${sel("m2", "t")}</label><button class="btn" data-k="p">Pornește</button>`);
  const r = afisaj(box, [["t", "Timpul t"], ["d1", "Distanța d, banda 1"], ["v1", "d : t, banda 1"], ["d2", "Distanța d, banda 2"], ["v2", "d : t, banda 2"]]);
  const DIST = { p: (t) => 1.5 * t, b: (t) => 5 * t, a: (t) => 12 * t, t: (t) => 0.6 * t * t }, COL = { p: "#d6b25e", b: "#5fe39a", a: "#5aa8ff", t: "#ff9a4d" };
  const M = ["b", "t"], PX = 4.3, X0 = 100;   // 4,3 px = 1 m; banda are 120 m; poziția se citește la partea din față a mobilului
  const IM = { p: ["pieton", 20], b: ["bicicleta", 40], a: ["auto", 64], t: ["locomotiva", 94] };   // mobilele sunt desenate mărite
  let t = 0, merge = false;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("m1").onchange = (e) => { M[0] = e.target.value; t = 0; merge = false; };
  q("m2").onchange = (e) => { M[1] = e.target.value; t = 0; merge = false; };
  q("p").onclick = () => { t = 0; merge = true; };
  const tmax = () => Math.min(10, ...M.map((m) => { let k = 0; while (k < 10 && DIST[m](k + 0.05) <= 120) k += 0.05; return k; }));
  manevre(P, ctl, [...[0, 1].map((i) => ({ R: 34, at: () => [Math.min(620, X0 + DIST[M[i]](t) * PX + 12), i * 122 + 60], muta: (X) => { merge = false; const T = tmax(); let b = 0, m = 1e9; for (let u = 0; u <= T + 1e-6; u += 0.05) { const d = Math.abs(X0 + DIST[M[i]](u) * PX + 12 - X); if (d < m) { m = d; b = u; } } t = b; } })), { apasa: "p", at: () => [616, 20], et: "pornește", ep: "s" }, { next: "m1", at: () => [52, 20], et: "alt mobil" }, { next: "m2", at: () => [52, 142], et: "alt mobil" }]);
  return bucla(P.c, (dt) => {
    if (merge) { t += dt; const tm = tmax(); if (t >= tm) { t = tm; merge = false; } }
    const x = P.x, bg = foto("sosea"), si = foto("sina"); x.clearRect(0, 0, 640, 268);
    [0, 1].forEach((i) => {
      const y0 = i * 122, m = M[i], f = DIST[m], S0 = y0 + 84;            // S0: nivelul solului pe banda i
      if (bg) {
        x.drawImage(bg, 0, 320, 1493, 280, 0, y0, 640, 120);
        if (m === "t") { x.drawImage(bg, 0, 553, 1493, 30, 0, y0 + 74, 640, 24); if (si) x.drawImage(si, 0, y0 + 83, 640, 5); }   // pentru tren: pietriș și șină
      }
      const mx = X0 + f(t) * PX, d = f(t);
      let ult = -99;
      for (let s = 0; s <= Math.floor(t + 1e-6); s++) { const sx = X0 + f(s) * PX; linieF(x, sx, S0 + 5, sx, S0 + 16, COL[m], 3); if (s && sx - ult >= 24) { textF(x, s + " s", sx, S0 + 31, "#fff", "center", "700 11px Inter, sans-serif"); ult = sx; } }
      const [im, w] = IM[m]; lateral(x, im, mx, S0 + (m === "t" ? 1 : 3), w);
      if (m === "a") [59, 345].forEach((cx) => roata(x, "auto", mx, S0 + 3, w, cx, 160, 31, d / 1.6));
      disc(x, 20, y0 + 20, 12, COL[m]); text(x, String(i + 1), 20, y0 + 25, "#0a1328", "center", "800 14px Inter, sans-serif");
      r["d" + (i + 1)].textContent = fmt(d, 1) + " m"; r["v" + (i + 1)].textContent = t > 0.05 ? fmt(d / t, 1) + " m/s" : "—";
    });
    for (let k = 0; k <= 120; k += 20) { linie(x, X0 + k * PX, 244, X0 + k * PX, 250, C.muted, 2); text(x, k + " m", X0 + k * PX, 263, C.ink, "center", "600 11.5px Inter, sans-serif"); }
    r.t.textContent = fmt(t, 1) + " s";
  });
};

/* ---------- Graficul distanței (tema 1.6) ---------- */
S.grafic = (el) => {
  const C = culori(), box = cutie(el, "Simulare: graficul distanței");
  indemn(box, "Alege viteza mobilului și apasă „Pornește”. Graficul se desenează pe măsură ce mobilul se mișcă. Apoi trage linia punctată pe grafic ca să citești distanța la orice moment.");
  const P = panza(box, 640, 392, "Un mobil pe drum și graficul distanței parcurse în funcție de timp");
  const ctl = controale(box, `<label>Viteza mobilului 1 <select data-k="v"><option value="2">2 m/s</option><option value="4">4 m/s</option><option value="5" selected>5 m/s</option><option value="6">6 m/s</option></select></label>
    <label>Mobilul 2 <select data-k="m2"><option value="0">nu este</option><option value="1">aceeași viteză, pornește după 4 s</option><option value="2">viteza 3 m/s, pornește odată cu primul</option></select></label>
    <button class="btn" data-k="p">Pornește</button>`);
  const r = afisaj(box, [["t", "Timpul t"], ["d1", "Distanța mobilului 1"], ["d2", "Distanța mobilului 2"], ["c", "Citire pe grafic"]]);
  const O = [70, 352], KX = 52, KY = 3.5, TM = 10;   // 1 s = 52 px; 1 m = 3,5 px
  let v = 5, m2 = 0, t = 0, merge = false, tc = -1;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("v").onchange = (e) => { v = +e.target.value; t = 0; merge = false; tc = -1; };
  q("m2").onchange = (e) => { m2 = +e.target.value; t = 0; merge = false; tc = -1; };
  q("p").onclick = () => { t = 0; merge = true; tc = -1; };
  const d1 = (s) => v * s, d2 = (s) => m2 === 1 ? Math.max(0, v * (s - 4)) : m2 === 2 ? 3 * s : null;
  const X = (s) => O[0] + s * KX, Y = (d) => O[1] - d * KY;
  tragere(P, { start: (px, py) => py > 125 && px > O[0] && px < X(TM) + 10, muta: (px) => { tc = Math.max(0, Math.min(t, Math.round((px - O[0]) / KX * 2) / 2)); }, lasa: () => {} });
  manevre(P, ctl, [{ R: 34, at: () => [Math.min(622, 72 + Math.min(60, d1(t)) * 9), 66], muta: (X) => { merge = false; tc = -1; t = Math.max(0, Math.min(TM, (X - 72) / 9 / v)); } }, { semn: 1, at: () => (t > 0 && !merge ? [X(tc >= 0 ? tc : t), O[1]] : null) }, { apasa: "p", at: () => [622, 20], et: "pornește", ep: "s" }, { next: "v", at: () => [622, 136], et: "altă viteză", ep: "s" }, { next: "m2", at: () => [622, 164], et: "al doilea mobil", ep: "s" }]);
  return bucla(P.c, (dt) => {
    if (merge) { t += dt; if (t >= TM) { t = TM; merge = false; } }
    const x = P.x; x.clearRect(0, 0, 640, 392);
    const bg = foto("sosea"), XD = (d) => 60 + Math.min(60, d) * 9;          // drumul de sus: 9 px = 1 m
    if (bg) x.drawImage(bg, 0, 330, 1493, 252, 0, 0, 640, 108);
    if (m2) { lateral(x, "bicicleta", XD(d2(t)), 74, 42); textF(x, "2", Math.max(9, XD(d2(t)) - 52), 70, C.sky, "center", "800 15px Inter, sans-serif"); }
    lateral(x, "bicicleta", XD(d1(t)), 90, 44); textF(x, "1", Math.max(9, XD(d1(t)) - 54), 86, C.acc, "center", "800 15px Inter, sans-serif");
    for (let d = 0; d <= 60; d += 10) { linieF(x, XD(d), 92, XD(d), 97, "#fff", 2); textF(x, d + " m", XD(d), 108, "#fff", "center", "700 10.5px Inter, sans-serif"); }
    linie(x, O[0], O[1], X(TM) + 20, O[1], C.ink, 2); linie(x, O[0], O[1], O[0], Y(60) - 12, C.ink, 2);
    text(x, "t, s", X(TM) + 34, O[1] - 8, C.ink, "right"); text(x, "d, m", O[0] + 8, Y(60) - 2, C.ink);
    for (let s = 0; s <= TM; s += 2) { linie(x, X(s), O[1], X(s), O[1] + 5, C.ink, 1); text(x, String(s), X(s), O[1] + 18, C.muted, "center"); }
    for (let d = 10; d <= 60; d += 10) { linie(x, O[0] - 5, Y(d), O[0], Y(d), C.ink, 1); text(x, String(d), O[0] - 8, Y(d) + 4, C.muted, "right"); linie(x, O[0], Y(d), X(TM), Y(d), C.line, 1); }
    const urma = (f, col) => { x.save(); x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); for (let s = 0; s <= t + 1e-9; s += 0.05) { const d = Math.min(60, f(s)); s ? x.lineTo(X(s), Y(d)) : x.moveTo(X(s), Y(d)); } x.stroke(); x.restore(); };
    urma(d1, C.acc); if (m2) urma(d2, C.sky);
    if (tc >= 0) {
      const a = Math.min(60, d1(tc));
      linie(x, X(tc), O[1], X(tc), Y(a), C.ink, 1, true); linie(x, X(tc), Y(a), O[0], Y(a), C.ink, 1, true); disc(x, X(tc), Y(a), 5, C.acc);
      r.c.textContent = "t = " + fmt(tc, 1) + " s, d = " + fmt(d1(tc), 1) + " m";
    } else r.c.textContent = "—";
    r.t.textContent = fmt(t, 1) + " s"; r.d1.textContent = fmt(d1(t), 1) + " m"; r.d2.textContent = m2 ? fmt(d2(t), 1) + " m" : "—";
  });
};

/* ---------- Traiectoria și drumul parcurs (tema 1.3) ---------- */
S.traiectorie = (el) => {
  const C = culori(), box = cutie(el, "Simulare: traiectoria și drumul parcurs");
  indemn(box, "Alege traiectoria pe care mobilul pleacă din punctul A și apasă „Pornește”. Compară drumul parcurs cu distanța în linie dreaptă de la mobil până la punctul A.");
  const P = panza(box, 640, 360, "Un mobil pleacă din punctul A pe traiectoria aleasă și lasă o urmă");
  const ctl = controale(box, `<label>Traiectoria <select data-k="r"><option value="d">pe drumul drept, de la A la B</option><option value="c">pe drumul cotit, de la A la B</option><option value="s">pe semicerc, de la A la B</option><option value="o">un tur pe pista circulară</option></select></label><button class="btn" data-k="p">Pornește</button>`);
  const r = afisaj(box, [["f", "Forma traiectoriei"], ["d", "Drumul parcurs"], ["s", "Distanța în linie dreaptă până la A"]]);
  const K = 0.9, A = [185, 178], R = 150;                  // 0,9 px = 1 m; AB = 300 m
  const px = ([mx, my]) => [A[0] + mx * K, A[1] - my * K];
  const DR = {
    d: { L: 300, f: "rectilinie", p: (s) => [s, 0] },
    c: { L: 500, f: "curbilinie (frântă)", p: (s) => s <= 100 ? [0, s] : s <= 400 ? [s - 100, 100] : [300, 500 - s] },
    s: { L: Math.PI * R, f: "curbilinie", p: (s) => { const a = Math.PI - s / R; return [R + R * Math.cos(a), R * Math.sin(a)]; } },
    o: { L: 2 * Math.PI * R, f: "circulară", p: (s) => { const a = Math.PI - s / R; return [R + R * Math.cos(a), R * Math.sin(a)]; } }
  };
  let ru = "d", s = 0, merge = false;
  const q = (k) => ctl.querySelector(`[data-k="${k}"]`);
  q("r").onchange = (e) => { ru = e.target.value; s = 0; merge = false; };
  q("p").onclick = () => { s = 0; merge = true; };
  manevre(P, ctl, [{ dir: "o", R: 34, at: () => { const [a, b] = px(DR[ru].p(s)); return [a, b - 26]; }, start: () => { merge = false; }, muta: (X, Y) => { const D = DR[ru]; let b = s, m = 1e9; for (let u = Math.max(0, s - D.L * .2); u <= Math.min(D.L, s + D.L * .2); u += 1) { const [a, c] = px(D.p(u)), d = Math.hypot(a - X, c - 26 - Y); if (d < m) { m = d; b = u; } } s = b; } }, { apasa: "p", at: () => [24, 26], et: "pornește" }, { next: "r", at: () => [24, 54], et: "altă traiectorie" }]);
  return bucla(P.c, (dt) => {
    const D = DR[ru];
    if (merge) { s += dt * D.L / 5; if (s >= D.L) { s = D.L; merge = false; } }   // fiecare traseu durează 5 s
    const x = P.x, bg = foto("camp"); x.clearRect(0, 0, 640, 360);
    if (bg) x.drawImage(bg, 165, 120, 1010, 568, 0, 0, 640, 360);
    // drumul ales: asfalt, margini albe și linie întreruptă la mijloc
    x.save(); x.lineJoin = "round"; x.lineCap = "round"; x.beginPath();
    for (let u = 0; u <= D.L + 1e-6; u += 2) { const [a, b] = px(D.p(Math.min(u, D.L))); u ? x.lineTo(a, b) : x.moveTo(a, b); }
    [["rgba(70,60,35,.55)", 32], ["#e9ecef", 26], ["#55595f", 23]].forEach(([c, g]) => { x.strokeStyle = c; x.lineWidth = g; x.stroke(); });
    x.lineCap = "butt"; x.setLineDash([9, 8]); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 1.6; x.stroke(); x.restore();
    // segmentul AB, pentru comparație
    if (ru !== "d") linie(x, A[0], A[1], A[0] + 300 * K, A[1], "rgba(255,255,255,.55)", 1.5, true);
    // urma lăsată
    x.save(); x.strokeStyle = C.acc; x.lineWidth = 4; x.lineCap = "round"; x.beginPath();
    for (let u = 0; u <= s + 1e-6; u += 2) { const [a, b] = px(D.p(Math.min(u, s))); u ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke(); x.restore();
    const [mx, my] = D.p(s), [ax, ay] = px([mx, my]);
    if (s > 0) linieF(x, A[0], A[1], ax, ay, C.sky, 2.5, true);
    [["A", 0, -1], ["B", 300, 1]].forEach(([n, m, k]) => { const X = A[0] + m * K; disc(x, X, A[1], 7, "#0a1a44"); disc(x, X, A[1], 5, "#fff"); textF(x, n, X + k * 26, A[1] + 6, "#fff", "center", "800 18px Inter, sans-serif"); });
    const q1 = px(D.p(Math.max(0, s - 7))), q2 = px(D.p(Math.min(D.L, s + 7)));    // direcția de mers
    obiect(x, "autoSus", ax, ay, 36, Math.atan2(q2[1] - q1[1], q2[0] - q1[0]), 5);
    textF(x, "100 m", 24 + 50 * K, 334, "#fff", "center"); linieF(x, 24, 342, 24 + 100 * K, 342, "#fff", 3);
    const dist = Math.hypot(mx, my);
    r.f.textContent = D.f; r.d.textContent = fmt(s, 0) + " m"; r.s.textContent = fmt(dist, 0) + " m";
  });
};

window.SIMS = S;
}
