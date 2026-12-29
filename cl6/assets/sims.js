/* Simulări interactive pentru clasa a VI-a.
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
/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  cuptor06: "img/s-cuptor06.webp", paine6: "img/s-paine6.webp", oale6: "img/s-oale6.webp", roata6: "img/s-roata6.webp", case6: "img/s-case6.webp",
  pahar6: "img/s-pahar6.webp", seringa6: "img/s-seringa6.webp", piston6: "img/s-piston6.webp",
  termo6: "img/s-termo6.webp", gheata6: "img/s-gheata6.webp", robinet6: "img/s-robinet6.webp", clasa6: "img/s-clasa6.webp", ceai6: "img/s-ceai6.webp", fierbe6: "img/s-fierbe6.webp", lapte6: "img/s-lapte6.webp", montaj6: "img/s-montaj6.webp", balon6: "img/s-balon6.webp", sticla6: "img/s-sticla6.webp",
  stativ6: "img/s-stativ6.webp", bila6: "img/s-bila6.webp", birou6: "img/s-birou6.webp", tubm6: "img/s-tubm6.webp",
  masa6: "img/s-masa6.webp", electroscop6: "img/s-electroscop6.webp", electrometre6: "img/s-electrometre6.webp", pendul6: "img/s-pendul6.webp", masina6: "img/s-masina6.webp", furtuna06: "img/s-furtuna06.webp", furtuna16: "img/s-furtuna16.webp", magnet6: "img/s-magnet6.webp", surse6: "img/s-surse6.webp", surse60: "img/s-surse60.webp", surse61: "img/s-surse61.webp", surse62: "img/s-surse62.webp", surse63: "img/s-surse63.webp", mar6: "img/s-mar6.webp", laser6: "img/s-laser6.webp", drum6: "img/s-drum6.webp", perete6: "img/s-perete6.webp", coroana6: "img/s-coroana6.webp", lunar6: "img/s-lunar6.webp", lunag6: "img/s-lunag6.webp",
  ccupru: "img/s-c-cupru6.webp", ccui: "img/s-c-cui6.webp", clingura: "img/s-c-lingura6.webp", cfolie: "img/s-c-folie6.webp", capa: "img/s-c-apa6.webp", cguma: "img/s-c-guma6.webp", csticla: "img/s-c-sticla6.webp", clemn: "img/s-c-lemn6.webp", crigla: "img/s-c-rigla6.webp", cportelan: "img/s-c-portelan6.webp"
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
/* Dreptunghi cu colțuri rotunjite */
function cutieR(x, X, Y, w, h, r, fill, stroke) {
  x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h);
  if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); }
}
/* ===== Constante și numere scrise cu puteri ale lui 10 ===== */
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
function sageataF(x, x1, y1, x2, y2, col, w = 5) { sageata(x, x1, y1, x2 + Math.sign(x2 - x1) * 2, y2, "rgba(5,14,40,.6)", w + 4); sageata(x, x1, y1, x2, y2, col, w); }
const TR = (s) => (window.I18N ? window.I18N.t(s) : s);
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

const S = {};
/* desenul mic al temelor fără fotografie: molecule */
S.arta = (c, tip, k) => { const W = 320, H = 180; c.width = W * DPR; c.height = H * DPR; const x = c.getContext("2d"); x.setTransform(DPR, 0, 0, DPR, 0, 0); const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#16407f"); g.addColorStop(1, "#0a1a3c"); x.fillStyle = g; x.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { const a = (i * 83 + 31) % 300 + 10, b = (i * 47 + 20) % 150 + 15; sfera(x, a, b, 5 + (i % 4) * 2, i % 3 ? "#cfe6ff" : "#ffc4bb", i % 3 ? "#2f6fd0" : "#b3261c"); } return null; };
/* ===== Manevrarea directă a simulărilor, cu mouse-ul, cu creionul sau cu degetul =====
   manevre(P, ctl, lista): fiecare element din listă este un loc din desen pe care elevul îl poate trage sau apăsa.
     k      – cheia cursorului schimbat; sina: [x0, y0, x1, y1] – drumul mânerului (de la minim la maxim)
     at     – locul mânerului: () => [x, y] sau null dacă acum nu este activ; pune: (X, Y) => valoarea; rel: (dx, dy) => cu cât se schimbă
     apasa  – cheia butonului apăsat sau o funcție; next – cheia listei din care se trece la următorul element
     zona   – (X, Y) => true în locul în care se poate prinde; start / muta / stop – tragere cu reguli proprii; desen – ce se vede cât timp tragi
     et     – eticheta; ep – locul ei față de mâner: "s" stânga, "d" dreapta, "j" jos, "u" sus; dir – "h", "v", "o", "a" (apăsare); fara – mânerul nu se desenează */
function manevre(P, ctl, H, txt) {
  const c = P.c, x = P.x, g = (k) => ctl.querySelector(`[data-k="${k}"]`), lim = (v, a, b) => Math.max(a, Math.min(b, v)); let act = null, hov = null, fol = false;
  const p = document.createElement("p"); p.className = "manevre"; p.textContent = txt || "Trage de cercurile galbene sau apasă pe ele, direct în desen, cu mouse-ul ori cu degetul. Merg și butoanele de sub desen."; const ind = P.c.closest(".sim").querySelector(".indemn"); if (ind) ind.after(p);
  H.forEach((h) => {
    if (h.sina) { const [a, b, e, f] = h.sina, i = g(h.k), L2 = (e - a) ** 2 + (f - b) ** 2; h.at = () => { const u = (+i.value - +i.min) / (+i.max - +i.min); return [a + (e - a) * u, b + (f - b) * u]; }; h.pune = (X, Y) => +i.min + (+i.max - +i.min) * lim(((X - a) * (e - a) + (Y - b) * (f - b)) / L2, 0, 1); h.dir = h.dir || (Math.abs(e - a) > Math.abs(f - b) ? "h" : "v"); }
    h.trg = !!(h.k || h.muta || h.start || h.stop); h.dir = h.dir || (h.trg ? "h" : "a");
  });
  const viu = (h) => !(h.k && g(h.k).disabled), loc = (h) => (h.at && viu(h) ? h.at() : null);
  const cauta = (X, Y) => { const s = P.w / Math.max(1, c.getBoundingClientRect().width), R = Math.max(22, 24 * s); let b = null, m = 1e9; H.forEach((h) => { const q = loc(h); if (!q) return; const d = Math.hypot(X - q[0], Y - q[1]); if (d < Math.max(R, h.R || 0) && d < m) { m = d; b = h; } }); return b || H.find((h) => viu(h) && h.zona && h.zona(X, Y)) || null; };
  const scrie = (k, v) => { const i = g(k), a = i.value; i.value = lim(v, +i.min, +i.max); if (i.value !== a) i.dispatchEvent(new Event("input", { bubbles: true })); };
  const apasa = (h, X, Y) => { if (h.next) { const s = g(h.next); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event("change", { bubbles: true })); } else if (typeof h.apasa === "function") h.apasa(X, Y); else if (h.apasa) { const b = g(h.apasa); if (!b.disabled) b.click(); } };
  // pe telefon pagina se derulează normal, în afară de cazul în care degetul a prins un mâner
  c.addEventListener("touchstart", (e) => { if (e.touches.length > 1) return; const h = cauta(...pctPanza(P, e.touches[0])); if (h && h.trg) e.preventDefault(); }, { passive: false });
  c.addEventListener("pointerdown", (e) => { if (e.button > 0 || act) return; const [X, Y] = pctPanza(P, e), h = cauta(X, Y); if (!h) return; fol = true; act = { h, X, Y, x0: X, y0: Y, id: e.pointerId, mut: false }; if (h.start) act.o = h.start(X, Y, act); const q = loc(h) || [X, Y]; act.ox = q[0] - X; act.oy = q[1] - Y; if (h.k) act.v0 = +g(h.k).value; try { c.setPointerCapture(e.pointerId); } catch (z) {} if (h.trg) { c.style.cursor = "grabbing"; if (e.pointerType === "mouse") e.preventDefault(); } });
  c.addEventListener("pointermove", (e) => { const [X, Y] = pctPanza(P, e); if (!act) { hov = cauta(X, Y); c.style.cursor = hov ? (hov.trg ? "grab" : "pointer") : ""; return; } if (e.pointerId !== act.id) return; const h = act.h; if (!act.mut && Math.hypot(X - act.x0, Y - act.y0) < 5) return; act.mut = true; act.X = X; act.Y = Y; if (h.k) scrie(h.k, h.rel ? act.v0 + h.rel(X - act.x0, Y - act.y0) : h.pune(X + act.ox, Y + act.oy)); if (h.muta) h.muta(X + act.ox, Y + act.oy, act); });
  const gata = (e, da) => { if (!act || e.pointerId !== act.id) return; const a = act; act = null; c.style.cursor = ""; if (da && !a.mut && (a.h.apasa || a.h.next)) apasa(a.h, a.X, a.Y); else if (da && a.mut && a.h.si) apasa(a.h, a.X, a.Y); if (a.h.stop) a.h.stop(a.X, a.Y, a); };
  c.addEventListener("pointerup", (e) => gata(e, true)); c.addEventListener("pointercancel", (e) => gata(e, false)); c.addEventListener("pointerleave", () => { if (!act) hov = null; });
  c._manere = H; c._man = (now) => {
    const pu = .5 + .5 * Math.sin(now / 380);
    H.forEach((h) => {
      const q = loc(h); if (!q || h.fara) return; const [X, Y] = q, on = act && act.h === h, ap = h.dir === "a", R = (ap ? 9 : 11) + (on || hov === h ? 2.5 : 0);
      if (h.sina) { linie(x, ...h.sina, "rgba(5,14,40,.55)", 7); linie(x, ...h.sina, "rgba(255,255,255,.6)", 3); }
      if (!fol) disc(x, X, Y, R + 3 + 6 * pu, `rgba(255,209,102,${.34 * (1 - pu * .6)})`);
      disc(x, X, Y, R, "rgba(10,26,60,.88)"); x.strokeStyle = "#ffd166"; x.lineWidth = 2.6; x.beginPath(); x.arc(X, Y, R, 0, PI2); x.stroke();
      if (ap) disc(x, X, Y, 3.6, "#ffd166"); else { x.fillStyle = "#fff"; const v = (u) => { x.save(); x.translate(X, Y); x.rotate(u); x.beginPath(); x.moveTo(7.6, 0); x.lineTo(2.8, -3.8); x.lineTo(2.8, 3.8); x.closePath(); x.fill(); x.restore(); }; (h.dir === "h" ? [0, 2] : h.dir === "v" ? [1, 3] : [0, 1, 2, 3]).forEach((a) => v(a * Math.PI / 2)); }
      if (h.et) { const t = typeof h.et === "function" ? h.et() : h.et, e = h.ep || "d"; if (h.el) scris6(x, t, h.el[0], h.el[1], "#ffe9b0", h.el[2], 13); else scris6(x, t, X + (e === "d" ? R + 6 : e === "s" ? -R - 6 : 0), Y + (e === "j" ? R + 15 : e === "u" ? -R - 6 : 5), "#ffe9b0", e === "d" ? "left" : e === "s" ? "right" : "center", 13); }
    });
    if (act && act.h.desen) act.h.desen(x, act.X, act.Y, act);
  };
}
/* mută un cursor cu un pas; întoarce true dacă s-a putut */
const pas6 = (ctl, k, d) => { const i = ctl.querySelector(`[data-k="${k}"]`), v = +i.value + d; if (v < +i.min || v > +i.max) return false; i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); return true; };
/* bucata de lână cu care se freacă tubul */
function lana6(x, a, b, u, ud) {
  x.save(); x.translate(a, b); x.rotate(u); x.fillStyle = "rgba(20,10,5,.3)"; x.beginPath(); x.ellipse(4, 9, 40, 31, 0, 0, PI2); x.fill(); const K = x.createLinearGradient(0, -34, 0, 34); K.addColorStop(0, ud ? "#8f3a3a" : "#d86a5c"); K.addColorStop(.5, ud ? "#6b2529" : "#b5423c"); K.addColorStop(1, ud ? "#431419" : "#75221f"); x.beginPath(); for (let i = 0; i <= 40; i++) { const w = i * PI2 / 40, R = 1 + .07 * Math.sin(w * 5) + .04 * Math.sin(w * 11 + 1); x[i ? "lineTo" : "moveTo"](40 * R * Math.cos(w), 31 * R * Math.sin(w)); } x.closePath(); x.fillStyle = K; x.fill(); x.clip(); x.lineWidth = 2; for (let i = -7; i < 8; i++) for (let j = -5; j < 6; j++) { x.strokeStyle = (i + j) % 2 ? "rgba(255,225,215,.22)" : "rgba(50,5,5,.22)"; x.beginPath(); x.moveTo(i * 6 - 3, j * 7 - 3); x.lineTo(i * 6, j * 7 + 2); x.lineTo(i * 6 + 3, j * 7 - 3); x.stroke(); } x.restore();
}
/* ===== Clasa a VI-a, capitolul IV „Fenomene termice” ===== */
const noapte6 = (x, W = 640, H = 360) => { const g = x.createRadialGradient(W / 2, H * .4, 40, W / 2, H * .4, W * .7); g.addColorStop(0, "#1d3a72"); g.addColorStop(1, "#0a1a3c"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
const scris6 = (x, s, X, Y, c = "#fff", al = "center", q = 15) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`);
/* molecula de apă, desenată ca un model: un atom mare și doi mici */
function apa6(x, X, Y, r, u) { const c = Math.cos(u), s = Math.sin(u); [[-.62, .62], [.62, .62]].forEach(([a, b]) => sfera(x, X + r * 1.15 * (a * c - b * s), Y + r * 1.15 * (a * s + b * c), r * .56, "#fff", "#9fb0c8")); sfera(x, X, Y, r, "#ff9a8f", "#b3261c"); }

/* ---------- 4.1 Picătura de cerneală în apă rece și în apă caldă ---------- */
/* ---------- Valori naționale: lâna vopsită cu plante și covorul ---------- */
S.lana6 = (el) => {
  const box = cutie(el, "Simulare: ucenic la vopsit lână");
  indemn(box, "Alege planta și temperatura apei, apoi pune lâna în oală și scoate-o când vrei tu. Fiecare scul vopsit se țese în covor. Ai patru rânduri: fă un covor cu culori vii!");
  const P = panza(box, 640, 400, "O oală cu vopsea din plante în care stă un scul de lână, o lupă cu molecule și un covor care se țese rând cu rând");
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = afisaj(box, [["c", "Culoarea prinsă de lână"], ["m", "Timpul în oală"], ["n", "Rânduri țesute"]]);
  const PL = [["coji de ceapă", [214, 150, 36], [150, 84, 20]], ["coajă verde de nucă", [44, 32, 26], [40, 30, 22]], ["scoarță verde de stejar", [98, 58, 30], [84, 48, 24]], ["mătase de păpușoi", [176, 122, 58], [140, 96, 40]]];
  const ctl = controale(box, `<label>Planta <select data-k="p">${PL.map((q, i) => `<option value="${i}">${q[0]}</option>`).join("")}</select></label>${rng("t", "Temperatura apei, °C", 15, 90, 5, 20)}<button class="btn primary" data-k="l">Pune lâna în oală</button><button class="btn" data-k="r">Covor nou</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const ALB = [238, 228, 204], am = (a, b, u) => a.map((v, i) => Math.round(v + (b[i] - v) * u)), css = (c, o = 1) => `rgba(${c.join(",")},${o})`;
  let c = 0, min = 0, inO = false, h = 0, rand = [], ext = 0, mesaj = "Pune lâna în oală. Încearcă întâi apa rece, apoi apa fierbinte.";
  const MOL = Array.from({ length: 12 }, (_, i) => ({ x: Math.random(), y: Math.random(), u: Math.random() * 6, a: Math.random() * PI2, v: i % 3 === 0 })), FIR = Array.from({ length: 26 }, () => [Math.random() * 2 - 1, Math.random(), Math.random() * 6]);
  const gol = () => { c = 0; min = 0; ext = 0; }, buton = () => { g("l").textContent = inO ? "Scoate lâna și țese rândul" : "Pune lâna în oală"; g("l").disabled = rand.length >= 4; g("p").disabled = inO; };
  const apasa = () => {
    if (rand.length >= 4) return;
    if (!inO) { gol(); inO = true; mesaj = "Uită-te prin lupă: moleculele de culoare pătrund în lână."; }
    else { inO = false; const pl = PL[+g("p").value]; rand.push({ col: am(ALB, pl[1], c), c }); mesaj = c > .8 ? "Culoare vie! Moleculele au pătruns bine în fir." : c > .4 ? "Culoare potrivită. Mai cald sau mai mult timp ar fi dat una mai vie." : "Culoare palidă: în apa aceasta moleculele au pătruns încet.";
      if (rand.length === 4) mesaj = rand.every((q) => q.c > .8) ? "Covorul este gata, cu toate culorile vii. Bravo, ucenicule!" : "Covorul este gata. Poți face altul, cu rândurile palide mai vii?"; }
    buton();
  };
  g("l").onclick = apasa; g("r").onclick = () => { rand = []; inO = false; gol(); mesaj = "Pune lâna în oală. Încearcă întâi apa rece, apoi apa fierbinte."; buton(); }; g("p").onchange = () => { if (!inO) gol(); }; buton();
  manevre(P, ctl, [{ k: "t", sina: [52, 372, 232, 372] }, { next: "p", at: () => [36, 34], et: () => PL[+g("p").value][0] }, { apasa: "l", at: () => [142, 78 + h], et: () => (rand.length >= 4 ? "" : inO ? "scoate și țese" : "pune lâna"), zona: (X, Y) => X > 60 && X < 224 && Y > 80 && Y < 320 }]);
  const MOT = ["....#....", "...###...", "..##.##..", ".##...##.", "..##.##..", "...###...", "....#...."];
  return bucla(P.c, (dt) => {
    const x = P.x, T = +g("t").value, pl = PL[+g("p").value], v = .5 + 3.6 * (T - 15) / 75; dt = Math.min(dt, .05); noapte6(x, 640, 400); ctl.querySelector('[data-v="t"]').textContent = T;
    /* la 90 °C lâna prinde circa 95 % din culoare într-o oră, la 20 °C sub o cincime (schematic); o secundă pe ecran = 6 minute */
    if (inO && min < 60) { const m = Math.min(60 - min, dt * 6); min += m; ext += (1 - ext) * (1 - Math.exp(-m * .09 * Math.pow(2, (T - 90) / 22))); c += (1 - c) * (1 - Math.exp(-m * .05 * Math.pow(2, (T - 90) / 17.5))); }
    h += ((inO ? 74 : 0) - h) * Math.min(1, dt * 5);
    /* batul si sculul */
    const cx = 142, ap = 214, lan = am(ALB, pl[1], c), sus = 92 + h, H1 = 150; cutieR(x, 40, sus - 7, 204, 11, 5, "#b07a45"); x.lineCap = "round";
    FIR.forEach(([a, b, f], i) => { x.strokeStyle = css(am(lan, i % 3 ? [255, 255, 255] : [0, 0, 0], .06 + .10 * b)); x.lineWidth = 4.4; x.beginPath(); for (let q = 0; q <= 12; q++) { const u = q / 12, X = cx + a * (14 + 26 * Math.sin(Math.PI * Math.min(1, u * 1.15))) + Math.sin(f + u * 5) * 2.4, Y = sus + u * (H1 - 20 + 12 * b); q ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); });
    /* oala taiata: se vede apa */
    const viu = ext * .8, ba = am([150, 200, 235], pl[2], viu); x.save(); x.beginPath(); x.moveTo(50, ap); x.lineTo(234, ap); x.lineTo(226, 322); x.quadraticCurveTo(224, 336, 208, 336); x.lineTo(76, 336); x.quadraticCurveTo(60, 336, 58, 322); x.closePath(); x.fillStyle = css(ba, .42 + .30 * viu); x.fill(); x.clip();
    for (let i = 0; i < 9; i++) { const X = 74 + i * 17, Y = 326 - (i % 3) * 5; x.save(); x.translate(X, Y); x.rotate(i * 1.3); x.fillStyle = css(am(pl[2], [255, 210, 150], .18 + .08 * (i % 3))); x.beginPath(); x.ellipse(0, 0, 12, 6, 0, 0, PI2); x.fill(); x.restore(); }
    x.restore(); x.strokeStyle = "#5b6472"; x.lineWidth = 9; x.lineJoin = "round"; x.beginPath(); x.moveTo(44, 190); x.lineTo(54, 324); x.quadraticCurveTo(56, 341, 74, 341); x.lineTo(210, 341); x.quadraticCurveTo(228, 341, 230, 324); x.lineTo(240, 190); x.stroke(); x.strokeStyle = "rgba(255,255,255,.25)"; x.lineWidth = 2; x.beginPath(); x.moveTo(42, 192); x.lineTo(51, 322); x.stroke();
    if (T >= 60) for (let i = 0; i < 3; i++) { x.strokeStyle = `rgba(255,255,255,${.08 + .12 * (T - 60) / 30})`; x.lineWidth = 6; x.beginPath(); for (let q = 0; q <= 10; q++) { const X = 82 + i * 60 + Math.sin(q * .8 + performance.now() / 500 + i) * 6, Y = 204 - q * 5; q ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    const cald = (T - 15) / 75; scris6(x, T + " °C", 262, 377, `rgb(${Math.round(150 + 105 * cald)},${Math.round(205 - 45 * cald)},${Math.round(255 - 165 * cald)})`, "left", 18);
    /* lupa: fir de lana, molecule de apa si de culoare */
    const lx = 322, ly = 190, RR = 58; scris6(x, "prin lupă", lx, 118, "#cfe4ff", "center", 13); linie(x, lx + 40, ly + 44, lx + 66, ly + 74, "#8a5a33", 10); disc(x, lx, ly, RR + 5, "#c9a24a"); disc(x, lx, ly, RR, css(am([223, 241, 255], pl[2], viu * .25))); x.save(); x.beginPath(); x.arc(lx, ly, RR, 0, PI2); x.clip();
    x.fillStyle = css(lan); x.fillRect(lx + 12, ly - RR, RR, 2 * RR); x.strokeStyle = "rgba(90,70,50,.35)"; x.lineWidth = 2; for (let i = -3; i < 4; i++) { x.beginPath(); x.moveTo(lx + 12, ly + i * 20); x.quadraticCurveTo(lx + 34, ly + i * 20 + 14, lx + 60, ly + i * 20 + 4); x.stroke(); }
    MOL.forEach((m) => { m.a += (Math.random() - .5) * 5 * dt * v; m.x += Math.cos(m.a) * v * dt * .4; m.y += Math.sin(m.a) * v * dt * .4; m.u += v * dt * (m.v ? 1.4 : -1.4); if (m.x < 0 || m.x > 1) { m.a = Math.PI - m.a; m.x = Math.max(0, Math.min(1, m.x)); } if (m.y < 0 || m.y > 1) { m.a = -m.a; m.y = Math.max(0, Math.min(1, m.y)); }
      const X = lx - RR + 66 * m.x, Y = ly - RR + 2 * RR * m.y; if (m.v) { if (ext > .04) sfera(x, X, Y, 7.5, css(am(pl[1], [255, 255, 255], .35)), css(pl[1])); } else apa6(x, X, Y, 6.5, m.u); });
    for (let i = 0; i < Math.round((inO || c ? c : 0) * 14); i++) sfera(x, lx + 20 + (i * 17) % 36, ly - 48 + (i * 29) % 98, 6, css(am(pl[1], [255, 255, 255], .35)), css(pl[1]));
    x.restore(); scris6(x, "apă", lx - 26, 268, "#cfe4ff", "center", 12); scris6(x, "lână", lx + 26, 268, "#cfe4ff", "center", 12);
    /* covorul */
    const kx = 416, ky = 34, w = 198, s = w / 33, rh = 7 * s + 13; cutieR(x, kx - 14, ky - 16, w + 28, 10, 5, "#b07a45"); x.fillStyle = "#3a6a6c"; x.fillRect(kx, ky, w, rh * 4 + 6);
    for (let k = 0; k < 4; k++) { const q = rand[k], y = ky + 8 + k * rh; if (!q) { x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 1; for (let i = 3; i < 33; i += 3) { x.beginPath(); x.moveTo(kx + i * s, y); x.lineTo(kx + i * s, y + 7 * s); x.stroke(); } continue; }
      for (let i = 0; i < 33; i++) for (let j = 0; j < 7; j++) { const L = MOT[j][(i + 6) % 9] === "#"; if (!L) continue; x.fillStyle = css(am(q.col, [255, 255, 255], (i + j) % 2 * .07)); x.fillRect(kx + i * s, y + j * s, s - .5, s - .5); } x.fillStyle = css(q.col); x.fillRect(kx, y + 7 * s + 3, w, 3); }
    x.strokeStyle = "#e2d0aa"; x.lineWidth = 2; for (let i = 0; i <= 22; i++) { const X = kx + i * 9; x.beginPath(); x.moveTo(X, ky + rh * 4 + 6); x.lineTo(X, ky + rh * 4 + 17); x.stroke(); }
    r.c.textContent = Math.round(c * 100) + " %"; r.m.textContent = Math.round(min) + " min"; r.n.textContent = rand.length + " din 4"; if (expl.textContent !== mesaj) expl.textContent = mesaj;
  });
};

/* traduce un text care se completează apoi cu numere */
const trad6 = (t) => (window.I18N ? window.I18N.t(t) : t);
/* Valori naționale: cuptorul fără termometru (proba cu făină) */
S.cuptor6 = (el) => {
  const box = cutie(el, "Simulare: ucenic la cuptorul fără termometru");
  indemn(box, "Focul s-a potolit, dar nu știi cât de încins este cuptorul. Aruncă făină și privește cum se schimbă. Când crezi că este potrivit, pune pâinea. Apoi cheamă termometrul în ajutor.");
  const P = panza(box, 640, 400, "Un cuptor de pâine cu jar, o strachină cu făină, vreascuri, o pâine și un termometru cu sondă");
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = afisaj(box, [["f", "Făina"], ["t", "Temperatura cuptorului"], ["n", "Pâini reușite"]]);
  const ctl = controale(box, `<button class="btn" data-k="v">Pune vreascuri</button><button class="btn" data-k="a">Trage jarul și așteaptă</button><button class="btn primary" data-k="f">Aruncă făină</button><button class="btn primary" data-k="p">Pune pâinea</button><label>Măsurăm <select data-k="m"><option value="0">numai cu făina</option><option value="1">și cu termometrul</option></select></label><button class="btn" data-k="z">Cuptor nou</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const START = "Aruncă un pumn de făină pe vatră.", am = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u)))).join(",")})`;
  let T = 0, Tn = 0, f = null, p = null, bune = 0, tot = 0, tr = null, mesaj = START, fel = "—";
  const GR = Array.from({ length: 150 }, () => { const a = Math.random() * PI2, q = Math.sqrt(Math.random()); return [Math.cos(a) * q, Math.sin(a) * q, .6 + Math.random() * 1.3, Math.random()]; });
  const nou = () => { T = Tn = 140 + Math.round(Math.random() * 190); f = p = null; fel = "—"; mesaj = START; };
  const cul = (k) => (k < .5 ? am([246, 238, 220], [196, 134, 62], k * 2) : am([196, 134, 62], [28, 20, 16], k * 2 - 1));
  const ocupat = () => p && p.s < 1;
  const fa = {
    v: () => { if (ocupat()) return; p = f = null; fel = "—"; Tn = Math.min(380, Tn + 30); mesaj = "Vreascurile ard, iar cuptorul se încinge. Repetă proba cu făină."; },
    a: () => { if (ocupat()) return; p = f = null; fel = "—"; Tn = Math.max(100, Tn - 20); mesaj = "Cuptorul se răcește încet. Repetă proba cu făină."; },
    f: () => { if (ocupat()) return; p = null; f = { k: 0, s: 0, gata: false }; fel = "…"; mesaj = "Privește făina și numără în gând."; },
    p: () => { if (ocupat()) return; f = null; p = { s: 0 }; mesaj = "Pâinea se coace. O secundă pe ecran înseamnă 8 minute."; }
  };
  Object.keys(fa).forEach((k) => { g(k).onclick = fa[k]; }); g("z").onclick = nou; nou();
  const trag = (k, X, Y, et) => ({ at: () => (tr && tr.k === k ? [tr.x, tr.y] : [X, Y]), start: () => { tr = null; }, muta: (a, b) => { if (!ocupat()) tr = { k, x: a, y: b }; }, stop: () => { if (tr && tr.x < 400) fa[k](); tr = null; }, apasa: k, et, ep: "j", dir: "o" });
  manevre(P, ctl, [trag("f", 467, 101, "făina"), trag("v", 577, 101, "vreascuri"), trag("p", 467, 223, "pâinea"), { apasa: "a", at: () => [577, 223], et: "așteaptă", ep: "j" }, { next: "m", at: () => [596, 306] }], "Trage făina, vreascurile sau pâinea în cuptor ori apasă pe ele, cu mouse-ul sau cu degetul. Merg și butoanele de sub desen.");
  const vreasc = (x, X, Y) => { for (let i = 0; i < 9; i++) linie(x, X - 34 + (i % 3) * 5, Y - 14 + i * 3.4, X + 32 - (i % 4) * 5, Y - 10 + ((i * 5) % 9) * 3.2, ["#6b4325", "#8a5a33", "#57351c"][i % 3], 4); linie(x, X - 3, Y - 17, X + 3, Y + 17, "#d8b36a", 4); };
  const paine = (x, X, Y, w, k) => { obiect(x, "paine6", X, Y, w); if (k !== undefined) { const i = foto("paine6"); if (!i) return; const h = w * i.naturalHeight / i.naturalWidth; x.save(); x.globalAlpha = Math.abs(k); x.filter = k < 0 ? "brightness(1.75) saturate(.45)" : "brightness(.22)"; x.drawImage(i, X - w / 2, Y - h / 2, w, h); x.restore(); } };
  return bucla(P.c, (dt) => {
    const x = P.x; dt = Math.min(dt, .05); T += (Tn - T) * Math.min(1, dt * 2.5); noapte6(x, 640, 400);
    /* cuptorul: aceeasi fotografie, mai intunecata cand este mai rece */
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(8, 8, 392, 384, 14); else x.rect(8, 8, 392, 384); x.clip(); const im = foto("cuptor06"); if (im) x.drawImage(im, 3, 8, 402, 384);
    const u = Math.max(0, Math.min(1, (T - 100) / 280)), pul = .5 + .5 * Math.sin(performance.now() / 260), G = x.createRadialGradient(204, 225, 10, 204, 215, 170); G.addColorStop(0, `rgba(255,${Math.round(90 + 110 * u)},40,${.05 + .32 * u * (.85 + .15 * pul)})`); G.addColorStop(1, "rgba(255,90,20,0)"); x.fillStyle = `rgba(8,6,10,${.62 * (1 - u)})`; x.fillRect(0, 0, 400, 400); x.globalCompositeOperation = "lighter"; x.fillStyle = G; x.fillRect(0, 0, 400, 400); x.globalCompositeOperation = "source-over";
    const VX = 199, VY = 235;
    if (f) {
      f.s += dt; if (!f.gata) { { const v = .1 * Math.pow(2, (T - 230) / 25); f.k = Math.min(v * 4.1 >= 1 ? 1 : .6, f.k + dt * v); } if (f.k >= 1 && f.s < 4.2) { f.gata = true; fel = "s-a înnegrit repede"; mesaj = "Făina s-a înnegrit și fumegă imediat: cuptorul este prea fierbinte. Mai așteaptă."; } else if (f.s > 6) { f.gata = true; if (f.k < .25) { fel = "a rămas albă"; mesaj = "Făina a rămas aproape albă: cuptorul nu este destul de încins. Mai pune vreascuri."; } else { fel = "s-a rumenit încet"; mesaj = "Făina s-a rumenit încet: poți pune pâinea. Dar câte grade sunt, de fapt?"; } } }
      GR.forEach(([a, b, q, e]) => { x.fillStyle = cul(f.k * (.7 + .5 * e)); x.beginPath(); x.ellipse(VX + a * 46, VY + b * 11 - Math.max(0, .35 - f.s) * 160 * e, q * 1.9, q * 1.1, 0, 0, PI2); x.fill(); });
      if (f.k > .75) for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(220,215,210,.28)"; x.lineWidth = 7; x.beginPath(); for (let q = 0; q <= 12; q++) { const X = VX - 24 + i * 24 + Math.sin(q * .7 + performance.now() / 400 + i) * 7, Y = VY - 8 - q * 9; q ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    }
    if (p) {
      if (p.s < 1) { p.s = Math.min(1, p.s + dt / 5.5); if (p.s >= 1) { tot++; const t = Math.round(T); p.c = t < 190 ? 0 : t < 215 ? 1 : t <= 245 ? 2 : t <= 285 ? 3 : 4; if (p.c === 2) bune++; mesaj = [trad6("Pâinea este albă și crudă: cuptorul avea numai"), trad6("Pâinea s-a copt, dar coaja este palidă: cuptorul avea"), trad6("Pâine rumenă, coaptă până la mijloc! Cuptorul avea"), trad6("Coaja s-a ars, iar miezul a rămas moale: cuptorul avea"), trad6("Pâinea s-a ars: cuptorul avea")][p.c] + " " + t + " °C."; } }
      const ku = p.s * [-.55, -.25, .06, .42, .8][T < 190 ? 0 : T < 215 ? 1 : T <= 245 ? 2 : T <= 285 ? 3 : 4] - (1 - p.s) * .6; paine(x, VX, VY - 16, 100 + 14 * p.s, Math.max(-1, Math.min(1, ku)));
    }
    if (g("m").value === "1") { linieF(x, 400, 306, 262, 248, "#cfd6de", 4); disc(x, 262, 248, 4, "#e8edf2"); }
    x.restore();
    /* masa cu cele necesare */
    [[415, 22, "f"], [525, 22, "v"], [415, 144, "p"], [525, 144, "a"]].forEach(([X, Y]) => cutieR(x, X, Y, 104, 114, 12, "rgba(255,255,255,.08)", "rgba(255,255,255,.18)"));
    const poz = (k, X, Y) => (tr && tr.k === k ? [tr.x, tr.y] : [X, Y]);
    { const [X, Y] = poz("f", 467, 60); x.fillStyle = "#f3ead6"; x.beginPath(); x.ellipse(X, Y - 10, 27, 13, 0, 0, PI2); x.fill(); const H = x.createLinearGradient(X - 34, 0, X + 34, 0); H.addColorStop(0, "#b5613a"); H.addColorStop(.5, "#d07a4c"); H.addColorStop(1, "#8a4122"); x.fillStyle = H; x.beginPath(); x.moveTo(X - 34, Y - 10); x.quadraticCurveTo(X, Y + 5, X + 34, Y - 10); x.quadraticCurveTo(X + 28, Y + 20, X + 14, Y + 20); x.lineTo(X - 14, Y + 20); x.quadraticCurveTo(X - 28, Y + 20, X - 34, Y - 10); x.fill(); }
    vreasc(x, ...poz("v", 577, 60)); { const [X, Y] = poz("p", 467, 180); paine(x, X, Y, 84, -.6); }
    x.strokeStyle = "#cfe4ff"; x.lineWidth = 4; x.beginPath(); x.arc(577, 180, 22, 0, PI2); x.stroke(); linieF(x, 577, 180, 577, 165, "#fff", 3); linieF(x, 577, 180, 588, 186, "#fff", 3);
    scris6(x, "termometrul", 493, 274, "#fff", "center", 13); cutieR(x, 418, 280, 150, 54, 10, "#dfe5ec", "#7e8a99"); cutieR(x, 428, 288, 130, 38, 6, "#17301f"); scris6(x, g("m").value === "1" ? Math.round(T) + " °C" : "– – –", 493, 316, "#8dff9d", "center", 24); linieF(x, 418, 306, 400, 306, "#cfd6de", 3);
    scris6(x, fel === "—" ? "aruncă făină" : fel, 512, 372, "#ffd166", "center", 16);
    r.f.textContent = TR(fel); r.f.style.fontSize = ".85em"; r.t.textContent = g("m").value === "1" || (p && p.s >= 1) ? Math.round(T) + " °C" : "necunoscută"; r.n.textContent = trad6("{} din {}").replace("{}", bune).replace("{}", tot); if (expl.textContent !== mesaj) expl.textContent = mesaj;
    Object.keys(fa).forEach((k) => { g(k).disabled = !!ocupat(); });
  });
};
/* Valori naționale: oala învelită în țol */
S.oala6 = (el) => {
  const box = cutie(el, "Simulare: oala dusă la câmp");
  indemn(box, "Este ora 7 dimineața. Două oale la fel, pline, pleacă la câmp: una neînvelită și una învelită în țol de lână. Ce temperaturi vor avea la amiază? Încearcă apoi cu apă rece de la fântână!");
  const P = panza(box, 640, 490, "Două oale de lut, una învelită într-un țol de lână, și graficul temperaturii lor de dimineață până la amiază");
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = afisaj(box, [["h", "Ora"], ["a", "Oala neînvelită"], ["b", "Oala învelită"]]);
  const ctl = controale(box, `${rng("o", "În oale, la plecare, °C", 5, 95, 5, 90)}${rng("c", "Aerul la câmp, °C", 10, 35, 5, 25)}<label>Țolul <select data-k="s"><option value="1">un strat</option><option value="2">două straturi</option><option value="3">trei straturi</option></select></label><button class="btn primary" data-k="p">La câmp!</button><button class="btn alt" data-k="z">De la capăt</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t = 0, m = false; const TAU = { 0: 2.6, 1: 5.5, 2: 8, 3: 10 }, T = (z, s) => +g("c").value + (+g("o").value - g("c").value) * Math.exp(-z / TAU[s]);
  const buton = () => { g("p").textContent = t >= 5 ? "Încă o dată" : m ? "Pauză" : "La câmp!"; }, nou = () => { t = 0; m = false; buton(); };
  g("p").onclick = () => { if (t >= 5) t = 0; m = !m || t === 0; buton(); }; g("z").onclick = nou; ["o", "c"].forEach((k) => g(k).addEventListener("input", nou)); g("s").onchange = nou; buton();
  const X0 = 60, X1 = 622, Y0 = 448, Y1 = 298, GX = (z) => X0 + (X1 - X0) * z / 5, GY = (v) => Y0 - (Y0 - Y1) * v / 100;
  manevre(P, ctl, [{ k: "o", sina: [X0, GY(5), X0, GY(95)], ep: "d" }, { k: "c", sina: [X1, GY(10), X1, GY(35)], et: "aerul", ep: "s" }, { apasa: "p", at: () => [320, 28], et: () => (t >= 5 ? "încă o dată" : m ? "pauză" : "la câmp!") }, { next: "s", at: () => [500, 214], et: () => ["", "un strat", "două straturi", "trei straturi"][+g("s").value], ep: "j" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, s = +g("s").value; if (m) { t = Math.min(5, t + Math.min(dt, .05) / 2.4); if (t >= 5) { m = false; buton(); } } noapte6(x, 640, 490); ["o", "c"].forEach((k) => { ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value; });
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(8, 8, 624, 246, 14); else x.rect(8, 8, 624, 246); x.clip(); const im = foto("oale6"); if (im) x.drawImage(im, 8, 8, 624, 246);
    const a = T(t, 0), b = T(t, s); [[a, 165], [b, 474]].forEach(([v, X]) => { if (v > 45) for (let i = 0; i < 3; i++) { x.strokeStyle = `rgba(255,255,255,${.4 * (v - 45) / 50})`; x.lineWidth = 5; x.beginPath(); for (let q = 0; q <= 9; q++) { const U = X - 22 + i * 22 + Math.sin(q * .8 + performance.now() / 500 + i) * 5, V = 52 - q * 5; q ? x.lineTo(U, V) : x.moveTo(U, V); } x.stroke(); } }); x.restore();
    [[a, 165, "#ff9f43"], [b, 474, "#7ef0b0"]].forEach(([v, X, c]) => { cutieR(x, X - 44, 106, 88, 34, 9, "rgba(8,20,50,.86)", c); scris6(x, fmt(v, 0) + " °C", X, 130, c, "center", 20); });
    for (let v = 0; v <= 100; v += 20) { linie(x, X0, GY(v), X1, GY(v), "rgba(255,255,255,.18)", 1); scris6(x, "" + v, X0 - 16, GY(v) + 4, "#fff", "right", 12); } for (let z = 0; z <= 5; z++) { linie(x, GX(z), Y0, GX(z), Y1, "rgba(255,255,255,.18)", 1); scris6(x, 7 + z + ":00", GX(z), Y0 + 17, "#fff", z === 5 ? "right" : "center", 12); } scris6(x, "temperatura, °C", 20, 280, "#fff", "left", 13); scris6(x, "ora", X1, 482, "#fff", "right", 13);
    linie(x, X0, GY(+g("c").value), X1, GY(+g("c").value), "#cfe4ff", 1.8, true); scris6(x, "temperatura aerului", X0 + 26, GY(+g("c").value) + (g("o").value - g("c").value > 0 ? 16 : -8), "#cfe4ff", "left", 12);
    [[0, "#ff9f43"], [s, "#7ef0b0"]].forEach(([k, c]) => { x.strokeStyle = c; x.lineWidth = 3.6; x.beginPath(); for (let z = 0; z <= t + .001; z += .05) z ? x.lineTo(GX(z), GY(T(z, k))) : x.moveTo(GX(0), GY(T(0, k))); x.stroke(); disc(x, GX(t), GY(T(t, k)), 5, c); });
    const H = 7 + Math.floor(t + 1e-6), M = Math.min(59, Math.floor((t + 1e-6) % 1 * 60)); r.h.textContent = H + ":" + (M < 10 ? "0" : "") + M; r.a.textContent = fmt(a, 0) + " °C"; r.b.textContent = fmt(b, 0) + " °C";
    const d = g("o").value - g("c").value, q = t < 5 ? "Fă întâi o presupunere: care oală va fi mai aproape de temperatura aerului?" : Math.abs(d) < 1 ? "Oala și aerul au aceeași temperatură, deci nu se schimbă nimic. Țolul nu încălzește singur!" : d > 0 ? "Mâncarea din țol a rămas mai caldă. Țolul nu dă căldură, ci încetinește plecarea ei." : "Apa din țol a rămas mai rece! Țolul încetinește și intrarea căldurii."; if (expl.textContent !== q) expl.textContent = q;
  });
};
/* Valori naționale: șina de fier pusă la cald pe roată */
S.sina6 = (el) => {
  const box = cutie(el, "Simulare: ucenic la fierar, șina pe roată");
  indemn(box, "Roata de lemn are 1000 mm, iar șina rece are la interior numai 995 mm. Încearcă să o pui așa cum este, apoi încălzește-o. La sfârșit toarnă apă. În desen diferența este mărită, ca să o vezi.");
  const P = panza(box, 640, 400, "O șină de fier deasupra jarului, o roată de lemn și o găleată cu apă");
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = afisaj(box, [["t", "Temperatura șinei"], ["d", "Șina, la interior"], ["j", "Față de roată"]]);
  const ctl = controale(box, `${rng("t", "Încălzim șina, °C", 20, 900, 10, 20)}<button class="btn primary" data-k="p">Pune șina pe roată</button><button class="btn primary" data-k="a">Toarnă apă</button><button class="btn" data-k="z">De la capăt</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const F = [152, 178], W = [452, 192], R0 = 108, START = "Încearcă întâi cu șina rece.", D = (T) => 995 * (1 + 12e-6 * (T - 20)), rr = (T) => R0 + (D(T) - 1000) * 1.5;
  let T = 20, st = 0, pos = F.slice(), tin = null, apa = 0, rot = 0, gata = 0, mesaj = START, tras = false; /* st: 0 pe jar, 1 pe roata, 2 racita */
  const nou = () => { st = 0; T = 20; g("t").value = 20; pos = F.slice(); tin = null; apa = 0; rot = 0; gata = 0; mesaj = START; };
  const pune = () => { if (st) return; if (D(T) < 1000) { tin = [W[0] - 34, W[1] - 26]; setTimeout(() => { if (!st) tin = null; }, 900); mesaj = trad6("Nu încape! Șinei îi lipsesc {} mm. Mai încălzește-o.").replace("{}", fmt(Math.max(.1, 1000 - D(T)), 1)); } else { st = 1; tin = W; mesaj = T > 750 ? "A intrat ușor, dar lemnul fumegă! Toarnă repede apă." : "Șina a intrat pe roată. Toarnă apă, ca să se strângă."; } };
  g("p").onclick = pune; g("z").onclick = nou; g("a").onclick = () => { if (st === 1) { st = 2; apa = 1; mesaj = "Apa sfârâie, fierul se contractă și strânge lemnul din toate părțile."; } else if (!st) { apa = .6; g("t").value = 20; g("t").dispatchEvent(new Event("input")); mesaj = "Ai răcit șina înainte de a o pune pe roată. S-a contractat la loc."; } };
  manevre(P, ctl, [{ k: "t", sina: [44, 372, 250, 372], ep: "u" }, { at: () => (st ? null : [pos[0], pos[1] - rr(T) - 5]), start: () => { tras = true; tin = null; }, muta: (X, Y) => { if (!st) pos = [X, Y + rr(T) + 5]; }, stop: () => { tras = false; if (!st && Math.hypot(pos[0] - W[0], pos[1] - W[1]) < 70) pune(); }, apasa: "p", zona: (X, Y) => !st && Math.abs(Math.hypot(X - pos[0], Y - pos[1]) - rr(T)) < 16, et: "trage șina", ep: "u", dir: "o" }, { apasa: "a", at: () => [606, 352], et: "apă", ep: "s" }]);
  const cald = (T) => (T < 420 ? null : [Math.round(120 + 135 * Math.min(1, (T - 420) / 250)), Math.round(20 + 150 * Math.max(0, (T - 560) / 340)), Math.round(10 + 60 * Math.max(0, (T - 700) / 200))]);
  const ST = Array.from({ length: 60 }, () => [Math.random() * PI2, Math.random(), Math.random()]), JAR = Array.from({ length: 60 }, (_, i) => [(i % 20) / 19 + Math.random() * .04, Math.random(), Math.random() * 6]);
  return bucla(P.c, (dt) => {
    const x = P.x, tt = performance.now() / 1000; dt = Math.min(dt, .05); noapte6(x, 640, 400);
    if (!st) T = +g("t").value; else if (st === 1) T = Math.max(20, T - dt * 6); else T += (20 - T) * Math.min(1, dt * 1.5); if (st) g("t").value = Math.round(T / 10) * 10; g("t").disabled = !!st; g("p").disabled = !!st; g("a").disabled = st === 2; ctl.querySelector('[data-v="t"]').textContent = Math.round(T);
    if (st === 2 && T < 24 && !gata) { gata = 1; mesaj = "Gata! Fără cuie și fără lipici, roata este strânsă ca într-un pumn. Acum poate merge la drum."; } if (gata) rot += dt * .9; apa = Math.max(0, apa - dt * .3);
    if (!tras) { const q = tin || (st ? W : F); pos[0] += (q[0] - pos[0]) * Math.min(1, dt * 7); pos[1] += (q[1] - pos[1]) * Math.min(1, dt * 7); }
    /* jarul */
    const u = st ? .35 : (g("t").value - 20) / 880; x.fillStyle = "#1a1210"; x.beginPath(); x.ellipse(F[0], 322, 124, 22, 0, 0, PI2); x.fill(); JAR.forEach(([a, b, f]) => { const k = .5 + .5 * Math.sin(tt * 2.4 + f), X = F[0] - 108 + 216 * a, Y = 314 + 14 * b; sfera(x, X, Y, 7 + 4 * b, `rgb(255,${Math.round(110 + 110 * k * u)},${Math.round(40 + 60 * u * k)})`, `rgb(${Math.round(90 + 130 * u)},${Math.round(20 + 40 * u)},14)`); });
    for (let i = 0; i < 9; i++) { const X = F[0] - 96 + i * 24, h = (16 + 84 * u) * (.7 + .3 * Math.sin(tt * 7 + i * 1.7)), G = x.createLinearGradient(0, 318 - h, 0, 318); G.addColorStop(0, "rgba(255,120,20,0)"); G.addColorStop(.5, "rgba(255,150,40,.55)"); G.addColorStop(1, "rgba(255,225,120,.75)"); x.fillStyle = G; x.beginPath(); x.moveTo(X - 13, 318); x.quadraticCurveTo(X - 10, 318 - h * .5, X + 4 * Math.sin(tt * 5 + i), 318 - h); x.quadraticCurveTo(X + 10, 318 - h * .5, X + 13, 318); x.fill(); }
    /* roata */
    x.fillStyle = "#4a3a2c"; x.fillRect(320, W[1] + R0 + 14, 312, 7); x.fillStyle = "#6b5744"; for (let i = 0; i < 13; i++) x.fillRect(320 + ((i * 26 - rot * R0) % 312 + 312) % 312, W[1] + R0 + 14, 13, 3);
    obiect(x, "roata6", W[0], W[1], R0 * 3.6 / 1.75, rot, 6);
    /* sina */
    const Rs = st === 2 ? Math.max(R0 - 1, rr(T)) : rr(T), c = cald(T), [X, Y] = pos; if (c) { x.save(); x.shadowColor = `rgb(${c})`; x.shadowBlur = 26 * DPR; x.strokeStyle = `rgb(${c})`; x.lineWidth = 9; x.beginPath(); x.arc(X, Y, Rs + 4.5, 0, PI2); x.stroke(); x.restore(); } const Gm = x.createLinearGradient(X - Rs, Y - Rs, X + Rs, Y + Rs); if (c) { Gm.addColorStop(0, `rgb(${c.map((v) => Math.min(255, v + 50))})`); Gm.addColorStop(1, `rgb(${c})`); } else { Gm.addColorStop(0, "#aab4bf"); Gm.addColorStop(.5, "#5d6772"); Gm.addColorStop(1, "#8d98a4"); } x.strokeStyle = Gm; x.lineWidth = 9; x.beginPath(); x.arc(X, Y, Rs + 4.5, 0, PI2); x.stroke(); x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 1; x.beginPath(); x.arc(X, Y, Rs, 0, PI2); x.stroke(); { const q = rot - .7; disc(x, X + (Rs + 4.5) * Math.cos(q), Y + (Rs + 4.5) * Math.sin(q), 2.4, "#2c333b"); }
    /* apa si aburul */
    if (apa > 0) ST.forEach(([a, b, f]) => { const s = 1 - apa, k = (s * 1.6 + b) % 1, qx = X + (Rs + 5) * Math.cos(a) + (f - .5) * 30, qy = Y + (Rs + 5) * Math.sin(a) - k * 70; x.fillStyle = `rgba(235,242,250,${.34 * apa * (1 - k)})`; x.beginPath(); x.arc(qx, qy, 8 + 18 * k, 0, PI2); x.fill(); });
    if (st === 1 && T > 600) for (let i = 0; i < 7; i++) { const k = (tt * .5 + i / 7) % 1; x.fillStyle = `rgba(150,140,130,${.28 * (1 - k)})`; x.beginPath(); x.arc(W[0] - 90 + i * 30, W[1] - 90 * Math.sin(Math.acos(Math.max(-1, Math.min(1, (-90 + i * 30) / 108)))) - k * 60, 6 + 12 * k, 0, PI2); x.fill(); }
    if (st === 2) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .4, e = 26 + 4 * Math.sin(tt * 4), c1 = Math.cos(a), s1 = Math.sin(a), A = [W[0] + (R0 + 12 + e) * c1, W[1] + (R0 + 12 + e) * s1], B = [W[0] + (R0 + 13) * c1, W[1] + (R0 + 13) * s1]; if (gata || A[1] > W[1] + R0 + 8) continue; linieF(x, ...A, ...B, "#7ee0ff", 3); [-.5, .5].forEach((q) => linieF(x, ...B, B[0] + 9 * Math.cos(a + q), B[1] + 9 * Math.sin(a + q), "#7ee0ff", 3)); }
    /* galeata */
    const Gg = x.createLinearGradient(578, 0, 630, 0); Gg.addColorStop(0, "#9a6b3c"); Gg.addColorStop(.5, "#c08a52"); Gg.addColorStop(1, "#6f4a27"); x.fillStyle = Gg; x.beginPath(); x.moveTo(576, 336); x.lineTo(634, 336); x.lineTo(627, 392); x.lineTo(583, 392); x.fill(); x.fillStyle = "#6fb6e8"; x.beginPath(); x.ellipse(605, 337, 29, 6, 0, 0, PI2); x.fill(); linie(x, 578, 350, 632, 350, "#4a5058", 3); linie(x, 582, 382, 628, 382, "#4a5058", 3);
    scris6(x, "roata: 1000 mm", W[0], 26, "#ffe9b0", "center", 14); scris6(x, st ? "" : trad6("șina: {} mm").replace("{}", fmt(D(T), 1)), F[0], F[1] + 6, D(T) >= 1000 ? "#8dff9d" : "#ff9d8a", "center", 17); scris6(x, st === 1 ? "toarnă apă!" : gata ? "strânsă fără cuie" : st ? "" : D(T) >= 1000 ? "încape pe roată" : "nu încape", F[0], F[1] + 28, "#fff", "center", 14);
    const e = D(T) - 1000; r.t.textContent = Math.round(T) + " °C"; r.d.textContent = fmt(st === 2 && e < 0 ? 1000 : D(T), 1) + " mm"; r.j.textContent = st === 2 ? (gata ? "o strânge tare" : "se strânge") : TR(e >= 0 ? "mai mare cu" : "mai mică cu") + " " + fmt(Math.abs(e), 1) + " mm"; r.j.style.fontSize = ".85em"; if (expl.textContent !== mesaj) expl.textContent = mesaj;
  });
};
/* Valori naționale: casa de lut și casa de carton */
S.casa6 = (el) => {
  const box = cutie(el, "Simulare: casa care ține răcoarea");
  indemn(box, "O zi de vară, 24 de ore. Trage ora pe grafic și compară temperatura din cele două case. Schimbă apoi grosimea pereților de lut. În care casă ai vrea să stai la amiază? Modelul ține seama numai de pereți, nu și de ferestre sau de acoperiș.");
  const P = panza(box, 640, 470, "Machete ale unei case de lut cu acoperiș de paie și ale unei case de carton, apoi graficul temperaturii pe parcursul unei zile");
  const expl = document.createElement("p"); expl.className = "sim-expl"; expl.setAttribute("aria-live", "polite"); box.appendChild(expl);
  const r = afisaj(box, [["l", "Casa de lut: min. / max."], ["c", "Casa de carton: min. / max."], ["m", "Media zilei: lut / carton"]]);
  const ctl = controale(box, `${rng("h", "Ora", 0, 24, .5, 14)}${rng("x", "Maxima zilei, °C", 26, 40, 1, 36)}${rng("d", "Pereții de lut, cm", 5, 50, 5, 40)}<button class="btn primary" data-k="p">Pornește ziua</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let m = false; g("p").onclick = () => { m = !m; g("p").textContent = m ? "Pauză" : "Pornește ziua"; };
  /* unda zilnică de temperatură într-un perete de lut: la fiecare 10,5 cm scade de 2,7 ori și întârzie cu 3,8 ore */
  const A = () => (+g("x").value - 18) / 2, Tm = () => 18 + A(), af = (h) => Tm() + A() * Math.cos((h - 15) * Math.PI / 12), k = () => g("d").value / 10.5, lut = (h) => Tm() + A() * Math.exp(-k()) * Math.cos((h - 15 - 3.82 * k()) * Math.PI / 12), car = (h) => Tm() + A() * .96 * Math.cos((h - 15.4) * Math.PI / 12);
  const X0 = 60, X1 = 622, Y0 = 428, Y1 = 276, GX = (h) => X0 + (X1 - X0) * h / 24, GY = (v) => Y0 - (Y0 - Y1) * (v - 10) / 32;
  manevre(P, ctl, [{ k: "h", sina: [X0, Y0, X1, Y0], zona: (X, Y) => X > X0 && X < X1 && Y > Y1 && Y < Y0 }, { k: "d", sina: [84, 222, 222, 222], et: () => trad6("pereți de {} cm").replace("{}", g("d").value), ep: "u" }, { apasa: "p", at: () => [284, 28], et: () => (m ? "pauză" : "pornește") }]);
  return bucla(P.c, (dt) => {
    const x = P.x, H = g("h"); if (m) { let v = +H.value; P.hh = Math.abs((P.hh ?? v) - v) > .6 ? v : P.hh ?? v; P.hh += Math.min(dt, .05) * 1.6; if (P.hh >= 24) P.hh = 0; H.value = P.hh; } const h = m ? P.hh : +H.value; ["x", "d"].forEach((q) => { ctl.querySelector(`[data-v="${q}"]`).textContent = g(q).value; }); const mi = Math.floor(h % 1 * 60 / 30) * 30, ora = Math.floor(h) + ":" + (mi ? "30" : "00"); ctl.querySelector('[data-v="h"]').textContent = ora; noapte6(x, 640, 470);
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(8, 8, 624, 230, 14); else x.rect(8, 8, 624, 230); x.clip(); const im = foto("case6"); if (im) x.drawImage(im, 8, 8, 624, 230); const zi = Math.max(0, Math.sin((h - 6) * Math.PI / 12)); x.fillStyle = `rgba(8,16,48,${.62 * (1 - Math.min(1, zi * 2.2))})`; x.fillRect(0, 0, 640, 240); x.fillStyle = `rgba(255,190,70,${.16 * zi})`; x.fillRect(0, 0, 640, 240);
    if (h > 5.6 && h < 18.4) { const u = (h - 6) / 12, X = 30 + 580 * u, Y = 74 - 44 * Math.sin(Math.PI * u); x.save(); x.shadowColor = "#ffd45a"; x.shadowBlur = 30 * DPR; disc(x, X, Y, 14, "#ffe48a"); x.restore(); } else { const u = ((h + 6) % 24) / 12, X = 30 + 580 * u, Y = 74 - 44 * Math.sin(Math.PI * u); disc(x, X, Y, 11, "#e8eefc"); disc(x, X + 5, Y - 3, 9, "rgba(20,30,66,.9)"); } x.restore();
    [[lut(h), 196, "#7ef0b0"], [car(h), 446, "#ff9f43"]].forEach(([v, X, c]) => { cutieR(x, X - 46, 78, 92, 34, 9, "rgba(8,20,50,.88)", c); scris6(x, fmt(v, 0) + " °C", X, 102, c, "center", 20); }); cutieR(x, 286, 170, 88, 34, 9, "rgba(8,20,50,.8)", "#cfe4ff"); scris6(x, fmt(af(h), 0) + " °C", 330, 194, "#cfe4ff", "center", 20); scris6(x, "afară", 330, 164, "#fff", "center", 13);
    for (let v = 10; v <= 40; v += 10) { linie(x, X0, GY(v), X1, GY(v), "rgba(255,255,255,.18)", 1); scris6(x, "" + v, X0 - 14, GY(v) + 4, "#fff", "right", 12); } for (let z = 0; z <= 24; z += 4) { linie(x, GX(z), Y0, GX(z), Y1, "rgba(255,255,255,.18)", 1); scris6(x, z + ":00", GX(z), Y0 + 26, "#fff", z === 24 ? "right" : "center", 12); } scris6(x, "temperatura, °C", 20, 258, "#fff", "left", 13);
    [[af, "#cfe4ff", 2, 1], [car, "#ff9f43", 3.4, 0], [lut, "#7ef0b0", 3.4, 0]].forEach(([f, c, w, p]) => { x.strokeStyle = c; x.lineWidth = w; if (p) x.setLineDash([5, 5]); x.beginPath(); for (let z = 0; z <= 24.01; z += .25) z ? x.lineTo(GX(z), GY(f(z))) : x.moveTo(GX(0), GY(f(0))); x.stroke(); x.setLineDash([]); disc(x, GX(h), GY(f(h)), 5, c); }); linie(x, GX(h), Y0, GX(h), Y1, "rgba(255,209,102,.7)", 1.6);
    scris6(x, "lut", GX(3), GY(lut(3)) - 9, "#7ef0b0", "center", 13); scris6(x, "carton", GX(20.6), GY(car(20.6)) - 9, "#ff9f43", "left", 13);
    const e = (f) => { let a = 99, b = -99; for (let z = 0; z < 24; z += .5) { a = Math.min(a, f(z)); b = Math.max(b, f(z)); } return [a, b]; }, L = e(lut), C = e(car), md = (f) => { let s = 0; for (let z = 0; z < 24; z++) s += f(z); return s / 24; }; r.l.textContent = fmt(L[0], 0) + " / " + fmt(L[1], 0) + " °C"; r.c.textContent = fmt(C[0], 0) + " / " + fmt(C[1], 0) + " °C"; r.m.textContent = fmt(md(lut), 0) + " / " + fmt(md(car), 0) + " °C";
    const q = L[1] - L[0] < 3 ? "În casa de lut temperatura abia se schimbă. Media zilei este aceeași în ambele case, dar viața în ele este foarte diferită!" : L[1] - L[0] < 8 ? "Lutul mai domolește căldura zilei. Pereții groși o fac și mai bine." : "Pereții de lut sunt prea subțiri: casa se încălzește aproape ca aceea de carton."; if (expl.textContent !== q) expl.textContent = q;
  });
};
S.picatura6 = (el) => {
  const box = cutie(el, "Simulare: picătura de cerneală");
  indemn(box, "Alege temperatura apei din fiecare pahar, apoi pune câte o picătură. În care pahar se colorează apa mai repede? Uită-te prin lupă la molecule.");
  const P = panza(box, 640, 380, "Două pahare cu apă în care se răspândește cerneala; sub fiecare, o lupă arată moleculele");
  const r = afisaj(box, [["a", "Apă colorată în paharul 1"], ["b", "Apă colorată în paharul 2"], ["t", "Timpul"]]);
  const ctl = controale(box, `${rng("1", "Paharul 1, °C", 5, 90, 5, 10)}${rng("2", "Paharul 2, °C", 5, 90, 5, 80)}<button class="btn primary" data-k="p">Pune picătura</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const LA = 186, HA = 252, W0 = 23, W1 = 172, Y0 = 84, Y1 = 230, OX = [74, 380], OY = 8, MOL = [0, 1].map(() => Array.from({ length: 11 }, (_, i) => ({ x: Math.random(), y: Math.random(), u: Math.random() * 6, a: Math.random() * PI2, w: i })));
  let D = [[], []], t = 0, merge = false;
  const pune = () => { t = 0; merge = true; D = [0, 1].map(() => Array.from({ length: 420 }, () => { const u = Math.random() * PI2, q = 9 * Math.sqrt(Math.random()); return [98 + q * Math.cos(u), Y0 + 15 + q * Math.sin(u)]; })); };
  g("p").onclick = pune; pune();
  const viteza = (T) => .5 + 3.6 * (T - 5) / 85;       // cât de vioi se mișcă moleculele (schematic)
  manevre(P, ctl, [{ k: "1", sina: [104, 74, 238, 74] }, { k: "2", sina: [410, 74, 544, 74] }, { apasa: "p", at: () => [320, 60], et: "picătura", ep: "j", zona: (X, Y) => Y > 90 && Y < 245 && ((X > 97 && X < 246) || (X > 403 && X < 552)) }]);
  return bucla(P.c, (dt) => {
    const x = P.x, T = [+g("1").value, +g("2").value], pr = [0, 0]; dt = Math.min(dt, .05); noapte6(x, 640, 380); ["1", "2"].forEach((k, i) => (ctl.querySelector(`[data-v="${k}"]`).textContent = T[i])); if (merge && t < 60) t += dt;
    [0, 1].forEach((k) => {
      const v = viteza(T[k]), ox = OX[k], cel = new Set();
      x.save(); x.beginPath(); x.moveTo(ox + W0, OY + Y0); x.lineTo(ox + W1, OY + Y0); x.lineTo(ox + W1, OY + Y1 - 8); x.quadraticCurveTo(ox + W1, OY + Y1 + 4, ox + W1 - 14, OY + Y1 + 5); x.lineTo(ox + W0 + 14, OY + Y1 + 5); x.quadraticCurveTo(ox + W0, OY + Y1 + 4, ox + W0, OY + Y1 - 8); x.closePath(); x.fillStyle = "rgba(120,190,240,.26)"; x.fill(); x.clip();
      const pas = Math.sqrt(dt) * 7.5 * v; D[k].forEach((p) => { if (t < 60) { p[0] += (Math.random() - .5) * 2 * pas; p[1] += (Math.random() - .5) * 2 * pas + dt * .5; if (p[0] < W0 + 3) p[0] = 2 * (W0 + 3) - p[0]; if (p[0] > W1 - 3) p[0] = 2 * (W1 - 3) - p[0]; if (p[1] < Y0 + 3) p[1] = 2 * (Y0 + 3) - p[1]; if (p[1] > Y1) p[1] = 2 * Y1 - p[1]; } cel.add(((p[0] - W0) / 15 | 0) + 20 * ((p[1] - Y0) / 15 | 0)); });
      pr[k] = D[k].length ? Math.min(100, Math.round(cel.size / 96 * 100)) : 0;
      D[k].forEach((p) => { x.fillStyle = "rgba(92,60,235,.11)"; x.beginPath(); x.arc(ox + p[0], OY + p[1], 13, 0, PI2); x.fill(); }); D[k].forEach((p, i) => { if (i % 3 === 0) disc(x, ox + p[0], OY + p[1], 1.9, "rgba(190,170,255,.95)"); }); x.restore();
      x.fillStyle = "rgba(200,232,255,.35)"; x.beginPath(); x.ellipse(ox + (W0 + W1) / 2, OY + Y0, (W1 - W0) / 2, 7, 0, 0, PI2); x.fill();
      const im = foto("pahar6"); if (im) x.drawImage(im, ox, OY, LA, HA); else cutieR(x, ox + W0, OY + 20, W1 - W0, 220, 12, null, "#cfe4ff");
      const cald = T[k] / 90; scris6(x, T[k] + " °C", ox + 98, OY + 52, `rgb(${Math.round(150 + 105 * cald)},${Math.round(205 - 45 * cald)},${Math.round(255 - 165 * cald)})`, "center", 21);
      if (T[k] >= 60) for (let i = 0; i < 3; i++) { x.strokeStyle = `rgba(255,255,255,${.10 + .10 * (T[k] - 60) / 30})`; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); for (let q = 0; q <= 10; q++) { const X = ox + 60 + i * 38 + Math.sin(q * .8 + performance.now() / 500 + i) * 5, Y = OY + 14 - q * 1.6; q ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
      // lupa
      const lx = ox + (k ? 206 : -14), ly = 208, R = 44; linie(x, lx + (k ? -30 : 30), ly + 34, lx + (k ? -52 : 52) * .9, ly + 58, "#8a5a33", 9); disc(x, lx, ly, R + 5, "#c9a24a"); disc(x, lx, ly, R, "#dff1ff"); x.save(); x.beginPath(); x.arc(lx, ly, R, 0, PI2); x.clip();
      MOL[k].forEach((m) => { m.a += (Math.random() - .5) * 5 * dt * v; m.x += Math.cos(m.a) * v * dt * .42; m.y += Math.sin(m.a) * v * dt * .42; m.u += v * dt * (m.w % 2 ? 1.6 : -1.6); if (m.x < 0 || m.x > 1) { m.a = Math.PI - m.a; m.x = Math.max(0, Math.min(1, m.x)); } if (m.y < 0 || m.y > 1) { m.a = -m.a; m.y = Math.max(0, Math.min(1, m.y)); } apa6(x, lx - R + 2 * R * m.x, ly - R + 2 * R * m.y, 8.5, m.u); }); x.restore();
      scris6(x, k ? "paharul 2" : "paharul 1", ox + 98, 284, "#fff", "center", 16);
      cutieR(x, ox + 8, 298, 180, 18, 9, "rgba(255,255,255,.14)"); if (pr[k] > 3) cutieR(x, ox + 8, 298, 1.8 * pr[k], 18, 9, "#8b7bff"); scris6(x, pr[k] + " %", ox + 98, 313, "#fff", "center", 13);
    });
    const d = T[1] - T[0]; scris6(x, d === 0 ? "Aceeași temperatură: apa se colorează la fel." : d > 0 ? "În paharul 2 moleculele se mișcă mai repede." : "În paharul 1 moleculele se mișcă mai repede.", 320, 352, "#ffd166", "center", 16);
    r.a.textContent = pr[0] + " %"; r.b.textContent = pr[1] + " %"; r.t.textContent = fmt(t, 0) + " s";
  });
};

/* ---------- 4.1 Seringa: aerul se comprimă, apa nu ---------- */
S.seringa6 = (el) => {
  const box = cutie(el, "Simulare: ce se poate comprima?");
  indemn(box, "Vârful seringii este astupat. Trage de cursor ca să împingi pistonul și compară aerul cu apa. Punctele arată moleculele, desenate mult mărit.");
  const P = panza(box, 640, 330, "O seringă cu vârful astupat; pistonul se poate împinge dacă în ea este aer, dar nu se mișcă dacă este apă");
  const r = afisaj(box, [["v", "Volumul"], ["d", "Între molecule"], ["c", "Pistonul"]]);
  const ctl = controale(box, `<label>În seringă este <select data-k="s"><option value="0">aer</option><option value="1">apă</option></select></label>${rng("f", "Cât de tare apeși", 0, 100, 1, 0)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const K = .46, MX = (X) => 42 + (X + 90) * K, YT = 40, V0 = 40, M = []; for (let i = 0; i < 40; i++) M.push({ x: Math.random(), y: Math.random(), a: Math.random() * PI2, v: .5 + Math.random() * .6 });
  let com = 0, ts = 0;
  manevre(P, ctl, [{ k: "f", R: 40, at: () => [26 + .9 * (MX(100 + 554 * (g("s").value === "1" ? 0 : +g("f").value / 200)) + 2), 110], rel: (dx) => dx / 1.15 }, { next: "s", at: () => [392, 26], et: "aer sau apă" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, apa = g("s").value === "1", f = +g("f").value / 100, tinta = apa ? 0 : f * .5; dt = Math.min(dt, .05); ts += dt; com += (tinta - com) * (1 - Math.exp(-dt * 9)); noapte6(x, 640, 330); x.save(); x.translate(26, 10); x.scale(.9, .9); ctl.querySelector('[data-v="f"]').textContent = Math.round(f * 100) + " %";
    const LC = 554, cap = 1140, L = LC * (1 - com), dx = cap - L - 766, tr = apa && f > .5 ? Math.sin(ts * 50) * (f - .5) * 1.4 : 0, a = foto("seringa6"), b = foto("piston6"), y = (Y) => YT + (Y - 225) * K;
    const xa = MX(cap - L) + 3, xb = MX(1134), ya = y(293), yb = y(465);
    x.fillStyle = apa ? "rgba(70,160,235,.62)" : "rgba(160,205,255,.10)"; x.fillRect(xa - 16, ya, xb - xa + 16, yb - ya);
    if (a) x.drawImage(a, MX(230), YT, 1020 * K, 310 * K); else cutieR(x, MX(285), ya, xb - MX(285), yb - ya, 6, null, "#cfe4ff");
    // moleculele
    x.save(); x.beginPath(); x.rect(xa, ya, xb - xa, yb - ya); x.clip();
    if (apa) { const nx = 17, ny = 6; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) apa6(x, xa + 9 + i * (xb - xa - 14) / (nx - .5) + (j % 2) * 7 + Math.sin(ts * 5 + i * 2 + j) * 1.6, ya + 8 + j * 12.6 + Math.cos(ts * 5.4 + i + j * 3) * 1.6, 4.6, ts * .9 + i + j); }
    else M.forEach((m) => { m.x += Math.cos(m.a) * m.v * dt * .55 * LC / L; m.y += Math.sin(m.a) * m.v * dt * 1.7; if (m.x < 0 || m.x > 1) { m.a = Math.PI - m.a; m.x = Math.max(0, Math.min(1, m.x)); } if (m.y < 0 || m.y > 1) { m.a = -m.a; m.y = Math.max(0, Math.min(1, m.y)); } const X = xa + 6 + (xb - xa - 12) * m.x, Y = ya + 6 + (yb - ya - 12) * m.y; sfera(x, X - 2.6, Y, 4.4, "#cfe6ff", "#3f7fd0"); sfera(x, X + 2.6, Y, 4.4, "#cfe6ff", "#3f7fd0"); });
    x.restore();
    if (b) { x.drawImage(b, MX(100 + dx) + tr, y(270), 670 * K, 220 * K); if (a) x.drawImage(a, 0, 0, 62, 310, MX(230), YT, 62 * K, 310 * K); } else cutieR(x, xa - 14, ya, 14, yb - ya, 3, "#1b1f27");
    // dopul și forța
    cutieR(x, MX(1226), y(352), 20, 56 * K, 5, "#d9473a", "#7d1c14"); scris6(x, "dop", MX(1226) + 10, y(352) - 9, "#ffb1a6", "center", 13);
    if (f > .01) sageataF(x, MX(108 + dx) - 14 - 46 * f, y(379), MX(108 + dx) - 6, y(379), "#ffd166", 6);
    x.restore();
    // volumul
    const V = V0 * (1 - com); scris6(x, "volumul", 70, 226, "#d6e2f7", "left", 14); cutieR(x, 70, 236, 400, 22, 11, "rgba(255,255,255,.13)"); cutieR(x, 70, 236, 400 * V / V0, 22, 11, apa ? "#3f9fe8" : "#7ee0f5"); scris6(x, fmt(V, 0) + " mL", 486, 254, "#fff", "left", 20);
    scris6(x, apa ? (f > .3 ? "Apa nu se lasă comprimată: moleculele sunt deja foarte aproape." : "Apasă pe piston.") : com > .04 ? "Aerul se comprimă: moleculele lui se apropie." : "Apasă pe piston.", 320, 300, "#ffd166", "center", 16);
    r.v.textContent = fmt(V, 0) + " mL"; r.d.textContent = TR(apa ? "spații foarte mici" : com > .25 ? "spații mai mici" : "spații mari"); r.c.textContent = TR(apa ? "nu se mișcă" : com > .04 ? "se mișcă" : "în repaus"); r.d.style.fontSize = r.c.style.fontSize = ".8em";
  });
};
/* ---------- 4.2 Termometrul de sticlă: imaginea decupată are 116 × 1205 px; 0 °C este la 985,8 px de sus, un grad are 7,113 px ---------- */
function termom6(x, cx, jos, h, T, taie) {          // cx: axa tubului; jos: marginea de jos; h: înălțimea; taie: sub această linie nu se vede
  const k = h / 1205, X = cx - 58 * k, Y = jos - h, sy = Math.max(190, Math.min(1090, 985.8 - 7.113 * T)), g = Math.max(3.2, 11 * k), im = foto("termo6");
  x.save(); if (taie) { x.beginPath(); x.rect(cx - 60, Y - 5, 120, taie - Y + 5); x.clip(); }
  x.fillStyle = "#e0262b"; x.fillRect(cx - g / 2, Y + sy * k, g, (1112 - sy) * k); disc(x, cx, Y + 1147 * k, 46 * k, "#d01f25"); if (im) x.drawImage(im, X, Y, 116 * k, h); x.restore();
  return (t) => Y + (985.8 - 7.113 * t) * k;
}
const CORP6 = [["gheata6", 0, 183, 231, 0], ["robinet6", 15, 190, 251, 0], ["clasa6", 21, 232, 250, 0], ["ceai6", 65, 172, 262, 172], ["fierbe6", 100, 190, 237, 0]];
S.termo6 = (el) => {
  const box = cutie(el, "Simulare: măsoară temperatura");
  indemn(box, "Alege corpul. Privește cum lichidul din termometru urcă sau coboară și citește temperatura numai după ce se oprește.");
  const P = panza(box, 640, 400, "Un termometru pus într-un corp la alegere; alături, același termometru mărit, cu scara de la minus 10 la 110 grade Celsius");
  const r = afisaj(box, [["c", "Termometrul arată"], ["k", "În kelvini"], ["s", "Starea"]]);
  const ctl = controale(box, `<label>Măsoară <select data-k="b"><option value="0">apa cu gheață</option><option value="1">apa de la robinet</option><option value="2" selected>aerul din clasă</option><option value="3">ceaiul fierbinte</option><option value="4">apa care fierbe</option></select></label>`), sel = ctl.querySelector("select");
  let T = 2;
  manevre(P, ctl, [{ next: "b", at: () => [40, 40], et: "alt corp", zona: (X, Y) => X > 16 && X < 396 && Y > 16 && Y < 326 }, { dir: "v", at: () => [604, 12 + (985.8 - 7.113 * CORP6[+sel.value][1]) * 340 / 1205], muta: (X, Y) => { const t = (985.8 - (Y - 12) * 1205 / 340) / 7.113; let b = 0; CORP6.forEach((q, i) => { if (Math.abs(q[1] - t) < Math.abs(CORP6[b][1] - t)) b = i; }); sel.value = b; } }]);
  return bucla(P.c, (dt) => {
    const x = P.x, C = CORP6[+sel.value], d = C[1] - T, gata = Math.abs(d) < .4; dt = Math.min(dt, .05); T += d * (1 - Math.exp(-dt * .9)); noapte6(x, 640, 400);
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(16, 16, 380, 310, 14); else x.rect(16, 16, 380, 310); x.clip(); const im = foto(C[0]); if (im) x.drawImage(im, 16, 16, 380, 310); termom6(x, 16 + C[2], 16 + C[3], 226, T, C[4] ? 16 + C[4] : 0); x.restore();
    const Y = termom6(x, 500, 352, 340, T); for (let t = -10; t <= 110; t += 2) { const m = t % 10 === 0; linie(x, 510, Y(t), m ? 523 : 516, Y(t), "#dfe8fb", m ? 1.8 : 1); if (t % 20 === 0) scris6(x, String(t).replace("-", "−"), 528, Y(t) + 5, "#fff", "left", 13); } scris6(x, "°C", 528, Y(110) - 14, "#ffd166", "left", 15);
    linieF(x, 466, Y(T), 494, Y(T), "#ffd166", 2.5); scris6(x, fmt(T, 0) + " °C", 460, Y(T) + 7, "#ffd166", "right", 19);
    scris6(x, gata ? "Lichidul s-a oprit: termometrul și corpul au aceeași temperatură." : d > 0 ? "Termometrul primește căldură, iar lichidul urcă. Mai așteaptă!" : "Termometrul cedează căldură, iar lichidul coboară. Mai așteaptă!", 320, 380, gata ? "#7ef0b0" : "#ffd166", "center", 15.5);
    r.c.textContent = fmt(T, 0) + " °C"; r.k.textContent = fmt(T + 273.15, 0) + " K"; r.s.textContent = TR(gata ? "echilibru termic" : "încă se schimbă"); r.s.style.fontSize = ".8em";
  });
};

/* ---------- 4.2 Laptele fierbinte în vasul cu apă rece: echilibrul termic ---------- */
S.echilibru6 = (el) => {
  const box = cutie(el, "Simulare: laptele se răcește în apă");
  indemn(box, "Schimbă temperaturile și cantitatea de apă, apoi urmărește termometrele și graficul. Unde se întâlnesc cele două linii? Căldura cedată aerului nu este luată în calcul.");
  const P = panza(box, 640, 372, "O cană de metal cu lapte fierbinte într-un vas cu apă rece, cu câte un termometru; alături, graficul celor două temperaturi");
  const r = afisaj(box, [["l", "Laptele"], ["a", "Apa"], ["t", "Timpul"]]);
  const ctl = controale(box, `${rng("l", "Laptele, °C", 40, 90, 5, 80)}${rng("a", "Apa, °C", 5, 40, 5, 10)}${rng("m", "Apă, de câte ori mai multă decât lapte", 1, 5, 1, 2)}<button class="btn primary" data-k="p">Repetă</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t = 0; ["l", "a", "m"].forEach((k) => g(k).addEventListener("input", () => { t = 0; })); g("p").onclick = () => { t = 0; };
  const X0 = 418, X1 = 618, Y0 = 268, Y1 = 48, GX = (m) => X0 + (X1 - X0) * m / 20, GY = (T) => Y0 - (Y0 - Y1) * T / 100;
  manevre(P, ctl, [{ k: "l", sina: [434, GY(40), 434, GY(90)], et: "laptele" }, { k: "a", sina: [434, GY(5), 434, GY(40)], et: "apa" }, { k: "m", sina: [40, 318, 190, 318], et: () => TR("apă") + " × " + g("m").value, el: [204, 323, "left"] }, { apasa: "p", at: () => [598, 66], et: "repetă", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, L = +g("l").value, A = +g("a").value, m = +g("m").value, F = (L + m * A) / (1 + m), q = (z) => Math.exp(-z / 3.2), TL = (z) => F + (L - F) * q(z), TA = (z) => F + (A - F) * q(z);
    t = Math.min(20, t + Math.min(dt, .05) * 2.2); ["l", "a", "m"].forEach((k) => { ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value; });
    const a = TL(t), b = TA(t), d = a - b, gata = Math.abs(d) < 1; noapte6(x, 640, 372);
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(14, 16, 340, 284, 14); else x.rect(14, 16, 340, 284); x.clip(); const im = foto("lapte6"); if (im) x.drawImage(im, 14, 16, 340, 284);
    if (!gata) { const gr = 3 + Math.min(1, Math.abs(d) / 60) * 6, s = d > 0 ? 1 : -1, u = 6 * Math.sin(performance.now() / 260); [[118, -1], [252, 1]].forEach(([c, e]) => { const p = c + e * (s > 0 ? 2 : 40) + e * s * u * .5, z = p + e * s * 34; sageataF(x, p, 236, z, 236, "#ff9f43", gr); }); }
    termom6(x, 14 + 168, 16 + 182, 176, a, 16 + 104); termom6(x, 14 + 274, 16 + 216, 176, b); x.restore();
    scris6(x, "laptele", 74, 44, "#ffc48a", "center", 14); scris6(x, fmt(a, 0) + " °C", 74, 66, "#ffc48a", "center", 19); scris6(x, "apa", 74, 266, "#a5dcff", "center", 14); scris6(x, fmt(b, 0) + " °C", 74, 288, "#a5dcff", "center", 19);
    // graficul
    for (let T = 0; T <= 100; T += 20) { linie(x, X0, GY(T), X1, GY(T), "rgba(255,255,255,.16)", 1); scris6(x, "" + T, X0 - 7, GY(T) + 4, "#d6e2f7", "right", 12); } for (let z = 0; z <= 20; z += 5) { linie(x, GX(z), Y0, GX(z), Y1, "rgba(255,255,255,.16)", 1); scris6(x, "" + z, GX(z), Y0 + 17, "#d6e2f7", "center", 12); }
    scris6(x, "temperatura, °C", X0 - 24, 32, "#fff", "left", 13); scris6(x, "timpul, min", X1, Y0 + 34, "#fff", "right", 13);
    [[TL, "#ff9f43"], [TA, "#5ac8ff"]].forEach(([f, c]) => { x.strokeStyle = c; x.lineWidth = 3.5; x.lineJoin = "round"; x.beginPath(); for (let z = 0; z <= t + .001; z += .1) z ? x.lineTo(GX(z), GY(f(z))) : x.moveTo(GX(0), GY(f(0))); x.stroke(); disc(x, GX(t), GY(f(t)), 5, c); });
    scris6(x, gata ? "Echilibru termic: temperatura este aceeași." : d > 0 ? "Căldura trece de la lapte la apă." : "Căldura trece de la apă la lapte.", 320, 346, gata ? "#7ef0b0" : "#ffd166", "center", 17);
    r.l.textContent = fmt(a, 0) + " °C"; r.a.textContent = fmt(b, 0) + " °C"; r.t.textContent = fmt(t, 0) + " min";
  });
};
/* ---------- 4.3 Lucrarea de laborator: apa care se răcește ---------- */
const TAB6 = (l1, l2, n) => `<div class="scroll"><table class="tab lab6"><tbody><tr><th>${l1}</th>${Array.from({ length: n }, (_, i) => `<td>${2 * i}</td>`).join("")}</tr><tr><th>${l2}</th>${Array.from({ length: n }, () => "<td>—</td>").join("")}</tr></tbody></table></div>`;
/* axele graficului temperatura (0–100 °C) în funcție de timp (0–20 min) */
function axe6(x, X0, X1, Y0, Y1, cul = "#fff") {
  const GX = (m) => X0 + (X1 - X0) * m / 20, GY = (T) => Y0 - (Y0 - Y1) * T / 100;
  for (let T = 0; T <= 100; T += 20) { linie(x, X0, GY(T), X1, GY(T), "rgba(255,255,255,.18)", 1); scris6(x, "" + T, X0 - 6, GY(T) + 4, cul, "right", 12); }
  for (let z = 0; z <= 20; z += 4) { linie(x, GX(z), Y0, GX(z), Y1, "rgba(255,255,255,.18)", 1); scris6(x, "" + z, GX(z), Y0 + 17, cul, "center", 12); }
  scris6(x, "temperatura, °C", X0 - 24, Y1 - 14, cul, "left", 13); scris6(x, "timpul, min", X1, Y0 + 34, cul, "right", 13); return [GX, GY];
}
S.racire6 = (el) => {
  const box = cutie(el, "Laborator virtual: apa se răcește");
  indemn(box, "Apa se răcește, iar la fiecare 2 minute valoarea trece în tabel și pe grafic. O secundă pe ecran înseamnă un minut. Pune apoi capacul și repetă: ce se schimbă?");
  const P = panza(box, 640, 372, "Stativ cu termometru într-un vas cu apă fierbinte și un cronometru; alături, graficul temperaturii în funcție de timp");
  const tb = document.createElement("div"); tb.innerHTML = TAB6("Timpul, min", "Temperatura, °C", 11); box.appendChild(tb); const td = [...tb.querySelectorAll("tr:nth-child(2) td")];
  const r = afisaj(box, [["t", "Timpul"], ["T", "Temperatura apei"], ["d", "Primele 4 min / ultimele 4 min"]]);
  const ctl = controale(box, `${rng("o", "La început, °C", 60, 90, 5, 80)}${rng("c", "În clasă, °C", 10, 30, 5, 20)}<label>Vasul este <select data-k="k"><option value="0">fără capac</option><option value="1">cu capac</option></select></label><button class="btn primary" data-k="p">Pauză</button><button class="btn alt" data-k="z">De la capăt</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let t = 0, merge = true, vechi = null; const M = [];
  const T = (z) => { const c = +g("c").value; return c + (+g("o").value - c) * Math.exp(-z / (g("k").value === "1" ? 26 : 14)); };
  const nou = () => { t = 0; merge = true; M.length = 0; td.forEach((e) => { e.textContent = "—"; }); g("p").textContent = TR("Pauză"); };
  ["o", "c"].forEach((k) => g(k).addEventListener("input", () => { vechi = null; nou(); })); g("k").addEventListener("change", () => { vechi = M.length > 5 ? M.slice() : null; nou(); });
  g("z").onclick = nou; g("p").onclick = () => { if (t >= 20) return nou(); merge = !merge; g("p").textContent = TR(merge ? "Pauză" : "Pornește"); };
  const k = .405, ox = 8, oy = 18, X = (a) => ox + a * k, Y = (a) => oy + a * k;
  manevre(P, ctl, [{ k: "o", sina: [434, 262 - 2.04 * 60, 434, 262 - 2.04 * 90] }, { k: "c", sina: [608, 262 - 20.4, 608, 262 - 61.2] }, { next: "k", at: () => [X(360), Y(385)], et: "capacul" }, { apasa: "p", at: () => [X(789), Y(630)], et: "cronometrul", ep: "u" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; if (merge) t = Math.min(20, t + Math.min(dt, .05)); while (M.length <= 10 && 2 * M.length <= t + 1e-6) { td[M.length].textContent = fmt(T(2 * M.length), 0); M.push(T(2 * M.length)); }
    ["o", "c"].forEach((q) => { ctl.querySelector(`[data-v="${q}"]`).textContent = g(q).value; }); const a = T(t); noapte6(x, 640, 372);
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(ox, oy, 900 * k, 828 * k, 14); else x.rect(ox, oy, 900 * k, 828 * k); x.clip(); const im = foto("montaj6"); if (im) x.drawImage(im, ox, oy, 900 * k, 828 * k);
    const ys = 610 - 4.2 * a; x.fillStyle = "#e0262b"; const bar = (u, v) => { if (v > u) x.fillRect(X(350) - 1.6, Y(u), 3.2, (v - u) * k); }; bar(Math.min(ys, 208), 208); bar(Math.max(ys, 267), 640);
    if (g("k").value === "1") { x.fillStyle = "#c9a26b"; x.strokeStyle = "#7a5a30"; x.lineWidth = 1.5; [[222, 338], [362, 498]].forEach(([u, v]) => { x.beginPath(); x.rect(X(u), Y(408), (v - u) * k, 20 * k); x.fill(); x.stroke(); }); }
    const u = t * PI2 / 20 - Math.PI / 2; linie(x, X(789), Y(712), X(789) + 21 * Math.cos(u), Y(712) + 21 * Math.sin(u), "#c1121f", 2.4); disc(x, X(789), Y(712), 3, "#1b2438"); x.restore();
    scris6(x, fmt(a, 0) + " °C", X(395), Y(Math.max(ys, 290)) + 6, "#ffd166", "left", 20);
    const [GX, GY] = axe6(x, 420, 622, 262, 58);
    linie(x, GX(0), GY(+g("c").value), GX(20), GY(+g("c").value), "#7ef0b0", 1.6, true);
    if (vechi) { x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 2.5; x.setLineDash([5, 5]); x.beginPath(); vechi.forEach((v, i) => (i ? x.lineTo(GX(2 * i), GY(v)) : x.moveTo(GX(0), GY(v)))); x.stroke(); x.setLineDash([]); }
    x.strokeStyle = "#ff9f43"; x.lineWidth = 3.4; x.beginPath(); for (let z = 0; z <= t + .001; z += .2) z ? x.lineTo(GX(z), GY(T(z))) : x.moveTo(GX(0), GY(T(0))); x.stroke(); M.forEach((v, i) => disc(x, GX(2 * i), GY(v), 4.5, "#ffd166"));
    scris6(x, "linia verde: temperatura clasei", 522, 318, "#7ef0b0", "center", 13); scris6(x, t < 20 ? "Răcirea este tot mai lentă." : "Gata! Citește tabelul.", 522, 346, "#ffd166", "center", 16);
    r.t.textContent = fmt(t, 0) + " min"; r.T.textContent = fmt(a, 0) + " °C"; r.d.textContent = (M.length > 2 ? fmt(Math.round(M[0]) - Math.round(M[2]), 0) : "…") + " °C / " + (M.length > 10 ? fmt(Math.round(M[8]) - Math.round(M[10]), 0) : "…") + " °C"; r.d.style.fontSize = ".85em";
  });
};

/* ---------- 4.3 Caietul de laborator: datele măsurate de elev ---------- */
S.caiet6 = (el) => {
  const box = cutie(el, "Caietul tău de laborator");
  indemn(box, "Scrie aici temperaturile măsurate de tine. Graficul se desenează singur, iar datele rămân salvate în acest browser.");
  const st = window.FIZ8 ? window.FIZ8.lab("caiet-4-3") : {}; if (!Array.isArray(st.T)) st.T = Array(11).fill("");
  const tb = document.createElement("div"); tb.className = "cai6"; tb.innerHTML = Array.from({ length: 11 }, (_, i) => `<label><span>${2 * i} min</span><input inputmode="decimal" autocomplete="off" data-i="${i}" aria-label="${2 * i} min, °C"></label>`).join(""); box.appendChild(tb);
  const P = panza(box, 640, 340, "Graficul temperaturii măsurate de elev, în funcție de timp");
  const r = afisaj(box, [["a", "Scăderea în primele 4 minute"], ["b", "Scăderea în ultimele 4 minute"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="g">Golește tabelul</button>`), I = [...tb.querySelectorAll("input")], nr = (s) => { const v = parseFloat(String(s).replace(",", ".").replace("−", "-")); return isFinite(v) && v >= 0 && v <= 100 ? v : null; };
  I.forEach((e, i) => { e.value = st.T[i]; e.oninput = () => { st.T[i] = e.value; e.classList.toggle("rau", e.value.trim() !== "" && nr(e.value) == null); if (window.FIZ8) window.FIZ8.salveaza(); }; });
  ctl.querySelector("button").onclick = () => { I.forEach((e, i) => { e.value = st.T[i] = ""; e.classList.remove("rau"); }); if (window.FIZ8) window.FIZ8.salveaza(); };
  const pune = (i, Y) => { I[i].value = "" + Math.max(0, Math.min(100, Math.round((280 - Y) / 2.36))); I[i].oninput(); };       // punctele se pot așeza direct pe grafic
  manevre(P, ctl, [{ fara: 1, dir: "v", zona: (X, Y) => X > 60 && X < 616 && Y > 30 && Y < 292, start: (X) => Math.max(0, Math.min(10, Math.round((X - 70) / 53.6))), muta: (X, Y, a) => pune(a.o, Y), apasa: (X, Y) => pune(Math.max(0, Math.min(10, Math.round((X - 70) / 53.6))), Y) }], "Poți așeza valorile și direct în desen: apasă sau trage pe grafic, cu mouse-ul ori cu degetul.");
  return bucla(P.c, () => {
    const x = P.x, V = st.T.map(nr); noapte6(x, 640, 340); const [GX, GY] = axe6(x, 70, 606, 280, 44), p = V.map((v, i) => [2 * i, v]).filter((q) => q[1] != null);
    if (p.length > 1) { x.strokeStyle = "#ff9f43"; x.lineWidth = 3.4; x.lineJoin = "round"; x.beginPath(); p.forEach(([z, v], i) => (i ? x.lineTo(GX(z), GY(v)) : x.moveTo(GX(z), GY(v)))); x.stroke(); } p.forEach(([z, v]) => disc(x, GX(z), GY(v), 6, "#ffd166"));
    if (!p.length) scris6(x, "Scrie prima temperatură în tabel.", 338, 160, "#ffd166", "center", 18);
    const d = (a, b) => (V[a] != null && V[b] != null ? fmt(V[a] - V[b], 1) + " °C" : "—"); r.a.textContent = d(0, 2); r.b.textContent = d(8, 10);
  });
};

/* ---------- 4.4 Pirometrul cu cadran: trei bare de 1 m se alungesc diferit ---------- */
S.pirometru6 = (el) => {
  const box = cutie(el, "Simulare: care bară se alungește mai mult?");
  indemn(box, "Încălzește cele trei bare de câte 1 m și urmărește acele. Alungirea este desenată mult mărită; numerele sunt cele reale.");
  const P = panza(box, 640, 380, "Trei bare metalice încălzite cu flăcări; fiecare împinge un ac pe un cadran cu milimetri");
  const r = afisaj(box, [["a", "Aluminiu"], ["c", "Cupru"], ["f", "Oțel"]]);
  const ctl = controale(box, `${rng("d", "Cu câte grade se încălzesc", 0, 100, 5, 60)}`), g = ctl.querySelector('[data-k="d"]');
  const B = [["aluminiu", 2.4, ["#f4f7fb", "#aeb9c8", "#6f7b8c"]], ["cupru", 1.7, ["#ffd2ac", "#d07a43", "#80401b"]], ["oțel", 1.2, ["#d6dce4", "#7f8a99", "#434c59"]]]; let D = 0, ts = 0;
  manevre(P, ctl, [{ k: "d", sina: [622, 330, 622, 46] }]);
  return bucla(P.c, (dt) => {
    const x = P.x, z = +g.value; ts += dt; D += (z - D) * (1 - Math.exp(-dt * 2.2)); ctl.querySelector('[data-v="d"]').textContent = z + " °C"; noapte6(x, 640, 380);
    B.forEach(([n, al, cu], i) => {
      const y = 74 + i * 104, L = al * D / 100, x0 = 60, x1 = 440 + L * 16;
      for (let q = 0; q < 6; q++) { const fx = 120 + q * 54, h = (10 + 24 * D / 100) * (.88 + .12 * Math.sin(ts * 9 + q * 1.7 + i)), G = x.createLinearGradient(0, y + 46, 0, y + 46 - h); G.addColorStop(0, "rgba(60,130,255,.85)"); G.addColorStop(.35, "rgba(255,170,50,.9)"); G.addColorStop(1, "rgba(255,240,150,.05)"); if (z > 0 || D > 1) { x.fillStyle = G; x.beginPath(); x.moveTo(fx - 7, y + 46); x.quadraticCurveTo(fx - 9, y + 46 - h * .5, fx, y + 46 - h); x.quadraticCurveTo(fx + 9, y + 46 - h * .5, fx + 7, y + 46); x.fill(); } cutieR(x, fx - 6, y + 46, 12, 8, 2, "#59606c"); }
      cutieR(x, x0 - 20, y - 18, 20, 74, 4, "#3a4454", "#8793a6"); cutieR(x, 404, y + 9, 16, 47, 3, "#3a4454", "#8793a6");
      const G = x.createLinearGradient(0, y - 9, 0, y + 9); G.addColorStop(0, cu[1]); G.addColorStop(.3, cu[0]); G.addColorStop(1, cu[2]); cutieR(x, x0, y - 9, x1 - x0, 18, 5, G); if (D > 5) { x.fillStyle = `rgba(255,70,20,${.16 * D / 100})`; x.fillRect(x0 + 2, y - 8, x1 - x0 - 4, 16); }
      // cadranul, de la 0 la 3 mm
      const cx = 548, cy = y + 30, R = 52, U = (m) => Math.PI + m / 3 * Math.PI; x.beginPath(); x.arc(cx, cy, R + 7, Math.PI, 0); x.closePath(); x.fillStyle = "#f4f7fb"; x.fill(); x.strokeStyle = "#c9a24a"; x.lineWidth = 4; x.stroke();
      for (let m = 0; m <= 30; m += 2) { const u = U(m / 10), e = m % 10 === 0; linie(x, cx + R * Math.cos(u), cy + R * Math.sin(u), cx + (R - (e ? 11 : 6)) * Math.cos(u), cy + (R - (e ? 11 : 6)) * Math.sin(u), "#1b2438", e ? 2.2 : 1.2); if (e) { x.fillStyle = "#1b2438"; x.font = "800 12px Inter, sans-serif"; x.textAlign = "center"; x.fillText("" + m / 10, cx + (R - 20) * Math.cos(u), cy + (R - 20) * Math.sin(u) + (m === 0 || m === 30 ? -1 : 5)); } }
      linie(x, cx, cy, cx + (R - 5) * Math.cos(U(L)), cy + (R - 5) * Math.sin(U(L)), "#d6262b", 3); disc(x, cx, cy, 5, "#1b2438"); linie(x, x1, y, cx - 62, y, "#aeb9c8", 3);
      scris6(x, n, x0 + 6, y - 18, "#fff", "left", 15); scris6(x, fx(L, 1) + " mm", 372, y - 18, "#ffd166", "right", 16);
    });
    scris6(x, D < 1 ? "Barele sunt reci și au aceeași lungime." : "Aluminiul se dilată cel mai mult, iar oțelul cel mai puțin.", 320, 366, "#ffd166", "center", 16);
    r.a.textContent = "+" + fx(2.4 * D / 100, 1) + " mm"; r.c.textContent = "+" + fx(1.7 * D / 100, 1) + " mm"; r.f.textContent = "+" + fx(1.2 * D / 100, 1) + " mm";
  });
};

/* densitatea apei între 0 și 100 °C (kg/m³) */
const roA6 = (T) => 999.97 * (1 - (T + 288.9414) / (508929.2 * (T + 68.12963)) * (T - 3.9863) ** 2);
/* ---------- 4.4 Lichidele se dilată diferit ---------- */
S.balon6 = (el) => {
  const box = cutie(el, "Simulare: lichidele se dilată");
  indemn(box, "Mută cursorul: vasul mare se umple cu apă tot mai caldă, iar lichidul din baloane se încălzește. Care urcă mai sus prin tub?");
  const P = panza(box, 640, 400, "Două baloane de sticlă cu tub, unul cu apă și altul cu alt lichid, într-un vas cu apă caldă, și un termometru");
  const r = afisaj(box, [["T", "Temperatura"], ["a", "Apa din balon"], ["b", "Al doilea lichid"]]);
  const ctl = controale(box, `<label>Al doilea lichid <select data-k="l"><option value="0">ulei vegetal</option><option value="1">alcool</option></select></label>${rng("t", "Temperatura, °C", 20, 70, 1, 60)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let T = 20; const V0 = 250, k = .32;
  const balon = (x, X, Y, c, dV) => {        // X, Y: colțul imaginii; dV: creșterea volumului, în mL
    const q = (a) => X + a * k, w = (a) => Y + a * k, niv = 325 - 305 * dV / 15; x.save(); x.beginPath(); x.moveTo(q(150), w(466)); x.lineTo(q(270), w(466)); x.lineTo(q(270), w(620)); x.quadraticCurveTo(q(272), w(676), q(310), w(698)); x.arc(q(210), w(850), 183 * k, -.98, Math.PI + .98); x.quadraticCurveTo(q(148), w(676), q(150), w(620)); x.closePath(); x.globalAlpha = .8; x.fillStyle = c; x.fill(); x.fillRect(q(200), w(niv), 20 * k, (470 - niv) * k); x.restore();
    const im = foto("balon6"); if (im) x.drawImage(im, X, Y, 420 * k, 1050 * k); return w(niv);
  };
  manevre(P, ctl, [{ k: "t", sina: [500, 16 + (985.8 - 7.113 * 20) * 336 / 1205, 500, 16 + (985.8 - 7.113 * 70) * 336 / 1205] }, { next: "l", at: () => [410, 40], et: "alt lichid", ep: "j" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, z = +g("t").value, al = g("l").value === "1"; T += (z - T) * (1 - Math.exp(-dt * 1.4)); ctl.querySelector('[data-v="t"]').textContent = z; noapte6(x, 640, 400);
    const a = V0 * (roA6(20) / roA6(T) - 1), b = V0 * (al ? .0011 : .0007) * (T - 20), f = (T - 20) / 50;
    const ya = balon(x, 62, 6, "#2f7fe0", a), yb = balon(x, 262, 6, al ? "#c2356b" : "#e3b32c", b);
    // vasul cu apă caldă
    const G = x.createLinearGradient(0, 232, 0, 356); G.addColorStop(0, `rgba(${Math.round(120 + 110 * f)},${Math.round(190 - 60 * f)},${Math.round(240 - 130 * f)},.30)`); G.addColorStop(1, `rgba(${Math.round(90 + 130 * f)},${Math.round(160 - 60 * f)},${Math.round(230 - 140 * f)},.42)`); cutieR(x, 34, 236, 440, 122, 12, G); x.strokeStyle = "rgba(225,240,255,.75)"; x.lineWidth = 3; x.beginPath(); x.moveTo(34, 206); x.lineTo(34, 346); x.quadraticCurveTo(34, 358, 46, 358); x.lineTo(462, 358); x.quadraticCurveTo(474, 358, 474, 346); x.lineTo(474, 206); x.stroke();
    [[ya, 62, "#9cc8ff", a], [yb, 262, al ? "#ff9dc0" : "#ffe08a", b]].forEach(([Y, X, c, v]) => { linieF(x, X + 74, Y, X + 90, Y, c, 2.5); scris6(x, "+" + fx(Math.max(0, v), 1) + " mL", X + 94, Y + 5, c, "left", 15); });
    scris6(x, "apă", 62 + 67, 352, "#fff", "center", 15); scris6(x, al ? "alcool" : "ulei", 262 + 67, 352, "#fff", "center", 15);
    const Yt = termom6(x, 520, 352, 336, T); for (let t = 0; t <= 100; t += 10) { linie(x, 530, Yt(t), 542, Yt(t), "#dfe8fb", 1.6); if (t % 20 === 0) scris6(x, "" + t, 548, Yt(t) + 5, "#fff", "left", 13); } scris6(x, fmt(T, 0) + " °C", 580, Yt(T) + 6, "#ffd166", "left", 17);
    scris6(x, T < 22 ? "Lichidele sunt la 20 °C." : al ? "Alcoolul se dilată mai mult decât apa." : "Uleiul se dilată mai mult decât apa.", 320, 386, "#ffd166", "center", 16);
    r.T.textContent = fmt(T, 0) + " °C"; r.a.textContent = "+" + fx(Math.max(0, a), 1) + " mL"; r.b.textContent = "+" + fx(Math.max(0, b), 1) + " mL";
  });
};

/* ---------- 4.4 Anomalia apei: volumul unui kilogram de apă între 0 și 10 °C ---------- */
S.anomalie6 = (el) => {
  const box = cutie(el, "Simulare: ciudățenia apei");
  indemn(box, "Răcește apa de la 10 °C spre 0 °C. Când încetează să se micșoreze? Schimbarea de volum din vas este desenată mult mărită.");
  const P = panza(box, 640, 360, "Un vas cu un kilogram de apă și graficul volumului în funcție de temperatură, cu minimul la 4 grade Celsius");
  const r = afisaj(box, [["T", "Temperatura"], ["v", "Volumul"], ["s", "Dacă o răcești mai departe"]]);
  const ctl = controale(box, `${rng("t", "Temperatura, °C", 0, 10, .5, 9)}`), g = ctl.querySelector('[data-k="t"]'); let T = 10;
  const V = (t) => 1e6 / roA6(t), X0 = 344, X1 = 614, Y0 = 268, Y1 = 58, GX = (t) => X0 + (X1 - X0) * t / 10, GY = (v) => Y0 - (Y0 - Y1) * (v - 1000) / .32;
  manevre(P, ctl, [{ k: "t", R: 34, at: () => [GX(+g.value), GY(V(+g.value))], pune: (X) => 10 * (X - X0) / (X1 - X0) }]);
  return bucla(P.c, (dt) => {
    const x = P.x, z = +g.value; T += (z - T) * (1 - Math.exp(-dt * 3)); ctl.querySelector('[data-v="t"]').textContent = fmt(z, 1); noapte6(x, 640, 360); const v = V(T), e = (v - 1000) / .32, yn = 160 - 70 * e, ox = 50, oy = 40, s = .92;
    x.save(); x.beginPath(); x.moveTo(ox + 23 * s, yn); x.lineTo(ox + 172 * s, yn); x.lineTo(ox + 172 * s, oy + 222 * s); x.quadraticCurveTo(ox + 172 * s, oy + 234 * s, ox + 158 * s, oy + 235 * s); x.lineTo(ox + 37 * s, oy + 235 * s); x.quadraticCurveTo(ox + 23 * s, oy + 234 * s, ox + 23 * s, oy + 222 * s); x.closePath(); x.fillStyle = "rgba(70,160,235,.55)"; x.fill(); x.restore();
    const im = foto("pahar6"); if (im) x.drawImage(im, ox, oy, 186 * s, 252 * s); const y4 = 160 - 70 * (V(4) - 1000) / .32; linie(x, ox + 14, y4, ox + 170, y4, "#7ef0b0", 2, true); scris6(x, "la 4 °C", ox + 176, y4 + 5, "#7ef0b0", "left", 13); scris6(x, fmt(T, 1) + " °C", ox + 90, 232, "#fff", "center", 20); scris6(x, "1 kg de apă", ox + 90, 296, "#d6e2f7", "center", 14);
    for (let t = 0; t <= 10; t += 2) { linie(x, GX(t), Y0, GX(t), Y1, "rgba(255,255,255,.18)", 1); scris6(x, "" + t, GX(t), Y0 + 17, "#fff", "center", 12); } for (let w = 0; w <= 3; w++) { linie(x, X0, GY(1000 + w / 10), X1, GY(1000 + w / 10), "rgba(255,255,255,.18)", 1); scris6(x, fmt(1000 + w / 10, 1), X0 - 6, GY(1000 + w / 10) + 4, "#fff", "right", 12); }
    scris6(x, "volumul, mL", X0 - 44, 38, "#fff", "left", 13); scris6(x, "temperatura, °C", X1, Y0 + 34, "#fff", "right", 13);
    x.strokeStyle = "#5ac8ff"; x.lineWidth = 3.5; x.beginPath(); for (let t = 0; t <= 10.01; t += .1) t ? x.lineTo(GX(t), GY(V(t))) : x.moveTo(GX(0), GY(V(0))); x.stroke(); linie(x, GX(4), Y0, GX(4), GY(V(4)), "#7ef0b0", 2, true); disc(x, GX(T), GY(v), 8, "#ffd166");
    const q = T > 4.3 ? 1 : T < 3.7 ? -1 : 0; scris6(x, q > 0 ? "Aici apa este obișnuită: răcită, se contractă." : q < 0 ? "Aici apa este ciudată: răcită, se dilată!" : "La 4 °C apa ocupă cel mai puțin loc.", 320, 340, q ? "#ffd166" : "#7ef0b0", "center", 17);
    r.T.textContent = fmt(T, 1) + " °C"; r.v.textContent = fmt(v, 2) + " mL"; r.s.textContent = TR(q > 0 ? "se contractă" : "se dilată"); r.s.style.fontSize = ".8em";
  });
};
/* ---------- 4.5 Termometrul din sticlă, cu scară inventată ---------- */
S.scara6 = (el) => {
  const box = cutie(el, "Simulare: inventează-ți scara");
  indemn(box, "Alege ce număr scrie scara ta la 0 °C și la 100 °C, apoi schimbă temperatura din jurul sticlei. În stânga sunt gradele Celsius, în dreapta gradele tale.");
  const P = panza(box, 640, 420, "Un termometru făcut din sticlă de plastic și pai; pe carton sunt două scări, în grade Celsius și în grade inventate");
  const r = afisaj(box, [["c", "Temperatura"], ["m", "Pe scara ta"], ["g", "1 °C înseamnă"]]);
  const ctl = controale(box, `${rng("t", "Temperatura, °C", 10, 40, 1, 28)}<label>Scara <select data-k="s"><option value="0">inventată</option><option value="1">Fahrenheit</option></select></label>${rng("a", "Numărul la 0 °C", 0, 50, 5, 10)}${rng("b", "Numărul la 100 °C", 60, 300, 10, 60)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let T = 20;
  const k = .92, ox = 200, oy = 0, X = (a) => ox + (a - 545) * k, Y = (a) => oy + (a - 28) * k, NV = (t) => 300 - (t - 10) * 5.4;
  g("s").addEventListener("change", () => { const f = g("s").value === "1"; ["a", "b"].forEach((q) => { g(q).disabled = f; }); });
  manevre(P, ctl, [{ k: "t", dir: "v", R: 34, at: () => [X(673), Y(NV(+g("t").value))], pune: (X, Z) => 10 + (300 - ((Z - oy) / k + 28)) / 5.4 }, { k: "a", sina: [478, 352, 604, 352], et: () => TR("la 0 °C:") + " " + g("a").value + "°", el: [464, 357, "right"] }, { k: "b", sina: [478, 388, 604, 388], et: () => TR("la 100 °C:") + " " + g("b").value + "°", el: [464, 393, "right"] }, { next: "s", at: () => [488, 34] }]);
  return bucla(P.c, (dt) => {
    const x = P.x, z = +g("t").value, f = g("s").value === "1", a = f ? 32 : +g("a").value, b = f ? 212 : +g("b").value, U = (t) => a + (b - a) * t / 100; T += (z - T) * (1 - Math.exp(-dt * 1.8));
    ctl.querySelector('[data-v="t"]').textContent = z; ctl.querySelector('[data-v="a"]').textContent = a; ctl.querySelector('[data-v="b"]').textContent = b; noapte6(x, 640, 420);
    // fotografia: 672 × 456 px din original, începând de la (340, 20)
    x.save(); x.beginPath(); if (x.roundRect) x.roundRect(14, 10, 612, 400, 16); else x.rect(14, 10, 612, 400); x.clip(); const im = foto("sticla6"); if (im) x.drawImage(im, X(340), Y(20), 672 * k, 456 * k);
    x.fillStyle = "#d3202a"; const yn = Y(NV(T)), jos = Y(316); x.fillRect(X(664.5), yn, 17.5 * k, jos - yn); x.fillStyle = "rgba(255,255,255,.28)"; x.fillRect(X(667), yn, 4 * k, jos - yn); x.fillStyle = "#8e0f18"; x.fillRect(X(664.5), yn, 17.5 * k, 2.5); x.restore();
    const cs = X(628), cd = X(725);
    for (let t = 10; t <= 40; t += 5) { const y = Y(NV(t)), M = t % 10 === 0; linie(x, cs + 2, y, X(662), y, "#1b2438", M ? 2.4 : 1.2); linie(x, X(685), y, cd - 2, y, "#1b2438", M ? 2.4 : 1.2); if (M) { scris6(x, t + " °C", cs - 12, y + 6, "#9cc8ff", "right", 18); scris6(x, fmt(U(t), 1) + "°", cd + 12, y + 6, "#ffd166", "left", 18); } }
    linie(x, cs - 96, yn, X(663), yn, "#7ef0b0", 2.4, true); linie(x, X(684), yn, cd + 96, yn, "#7ef0b0", 2.4, true);
    scris6(x, fmt(T, 0) + " °C", cs - 104, yn + 9, "#9cc8ff", "right", 26); scris6(x, fmt(U(T), 0) + "°", cd + 104, yn + 9, "#ffd166", "left", 26);
    scris6(x, "Celsius", 72, 40, "#9cc8ff", "center", 17); scris6(x, f ? "Fahrenheit" : "scara ta", 556, 40, "#ffd166", "center", 17);
    r.c.textContent = fmt(T, 0) + " °C"; r.m.textContent = fmt(U(T), 0) + "°"; r.g.textContent = fmt((b - a) / 100, 2) + "°";
  });
};

/* ---------- 4.5 Diagrama și temperatura medie ---------- */
S.medie6 = (el) => {
  const box = cutie(el, "Masa echipei M: diagrama și media");
  indemn(box, "Scrie temperaturile măsurate. Diagrama se desenează singură, iar linia verde arată media. Datele rămân salvate în acest browser.");
  const st = window.FIZ8 ? window.FIZ8.lab("medie-4-5") : {}; if (!st.s) { st.s = ["-2", "0", "3", "5", "4", "1", "-4"]; st.e = ["36,4", "36,6", "36,8", "36,6", "", ""]; st.m = "s"; if (ZEC === ".") st.e = st.e.map((v) => v.replace(",", ".")); }
  const tb = document.createElement("div"); tb.className = "cai6"; box.appendChild(tb);
  const P = panza(box, 640, 350, "Diagramă cu coloane a temperaturilor și linia temperaturii medii");
  const r = afisaj(box, [["n", "Câte valori"], ["s", "Suma"], ["m", "Temperatura medie"]]);
  const ctl = controale(box, `<label>Măsurăm <select data-k="m"><option value="s">aerul, șapte zile</option><option value="e">corpul, membrii echipei</option></select></label><button class="btn alt" data-k="g">Golește tabelul</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), Z = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];
  const LIM = { s: [-40, 45], e: [34, 42] }, nr = (s) => { const v = parseFloat(String(s).replace(",", ".").replace("−", "-")), L = LIM[st.m]; return String(s).trim() !== "" && isFinite(v) && v >= L[0] && v <= L[1] ? v : null; }, sv = () => { if (window.FIZ8) window.FIZ8.salveaza(); };
  const nume = (i) => (st.m === "s" ? TR(Z[i]) : TR("elevul") + " " + (i + 1));
  const pune = () => { tb.innerHTML = st[st.m].map((v, i) => `<label><span>${nume(i)}</span><input inputmode="text" autocomplete="off" data-i="${i}" aria-label="${nume(i)}, °C"></label>`).join(""); tb.querySelectorAll("input").forEach((e, i) => { e.value = st[st.m][i]; const c = () => e.classList.toggle("rau", e.value.trim() !== "" && nr(e.value) == null); c(); e.oninput = () => { st[st.m][i] = e.value; c(); sv(); }; }); };
  g("m").value = st.m; g("m").onchange = () => { st.m = g("m").value; pune(); sv(); }; g("g").onclick = () => { st[st.m] = st[st.m].map(() => ""); pune(); sv(); }; pune();
  let sc = [0, 10, 7]; const col = (X) => Math.max(0, Math.min(sc[2] - 1, Math.floor((X - 74) / (544 / sc[2])))), scr = (i, Y, s) => { const e = tb.querySelectorAll("input")[i], L = LIM[st.m], v = Math.max(L[0], Math.min(L[1], s[0] + (s[1] - s[0]) * (296 - Y) / 250)); e.value = (st.m === "s" ? "" + Math.round(v) : v.toFixed(1)).replace(".", ZEC); e.oninput(); };
  manevre(P, ctl, [{ fara: 1, dir: "v", zona: (X, Y) => X > 74 && X < 618 && Y > 36 && Y < 312, start: (X) => [col(X), sc.slice()], muta: (X, Y, a) => scr(a.o[0], Y, a.o[1]), apasa: (X, Y) => scr(col(X), Y, sc) }], "Poți așeza valorile și direct în desen: apasă sau trage pe grafic, cu mouse-ul ori cu degetul.");
  return bucla(P.c, () => {
    const x = P.x, A = st[st.m].map(nr), V = A.filter((v) => v != null), n = A.length, corp = st.m === "e"; noapte6(x, 640, 350);
    let lo = corp ? 35 : Math.min(0, ...V), hi = corp ? 38 : Math.max(5, ...V); if (corp && V.length) { lo = Math.min(35, Math.floor(Math.min(...V))); hi = Math.max(38, Math.ceil(Math.max(...V))); } const ps = corp ? .5 : [1, 2, 5, 10, 20].find((p) => (hi - lo) / p <= 8) || 20; lo = Math.floor(lo / ps) * ps; hi = Math.ceil(hi / ps) * ps; if (lo < 0) lo -= ps; sc = [lo, hi, n];
    const X0 = 74, X1 = 618, Y0 = 296, Y1 = 46, Yv = (v) => Y0 - (Y0 - Y1) * (v - lo) / (hi - lo), baza = Yv(corp ? lo : 0), L = (X1 - X0) / n;
    for (let v = lo; v <= hi + 1e-9; v += ps) { linie(x, X0, Yv(v), X1, Yv(v), Math.abs(v) < 1e-9 ? "#dfe8fb" : "rgba(255,255,255,.18)", Math.abs(v) < 1e-9 ? 2 : 1); scris6(x, fmt(v, 1), X0 - 8, Yv(v) + 5, "#fff", "right", 13); }
    A.forEach((v, i) => { const cx = X0 + L * (i + .5), w = Math.min(54, L * .62); scris6(x, nume(i), cx, 322, "#d6e2f7", "center", n > 6 ? 15 : 13); if (v == null) return; const y = Yv(v), G = x.createLinearGradient(0, Math.min(y, baza), 0, Math.max(y, baza)); G.addColorStop(0, v >= 0 ? "#ffb066" : "#6db8ff"); G.addColorStop(1, v >= 0 ? "#e8590c" : "#1c63c9"); cutieR(x, cx - w / 2, Math.min(y, baza), w, Math.max(2, Math.abs(y - baza)), 5, G); scris6(x, fmt(v, 1), cx, v >= 0 ? y - 7 : y + 18, "#fff", "center", 15); });
    const s = V.reduce((p, q) => p + q, 0), m = s / V.length; if (V.length) { linie(x, X0, Yv(m), X1, Yv(m), "#7ef0b0", 3, true); scris6(x, "media", X1 - 4, 30, "#7ef0b0", "right", 15); } else scris6(x, "Scrie prima temperatură în tabel.", 346, 170, "#ffd166", "center", 18);
    scris6(x, "temperatura, °C", 40, 30, "#fff", "left", 13); r.n.textContent = "" + V.length; r.s.textContent = V.length ? fmt(s, 1) + " °C" : "—"; r.m.textContent = V.length ? fmt(m, 2) + " °C" : "—";
  });
};

/* ---------- 4.5 Termometrul emoțional ---------- */
S.emotii6 = (el) => {
  const box = cutie(el, "Termometrul emoțional");
  indemn(box, "La sfârșitul proiectului arată cât de mulțumit ești de munca ta și a echipei. Aici nu există răspuns greșit.");
  const P = panza(box, 640, 300, "Un termometru cu cinci trepte, de la „nu mi-a ieșit” la „sunt foarte mândru de echipă”"), st = window.FIZ8 ? window.FIZ8.lab("emotii-4-5") : {}, ctl = controale(box, `${rng("e", "Cum te simți?", 1, 5, 1, st.v || 3)}`), g = ctl.querySelector('[data-k="e"]');
  const M = ["Nu mi-a ieșit încă.", "A fost greu, dar am învățat ceva.", "Sunt mulțumit.", "Am lucrat bine împreună!", "Sunt foarte mândru de echipă!"], Q = ["Cere ajutorul unui coleg sau al profesorului.", "Ce ai face altfel data viitoare?", "Ce ți-a plăcut cel mai mult?", "Ce a făcut fiecare din echipă?", "Povestește acasă ce ați construit."], C = ["#5ac8ff", "#7ed0c0", "#ffd166", "#ff9f43", "#ff6b57"]; let T = 20;
  g.addEventListener("input", () => { st.v = +g.value; if (window.FIZ8) window.FIZ8.salveaza(); });
  manevre(P, ctl, [{ k: "e", sina: [184, 18 + (985.8 - 71.13) * 268 / 1205, 184, 18 + (985.8 - 640.17) * 268 / 1205], zona: (X, Y) => X > 60 && X < 200, apasa: (X, Y) => { g.value = Math.round(((985.8 - (Y - 18) * 1205 / 268) / 7.113 - 10) / 20) + 1; g.dispatchEvent(new Event("input", { bubbles: true })); } }]);
  return bucla(P.c, (dt) => {
    const x = P.x, v = +g.value; ctl.querySelector('[data-v="e"]').textContent = v; T += (10 + (v - 1) * 20 - T) * (1 - Math.exp(-dt * 4)); noapte6(x, 640, 300); const Yt = termom6(x, 90, 286, 268, T);
    for (let i = 0; i < 5; i++) { const y = Yt(10 + 20 * i), o = i + 1 === v; disc(x, 146, y, o ? 15 : 9, C[i]); x.strokeStyle = "#1b2438"; x.lineWidth = o ? 2.2 : 1.4; const k = o ? 1 : .6; disc(x, 146 - 5 * k, y - 4 * k, 1.8 * k, "#1b2438"); disc(x, 146 + 5 * k, y - 4 * k, 1.8 * k, "#1b2438"); x.beginPath(); const c = (i - 1.6) * 3 * k; x.moveTo(146 - 7 * k, y + 5 * k - c / 3); x.quadraticCurveTo(146, y + 5 * k + c, 146 + 7 * k, y + 5 * k - c / 3); x.stroke(); }
    scris6(x, M[v - 1], 400, 138, C[v - 1], "center", 23); scris6(x, Q[v - 1], 400, 176, "#fff", "center", 16);
  });
};
/* ===== Clasa a VI-a, capitolul V ===== */
const semnC = (x, X, Y, p, r = 9) => { disc(x, X, Y, r + 1.6, "#fff"); disc(x, X, Y, r, p ? "#d8322f" : "#1d5fd0"); linie(x, X - r * .55, Y, X + r * .55, Y, "#fff", Math.max(1.6, r * .26)); if (p) linie(x, X, Y - r * .55, X, Y + r * .55, "#fff", Math.max(1.6, r * .26)); };
const ELM6 = ["—", "hidrogen", "heliu", "litiu", "beriliu", "bor", "carbon", "azot", "oxigen", "fluor", "neon"];
/* ---------- 5.1 Tubul de plastic și hârtiuțele ---------- */
S.freaca6 = (el) => {
  const box = cutie(el, "Simulare: freacă tubul și apropie-l");
  indemn(box, "Ia lâna și freacă tubul cu ea sau apasă „Freacă tubul”. Apoi trage tubul în jos, spre hârtiuțe. Numără câte se prind. Încearcă și cu lâna umedă.");
  const P = panza(box, 640, 400, "Un tub de plastic care coboară spre niște hârtiuțe de pe masă; cu cât a fost frecat mai mult, cu atât prinde mai multe");
  const r = afisaj(box, [["q", "Sarcina tubului"], ["n", "Hârtiuțe prinse"], ["s", "Starea tubului"]]);
  const ctl = controale(box, `<button class="btn primary" data-k="r">Freacă tubul</button>${rng("f", "De câte ori freci", 0, 40, 1, 0)}<label>Lâna este <select data-k="l"><option value="0">uscată</option><option value="1">umedă</option></select></label>${rng("d", "Distanța până la masă, cm", 1, 15, .5, 12)}<button class="btn alt" data-k="z">Scutură tubul</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let sd = 7; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647, N = 36, H = Array.from({ length: N }, (_, i) => { const u = rn() * PI2, d = Math.sqrt(rn()); return { x0: 330 + 118 * d * Math.cos(u), y0: 330 + 34 * d * Math.sin(u), w: .25 + 1.5 * (i / N) + .1 * rn(), a: rn() * PI2, s: 6 + rn() * 4, p: 0, L: 14 + rn() * 96, k: rn() * 2 - 1, x: 0, y: 0 }; });
  H.forEach((h) => { h.x = h.x0; h.y = h.y0; }); let D = 12, prob = 0, fr = 0, ac = 0, W = null, drum = 0, frec = 0;
  g("r").onclick = () => { if (fr <= 0) { if (+g("f").value >= 40) g("f").value = 0; fr = 10; ac = 0; g("d").value = 12; } }; g("f").addEventListener("input", () => { fr = 0; });
  g("z").onclick = () => { H.forEach((h) => { h.p = 0; }); prob = .8; g("d").value = 15; };
  manevre(P, ctl, [{ k: "d", dir: "v", at: () => [362, 306 - 15 * +g("d").value], pune: (X, Y) => (306 - Y) / 15, start: () => { fr = 0; }, zona: (X, Y) => { const s = (336 - X) / .8; return s > 0 && Math.abs(Y - (306 - 15 * +g("d").value - .6 * s)) < 30; } }, { dir: "o", R: 44, et: "lâna", ep: "j", at: () => (fr > 0 ? null : W || [92, 316]), start: () => { drum = 0; }, muta: (X, Y, a) => { const l = a.u || [X, Y], s = (336 - X) / .8, ap = s > -40 && Math.abs(Y - (306 - 15 * +g("d").value - .6 * s)) < 46; W = [X, Y]; a.u = W; if (ap) { drum += Math.hypot(X - l[0], Y - l[1]); frec = .4; while (drum > 45) { drum -= 45; pas6(ctl, "f", 1); } } }, stop: () => { W = null; }, apasa: "r" }, { apasa: "z", at: () => [588, 330], et: "scutură", ep: "j" }]);
  return bucla(P.c, (dt) => {
    dt = Math.min(dt, .05); if (fr > 0) { ac += dt * 3.4; while (ac >= 1 && fr > 0) { ac--; fr--; g("f").value = +g("f").value + 1; if (+g("f").value >= 40) fr = 0; } } const x = P.x, f = +g("f").value, ud = g("l").value === "1", d = +g("d").value; D += (d - D) * (1 - Math.exp(-dt * 10)); prob = Math.max(0, prob - dt);
    ctl.querySelector('[data-v="f"]').textContent = f; ctl.querySelector('[data-v="d"]').textContent = fmt(d, 1); const q = (ud ? .1 : 1) * .06 * (1 - Math.exp(-f / 14));
    const im = foto("birou6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400); x.fillStyle = "rgba(20,14,8,.12)"; x.fillRect(0, 0, 640, 400);
    const tx = 336, ty = 306 - D * 15, ux = -.80, uy = -.60, pe = (L) => [tx + ux * L, ty + uy * L], F0 = q / .06 * 38 / ((D + 1.2) * (D + 1.2));
    H.forEach((h) => { if (!h.p && !prob && F0 > h.w * 1.02) h.p = 1; else if (h.p && q / .06 * 6 < h.w) h.p = 0; const [bx, by] = pe(h.L), c = h.p ? [bx + h.k * 9 + 3, by + 9 + h.k * 3] : [h.x0, h.y0], v = 1 - Math.exp(-dt * (h.p ? 9 : 5)); h.x += (c[0] - h.x) * v; h.y += (c[1] - h.y) * v; });
    const foaie = (h) => { x.save(); x.translate(h.x, h.y); x.rotate(h.a + (h.p ? .5 : 0)); const jos = Math.abs(h.y - h.y0) < 3; x.fillStyle = "rgba(30,18,8,.35)"; if (jos) x.fillRect(-h.s + 2, -h.s * .6 + 3, h.s * 2, h.s * 1.3); x.fillStyle = "#fbfbfd"; x.beginPath(); x.moveTo(-h.s, -h.s * .6); x.lineTo(h.s * .8, -h.s * .75); x.lineTo(h.s, h.s * .5); x.lineTo(-h.s * .7, h.s * .7); x.closePath(); x.fill(); x.strokeStyle = "#c9cfdb"; x.lineWidth = .8; x.stroke(); x.restore(); };
    H.filter((h) => !h.p).forEach(foaie);
    // tubul de plastic
    x.save(); x.translate(tx, ty); x.rotate(Math.atan2(uy, ux)); const G = x.createLinearGradient(0, -12, 0, 12); G.addColorStop(0, "rgba(255,255,255,.85)"); G.addColorStop(.25, "rgba(225,235,245,.38)"); G.addColorStop(.7, "rgba(190,205,222,.45)"); G.addColorStop(1, "rgba(110,125,145,.7)"); x.beginPath(); x.moveTo(0, -5); x.lineTo(16, -11); x.lineTo(420, -11); x.lineTo(420, 11); x.lineTo(16, 11); x.lineTo(0, 5); x.closePath(); x.fillStyle = G; x.fill(); x.strokeStyle = "rgba(70,84,104,.75)"; x.lineWidth = 1.4; x.stroke(); x.fillStyle = "rgba(255,255,255,.8)"; x.fillRect(20, -7, 380, 2.4); x.restore();
    const ns = Math.round(q / .06 * 9); for (let i = 0; i < ns; i++) { const [a, b] = pe(16 + i * 15); semnC(x, a, b, 0, 6.5); }
    H.filter((h) => h.p).forEach(foaie);
    frec = Math.max(0, frec - dt); if (fr > 0) { const [a, b] = pe(75 + 52 * Math.cos(ac * PI2)); lana6(x, a, b, Math.atan2(uy, ux) + Math.PI, ud); } else { const [a, b] = W || [92, 316]; lana6(x, a, b, W ? Math.atan2(uy, ux) + Math.PI : .15, ud); } // lâna care alunecă pe tub sau stă pe masă
    if (fr <= 0 && !W && f > 0 && d > 9) { const h = 3 * Math.sin(performance.now() / 300); sageataF(x, tx + 62, ty + h, tx + 62, ty + 52 + h, "#7ef0b0", 6); }
    const n = H.filter((h) => h.p).length;
    const t = fr > 0 || frec > 0 ? (ud ? "Freci cu lâna umedă…" : "Freci: electronii trec de pe lână pe tub…") : f === 0 ? "Tubul este neutru. Freacă-l cu lâna!" : ud ? "Lâna umedă nu lasă sarcina să se adune." : n === 0 ? "Tubul este electrizat. Trage-l în jos, spre hârtiuțe!" : "Hârtiuțele sar pe tubul electrizat."; cutieR(x, 60, 8, 520, 32, 10, "rgba(8,20,48,.78)"); scris6(x, t, 320, 30, "#ffd166", "center", 16);
    r.q.textContent = (q < .0005 ? "0" : "−" + fx(q, 3)) + " μC"; r.n.textContent = "" + n; r.s.textContent = TR(f === 0 ? "neutru" : "electrizat negativ"); r.s.style.fontSize = ".85em";
  });
};

/* ---------- 5.1 Două bile electrizate atârnate de fire (legea lui Coulomb, bile de 0,2 g, fire de 23 cm) ---------- */
S.sarcini6 = (el) => {
  const box = cutie(el, "Simulare: două bile electrizate");
  indemn(box, "Dă fiecărei bile o sarcină, pozitivă sau negativă. Când se resping și când se atrag? Ce se întâmplă dacă mărești sarcina?");
  const P = panza(box, 640, 400, "Două bile învelite în staniol, atârnate de fire pe un stativ; ele se apropie sau se depărtează după sarcina lor");
  const r = afisaj(box, [["a", "Sarcina bilei 1"], ["b", "Sarcina bilei 2"], ["d", "Distanța dintre bile"]]);
  const ctl = controale(box, `${rng("1", "Bila 1, μC", -.05, .05, .01, .04)}${rng("2", "Bila 2, μC", -.05, .05, .01, .04)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), sg = (v) => (Math.abs(v) < 1e-6 ? "0" : (v > 0 ? "+" : "−") + fx(Math.abs(v), 2));
  let u = 0, w = 0; const L = 232, Y0 = 58, HX = 58;           // u: abaterea fiecărui fir, în radiani (spre exterior)
  manevre(P, ctl, [{ k: "1", sina: [64, 300, 64, 90], et: "bila 1", ep: "d" }, { k: "2", sina: [576, 300, 576, 90], et: "bila 2", ep: "s" }, ...[[-1, "1"], [1, "2"]].map(([s, k]) => ({ zona: (X, Y) => Math.hypot(X - (320 + s * (HX + L * Math.sin(u))), Y - (Y0 + L * Math.cos(u))) < 32, apasa: () => { g(k).value = -g(k).value; } }))]);
  return bucla(P.c, (dt) => {
    const x = P.x, a = +g("1").value, b = +g("2").value; dt = Math.min(dt, .03); ctl.querySelector('[data-v="1"]').textContent = sg(a); ctl.querySelector('[data-v="2"]').textContent = sg(b);
    const pas = 3; for (let i = 0; i < pas; i++) { const d = 2 * (HX + L * Math.sin(u)), m = Math.max(d, 50) / 1000, F = 9e9 * a * b * 1e-12 / (m * m), T = F / (.0002 * 9.8), A = 36 * (Math.max(-3, Math.min(3, T)) * Math.cos(u) - Math.sin(u)) - 2.6 * w; w += A * dt / pas; u += w * dt / pas; const lim = Math.asin((26 - HX) / L); if (u < lim) { u = lim; w = 0; } }
    const im = foto("stativ6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400);
    const G = x.createLinearGradient(0, Y0 - 5, 0, Y0 + 5); G.addColorStop(0, "#f1f4f8"); G.addColorStop(.5, "#a9b3c0"); G.addColorStop(1, "#59636f"); cutieR(x, 320 - HX - 16, Y0 - 5, 2 * HX + 32, 9, 4, G);
    [[-1, a], [1, b]].forEach(([s, q]) => { const X = 320 + s * HX, bx = X + s * L * Math.sin(u), by = Y0 + 3 + L * Math.cos(u); linie(x, X, Y0 + 3, bx, by - 20, "rgba(230,226,218,.92)", 1.6); const B = foto("bila6"); if (B) x.drawImage(B, bx - 25, by - 25, 50, 50); else disc(x, bx, by, 23, "#c9d1da");
      const n = Math.round(Math.abs(q) * 100); for (let i = 0; i < n; i++) { const t = -Math.PI / 2 + i * PI2 / n, R = n > 1 ? 13 : 0; semnC(x, bx + R * Math.cos(t), by + R * Math.sin(t), q > 0, 5.6); }
      if (n && a * b) { const e = a * b > 0 ? s : -s, l = 24 + 26 * Math.min(1, Math.abs(a * b) / .0025); sageataF(x, bx + (e === s ? s * 30 : s * (30 + l)), by + 40, bx + (e === s ? s * (30 + l) : s * 30), by + 40, a * b > 0 ? "#ff9f43" : "#7ef0b0", 5); } });
    const z = a * b, t = !a && !b ? "Bilele sunt neutre: firele atârnă drept." : !z ? "O bilă este neutră: în realitate ea ar fi atrasă slab." : z > 0 ? "Semne la fel: bilele se resping." : "Semne diferite: bilele se atrag."; cutieR(x, 50, 360, 540, 32, 10, "rgba(8,20,48,.8)"); scris6(x, t, 320, 382, z > 0 ? "#ffb066" : z < 0 ? "#7ef0b0" : "#fff", "center", 17);
    r.a.textContent = sg(a) + " μC"; r.b.textContent = sg(b) + " μC"; r.d.textContent = fmt(2 * (HX + L * Math.sin(u)) / 10, 0) + " cm";
  });
};

/* ---------- 5.2 Constructorul de atomi ---------- */
S.atom6 = (el) => {
  const box = cutie(el, "Simulare: construiește un atom");
  indemn(box, "Alege câți protoni, neutroni și electroni are atomul. Ce element ai obținut? Când este neutru? Desenul nu respectă mărimile: nucleul adevărat ar fi prea mic ca să-l vezi.");
  const P = panza(box, 640, 400, "Un atom desenat: nucleul cu protoni roșii și neutroni gri, iar în jur electroni albaștri pe două orbite");
  const r = afisaj(box, [["e", "Elementul"], ["q", "Sarcina totală"], ["s", "Starea atomului"]]);
  const ctl = controale(box, `${rng("p", "Protoni", 1, 10, 1, 6)}${rng("n", "Neutroni", 0, 10, 1, 6)}${rng("e", "Electroni", 0, 10, 1, 6)}<button class="btn primary" data-k="z">Fă atomul neutru</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let t = 0, EP = [], NP = [];
  g("z").onclick = () => { g("e").value = g("p").value; g("e").dispatchEvent(new Event("input")); };
  // particulele se iau din stânga și se duc în atom sau se scot din atom
  const corp = (x, X, Y, k) => { sfera(x, X, Y, 13, k === "p" ? "#ff9a8f" : k === "n" ? "#eef1f6" : "#9cc8ff", k === "p" ? "#b3261c" : k === "n" ? "#7d8796" : "#1d5fd0"); if (k !== "n") linie(x, X - 5, Y, X + 5, Y, "#fff", 2.4); if (k === "p") linie(x, X, Y - 5, X, Y + 5, "#fff", 2.4); }, inauntru = (X, Y) => Math.hypot(X - 236, Y - 196) < 178, gas = (X, Y) => EP.concat(NP.slice().reverse()).find((q) => Math.hypot(X - q[0], Y - q[1]) < 17);
  manevre(P, ctl, [...[["p", 200, "proton"], ["n", 264, "neutron"], ["e", 328, "electron"]].map(([k, Y0, n]) => ({ dir: "o", fara: 1, at: () => [34, Y0], muta: () => {}, desen: (x, X, Y, a) => { if (a.mut) corp(x, X, Y, k); }, apasa: () => pas6(ctl, k, 1), stop: (X, Y, a) => { if (a.mut && inauntru(X, Y)) pas6(ctl, k, 1); } })),
    { zona: (X, Y) => !!gas(X, Y), start: (X, Y) => { const q = gas(X, Y); return q && pas6(ctl, q[2], -1) ? q[2] : null; }, muta: () => {}, desen: (x, X, Y, a) => { if (a.o) corp(x, X, Y, a.o); }, stop: (X, Y, a) => { if (a.o && inauntru(X, Y)) pas6(ctl, a.o, 1); } }]);
  return bucla(P.c, (dt) => {
    const x = P.x, p = +g("p").value, n = +g("n").value, e = +g("e").value, q = p - e; t += Math.min(dt, .05); ["p", "n", "e"].forEach((k) => { ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value; }); noapte6(x, 640, 400);
    const cx = 236, cy = 196, el2 = (R, k) => [cx + R * Math.cos(k), cy + R * .94 * Math.sin(k)]; [98, 164].forEach((R) => { x.strokeStyle = "rgba(143,180,236,.45)"; x.lineWidth = 1.6; x.setLineDash([6, 6]); x.beginPath(); x.ellipse(cx, cy, R, R * .94, 0, 0, PI2); x.stroke(); x.setLineDash([]); });
    // nucleul: protonii și neutronii, amestecați, așezați în spirală
    const T = p + n, M = []; let a = p, b = n; for (let i = 0; i < T; i++) { const pr = a / (a + b) > .5 || (a === b && i % 2 === 0); if (pr && a || !b) { M.push(1); a--; } else { M.push(0); b--; } }
    M.map((k, i) => ({ k, X: cx + 10.5 * Math.sqrt(i) * Math.cos(i * 2.4), Y: cy + 10.5 * Math.sqrt(i) * Math.sin(i * 2.4) })).reverse().forEach(({ k, X, Y }, i) => { if (!i) NP = []; NP.push([X, Y, k ? "p" : "n"]); sfera(x, X, Y, 12.5, k ? "#ff9a8f" : "#eef1f6", k ? "#b3261c" : "#7d8796"); if (k) { linie(x, X - 5, Y, X + 5, Y, "#fff", 2.2); linie(x, X, Y - 5, X, Y + 5, "#fff", 2.2); } });
    EP = []; for (let i = 0; i < e; i++) { const s = i < 2, m = s ? Math.min(2, e) : e - 2, j = s ? i : i - 2, [X, Y] = el2(s ? 98 : 164, j * PI2 / m + t * (s ? .9 : .5)); EP.push([X, Y, "e"]); sfera(x, X, Y, 11, "#9cc8ff", "#1d5fd0"); linie(x, X - 5, Y, X + 5, Y, "#fff", 2.4); }
    [["p", 200, "proton"], ["n", 264, "neutron"], ["e", 328, "electron"]].forEach(([k, Y, n]) => { x.strokeStyle = "#ffd166"; x.lineWidth = 2.4; x.beginPath(); x.arc(34, Y, 18, 0, PI2); x.stroke(); corp(x, 34, Y, k); scris6(x, n, 34, Y + 33, "#ffe9b0", "center", 11); });
    // balanța sarcinilor
    const X0 = 452; scris6(x, "plusuri și minusuri", X0 + 78, 44, "#fff", "center", 15); for (let i = 0; i < 10; i++) { const Y = 68 + i * 24; if (i < p) semnC(x, X0 + 46, Y, 1, 9); if (i < e) semnC(x, X0 + 110, Y, 0, 9); if (i < Math.min(p, e)) linie(x, X0 + 59, Y, X0 + 97, Y, "rgba(126,240,176,.8)", 2, true); }
    scris6(x, q === 0 ? "0" : (q > 0 ? "+" : "−") + Math.abs(q) + "e", X0 + 78, 340, q === 0 ? "#7ef0b0" : q > 0 ? "#ff9a8f" : "#9cc8ff", "center", 30); scris6(x, q === 0 ? "Tot atâția electroni câți protoni: atom neutru." : q > 0 ? "Lipsesc electroni: sarcină pozitivă." : "Sunt electroni în plus: sarcină negativă.", 320, 386, "#ffd166", "center", 16);
    r.e.textContent = TR(ELM6[p]); r.q.textContent = q === 0 ? "0" : (q > 0 ? "+" : "−") + Math.abs(q) + "e"; r.s.textContent = TR(q === 0 ? "neutru" : q > 0 ? "electrizat pozitiv" : "electrizat negativ"); r.s.style.fontSize = ".85em";
  });
};

/* ---------- 5.2 Ce se întâmplă la frecare: trec numai electronii ---------- */
S.frecare6 = (el) => {
  const box = cutie(el, "Simulare: electronii trec de pe lână pe tub");
  indemn(box, "Ia un electron din lupa lânii și du-l în lupa tubului sau mută cursorul. Protonii rămân pe loc.");
  const P = panza(box, 640, 400, "O mână cu un tub de plastic și o țesătură de lână; două lupe arată protonii și electronii din fiecare corp"), K = 8;
  const r = afisaj(box, [["t", "Sarcina tubului"], ["l", "Sarcina lânii"], ["s", "Suma lor"]]);
  const ctl = controale(box, `${rng("k", "Electroni trecuți", 0, 6, 1, 0)}`), g = ctl.querySelector('[data-k="k"]'); g.value = 3; const p = Array(K).fill(0);   // p[i]: 0 pe lână, 1 pe tub
  manevre(P, ctl, [{ k: "k", sina: [262, 344, 368, 344] }, { zona: (X, Y) => Math.hypot(X - 150, Y - 206) < 118 || Math.hypot(X - 474, Y - 176) < 118, start: (X) => (X < 300 ? 1 : -1), muta: () => {}, desen: (x, X, Y, a) => { if (a.mut) { disc(x, X, Y, 15, "rgba(255,209,102,.55)"); semnC(x, X, Y, 0, 9); } }, apasa: (X) => pas6(ctl, "k", X < 300 ? 1 : -1), stop: (X, Y, a) => { if (a.mut && (a.o > 0 ? X > 340 : X < 290)) pas6(ctl, "k", a.o); } }]);
  return bucla(P.c, (dt) => {
    const x = P.x, k = +g.value; ctl.querySelector('[data-v="k"]').textContent = k; const im = foto("tubm6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400); x.fillStyle = "rgba(8,16,40,.34)"; x.fillRect(0, 0, 640, 400);
    for (let i = 0; i < K; i++) p[i] += ((i < k ? 1 : 0) - p[i]) * (1 - Math.exp(-dt * 3));
    const C = [[474, 176, "tubul de plastic", 300, 178], [150, 206, "lâna", 330, 100]], R = 118;
    C.forEach(([X, Y, n]) => { disc(x, X, Y, R + 6, "rgba(5,12,32,.6)"); const G = x.createRadialGradient(X - 30, Y - 40, 10, X, Y, R); G.addColorStop(0, "#26498c"); G.addColorStop(1, "#0f2350"); disc(x, X, Y, R, G); x.strokeStyle = "#c9a24a"; x.lineWidth = 5; x.beginPath(); x.arc(X, Y, R, 0, PI2); x.stroke(); scris6(x, n, X, Y - R - 12, "#fff", "center", 17); });
    const loc = (c, i) => [c[0] - 66 + 44 * (i % 4), c[1] - 38 + 58 * Math.floor(i / 4)];
    C.forEach((c) => { for (let i = 0; i < K; i++) { const [a, b] = loc(c, i); semnC(x, a, b, 1, 10.5); } });
    for (let i = 0; i < K; i++) { const [a, b] = loc(C[0], i); semnC(x, a + 15, b + 15, 0, 8); }        // electronii proprii ai tubului
    for (let i = 0; i < K; i++) { const [a, b] = loc(C[1], i), z = [C[0][0] - 60 + 24 * i, C[0][1] + 76 + (i % 2) * 8], u = p[i], X = (a + 15) * (1 - u) + z[0] * u, Y = (b + 15) * (1 - u) + z[1] * u - 70 * Math.sin(Math.PI * u); if (u > .02 && u < .98) disc(x, X, Y, 13, "rgba(255,209,102,.5)"); semnC(x, X, Y, 0, 8); }
    [[C[0], k ? "−" + k + "e" : "0", "#9cc8ff"], [C[1], k ? "+" + k + "e" : "0", "#ff9a8f"]].forEach(([c, s, q]) => scris6(x, s, c[0], c[1] + R + 34, q, "center", 27));
    scris6(x, k ? "Ce pierde lâna primește tubul." : "Ambele corpuri sunt neutre.", 320, 389, "#ffd166", "center", 16); r.t.textContent = k ? "−" + k + "e" : "0"; r.l.textContent = k ? "+" + k + "e" : "0"; r.s.textContent = "0";
  });
};
/* ---------- 5.3 Conductor sau izolator: circuitul de probă cu baterie și LED ---------- */
S.bec6 = (el) => {
  const box = cutie(el, "Simulare: conductor sau izolator?");
  indemn(box, "Alege un corp și ghicește: se aprinde LED-ul sau nu? Apoi pune corpul între cleme și verifică.");
  const P = panza(box, 640, 400, "Un circuit cu baterie și LED, întrerupt; între cele două cleme se pune corpul ales");
  const r = afisaj(box, [["c", "Corpul"], ["s", "LED-ul"], ["t", "Este"]]);
  const O = [["cupru", "sârma de cupru", 1, 0], ["rigla", "rigla de plastic", 0, 1], ["cui", "cuiul de fier", 1, 1], ["lemn", "bățul uscat", 0, 1], ["lingura", "lingura de oțel", 1, 1], ["sticla", "bagheta de sticlă", 0, 1], ["apa", "apa sărată", .4, 0], ["guma", "guma de șters", 0, 1], ["folie", "folia de aluminiu", 1, 0], ["portelan", "cana de porțelan", 0, 0]];
  const ctl = controale(box, `<label>Corpul <select data-k="o">${O.map((o, i) => `<option value="${i}">${o[1]}</option>`).join("")}</select></label><button class="btn primary" data-k="p">Pune între cleme</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let pus = false, z = 0, lum = 0, t = 0;
  g("o").onchange = () => { pus = false; g("p").textContent = TR("Pune între cleme"); }; g("p").onclick = () => { pus = !pus; g("p").textContent = TR(pus ? "Scoate corpul" : "Pune între cleme"); };
  manevre(P, ctl, [{ apasa: "p", si: 1, muta: () => {}, dir: "v", at: () => [320, 214], et: () => TR(pus ? "scoate" : "pune"), zona: (X, Y) => Math.abs(X - 320) < 130 && Math.abs(Y - 285) < 60 }, { next: "o", at: () => [606, 320], et: "alt corp", ep: "u" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, o = O[+g("o").value]; dt = Math.min(dt, .05); t += dt; z += ((pus ? 1 : 0) - z) * (1 - Math.exp(-dt * 6)); const on = pus && z > .97 ? o[2] : 0; lum += (on - lum) * (1 - Math.exp(-dt * 10));
    const im = foto("masa6"); if (im) x.drawImage(im, 0, 0, 640, 400); else { x.fillStyle = "#cfd2d3"; x.fillRect(0, 0, 640, 400); }
    const fir = (p, c) => { x.lineJoin = x.lineCap = "round"; [["rgba(40,46,60,.25)", 9, 4], [c, 6, 0], ["rgba(255,255,255,.35)", 1.6, -1.4]].forEach(([q, w, d]) => { x.strokeStyle = q; x.lineWidth = w; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b + d) : x.moveTo(a, b + d))); x.stroke(); }); };
    fir([[196, 84], [96, 84], [96, 270], [170, 270]], "#1f2a44"); fir([[352, 84], [452, 84]], "#c1121f"); fir([[516, 84], [560, 84], [560, 270], [470, 270]], "#c1121f");
    // bateria
    x.fillStyle = "rgba(40,46,60,.25)"; x.fillRect(200, 66, 156, 48); let G = x.createLinearGradient(0, 58, 0, 110); G.addColorStop(0, "#3b465e"); G.addColorStop(.35, "#6b7894"); G.addColorStop(1, "#1a2136"); cutieR(x, 196, 60, 104, 48, 7, G); G = x.createLinearGradient(0, 58, 0, 110); G.addColorStop(0, "#c98a2b"); G.addColorStop(.35, "#ffd98a"); G.addColorStop(1, "#8a5a12"); cutieR(x, 298, 60, 46, 48, 6, G); cutieR(x, 343, 74, 9, 20, 3, "#d8dee8"); scris6(x, "−", 214, 91, "#fff", "center", 24); scris6(x, "+", 322, 92, "#fff", "center", 24);
    // LED-ul
    if (lum > .02) { const h = x.createRadialGradient(484, 72, 6, 484, 72, 110); h.addColorStop(0, `rgba(255,70,50,${.75 * lum})`); h.addColorStop(1, "rgba(255,70,50,0)"); x.fillStyle = h; x.fillRect(370, 0, 230, 190); }
    linie(x, 452, 84, 476, 84, "#8b95a5", 4); linie(x, 494, 84, 516, 84, "#8b95a5", 4); G = x.createRadialGradient(478, 58, 3, 484, 66, 30); G.addColorStop(0, lum > .3 ? "#fff" : "#ffd2cc"); G.addColorStop(.4, `rgb(${Math.round(150 + 105 * lum)},${Math.round(40 + 50 * lum)},${Math.round(40 + 20 * lum)})`); G.addColorStop(1, `rgb(${Math.round(100 + 130 * lum)},20,24)`); x.beginPath(); x.moveTo(466, 88); x.lineTo(466, 62); x.arc(485, 62, 19, Math.PI, 0); x.lineTo(504, 88); x.closePath(); x.fillStyle = G; x.fill(); cutieR(x, 462, 84, 46, 8, 3, "#7a1218");
    // corpul
    const B = foto("c" + o[0]); if (B) { const w = B.naturalWidth / 2, h = B.naturalHeight / 2, rot = o[3], L = rot ? h : w, lat = rot ? w : h, k = Math.min(250 / L, 150 / lat, rot ? 9 : 1.35), yy = 270 + (1 - z) * 36; x.save(); x.globalCompositeOperation = "multiply"; x.translate(320, yy); if (rot) x.rotate(-Math.PI / 2); x.drawImage(B, -w * k / 2, -h * k / 2, w * k, h * k); x.restore();
      const m = L * k / 2 - (o[0] === "apa" ? 34 : o[0] === "portelan" ? 40 : 16); fir([[170, 270], [320 - m, 270]].map((p, i) => (i ? [170 + (p[0] - 170) * z, p[1]] : p)), "#1f2a44"); fir([[470, 270], [470 + (320 + m - 470) * z, 270]], "#c1121f"); [[170 + (320 - m - 170) * z, 1], [470 + (320 + m - 470) * z, -1]].forEach(([X, s]) => { x.save(); x.translate(X, 270); x.scale(s, 1); x.beginPath(); x.moveTo(-34, -6); x.lineTo(2, -9); x.lineTo(16, -2); x.lineTo(16, 2); x.lineTo(2, 9); x.lineTo(-34, 6); x.closePath(); x.fillStyle = "#aab4c2"; x.fill(); x.strokeStyle = "#5b6574"; x.lineWidth = 1.4; x.stroke(); x.restore(); }); }
    // electronii care trec (de la − la +)
    if (on) { const T = [[196, 84], [96, 84], [96, 270], [560, 270], [560, 84], [352, 84]], L = T.slice(1).map((p, i) => Math.hypot(p[0] - T[i][0], p[1] - T[i][1])), S0 = L.reduce((a, b) => a + b, 0); for (let i = 0; i < 26; i++) { let s = (i / 26 * S0 + t * 60 * on) % S0, j = 0; while (s > L[j]) s -= L[j++]; const q = s / L[j]; disc(x, T[j][0] + (T[j + 1][0] - T[j][0]) * q, T[j][1] + (T[j + 1][1] - T[j][1]) * q, 4.2, "#fff"); disc(x, T[j][0] + (T[j + 1][0] - T[j][0]) * q, T[j][1] + (T[j + 1][1] - T[j][1]) * q, 3.2, "#1d5fd0"); } }
    const msg = !pus ? "Ce crezi: se aprinde LED-ul?" : o[2] === 1 ? "Se aprinde! Sarcinile trec prin corp." : o[2] ? "Se aprinde mai slab: apa sărată conduce mai puțin decât metalul." : "Nu se aprinde: sarcinile nu pot trece."; cutieR(x, 40, 360, 560, 32, 10, "rgba(8,20,48,.86)"); scris6(x, msg, 320, 382, !pus ? "#fff" : o[2] ? "#7ef0b0" : "#ffb066", "center", 16);
    r.c.textContent = TR(o[1]); r.s.textContent = TR(!pus ? "stins" : o[2] === 1 ? "aprins" : o[2] ? "aprins slab" : "stins"); r.t.textContent = !pus ? "?" : TR(o[2] ? "conductor" : "izolator"); ["c", "s", "t"].forEach((k) => { r[k].style.fontSize = ".85em"; });
  });
};

/* ---------- 5.3 Două electrometre unite printr-un conductor sau printr-un izolator ---------- */
S.electrometre6 = (el) => {
  const box = cutie(el, "Simulare: unește electrometrele");
  indemn(box, "Electrizează electrometrul din stânga, apoi unește bilele cu diferite corpuri. Când se împarte sarcina?");
  const P = panza(box, 640, 372, "Două electrometre pe o masă; bilele lor se pot uni cu o sârmă, cu o riglă de plastic sau cu alte corpuri");
  const r = afisaj(box, [["a", "Electrometrul 1"], ["b", "Electrometrul 2"], ["s", "Sarcina totală"]]);
  const O = [["sârma de cupru", 5], ["rigla de plastic", 0], ["bățul uscat", 0], ["ața umedă", .7], ["bagheta de sticlă", 0]], C = [["#ffd2ac", "#c8733a", "#7a3a18", 5], ["rgba(235,245,255,.95)", "rgba(150,185,225,.85)", "rgba(90,125,170,.9)", 13], ["#c9a27a", "#8a6440", "#4c3320", 11], ["#f6efe0", "#cbbd9d", "#8c7c5a", 3.5], ["rgba(255,255,255,.95)", "rgba(190,220,225,.75)", "rgba(120,150,155,.9)", 9]];
  const ctl = controale(box, `<button class="btn primary" data-k="e">Electrizează-l pe primul</button><label>Unești cu <select data-k="o">${O.map((o, i) => `<option value="${i}">${o[0]}</option>`).join("")}</select></label><button class="btn primary" data-k="u">Unește bilele</button><button class="btn alt" data-k="d">Descarcă-le pe ambele</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let q = [.08, 0], v = [.08, 0], un = false, z = 0;
  const pune = (b) => { un = b; g("u").textContent = TR(b ? "Ia legătura" : "Unește bilele"); }; g("u").onclick = () => pune(!un); g("o").onchange = () => pune(false); g("e").onclick = () => { pune(false); q[0] = .08; }; g("d").onclick = () => { pune(false); q = [0, 0]; };
  const A = [152, 488], k = 640 / 1224, YB = 39 + 32, YP = 194 + 32, sc = (s) => (s < .0005 ? "0" : "−" + fx(s, 3)) + " μC";
  manevre(P, ctl, [{ apasa: "e", at: () => [86, 62], et: "electrizează", ep: "u", zona: (X, Y) => Math.hypot(X - 152, Y - 71) < 34 }, { apasa: "u", at: () => [320, 104], et: () => TR(un ? "ia legătura" : "unește") }, { next: "o", at: () => [320, 146], et: "alt corp" }, { apasa: "d", at: () => [554, 62], et: "descarcă", ep: "u", zona: (X, Y) => Math.hypot(X - 488, Y - 71) < 34 }]);
  return bucla(P.c, (dt) => {
    const x = P.x, o = +g("o").value; dt = Math.min(dt, .05); z += ((un ? 1 : 0) - z) * (1 - Math.exp(-dt * 7)); if (un && z > .96 && O[o][1]) { const m = (q[0] + q[1]) / 2, f = 1 - Math.exp(-dt * O[o][1]); q = q.map((s) => s + (m - s) * f); } v = v.map((s, i) => s + (q[i] - s) * (1 - Math.exp(-dt * 6)));
    x.fillStyle = "#3b3d3b"; x.fillRect(0, 0, 640, 372); const im = foto("electrometre6"); if (im) { x.drawImage(im, 0, 0, 1280, 40, 0, 0, 640, 34); x.drawImage(im, 0, 32, 640, 335); } else noapte6(x, 640, 372);
    A.forEach((c, i) => { for (let a = 0; a <= 60; a += 10) { const u = (a - 90) * Math.PI / 180, e = a % 20 ? 78 : 74; linie(x, c + e * Math.cos(u), YP + e * Math.sin(u), c + 83 * Math.cos(u), YP + 83 * Math.sin(u), "#1b2438", a % 20 ? 1.6 : 2.6); }
      const u = (58 * (1 - Math.exp(-v[i] / .05)) / (1 - Math.exp(-1.6)) * .95 - 90) * Math.PI / 180; linie(x, c - 66 * Math.cos(u), YP - 66 * Math.sin(u), c + 72 * Math.cos(u), YP + 72 * Math.sin(u), "#c1121f", 3.6); disc(x, c, YP, 5.5, "#8a6a2a");
      const n = Math.round(v[i] * 100); for (let j = 0; j < n; j++) { const w = -Math.PI / 2 + j * PI2 / Math.max(n, 1); semnC(x, c + (n > 1 ? 27 : 0) * Math.cos(w), YB + (n > 1 ? 27 : 27) * Math.sin(w) * (n > 1 ? 1 : 0) - (n > 1 ? 0 : 27), 0, 6); } });
    if (z > .01) { const Y = YB - 17 - (1 - z) * 90, G = x.createLinearGradient(0, Y - C[o][3] / 2, 0, Y + C[o][3] / 2); G.addColorStop(0, C[o][0]); G.addColorStop(.5, C[o][1]); G.addColorStop(1, C[o][2]); x.fillStyle = "rgba(0,0,0,.3)"; x.fillRect(A[0] - 16, Y + 3, A[1] - A[0] + 32, C[o][3]); cutieR(x, A[0] - 18, Y - C[o][3] / 2, A[1] - A[0] + 36, C[o][3], Math.min(3, C[o][3] / 2), G);
      if (o === 1) for (let a = A[0] - 10; a < A[1] + 12; a += 7) linie(x, a, Y - 6, a, Y - ((a - A[0] + 10) % 35 ? 3 : 0), "rgba(30,50,90,.65)", 1); cutieR(x, 306, Y - 26, 28, 24, 6, "#7a1d1d", "#d79a9a"); }
    const d = Math.abs(q[0] - q[1]) < .002, msg = q[0] + q[1] < .001 ? "Ambele sunt neutre: acele stau vertical." : un && z > .9 ? (O[o][1] ? (d ? "Sarcina s-a împărțit egal între cele două." : "Sarcinile trec prin conductor…") : "Izolator: sarcinile nu trec, acele nu se mișcă.") : d ? "Fiecare are jumătate din sarcina de la început." : "Primul este electrizat, al doilea este neutru."; cutieR(x, 50, 332, 540, 32, 10, "rgba(8,20,48,.86)"); scris6(x, msg, 320, 354, "#ffd166", "center", 16);
    r.a.textContent = sc(q[0]); r.b.textContent = sc(q[1]); r.s.textContent = sc(q[0] + q[1]);
  });
};

/* ---------- 5.4 Pendulul electrostatic: atracție, contact, respingere ---------- */
S.pendul6 = (el) => {
  const box = cutie(el, "Simulare: pendulul electrostatic");
  indemn(box, "Apropie încet rigla electrizată de biluța neutră. Urmărește ce se întâmplă înainte și după atingere. Apoi descarcă biluța cu mâna și încearcă din nou.");
  const P = panza(box, 640, 400, "O biluță de staniol atârnată de un fir și o riglă de plastic care se apropie de ea din dreapta");
  const r = afisaj(box, [["r", "Sarcina riglei"], ["b", "Sarcina biluței"], ["i", "Interacțiunea"]]);
  const ctl = controale(box, `${rng("d", "Distanța riglei, cm", 2, 20, 1, 18)}<button class="btn primary" data-k="f">Freacă rigla cu lână</button><button class="btn alt" data-k="m">Atinge biluța cu mâna</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  const HX = 310, HY = 64, L = 248; let u = 0, w = 0, qr = .05, qb = 0, D = 18, fl = 0, mana = 0;
  g("f").onclick = () => { qr = .05; }; g("m").onclick = () => { qb = 0; mana = 1; };
  manevre(P, ctl, [{ k: "d", at: () => [HX + 27 + D * 11.5 + 50, HY + L + 30], rel: (dx) => dx / 11.5, zona: (X, Y) => X > HX + 24 + D * 11.5 && Math.abs(Y - HY - L) < 24 }, { apasa: "m", at: () => [150, 312], et: "atinge cu mâna", ep: "j", zona: (X, Y) => Math.hypot(X - HX - L * Math.sin(u), Y - HY - L * Math.cos(u)) < 34 }, { apasa: "f", at: () => [560, 236], et: "freacă rigla", ep: "u" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, d = +g("d").value; dt = Math.min(dt, .03); D += Math.max(-14 * dt, Math.min(14 * dt, d - D)); fl = Math.max(0, fl - dt * 2); mana = Math.max(0, mana - dt * 1.2); ctl.querySelector('[data-v="d"]').textContent = d;
    const tip = HX + 27 + D * 11.5, pas = 4; let F = 0;
    for (let i = 0; i < pas; i++) { const bx = HX + L * Math.sin(u), gap = Math.max(2, tip - bx - 26), Q = qr / .05; if (qb < .001) F = Q * Q * 330 / ((gap + 12) ** 2); else F = -Q * (qb / .02) * 1500 / ((gap + 26) ** 2); w += (34 * (Math.min(1.2, Math.max(-1.1, F)) * Math.cos(u) - Math.sin(u)) - 1.9 * w) * dt / pas; u += w * dt / pas; const lim = Math.asin(Math.max(-.95, Math.min(.95, (tip - 26 - HX) / L))); if (u > lim) { u = lim; w = Math.min(0, w); if (qb < .001 && qr > .02) { qb = .02; qr = Math.max(.03, qr - .02); fl = 1; } } }
    const im = foto("pendul6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400);
    const bx = HX + L * Math.sin(u), by = HY + L * Math.cos(u), ry = HY + L; linie(x, HX, HY, bx, by - 22, "rgba(236,232,224,.95)", 1.7); const B = foto("bila6"); if (B) x.drawImage(B, bx - 28, by - 28, 56, 56); else disc(x, bx, by, 26, "#c9d1da");
    if (qb > .001) [0, 1].forEach((i) => semnC(x, bx - 9 + 18 * i, by, 0, 7.5)); else if (F > .06) { semnC(x, bx + 13, by, 1, 6.5); semnC(x, bx - 13, by, 0, 6.5); }
    // rigla
    const G = x.createLinearGradient(0, ry - 15, 0, ry + 15); G.addColorStop(0, "rgba(225,240,255,.92)"); G.addColorStop(.5, "rgba(130,175,230,.62)"); G.addColorStop(1, "rgba(60,95,150,.88)"); cutieR(x, tip, ry - 15, 420, 30, 4, G, "rgba(230,242,255,.9)"); for (let a = 0; a < 380; a += 6) linie(x, tip + 8 + a, ry - 14, tip + 8 + a, ry - (a % 30 ? 9 : 4), "rgba(16,30,64,.75)", 1); const n = Math.round(qr * 100); for (let i = 0; i < n; i++) semnC(x, tip + 14 + 24 * i, ry + 4, 0, 7);
    if (fl) { x.strokeStyle = `rgba(255,240,150,${fl})`; x.lineWidth = 3; for (let i = 0; i < 6; i++) { const a = i * PI2 / 6; x.beginPath(); x.moveTo(tip + 10 * Math.cos(a), ry + 10 * Math.sin(a)); x.lineTo(tip + 24 * Math.cos(a), ry + 24 * Math.sin(a)); x.stroke(); } }
    if (Math.abs(F) > .05) { const s = F > 0 ? 1 : -1, l = 20 + 40 * Math.min(1, Math.abs(F)); sageataF(x, bx + (s > 0 ? 12 : -12), by - 46, bx + s * (12 + l), by - 46, s > 0 ? "#7ef0b0" : "#ff9f43", 5); }
    const st = qb > .001 ? (F < -.05 ? 2 : 3) : F > .06 ? 1 : 0, msg = mana > .3 ? "Biluța s-a descărcat prin corpul tău." : ["Rigla este departe. Apropie-o de biluță.", "Biluța neutră este atrasă de riglă.", "S-au atins: au același semn și se resping!", "Biluța a rămas electrizată negativ."][st]; cutieR(x, 60, 360, 520, 32, 10, "rgba(8,20,48,.84)"); scris6(x, msg, 320, 382, ["#fff", "#7ef0b0", "#ffb066", "#ffd166"][mana > .3 ? 0 : st], "center", 16);
    r.r.textContent = "−" + fx(qr, 2) + " μC"; r.b.textContent = (qb > .001 ? "−" + fx(qb, 2) : "0") + " μC"; r.i.textContent = TR(["foarte slabă", "atracție", "respingere", "foarte slabă"][st]); r.i.style.fontSize = ".85em";
  });
};

/* ---------- 5.4 Electroscopul: influență, contact, descărcare ---------- */
S.electroscop6 = (el) => {
  const box = cutie(el, "Simulare: electroscopul fără atingere");
  indemn(box, "Apropie bagheta de bilă fără s-o atingi și urmărește foițele. Ce se întâmplă când o îndepărtezi? Apoi atinge bila cu bagheta și compară.");
  const P = panza(box, 640, 400, "Un electroscop cu două foițe și o baghetă electrizată care se apropie de bila lui");
  const r = afisaj(box, [["b", "Sarcina bilei"], ["f", "Sarcina foițelor"], ["t", "Sarcina totală"]]);
  const ctl = controale(box, `<label>Bagheta <select data-k="s"><option value="1">sticlă, sarcină +</option><option value="-1">plastic, sarcină −</option></select></label>${rng("d", "Distanța până la bilă, cm", 1, 20, 1, 20)}<button class="btn primary" data-k="a">Atinge bila cu bagheta</button><button class="btn alt" data-k="m">Atinge bila cu mâna</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let atins = false, Q = 0, D = 20, th = 0, at = 0, mn = 0, sg = 1; const dep = () => { g("d").value = 20; };
  g("a").onclick = () => { at = 1.5; }; g("m").onclick = () => { mn = 1.4; }; g("s").onchange = () => { sg = +g("s").value; D = 20; dep(); };
  const sc = (s) => (Math.abs(s) < .005 ? "0" : (s > 0 ? "+" : "−") + fx(Math.abs(s), 2)) + " μC";
  manevre(P, ctl, [{ k: "d", at: () => [320 + 29 + D * 11 + 42, 80], rel: (dx) => dx / 11, zona: (X, Y) => X > 345 + D * 11 && Math.abs(Y - 48) < 24 }, { apasa: "a", at: () => [440, 150], et: "atinge cu bagheta" }, { next: "s", at: () => [440, 196], et: "altă baghetă" }, { apasa: "m", at: () => [246, 52], et: "mâna", ep: "s", zona: (X, Y) => Math.hypot(X - 320, Y - 52) < 28 }]);
  return bucla(P.c, (dt) => {
    const x = P.x, d = +g("d").value; dt = Math.min(dt, .05); ctl.querySelector('[data-v="d"]').textContent = d; const tinta = at > .5 ? 0 : d; if (at > 0) { at -= dt; if (D < .4) Q = sg * .04; if (at <= .5) dep(); }
    D += (tinta - D) * (1 - Math.exp(-dt * (at > .5 ? 9 : 4))); if (at > 0 && D < .4) atins = true; else if (D > 5) atins = false; const inf = atins ? 0 : sg * .045 / (1 + (D / 4) ** 1.7) * Math.max(0, 1 - (D / 19) ** 2); if (mn > 0) { mn -= dt; if (mn > .3 && mn < .9) Q = -2 * inf; }
    const F = Q / 2 + inf, Bq = Q / 2 - inf; th += (Math.min(40, Math.abs(F) / .04 * 40) - th) * (1 - Math.exp(-dt * 8));
    const im = foto("electroscop6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400);
    [-1, 1].forEach((s) => { x.save(); x.translate(319.5 + s * 1.5, 268); x.rotate(-s * (th + 2) * Math.PI / 180); const G = x.createLinearGradient(-8, 0, 8, 80); G.addColorStop(0, "#f7e3a0"); G.addColorStop(.4, "#c99a3a"); G.addColorStop(.7, "#f0d27c"); G.addColorStop(1, "#a87724"); x.fillStyle = G; x.beginPath(); x.moveTo(-7, 0); x.lineTo(7, 0); x.lineTo(8, 78); x.lineTo(-8, 80); x.closePath(); x.fill(); const n = Math.min(3, Math.round(Math.abs(F) * 100 * .75)); for (let i = 0; i < n; i++) semnC(x, 0, 22 + i * 21, F > 0, 6.5); x.restore(); }); cutieR(x, 312, 262, 15, 9, 2, "#8a8073");
    const n = Math.min(5, Math.round(Math.abs(Bq) * 100)); for (let i = 0; i < n; i++) { const a = -Math.PI / 4 + (i - (n - 1) / 2) * .62; semnC(x, 320 + 21 * Math.cos(a), 52 + 21 * Math.sin(a), Bq > 0, 6.5); }
    // bagheta, venind din dreapta sus
    const c = Math.cos(-.04), s = Math.sin(-.04), R = 29 + D * 11, X = 320 + R * c, Y = 52 + R * s; x.save(); x.translate(X, Y); x.rotate(-.04); const G = x.createLinearGradient(0, -10, 0, 10); (sg > 0 ? ["rgba(255,255,255,.9)", "rgba(190,225,230,.45)", "rgba(110,150,158,.85)"] : ["#8fb0dc", "#3f679f", "#1c3560"]).forEach((q, i) => G.addColorStop(i / 2, q)); cutieR(x, 0, -9, 460, 18, 9, G, "rgba(230,240,250,.75)"); x.restore(); for (let i = 0; i < 6; i++) { const q = 16 + i * 25; semnC(x, X + q * c, Y + q * s, sg > 0, 7); }
    if (mn > .2) { x.save(); x.translate(292, 46); x.rotate(.12); G.addColorStop; const H = x.createLinearGradient(0, -11, 0, 13); H.addColorStop(0, "#f3c7a6"); H.addColorStop(1, "#b97a55"); x.fillStyle = H; x.beginPath(); x.moveTo(-190, -26); x.lineTo(-86, -17); x.lineTo(-8, -9); x.quadraticCurveTo(4, 0, -8, 9); x.lineTo(-84, 13); x.lineTo(-190, 30); x.closePath(); x.fill(); x.fillStyle = "rgba(255,235,225,.8)"; x.beginPath(); x.ellipse(-7, -3, 7, 4, .1, 0, PI2); x.fill(); x.restore(); }
    const ap = Math.abs(inf) > .006, msg = mn > .2 ? "Sarcina trece prin corpul tău." : at > 0 ? "Contact: electroscopul primește sarcina baghetei." : Math.abs(Q) > .002 ? (ap ? "Electroscop electrizat, iar bagheta este aproape." : Q > 0 ? "A rămas electrizat pozitiv, chiar și fără baghetă." : "A rămas electrizat negativ, chiar și fără baghetă.") : ap ? "Influență: bila și foițele au semne opuse, totalul este 0." : "Electroscopul este neutru: foițele atârnă."; cutieR(x, 40, 362, 560, 32, 10, "rgba(8,20,48,.86)"); scris6(x, msg, 320, 384, "#ffd166", "center", 16);
    r.b.textContent = sc(Bq); r.f.textContent = sc(F); r.t.textContent = sc(Q);
  });
};
/* ---------- 5.5 Mașina electrostatică: scânteia ---------- */
S.scanteie6 = (el) => {
  const box = cutie(el, "Simulare: scânteia dintre bile");
  indemn(box, "Rotește manivela și urmărește bilele prin lupă. Apoi mărește distanța dintre ele: scânteile sar mai des sau mai rar?");
  const P = panza(box, 640, 400, "O mașină electrostatică; o lupă arată cele două bile, pe care se adună sarcini până sare o scânteie");
  const r = afisaj(box, [["q", "Încărcarea bilelor"], ["n", "Scântei"], ["t", "Timpul dintre scântei"]]);
  const ctl = controale(box, `${rng("v", "Cât de repede rotești", 0, 10, 1, 5)}${rng("d", "Distanța dintre bile, cm", .5, 3, .5, 1.5)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let q = 0, n = 0, fl = 0, t = 0, ult = 0, dt0 = null, rot = 0, F1 = [];
  const fulg = (x1, y1, x2, y2, a) => { const p = [[x1, y1]], m = 9; for (let i = 1; i < m; i++) { const u = i / m; p.push([x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + (Math.random() - .5) * a]); } p.push([x2, y2]); return p; };
  const trage = (x, p, w, c) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
  manevre(P, ctl, [{ k: "v", sina: [30, 320, 30, 90], et: "rotește", ep: "d" }, { k: "d", at: () => [530 + 33 + 17 * +g("d").value, 214], pune: (X) => (X - 563) / 17, zona: (X, Y) => Math.hypot(X - 530, Y - 250) < 98 }]);
  return bucla(P.c, (dt) => {
    const x = P.x, v = +g("v").value, d = +g("d").value; dt = Math.min(dt, .05); t += dt; rot += dt * v * .5; ctl.querySelector('[data-v="v"]').textContent = v; ctl.querySelector('[data-v="d"]').textContent = fmt(d, 1);
    q = Math.max(0, q + dt * (v * .11 - .02)); const prag = d; if (q >= prag) { q = 0; n++; fl = 1; if (ult) dt0 = t - ult; ult = t; F1 = [fulg(0, 0, 1, 0, 1), fulg(0, 0, 1, 0, 1)]; } fl = Math.max(0, fl - dt * 3.2);
    const im = foto("masina6"); if (im) x.drawImage(im, 0, 0, 640, 400); else noapte6(x, 640, 400); const k = 640 / 840, X = (a) => (a - 250) * k, Y = (a) => (a - 40) * k;
    // discul care se rotește
    if (v) { x.save(); x.translate(X(670), Y(306)); for (let i = 0; i < 12; i++) { const a = rot + i * PI2 / 12; x.strokeStyle = `rgba(220,235,255,${.05 + .012 * v})`; x.lineWidth = 7; x.beginPath(); x.arc(0, 0, 150, a, a + .22); x.stroke(); } x.restore(); sageataF(x, X(700), Y(700), X(790), Y(700), "#ffd166", 4); }
    const nv = Math.min(5, Math.round(q / prag * 5)); for (let i = 0; i < nv; i++) { semnC(x, X(598) - 12 * (i % 3), Y(128) - 13 * Math.floor(i / 3), 0, 5); semnC(x, X(746) + 12 * (i % 3), Y(128) - 13 * Math.floor(i / 3), 1, 5); }
    if (fl > .55) { const p = fulg(X(630), Y(163), X(714), Y(163), 10); trage(x, p, 7, "rgba(160,200,255,.5)"); trage(x, p, 2.6, "#fff"); }
    // lupa
    const cx = 530, cy = 250, R = 98; disc(x, cx, cy, R + 6, "rgba(4,10,26,.7)"); const G = x.createRadialGradient(cx - 20, cy - 30, 10, cx, cy, R); G.addColorStop(0, "#20386e"); G.addColorStop(1, "#0a1735"); disc(x, cx, cy, R, G); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.clip();
    const h = d * 17, r0 = 33, L = cx - h - r0, D = cx + h + r0; [[L, "#eef2f7", "#7b8797"], [D, "#eef2f7", "#7b8797"]].forEach(([a, c, e]) => sfera(x, a, cy, r0, c, e)); const m = Math.min(9, Math.round(q / prag * 9)); for (let i = 0; i < m; i++) { const a = (i - (m - 1) / 2) * .34; semnC(x, L + 24 * Math.cos(a), cy + 27 * Math.sin(a), 0, 5.5); semnC(x, D - 24 * Math.cos(a), cy + 27 * Math.sin(a), 1, 5.5); }
    if (fl > .05 && F1.length) { x.globalAlpha = Math.min(1, fl * 1.5); F1.forEach((f, j) => { const p = f.map(([a, b]) => [L + r0 + a * 2 * h, cy + (j ? -4 : 0) + b * 22]); trage(x, p, 12, "rgba(150,195,255,.35)"); trage(x, p, 3.4, "#fff"); }); const H = x.createRadialGradient(cx, cy, 4, cx, cy, 90); H.addColorStop(0, `rgba(200,225,255,${.6 * fl})`); H.addColorStop(1, "rgba(200,225,255,0)"); x.fillStyle = H; x.fillRect(cx - R, cy - R, 2 * R, 2 * R); x.globalAlpha = 1; }
    linie(x, L + r0, cy + 52, D - r0, cy + 52, "#ffd166", 2); [L + r0, D - r0].forEach((a) => linie(x, a, cy + 46, a, cy + 58, "#ffd166", 2)); scris6(x, fmt(d, 1) + " cm", cx, cy + 76, "#ffd166", "center", 16); x.restore(); x.strokeStyle = "#c9a24a"; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, R, 0, PI2); x.stroke(); if (fl > .4) scris6(x, "Poc!", 430, 130, "#fff", "center", 28);
    const msg = !v ? "Manivela stă: sarcinile nu se adună." : fl > .2 ? "Scânteie! Bilele au redevenit neutre." : q / prag > .7 ? "Încă puțin și aerul nu mai rezistă…" : "Pe bile se adună sarcini de semne opuse."; cutieR(x, 60, 362, 520, 32, 10, "rgba(8,20,48,.86)"); scris6(x, msg, 320, 384, fl > .2 ? "#fff" : "#ffd166", "center", 16);
    r.q.textContent = Math.round(100 * q / prag) + " %"; r.n.textContent = "" + n; r.t.textContent = dt0 ? fmt(dt0, 1) + " s" : "—";
  });
};

/* ---------- 5.5 Cât de departe este furtuna: timpul dintre fulger și tunet ---------- */
S.tunet6 = (el) => {
  const box = cutie(el, "Simulare: numără secundele până la tunet");
  indemn(box, "Apasă „Fulger” și numără. Când auzi tunetul, adică atunci când apare „BUM!”, apasă repede „Aud tunetul”. Apoi calculează distanța și compară.");
  const P = panza(box, 640, 400, "Un sat sub nori de furtună; un trăsnet luminează câmpul, iar tunetul ajunge la privitor mai târziu");
  const r = afisaj(box, [["t", "Timpul măsurat"], ["l", "Distanța calculată"], ["a", "Distanța adevărată"]]);
  const ctl = controale(box, `<button class="btn warm" data-k="f">Fulger</button><button class="btn primary" data-k="a" disabled>Aud tunetul</button><label>Furtuna este <select data-k="z"><option value="1">aproape</option><option value="2">mai departe</option><option value="0" selected>surpriză</option></select></label>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`);
  let st = 0, t = 0, D = 0, tm = null, fl = 0, bum = 0;      // st: 0 gata, 1 se numără, 2 măsurat
  g("f").onclick = () => { const z = g("z").value; D = Math.round((z === "1" ? 400 + Math.random() * 900 : z === "2" ? 1800 + Math.random() * 1600 : 400 + Math.random() * 3000) / 10) * 10; st = 1; t = 0; tm = null; fl = 1; bum = 0; g("a").disabled = false; g("f").disabled = true; };
  g("a").onclick = () => { if (st !== 1) return; tm = Math.round(t * 10) / 10; st = 2; g("a").disabled = true; g("f").disabled = false; };
  manevre(P, ctl, [{ at: () => [36, 42], et: () => TR(st === 1 ? "apasă la tunet" : "apasă pe cer"), zona: () => true, apasa: () => g(st === 1 ? "a" : "f").click() }]);
  return bucla(P.c, (dt) => {
    const x = P.x; dt = Math.min(dt, .1); if (st) t += dt; fl = Math.max(0, fl - dt * 1.7); const T = D / 340; if (st && t >= T && t - dt < T) bum = 1; bum = Math.max(0, bum - dt * .55);
    const n = foto("furtuna06"), d = foto("furtuna16"), tr = bum > .7 ? (Math.random() - .5) * 5 : 0; x.fillStyle = "#10131c"; x.fillRect(0, 0, 640, 400); if (n) x.drawImage(n, tr, tr / 2, 640, 400); const f = fl > .75 ? 1 : fl > .6 ? .25 : fl > .4 ? .9 : fl * 1.6; if (d && f > .02) { x.globalAlpha = Math.min(1, f); x.drawImage(d, 0, 0, 640, 400); x.globalAlpha = 1; x.fillStyle = `rgba(235,225,255,${.28 * f})`; x.fillRect(0, 0, 640, 400); }
    // unda sonoră pornește de la locul trăsnetului
    const ox = 388, oy = 330; if (st === 1 || (st === 2 && t < T)) { const u = Math.min(1, t / T); for (let i = 0; i < 4; i++) { const R = (u * 330) - i * 13; if (R > 4) { x.strokeStyle = `rgba(255,255,255,${(.5 - i * .1) * (1 - .4 * u)})`; x.lineWidth = 2.2; x.beginPath(); x.ellipse(ox, oy, R, R * .42, 0, 0, PI2); x.stroke(); } } }
    if (bum > .05) { x.globalAlpha = Math.min(1, bum * 1.6); scris6(x, "BUM!", 320, 170, "#fff", "center", 40 + 34 * bum); x.globalAlpha = 1; }
    // cronometrul
    cutieR(x, 486, 14, 140, 58, 12, "rgba(8,16,40,.85)", "#c9a24a"); scris6(x, fx(st === 2 ? tm : t, 1) + " s", 556, 54, "#ffd166", "center", 30);
    const e = tm == null ? null : Math.abs(tm - T), msg = st === 0 ? "Apasă „Fulger” și fii atent la secunde." : st === 1 ? (t < T ? "Lumina a ajuns. Sunetul este pe drum…" : "Acum! Apasă „Aud tunetul”.") : tm < T ? "Prea devreme: tunetul încă nu ajunsese." : e < .5 ? "Foarte bine! Ai măsurat aproape exact." : "Ai reacționat târziu. Mai încearcă."; cutieR(x, 60, 362, 520, 32, 10, "rgba(8,20,48,.88)"); scris6(x, msg, 320, 384, "#ffd166", "center", 16);
    r.t.textContent = tm == null ? "…" : fx(tm, 1) + " s"; r.l.textContent = tm == null ? "340 · t" : fmt(Math.round(340 * tm), 0) + " m"; r.a.textContent = tm == null ? "?" : fmt(D, 0) + " m";
  });
};

/* Magnetul din fotografie, pe fundal deschis; dir: 1 – N în dreapta */
function magnet6(x, X, Y, w, dir, u = 0) {
  const im = foto("magnet6"), k = w / 407; x.save(); x.translate(X, Y); x.rotate(u); if (im) { x.save(); x.scale(dir, 1); x.globalCompositeOperation = "multiply"; x.drawImage(im, -224 * k, -71 * k, 450 * k, 162 * k); x.restore(); } else { cutieR(x, -w / 2, -w * .12, w / 2, w * .24, 4, dir > 0 ? "#d8322f" : "#1d5fd0"); cutieR(x, 0, -w * .12, w / 2, w * .24, 4, dir > 0 ? "#1d5fd0" : "#d8322f"); }
  scris6(x, dir > 0 ? "S" : "N", -w * .27, w * .05, "#fff", "center", w * .14); scris6(x, dir > 0 ? "N" : "S", w * .27, w * .05, "#fff", "center", w * .14); x.restore();
}
/* ---------- 5.6 Testul magnetic ---------- */
S.testmag6 = (el) => {
  const box = cutie(el, "Simulare: testul magnetic");
  indemn(box, "Alege un corp și ghicește: îl atrage magnetul sau nu? Apoi apropie magnetul.");
  const P = panza(box, 640, 360, "Un magnet-bară care se apropie de corpul ales; corpurile de fier sar pe magnet");
  const r = afisaj(box, [["c", "Corpul"], ["s", "Magnetul"], ["n", "Ai testat"]]);
  const O = [["cui", "cuiul de fier", 1], ["cupru", "sârma de cupru", 0], ["lingura", "lingura de oțel", 1], ["folie", "folia de aluminiu", 0], ["lemn", "bățul uscat", 0], ["guma", "guma de șters", 0], ["sticla", "bagheta de sticlă", 0], ["rigla", "rigla de plastic", 0]];
  const ctl = controale(box, `<label>Corpul <select data-k="o">${O.map((o, i) => `<option value="${i}">${o[1]}</option>`).join("")}</select></label><button class="btn primary" data-k="p">Apropie magnetul</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let ap = false, tm = 0, m = 0, b = 0, vb = 0; const T = new Set();
  const nou = (v) => { ap = v; tm = v ? 1 : 0; g("p").textContent = TR(v ? "Îndepărtează magnetul" : "Apropie magnetul"); }; g("o").onchange = () => { nou(false); m = 0; b = 0; vb = 0; }; g("p").onclick = () => nou(!ap);
  let trg = false;
  manevre(P, ctl, [{ at: () => [130 + 190 * m, 226], start: () => { trg = true; tm = m; }, muta: (X) => { tm = Math.max(0, Math.min(1, (X - 130) / 190)); }, stop: (X, Y, a) => { trg = false; if (a.mut) { const v = tm; nou(v > .5); tm = v; } }, apasa: "p", zona: (X, Y) => Math.abs(X - 130 - 190 * m) < 90 && Math.abs(Y - 180) < 30 }, { next: "o", at: () => [600, 50], et: "alt corp", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, o = O[+g("o").value]; dt = Math.min(dt, .04); m += (tm - m) * (1 - Math.exp(-dt * (trg ? 14 : 1.9))); const im = foto("masa6"); if (im) x.drawImage(im, 0, 0, 640, 360); else { x.fillStyle = "#d3d6d6"; x.fillRect(0, 0, 640, 360); }
    const B = foto("c" + o[0]), nw = B ? B.naturalWidth / 2 : 60, nh = B ? B.naturalHeight / 2 : 200, rot = nh > nw * 1.4, k = rot ? Math.min(.95, 200 / nh) : .95, lat = (rot ? nh : nw) * k, mx = 130 + 190 * m, vf = mx + 85, st0 = 470, stg = st0 - lat / 2 + 8, gap = stg - b - vf;
    if (o[2]) { if (gap > 1) { vb += dt * 5200 / ((Math.max(8, gap) / 10 + 1.6) ** 2) * (gap < 95 ? 1 : 0); vb *= Math.exp(-dt * 2); b += vb * dt; } if (stg - b - vf <= 1) { b = stg - vf - 1; vb = 0; } } else { b = 0; if (gap < 1) b = stg - vf - 1; }
    if (B) { x.save(); x.globalCompositeOperation = "multiply"; x.translate(st0 - b, 180); if (rot) x.rotate(-Math.PI / 2); x.drawImage(B, -nw * k / 2, -nh * k / 2, nw * k, nh * k); x.restore(); } magnet6(x, mx, 180, 170, 1); if (m > .9) T.add(o[0]);
    const prins = o[2] && stg - b - vf < 3, msg = m < .25 && !prins ? "Ce crezi: îl atrage?" : prins ? "Atras! Corpul conține fier." : o[2] ? "Mai aproape…" : m > .8 ? (["cupru", "folie"].includes(o[0]) ? "Nu îl atrage, deși este metal!" : "Nu îl atrage.") : "Se apropie magnetul…"; cutieR(x, 60, 318, 520, 32, 10, "rgba(8,20,48,.88)"); scris6(x, msg, 320, 340, prins ? "#7ef0b0" : m > .8 ? "#ffb066" : "#fff", "center", 16);
    r.c.textContent = TR(o[1]); r.s.textContent = TR(prins ? "îl atrage" : m > .8 ? "nu îl atrage" : "încă nu știm"); r.n.textContent = T.size + " / " + O.length; ["c", "s"].forEach((q) => { r[q].style.fontSize = ".85em"; });
  });
};

/* ---------- 5.6 Doi magneți: atracție și respingere ---------- */
S.magneti6 = (el) => {
  const box = cutie(el, "Simulare: doi magneți față în față");
  indemn(box, "Întoarce magneții, alege distanța și dă drumul celui din dreapta. Când se atrag și când se resping?");
  const P = panza(box, 640, 300, "Doi magneți-bară pe o masă; cel din dreapta se poate mișca liber");
  const r = afisaj(box, [["p", "Față în față"], ["i", "Interacțiunea"], ["f", "Cât de puternică"]]);
  const ctl = controale(box, `<button class="btn alt" data-k="1">Întoarce-l pe cel din stânga</button><button class="btn alt" data-k="2">Întoarce-l pe cel din dreapta</button>${rng("d", "Distanța, cm", 1, 12, .5, 5)}<button class="btn primary" data-k="p">Dă-i drumul</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let A = 1, B = 1, d = 5, v = 0, lib = false, ra = 1, rb = 1;
  const opr = () => { lib = false; v = 0; d = +g("d").value; g("p").textContent = TR("Dă-i drumul"); }; g("1").onclick = () => { A = -A; opr(); }; g("2").onclick = () => { B = -B; opr(); }; g("d").addEventListener("input", opr); g("p").onclick = () => { if (lib) opr(); else { lib = true; g("p").textContent = TR("Pune-l la loc"); } };
  manevre(P, ctl, [{ apasa: "1", at: () => [100, 184], et: "întoarce", ep: "j", zona: (X, Y) => Math.abs(X - 185 + 85) < 85 && Math.abs(Y - 142) < 28 }, { k: "d", at: () => [100 + 176 + d * 19.5, 184], rel: (dx) => dx / 19.5, start: () => { if (lib) { const q = d; g("d").value = d; opr(); if (q < 1) d = q; } }, apasa: "2", zona: (X, Y) => Math.abs(X - 276 - d * 19.5) < 88 && Math.abs(Y - 142) < 28 }, { apasa: "p", at: () => [610, 30], et: () => TR(lib ? "pune-l la loc" : "dă-i drumul"), ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; dt = Math.min(dt, .03); ra += (A - ra) * (1 - Math.exp(-dt * 9)); rb += (B - rb) * (1 - Math.exp(-dt * 9)); ctl.querySelector('[data-v="d"]').textContent = fmt(+g("d").value, 1); const s = A * B, f = 1 / ((d + .8) ** 2) - 2 / ((d + 7.6) ** 2) + 1 / ((d + 14.4) ** 2);   // polii apropiați dau forța cea mai mare; s > 0: N lângă S
    if (lib) { v += (-s * f * 260 - Math.sign(v) * .8) * dt; if (Math.abs(v) < .02 && f * 260 < .8) v = 0; v *= Math.exp(-dt * 1.1); d += v * dt; if (d < .05) { d = .05; v = 0; } if (d > 13.5) { d = 13.5; v = 0; } }
    const im = foto("masa6"); if (im) x.drawImage(im, 0, 0, 640, 300); else { x.fillStyle = "#d3d6d6"; x.fillRect(0, 0, 640, 300); } const w = 170, xa = 100, xb = 100 + w + 6 + d * 19.5;
    [[xa, ra], [xb, rb]].forEach(([X, q]) => { x.save(); x.translate(X, 142); x.rotate((1 - q) / 2 * Math.PI); x.translate(-X, -142); if (Math.abs(q) > .98) { x.restore(); magnet6(x, X, 142, w, q > 0 ? 1 : -1); } else { magnet6(x, X, 142, w, 1); x.restore(); } });
    const l = 36 + 54 * Math.min(1, f * 1.6), y = 78; if (f > .004 && !(lib && d < .1)) { if (s > 0) { sageataF(x, xa + 20, y, xa + 20 + l, y, "#0b8a5f", 6); sageataF(x, xb - 20, y, xb - 20 - l, y, "#0b8a5f", 6); } else { sageataF(x, xa, y, Math.max(12, xa - l), y, "#e8590c", 6); sageataF(x, xb, y, Math.min(628, xb + l), y, "#e8590c", 6); } }
    linie(x, xa + w / 2, 212, xb - w / 2, 212, "#1b2438", 2); [xa + w / 2, xb - w / 2].forEach((a) => linie(x, a, 206, a, 218, "#1b2438", 2)); scris6(x, fmt(d < .1 ? 0 : d, 1) + " cm", (xa + xb) / 2, 238, "#ffd166", "center", 16);
    cutieR(x, 60, 258, 520, 32, 10, "rgba(8,20,48,.88)"); scris6(x, s > 0 ? (lib && d < .1 ? "S-au lipit: N și S se atrag." : "Poli de nume diferit: se atrag.") : "Poli de același nume: se resping.", 320, 280, s > 0 ? "#7ef0b0" : "#ffb066", "center", 17);
    r.p.textContent = (A > 0 ? "N" : "S") + " – " + (B > 0 ? "S" : "N"); r.i.textContent = TR(s > 0 ? "atracție" : "respingere"); r.f.textContent = TR(f > .12 ? "foarte puternică" : f > .03 ? "puternică" : f > .01 ? "slabă" : "foarte slabă"); ["i", "f"].forEach((q) => { r[q].style.fontSize = ".85em"; });
  });
};

/* ---------- 5.6 Câmpul magnetic: pilitura și busola ---------- */
S.camp6 = (el) => {
  const box = cutie(el, "Simulare: descoperă câmpul magnetic");
  indemn(box, "Trage busola cu mouse-ul sau cu degetul în jurul magnetului. Acul ei se așază mereu de-a lungul liniilor desenate de pilitură.");
  const P = panza(box, 640, 420, "Un magnet-bară înconjurat de pilitură de fier și o busolă care se poate muta"), c = P.c;
  const r = afisaj(box, [["u", "Capătul albastru arată"], ["f", "Câmpul în acest loc"]]);
  const ctl = controale(box, `${rng("a", "Rotește magnetul, °", 0, 360, 5, 0)}<label><input type="checkbox" data-k="p" checked> pilitura de fier</label>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let bx = 470, by = 110, u = 0, w = 0, sd = 11; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647, G = Array.from({ length: 2300 }, () => [rn() * 640, rn() * 420, rn(), rn() - .5]);
  const CX = 320, CY = 205, L = 78, camp = (X, Y, a) => { const p = [CX + L * Math.cos(a), CY + L * Math.sin(a)], n = [CX - L * Math.cos(a), CY - L * Math.sin(a)], d1 = [X - p[0], Y - p[1]], d2 = [X - n[0], Y - n[1]], r1 = Math.max(12, Math.hypot(...d1)) ** 3, r2 = Math.max(12, Math.hypot(...d2)) ** 3; return [d1[0] / r1 - d2[0] / r2, d1[1] / r1 - d2[1] / r2]; };
  manevre(P, ctl, [{ dir: "o", fara: 1, R: 42, at: () => [bx, by], muta: (X, Y) => { bx = Math.max(42, Math.min(598, X)); by = Math.max(42, Math.min(378, Y)); } }, { dir: "o", at: () => { const a = +g("a").value * Math.PI / 180; return [CX + 116 * Math.cos(a), CY + 116 * Math.sin(a)]; }, muta: (X, Y) => { g("a").value = ((Math.atan2(Y - CY, X - CX) * 180 / Math.PI + 360) % 360); } }]);
  return bucla(c, (dt) => {
    const x = P.x, a = +g("a").value * Math.PI / 180; dt = Math.min(dt, .04); ctl.querySelector('[data-v="a"]').textContent = g("a").value; const im = foto("masa6"); if (im) x.drawImage(im, 0, 0, 640, 420); else { x.fillStyle = "#e3e5e5"; x.fillRect(0, 0, 640, 420); } x.fillStyle = "rgba(255,255,255,.45)"; x.fillRect(0, 0, 640, 420);
    if (g("p").checked) { x.lineCap = "round"; G.forEach(([X, Y, z, e]) => { const [fx0, fy0] = camp(X, Y, a), F = Math.hypot(fx0, fy0) * 1e4, I = Math.min(1, F / 1.1); if (z > .25 + .75 * Math.min(1, F / .9)) return; const t = Math.atan2(fy0, fx0) + e * .5 * (1 - I), l = 3.5 + 6 * I; x.strokeStyle = `rgba(52,46,42,${.45 + .5 * I})`; x.lineWidth = 1 + 1 * I; x.beginPath(); x.moveTo(X - l * Math.cos(t), Y - l * Math.sin(t)); x.lineTo(X + l * Math.cos(t), Y + l * Math.sin(t)); x.stroke(); }); }
    magnet6(x, CX, CY, 180, 1, a);
    const [Fx, Fy] = camp(bx, by, a), F = Math.hypot(Fx, Fy) * 1e4, tt = Math.atan2(Fy, Fx); let d = tt - u; d = Math.atan2(Math.sin(d), Math.cos(d)); w += (d * (30 + 60 * Math.min(1, F)) - w * 6.5) * dt; u += w * dt;
    disc(x, bx + 3, by + 5, 39, "rgba(20,24,40,.3)"); const H = x.createLinearGradient(bx - 38, by - 38, bx + 38, by + 38); H.addColorStop(0, "#f2d28a"); H.addColorStop(.5, "#a97c2e"); H.addColorStop(1, "#6d4c16"); disc(x, bx, by, 38, H); disc(x, bx, by, 31, "#fbfcfd"); for (let i = 0; i < 12; i++) { const q = i * PI2 / 12; linie(x, bx + 26 * Math.cos(q), by + 26 * Math.sin(q), bx + 30 * Math.cos(q), by + 30 * Math.sin(q), "#8893a5", i % 3 ? 1 : 2); }
    x.save(); x.translate(bx, by); x.rotate(u); [["#1d5fd0", 1], ["#d8322f", -1]].forEach(([q, s]) => { x.fillStyle = q; x.beginPath(); x.moveTo(s * 27, 0); x.lineTo(0, 6.5); x.lineTo(0, -6.5); x.closePath(); x.fill(); }); disc(x, 0, 0, 3.4, "#a97c2e"); x.restore();
    const nv = Math.hypot(bx - CX - L * Math.cos(a), by - CY - L * Math.sin(a)), sv = Math.hypot(bx - CX + L * Math.cos(a), by - CY + L * Math.sin(a)), msg = Math.min(nv, sv) < 82 ? (sv < nv ? "Lângă polul S: capătul albastru (N) este atras." : "Lângă polul N: capătul albastru (N) este respins.") : "Trage busola mai aproape de un pol."; cutieR(x, 50, 384, 540, 30, 10, "rgba(8,20,48,.88)"); scris6(x, msg, 320, 405, "#ffd166", "center", 16);
    r.u.textContent = TR(sv < nv ? "spre polul S" : "dinspre polul N"); r.f.textContent = TR(F > 1.6 ? "foarte puternic" : F > .5 ? "puternic" : F > .18 ? "slab" : "foarte slab"); ["u", "f"].forEach((q) => { r[q].style.fontSize = ".85em"; });
  });
};
/* ---------- 6.1 Patru surse de lumină într-o cameră întunecată ---------- */
S.surse6 = (el) => {
  const box = cutie(el, "Simulare: ce vezi pe întuneric?");
  indemn(box, "Aprinde și stinge sursele. Apoi stinge tot și trage lumina zilei până la zero. Ce mai vezi?");
  const P = panza(box, 640, 372, "O masă cu lumânare, bec, lanternă și lampă cu gaz, care se pot aprinde sau stinge într-o cameră întunecată");
  const r = afisaj(box, [["n", "Surse aprinse"], ["v", "Se văd"], ["c", "Corpurile luminate"]]);
  const N = ["Lumânarea", "Becul", "Lanterna", "Lampa cu gaz"], ctl = controale(box, `${N.map((n, i) => `<button class="btn alt" data-k="s${i}">${n}</button>`).join("")}${rng("z", "Lumina zilei, %", 0, 100, 5, 0)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), on = [1, 0, 0, 0], a = [1, 0, 0, 0]; let am = 0, ts = 0;
  const col = () => N.forEach((n, i) => { g("s" + i).classList.toggle("warm", !!on[i]); g("s" + i).classList.toggle("alt", !on[i]); g("s" + i).setAttribute("aria-pressed", !!on[i]); }); N.forEach((n, i) => { g("s" + i).onclick = () => { on[i] = on[i] ? 0 : 1; col(); }; }); col();
  const X = [112, 246, 372, 532], Y = [118, 150, 262, 170];
  manevre(P, ctl, [...N.map((n, i) => ({ apasa: "s" + i, at: () => [X[i], 306], zona: (x, y) => Math.abs(x - X[i]) < 56 && y > 40 && y < 300 })), { k: "z", sina: [24, 290, 24, 50], et: "ziua" }]);
  return bucla(P.c, (dt) => {
    const x = P.x, z = +g("z").value; dt = Math.min(dt, .05); ts += dt; am += (z / 100 - am) * (1 - Math.exp(-dt * 6)); on.forEach((v, i) => { a[i] += (v - a[i]) * (1 - Math.exp(-dt * 9)); }); ctl.querySelector('[data-v="z"]').textContent = z;
    x.fillStyle = "#000"; x.fillRect(0, 0, 640, 372); const S0 = a[0] * .5 + a[1] * .8 + a[2] * .5 + a[3] * .5, b = Math.min(2.6, am * 2.6 + Math.min(1.15, S0)), im = foto("surse6"); if (im) { x.save(); x.globalCompositeOperation = "lighter"; for (let q = b; q > .01; q -= 1) { x.globalAlpha = Math.min(1, q); x.drawImage(im, 0, 0, 640, 333); }
      a.forEach((v, i) => { const l = foto("surse6" + i); if (l && v > .01) { x.globalAlpha = v * (i === 0 || i === 3 ? .93 + .07 * Math.sin(ts * 11 + i) * Math.sin(ts * 7) : 1); x.drawImage(l, 0, 0, 640, 333); } }); x.restore(); }
    const n = on.reduce((p, q) => p + q, 0), msg = !n && !z ? "Nu vezi nimic, deși obiectele sunt tot acolo!" : !n ? "Nicio sursă aprinsă: obiectele se văd fiindcă împrăștie lumina zilei." : "Sursa emite lumină, iar masa și celelalte obiecte o împrăștie."; x.fillStyle = "#0a1a3c"; x.fillRect(0, 333, 640, 39); scris6(x, msg, 320, 358, n || z ? "#ffd166" : "#ffb066", "center", 16);
    r.n.textContent = "" + n; r.v.textContent = TR(!n && !z ? "nimic" : n ? "surse și corpuri luminate" : "numai corpuri luminate"); r.c.textContent = TR(b < .05 ? "nu se văd" : b < .7 ? "slab luminate" : "bine luminate"); ["v", "c"].forEach((k) => { r[k].style.fontSize = ".72em"; r[k].style.whiteSpace = "normal"; r[k].style.overflowWrap = "anywhere"; r[k].style.letterSpacing = "-.03em"; });
  });
};

/* ---------- 6.1 Foi suprapuse în fața unui măr ---------- */
S.straturi6 = (el) => {
  const box = cutie(el, "Simulare: ce se vede prin foi?");
  indemn(box, "Alege materialul și numărul de foi, apoi trage foile peste măr. Când îl vezi clar, când încețoșat și când deloc?");
  const P = panza(box, 640, 372, "Un măr pe masă, peste care se trag foi din diferite materiale; alături, un aparat arată câtă lumină trece");
  const r = afisaj(box, [["l", "Lumina care trece"], ["f", "Corpul este"], ["v", "Mărul se vede"]]);
  const O = [["folie de plastic", .955, 0, "230,242,255", 0], ["sticlă mată", .86, 3, "236,240,240", 1], ["hârtie de calc", .7, 2.2, "240,238,228", 1], ["foaie de caiet", .42, 6, "250,250,250", 1], ["sticlă de ochelari de soare", .3, 0, "34,40,48", 0], ["carton", 0, 0, "176,132,84", 2]];
  const ctl = controale(box, `<label>Materialul <select data-k="m">${O.map((o, i) => `<option value="${i}">${o[0]}</option>`).join("")}</select></label>${rng("n", "Câte foi", 1, 20, 1, 1)}${rng("p", "Cât acoperă, %", 0, 100, 5, 60)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), mic = document.createElement("canvas"), mx = mic.getContext("2d");
  const W = 412, H = 330, X0 = 14, Y0 = 0;
  manevre(P, ctl, [{ k: "p", R: 40, at: () => [X0 + 12 + (W - 24) * +g("p").value / 100, 165], pune: (X) => 100 * (X - X0 - 12) / (W - 24) }, { k: "n", sina: [470, 300, 614, 300], et: () => TR("foi:") + " " + g("n").value, el: [542, 326, "center"] }, { next: "m", at: () => [466, 34], et: "alt material" }]);
  return bucla(P.c, () => {
    const x = P.x, o = O[+g("m").value], n = +g("n").value, p = +g("p").value / 100, T = Math.pow(o[1], n), B = o[2] * n; ctl.querySelector('[data-v="n"]').textContent = n; ctl.querySelector('[data-v="p"]').textContent = g("p").value; noapte6(x, 640, 372); const im = foto("mar6");
    x.save(); x.beginPath(); x.rect(X0, Y0, W, H); x.clip(); if (im) x.drawImage(im, X0, Y0 - 17, W, 365); else { x.fillStyle = "#c79a62"; x.fillRect(X0, Y0, W, H); }
    const w = 12 + (W - 24) * p; if (p > .005) { x.beginPath(); x.rect(X0, Y0, w, H); x.clip();
      if (o[4] === 2) { x.fillStyle = "rgb(176,132,84)"; x.fillRect(X0, 0, W, H); for (let i = 0; i < 70; i++) { x.fillStyle = i % 2 ? "rgba(120,84,46,.12)" : "rgba(255,230,190,.10)"; x.fillRect(X0, i * 4.8, W, 2 + i % 3); } }
      else { if (im && B > 0) { const k = Math.max(3, Math.round(W / (1 + B * 2.4))); mic.width = k; mic.height = Math.max(3, Math.round(k * 365 / W)); mx.imageSmoothingQuality = "high"; mx.drawImage(im, 0, 0, mic.width, mic.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(mic, X0, -17, W, 365); }
        const alb = o[4] ? Math.min(.985, 1 - Math.pow(.93, B) * Math.pow(o[1], .55 * n)) : Math.min(.9, 1 - Math.pow(o[0].startsWith("sti") ? .42 : .978, n)); x.fillStyle = `rgba(${o[3]},${alb})`; x.fillRect(X0, 0, W, H); if (o[4]) { x.fillStyle = `rgba(20,20,24,${.42 * (1 - T)})`; x.fillRect(X0, 0, W, H); } else for (let i = 0; i < Math.min(8, n); i++) { x.fillStyle = "rgba(255,255,255,.05)"; x.beginPath(); x.moveTo(X0 + 40 + i * 9, 0); x.lineTo(X0 + 110 + i * 9, 0); x.lineTo(X0 + 20 + i * 9, H); x.lineTo(X0 - 50 + i * 9, H); x.fill(); } } } x.restore();
    if (p > .005) for (let i = Math.min(10, n) - 1; i >= 0; i--) linie(x, X0 + w + i * 2.2, 0, X0 + w + i * 2.2, H, i % 2 ? "rgba(255,255,255,.75)" : "rgba(60,70,90,.7)", 1.4);
    // aparatul care măsoară lumina
    scris6(x, "lumina care trece", 542, 74, "#fff", "center", 14); const R = 58, cy = 160; x.beginPath(); x.arc(542, cy, R + 8, Math.PI, 0); x.closePath(); x.fillStyle = "#f4f7fb"; x.fill(); x.strokeStyle = "#c9a24a"; x.lineWidth = 4; x.stroke(); for (let i = 0; i <= 10; i++) { const u = Math.PI + i * Math.PI / 10; linie(x, 542 + R * Math.cos(u), cy + R * Math.sin(u), 542 + (R - (i % 5 ? 7 : 13)) * Math.cos(u), cy + (R - (i % 5 ? 7 : 13)) * Math.sin(u), "#1b2438", i % 5 ? 1.3 : 2.4); } const u = Math.PI + T * Math.PI; linie(x, 542, cy, 542 + (R - 5) * Math.cos(u), cy + (R - 5) * Math.sin(u), "#d6262b", 3.4); disc(x, 542, cy, 6, "#1b2438"); scris6(x, fmt(T * 100, 0) + " %", 542, 196, "#ffd166", "center", 24);
    for (let i = 0; i < 5; i++) { const y = 218 + i * 13; linie(x, 462, y, 534, y, "#ffe066", 3); cutieR(x, 538, y - 6, 6, 12, 1, `rgba(${o[3]},.9)`); x.globalAlpha = Math.max(.03, T); linie(x, 548, y, 620, y, "#ffe066", 3); x.globalAlpha = 1; }
    const f = T < .01 ? 2 : o[4] === 0 ? 0 : 1, vz = T < .01 ? 2 : B < 1 ? (T < .12 ? 1 : 0) : B > 14 ? 2 : 1, msg = f === 2 ? "Lumina nu trece: mărul din spate nu se vede." : f ? "Lumina trece, dar se împrăștie: vezi doar o pată roșie." : T < .5 ? "Vezi clar, dar mai întunecat: o parte din lumină s-a oprit." : "Lumina trece, iar mărul se vede clar."; scris6(x, vz === 2 && f === 1 ? "Sunt prea multe foi: lumina abia mai trece." : msg, 320, 358, "#ffd166", "center", 16);
    r.l.textContent = fmt(T * 100, 0) + " %"; r.f.textContent = TR(["transparent", "translucid", "opac"][f]); r.v.textContent = TR(["clar", "neclar", "deloc"][vz]); ["f", "v"].forEach((k) => { r[k].style.fontSize = ".9em"; });
  });
};

/* ---------- 6.2 Trei cartoane cu găuri ---------- */
S.cartoane6 = (el) => {
  const box = cutie(el, "Simulare: aliniază găurile");
  indemn(box, "Trage fiecare carton în sus sau în jos până când raza ajunge pe ecran. Cum trebuie să stea cele trei găuri?");
  const P = panza(box, 640, 372, "Un laser, trei cartoane cu câte o gaură și un ecran; raza trece numai dacă găurile sunt pe aceeași dreaptă");
  const r = afisaj(box, [["t", "Raza trece prin"], ["e", "Pe ecran"], ["n", "Încercări reușite"]]);
  const ctl = controale(box, `${rng("1", "Cartonul 1", -80, 80, 2, 40)}${rng("2", "Cartonul 2", -80, 80, 2, -30)}${rng("3", "Cartonul 3", -80, 80, 2, 60)}${rng("l", "Înălțimea laserului", -60, 60, 2, 0)}<button class="btn alt" data-k="a">Amestecă</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), XC = [226, 346, 466], Y0 = 176, p = [40, -30, 60]; let L = 0, bun = 0, era = false, fum = 0;
  g("a").onclick = () => { ["1", "2", "3"].forEach((k) => { g(k).value = 2 * Math.round((Math.random() - .5) * 78); }); g("l").value = 2 * Math.round((Math.random() - .5) * 50); };
  manevre(P, ctl, [{ k: "l", dir: "v", at: () => [40, Y0 + 58 - +g("l").value], pune: (X, Y) => Y0 + 58 - Y, zona: (X, Y) => X < 130 && Math.abs(Y - Y0 + +g("l").value) < 44 }, ...XC.map((X0, i) => ({ k: "" + (i + 1), dir: "v", at: () => [X0, Y0 + 72 - +g("" + (i + 1)).value], pune: (X, Y) => Y0 + 72 - Y, zona: (X, Y) => Math.abs(X - X0) < 32 && Math.abs(Y - Y0 + +g("" + (i + 1)).value) < 96 })), { apasa: "a", at: () => [30, 26], et: "amestecă" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; fum += dt; [0, 1, 2].forEach((i) => { p[i] += (+g("" + (i + 1)).value - p[i]) * (1 - Math.exp(-dt * 14)); ctl.querySelector(`[data-v="${i + 1}"]`).textContent = fmt(+g("" + (i + 1)).value / 10, 1) + " cm"; }); L += (+g("l").value - L) * (1 - Math.exp(-dt * 14)); ctl.querySelector('[data-v="l"]').textContent = fmt(+g("l").value / 10, 1) + " cm";
    const G = x.createLinearGradient(0, 0, 0, 372); G.addColorStop(0, "#10151c"); G.addColorStop(.8, "#1a2029"); G.addColorStop(.801, "#3a2a1c"); G.addColorStop(1, "#1c130c"); x.fillStyle = G; x.fillRect(0, 0, 640, 372);
    const yl = Y0 - L, ok = p.map((v) => Math.abs(v - L) < 6.5), k = ok[0] ? (ok[1] ? (ok[2] ? 3 : 2) : 1) : 0, xe = k === 3 ? 590 : XC[k] - 5; if (k === 3 && !era) bun++; era = k === 3;
    // laserul din fotografie
    const im = foto("laser6"); linie(x, 62, yl + 30, 62, 300, "#6d7683", 7); if (im) { x.save(); x.beginPath(); if (x.roundRect) x.roundRect(6, yl - 44, 120, 78, 8); else x.rect(6, yl - 44, 120, 78); x.clip(); x.drawImage(im, -2, yl - 53.5, 138, 106); x.restore(); } else cutieR(x, 20, yl - 12, 100, 24, 5, "#222a35");
    // ecranul
    x.fillStyle = "#e9edf1"; x.beginPath(); x.moveTo(590, 60); x.lineTo(612, 46); x.lineTo(612, 306); x.lineTo(590, 298); x.closePath(); x.fill();
    const raza = (a, b) => { x.save(); x.globalCompositeOperation = "lighter"; [["rgba(40,255,110,.12)", 13], ["rgba(60,255,130,.35)", 5], ["#b9ffd0", 1.8]].forEach(([c, w]) => linie(x, a, yl, b, yl, c, w)); x.restore(); };
    const carton = (i) => { const X = XC[i], y = Y0 - p[i]; x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(X + 6, 302, 40, 7, 0, 0, PI2); x.fill(); linie(x, X, y + 80, X, 300, "#8b95a5", 5); const q = x.createLinearGradient(X - 24, 0, X + 24, 0); q.addColorStop(0, "#d9b27c"); q.addColorStop(1, "#a87a45"); x.beginPath(); x.moveTo(X - 22, y - 76); x.lineTo(X + 22, y - 92); x.lineTo(X + 22, y + 76); x.lineTo(X - 22, y + 92); x.closePath(); x.fillStyle = q; x.fill(); x.strokeStyle = "#6e4c26"; x.lineWidth = 1.5; x.stroke(); x.fillStyle = "#0c1016"; x.beginPath(); x.ellipse(X, y, 5, 8, 0, 0, PI2); x.fill(); scris6(x, "" + (i + 1), X, y - 48, "#fff", "center", 17); };
    // segmentele razei se desenează în spatele cartoanelor următoare
    for (let i = 0; i < 3; i++) { if (i <= k) raza(i ? XC[i - 1] : 122, XC[i]); carton(i); } if (k === 3) { raza(XC[2], 600); }
    if (k < 3) { const h = x.createRadialGradient(xe - 6, yl, 1, xe - 6, yl, 16); h.addColorStop(0, "rgba(200,255,215,.95)"); h.addColorStop(1, "rgba(40,255,110,0)"); x.fillStyle = h; x.fillRect(xe - 24, yl - 18, 36, 36); } else { const h = x.createRadialGradient(601, yl, 1, 601, yl, 26); h.addColorStop(0, "#f2fff5"); h.addColorStop(.25, "rgba(60,255,120,.95)"); h.addColorStop(1, "rgba(40,255,110,0)"); x.fillStyle = h; x.fillRect(574, yl - 28, 54, 56); }
    if (k === 3) linie(x, 130, yl - 14, 585, yl - 14, "rgba(255,224,102,.75)", 1.6, true);
    scris6(x, "ecranul", 598, 34, "#fff", "center", 13); cutieR(x, 40, 332, 560, 32, 10, "rgba(8,20,48,.9)"); scris6(x, k === 3 ? "Găurile sunt pe aceeași dreaptă: lumina merge drept!" : ["Raza este oprită de cartonul 1.", "Raza este oprită de cartonul 2.", "Raza este oprită de cartonul 3."][k], 320, 354, k === 3 ? "#7ef0b0" : "#ffd166", "center", 16);
    r.t.textContent = k + " / 3"; r.e.textContent = TR(k === 3 ? "pată verde" : "întuneric"); r.n.textContent = "" + bun; r.e.style.fontSize = ".9em";
  });
};

/* ---------- 6.2 Fascicule: paralel, divergent, convergent ---------- */
S.fascicule6 = (el) => {
  const box = cutie(el, "Simulare: trei feluri de fascicule");
  indemn(box, "Rotește inelul lanternei ca să deschizi sau să strângi fasciculul, apoi mută peretele. Cum se schimbă pata de lumină?");
  const P = panza(box, 640, 372, "O lanternă care trimite un fascicul spre un perete mobil; razele sunt paralele, se depărtează sau se strâng");
  const r = afisaj(box, [["f", "Fasciculul este"], ["l", "Distanța până la perete"], ["d", "Diametrul petei"]]);
  const ctl = controale(box, `${rng("a", "Inelul lanternei, °", -10, 12, 1, 6)}${rng("l", "Distanța până la perete, cm", 20, 90, 1, 70)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), X0 = 132, CY = 162, K = 5, R0 = 25; let A = 6, D = 70;       // 5 px = 1 cm; la ieșire fasciculul are 10 cm
  manevre(P, ctl, [{ k: "l", at: () => [X0 + K * +g("l").value + 12, 322], pune: (X) => (X - 12 - X0) / K, zona: (X, Y) => Math.abs(X - X0 - 12 - K * +g("l").value) < 26 && Y > 20 && Y < 310 }, { k: "a", dir: "v", R: 40, at: () => [104, CY + 46 - 2.6 * (+g("a").value - 1)], pune: (X, Y) => 1 + (CY + 46 - Y) / 2.6, et: "inelul", ep: "s" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; A += (+g("a").value - A) * (1 - Math.exp(-dt * 10)); D += (+g("l").value - D) * (1 - Math.exp(-dt * 12)); ctl.querySelector('[data-v="a"]').textContent = String(g("a").value).replace("-", "−"); ctl.querySelector('[data-v="l"]').textContent = g("l").value; const t = Math.tan(A * Math.PI / 180), h = (X) => R0 + (X - X0) * t, XW = X0 + K * D, hw = Math.max(2.2, Math.abs(h(XW)));
    const G = x.createLinearGradient(0, 0, 0, 372); G.addColorStop(0, "#0c1118"); G.addColorStop(.82, "#171d27"); G.addColorStop(.821, "#38291b"); G.addColorStop(1, "#1b120b"); x.fillStyle = G; x.fillRect(0, 0, 640, 372);
    // peretele
    const w = x.createLinearGradient(XW, 0, XW + 26, 0); w.addColorStop(0, "#5a6270"); w.addColorStop(1, "#343b47"); x.fillStyle = w; x.beginPath(); x.moveTo(XW, 26); x.lineTo(XW + 26, 12); x.lineTo(XW + 26, 316); x.lineTo(XW, 306); x.closePath(); x.fill();
    // fasciculul
    const foc = t < 0 ? X0 - R0 / t : 1e9, pas = 4; x.save(); x.globalCompositeOperation = "lighter"; for (let X = X0; X < XW; X += pas) { const q = Math.max(1.6, Math.abs(h(X))), u = Math.min(.62, .3 * Math.sqrt(R0 / q)); x.fillStyle = `rgba(255,240,190,${u})`; x.fillRect(X, CY - q, Math.min(pas, XW - X), 2 * q); }
    const al = Math.min(1, .95 * Math.sqrt(R0 / hw)), S1 = x.createRadialGradient(0, 0, 0, 0, 0, 1); S1.addColorStop(0, `rgba(255,250,225,${al})`); S1.addColorStop(.8, `rgba(255,240,190,${al * .8})`); S1.addColorStop(1, "rgba(255,240,190,0)"); x.save(); x.beginPath(); x.moveTo(XW, 26); x.lineTo(XW + 26, 12); x.lineTo(XW + 26, 316); x.lineTo(XW, 306); x.closePath(); x.clip(); x.translate(XW + 12, CY); x.scale(Math.max(3, Math.min(13, hw * .3)), hw * 1.08); x.fillStyle = S1; x.beginPath(); x.arc(0, 0, 1, 0, PI2); x.fill(); x.restore(); x.restore();
    // razele
    [-1, -.5, 0, .5, 1].forEach((s) => { const y0 = CY + s * R0, y1 = CY + s * h(XW); linie(x, X0, y0, XW, y1, s === 0 ? "rgba(255,120,40,.75)" : "rgba(255,150,60,.95)", s === 0 ? 1.4 : 2); const m = X0 + (XW - X0) * .32, ym = CY + s * h(m), an = Math.atan2(y1 - y0, XW - X0); x.save(); x.translate(m, ym); x.rotate(an); x.fillStyle = "#ff9f43"; x.beginPath(); x.moveTo(8, 0); x.lineTo(-4, -5); x.lineTo(-4, 5); x.closePath(); x.fill(); x.restore(); });
    if (foc < XW) { disc(x, foc, CY, 5, "#fff"); scris6(x, "punctul de întâlnire", foc, CY - 44, "#fff", "center", 13); }
    // lanterna
    let L = x.createLinearGradient(0, CY - 20, 0, CY + 20); L.addColorStop(0, "#5a6473"); L.addColorStop(.35, "#2a313c"); L.addColorStop(1, "#0f1319"); cutieR(x, 8, CY - 17, 74, 34, 6, L); L = x.createLinearGradient(0, CY - 32, 0, CY + 32); L.addColorStop(0, "#7d8897"); L.addColorStop(.35, "#39424f"); L.addColorStop(1, "#151a21"); x.fillStyle = L; x.beginPath(); x.moveTo(80, CY - 17); x.lineTo(92, CY - 31); x.lineTo(128, CY - 31); x.lineTo(128, CY + 31); x.lineTo(92, CY + 31); x.lineTo(80, CY + 17); x.closePath(); x.fill(); for (let i = 0; i < 11; i++) { const y = CY - 28 + ((i * 5.6 + A * 2.6 + 90) % 56); linie(x, 94, y, 116, y, "rgba(255,255,255,.2)", 1.4); } x.fillStyle = "#fffbe0"; x.beginPath(); x.ellipse(129, CY, 4, R0 + 2, 0, 0, PI2); x.fill();
    const d = 2 * hw / K, f = Math.abs(A) < .6 ? 0 : A > 0 ? 1 : 2; linie(x, X0, 290, XW, 290, "#ffd166", 1.6); [X0, XW].forEach((X) => linie(x, X, 284, X, 296, "#ffd166", 1.6)); scris6(x, fmt(D, 0) + " cm", (X0 + XW) / 2, 282, "#ffd166", "center", 14);
    cutieR(x, 40, 338, 560, 30, 10, "rgba(8,20,48,.9)"); scris6(x, f === 0 ? "Raze paralele: pata nu se schimbă când muți peretele." : f === 1 ? "Raze care se depărtează: departe, pata este mare și slabă." : foc < XW ? "Razele s-au întâlnit, apoi au început să se depărteze." : "Razele se strâng spre un punct.", 320, 358, "#ffd166", "center", 16);
    r.f.textContent = TR(["paralel", "divergent", "convergent"][f]); r.l.textContent = g("l").value + " cm"; r.d.textContent = fmt(d, 0) + " cm"; r.f.style.fontSize = ".9em";
  });
};

/* ---------- 6.2 De la ce distanță te vede șoferul? ---------- */
S.drum6 = (el) => {
  const box = cutie(el, "Simulare: de la ce distanță te vede șoferul?");
  indemn(box, "Alege hainele și pornește mașina. Ea merge cu 50 km/h și are nevoie de 28 m ca să se oprească. Apucă șoferul să frâneze?");
  const P = panza(box, 640, 384, "Un drum noaptea, văzut din mașină; un pieton merge pe margine, iar o lupă îl arată mărit");
  const r = afisaj(box, [["d", "Distanța până la pieton"], ["v", "Se vede de la"], ["o", "Oprirea"]]);
  const O = [["albastre", 18, "#16264f"], ["roșii", 24, "#a3201f"], ["galbene", 37, "#d9b21c"], ["albe", 55, "#e6e8ea"], ["cu vestă reflectorizantă", 200, "#b7e01c"]];
  const ctl = controale(box, `<label>Hainele sunt <select data-k="h">${O.map((o, i) => `<option value="${i}">${o[0]}</option>`).join("")}</select></label>${rng("d", "Distanța, m", 5, 220, 1, 120)}<button class="btn primary" data-k="p">Pornește mașina</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`); let D = 120, mers = false, v = 0, fr = false, st = "", ts = 0;
  const gata = () => { mers = false; v = 0; g("p").textContent = TR("Pornește mașina"); }; g("d").addEventListener("input", () => { D = +g("d").value; st = ""; gata(); }); g("h").onchange = () => { st = ""; if (mers) gata(); };
  g("p").onclick = () => { if (mers) return gata(); D = Math.max(120, O[+g("h").value][1] + 15); mers = true; fr = false; st = ""; v = 13.9; ts = 0; g("p").textContent = TR("Oprește simularea"); };
  const VX = 320, VY = 231, om = (x, X, Y, h, o, vis, ref) => { const k = h / 100, c = (s) => { const q = parseInt(s.slice(1), 16), f = .05 + .95 * vis; return `rgb(${[q >> 16, q >> 8 & 255, q & 255].map((n) => Math.round(n * f + 6)).join(",")})`; }; x.save(); x.translate(X, Y); x.scale(k, k); x.lineCap = "round"; const m = ts * 6; [[-1, Math.sin(m)], [1, -Math.sin(m)]].forEach(([s, q]) => { x.strokeStyle = c("#2b3040"); x.lineWidth = 11; x.beginPath(); x.moveTo(s * 5, -44); x.lineTo(s * 7 + q * 3, -4 - Math.abs(q) * 2); x.stroke(); }); x.fillStyle = c(o[2]); x.beginPath(); if (x.roundRect) x.roundRect(-15, -82, 30, 42, 8); else x.rect(-15, -82, 30, 42); x.fill(); x.strokeStyle = c(o[2]); x.lineWidth = 8; [[-1, 1], [1, -1]].forEach(([s, q]) => { x.beginPath(); x.moveTo(s * 15, -76); x.lineTo(s * 20, -46 + q * 2 * Math.sin(m)); x.stroke(); }); disc(x, 0, -92, 9.5, c("#6a4a36")); if (ref) { x.fillStyle = `rgba(255,255,255,${.25 + .75 * vis})`; x.fillRect(-15, -58, 30, 5); x.fillRect(-15, -48, 30, 5); x.fillRect(-10, -82, 5, 26); x.fillRect(5, -82, 5, 26); } x.restore(); };
  manevre(P, ctl, [{ k: "d", dir: "h", R: 34, at: () => { const u = Math.log(D / 5) / Math.log(220 / 5); return [60 + 300 * u, 318]; }, pune: (X) => 5 * Math.pow(220 / 5, Math.max(0, Math.min(1, (X - 60) / 300))), et: "distanța", ep: "u" }, { next: "h", at: () => [30, 30], et: "alte haine" }, { apasa: "p", at: () => [30, 62], et: () => TR(mers ? "oprește" : "pornește mașina") }]);
  return bucla(P.c, (dt) => {
    const x = P.x, o = O[+g("h").value]; dt = Math.min(dt, .05); ts += dt;
    if (mers) { const vede = D <= o[1]; if (vede && !fr) fr = D; if (fr && fr - D > 13.9) v = Math.max(0, v - 6.9 * dt); D -= v * dt; if (v <= .05) { st = "ok"; gata(); } else if (D <= 5) { D = 5; st = "nu"; gata(); } g("d").value = Math.round(D); }
    ctl.querySelector('[data-v="d"]').textContent = Math.round(D); const im = foto("drum6"); if (im) x.drawImage(im, 0, 0, 640, 384); else { x.fillStyle = "#0b0e12"; x.fillRect(0, 0, 640, 384); }
    for (let i = 0; i < 14; i++) { const z = 6 * Math.pow(1.32, i) + ((D * 1) % 1) * 0, y = VY + 900 / z, y2 = VY + 900 / (z * 1.13); linie(x, VX, Math.min(384, y), VX, y2, "rgba(235,235,225,.55)", Math.max(.8, 60 / z)); }
    const vis = D <= o[1] ? Math.min(1, .55 + .45 * (1 - D / o[1])) : Math.max(.02, .3 * Math.exp(-(D - o[1]) / (o[1] * .12))), Y = VY + 900 / D, X = VX + 2400 / D, H = 1200 / D; om(x, X, Y, H, o, vis, o[1] === 200); if (o[1] === 200 && D <= 200) { const q = x.createRadialGradient(X, Y - H * .6, 1, X, Y - H * .6, 8 + H * .5); q.addColorStop(0, "rgba(255,255,255,.55)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(X - 70, Y - H * .6 - 70, 140, 140); }
    // lupa
    const lx = 528, ly = 92, R = 70; disc(x, lx, ly, R + 5, "#c9a24a"); disc(x, lx, ly, R, "#07090c"); x.save(); x.beginPath(); x.arc(lx, ly, R, 0, PI2); x.clip(); const s = Math.max(.8, 118 / H); if (im) x.drawImage(im, (X - R / s) * 2, (Y - H / 2 - R / s) * 2, 4 * R / s, 4 * R / s, lx - R, ly - R, 2 * R, 2 * R); om(x, lx, ly + H * s / 2 * .98, H * s, o, vis, o[1] === 200); x.restore(); linie(x, X, Y - H, lx - 10, ly + R + 5, "rgba(201,162,74,.5)", 1.2, true);
    linie(x, 60, 318, 360, 318, "rgba(5,14,40,.6)", 7); linie(x, 60, 318, 360, 318, "rgba(255,255,255,.6)", 3); [28, o[1]].forEach((d, i) => { const q = 60 + 300 * Math.log(d / 5) / Math.log(220 / 5); linieF(x, q, 306, q, 330, i ? "#7ef0b0" : "#ff7a5c", 3); });
    const vd = D <= o[1], msg = st === "ok" ? "Mașina s-a oprit la timp!" : st === "nu" ? "Prea târziu: șoferul l-a văzut, dar nu a mai avut loc să frâneze." : mers ? (vd ? "Șoferul vede pietonul și frânează!" : "Șoferul încă nu vede pietonul…") : vd ? "De aici șoferul îl vede." : "De aici șoferul nu îl vede."; cutieR(x, 30, 344, 580, 32, 10, "rgba(8,20,48,.9)"); scris6(x, msg, 320, 366, st === "nu" ? "#ff9f8a" : st === "ok" || vd ? "#7ef0b0" : "#ffd166", "center", 16);
    r.d.textContent = Math.round(D) + " m"; r.v.textContent = o[1] + " m"; r.o.textContent = TR(o[1] >= 28 ? "oprește la timp" : "nu are loc"); r.o.style.fontSize = ".85em";
  });
};
/* ---------- 6.3 Umbra și penumbra unei bile ---------- */
S.umbra6 = (el) => {
  const box = cutie(el, "Simulare: umbră și penumbră");
  indemn(box, "Mută lampa și bila, apoi mărește lampa. Când are umbra margini clare și când apare penumbra?");
  const P = panza(box, 640, 400, "O lampă, o bilă și un perete văzute din lateral, cu razele de la marginile lămpii; în dreapta, peretele văzut din față, cu umbra și penumbra");
  const r = afisaj(box, [["u", "Diametrul umbrei"], ["p", "Lățimea penumbrei"], ["m", "Marginile umbrei"]]);
  const ctl = controale(box, `${rng("a", "Mărimea lămpii, cm", 1, 20, 1, 2)}${rng("l", "Lampa, cm până la perete", 60, 90, 1, 88)}${rng("b", "Bila, cm până la perete", 10, 50, 1, 30)}`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), K = 4, XP = 392, CY = 172, R = 20; let A = 2, L = 88, B = 30;
  manevre(P, ctl, [{ k: "l", R: 40, at: () => [XP - K * +g("l").value, 268], pune: (X) => (XP - X) / K, et: "lampa", ep: "j", zona: (X, Y) => Math.abs(X - XP + K * +g("l").value) < 26 && Math.abs(Y - CY) < 60 }, { k: "b", at: () => [XP - K * +g("b").value, 268], pune: (X) => (XP - X) / K, et: "bila", ep: "j", zona: (X, Y) => Math.hypot(X - XP + K * +g("b").value, Y - CY) < 34 }, { k: "a", sina: [40, 330, 200, 330], et: "mărimea lămpii", el: [216, 335, "left"] }]);
  return bucla(P.c, (dt) => {
    const x = P.x, f = 1 - Math.exp(-dt * 12); A += (+g("a").value - A) * f; L += (+g("l").value - L) * f; B += (+g("b").value - B) * f; ["a", "l", "b"].forEach((k) => { ctl.querySelector(`[data-v="${k}"]`).textContent = g(k).value; }); const G = x.createLinearGradient(0, 0, 0, 400); G.addColorStop(0, "#0d1219"); G.addColorStop(.71, "#171e29"); G.addColorStop(.711, "#34271b"); G.addColorStop(1, "#1a120b"); x.fillStyle = G; x.fillRect(0, 0, 640, 400);
    const xl = XP - K * L, xb = XP - K * B, a = K * A / 2, q = (XP - xb) / (xb - xl), U = R + (R - a) * q, Q = R + (R + a) * q;
    // razele de la marginile lămpii, tangente la bilă
    x.save(); x.beginPath(); x.rect(0, 0, XP, 284); x.clip(); x.fillStyle = "rgba(255,236,170,.14)"; x.beginPath(); x.moveTo(xl, CY - a); x.lineTo(XP, -90); x.lineTo(XP, 460); x.lineTo(xl, CY + a); x.closePath(); x.fill();
    x.fillStyle = "rgba(8,12,18,.5)"; x.beginPath(); x.moveTo(xb, CY - R); x.lineTo(XP, CY - Q); x.lineTo(XP, CY + Q); x.lineTo(xb, CY + R); x.closePath(); x.fill(); x.fillStyle = "rgba(0,0,0,.72)"; x.beginPath(); if (U > 0) { x.moveTo(xb, CY - R); x.lineTo(XP, CY - U); x.lineTo(XP, CY + U); x.lineTo(xb, CY + R); } else { const z = R * (XP - xb) / (R - U); x.moveTo(xb, CY - R); x.lineTo(xb + z, CY); x.lineTo(xb, CY + R); } x.closePath(); x.fill();
    [1, -1].forEach((s) => { linie(x, xl, CY - s * a, XP, CY - s * U, "#ffd166", 1.8); linie(x, xl, CY + s * a, XP, CY - s * Q, "#ff9f43", 1.8, true); }); x.restore();
    // lampa
    const H = x.createRadialGradient(xl, CY, a * .5, xl, CY, a + 46); H.addColorStop(0, "rgba(255,240,180,.75)"); H.addColorStop(1, "rgba(255,240,180,0)"); x.fillStyle = H; x.fillRect(xl - 90, CY - 90, 180, 180); linie(x, xl, CY + a, xl, 284, "#6d7683", 5); sfera(x, xl, CY, Math.max(3, a), "#fffef2", "#ffe9a8");
    linie(x, xb, CY + R, xb, 284, "#8b95a5", 4); sfera(x, xb, CY, R, "#ff8f7a", "#7d1710"); const W = x.createLinearGradient(XP, 0, XP + 14, 0); W.addColorStop(0, "#f3ead9"); W.addColorStop(1, "#9c9282"); x.fillStyle = W; x.fillRect(XP, 20, 14, 264);
    // peretele văzut din față
    const X0 = 432, Y0 = 30, D = 196, cx = X0 + D / 2, cy = Y0 + D / 2, s = .8, im = foto("perete6"); x.save(); x.beginPath(); if (x.roundRect) x.roundRect(X0, Y0, D, D, 10); else x.rect(X0, Y0, D, D); x.clip(); if (im) x.drawImage(im, X0, Y0, D, D); else { x.fillStyle = "#e8dccb"; x.fillRect(X0, Y0, D, D); } const u = Math.max(0, U) * s, p = Q * s, V = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(p, 1)), k0 = U > 0 ? 1 : Math.min(1, (R * R) / (a * a) * 1.1); V.addColorStop(0, `rgba(8,5,3,${.93 * k0})`); V.addColorStop(Math.min(.995, u / p), `rgba(8,5,3,${.93 * k0})`); const m = u / p; [.25, .5, .75].forEach((z) => V.addColorStop(Math.min(.998, m + (1 - m) * z), `rgba(8,5,3,${.93 * k0 * (1 - z) * .82})`)); V.addColorStop(1, "rgba(8,5,3,0)"); x.fillStyle = V; x.beginPath(); x.arc(cx, cy, p, 0, PI2); x.fill();
    if (u > 26) scris6(x, "umbră", cx, cy + 5, "#fff", "center", 14); if (p - u > 20) scris6(x, "penumbră", cx, Math.min(Y0 + D - 8, cy + (u + p) / 2 + 5), "#ffe9b0", "center", 13); x.restore(); x.strokeStyle = "#c9a24a"; x.lineWidth = 3; x.strokeRect(X0, Y0, D, D); scris6(x, "peretele văzut din față", cx, Y0 + D + 20, "#fff", "center", 13);
    const cl = Q - Math.max(0, U), msg = U <= 0 ? "Lampa este prea mare: umbra completă nu mai ajunge la perete." : cl < 14 ? "Sursă mică: umbra are margini clare." : "Sursă mare: în jurul umbrei apare penumbra."; cutieR(x, 40, 362, 560, 30, 10, "rgba(8,20,48,.9)"); scris6(x, msg, 320, 382, "#ffd166", "center", 16);
    r.u.textContent = fmt(Math.max(0, 2 * U / K), 0) + " cm"; r.p.textContent = fmt(cl / K, 1) + " cm"; r.m.textContent = TR(U <= 0 ? "nu există umbră" : cl < 14 ? "clare" : cl < 50 ? "puțin neclare" : "foarte neclare"); r.m.style.fontSize = ".8em"; r.m.style.whiteSpace = "normal";
  });
};

/* ---------- 6.3 Umbra în timpul zilei, la Chișinău (47° N); privim spre sud, ora este cea solară ---------- */
S.ceas6 = (el) => {
  const box = cutie(el, "Simulare: umbra în timpul zilei");
  indemn(box, "Trage Soarele pe cer. Când este umbra cea mai scurtă? Alege apoi iarna și compară. Punctele galbene arată vârful umbrei la fiecare oră.");
  const P = panza(box, 640, 400, "Un copil pe o câmpie, văzut spre sud; Soarele se mișcă de la est la vest, iar umbra copilului se rotește și își schimbă lungimea");
  const r = afisaj(box, [["o", "Ora solară"], ["l", "Lungimea umbrei"], ["s", "Umbra cade spre"]]);
  const ctl = controale(box, `${rng("o", "Ora", 4, 20, .25, 9)}<label>Ziua <select data-k="z"><option value="23.4">21 iunie</option><option value="0">21 martie</option><option value="-23.4">21 decembrie</option></select></label>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), FI = 47 * Math.PI / 180, CX = 320, CY = 268, M = 42; let O = 9, DE = 23.4;
  const poz = (o, d) => { const h = (o - 12) * Math.PI / 12, e = d * Math.PI / 180; return [Math.cos(e) * Math.sin(h), Math.sin(FI) * Math.cos(e) * Math.cos(h) - Math.cos(FI) * Math.sin(e), Math.sin(FI) * Math.sin(e) + Math.cos(FI) * Math.cos(e) * Math.cos(h)]; }, ecr = ([w, , a]) => [CX + 285 * w, CY - 6 - 235 * a], varf = ([w, s, a], h = 1.5) => { let q = h / a; return [CX - w * q * M, CY + s * q * M * .52]; };
  manevre(P, ctl, [{ dir: "o", R: 46, at: () => { const q = ecr(poz(+g("o").value, +g("z").value)); return [q[0], Math.min(q[1], CY + 30)]; }, muta: (X, Y) => { let b = 12, m = 1e9; for (let o = 4; o <= 20; o += .25) { const q = ecr(poz(o, +g("z").value)), d = Math.hypot(q[0] - X, (q[1] - Y) * .8); if (d < m) { m = d; b = o; } } if (+g("o").value !== b) { g("o").value = b; g("o").dispatchEvent(new Event("input", { bubbles: true })); } } }, { next: "z", at: () => [28, 26], et: () => g("z").selectedOptions[0].textContent }]);
  return bucla(P.c, (dt) => {
    const x = P.x, f = 1 - Math.exp(-dt * 12); O += (+g("o").value - O) * f; DE += (+g("z").value - DE) * f; const q = poz(O, DE), a = q[2], zi = Math.max(0, Math.min(1, (a + .06) / .22)); ctl.querySelector('[data-v="o"]').textContent = Math.floor(+g("o").value) + ":" + String(Math.round((+g("o").value % 1) * 60)).padStart(2, "0"); const mix = (u, v) => `rgb(${u.map((c, i) => Math.round(c + (v[i] - c) * zi)).join(",")})`;
    let G = x.createLinearGradient(0, 0, 0, CY); G.addColorStop(0, mix([9, 16, 40], [58, 128, 214])); G.addColorStop(1, mix([40, 38, 70], a < .3 ? [250, 200, 150] : [190, 222, 246])); x.fillStyle = G; x.fillRect(0, 0, 640, CY); const iarna = DE < -8;
    x.fillStyle = mix([22, 28, 38], iarna ? [150, 165, 185] : [96, 128, 104]); x.beginPath(); x.moveTo(0, CY); for (let X = 0; X <= 640; X += 16) x.lineTo(X, CY - 14 - 9 * Math.sin(X / 70) - 5 * Math.sin(X / 23 + 1)); x.lineTo(640, CY); x.fill();
    G = x.createLinearGradient(0, CY - 6, 0, 400); if (iarna) { G.addColorStop(0, mix([30, 38, 56], [214, 224, 236])); G.addColorStop(1, mix([40, 48, 68], [244, 248, 252])); } else { G.addColorStop(0, mix([16, 30, 22], [112, 158, 78])); G.addColorStop(1, mix([20, 36, 24], [140, 184, 88])); } x.fillStyle = G; x.fillRect(0, CY - 6, 640, 140);
    // drumul Soarelui și Soarele
    x.strokeStyle = "rgba(255,255,255,.4)"; x.lineWidth = 1.6; x.setLineDash([5, 7]); x.beginPath(); let pr = true; for (let o = 4; o <= 20.01; o += .2) { const p = poz(o, DE); if (p[2] < 0) { pr = true; continue; } const e = ecr(p); pr ? x.moveTo(...e) : x.lineTo(...e); pr = false; } x.stroke(); x.setLineDash([]);
    if (a > -.05) { const [sx, sy] = ecr(q), H = x.createRadialGradient(sx, sy, 6, sx, sy, 80); H.addColorStop(0, "rgba(255,248,210,.95)"); H.addColorStop(.25, "rgba(255,226,140,.45)"); H.addColorStop(1, "rgba(255,220,130,0)"); x.save(); x.beginPath(); x.rect(0, 0, 640, CY - 8); x.clip(); x.fillStyle = H; x.fillRect(sx - 80, sy - 80, 160, 160); disc(x, sx, sy, 17, "#fff6d2"); x.restore(); }
    // cadranul de pe pământ: vârful umbrei la fiecare oră
    x.save(); x.beginPath(); x.rect(0, CY - 6, 640, 100); x.clip(); for (let o = 5; o <= 19; o++) { const p = poz(o, DE); if (p[2] < .09) continue; const v = varf(p); disc(x, v[0], v[1], 3, "#ffd166"); if (Math.abs(v[0] - CX) < 290 && o % (iarna ? 1 : 2) === 0) scris6(x, "" + o, v[0], v[1] + 15, "#fff", "center", 11); } x.restore();
    let lung = 0; if (a > .02) { const [vx, vy] = varf([q[0], q[1], Math.max(a, .09)]), dx = vx - CX, dy = vy - CY, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; lung = 1.5 * Math.sqrt(1 - a * a) / a; x.save(); x.beginPath(); x.rect(0, CY - 5, 640, 140); x.clip(); x.fillStyle = `rgba(12,20,34,${.25 + .4 * Math.min(1, a * 2.5)})`; x.beginPath(); x.moveTo(CX + nx * 6, CY + ny * 3); x.lineTo(CX + dx * .72 + nx * 11, CY + dy * .72 + ny * 6); x.lineTo(CX + dx * .76 + nx * 5, CY + dy * .76 + ny * 3); x.arc(CX + dx * .9, CY + dy * .9, Math.min(8, 3 + l * .08), 0, PI2); x.lineTo(CX + dx * .76 - nx * 5, CY + dy * .76 - ny * 3); x.lineTo(CX + dx * .72 - nx * 11, CY + dy * .72 - ny * 6); x.lineTo(CX - nx * 6, CY - ny * 3); x.closePath(); x.fill(); x.restore(); }
    // copilul (1,5 m)
    const h = 1.5 * M, c = (u) => mix(u.map((v) => v * .35), u); x.save(); x.translate(CX, CY); x.scale(h / 100, h / 100); x.lineCap = "round"; x.strokeStyle = c([46, 62, 98]); x.lineWidth = 12; linie(x, -6, -42, -7, -4, c([46, 62, 98]), 12); linie(x, 6, -42, 7, -4, c([46, 62, 98]), 12); cutieR(x, -15, -82, 30, 42, 8, c(iarna ? [196, 52, 46] : [240, 168, 40])); linie(x, -17, -76, -23, -48, c(iarna ? [196, 52, 46] : [240, 168, 40]), 8); linie(x, 17, -76, 23, -48, c(iarna ? [196, 52, 46] : [240, 168, 40]), 8); disc(x, 0, -92, 11, c([92, 62, 40])); x.restore();
    scris6(x, "est", 26, CY + 12, "#fff", "center", 14); scris6(x, "vest", 612, CY + 12, "#fff", "center", 14); scris6(x, "nord", 320, 352, "rgba(255,255,255,.85)", "center", 12);
    const ns = -q[1] > .25 ? "" : 1, dir = a <= .02 ? "—" : Math.abs(q[0]) < .12 ? "nord" : q[0] < 0 ? (q[1] < -.05 ? "sud-vest" : q[1] < .25 ? "vest" : "nord-vest") : q[1] < -.05 ? "sud-est" : q[1] < .25 ? "est" : "nord-est", msg = a <= .02 ? "Soarele este sub orizont: suntem în umbra Pământului." : Math.abs(O - 12) < .3 ? "Amiază: Soarele este cel mai sus, umbra este cea mai scurtă." : O < 12 ? "Dimineața umbra se scurtează și se întoarce spre nord." : "După amiază umbra se lungește."; cutieR(x, 40, 364, 560, 30, 10, "rgba(8,20,48,.9)"); scris6(x, msg, 320, 384, "#ffd166", "center", 16);
    r.o.textContent = ctl.querySelector('[data-v="o"]').textContent; r.l.textContent = a <= .02 ? "—" : lung > 20 ? "> 20 m" : fmt(lung, 1) + " m"; r.s.textContent = TR(dir); r.s.style.fontSize = ".85em";
  });
};

/* faza Lunii: f = 0 (Lună nouă) … 180 (Lună plină) … 360 */
function faza6(x, X, Y, R, f, im) {
  if (im) x.drawImage(im, X - R, Y - R, 2 * R, 2 * R); else disc(x, X, Y, R, "#d9dde2"); const u = f * Math.PI / 180, k = Math.cos(u), dr = f <= 180; x.save(); x.beginPath(); x.arc(X, Y, R + .6, 0, PI2); x.clip(); x.fillStyle = "rgba(6,9,16,.93)"; x.beginPath(); x.arc(X, Y, R + 1, -Math.PI / 2, Math.PI / 2, dr); x.ellipse(X, Y, Math.abs(k) * (R + 1), R + 1, 0, Math.PI / 2, -Math.PI / 2, dr ? k > 0 : k < 0); x.closePath(); x.fill(); x.restore();
}
/* ---------- 6.4 Luna în jurul Pământului: când are loc o eclipsă ---------- */
S.eclipsa6 = (el) => {
  const box = cutie(el, "Simulare: când are loc o eclipsă?");
  indemn(box, "Trage Luna în jurul Pământului. Caută cele două locuri în care se produce o eclipsă. Apoi alege drumul înclinat și încearcă din nou. Distanțele și mărimile nu respectă scara.");
  const P = panza(box, 640, 400, "Soarele în stânga, Pământul la mijloc și Luna care se mișcă în jurul lui; un cerc arată ce vede un om de pe Pământ");
  const r = afisaj(box, [["f", "Faza Lunii"], ["e", "Eclipsa"], ["o", "La mijloc se află"]]);
  const ctl = controale(box, `${rng("f", "Locul Lunii, °", 0, 360, 1, 60)}<label>Drumul Lunii este <select data-k="i"><option value="0">neînclinat</option><option value="1">înclinat, ca în realitate</option></select></label><button class="btn primary" data-k="p">Pornește Luna</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), EX = 340, EY = 176, RO = 118; let F0 = 60, mers = false, I = 0, ts = 0;
  const st = Array.from({ length: 70 }, (_, i) => [(i * 97.3) % 640, (i * 53.9) % 360, .4 + (i % 5) * .22]); g("p").onclick = () => { mers = !mers; g("p").textContent = TR(mers ? "Oprește Luna" : "Pornește Luna"); }; g("f").addEventListener("input", () => { F0 = +g("f").value; });
  const LL = (f) => { const u = f * Math.PI / 180; return [EX - RO * Math.cos(u), EY + RO * Math.sin(u)]; };
  manevre(P, ctl, [{ dir: "o", R: 34, at: () => { const [X, Y] = LL(F0), u = Math.atan2(Y - EY, X - EX); return [X + 24 * Math.cos(u), Y + 24 * Math.sin(u)]; }, muta: (X, Y) => { mers = false; g("p").textContent = TR("Pornește Luna"); F0 = (Math.atan2(Y - EY, EX - X) * 180 / Math.PI + 360) % 360; g("f").value = F0; } }, { apasa: "p", at: () => [28, 340], et: () => TR(mers ? "oprește Luna" : "pornește Luna") }, { next: "i", at: () => [462, 340], et: "drumul Lunii" }]);
  return bucla(P.c, (dt) => {
    const x = P.x; dt = Math.min(dt, .05); ts += dt; const inc = +g("i").value; I += (inc - I) * (1 - Math.exp(-dt * 6)); if (mers) { const ap = Math.min(Math.abs(F0), Math.abs(F0 - 180), Math.abs(F0 - 360)); F0 = (F0 + dt * (ap < 16 && !inc ? 7 : 26)) % 360; g("f").value = F0; } ctl.querySelector('[data-v="f"]').textContent = Math.round(F0);
    x.fillStyle = "#04070f"; x.fillRect(0, 0, 640, 400); st.forEach(([a, b, s]) => disc(x, a, b, s, "rgba(220,230,255,.7)")); let G = x.createRadialGradient(-60, EY, 60, -60, EY, 330); G.addColorStop(0, "rgba(255,214,110,.75)"); G.addColorStop(1, "rgba(255,190,80,0)"); x.fillStyle = G; x.fillRect(0, 0, 330, 360); sfera(x, -58, EY, 118, "#fffbe0", "#ffb52e"); for (let i = 0; i < 5; i++) { const y = EY - 100 + i * 50; sageataF(x, 74, y, 150, y, "rgba(255,226,140,.6)", 2.6); }
    x.strokeStyle = "rgba(160,190,240,.55)"; x.lineWidth = 1.4; x.setLineDash([5, 6]); x.beginPath(); x.arc(EX, EY, RO, 0, PI2); x.stroke(); x.setLineDash([]); const [mx, my] = LL(F0), R = 28, rm = 11;
    // umbrele Pământului și Lunii
    const con = (X, Y, q, lu, lp, al) => { x.fillStyle = `rgba(120,140,180,${.22 * al})`; x.beginPath(); x.moveTo(X, Y - q); x.lineTo(X + lp, Y - q - lp * .11); x.lineTo(X + lp, Y + q + lp * .11); x.lineTo(X, Y + q); x.closePath(); x.fill(); x.fillStyle = `rgba(0,0,0,${.85 * al})`; x.beginPath(); x.moveTo(X, Y - q); x.lineTo(X + lu, Y - .5); x.lineTo(X + lu, Y + .5); x.lineTo(X, Y + q); x.closePath(); x.fill(); x.strokeStyle = `rgba(150,170,210,${.5 * al})`; x.lineWidth = 1; x.stroke(); }; con(EX, EY, R, 330, 300, 1); con(mx, my, rm, 98, 98, 1);
    const jum = (X, Y, q, a, b, c) => { sfera(x, X, Y, q, a, b); x.save(); x.beginPath(); x.arc(X, Y, q + .5, 0, PI2); x.clip(); const n = x.createLinearGradient(X - q * .2, 0, X + q * .35, 0); n.addColorStop(0, "rgba(2,5,14,0)"); n.addColorStop(1, "rgba(2,5,14,.88)"); x.fillStyle = n; x.fillRect(X - q, Y - q, 2 * q, 2 * q); x.restore(); }; sfera(x, EX, EY, R, "#9fd4ff", "#1c5fb0"); x.save(); x.beginPath(); x.arc(EX, EY, R, 0, PI2); x.clip(); x.fillStyle = "rgba(74,150,72,.85)"; [[-8, -10, 12, 8], [10, 4, 10, 13], [-14, 12, 9, 6]].forEach(([a, b, c, d]) => { x.beginPath(); x.ellipse(EX + a, EY + b, c, d, .5, 0, PI2); x.fill(); }); x.fillStyle = "rgba(255,255,255,.4)"; x.beginPath(); x.ellipse(EX, EY - 20, 18, 4, .2, 0, PI2); x.fill(); const n = x.createLinearGradient(EX - 5, 0, EX + 10, 0); n.addColorStop(0, "rgba(2,5,14,0)"); n.addColorStop(1, "rgba(2,5,14,.85)"); x.fillStyle = n; x.fillRect(EX - R, EY - R, 2 * R, 2 * R); x.restore();
    const dn = F0 > 180 ? F0 - 360 : F0, dp = F0 - 180, off = I * 100, ds = Math.hypot(dn * 6, off), dl = Math.hypot(dp * 7, off * 1.75), Rs = 44, Rl = 26, Ru = 68, sol = Math.abs(dn) < 22, lun = Math.abs(dp) < 24, eS = sol && ds < 2 * Rs, tS = ds < 3.5, eL = lun && dl < Ru + Rl, tL = dl < Ru - Rl; if (lun && dl < Ru) sfera(x, mx, my, rm, "#d8683c", "#5a1c0e"); else jum(mx, my, rm, "#f2f3f5", "#9aa0aa");
    if (eS) { x.fillStyle = "rgba(0,0,0,.75)"; x.beginPath(); x.ellipse(EX - R + 3, EY + (my - EY) * .3, 2.5, 5, 0, 0, PI2); x.fill(); } scris6(x, "Soarele", 34, 30, "#ffd166", "center", 14); scris6(x, "Pământul", EX, EY + R + 18, "#cfe4ff", "center", 13); scris6(x, "Luna", mx + (mx > EX ? 0 : 0), my - rm - 7, "#fff", "center", 13);
    // ce vede omul de pe Pământ
    const X = 562, Y = 92, Q = 70; disc(x, X, Y, Q + 5, "#c9a24a"); x.save(); x.beginPath(); x.arc(X, Y, Q, 0, PI2); x.clip();
    if (sol) { const ac = eS ? Math.max(0, 1 - ds / (2 * Rs)) : 0; x.fillStyle = tS ? "#0a1230" : `rgb(${Math.round(110 - 70 * ac * ac)},${Math.round(170 - 100 * ac * ac)},${Math.round(230 - 110 * ac * ac)})`; x.fillRect(X - Q, Y - Q, 2 * Q, 2 * Q); if (tS) { const im = foto("coroana6"); if (im) x.drawImage(im, X - 228 / 2 * (Rs / 44), Y - 114, 228, 228); } else { const H = x.createRadialGradient(X, Y, Rs, X, Y, Rs + 26); H.addColorStop(0, "rgba(255,244,190,.8)"); H.addColorStop(1, "rgba(255,244,190,0)"); x.fillStyle = H; x.fillRect(X - Q, Y - Q, 2 * Q, 2 * Q); disc(x, X, Y, Rs, "#fff4c8"); disc(x, X + dn * 6, Y - off, Rs + .5, eS ? "#1c2638" : "rgba(90,140,200,.55)"); } }
    else { x.fillStyle = "#070b17"; x.fillRect(X - Q, Y - Q, 2 * Q, 2 * Q); const im = foto("lunag6"), ro = foto("lunar6"); if (lun) { const lx = X - dp * 7 * .5, ly = Y - off * .45; const a = tL ? 1 : 0; faza6(x, lx, ly, Rl, 180, im); if (eL) { x.save(); x.beginPath(); x.arc(lx, ly, Rl + .5, 0, PI2); x.clip(); const sx = lx + dp * 7, sy = ly + off * 1.75; if (tL && ro) x.drawImage(ro, lx - Rl, ly - Rl, 2 * Rl, 2 * Rl); else disc(x, sx, sy, Ru, "rgba(30,8,4,.86)"); x.restore(); } } else faza6(x, X, Y, 46, F0, im); }
    x.restore(); scris6(x, "ce vezi de pe Pământ", X, Y + Q + 24, "#fff", "center", 13);
    const fz = Math.abs(dn) < 8 ? "Lună nouă" : Math.abs(dp) < 8 ? "Lună plină" : F0 < 82 ? "în creștere" : F0 < 98 ? "primul pătrar" : F0 < 180 ? "în creștere" : F0 < 262 ? "în descreștere" : F0 < 278 ? "ultimul pătrar" : "în descreștere", e = eS ? (tS ? "totală de Soare" : "parțială de Soare") : eL ? (tL ? "totală de Lună" : "parțială de Lună") : "nu este", msg = eS ? "Umbra Lunii cade pe Pământ: eclipsă de Soare!" : eL ? "Luna este în umbra Pământului: eclipsă de Lună!" : inc && (sol || lun) ? "Luna trece pe deasupra: nu este eclipsă, deși pare pe aceeași dreaptă." : "Cele trei corpuri nu sunt pe aceeași dreaptă."; cutieR(x, 30, 362, 580, 30, 10, "rgba(8,20,48,.92)"); scris6(x, msg, 320, 382, eS || eL ? "#7ef0b0" : "#ffd166", "center", 15.5);
    r.f.textContent = TR(fz); r.e.textContent = TR(e); r.o.textContent = TR(Math.abs(dn) < 22 ? "Luna" : Math.abs(dp) < 24 ? "Pământul" : "niciunul"); ["f", "e", "o"].forEach((k) => { r[k].style.fontSize = ".82em"; r[k].style.whiteSpace = "normal"; });
  });
};

/* ---------- 6.4 Luna trece prin fața Soarelui: totală, parțială, inelară ---------- */
S.discuri6 = (el) => {
  const box = cutie(el, "Simulare: Luna acoperă Soarele");
  indemn(box, "Trage Luna peste Soare. Apoi depărteaz-o de Pământ și încearcă din nou: ce fel de eclipsă obții când Luna pare prea mică?");
  const P = panza(box, 640, 400, "Discul Soarelui, peste care trece discul întunecat al Lunii; cerul se întunecă pe măsură ce Soarele este acoperit");
  const r = afisaj(box, [["a", "Soarele acoperit"], ["e", "Eclipsa"], ["o", "Ochelarii speciali"]]);
  const ctl = controale(box, `${rng("x", "Luna, stânga – dreapta", -240, 240, 2, -170)}${rng("y", "Luna, jos – sus", -90, 90, 2, 0)}${rng("d", "Distanța Lunii, mii km", 356, 406, 1, 360)}<button class="btn primary" data-k="p">Pornește eclipsa</button>`), g = (k) => ctl.querySelector(`[data-k="${k}"]`), CX = 320, CY = 172, R = 82; let mx = -170, my = 0, md = 360, mers = false;
  const op = () => { mers = false; g("p").textContent = TR("Pornește eclipsa"); }; ["x", "y", "d"].forEach((k) => g(k).addEventListener("input", (e) => { if (k !== "d" && !e._eu) op(); })); g("p").onclick = () => { if (mers) return op(); mers = true; mx = -200; g("x").value = -200; g("p").textContent = TR("Oprește eclipsa"); };
  manevre(P, ctl, [{ dir: "o", R: 60, at: () => [CX + mx, CY - my], start: op, muta: (X, Y) => { mx = Math.max(-240, Math.min(240, X - CX)); my = Math.max(-90, Math.min(90, CY - Y)); if (Math.hypot(mx, my) < 6) { mx = 0; my = 0; } g("x").value = mx; g("y").value = my; } }, { k: "d", sina: [400, 336, 596, 336], et: "depărtează Luna", el: [388, 341, "right"] }, { apasa: "p", at: () => [28, 336], et: () => TR(mers ? "oprește" : "pornește eclipsa") }]);
  const st = Array.from({ length: 46 }, (_, i) => [(i * 131.7) % 640, (i * 71.3) % 320, .5 + (i % 4) * .3]);
  return bucla(P.c, (dt) => {
    const x = P.x; dt = Math.min(dt, .05); if (mers) { const ap = Math.abs(mx) < 14; mx += dt * (ap ? 7 : 34); g("x").value = mx; if (mx >= 200) op(); } else { mx += (+g("x").value - mx) * (Math.abs(+g("x").value - mx) > 1.5 ? 1 - Math.exp(-dt * 14) : 0); my += (+g("y").value - my) * (Math.abs(+g("y").value - my) > 1.5 ? 1 - Math.exp(-dt * 14) : 0); } md += (+g("d").value - md) * (1 - Math.exp(-dt * 10)); ctl.querySelector('[data-v="x"]').textContent = ""; ctl.querySelector('[data-v="y"]').textContent = ""; ctl.querySelector('[data-v="d"]').textContent = g("d").value;
    const rm = R * 381 / md, d = Math.hypot(mx, my); let A = 0; if (d < R + rm) { if (d <= Math.abs(rm - R)) A = Math.min(1, (rm / R) ** 2); else { const a = 2 * Math.acos((d * d + R * R - rm * rm) / (2 * d * R)), b = 2 * Math.acos((d * d + rm * rm - R * R) / (2 * d * rm)); A = (.5 * R * R * (a - Math.sin(a)) + .5 * rm * rm * (b - Math.sin(b))) / (Math.PI * R * R); } }
    const tot = d <= rm - R + .01, inel = !tot && d <= R - rm, z = tot ? 0 : Math.pow(1 - A, .45) * .92 + .08, c = (a, b) => Math.round(b + (a - b) * z); const G = x.createLinearGradient(0, 0, 0, 312); G.addColorStop(0, `rgb(${c(64, 6)},${c(134, 10)},${c(214, 28)})`); G.addColorStop(1, `rgb(${c(196, 60)},${c(224, 40)},${c(246, 46)})`); x.fillStyle = G; x.fillRect(0, 0, 640, 312); if (z < .5) st.forEach(([a, b, s]) => disc(x, a, b, s, `rgba(255,255,255,${.9 * (1 - z * 2)})`));
    if (tot) { const im = foto("coroana6"), k = rm / 154; x.save(); x.globalCompositeOperation = "lighter"; if (im) x.drawImage(im, CX + mx - 400 * k, CY - my - 400 * k, 800 * k, 800 * k); x.restore(); disc(x, CX + mx, CY - my, rm, "#05070d"); } else { const H = x.createRadialGradient(CX, CY, R * .9, CX, CY, R + 80); H.addColorStop(0, `rgba(255,246,200,${.35 + .5 * (1 - A)})`); H.addColorStop(1, "rgba(255,246,200,0)"); x.fillStyle = H; x.fillRect(0, 0, 640, 312); const S1 = x.createRadialGradient(CX, CY, 10, CX, CY, R); S1.addColorStop(0, "#fffdf0"); S1.addColorStop(.85, "#ffeeb0"); S1.addColorStop(1, "#ffd76a"); disc(x, CX, CY, R, S1); x.save(); x.beginPath(); x.arc(CX, CY, R + .8, 0, PI2); x.clip(); disc(x, CX + mx, CY - my, rm, "#0c1320"); x.restore(); x.strokeStyle = "rgba(255,255,255,.35)"; x.setLineDash([4, 6]); x.lineWidth = 1.4; x.beginPath(); x.arc(CX + mx, CY - my, rm, 0, PI2); x.stroke(); x.setLineDash([]); }
    // dealurile
    x.fillStyle = `rgb(${c(74, 8)},${c(110, 12)},${c(70, 16)})`; x.beginPath(); x.moveTo(0, 312); for (let X = 0; X <= 640; X += 16) x.lineTo(X, 288 - 12 * Math.sin(X / 90) - 7 * Math.sin(X / 37 + 2)); x.lineTo(640, 312); x.fill(); x.fillStyle = "#0a1a3c"; x.fillRect(0, 312, 640, 88);
    const msg = tot ? "Totală: se vede coroana. Când Soarele reapare, pune imediat ochelarii!" : inel ? "Inelară: Luna este departe și nu acoperă tot discul. Ochelari obligatorii!" : A > 0 ? "Parțială: nu privi fără ochelari speciali, oricât de puțin ar fi rămas!" : "Luna este alături de Soare. Trage-o peste el."; scris6(x, msg, 320, 384, tot ? "#7ef0b0" : A > 0 ? "#ffb066" : "#ffd166", "center", 15.5);
    r.a.textContent = fmt(100 * Math.min(1, A), 0) + " %"; r.e.textContent = TR(tot ? "totală" : inel ? "inelară" : A > 0 ? "parțială" : "nu este"); r.o.textContent = TR(tot ? "gata de pus la loc" : "obligatorii"); ["e", "o"].forEach((k) => { r[k].style.fontSize = ".85em"; r[k].style.whiteSpace = "normal"; });
  });
};

window.SIMS = S;
}
