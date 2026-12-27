/* Capitolul III. Lichide și solide. Transformări de fază (clasa a XI-a, doar profilul real)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 3.1–3.6 și lucrarea de laborator sunt pentru profilul real; tema 3.7 este de extindere (e). */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const NA = `6,02${p10(23)}&nbsp;mol⁻¹`;

/* ===================== 3.1 ===================== */
T["3-1"] = {
  intro: "Apa dintr-un pahar își păstrează volumul, dar ia forma vasului, iar dacă o torni, curge. Afli cum sunt așezate moleculele într-un lichid și ce proprietăți rezultă din această așezare.",
  invata: [
    { t: "p", h: `În tema 1.3 ai văzut că starea gazoasă și starea cristalină sunt două cazuri extreme: în gaz moleculele sunt distribuite complet dezordonat, iar în cristal sunt așezate perfect ordonat, într-o rețea spațială. <b>Starea lichidă</b> este o stare intermediară între cele două.` },
    { t: "def", titlu: "Proprietățile generale ale lichidelor", h: `<p>Lichidele au <b>volum propriu</b>, dar nu au formă proprie: ele iau forma vasului și au proprietatea de <b>curgere</b> (fluiditate).</p><p>Între moleculele lichidului acționează forțe de atracție mult mai mari decât în gaze, dar mai mici decât în solide. De aceea densitatea lichidelor este mult mai mare decât a gazelor, iar lichidele sunt <b>practic incompresibile</b>.</p>` },
    { t: "p", h: `Energia medie a mișcării termice a moleculelor lichidului este aproximativ egală cu valoarea absolută a energiei potențiale medii de interacțiune. Din această cauză mișcarea termică rupe ușor legăturile dintre molecule: ele se pot muta dintr-un loc în altul în interiorul lichidului. Așa se explică fluiditatea lichidului și faptul că el ia forma vasului.` },
    { t: "def", titlu: "Ordinea locală", h: `<p>Moleculele lichidului sunt foarte apropiate și interacționează simultan cu câteva molecule vecine, astfel că în așezarea lor apare o anumită ordine. Din cauza mobilității moleculelor, această ordine se păstrează doar pe o distanță de două–trei straturi moleculare. Spunem că lichidele au <b>ordine locală</b>, dar nu au ordine la distanță.</p>` },
    { t: "fig", id: "t3ordine", cap: "În cristal moleculele formează o rețea, în lichid ordinea se păstrează doar între vecini, iar în gaz lipsește.",
      pts: [
        { x: 17.8, y: 9.3, t: "Cristalul", d: "Moleculele oscilează în jurul nodurilor unei rețele care se repetă în tot corpul: ordine la distanță.", k: ["s"] },
        { x: 41.7, y: 9.3, t: "Lichidul", d: "Moleculele sunt la fel de apropiate ca în solid, dar ordonate doar pe 2–3 straturi: ordine locală.", k: ["l"] },
        { x: 82.2, y: 9.3, t: "Gazul", d: "Distanțele dintre molecule sunt mult mai mari decât moleculele, iar așezarea lor este complet dezordonată.", k: ["g"] },
        { x: 58.3, y: 9.3, t: "O regiune cu ordine locală", d: "Ordinea apare și dispare continuu, de aceea proprietățile lichidului sunt aceleași în toate direcțiile.", k: ["o"] }
      ] },
    { t: "p", h: `Regiunile cu ordine locală sunt prea mici ca să rămână stabile. Moleculele părăsesc mereu vecinii lor și intră în sfera de acțiune a altor molecule, formând o nouă stare temporară de echilibru. Astfel ordinea locală apare și dispare continuu în tot volumul lichidului, iar proprietățile lui fizice sunt aceleași în toate direcțiile.` },
    { t: "def", titlu: "Izotropia lichidelor", h: `<p>Proprietățile fizice ale unui lichid nu depind de direcție: <b>lichidele sunt întotdeauna izotrope</b>.</p>` },
    { t: "p", h: `Proprietățile lichidelor se schimbă cu temperatura. La temperaturi joase gradul de ordonare a moleculelor crește și structura lichidului se apropie de cea a solidului. La temperaturi înalte ordinea locală se strică, iar la o temperatură suficient de mare lichidul trece în stare gazoasă.` },
    { t: "sim", nume: "lichid3" },
    { t: "exemplu", enunt: "Densitatea apei este de 1000&nbsp;kg/m³, iar masa ei molară de 18&nbsp;g/mol. Estimează distanța medie dintre moleculele de apă.",
      seDa: [`${q("rhl")} = 1000&nbsp;kg/m³`, `${q("Mm")} = 18&nbsp;g/mol`, `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("1,8", -2, "kg/mol")}`],
      pasi: [`Volumul ce revine unei molecule: ${sb("V", "1")} = ${fr(q("Mm"), `${q("rhl")}${q("NA")}`)} = ${fr(`1,8${p10(-2)}`, `1000 × 6,02${p10(23)}`)}&nbsp;m³ ≈ ${s("3,0", -29, "m³")}`, `Distanța medie: <i>d</i> ≈ ∛${sb("V", "1")} = ∛(${s("30", -30, "")})&nbsp;m ≈ ${s("3,1", -10, "m")}`],
      r: `<i>d</i> ≈ ${s("3", -10, "m")}, adică moleculele de apă aproape se ating` },
    { t: "stop", q: "De ce un lichid ia forma vasului, iar un solid nu?",
      opt: ["Moleculele lichidului nu se atrag deloc", "Mișcarea termică rupe ușor legăturile dintre moleculele lichidului, care se pot deplasa una față de alta", "Lichidul nu are volum propriu", "Moleculele lichidului sunt mai mari"], c: 1,
      ex: "În lichid energia mișcării termice este comparabilă cu energia de interacțiune, așa că moleculele își schimbă ușor vecinii și lichidul curge.",
      indiciu: "Compară energia mișcării termice cu energia de interacțiune a moleculelor." },
    { t: "ret", titlu: "Reține", h: `<p>Lichidul are volum propriu, dar nu are formă proprie; curge și este practic incompresibil.</p><p>Moleculele lichidului au ordine locală (2–3 straturi), dar nu au ordine la distanță; de aceea lichidele sunt izotrope.</p>` },
    { t: "marimi", lista: ["rhl", "Mm", "NA", "m0"] },
    { t: "concepte", lista: ["Starea lichidă", "volum propriu", "curgere", "practic incompresibile", "ordine locală", "lichidele sunt întotdeauna izotrope"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care afirmație descrie corect un lichid?", opt: ["Are volum propriu și formă proprie", "Are volum propriu, dar ia forma vasului", "Nu are nici volum propriu, nici formă proprie", "Are formă proprie, dar nu are volum propriu"], c: 1, ex: "Lichidul își păstrează volumul, dar curge și ia forma vasului." },
    { id: "q2", tip: "af", text: "Lichidele sunt anizotrope: proprietățile lor depind de direcție.", c: false, ex: "Fals. Ordinea locală apare și dispare continuu, de aceea lichidele sunt izotrope." },
    { id: "q3", tip: "unic", text: "Pe ce distanță se păstrează ordinea în așezarea moleculelor unui lichid?", opt: ["În tot volumul lichidului", "Pe 2–3 straturi moleculare", "Pe câțiva centimetri", "Nu există deloc ordine"], c: 1, ex: "Lichidele au ordine locală, care se păstrează doar pe 2–3 straturi moleculare." },
    { id: "q4", tip: "mult", text: "Ce proprietăți au lichidele?", opt: ["Fluiditatea", "Volumul propriu", "Sunt practic incompresibile", "Forma proprie"], c: [0, 1, 2], ex: "Lichidele curg, își păstrează volumul și se comprimă foarte greu, dar nu au formă proprie." },
    { id: "q5", tip: "af", text: "La răcirea lichidului gradul de ordonare a moleculelor lui crește.", c: true, ex: "Adevărat: la temperaturi joase structura lichidului se apropie de cea a solidului." },
    { id: "q6", tip: "unic", text: "Ce relație există în lichid între energia mișcării termice a moleculelor și energia lor de interacțiune?", opt: ["Energia termică este mult mai mică", "Energia termică este aproximativ egală cu valoarea absolută a energiei de interacțiune", "Energia termică este mult mai mare", "Energia de interacțiune este zero"], c: 1, ex: "De aceea moleculele lichidului sunt legate între ele, dar își pot schimba ușor vecinii." },
    { id: "q7", tip: "comp", text: "Masa unei molecule de apă (M = 18&nbsp;g/mol) este de ___ ·10⁻²⁶ kg.", num: true, c: [2.99], ex: "m₀ = M/NA = 0,018 / (6,02·10²³) ≈ 2,99·10⁻²⁶ kg." },
    { id: "q8", tip: "unic", text: "În care stare moleculele au ordine la distanță?", opt: ["În gaz", "În lichid", "În cristal", "În toate trei"], c: 2, ex: "Numai în cristal moleculele formează o rețea care se repetă în tot corpul." },
    { id: "q9", tip: "pot", text: "Potrivește starea substanței cu proprietatea ei.", st: ["Gazul", "Lichidul", "Cristalul", "Ordinea locală"], dr: ["Se întinde pe 2–3 straturi moleculare", "Are formă proprie și ordine la distanță", "Ocupă tot volumul vasului", "Are volum propriu, dar ia forma vasului"], c: [2, 3, 1, 0], ex: "Gazul ocupă tot vasul, lichidul are volum dar nu formă, cristalul are rețea; ordinea locală este specifică lichidelor." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină masa unei molecule de apă. Masa molară a apei este de 18&nbsp;g/mol.",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 2.99 }], indiciu: "Un mol conține NA molecule: m₀ = M/NA.",
      rez: { seDa: [`${q("Mm")} = 18&nbsp;g/mol`, `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("1,8", -2, "kg/mol")}`], pasi: [`${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`1,8${p10(-2)}`, `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("2,99", -26, "kg")}`], r: `${q("m0")} ≈ ${s("3,0", -26, "kg")}` } },
    { id: "p2", nivel: 1, text: "Câte molecule conține o picătură de apă cu masa de 1&nbsp;g?",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 3.34 }], indiciu: "N = mNA/M.",
      rez: { seDa: [`${q("m")} = 1&nbsp;g`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("m")} = ${s("1", -3, "kg")}; ${q("Mm")} = ${s("1,8", -2, "kg/mol")}`], pasi: [`${q("Nm")} = ${fr(`${q("m")}${q("NA")}`, q("Mm"))} = ${fr(`10<sup>−3</sup> × 6,02${p10(23)}`, `1,8${p10(-2)}`)} ≈ ${s("3,34", 22, "")}`], r: `${q("Nm")} ≈ ${s("3,3", 22, "")} molecule` } },
    { id: "p3", nivel: 2, text: "Estimează distanța medie dintre moleculele de apă, considerând că fiecărei molecule îi revine un cub. Densitatea apei este de 1000&nbsp;kg/m³.",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 3.1 }], indiciu: "Volumul ce revine unei molecule este V₁ = M/(ρNA), iar d = ∛V₁.",
      rez: { seDa: [`${q("rhl")} = 1000&nbsp;kg/m³`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("Mm")} = ${s("1,8", -2, "kg/mol")}`], pasi: [`${sb("V", "1")} = ${fr(q("Mm"), `${q("rhl")}${q("NA")}`)} ≈ ${s("2,99", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("3,1", -10, "m")}`], r: `<i>d</i> ≈ ${s("3,1", -10, "m")}` } },
    { id: "p4", nivel: 2, text: "Vaporii de apă la 100&nbsp;°C și presiunea de 1,01·10⁵&nbsp;Pa pot fi considerați gaz ideal. Estimează distanța medie dintre moleculele lor. De câte ori este ea mai mare decât în apa lichidă (3,1·10⁻¹⁰&nbsp;m)?",
      cer: [{ l: "<i>d</i>", u: U(-9, "m"), v: 3.70 }, { l: "<i>d</i>/<i>d</i><sub>apă</sub>", u: "", v: 11.9 }], indiciu: "Din p = nkT rezultă volumul ce revine unei molecule: V₁ = 1/n = kT/p.",
      rez: { seDa: [`${q("Tk")} = 373&nbsp;K`, `${q("pg")} = ${s("1,01", 5, "Pa")}`, `<i>d</i><sub>apă</sub> = ${s("3,1", -10, "m")}`], si: ["datele sunt în SI"], pasi: [`${sb("V", "1")} = ${fr(`${q("kB")}${q("Tk")}`, q("pg"))} = ${fr(`1,38${p10(-23)} × 373`, `1,01${p10(5)}`)}&nbsp;m³ ≈ ${s("5,1", -26, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("3,7", -9, "m")}; &nbsp; ${fr("<i>d</i>", "<i>d</i><sub>apă</sub>")} ≈ ${fr(`3,7${p10(-9)}`, `3,1${p10(-10)}`)} ≈ 12`], r: `<i>d</i> ≈ ${s("3,7", -9, "m")}, de aproximativ 12 ori mai mare` } },
    { id: "p5", nivel: 3, text: "Densitatea mercurului este de 13&nbsp;600&nbsp;kg/m³, iar masa lui molară de 200,6&nbsp;g/mol. Estimează distanța medie dintre atomii de mercur lichid și compar-o cu cea dintre moleculele apei (3,1·10⁻¹⁰&nbsp;m).",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 2.9 }], indiciu: "Volumul ce revine unui atom: V₁ = M/(ρNA).",
      rez: { seDa: [`${q("rhl")} = 13&nbsp;600&nbsp;kg/m³`, `${q("Mm")} = 200,6&nbsp;g/mol`], si: [`${q("Mm")} = 0,2006&nbsp;kg/mol`], pasi: [`${sb("V", "1")} = ${fr("0,2006", `13&nbsp;600 × 6,02${p10(23)}`)}&nbsp;m³ ≈ ${s("2,45", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("2,9", -10, "m")}, aproape la fel ca la apă`], r: `<i>d</i> ≈ ${s("2,9", -10, "m")}` } },
    { id: "p6", nivel: 3, text: "Densitatea apei la 100&nbsp;°C este de 958&nbsp;kg/m³. De câte ori este mai mare decât densitatea vaporilor de apă la aceeași temperatură și presiunea de 1,01·10⁵&nbsp;Pa? Ce spune rezultatul despre distanțele dintre molecule?",
      cer: [{ l: `${q("rhl")}/${q("rhoG")}`, u: "", v: 1633 }], indiciu: "Densitatea vaporilor (gaz ideal): ρ = pM/(RT).",
      rez: { seDa: [`${q("rhl")} = 958&nbsp;kg/m³`, `${q("Tk")} = 373&nbsp;K; ${q("pg")} = ${s("1,01", 5, "Pa")}`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("Mm")} = ${s("1,8", -2, "kg/mol")}`], pasi: [`${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1,01${p10(5)} × 1,8${p10(-2)}`, "8,31 × 373")}&nbsp;kg/m³ ≈ 0,587&nbsp;kg/m³`, `${fr(q("rhl"), q("rhoG"))} = ${fr("958", "0,587")} ≈ 1630; volumul ce revine unei molecule este de 1630 de ori mai mare, deci distanța este de ∛1630 ≈ 12 ori mai mare`], r: `de aproximativ 1630 de ori` } }
  ]
};
P["3-1"] = { p: 91 };

/* ===================== 3.2 ===================== */
T["3-2"] = {
  intro: "O insectă merge pe apă fără să se scufunde, iar apa urcă singură într-un șervețel. Afli de ce suprafața unui lichid se comportă ca o peliculă întinsă și de ce lichidele urcă sau coboară în tuburile foarte subțiri.",
  invata: [
    { t: "p", h: `Suprafața liberă a unui lichid îl separă de alt mediu: gaz, alt lichid sau solid. La această suprafață apar fenomene noi, numite <b>fenomene superficiale</b>. Ele sunt produse de forțele de atracție dintre moleculele de la suprafață și cele din interiorul lichidului sau din mediul vecin.` },
    {"t": "fig", "id": "foto-fugau32", "foto": "img/t32-fugau.webp", "alt": "Un fugău de apă stă pe suprafața unui iaz; lângă el, o frunză cu picături rotunde", "cap": "Tensiunea superficială în natură (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 77.4, "y": 43.7, "t": "Adâncitura de sub picior", "d": "Suprafața apei se curbează, dar nu se rupe. Forțele de tensiune superficială de pe marginea adânciturii au o componentă în sus, care susține insecta.", "k": ["d"]}, {"x": 48.7, "y": 62.2, "t": "Piciorul", "d": "Este acoperit cu perișori foarte fini, pe care apa nu îi udă.", "k": ["p"]}, {"x": 14.6, "y": 66.1, "t": "Picătura rotundă", "d": "Apa nu udă bine frunza cerată, iar suprafața liberă tinde să fie cât mai mică: de aceea picătura este bombată.", "k": ["c"]}]},
    { t: "def", titlu: "Forțe de coeziune și forțe de adeziune", h: `<p>Forțele de atracție dintre moleculele aceluiași mediu se numesc <b>forțe de coeziune</b>, iar cele dintre moleculele unor medii diferite se numesc <b>forțe de adeziune</b>.</p>` },
    { t: "p", h: `Forțele de atracție dintre molecule acționează doar la distanțe mici, de ordinul razei de acțiune moleculară ${sb("r", "m")} ~ 10⁻⁹&nbsp;m. O moleculă aflată în interiorul lichidului este atrasă la fel în toate direcțiile, deci rezultanta forțelor de coeziune asupra ei este zero. O moleculă de la suprafață este atrasă puternic de moleculele lichidului de dedesubt și foarte slab de moleculele gazului de deasupra: asupra ei acționează o forță rezultantă ${sb("F", "i")}, perpendiculară pe suprafață și orientată spre interiorul lichidului.` },
    { t: "fig", id: "t3strat", cap: "Moleculele din stratul superficial sunt atrase spre interiorul lichidului.",
      pts: [
        { x: 20.8, y: 60.7, t: "Molecula D din interior", d: "Sfera ei de acțiune este în întregime în lichid: forțele de coeziune se compensează, rezultanta este zero.", k: ["d"] },
        { x: 63.9, y: 20.0, t: "Molecula B de la suprafață", d: "Jumătate din sfera ei de acțiune este în gaz. Forța de adeziune Fa cu gazul este mică, așa că rezultanta Fi ≈ Fc este orientată în jos, spre interior.", k: ["b"] },
        { x: 81.3, y: 62.5, t: "Molecula C din stratul superficial", d: "Se află sub suprafață la o adâncime mai mică decât rm: o parte din forțe se compensează, iar rezultanta Fi este mai mică decât la B.", k: ["c"] },
        { x: 93.9, y: 60.7, t: "Stratul superficial", d: "Stratul cu grosimea egală cu raza de acțiune moleculară rm; toate moleculele din el sunt atrase spre interior.", k: ["st"] }
      ] },
    { t: "def", titlu: "Stratul superficial", h: `<p>Stratul de la suprafața lichidului cu grosimea egală cu raza de acțiune moleculară, în care toate moleculele sunt atrase spre interiorul lichidului, se numește <b>strat superficial</b>.</p><p>Stratul superficial apasă asupra lichidului cu o presiune foarte mare, numită presiune internă sau moleculară; pentru apă ea este de circa 1079&nbsp;MPa. De aceea lichidele sunt practic incompresibile.</p>` },
    { t: "p", h: `Ca să mărim aria suprafeței libere, trebuie să aducem molecule din interior în stratul superficial, adică să efectuăm lucru împotriva forțelor de coeziune. Invers, când moleculele trec din stratul superficial în interior, forțele interne efectuează un lucru pozitiv, iar aria suprafeței scade. Lucrul forțelor interne este proporțional cu variația ariei suprafeței libere.` },
    { t: "fbox", titlu: "coeficientului tensiunii superficiale", f: `${q("sgs")} = ${fr(`|${q("Ls3")}|`, `|Δ${q("Ss")}|`)}`, q: ["sgs", "Ls3", "Ss"], forme: { Ls3: `${q("Ls3")} = −${q("sgs")}Δ${q("Ss")}` }, nota: "Semnul minus arată că lucrul forțelor interne este pozitiv când suprafața scade. În SI [σ] = J/m² = N/m." },
    { t: "def", titlu: "Coeficientul tensiunii superficiale", h: `<p><b>Coeficientul tensiunii superficiale</b> ${q("sgs")} este egal cu lucrul necesar pentru a mări aria suprafeței libere a lichidului cu o unitate. El depinde de natura lichidului și de temperatură.</p><p>Moleculele din stratul superficial au o energie potențială mai mare decât cele din interior. Surplusul este <b>energia stratului superficial</b>: Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}.</p>` },
    { t: "p", h: `Orice sistem tinde spre starea cu energie potențială minimă, deci aria suprafeței libere tinde să fie minimă. Dintre toate corpurile cu același volum, sfera are aria cea mai mică. De aceea picăturile mici de apă, la care greutatea se poate neglija, sunt aproape sferice.` },
    { t: "p", h: `Tendința lichidului de a-și micșora suprafața face să apară forțe orientate de-a lungul suprafeței. Asupra fiecărei porțiuni a conturului care mărginește suprafața liberă acționează o forță perpendiculară pe contur și tangentă la suprafață, orientată spre interiorul suprafeței. Aceste forțe se numesc <b>forțe de tensiune superficială</b>.` },
    { t: "fig", id: "t3cadru", cap: "Pelicula de săpun trage latura mobilă a cadrului cu forța 2Fs.",
      pts: [
        { x: 30.6, y: 50.0, t: "Pelicula de lichid", d: "Pelicula are două suprafețe, fiecare acționând asupra laturii mobile cu forța Fs = σl.", k: ["p"] },
        { x: 71.5, y: 28.6, t: "Latura mobilă l", d: "Forțele de tensiune superficială sunt perpendiculare pe latură și orientate spre peliculă: ele tind să micșoreze aria ei.", k: ["l", "f"] },
        { x: 72.2, y: 89.3, t: "Deplasarea Δx", d: "Dacă latura se deplasează cu Δx spre peliculă, aria fiecărei suprafețe scade cu lΔx, iar lucrul forțelor este Ls = 2σlΔx.", k: ["x"] }
      ] },
    { t: "p", h: `Pe un cadru dreptunghiular cu o latură mobilă de lungime ${q("lcn")} se formează o peliculă de lichid gliceric. Pelicula are două suprafețe. Dacă latura se deplasează cu Δ<i>x</i>, aria fiecărei suprafețe scade cu ${q("lcn")}Δ<i>x</i>, iar lucrul forțelor superficiale este ${q("Ls3")} = 2${q("sgs")}${q("lcn")}Δ<i>x</i>. Același lucru este 2${q("Fs3")}Δ<i>x</i>. Comparând, obținem formula de mai jos.` },
    { t: "fbox", titlu: "forței de tensiune superficială", f: `${q("Fs3")} = ${q("sgs")}${q("lcn")}`, q: ["Fs3", "sgs", "lcn"], forme: { sgs: `${q("sgs")} = ${fr(q("Fs3"), q("lcn"))}`, lcn: `${q("lcn")} = ${fr(q("Fs3"), q("sgs"))}` }, nota: "σ este numeric egal cu forța superficială pe o unitate de lungime a conturului. Pentru apă la 20 °C σ ≈ 0,073 N/m." },
    { t: "p", h: `Stratul superficial nu este o peliculă elastică: forța elastică a unei pelicule de cauciuc crește când o întinzi, pe când forța de tensiune superficială nu depinde de aria suprafeței, fiindcă numărul de molecule pe unitatea de arie rămâne același.` },
    { t: "def", titlu: "Lichide aderente și neaderente", h: `<p>La contactul cu un solid contează raportul dintre forța de adeziune ${sb("F", "a")} (lichid–solid) și forța de coeziune ${sb("F", "c")}:</p><p>• dacă ${sb("F", "a")} &gt; ${sb("F", "c")}, lichidul este <b>aderent</b>: udă solidul (apa pe sticlă), iar <b>meniscul</b> este concav;</p><p>• dacă ${sb("F", "a")} &lt; ${sb("F", "c")}, lichidul este <b>neaderent</b>: nu udă solidul (mercurul pe sticlă, apa pe parafină), iar meniscul este convex.</p>` },
    { t: "fig", id: "t3menisc", cap: "Rezultanta forțelor de adeziune și coeziune este perpendiculară pe suprafața liberă de lângă perete.",
      pts: [
        { x: 3.3, y: 71.4, t: "Forța de adeziune Fa", d: "Atracția moleculelor peretelui: perpendiculară pe perete, orientată spre el.", k: ["fa1", "fa2"] },
        { x: 31.9, y: 71.4, t: "Forța de coeziune Fc", d: "Atracția moleculelor lichidului: orientată spre interiorul lichidului.", k: ["fc1", "fc2"] },
        { x: 41.7, y: 21.4, t: "a) Fa > Fc: menisc concav", d: "Rezultanta F este orientată în afara lichidului, iar suprafața, perpendiculară pe F, urcă pe perete.", k: ["a"] },
        { x: 91.7, y: 21.4, t: "b) Fa < Fc: menisc convex", d: "Rezultanta F este orientată spre interiorul lichidului, iar suprafața coboară lângă perete.", k: ["b"] }
      ] },
    { t: "p", h: `Tuburile cu diametrul de cel mult un milimetru se numesc <b>tuburi capilare</b>. În ele întreaga suprafață liberă are forma unui menisc. Suprafața curbă exercită o presiune suplimentară, orientată spre centrul de curbură: la meniscul concav lichidul urcă în tub cu înălțimea ${q("hc")}, iar la cel convex coboară. Acestea sunt <b>fenomenele capilare</b>.` },
    { t: "p", h: `Lichidul din tub este în echilibru când rezultanta forțelor de tensiune superficială de pe conturul 2π${q("rc")} este egală cu greutatea coloanei: 2π${q("rc")}${q("sgs")} = ${q("rhl")}${q("g")}${q("hc")}π${q("rc")}<sup>2</sup>.` },
    { t: "fbox", titlu: "lui Jurin", f: `${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)}`, q: ["hc", "sgs", "rhl", "g", "rc"], forme: { sgs: `${q("sgs")} = ${fr(`${q("rhl")}${q("g")}${q("hc")}${q("rc")}`, "2")}`, rc: `${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)}` }, nota: "Înălțimea la care urcă un lichid aderent (coboară unul neaderent) într-un tub capilar este invers proporțională cu raza tubului." },
    { t: "fig", id: "t3capilar", cap: "Apa urcă într-un tub capilar de sticlă, iar mercurul coboară.",
      pts: [
        { x: 13.9, y: 42.9, t: "a) Apa în sticlă", d: "Apa udă sticla, meniscul este concav și apa urcă cu înălțimea h.", k: ["a"] },
        { x: 86.1, y: 32.1, t: "b) Mercurul în sticlă", d: "Mercurul nu udă sticla, meniscul este convex și mercurul coboară cu h sub nivelul din vas.", k: ["b"] },
        { x: 36.1, y: 42.9, t: "Înălțimea h", d: "h = 2σ/(ρgr): cu cât tubul este mai subțire, cu atât h este mai mare.", k: ["h"] }
      ] },
    { t: "sim", nume: "capilar" },
    { t: "p", h: `Fenomenele capilare sunt foarte răspândite. Apa și substanțele nutritive urcă prin capilarele din sol și din tulpinile plantelor. Umezeala urcă prin fundațiile clădirilor dacă ele nu sunt izolate. Solul se afânează ca să se distrugă capilarele și să se păstreze umezeala. Prosoapele, șervețelele și buretele absorb apa datorită capilarelor, iar ceara topită urcă prin fitilul lumânării.` },
    { t: "exemplu", enunt: "Într-un tub capilar de sticlă cu raza de 0,5&nbsp;mm se află apă (σ = 0,073&nbsp;N/m). La ce înălțime urcă apa în tub?",
      seDa: [`${q("rc")} = 0,5&nbsp;mm`, `${q("sgs")} = 0,073&nbsp;N/m`, `${q("rhl")} = 1000&nbsp;kg/m³`, `${q("g")} = 9,8&nbsp;m/s²`], si: [`${q("rc")} = ${s("5", -4, "m")}`],
      pasi: [`${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)} = ${fr("2 × 0,073", `1000 × 9,8 × 5${p10(-4)}`)}&nbsp;m ≈ 0,0298&nbsp;m`], r: `${q("hc")} ≈ 3,0&nbsp;cm` },
    { t: "exemplu", enunt: "64 de picături de apă cu raza de 0,5&nbsp;mm se contopesc într-o picătură mare. Câtă energie se degajă? (σ = 0,073&nbsp;N/m; greutatea se neglijează.)",
      seDa: [`<i>N</i> = 64`, `<i>r</i> = 0,5&nbsp;mm`, `${q("sgs")} = 0,073&nbsp;N/m`], si: [`<i>r</i> = ${s("5", -4, "m")}`],
      pasi: [`Volumul se păstrează: <i>N</i> · ${fr("4", "3")}π<i>r</i><sup>3</sup> = ${fr("4", "3")}π<i>R</i><sup>3</sup> ⇒ <i>R</i> = <i>r</i>∛<i>N</i> = 4<i>r</i> = 2&nbsp;mm`, `|Δ${q("Ss")}| = 4π<i>r</i><sup>2</sup><i>N</i> − 4π<i>R</i><sup>2</sup> = 4π(64 × 0,25 − 4)${p10(-6)}&nbsp;m² = 4π × 12${p10(-6)}&nbsp;m² ≈ ${s("1,51", -4, "m²")}`, `Δ${q("Eps3")} = ${q("sgs")}|Δ${q("Ss")}| = 0,073 × 1,51${p10(-4)}&nbsp;J ≈ ${s("1,1", -5, "J")}`], r: `Se degajă ≈ ${s("1,1", -5, "J")}` },
    { t: "stop", q: "Un tub capilar este de 2 ori mai subțire decât altul. Cum diferă înălțimea la care urcă apa în el?",
      opt: ["Este de 2 ori mai mică", "Este aceeași", "Este de 2 ori mai mare", "Este de 4 ori mai mare"], c: 2,
      ex: "h = 2σ/(ρgr): înălțimea este invers proporțională cu raza tubului.",
      indiciu: "Folosește formula lui Jurin." },
    { t: "ret", titlu: "Reține", h: `<p>Moleculele din stratul superficial sunt atrase spre interior. ${q("Ls3")} = −${q("sgs")}Δ${q("Ss")}; Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}; ${q("Fs3")} = ${q("sgs")}${q("lcn")}; [σ] = N/m.</p><p>${sb("F", "a")} &gt; ${sb("F", "c")}: lichid aderent, menisc concav, urcă în capilar; ${sb("F", "a")} &lt; ${sb("F", "c")}: neaderent, menisc convex, coboară. Formula lui Jurin: ${q("hc")} = 2${q("sgs")}/(${q("rhl")}${q("g")}${q("rc")}).</p>` },
    { t: "marimi", lista: ["sgs", "Fs3", "lcn", "Ls3", "Eps3", "Ss", "hc", "rc", "rhl"] },
    { t: "concepte", lista: ["forțe de coeziune", "forțe de adeziune", "strat superficial", "Coeficientul tensiunii superficiale", "forțe de tensiune superficială", "aderent", "neaderent", "tuburi capilare", "fenomenele capilare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce sunt forțele de coeziune?", opt: ["Forțele de atracție dintre moleculele aceluiași mediu", "Forțele de atracție dintre moleculele unor medii diferite", "Forțele de greutate ale lichidului", "Forțele de frecare dintre lichid și vas"], c: 0, ex: "Coeziunea leagă moleculele aceluiași mediu, adeziunea pe cele ale unor medii diferite." },
    { id: "q2", tip: "af", text: "Rezultanta forțelor de coeziune care acționează asupra unei molecule din interiorul lichidului este egală cu zero.", c: true, ex: "Adevărat: molecula este atrasă la fel în toate direcțiile." },
    { id: "q3", tip: "unic", text: "Care este unitatea coeficientului tensiunii superficiale în SI?", opt: ["N", "N/m", "N/m²", "J"], c: 1, ex: "σ = Fs/l, deci [σ] = N/m = J/m²." },
    { id: "q4", tip: "comp", text: "O peliculă de săpun (σ = 0,04&nbsp;N/m) este întinsă pe un cadru cu latura mobilă de 5&nbsp;cm. Pelicula trage latura cu o forță de ___ mN.", num: true, c: [4], ex: "Pelicula are două suprafețe: F = 2σl = 2 × 0,04 × 0,05 = 0,004 N = 4 mN." },
    { id: "q5", tip: "mult", text: "În care cazuri lichidul udă solidul?", opt: ["Apa pe sticlă curată", "Mercurul pe sticlă", "Apa pe parafină", "Mercurul pe cupru"], c: [0, 3], ex: "Apa udă sticla, iar mercurul udă metalele; mercurul nu udă sticla, iar apa nu udă parafina." },
    { id: "q6", tip: "unic", text: "Raza unui tub capilar se micșorează de 3 ori. Cum se schimbă înălțimea la care urcă apa?", opt: ["Scade de 3 ori", "Nu se schimbă", "Crește de 3 ori", "Crește de 9 ori"], c: 2, ex: "h = 2σ/(ρgr) este invers proporțională cu r." },
    { id: "q7", tip: "af", text: "Meniscul mercurului într-un tub de sticlă este concav.", c: false, ex: "Fals. Mercurul nu udă sticla (Fa < Fc), deci meniscul este convex." },
    { id: "q8", tip: "unic", text: "De ce picăturile mici de apă au formă aproape sferică?", opt: ["Pentru că sunt atrase de Pământ", "Pentru că la un volum dat sfera are aria suprafeței minimă, deci energia stratului superficial este minimă", "Pentru că aerul le comprimă uniform", "Pentru că apa este incompresibilă"], c: 1, ex: "Sistemul tinde spre energia minimă, iar ΔEps = σΔS: suprafața tinde să fie minimă." },
    { id: "q9", tip: "pot", text: "Potrivește relația sau condiția cu ceea ce exprimă.", st: ["Fa > Fc", "Fa < Fc", "h = 2σ/(ρgr)", "ΔEps = σΔS"], dr: ["Formula lui Jurin", "Lichid neaderent, menisc convex", "Energia stratului superficial", "Lichid aderent, menisc concav"], c: [3, 1, 0, 2], ex: "Adeziunea mai mare dă menisc concav, coeziunea mai mare dă menisc convex." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pe un cadru cu latura mobilă de 4&nbsp;cm s-a format o peliculă de săpun cu σ = 0,04&nbsp;N/m. Ce forță trebuie aplicată laturii mobile ca ea să rămână în echilibru?",
      cer: [{ l: "<i>F</i>", u: "mN", v: 3.2 }], indiciu: "Pelicula are două suprafețe: F = 2σl.",
      rez: { seDa: [`${q("lcn")} = 4&nbsp;cm`, `${q("sgs")} = 0,04&nbsp;N/m`], si: [`${q("lcn")} = 0,04&nbsp;m`], pasi: [`<i>F</i> = 2${q("Fs3")} = 2${q("sgs")}${q("lcn")} = 2 × 0,04 × 0,04&nbsp;N = ${s("3,2", -3, "N")}`], r: `<i>F</i> = 3,2&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "Un balonaș de săpun (σ = 0,025&nbsp;N/m) este umflat, iar aria fiecăreia dintre cele două suprafețe ale peliculei crește cu 10&nbsp;cm². Ce lucru se efectuează împotriva forțelor de tensiune superficială?",
      cer: [{ l: "<i>L</i>", u: U(-5, "J"), v: 5 }], indiciu: "Pelicula are două suprafețe: L = σ · 2ΔS.",
      rez: { seDa: [`${q("sgs")} = 0,025&nbsp;N/m`, `Δ${q("Ss")} = 10&nbsp;cm²`], si: [`Δ${q("Ss")} = ${s("1", -3, "m²")}`], pasi: [`<i>L</i> = ${q("sgs")} · 2Δ${q("Ss")} = 0,025 × 2 × 10<sup>−3</sup>&nbsp;J = ${s("5", -5, "J")}`], r: `<i>L</i> = ${s("5", -5, "J")}` } },
    { id: "p3", nivel: 2, text: "Un lichid cu densitatea de 800&nbsp;kg/m³ și σ = 0,022&nbsp;N/m urcă într-un tub capilar la înălțimea de 11&nbsp;mm. Determină diametrul interior al tubului (g = 9,8&nbsp;m/s²).",
      cer: [{ l: "<i>d</i>", u: "mm", v: 1.02 }], indiciu: "Din formula lui Jurin r = 2σ/(ρgh), iar d = 2r.",
      rez: { seDa: [`${q("rhl")} = 800&nbsp;kg/m³`, `${q("sgs")} = 0,022&nbsp;N/m`, `${q("hc")} = 11&nbsp;mm`], si: [`${q("hc")} = ${s("1,1", -2, "m")}`], pasi: [`${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)} = ${fr("2 × 0,022", "800 × 9,8 × 0,011")}&nbsp;m ≈ ${s("5,1", -4, "m")}`, `<i>d</i> = 2${q("rc")} ≈ ${s("1,02", -3, "m")}`], r: `<i>d</i> ≈ 1,0&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "Un tub capilar cu raza de 0,2&nbsp;mm este introdus într-un lichid cu densitatea de 800&nbsp;kg/m³, care urcă în tub la înălțimea de 2,75&nbsp;cm. Determină coeficientul tensiunii superficiale (g = 10&nbsp;m/s²).",
      cer: [{ l: q("sgs"), u: "N/m", v: 0.022 }], indiciu: "σ = ρghr/2.",
      rez: { seDa: [`${q("rc")} = 0,2&nbsp;mm`, `${q("hc")} = 2,75&nbsp;cm`, `${q("rhl")} = 800&nbsp;kg/m³`], si: [`${q("rc")} = ${s("2", -4, "m")}; ${q("hc")} = 0,0275&nbsp;m`], pasi: [`${q("sgs")} = ${fr(`${q("rhl")}${q("g")}${q("hc")}${q("rc")}`, "2")} = ${fr(`800 × 10 × 0,0275 × 2${p10(-4)}`, "2")}&nbsp;N/m = 0,022&nbsp;N/m`], r: `${q("sgs")} = 0,022&nbsp;N/m` } },
    { id: "p5", nivel: 3, text: "Un volum de apă (σ = 0,073&nbsp;N/m) curge printr-un tub îngust în 80 de picături, iar același volum de petrol (ρ = 800&nbsp;kg/m³) curge prin același tub în 156 de picături. Determină coeficientul tensiunii superficiale al petrolului.",
      cer: [{ l: `${q("sgs")}<sub>p</sub>`, u: "N/m", v: 0.03 }], indiciu: "O picătură se desprinde când mg = σπD, deci masa unei picături este proporțională cu σ.",
      rez: { seDa: [`${sb("n", "a")} = 80; ${sb("n", "p")} = 156`, `${q("sgs")}<sub>a</sub> = 0,073&nbsp;N/m`, `${sb("ρ", "a")} = 1000&nbsp;kg/m³; ${sb("ρ", "p")} = 800&nbsp;kg/m³`], si: ["datele sunt în SI"], pasi: [`Masa unei picături: <i>m</i> = ${fr(`${q("sgs")}π<i>D</i>`, q("g"))}; pentru volumul <i>V</i>: ${sb("ρ", "a")}<i>V</i> = ${sb("n", "a")}${fr(`${q("sgs")}<sub>a</sub>π<i>D</i>`, q("g"))}, ${sb("ρ", "p")}<i>V</i> = ${sb("n", "p")}${fr(`${q("sgs")}<sub>p</sub>π<i>D</i>`, q("g"))}`, `${q("sgs")}<sub>p</sub> = ${q("sgs")}<sub>a</sub>${fr(sb("ρ", "p"), sb("ρ", "a"))}${fr(sb("n", "a"), sb("n", "p"))} = 0,073 × 0,8 × ${fr("80", "156")}&nbsp;N/m ≈ 0,030&nbsp;N/m`], r: `${q("sgs")}<sub>p</sub> ≈ 0,030&nbsp;N/m` } },
    { id: "p6", nivel: 3, text: "Un ac de oțel uns cu grăsime (apa nu-l udă) este așezat pe suprafața apei. Care este diametrul maxim al acului pentru care el nu se scufundă? (ρ = 7850&nbsp;kg/m³, σ = 0,072&nbsp;N/m, g = 9,8&nbsp;m/s².)",
      cer: [{ l: "<i>d</i>", u: "mm", v: 1.54 }], indiciu: "Greutatea acului ρg(πd²/4)l trebuie echilibrată de forțele superficiale de pe cele două laturi lungi: 2σl.",
      rez: { seDa: [`${q("rhl")} = 7850&nbsp;kg/m³`, `${q("sgs")} = 0,072&nbsp;N/m`, `${q("g")} = 9,8&nbsp;m/s²`], si: ["datele sunt în SI"], pasi: [`Echilibru la limită: ${q("rhl")}${q("g")}${fr("π<i>d</i><sup>2</sup>", "4")}<i>l</i> = 2${q("sgs")}<i>l</i> ⇒ <i>d</i> = ${rad(fr(`8${q("sgs")}`, `π${q("rhl")}${q("g")}`))}`, `<i>d</i> = ${rad(fr("8 × 0,072", "π × 7850 × 9,8"))}&nbsp;m ≈ ${s("1,54", -3, "m")}`], r: `<i>d</i> ≈ 1,5&nbsp;mm` } }
  ]
};
P["3-2"] = { p: 92 };

/* ===================== 3.3 ===================== */
T["3-3"] = {
  intro: "Sarea, gheața și metalele au o structură ordonată, pe când sticla și ceara nu. Afli cum sunt așezate particulele în corpurile solide, de ce unele cristale au proprietăți diferite în direcții diferite și ce sunt cristalele lichide din ecranele telefoanelor.",
  invata: [
    { t: "p", h: `Corpurile solide își păstrează forma și volumul. După așezarea particulelor, ele se împart în două grupe mari: <b>corpuri cristaline</b> și <b>corpuri amorfe</b>.` },
    { t: "def", titlu: "Corpurile cristaline", h: `<p>În corpurile cristaline particulele (atomi, ioni sau molecule) sunt așezate ordonat, formând o <b>rețea cristalină</b>. Punctele în jurul cărora oscilează particulele se numesc <b>nodurile rețelei</b>.</p><p>Ordinea se păstrează în tot volumul cristalului: cristalele au <b>ordine la distanță</b>.</p>` },
    { t: "p", h: `Rețeaua cristalină poate fi construită prin repetarea în spațiu a unui paralelipiped mic, numit <b>celulă elementară</b>. De exemplu, la clorura de sodiu NaCl celula elementară este un cub: ionii de Na⁺ și Cl⁻ se alternează în nodurile lui, iar fiecare ion este înconjurat de 6 ioni de semn opus. Forma regulată a cristalelor de sare, cu fețe plane și unghiuri constante, reflectă simetria rețelei.` },
    { t: "fig", id: "t3retea", cap: "Celula elementară a clorurii de sodiu: ionii Na⁺ și Cl⁻ se alternează în nodurile unui cub.",
      pts: [
        { x: 69.4, y: 39.3, t: "Ionul de clor Cl⁻", d: "Bilele mari reprezintă ionii de clor; fiecare are 6 vecini de sodiu, pe cele trei axe.", k: ["cl"] },
        { x: 69.4, y: 57.1, t: "Ionul de sodiu Na⁺", d: "Bilele mici reprezintă ionii de sodiu, așezați între ionii de clor.", k: ["na"] },
        { x: 55.6, y: 93.6, t: "Celula elementară", d: "Repetând acest cub în toate direcțiile, obținem întregul cristal de sare. Latura lui este de circa 5,6·10⁻¹⁰ m.", k: ["a"] }
      ] },
    { t: "def", titlu: "Anizotropia", h: `<p>Într-un cristal, distanțele dintre particule și forțele de legătură sunt diferite în direcții diferite. De aceea proprietățile fizice ale unui cristal (rezistența mecanică, conductibilitatea termică și electrică, proprietățile optice) depind de direcție. Această proprietate se numește <b>anizotropie</b>.</p>` },
    { t: "p", h: `Un exemplu bun este grafitul. Atomii de carbon formează straturi plane în care legăturile sunt foarte puternice, iar între straturi legăturile sunt slabe. Straturile alunecă ușor unul pe altul, de aceea grafitul lasă urmă pe hârtie, dar se rupe greu de-a lungul straturilor. Conductibilitatea lui electrică de-a lungul straturilor este de câteva mii de ori mai mare decât perpendicular pe ele.` },
    { t: "def", titlu: "Monocristale și policristale", h: `<p>Un cristal mare, cu o singură rețea în tot volumul, se numește <b>monocristal</b> (cristalele de cuarț, de diamant, de sare). Monocristalele sunt anizotrope.</p><p>Majoritatea solidelor cristaline, de exemplu metalele, sunt <b>policristale</b>: ele sunt formate din foarte multe cristale mici, orientate haotic. Proprietățile lor se mediază pe toate direcțiile, de aceea <b>policristalele sunt izotrope</b>.</p>` },
    { t: "def", titlu: "Corpurile amorfe", h: `<p>În <b>corpurile amorfe</b> (sticla, ceara, chihlimbarul, rășinile, multe materiale plastice) particulele au doar <b>ordine locală</b>, ca în lichide. Corpurile amorfe pot fi privite ca lichide suprarăcite, cu viscozitate foarte mare: în timp ele curg foarte încet.</p><p>Corpurile amorfe sunt <b>izotrope</b> și nu au temperatură de topire determinată: la încălzire ele se înmoaie treptat.</p>` },
    { t: "fig", id: "t3amorf", cap: "Cuarțul cristalin are ordine la distanță, iar sticla de cuarț doar ordine locală.",
      pts: [
        { x: 45.8, y: 14.3, t: "Cuarțul cristalin", d: "Aceleași grupe de atomi se repetă regulat în tot cristalul: rețea cristalină.", k: ["a"] },
        { x: 95.8, y: 14.3, t: "Sticla de cuarț (amorfă)", d: "Fiecare atom are aproape aceiași vecini, dar ordinea nu se păstrează la distanță.", k: ["b"] }
      ] },
    { t: "def", titlu: "Cristalele lichide", h: `<p>Unele substanțe organice formate din molecule alungite trec la încălzire printr-o stare intermediară: ele curg ca lichidele, dar moleculele lor au o orientare comună, deci sunt anizotrope ca și cristalele. Această stare se numește <b>cristal lichid</b>. Ea a fost observată în 1888 de botanistul austriac Friedrich Reinitzer.</p><p>După modul de ordonare a moleculelor, cristalele lichide pot fi <b>nematice</b> (moleculele sunt paralele, dar centrele lor sunt așezate haotic), <b>smectice</b> (moleculele formează straturi) și <b>colesterice</b> (direcția moleculelor se rotește de la un strat la altul).</p>` },
    { t: "p", h: `Orientarea moleculelor unui cristal lichid se schimbă ușor sub acțiunea unui câmp electric, iar odată cu ea se schimbă modul în care el lasă să treacă lumina. Pe acest fenomen funcționează ecranele cu cristale lichide (LCD) ale ceasurilor, calculatoarelor, televizoarelor și telefoanelor.` },
    { t: "sim", nume: "cristal3" },
    { t: "exemplu", enunt: "Latura celulei elementare a cristalului de NaCl este <i>a</i> = 5,64·10⁻¹⁰&nbsp;m, iar într-o celulă se află în medie 4 ioni de Na⁺ și 4 ioni de Cl⁻. Calculează densitatea sării (M(NaCl) = 58,5&nbsp;g/mol).",
      seDa: [`<i>a</i> = ${s("5,64", -10, "m")}`, `în celulă 4 „molecule” NaCl`, `${q("Mm")} = 58,5&nbsp;g/mol`], si: [`${q("Mm")} = ${s("5,85", -2, "kg/mol")}`],
      pasi: [`Masa celulei: <i>m</i> = 4${fr(q("Mm"), q("NA"))} = 4 × ${fr(`5,85${p10(-2)}`, `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("3,89", -25, "kg")}`, `Volumul celulei: <i>V</i> = <i>a</i><sup>3</sup> = (5,64${p10(-10)})<sup>3</sup>&nbsp;m³ ≈ ${s("1,79", -28, "m³")}`, `${q("rhl")} = ${fr("<i>m</i>", "<i>V</i>")} = ${fr(`3,89${p10(-25)}`, `1,79${p10(-28)}`)}&nbsp;kg/m³ ≈ 2170&nbsp;kg/m³`],
      r: `ρ ≈ 2170&nbsp;kg/m³ (valoarea din tabele este 2160&nbsp;kg/m³)` },
    { t: "stop", q: "De ce o bucată de cupru are aceleași proprietăți în toate direcțiile, deși cuprul este o substanță cristalină?",
      opt: ["Cuprul este un corp amorf", "Bucata de cupru este un policristal, format din multe cristale mici orientate haotic", "Cristalele de cupru nu au rețea", "Cuprul este un cristal lichid"], c: 1,
      ex: "Fiecare cristal mic este anizotrop, dar orientarea lor haotică mediază proprietățile, iar policristalul este izotrop.",
      indiciu: "Gândește-te din ce este format un metal obișnuit." },
    { t: "ret", titlu: "Reține", h: `<p>Cristalele au rețea cristalină și ordine la distanță; monocristalele sunt anizotrope, policristalele izotrope.</p><p>Corpurile amorfe au doar ordine locală, sunt izotrope și nu au temperatură de topire determinată. Cristalele lichide curg ca lichidele și sunt anizotrope ca cristalele.</p>` },
    { t: "marimi", lista: ["rhl", "Mm", "NA"] },
    { t: "concepte", lista: ["corpuri cristaline", "rețea cristalină", "nodurile rețelei", "ordine la distanță", "celulă elementară", "anizotropie", "monocristal", "policristalele sunt izotrope", "corpurile amorfe", "cristal lichid"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Prin ce se deosebesc cristalele de corpurile amorfe?", opt: ["Cristalele au ordine la distanță, amorfele doar ordine locală", "Amorfele au rețea cristalină, cristalele nu", "Cristalele sunt mereu izotrope", "Amorfele au temperatură de topire determinată"], c: 0, ex: "În cristale particulele formează o rețea care se repetă în tot volumul; în corpurile amorfe ordinea este doar locală." },
    { id: "q2", tip: "af", text: "Monocristalele sunt anizotrope.", c: true, ex: "Adevărat: proprietățile unui monocristal depind de direcție." },
    { id: "q3", tip: "mult", text: "Care dintre corpurile de mai jos sunt amorfe?", opt: ["Sticla", "Sarea de bucătărie", "Ceara", "Chihlimbarul", "Fierul"], c: [0, 2, 3], ex: "Sticla, ceara și chihlimbarul sunt amorfe; sarea și fierul sunt cristaline." },
    { id: "q4", tip: "unic", text: "De ce grafitul lasă urmă pe hârtie?", opt: ["Pentru că este amorf", "Pentru că straturile de atomi, slab legate între ele, alunecă ușor unul pe altul", "Pentru că se topește la frecare", "Pentru că este un cristal lichid"], c: 1, ex: "În grafit legăturile din strat sunt puternice, iar cele dintre straturi slabe: un exemplu de anizotropie." },
    { id: "q5", tip: "af", text: "Corpurile amorfe au o temperatură de topire bine determinată.", c: false, ex: "Fals. La încălzire corpurile amorfe se înmoaie treptat." },
    { id: "q6", tip: "unic", text: "Câți ioni de semn opus înconjoară un ion din cristalul de NaCl?", opt: ["4", "6", "8", "12"], c: 1, ex: "Fiecare ion are câte doi vecini de semn opus pe fiecare dintre cele trei axe ale cubului: 6." },
    { id: "q7", tip: "comp", text: "Cristalul lichid a fost descoperit în anul ___.", num: true, c: [1888], ex: "Friedrich Reinitzer a observat starea de cristal lichid în 1888." },
    { id: "q8", tip: "unic", text: "Pe ce proprietate a cristalelor lichide se bazează ecranele LCD?", opt: ["Se topesc la temperatură joasă", "Orientarea moleculelor lor se schimbă ușor în câmp electric", "Emit lumină singure", "Sunt foarte dure"], c: 1, ex: "Câmpul electric rotește moleculele, iar odată cu ele se schimbă trecerea luminii prin strat." },
    { id: "q9", tip: "pot", text: "Potrivește noțiunea cu descrierea ei.", st: ["Monocristal", "Policristal", "Corp amorf", "Cristal lichid"], dr: ["Doar ordine locală, izotrop", "Curge, dar este anizotrop", "O singură rețea în tot volumul, anizotrop", "Multe cristale mici orientate haotic, izotrop"], c: [2, 3, 0, 1], ex: "Monocristal: o rețea; policristal: multe cristale; amorf: ordine locală; cristal lichid: curge și e anizotrop." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Câți atomi de cupru conține un cub de cupru cu volumul de 1&nbsp;cm³? (ρ = 8900&nbsp;kg/m³, M = 64&nbsp;g/mol.)",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 8.37 }], indiciu: "Masa cubului m = ρV, iar N = mNA/M.",
      rez: { seDa: [`<i>V</i> = 1&nbsp;cm³`, `${q("rhl")} = 8900&nbsp;kg/m³`, `${q("Mm")} = 64&nbsp;g/mol`], si: [`<i>V</i> = ${s("1", -6, "m³")}; ${q("Mm")} = ${s("6,4", -2, "kg/mol")}`], pasi: [`${q("m")} = ${q("rhl")}<i>V</i> = 8900 × 10<sup>−6</sup>&nbsp;kg = ${s("8,9", -3, "kg")}`, `${q("Nm")} = ${fr(`${q("m")}${q("NA")}`, q("Mm"))} = ${fr(`8,9${p10(-3)} × 6,02${p10(23)}`, `6,4${p10(-2)}`)} ≈ ${s("8,37", 22, "")}`], r: `${q("Nm")} ≈ ${s("8,4", 22, "")} atomi` } },
    { id: "p2", nivel: 1, text: "Estimează distanța medie dintre atomii de cupru, considerând că fiecărui atom îi revine un cub. Folosește datele din problema precedentă.",
      cer: [{ l: "<i>d</i>", u: U(-10, "m"), v: 2.29 }], indiciu: "V₁ = V/N, iar d = ∛V₁.",
      rez: { seDa: [`<i>V</i> = ${s("1", -6, "m³")}`, `${q("Nm")} = ${s("8,37", 22, "")}`], si: ["datele sunt în SI"], pasi: [`${sb("V", "1")} = ${fr("<i>V</i>", q("Nm"))} = ${fr("10<sup>−6</sup>", `8,37${p10(22)}`)}&nbsp;m³ ≈ ${s("1,19", -29, "m³")}`, `<i>d</i> = ∛${sb("V", "1")} ≈ ${s("2,29", -10, "m")}`], r: `<i>d</i> ≈ ${s("2,3", -10, "m")}` } },
    { id: "p3", nivel: 2, text: "Latura celulei elementare cubice a cristalului de clorură de potasiu KCl este de 6,29·10⁻¹⁰&nbsp;m, iar celula conține 4 ioni de K⁺ și 4 ioni de Cl⁻. Calculează densitatea cristalului (M(KCl) = 74,5&nbsp;g/mol).",
      cer: [{ l: q("rhl"), u: "kg/m³", v: 1990 }], indiciu: "ρ = 4M/(NA·a³).",
      rez: { seDa: [`<i>a</i> = ${s("6,29", -10, "m")}`, `${q("Mm")} = 74,5&nbsp;g/mol`], si: [`${q("Mm")} = ${s("7,45", -2, "kg/mol")}`], pasi: [`<i>m</i> = 4${fr(q("Mm"), q("NA"))} = ${fr(`4 × 7,45${p10(-2)}`, `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("4,95", -25, "kg")}`, `<i>V</i> = <i>a</i><sup>3</sup> ≈ ${s("2,49", -28, "m³")}`, `${q("rhl")} = ${fr("<i>m</i>", "<i>V</i>")} ≈ 1990&nbsp;kg/m³`], r: `${q("rhl")} ≈ 1990&nbsp;kg/m³` } },
    { id: "p4", nivel: 2, text: "Densitatea fierului este de 7800&nbsp;kg/m³, iar masa molară de 56&nbsp;g/mol. Câți atomi se află pe o porțiune de 1&nbsp;cm dintr-un rând de atomi, dacă distanța dintre ei este aproximativ ∛(M/(ρNA))?",
      cer: [{ l: "<i>n</i>", u: U(7, ""), v: 4.38 }], indiciu: "Calculează întâi distanța d dintre atomi, apoi n = l/d.",
      rez: { seDa: [`${q("rhl")} = 7800&nbsp;kg/m³`, `${q("Mm")} = 56&nbsp;g/mol`, `<i>l</i> = 1&nbsp;cm`], si: [`${q("Mm")} = ${s("5,6", -2, "kg/mol")}; <i>l</i> = 0,01&nbsp;m`], pasi: [`<i>d</i> = ∛(${fr(q("Mm"), `${q("rhl")}${q("NA")}`)}) = ∛(1,19${p10(-29)})&nbsp;m ≈ ${s("2,28", -10, "m")}`, `<i>n</i> = ${fr("<i>l</i>", "<i>d</i>")} = ${fr("0,01", `2,28${p10(-10)}`)} ≈ ${s("4,38", 7, "")}`], r: `<i>n</i> ≈ ${s("4,4", 7, "")} atomi (circa 44 de milioane)` } },
    { id: "p5", nivel: 3, text: "Diamantul și grafitul sunt formate din aceiași atomi de carbon (M = 12&nbsp;g/mol). Densitatea diamantului este de 3500&nbsp;kg/m³, iar a grafitului de 2200&nbsp;kg/m³. Câți atomi conține câte 1&nbsp;cm³ din fiecare și de câte ori diferă volumul ce revine unui atom?",
      cer: [{ l: `${q("Nm")}<sub>d</sub>`, u: U(23, ""), v: 1.76 }, { l: `${q("Nm")}<sub>g</sub>`, u: U(23, ""), v: 1.10 }, { l: `${sb("V", "g")}/${sb("V", "d")}`, u: "", v: 1.59 }], indiciu: "N = ρVNA/M; volumul ce revine unui atom este invers proporțional cu densitatea.",
      rez: { seDa: [`${sb("ρ", "d")} = 3500&nbsp;kg/m³; ${sb("ρ", "g")} = 2200&nbsp;kg/m³`, `<i>V</i> = 1&nbsp;cm³; ${q("Mm")} = 12&nbsp;g/mol`], si: [`<i>V</i> = ${s("1", -6, "m³")}; ${q("Mm")} = ${s("1,2", -2, "kg/mol")}`], pasi: [`${q("Nm")}<sub>d</sub> = ${fr(`${sb("ρ", "d")}<i>V</i>${q("NA")}`, q("Mm"))} = ${fr(`3500 × 10<sup>−6</sup> × 6,02${p10(23)}`, `1,2${p10(-2)}`)} ≈ ${s("1,76", 23, "")}`, `${q("Nm")}<sub>g</sub> = ${fr(`2200 × 10<sup>−6</sup> × 6,02${p10(23)}`, `1,2${p10(-2)}`)} ≈ ${s("1,10", 23, "")}`, `${fr(sb("V", "g"), sb("V", "d"))} = ${fr(sb("ρ", "d"), sb("ρ", "g"))} = ${fr("3500", "2200")} ≈ 1,59`], r: `în diamant atomii sunt așezați de ≈1,6 ori mai compact` } },
    { id: "p6", nivel: 3, text: "Gheața are densitatea de 900&nbsp;kg/m³, iar apa de 1000&nbsp;kg/m³. Cu cât la sută crește volumul apei la înghețare? Explică de ce structura cristalină a gheții este „mai afânată” decât structura apei.",
      cer: [{ l: "Δ<i>V</i>/<i>V</i>", u: "%", v: 11.1 }], indiciu: "La înghețare masa se păstrează: V = m/ρ.",
      rez: { seDa: [`${sb("ρ", "g")} = 900&nbsp;kg/m³`, `${sb("ρ", "a")} = 1000&nbsp;kg/m³`], si: ["datele sunt în SI"], pasi: [`${fr("Δ<i>V</i>", "<i>V</i>")} = ${fr(`${sb("V", "g")} − ${sb("V", "a")}`, sb("V", "a"))} = ${fr(sb("ρ", "a"), sb("ρ", "g"))} − 1 = ${fr("1000", "900")} − 1 ≈ 0,111`, `În gheață fiecare moleculă de apă este legată de doar 4 vecini, într-o rețea cu goluri mari; în apa lichidă moleculele umplu parțial aceste goluri.`], r: `volumul crește cu ≈ 11&nbsp;%` } }
  ]
};
P["3-3"] = { p: 101 };

/* ===================== 3.4 ===================== */
T["3-4"] = {
  intro: "Un arc revine la forma inițială, iar o sârmă de cupru îndoită rămâne îndoită. Afli ce mărimi descriu deformarea unui corp, cum se scrie legea lui Hooke pentru o bară și cât de tare poate fi întins un cablu până se rupe.",
  invata: [
    { t: "p", h: `Sub acțiunea forțelor exterioare corpurile solide își schimbă forma sau dimensiunile, adică se <b>deformează</b>. Deformarea apare deoarece forțele exterioare schimbă distanțele dintre particulele rețelei cristaline, iar între particule apar forțe care se opun acestei schimbări: <b>forțele elastice</b>.` },
    { t: "def", titlu: "Deformarea elastică și deformarea plastică", h: `<p>Deformarea care dispare după încetarea acțiunii forței se numește <b>deformare elastică</b>. Deformarea care se păstrează, cel puțin parțial, se numește <b>deformare plastică</b> (remanentă).</p><p>Principalele tipuri de deformări sunt: <b>întinderea</b> (comprimarea), <b>forfecarea</b>, <b>încovoierea</b> și <b>torsiunea</b>.</p>` },
    { t: "p", h: `Studiem deformarea de întindere a unei bare cu lungimea inițială ${q("l0")} și aria secțiunii transversale ${q("Sec")}. Sub acțiunea forței deformatoare ${q("Fd")}, bara se alungește cu ${q("dl")}.` },
    { t: "fbox", titlu: "alungirii relative", f: `${q("epl")} = ${fr(q("dl"), q("l0"))}`, q: ["epl", "dl", "l0"], forme: { dl: `${q("dl")} = ${q("epl")}${q("l0")}` }, nota: "Alungirea relativă arată ce parte din lungimea inițială reprezintă alungirea. Ea nu are unitate; deseori se exprimă în procente." },
    { t: "fbox", titlu: "tensiunii mecanice", f: `${q("smc")} = ${fr(q("Fd"), q("Sec"))}`, q: ["smc", "Fd", "Sec"], forme: { Fd: `${q("Fd")} = ${q("smc")}${q("Sec")}`, Sec: `${q("Sec")} = ${fr(q("Fd"), q("smc"))}` }, nota: "Tensiunea mecanică este forța elastică ce revine unei unități de arie a secțiunii transversale. În SI [σ] = N/m² = Pa." },
    { t: "p", h: `Dependența tensiunii mecanice de alungirea relativă se numește <b>diagrama alungirilor</b>. Pentru un metal ea are mai multe porțiuni.` },
    { t: "fig", id: "t3diagrama", cap: "Diagrama alungirilor unei bare metalice: tensiunea mecanică în funcție de alungirea relativă.",
      pts: [
        { x: 22.9, y: 71.4, t: "Porțiunea OA: legea lui Hooke", d: "Tensiunea este proporțională cu alungirea relativă: σ = Eε. Punctul A corespunde limitei de proporționalitate.", k: ["oa"] },
        { x: 34.7, y: 50.0, t: "Limita de elasticitate σe", d: "Până la punctul B deformarea este elastică: după îndepărtarea forței bara revine la lungimea inițială.", k: ["b"] },
        { x: 47.2, y: 46.4, t: "Curgerea și deformarea plastică", d: "După B bara se alungește mult la o creștere mică a tensiunii, iar o parte din alungire rămâne.", k: ["cd"] },
        { x: 83.3, y: 10.7, t: "Rezistența de rupere σr", d: "Tensiunea maximă pe care o suportă materialul; după ea bara se subțiază local și se rupe în punctul E.", k: ["r"] }
      ] },
    { t: "def", titlu: "Legea lui Hooke", h: `<p>La deformări elastice mici, tensiunea mecanică este direct proporțională cu alungirea relativă (Robert Hooke, 1676):</p><p style="text-align:center">${q("smc")} = ${q("Ey")}${q("epl")}</p><p>Coeficientul ${q("Ey")} se numește <b>modulul lui Young</b> (modulul de elasticitate). El depinde doar de material și se măsoară, ca și tensiunea, în pascali.</p>` },
    { t: "fbox", titlu: "legii lui Hooke", f: `${fr(q("Fd"), q("Sec"))} = ${q("Ey")}${fr(q("dl"), q("l0"))}`, q: ["Fd", "Sec", "Ey", "dl", "l0"], forme: { dl: `${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)}`, Ey: `${q("Ey")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Sec")}${q("dl")}`)}`, Fd: `${q("Fd")} = ${fr(`${q("Ey")}${q("Sec")}`, q("l0"))}${q("dl")}` }, nota: "Comparând cu F = kΔl, obținem constanta de elasticitate a barei: k = ES/l₀. Ea depinde de material și de dimensiunile barei." },
    { t: "sim", nume: "hooke3" },
    { t: "def", titlu: "Rezistența de rupere și coeficientul de siguranță", h: `<p>Tensiunea maximă pe care o poate suporta un material fără să se rupă se numește <b>rezistență de rupere</b> ${q("sgr")}. Pentru oțel ea este de circa 5·10⁸&nbsp;Pa, iar pentru aluminiu de 1,1·10⁸&nbsp;Pa.</p><p>În construcții se admite o tensiune de câteva ori mai mică decât ${q("sgr")}. Raportul <i>x</i> = ${q("sgr")}/${q("smc")} se numește <b>coeficient de siguranță</b>.</p><p>Materialele care se rup la deformări mici, fără deformare plastică (sticla, porțelanul, fonta), se numesc <b>casante</b>, iar cele care suportă deformări plastice mari (cuprul, plumbul, aurul) se numesc <b>plastice</b>.</p>` },
    { t: "exemplu", enunt: "De un cablu de aluminiu se suspendă un corp cu masa de 200&nbsp;kg. Ce arie trebuie să aibă secțiunea cablului, dacă coeficientul de siguranță este 5? Ce alungire relativă are cablul? (σr = 1,1·10⁸&nbsp;Pa, E = 7·10¹⁰&nbsp;Pa, g = 10&nbsp;m/s².)",
      seDa: [`${q("m")} = 200&nbsp;kg`, `<i>x</i> = 5`, `${q("sgr")} = ${s("1,1", 8, "Pa")}`, `${q("Ey")} = ${s("7", 10, "Pa")}`], si: ["datele sunt în SI"],
      pasi: [`Tensiunea admisă: ${q("smc")} = ${fr(q("sgr"), "<i>x</i>")} = ${fr(`1,1${p10(8)}`, "5")}&nbsp;Pa = ${s("2,2", 7, "Pa")}`, `${q("Sec")} = ${fr(`${q("m")}${q("g")}`, q("smc"))} = ${fr("2000", `2,2${p10(7)}`)}&nbsp;m² ≈ ${s("9,1", -5, "m²")} = 0,91&nbsp;cm²`, `${q("epl")} = ${fr(q("smc"), q("Ey"))} = ${fr(`2,2${p10(7)}`, `7${p10(10)}`)} ≈ ${s("3,1", -4, "")}`],
      r: `${q("Sec")} ≈ 0,91&nbsp;cm²; ${q("epl")} ≈ ${s("3,1", -4, "")} (0,031&nbsp;%)` },
    { t: "stop", q: "Două sârme din același material au aceeași lungime, dar diametrul uneia este de 2 ori mai mare. Sub aceeași forță, cum diferă alungirile lor?",
      opt: ["Sunt egale", "Sârma groasă se alungește de 2 ori mai puțin", "Sârma groasă se alungește de 4 ori mai puțin", "Sârma groasă se alungește de 2 ori mai mult"], c: 2,
      ex: "Δl = Fl₀/(ES), iar aria secțiunii crește de 4 ori când diametrul crește de 2 ori.",
      indiciu: "Aria secțiunii este proporțională cu pătratul diametrului." },
    { t: "ist", titlu: "Robert Hooke (1635–1703)", h: `<p>Fizician englez, contemporan cu Newton. A formulat legea deformărilor elastice, a perfecționat microscopul și a introdus termenul de „celulă” în biologie, studiind la microscop o bucată de plută.</p>` },
    { t: "ret", titlu: "Reține", h: `<p>${q("epl")} = ${q("dl")}/${q("l0")}; ${q("smc")} = ${q("Fd")}/${q("Sec")}; legea lui Hooke: ${q("smc")} = ${q("Ey")}${q("epl")}, valabilă la deformări elastice mici.</p><p>Rezistența de rupere ${q("sgr")} este tensiunea maximă suportată; coeficientul de siguranță <i>x</i> = ${q("sgr")}/${q("smc")}.</p>` },
    { t: "marimi", lista: ["epl", "dl", "l0", "smc", "Fd", "Sec", "Ey", "sgr"] },
    { t: "concepte", lista: ["deformează", "deformare elastică", "deformare plastică", "diagrama alungirilor", "Legea lui Hooke", "modulul lui Young", "rezistență de rupere", "coeficient de siguranță", "casante"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce deformare dispare după încetarea acțiunii forței?", opt: ["Plastică", "Elastică", "Remanentă", "Orice deformare"], c: 1, ex: "Deformarea elastică dispare, cea plastică rămâne." },
    { id: "q2", tip: "unic", text: "Care este unitatea tensiunii mecanice în SI?", opt: ["N", "N/m", "Pa", "J"], c: 2, ex: "σ = F/S, deci [σ] = N/m² = Pa." },
    { id: "q3", tip: "af", text: "Modulul lui Young depinde de lungimea barei.", c: false, ex: "Fals. Modulul lui Young depinde doar de material; de dimensiuni depinde constanta k = ES/l₀." },
    { id: "q4", tip: "comp", text: "O bară cu lungimea de 2&nbsp;m s-a alungit cu 1&nbsp;mm. Alungirea ei relativă este ___ ·10⁻⁴.", num: true, c: [5], ex: "ε = Δl/l₀ = 0,001/2 = 5·10⁻⁴." },
    { id: "q5", tip: "mult", text: "Care materiale sunt casante?", opt: ["Sticla", "Cuprul", "Porțelanul", "Fonta", "Plumbul"], c: [0, 2, 3], ex: "Sticla, porțelanul și fonta se rup fără deformare plastică; cuprul și plumbul sunt plastice." },
    { id: "q6", tip: "unic", text: "Cum se schimbă constanta de elasticitate a unei sârme dacă o tăiem în jumătate?", opt: ["Scade de 2 ori", "Nu se schimbă", "Crește de 2 ori", "Crește de 4 ori"], c: 2, ex: "k = ES/l₀: la o lungime de 2 ori mai mică, k crește de 2 ori." },
    { id: "q7", tip: "af", text: "Legea lui Hooke este valabilă până la rezistența de rupere.", c: false, ex: "Fals. Legea lui Hooke este valabilă doar la deformări elastice mici, până la limita de proporționalitate." },
    { id: "q8", tip: "unic", text: "Coeficientul de siguranță al unui cablu este 4. Ce înseamnă aceasta?", opt: ["Cablul se poate alungi de 4 ori", "Tensiunea din cablu este de 4 ori mai mică decât rezistența de rupere", "Cablul suportă 4 corpuri", "Modulul lui Young este de 4 ori mai mare"], c: 1, ex: "x = σr/σ = 4: tensiunea admisă este o pătrime din rezistența de rupere." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu formula ei.", st: ["Alungirea relativă", "Tensiunea mecanică", "Legea lui Hooke", "Constanta de elasticitate a barei"], dr: ["σ = Eε", "k = ES/l₀", "ε = Δl/l₀", "σ = F/S"], c: [2, 3, 0, 1], ex: "ε = Δl/l₀; σ = F/S; σ = Eε; k = ES/l₀." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O sârmă cu lungimea de 4&nbsp;m s-a alungit cu 2&nbsp;mm sub acțiunea unei forțe. Determină alungirea relativă.",
      cer: [{ l: q("epl"), u: U(-4, ""), v: 5 }], indiciu: "ε = Δl/l₀.",
      rez: { seDa: [`${q("l0")} = 4&nbsp;m`, `${q("dl")} = 2&nbsp;mm`], si: [`${q("dl")} = ${s("2", -3, "m")}`], pasi: [`${q("epl")} = ${fr(q("dl"), q("l0"))} = ${fr(`2${p10(-3)}`, "4")} = ${s("5", -4, "")}`], r: `${q("epl")} = ${s("5", -4, "")} (0,05&nbsp;%)` } },
    { id: "p2", nivel: 1, text: "De o bară cu aria secțiunii de 2&nbsp;cm² este suspendat un corp cu masa de 400&nbsp;kg. Determină tensiunea mecanică din bară (g = 10&nbsp;m/s²).",
      cer: [{ l: q("smc"), u: U(7, "Pa"), v: 2 }], indiciu: "σ = F/S = mg/S.",
      rez: { seDa: [`${q("Sec")} = 2&nbsp;cm²`, `${q("m")} = 400&nbsp;kg`], si: [`${q("Sec")} = ${s("2", -4, "m²")}`], pasi: [`${q("smc")} = ${fr(`${q("m")}${q("g")}`, q("Sec"))} = ${fr("4000", `2${p10(-4)}`)}&nbsp;Pa = ${s("2", 7, "Pa")}`], r: `${q("smc")} = ${s("2", 7, "Pa")} = 20&nbsp;MPa` } },
    { id: "p3", nivel: 2, text: "O sârmă de oțel cu lungimea de 2&nbsp;m și diametrul de 0,15&nbsp;mm este întinsă cu forța de 2,25&nbsp;N. Cu cât se alungește sârma? (E = 2·10¹¹&nbsp;Pa.)",
      cer: [{ l: q("dl"), u: "mm", v: 1.27 }], indiciu: "S = πd²/4, iar Δl = Fl₀/(ES).",
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `<i>d</i> = 0,15&nbsp;mm`, `${q("Fd")} = 2,25&nbsp;N`, `${q("Ey")} = ${s("2", 11, "Pa")}`], si: [`<i>d</i> = ${s("1,5", -4, "m")}`], pasi: [`${q("Sec")} = ${fr("π<i>d</i><sup>2</sup>", "4")} = ${fr(`3,14 × (1,5${p10(-4)})<sup>2</sup>`, "4")}&nbsp;m² ≈ ${s("1,77", -8, "m²")}`, `${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr("2,25 × 2", `2${p10(11)} × 1,77${p10(-8)}`)}&nbsp;m ≈ ${s("1,27", -3, "m")}`], r: `${q("dl")} ≈ 1,3&nbsp;mm` } },
    { id: "p4", nivel: 2, text: "O sârmă de cupru cu lungimea de 1&nbsp;m și aria secțiunii de 1&nbsp;mm² s-a alungit cu 2&nbsp;mm sub acțiunea forței de 240&nbsp;N. Determină modulul lui Young al cuprului. Este deformarea elastică, dacă limita de elasticitate a cuprului este 2,4·10⁸&nbsp;Pa?",
      cer: [{ l: q("Ey"), u: U(11, "Pa"), v: 1.2 }], indiciu: "E = Fl₀/(SΔl); compară σ = F/S cu limita de elasticitate.",
      rez: { seDa: [`${q("l0")} = 1&nbsp;m`, `${q("Sec")} = 1&nbsp;mm²`, `${q("dl")} = 2&nbsp;mm`, `${q("Fd")} = 240&nbsp;N`], si: [`${q("Sec")} = ${s("1", -6, "m²")}; ${q("dl")} = ${s("2", -3, "m")}`], pasi: [`${q("Ey")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Sec")}${q("dl")}`)} = ${fr("240 × 1", `10<sup>−6</sup> × 2${p10(-3)}`)}&nbsp;Pa = ${s("1,2", 11, "Pa")}`, `${q("smc")} = ${fr(q("Fd"), q("Sec"))} = ${s("2,4", 8, "Pa")}: tensiunea a atins chiar limita de elasticitate, deci deformarea este încă elastică, dar la limită`], r: `${q("Ey")} = ${s("1,2", 11, "Pa")}` } },
    { id: "p5", nivel: 3, text: "O bară de aluminiu cu lungimea de 2&nbsp;m și aria secțiunii de 5&nbsp;cm² este comprimată de o forță de 5&nbsp;kN. Determină scurtarea barei și energia potențială a deformării elastice (E = 7·10¹⁰&nbsp;Pa).",
      cer: [{ l: q("dl"), u: U(-4, "m"), v: 2.86 }, { l: "<i>E</i><sub>p</sub>", u: "J", v: 0.714 }], indiciu: "Δl = Fl₀/(ES); energia deformării elastice Ep = FΔl/2.",
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `${q("Sec")} = 5&nbsp;cm²`, `${q("Fd")} = 5&nbsp;kN`, `${q("Ey")} = ${s("7", 10, "Pa")}`], si: [`${q("Sec")} = ${s("5", -4, "m²")}; ${q("Fd")} = ${s("5", 3, "N")}`], pasi: [`${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr(`5${p10(3)} × 2`, `7${p10(10)} × 5${p10(-4)}`)}&nbsp;m ≈ ${s("2,86", -4, "m")}`, `<i>E</i><sub>p</sub> = ${fr(`${q("Fd")}${q("dl")}`, "2")} = ${fr(`5${p10(3)} × 2,86${p10(-4)}`, "2")}&nbsp;J ≈ 0,71&nbsp;J`], r: `${q("dl")} ≈ 0,29&nbsp;mm; <i>E</i><sub>p</sub> ≈ 0,71&nbsp;J` } },
    { id: "p6", nivel: 3, text: "Ce lungime maximă poate avea un fir de oțel suspendat vertical, ca să nu se rupă sub propria greutate? (σr = 5·10⁸&nbsp;Pa, ρ = 7800&nbsp;kg/m³, g = 9,8&nbsp;m/s².)",
      cer: [{ l: "<i>l</i>", u: "km", v: 6.54 }], indiciu: "În punctul de suspensie tensiunea este ρSlg/S = ρgl; ea nu depinde de aria secțiunii.",
      rez: { seDa: [`${q("sgr")} = ${s("5", 8, "Pa")}`, `${q("rhl")} = 7800&nbsp;kg/m³`, `${q("g")} = 9,8&nbsp;m/s²`], si: ["datele sunt în SI"], pasi: [`Tensiunea maximă este sus: ${q("smc")} = ${fr(`${q("rhl")}${q("Sec")}<i>l</i>${q("g")}`, q("Sec"))} = ${q("rhl")}${q("g")}<i>l</i>`, `<i>l</i> = ${fr(q("sgr"), `${q("rhl")}${q("g")}`)} = ${fr(`5${p10(8)}`, "7800 × 9,8")}&nbsp;m ≈ 6540&nbsp;m`], r: `<i>l</i> ≈ 6,5&nbsp;km, oricare ar fi grosimea firului` } }
  ]
};
P["3-4"] = { p: 106 };

/* ===================== 3.5 ===================== */
T["3-5"] = {
  intro: "Șinele de cale ferată se pun cu mici goluri între ele, iar firele electrice atârnă mai mult vara decât iarna. Afli cum se schimbă dimensiunile corpurilor la încălzire, cum se calculează această schimbare și de ce apa se comportă altfel decât celelalte lichide.",
  invata: [
    { t: "p", h: `La încălzire amplitudinea oscilațiilor particulelor crește, iar distanța medie dintre ele se mărește. De aceea aproape toate corpurile își măresc dimensiunile la încălzire. Acest fenomen se numește <b>dilatare termică</b>.` },
    { t: "def", titlu: "Dilatarea în volum", h: `<p>Experiența arată că variația relativă a volumului unui corp este proporțională cu variația temperaturii: Δ<i>V</i>/${q("V0d")} = ${q("beV")}Δ<i>T</i>. Coeficientul ${q("beV")} se numește <b>coeficientul dilatării termice în volum</b>; în SI se măsoară în K⁻¹.</p><p>Pentru lichide ${q("beV")} este de ordinul 10⁻³…10⁻⁴&nbsp;K⁻¹, iar pentru solide de 10⁻⁵…10⁻⁶&nbsp;K⁻¹: lichidele se dilată mult mai puternic decât solidele.</p>` },
    { t: "fbox", titlu: "volumului la temperatura t", f: `<i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")})`, q: ["V0d", "beV", "tg"], forme: { beV: `${q("beV")} = ${fr("Δ<i>V</i>", `${q("V0d")}Δ<i>T</i>`)}` }, nota: "V₀ este volumul la 0 °C, iar t temperatura în grade Celsius. Formula se aplică pentru lichide și solide." },
    { t: "p", h: `Masa corpului nu se schimbă la încălzire, iar volumul crește. De aceea densitatea scade: ${q("rhl")} = ${fr(sb("ρ", "0"), `1 + ${q("beV")}${q("tg")}`)}. Din acest motiv lichidul încălzit de jos urcă, iar cel rece coboară: așa apar curenții de convecție.` },
    { t: "def", titlu: "Anomalia apei", h: `<p>Apa se comportă diferit de alte lichide: la încălzire de la 0&nbsp;°C la 4&nbsp;°C volumul ei <b>scade</b>, iar peste 4&nbsp;°C crește. Astfel apa are <b>densitatea maximă la 4&nbsp;°C</b> (1000&nbsp;kg/m³).</p><p>Iarna apa de la suprafața lacului se răcește și coboară, până când toată apa ajunge la 4&nbsp;°C. Răcindu-se mai departe, apa de sus devine mai ușoară și rămâne la suprafață, unde îngheață. Gheața, mai ușoară decât apa, plutește și protejează de îngheț apa de dedesubt, în care iernează peștii.</p>` },
    { t: "fig", id: "t3anomalie", cap: "Densitatea apei în funcție de temperatură: maximul este la 4 °C.",
      pts: [
        { x: 41.7, y: 14.3, t: "Maximul densității la 4 °C", d: "Apa la 4 °C este cea mai grea și ajunge iarna pe fundul lacurilor.", k: ["m"] },
        { x: 20.8, y: 67.9, t: "Între 0 și 4 °C", d: "La încălzire volumul apei scade, iar densitatea crește: comportare anormală.", k: ["a"] },
        { x: 77.8, y: 71.4, t: "Peste 4 °C", d: "Apa se dilată ca orice lichid: densitatea scade când temperatura crește.", k: ["b"] }
      ] },
    { t: "def", titlu: "Dilatarea liniară a solidelor", h: `<p>Pentru corpurile alungite (bare, șine, fire) contează mai ales variația lungimii: Δ<i>l</i>/${q("l0")} = ${q("alL")}Δ<i>T</i>. Coeficientul ${q("alL")} se numește <b>coeficientul dilatării termice liniare</b>.</p><p>Pentru un corp izotrop coeficienții sunt legați prin relația ${q("beV")} = 3${q("alL")}, iar aria suprafeței variază după formula <i>S</i> = ${sb("S", "0")}(1 + 2${q("alL")}${q("tg")}).</p>` },
    { t: "fbox", titlu: "lungimii la temperatura t", f: `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")})`, q: ["l0", "alL", "tg"], forme: { alL: `${q("alL")} = ${fr("Δ<i>l</i>", `${q("l0")}Δ<i>T</i>`)}` }, nota: "Aici l₀ este lungimea la 0 °C. Pentru oțel α ≈ 1,2·10⁻⁵ K⁻¹, pentru cupru 1,7·10⁻⁵ K⁻¹, pentru aluminiu 2,4·10⁻⁵ K⁻¹." },
    { t: "sim", nume: "dilatare3" },
    { t: "p", h: `Dilatarea termică trebuie luată în seamă în tehnică. Între șine se lasă goluri, podurile se sprijină pe role, conductele lungi au porțiuni îndoite (compensatoare), iar firele electrice se montează vara mai slab întinse. Dacă un corp nu se poate dilata liber, în el apar tensiuni mecanice mari: o bară de oțel fixată între doi pereți și încălzită cu doar 20&nbsp;K ar avea o tensiune σ = <i>E</i>${q("alL")}Δ<i>T</i> ≈ 53&nbsp;MPa. Dilatarea este și folosită: <b>lama bimetalică</b>, din două metale cu coeficienți diferiți, se curbează la încălzire și închide sau deschide un circuit în termostate.` },
    { t: "exemplu", enunt: "O bilă de fier primește cantitatea de căldură de 2&nbsp;MJ. Cu cât crește volumul ei? (ρ = 7800&nbsp;kg/m³, c = 460&nbsp;J/(kg·K), α = 1,2·10⁻⁵&nbsp;K⁻¹.)",
      seDa: [`${q("Qc")} = 2&nbsp;MJ`, `${q("rhl")} = 7800&nbsp;kg/m³`, `${q("cs")} = 460&nbsp;J/(kg·K)`, `${q("alL")} = ${s("1,2", -5, "K⁻¹")}`], si: [`${q("Qc")} = ${s("2", 6, "J")}`],
      pasi: [`Încălzirea bilei: Δ<i>T</i> = ${fr(q("Qc"), `${q("m")}${q("cs")}`)}, unde ${q("m")} = ${q("rhl")}<i>V</i>`, `Δ<i>V</i> = ${q("beV")}<i>V</i>Δ<i>T</i> = 3${q("alL")}<i>V</i>${fr(q("Qc"), `${q("rhl")}<i>V</i>${q("cs")}`)} = ${fr(`3${q("alL")}${q("Qc")}`, `${q("rhl")}${q("cs")}`)}`, `Δ<i>V</i> = ${fr(`3 × 1,2${p10(-5)} × 2${p10(6)}`, "7800 × 460")}&nbsp;m³ ≈ ${s("2,0", -5, "m³")}`],
      r: `Δ<i>V</i> ≈ 20&nbsp;cm³, oricare ar fi volumul bilei` },
    { t: "stop", q: "De ce iarna lacurile îngheață doar la suprafață, nu și la fund?",
      opt: ["Pentru că fundul este încălzit de Soare", "Pentru că apa are densitatea maximă la 4 °C, iar apa mai rece și gheața rămân deasupra", "Pentru că gheața este mai grea decât apa", "Pentru că apa nu se dilată"], c: 1,
      ex: "Apa la 4 °C, cea mai densă, se adună la fund; apa mai rece rămâne sus, îngheață, iar gheața plutește și izolează lacul.",
      indiciu: "Amintește-ți la ce temperatură apa are densitatea maximă." },
    { t: "ret", titlu: "Reține", h: `<p><i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")}); <i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")}); ${q("beV")} = 3${q("alL")}; ${q("rhl")} = ${sb("ρ", "0")}/(1 + ${q("beV")}${q("tg")}).</p><p>Apa are densitatea maximă la 4&nbsp;°C. Un corp care nu se poate dilata liber capătă tensiunea σ = <i>E</i>${q("alL")}Δ<i>T</i>.</p>` },
    { t: "marimi", lista: ["beV", "V0d", "alL", "l0", "tg", "rhl"] },
    { t: "concepte", lista: ["dilatare termică", "coeficientul dilatării termice în volum", "densitatea maximă la 4", "coeficientul dilatării termice liniare", "lama bimetalică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce corpurile se dilată la încălzire?", opt: ["Crește numărul particulelor", "Crește amplitudinea oscilațiilor particulelor și distanța medie dintre ele", "Crește masa particulelor", "Particulele se topesc"], c: 1, ex: "La încălzire particulele oscilează mai puternic, iar distanța medie dintre ele crește." },
    { id: "q2", tip: "af", text: "Lichidele se dilată mai puternic decât solidele.", c: true, ex: "Adevărat: β pentru lichide este de 10–100 de ori mai mare decât pentru solide." },
    { id: "q3", tip: "unic", text: "Care este relația dintre coeficientul de dilatare în volum și cel liniar?", opt: ["β = α", "β = 2α", "β = 3α", "β = α³"], c: 2, ex: "Fiecare dintre cele trei dimensiuni crește cu αΔT, deci volumul crește cu ≈ 3αΔT." },
    { id: "q4", tip: "comp", text: "O șină de oțel (α = 1,2·10⁻⁵&nbsp;K⁻¹) cu lungimea de 12,5&nbsp;m se încălzește de la 0 la 50&nbsp;°C. Ea se alungește cu ___ mm.", num: true, c: [7.5], ex: "Δl = l₀αΔT = 12,5 × 1,2·10⁻⁵ × 50 = 7,5·10⁻³ m." },
    { id: "q5", tip: "af", text: "La încălzirea apei de la 0 la 4&nbsp;°C volumul ei crește.", c: false, ex: "Fals. Între 0 și 4 °C volumul apei scade: este anomalia apei." },
    { id: "q6", tip: "unic", text: "Cum se schimbă densitatea unui lichid obișnuit la încălzire?", opt: ["Crește", "Scade", "Nu se schimbă", "Întâi crește, apoi scade"], c: 1, ex: "Masa rămâne aceeași, iar volumul crește: ρ = ρ₀/(1 + βt)." },
    { id: "q7", tip: "mult", text: "În care situații se ține cont de dilatarea termică?", opt: ["Golurile dintre șine", "Compensatoarele conductelor", "Lama bimetalică a termostatului", "Culoarea vopselei unui pod"], c: [0, 1, 2], ex: "Golurile, compensatoarele și lama bimetalică țin cont de dilatare; culoarea vopselei nu ține de ea." },
    { id: "q8", tip: "unic", text: "O placă metalică are în mijloc un orificiu. Ce se întâmplă cu orificiul la încălzirea plăcii?", opt: ["Se micșorează", "Se mărește", "Rămâne la fel", "Se astupă"], c: 1, ex: "Placa se dilată ca o fotografie mărită: toate dimensiunile ei cresc, inclusiv orificiul." },
    { id: "q9", tip: "pot", text: "Potrivește formula cu ce descrie.", st: ["l = l₀(1 + αt)", "V = V₀(1 + βt)", "S = S₀(1 + 2αt)", "ρ = ρ₀/(1 + βt)"], dr: ["Aria la temperatura t", "Densitatea la temperatura t", "Lungimea la temperatura t", "Volumul la temperatura t"], c: [2, 3, 0, 1], ex: "Lungimea, volumul, aria și densitatea la temperatura t." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un fir de cupru (α = 1,7·10⁻⁵&nbsp;K⁻¹) are la 0&nbsp;°C lungimea de 50&nbsp;m. Ce lungime are la 40&nbsp;°C?",
      cer: [{ l: "<i>l</i>", u: "m", v: 50.034 }], indiciu: "l = l₀(1 + αt).",
      rez: { seDa: [`${q("l0")} = 50&nbsp;m`, `${q("alL")} = ${s("1,7", -5, "K⁻¹")}`, `${q("tg")} = 40&nbsp;°C`], si: ["datele sunt în SI"], pasi: [`Δ<i>l</i> = ${q("l0")}${q("alL")}${q("tg")} = 50 × 1,7${p10(-5)} × 40&nbsp;m = 0,034&nbsp;m`, `<i>l</i> = ${q("l0")} + Δ<i>l</i> = 50,034&nbsp;m`], r: `<i>l</i> = 50,034&nbsp;m (cu 3,4&nbsp;cm mai lung)` } },
    { id: "p2", nivel: 1, text: "Un lichid cu β = 10⁻³&nbsp;K⁻¹ se încălzește cu 25&nbsp;K. Cu câte procente crește volumul lui?",
      cer: [{ l: "Δ<i>V</i>/<i>V</i>", u: "%", v: 2.5 }], indiciu: "ΔV/V₀ = βΔT.",
      rez: { seDa: [`${q("beV")} = 10<sup>−3</sup>&nbsp;K⁻¹`, `Δ<i>T</i> = 25&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${fr("Δ<i>V</i>", q("V0d"))} = ${q("beV")}Δ<i>T</i> = 10<sup>−3</sup> × 25 = 0,025`], r: `volumul crește cu 2,5&nbsp;%` } },
    { id: "p3", nivel: 2, text: "O placă de zinc (α = 2,6·10⁻⁵&nbsp;K⁻¹) are la 20&nbsp;°C aria de 80&nbsp;cm². Cu cât crește aria ei la încălzirea până la 60&nbsp;°C?",
      cer: [{ l: "Δ<i>S</i>", u: "cm²", v: 0.166 }], indiciu: "ΔS ≈ S·2αΔT.",
      rez: { seDa: [`<i>S</i> = 80&nbsp;cm²`, `${q("alL")} = ${s("2,6", -5, "K⁻¹")}`, `Δ<i>T</i> = 40&nbsp;K`], si: ["aria o păstrăm în cm²"], pasi: [`Δ<i>S</i> ≈ <i>S</i> · 2${q("alL")}Δ<i>T</i> = 80 × 2 × 2,6${p10(-5)} × 40&nbsp;cm² ≈ 0,166&nbsp;cm²`], r: `Δ<i>S</i> ≈ 0,17&nbsp;cm²` } },
    { id: "p4", nivel: 2, text: "Un disc de cupru are un orificiu cu diametrul de 5,99&nbsp;mm, în care trebuie să intre o tijă cu diametrul de 6,00&nbsp;mm. Cu câte grade trebuie încălzit discul? (α = 1,7·10⁻⁵&nbsp;K⁻¹.)",
      cer: [{ l: "Δ<i>T</i>", u: "K", v: 98 }], indiciu: "Orificiul se dilată ca și metalul: Δd = d·αΔT.",
      rez: { seDa: [`<i>d</i> = 5,99&nbsp;mm`, `Δ<i>d</i> = 0,01&nbsp;mm`, `${q("alL")} = ${s("1,7", -5, "K⁻¹")}`], si: ["raportul nu depinde de unitate"], pasi: [`Δ<i>T</i> = ${fr("Δ<i>d</i>", `<i>d</i>${q("alL")}`)} = ${fr("0,01", `5,99 × 1,7${p10(-5)}`)}&nbsp;K ≈ 98&nbsp;K`], r: `cu circa 98&nbsp;K` } },
    { id: "p5", nivel: 3, text: "O bară de oțel este fixată strâns între doi pereți și se încălzește cu 20&nbsp;K. Ce tensiune mecanică apare în ea? (α = 1,2·10⁻⁵&nbsp;K⁻¹, E = 2,2·10¹¹&nbsp;Pa.)",
      cer: [{ l: q("smc"), u: "MPa", v: 52.8 }], indiciu: "Pereții împiedică alungirea termică Δl = l₀αΔT; bara este comprimată exact cu această valoare: σ = E·Δl/l₀.",
      rez: { seDa: [`Δ<i>T</i> = 20&nbsp;K`, `${q("alL")} = ${s("1,2", -5, "K⁻¹")}`, `${q("Ey")} = ${s("2,2", 11, "Pa")}`], si: ["datele sunt în SI"], pasi: [`Alungirea relativă împiedicată: ${q("epl")} = ${q("alL")}Δ<i>T</i> = 1,2${p10(-5)} × 20 = ${s("2,4", -4, "")}`, `${q("smc")} = ${q("Ey")}${q("epl")} = 2,2${p10(11)} × 2,4${p10(-4)}&nbsp;Pa = ${s("5,28", 7, "Pa")}`], r: `${q("smc")} ≈ 52,8&nbsp;MPa, independent de lungimea barei` } },
    { id: "p6", nivel: 3, text: "Densitatea mercurului la 0&nbsp;°C este de 13&nbsp;600&nbsp;kg/m³, iar β = 1,8·10⁻⁴&nbsp;K⁻¹. Ce densitate are mercurul la 100&nbsp;°C? Cu cât la sută s-a schimbat înălțimea coloanei unui barometru cu mercur, dacă presiunea atmosferică a rămas aceeași?",
      cer: [{ l: q("rhl"), u: "kg/m³", v: 13360 }, { l: "Δ<i>h</i>/<i>h</i>", u: "%", v: 1.8 }], indiciu: "ρ = ρ₀/(1 + βt); la aceeași presiune p = ρgh, deci h este invers proporțională cu ρ.",
      rez: { seDa: [`${sb("ρ", "0")} = 13&nbsp;600&nbsp;kg/m³`, `${q("beV")} = ${s("1,8", -4, "K⁻¹")}`, `${q("tg")} = 100&nbsp;°C`], si: ["datele sunt în SI"], pasi: [`${q("rhl")} = ${fr(sb("ρ", "0"), `1 + ${q("beV")}${q("tg")}`)} = ${fr("13&nbsp;600", "1,018")}&nbsp;kg/m³ ≈ 13&nbsp;360&nbsp;kg/m³`, `${fr("<i>h</i>", sb("h", "0"))} = ${fr(sb("ρ", "0"), q("rhl"))} = 1,018: coloana este cu 1,8&nbsp;% mai înaltă`], r: `${q("rhl")} ≈ 13&nbsp;360&nbsp;kg/m³; înălțimea crește cu 1,8&nbsp;%` } }
  ]
};
P["3-5"] = { p: 109 };

/* ===================== 3.6 ===================== */
T["3-6"] = {
  intro: "Rufele se usucă mai repede pe vânt, iar dimineața iarba este acoperită de rouă. Afli ce sunt vaporii saturanți, cum se măsoară umiditatea aerului și de ce apa fierbe la munte la mai puțin de 100 °C.",
  invata: [
    { t: "p", h: `Trecerea unei substanțe din stare lichidă în stare gazoasă se numește <b>vaporizare</b>, iar procesul invers, <b>condensare</b>. Vaporizarea are loc în două moduri: prin evaporare și prin fierbere.` },
    { t: "def", titlu: "Evaporarea", h: `<p><b>Evaporarea</b> este vaporizarea de la suprafața liberă a lichidului, la orice temperatură. Din lichid pot ieși doar moleculele cele mai rapide, care au energia cinetică suficientă pentru a învinge atracția moleculelor din stratul superficial.</p><p>Fiindcă lichidul pierde moleculele rapide, energia cinetică medie a celor rămase scade: <b>evaporarea răcește lichidul</b>. Viteza evaporării crește cu temperatura, cu aria suprafeței libere și când vaporii sunt îndepărtați (de vânt) de deasupra lichidului.</p>` },
    { t: "p", h: `Să turnăm lichid într-un vas și să-l închidem. Moleculele ies din lichid, dar o parte din moleculele vaporilor revin în lichid. Concentrația vaporilor crește până când numărul de molecule care ies este egal cu numărul celor care revin în lichid în același timp. Se stabilește un <b>echilibru dinamic</b> între lichid și vapori.` },
    { t: "def", titlu: "Vaporii saturanți", h: `<p>Vaporii aflați în echilibru dinamic cu lichidul lor se numesc <b>vapori saturanți</b>. Presiunea lor ${q("psat")} și densitatea ${q("rhs")}:</p><p>• <b>nu depind de volum</b>: la comprimare o parte din vapori condensează, la destindere se vaporizează lichid, iar presiunea rămâne aceeași;</p><p>• <b>cresc rapid cu temperatura</b>, deoarece cresc și concentrația, și viteza moleculelor.</p><p>Vaporii a căror presiune este mai mică decât ${q("psat")} la aceeași temperatură se numesc <b>nesaturanți</b>; ei se supun aproximativ legilor gazului ideal.</p>` },
    { t: "fig", id: "t3saturat", cap: "La comprimarea izotermă presiunea vaporilor saturanți nu se schimbă: o parte din vapori condensează.",
      pts: [
        { x: 13.9, y: 25.0, t: "Vapori saturanți deasupra lichidului", d: "Câte molecule ies din lichid, atâtea revin în el în același timp: echilibru dinamic.", k: ["a"] },
        { x: 51.4, y: 25.0, t: "Pistonul coborât", d: "Volumul vaporilor scade, dar presiunea rămâne ps: surplusul de vapori a condensat, iar nivelul lichidului a crescut.", k: ["b"] },
        { x: 95.8, y: 21.4, t: "Manometrul", d: "Indică aceeași presiune ps în ambele cazuri, la aceeași temperatură.", k: ["m"] }
      ] },
    { t: "def", titlu: "Umiditatea aerului", h: `<p>Aerul conține întotdeauna vapori de apă. Densitatea vaporilor de apă din aer se numește <b>umiditate absolută</b> ${q("rha")}; ea se exprimă de obicei în g/m³.</p><p>Senzația de uscăciune sau de umezeală depinde însă de cât de departe sunt vaporii de saturație. De aceea se folosește <b>umiditatea relativă</b>.</p>` },
    { t: "fbox", titlu: "umidității relative", f: `${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;% = ${fr(q("pv"), q("psat"))} · 100&nbsp;%`, q: ["phiu", "rha", "rhs", "pv", "psat"], forme: { rha: `${q("rha")} = ${fr(`${q("phiu")}${q("rhs")}`, "100&nbsp;%")}`, pv: `${q("pv")} = ${fr(`${q("phiu")}${q("psat")}`, "100&nbsp;%")}` }, nota: "ρs și ps se iau din tabel pentru temperatura aerului. Pentru om sunt optime valorile φ = 40–60 %." },
    { t: "def", titlu: "Presiunea și densitatea vaporilor de apă saturanți", h: `<div style="overflow-x:auto"><table class="tab"><tr><th>t, °C</th><th>0</th><th>5</th><th>10</th><th>12</th><th>14</th><th>16</th><th>18</th><th>20</th><th>22</th><th>25</th><th>30</th></tr><tr><td>p<sub>s</sub>, kPa</td><td>0,611</td><td>0,872</td><td>1,226</td><td>1,402</td><td>1,599</td><td>1,817</td><td>2,064</td><td>2,333</td><td>2,644</td><td>3,173</td><td>4,242</td></tr><tr><td>ρ<sub>s</sub>, g/m³</td><td>4,8</td><td>6,8</td><td>9,4</td><td>10,7</td><td>12,0</td><td>13,6</td><td>15,4</td><td>17,3</td><td>19,4</td><td>23,0</td><td>30,3</td></tr></table></div>` },
    { t: "def", titlu: "Punctul de rouă", h: `<p>Dacă aerul umed se răcește, umiditatea absolută rămâne aceeași, iar ${q("rhs")} scade. La o anumită temperatură vaporii devin saturanți, iar la răcire mai departe încep să condenseze: apare roua sau ceața. Temperatura la care vaporii de apă din aer devin saturanți se numește <b>punct de rouă</b> ${q("trs")}.</p><p>Umiditatea se măsoară cu <b>higrometrul</b> (de condensare sau cu fir de păr) și cu <b>psihrometrul</b>, format din două termometre, unul uscat și unul cu rezervorul învelit în tifon umed. Cu cât aerul este mai uscat, cu atât apa se evaporă mai repede din tifon și termometrul umed arată mai puțin.</p>` },
    { t: "sim", nume: "umiditate3" },
    { t: "exemplu", enunt: "Temperatura aerului este de 20&nbsp;°C, iar umiditatea absolută de 10&nbsp;g/m³. Determină umiditatea relativă și punctul de rouă.",
      seDa: [`${q("tg")} = 20&nbsp;°C`, `${q("rha")} = 10&nbsp;g/m³`, `din tabel ${q("rhs")}(20&nbsp;°C) = 17,3&nbsp;g/m³`], si: ["raportul nu depinde de unitate"],
      pasi: [`${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;% = ${fr("10", "17,3")} · 100&nbsp;% ≈ 58&nbsp;%`, `Punctul de rouă este temperatura la care ${q("rhs")} = 10&nbsp;g/m³; în tabel 9,4&nbsp;g/m³ la 10&nbsp;°C și 10,7&nbsp;g/m³ la 12&nbsp;°C, deci ${q("trs")} ≈ 11&nbsp;°C`],
      r: `${q("phiu")} ≈ 58&nbsp;%; ${q("trs")} ≈ 11&nbsp;°C` },
    { t: "def", titlu: "Fierberea", h: `<p><b>Fierberea</b> este vaporizarea în tot volumul lichidului. În lichid există mereu bule mici de aer sau de gaz. Lichidul se evaporă în interiorul lor, iar ele se umplu cu vapori saturanți. O bulă crește și se ridică la suprafață când presiunea vaporilor saturanți din ea atinge presiunea exterioară din lichid: ${q("psat")} ≥ ${sb("p", "e")}.</p><p>De aceea temperatura de fierbere depinde de presiunea exterioară: la presiune mai mică lichidul fierbe la o temperatură mai joasă. La munte, la 3000&nbsp;m, apa fierbe la circa 90&nbsp;°C, iar în oala sub presiune, la 2·10⁵&nbsp;Pa, la circa 120&nbsp;°C. În timpul fierberii temperatura lichidului rămâne constantă.</p>` },
    { t: "fbox", titlu: "căldurii de vaporizare", f: `${q("Qc")} = ${q("lamV")}${q("m")}`, q: ["Qc", "lamV", "m"], forme: { lamV: `${q("lamV")} = ${fr(q("Qc"), q("m"))}` }, nota: "Pentru apă la 100 °C λv = 2,26·10⁶ J/kg. La condensare se degajă aceeași cantitate de căldură." },
    { t: "sim", nume: "fierbere3" },
    { t: "stop", q: "Seara temperatura aerului este de 20 °C, iar umiditatea relativă de 70 %. Noaptea aerul se răcește până la 14 °C. Va cădea roua?",
      opt: ["Nu, umiditatea absolută scade la răcire", "Da, deoarece 0,7 × 17,3 ≈ 12,1 g/m³ este mai mult decât ρs(14 °C) = 12,0 g/m³", "Nu, roua apare doar la 0 °C", "Da, roua cade la orice răcire"], c: 1,
      ex: "ρa = 0,7 × 17,3 ≈ 12,1 g/m³ depășește densitatea vaporilor saturanți la 14 °C: punctul de rouă este puțin peste 14 °C, deci vaporii condensează.",
      indiciu: "Calculează umiditatea absolută și compar-o cu ρs la 14 °C." },
    { t: "ret", titlu: "Reține", h: `<p>Vaporii saturanți sunt în echilibru dinamic cu lichidul; ${q("psat")} nu depinde de volum și crește cu temperatura.</p><p>${q("phiu")} = ${q("rha")}/${q("rhs")} · 100&nbsp;% = ${q("pv")}/${q("psat")} · 100&nbsp;%. Punctul de rouă: vaporii devin saturanți. Fierberea: ${q("psat")} ≥ ${sb("p", "e")}; ${q("Qc")} = ${q("lamV")}${q("m")}.</p>` },
    { t: "marimi", lista: ["psat", "rhs", "rha", "pv", "phiu", "trs", "lamV", "Qc"] },
    { t: "concepte", lista: ["vaporizare", "Evaporarea", "evaporarea răcește lichidul", "echilibru dinamic", "vapori saturanți", "nesaturanți", "umiditate absolută", "umiditatea relativă", "punct de rouă", "psihrometrul", "Fierberea"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce lichidul se răcește când se evaporă?", opt: ["Pentru că aerul îl răcește", "Pentru că îl părăsesc moleculele cele mai rapide, iar energia cinetică medie a celor rămase scade", "Pentru că scade masa lui", "Pentru că crește presiunea"], c: 1, ex: "Moleculele rapide ies din lichid, iar energia medie a celor rămase, deci temperatura, scade." },
    { id: "q2", tip: "af", text: "Presiunea vaporilor saturanți nu depinde de volumul ocupat de ei.", c: true, ex: "Adevărat: la schimbarea volumului vaporii condensează sau lichidul se vaporizează, iar presiunea rămâne aceeași." },
    { id: "q3", tip: "unic", text: "Ce se întâmplă cu presiunea vaporilor saturanți când temperatura crește?", opt: ["Scade", "Rămâne aceeași", "Crește rapid", "Devine zero"], c: 2, ex: "Cresc și concentrația, și viteza moleculelor, deci ps crește rapid." },
    { id: "q4", tip: "comp", text: "La 25&nbsp;°C umiditatea absolută a aerului este de 11,5&nbsp;g/m³, iar ρs = 23,0&nbsp;g/m³. Umiditatea relativă este de ___ %.", num: true, c: [50], ex: "φ = 11,5/23,0 · 100 % = 50 %." },
    { id: "q5", tip: "mult", text: "Ce mărește viteza evaporării?", opt: ["Creșterea temperaturii", "Mărirea suprafeței libere", "Vântul deasupra lichidului", "Acoperirea vasului cu un capac"], c: [0, 1, 2], ex: "Capacul oprește îndepărtarea vaporilor, deci încetinește evaporarea." },
    { id: "q6", tip: "unic", text: "Când începe fierberea?", opt: ["Când lichidul atinge 100 °C", "Când presiunea vaporilor saturanți din bule atinge presiunea exterioară", "Când dispare aerul din lichid", "Când lichidul se răcește"], c: 1, ex: "Bulele cresc și se ridică atunci când ps ≥ pe." },
    { id: "q7", tip: "af", text: "La munte apa fierbe la o temperatură mai mare decât la nivelul mării.", c: false, ex: "Fals. La munte presiunea este mai mică, deci apa fierbe la o temperatură mai joasă." },
    { id: "q8", tip: "unic", text: "Termometrul umed al psihrometrului arată mult mai puțin decât cel uscat. Ce înseamnă?", opt: ["Aerul este foarte umed", "Aerul este uscat", "Umiditatea relativă este 100 %", "Termometrul este defect"], c: 1, ex: "În aer uscat apa se evaporă repede din tifon și răcește mult termometrul umed." },
    { id: "q9", tip: "pot", text: "Potrivește noțiunea cu definiția ei.", st: ["Umiditatea absolută", "Umiditatea relativă", "Punctul de rouă", "Vaporii saturanți"], dr: ["Temperatura la care vaporii din aer devin saturanți", "Vaporii în echilibru dinamic cu lichidul", "Densitatea vaporilor de apă din aer", "Raportul ρa/ρs exprimat în procente"], c: [2, 3, 0, 1], ex: "ρa este densitatea vaporilor; φ este ρa/ρs; punctul de rouă și vaporii saturanți ca mai sus." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "La temperatura de 18&nbsp;°C umiditatea absolută a aerului este de 9,24&nbsp;g/m³. Determină umiditatea relativă (ρs = 15,4&nbsp;g/m³).",
      cer: [{ l: q("phiu"), u: "%", v: 60 }], indiciu: "φ = ρa/ρs · 100 %.",
      rez: { seDa: [`${q("rha")} = 9,24&nbsp;g/m³`, `${q("rhs")} = 15,4&nbsp;g/m³`], si: ["raportul nu depinde de unitate"], pasi: [`${q("phiu")} = ${fr("9,24", "15,4")} · 100&nbsp;% = 60&nbsp;%`], r: `${q("phiu")} = 60&nbsp;%` } },
    { id: "p2", nivel: 1, text: "Ce cantitate de căldură este necesară pentru a vaporiza 0,5&nbsp;kg de apă luată la temperatura de fierbere? (λv = 2,26·10⁶&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 1.13 }], indiciu: "Q = λv m.",
      rez: { seDa: [`${q("m")} = 0,5&nbsp;kg`, `${q("lamV")} = ${s("2,26", 6, "J/kg")}`], si: ["datele sunt în SI"], pasi: [`${q("Qc")} = ${q("lamV")}${q("m")} = 2,26${p10(6)} × 0,5&nbsp;J = ${s("1,13", 6, "J")}`], r: `${q("Qc")} = 1,13&nbsp;MJ` } },
    { id: "p3", nivel: 2, text: "Într-o cameră cu volumul de 60&nbsp;m³ temperatura este de 20&nbsp;°C, iar umiditatea relativă de 60&nbsp;%. Ce masă de vapori de apă se află în aerul camerei? (ρs = 17,3&nbsp;g/m³.)",
      cer: [{ l: q("m"), u: "g", v: 623 }], indiciu: "ρa = φρs, iar m = ρaV.",
      rez: { seDa: [`<i>V</i> = 60&nbsp;m³`, `${q("phiu")} = 60&nbsp;%`, `${q("rhs")} = 17,3&nbsp;g/m³`], si: ["păstrăm masa în grame"], pasi: [`${q("rha")} = ${q("phiu")}${q("rhs")} = 0,6 × 17,3&nbsp;g/m³ = 10,38&nbsp;g/m³`, `${q("m")} = ${q("rha")}<i>V</i> = 10,38 × 60&nbsp;g ≈ 623&nbsp;g`], r: `${q("m")} ≈ 0,62&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "La temperatura de 25&nbsp;°C umiditatea relativă a aerului este de 40&nbsp;%. Determină presiunea parțială a vaporilor de apă (ps = 3,173&nbsp;kPa) și punctul de rouă, folosind tabelul din temă.",
      cer: [{ l: q("pv"), u: "kPa", v: 1.269 }], indiciu: "pa = φps; punctul de rouă este temperatura la care ps este egală cu pa.",
      rez: { seDa: [`${q("tg")} = 25&nbsp;°C`, `${q("phiu")} = 40&nbsp;%`, `${q("psat")} = 3,173&nbsp;kPa`], si: ["păstrăm presiunea în kPa"], pasi: [`${q("pv")} = ${q("phiu")}${q("psat")} = 0,4 × 3,173&nbsp;kPa ≈ 1,269&nbsp;kPa`, `În tabel ${q("psat")} = 1,226&nbsp;kPa la 10&nbsp;°C și 1,402&nbsp;kPa la 12&nbsp;°C, deci ${q("trs")} ≈ 10,5&nbsp;°C`], r: `${q("pv")} ≈ 1,27&nbsp;kPa; ${q("trs")} ≈ 10,5&nbsp;°C` } },
    { id: "p5", nivel: 3, text: "Presiunea vaporilor de apă din aer la 20&nbsp;°C este de 1,4&nbsp;kPa. Considerând vaporii nesaturanți drept gaz ideal, calculează umiditatea absolută și umiditatea relativă (ps = 2,333&nbsp;kPa, M = 18&nbsp;g/mol).",
      cer: [{ l: q("rha"), u: "g/m³", v: 10.35 }, { l: q("phiu"), u: "%", v: 60 }], indiciu: "Din ecuația de stare: ρa = paM/(RT).",
      rez: { seDa: [`${q("pv")} = 1,4&nbsp;kPa`, `${q("Tk")} = 293&nbsp;K`, `${q("psat")} = 2,333&nbsp;kPa`, `${q("Mm")} = 18&nbsp;g/mol`], si: [`${q("pv")} = 1400&nbsp;Pa; ${q("Mm")} = ${s("1,8", -2, "kg/mol")}`], pasi: [`${q("rha")} = ${fr(`${q("pv")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1400 × 1,8${p10(-2)}`, "8,31 × 293")}&nbsp;kg/m³ ≈ ${s("1,035", -2, "kg/m³")} ≈ 10,35&nbsp;g/m³`, `${q("phiu")} = ${fr(q("pv"), q("psat"))} · 100&nbsp;% = ${fr("1,4", "2,333")} · 100&nbsp;% ≈ 60&nbsp;%`], r: `${q("rha")} ≈ 10,4&nbsp;g/m³; ${q("phiu")} ≈ 60&nbsp;%` } },
    { id: "p6", nivel: 3, text: "Seara, la 20&nbsp;°C, umiditatea relativă a aerului este de 70&nbsp;%. Noaptea temperatura scade până la 10&nbsp;°C. Ce masă de rouă cade din fiecare metru cub de aer? (ρs(20&nbsp;°C) = 17,3&nbsp;g/m³, ρs(10&nbsp;°C) = 9,4&nbsp;g/m³.)",
      cer: [{ l: q("m"), u: "g", v: 2.71 }], indiciu: "La 10 °C în fiecare metru cub pot rămâne cel mult 9,4 g de vapori; restul condensează.",
      rez: { seDa: [`${q("phiu")} = 70&nbsp;%`, `${q("rhs")}(20&nbsp;°C) = 17,3&nbsp;g/m³`, `${q("rhs")}(10&nbsp;°C) = 9,4&nbsp;g/m³`], si: ["păstrăm masa în grame"], pasi: [`Seara: ${q("rha")} = 0,7 × 17,3&nbsp;g/m³ ≈ 12,11&nbsp;g/m³`, `La 10&nbsp;°C rămân cel mult 9,4&nbsp;g/m³, deci condensează ${q("m")} = 12,11 − 9,4 ≈ 2,71&nbsp;g`], r: `circa 2,7&nbsp;g din fiecare metru cub` } }
  ]
};
P["3-6"] = { p: 114 };

/* ===================== 3.7 (e) ===================== */
T["3-7"] = {
  intro: "Gheața se topește la 0 °C, dar ceara se înmoaie treptat, iar zăpada dispare iarna și fără să se topească. Afli cum au loc topirea, solidificarea și sublimarea și cum se citește diagrama de stare a unei substanțe.",
  invata: [
    { t: "p", h: `Trecerea substanței din stare solidă în stare lichidă se numește <b>topire</b>, iar procesul invers, <b>solidificare</b> (cristalizare). La topire căldura primită rupe legăturile rețelei cristaline, iar particulele trec la mișcarea specifică lichidului.` },
    { t: "def", titlu: "Topirea corpurilor cristaline", h: `<p>Un corp cristalin se topește la o <b>temperatură de topire</b> bine determinată, care, la presiune constantă, rămâne aceeași în tot timpul topirii. Toată căldura primită în acest timp se consumă pentru distrugerea rețelei cristaline.</p><p>Solidificarea are loc la aceeași temperatură, iar corpul cedează aceeași cantitate de căldură pe care a primit-o la topire. Corpurile amorfe nu au temperatură de topire: ele se înmoaie treptat.</p>` },
    { t: "fbox", titlu: "căldurii de topire", f: `${q("Qc")} = ${q("lamT")}${q("m")}`, q: ["Qc", "lamT", "m"], forme: { lamT: `${q("lamT")} = ${fr(q("Qc"), q("m"))}` }, nota: "Pentru gheață λt = 3,3·10⁵ J/kg. La solidificare se degajă aceeași cantitate de căldură." },
    { t: "fig", id: "t3incalzire", cap: "Graficul temperaturii la încălzirea gheții până la transformarea ei completă în vapori.",
      pts: [
        { x: 19.4, y: 83.9, t: "AB: încălzirea gheții", d: "Temperatura crește de la valoarea inițială până la 0 °C: Q = mcΔT (c a gheții).", k: ["ab"] },
        { x: 28.5, y: 76.8, t: "BC: topirea la 0 °C", d: "Temperatura rămâne constantă; căldura primită Q = λt m distruge rețeaua cristalină.", k: ["bc"] },
        { x: 48.6, y: 53.6, t: "CD: încălzirea apei", d: "Apa se încălzește de la 0 la 100 °C: Q = mcΔT (c a apei).", k: ["cd"] },
        { x: 70.8, y: 35.7, t: "DE: fierberea la 100 °C", d: "Temperatura rămâne din nou constantă; aici se consumă cea mai mare cantitate de căldură: Q = λv m.", k: ["de"] }
      ] },
    { t: "p", h: `Temperatura de topire depinde de presiune. Pentru majoritatea substanțelor volumul crește la topire, iar temperatura de topire crește cu presiunea. Apa este o excepție: gheața are volum mai mare decât apa, iar la creșterea presiunii cu circa 1,3·10⁷&nbsp;Pa temperatura de topire a gheții scade cu 1&nbsp;°C. Sub lama patinei presiunea este mare, gheața se topește puțin, iar stratul de apă micșorează frecarea.` },
    { t: "def", titlu: "Sublimarea și desublimarea", h: `<p>Trecerea substanței direct din stare solidă în stare gazoasă, fără să treacă prin starea lichidă, se numește <b>sublimare</b>, iar procesul invers, <b>desublimare</b>. Sublimează iarna zăpada și rufele înghețate, naftalina, gheața carbonică (CO₂ solid). Desublimarea vaporilor de apă formează bruma și florile de gheață de pe geamuri.</p><p>Căldura de sublimare este egală cu suma căldurilor de topire și de vaporizare: ${q("lamS")} = ${q("lamT")} + ${q("lamV")}.</p>` },
    { t: "def", titlu: "Diagrama de stare", h: `<p>Stările unei substanțe se pot reprezenta pe o <b>diagramă de stare</b>, în coordonate (<i>T</i>, <i>p</i>). Trei curbe separă regiunile solidului, lichidului și gazului: curba de topire, curba de vaporizare și curba de sublimare.</p><p>Cele trei curbe se întâlnesc în <b>punctul triplu</b>, unde cele trei stări coexistă în echilibru. Pentru apă punctul triplu este la 0,01&nbsp;°C (273,16&nbsp;K) și 611&nbsp;Pa; prin el se definește kelvinul, ca 1/273,16 din temperatura punctului triplu al apei. Curba de vaporizare se termină în <b>punctul critic</b>, peste care lichidul și gazul nu mai pot fi deosebite.</p>` },
    { t: "fig", id: "t3faze", cap: "Diagrama de stare a apei (schematic): curbele de topire, vaporizare și sublimare se întâlnesc în punctul triplu.",
      pts: [
        { x: 41.7, y: 76.8, t: "Punctul triplu", d: "273,16 K și 611 Pa: gheața, apa și vaporii sunt în echilibru.", k: ["t"] },
        { x: 90.3, y: 32.1, t: "Punctul critic", d: "Pentru apă 647 K și 22 MPa: peste el lichidul și vaporii nu mai pot fi deosebiți.", k: ["k"] },
        { x: 28.5, y: 25.0, t: "Curba de topire", d: "La apă este înclinată spre stânga: la presiune mai mare gheața se topește la temperatură mai joasă.", k: ["c1"] },
        { x: 20.8, y: 73.2, t: "Curba de sublimare", d: "Sub presiunea punctului triplu gheața trece direct în vapori.", k: ["c3"] }
      ] },
    { t: "sim", nume: "faze3" },
    { t: "exemplu", enunt: "Ce cantitate de căldură este necesară pentru a transforma 2&nbsp;kg de gheață luată la −10&nbsp;°C în apă cu temperatura de 20&nbsp;°C? (c<sub>gheață</sub> = 2100&nbsp;J/(kg·K), c<sub>apă</sub> = 4200&nbsp;J/(kg·K), λt = 3,3·10⁵&nbsp;J/kg.)",
      seDa: [`${q("m")} = 2&nbsp;kg`, `${sb("t", "1")} = −10&nbsp;°C; ${sb("t", "2")} = 20&nbsp;°C`, `${q("lamT")} = ${s("3,3", 5, "J/kg")}`], si: ["datele sunt în SI"],
      pasi: [`Încălzirea gheții până la 0&nbsp;°C: ${sb("Q", "1")} = ${q("m")}${sb("c", "g")} · 10 = 2 × 2100 × 10&nbsp;J = 42&nbsp;000&nbsp;J`, `Topirea: ${sb("Q", "2")} = ${q("lamT")}${q("m")} = 3,3${p10(5)} × 2&nbsp;J = 660&nbsp;000&nbsp;J`, `Încălzirea apei: ${sb("Q", "3")} = ${q("m")}${sb("c", "a")} · 20 = 2 × 4200 × 20&nbsp;J = 168&nbsp;000&nbsp;J`, `${q("Qc")} = ${sb("Q", "1")} + ${sb("Q", "2")} + ${sb("Q", "3")} = 870&nbsp;000&nbsp;J`],
      r: `${q("Qc")} = 870&nbsp;kJ; cea mai mare parte se consumă la topire` },
    { t: "stop", q: "De ce temperatura gheții care se topește nu crește, deși ea primește căldură?",
      opt: ["Pentru că gheața cedează căldura aerului", "Pentru că toată căldura primită se consumă pentru distrugerea rețelei cristaline", "Pentru că termometrul nu funcționează în apă", "Pentru că scade masa gheții"], c: 1,
      ex: "La topire energia primită mărește energia potențială a particulelor, nu energia lor cinetică medie, deci temperatura rămâne constantă.",
      indiciu: "Gândește-te ce se întâmplă cu legăturile din rețea." },
    { t: "ret", titlu: "Reține", h: `<p>Corpurile cristaline se topesc la temperatură constantă; ${q("Qc")} = ${q("lamT")}${q("m")}. Corpurile amorfe se înmoaie treptat.</p><p>Sublimarea: solid → gaz; ${q("lamS")} = ${q("lamT")} + ${q("lamV")}. Pe diagrama de stare cele trei curbe se întâlnesc în punctul triplu (pentru apă 273,16&nbsp;K și 611&nbsp;Pa).</p>` },
    { t: "marimi", lista: ["lamT", "lamV", "lamS", "Qc", "m"] },
    { t: "concepte", lista: ["topire", "solidificare", "temperatură de topire", "sublimare", "desublimare", "diagramă de stare", "punctul triplu", "punctul critic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce se întâmplă cu temperatura unui corp cristalin în timpul topirii?", opt: ["Crește uniform", "Rămâne constantă", "Scade", "Crește, apoi scade"], c: 1, ex: "La presiune constantă topirea are loc la o temperatură constantă." },
    { id: "q2", tip: "af", text: "Ceara are o temperatură de topire bine determinată.", c: false, ex: "Fals. Ceara este amorfă și se înmoaie treptat." },
    { id: "q3", tip: "mult", text: "În care exemple are loc sublimarea?", opt: ["Rufele înghețate se usucă iarna", "Naftalina dispare treptat", "Gheața se topește primăvara", "Gheața carbonică „fumegă” în aer"], c: [0, 1, 3], ex: "Topirea gheții este trecere solid → lichid, nu sublimare." },
    { id: "q4", tip: "comp", text: "Pentru topirea a 3&nbsp;kg de gheață la 0&nbsp;°C (λt = 3,3·10⁵&nbsp;J/kg) sunt necesari ___ kJ.", num: true, c: [990], ex: "Q = λt m = 3,3·10⁵ × 3 = 9,9·10⁵ J = 990 kJ." },
    { id: "q5", tip: "unic", text: "Cum se schimbă temperatura de topire a gheții când presiunea crește?", opt: ["Crește", "Scade", "Nu se schimbă", "Devine 100 °C"], c: 1, ex: "Gheața are volum mai mare decât apa, de aceea presiunea mai mare îi coboară temperatura de topire." },
    { id: "q6", tip: "unic", text: "Ce reprezintă punctul triplu pe diagrama de stare?", opt: ["Starea în care coexistă în echilibru solidul, lichidul și gazul", "Temperatura de fierbere", "Starea peste care lichidul și gazul nu se mai deosebesc", "Temperatura de topire la presiunea normală"], c: 0, ex: "În punctul triplu cele trei curbe se întâlnesc, iar toate cele trei stări coexistă." },
    { id: "q7", tip: "af", text: "Bruma se formează prin desublimarea vaporilor de apă.", c: true, ex: "Adevărat: vaporii trec direct în cristale de gheață." },
    { id: "q8", tip: "unic", text: "Care relație este corectă pentru căldurile latente specifice ale aceleiași substanțe?", opt: ["λs = λt − λv", "λs = λt + λv", "λs = λt · λv", "λs = λv"], c: 1, ex: "Sublimarea echivalează cu topirea urmată de vaporizare: λs = λt + λv." },
    { id: "q9", tip: "pot", text: "Potrivește procesul cu trecerea pe care o descrie.", st: ["Topirea", "Solidificarea", "Sublimarea", "Desublimarea"], dr: ["Gaz → solid", "Lichid → solid", "Solid → lichid", "Solid → gaz"], c: [2, 1, 3, 0], ex: "Topire: solid → lichid; solidificare: lichid → solid; sublimare: solid → gaz; desublimare: gaz → solid." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Ce cantitate de căldură se degajă la solidificarea a 5&nbsp;kg de apă la 0&nbsp;°C? (λt = 3,3·10⁵&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 1.65 }], indiciu: "La solidificare se degajă Q = λt m.",
      rez: { seDa: [`${q("m")} = 5&nbsp;kg`, `${q("lamT")} = ${s("3,3", 5, "J/kg")}`], si: ["datele sunt în SI"], pasi: [`${q("Qc")} = ${q("lamT")}${q("m")} = 3,3${p10(5)} × 5&nbsp;J = ${s("1,65", 6, "J")}`], r: `${q("Qc")} = 1,65&nbsp;MJ` } },
    { id: "p2", nivel: 1, text: "Pentru topirea a 200&nbsp;g de plumb luat la temperatura de topire s-au consumat 5&nbsp;kJ. Determină căldura latentă specifică de topire a plumbului.",
      cer: [{ l: q("lamT"), u: "kJ/kg", v: 25 }], indiciu: "λt = Q/m.",
      rez: { seDa: [`${q("m")} = 200&nbsp;g`, `${q("Qc")} = 5&nbsp;kJ`], si: [`${q("m")} = 0,2&nbsp;kg; ${q("Qc")} = 5000&nbsp;J`], pasi: [`${q("lamT")} = ${fr(q("Qc"), q("m"))} = ${fr("5000", "0,2")}&nbsp;J/kg = ${s("2,5", 4, "J/kg")}`], r: `${q("lamT")} = 25&nbsp;kJ/kg` } },
    { id: "p3", nivel: 2, text: "Ce cantitate de căldură este necesară pentru a transforma 1&nbsp;kg de gheață de la −20&nbsp;°C în vapori la 100&nbsp;°C? (c<sub>gheață</sub> = 2100&nbsp;J/(kg·K), c<sub>apă</sub> = 4200&nbsp;J/(kg·K), λt = 3,3·10⁵&nbsp;J/kg, λv = 2,26·10⁶&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: "MJ", v: 3.052 }], indiciu: "Însumează patru etape: încălzirea gheții, topirea, încălzirea apei și vaporizarea.",
      rez: { seDa: [`${q("m")} = 1&nbsp;kg`, `${sb("t", "1")} = −20&nbsp;°C`], si: ["datele sunt în SI"], pasi: [`${sb("Q", "1")} = 1 × 2100 × 20&nbsp;J = 42&nbsp;000&nbsp;J; ${sb("Q", "2")} = 330&nbsp;000&nbsp;J`, `${sb("Q", "3")} = 1 × 4200 × 100&nbsp;J = 420&nbsp;000&nbsp;J; ${sb("Q", "4")} = 2&nbsp;260&nbsp;000&nbsp;J`, `${q("Qc")} = 3&nbsp;052&nbsp;000&nbsp;J`], r: `${q("Qc")} ≈ 3,05&nbsp;MJ` } },
    { id: "p4", nivel: 2, text: "În 2&nbsp;kg de apă la 30&nbsp;°C se aruncă o bucată de gheață cu masa de 0,5&nbsp;kg la 0&nbsp;°C. Ce temperatură se stabilește? (c = 4200&nbsp;J/(kg·K), λt = 3,3·10⁵&nbsp;J/kg; pierderile se neglijează.)",
      cer: [{ l: q("tg"), u: "°C", v: 8.29 }], indiciu: "Verifică întâi dacă apa are destulă căldură pentru a topi toată gheața; apoi scrie ecuația calorimetrică.",
      rez: { seDa: [`${sb("m", "1")} = 2&nbsp;kg; ${sb("t", "1")} = 30&nbsp;°C`, `${sb("m", "2")} = 0,5&nbsp;kg; ${sb("t", "2")} = 0&nbsp;°C`], si: ["datele sunt în SI"], pasi: [`Apa poate ceda până la 0&nbsp;°C: 2 × 4200 × 30&nbsp;J = 252&nbsp;000&nbsp;J &gt; ${q("lamT")}${sb("m", "2")} = 165&nbsp;000&nbsp;J, deci toată gheața se topește`, `${q("lamT")}${sb("m", "2")} + ${sb("m", "2")}<i>c</i>${q("tg")} = ${sb("m", "1")}<i>c</i>(30 − ${q("tg")}) ⇒ 165&nbsp;000 + 2100${q("tg")} = 252&nbsp;000 − 8400${q("tg")}`, `${q("tg")} = ${fr("87&nbsp;000", "10&nbsp;500")}&nbsp;°C ≈ 8,3&nbsp;°C`], r: `${q("tg")} ≈ 8,3&nbsp;°C` } },
    { id: "p5", nivel: 3, text: "Un patinator cu masa de 60&nbsp;kg stă pe un patin a cărui lamă atinge gheața pe o arie de 0,5&nbsp;cm². Cu cât scade temperatura de topire a gheții sub lamă, dacă ea scade cu 1&nbsp;°C la o creștere a presiunii cu 1,3·10⁷&nbsp;Pa? (g = 10&nbsp;m/s².)",
      cer: [{ l: "Δ<i>t</i>", u: "°C", v: 0.92 }], indiciu: "Calculează presiunea p = mg/S și compar-o cu 1,3·10⁷ Pa.",
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `<i>S</i> = 0,5&nbsp;cm²`], si: [`<i>S</i> = ${s("5", -5, "m²")}`], pasi: [`<i>p</i> = ${fr(`${q("m")}${q("g")}`, "<i>S</i>")} = ${fr("600", `5${p10(-5)}`)}&nbsp;Pa = ${s("1,2", 7, "Pa")}`, `Δ<i>t</i> = ${fr(`1,2${p10(7)}`, `1,3${p10(7)}`)} × 1&nbsp;°C ≈ 0,92&nbsp;°C`], r: `temperatura de topire scade cu ≈ 0,9&nbsp;°C, până la ≈ −0,9&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "Căldura latentă specifică de vaporizare a apei la 0&nbsp;°C este de 2,5·10⁶&nbsp;J/kg. Ce cantitate de căldură este necesară pentru sublimarea a 100&nbsp;g de gheață la 0&nbsp;°C? De câte ori este mai mare decât căldura necesară doar pentru topirea ei? (λt = 3,3·10⁵&nbsp;J/kg.)",
      cer: [{ l: q("Qc"), u: U(5, "J"), v: 2.83 }, { l: "<i>n</i>", u: "", v: 8.58 }], indiciu: "λs = λt + λv.",
      rez: { seDa: [`${q("m")} = 100&nbsp;g`, `${q("lamT")} = ${s("3,3", 5, "J/kg")}`, `${q("lamV")} = ${s("2,5", 6, "J/kg")}`], si: [`${q("m")} = 0,1&nbsp;kg`], pasi: [`${q("lamS")} = ${q("lamT")} + ${q("lamV")} = ${s("2,83", 6, "J/kg")}`, `${q("Qc")} = ${q("lamS")}${q("m")} = ${s("2,83", 5, "J")}`, `<i>n</i> = ${fr(q("lamS"), q("lamT"))} = ${fr(`2,83${p10(6)}`, `3,3${p10(5)}`)} ≈ 8,6`], r: `${q("Qc")} ≈ 283&nbsp;kJ, de ≈ 8,6 ori mai mult` } }
  ]
};
P["3-7"] = { p: 125 };

/* ===================== Lucrarea de laborator (profilul real) ===================== */
P["c3-lab1"] = {
  tip: "lab", cap: "c3", profil: "real", lab: "labPicaturi", titlu: "Lucrare de laborator. Determinarea coeficientului tensiunii superficiale a apei prin metoda desprinderii picăturilor",
  scop: "Determinarea coeficientului tensiunii superficiale al apei, numărând picăturile care se desprind dintr-un tub îngust.",
  teorie: `<p>Din capătul unui tub îngust (o biuretă sau o pipetă) lichidul curge sub formă de picături. Picătura crește, iar la baza ei se formează un gât. Ea se desprinde în momentul în care greutatea ei devine egală cu forța de tensiune superficială care acționează pe conturul gâtului, de lungime π<i>D</i>, unde <i>D</i> este diametrul gâtului, considerat egal cu diametrul interior al tubului:</p>
    <p style="text-align:center">${sb("m", "0")}${q("g")} = ${q("sgs")}π<i>D</i></p>
    <p>Masa unei picături este greu de măsurat, de aceea se numără <i>n</i> picături și se cântărește masa lor totală <i>M</i>: ${sb("m", "0")} = <i>M</i>/<i>n</i>. Rezultă</p>
    <p style="text-align:center">${q("sgs")} = ${fr(`<i>M</i>${q("g")}`, "<i>n</i>π<i>D</i>")}</p>
    <p>Măsurările se fac pentru <i>n</i> = 60, 90 și 120 de picături. Se calculează valoarea medie ${q("sgs")}<sub>med</sub>, eroarea absolută medie Δ${q("sgs")} și eroarea relativă ε = Δ${q("sgs")}/${q("sgs")}<sub>med</sub> · 100&nbsp;%. Valoarea din tabele pentru apă la 20&nbsp;°C este de 0,073&nbsp;N/m.</p>
    <p><b>Aparate și materiale:</b> biuretă sau pipetă cu diametrul interior cunoscut, pahar, balanță, apă distilată.</p>
    <p><b>Întrebări:</b> 1. De ce picăturile trebuie să cadă rar, una câte una? 2. Cum se schimbă numărul de picături dintr-un volum dat de apă, dacă în apă se dizolvă puțin săpun? 3. De ce rezultatul este mai precis când se numără mai multe picături?</p>`
};

/* ===================== Rezumatul ===================== */
P["c3-rezumat"] = {
  tip: "rezumat", cap: "c3", titlu: "Rezumatul capitolului III",
  cartonase: [
    ["Lichidele", "Au volum propriu, dar nu au formă proprie; curg și sunt practic incompresibile. Moleculele au ordine locală (2–3 straturi), de aceea lichidele sunt izotrope."],
    ["Fenomenele superficiale", `Moleculele stratului superficial sunt atrase spre interior. ${q("sgs")} = ${q("Ls3")}/|Δ${q("Ss")}|; Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}; ${q("Fs3")} = ${q("sgs")}${q("lcn")}. Suprafața liberă tinde să fie minimă.`],
    ["Udarea și capilaritatea", `${sb("F", "a")} &gt; ${sb("F", "c")}: lichid aderent, menisc concav, urcă în capilar; ${sb("F", "a")} &lt; ${sb("F", "c")}: neaderent, menisc convex, coboară. Jurin: ${q("hc")} = 2${q("sgs")}/(${q("rhl")}${q("g")}${q("rc")}).`],
    ["Solidele", "Cristalele au rețea și ordine la distanță; monocristalele sunt anizotrope, policristalele izotrope. Corpurile amorfe au ordine locală și se înmoaie treptat. Cristalele lichide curg și sunt anizotrope."],
    ["Deformarea", `${q("epl")} = ${q("dl")}/${q("l0")}; ${q("smc")} = ${q("Fd")}/${q("Sec")}; legea lui Hooke ${q("smc")} = ${q("Ey")}${q("epl")}; k = ES/l₀. Rezistența de rupere ${q("sgr")}; coeficientul de siguranță x = σr/σ.`],
    ["Dilatarea", `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")}); <i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")}); ${q("beV")} = 3${q("alL")}. Apa are densitatea maximă la 4&nbsp;°C.`],
    ["Vaporii și umiditatea", `Vaporii saturanți: echilibru dinamic, ${q("psat")} nu depinde de volum și crește cu temperatura. ${q("phiu")} = ${q("rha")}/${q("rhs")} · 100&nbsp;%. Punctul de rouă. Fierberea: ${q("psat")} ≥ ${sb("p", "e")}.`],
    ["Extindere", `Topirea la temperatură constantă: ${q("Qc")} = ${q("lamT")}${q("m")}. Sublimarea: ${q("lamS")} = ${q("lamT")} + ${q("lamV")}. Diagrama de stare, punctul triplu (apa: 273,16&nbsp;K, 611&nbsp;Pa), punctul critic.`]
  ],
  formule: [
    ["Coeficientul tensiunii superficiale", `${q("sgs")} = ${fr(q("Fs3"), q("lcn"))}`, "N/m"],
    ["Energia stratului superficial", `Δ${q("Eps3")} = ${q("sgs")}Δ${q("Ss")}`, "J"],
    ["Formula lui Jurin", `${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)}`, "m"],
    ["Legea lui Hooke", `${q("smc")} = ${q("Ey")}${q("epl")}`, "Pa"],
    ["Alungirea la încălzire", `<i>l</i> = ${q("l0")}(1 + ${q("alL")}${q("tg")})`, "m"],
    ["Volumul la încălzire", `<i>V</i> = ${q("V0d")}(1 + ${q("beV")}${q("tg")})`, "m³"],
    ["Umiditatea relativă", `${q("phiu")} = ${fr(q("rha"), q("rhs"))} · 100&nbsp;%`, "%"],
    ["Căldura de vaporizare", `${q("Qc")} = ${q("lamV")}${q("m")}`, "J"]
  ],
  obiective: [
    "Pot descrie structura lichidelor și pot explica proprietățile lor generale.",
    "Pot explica fenomenele superficiale și pot calcula forța de tensiune superficială și energia stratului superficial.",
    "Pot explica udarea și fenomenele capilare și pot aplica formula lui Jurin.",
    "Pot deosebi corpurile cristaline, amorfe și cristalele lichide după structură și proprietăți.",
    "Pot aplica legea lui Hooke și pot citi diagrama alungirilor.",
    "Pot calcula dilatarea termică a corpurilor și pot explica anomalia apei.",
    "Pot explica vaporizarea și fierberea, pot calcula umiditatea relativă și pot găsi punctul de rouă.",
    "Extindere: pot calcula căldura de topire și de sublimare și pot citi diagrama de stare."
  ],
  exemple: [
    { niv: "usor", text: "Ce forță acționează pe latura mobilă de 6&nbsp;cm a unui cadru acoperit cu o peliculă de săpun (σ = 0,04&nbsp;N/m)?",
      rez: { seDa: [`${q("lcn")} = 6&nbsp;cm`, `${q("sgs")} = 0,04&nbsp;N/m`], si: [`${q("lcn")} = 0,06&nbsp;m`], pasi: [`Pelicula are două suprafețe: <i>F</i> = 2${q("sgs")}${q("lcn")} = 2 × 0,04 × 0,06&nbsp;N = ${s("4,8", -3, "N")}`], r: `<i>F</i> = 4,8&nbsp;mN` } },
    { niv: "usor", text: "La 22&nbsp;°C umiditatea absolută a aerului este de 9,7&nbsp;g/m³. Determină umiditatea relativă (ρs = 19,4&nbsp;g/m³).",
      rez: { seDa: [`${q("rha")} = 9,7&nbsp;g/m³`, `${q("rhs")} = 19,4&nbsp;g/m³`], si: ["raportul nu depinde de unitate"], pasi: [`${q("phiu")} = ${fr("9,7", "19,4")} · 100&nbsp;% = 50&nbsp;%`], r: `${q("phiu")} = 50&nbsp;%` } },
    { niv: "mediu", text: "La ce înălțime urcă apa (σ = 0,073&nbsp;N/m) într-un tub capilar cu diametrul de 0,4&nbsp;mm? (g = 9,8&nbsp;m/s².)",
      rez: { seDa: [`<i>d</i> = 0,4&nbsp;mm`, `${q("sgs")} = 0,073&nbsp;N/m`, `${q("rhl")} = 1000&nbsp;kg/m³`], si: [`${q("rc")} = ${s("2", -4, "m")}`], pasi: [`${q("hc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("rc")}`)} = ${fr("0,146", `1000 × 9,8 × 2${p10(-4)}`)}&nbsp;m ≈ 0,0745&nbsp;m`], r: `${q("hc")} ≈ 7,4&nbsp;cm` } },
    { niv: "mediu", text: "Ce alungire capătă un cablu de oțel cu lungimea de 10&nbsp;m și aria secțiunii de 1&nbsp;cm² sub acțiunea forței de 10&nbsp;kN? (E = 2·10¹¹&nbsp;Pa.)",
      rez: { seDa: [`${q("l0")} = 10&nbsp;m`, `${q("Sec")} = 1&nbsp;cm²`, `${q("Fd")} = 10&nbsp;kN`], si: [`${q("Sec")} = 10<sup>−4</sup>&nbsp;m²; ${q("Fd")} = 10<sup>4</sup>&nbsp;N`], pasi: [`${q("dl")} = ${fr(`${q("Fd")}${q("l0")}`, `${q("Ey")}${q("Sec")}`)} = ${fr("10<sup>4</sup> × 10", `2${p10(11)} × 10<sup>−4</sup>`)}&nbsp;m = ${s("5", -3, "m")}`], r: `${q("dl")} = 5&nbsp;mm` } },
    { niv: "avansat", text: "O bară de aluminiu (α = 2,4·10⁻⁵&nbsp;K⁻¹) are la 20&nbsp;°C lungimea de 1&nbsp;m. Ce lungime are la 120&nbsp;°C? Folosește relația aproximativă <i>l</i>₂ = <i>l</i>₁(1 + αΔT).",
      rez: { seDa: [`${sb("l", "1")} = 1&nbsp;m`, `Δ<i>T</i> = 100&nbsp;K`, `${q("alL")} = ${s("2,4", -5, "K⁻¹")}`], si: ["datele sunt în SI"], pasi: [`Δ<i>l</i> = ${sb("l", "1")}${q("alL")}Δ<i>T</i> = 1 × 2,4${p10(-5)} × 100&nbsp;m = ${s("2,4", -3, "m")}`, `${sb("l", "2")} = 1,0024&nbsp;m`], r: `${sb("l", "2")} = 1,0024&nbsp;m` } },
    { niv: "avansat", text: "Într-o cameră cu volumul de 50&nbsp;m³ temperatura este de 20&nbsp;°C, iar umiditatea relativă de 40&nbsp;%. Ce masă de apă trebuie evaporată pentru ca umiditatea relativă să devină 60&nbsp;%? (ρs = 17,3&nbsp;g/m³.)",
      rez: { seDa: [`<i>V</i> = 50&nbsp;m³`, `${sb("φ", "1")} = 40&nbsp;%; ${sb("φ", "2")} = 60&nbsp;%`, `${q("rhs")} = 17,3&nbsp;g/m³`], si: ["păstrăm masa în grame"], pasi: [`Δ${q("rha")} = (${sb("φ", "2")} − ${sb("φ", "1")})${q("rhs")} = 0,2 × 17,3&nbsp;g/m³ = 3,46&nbsp;g/m³`, `${q("m")} = Δ${q("rha")}<i>V</i> = 3,46 × 50&nbsp;g = 173&nbsp;g`], r: `${q("m")} = 173&nbsp;g` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c3-evaluare-r"] = {
  tip: "evaluare", cap: "c3", profil: "real", titlu: "Evaluare sumativă · Capitolul III · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Forțele de atracție dintre moleculele unor medii diferite se numesc forțe de ___ .", c: ["adeziune"] },
        { text: "Trecerea substanței din stare lichidă în stare gazoasă se numește ___ .", c: ["vaporizare", "vaporizarea"] },
        { text: "Densitatea vaporilor de apă din aer se numește umiditate ___ .", c: ["absolută", "absoluta"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Lichidele sunt izotrope.", c: true },
        { text: "La comprimarea izotermă a vaporilor saturanți presiunea lor crește.", c: false },
        { text: "Dacă aerul se răcește, iar masa vaporilor din el nu se schimbă, umiditatea relativă crește.", c: true }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Tensiunea superficială`, `Capilaritatea`, `Dilatarea termică`], dr: [`Vara firele electrice atârnă mai jos`, `O insectă merge pe suprafața apei`, `Apa urcă singură într-un șervețel`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `O peliculă de săpun este întinsă pe un cadru cu o latură mobilă de 5&nbsp;cm (<i>σ</i> = 0,04&nbsp;N/m). Pelicula are două fețe. Determină forța care acționează asupra laturii mobile și lucrul necesar ca ea să fie deplasată lent cu 2&nbsp;cm.`, cer: [{ l: "<i>F</i>", u: `mN`, v: 4, p: 1.5 }, { l: "<i>L</i>", u: `μJ`, v: 80, p: 1.5 }],
      rez: { seDa: [`<i>l</i> = 5&nbsp;cm`, `<i>σ</i> = 0,04&nbsp;N/m`, `<i>h</i> = 2&nbsp;cm`], si: [`<i>l</i> = 0,05&nbsp;m`, `<i>h</i> = 0,02&nbsp;m`], pasi: [`<i>F</i> = 2<i>σl</i> = 2 × 0,04 × 0,05 = 0,004&nbsp;N = 4&nbsp;mN`, `<i>L</i> = <i>Fh</i> = 0,004 × 0,02 = 8·10<sup>−5</sup> J = 80&nbsp;μJ`], r: `4&nbsp;mN; 80&nbsp;μJ` } },
    { id: "e5", pct: 3, tip: "prob", text: "Petrolul (σ = 0,021&nbsp;N/m, ρ = 800&nbsp;kg/m³) urcă într-un tub capilar la înălțimea de 2&nbsp;cm. Determină diametrul interior al tubului (g = 9,8&nbsp;m/s²).",
      cer: [{ l: "<i>d</i>", u: "mm", v: 0.536, p: 3 }],
      rez: { seDa: [`${q("sgs")} = 0,021&nbsp;N/m`, `${q("rhl")} = 800&nbsp;kg/m³`, `${q("hc")} = 2&nbsp;cm`], si: [`${q("hc")} = 0,02&nbsp;m`], pasi: [`${q("rc")} = ${fr(`2${q("sgs")}`, `${q("rhl")}${q("g")}${q("hc")}`)} = ${fr("0,042", "800 × 9,8 × 0,02")}&nbsp;m ≈ ${s("2,68", -4, "m")}`, `<i>d</i> = 2${q("rc")} ≈ ${s("5,36", -4, "m")}`], r: `<i>d</i> ≈ 0,54&nbsp;mm` } },
    { id: "e6", pct: 3, tip: "prob", text: "O bară de zinc are la 0&nbsp;°C lungimea de 2&nbsp;m. Cu cât se alungește ea la încălzirea până la 40&nbsp;°C? (α = 2,6·10⁻⁵&nbsp;K⁻¹.)",
      cer: [{ l: "Δ<i>l</i>", u: "mm", v: 2.08, p: 3 }],
      rez: { seDa: [`${q("l0")} = 2&nbsp;m`, `${q("tg")} = 40&nbsp;°C`, `${q("alL")} = ${s("2,6", -5, "K⁻¹")}`], si: ["datele sunt în SI"], pasi: [`Δ<i>l</i> = ${q("l0")}${q("alL")}${q("tg")} = 2 × 2,6${p10(-5)} × 40&nbsp;m = ${s("2,08", -3, "m")}`], r: `Δ<i>l</i> ≈ 2,1&nbsp;mm` } },
    { id: "e7", pct: 3, tip: "prob", text: "Un fir de oțel cu lungimea de 3&nbsp;m și aria secțiunii de 1&nbsp;mm² este întins cu forța de 200&nbsp;N. Determină: a) tensiunea mecanică din fir; b) alungirea firului (E = 2·10¹¹&nbsp;Pa).",
      cer: [{ l: q("smc"), u: U(8, "Pa"), v: 2, p: 1.5 }, { l: q("dl"), u: "mm", v: 3, p: 1.5 }],
      rez: { seDa: [`${q("l0")} = 3&nbsp;m`, `${q("Sec")} = 1&nbsp;mm²`, `${q("Fd")} = 200&nbsp;N`, `${q("Ey")} = ${s("2", 11, "Pa")}`], si: [`${q("Sec")} = 10<sup>−6</sup>&nbsp;m²`], pasi: [`a) ${q("smc")} = ${fr(q("Fd"), q("Sec"))} = ${fr("200", "10<sup>−6</sup>")}&nbsp;Pa = ${s("2", 8, "Pa")}`, `b) ${q("dl")} = ${fr(`${q("smc")}${q("l0")}`, q("Ey"))} = ${fr(`2${p10(8)} × 3`, `2${p10(11)}`)}&nbsp;m = ${s("3", -3, "m")}`], r: `${q("smc")} = ${s("2", 8, "Pa")}; ${q("dl")} = 3&nbsp;mm` } },
    { id: "e8", pct: 4, tip: "prob", text: "O picătură de apă (σ = 0,073&nbsp;N/m) cu raza de 2&nbsp;mm se divizează în două picături egale. Determină: a) raza picăturilor mici; b) cu cât crește aria suprafeței libere; c) ce lucru trebuie efectuat pentru divizare.",
      cer: [{ l: "<i>r</i>", u: "mm", v: 1.59, p: 1 }, { l: `Δ${q("Ss")}`, u: U(-5, "m²"), v: 1.31, p: 1.5 }, { l: "<i>L</i>", u: U(-7, "J"), v: 9.54, p: 1.5 }],
      rez: { seDa: [`<i>R</i> = 2&nbsp;mm`, `${q("sgs")} = 0,073&nbsp;N/m`], si: [`<i>R</i> = ${s("2", -3, "m")}`], pasi: [`a) Volumul se păstrează: ${fr("4", "3")}π<i>R</i><sup>3</sup> = 2 · ${fr("4", "3")}π<i>r</i><sup>3</sup> ⇒ <i>r</i> = ${fr("<i>R</i>", "∛2")} ≈ 1,587&nbsp;mm`, `b) Δ${q("Ss")} = 2 · 4π<i>r</i><sup>2</sup> − 4π<i>R</i><sup>2</sup> = 4π(2 × 2,52 − 4)${p10(-6)}&nbsp;m² ≈ ${s("1,31", -5, "m²")}`, `c) <i>L</i> = ${q("sgs")}Δ${q("Ss")} = 0,073 × 1,31${p10(-5)}&nbsp;J ≈ ${s("9,5", -7, "J")}`], r: `<i>r</i> ≈ 1,59&nbsp;mm; Δ${q("Ss")} ≈ ${s("1,31", -5, "m²")}; <i>L</i> ≈ ${s("9,5", -7, "J")}` } }
  ]
};
})();
