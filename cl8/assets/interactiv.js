/* Componente interactive ale manualului:
   - mărimile fizice (după Anexa 1, Nomenclatorul MEC) și fișa care apare la trecerea cursorului;
   - casete de formule, figuri cu puncte de explorare, întrebări „Oprește-te și gândește”;
   - grafice: citire de pe grafic și construirea graficului din tabel.
   Se încarcă după continut/cuprins.js și înaintea fișierelor de conținut. */
(() => {
const IX = window.IX = {};

/* ---------- 1. Mărimile fizice (Anexa 1) ----------
   s: simbolul (cursiv; indicii descriptivi drepți), n: denumirea, un: unitatea în SI (denumirea),
   u: simbolul unității (drept), d: o explicație scurtă pentru elev. */
const it = (s) => `<i>${s}</i>`;
const Q = IX.Q = {
  x:   { s: it("x"), n: "elongația", un: "metru", u: "m", d: "distanța de la poziția de echilibru până la oscilator, într-un moment dat" },
  A:   { s: it("A"), n: "amplitudinea oscilațiilor", un: "metru", u: "m", d: "elongația maximă; distanța de la poziția de echilibru până la poziția extremă" },
  T:   { s: it("T"), n: "perioada oscilațiilor", un: "secundă", u: "s", d: "durata unei oscilații complete" },
  nu:  { s: `<span class="mi">𝜈</span>`, n: "frecvența oscilațiilor", un: "hertz", u: "Hz", d: "numărul de oscilații complete efectuate într-o secundă; 1 Hz = 1 s⁻¹" },
  t:   { s: it("t"), n: "timpul (durata)", un: "secundă", u: "s", d: "intervalul de timp în care se efectuează oscilațiile numărate" },
  N:   { s: it("N"), n: "numărul de oscilații complete", un: "mărime adimensională", u: "–", d: "câte oscilații complete s-au efectuat; este un număr, fără unitate de măsură" },
  l:   { s: it("l"), n: "lungimea pendulului", un: "metru", u: "m", d: "distanța de la punctul de suspensie până la centrul bilei" },
  d:   { s: it("d"), n: "distanța parcursă", un: "metru", u: "m", d: "lungimea drumului parcurs de corp" },
  m:   { s: it("m"), n: "masa", un: "kilogram", u: "kg", d: "masa corpului care oscilează" },
  k:   { s: it("k"), n: "constanta elastică (rigiditatea)", un: "newton pe metru", u: "N/m", d: "arată cât de greu se deformează resortul" },
  g:   { s: it("g"), n: "accelerația gravitațională", un: "newton pe kilogram", u: "N/kg", d: "la suprafața Pământului g ≈ 9,8 N/kg; în probleme, dacă enunțul o indică, g ≈ 10 N/kg" },
  h:   { s: it("h"), n: "înălțimea", un: "metru", u: "m", d: "înălțimea corpului față de nivelul ales ca nivel zero" },
  E:   { s: it("E"), n: "energia mecanică", un: "joule", u: "J", d: "suma energiei potențiale și a energiei cinetice" },
  Ec:  { s: `${it("E")}<sub>c</sub>`, n: "energia cinetică", un: "joule", u: "J", d: "energia corpului datorată mișcării lui" },
  Ep:  { s: `${it("E")}<sub>p</sub>`, n: "energia potențială", un: "joule", u: "J", d: "energia datorată poziției corpului sau deformării resortului" },
  v:   { s: `<span class="mi">𝓋</span>`, n: "viteza", un: "metru pe secundă", u: "m/s", d: "distanța parcursă într-o unitate de timp" },
  lam: { s: it("λ"), n: "lungimea de undă", un: "metru", u: "m", d: "distanța pe care se propagă unda într-o perioadă" },
  Lp:  { s: `${it("L")}<sub>p</sub>`, n: "nivelul sonor", un: "decibel (unitate din afara SI)", u: "dB", d: "arată tăria sunetului percepută de om" }
};
/* Simbol interactiv: la trecerea cursorului (sau la atingere) apare fișa mărimii. */
IX.q = (k, s) => `<span class="mq" data-q="${k}" tabindex="0">${s || Q[k].s}</span>`;
/* Fracție cu numărătorul și numitorul scrise drept (simbolurile se scriu cursiv cu q sau <i>). */
IX.fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
/* Radical: √ cu bara deasupra expresiei. */
IX.rad = (x) => `<span class="sq"><span class="sq-s">√</span><span class="sq-in">${x}</span></span>`;
/* Valoare numerică + unitate, cu spațiu inseparabil (Anexa 2, regula 5). */
IX.u = (v, u) => `${v}&nbsp;${u}`;

/* ---------- 2. Fișa mărimii (tooltip) ---------- */
let tip = null, tinta = null;
function fisa(el) {
  const k = el.dataset.q, m = Q[k]; if (!m) return;
  if (!tip) { tip = document.createElement("div"); tip.className = "qtip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); }
  tip.innerHTML = `<div class="qs">${m.s}</div><div><b>${m.n}</b><span>Unitatea în SI: ${m.un}${m.u !== "–" ? ` (${m.u})` : ""}</span><em>${m.d}</em></div>`;
  tip.classList.add("on"); tinta = el;
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let left = r.left + r.width / 2 - w / 2; left = Math.max(8, Math.min(left, innerWidth - w - 8));
  let top = r.top - h - 10; if (top < 76) top = r.bottom + 10;
  tip.style.left = left + "px"; tip.style.top = top + "px";
  document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi"));
  const box = el.closest(".fbox");
  if (box) box.querySelectorAll(`[data-q="${k}"]`).forEach((x) => x.classList.add("hi"));
}
function ascunde() { if (tip) tip.classList.remove("on"); tinta = null; document.querySelectorAll(".mq.hi,.fb-q.hi").forEach((x) => x.classList.remove("hi")); }
document.addEventListener("pointerover", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch") fisa(el); });
document.addEventListener("pointerout", (e) => { const el = e.target.closest("[data-q]"); if (el && e.pointerType !== "touch" && !el.contains(e.relatedTarget)) ascunde(); });
document.addEventListener("focusin", (e) => { const el = e.target.closest("[data-q]"); if (el) fisa(el); });
document.addEventListener("focusout", (e) => { if (e.target.closest("[data-q]")) ascunde(); });
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-q]");
  if (el) { if (tinta === el) ascunde(); else fisa(el); } else if (!e.target.closest(".qtip")) ascunde();
});
addEventListener("scroll", ascunde, { passive: true });

/* Termen explicat în text: <span class="gl" data-d="explicația">termen</span> */
let gtip = null;
document.addEventListener("click", (e) => {
  const g = e.target.closest(".gl");
  if (!g) { if (gtip && !e.target.closest(".gtip")) gtip.remove(), gtip = null; return; }
  if (gtip) gtip.remove();
  gtip = document.createElement("div"); gtip.className = "gtip"; gtip.textContent = g.dataset.d; document.body.appendChild(gtip);
  const r = g.getBoundingClientRect();
  gtip.style.left = Math.max(8, Math.min(r.left, innerWidth - gtip.offsetWidth - 8)) + "px";
  gtip.style.top = (r.bottom + 8) + "px";
});
addEventListener("scroll", () => { if (gtip) gtip.remove(), gtip = null; }, { passive: true });

/* ---------- 3. Blocuri de conținut ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let nrFig = 0;
IX.reset = () => { nrFig = 0; };

/* Caseta formulei: formula mare, legenda mărimilor, formulele derivate („Exprimă …”). */
IX.fbox = (b) => {
  const leg = b.q.map((k) => `<button type="button" class="fb-q" data-q="${k}"><span class="qs">${Q[k].s}</span><span>${Q[k].n}</span><em>${Q[k].u}</em></button>`).join("");
  const forme = b.forme ? `<div class="fb-x"><span>Exprimă din formulă:</span>${Object.keys(b.forme).map((k) => `<button type="button" class="chipb" data-f="${k}">${Q[k].s}</button>`).join("")}<button type="button" class="chipb" data-f="" hidden>↺ formula de bază</button></div>` : "";
  return `<div class="fbox" data-fbox>${b.titlu ? `<div class="fb-h"><span class="lbl">Formula</span> ${b.titlu}</div>` : ""}
    <div class="fb-f" aria-live="polite">${b.f}</div>${b.nota ? `<div class="fb-n">${b.nota}</div>` : ""}
    <div class="fb-leg">${leg}</div>${forme}</div>`;
};
IX.leagaFbox = (el, b) => {
  if (!b.forme) return;
  const f = el.querySelector(".fb-f"), baza = b.f, rev = el.querySelector('[data-f=""]');
  el.querySelectorAll("[data-f]").forEach((x) => x.onclick = () => {
    const k = x.dataset.f;
    f.classList.remove("anim"); void f.offsetWidth; f.classList.add("anim");
    f.innerHTML = k ? b.forme[k] : baza; rev.hidden = !k;
    el.querySelectorAll("[data-f]").forEach((y) => y.classList.toggle("on", y === x && !!k));
  });
};

/* Figură SVG cu puncte numerotate: la apăsare apare explicația. Opțional, pași (o animație pe etape). */
IX.fig = (b) => {
  nrFig++;
  const svg = (IX.FIG[b.id] || (() => ""))();
  const pts = (b.pts || []).map((p, j) => `<button type="button" class="hsp" style="left:${p.x}%;top:${p.y}%" data-j="${j}" aria-label="${esc(p.t.replace(/<[^>]+>/g, ""))}">${j + 1}</button>`).join("");
  const pasi = b.pasi ? `<div class="fig-pasi"><button type="button" class="btn alt" data-p="-1" aria-label="Pasul anterior">‹</button><div class="fig-pt" aria-live="polite"></div><button type="button" class="btn primary" data-p="1" aria-label="Pasul următor">›</button></div>` : "";
  return `<figure class="fig" data-fig="${b.id}"><div class="fig-in">${svg}${pts}</div>
    <figcaption><b>Fig. ${nrFig}.</b> ${b.cap}</figcaption>${b.pts ? `<div class="fig-info">${b.indemn || "Apasă pe numere ca să afli ce arată fiecare parte a desenului."}</div>` : ""}${pasi}</figure>`;
};
IX.leagaFig = (el, b) => {
  const info = el.querySelector(".fig-info");
  el.querySelectorAll(".hsp").forEach((h) => h.onclick = () => {
    const p = b.pts[+h.dataset.j];
    el.querySelectorAll(".hsp").forEach((x) => x.classList.toggle("on", x === h));
    info.innerHTML = `<b>${h.dataset.j * 1 + 1}. ${p.t}.</b> ${p.d}`;
    el.querySelectorAll("[data-k]").forEach((g) => g.classList.toggle("hl", (p.k || []).includes(g.dataset.k)));
  });
  if (b.pasi) {
    let i = 0; const out = el.querySelector(".fig-pt");
    const arata = () => {
      const p = b.pasi[i];
      out.innerHTML = `<small>Pasul ${i + 1} din ${b.pasi.length}</small>${p.t}`;
      el.querySelectorAll("[data-k]").forEach((g) => { g.classList.toggle("hl", p.on.includes(g.dataset.k)); g.classList.toggle("dim", !!p.ascunde && p.ascunde.includes(g.dataset.k)); });
      el.querySelector('[data-p="-1"]').disabled = i === 0; el.querySelector('[data-p="1"]').disabled = i === b.pasi.length - 1;
    };
    el.querySelectorAll("[data-p]").forEach((x) => x.onclick = () => { i = Math.max(0, Math.min(b.pasi.length - 1, i + +x.dataset.p)); arata(); });
    arata();
  }
};

/* „Oprește-te și gândește”: o întrebare scurtă în mijlocul teoriei (nu intră în progres). */
IX.stop = (b) => `<div class="stopq"><div class="sq-h"><span class="lbl">Oprește-te și gândește</span></div><p>${b.q}</p>
  ${b.opt ? `<div class="sq-o">${b.opt.map((o, j) => `<button type="button" class="opt-b" data-j="${j}">${o}</button>`).join("")}</div>` : `<button type="button" class="btn alt" data-r>Arată răspunsul</button>`}
  <div class="sq-r" hidden>${b.ex || b.r || ""}</div></div>`;
IX.leagaStop = (el, b) => {
  const r = el.querySelector(".sq-r");
  if (b.opt) el.querySelectorAll(".opt-b").forEach((x) => x.onclick = () => {
    const ok = +x.dataset.j === b.c;
    el.querySelectorAll(".opt-b").forEach((y) => y.classList.remove("ok", "bad"));
    x.classList.add(ok ? "ok" : "bad");
    if (ok) el.querySelector(`.opt-b[data-j="${b.c}"]`).classList.add("ok");
    r.hidden = false; r.innerHTML = (ok ? "<b>Corect.</b> " : "<b>Mai gândește-te.</b> ") + (ok ? b.ex : (b.indiciu || "Recitește paragraful de mai sus și încearcă din nou."));
  });
  else el.querySelector("[data-r]").onclick = (e) => { r.hidden = !r.hidden; e.target.textContent = r.hidden ? "Arată răspunsul" : "Ascunde răspunsul"; };
};

/* Tabelul mărimilor temei (după Anexa 1). */
IX.marimi = (b) => `<div class="card"><h3 style="margin:0 0 4px">Mărimile fizice ale temei</h3><p class="small muted" style="margin:0 0 10px">Simbolurile și unitățile sunt cele din Nomenclatorul mărimilor fizice (Anexa 1). Treci cu cursorul peste un simbol ca să vezi explicația.</p>
  <div style="overflow-x:auto"><table class="tab mt"><thead><tr><th>Mărimea fizică</th><th>Simbol</th><th>Unitatea în SI</th><th>Simbolul unității</th></tr></thead><tbody>
  ${b.lista.map((k) => `<tr><td>${Q[k].n}</td><td>${IX.q(k)}</td><td>${Q[k].un}</td><td>${Q[k].u}</td></tr>`).join("")}</tbody></table></div></div>`;

/* Definiții cu autoverificare: termenii-cheie se pot ascunde și descoperi unul câte unul. */
IX.leagaDef = (el) => {
  const kw = el.querySelectorAll("b"); if (!kw.length) return;
  const bt = document.createElement("button"); bt.type = "button"; bt.className = "chipb tst"; bt.textContent = "Verifică-te: ascunde termenii";
  el.querySelector("h4").appendChild(bt);
  bt.onclick = () => {
    const on = !el.classList.contains("ascuns");
    el.classList.toggle("ascuns", on); kw.forEach((b) => b.classList.remove("vz"));
    bt.textContent = on ? "Arată toți termenii" : "Verifică-te: ascunde termenii";
  };
  kw.forEach((b) => b.onclick = () => { if (el.classList.contains("ascuns")) b.classList.add("vz"); });
};

/* Conceptele de la sfârșitul temei: fiecare este un link spre locul din teorie unde apare. */
const fara = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const tulpina = (w) => w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w;
IX.cauta = (rad, termen) => {
  const cuv = fara(termen).split(" ").filter(Boolean); if (!cuv.length) return null;
  const re = (lista) => new RegExp("(^| )" + lista.map(tulpina).join("[a-z0-9]* "));
  const fraza = re(cuv), unu = re([cuv[0]]);
  const grupuri = ["b", ".fb-h, h4, figcaption", "p, li"];
  for (const r of [fraza, unu]) for (const sel of grupuri)
    for (const el of rad.querySelectorAll(sel)) { if (el.closest(".cpt-card")) continue; if (r.test(fara(el.textContent))) return el; }
  return null;
};
IX.leagaConcepte = (el, rad) => {
  el.querySelectorAll(".cpt").forEach((b) => {
    const tinta = IX.cauta(rad, b.dataset.c);
    if (!tinta) { b.disabled = true; b.title = ""; return; }
    b.onclick = () => {
      const bloc = tinta.closest(".card, .box, .fbox, figure, .stopq") || tinta;
      for (let x = tinta.closest(".pl.strans"); x; x = x.parentElement && x.parentElement.closest(".pl.strans")) {   // deschide caseta restrânsă
        x.classList.remove("strans"); const t = x.querySelector(":scope > .plt"); if (t) t.setAttribute("aria-expanded", "true");
      }
      bloc.scrollIntoView({ behavior: redus() ? "auto" : "smooth", block: "center" });
      document.querySelectorAll(".cpt-hit").forEach((x) => x.classList.remove("cpt-hit"));
      bloc.classList.add("cpt-hit"); if (tinta !== bloc) tinta.classList.add("cpt-hit");
      setTimeout(() => { bloc.classList.remove("cpt-hit"); tinta.classList.remove("cpt-hit"); }, 2600);
    };
  });
};
const redus = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 4. Grafice (SVG) ---------- */
/* Grilă cu axe. o: { x0, x1, dx, y0, y1, dy, xu, yu, W, H } → { svg-start, X(), Y() } */
function axe(o) {
  const W = o.W || 560, H = o.H || 300, ml = 56, mr = 22, mt = 26, mb = 44;
  const X = (v) => ml + (v - o.x0) / (o.x1 - o.x0) * (W - ml - mr);
  const Y = (v) => mt + (o.y1 - v) / (o.y1 - o.y0) * (H - mt - mb);
  const nr = (v) => (Math.round(v * 1000) / 1000).toString().replace(".", ",").replace("-", "−");
  let g = `<svg viewBox="0 0 ${W} ${H}" class="graf" role="img" aria-label="Grafic ${esc(o.yu.replace(/<[^>]+>/g, ""))} în funcție de ${esc(o.xu.replace(/<[^>]+>/g, ""))}">`;
  for (let v = o.x0; v <= o.x1 + 1e-9; v += o.dx) g += `<line class="gr" x1="${X(v)}" y1="${Y(o.y1)}" x2="${X(v)}" y2="${Y(o.y0)}"/><text class="gt" x="${X(v)}" y="${Y(o.y0) + 18}" text-anchor="middle">${nr(v)}</text>`;
  for (let v = o.y0; v <= o.y1 + 1e-9; v += o.dy) g += `<line class="gr" x1="${X(o.x0)}" y1="${Y(v)}" x2="${X(o.x1)}" y2="${Y(v)}"/><text class="gt" x="${X(o.x0) - 8}" y="${Y(v) + 4}" text-anchor="end">${nr(v)}</text>`;
  const y0 = o.y0 < 0 && o.y1 > 0 ? 0 : o.y0;
  g += `<line class="ax" x1="${X(o.x0)}" y1="${Y(y0)}" x2="${X(o.x1) + 12}" y2="${Y(y0)}" marker-end="url(#sag)"/><line class="ax" x1="${X(o.x0)}" y1="${Y(o.y0)}" x2="${X(o.x0)}" y2="${Y(o.y1) - 14}" marker-end="url(#sag)"/>`;
  g += `<defs><marker id="sag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sgv"/></marker></defs>`;
  g += `<text class="gu" x="${W - mr}" y="${Y(y0) - 8}" text-anchor="end">${o.xu}</text><text class="gu" x="${X(o.x0) + 8}" y="${mt - 8}">${o.yu}</text>`;
  return { g, X, Y, W, H };
}
IX.axe = axe;
/* Graficul unei oscilații x(t) = A cos(2πt/T) (sau sin), pentru citire; cu am > 0 oscilația este amortizată. */
IX.graf = (o) => {
  const a = axe({ x0: 0, x1: o.tmax, dx: o.dt || o.T / 2, y0: -o.ymax, y1: o.ymax, dy: o.dy || o.ymax / 2, xu: o.xu || "<tspan font-style=\"italic\">t</tspan>, s", yu: o.yu || "<tspan font-style=\"italic\">x</tspan>, cm" });
  let d = "";
  for (let i = 0; i <= 400; i++) { const t = o.tmax * i / 400, y = o.A * Math.exp(-(o.am || 0) * t) * (o.sin ? Math.sin(2 * Math.PI * t / o.T) : Math.cos(2 * Math.PI * t / o.T)); d += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(y).toFixed(1); }
  return `<div class="grafbox">${a.g}<path class="cv" d="${d}"/></svg></div>`;
};
/* Construirea graficului din tabel: elevul apasă pe grilă și așază câte un punct pe fiecare coloană din tabel. */
IX.constr = (o) => {
  const tab = `<table class="tab mt"><tbody><tr><th>${o.xh}</th>${o.puncte.map((p) => `<td>${String(p[0]).replace(".", ",")}</td>`).join("")}</tr><tr><th>${o.yh}</th>${o.puncte.map((p) => `<td>${String(p[1]).replace(".", ",").replace("-", "−")}</td>`).join("")}</tr></tbody></table>`;
  return `<div class="constr"><div style="overflow-x:auto">${tab}</div><p class="small muted" style="margin:8px 0">Apasă pe grilă ca să așezi punctele din tabel. Un punct greșit se mută dacă apeși din nou pe aceeași coloană.</p><div class="grafbox cg" data-constr></div><div class="acts"><button type="button" class="btn alt" data-cg="u">Unește punctele</button><button type="button" class="btn alt" data-cg="g">Șterge punctele</button></div></div>`;
};
IX.leagaConstr = (el, o) => {
  const box = el.querySelector("[data-constr]"); if (!box) return () => true;
  const xs = o.puncte.map((p) => p[0]), val = {}; let uneste = false;
  const deseneaza = () => {
    const a = axe(o.axe);
    let s = a.g + `<rect class="hit" x="0" y="0" width="${a.W}" height="${a.H}" fill="transparent"/>`;
    const pus = xs.filter((x) => val[x] != null).sort((p, q) => p - q);
    if (uneste && pus.length > 1) s += `<path class="cv" d="${pus.map((x, i) => (i ? "L" : "M") + a.X(x) + " " + a.Y(val[x])).join("")}"/>`;
    pus.forEach((x) => { s += `<circle class="pt ${el._verif ? (Math.abs(val[x] - o.puncte[xs.indexOf(x)][1]) < 1e-9 ? "ok" : "bad") : ""}" cx="${a.X(x)}" cy="${a.Y(val[x])}" r="7"/>`; });
    box.innerHTML = s + "</svg>";
    box.querySelector("svg").onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect(), sx = a.W / r.width, px = (e.clientX - r.left) * sx, py = (e.clientY - r.top) * (a.H / r.height);
      let best = null, bd = 1e9; xs.forEach((x) => { const dd = Math.abs(a.X(x) - px); if (dd < bd) { bd = dd; best = x; } });
      if (bd > 30) return;
      const o2 = o.axe, v = o2.y1 - (py - 26) / (a.H - 26 - 44) * (o2.y1 - o2.y0), pas = o2.dy;
      val[best] = Math.max(o2.y0, Math.min(o2.y1, Math.round(v / pas) * pas)); el._verif = false; deseneaza();
    };
  };
  el.querySelector('[data-cg="u"]').onclick = () => { uneste = !uneste; deseneaza(); };
  el.querySelector('[data-cg="g"]').onclick = () => { for (const k in val) delete val[k]; el._verif = false; deseneaza(); };
  deseneaza();
  return () => { el._verif = true; deseneaza(); return o.puncte.every((p) => val[p[0]] != null && Math.abs(val[p[0]] - p[1]) < 1e-9); };
};

/* ---------- 5. Desene (SVG originale) ---------- */
IX.FIG = {};
const F = IX.FIG;
/* Oscilatori din jurul nostru */
F.oscilatori = () => `<svg viewBox="0 0 720 250" class="ilus" role="img" aria-label="Un leagăn, pendulul unui ceas de perete și coarda unei chitare">
  <g data-k="leagan"><line class="st2" x1="40" y1="30" x2="200" y2="30"/><line class="st2" x1="60" y1="30" x2="40" y2="220"/><line class="st2" x1="180" y1="30" x2="200" y2="220"/>
    <g class="osc-a"><line class="st1" x1="105" y1="32" x2="95" y2="160"/><line class="st1" x1="135" y1="32" x2="145" y2="160"/><rect class="fl-o" x="85" y="158" width="70" height="12" rx="4"/></g>
    <path class="arc" d="M70 175 Q120 200 170 175"/><text class="tx" x="120" y="244" text-anchor="middle">leagănul</text></g>
  <g data-k="ceas"><rect class="fl-c" x="300" y="20" width="120" height="205" rx="18"/><circle class="fl-w" cx="360" cy="75" r="40"/><line class="st1" x1="360" y1="75" x2="360" y2="50"/><line class="st1" x1="360" y1="75" x2="380" y2="85"/>
    <g class="osc-b"><line class="st1" x1="360" y1="118" x2="360" y2="190"/><circle class="fl-y" cx="360" cy="195" r="13"/></g><text class="tx" x="360" y="244" text-anchor="middle">pendulul ceasului</text></g>
  <g data-k="coarda"><rect class="fl-c" x="500" y="95" width="200" height="60" rx="30"/><line class="st2" x1="520" y1="125" x2="690" y2="125"/>
    <path class="osc-c st3" d="M520 125 Q605 95 690 125"/><path class="st3 ghost" d="M520 125 Q605 155 690 125"/><text class="tx" x="600" y="244" text-anchor="middle">coarda chitarei</text></g></svg>`;
/* Schema pendulului gravitațional */
F.pendul = () => {
  /* desenul e lăsat liber în jurul pendulului: etichetele nu se suprapun nici între ele, nici cu punctele numerotate */
  const px = 290, py = 40, L = 230, a = 24 * Math.PI / 180, ex = (s) => px + L * Math.sin(s * a), ey = py + L * Math.cos(a), xb = px + L * Math.sin(0.55 * a), yb = py + L * Math.cos(0.55 * a), ya = py + L + 38;
  return `<svg viewBox="0 0 580 380" class="ilus" role="img" aria-label="Schema pendulului gravitațional">
  <rect class="fl-c" x="${px - 100}" y="22" width="200" height="16" rx="5"/><line class="hatch" x1="${px - 90}" y1="22" x2="${px + 90}" y2="22"/>
  <g data-k="echil"><line class="st2 dash" x1="${px}" y1="${py}" x2="${px}" y2="${ya + 8}"/><text class="tx sm" x="${px}" y="370" text-anchor="middle">poziția de echilibru (O)</text></g>
  <g data-k="extr"><line class="st2 ghost" x1="${px}" y1="${py}" x2="${ex(-1)}" y2="${ey}"/><circle class="fl-g" cx="${ex(-1)}" cy="${ey}" r="16"/><line class="st2 ghost" x1="${px}" y1="${py}" x2="${ex(1)}" y2="${ey}"/><circle class="fl-g" cx="${ex(1)}" cy="${ey}" r="16"/>
    <text class="tx sm" x="${ex(-1) - 24}" y="${ey + 5}" text-anchor="end">poziție extremă</text><text class="tx sm" x="${ex(1) + 24}" y="${ey + 5}">poziție extremă</text></g>
  <path class="arc" d="M${ex(-1)} ${ey + 22} A ${L + 22} ${L + 22} 0 0 0 ${ex(1)} ${ey + 22}"/>
  <g data-k="fir"><line class="st1" x1="${px}" y1="${py}" x2="${xb}" y2="${yb}"/></g>
  <g data-k="bila"><circle class="fl-y" cx="${xb}" cy="${yb}" r="17"/></g>
  <g data-k="susp"><circle class="fl-k" cx="${px}" cy="${py}" r="6"/></g>
  <g data-k="amp"><line class="st4" x1="${px}" y1="${ya}" x2="${ex(1)}" y2="${ya}" marker-end="url(#sg2)" marker-start="url(#sg2)"/><text class="tx it c4" x="${(px + ex(1)) / 2 - 18}" y="${ya + 22}" text-anchor="middle">A</text></g>
  <g data-k="elong"><line class="st5" x1="${px}" y1="${yb}" x2="${xb - 18}" y2="${yb}" marker-end="url(#sg3)"/><text class="tx it c5" x="${(px + xb) / 2 - 4}" y="${yb - 10}" text-anchor="middle">x</text></g>
  <defs><marker id="sg2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk4"/></marker><marker id="sg3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker></defs></svg>`;
};
/* Pendulul elastic */
F.elastic = () => {
  let arc = "M330 40"; for (let i = 0; i < 12; i++) arc += ` L${i % 2 ? 312 : 348} ${52 + i * 12}`; arc += " L330 196";
  return `<svg viewBox="0 0 660 330" class="ilus" role="img" aria-label="Pendulul elastic: un corp atârnat de un resort">
  <rect class="fl-c" x="240" y="22" width="180" height="16" rx="5"/>
  <g data-k="resort"><path class="st1 sp" d="${arc}"/></g>
  <g data-k="corp"><rect class="fl-y" x="295" y="196" width="70" height="56" rx="8"/></g>
  <g data-k="echil"><line class="st2 dash" x1="200" y1="224" x2="460" y2="224"/><text class="tx sm" x="470" y="228">poziția de echilibru</text></g>
  <g data-k="amp"><line class="st2 dash ghost" x1="200" y1="174" x2="460" y2="174"/><line class="st2 dash ghost" x1="200" y1="274" x2="460" y2="274"/>
  <line class="st4" x1="230" y1="224" x2="230" y2="178" marker-end="url(#sg4)"/><text class="tx it c4" x="214" y="206" text-anchor="end">A</text>
  <line class="st4" x1="230" y1="224" x2="230" y2="270" marker-end="url(#sg4)"/><text class="tx it c4" x="214" y="254" text-anchor="end">A</text></g>
  <defs><marker id="sg4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* O oscilație completă, pe etape: 1 → O → 2 → O → 1 */
F.oscilatie = () => {
  const px = 330, py = 30, L = 200, a = 26 * Math.PI / 180, P = (s) => [px + L * Math.sin(s * a), py + L * Math.cos(s * a)];
  const [x1, y1] = P(-1), [x0, y0] = P(0), [x2, y2] = P(1), R = L + 26;
  const arc = (s, e, k, cls) => { const A1 = P(s), A2 = P(e), r = R; const p1 = [px + r * Math.sin(s * a), py + r * Math.cos(s * a)], p2 = [px + r * Math.sin(e * a), py + r * Math.cos(e * a)]; return `<path data-k="${k}" class="drum ${cls}" d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${r} ${r} 0 0 ${s < e ? 0 : 1} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" marker-end="url(#sg5)"/>`; };
  const r2 = L + 46, arcB = (s, e, k) => { const p1 = [px + r2 * Math.sin(s * a), py + r2 * Math.cos(s * a)], p2 = [px + r2 * Math.sin(e * a), py + r2 * Math.cos(e * a)]; return `<path data-k="${k}" class="drum" d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${r2} ${r2} 0 0 ${s < e ? 0 : 1} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" marker-end="url(#sg5)"/>`; };
  return `<svg viewBox="0 0 660 300" class="ilus" role="img" aria-label="Drumul bilei într-o oscilație completă">
  <rect class="fl-c" x="250" y="14" width="160" height="14" rx="5"/>
  <line class="st2 dash" x1="${px}" y1="${py}" x2="${px}" y2="${py + L + 20}"/>
  <g data-k="b1"><line class="st2" x1="${px}" y1="${py}" x2="${x1}" y2="${y1}"/><circle class="fl-y" cx="${x1}" cy="${y1}" r="15"/><text class="tx" x="${x1 - 26}" y="${y1 + 6}" text-anchor="end">1</text></g>
  <g data-k="b0"><line class="st2" x1="${px}" y1="${py}" x2="${x0}" y2="${y0}"/><circle class="fl-y" cx="${x0}" cy="${y0}" r="15"/><text class="tx" x="${x0 + 22}" y="${y0 + 34}">O</text></g>
  <g data-k="b2"><line class="st2" x1="${px}" y1="${py}" x2="${x2}" y2="${y2}"/><circle class="fl-y" cx="${x2}" cy="${y2}" r="15"/><text class="tx" x="${x2 + 26}" y="${y2 + 6}">2</text></g>
  ${arc(-1, 0, "d1", "")}${arc(0, 1, "d2", "")}${arcB(1, 0, "d3")}${arcB(0, -1, "d4")}
  <defs><marker id="sg5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker></defs></svg>`;
};
/* Graficul x(t) cu A și T marcate */
F.graficx = () => {
  const o = { x0: 0, x1: 6, dx: 1, y0: -6, y1: 6, dy: 2, xu: "<tspan font-style=\"italic\">t</tspan>, s", yu: "<tspan font-style=\"italic\">x</tspan>, cm", W: 640, H: 320 };
  const a = axe(o), Tp = 4, Am = 4;
  let d = ""; for (let i = 0; i <= 300; i++) { const t = 6 * i / 300; d += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(Am * Math.cos(2 * Math.PI * t / Tp)).toFixed(1); }
  return a.g.replace('class="graf"', 'class="graf ilus"') + `<path class="cv" d="${d}"/>
  <g data-k="amp"><line class="st4" x1="${a.X(4)}" y1="${a.Y(0)}" x2="${a.X(4)}" y2="${a.Y(4) + 4}" marker-end="url(#sg6)"/><text class="tx it c4" x="${a.X(4) + 10}" y="${a.Y(2)}">A</text></g>
  <g data-k="per"><line class="st5" x1="${a.X(0)}" y1="${a.Y(5)}" x2="${a.X(4)}" y2="${a.Y(5)}" marker-end="url(#sg7)" marker-start="url(#sg7)"/><text class="tx it c5" x="${a.X(2)}" y="${a.Y(5) - 8}" text-anchor="middle">T</text></g>
  <g data-k="echil"><line class="st2 dash" x1="${a.X(0)}" y1="${a.Y(0)}" x2="${a.X(6)}" y2="${a.Y(0)}"/></g>
  <defs><marker id="sg6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker><marker id="sg7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk5"/></marker></defs></svg>`;
};
/* ===== Tema 1.2 ===== */
/* Oscilații libere (pendul lăsat liber) și oscilații forțate (leagăn împins ritmic) */
F.liberefortate = () => {
  const px = 170, py = 40, L = 170, a = 20 * Math.PI / 180, bx = px + L * Math.sin(a), by = py + L * Math.cos(a), gx = px - L * Math.sin(a);
  const ux = (px - bx) / L, uy = (py - by) / L;
  return `<svg viewBox="0 0 680 300" class="ilus" role="img" aria-label="Un pendul lăsat liber și un leagăn împins ritmic">
  <g data-k="lib"><rect class="fl-c" x="${px - 90}" y="24" width="180" height="14" rx="5"/>
    <line class="st2 dash" x1="${px}" y1="${py}" x2="${px}" y2="${py + L + 24}"/>
    <line class="st2 ghost" x1="${px}" y1="${py}" x2="${gx}" y2="${by}"/><circle class="fl-g" cx="${gx}" cy="${by}" r="14"/>
    <path class="arc" d="M${gx} ${by + 22} A ${L + 22} ${L + 22} 0 0 0 ${bx} ${by + 22}"/>
    <line class="st1" x1="${px}" y1="${py}" x2="${bx}" y2="${by}"/><circle class="fl-y" cx="${bx}" cy="${by}" r="15"/><circle class="fl-k" cx="${px}" cy="${py}" r="5"/>
    <text class="tx" x="${px}" y="288" text-anchor="middle">pendul lăsat liber</text></g>
  <g data-k="fint"><line class="st5" x1="${bx}" y1="${by + 16}" x2="${bx}" y2="${by + 62}" marker-end="url(#sg8)"/>
    <line class="st5" x1="${bx + ux * 16}" y1="${by + uy * 16}" x2="${bx + ux * 62}" y2="${by + uy * 62}" marker-end="url(#sg8)"/></g>
  <g data-k="leagan"><line class="st2" x1="420" y1="30" x2="620" y2="30"/><line class="st2" x1="440" y1="30" x2="420" y2="250"/><line class="st2" x1="600" y1="30" x2="620" y2="250"/>
    <line class="st1" x1="505" y1="32" x2="548" y2="182"/><line class="st1" x1="535" y1="32" x2="580" y2="182"/><rect class="fl-o" x="540" y="180" width="50" height="11" rx="4"/>
    <path class="arc" d="M470 214 Q520 236 600 200"/>
    <text class="tx" x="520" y="288" text-anchor="middle">leagăn împins ritmic</text></g>
  <g data-k="fext"><line class="st4" x1="462" y1="186" x2="530" y2="186" marker-end="url(#sg9)"/><text class="tx sm" x="448" y="152" text-anchor="middle">împingere</text><text class="tx sm" x="448" y="168" text-anchor="middle">periodică</text></g>
  <defs><marker id="sg8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk5"/></marker><marker id="sg9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* Oscilații amortizate: graficul x(t) cu înfășurătoarea */
F.amortizat = () => {
  const o = { x0: 0, x1: 10, dx: 1, y0: -6, y1: 6, dy: 2, xu: "<tspan font-style=\"italic\">t</tspan>, s", yu: "<tspan font-style=\"italic\">x</tspan>, cm", W: 640, H: 300 };
  const a = axe(o), k = 0.18, Tp = 2, Am = 5;
  let d = "", e1 = "", e2 = "";
  for (let i = 0; i <= 400; i++) { const t = 10 * i / 400, en = Am * Math.exp(-k * t); d += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(en * Math.cos(2 * Math.PI * t / Tp)).toFixed(1); e1 += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(en).toFixed(1); e2 += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(-en).toFixed(1); }
  return a.g.replace('class="graf"', 'class="graf ilus"') + `<g data-k="inv"><path class="st4 dash" fill="none" d="${e1}"/><path class="st4 dash" fill="none" d="${e2}"/></g><path class="cv" d="${d}"/>
  <g data-k="per"><line class="st5" x1="${a.X(2)}" y1="${a.Y(4.6)}" x2="${a.X(4)}" y2="${a.Y(4.6)}" marker-end="url(#sg10)" marker-start="url(#sg10)"/><text class="tx it c5" x="${a.X(3)}" y="${a.Y(4.6) - 8}" text-anchor="middle">T</text>
    <line class="st5 dash" x1="${a.X(2)}" y1="${a.Y(4.6)}" x2="${a.X(2)}" y2="${a.Y(Am * Math.exp(-k * 2))}"/><line class="st5 dash" x1="${a.X(4)}" y1="${a.Y(4.6)}" x2="${a.X(4)}" y2="${a.Y(Am * Math.exp(-k * 4))}"/></g>
  <defs><marker id="sg10" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk5"/></marker></defs></svg>`;
};
/* Energia pendulului în diferite poziții, cu bare pentru Ep și Ec */
F.energiePoz = () => {
  const px = 340, py = 30, L = 220, P = (g) => [px + L * Math.sin(g * Math.PI / 180), py + L * Math.cos(g * Math.PI / 180)];
  const [xa, ya] = P(-40), [xm, ym] = P(-20), [xo, yo] = P(0), [xb, yb] = P(40), hm = yo - ya;
  const bare = (cx, fp, k) => { const H = 46, b0 = 318, hp = Math.max(2, fp * H), hc = Math.max(2, (1 - fp) * H);
    return `<g data-k="${k}"><rect class="bp" x="${cx - 17}" y="${b0 - hp}" width="14" height="${hp}" rx="2"/><rect class="bc" x="${cx + 3}" y="${b0 - hc}" width="14" height="${hc}" rx="2"/>
    <line class="st2" x1="${cx - 22}" y1="${b0}" x2="${cx + 22}" y2="${b0}"/><text class="tx sm" x="${cx - 10}" y="${b0 + 15}" text-anchor="middle"><tspan font-style="italic">E</tspan><tspan font-size="10" dy="3">p</tspan></text><text class="tx sm" x="${cx + 12}" y="${b0 + 15}" text-anchor="middle"><tspan font-style="italic">E</tspan><tspan font-size="10" dy="3">c</tspan></text></g>`; };
  const fm = (yo - ym) / hm;
  return `<svg viewBox="0 0 680 345" class="ilus" role="img" aria-label="Energia potențială și cinetică a pendulului în pozițiile extreme, intermediară și de echilibru">
  <rect class="fl-c" x="${px - 90}" y="14" width="180" height="14" rx="5"/><circle class="fl-k" cx="${px}" cy="${py}" r="5"/>
  <line class="st2 dash" x1="150" y1="${yo}" x2="600" y2="${yo}"/><line class="st2 dash" x1="150" y1="${ya}" x2="600" y2="${ya}"/>
  <path class="arc" d="M${xa} ${ya + 22} A ${L + 22} ${L + 22} 0 0 0 ${xb} ${yb + 22}"/>
  <g data-k="A"><line class="st2" x1="${px}" y1="${py}" x2="${xa}" y2="${ya}"/><circle class="fl-y" cx="${xa}" cy="${ya}" r="14"/><text class="tx" x="${xa - 22}" y="${ya + 6}" text-anchor="end">A</text></g>
  <g data-k="M"><line class="st2 ghost" x1="${px}" y1="${py}" x2="${xm}" y2="${ym}"/><circle class="fl-g" cx="${xm}" cy="${ym}" r="14"/></g>
  <g data-k="O"><line class="st2 ghost" x1="${px}" y1="${py}" x2="${xo}" y2="${yo}"/><circle class="fl-g" cx="${xo}" cy="${yo}" r="14"/><text class="tx" x="${xo + 22}" y="${yo + 6}">O</text></g>
  <g data-k="B"><line class="st2 ghost" x1="${px}" y1="${py}" x2="${xb}" y2="${yb}"/><circle class="fl-g" cx="${xb}" cy="${yb}" r="14"/><text class="tx" x="${xb + 22}" y="${yb + 6}">B</text></g>
  <g data-k="h"><line class="st4" x1="612" y1="${yo}" x2="612" y2="${ya + 3}" marker-end="url(#sg11)"/><line class="st4" x1="612" y1="${ya}" x2="612" y2="${yo - 3}" marker-end="url(#sg11)"/><text class="tx it c4" x="622" y="${(ya + yo) / 2 + 6}">h</text><text class="tx sm c4" x="634" y="${(ya + yo) / 2 + 12}">max</text></g>
  ${bare(xa, 1, "A")}${bare(xm, fm, "M")}${bare(xo, 0, "O")}${bare(xb, 1, "B")}
  <defs><marker id="sg11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk4"/></marker></defs></svg>`;
};
/* Graficele energiei potențiale, cinetice și mecanice în timp */
F.graficE = () => {
  const o = { x0: 0, x1: 2, dx: 0.25, y0: 0, y1: 60, dy: 10, xu: "<tspan font-style=\"italic\">t</tspan>, s", yu: "<tspan font-style=\"italic\">E</tspan>, mJ", W: 640, H: 300 };
  const a = axe(o), Tp = 2, E = 50;
  let dp = "", dc = "";
  for (let i = 0; i <= 400; i++) { const t = 2 * i / 400, c = Math.cos(2 * Math.PI * t / Tp); dp += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(E * c * c).toFixed(1); dc += (i ? "L" : "M") + a.X(t).toFixed(1) + " " + a.Y(E * (1 - c * c)).toFixed(1); }
  const leg = (x, cls, t) => `<line class="${cls}" x1="${x}" y1="${a.Y(57)}" x2="${x + 26}" y2="${a.Y(57)}"/><text class="tx sm" x="${x + 32}" y="${a.Y(57) + 5}">${t}</text>`;
  return a.g.replace('class="graf"', 'class="graf ilus"') + `
  <g data-k="Ep"><path class="st4" fill="none" d="${dp}"/></g><g data-k="Ec"><path class="st5" fill="none" d="${dc}"/></g>
  <g data-k="E"><line class="st1" x1="${a.X(0)}" y1="${a.Y(E)}" x2="${a.X(2)}" y2="${a.Y(E)}"/></g>
  ${leg(150, "st4", "energia potențială")}${leg(320, "st5", "energia cinetică")}${leg(470, "st1", "energia mecanică")}</svg>`;
};
})();
