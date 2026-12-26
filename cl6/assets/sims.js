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
/* Fotografiile și obiectele decupate folosite de simulări. Până se încarcă imaginea, desenul merge mai departe fără ea. */
const FOTO = {
  pahar6: "img/s-pahar6.webp", seringa6: "img/s-seringa6.webp", piston6: "img/s-piston6.webp",
  termo6: "img/s-termo6.webp", gheata6: "img/s-gheata6.webp", robinet6: "img/s-robinet6.webp", clasa6: "img/s-clasa6.webp", ceai6: "img/s-ceai6.webp", fierbe6: "img/s-fierbe6.webp", lapte6: "img/s-lapte6.webp"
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
/* ===== Clasa a VI-a, capitolul IV „Fenomene termice” ===== */
const noapte6 = (x, W = 640, H = 360) => { const g = x.createRadialGradient(W / 2, H * .4, 40, W / 2, H * .4, W * .7); g.addColorStop(0, "#1d3a72"); g.addColorStop(1, "#0a1a3c"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
const scris6 = (x, s, X, Y, c = "#fff", al = "center", q = 15) => textF(x, s, X, Y, c, al, `800 ${q}px Inter, sans-serif`);
/* molecula de apă, desenată ca un model: un atom mare și doi mici */
function apa6(x, X, Y, r, u) { const c = Math.cos(u), s = Math.sin(u); [[-.62, .62], [.62, .62]].forEach(([a, b]) => sfera(x, X + r * 1.15 * (a * c - b * s), Y + r * 1.15 * (a * s + b * c), r * .56, "#fff", "#9fb0c8")); sfera(x, X, Y, r, "#ff9a8f", "#b3261c"); }

/* ---------- 4.1 Picătura de cerneală în apă rece și în apă caldă ---------- */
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

window.SIMS = S;
}
