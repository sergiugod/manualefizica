/* Motorul comun: simulările se manevrează și direct în desen, cu mouse-ul sau cu degetul, după tabelul window.MANEVRE al clasei. */
(() => {
const M = window.MANEVRE || {}, LG = { ro: 0, ru: 1, en: 2 }[window.I18N ? window.I18N.limba : "ro"] || 0;
const TR = [["Direct în desen, trage sau atinge: ", "Прямо на рисунке тяни или нажимай: ", "Directly in the picture, drag or tap: "], [", ", ", ", ", "]];
const FR = (el) => (+el.value - +el.min) / (+el.max - +el.min || 1);
function pune(el, f) {
  const a = +el.min, b = +el.max, p = +el.step || 1, v = Math.min(b, Math.max(a, a + Math.round(Math.max(0, Math.min(1, f)) * (b - a) / p) * p)), t = String(+v.toFixed(6));
  if (t === String(+el.value)) return; el.value = t; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }));
}
function leaga(el, lista) {
  const c = el.querySelector("canvas"), box = el.querySelector(".sim") || el; if (!c) return;
  const g = (k) => el.querySelector(`input[data-k="${k}"]`), selecte = () => [...el.querySelectorAll("select")], butoane = () => [...box.querySelectorAll("button")], D = Math.min(window.devicePixelRatio || 1, 2), W = c.width / D, H = c.height / D;
  /* dacă simularea are deja tragerea ei, aceasta rămâne valabilă în afara zonelor de aici */
  const veche = c.classList.contains("trage"), mic = W < 480; if (mic) lista = lista.map((r) => ({ ...r, z: r.m || r.z }));
  const activa = (r) => (!r.s || r.s.includes((selecte()[0] || {}).value)) && [].concat(r.k || []).every((k) => { const i = g(k); return i && !i.disabled && !i.closest("[hidden]"); });
  const pct = (e) => { const r = c.getBoundingClientRect(), s = Math.min(r.width / W, r.height / H); return [(e.clientX - r.left - (r.width - W * s) / 2) / s, (e.clientY - r.top - (r.height - H * s) / 2) / s]; };
  /* partea de desen de sub cursor; dacă sunt mai multe mânere, cel mai apropiat */
  const cauta = (x, y) => { const q = lista.filter((r) => activa(r) && x >= r.z[0] && x <= r.z[2] && y >= r.z[1] && y <= r.z[3]); if (q.length < 2 || q[0].x0 == null) return q[0]; const d = (r) => { const s = g([].concat(r.k)[0]); return r.x0 == null || !s ? 1e4 : Math.abs(x - r.x0 - FR(s) * [].concat(r.px)[0]); }; return q.sort((a, b) => d(a) - d(b))[0]; };
  const unghi = (r, x, y) => { let a = Math.atan2(r.c[1] - y, x - r.c[0]) * 180 / Math.PI; if (a < -90) a += 360; return (a - r.a0) / (r.a1 - r.a0); };
  let tr = null;
  const muta = (e) => {
    const [x, y] = pct(e), r = tr.r; if (Math.hypot(x - tr.x, y - tr.y) > 5) tr.mutat = true; if (!tr.mutat || !r.k) return;
    if (r.ax === "a") { const s = g(r.k); let f = unghi(r, x, y); if (r.plin) { const p = parseFloat((selecte()[1].selectedOptions[0] || {}).textContent); f = (f * p - +s.min) / (+s.max - +s.min); } pune(s, f); return; }
    if (r.ax === "xy") { pune(tr.s[0], tr.f[0] + (x - tr.x) / r.px[0]); pune(tr.s[1], tr.f[1] - (y - tr.y) / r.px[1]); return; }
    pune(tr.s[0], tr.f[0] + (r.ax === "y" ? tr.y - y : x - tr.x) / r.px);
  };
  if (!veche) c.style.touchAction = "pan-y";
  const baza = c.parentNode, asc = (t, f) => baza.addEventListener(t, (e) => { if (e.target === c && !e.__m) f(e); }, true);
  /* pe telefon pagina se derulează liber; numai atingerea pe o parte mobilă oprește derularea */
  c.addEventListener("touchstart", (e) => { const t = e.touches[0]; if (e.touches.length === 1 && cauta(...pct(t))) { const r = cauta(...pct(t)); if (r.k) e.preventDefault(); } }, { passive: false });
  asc("pointerdown", (e) => {
    const [x, y] = pct(e), r = cauta(x, y); if (!r) return; const s = r.k ? [].concat(r.k).map(g) : []; if (s.some((i) => !i)) return;
    e.stopPropagation(); tr = { r, x, y, s, f: s.map(FR), mutat: false, e }; try { c.setPointerCapture(e.pointerId); } catch (_) {} c.style.cursor = r.k ? "grabbing" : "pointer"; if (e.pointerType === "mouse") e.preventDefault();
  });
  asc("pointermove", (e) => { if (tr) { e.stopPropagation(); muta(e); } else if (e.pointerType === "mouse") { const r = cauta(...pct(e)); c.style.cursor = r ? (r.k ? "grab" : "pointer") : ""; } });
  asc("pointerup", (e) => {
    if (!tr) return; e.stopPropagation(); const { r, mutat } = tr; tr = null; c.style.cursor = ""; if (mutat) return;
    if (r.b != null) { const B = butoane(), b = B[r.b] && !B[r.b].disabled ? B[r.b] : r.b2 != null ? B[r.b2] : null; if (b && !b.disabled) b.click(); }
    /* atingerea simplă ajunge la simularea însăși, dacă aici nu are un rost */
    if (veche && r.b == null && r.sel == null) for (const t of ["pointerdown", "pointerup"]) { const q = new PointerEvent(t, { clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, pointerType: e.pointerType, bubbles: true, cancelable: true }); q.__m = 1; c.dispatchEvent(q); }
    if (r.sel != null) { const s = selecte()[r.sel]; if (s) { s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event("input", { bubbles: true })); s.dispatchEvent(new Event("change", { bubbles: true })); } }
  });
  asc("pointercancel", () => { tr = null; c.style.cursor = ""; });
  const p = document.createElement("p"); p.className = "indemn mnv";
  const scrie = () => { p.textContent = TR[0][LG] + [...new Set(lista.filter((r) => r.n && activa(r)).map((r) => r.n[LG]))].join(TR[1][LG]) + "."; };
  scrie(); selecte().forEach((s) => s.addEventListener("change", scrie)); box.addEventListener("click", () => setTimeout(scrie, 0)); c.before(p);
}
Object.entries(M).forEach(([n, lista]) => { const f = window.SIMS[n]; if (!f) return; window.SIMS[n] = (el, ...a) => { const r = f(el, ...a); try { leaga(el, lista); } catch (e) { console.error(n, e); } return r; }; });
})();
