/* Capitolul II. Bazele termodinamicii (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 2.1–2.4 și 2.6–2.8 sunt comune ambelor profiluri; tema 2.5 (în manual: *) este doar pentru profilul real.
   Temele 2.9–2.11 sunt de extindere (e). Lucrarea de laborator (*) este doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const RG = "8,31&nbsp;J/(mol·K)";
const dU = `Δ${q("Ui")}`;

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "Un balon cu heliu lăsat la soare se încălzește, iar o butelie din care gazul iese repede se răcește. Afli ce este energia internă a unui corp, de ce depinde ea și cum se calculează pentru gazul ideal monoatomic.",
  invata: [
    { t: "p", h: `Corpurile studiate în termodinamică stau, de regulă, în repaus, deci energia lor mecanică nu se schimbă. În fenomenele termice se schimbă însă energia legată de structura internă a corpului, adică de mișcarea și interacțiunea moleculelor lui.` },
    { t: "def", titlu: "Energia internă", h: `<p><b>Energia internă</b> ${q("Ui")} a unui sistem termodinamic este egală cu suma energiilor cinetice ale mișcării moleculelor lui și a energiilor potențiale de interacțiune dintre ele:</p><p style="text-align:center">${q("Ui")} = ${sb("E", "c")} + ${sb("E", "p")}</p><p>La încălzirea apei sau la topirea gheții moleculele rămân aceleași; se schimbă doar mișcarea și interacțiunea lor. De aceea energia din interiorul moleculelor nu intră în energia internă.</p>` },
    { t: "p", h: `Energiile cinetice ale moleculelor depind de temperatura ${q("Tk")}, iar energiile potențiale de interacțiune depind de distanțele dintre molecule, deci de volumul ${q("Vg")}. Prin urmare energia internă este o funcție de volum și de temperatură: ${q("Ui")} = ${q("Ui")}(${q("Vg")}, ${q("Tk")}). Această relație se numește <b>ecuație calorică de stare</b>.` },
    { t: "def", titlu: "Energia internă – mărime de stare", h: `<p>Valoarea energiei interne este determinată de starea sistemului (de volumul și temperatura lui) și nu depinde de stările prin care a trecut sistemul înainte. Energia internă este o <b>mărime de stare</b>.</p><p>Variația energiei interne la trecerea din starea 1 în starea 2 nu depinde de drum: ${dU}<sub>12</sub> = ${sb("U", "2")} − ${sb("U", "1")}.</p><p>Procesul în care starea finală coincide cu cea inițială se numește <b>proces ciclic</b>. Într-un proces ciclic ${dU} = 0.</p>` },
    { t: "fig", id: "t2stari", cap: "Pe drumurile 1a2 și 1b2 variația energiei interne este aceeași.",
      pts: [
        { x: 23.6, y: 72.9, t: "Starea 1", d: "Parametrii V₁ și T₁ determină energia internă U₁.", k: ["s1"] },
        { x: 75.0, y: 27.1, t: "Starea 2", d: "Parametrii V₂ și T₂ determină energia internă U₂.", k: ["s2"] },
        { x: 48.6, y: 20.0, t: "Două drumuri diferite", d: "Gazul poate trece din starea 1 în starea 2 pe drumuri diferite, dar ΔU = U₂ − U₁ este același.", k: ["a", "b"] }
      ] },
    { t: "p", h: `Pentru <b>gazul ideal</b> moleculele nu interacționează la distanță, deci ${sb("E", "p")} = 0. Energia internă a gazului ideal depinde numai de temperatură. Această legitate a fost stabilită experimental de James Joule.` },
    { t: "def", titlu: "Legea lui Joule", h: `<p>Energia internă a gazului ideal la temperatură constantă nu depinde de volum.</p>` },
    { t: "p", h: `Moleculele gazelor inerte (heliu, neon, argon) sunt formate dintr-un singur atom. Ele au numai energie cinetică de translație, a cărei valoare medie este ${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}. Energia internă a <b>gazului ideal monoatomic</b> cu ${q("Nm")} molecule este ${q("Ui")} = ${q("Nm")}${q("etr")} = ${fr("3", "2")}${q("Nm")}${q("kB")}${q("Tk")}. Cum ${q("Nm")} = ${q("niu")}${q("NA")} și ${q("NA")}${q("kB")} = ${q("Rg")}, obținem formula de mai jos.` },
    { t: "fbox", titlu: "energiei interne a gazului ideal monoatomic", f: `${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = ${fr("3", "2")}${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, q: ["Ui", "niu", "Rg", "Tk"], forme: { Tk: `${q("Tk")} = ${fr(`2${q("Ui")}`, `3${q("niu")}${q("Rg")}`)}`, niu: `${q("niu")} = ${fr(`2${q("Ui")}`, `3${q("Rg")}${q("Tk")}`)}` }, nota: "Folosind ecuația de stare pV = νRT, energia internă se scrie și U = (3/2)pV." },
    { t: "fbox", titlu: "variației energiei interne a gazului ideal monoatomic", f: `${dU} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")}`, q: ["Ui", "niu", "Rg", "Tk"], forme: {}, nota: "Dacă temperatura crește, energia internă crește; dacă temperatura nu se schimbă, ΔU = 0." },
    { t: "sim", nume: "energieGaz" },
    { t: "exemplu", enunt: "Un gaz ideal monoatomic cu concentrația moleculelor de 5·10²⁴&nbsp;m⁻³ ocupă 2&nbsp;L la temperatura de 300&nbsp;K. Care este energia internă a gazului?",
      seDa: [`${q("nm")} = ${s("5", 24, "m⁻³")}`, `${q("Vg")} = 2&nbsp;L`, `${q("Tk")} = 300&nbsp;K`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`],
      pasi: [`${q("Ui")} = ${fr("3", "2")}${q("pg")}${q("Vg")}, iar ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, `${q("Ui")} = ${fr("3", "2")}${q("nm")}${q("kB")}${q("Tk")}${q("Vg")} = 1,5 × 5${p10(24)} × 1,38${p10(-23)} × 300 × 2${p10(-3)}&nbsp;J = 62,1&nbsp;J`], r: `${q("Ui")} = 62,1&nbsp;J` },
    { t: "stop", q: "Un gaz ideal se destinde la temperatură constantă. Ce se întâmplă cu energia lui internă?",
      opt: ["Crește", "Scade", "Rămâne aceeași", "Devine zero"], c: 2,
      ex: "Energia internă a gazului ideal depinde numai de temperatură (legea lui Joule), deci la temperatură constantă nu se schimbă.",
      indiciu: "De ce mărime depinde energia internă a gazului ideal?" },
    { t: "ist", img: "img/savant-joule.webp", sursa: "Portret ilustrativ", titlu: "James Prescott Joule (1818–1889)", h: "Fizician englez. A studiat căldura degajată de curentul electric și a măsurat cât lucru mecanic este echivalent cu o anumită cantitate de căldură. A arătat experimental că energia internă a unui gaz rarefiat nu depinde de volum. Unitatea de energie din SI îi poartă numele." },
    { t: "ret", titlu: "Reține", h: `<p>${q("Ui")} = ${sb("E", "c")} + ${sb("E", "p")}; energia internă este mărime de stare, iar într-un ciclu ${dU} = 0.</p><p>Gazul ideal monoatomic: ${q("Ui")} = (3/2)${q("niu")}${q("Rg")}${q("Tk")} = (3/2)${q("pg")}${q("Vg")}; ${dU} = (3/2)${q("niu")}${q("Rg")}Δ${q("Tk")}.</p>` },
    { t: "marimi", lista: ["Ui", "niu", "Rg", "Tk", "pg", "Vg"] },
    { t: "concepte", lista: ["Energia internă", "ecuație calorică de stare", "mărime de stare", "proces ciclic", "Legea lui Joule", "gazului ideal monoatomic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Din ce se compune energia internă a unui corp?", opt: ["Din energia cinetică a corpului ca întreg", "Din suma energiilor cinetice ale moleculelor și a energiilor potențiale de interacțiune dintre ele", "Din energia potențială a corpului în câmpul gravitațional", "Din energia chimică a combustibilului"], c: 1, ex: "Energia internă ține de mișcarea și interacțiunea moleculelor, nu de mișcarea corpului ca întreg." },
    { id: "q2", tip: "af", text: "Energia internă a gazului ideal depinde de volumul lui.", c: false, ex: "Fals. Moleculele gazului ideal nu interacționează la distanță, deci energia internă depinde numai de temperatură." },
    { id: "q3", tip: "comp", text: "Variația energiei interne într-un proces ciclic este egală cu ___ J.", num: true, c: [0], ex: "Sistemul revine în starea inițială, iar energia internă este mărime de stare: ΔU = 0." },
    { id: "q4", tip: "unic", text: "Care este energia internă a gazului ideal monoatomic?", opt: ["U = (3/2)νRT", "U = νRT", "U = (5/2)νRT", "U = pV/2"], c: 0, ex: "Fiecare moleculă are în medie energia (3/2)kT, iar Nk = νR." },
    { id: "q5", tip: "mult", text: "De ce mărimi depinde energia internă a unei mase date de gaz real?", opt: ["De temperatură", "De volum", "De forma vasului", "De culoarea vasului"], c: [0, 1], ex: "U = U(V, T): energia cinetică depinde de T, cea potențială de distanțele dintre molecule, deci de V." },
    { id: "q6", tip: "unic", text: "La trecerea din starea 1 în starea 2 energia internă variază cu 150&nbsp;J, iar din starea 1 în starea 3 cu −60&nbsp;J. Cu cât variază ea din starea 2 în starea 3?", opt: ["90 J", "−210 J", "210 J", "−90 J"], c: 1, ex: "U₃ − U₂ = (U₃ − U₁) − (U₂ − U₁) = −60 − 150 = −210 J." },
    { id: "q7", tip: "af", text: "Energia internă este o mărime de stare.", c: true, ex: "Adevărat: valoarea ei este determinată de starea sistemului, nu de drumul parcurs." },
    { id: "q8", tip: "comp", text: "Energia internă a 2&nbsp;mol de heliu la 300&nbsp;K este de ___ J (R = 8,31&nbsp;J/(mol·K)).", num: true, c: [7479], ex: "U = 1,5 × 2 × 8,31 × 300 = 7479 J." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu proprietatea ei.", st: ["Suma energiilor cinetice ale moleculelor", "Suma energiilor potențiale de interacțiune", "Energia internă", "Variația energiei interne într-un ciclu"], dr: ["Este egală cu zero", "Depinde de volum", "Depinde de temperatură", "Este suma Ec + Ep"], c: [2, 1, 3, 0], ex: "Ec(T), Ep(V), U = Ec + Ep, iar într-un ciclu ΔU = 0." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Temperatura a 0,2&nbsp;mol de heliu crește de la 240&nbsp;K la 320&nbsp;K. Determină variația energiei interne a heliului.",
      cer: [{ l: dU, u: "J", v: 199.44 }], indiciu: "Heliul este gaz monoatomic: ΔU = (3/2)νRΔT.",
      rez: { seDa: [`${q("niu")} = 0,2&nbsp;mol`, `${sb("T", "1")} = 240&nbsp;K; ${sb("T", "2")} = 320&nbsp;K`], si: ["datele sunt în SI"], pasi: [`Δ${q("Tk")} = 320 − 240 = 80&nbsp;K`, `${dU} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")} = 1,5 × 0,2 × 8,31 × 80&nbsp;J ≈ 199,4&nbsp;J`], r: `${dU} ≈ 199,4&nbsp;J` } },
    { id: "p2", nivel: 1, text: "La trecerea unui sistem din starea 1 în starea 2 energia internă variază cu 700&nbsp;J, iar din starea 2 în starea 3 cu −180&nbsp;J. Cu cât variază energia internă la trecerea din starea 3 în starea 1?",
      cer: [{ l: `${dU}<sub>31</sub>`, u: "J", v: -520 }], indiciu: "Pe drumul 1 → 2 → 3 → 1 sistemul revine în starea inițială, deci suma variațiilor este zero.",
      rez: { seDa: [`${dU}<sub>12</sub> = 700&nbsp;J`, `${dU}<sub>23</sub> = −180&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${dU}<sub>12</sub> + ${dU}<sub>23</sub> + ${dU}<sub>31</sub> = 0`, `${dU}<sub>31</sub> = −(700 − 180)&nbsp;J = −520&nbsp;J`], r: `${dU}<sub>31</sub> = −520&nbsp;J` } },
    { id: "p3", nivel: 2, text: "O masă de neon ocupă 3&nbsp;L la presiunea de 2·10⁵&nbsp;Pa. În urma unei destinderi izobare energia ei internă a crescut cu 1,2&nbsp;kJ. Ce volum ocupă neonul la sfârșit?",
      cer: [{ l: sb("V", "2"), u: "L", v: 7 }], indiciu: "Pentru gazul monoatomic U = (3/2)pV; la presiune constantă ΔU = (3/2)pΔV.",
      rez: { seDa: [`${sb("V", "1")} = 3&nbsp;L`, `${q("pg")} = ${s("2", 5, "Pa")}`, `${dU} = 1,2&nbsp;kJ`], si: [`${sb("V", "1")} = ${s("3", -3, "m³")}; ${dU} = 1200&nbsp;J`], pasi: [`${dU} = ${fr("3", "2")}${q("pg")}Δ${q("Vg")} ⇒ Δ${q("Vg")} = ${fr(`2${dU}`, `3${q("pg")}`)} = ${fr("2 × 1200", `3 × 2${p10(5)}`)}&nbsp;m³ = ${s("4", -3, "m³")}`, `${sb("V", "2")} = ${sb("V", "1")} + Δ${q("Vg")} = 3&nbsp;L + 4&nbsp;L = 7&nbsp;L`], r: `${sb("V", "2")} = 7&nbsp;L` } },
    { id: "p4", nivel: 2, text: "Un vas de 2500&nbsp;cm³ conține un gaz ideal monoatomic la 300&nbsp;K. Energia internă a gazului este de 1380&nbsp;J. Determină concentrația moleculelor.",
      cer: [{ l: q("nm"), u: U(25, "m⁻³"), v: 8.89 }], indiciu: "U = (3/2)pV = (3/2)nkTV.",
      rez: { seDa: [`${q("Vg")} = 2500&nbsp;cm³`, `${q("Tk")} = 300&nbsp;K`, `${q("Ui")} = 1380&nbsp;J`], si: [`${q("Vg")} = ${s("2,5", -3, "m³")}`], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("nm")}${q("kB")}${q("Tk")}${q("Vg")} ⇒ ${q("nm")} = ${fr(`2${q("Ui")}`, `3${q("kB")}${q("Tk")}${q("Vg")}`)}`, `${q("nm")} = ${fr("2 × 1380", `3 × 1,38${p10(-23)} × 300 × 2,5${p10(-3)}`)}&nbsp;m⁻³ ≈ ${s("8,89", 25, "m⁻³")}`], r: `${q("nm")} ≈ ${s("8,9", 25, "m⁻³")}` } },
    { id: "p5", nivel: 3, text: "O cantitate de 2&nbsp;kmol de gaz ideal monoatomic se află la 300&nbsp;K și 1&nbsp;MPa. Într-o transformare izocoră energia internă a gazului a scăzut cu 2,493&nbsp;MJ. Determină volumul gazului, temperatura și presiunea lui finală.",
      cer: [{ l: q("Vg"), u: "m³", v: 4.986, p: 1 }, { l: sb("T", "2"), u: "K", v: 200, p: 1 }, { l: sb("p", "2"), u: "kPa", v: 666.7, p: 1 }], indiciu: "Volumul îl dă ecuația de stare; ΔT din ΔU = (3/2)νRΔT; presiunea din legea izocorei.",
      rez: { seDa: [`${q("niu")} = 2&nbsp;kmol`, `${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = 1&nbsp;MPa`, `${dU} = −2,493&nbsp;MJ`], si: [`${q("niu")} = 2000&nbsp;mol; ${sb("p", "1")} = ${s("1", 6, "Pa")}; ${dU} = ${s("−2,493", 6, "J")}`], pasi: [`${q("Vg")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "1")}`, sb("p", "1"))} = ${fr("2000 × 8,31 × 300", `10<sup>6</sup>`)}&nbsp;m³ ≈ 4,99&nbsp;m³`, `Δ${q("Tk")} = ${fr(`2${dU}`, `3${q("niu")}${q("Rg")}`)} = ${fr(`2 × (−2,493${p10(6)})`, "3 × 2000 × 8,31")}&nbsp;K = −100&nbsp;K ⇒ ${sb("T", "2")} = 200&nbsp;K`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 1000 × ${fr("200", "300")}&nbsp;kPa ≈ 666,7&nbsp;kPa`], r: `${q("Vg")} ≈ 5&nbsp;m³; ${sb("T", "2")} = 200&nbsp;K; ${sb("p", "2")} ≈ 667&nbsp;kPa` } },
    { id: "p6", nivel: 3, text: "Un vas de 10&nbsp;L conține heliu la presiunea de 2·10⁵&nbsp;Pa. Determină energia internă a heliului. Cât devine ea dacă jumătate din gaz este evacuat, iar temperatura rămâne aceeași?",
      cer: [{ l: sb("U", "1"), u: "J", v: 3000 }, { l: sb("U", "2"), u: "J", v: 1500 }], indiciu: "U = (3/2)pV; la aceeași temperatură energia internă este proporțională cu cantitatea de substanță.",
      rez: { seDa: [`${q("Vg")} = 10&nbsp;L`, `${q("pg")} = ${s("2", 5, "Pa")}`, `${sb("ν", "2")} = ${sb("ν", "1")}/2; ${q("Tk")} = const`], si: [`${q("Vg")} = 0,01&nbsp;m³`], pasi: [`${sb("U", "1")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1,5 × 2${p10(5)} × 0,01&nbsp;J = 3000&nbsp;J`, `${sb("U", "2")} = ${fr("3", "2")}${sb("ν", "2")}${q("Rg")}${q("Tk")} = ${fr(sb("U", "1"), "2")} = 1500&nbsp;J`], r: `${sb("U", "1")} = 3000&nbsp;J; ${sb("U", "2")} = 1500&nbsp;J` } }
  ]
};

/* ===================== 2.2 ===================== */
T["2-2"] = {
  intro: "Aburul ridică capacul oalei, iar gazele fierbinți împing pistonul motorului. Afli cum se calculează lucrul efectuat de un gaz, cum se citește el pe grafic și de ce depinde de drumul pe care trece gazul dintr-o stare în alta.",
  invata: [
    { t: "p", h: `Sub pistonul blocat al unui cilindru se află aer la presiune mare, iar pe piston sunt câteva corpuri. Deblocăm pistonul: aerul se destinde și ridică pistonul împreună cu corpurile. Gazul a efectuat un lucru mecanic pe seama energiei sale interne, iar energia potențială a corpurilor ridicate a crescut.` },
    { t: "fig", id: "t2piston", cap: "Forța de presiune a gazului deplasează pistonul cu Δh.",
      pts: [
        { x: 30.6, y: 49.6, t: "Gazul", d: "Gazul apasă pe piston cu forța de presiune F = pS.", k: ["g"] },
        { x: 30.6, y: 18.0, t: "Forța de presiune", d: "Forța are direcția și sensul deplasării pistonului la destindere, deci lucrul ei este pozitiv.", k: ["f"] },
        { x: 52.8, y: 32.0, t: "Deplasarea Δh", d: "Pentru o deplasare mică presiunea rămâne practic constantă. Volumul crește cu ΔV = SΔh.", k: ["dh"] },
        { x: 80.6, y: 40.0, t: "Graficul p(V)", d: "Lucrul ΔL = pΔV este aria fâșiei înguste de sub grafic.", k: ["gr"] }
      ] },
    { t: "p", h: `Admitem că pistonul se deplasează foarte puțin, cu Δh, astfel încât presiunea să rămână practic aceeași. Forța de presiune este ${sb("F", "p")} = ${q("pg")}<i>S</i>, iar lucrul ei este Δ${q("Lgz")} = ${q("pg")}<i>S</i>Δ<i>h</i>. Produsul <i>S</i>Δ<i>h</i> este variația volumului, Δ${q("Vg")}. Lucrul calculat pentru o deplasare atât de mică se numește <b>lucru elementar</b>.` },
    { t: "fbox", titlu: "lucrului elementar al gazului", f: `Δ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}`, q: ["Lgz", "pg", "Vg"], forme: { pg: `${q("pg")} = ${fr(`Δ${q("Lgz")}`, `Δ${q("Vg")}`)}` }, nota: "La destindere (ΔV > 0) lucrul gazului este pozitiv: este un lucru cedat în exterior. La comprimare (ΔV < 0) lucrul gazului este negativ." },
    { t: "def", titlu: "Lucrul forțelor exterioare", h: `<p>Pistonul apasă asupra gazului cu o forță egală și de sens opus forței de presiune (principiul acțiunii și reacțiunii). De aceea lucrul ${q("Lpr")} efectuat de corpurile exterioare asupra gazului este egal în valoare cu lucrul gazului, dar are semn opus:</p><p style="text-align:center">${q("Lpr")} = −${q("Lgz")}</p><p>La comprimare gazul efectuează un lucru negativ, iar forțele exterioare un lucru pozitiv.</p>` },
    { t: "p", h: `Gazul efectuează lucru numai dacă volumul lui se schimbă. În transformarea izocoră (Δ${q("Vg")} = 0) lucrul gazului este nul. În transformarea izobară presiunea este constantă, deci lucrul se calculează simplu.` },
    { t: "fbox", titlu: "lucrului gazului la presiune constantă", f: `${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = ${q("niu")}${q("Rg")}Δ${q("Tk")}`, q: ["Lgz", "pg", "Vg", "niu", "Rg", "Tk"], forme: {}, nota: "A doua formă rezultă din ecuația de stare: pV₁ = νRT₁ și pV₂ = νRT₂." },
    { t: "def", titlu: "Interpretarea grafică a lucrului", h: `<p>În coordonatele ${q("pg")}, ${q("Vg")} lucrul gazului este numeric egal cu <b>aria figurii de sub grafic</b>. La presiune constantă aceasta este aria unui dreptunghi. Când presiunea variază, împărțim variația volumului în porțiuni mici; lucrul pe fiecare porțiune este aria unei fâșii înguste, iar lucrul total este suma acestor arii.</p>` },
    { t: "fig", id: "t2arie", cap: "Lucrul gazului este aria de sub grafic: la presiune constantă (a) și la presiune variabilă (b).",
      pts: [
        { x: 25.0, y: 50.0, t: "Presiune constantă", d: "Lucrul L = p(V₂ − V₁) este aria dreptunghiului de sub izobară.", k: ["a"] },
        { x: 72.2, y: 55.0, t: "Presiune variabilă", d: "Aria de sub curbă se obține adunând ariile fâșiilor înguste pᵢΔVᵢ.", k: ["b"] },
        { x: 70.0, y: 78.0, t: "O fâșie îngustă", d: "Pe o porțiune mică ΔVᵢ presiunea pᵢ este practic constantă.", k: ["f"] }
      ] },
    { t: "sim", nume: "lucruGaz" },
    { t: "def", titlu: "Lucrul gazului – mărime de proces", h: `<p>Gazul poate trece din starea 1 în starea 2 pe drumuri diferite. Ariile de sub grafice sunt diferite, deci și lucrul efectuat este diferit. Mărimile care depind de drumul parcurs se numesc <b>mărimi de proces</b>. Lucrul gazului este o mărime de proces.</p>` },
    { t: "fig", id: "t2drumuri", cap: "Pe drumul 1a2 gazul efectuează un lucru mai mare decât pe drumul 1b2.",
      pts: [
        { x: 38.9, y: 25.7, t: "Drumul 1a2", d: "Destindere la presiune mare, apoi răcire izocoră: aria de sub grafic este mare.", k: ["a"] },
        { x: 64.0, y: 72.0, t: "Drumul 1b2", d: "Răcire izocoră, apoi destindere la presiune mică: aria este mai mică.", k: ["b"] }
      ] },
    { t: "p", h: `Într-un <b>proces ciclic</b> lucrul gazului este egal cu aria figurii închise de grafic. Dacă ciclul este parcurs în sens orar, destinderea are loc la presiuni mai mari decât comprimarea și lucrul pe ciclu este pozitiv. Dacă ciclul este parcurs în sens antiorar, lucrul pe ciclu este negativ. Faptul că lucrul pe un ciclu nu este zero face posibilă funcționarea motoarelor termice.` },
    { t: "fig", id: "t2ciclu", cap: "Lucrul pe ciclu este aria închisă de grafic: pozitiv în sens orar (a), negativ în sens antiorar (b).",
      pts: [
        { x: 25.0, y: 46.0, t: "Sens orar", d: "Lucrul la destindere (abc) este mai mare decât lucrul la comprimare (cda): L > 0.", k: ["a"] },
        { x: 75.0, y: 46.0, t: "Sens antiorar", d: "Destinderea are loc pe curba de jos, deci lucrul pe ciclu este negativ: L < 0.", k: ["b"] }
      ] },
    { t: "exemplu", enunt: "O cantitate de 5&nbsp;mol de gaz ideal efectuează un ciclu format din două izobare și două izocore: 1→2 încălzire izocoră, 2→3 destindere izobară, 3→4 răcire izocoră, 4→1 comprimare izobară. Stările 2 și 4 se află pe aceeași izotermă, iar temperaturile în stările 1 și 3 sunt 320&nbsp;K și 500&nbsp;K. Calculează lucrul gazului pe ciclu.",
      seDa: [`${q("niu")} = 5&nbsp;mol`, `${sb("T", "1")} = 320&nbsp;K; ${sb("T", "3")} = 500&nbsp;K`, `${sb("T", "2")} = ${sb("T", "4")}`], si: ["datele sunt în SI"],
      pasi: [`${q("Lgz")} = (${sb("p", "2")} − ${sb("p", "1")})(${sb("V", "4")} − ${sb("V", "1")}); din izocora 1→2 și izobara 4→1: ${sb("p", "2")} − ${sb("p", "1")} = ${sb("p", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}, ${sb("V", "4")} − ${sb("V", "1")} = ${sb("V", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}`, `Cu ${sb("p", "1")}${sb("V", "1")} = ${q("niu")}${q("Rg")}${sb("T", "1")}: ${q("Lgz")} = ${fr(`${q("niu")}${q("Rg")}(${sb("T", "2")} − ${sb("T", "1")})<sup>2</sup>`, sb("T", "1"))}`, `Înmulțind ecuațiile izocorelor: ${sb("T", "2")}<sup>2</sup> = ${sb("T", "1")}${sb("T", "3")} ⇒ ${sb("T", "2")} = ${rad("320 × 500")}&nbsp;K = 400&nbsp;K`, `${q("Lgz")} = ${fr("5 × 8,31 × 80<sup>2</sup>", "320")}&nbsp;J = 831&nbsp;J`], r: `${q("Lgz")} = 831&nbsp;J` },
    { t: "stop", q: "În care transformare gazul nu efectuează lucru mecanic?",
      opt: ["Izobară", "Izotermă", "Izocoră", "În niciuna"], c: 2,
      ex: "La volum constant ΔV = 0, deci L = pΔV = 0.",
      indiciu: "Lucrul gazului este legat de variația volumului." },
    { t: "ret", titlu: "Reține", h: `<p>Δ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}; la presiune constantă ${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = ${q("niu")}${q("Rg")}Δ${q("Tk")}; ${q("Lpr")} = −${q("Lgz")}.</p><p>Lucrul este aria de sub graficul p(V) și depinde de drum. Pe un ciclu lucrul este aria închisă de grafic: pozitiv în sens orar, negativ în sens antiorar.</p>` },
    { t: "marimi", lista: ["Lgz", "Lpr", "pg", "Vg"] },
    { t: "concepte", lista: ["lucru elementar", "Interpretarea grafică a lucrului", "aria figurii de sub grafic", "mărimi de proces", "proces ciclic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce semn are lucrul gazului la comprimare?", opt: ["Pozitiv", "Negativ", "Zero", "Depinde de temperatură"], c: 1, ex: "La comprimare ΔV < 0, deci L = pΔV < 0." },
    { id: "q2", tip: "af", text: "Într-o transformare izocoră gazul nu efectuează lucru mecanic.", c: true, ex: "Adevărat: ΔV = 0, deci L = 0." },
    { id: "q3", tip: "comp", text: "La presiunea de 100&nbsp;kPa un gaz se destinde de la 2&nbsp;L la 5&nbsp;L. Lucrul gazului este de ___ J.", num: true, c: [300], ex: "L = pΔV = 10⁵ × 3·10⁻³ J = 300 J." },
    { id: "q4", tip: "unic", text: "Cum se află lucrul gazului pe graficul presiunii în funcție de volum?", opt: ["Din panta graficului", "Din aria de sub grafic", "Din ordonata punctului final", "Din lungimea graficului"], c: 1, ex: "Lucrul este numeric egal cu aria figurii de sub grafic." },
    { id: "q5", tip: "af", text: "Lucrul gazului este o mărime de stare.", c: false, ex: "Fals. Lucrul depinde de drumul pe care gazul trece dintr-o stare în alta: este o mărime de proces." },
    { id: "q6", tip: "unic", text: "Un ciclu este parcurs în sens orar în coordonatele p, V. Ce semn are lucrul gazului pe ciclu?", opt: ["Pozitiv", "Negativ", "Zero", "Depinde de gaz"], c: 0, ex: "Destinderea are loc la presiuni mai mari decât comprimarea, deci lucrul total este pozitiv." },
    { id: "q7", tip: "unic", text: "Cum sunt legate lucrul gazului L și lucrul forțelor exterioare L′ asupra gazului?", opt: ["L′ = L", "L′ = −L", "L′ = 2L", "L′ = 0"], c: 1, ex: "Forțele sunt egale și opuse, iar deplasarea este aceeași: L′ = −L." },
    { id: "q8", tip: "comp", text: "Un mol de gaz ideal se încălzește izobar cu 1&nbsp;K. Lucrul gazului este de ___ J.", num: true, c: [8.31], ex: "L = νRΔT = 1 × 8,31 × 1 J. De aici sensul fizic al constantei R." },
    { id: "q9", tip: "pot", text: "Potrivește transformarea cu lucrul gazului.", st: ["Izobară", "Izocoră", "Destindere", "Comprimare"], dr: ["L < 0", "L = 0", "L = p(V₂ − V₁)", "L > 0"], c: [2, 1, 3, 0], ex: "La volum constant L = 0; la destindere L > 0, la comprimare L < 0." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un gaz ideal este comprimat la presiunea constantă de 400&nbsp;kPa, iar volumul lui scade de la 5&nbsp;L la 2&nbsp;L. Determină lucrul efectuat de gaz.",
      cer: [{ l: q("Lgz"), u: "J", v: -1200 }], indiciu: "L = p(V₂ − V₁); la comprimare lucrul este negativ.",
      rez: { seDa: [`${q("pg")} = 400&nbsp;kPa`, `${sb("V", "1")} = 5&nbsp;L; ${sb("V", "2")} = 2&nbsp;L`], si: [`${q("pg")} = ${s("4", 5, "Pa")}; Δ${q("Vg")} = ${s("−3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}(${sb("V", "2")} − ${sb("V", "1")}) = 4${p10(5)} × (−3${p10(-3)})&nbsp;J = −1200&nbsp;J`], r: `${q("Lgz")} = −1,2&nbsp;kJ` } },
    { id: "p2", nivel: 1, text: "Gazul dintr-o incintă se destinde la presiunea atmosferică normală (10⁵&nbsp;Pa) și efectuează un lucru de 200&nbsp;J. Volumul inițial era de 3&nbsp;dm³. Care este volumul final?",
      cer: [{ l: sb("V", "2"), u: "dm³", v: 5 }], indiciu: "ΔV = L/p.",
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Lgz")} = 200&nbsp;J`, `${sb("V", "1")} = 3&nbsp;dm³`], si: [`${sb("V", "1")} = ${s("3", -3, "m³")}`], pasi: [`Δ${q("Vg")} = ${fr(q("Lgz"), q("pg"))} = ${fr("200", `10<sup>5</sup>`)}&nbsp;m³ = ${s("2", -3, "m³")}`, `${sb("V", "2")} = 3&nbsp;dm³ + 2&nbsp;dm³ = 5&nbsp;dm³`], r: `${sb("V", "2")} = 5&nbsp;dm³` } },
    { id: "p3", nivel: 2, text: "O cantitate de 50&nbsp;mol de gaz ideal, încălzită la presiune constantă până la 227&nbsp;°C, a efectuat un lucru de 83,1&nbsp;kJ. Care a fost temperatura inițială a gazului?",
      cer: [{ l: sb("t", "1"), u: "°C", v: 27 }], indiciu: "La presiune constantă L = νRΔT.",
      rez: { seDa: [`${q("niu")} = 50&nbsp;mol`, `${sb("t", "2")} = 227&nbsp;°C`, `${q("Lgz")} = 83,1&nbsp;kJ`], si: [`${sb("T", "2")} = 500&nbsp;K; ${q("Lgz")} = 83&nbsp;100&nbsp;J`], pasi: [`Δ${q("Tk")} = ${fr(q("Lgz"), `${q("niu")}${q("Rg")}`)} = ${fr("83 100", "50 × 8,31")}&nbsp;K = 200&nbsp;K`, `${sb("T", "1")} = 500 − 200 = 300&nbsp;K ⇒ ${sb("t", "1")} = 27&nbsp;°C`], r: `${sb("t", "1")} = 27&nbsp;°C` } },
    { id: "p4", nivel: 2, text: "Gazul trece din starea cu 160&nbsp;kPa și 3&nbsp;L în starea cu 120&nbsp;kPa și 7&nbsp;L. Pe diagrama p, V procesul este un segment de dreaptă. Determină lucrul gazului.",
      cer: [{ l: q("Lgz"), u: "J", v: 560 }], indiciu: "Aria de sub segment este aria unui trapez.",
      rez: { seDa: [`${sb("p", "1")} = 160&nbsp;kPa; ${sb("V", "1")} = 3&nbsp;L`, `${sb("p", "2")} = 120&nbsp;kPa; ${sb("V", "2")} = 7&nbsp;L`], si: [`Δ${q("Vg")} = ${s("4", -3, "m³")}`], pasi: [`${q("Lgz")} = ${fr(`${sb("p", "1")} + ${sb("p", "2")}`, "2")}(${sb("V", "2")} − ${sb("V", "1")}) = ${fr(`(160 + 120)${p10(3)}`, "2")} × 4${p10(-3)}&nbsp;J = 560&nbsp;J`], r: `${q("Lgz")} = 560&nbsp;J` } },
    { id: "p5", nivel: 3, text: "Un mol de gaz ideal se destinde la presiune constantă, iar volumul lui crește de 4 ori. Temperatura inițială este de 300&nbsp;K. Determină lucrul efectuat de gaz.",
      cer: [{ l: q("Lgz"), u: "J", v: 7479 }], indiciu: "La presiune constantă V/T = const, deci temperatura crește tot de 4 ori.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol`, `${sb("V", "2")} = 4${sb("V", "1")}`, `${sb("T", "1")} = 300&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${sb("T", "2")} = 4${sb("T", "1")} = 1200&nbsp;K`, `${q("Lgz")} = ${q("niu")}${q("Rg")}(${sb("T", "2")} − ${sb("T", "1")}) = 1 × 8,31 × 900&nbsp;J = 7479&nbsp;J`], r: `${q("Lgz")} ≈ 7,48&nbsp;kJ` } },
    { id: "p6", nivel: 3, text: "Gazul trece din starea 1 (2·10⁵&nbsp;Pa; 0,1&nbsp;m³) în starea 2 (10⁵&nbsp;Pa; 0,4&nbsp;m³) pe două drumuri: a) destindere izobară la 2·10⁵&nbsp;Pa până la 0,4&nbsp;m³, apoi răcire izocoră; b) răcire izocoră până la 10⁵&nbsp;Pa, apoi destindere izobară. Calculează lucrul gazului pe fiecare drum.",
      cer: [{ l: sb("L", "a"), u: "kJ", v: 60 }, { l: sb("L", "b"), u: "kJ", v: 30 }], indiciu: "Pe porțiunile izocore lucrul este zero.",
      rez: { seDa: [`${sb("p", "1")} = ${s("2", 5, "Pa")}; ${sb("V", "1")} = 0,1&nbsp;m³`, `${sb("p", "2")} = ${s("1", 5, "Pa")}; ${sb("V", "2")} = 0,4&nbsp;m³`], si: ["datele sunt în SI"], pasi: [`a) ${sb("L", "a")} = ${sb("p", "1")}(${sb("V", "2")} − ${sb("V", "1")}) = 2${p10(5)} × 0,3&nbsp;J = 60&nbsp;kJ`, `b) ${sb("L", "b")} = ${sb("p", "2")}(${sb("V", "2")} − ${sb("V", "1")}) = 10<sup>5</sup> × 0,3&nbsp;J = 30&nbsp;kJ`], r: `${sb("L", "a")} = 60&nbsp;kJ; ${sb("L", "b")} = 30&nbsp;kJ: lucrul depinde de drum` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "Pui o lingură rece în ceaiul fierbinte: lingura se încălzește, iar ceaiul se răcește puțin. Afli cum trece energia de la un corp la altul prin schimb de căldură și prin ce mărimi descriem cât de greu se încălzește o substanță.",
  invata: [
    { t: "p", h: `Un corp solid fierbinte A este introdus într-un lichid mai rece B. La suprafața de contact moleculele solidului, care au energii cinetice mai mari, se ciocnesc cu moleculele lichidului și le cedează o parte din energie. Astfel o parte din energia internă a solidului trece în energia internă a lichidului.` },
    { t: "fig", id: "t2schimb", cap: "Corpul cald cedează energie lichidului mai rece prin ciocnirile moleculelor.",
      pts: [
        { x: 50.0, y: 50.0, t: "Corpul cald A", d: "Moleculele lui au energie cinetică medie mai mare, deci temperatura lui este mai înaltă.", k: ["a"] },
        { x: 22.2, y: 67.0, t: "Lichidul rece B", d: "Moleculele lichidului primesc energie la ciocniri, iar temperatura lichidului crește.", k: ["b"] },
        { x: 77.8, y: 32.0, t: "Transferul de energie", d: "Energia trece de la corpul cald la cel rece până când temperaturile se egalează.", k: ["q"] }
      ] },
    { t: "def", titlu: "Schimbul de căldură", h: `<p>Transmiterea energiei interne de la un corp la altul fără efectuarea unui lucru mecanic se numește <b>schimb de căldură</b>. Energia transmisă astfel se numește <b>cantitate de căldură</b> ${q("Qc")} și se exprimă în jouli.</p><p>Schimbul de căldură are loc numai între corpuri cu temperaturi diferite și încetează când ele ajung la echilibru termic.</p>` },
    { t: "p", h: `Există deci două moduri de a schimba energia internă: prin <b>efectuarea unui lucru</b> și prin <b>schimb de căldură</b>. La efectuarea lucrului energia mișcării haotice a moleculelor gazului trece în energia mișcării ordonate a pistonului (sau invers). La schimbul de căldură energia mișcării haotice a moleculelor unui corp trece tot în energie a mișcării haotice, a moleculelor altui corp.` },
    { t: "def", titlu: "Convenția de semne", h: `<p>Căldura primită de sistem se consideră pozitivă (${q("Qc")} > 0), iar cea cedată negativă (${q("Qc")} < 0). Dacă într-un ciclu sistemul primește în total ${sb("Q", "1")} și cedează în total o căldură de valoare ${sb("Q", "2")}, căldura schimbată pe ciclu este ${sb("Q", "cicl")} = ${sb("Q", "1")} − ${sb("Q", "2")}.</p><p>O unitate veche a căldurii este caloria: 1&nbsp;cal ≈ 4,19&nbsp;J. Ea se folosește încă pe etichetele alimentelor.</p>` },
    { t: "fbox", titlu: "căldurii specifice", f: `${q("cs")} = ${fr(q("Qc"), `${q("m")}Δ${q("Tk")}`)}, &nbsp; ${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")}`, q: ["cs", "Qc", "m", "Tk"], forme: { m: `${q("m")} = ${fr(q("Qc"), `${q("cs")}Δ${q("Tk")}`)}` }, nota: "Căldura specifică este numeric egală cu căldura necesară pentru a încălzi 1 kg de substanță cu 1 K. Pentru apă c = 4200 J/(kg·K)." },
    { t: "fbox", titlu: "căldurii molare", f: `${q("CM")} = ${fr(q("Qc"), `${q("niu")}Δ${q("Tk")}`)} = ${q("cs")}${q("Mm")}, &nbsp; ${q("Qc")} = ${q("niu")}${q("CM")}Δ${q("Tk")}`, q: ["CM", "Qc", "niu", "Tk", "cs", "Mm"], forme: {}, nota: "Căldura molară este numeric egală cu căldura necesară pentru a încălzi 1 mol de substanță cu 1 K. Pentru gaze ea este mai comodă decât căldura specifică." },
    { t: "fbox", titlu: "capacității calorice a corpului", f: `${q("Cc")} = ${fr(q("Qc"), `Δ${q("Tk")}`)} = ${q("m")}${q("cs")} = ${q("niu")}${q("CM")}`, q: ["Cc", "Qc", "Tk"], forme: {}, nota: "Căldura specifică, căldura molară și capacitatea calorică se numesc coeficienți calorici." },
    { t: "p", h: `Mărimile ${q("cs")}, ${q("CM")} și ${q("Cc")} se numesc <b>coeficienți calorici</b>. Căldura specifică este capacitatea calorică a 1&nbsp;kg de substanță, iar căldura molară este capacitatea calorică a unui mol.` },
    { t: "sim", nume: "incalzire" },
    { t: "exemplu", enunt: "Ce cantitate de căldură este necesară pentru a încălzi 2&nbsp;kg de apă de la 20&nbsp;°C la 100&nbsp;°C? Căldura specifică a apei este 4200&nbsp;J/(kg·K).",
      seDa: [`${q("m")} = 2&nbsp;kg`, `${sb("t", "1")} = 20&nbsp;°C; ${sb("t", "2")} = 100&nbsp;°C`, `${q("cs")} = 4200&nbsp;J/(kg·K)`], si: ["Δt = ΔT = 80 K"],
      pasi: [`${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = 2 × 4200 × 80&nbsp;J = 672&nbsp;000&nbsp;J`], r: `${q("Qc")} = 672&nbsp;kJ` },
    { t: "stop", q: "Două corpuri cu aceeași temperatură, dar cu mase diferite, sunt puse în contact. Ce se întâmplă?",
      opt: ["Căldura trece de la corpul mai greu la cel mai ușor", "Căldura trece de la corpul mai ușor la cel mai greu", "Nu are loc schimb de căldură", "Ambele corpuri se încălzesc"], c: 2,
      ex: "Schimbul de căldură are loc numai între corpuri cu temperaturi diferite.",
      indiciu: "Ce trebuie să fie diferit pentru ca energia să treacă de la un corp la altul?" },
    { t: "ret", titlu: "Reține", h: `<p>Energia internă se schimbă prin lucru mecanic sau prin schimb de căldură. Căldura primită este pozitivă, cea cedată negativă.</p><p>${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = ${q("niu")}${q("CM")}Δ${q("Tk")} = ${q("Cc")}Δ${q("Tk")}; ${q("CM")} = ${q("cs")}${q("Mm")}; ${q("Cc")} = ${q("m")}${q("cs")}.</p>` },
    { t: "marimi", lista: ["Qc", "cs", "CM", "Cc", "m", "niu", "Mm"] },
    { t: "concepte", lista: ["schimb de căldură", "cantitate de căldură", "efectuarea unui lucru", "Convenția de semne", "coeficienți calorici"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Când are loc schimbul de căldură între două corpuri aflate în contact?", opt: ["Când au mase diferite", "Când au temperaturi diferite", "Când au volume diferite", "Întotdeauna"], c: 1, ex: "Căldura trece de la corpul cu temperatura mai înaltă la cel cu temperatura mai joasă." },
    { id: "q2", tip: "af", text: "Cantitatea de căldură cedată de un corp se consideră negativă.", c: true, ex: "Adevărat: căldura primită este pozitivă, cea cedată negativă." },
    { id: "q3", tip: "comp", text: "Pentru a încălzi 2&nbsp;kg de apă (c = 4200&nbsp;J/(kg·K)) cu 10&nbsp;K sunt necesari ___ kJ.", num: true, c: [84], ex: "Q = mcΔT = 2 × 4200 × 10 J = 84 000 J." },
    { id: "q4", tip: "unic", text: "Care este unitatea căldurii molare?", opt: ["J/(kg·K)", "J/(mol·K)", "J/K", "J/kg"], c: 1, ex: "CM = Q/(νΔT), deci se măsoară în J/(mol·K)." },
    { id: "q5", tip: "unic", text: "Ce legătură există între căldura molară și căldura specifică?", opt: ["CM = c/M", "CM = cM", "CM = c + M", "CM = cν"], c: 1, ex: "Q = mcΔT = νCMΔT și m = νM, deci CM = cM." },
    { id: "q6", tip: "mult", text: "Prin ce moduri poate varia energia internă a unui sistem?", opt: ["Prin efectuarea unui lucru mecanic", "Prin schimb de căldură", "Prin schimbarea vitezei corpului ca întreg", "Prin ridicarea corpului la o înălțime"], c: [0, 1], ex: "Viteza și înălțimea corpului ca întreg schimbă energia lui mecanică, nu pe cea internă." },
    { id: "q7", tip: "af", text: "La schimbul de căldură energia mișcării ordonate a unui corp trece în energia mișcării haotice a moleculelor altui corp.", c: false, ex: "Fals. La schimbul de căldură energia mișcării haotice trece tot în energie a mișcării haotice; transformarea mișcării ordonate are loc la efectuarea lucrului." },
    { id: "q8", tip: "comp", text: "Capacitatea calorică a unui corp de aluminiu de 3&nbsp;kg (c = 900&nbsp;J/(kg·K)) este de ___ J/K.", num: true, c: [2700], ex: "C = mc = 3 × 900 J/K = 2700 J/K." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.", st: ["Căldura specifică", "Căldura molară", "Capacitatea calorică", "Cantitatea de căldură"], dr: ["J", "J/K", "J/(mol·K)", "J/(kg·K)"], c: [3, 2, 1, 0], ex: "c = Q/(mΔT), CM = Q/(νΔT), C = Q/ΔT, iar Q se măsoară în jouli." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Calculează căldura molară a apei și capacitatea calorică a 5&nbsp;kmol de apă. Căldura specifică a apei este 4,2&nbsp;kJ/(kg·K), iar masa molară 0,018&nbsp;kg/mol.",
      cer: [{ l: q("CM"), u: "J/(mol·K)", v: 75.6 }, { l: q("Cc"), u: "kJ/K", v: 378 }], indiciu: "CM = cM; C = νCM.",
      rez: { seDa: [`${q("cs")} = 4,2&nbsp;kJ/(kg·K)`, `${q("Mm")} = 0,018&nbsp;kg/mol`, `${q("niu")} = 5&nbsp;kmol`], si: [`${q("cs")} = 4200&nbsp;J/(kg·K); ${q("niu")} = 5000&nbsp;mol`], pasi: [`${q("CM")} = ${q("cs")}${q("Mm")} = 4200 × 0,018&nbsp;J/(mol·K) = 75,6&nbsp;J/(mol·K)`, `${q("Cc")} = ${q("niu")}${q("CM")} = 5000 × 75,6&nbsp;J/K = 378&nbsp;000&nbsp;J/K`], r: `${q("CM")} = 75,6&nbsp;J/(mol·K); ${q("Cc")} = 378&nbsp;kJ/K` } },
    { id: "p2", nivel: 1, text: "Unei cantități de 2&nbsp;mol de gaz ideal monoatomic i s-au transmis izocor 4986&nbsp;J, iar temperatura lui a crescut cu 200&nbsp;K. Determină căldura molară a gazului în aceste condiții.",
      cer: [{ l: q("CM"), u: "J/(mol·K)", v: 12.465 }], indiciu: "CM = Q/(νΔT).",
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `${q("Qc")} = 4986&nbsp;J`, `Δ${q("Tk")} = 200&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${q("CM")} = ${fr(q("Qc"), `${q("niu")}Δ${q("Tk")}`)} = ${fr("4986", "2 × 200")}&nbsp;J/(mol·K) ≈ 12,47&nbsp;J/(mol·K)`], r: `${q("CM")} ≈ 12,5&nbsp;J/(mol·K)` } },
    { id: "p3", nivel: 2, text: "Unui corp de aluminiu cu masa de 1,5&nbsp;kg i s-au transmis 68,7&nbsp;kJ. Până la ce temperatură s-a încălzit, dacă temperatura inițială era de 23&nbsp;°C? (c = 900&nbsp;J/(kg·K).)",
      cer: [{ l: sb("t", "2"), u: "°C", v: 73.9 }], indiciu: "Δt = Q/(mc).",
      rez: { seDa: [`${q("m")} = 1,5&nbsp;kg`, `${q("Qc")} = 68,7&nbsp;kJ`, `${sb("t", "1")} = 23&nbsp;°C`, `${q("cs")} = 900&nbsp;J/(kg·K)`], si: [`${q("Qc")} = 68&nbsp;700&nbsp;J`], pasi: [`Δ${q("tg")} = ${fr(q("Qc"), `${q("m")}${q("cs")}`)} = ${fr("68 700", "1,5 × 900")}&nbsp;°C ≈ 50,9&nbsp;°C`, `${sb("t", "2")} = 23 + 50,9 ≈ 73,9&nbsp;°C`], r: `${sb("t", "2")} ≈ 74&nbsp;°C` } },
    { id: "p4", nivel: 2, text: "Constantanul este un aliaj care conține, ca masă, 55% cupru și 45% nichel. Căldurile specifice ale cuprului și nichelului sunt 380&nbsp;J/(kg·K) și 460&nbsp;J/(kg·K). Determină căldura specifică a constantanului.",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 416 }], indiciu: "Capacitatea calorică a 1 kg de aliaj este suma capacităților calorice ale celor două metale.",
      rez: { seDa: [`${sb("c", "Cu")} = 380&nbsp;J/(kg·K); 55%`, `${sb("c", "Ni")} = 460&nbsp;J/(kg·K); 45%`], si: ["luăm 1 kg de aliaj"], pasi: [`${q("cs")} = 0,55 × 380 + 0,45 × 460 = 209 + 207 = 416&nbsp;J/(kg·K)`], r: `${q("cs")} = 416&nbsp;J/(kg·K)` } },
    { id: "p5", nivel: 2, text: "Un corp de cupru cu masa de 0,5&nbsp;kg (c = 380&nbsp;J/(kg·K)) cedează la răcire 7,6&nbsp;kJ. Determină capacitatea calorică a corpului și cu cât a scăzut temperatura lui.",
      cer: [{ l: q("Cc"), u: "J/K", v: 190 }, { l: `Δ${q("tg")}`, u: "°C", v: 40 }], indiciu: "C = mc; Δt = |Q|/C.",
      rez: { seDa: [`${q("m")} = 0,5&nbsp;kg`, `${q("cs")} = 380&nbsp;J/(kg·K)`, `${q("Qc")} = −7,6&nbsp;kJ`], si: [`|${q("Qc")}| = 7600&nbsp;J`], pasi: [`${q("Cc")} = ${q("m")}${q("cs")} = 0,5 × 380&nbsp;J/K = 190&nbsp;J/K`, `Δ${q("tg")} = ${fr(`|${q("Qc")}|`, q("Cc"))} = ${fr("7600", "190")}&nbsp;°C = 40&nbsp;°C`], r: `${q("Cc")} = 190&nbsp;J/K; temperatura a scăzut cu 40&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "Un vas de aluminiu cu masa de 0,3&nbsp;kg (c = 900&nbsp;J/(kg·K)) conține 1&nbsp;kg de apă (c = 4200&nbsp;J/(kg·K)). Determină capacitatea calorică a sistemului și căldura necesară pentru a-l încălzi de la 20&nbsp;°C la 70&nbsp;°C.",
      cer: [{ l: q("Cc"), u: "J/K", v: 4470 }, { l: q("Qc"), u: "kJ", v: 223.5 }], indiciu: "Capacitatea calorică a sistemului este suma capacităților calorice ale corpurilor.",
      rez: { seDa: [`${sb("m", "1")} = 0,3&nbsp;kg; ${sb("c", "1")} = 900&nbsp;J/(kg·K)`, `${sb("m", "2")} = 1&nbsp;kg; ${sb("c", "2")} = 4200&nbsp;J/(kg·K)`, `Δ${q("tg")} = 50&nbsp;°C`], si: ["Δt = ΔT = 50 K"], pasi: [`${q("Cc")} = ${sb("m", "1")}${sb("c", "1")} + ${sb("m", "2")}${sb("c", "2")} = 270 + 4200 = 4470&nbsp;J/K`, `${q("Qc")} = ${q("Cc")}Δ${q("Tk")} = 4470 × 50&nbsp;J = 223&nbsp;500&nbsp;J`], r: `${q("Cc")} = 4470&nbsp;J/K; ${q("Qc")} = 223,5&nbsp;kJ` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "Iarna îți freci palmele ca să te încălzești, iar pompa de bicicletă se încinge când umfli roata. Afli legea care leagă căldura, lucrul și energia internă și ce se întâmplă cu energia în fiecare transformare simplă a gazului ideal.",
  invata: [
    { t: "p", h: `Când asupra corpurilor acționează forțe de frecare, energia lor mecanică scade, dar corpurile se încălzesc: crește energia lor internă. Așa obțineau oamenii focul încă din Antichitate. Legile acestor transformări au fost stabilite în anii ’40 ai secolului al XIX-lea de Julius Robert Mayer, James Joule și Hermann Helmholtz. Ele formează legea conservării și transformării energiei pentru fenomenele termice.` },
    { t: "def", titlu: "Principiul întâi al termodinamicii", h: `<p>Energia internă a unui sistem se schimbă numai prin schimb de energie cu corpurile din jur: prin schimb de căldură și prin efectuarea unui lucru. Variația energiei interne este egală cu căldura primită plus lucrul efectuat asupra sistemului de corpurile exterioare: Δ${q("Ui")} = ${q("Qc")} + ${q("Lpr")}.</p><p>Cum ${q("Lpr")} = −${q("Lgz")}, principiul se scrie și astfel: <b>cantitatea de căldură primită de sistem este egală cu suma dintre variația energiei lui interne și lucrul efectuat de sistem</b> asupra corpurilor exterioare.</p>` },
    { t: "fbox", titlu: "principiului întâi al termodinamicii", f: `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}`, q: ["Qc", "Ui", "Lgz"], forme: { Ui: `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")}`, Lgz: `${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")}` }, nota: "ΔU nu depinde de drum, dar L depinde; deci și Q este o mărime de proces." },
    { t: "p", h: `Într-un <b>proces ciclic</b> Δ${q("Ui")} = 0, iar căldura schimbată este ${sb("Q", "1")} − ${sb("Q", "2")}. Rezultă că lucrul sistemului pe ciclu este egal cu diferența dintre căldura primită și valoarea absolută a căldurii cedate: ${sb("L", "cicl")} = ${sb("Q", "1")} − ${sb("Q", "2")}.` },
    { t: "ist", img: "img/savant-mayer.webp", sursa: "Fotografie din secolul al XIX-lea", titlu: "Julius Robert Mayer (1814–1878)", h: "Medic și fizician german. Ca medic de navă a observat că sângele marinarilor are altă culoare la tropice decât în nord și a bănuit o legătură între căldură și lucrul mecanic. A determinat echivalentul mecanic al căldurii, a stabilit relația dintre căldurile molare ale gazelor la presiune și la volum constant și a formulat legea conservării și transformării energiei." },
    { t: "fig", id: "t2bilant", cap: "Cum se împarte căldura primită în transformările simple ale gazului ideal.",
      pts: [
        { x: 16.0, y: 48.0, t: "Izocoră", d: "L = 0: toată căldura primită mărește energia internă, Q = ΔU.", k: ["v"] },
        { x: 39.0, y: 48.0, t: "Izotermă", d: "ΔU = 0: toată căldura primită se transformă în lucru, Q = L.", k: ["t"] },
        { x: 62.0, y: 48.0, t: "Izobară", d: "O parte din căldură mărește energia internă, restul se transformă în lucru: Q = ΔU + L.", k: ["p"] },
        { x: 85.0, y: 48.0, t: "Adiabatică (profil real)", d: "Q = 0: gazul efectuează lucru pe seama energiei interne, L = −ΔU.", k: ["a"] }
      ] },
    { t: "def", titlu: "Transformarea izocoră", h: `<p>La volum constant Δ${q("Vg")} = 0, deci ${q("Lgz")} = 0 și ${sb("Q", "V")} = Δ${q("Ui")}: <b>căldura primită este egală cu variația energiei interne</b>. Cu ${sb("Q", "V")} = ${q("niu")}${q("CMV")}Δ${q("Tk")} și Δ${q("Ui")} = (3/2)${q("niu")}${q("Rg")}Δ${q("Tk")} obținem căldura molară la volum constant a gazului ideal monoatomic.</p>` },
    { t: "fbox", titlu: "căldurii molare la volum constant a gazului ideal monoatomic", f: `${q("CMV")} = ${fr("3", "2")}${q("Rg")}, &nbsp; Δ${q("Ui")} = ${q("niu")}${q("CMV")}Δ${q("Tk")}`, q: ["CMV", "Rg", "Ui", "niu", "Tk"], forme: {}, nota: "CMV ≈ 12,5 J/(mol·K) pentru toate gazele monoatomice. Gazele biatomice au și ele o căldură molară comună, dar cu altă valoare." },
    { t: "def", titlu: "Transformarea izotermă", h: `<p>La temperatură constantă energia internă a gazului ideal nu se schimbă, Δ${q("Ui")} = 0, deci ${sb("Q", "T")} = ${q("Lgz")}: <b>toată căldura primită se transformă în lucru</b>. La comprimarea izotermă lucrul forțelor exterioare este egal cu valoarea absolută a căldurii cedate. Lucrul este aria de sub hiperbola izotermei.</p>` },
    { t: "def", titlu: "Transformarea izobară", h: `<p>La presiune constantă toți termenii sunt diferiți de zero: ${sb("Q", "p")} = Δ${q("Ui")} + ${q("Lgz")}, unde ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}. Pentru ${q("niu")} = 1&nbsp;mol și Δ${q("Tk")} = 1&nbsp;K rezultă că <b>constanta universală a gazelor este numeric egală cu lucrul efectuat de un mol de gaz ideal la încălzirea izobară cu 1&nbsp;K</b>.</p>` },
    { t: "fbox", titlu: "relației lui Mayer", f: `${q("CMp")} = ${q("CMV")} + ${q("Rg")}`, q: ["CMp", "CMV", "Rg"], forme: { CMV: `${q("CMV")} = ${q("CMp")} − ${q("Rg")}` }, nota: "Valabilă pentru orice gaz ideal. Pentru gazul monoatomic CMp = (5/2)R ≈ 20,8 J/(mol·K). Pentru căldurile specifice: cp − cV = R/M." },
    { t: "p", h: `${q("CMp")} > ${q("CMV")}: la încălzirea izocoră toată căldura mărește energia internă, iar la încălzirea izobară o parte din căldură se consumă pentru lucru, deci pentru aceeași creștere a temperaturii trebuie mai multă căldură.` },
    { t: "def", real: true, titlu: "Transformarea adiabatică", h: `<p>Transformarea în care sistemul nu face schimb de căldură cu mediul (${q("Qc")} = 0) se numește <b>transformare adiabatică</b>. Ea are loc în vase cu înveliș termoizolant sau atât de repede, încât căldura nu are timp să treacă. Din principiul întâi: ${q("Lgz")} = −Δ${q("Ui")}, adică <b>gazul efectuează lucru pe seama energiei sale interne</b>.</p><p>Din ${q("pg")}Δ${q("Vg")} = −${q("niu")}${q("CMV")}Δ${q("Tk")} rezultă că la destinderea adiabatică gazul se răcește, iar la comprimarea adiabatică se încălzește. Într-un cilindru de sticlă cu piston, o lovitură bruscă pe piston aprinde vata cu sulf de pe fund.</p>` },
    { t: "fig", real: true, id: "t2adiabata", cap: "Adiabata (roșu) este mai înclinată decât izoterma (albastru) care trece prin aceeași stare.",
      pts: [
        { x: 30.6, y: 21.4, t: "Starea inițială", d: "Din aceeași stare pornesc o izotermă și o adiabată.", k: ["s"] },
        { x: 61.9, y: 59.3, t: "Izoterma", d: "La destinderea izotermă presiunea scade numai din cauza creșterii volumului.", k: ["t"] },
        { x: 61.9, y: 78.6, t: "Adiabata", d: "La destinderea adiabatică presiunea scade și din cauza răcirii, deci mai repede: adiabata este sub izotermă.", k: ["a"] }
      ] },
    { t: "sim", nume: "principiu1" },
    { t: "exemplu", enunt: "Un gaz ideal monoatomic are inițial 4·10⁵&nbsp;Pa și 10&nbsp;L. Gazul își dublează presiunea la volum constant, apoi se destinde la presiune constantă până la un volum de 4 ori mai mare decât cel inițial. Calculează căldura primită de gaz.",
      seDa: [`${sb("p", "1")} = ${s("4", 5, "Pa")}; ${sb("V", "1")} = 10&nbsp;L`, `${sb("p", "2")} = 2${sb("p", "1")}; ${sb("V", "3")} = 4${sb("V", "1")}`], si: [`${sb("V", "1")} = 0,01&nbsp;m³; ${sb("p", "1")}${sb("V", "1")} = 4000&nbsp;J`],
      pasi: [`1→2 (izocoră): ${sb("Q", "12")} = Δ${sb("U", "12")} = ${fr("3", "2")}(${sb("p", "2")}${sb("V", "1")} − ${sb("p", "1")}${sb("V", "1")}) = ${fr("3", "2")}${sb("p", "1")}${sb("V", "1")} = 6000&nbsp;J`, `2→3 (izobară): ${sb("L", "23")} = 2${sb("p", "1")}(4${sb("V", "1")} − ${sb("V", "1")}) = 6${sb("p", "1")}${sb("V", "1")} = 24&nbsp;000&nbsp;J`, `Δ${sb("U", "23")} = ${fr("3", "2")}(2${sb("p", "1")} · 4${sb("V", "1")} − 2${sb("p", "1")}${sb("V", "1")}) = 9${sb("p", "1")}${sb("V", "1")} = 36&nbsp;000&nbsp;J`, `${q("Qc")} = ${sb("Q", "12")} + Δ${sb("U", "23")} + ${sb("L", "23")} = 16,5${sb("p", "1")}${sb("V", "1")} = 66&nbsp;000&nbsp;J`], r: `${q("Qc")} = 66&nbsp;kJ` },
    { t: "exemplu", enunt: "Într-un cilindru vertical cu piston se află un gaz ideal cu volumul de 1&nbsp;L la 300&nbsp;K. Pistonul are masa de 20&nbsp;kg și aria de 100&nbsp;cm²; frecarea se neglijează. Gazul primește 90&nbsp;J, iar temperatura lui crește cu 100&nbsp;K. Cu cât variază energia lui internă? (p₀ = 10⁵&nbsp;Pa, g = 10&nbsp;m/s².)",
      seDa: [`${sb("V", "1")} = 1&nbsp;L; ${sb("T", "1")} = 300&nbsp;K`, `${q("m")} = 20&nbsp;kg; <i>S</i> = 100&nbsp;cm²`, `${q("Qc")} = 90&nbsp;J; Δ${q("Tk")} = 100&nbsp;K`], si: [`${sb("V", "1")} = ${s("1", -3, "m³")}; <i>S</i> = 0,01&nbsp;m²`],
      pasi: [`Presiunea gazului este constantă: ${q("pg")} = ${sb("p", "0")} + ${fr("<i>mg</i>", "<i>S</i>")} = 10<sup>5</sup> + ${fr("200", "0,01")} = ${s("1,2", 5, "Pa")}`, `Izobara: ${sb("V", "2")} = ${sb("V", "1")}${fr(`${sb("T", "1")} + Δ${q("Tk")}`, sb("T", "1"))} = ${fr("4", "3")}&nbsp;L ⇒ Δ${q("Vg")} = ${s("3,33", -4, "m³")}`, `${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 1,2${p10(5)} × 3,33${p10(-4)}&nbsp;J = 40&nbsp;J`, `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")} = 90 − 40 = 50&nbsp;J`], r: `Δ${q("Ui")} = 50&nbsp;J` },
    { t: "stop", q: "Un gaz primește 500&nbsp;J de căldură și efectuează un lucru de 200&nbsp;J. Cum variază energia lui internă?",
      opt: ["Crește cu 700 J", "Crește cu 300 J", "Scade cu 300 J", "Nu se schimbă"], c: 1,
      ex: "ΔU = Q − L = 500 − 200 = 300 J.",
      indiciu: "Scrie principiul întâi ca ΔU = Q − L." },
    { t: "ret", titlu: "Reține", h: `<p>${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}. Izocoră: ${q("Qc")} = Δ${q("Ui")}. Izotermă: ${q("Qc")} = ${q("Lgz")}. Izobară: ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}, ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}. Ciclu: ${q("Lgz")} = ${sb("Q", "1")} − ${sb("Q", "2")}.</p><p>Gazul monoatomic: ${q("CMV")} = (3/2)${q("Rg")}, ${q("CMp")} = ${q("CMV")} + ${q("Rg")} = (5/2)${q("Rg")}.</p>` },
    { t: "marimi", lista: ["Qc", "Ui", "Lgz", "CMV", "CMp"] },
    { t: "concepte", lista: ["Principiul întâi al termodinamicii", "Transformarea izocoră", "Transformarea izotermă", "Transformarea izobară", "proces ciclic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum se scrie principiul întâi al termodinamicii?", opt: ["Q = ΔU + L", "Q = ΔU − L", "ΔU = Q + L", "L = Q + ΔU"], c: 0, ex: "Căldura primită se consumă pentru creșterea energiei interne și pentru lucrul efectuat de sistem." },
    { id: "q2", tip: "unic", text: "În care transformare a gazului ideal toată căldura primită se transformă în lucru mecanic?", opt: ["Izocoră", "Izotermă", "Izobară", "Adiabatică"], c: 1, ex: "La temperatură constantă ΔU = 0, deci Q = L." },
    { id: "q3", tip: "af", text: "În transformarea izocoră căldura primită de gaz este egală cu variația energiei lui interne.", c: true, ex: "Adevărat: L = 0, deci Q = ΔU." },
    { id: "q4", tip: "comp", text: "Un gaz primește 1,5&nbsp;kJ de căldură, iar energia lui internă crește cu 900&nbsp;J. Lucrul gazului este de ___ J.", num: true, c: [600], ex: "L = Q − ΔU = 1500 − 900 = 600 J." },
    { id: "q5", tip: "unic", text: "Ce exprimă relația lui Mayer?", opt: ["CMp = CMV + R", "CMp = CMV − R", "CMp = CMV", "CMp · CMV = R"], c: 0, ex: "La presiune constantă o parte din căldură se consumă pentru lucru: CMp este mai mare cu R." },
    { id: "q6", tip: "unic", real: true, text: "Ce se întâmplă cu temperatura unui gaz la comprimarea adiabatică?", opt: ["Crește", "Scade", "Rămâne constantă", "Devine zero"], c: 0, ex: "Q = 0 și lucrul forțelor exterioare este pozitiv, deci energia internă și temperatura cresc." },
    { id: "q7", tip: "af", text: "Căldura molară a unui gaz la presiune constantă este mai mică decât la volum constant.", c: false, ex: "Fals: CMp = CMV + R > CMV." },
    { id: "q8", tip: "comp", text: "Pentru orice gaz ideal diferența CMp − CMV este de ___ J/(mol·K).", num: true, c: [8.31], ex: "CMp − CMV = R = 8,31 J/(mol·K)." },
    { id: "q9", tip: "pot", text: "Potrivește transformarea cu forma principiului întâi.", st: ["Izocoră", "Izotermă", "Izobară", "Ciclu"], dr: ["Q = ΔU + L", "Q = L", "L = Q₁ − Q₂", "Q = ΔU"], c: [3, 1, 0, 2], ex: "Izocoră: L = 0; izotermă: ΔU = 0; ciclu: ΔU = 0, deci L = Q₁ − Q₂." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Gazul ideal dintr-un vas primește 490&nbsp;J de căldură, iar energia lui internă crește cu 350&nbsp;J. Ce lucru efectuează gazul?",
      cer: [{ l: q("Lgz"), u: "J", v: 140 }], indiciu: "L = Q − ΔU.",
      rez: { seDa: [`${q("Qc")} = 490&nbsp;J`, `Δ${q("Ui")} = 350&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")} = 490 − 350 = 140&nbsp;J`], r: `${q("Lgz")} = 140&nbsp;J` } },
    { id: "p2", nivel: 1, text: "La încălzirea izobară a unui gaz la 10⁵&nbsp;Pa energia lui internă a crescut cu 9&nbsp;kJ, iar volumul cu 0,06&nbsp;m³. Determină lucrul efectuat de gaz și căldura primită.",
      cer: [{ l: q("Lgz"), u: "kJ", v: 6 }, { l: q("Qc"), u: "kJ", v: 15 }], indiciu: "L = pΔV; Q = ΔU + L.",
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `Δ${q("Ui")} = 9&nbsp;kJ`, `Δ${q("Vg")} = 0,06&nbsp;m³`], si: [`Δ${q("Ui")} = 9000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 10<sup>5</sup> × 0,06&nbsp;J = 6000&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 9000 + 6000 = 15&nbsp;000&nbsp;J`], r: `${q("Lgz")} = 6&nbsp;kJ; ${q("Qc")} = 15&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "Argonul cu masa de 400&nbsp;g (M = 0,04&nbsp;kg/mol), aflat la 300&nbsp;K, se destinde izoterm și efectuează un lucru de 30&nbsp;kJ. Determină energia internă inițială a argonului, variația ei și căldura primită.",
      cer: [{ l: sb("U", "1"), u: "kJ", v: 37.395, p: 1 }, { l: `Δ${q("Ui")}`, u: "J", v: 0, p: 1 }, { l: q("Qc"), u: "kJ", v: 30, p: 1 }], indiciu: "Argonul este monoatomic; la temperatură constantă ΔU = 0, deci Q = L.",
      rez: { seDa: [`${q("m")} = 400&nbsp;g; ${q("Mm")} = 0,04&nbsp;kg/mol`, `${q("Tk")} = 300&nbsp;K`, `${q("Lgz")} = 30&nbsp;kJ`], si: [`${q("m")} = 0,4&nbsp;kg; ${q("niu")} = 10&nbsp;mol`], pasi: [`${sb("U", "1")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1,5 × 10 × 8,31 × 300&nbsp;J ≈ 37&nbsp;400&nbsp;J`, `Izotermă: Δ${q("Ui")} = 0; ${q("Qc")} = ${q("Lgz")} = 30&nbsp;kJ`], r: `${sb("U", "1")} ≈ 37,4&nbsp;kJ; Δ${q("Ui")} = 0; ${q("Qc")} = 30&nbsp;kJ` } },
    { id: "p4", nivel: 2, text: "O masă de gaz ideal trece din starea 1 în starea 2 o dată pe drumul 1a2, a doua oară pe drumul 1b2. Pe primul drum gazul primește 1800&nbsp;J și efectuează un lucru de 1050&nbsp;J. Ce lucru efectuează gazul pe al doilea drum, dacă primește 2250&nbsp;J?",
      cer: [{ l: sb("L", "b"), u: "J", v: 1500 }], indiciu: "Variația energiei interne nu depinde de drum.",
      rez: { seDa: [`${sb("Q", "a")} = 1800&nbsp;J; ${sb("L", "a")} = 1050&nbsp;J`, `${sb("Q", "b")} = 2250&nbsp;J`], si: ["datele sunt în SI"], pasi: [`Δ${q("Ui")} = ${sb("Q", "a")} − ${sb("L", "a")} = 750&nbsp;J (aceeași pe ambele drumuri)`, `${sb("L", "b")} = ${sb("Q", "b")} − Δ${q("Ui")} = 2250 − 750 = 1500&nbsp;J`], r: `${sb("L", "b")} = 1500&nbsp;J` } },
    { id: "p5", nivel: 3, text: "Un vas de 10&nbsp;dm³ conține un gaz ideal monoatomic la 27&nbsp;°C și 10&nbsp;MPa. Încălzit de razele Soarelui, gazul primește 4&nbsp;kJ de căldură. Care vor fi temperatura și presiunea gazului?",
      cer: [{ l: sb("t", "2"), u: "°C", v: 35, p: 2 }, { l: sb("p", "2"), u: "MPa", v: 10.27, p: 2 }], indiciu: "Volumul este constant: Q = ΔU = (3/2)νRΔT, iar νR = p₁V/T₁.",
      rez: { seDa: [`${q("Vg")} = 10&nbsp;dm³`, `${sb("t", "1")} = 27&nbsp;°C; ${sb("p", "1")} = 10&nbsp;MPa`, `${q("Qc")} = 4&nbsp;kJ`], si: [`${q("Vg")} = 0,01&nbsp;m³; ${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = ${s("1", 7, "Pa")}`], pasi: [`${q("niu")}${q("Rg")} = ${fr(`${sb("p", "1")}${q("Vg")}`, sb("T", "1"))} = ${fr(`10<sup>7</sup> × 0,01`, "300")}&nbsp;J/K ≈ 333,3&nbsp;J/K`, `Δ${q("Tk")} = ${fr(`2${q("Qc")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("8000", "1000")}&nbsp;K = 8&nbsp;K ⇒ ${sb("t", "2")} = 35&nbsp;°C`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 10 × ${fr("308", "300")}&nbsp;MPa ≈ 10,27&nbsp;MPa`], r: `${sb("t", "2")} = 35&nbsp;°C; ${sb("p", "2")} ≈ 10,3&nbsp;MPa` } },
    { id: "p6", nivel: 3, text: "Unui mol de gaz ideal aflat la 310&nbsp;K i s-au transmis izobar 1452,5&nbsp;J, iar energia lui internă a crescut cu 1037,5&nbsp;J. Determină lucrul gazului și temperatura lui finală.",
      cer: [{ l: q("Lgz"), u: "J", v: 415 }, { l: sb("T", "2"), u: "K", v: 360 }], indiciu: "L = Q − ΔU, iar la presiune constantă L = νRΔT.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol; ${sb("T", "1")} = 310&nbsp;K`, `${q("Qc")} = 1452,5&nbsp;J`, `Δ${q("Ui")} = 1037,5&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${q("Lgz")} = ${q("Qc")} − Δ${q("Ui")} = 415&nbsp;J`, `Δ${q("Tk")} = ${fr(q("Lgz"), `${q("niu")}${q("Rg")}`)} = ${fr("415", "8,31")}&nbsp;K ≈ 50&nbsp;K ⇒ ${sb("T", "2")} ≈ 360&nbsp;K`], r: `${q("Lgz")} = 415&nbsp;J; ${sb("T", "2")} ≈ 360&nbsp;K` } },
    { id: "p7", nivel: 3, real: true, text: "O cantitate de 8&nbsp;mol de gaz ideal monoatomic, aflată la 600&nbsp;K, se destinde adiabatic și efectuează un lucru de 30&nbsp;kJ. Determină variația energiei interne și temperatura finală a gazului.",
      cer: [{ l: `Δ${q("Ui")}`, u: "kJ", v: -30 }, { l: sb("T", "2"), u: "K", v: 299.2 }], indiciu: "În transformarea adiabatică Q = 0, deci ΔU = −L.",
      rez: { seDa: [`${q("niu")} = 8&nbsp;mol; ${sb("T", "1")} = 600&nbsp;K`, `${q("Lgz")} = 30&nbsp;kJ; ${q("Qc")} = 0`], si: [`${q("Lgz")} = 30&nbsp;000&nbsp;J`], pasi: [`Δ${q("Ui")} = −${q("Lgz")} = −30&nbsp;kJ`, `Δ${q("Tk")} = ${fr(`2Δ${q("Ui")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("−60 000", "3 × 8 × 8,31")}&nbsp;K ≈ −300,8&nbsp;K ⇒ ${sb("T", "2")} ≈ 299&nbsp;K`], r: `Δ${q("Ui")} = −30&nbsp;kJ; ${sb("T", "2")} ≈ 299&nbsp;K` } }
  ]
};

/* ===================== 2.5* ===================== */
T["2-5"] = {
  intro: "Termosul păstrează ceaiul cald ore întregi. Pe același principiu se bazează calorimetrul, aparatul cu care se măsoară căldurile specifice și căldurile latente. Afli ecuația pe care se sprijină toate aceste măsurări.",
  invata: [
    { t: "p", h: `<b>Calorimetria</b> este ramura fizicii experimentale în care se măsoară cantitățile de căldură care însoțesc diferite procese: căldurile specifice, căldurile latente de topire și de vaporizare, puterea calorică a combustibililor. Pentru măsurări corecte trebuie evitat schimbul de căldură necontrolat cu mediul, adică sistemul trebuie izolat termic.` },
    { t: "def", titlu: "Calorimetrul", h: `<p>Cel mai simplu <b>calorimetru</b> are un vas interior (1) așezat pe suporturi termoizolante (3) într-un vas exterior (2). Capacul termoizolant (4) are orificii pentru termometru (5) și pentru tija agitatorului (6). Vasul interior conține un lichid (7), de obicei apă. Agitatorul uniformizează repede temperatura, iar aerul dintre vase conduce slab căldura.</p>` },
    { t: "fig", id: "t2calorimetru", cap: "Calorimetrul: vasul interior, vasul exterior, suporturile, capacul, termometrul și agitatorul.",
      pts: [
        { x: 33.3, y: 64.3, t: "Vasul interior și lichidul", d: "În vasul interior se află apa și corpurile care fac schimb de căldură.", k: ["v1"] },
        { x: 15.3, y: 75.0, t: "Vasul exterior", d: "Între cele două vase este aer, care conduce slab căldura.", k: ["v2"] },
        { x: 40.3, y: 14.3, t: "Termometrul", d: "Arată temperatura amestecului după stabilirea echilibrului termic.", k: ["t"] },
        { x: 24.0, y: 14.3, t: "Agitatorul", d: "Amestecă lichidul, astfel încât echilibrul termic se stabilește mai repede.", k: ["a"] },
        { x: 77.8, y: 50.0, t: "Vasul Dewar", d: "Pereți dubli argintați cu vid între ei: căldura aproape că nu trece. Este partea principală a termosului.", k: ["d"] }
      ] },
    { t: "p", h: `Schimbul de căldură ar fi și mai mic dacă între vase ar fi vid. Așa a construit James Dewar un recipient cu pereți dubli de sticlă, argintați pe interior, cu vid între ei: <b>vasul Dewar</b>. El este partea principală a termosului. Calorimetrele cu vas Dewar sunt mult mai precise.` },
    { t: "p", h: `După introducerea în calorimetru a unor corpuri cu temperaturi diferite, sistemul ajunge la echilibru termic, iar temperatura devine aceeași peste tot. Ea se numește <b>temperatura amestecului</b> ${q("th")}. Corpurile din calorimetru nu efectuează lucru și sistemul nu schimbă căldură cu mediul, deci energia lui internă nu se schimbă: Δ${sb("U", "1")} + Δ${sb("U", "2")} + … = 0. Pentru fiecare corp Δ<i>U</i> = <i>Q</i>.` },
    { t: "def", titlu: "Ecuația calorimetrică", h: `<p><b>Suma algebrică a cantităților de căldură schimbate de corpurile unui sistem izolat este egală cu zero:</b> ${sb("Q", "1")} + ${sb("Q", "2")} + … + ${sb("Q", "n")} = 0.</p><p>Altfel spus, suma căldurilor primite de unele corpuri este egală cu valoarea absolută a sumei căldurilor cedate de celelalte: ${sb("Q", "prim")} = |${sb("Q", "ced")}|.</p>` },
    { t: "fbox", titlu: "ecuației calorimetrice", f: `${sb("Q", "prim")} = |${sb("Q", "ced")}|`, q: ["Qc"], forme: {}, nota: "La încălzire sau răcire Q = mc(θ − t); la topire Q = mλt (primită), la solidificare −mλt (cedată); la vaporizare mλv, la condensare −mλv." },
    { t: "p", h: `Determinăm căldura specifică ${sb("c", "x")} a unui corp de masă ${sb("m", "2")} încălzit la ${sb("t", "2")}. Calorimetrul conține apa de masă ${sb("m", "1")} (căldura specifică ${sb("c", "1")}) la temperatura ${sb("t", "1")}. Vasul interior, agitatorul și termometrul au împreună capacitatea calorică <i>C</i> = ${sb("m", "c")}${sb("c", "c")} + ${sb("m", "a")}${sb("c", "a")} + ${sb("m", "t")}${sb("c", "t")}, care nu depinde de experiment. Căldura primită este (${sb("m", "1")}${sb("c", "1")} + <i>C</i>)(${q("th")} − ${sb("t", "1")}), iar cea cedată de corp ${sb("m", "2")}${sb("c", "x")}(${sb("t", "2")} − ${q("th")}).` },
    { t: "fbox", titlu: "căldurii specifice măsurate cu calorimetrul", f: `${sb("c", "x")} = ${fr(`(${sb("m", "1")}${sb("c", "1")} + <i>C</i>)(${q("th")} − ${sb("t", "1")})`, `${sb("m", "2")}(${sb("t", "2")} − ${q("th")})`)}`, q: ["cs", "th"], forme: {}, nota: "Dacă capacitatea calorică a calorimetrului se neglijează, C = 0." },
    { t: "def", titlu: "Căldurile latente", h: `<p>La topire corpul primește căldura ${sb("Q", "t")} = ${q("m")}${q("lamT")}, unde ${q("lamT")} este <b>căldura latentă specifică de topire</b>; la solidificare aceeași căldură este cedată. La vaporizare lichidul primește ${sb("Q", "v")} = ${q("m")}${q("lamV")}, unde ${q("lamV")} este <b>căldura latentă specifică de vaporizare</b>; la condensare ea este cedată.</p><p>Pentru gheață ${q("lamT")} = 334&nbsp;kJ/kg, pentru apă ${q("lamV")} = 2,26&nbsp;MJ/kg.</p>` },
    { t: "sim", nume: "calorimetru" },
    { t: "exemplu", enunt: "Într-un calorimetru de capacitate calorică neglijabilă se află 0,8&nbsp;kg de apă la 80&nbsp;°C. Se adaugă 0,6&nbsp;kg de apă la 10&nbsp;°C. Ce temperatură se stabilește?",
      seDa: [`${sb("m", "1")} = 0,8&nbsp;kg; ${sb("t", "1")} = 80&nbsp;°C`, `${sb("m", "2")} = 0,6&nbsp;kg; ${sb("t", "2")} = 10&nbsp;°C`], si: ["temperaturile pot rămâne în °C, contează diferențele"],
      pasi: [`${sb("m", "2")}<i>c</i>(${q("th")} − ${sb("t", "2")}) = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")})`, `${q("th")} = ${fr(`${sb("m", "1")}${sb("t", "1")} + ${sb("m", "2")}${sb("t", "2")}`, `${sb("m", "1")} + ${sb("m", "2")}`)} = ${fr("0,8 × 80 + 0,6 × 10", "1,4")}&nbsp;°C = 50&nbsp;°C`], r: `${q("th")} = 50&nbsp;°C` },
    { t: "exemplu", enunt: "Un calorimetru conține 0,9&nbsp;kg de gheață la 0&nbsp;°C. Ce masă minimă de vapori de apă la 100&nbsp;°C trebuie introdusă ca să se topească toată gheața? Ce masă de apă va fi atunci în calorimetru? (λt = 334&nbsp;kJ/kg, λv = 2260&nbsp;kJ/kg, c = 4190&nbsp;J/(kg·K); capacitatea calorică a calorimetrului se neglijează.)",
      seDa: [`${sb("m", "1")} = 0,9&nbsp;kg`, `${q("lamT")} = 334&nbsp;kJ/kg; ${q("lamV")} = 2260&nbsp;kJ/kg`, `<i>c</i> = 4190&nbsp;J/(kg·K)`], si: [`${q("lamT")} = ${s("3,34", 5, "J/kg")}; ${q("lamV")} = ${s("2,26", 6, "J/kg")}`],
      pasi: [`Masa minimă: la final totul este apă la 0&nbsp;°C. Vaporii se condensează și apa rezultată se răcește de la 100&nbsp;°C la 0&nbsp;°C`, `${sb("m", "2")}(${q("lamV")} + <i>c</i> · 100) = ${sb("m", "1")}${q("lamT")} ⇒ ${sb("m", "2")} = ${fr(`0,9 × 3,34${p10(5)}`, `2,26${p10(6)} + 4,19${p10(5)}`)}&nbsp;kg ≈ 0,112&nbsp;kg`, `Masa apei: ${sb("m", "1")} + ${sb("m", "2")} ≈ 1,01&nbsp;kg`], r: `${sb("m", "2")} ≈ 0,112&nbsp;kg; apa ≈ 1,01&nbsp;kg` },
    { t: "stop", q: "De ce un calorimetru cu agitator dă rezultate mai precise decât unul fără agitator?",
      opt: ["Agitatorul încălzește apa", "Echilibrul termic se stabilește mai repede, deci pierderile de căldură spre mediu sunt mai mici", "Agitatorul mărește masa apei", "Agitatorul răcește corpurile"], c: 1,
      ex: "Cu cât echilibrul se stabilește mai repede, cu atât sistemul are mai puțin timp să schimbe căldură cu mediul.",
      indiciu: "Gândește-te cât timp durează schimbul de căldură necontrolat cu mediul." },
    { t: "ret", titlu: "Reține", h: `<p>Ecuația calorimetrică: ${sb("Q", "1")} + ${sb("Q", "2")} + … = 0, sau ${sb("Q", "prim")} = |${sb("Q", "ced")}|.</p><p>Încălzire: <i>mc</i>Δ<i>t</i>; topire: <i>m</i>${q("lamT")}; vaporizare: <i>m</i>${q("lamV")}. La procesele inverse căldura este cedată.</p>` },
    { t: "marimi", lista: ["Qc", "cs", "th", "lamT", "lamV", "Cc"] },
    { t: "concepte", lista: ["Calorimetria", "calorimetru", "vasul Dewar", "temperatura amestecului", "Ecuația calorimetrică", "căldura latentă specifică de topire", "căldura latentă specifică de vaporizare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce condiție trebuie să asigure calorimetrul pentru corpurile din el?", opt: ["Izolarea termică față de mediu", "Încălzirea rapidă", "Presiune constantă", "Un volum foarte mare"], c: 0, ex: "Calorimetrul trebuie să împiedice schimbul de căldură necontrolat cu mediul." },
    { id: "q2", tip: "af", text: "Într-un calorimetru cu agitator echilibrul termic se stabilește mai repede.", c: true, ex: "Adevărat: agitatorul uniformizează temperatura." },
    { id: "q3", tip: "unic", text: "Ce afirmă ecuația calorimetrică?", opt: ["Suma algebrică a cantităților de căldură schimbate în sistemul izolat este zero", "Toate corpurile primesc căldură", "Căldura cedată este mai mare decât cea primită", "Temperatura amestecului este media aritmetică a temperaturilor"], c: 0, ex: "Energia internă a sistemului izolat nu se schimbă, deci Q₁ + Q₂ + … = 0." },
    { id: "q4", tip: "comp", text: "Se amestecă 1&nbsp;kg de apă la 20&nbsp;°C cu 1&nbsp;kg de apă la 60&nbsp;°C. Temperatura amestecului este de ___ °C.", num: true, c: [40], ex: "La mase egale ale aceleiași substanțe θ este media temperaturilor: 40 °C." },
    { id: "q5", tip: "unic", text: "Ce este vasul Dewar?", opt: ["Un vas cu pereți dubli între care este vid", "Un vas din cupru", "Un termometru", "Un agitator"], c: 0, ex: "Vidul dintre pereți aproape că nu lasă căldura să treacă." },
    { id: "q6", tip: "af", text: "La solidificare corpul primește căldură.", c: false, ex: "Fals. La solidificare corpul cedează căldura latentă mλt." },
    { id: "q7", tip: "comp", text: "Pentru a topi 2&nbsp;kg de gheață aflată la 0&nbsp;°C (λ = 334&nbsp;kJ/kg) sunt necesari ___ kJ.", num: true, c: [668], ex: "Q = mλ = 2 × 334 kJ = 668 kJ." },
    { id: "q8", tip: "mult", text: "Un corp fierbinte este introdus în apa din calorimetru. Ce corpuri primesc căldură?", opt: ["Apa", "Vasul interior", "Agitatorul", "Termometrul"], c: [0, 1, 2, 3], ex: "Toate se încălzesc de la t₁ la θ; de aceea în calcule apare capacitatea calorică C a calorimetrului." },
    { id: "q9", tip: "pot", text: "Potrivește procesul cu căldura schimbată de corpul de masă m.", st: ["Topire", "Vaporizare", "Solidificare", "Condensare"], dr: ["Q = −mλv", "Q = mλt", "Q = −mλt", "Q = mλv"], c: [1, 3, 2, 0], ex: "La topire și vaporizare căldura este primită, la solidificare și condensare este cedată." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Se amestecă 3&nbsp;L de apă la 80&nbsp;°C cu 2&nbsp;L de apă la 20&nbsp;°C. Ce temperatură are amestecul? Pierderile de căldură se neglijează.",
      cer: [{ l: q("th"), u: "°C", v: 56 }], indiciu: "Masele sunt proporționale cu volumele: 3 kg și 2 kg.",
      rez: { seDa: [`${sb("V", "1")} = 3&nbsp;L; ${sb("t", "1")} = 80&nbsp;°C`, `${sb("V", "2")} = 2&nbsp;L; ${sb("t", "2")} = 20&nbsp;°C`], si: [`${sb("m", "1")} = 3&nbsp;kg; ${sb("m", "2")} = 2&nbsp;kg`], pasi: [`${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")}) = ${sb("m", "2")}<i>c</i>(${q("th")} − ${sb("t", "2")})`, `${q("th")} = ${fr("3 × 80 + 2 × 20", "5")}&nbsp;°C = 56&nbsp;°C`], r: `${q("th")} = 56&nbsp;°C` } },
    { id: "p2", nivel: 2, text: "Un calorimetru de aluminiu cu masa de 0,2&nbsp;kg (c = 900&nbsp;J/(kg·K)) conține 0,3&nbsp;kg de apă la 20&nbsp;°C. Se toarnă 0,2&nbsp;kg de apă la 80&nbsp;°C. Ce temperatură se stabilește? (c<sub>apă</sub> = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("th"), u: "°C", v: 42.11 }], indiciu: "Primesc căldură apa rece și vasul; cedează apa caldă.",
      rez: { seDa: [`${sb("m", "c")} = 0,2&nbsp;kg; ${sb("c", "c")} = 900&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0,3&nbsp;kg; ${sb("t", "1")} = 20&nbsp;°C`, `${sb("m", "2")} = 0,2&nbsp;kg; ${sb("t", "2")} = 80&nbsp;°C`], si: ["contează diferențele de temperatură"], pasi: [`(${sb("m", "1")}<i>c</i> + ${sb("m", "c")}${sb("c", "c")})(${q("th")} − 20) = ${sb("m", "2")}<i>c</i>(80 − ${q("th")})`, `(1260 + 180)(${q("th")} − 20) = 840(80 − ${q("th")}) ⇒ 2280${q("th")} = 28&nbsp;800 + 67&nbsp;200`, `${q("th")} = ${fr("96 000", "2280")}&nbsp;°C ≈ 42,1&nbsp;°C`], r: `${q("th")} ≈ 42,1&nbsp;°C` } },
    { id: "p3", nivel: 2, text: "Vasul interior de alamă al unui calorimetru are masa de 0,15&nbsp;kg și conține 0,1&nbsp;kg dintr-un lichid la 18&nbsp;°C. Se introduce un corp de oțel de 0,3&nbsp;kg aflat la 70,6&nbsp;°C și se stabilește temperatura de 36&nbsp;°C. Căldurile specifice: alamă 380&nbsp;J/(kg·K), oțel 470&nbsp;J/(kg·K). Care este căldura specifică a lichidului?",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 2140 }], indiciu: "Căldura cedată de oțel este primită de lichid și de vas.",
      rez: { seDa: [`${sb("m", "c")} = 0,15&nbsp;kg; ${sb("c", "c")} = 380&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0,1&nbsp;kg; ${sb("t", "1")} = 18&nbsp;°C`, `${sb("m", "2")} = 0,3&nbsp;kg; ${sb("c", "2")} = 470&nbsp;J/(kg·K); ${sb("t", "2")} = 70,6&nbsp;°C`, `${q("th")} = 36&nbsp;°C`], si: ["contează diferențele de temperatură"], pasi: [`|${sb("Q", "ced")}| = ${sb("m", "2")}${sb("c", "2")}(${sb("t", "2")} − ${q("th")}) = 0,3 × 470 × 34,6&nbsp;J ≈ 4878,6&nbsp;J`, `(${sb("m", "1")}<i>c</i> + ${sb("m", "c")}${sb("c", "c")})(${q("th")} − ${sb("t", "1")}) = 4878,6 ⇒ 0,1<i>c</i> + 57 = ${fr("4878,6", "18")} ≈ 271,0`, `<i>c</i> ≈ 2140&nbsp;J/(kg·K)`], r: `<i>c</i> ≈ 2140&nbsp;J/(kg·K)` } },
    { id: "p4", nivel: 2, text: "Un calorimetru de zinc cu masa de 0,2&nbsp;kg (c = 400&nbsp;J/(kg·K)) conține 0,4&nbsp;kg de apă la 17&nbsp;°C. După introducerea unui corp de argint de 0,5&nbsp;kg aflat la 92,4&nbsp;°C, temperatura a devenit 22&nbsp;°C. Determină căldura specifică a argintului. (c<sub>apă</sub> = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("cs"), u: "J/(kg·K)", v: 250 }], indiciu: "Apa și zincul primesc căldură, argintul cedează.",
      rez: { seDa: [`${sb("m", "c")} = 0,2&nbsp;kg; ${sb("c", "c")} = 400&nbsp;J/(kg·K)`, `${sb("m", "1")} = 0,4&nbsp;kg; ${sb("t", "1")} = 17&nbsp;°C`, `${sb("m", "2")} = 0,5&nbsp;kg; ${sb("t", "2")} = 92,4&nbsp;°C; ${q("th")} = 22&nbsp;°C`], si: ["contează diferențele de temperatură"], pasi: [`${sb("Q", "prim")} = (0,4 × 4200 + 0,2 × 400) × 5&nbsp;J = 8800&nbsp;J`, `${sb("c", "Ag")} = ${fr("8800", "0,5 × 70,4")}&nbsp;J/(kg·K) = 250&nbsp;J/(kg·K)`], r: `${sb("c", "Ag")} = 250&nbsp;J/(kg·K)` } },
    { id: "p5", nivel: 3, text: "Pentru a determina căldura latentă de vaporizare, în 0,5&nbsp;kg de apă la 15&nbsp;°C dintr-un calorimetru cu capacitatea calorică de 200&nbsp;J/K s-au introdus vapori la 100&nbsp;°C. După condensarea a 30&nbsp;g de vapori temperatura a devenit 47,4&nbsp;°C. Ce valoare are căldura latentă de vaporizare? (c = 4200&nbsp;J/(kg·K).)",
      cer: [{ l: q("lamV"), u: "MJ/kg", v: 2.263 }], indiciu: "Vaporii cedează căldura de condensare, apoi apa obținută se răcește de la 100 °C la θ.",
      rez: { seDa: [`${sb("m", "1")} = 0,5&nbsp;kg; ${sb("t", "1")} = 15&nbsp;°C; <i>C</i> = 200&nbsp;J/K`, `${sb("m", "2")} = 30&nbsp;g; ${sb("t", "f")} = 100&nbsp;°C`, `${q("th")} = 47,4&nbsp;°C`], si: [`${sb("m", "2")} = 0,03&nbsp;kg`], pasi: [`${sb("Q", "prim")} = (${sb("m", "1")}<i>c</i> + <i>C</i>)(${q("th")} − ${sb("t", "1")}) = 2300 × 32,4&nbsp;J = 74&nbsp;520&nbsp;J`, `${sb("m", "2")}${q("lamV")} + ${sb("m", "2")}<i>c</i>(${sb("t", "f")} − ${q("th")}) = ${sb("Q", "prim")} ⇒ ${q("lamV")} = ${fr("74 520 − 0,03 × 4200 × 52,6", "0,03")}&nbsp;J/kg`, `${q("lamV")} ≈ ${s("2,26", 6, "J/kg")}`], r: `${q("lamV")} ≈ 2,26&nbsp;MJ/kg` } },
    { id: "p6", nivel: 3, text: "În 2&nbsp;kg de apă la 50&nbsp;°C se aruncă 0,5&nbsp;kg de gheață la 0&nbsp;°C. Ce temperatură se stabilește după topirea gheții? (λt = 334&nbsp;kJ/kg, c = 4200&nbsp;J/(kg·K); pierderile se neglijează.)",
      cer: [{ l: q("th"), u: "°C", v: 24.1 }], indiciu: "Gheața primește căldură pentru topire, apoi apa din gheață se încălzește de la 0 °C la θ.",
      rez: { seDa: [`${sb("m", "1")} = 2&nbsp;kg; ${sb("t", "1")} = 50&nbsp;°C`, `${sb("m", "2")} = 0,5&nbsp;kg; ${sb("t", "0")} = 0&nbsp;°C`, `${q("lamT")} = 334&nbsp;kJ/kg`], si: [`${q("lamT")} = ${s("3,34", 5, "J/kg")}`], pasi: [`${sb("m", "2")}${q("lamT")} + ${sb("m", "2")}<i>c</i>${q("th")} = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${q("th")})`, `167&nbsp;000 + 2100${q("th")} = 420&nbsp;000 − 8400${q("th")} ⇒ 10&nbsp;500${q("th")} = 253&nbsp;000`, `${q("th")} ≈ 24,1&nbsp;°C`], r: `${q("th")} ≈ 24&nbsp;°C` } }
  ]
};

/* ===================== 2.6 ===================== */
T["2-6"] = {
  intro: "Automobilul, tractorul, locomotiva și centrala electrică transformă căldura obținută prin arderea combustibilului în lucru mecanic. Afli din ce părți este format orice motor termic, cum funcționează motorul cu ardere internă și de ce randamentul lui este întotdeauna mai mic decât 100&nbsp;%.",
  invata: [
    { t: "p", h: `Un dispozitiv care transformă o parte din energia internă a combustibilului în lucru mecanic se numește <b>motor termic</b>. Primele motoare termice au fost mașinile cu abur, construite în secolul al XVIII-lea; azi cele mai răspândite sunt motoarele cu ardere internă, turbinele cu abur și turbinele cu gaz.` },
    { t: "def", titlu: "Părțile oricărui motor termic", h: `<p>Orice motor termic are trei părți:</p><p>1) <b>încălzitorul</b>, cu temperatura ${q("T1t")}, de la care corpul de lucru primește cantitatea de căldură ${q("Q1t")};</p><p>2) <b>corpul de lucru</b> (de obicei un gaz sau aburul), care efectuează lucrul ${q("Lgz")} la destindere;</p><p>3) <b>răcitorul</b>, cu temperatura ${q("T2t")} < ${q("T1t")}, căruia corpul de lucru îi cedează căldura ${q("Q2t")}. La motorul automobilului răcitorul este atmosfera.</p>` },
    { t: "fig", id: "t2motor", cap: "Schema motorului termic: corpul de lucru primește Q₁ de la încălzitor, efectuează lucrul L și cedează Q₂ răcitorului.",
      pts: [
        { x: 50.0, y: 13.0, t: "Încălzitorul", d: "Are temperatura T₁. De la el corpul de lucru primește cantitatea de căldură Q₁.", k: ["i"] },
        { x: 50.0, y: 50.0, t: "Corpul de lucru", d: "Gazul sau aburul care se destinde și efectuează lucru.", k: ["c"] },
        { x: 84.0, y: 50.0, t: "Lucrul mecanic", d: "L = Q₁ − Q₂: doar o parte din căldura primită devine lucru.", k: ["l"] },
        { x: 50.0, y: 87.0, t: "Răcitorul", d: "Are temperatura T₂ < T₁. Primește căldura Q₂ de la corpul de lucru.", k: ["r"] }
      ] },
    { t: "p", h: `Motorul lucrează ciclic: după fiecare ciclu corpul de lucru revine în starea inițială, deci Δ${q("Ui")} = 0, iar lucrul pe ciclu este ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}. Pentru ca gazul să revină în starea inițială, el trebuie comprimat; ca lucrul la comprimare să fie mai mic decât cel la destindere, gazul se comprimă când este mai rece. De aceea <b>răcitorul este necesar</b> și o parte din căldura primită se cedează întotdeauna răcitorului.` },
    { t: "def", titlu: "Randamentul motorului termic", h: `<p><b>Randamentul</b> ${q("etm")} al motorului termic este raportul dintre lucrul efectuat într-un ciclu și cantitatea de căldură primită de la încălzitor în acest ciclu.</p>` },
    { t: "fbox", titlu: "randamentului motorului termic", f: `${q("etm")} = ${fr(q("Lgz"), q("Q1t"))} = ${fr(`${q("Q1t")} − ${q("Q2t")}`, q("Q1t"))}`, q: ["etm", "Lgz", "Q1t", "Q2t"], forme: { Lgz: `${q("Lgz")} = ${q("etm")}${q("Q1t")}`, Q1t: `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))}` }, nota: "Randamentul se exprimă și în procente. Fiindcă Q₂ > 0, η < 1 (η < 100 %)." },
    { t: "p", h: `Căldura ${q("Q1t")} se obține prin arderea combustibilului: ${q("Q1t")} = ${q("m")}${q("qcb")}, unde ${q("qcb")} este <b>puterea calorică</b> a combustibilului (benzina: 46&nbsp;MJ/kg, motorina: 42&nbsp;MJ/kg, cărbunele: 29&nbsp;MJ/kg). Dacă motorul are puterea utilă <i>P</i> și funcționează timpul <i>t</i>, atunci ${q("Lgz")} = <i>Pt</i> și ${q("etm")} = <i>Pt</i>/(${q("m")}${q("qcb")}).` },
    { t: "def", real: true, titlu: "Motorul cu ardere internă în patru timpi (Otto)", h: `<p>În cilindrul motorului se mișcă un piston legat prin bielă de arborele cotit. Un ciclu are patru timpi, adică patru curse ale pistonului:</p><p>1) <b>admisia</b>: supapa de admisie este deschisă, pistonul coboară și în cilindru intră amestecul de aer și vapori de benzină;</p><p>2) <b>compresia</b>: ambele supape sunt închise, pistonul urcă și comprimă amestecul, care se încălzește;</p><p>3) <b>arderea și destinderea</b> (cursa motoare): bujia produce o scânteie, amestecul arde foarte repede, presiunea și temperatura cresc brusc, iar gazele împing pistonul în jos; numai în acest timp se efectuează lucru util;</p><p>4) <b>evacuarea</b>: supapa de evacuare se deschide, pistonul urcă și împinge gazele arse în atmosferă.</p>` },
    { t: "def", real: true, titlu: "Motorul Diesel", h: `<p>În motorul Diesel în cilindru intră doar aer, care este comprimat de 15–20 de ori și se încălzește peste 500&nbsp;°C. Motorina pulverizată de injector se aprinde singură în aerul fierbinte, fără bujie. Compresia mai mare face ca randamentul motorului Diesel (până la 40&nbsp;%) să fie mai mare decât al motorului cu benzină (25–30&nbsp;%).</p>` },
    { t: "sim", nume: "motorOtto" },
    { t: "ist", imgs: [["img/savant-otto-2.webp", "Nicolaus Otto"], ["img/savant-diesel.webp", "Rudolf Diesel"]], titlu: "Nicolaus Otto (1832–1891) și Rudolf Diesel (1858–1913)", h: "Inginerul german Nicolaus Otto a construit în 1876 primul motor cu ardere internă în patru timpi care funcționa sigur. Rudolf Diesel a brevetat în 1892 motorul în care combustibilul se aprinde de la aerul încălzit prin compresie puternică; motorul care îi poartă numele este folosit azi la camioane, tractoare, locomotive și nave." },
    { t: "exemplu", enunt: "Într-un ciclu un motor termic cedează răcitorului o cantitate de căldură de 4 ori mai mare decât lucrul pe care îl efectuează. Care este randamentul motorului?",
      seDa: [`${q("Q2t")} = 4${q("Lgz")}`], si: ["nu sunt necesare transformări"],
      pasi: [`${q("Q1t")} = ${q("Lgz")} + ${q("Q2t")} = 5${q("Lgz")}`, `${q("etm")} = ${fr(q("Lgz"), q("Q1t"))} = ${fr(q("Lgz"), `5${q("Lgz")}`)} = 0,2 = 20&nbsp;%`], r: `${q("etm")} = 20&nbsp;%` },
    { t: "exemplu", enunt: "Motorul unui automobil are puterea utilă de 30&nbsp;kW și randamentul de 18&nbsp;%. Ce masă de benzină consumă el într-o oră? (q = 46&nbsp;MJ/kg.)",
      seDa: [`<i>P</i> = 30&nbsp;kW; ${q("etm")} = 18&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("3", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4,6", 7, "J/kg")}`],
      pasi: [`${q("Lgz")} = <i>Pt</i> = 3${p10(4)} × 3600&nbsp;J = ${s("1,08", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${fr(`1,08${p10(8)}`, "0,18")}&nbsp;J = ${s("6", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} = ${fr(`6${p10(8)}`, `4,6${p10(7)}`)}&nbsp;kg ≈ 13&nbsp;kg`], r: `${q("m")} ≈ 13&nbsp;kg` },
    { t: "stop", q: "De ce niciun motor termic nu poate avea randamentul de 100&nbsp;%?",
      opt: ["Din cauza frecării, care poate fi eliminată complet", "Corpul de lucru trebuie să cedeze întotdeauna o parte din căldură răcitorului", "Combustibilul nu arde complet niciodată", "Gazul nu poate efectua lucru"], c: 1,
      ex: "Ca să revină în starea inițială, gazul trebuie comprimat la o temperatură mai mică; pentru asta el cedează căldura Q₂ > 0 răcitorului, deci L < Q₁.",
      indiciu: "Gândește-te ce trebuie să se întâmple cu corpul de lucru ca motorul să funcționeze ciclic." },
    { t: "ret", titlu: "Reține", h: `<p>Motorul termic: încălzitor (${q("T1t")}, ${q("Q1t")}), corp de lucru, răcitor (${q("T2t")}, ${q("Q2t")}). Pe ciclu ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}.</p><p>${q("etm")} = ${q("Lgz")}/${q("Q1t")} = (${q("Q1t")} − ${q("Q2t")})/${q("Q1t")} < 1; ${q("Q1t")} = ${q("m")}${q("qcb")}.</p>` },
    { t: "marimi", lista: ["etm", "Q1t", "Q2t", "Lgz", "qcb"] },
    { t: "concepte", lista: ["motor termic", "încălzitorul", "corpul de lucru", "răcitorul", "Randamentul", "puterea calorică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care sunt cele trei părți ale oricărui motor termic?", opt: ["Încălzitorul, corpul de lucru, răcitorul", "Cilindrul, pistonul, bujia", "Rezervorul, pompa, roțile", "Încălzitorul, pistonul, roțile"], c: 0, ex: "Orice motor termic are un încălzitor, un corp de lucru și un răcitor." },
    { id: "q2", tip: "unic", text: "Ce exprimă randamentul motorului termic?", opt: ["Raportul dintre lucrul pe ciclu și căldura primită de la încălzitor", "Raportul dintre căldura cedată și căldura primită", "Lucrul efectuat într-o secundă", "Căldura cedată răcitorului"], c: 0, ex: "η = L/Q₁." },
    { id: "q3", tip: "af", text: "Un motor termic poate funcționa fără răcitor.", c: false, ex: "Fals. Corpul de lucru trebuie să cedeze căldură răcitorului ca să revină în starea inițială." },
    { id: "q4", tip: "comp", text: "Un motor primește într-un ciclu 2&nbsp;kJ și cedează 1,5&nbsp;kJ. Randamentul lui este de ___ %.", num: true, c: [25], ex: "η = (2 − 1,5)/2 = 0,25 = 25 %." },
    { id: "q5", tip: "comp", text: "Un motor cu randamentul de 30&nbsp;% primește 10&nbsp;kJ într-un ciclu. Lucrul pe ciclu este de ___ kJ.", num: true, c: [3], ex: "L = ηQ₁ = 0,3 × 10 kJ = 3 kJ." },
    { id: "q6", tip: "unic", real: true, text: "În care timp al motorului în patru timpi se efectuează lucru util?", opt: ["Admisia", "Compresia", "Arderea și destinderea", "Evacuarea"], c: 2, ex: "Numai în timpul al treilea gazele arse împing pistonul și efectuează lucru util." },
    { id: "q7", tip: "unic", real: true, text: "Cum se aprinde combustibilul în motorul Diesel?", opt: ["De la scânteia bujiei", "De la aerul încălzit prin compresie puternică", "De la flacăra unui arzător", "De la frecarea pistonului"], c: 1, ex: "Aerul comprimat de 15–20 de ori se încălzește atât de tare, încât motorina pulverizată se aprinde singură." },
    { id: "q8", tip: "af", text: "Randamentul unui motor termic este întotdeauna mai mic decât 1.", c: true, ex: "Adevărat: Q₂ > 0, deci L = Q₁ − Q₂ < Q₁." },
    { id: "q9", tip: "pot", real: true, text: "Potrivește timpul motorului cu ce se întâmplă în cilindru.", st: ["Admisia", "Compresia", "Arderea și destinderea", "Evacuarea"], dr: ["Gazele arse ies în atmosferă", "Amestecul este comprimat și se încălzește", "Intră amestecul de aer și benzină", "Gazele împing pistonul în jos"], c: [2, 1, 3, 0], ex: "Admisie, compresie, ardere și destindere, evacuare." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-un ciclu corpul de lucru al unui motor primește 6,5&nbsp;kJ de la încălzitor și cedează 5&nbsp;kJ răcitorului. Ce lucru efectuează motorul și care este randamentul lui?",
      cer: [{ l: q("Lgz"), u: "kJ", v: 1.5, p: 1 }, { l: q("etm"), u: "%", v: 23.08, p: 1 }], indiciu: "L = Q₁ − Q₂; η = L/Q₁.",
      rez: { seDa: [`${q("Q1t")} = 6,5&nbsp;kJ`, `${q("Q2t")} = 5&nbsp;kJ`], si: [`${q("Q1t")} = 6500&nbsp;J; ${q("Q2t")} = 5000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 1500&nbsp;J`, `${q("etm")} = ${fr("1500", "6500")} ≈ 0,231 = 23,1&nbsp;%`], r: `${q("Lgz")} = 1,5&nbsp;kJ; ${q("etm")} ≈ 23&nbsp;%` } },
    { id: "p2", nivel: 1, text: "Un motor cu randamentul de 32&nbsp;% primește într-un ciclu 3&nbsp;kJ de la încălzitor. Ce lucru efectuează el într-un ciclu?",
      cer: [{ l: q("Lgz"), u: "J", v: 960 }], indiciu: "L = ηQ₁.",
      rez: { seDa: [`${q("etm")} = 32&nbsp;%`, `${q("Q1t")} = 3&nbsp;kJ`], si: [`${q("etm")} = 0,32; ${q("Q1t")} = 3000&nbsp;J`], pasi: [`${q("Lgz")} = ${q("etm")}${q("Q1t")} = 0,32 × 3000&nbsp;J = 960&nbsp;J`], r: `${q("Lgz")} = 960&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Un motor cu randamentul de 18&nbsp;% efectuează într-un ciclu un lucru de 360&nbsp;J. Ce căldură primește de la încălzitor și ce căldură cedează răcitorului?",
      cer: [{ l: q("Q1t"), u: "J", v: 2000 }, { l: q("Q2t"), u: "J", v: 1640 }], indiciu: "Q₁ = L/η; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("etm")} = 18&nbsp;%`, `${q("Lgz")} = 360&nbsp;J`], si: [`${q("etm")} = 0,18`], pasi: [`${q("Q1t")} = ${fr("360", "0,18")}&nbsp;J = 2000&nbsp;J`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 1640&nbsp;J`], r: `${q("Q1t")} = 2000&nbsp;J; ${q("Q2t")} = 1640&nbsp;J` } },
    { id: "p4", nivel: 2, text: "Motorul unui automobil a consumat 2&nbsp;kg de benzină (q = 46&nbsp;MJ/kg). Randamentul lui este de 25&nbsp;%. Câtă căldură s-a degajat la arderea benzinei și ce lucru util a efectuat motorul?",
      cer: [{ l: q("Q1t"), u: "MJ", v: 92 }, { l: q("Lgz"), u: "MJ", v: 23 }], indiciu: "Q₁ = mq; L = ηQ₁.",
      rez: { seDa: [`${q("m")} = 2&nbsp;kg; ${q("qcb")} = 46&nbsp;MJ/kg`, `${q("etm")} = 25&nbsp;%`], si: [`${q("qcb")} = ${s("4,6", 7, "J/kg")}; ${q("etm")} = 0,25`], pasi: [`${q("Q1t")} = ${q("m")}${q("qcb")} = 2 × 46&nbsp;MJ = 92&nbsp;MJ`, `${q("Lgz")} = ${q("etm")}${q("Q1t")} = 0,25 × 92&nbsp;MJ = 23&nbsp;MJ`], r: `${q("Q1t")} = 92&nbsp;MJ; ${q("Lgz")} = 23&nbsp;MJ` } },
    { id: "p5", nivel: 3, text: "Motorul unui automobil are puterea utilă de 30&nbsp;kW și randamentul de 18&nbsp;%. Ce masă de benzină (q = 46&nbsp;MJ/kg) consumă motorul în 1&nbsp;h?",
      cer: [{ l: q("m"), u: "kg", v: 13.04 }], indiciu: "L = Pt; Q₁ = L/η; m = Q₁/q.",
      rez: { seDa: [`<i>P</i> = 30&nbsp;kW; ${q("etm")} = 18&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("3", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4,6", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = ${s("1,08", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${s("6", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} ≈ 13,04&nbsp;kg`], r: `${q("m")} ≈ 13&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "Un tractor cu puterea utilă de 21&nbsp;kW a lucrat 2&nbsp;h și a consumat 16,2&nbsp;kg de motorină (q = 42&nbsp;MJ/kg). Care este randamentul motorului?",
      cer: [{ l: q("etm"), u: "%", v: 22.22 }], indiciu: "η = Pt/(mq).",
      rez: { seDa: [`<i>P</i> = 21&nbsp;kW; <i>t</i> = 2&nbsp;h`, `${q("m")} = 16,2&nbsp;kg; ${q("qcb")} = 42&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("2,1", 4, "W")}; <i>t</i> = 7200&nbsp;s; ${q("qcb")} = ${s("4,2", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = 2,1${p10(4)} × 7200&nbsp;J = ${s("1,512", 8, "J")}`, `${q("Q1t")} = ${q("m")}${q("qcb")} = 16,2 × 4,2${p10(7)}&nbsp;J = ${s("6,804", 8, "J")}`, `${q("etm")} = ${fr("1,512", "6,804")} ≈ 0,222 = 22,2&nbsp;%`], r: `${q("etm")} ≈ 22&nbsp;%` } }
  ]
};

/* ===================== 2.7 ===================== */
T["2-7"] = {
  intro: "Inginerii caută mereu să mărească randamentul motoarelor. Există o limită pe care nu o poate depăși niciun motor? Răspunsul l-a dat în 1824 tânărul inginer francez Sadi Carnot, analizând un motor ideal.",
  invata: [
    { t: "p", h: `Sadi Carnot a analizat un motor termic ideal, în care nu există frecare și pierderi de căldură, iar corpul de lucru este un gaz ideal. Ciclul lui, numit <b>ciclul Carnot</b>, este format din două izoterme și două adiabate.` },
    { t: "def", titlu: "Ciclul Carnot", h: `<p>1→2: <b>destindere izotermă</b> la temperatura ${q("T1t")}: gazul primește de la încălzitor căldura ${q("Q1t")} și efectuează lucru;</p><p>2→3: <b>destindere adiabatică</b>: gazul se răcește de la ${q("T1t")} la ${q("T2t")};</p><p>3→4: <b>comprimare izotermă</b> la temperatura ${q("T2t")}: gazul cedează răcitorului căldura ${q("Q2t")};</p><p>4→1: <b>comprimare adiabatică</b>: gazul se încălzește de la ${q("T2t")} la ${q("T1t")} și revine în starea inițială.</p>` },
    { t: "fig", id: "t2carnot", cap: "Ciclul Carnot în coordonatele p, V: două izoterme (roșu și albastru) și două adiabate.",
      pts: [
        { x: 33.1, y: 35.4, t: "1→2, izoterma T₁", d: "Destinderea izotermă la temperatura încălzitorului; gazul primește Q₁.", k: ["a"] },
        { x: 65.6, y: 64.3, t: "2→3, adiabata", d: "Gazul se destinde fără schimb de căldură și se răcește până la T₂.", k: ["b"] },
        { x: 57.5, y: 81.4, t: "3→4, izoterma T₂", d: "Comprimarea izotermă la temperatura răcitorului; gazul cedează Q₂.", k: ["c"] },
        { x: 27.5, y: 50.0, t: "4→1, adiabata", d: "Comprimarea fără schimb de căldură readuce gazul la T₁.", k: ["d"] },
        { x: 52.8, y: 61.4, t: "Lucrul pe ciclu", d: "Aria închisă de ciclu este lucrul L = Q₁ − Q₂.", k: ["l"] }
      ] },
    { t: "p", h: `Carnot a arătat că pentru ciclul lui raportul căldurilor este egal cu raportul temperaturilor absolute ale surselor: ${q("Q2t")}/${q("Q1t")} = ${q("T2t")}/${q("T1t")}. De aici rezultă randamentul motorului ideal.` },
    { t: "fbox", titlu: "randamentului motorului ideal (Carnot)", f: `${sb("η", "max")} = ${fr(`${q("T1t")} − ${q("T2t")}`, q("T1t"))} = 1 − ${fr(q("T2t"), q("T1t"))}`, q: ["etm", "T1t", "T2t"], forme: { T1t: `${q("T1t")} = ${fr(q("T2t"), `1 − ${sb("η", "max")}`)}`, T2t: `${q("T2t")} = ${q("T1t")}(1 − ${sb("η", "max")})` }, nota: "Temperaturile se iau numai în kelvini. Randamentul depinde doar de temperaturile încălzitorului și răcitorului, nu de corpul de lucru." },
    { t: "def", titlu: "Teorema lui Carnot", h: `<p><b>Niciun motor termic care funcționează între aceleași temperaturi ale încălzitorului și răcitorului nu poate avea un randament mai mare decât motorul ideal Carnot.</b> Randamentul unui motor real este mai mic, din cauza frecării și a pierderilor de căldură.</p><p>Randamentul se poate mări prin creșterea temperaturii încălzitorului sau prin scăderea temperaturii răcitorului. Răcitorul are de obicei temperatura mediului, deci practic se mărește ${q("T1t")}, limitat de rezistența materialelor la temperaturi înalte.</p>` },
    { t: "sim", nume: "carnot" },
    { t: "ist", img: "img/savant-carnot.webp", sursa: "Portret colorat", titlu: "Sadi Carnot (1796–1832)", h: "Inginer și fizician francez. În lucrarea „Reflecții asupra forței motrice a focului” (1824) a arătat că un motor termic lucrează numai dacă există o diferență de temperatură între încălzitor și răcitor și a stabilit limita randamentului. Lucrarea a pus bazele termodinamicii; a murit la 36 de ani, de holeră." },
    { t: "exemplu", enunt: "Un motor ideal are încălzitorul la 400&nbsp;K și răcitorul la 300&nbsp;K și efectuează într-un ciclu un lucru de 15&nbsp;kJ. Ce căldură primește de la încălzitor și ce căldură cedează răcitorului într-un ciclu?",
      seDa: [`${q("T1t")} = 400&nbsp;K; ${q("T2t")} = 300&nbsp;K`, `${q("Lgz")} = 15&nbsp;kJ`], si: [`${q("Lgz")} = ${s("1,5", 4, "J")}`],
      pasi: [`${q("etm")} = 1 − ${fr("300", "400")} = 0,25`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${fr("15", "0,25")}&nbsp;kJ = 60&nbsp;kJ`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 45&nbsp;kJ`], r: `${q("Q1t")} = 60&nbsp;kJ; ${q("Q2t")} = 45&nbsp;kJ` },
    { t: "stop", q: "Răcitorul unui motor ideal are 27&nbsp;°C, iar încălzitorul 327&nbsp;°C. Care este randamentul motorului?",
      opt: ["≈ 92 %", "50 %", "8 %", "100 %"], c: 1,
      ex: "T₁ = 600 K, T₂ = 300 K: η = 1 − 300/600 = 0,5. Raportul 27/327 în grade Celsius dă un rezultat greșit.",
      indiciu: "Transformă temperaturile în kelvini." },
    { t: "ret", titlu: "Reține", h: `<p>Ciclul Carnot: două izoterme și două adiabate. ${q("Q2t")}/${q("Q1t")} = ${q("T2t")}/${q("T1t")}.</p><p>${sb("η", "max")} = 1 − ${q("T2t")}/${q("T1t")} (temperaturi în K). Niciun motor real nu are un randament mai mare.</p>` },
    { t: "marimi", lista: ["etm", "T1t", "T2t", "Q1t", "Q2t"] },
    { t: "concepte", lista: ["ciclul Carnot", "destindere izotermă", "destindere adiabatică", "comprimare izotermă", "comprimare adiabatică", "Teorema lui Carnot"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Din ce transformări este format ciclul Carnot?", opt: ["Două izoterme și două adiabate", "Două izobare și două izocore", "Două izoterme și două izobare", "Patru adiabate"], c: 0, ex: "Ciclul Carnot are două izoterme și două adiabate." },
    { id: "q2", tip: "unic", text: "De ce depinde randamentul motorului ideal Carnot?", opt: ["Numai de temperaturile încălzitorului și răcitorului", "De natura corpului de lucru", "De masa gazului", "De volumul cilindrului"], c: 0, ex: "η = 1 − T₂/T₁." },
    { id: "q3", tip: "comp", text: "Încălzitorul unui motor ideal are 500&nbsp;K, iar răcitorul 300&nbsp;K. Randamentul este de ___ %.", num: true, c: [40], ex: "η = 1 − 300/500 = 0,4 = 40 %." },
    { id: "q4", tip: "af", text: "Un motor real poate avea un randament mai mare decât motorul Carnot care lucrează între aceleași temperaturi.", c: false, ex: "Fals. Conform teoremei lui Carnot, motorul ideal are randamentul maxim posibil." },
    { id: "q5", tip: "mult", text: "Cum se poate mări randamentul unui motor ideal?", opt: ["Mărind temperatura încălzitorului", "Micșorând temperatura răcitorului", "Mărind masa corpului de lucru", "Înlocuind gazul cu altul"], c: [0, 1], ex: "η depinde doar de T₁ și T₂: crește când T₁ crește sau T₂ scade." },
    { id: "q6", tip: "af", text: "În formula randamentului Carnot temperaturile se pot lua în grade Celsius.", c: false, ex: "Fals: numai temperaturile absolute, în kelvini." },
    { id: "q7", tip: "comp", text: "Un motor ideal cu randamentul de 30&nbsp;% are răcitorul la 280&nbsp;K. Temperatura încălzitorului este de ___ K.", num: true, c: [400], ex: "T₁ = T₂/(1 − η) = 280/0,7 = 400 K." },
    { id: "q8", tip: "unic", text: "În care parte a ciclului Carnot gazul primește căldură de la încălzitor?", opt: ["La destinderea izotermă", "La destinderea adiabatică", "La comprimarea izotermă", "La comprimarea adiabatică"], c: 0, ex: "Pe adiabate nu există schimb de căldură; la comprimarea izotermă gazul cedează căldură." },
    { id: "q9", tip: "pot", text: "Potrivește etapa ciclului Carnot cu ce se întâmplă.", st: ["Destindere izotermă", "Destindere adiabatică", "Comprimare izotermă", "Comprimare adiabatică"], dr: ["Gazul cedează Q₂ la T₂", "Gazul se încălzește de la T₂ la T₁", "Gazul primește Q₁ la T₁", "Gazul se răcește de la T₁ la T₂"], c: [2, 3, 0, 1], ex: "1→2 primește Q₁; 2→3 se răcește; 3→4 cedează Q₂; 4→1 se încălzește." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Randamentul unui motor ideal este de 40&nbsp;%, iar temperatura răcitorului este de 282&nbsp;K. Care este temperatura încălzitorului?",
      cer: [{ l: q("T1t"), u: "K", v: 470 }], indiciu: "T₁ = T₂/(1 − η).",
      rez: { seDa: [`${q("etm")} = 40&nbsp;%`, `${q("T2t")} = 282&nbsp;K`], si: [`${q("etm")} = 0,4`], pasi: [`${q("T1t")} = ${fr(q("T2t"), `1 − ${q("etm")}`)} = ${fr("282", "0,6")}&nbsp;K = 470&nbsp;K`], r: `${q("T1t")} = 470&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Un motor ideal lucrează între 500&nbsp;K și 380&nbsp;K și primește într-un ciclu 250&nbsp;kJ de la încălzitor. Câtă căldură cedează răcitorului?",
      cer: [{ l: q("Q2t"), u: "kJ", v: 190 }], indiciu: "Q₂/Q₁ = T₂/T₁.",
      rez: { seDa: [`${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 380&nbsp;K`, `${q("Q1t")} = 250&nbsp;kJ`], si: ["temperaturile sunt în K"], pasi: [`${q("Q2t")} = ${q("Q1t")}${fr(q("T2t"), q("T1t"))} = 250 × ${fr("380", "500")}&nbsp;kJ = 190&nbsp;kJ`], r: `${q("Q2t")} = 190&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "Un motor ideal transformă în lucru 2/5 din căldura primită de la încălzitor. Temperatura răcitorului este de 21&nbsp;°C. Care este temperatura încălzitorului?",
      cer: [{ l: q("T1t"), u: "K", v: 490 }], indiciu: "η = 2/5; transformă temperatura răcitorului în kelvini.",
      rez: { seDa: [`${q("etm")} = 2/5`, `${sb("t", "2")} = 21&nbsp;°C`], si: [`${q("T2t")} = 294&nbsp;K; ${q("etm")} = 0,4`], pasi: [`${q("T1t")} = ${fr("294", "1 − 0,4")}&nbsp;K = 490&nbsp;K`], r: `${q("T1t")} = 490&nbsp;K (217&nbsp;°C)` } },
    { id: "p4", nivel: 2, text: "Într-un ciclu un motor ideal primește 5&nbsp;kJ de la încălzitorul cu temperatura de 450&nbsp;K și cedează 4&nbsp;kJ răcitorului. Determină temperatura răcitorului și randamentul.",
      cer: [{ l: q("T2t"), u: "K", v: 360 }, { l: q("etm"), u: "%", v: 20 }], indiciu: "T₂ = T₁Q₂/Q₁.",
      rez: { seDa: [`${q("Q1t")} = 5&nbsp;kJ; ${q("T1t")} = 450&nbsp;K`, `${q("Q2t")} = 4&nbsp;kJ`], si: ["raportul căldurilor nu cere transformări"], pasi: [`${q("T2t")} = ${q("T1t")}${fr(q("Q2t"), q("Q1t"))} = 450 × 0,8&nbsp;K = 360&nbsp;K`, `${q("etm")} = 1 − 0,8 = 0,2 = 20&nbsp;%`], r: `${q("T2t")} = 360&nbsp;K; ${q("etm")} = 20&nbsp;%` } },
    { id: "p5", nivel: 3, text: "Un motor ideal cu încălzitorul la 450&nbsp;K și răcitorul la 350&nbsp;K a efectuat un lucru de 40&nbsp;MJ. Câtă căldură a primit de la încălzitor și câtă a cedat răcitorului?",
      cer: [{ l: q("Q1t"), u: "MJ", v: 180 }, { l: q("Q2t"), u: "MJ", v: 140 }], indiciu: "Calculează mai întâi randamentul.",
      rez: { seDa: [`${q("T1t")} = 450&nbsp;K; ${q("T2t")} = 350&nbsp;K`, `${q("Lgz")} = 40&nbsp;MJ`], si: ["temperaturile sunt în K"], pasi: [`${q("etm")} = 1 − ${fr("350", "450")} = ${fr("2", "9")} ≈ 0,222`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = 40 × ${fr("9", "2")}&nbsp;MJ = 180&nbsp;MJ`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} = 140&nbsp;MJ`], r: `${q("Q1t")} = 180&nbsp;MJ; ${q("Q2t")} = 140&nbsp;MJ` } },
    { id: "p6", nivel: 3, text: "Randamentul unui motor ideal este de 30&nbsp;%. De câte ori trebuie mărită temperatura absolută a încălzitorului, la aceeași temperatură a răcitorului, ca randamentul să devină 60&nbsp;%?",
      cer: [{ l: `${sb("T", "1")}′/${sb("T", "1")}`, u: "", v: 1.75 }], indiciu: "Scrie T₂ = T₁(1 − η) pentru ambele situații.",
      rez: { seDa: [`${sb("η", "1")} = 30&nbsp;%; ${sb("η", "2")} = 60&nbsp;%`, `${q("T2t")} = const`], si: [`${sb("η", "1")} = 0,3; ${sb("η", "2")} = 0,6`], pasi: [`${q("T2t")} = ${sb("T", "1")}(1 − ${sb("η", "1")}) = ${sb("T", "1")}′(1 − ${sb("η", "2")})`, `${fr(`${sb("T", "1")}′`, sb("T", "1"))} = ${fr("0,7", "0,4")} = 1,75`], r: `de 1,75 ori` } }
  ]
};

/* ===================== 2.8 ===================== */
T["2-8"] = {
  intro: "Motoarele termice ne duc la școală, produc energie electrică și lucrează pe câmpuri. Ele au însă și un preț pentru natură. Afli cum influențează motoarele termice mediul și ce se poate face pentru a-l proteja.",
  invata: [
    { t: "p", h: `Peste 80&nbsp;% din energia folosită azi de omenire provine din arderea combustibililor fosili: cărbune, petrol și gaze naturale. Motoarele termice au transformat transportul, agricultura și industria, dar funcționarea lor are urmări asupra aerului, apei și climei.` },
    { t: "def", titlu: "Poluarea termică", h: `<p>Orice motor termic cedează răcitorului, adică mediului, căldura ${q("Q2t")}. La un randament de 30–40&nbsp;% mai mult de jumătate din căldura combustibilului ajunge în mediu. Încălzirea apelor folosite pentru răcirea centralelor termoelectrice și nucleare se numește <b>poluare termică</b>: în apa caldă se dizolvă mai puțin oxigen, iar peștii și plantele acvatice suferă.</p>` },
    { t: "def", titlu: "Poluarea chimică a aerului", h: `<p>La arderea combustibililor în aer ajung <b>dioxidul de carbon</b> CO₂, <b>monoxidul de carbon</b> CO (gaz toxic), <b>oxizii de azot</b> și de sulf (care formează ploile acide), funinginea și particulele fine. În orașele mari automobilele sunt principala sursă de poluare a aerului.</p>` },
    { t: "fig", id: "t2sera", cap: "Efectul de seră: radiația Soarelui trece prin atmosferă, iar o parte din radiația infraroșie a Pământului este reținută de gazele cu efect de seră.",
      pts: [
        { x: 18.0, y: 22.0, t: "Radiația Soarelui", d: "Lumina vizibilă trece aproape liber prin atmosferă și încălzește suprafața Pământului.", k: ["s"] },
        { x: 54.0, y: 40.0, t: "Gazele cu efect de seră", d: "CO₂, vaporii de apă și metanul absorb radiația infraroșie emisă de Pământ și o trimit înapoi spre suprafață.", k: ["g"] },
        { x: 80.0, y: 18.0, t: "Radiația care pleacă", d: "Doar o parte din radiația infraroșie iese în spațiu.", k: ["o"] },
        { x: 50.0, y: 86.0, t: "Suprafața Pământului", d: "Cu cât în atmosferă este mai mult CO₂, cu atât temperatura medie a suprafeței este mai mare.", k: ["p"] }
      ] },
    { t: "def", titlu: "Efectul de seră", h: `<p>Atmosfera lasă să treacă lumina Soarelui, dar reține o parte din radiația infraroșie emisă de Pământul încălzit. Fenomenul se numește <b>efect de seră</b>; fără el temperatura medie a Pământului ar fi de circa −18&nbsp;°C, nu de +15&nbsp;°C. Arderea combustibililor mărește însă concentrația CO₂ în atmosferă, iar efectul de seră se intensifică: temperatura medie crește, ghețarii se topesc, nivelul oceanului urcă, iar secetele și furtunile devin mai frecvente.</p>` },
    { t: "def", titlu: "Cum putem proteja mediul", h: `<p>• mărirea randamentului motoarelor și centralelor, ca aceeași energie să se obțină din mai puțin combustibil;</p><p>• filtre și <b>convertoare catalitice</b>, care transformă CO și oxizii de azot în gaze mai puțin nocive;</p><p>• surse de energie regenerabile: Soarele, vântul, apa;</p><p>• transportul public, bicicleta, automobilele electrice;</p><p>• economisirea energiei: becuri LED, izolarea termică a clădirilor, aparate eficiente;</p><p>• plantarea de copaci, care absorb CO₂.</p>` },
    { t: "exemplu", enunt: "Prin arderea unui litru de benzină se degajă aproximativ 2,3&nbsp;kg de CO₂. Un automobil consumă 7&nbsp;L de benzină la 100&nbsp;km și parcurge 15&nbsp;000&nbsp;km pe an. Ce masă de CO₂ emite el într-un an?",
      seDa: [`2,3&nbsp;kg CO₂ la 1&nbsp;L`, `7&nbsp;L la 100&nbsp;km`, `<i>s</i> = 15&nbsp;000&nbsp;km`], si: ["nu sunt necesare transformări"],
      pasi: [`Volumul de benzină: <i>V</i> = 7 × ${fr("15 000", "100")}&nbsp;L = 1050&nbsp;L`, `${sb("m", "CO₂")} = 2,3 × 1050&nbsp;kg = 2415&nbsp;kg`], r: `aproximativ 2,4&nbsp;t de CO₂` },
    { t: "stop", q: "De ce mărirea randamentului motoarelor termice ajută la protecția mediului?",
      opt: ["Motorul devine mai ușor", "Pentru același lucru se arde mai puțin combustibil, deci se elimină mai puține gaze și mai puțină căldură", "Motorul nu mai are nevoie de răcitor", "Gazele de eșapament devin reci"], c: 1,
      ex: "Q₁ = L/η: cu cât η este mai mare, cu atât pentru același lucru trebuie mai puțină căldură, deci mai puțin combustibil.",
      indiciu: "Folosește relația Q₁ = L/η." },
    { t: "ret", titlu: "Reține", h: `<p>Motoarele termice poluează mediul termic (căldura ${q("Q2t")}) și chimic (CO₂, CO, oxizi de azot și de sulf, funingine). Creșterea concentrației CO₂ intensifică efectul de seră.</p><p>Soluții: randament mai mare, filtre și catalizatoare, surse regenerabile, economisirea energiei.</p>` },
    { t: "concepte", lista: ["poluare termică", "dioxidul de carbon", "monoxidul de carbon", "oxizii de azot", "efect de seră", "convertoare catalitice"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este poluarea termică?", opt: ["Încălzirea mediului cu căldura cedată de motoare și centrale", "Arderea combustibilului", "Răcirea atmosferei", "Emisia de funingine"], c: 0, ex: "Căldura Q₂ cedată răcitorului încălzește apele și aerul." },
    { id: "q2", tip: "unic", text: "Care gaz contribuie cel mai mult la intensificarea efectului de seră prin arderea combustibililor?", opt: ["Dioxidul de carbon", "Oxigenul", "Azotul", "Heliul"], c: 0, ex: "CO₂ se formează la arderea oricărui combustibil cu carbon." },
    { id: "q3", tip: "af", text: "Fără efectul de seră temperatura medie a Pământului ar fi mult mai mică.", c: true, ex: "Adevărat: circa −18 °C în loc de +15 °C." },
    { id: "q4", tip: "mult", text: "Care măsuri reduc poluarea produsă de motoarele termice?", opt: ["Convertoarele catalitice", "Mărirea randamentului motoarelor", "Folosirea surselor regenerabile", "Arderea unei cantități mai mari de combustibil"], c: [0, 1, 2], ex: "Mai mult combustibil ars înseamnă mai multă poluare." },
    { id: "q5", tip: "unic", text: "Ce gaz toxic se formează la arderea incompletă a combustibilului?", opt: ["Monoxidul de carbon", "Dioxidul de carbon", "Oxigenul", "Vaporii de apă"], c: 0, ex: "Monoxidul de carbon CO se formează când oxigenul nu ajunge pentru arderea completă." },
    { id: "q6", tip: "comp", text: "Un automobil emite 2,3&nbsp;kg de CO₂ pe litru de benzină. Pentru 10&nbsp;L se emit ___ kg de CO₂.", num: true, c: [23], ex: "2,3 × 10 = 23 kg." },
    { id: "q7", tip: "af", text: "Ploile acide sunt cauzate de oxizii de sulf și de azot din gazele arse.", c: true, ex: "Adevărat: acești oxizi formează acizi cu apa din atmosferă." },
    { id: "q8", tip: "unic", text: "De ce apa caldă evacuată de centrale dăunează peștilor?", opt: ["În apa caldă se dizolvă mai puțin oxigen", "Apa caldă este toxică", "Apa caldă îngheață repede", "Apa caldă are densitate mai mare"], c: 0, ex: "Solubilitatea oxigenului scade când temperatura apei crește." },
    { id: "q9", tip: "pot", text: "Potrivește problema de mediu cu cauza ei.", st: ["Efectul de seră intensificat", "Ploile acide", "Poluarea termică", "Otrăvirea cu gaze"], dr: ["Oxizii de sulf și de azot", "Căldura cedată răcitorului", "Creșterea concentrației CO₂", "Monoxidul de carbon"], c: [2, 0, 1, 3], ex: "CO₂ intensifică efectul de seră; SO₂ și NOₓ produc ploi acide; Q₂ încălzește mediul; CO este toxic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Prin arderea unui litru de benzină se degajă aproximativ 2,3&nbsp;kg de CO₂. Un automobil consumă 7&nbsp;L la 100&nbsp;km. Ce masă de CO₂ emite el pe 100&nbsp;km?",
      cer: [{ l: sb("m", "CO₂"), u: "kg", v: 16.1 }], indiciu: "Înmulțește masa de CO₂ pe litru cu numărul de litri.",
      rez: { seDa: [`2,3&nbsp;kg CO₂ la 1&nbsp;L`, `<i>V</i> = 7&nbsp;L`], si: ["nu sunt necesare transformări"], pasi: [`${sb("m", "CO₂")} = 2,3 × 7&nbsp;kg = 16,1&nbsp;kg`], r: `${sb("m", "CO₂")} = 16,1&nbsp;kg` } },
    { id: "p2", nivel: 1, text: "O centrală termoelectrică cu randamentul de 25&nbsp;% primește prin arderea combustibilului 240&nbsp;MJ. Câtă energie transformă în lucru util și câtă căldură cedează mediului?",
      cer: [{ l: q("Lgz"), u: "MJ", v: 60 }, { l: q("Q2t"), u: "MJ", v: 180 }], indiciu: "L = ηQ₁; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("etm")} = 25&nbsp;%`, `${q("Q1t")} = 240&nbsp;MJ`], si: [`${q("etm")} = 0,25`], pasi: [`${q("Lgz")} = 0,25 × 240&nbsp;MJ = 60&nbsp;MJ`, `${q("Q2t")} = 240 − 60 = 180&nbsp;MJ`], r: `${q("Lgz")} = 60&nbsp;MJ; ${q("Q2t")} = 180&nbsp;MJ` } },
    { id: "p3", nivel: 2, text: "Un automobil consumă 7&nbsp;L de benzină la 100&nbsp;km și parcurge 15&nbsp;000&nbsp;km pe an. La arderea unui litru se degajă 2,3&nbsp;kg de CO₂. Un copac matur absoarbe aproximativ 22&nbsp;kg de CO₂ pe an. Câți copaci ar absorbi CO₂ emis de automobil într-un an?",
      cer: [{ l: "<i>N</i>", u: "copaci", v: 110 }], indiciu: "Calculează mai întâi masa de CO₂ emisă într-un an.",
      rez: { seDa: [`7&nbsp;L la 100&nbsp;km; <i>s</i> = 15&nbsp;000&nbsp;km`, `2,3&nbsp;kg CO₂ la 1&nbsp;L`, `22&nbsp;kg CO₂ pe an pentru un copac`], si: ["nu sunt necesare transformări"], pasi: [`<i>V</i> = 1050&nbsp;L; ${sb("m", "CO₂")} = 2,3 × 1050&nbsp;kg = 2415&nbsp;kg`, `<i>N</i> = ${fr("2415", "22")} ≈ 110`], r: `aproximativ 110 copaci` } },
    { id: "p4", nivel: 2, text: "O familie înlocuiește 10 becuri de 100&nbsp;W cu becuri LED de 12&nbsp;W. Becurile ard câte 4&nbsp;h pe zi, 30 de zile pe lună. Câtă energie electrică se economisește într-o lună? Ce masă de CO₂ nu ajunge în atmosferă, dacă la producerea unui kilowatt-oră se emit 0,45&nbsp;kg de CO₂?",
      cer: [{ l: "<i>W</i>", u: "kWh", v: 105.6 }, { l: sb("m", "CO₂"), u: "kg", v: 47.52 }], indiciu: "Puterea economisită este 10 × (100 − 12) W.",
      rez: { seDa: [`<i>N</i> = 10; ${sb("P", "1")} = 100&nbsp;W; ${sb("P", "2")} = 12&nbsp;W`, `<i>t</i> = 4&nbsp;h × 30 = 120&nbsp;h`, `0,45&nbsp;kg CO₂ la 1&nbsp;kWh`], si: ["energia se exprimă în kWh"], pasi: [`Δ<i>P</i> = 10 × 88&nbsp;W = 880&nbsp;W = 0,88&nbsp;kW`, `<i>W</i> = 0,88 × 120&nbsp;kWh = 105,6&nbsp;kWh`, `${sb("m", "CO₂")} = 0,45 × 105,6&nbsp;kg ≈ 47,5&nbsp;kg`], r: `<i>W</i> = 105,6&nbsp;kWh; ${sb("m", "CO₂")} ≈ 47,5&nbsp;kg` } },
    { id: "p5", nivel: 3, text: "O termocentrală pe cărbune (q = 29&nbsp;MJ/kg) are randamentul de 35&nbsp;%. Ce masă de cărbune se arde pentru a produce 1000&nbsp;kWh de energie electrică? Câtă căldură se cedează mediului? (1&nbsp;kWh = 3,6&nbsp;MJ.)",
      cer: [{ l: q("m"), u: "kg", v: 354.7 }, { l: q("Q2t"), u: "GJ", v: 6.686 }], indiciu: "L = 3600 MJ; Q₁ = L/η; m = Q₁/q; Q₂ = Q₁ − L.",
      rez: { seDa: [`${q("qcb")} = 29&nbsp;MJ/kg; ${q("etm")} = 35&nbsp;%`, `<i>W</i> = 1000&nbsp;kWh`], si: [`${q("Lgz")} = 3600&nbsp;MJ = ${s("3,6", 9, "J")}`], pasi: [`${q("Q1t")} = ${fr("3600", "0,35")}&nbsp;MJ ≈ 10&nbsp;286&nbsp;MJ`, `${q("m")} = ${fr("10 286", "29")}&nbsp;kg ≈ 354,7&nbsp;kg`, `${q("Q2t")} = ${q("Q1t")} − ${q("Lgz")} ≈ 6686&nbsp;MJ ≈ 6,69&nbsp;GJ`], r: `${q("m")} ≈ 355&nbsp;kg; ${q("Q2t")} ≈ 6,7&nbsp;GJ` } },
    { id: "p6", nivel: 3, text: "O centrală are randamentul de 30&nbsp;%. După modernizare randamentul devine 40&nbsp;%, iar puterea utilă rămâne aceeași. Cu câte procente scade consumul de combustibil?",
      cer: [{ l: "scăderea", u: "%", v: 25 }], indiciu: "Consumul este proporțional cu Q₁ = L/η.",
      rez: { seDa: [`${sb("η", "1")} = 30&nbsp;%; ${sb("η", "2")} = 40&nbsp;%`, `${q("Lgz")} = const`], si: [`${sb("η", "1")} = 0,3; ${sb("η", "2")} = 0,4`], pasi: [`${fr(`${sb("m", "2")}`, `${sb("m", "1")}`)} = ${fr(`${sb("Q", "1")}′`, sb("Q", "1"))} = ${fr(sb("η", "1"), sb("η", "2"))} = ${fr("0,3", "0,4")} = 0,75`, `Consumul scade cu 1 − 0,75 = 0,25 = 25&nbsp;%`], r: `cu 25&nbsp;%` } }
  ]
};

/* ===================== 2.9 (e) ===================== */
T["2-9"] = {
  intro: "Pompa de bicicletă se încălzește, iar gazul care iese din butelia de spray o răcește. Ambele fenomene sunt transformări aproape adiabatice. Afli ecuația care leagă presiunea și volumul gazului în transformarea adiabatică.",
  invata: [
    { t: "p", h: `În transformarea adiabatică gazul nu schimbă căldură cu mediul: ${q("Qc")} = 0, deci ${q("Lgz")} = −Δ${q("Ui")} = −${q("niu")}${q("CMV")}Δ${q("Tk")}. Presiunea, volumul și temperatura se schimbă simultan, de aceea legile Boyle–Mariotte, Gay-Lussac și Charles nu se aplică.` },
    { t: "def", titlu: "Indicele adiabatic", h: `<p>Raportul dintre căldura molară la presiune constantă și căldura molară la volum constant se numește <b>indice adiabatic</b> (exponent adiabatic): ${q("gad")} = ${q("CMp")}/${q("CMV")} = ${sb("c", "p")}/${sb("c", "V")}.</p><p>Pentru gazul ideal monoatomic ${q("CMV")} = (3/2)${q("Rg")}, ${q("CMp")} = (5/2)${q("Rg")}, deci ${q("gad")} = 5/3 ≈ 1,67. Pentru gazele biatomice (azotul, oxigenul, aerul) ${q("gad")} ≈ 1,4.</p>` },
    { t: "fbox", titlu: "ecuației lui Poisson", f: `${q("pg")}${q("Vg")}<sup>${q("gad")}</sup> = const`, q: ["pg", "Vg", "gad"], forme: { pg: `${sb("p", "2")} = ${sb("p", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ</sup>` }, nota: "Folosind pV = νRT se obține și TVᵞ⁻¹ = const: T₂ = T₁(V₁/V₂)ᵞ⁻¹." },
    { t: "fig", id: "t2poisson", cap: "Adiabata pV^γ = const coboară mai abrupt decât izoterma pV = const care trece prin aceeași stare.",
      pts: [
        { x: 30.6, y: 21.4, t: "Starea comună", d: "Prin starea 1 trec o izotermă și o adiabată.", k: ["s"] },
        { x: 70.0, y: 62.9, t: "Izoterma", d: "pV = const: presiunea scade de 2 ori când volumul crește de 2 ori.", k: ["t"] },
        { x: 70.0, y: 80.7, t: "Adiabata", d: "pV^γ = const: presiunea scade de 2^γ ≈ 3,2 ori pentru gazul monoatomic.", k: ["a"] }
      ] },
    { t: "p", h: `La destinderea adiabatică volumul crește, iar temperatura scade, de aceea presiunea scade mai repede decât la destinderea izotermă: adiabata este mai abruptă decât izoterma. Lucrul în transformarea adiabatică este ${q("Lgz")} = ${q("niu")}${q("CMV")}(${sb("T", "1")} − ${sb("T", "2")}) = (${sb("p", "1")}${sb("V", "1")} − ${sb("p", "2")}${sb("V", "2")})/(${q("gad")} − 1).` },
    { t: "p", h: `Încălzirea prin comprimare adiabatică aprinde motorina în motorul Diesel. Răcirea prin destindere adiabatică formează norii: aerul umed care urcă se destinde, se răcește, iar vaporii de apă se condensează.` },
    { t: "ist", img: "img/savant-poisson.webp", sursa: "Litografie din secolul al XIX-lea", titlu: "Siméon Denis Poisson (1781–1840)", h: "Matematician și fizician francez, profesor la Școala Politehnică din Paris. A obținut ecuația transformării adiabatice în 1823 și a lucrat în mecanică, electrostatică și teoria probabilităților; distribuția Poisson din statistică îi poartă numele." },
    { t: "sim", nume: "adiabata" },
    { t: "exemplu", enunt: "Un gaz ideal monoatomic are presiunea de 100&nbsp;kPa și temperatura de 300&nbsp;K. Gazul se destinde adiabatic până la un volum de 2 ori mai mare. Determină presiunea și temperatura finală.",
      seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("V", "2")} = 2${sb("V", "1")}; ${q("gad")} = 5/3`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`],
      pasi: [`${sb("p", "2")} = ${sb("p", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ</sup> = 100 × 2<sup>−5/3</sup>&nbsp;kPa ≈ ${fr("100", "3,175")}&nbsp;kPa ≈ 31,5&nbsp;kPa`, `${sb("T", "2")} = ${sb("T", "1")}(${sb("V", "1")}/${sb("V", "2")})<sup>γ−1</sup> = 300 × 2<sup>−2/3</sup>&nbsp;K ≈ 300 × 0,63&nbsp;K ≈ 189&nbsp;K`], r: `${sb("p", "2")} ≈ 31,5&nbsp;kPa; ${sb("T", "2")} ≈ 189&nbsp;K` },
    { t: "stop", q: "Un gaz se destinde o dată izoterm, a doua oară adiabatic, de la același volum la același volum final. În care caz presiunea finală este mai mică?",
      opt: ["La destinderea izotermă", "La destinderea adiabatică", "Presiunile sunt egale", "Nu se poate spune"], c: 1,
      ex: "La destinderea adiabatică gazul se și răcește, deci presiunea scade mai mult.",
      indiciu: "Gândește-te ce se întâmplă cu temperatura în fiecare caz." },
    { t: "ret", titlu: "Reține", h: `<p>${q("gad")} = ${q("CMp")}/${q("CMV")}: 5/3 pentru gazul monoatomic, 1,4 pentru cel biatomic.</p><p>Ecuația lui Poisson: ${q("pg")}${q("Vg")}<sup>γ</sup> = const; ${q("Tk")}${q("Vg")}<sup>γ−1</sup> = const. Adiabata este mai abruptă decât izoterma.</p>` },
    { t: "marimi", lista: ["gad", "CMp", "CMV", "pg", "Vg"] },
    { t: "concepte", lista: ["indice adiabatic", "ecuația lui Poisson", "adiabata"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este indicele adiabatic γ?", opt: ["Raportul CMp/CMV", "Diferența CMp − CMV", "Produsul pV", "Raportul T₂/T₁"], c: 0, ex: "γ = CMp/CMV = cp/cV." },
    { id: "q2", tip: "comp", text: "Pentru un gaz ideal monoatomic indicele adiabatic este γ = 5/___.", num: true, c: [3], ex: "γ = (5/2)R : (3/2)R = 5/3." },
    { id: "q3", tip: "unic", text: "Cum se scrie ecuația lui Poisson?", opt: ["pV^γ = const", "pV = const", "p/T = const", "V/T = const"], c: 0, ex: "Ecuația transformării adiabatice: pV^γ = const." },
    { id: "q4", tip: "af", text: "Adiabata care trece printr-o stare dată este mai abruptă decât izoterma care trece prin aceeași stare.", c: true, ex: "Adevărat: la destinderea adiabatică presiunea scade și din cauza răcirii." },
    { id: "q5", tip: "unic", text: "Ce se întâmplă cu temperatura gazului la destinderea adiabatică?", opt: ["Scade", "Crește", "Rămâne constantă", "Depinde de presiune"], c: 0, ex: "L = −ΔU > 0, deci energia internă și temperatura scad." },
    { id: "q6", tip: "comp", text: "Pentru aerul (biatomic) indicele adiabatic este aproximativ ___.", num: true, c: [1.4], ex: "Pentru gazele biatomice γ ≈ 1,4." },
    { id: "q7", tip: "af", text: "Formarea norilor se explică prin răcirea aerului la destinderea adiabatică.", c: true, ex: "Adevărat: aerul care urcă se destinde, se răcește și vaporii se condensează." },
    { id: "q8", tip: "unic", text: "Ce relație leagă temperatura și volumul în transformarea adiabatică?", opt: ["TVᵞ⁻¹ = const", "TV = const", "T/V = const", "TV^γ = const"], c: 0, ex: "Din pV^γ = const și pV = νRT rezultă TVᵞ⁻¹ = const." },
    { id: "q9", tip: "pot", text: "Potrivește transformarea cu ecuația ei.", st: ["Izotermă", "Adiabatică", "Izobară", "Izocoră"], dr: ["V/T = const", "pV^γ = const", "p/T = const", "pV = const"], c: [3, 1, 0, 2], ex: "Izotermă: pV; adiabatică: pV^γ; izobară: V/T; izocoră: p/T." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Forțele exterioare efectuează un lucru de 5,49&nbsp;kJ la comprimarea adiabatică a 2&nbsp;mol de heliu. Cu cât crește energia internă și cu cât crește temperatura heliului?",
      cer: [{ l: `Δ${q("Ui")}`, u: "kJ", v: 5.49 }, { l: `Δ${q("Tk")}`, u: "K", v: 220.2 }], indiciu: "Q = 0, deci ΔU = L′.",
      rez: { seDa: [`${q("Lpr")} = 5,49&nbsp;kJ`, `${q("niu")} = 2&nbsp;mol`], si: [`${q("Lpr")} = 5490&nbsp;J`], pasi: [`Δ${q("Ui")} = ${q("Lpr")} = 5,49&nbsp;kJ`, `Δ${q("Tk")} = ${fr(`2Δ${q("Ui")}`, `3${q("niu")}${q("Rg")}`)} = ${fr("10 980", "49,86")}&nbsp;K ≈ 220&nbsp;K`], r: `Δ${q("Ui")} = 5,49&nbsp;kJ; Δ${q("Tk")} ≈ 220&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Determină căldurile specifice ale heliului (M = 0,004&nbsp;kg/mol) la volum constant și la presiune constantă.",
      cer: [{ l: sb("c", "V"), u: "J/(kg·K)", v: 3116 }, { l: sb("c", "p"), u: "J/(kg·K)", v: 5194 }], indiciu: "c = C_M/M.",
      rez: { seDa: [`${q("Mm")} = 0,004&nbsp;kg/mol`, `gaz monoatomic`], si: ["datele sunt în SI"], pasi: [`${sb("c", "V")} = ${fr(`1,5${q("Rg")}`, q("Mm"))} = ${fr("12,465", "0,004")}&nbsp;J/(kg·K) ≈ 3116&nbsp;J/(kg·K)`, `${sb("c", "p")} = ${fr(`2,5${q("Rg")}`, q("Mm"))} = ${fr("20,775", "0,004")}&nbsp;J/(kg·K) ≈ 5194&nbsp;J/(kg·K)`], r: `${sb("c", "V")} ≈ 3,1&nbsp;kJ/(kg·K); ${sb("c", "p")} ≈ 5,2&nbsp;kJ/(kg·K)` } },
    { id: "p3", nivel: 2, text: "Pentru un gaz diferența dintre căldura specifică la presiune constantă și cea la volum constant este de 260&nbsp;J/(kg·K). Ce masă molară are gazul? Ce gaz poate fi?",
      cer: [{ l: q("Mm"), u: "kg/mol", v: 0.032 }], indiciu: "cp − cV = R/M.",
      rez: { seDa: [`${sb("c", "p")} − ${sb("c", "V")} = 260&nbsp;J/(kg·K)`], si: ["datele sunt în SI"], pasi: [`${q("Mm")} = ${fr(q("Rg"), `${sb("c", "p")} − ${sb("c", "V")}`)} = ${fr("8,31", "260")}&nbsp;kg/mol ≈ 0,032&nbsp;kg/mol`, `Gazul este oxigenul O₂`], r: `${q("Mm")} ≈ 0,032&nbsp;kg/mol (oxigen)` } },
    { id: "p4", nivel: 2, text: "Un gaz ideal monoatomic cu presiunea de 100&nbsp;kPa și temperatura de 300&nbsp;K se destinde adiabatic până la un volum de 2 ori mai mare. Determină presiunea și temperatura finală.",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 31.5 }, { l: sb("T", "2"), u: "K", v: 189 }], indiciu: "p₂ = p₁(V₁/V₂)^γ; T₂ = T₁(V₁/V₂)ᵞ⁻¹.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("V", "2")}/${sb("V", "1")} = 2; ${q("gad")} = 5/3`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("p", "2")} = 100 × 2<sup>−5/3</sup>&nbsp;kPa ≈ 31,5&nbsp;kPa`, `${sb("T", "2")} = 300 × 2<sup>−2/3</sup>&nbsp;K ≈ 189&nbsp;K`], r: `${sb("p", "2")} ≈ 31,5&nbsp;kPa; ${sb("T", "2")} ≈ 189&nbsp;K` } },
    { id: "p5", nivel: 3, text: "În cilindrul unui motor Diesel aerul (γ = 1,4) cu temperatura de 300&nbsp;K și presiunea de 100&nbsp;kPa este comprimat adiabatic de 16 ori. Determină temperatura și presiunea aerului la sfârșitul compresiei.",
      cer: [{ l: sb("T", "2"), u: "K", v: 909.4 }, { l: sb("p", "2"), u: "MPa", v: 4.85 }], indiciu: "16^0,4 ≈ 3,03; 16^1,4 ≈ 48,5.",
      rez: { seDa: [`${sb("T", "1")} = 300&nbsp;K; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "1")}/${sb("V", "2")} = 16; ${q("gad")} = 1,4`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("T", "2")} = ${sb("T", "1")} · 16<sup>0,4</sup> ≈ 300 × 3,03&nbsp;K ≈ 909&nbsp;K`, `${sb("p", "2")} = ${sb("p", "1")} · 16<sup>1,4</sup> ≈ 10<sup>5</sup> × 48,5&nbsp;Pa ≈ 4,85&nbsp;MPa`], r: `${sb("T", "2")} ≈ 909&nbsp;K; ${sb("p", "2")} ≈ 4,85&nbsp;MPa` } },
    { id: "p6", nivel: 3, text: "Un gaz ideal monoatomic ocupă 2&nbsp;L la presiunea de 100&nbsp;kPa. Gazul se destinde adiabatic până la 4&nbsp;L. Ce lucru efectuează gazul?",
      cer: [{ l: q("Lgz"), u: "J", v: 111 }], indiciu: "Calculează p₂, apoi L = (p₁V₁ − p₂V₂)/(γ − 1).",
      rez: { seDa: [`${sb("V", "1")} = 2&nbsp;L; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "2")} = 4&nbsp;L; ${q("gad")} = 5/3`], si: [`${sb("V", "1")} = ${s("2", -3, "m³")}; ${sb("V", "2")} = ${s("4", -3, "m³")}; ${sb("p", "1")} = ${s("1", 5, "Pa")}`], pasi: [`${sb("p", "2")} = ${sb("p", "1")} · 2<sup>−5/3</sup> ≈ 31,5&nbsp;kPa`, `${sb("p", "1")}${sb("V", "1")} = 200&nbsp;J; ${sb("p", "2")}${sb("V", "2")} ≈ 126&nbsp;J`, `${q("Lgz")} = ${fr("200 − 126", "2/3")}&nbsp;J ≈ 111&nbsp;J`], r: `${q("Lgz")} ≈ 111&nbsp;J` } }
  ]
};

/* ===================== 2.10 (e) ===================== */
T["2-10"] = {
  intro: "Frigiderul din bucătărie scoate căldura din interiorul lui rece și o dă aerului din cameră, care este mai cald. De la sine căldura nu trece niciodată așa. Afli cum lucrează mașinile frigorifice și pompele de căldură și cât de eficiente pot fi.",
  invata: [
    { t: "p", h: `Dacă ciclul unui motor termic este parcurs în sens invers, corpul de lucru primește căldura ${q("Q2t")} de la corpul rece, primește lucrul ${q("Lpr")} de la forțele exterioare și cedează corpului cald căldura ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}. Un astfel de dispozitiv se numește <b>mașină frigorifică</b>.` },
    { t: "fig", id: "t2frigider", cap: "Schema mașinii frigorifice: lucrul L′ al compresorului transportă căldura Q₂ de la corpul rece la corpul cald.",
      pts: [
        { x: 50.0, y: 13.0, t: "Corpul cald (camera)", d: "Are temperatura T₁ și primește căldura Q₁ = Q₂ + L′.", k: ["c"] },
        { x: 50.0, y: 50.0, t: "Agentul frigorific", d: "Un lichid ușor volatil care se vaporizează în interiorul frigiderului și se condensează în grila din spate.", k: ["a"] },
        { x: 16.0, y: 50.0, t: "Lucrul compresorului", d: "Compresorul acționat de motorul electric efectuează lucrul L′.", k: ["l"] },
        { x: 50.0, y: 87.0, t: "Corpul rece (camera frigiderului)", d: "Are temperatura T₂ < T₁. De la el agentul preia căldura Q₂.", k: ["r"] }
      ] },
    { t: "def", titlu: "Frigiderul cu compresor", h: `<p>Agentul frigorific este un lichid care fierbe la temperatură joasă. În <b>vaporizatorul</b> din interiorul frigiderului el se vaporizează și preia căldura ${q("Q2t")} de la alimente. <b>Compresorul</b> comprimă vaporii, care se încălzesc. În <b>condensatorul</b> (grila din spate) vaporii se condensează și cedează aerului din cameră căldura ${q("Q1t")}. Lichidul trece apoi printr-un tub îngust înapoi în vaporizator, iar ciclul se repetă.</p>` },
    { t: "fbox", titlu: "coeficientului frigorific", f: `${q("epf")} = ${fr(q("Q2t"), q("Lpr"))}`, q: ["epf", "Q2t", "Lpr"], forme: { Lpr: `${q("Lpr")} = ${fr(q("Q2t"), q("epf"))}`, Q2t: `${q("Q2t")} = ${q("epf")}${q("Lpr")}` }, nota: "Coeficientul frigorific poate fi mai mare decât 1: frigiderul scoate din interior mai multă căldură decât energia electrică consumată." },
    { t: "p", h: `Pentru mașina frigorifică ideală (ciclul Carnot parcurs invers) ${q("epf")}<sub>max</sub> = ${q("T2t")}/(${q("T1t")} − ${q("T2t")}). Cu cât diferența de temperatură este mai mică, cu atât frigiderul lucrează mai eficient; de aceea frigiderul nu se pune lângă aragaz sau calorifer.` },
    { t: "def", titlu: "Pompa de căldură", h: `<p>Aceeași mașină poate încălzi o casă: ea preia căldura ${q("Q2t")} din aerul de afară, din sol sau din apă și cedează locuinței căldura ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}. Eficiența ei se apreciază prin raportul ${q("Q1t")}/${q("Lpr")}, care pentru pompa ideală este ${q("T1t")}/(${q("T1t")} − ${q("T2t")}). O pompă de căldură dă locuinței de 3–5 ori mai multă căldură decât energia electrică pe care o consumă.</p>` },
    { t: "sim", nume: "frigider" },
    { t: "exemplu", enunt: "Compresorul unui frigider efectuează un lucru de 290&nbsp;J, iar din camera frigiderului se preiau 870&nbsp;J. Care este coeficientul frigorific și ce căldură primește aerul din cameră?",
      seDa: [`${q("Lpr")} = 290&nbsp;J`, `${q("Q2t")} = 870&nbsp;J`], si: ["datele sunt în SI"],
      pasi: [`${q("epf")} = ${fr("870", "290")} = 3 = 300&nbsp;%`, `${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")} = 1160&nbsp;J`], r: `${q("epf")} = 3; ${q("Q1t")} = 1160&nbsp;J` },
    { t: "stop", q: "O bucătărie se încălzește sau se răcește dacă lăsăm frigiderul în funcțiune cu ușa deschisă?",
      opt: ["Se răcește", "Se încălzește", "Temperatura nu se schimbă", "Depinde de anotimp"], c: 1,
      ex: "Frigiderul cedează camerei Q₁ = Q₂ + L′: căldura scoasă din cameră se întoarce în ea, plus lucrul compresorului.",
      indiciu: "Compară căldura luată din cameră cu cea dată camerei." },
    { t: "ret", titlu: "Reține", h: `<p>Mașina frigorifică: ${q("Q1t")} = ${q("Q2t")} + ${q("Lpr")}; ${q("epf")} = ${q("Q2t")}/${q("Lpr")}; ideal ${q("epf")} = ${q("T2t")}/(${q("T1t")} − ${q("T2t")}).</p><p>Pompa de căldură încălzește locuința cu căldură luată din mediul rece.</p>` },
    { t: "marimi", lista: ["epf", "Q1t", "Q2t", "Lpr"] },
    { t: "concepte", lista: ["mașină frigorifică", "vaporizatorul", "Compresorul", "condensatorul", "Pompa de căldură"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce face mașina frigorifică?", opt: ["Transportă căldură de la un corp rece la unul cald folosind lucrul forțelor exterioare", "Transformă căldura în lucru", "Produce frig din nimic", "Răcește aerul fără consum de energie"], c: 0, ex: "Q₁ = Q₂ + L′: fără lucru căldura nu trece de la rece la cald." },
    { id: "q2", tip: "comp", text: "Un frigider preia 600&nbsp;J din cameră când compresorul efectuează 200&nbsp;J. Coeficientul frigorific este ___.", num: true, c: [3], ex: "ε = 600/200 = 3." },
    { id: "q3", tip: "af", text: "Coeficientul frigorific nu poate fi mai mare decât 1.", c: false, ex: "Fals. ε = Q₂/L′ poate fi mai mare decât 1." },
    { id: "q4", tip: "unic", text: "Unde cedează frigiderul căldura scoasă din interior?", opt: ["Aerului din cameră, prin grila din spate", "Alimentelor", "Rețelei electrice", "Nicăieri, căldura dispare"], c: 0, ex: "În condensatorul din spate agentul frigorific cedează căldura aerului din cameră." },
    { id: "q5", tip: "comp", text: "Un frigider cu ε = 4 preia 2000&nbsp;J din interior. Lucrul compresorului este de ___ J.", num: true, c: [500], ex: "L′ = Q₂/ε = 500 J." },
    { id: "q6", tip: "af", text: "Pompa de căldură poate da locuinței mai multă căldură decât energia electrică pe care o consumă.", c: true, ex: "Adevărat: Q₁ = Q₂ + L′ > L′." },
    { id: "q7", tip: "unic", text: "De ce frigiderul nu se pune lângă calorifer?", opt: ["Crește diferența de temperatură și scade eficiența", "Caloriferul strică compresorul", "Agentul frigorific îngheață", "Frigiderul se descarcă electric"], c: 0, ex: "ε_max = T₂/(T₁ − T₂) scade când T₁ crește." },
    { id: "q8", tip: "comp", text: "Un frigider preia 870&nbsp;J din interior, iar compresorul efectuează 290&nbsp;J. Camera primește ___ J.", num: true, c: [1160], ex: "Q₁ = 870 + 290 = 1160 J." },
    { id: "q9", tip: "pot", text: "Potrivește partea frigiderului cu rolul ei.", st: ["Vaporizatorul", "Compresorul", "Condensatorul", "Tubul îngust"], dr: ["Comprimă vaporii agentului", "Agentul se condensează și cedează căldură camerei", "Agentul se vaporizează și preia căldură din interior", "Readuce lichidul în vaporizator la presiune joasă"], c: [2, 0, 1, 3], ex: "Vaporizare în interior, comprimare, condensare în spate, apoi lichidul revine." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Compresorul unui frigider efectuează un lucru de 200&nbsp;J, iar din interior se preiau 600&nbsp;J. Determină coeficientul frigorific și căldura cedată camerei.",
      cer: [{ l: q("epf"), u: "", v: 3 }, { l: q("Q1t"), u: "J", v: 800 }], indiciu: "ε = Q₂/L′; Q₁ = Q₂ + L′.",
      rez: { seDa: [`${q("Lpr")} = 200&nbsp;J`, `${q("Q2t")} = 600&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${q("epf")} = ${fr("600", "200")} = 3`, `${q("Q1t")} = 600 + 200 = 800&nbsp;J`], r: `${q("epf")} = 3; ${q("Q1t")} = 800&nbsp;J` } },
    { id: "p2", nivel: 1, text: "Un frigider are coeficientul frigorific 4. Ce căldură preia el din interior când compresorul efectuează un lucru de 500&nbsp;J?",
      cer: [{ l: q("Q2t"), u: "J", v: 2000 }], indiciu: "Q₂ = εL′.",
      rez: { seDa: [`${q("epf")} = 4`, `${q("Lpr")} = 500&nbsp;J`], si: ["datele sunt în SI"], pasi: [`${q("Q2t")} = ${q("epf")}${q("Lpr")} = 4 × 500&nbsp;J = 2000&nbsp;J`], r: `${q("Q2t")} = 2000&nbsp;J` } },
    { id: "p3", nivel: 2, text: "În congelatorul unui frigider ideal temperatura este de −18&nbsp;°C, iar în cameră de 30&nbsp;°C. Care este coeficientul frigorific maxim?",
      cer: [{ l: q("epf"), u: "", v: 5.31 }], indiciu: "ε = T₂/(T₁ − T₂), cu temperaturile în kelvini.",
      rez: { seDa: [`${sb("t", "2")} = −18&nbsp;°C; ${sb("t", "1")} = 30&nbsp;°C`], si: [`${q("T2t")} = 255&nbsp;K; ${q("T1t")} = 303&nbsp;K`], pasi: [`${q("epf")} = ${fr("255", "303 − 255")} = ${fr("255", "48")} ≈ 5,3`], r: `${q("epf")} ≈ 5,3` } },
    { id: "p4", nivel: 2, text: "Compresorul unui frigider are puterea de 100&nbsp;W, iar coeficientul frigorific este 3. Ce căldură scoate frigiderul din interior într-o oră și ce căldură cedează camerei?",
      cer: [{ l: q("Q2t"), u: "MJ", v: 1.08 }, { l: q("Q1t"), u: "MJ", v: 1.44 }], indiciu: "L′ = Pt; Q₂ = εL′.",
      rez: { seDa: [`<i>P</i> = 100&nbsp;W; ${q("epf")} = 3`, `<i>t</i> = 1&nbsp;h`], si: [`<i>t</i> = 3600&nbsp;s`], pasi: [`${q("Lpr")} = <i>Pt</i> = 360&nbsp;000&nbsp;J`, `${q("Q2t")} = 3 × 360&nbsp;000&nbsp;J = 1,08&nbsp;MJ`, `${q("Q1t")} = 1,08 + 0,36 = 1,44&nbsp;MJ`], r: `${q("Q2t")} = 1,08&nbsp;MJ; ${q("Q1t")} = 1,44&nbsp;MJ` } },
    { id: "p5", nivel: 3, text: "O pompă de căldură ideală încălzește o casă la 25&nbsp;°C, preluând căldură din aerul de afară cu temperatura de 0&nbsp;°C. Ce lucru trebuie să efectueze compresorul pentru ca locuința să primească 36&nbsp;MJ de căldură?",
      cer: [{ l: q("Lpr"), u: "MJ", v: 3.02 }], indiciu: "Q₁/L′ = T₁/(T₁ − T₂).",
      rez: { seDa: [`${sb("t", "1")} = 25&nbsp;°C; ${sb("t", "2")} = 0&nbsp;°C`, `${q("Q1t")} = 36&nbsp;MJ`], si: [`${q("T1t")} = 298&nbsp;K; ${q("T2t")} = 273&nbsp;K`], pasi: [`${fr(q("Q1t"), q("Lpr"))} = ${fr("298", "25")} ≈ 11,92`, `${q("Lpr")} = ${fr("36", "11,92")}&nbsp;MJ ≈ 3,02&nbsp;MJ`], r: `${q("Lpr")} ≈ 3&nbsp;MJ` } },
    { id: "p6", nivel: 3, text: "Într-un frigider cu coeficientul frigorific 4 se transformă în gheață 1&nbsp;kg de apă cu temperatura de 0&nbsp;°C. Ce lucru efectuează compresorul și ce căldură primește camera? (λ = 334&nbsp;kJ/kg.)",
      cer: [{ l: q("Lpr"), u: "kJ", v: 83.5 }, { l: q("Q1t"), u: "kJ", v: 417.5 }], indiciu: "Căldura scoasă din apă este Q₂ = mλ.",
      rez: { seDa: [`${q("epf")} = 4`, `${q("m")} = 1&nbsp;kg; ${q("lamT")} = 334&nbsp;kJ/kg`], si: [`${q("lamT")} = ${s("3,34", 5, "J/kg")}`], pasi: [`${q("Q2t")} = ${q("m")}${q("lamT")} = 334&nbsp;kJ`, `${q("Lpr")} = ${fr("334", "4")}&nbsp;kJ = 83,5&nbsp;kJ`, `${q("Q1t")} = 334 + 83,5 = 417,5&nbsp;kJ`], r: `${q("Lpr")} = 83,5&nbsp;kJ; ${q("Q1t")} = 417,5&nbsp;kJ` } }
  ]
};

/* ===================== 2.11 (e) ===================== */
T["2-11"] = {
  intro: "Ceaiul fierbinte lăsat pe masă se răcește, dar un ceai rece nu se încălzește niciodată singur luând căldură din aerul camerei. Principiul întâi nu interzice al doilea proces. Afli legea care stabilește sensul în care decurg procesele din natură.",
  invata: [
    { t: "p", h: `Principiul întâi al termodinamicii arată doar că energia se conservă. El nu spune în ce sens decurg procesele. Experiența arată însă că multe procese decurg de la sine doar într-un singur sens: căldura trece de la corpul cald la cel rece, gazul umple tot vasul, pendulul oprit de frecare nu reîncepe să oscileze singur.` },
    { t: "def", titlu: "Procese reversibile și ireversibile", h: `<p>Un proces se numește <b>reversibil</b> dacă poate decurge și în sens invers, trecând prin aceleași stări intermediare, fără schimbări în corpurile din jur. Procesele care nu au această proprietate se numesc <b>ireversibile</b>. Toate procesele reale în care există frecare, schimb de căldură la diferențe finite de temperatură sau difuzie sunt ireversibile.</p>` },
    { t: "fig", id: "t2ireversibil", cap: "Căldura trece de la sine numai de la corpul cald la corpul rece; în sens invers ea trece doar cu ajutorul lucrului exterior.",
      pts: [
        { x: 18.0, y: 40.0, t: "Corpul cald", d: "Are temperatura mai mare; cedează căldură până la egalarea temperaturilor.", k: ["c"] },
        { x: 82.0, y: 40.0, t: "Corpul rece", d: "Primește căldură și se încălzește.", k: ["r"] },
        { x: 50.0, y: 28.0, t: "Sensul natural", d: "De la cald la rece căldura trece de la sine.", k: ["n"] },
        { x: 50.0, y: 74.0, t: "Sensul invers", d: "De la rece la cald căldura trece doar într-o mașină frigorifică, pe seama lucrului exterior.", k: ["i"] }
      ] },
    { t: "def", titlu: "Principiul al doilea al termodinamicii", h: `<p><b>Formularea lui Clausius:</b> căldura nu poate trece de la sine de la un corp mai rece la un corp mai cald.</p><p><b>Formularea lui Thomson (lord Kelvin):</b> nu este posibil un proces ciclic al cărui unic rezultat să fie transformarea în lucru a căldurii primite de la un singur corp (fără cedarea unei părți din căldură unui corp mai rece).</p><p>Cele două formulări sunt echivalente: dacă una ar fi încălcată, s-ar încălca și cealaltă.</p>` },
    { t: "p", h: `Un motor care ar transforma în lucru toată căldura luată, de exemplu, din apa oceanului, fără răcitor, s-ar numi <b>perpetuum mobile de speța a doua</b>. El nu ar încălca legea conservării energiei, dar este imposibil conform principiului al doilea. De aceea orice motor termic are nevoie de un răcitor, iar randamentul lui este mai mic decât 1 și nu poate depăși randamentul Carnot.` },
    { t: "ist", imgs: [["img/savant-clausius.webp", "Rudolf Clausius"], ["img/savant-kelvin.webp", "William Thomson, lord Kelvin"]], titlu: "Rudolf Clausius (1822–1888) și William Thomson, lord Kelvin (1824–1907)", h: "Fizicianul german Rudolf Clausius a formulat principiul al doilea în 1850 și a introdus mărimea numită entropie. Fizicianul britanic William Thomson, devenit lord Kelvin, a dat o formulare echivalentă în 1851 și a introdus scara absolută a temperaturilor, care îi poartă numele." },
    { t: "exemplu", enunt: "Un inventator afirmă că motorul lui primește 2&nbsp;kJ de la un încălzitor cu temperatura de 500&nbsp;K și cedează 1,2&nbsp;kJ unui răcitor cu temperatura de 350&nbsp;K. Este posibil un astfel de motor?",
      seDa: [`${q("Q1t")} = 2&nbsp;kJ; ${q("T1t")} = 500&nbsp;K`, `${q("Q2t")} = 1,2&nbsp;kJ; ${q("T2t")} = 350&nbsp;K`], si: ["raportul căldurilor nu cere transformări"],
      pasi: [`Randamentul declarat: ${q("etm")} = ${fr("2 − 1,2", "2")} = 0,4 = 40&nbsp;%`, `Randamentul maxim: ${sb("η", "max")} = 1 − ${fr("350", "500")} = 0,3 = 30&nbsp;%`, `40&nbsp;% > 30&nbsp;%, deci motorul ar încălca principiul al doilea`], r: `motorul este imposibil` },
    { t: "stop", q: "Care dintre procese ar încălca principiul al doilea al termodinamicii, dar nu și principiul întâi?",
      opt: ["Un ceai rece care se încălzește singur luând căldură din aerul mai rece al camerei", "Un ceai fierbinte care se răcește", "Gheața care se topește într-o cameră caldă", "Un gaz care se răcește la destinderea adiabatică"], c: 0,
      ex: "Energia s-ar conserva, dar căldura ar trece de la sine de la un corp mai rece la unul mai cald.",
      indiciu: "Caută procesul în care căldura ar trece de la sine de la rece la cald." },
    { t: "ret", titlu: "Reține", h: `<p>Procesele reale sunt ireversibile. Căldura nu trece de la sine de la un corp mai rece la unul mai cald (Clausius). Nu se poate transforma în lucru toată căldura luată de la un singur corp (Thomson).</p><p>Perpetuum mobile de speța a doua este imposibil; ${q("etm")} ≤ 1 − ${q("T2t")}/${q("T1t")}.</p>` },
    { t: "marimi", lista: ["etm", "T1t", "T2t"] },
    { t: "concepte", lista: ["reversibil", "ireversibile", "Formularea lui Clausius", "Formularea lui Thomson", "perpetuum mobile de speța a doua"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce afirmă formularea lui Clausius a principiului al doilea?", opt: ["Căldura nu trece de la sine de la un corp mai rece la unul mai cald", "Energia se conservă", "Căldura se transformă integral în lucru", "Temperatura nu poate scădea"], c: 0, ex: "Căldura trece de la sine numai de la cald la rece." },
    { id: "q2", tip: "af", text: "Perpetuum mobile de speța a doua ar încălca legea conservării energiei.", c: false, ex: "Fals. El nu încalcă principiul întâi, ci principiul al doilea." },
    { id: "q3", tip: "unic", text: "Ce proces este ireversibil?", opt: ["Răcirea unui ceai fierbinte în cameră", "Oscilațiile unui pendul fără frecare", "Comprimarea izotermă foarte lentă a unui gaz ideal", "Mișcarea unui corp fără frecare"], c: 0, ex: "Schimbul de căldură la diferențe finite de temperatură este ireversibil." },
    { id: "q4", tip: "comp", text: "Un motor lucrează între 400&nbsp;K și 300&nbsp;K. Randamentul lui nu poate depăși ___ %.", num: true, c: [25], ex: "η_max = 1 − 300/400 = 25 %." },
    { id: "q5", tip: "af", text: "Formulările lui Clausius și Thomson ale principiului al doilea sunt echivalente.", c: true, ex: "Adevărat: încălcarea uneia ar duce la încălcarea celeilalte." },
    { id: "q6", tip: "unic", text: "De ce orice motor termic are nevoie de un răcitor?", opt: ["Conform principiului al doilea nu se poate transforma în lucru toată căldura luată de la un singur corp", "Ca să nu se topească", "Ca să consume mai puțin combustibil", "Pentru că legea conservării energiei o cere"], c: 0, ex: "Formularea lui Thomson cere cedarea unei părți din căldură unui corp mai rece." },
    { id: "q7", tip: "comp", text: "Un motor ideal primește 10&nbsp;kJ de la un încălzitor cu 600&nbsp;K și are răcitorul la 300&nbsp;K. Lucrul maxim pe ciclu este de ___ kJ.", num: true, c: [5], ex: "η_max = 0,5; L_max = 5 kJ." },
    { id: "q8", tip: "mult", text: "Care procese decurg de la sine numai într-un singur sens?", opt: ["Trecerea căldurii de la corpul cald la cel rece", "Difuzia unui gaz în tot vasul", "Oprirea unui corp prin frecare", "Mișcarea Lunii fără frecare"], c: [0, 1, 2], ex: "Procesele cu schimb de căldură, difuzie și frecare sunt ireversibile." },
    { id: "q9", tip: "pot", text: "Potrivește afirmația cu legea sau noțiunea.", st: ["Energia se conservă", "Căldura nu trece de la sine de la rece la cald", "Motor fără răcitor", "Randamentul maxim"], dr: ["Perpetuum mobile de speța a doua", "Principiul întâi", "1 − T₂/T₁", "Principiul al doilea"], c: [1, 3, 0, 2], ex: "Principiul întâi: conservarea energiei; al doilea: sensul proceselor; limita: randamentul Carnot." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un motor lucrează între un încălzitor cu 400&nbsp;K și un răcitor cu 300&nbsp;K. Care este randamentul maxim posibil?",
      cer: [{ l: sb("η", "max"), u: "%", v: 25 }], indiciu: "η_max = 1 − T₂/T₁.",
      rez: { seDa: [`${q("T1t")} = 400&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["temperaturile sunt în K"], pasi: [`${sb("η", "max")} = 1 − ${fr("300", "400")} = 0,25 = 25&nbsp;%`], r: `${sb("η", "max")} = 25&nbsp;%` } },
    { id: "p2", nivel: 1, text: "Un motor primește 10&nbsp;kJ de la un încălzitor cu 600&nbsp;K și are răcitorul la 300&nbsp;K. Ce lucru maxim poate efectua?",
      cer: [{ l: sb("L", "max"), u: "kJ", v: 5 }], indiciu: "L_max = η_max · Q₁.",
      rez: { seDa: [`${q("Q1t")} = 10&nbsp;kJ`, `${q("T1t")} = 600&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["temperaturile sunt în K"], pasi: [`${sb("η", "max")} = 1 − ${fr("300", "600")} = 0,5`, `${sb("L", "max")} = 0,5 × 10&nbsp;kJ = 5&nbsp;kJ`], r: `${sb("L", "max")} = 5&nbsp;kJ` } },
    { id: "p3", nivel: 2, text: "Un inventator afirmă că motorul lui primește 2&nbsp;kJ de la un încălzitor cu 500&nbsp;K și cedează 1,2&nbsp;kJ unui răcitor cu 350&nbsp;K. Calculează randamentul declarat și randamentul maxim. Este posibil motorul?",
      cer: [{ l: q("etm"), u: "%", v: 40 }, { l: sb("η", "max"), u: "%", v: 30 }], indiciu: "Compară randamentul declarat cu cel al motorului Carnot.",
      rez: { seDa: [`${q("Q1t")} = 2&nbsp;kJ; ${q("Q2t")} = 1,2&nbsp;kJ`, `${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 350&nbsp;K`], si: ["raportul căldurilor nu cere transformări"], pasi: [`${q("etm")} = ${fr("0,8", "2")} = 40&nbsp;%`, `${sb("η", "max")} = 1 − 0,7 = 30&nbsp;%`, `40&nbsp;% > 30&nbsp;%: motorul este imposibil`], r: `${q("etm")} = 40&nbsp;%; ${sb("η", "max")} = 30&nbsp;%; imposibil` } },
    { id: "p4", nivel: 2, text: "Un motor primește 8&nbsp;kJ de la un încălzitor cu 800&nbsp;K și are răcitorul la 300&nbsp;K. Ce căldură minimă trebuie să cedeze răcitorului?",
      cer: [{ l: sb("Q", "2 min"), u: "kJ", v: 3 }], indiciu: "Q₂ minimă corespunde motorului ideal: Q₂/Q₁ = T₂/T₁.",
      rez: { seDa: [`${q("Q1t")} = 8&nbsp;kJ`, `${q("T1t")} = 800&nbsp;K; ${q("T2t")} = 300&nbsp;K`], si: ["temperaturile sunt în K"], pasi: [`${sb("Q", "2 min")} = ${q("Q1t")}${fr(q("T2t"), q("T1t"))} = 8 × ${fr("300", "800")}&nbsp;kJ = 3&nbsp;kJ`], r: `${sb("Q", "2 min")} = 3&nbsp;kJ` } },
    { id: "p5", nivel: 3, text: "Randamentul unui motor real este de 30&nbsp;%, adică 60&nbsp;% din randamentul motorului ideal care lucrează între aceleași temperaturi. Răcitorul are 300&nbsp;K. Ce temperatură are încălzitorul?",
      cer: [{ l: q("T1t"), u: "K", v: 600 }], indiciu: "η_max = 0,30 : 0,60.",
      rez: { seDa: [`${q("etm")} = 30&nbsp;%`, `${q("etm")} = 0,6${sb("η", "max")}`, `${q("T2t")} = 300&nbsp;K`], si: [`${q("etm")} = 0,3`], pasi: [`${sb("η", "max")} = ${fr("0,3", "0,6")} = 0,5`, `${q("T1t")} = ${fr("300", "1 − 0,5")}&nbsp;K = 600&nbsp;K`], r: `${q("T1t")} = 600&nbsp;K` } },
    { id: "p6", nivel: 3, text: "O mașină frigorifică scoate 1&nbsp;MJ de căldură dintr-o cameră frigorifică cu 250&nbsp;K și o cedează aerului cu 300&nbsp;K. Ce lucru minim trebuie să efectueze compresorul?",
      cer: [{ l: sb("L′", "min"), u: "kJ", v: 200 }], indiciu: "Pentru mașina ideală L′ = Q₂(T₁ − T₂)/T₂.",
      rez: { seDa: [`${q("Q2t")} = 1&nbsp;MJ`, `${q("T2t")} = 250&nbsp;K; ${q("T1t")} = 300&nbsp;K`], si: [`${q("Q2t")} = ${s("1", 6, "J")}`], pasi: [`${sb("L′", "min")} = ${q("Q2t")}${fr(`${q("T1t")} − ${q("T2t")}`, q("T2t"))} = 10<sup>6</sup> × ${fr("50", "250")}&nbsp;J = ${s("2", 5, "J")}`], r: `${sb("L′", "min")} = 200&nbsp;kJ` } }
  ]
};

/* ===================== Lucrarea de laborator (profilul real) ===================== */
P["c2-lab1"] = {
  tip: "lab", cap: "c2", profil: "real", lab: "labTopire", titlu: "Lucrare de laborator. Determinarea căldurii latente specifice de topire a gheții",
  scop: "Determinarea căldurii latente specifice de topire a gheții cu ajutorul unui calorimetru cu apă caldă.",
  teorie: `<p>În vasul calorimetrului, aflat la temperatura camerei ${sb("t", "2")}, se toarnă apă caldă cu masa ${sb("m", "1")} și temperatura ${sb("t", "1")}. Apoi se adaugă bucățele de gheață la ${sb("t", "0")} = 0&nbsp;°C. Gheața se topește, iar apa obținută se încălzește până la temperatura amestecului. Se adaugă gheață până când temperatura amestecului devine egală cu temperatura camerei ${sb("t", "2")}. Atunci calorimetrul revine la temperatura lui inițială și nu mai schimbă căldură cu apa, iar ecuația calorimetrică devine:</p>
    <p style="text-align:center">${sb("m", "2")}${q("lamT")} + ${sb("m", "2")}<i>c</i>(${sb("t", "2")} − ${sb("t", "0")}) = ${sb("m", "1")}<i>c</i>(${sb("t", "1")} − ${sb("t", "2")})</p>
    <p>Cu ${sb("t", "0")} = 0&nbsp;°C rezultă</p>
    <p style="text-align:center">${q("lamT")} = <i>c</i>[${fr(sb("m", "1"), sb("m", "2"))}(${sb("t", "1")} − ${sb("t", "2")}) − ${sb("t", "2")}]</p>
    <p>Masa gheții topite ${sb("m", "2")} = ρΔ<i>V</i> se află din creșterea volumului de apă din paharul gradat. Se iau <i>c</i> = 4,19&nbsp;kJ/(kg·K) și ${sb("λ", "tab")} = 330&nbsp;kJ/kg; eroarea absolută Δλ = |λ − ${sb("λ", "tab")}|, iar cea relativă ε = Δλ/${sb("λ", "tab")} · 100&nbsp;%.</p>
    <p><b>Aparate și materiale:</b> calorimetru, termometru, pahar gradat, vas cu apă caldă (cu 30–40&nbsp;°C mai caldă decât aerul din clasă), bucățele de gheață la 0&nbsp;°C, hârtie de filtru.</p>
    <p><b>Întrebări:</b> 1. De ce, în această lucrare, nu se ia în considerare schimbul de căldură cu calorimetrul? 2. De ce bucățelele de gheață se șterg cu hârtie de filtru? 3. De ce cresc erorile dacă etapele lucrării se fac prea repede?</p>`
};

/* ===================== Rezumatul ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Rezumatul capitolului II",
  cartonase: [
    ["Energia internă", `Suma energiilor cinetice ale moleculelor și a energiilor lor potențiale de interacțiune. Gazul ideal monoatomic: ${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")}; depinde doar de temperatură. ΔU nu depinde de drum.`],
    ["Lucrul gazului", `La presiune constantă ${q("Lgz")} = ${q("pg")}Δ${q("Vg")}; în general, aria de sub graficul p(V). La destindere L > 0, la comprimare L < 0. Lucrul depinde de drum; pe ciclu este aria închisă.`],
    ["Cantitatea de căldură", `Energia transmisă fără lucru, prin schimb de căldură. ${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")} = ${q("niu")}${q("CM")}Δ${q("Tk")} = ${q("Cc")}Δ${q("Tk")}. Topire: ${q("m")}${q("lamT")}; vaporizare: ${q("m")}${q("lamV")}.`],
    ["Principiul întâi", `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}. Izocoră: Q = ΔU; izotermă: Q = L; izobară: Q = ΔU + L. ${q("CMV")} = (3/2)R; ${q("CMp")} = ${q("CMV")} + ${q("Rg")} (Mayer).`],
    ["Profilul real: adiabata și calorimetria", `Adiabatic: Q = 0, L = −ΔU; la comprimare gazul se încălzește. Ecuația calorimetrică: ${sb("Q", "prim")} = |${sb("Q", "ced")}|.`],
    ["Motoarele termice", `Încălzitor, corp de lucru, răcitor. ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")}; ${q("etm")} = ${q("Lgz")}/${q("Q1t")} < 1; ${q("Q1t")} = ${q("m")}${q("qcb")}.`],
    ["Ciclul Carnot", `Două izoterme și două adiabate. ${sb("η", "max")} = 1 − ${q("T2t")}/${q("T1t")} (în K). Niciun motor nu depășește acest randament.`],
    ["Motoarele și mediul", "Poluare termică (căldura Q₂), poluare chimică (CO₂, CO, oxizi de azot și de sulf), efect de seră intensificat. Soluții: randament mai mare, catalizatoare, energie regenerabilă, economie."],
    ["Extindere", `Poisson: ${q("pg")}${q("Vg")}<sup>γ</sup> = const, γ = 5/3 (monoatomic). Frigiderul: ${q("epf")} = ${q("Q2t")}/${q("Lpr")}. Principiul al doilea: căldura nu trece de la sine de la rece la cald.`]
  ],
  formule: [
    ["Energia internă", `${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")}`, "J"],
    ["Lucrul la presiune constantă", `${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = ${q("niu")}${q("Rg")}Δ${q("Tk")}`, "J"],
    ["Cantitatea de căldură", `${q("Qc")} = ${q("m")}${q("cs")}Δ${q("Tk")}`, "J"],
    ["Principiul întâi", `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")}`, "J"],
    ["Relația lui Mayer", `${q("CMp")} = ${q("CMV")} + ${q("Rg")}`, "J/(mol·K)"],
    ["Randamentul", `${q("etm")} = ${fr(`${q("Q1t")} − ${q("Q2t")}`, q("Q1t"))}`, "—"],
    ["Randamentul Carnot", `${sb("η", "max")} = 1 − ${fr(q("T2t"), q("T1t"))}`, "—"],
    ["Căldura din combustibil", `${q("Q1t")} = ${q("m")}${q("qcb")}`, "J"]
  ],
  obiective: [
    "Pot explica ce este energia internă și pot calcula energia internă a gazului ideal monoatomic.",
    "Pot calcula lucrul gazului la presiune constantă și îl pot afla ca arie pe graficul p(V).",
    "Pot calcula cantitatea de căldură la încălzire, topire și vaporizare.",
    "Pot aplica principiul întâi al termodinamicii la transformările simple ale gazului ideal.",
    "Profilul real: pot explica transformarea adiabatică și pot rezolva probleme cu ecuația calorimetrică.",
    "Pot explica funcționarea motoarelor termice și pot calcula randamentul lor.",
    "Pot calcula randamentul motorului ideal Carnot și pot explica de ce el este maxim.",
    "Pot argumenta influența motoarelor termice asupra mediului și măsurile de protecție.",
    "Extindere: pot aplica ecuația lui Poisson, pot calcula coeficientul frigorific și pot enunța principiul al doilea."
  ],
  exemple: [
    { niv: "usor", text: "Ce energie internă au 3&nbsp;mol de heliu la 400&nbsp;K?",
      rez: { seDa: [`${q("niu")} = 3&nbsp;mol`, `${q("Tk")} = 400&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1,5 × 3 × 8,31 × 400&nbsp;J ≈ 14&nbsp;958&nbsp;J`], r: `${q("Ui")} ≈ 15&nbsp;kJ` } },
    { niv: "usor", text: "Un motor primește într-un ciclu 4&nbsp;kJ și cedează 3&nbsp;kJ. Care este randamentul lui?",
      rez: { seDa: [`${q("Q1t")} = 4&nbsp;kJ`, `${q("Q2t")} = 3&nbsp;kJ`], si: ["raportul nu cere transformări"], pasi: [`${q("etm")} = ${fr("4 − 3", "4")} = 0,25 = 25&nbsp;%`], r: `${q("etm")} = 25&nbsp;%` } },
    { niv: "mediu", text: "La încălzirea izobară la 200&nbsp;kPa volumul unui gaz a crescut cu 3&nbsp;L, iar energia lui internă cu 900&nbsp;J. Ce căldură a primit gazul?",
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `Δ${q("Vg")} = 3&nbsp;L`, `Δ${q("Ui")} = 900&nbsp;J`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; Δ${q("Vg")} = ${s("3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 600&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 1500&nbsp;J`], r: `${q("Qc")} = 1,5&nbsp;kJ` } },
    { niv: "mediu", text: "Un motor ideal are încălzitorul la 527&nbsp;°C și răcitorul la 27&nbsp;°C. Într-un ciclu primește 8&nbsp;kJ. Ce lucru efectuează?",
      rez: { seDa: [`${sb("t", "1")} = 527&nbsp;°C; ${sb("t", "2")} = 27&nbsp;°C`, `${q("Q1t")} = 8&nbsp;kJ`], si: [`${q("T1t")} = 800&nbsp;K; ${q("T2t")} = 300&nbsp;K`], pasi: [`${q("etm")} = 1 − ${fr("300", "800")} = 0,625`, `${q("Lgz")} = 0,625 × 8&nbsp;kJ = 5&nbsp;kJ`], r: `${q("Lgz")} = 5&nbsp;kJ` } },
    { niv: "avansat", text: "Doi moli de gaz ideal monoatomic se încălzesc izobar cu 100&nbsp;K. Determină lucrul gazului, variația energiei interne și căldura primită.",
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `Δ${q("Tk")} = 100&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")} = 2 × 8,31 × 100&nbsp;J = 1662&nbsp;J`, `Δ${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}Δ${q("Tk")} = 2493&nbsp;J`, `${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 4155&nbsp;J`], r: `${q("Lgz")} = 1662&nbsp;J; Δ${q("Ui")} = 2493&nbsp;J; ${q("Qc")} = 4155&nbsp;J` } },
    { niv: "avansat", text: "Automobilul cu puterea utilă de 46&nbsp;kW are randamentul de 25&nbsp;%. Ce masă de benzină (q = 46&nbsp;MJ/kg) consumă el într-o oră?",
      rez: { seDa: [`<i>P</i> = 46&nbsp;kW; ${q("etm")} = 25&nbsp;%`, `<i>t</i> = 1&nbsp;h; ${q("qcb")} = 46&nbsp;MJ/kg`], si: [`<i>P</i> = ${s("4,6", 4, "W")}; <i>t</i> = 3600&nbsp;s; ${q("qcb")} = ${s("4,6", 7, "J/kg")}`], pasi: [`${q("Lgz")} = <i>Pt</i> = ${s("1,656", 8, "J")}`, `${q("Q1t")} = ${fr(q("Lgz"), q("etm"))} = ${s("6,624", 8, "J")}`, `${q("m")} = ${fr(q("Q1t"), q("qcb"))} = 14,4&nbsp;kg`], r: `${q("m")} = 14,4&nbsp;kg` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c2-evaluare-r"] = {
  tip: "evaluare", cap: "c2", profil: "real", titlu: "Evaluare sumativă · Capitolul II · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Într-o transformare adiabatică sistemul nu face schimb de ___ cu mediul.", c: ["căldură", "caldura", "căldura"] },
        { text: "La încălzirea izocoră a unui gaz ideal lucrul efectuat de gaz este egal cu ___ .", c: ["zero", "0"] },
        { text: "Randamentul motorului ideal depinde numai de temperaturile încălzitorului și ___ .", c: ["răcitorului", "racitorului"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Variația energiei interne a unui gaz ideal depinde de drumul pe care trece gazul dintr-o stare în alta.", c: false },
        { text: "Căldura molară a unui gaz ideal la presiune constantă este mai mare decât cea la volum constant.", c: true },
        { text: "Într-un proces ciclic lucrul efectuat de gaz este egal cu diferența dintre căldura primită și valoarea absolută a căldurii cedate.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Comprimarea adiabatică`, `Procesul izocor`, `Procesul izoterm`], dr: [`Toată căldura primită se transformă în lucru`, `Pompa de bicicletă se încălzește când umfli repede roata`, `Toată căldura primită mărește energia internă`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `Un motor primește într-un ciclu 60&nbsp;kJ de căldură și cedează mediului 42&nbsp;kJ. Determină lucrul efectuat și randamentul.`, cer: [{ l: "<i>L</i>", u: `kJ`, v: 18, p: 1.5 }, { l: "<i>η</i>", u: `%`, v: 30, p: 1.5 }],
      rez: { seDa: [`<i>Q</i><sub>1</sub> = 60&nbsp;kJ`, `|<i>Q</i><sub>2</sub>| = 42&nbsp;kJ`], si: [`<i>Q</i><sub>1</sub> = 6·10<sup>4</sup> J`, `|<i>Q</i><sub>2</sub>| = 4,2·10<sup>4</sup> J`], pasi: [`<i>L</i> = <i>Q</i><sub>1</sub> − |<i>Q</i><sub>2</sub>| = 60 − 42 = 18&nbsp;kJ`, `<i>η</i> = ${fr(`<i>L</i>`, `<i>Q</i><sub>1</sub>`)} = ${fr(`18`, `60`)} = 0,3 = 30%`], r: `18&nbsp;kJ; 30%` } },
    { id: "e5", pct: 3, tip: "prob", text: "Un gaz ideal parcurge ciclul 1→2→3→1. Pe porțiunea 1→2 energia lui internă crește cu 200&nbsp;J, iar pe porțiunea 2→3 scade cu 60&nbsp;J. Cum variază energia internă pe porțiunea 3→1?",
      cer: [{ l: `Δ${sb("U", "31")}`, u: "J", v: -140, p: 3 }],
      rez: { seDa: [`Δ${sb("U", "12")} = 200&nbsp;J`, `Δ${sb("U", "23")} = −60&nbsp;J`], si: ["datele sunt în SI"], pasi: [`Pe ciclu Δ${q("Ui")} = 0: Δ${sb("U", "12")} + Δ${sb("U", "23")} + Δ${sb("U", "31")} = 0`, `Δ${sb("U", "31")} = −(200 − 60)&nbsp;J = −140&nbsp;J`], r: `Δ${sb("U", "31")} = −140&nbsp;J (energia internă scade)` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un gaz primește 900&nbsp;J de căldură, iar volumul lui crește izobar cu 5&nbsp;L la presiunea de 50&nbsp;kPa. Cu cât variază energia internă a gazului?",
      cer: [{ l: `Δ${q("Ui")}`, u: "J", v: 650, p: 3 }],
      rez: { seDa: [`${q("Qc")} = 900&nbsp;J`, `Δ${q("Vg")} = 5&nbsp;L; ${q("pg")} = 50&nbsp;kPa`], si: [`Δ${q("Vg")} = ${s("5", -3, "m³")}; ${q("pg")} = ${s("5", 4, "Pa")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 250&nbsp;J`, `Δ${q("Ui")} = ${q("Qc")} − ${q("Lgz")} = 650&nbsp;J`], r: `Δ${q("Ui")} = 650&nbsp;J` } },
    { id: "e7", pct: 3, tip: "prob", text: "Doi moli de gaz ideal monoatomic se încălzesc izobar cu 50&nbsp;K. Determină: a) lucrul efectuat de gaz; b) căldura primită.",
      cer: [{ l: q("Lgz"), u: "J", v: 831, p: 1.5 }, { l: q("Qc"), u: "J", v: 2077.5, p: 1.5 }],
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `Δ${q("Tk")} = 50&nbsp;K`], si: ["datele sunt în SI"], pasi: [`a) ${q("Lgz")} = ${q("niu")}${q("Rg")}Δ${q("Tk")} = 2 × 8,31 × 50&nbsp;J = 831&nbsp;J`, `b) Δ${q("Ui")} = ${fr("3", "2")} × 831&nbsp;J = 1246,5&nbsp;J; ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 2077,5&nbsp;J`], r: `${q("Lgz")} = 831&nbsp;J; ${q("Qc")} ≈ 2078&nbsp;J` } },
    { id: "e8", pct: 4, tip: "prob", text: "Un motor ideal are încălzitorul la 500&nbsp;K și răcitorul la 380&nbsp;K. Într-un ciclu cedează răcitorului 1140&nbsp;J. Determină: a) randamentul; b) căldura primită de la încălzitor; c) lucrul pe ciclu; d) temperatura la care trebuie adus încălzitorul ca randamentul să devină 30&nbsp;%.",
      cer: [{ l: q("etm"), u: "%", v: 24, p: 1 }, { l: q("Q1t"), u: "J", v: 1500, p: 1 }, { l: q("Lgz"), u: "J", v: 360, p: 1 }, { l: `${sb("T", "1")}′`, u: "K", v: 542.9, p: 1 }],
      rez: { seDa: [`${q("T1t")} = 500&nbsp;K; ${q("T2t")} = 380&nbsp;K`, `${q("Q2t")} = 1140&nbsp;J`, `η′ = 30&nbsp;%`], si: ["temperaturile sunt în K"], pasi: [`a) ${q("etm")} = 1 − ${fr("380", "500")} = 0,24 = 24&nbsp;%`, `b) ${q("Q1t")} = ${q("Q2t")}${fr(q("T1t"), q("T2t"))} = 1140 × ${fr("500", "380")}&nbsp;J = 1500&nbsp;J`, `c) ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 360&nbsp;J`, `d) ${sb("T", "1")}′ = ${fr("380", "1 − 0,3")}&nbsp;K ≈ 543&nbsp;K`], r: `24&nbsp;%; 1500&nbsp;J; 360&nbsp;J; ≈ 543&nbsp;K` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c2-evaluare-u"] = {
  tip: "evaluare", cap: "c2", profil: "uman", titlu: "Evaluare sumativă · Capitolul II · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Energia internă a gazului ideal monoatomic depinde numai de ___ lui.", c: ["temperatura", "temperatură", "temperatura absolută", "temperatura absoluta"] },
        { text: "Unitatea cantității de căldură în SI este ___ .", c: ["joule-ul", "joule", "joulele", "J"] },
        { text: "Partea motorului termic căreia corpul de lucru îi cedează căldură se numește ___ .", c: ["răcitor", "racitor", "răcitorul", "racitorul"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "La destinderea gazului lucrul efectuat de gaz este pozitiv.", c: true },
        { text: "În transformarea izotermă a unui gaz ideal toată căldura primită mărește energia internă.", c: false },
        { text: "Randamentul oricărui motor termic este mai mic decât 1.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Încălzitorul`, `Răcitorul`, `Corpul de lucru`], dr: [`Gazul care împinge pistonul`, `Gazele fierbinți care dau căldură motorului`, `Aerul din jur, care primește căldură de la motor`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `Un gaz primește 800&nbsp;J de căldură și efectuează un lucru de 300&nbsp;J. Apoi, la volum constant, el cedează 120&nbsp;J de căldură. Determină variația energiei interne în fiecare proces.`, cer: [{ l: "Δ<i>U</i><sub>1</sub>", u: `J`, v: 500, p: 1.5 }, { l: "Δ<i>U</i><sub>2</sub>", u: `J`, v: -120, p: 1.5 }],
      rez: { seDa: [`<i>Q</i><sub>1</sub> = 800&nbsp;J`, `<i>L</i><sub>1</sub> = 300&nbsp;J`, `<i>Q</i><sub>2</sub> = −120&nbsp;J`], si: [`mărimile sunt în SI`], pasi: [`Δ<i>U</i><sub>1</sub> = <i>Q</i><sub>1</sub> − <i>L</i><sub>1</sub> = 800 − 300 = 500&nbsp;J`, `<i>L</i><sub>2</sub> = 0; Δ<i>U</i><sub>2</sub> = <i>Q</i><sub>2</sub> = −120&nbsp;J`], r: `500&nbsp;J; −120&nbsp;J` } },
    { id: "e5", pct: 3, tip: "prob", text: "Ce energie internă au 2&nbsp;mol de gaz ideal monoatomic la 300&nbsp;K?",
      cer: [{ l: q("Ui"), u: "J", v: 7479, p: 3 }],
      rez: { seDa: [`${q("niu")} = 2&nbsp;mol`, `${q("Tk")} = 300&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${q("Ui")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} = 1,5 × 2 × 8,31 × 300&nbsp;J = 7479&nbsp;J`], r: `${q("Ui")} ≈ 7,5&nbsp;kJ` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un gaz se destinde izobar la presiunea de 200&nbsp;kPa, iar volumul lui crește cu 3&nbsp;L. Ce lucru efectuează gazul?",
      cer: [{ l: q("Lgz"), u: "J", v: 600, p: 3 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `Δ${q("Vg")} = 3&nbsp;L`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; Δ${q("Vg")} = ${s("3", -3, "m³")}`], pasi: [`${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 2${p10(5)} × 3${p10(-3)}&nbsp;J = 600&nbsp;J`], r: `${q("Lgz")} = 600&nbsp;J` } },
    { id: "e7", pct: 3, tip: "prob", text: "Într-un ciclu un motor primește de la încălzitor 5&nbsp;kJ și cedează răcitorului 3,5&nbsp;kJ. Determină: a) lucrul pe ciclu; b) randamentul.",
      cer: [{ l: q("Lgz"), u: "kJ", v: 1.5, p: 1.5 }, { l: q("etm"), u: "%", v: 30, p: 1.5 }],
      rez: { seDa: [`${q("Q1t")} = 5&nbsp;kJ`, `${q("Q2t")} = 3,5&nbsp;kJ`], si: ["raportul nu cere transformări"], pasi: [`a) ${q("Lgz")} = ${q("Q1t")} − ${q("Q2t")} = 1,5&nbsp;kJ`, `b) ${q("etm")} = ${fr("1,5", "5")} = 0,3 = 30&nbsp;%`], r: `${q("Lgz")} = 1,5&nbsp;kJ; ${q("etm")} = 30&nbsp;%` } },
    { id: "e8", pct: 4, tip: "prob", text: "Patru moli de gaz ideal monoatomic se destind izobar la presiunea de 100&nbsp;kPa de la 0,1&nbsp;m³ la 0,12&nbsp;m³. Determină: a) temperatura inițială a gazului; b) lucrul efectuat de gaz; c) variația energiei interne; d) căldura primită.",
      cer: [{ l: sb("T", "1"), u: "K", v: 300.8, p: 1 }, { l: q("Lgz"), u: "J", v: 2000, p: 1 }, { l: `Δ${q("Ui")}`, u: "J", v: 3000, p: 1 }, { l: q("Qc"), u: "J", v: 5000, p: 1 }],
      rez: { seDa: [`${q("niu")} = 4&nbsp;mol; ${q("pg")} = 100&nbsp;kPa`, `${sb("V", "1")} = 0,1&nbsp;m³; ${sb("V", "2")} = 0,12&nbsp;m³`], si: [`${q("pg")} = ${s("1", 5, "Pa")}`], pasi: [`a) ${sb("T", "1")} = ${fr(`${q("pg")}${sb("V", "1")}`, `${q("niu")}${q("Rg")}`)} = ${fr("10 000", "33,24")}&nbsp;K ≈ 300,8&nbsp;K`, `b) ${q("Lgz")} = ${q("pg")}Δ${q("Vg")} = 10<sup>5</sup> × 0,02&nbsp;J = 2000&nbsp;J`, `c) Δ${q("Ui")} = ${fr("3", "2")}${q("pg")}Δ${q("Vg")} = 3000&nbsp;J`, `d) ${q("Qc")} = Δ${q("Ui")} + ${q("Lgz")} = 5000&nbsp;J`], r: `≈ 301&nbsp;K; 2000&nbsp;J; 3000&nbsp;J; 5000&nbsp;J` } }
  ]
};
})();
