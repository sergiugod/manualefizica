/* Limba manualelor: română (de bază), rusă, engleză.
   - Limba aleasă se păstrează în browser (localStorage „fiz-limba”); adresa ?lang=ru o poate impune.
   - Conținutul temelor se încarcă din continut/ru/ sau continut/en/ (vezi index.html).
   - Textele interfeței rămân scrise în română în cod; în rusă și engleză ele se traduc chiar în pagină,
     după dicționarul din assets/i18n-ru.js sau assets/i18n-en.js (text exact sau tipare cu valori).
   Se încarcă primul, în <head>. */
(() => {
  const LIMBI = ["ro", "ru", "en"], CHEIE = "fiz-limba";
  let L = "ro", din = null;
  try { din = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  try {
    if (LIMBI.includes(din)) localStorage.setItem(CHEIE, din);
    const s = localStorage.getItem(CHEIE); if (LIMBI.includes(s)) L = s;
  } catch (e) {}
  if (LIMBI.includes(din)) L = din;
  const scr = document.currentScript, baza = scr ? scr.src.replace(/i18n\.js(\?.*)?$/, "") : "assets/";
  const D = {}, R = [], cache = new Map();
  const I = window.I18N = {
    limba: L, limbi: LIMBI, dir: L === "ro" ? "" : L + "/",
    loc: { ro: "ro-RO", ru: "ru-RU", en: "en-GB" }[L],
    D, R,
    /* Adaugă intrări în dicționar: d = { "text român": "traducere" }, r = [[/tipar/, (m, ...g) => "traducere"]] */
    adauga(d, r) { Object.assign(D, d || {}); (r || []).forEach((x) => R.push(x)); cache.clear(); },
    /* Traducerea unui text al interfeței; textul rămâne neschimbat dacă nu e în dicționar */
    t(s) {
      if (L === "ro" || typeof s !== "string") return s;
      if (cache.has(s)) return cache.get(s);
      const k = s.replace(/\s+/g, " ").trim();
      let r = k ? caut(k) : null;
      r = r == null ? s : s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0];
      if (cache.size > 5000) cache.clear();
      cache.set(s, r); return r;
    },
    schimba(l) {
      if (!LIMBI.includes(l) || l === L) return;
      try { localStorage.setItem(CHEIE, l); } catch (e) {}
      location.href = location.pathname + "?lang=" + l + location.hash;
    }
  };
  function caut(k) {
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    for (const [re, f] of R) { const m = k.match(re); if (m) { const r = typeof f === "function" ? f(...m) : k.replace(re, f); if (r != null) return r; } }   // null: tiparul nu se potrivește, mergem mai departe
    /* semne la capete: „← Înapoi”, „▶ Deschide aici”, „Corect!” */
    const c = k.match(/^([^\p{L}]*?)(\p{L}.*?\p{L}|\p{L})([^\p{L}]*)$/u);
    if (c && (c[1] || c[3]) && Object.prototype.hasOwnProperty.call(D, c[2])) return c[1] + D[c[2]] + c[3];
    /* „Eticheta: valoare” sau „Eticheta = valoare”, unde eticheta e în dicționar */
    const e = k.match(/^(.+?)(\s*[:=]\s*|\s+·\s+)(.+)$/);
    if (e && Object.prototype.hasOwnProperty.call(D, e[1])) { const dr = caut(e[3]); return D[e[1]] + e[2] + (dr == null ? e[3] : dr); }
    return null;
  }
  I.T = (s) => I.t(s);
  document.documentElement.lang = L;
  if (L === "ro") return;
  const dict = `${baza}i18n-${L}.js?v=${(scr && (scr.src.match(/\?v=(\d+)/) || [])[1]) || 1}`;
  if (document.readyState === "loading") document.write(`<script src="${dict}"><\/script>`);

  /* ---------- Traducerea interfeței chiar în pagină ---------- */
  const ATR = ["placeholder", "title", "aria-label", "alt", "label"];
  const SARI = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
  const LIT = /[A-Za-zĂÂÎȘȚăâîșțŞŢşţΩ]/;   // Ω: valorile „6 Ω” se traduc și ele (în rusă „6 Ом”)
  function atr(n, a) {
    if (!n.hasAttribute || !n.hasAttribute(a)) return;
    const v = n.getAttribute(a); if (!LIT.test(v)) return;
    const r = I.t(v); if (r !== v) n.setAttribute(a, r);
  }
  function nod(n) {
    if (n.nodeType === 3) {
      const p = n.parentNode; if (!p || SARI.test(p.nodeName) || (p.closest && p.closest(".notr,[contenteditable]"))) return;
      const v = n.nodeValue; if (!LIT.test(v)) return;
      const r = I.t(v); if (r !== v) n.nodeValue = r;
    } else if (n.nodeType === 1) {
      if (SARI.test(n.nodeName)) { if (n.nodeName === "TEXTAREA") for (const a of ATR) atr(n, a); return; }
      if (n.classList && n.classList.contains("notr")) { atr(n, "aria-label"); return; }   // numele limbilor rămân, eticheta grupului se traduce
      for (const a of ATR) atr(n, a);
      for (let c = n.firstChild; c; c = c.nextSibling) nod(c);
    }
  }
  I.traduce = (n) => nod(n || document.documentElement);
  const mo = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach(nod);
      else if (m.type === "characterData") nod(m.target);
      else if (m.type === "attributes") atr(m.target, m.attributeName);
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
  document.addEventListener("DOMContentLoaded", () => nod(document.documentElement));
  /* textele scrise pe desenele simulărilor și ferestrele de confirmare */
  const C2 = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (C2) ["fillText", "strokeText", "measureText"].forEach((f) => {
    const o = C2[f]; if (!o) return;
    C2[f] = function (s, ...a) { return o.call(this, typeof s === "string" ? I.t(s) : s, ...a); };
  });
  ["confirm", "alert"].forEach((f) => { const o = window[f]; if (o) window[f] = (m) => o.call(window, I.t(String(m))); });
})();
/* Butoanele RO / RU / EN din antet */
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-limba]");
  if (b) { e.preventDefault(); window.I18N.schimba(b.dataset.limba); }
});
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-limba]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.limba === window.I18N.limba));
});
