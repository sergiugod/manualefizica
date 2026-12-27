/* Capitolul I. Noțiuni termodinamice de bază. Teoria cinetico-moleculară a gazului ideal (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Temele 1.1, 1.2 și 1.4–1.7 sunt comune ambelor profiluri; tema 1.3 (în manual: *) este doar pentru profilul real.
   Tema 1.8 este de extindere (e). Lucrarea de laborator 1 este pentru ambele profiluri, lucrările 2 și 3 (*) doar pentru profilul real. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;
const U = (e, u) => `${p10(e)} ${u}`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;
const NA = s("6,02", 23, "mol⁻¹"), KB = s("1,38", -23, "J/K");
const RG = "8,31&nbsp;J/(mol·K)";

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Aerul dintr-o minge, apa dintr-un termos, aburul dintr-o oală: toate sunt formate din miliarde de miliarde de molecule. Afli cum se descrie starea unui asemenea corp fără să urmărești fiecare moleculă și ce înseamnă că un corp a ajuns la echilibru termic.",
  invata: [
    { t: "p", h: `Corpurile <b>macroscopice</b> (din gr. <i>macros</i>, „mare”) sunt formate dintr-un număr foarte mare de atomi și molecule, constituenții lor <b>microscopici</b> (din gr. <i>micros</i>, „mic”). Proprietățile termice ale corpurilor se studiază în două feluri, care se completează.` },
    { t: "def", titlu: "Teoria cinetico-moleculară și termodinamica", h: `<p><b>Teoria cinetico-moleculară</b> explică proprietățile termice ale corpurilor pornind de la structura lor: corpul este un sistem de atomi și molecule în continuă mișcare dezordonată. Mărimile microscopice (masa, viteza, energia medie a moleculelor) determină mărimile macroscopice.</p><p><b>Termodinamica</b> studiază aceleași proprietăți din punct de vedere macroscopic, fără să țină seama de structura internă. Ea leagă între ele mărimile care se măsoară direct: presiunea, volumul, temperatura.</p>` },
    { t: "p", h: `Presiunea și temperatura sunt proprietăți ale ansamblului de molecule. Nu are sens să vorbim despre presiunea sau temperatura unei singure molecule.` },
    { t: "def", titlu: "Sistemul termodinamic", h: `<p>Corpul sau ansamblul de corpuri macroscopice studiat se numește <b>sistem termodinamic</b>. După schimburile cu mediul exterior, sistemele sunt:</p><p><b>deschise</b>: schimbă cu exteriorul și substanță, și energie (apa care se evaporă dintr-un vas deschis);<br><b>închise</b>: schimbă cu exteriorul energie, dar nu și substanță (gazul dintr-un balon închis, încălzit de Soare);<br><b>izolate</b>: nu schimbă nici substanță, nici energie (ceaiul dintr-un termos bine astupat).</p>` },
    { t: "fig", id: "t1sisteme", cap: "Sisteme termodinamice deschise, închise și izolate.",
      pts: [
        { x: 28.5, y: 39.3, t: "Sistemul deschis", d: "Apa din vasul deschis se evaporă: sistemul pierde substanță și schimbă căldură cu aerul.", k: ["d"] },
        { x: 41.7, y: 35.7, t: "Sistemul închis", d: "Balonul este închis: masa gazului rămâne aceeași, dar razele Soarelui îl încălzesc, deci primește energie.", k: ["i"] },
        { x: 91.7, y: 35.7, t: "Sistemul izolat", d: "Pereții dubli ai termosului și dopul nu lasă să treacă nici substanță, nici căldură.", k: ["z"] }
      ] },
    { t: "def", titlu: "Starea, parametrii de stare, procesul", h: `<p>Totalitatea proprietăților sistemului la un moment dat formează <b>starea</b> lui. Mărimile fizice măsurabile care descriu starea se numesc <b>parametri de stare</b> (pentru un gaz: presiunea ${q("pg")}, volumul ${q("Vg")}, temperatura ${q("Tk")}). Relația dintre parametrii de stare se numește <b>ecuație de stare</b>.</p><p>Trecerea sistemului dintr-o stare în alta printr-un șir de stări intermediare se numește <b>proces termodinamic</b> sau <b>transformare</b>.</p>` },
    { t: "p", h: `Un gaz lăsat în pace are parametri care nu se schimbă în timp: el se află în <b>stare de echilibru termic</b>. O asemenea stare se reprezintă printr-un punct într-un sistem de coordonate al parametrilor, de exemplu ${q("pg")}, ${q("Vg")}. Dacă trecerea dintr-o stare în alta este atât de lentă, încât gazul se află mereu în echilibru, procesul se numește <b>proces de echilibru</b> și se reprezintă printr-o curbă.` },
    { t: "fig", id: "t1procesPV", cap: "Starea de echilibru este un punct, procesul de echilibru este o curbă.",
      pts: [
        { x: 19.4, y: 57.1, t: "Starea 1", d: "Gazul are parametrii p₁ și V₁, care nu se schimbă cât timp nu acționăm asupra lui.", k: ["s1"] },
        { x: 68.1, y: 14.3, t: "Starea 2", d: "După proces gazul are parametrii p₂ și V₂.", k: ["s2"] },
        { x: 48.6, y: 66.1, t: "Procesul de echilibru", d: "Fiecare punct al curbei este o stare de echilibru. Procesul trebuie să decurgă lent, ca gazul să aibă în fiecare clipă aceeași presiune și temperatură în tot volumul.", k: ["c"] }
      ] },
    { t: "stop", q: "Un pahar cu ceai fierbinte stă pe masă. Ce fel de sistem este ceaiul?",
      opt: ["Izolat", "Închis", "Deschis", "Nu este un sistem termodinamic"], c: 2,
      ex: "Ceaiul se evaporă (pierde substanță) și se răcește (cedează energie): sistemul este deschis.",
      indiciu: "Verifică ce schimbă ceaiul cu aerul din cameră: substanță, energie sau ambele." },
    { t: "def", titlu: "Principiul zero al termodinamicii", h: `<p>Un sistem izolat ajunge întotdeauna, după un anumit timp, în starea de echilibru termic și rămâne în ea cât timp nu este perturbat din exterior.</p>` },
    { t: "ext", titlu: "Pentru curioși", h: "Un proces de echilibru este o idealizare: orice proces real decurge cu o viteză finită. Cu cât procesul este mai lent în comparație cu timpul în care sistemul își restabilește echilibrul, cu atât se apropie mai mult de un proces de echilibru. Pentru un gaz dintr-un cilindru, echilibrul presiunii se restabilește în miimi de secundă, de aceea o comprimare care durează câteva secunde poate fi considerată proces de echilibru." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce fel de sistem este?</b> <table class="tab"><tr><th>Exemplul</th><th>Ce schimbă cu exteriorul</th><th>Sistemul</th></tr><tr><td>Oala cu supă, fără capac</td><td>abur și căldură</td><td>deschis</td></tr><tr><td>Sticla de apă bine închisă, scoasă din frigider</td><td>doar căldură</td><td>închis</td></tr><tr><td>Ceaiul din termos, în primele minute</td><td>aproape nimic</td><td>aproape izolat</td></tr><tr><td>Corpul omului</td><td>aer, apă, hrană și căldură</td><td>deschis</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: aerul din anvelopă", enunt: `Dimineața, la 7&nbsp;°C, manometrul arată că aerul din anvelopă are presiunea cu 2,2&nbsp;bar mai mare decât cea atmosferică. Volumul aerului este de 30&nbsp;L. Scrie parametrii de stare ai aerului în SI. (presiunea atmosferică: 1&nbsp;bar = 10<sup>5</sup>&nbsp;Pa)`,
      seDa: [`Δ${q("pg")} = 2,2&nbsp;bar`, `${q("Vg")} = 30&nbsp;L`, `${q("tg")} = 7&nbsp;°C`], si: [`Δ${q("pg")} = 2,2·10<sup>5</sup>&nbsp;Pa`, `${q("Vg")} = 0,03&nbsp;m³`],
      pasi: [`Manometrul arată doar surplusul de presiune: ${q("pg")} = 10<sup>5</sup>&nbsp;Pa + 2,2·10<sup>5</sup>&nbsp;Pa = 3,2·10<sup>5</sup>&nbsp;Pa`, `${q("Tk")} = ${q("tg")} + 273 = 7 + 273 = 280&nbsp;K`], r: `${q("pg")} = 3,2·10<sup>5</sup>&nbsp;Pa; ${q("Vg")} = 0,03&nbsp;m³; ${q("Tk")} = 280&nbsp;K` },
    { t: "exemplu", titlu: "Problemă rezolvată: termometrul medical", enunt: `Termometrul ținut câteva minute la subraț arată 38,5&nbsp;°C. De ce trebuie așteptat? Exprimă temperatura în kelvini și află cu câți kelvini este mai mare decât cea normală, de 36,6&nbsp;°C.`,
      seDa: [`<i>t</i><sub>1</sub> = 38,5&nbsp;°C`, `<i>t</i><sub>2</sub> = 36,6&nbsp;°C`], si: [`<i>T</i><sub>1</sub> = 311,5&nbsp;K`, `<i>T</i><sub>2</sub> = 309,6&nbsp;K`],
      pasi: [`Așteptăm până când termometrul și corpul ajung la echilibru termic: atunci au aceeași temperatură.`, `<i>T</i><sub>1</sub> = 38,5 + 273 = 311,5&nbsp;K`, `Δ${q("Tk")} = 311,5&nbsp;K − 309,6&nbsp;K = 1,9&nbsp;K`, `Variația are aceeași valoare în kelvini și în grade Celsius.`], r: `<i>T</i><sub>1</sub> = 311,5&nbsp;K; Δ${q("Tk")} = 1,9&nbsp;K` },
    { t: "ret", titlu: "Reține", h: `<p>Sistemele termodinamice sunt deschise, închise sau izolate. Starea lor se descrie prin parametri de stare: presiunea, volumul și temperatura.</p><p>Starea de echilibru se reprezintă printr-un punct, iar procesul de echilibru printr-o curbă. Un sistem izolat ajunge întotdeauna la echilibru termic (principiul zero).</p>` },
    { t: "marimi", lista: ["pg", "Vg", "Tk", "tg"] },
    { t: "concepte", lista: ["macroscopice", "microscopici", "Teoria cinetico-moleculară", "Termodinamica", "sistem termodinamic", "deschise", "închise", "izolate", "starea", "parametri de stare", "ecuație de stare", "proces termodinamic", "stare de echilibru termic", "proces de echilibru", "Principiul zero al termodinamicii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce studiază termodinamica?", opt: ["Mișcarea fiecărei molecule în parte", "Proprietățile termice ale corpurilor din punct de vedere macroscopic", "Numai gazele ideale", "Structura atomilor"], c: 1, ex: "Termodinamica leagă mărimile măsurate direct (p, V, T) fără să țină seama de structura internă." },
    { id: "q2", tip: "af", text: "Are sens să vorbim despre temperatura unei singure molecule.", c: false, ex: "Fals. Temperatura și presiunea sunt proprietăți ale ansamblului de molecule." },
    { id: "q3", tip: "unic", text: "Gazul dintr-o butelie închisă se încălzește la soare. Ce fel de sistem este?", opt: ["Deschis", "Închis", "Izolat", "Nu se poate spune"], c: 1, ex: "Masa gazului nu se schimbă, dar el primește energie: sistemul este închis." },
    { id: "q4", tip: "mult", text: "Care dintre mărimi sunt parametri de stare ai unui gaz?", opt: ["Presiunea", "Volumul", "Temperatura", "Viteza unei anumite molecule"], c: [0, 1, 2], ex: "Viteza unei molecule este o mărime microscopică; parametrii de stare sunt macroscopici." },
    { id: "q5", tip: "unic", text: "Cum se reprezintă pe un grafic p, V o stare de echilibru?", opt: ["Printr-un punct", "Printr-o dreaptă", "Printr-o curbă închisă", "Nu se poate reprezenta"], c: 0, ex: "O stare de echilibru are valori bine determinate ale lui p și V, deci un singur punct." },
    { id: "q6", tip: "af", text: "Un proces de echilibru trebuie să decurgă cât mai repede.", c: false, ex: "Fals. El trebuie să decurgă lent, ca sistemul să fie în fiecare moment în echilibru." },
    { id: "q7", tip: "unic", text: "Ce afirmă principiul zero al termodinamicii?", opt: ["Energia se conservă", "Un sistem izolat ajunge întotdeauna în starea de echilibru termic", "Temperatura nu poate scădea sub zero", "Gazul ocupă tot volumul vasului"], c: 1, ex: "După un anumit timp, sistemul izolat trece obligatoriu în starea de echilibru termic." },
    { id: "q8", tip: "comp", text: "Un gaz ocupă 2,5&nbsp;L. Volumul lui în SI este ___ ·10⁻³&nbsp;m³.", num: true, c: [2.5], ex: "1 L = 10⁻³ m³, deci 2,5 L = 2,5·10⁻³ m³." },
    { id: "q9", tip: "pot", text: "Potrivește sistemul cu exemplul lui.", st: ["Sistem deschis", "Sistem închis", "Sistem izolat"], dr: ["Ceaiul dintr-un termos astupat", "Apa care fierbe într-o oală fără capac", "Aerul dintr-o sticlă închisă pusă la frigider"], c: [1, 2, 0], ex: "Oala fără capac pierde vapori, sticla închisă doar cedează căldură, termosul nu schimbă nimic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un gaz ocupă volumul de 2,5&nbsp;L la temperatura de 27&nbsp;°C. Exprimă volumul și temperatura în SI.",
      cer: [{ l: q("Vg"), u: U(-3, "m³"), v: 2.5 }, { l: q("Tk"), u: "K", v: 300 }], indiciu: "1 L = 10⁻³ m³; T = t + 273.",
      rez: { seDa: [`${q("Vg")} = 2,5&nbsp;L`, `${q("tg")} = 27&nbsp;°C`], si: [`${q("Vg")} = ${s("2,5", -3, "m³")}`], pasi: [`${q("Tk")} = ${q("tg")} + 273 = 27 + 273 = 300&nbsp;K`], r: `${q("Vg")} = ${s("2,5", -3, "m³")}; ${q("Tk")} = 300&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Manometrul unei butelii arată presiunea de 250&nbsp;kPa. Exprimă presiunea în pascali și spune de câte ori este mai mare decât presiunea atmosferică normală (1,013·10⁵&nbsp;Pa).",
      cer: [{ l: q("pg"), u: U(5, "Pa"), v: 2.5 }, { l: "n", u: "", v: 2.47 }], indiciu: "1 kPa = 10³ Pa; împarte la presiunea atmosferică normală.",
      rez: { seDa: [`${q("pg")} = 250&nbsp;kPa`, `${q("p0g")} = ${s("1,013", 5, "Pa")}`], si: [`${q("pg")} = ${s("2,5", 5, "Pa")}`], pasi: [`n = ${fr(q("pg"), q("p0g"))} = ${fr(`2,5${p10(5)}`, `1,013${p10(5)}`)} ≈ 2,47`], r: `${q("pg")} = ${s("2,5", 5, "Pa")}; de circa 2,47 ori` } },
    { id: "p3", nivel: 2, text: "Un gaz trece din starea 1 (100&nbsp;kPa; 6&nbsp;L) în starea 2 (300&nbsp;kPa; 2&nbsp;L). Determină variația presiunii, variația volumului și produsul pV în fiecare stare. Ce observi?",
      cer: [{ l: "Δp", u: "kPa", v: 200 }, { l: "ΔV", u: "L", v: -4 }, { l: sb("p", "1") + sb("V", "1"), u: "J", v: 600 }], indiciu: "Variația este valoarea finală minus valoarea inițială; 1 kPa · 1 L = 1 J.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 6&nbsp;L`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("V", "2")} = 2&nbsp;L`], si: [`${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("V", "1")} = ${s("6", -3, "m³")}; ${sb("p", "2")} = ${s("3", 5, "Pa")}; ${sb("V", "2")} = ${s("2", -3, "m³")}`], pasi: [`Δp = ${sb("p", "2")} − ${sb("p", "1")} = 200&nbsp;kPa; ΔV = ${sb("V", "2")} − ${sb("V", "1")} = −4&nbsp;L`, `${sb("p", "1")}${sb("V", "1")} = 10<sup>5</sup> × 6${p10(-3)}&nbsp;J = 600&nbsp;J; ${sb("p", "2")}${sb("V", "2")} = 3${p10(5)} × 2${p10(-3)}&nbsp;J = 600&nbsp;J`], r: "Δp = 200 kPa; ΔV = −4 L; produsul pV a rămas 600 J (vei vedea că așa se comportă un gaz la temperatură constantă)" } },
    { id: "p4", nivel: 2, text: "Un vas cu volumul de 0,5&nbsp;m³ conține 0,65&nbsp;kg de aer. Din vas s-a evacuat 20% din masa aerului. Determină densitatea aerului înainte și după evacuare. Ce fel de sistem a fost vasul în timpul evacuării?",
      cer: [{ l: sb("ρ", "1"), u: "kg/m³", v: 1.3 }, { l: sb("ρ", "2"), u: "kg/m³", v: 1.04 }], indiciu: "ρ = m/V; volumul vasului nu se schimbă.",
      rez: { seDa: [`${q("Vg")} = 0,5&nbsp;m³`, `${sb("m", "1")} = 0,65&nbsp;kg`, "20% evacuat"], si: ["datele sunt în SI"], pasi: [`${sb("ρ", "1")} = ${fr(sb("m", "1"), q("Vg"))} = ${fr("0,65", "0,5")}&nbsp;kg/m³ = 1,3&nbsp;kg/m³`, `${sb("m", "2")} = 0,8 × 0,65&nbsp;kg = 0,52&nbsp;kg; ${sb("ρ", "2")} = ${fr("0,52", "0,5")}&nbsp;kg/m³ = 1,04&nbsp;kg/m³`], r: `${sb("ρ", "1")} = 1,3&nbsp;kg/m³; ${sb("ρ", "2")} = 1,04&nbsp;kg/m³; vasul a fost un sistem deschis` } },
    { id: "p5", nivel: 2, text: "Temperatura unui gaz a crescut de la −23&nbsp;°C la 127&nbsp;°C. Determină temperaturile absolute și variația temperaturii în kelvini.",
      cer: [{ l: sb("T", "1"), u: "K", v: 250 }, { l: sb("T", "2"), u: "K", v: 400 }, { l: "ΔT", u: "K", v: 150 }], indiciu: "T = t + 273; o variație de 1 °C este egală cu o variație de 1 K.",
      rez: { seDa: [`${sb("t", "1")} = −23&nbsp;°C`, `${sb("t", "2")} = 127&nbsp;°C`], si: [`${sb("T", "1")} = 250&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], pasi: [`ΔT = ${sb("T", "2")} − ${sb("T", "1")} = 400 − 250 = 150&nbsp;K = Δt`], r: `${sb("T", "1")} = 250&nbsp;K; ${sb("T", "2")} = 400&nbsp;K; ΔT = 150&nbsp;K` } },
    { id: "p6", nivel: 3, text: "Pe graficul p, V un proces de echilibru este reprezentat printr-un segment de dreaptă de la starea 1 (100&nbsp;kPa; 2&nbsp;L) la starea 2 (300&nbsp;kPa; 6&nbsp;L). Determină presiunea gazului când volumul este de 5&nbsp;L și produsul pV în starea din mijlocul segmentului.",
      cer: [{ l: q("pg"), u: "kPa", v: 250 }, { l: "pV", u: "J", v: 800 }], indiciu: "Pe segment presiunea crește cu aceeași cantitate pentru fiecare litru: (300 − 100)/(6 − 2) kPa/L.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 2&nbsp;L`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("V", "2")} = 6&nbsp;L`], si: ["1 kPa · 1 L = 1 J"], pasi: [`Panta: ${fr("300 − 100", "6 − 2")} = 50&nbsp;kPa/L; la 5&nbsp;L: ${q("pg")} = 100 + 50 × (5 − 2) = 250&nbsp;kPa`, `Mijlocul segmentului: 200&nbsp;kPa și 4&nbsp;L; pV = 200 × 4&nbsp;J = 800&nbsp;J`], r: `${q("pg")} = 250&nbsp;kPa; pV = 800&nbsp;J` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "Picurăm cerneală în apă și culoarea se răspândește singură; deschidem un flacon de parfum și mirosul umple camera. Afli ce demonstrează aceste fenomene despre structura substanței și cum se numără moleculele dintr-un corp.",
  invata: [
    { t: "p", h: `Datele experimentale arată că substanța are o <b>structură discretă</b> (granulară): este formată din particule foarte mici. Ideea a fost formulată încă în Antichitate de Leucip și Democrit, dar a devenit teorie științifică abia când experimentele au confirmat-o.` },
    { t: "def", titlu: "Molecula și atomul", h: `<p><b>Molecula</b> este cea mai mică particulă a unei substanțe care păstrează proprietățile chimice ale acesteia. Molecula este formată din unul sau mai mulți <b>atomi</b>.</p><p>Substanța ale cărei molecule sunt formate din atomi identici se numește <b>simplă</b> (hidrogenul, fierul); cea cu molecule din atomi diferiți se numește <b>compusă</b> (apa, dioxidul de carbon).</p>` },
    { t: "p", h: `La contactul a două substanțe, moleculele uneia pătrund printre moleculele celeilalte fără nicio acțiune din exterior. Acest fenomen se numește <b>difuziune</b> și se explică numai prin mișcarea dezordonată a moleculelor. Fără această mișcare, gazele atmosferei s-ar fi depus pe suprafața Pământului sub acțiunea greutății.` },
    { t: "p", h: `În 1827 botanistul Robert Brown a observat la microscop că granulele de polen din apă se mișcă neîncetat și dezordonat. Mișcarea este mai intensă la temperaturi mai înalte și are loc la orice particule foarte mici aflate în suspensie: este <b>mișcarea browniană</b>. Particula browniană este lovită din toate părțile de moleculele lichidului; loviturile nu se compensează exact, iar rezultanta impulsurilor primite o deplasează.` },
    { t: "fig", id: "t1brown", cap: "Traiectoria unei particule browniene, înregistrată la intervale egale de timp.",
      pts: [
        { x: 8.3, y: 71.4, t: "Poziția inițială", d: "Poziția particulei se notează la intervale egale de timp, de exemplu la fiecare 30 s.", k: ["a"] },
        { x: 32.8, y: 17.9, t: "Deplasările s₁, s₂, …", d: "Între două notări particula a fost lovită de miliarde de ori; segmentul arată doar deplasarea totală din acel interval.", k: ["seg"] },
        { x: 41.7, y: 71.4, t: "Deplasarea totală s", d: "Segmentul care unește poziția inițială cu cea finală este mult mai scurt decât drumul parcurs.", k: ["s"] }
      ] },
    { t: "sim", nume: "brownSim" },
    { t: "def", titlu: "Principiile teoriei cinetico-moleculare", h: `<p>1. Substanța este formată din particule (molecule, atomi).</p><p>2. Particulele substanței se află într-o continuă mișcare haotică.</p><p>3. Particulele interacționează între ele.</p>` },
    { t: "p", h: `<b>Mărimile care caracterizează structura discretă.</b> Masele atomilor se compară cu <b>unitatea atomică de masă</b>, a 12-a parte din masa atomului de carbon ¹²C: 1&nbsp;u = ${s("1,66", -27, "kg")}. <b>Masa moleculară relativă</b> ${q("Mr")} arată de câte ori masa moleculei este mai mare decât 1&nbsp;u; pentru o moleculă compusă ea este suma maselor atomice relative ale atomilor ei (pentru H₂O: 2 × 1 + 16 = 18).` },
    { t: "def", titlu: "Molul, numărul lui Avogadro, masa molară", h: `<p><b>Molul</b> este cantitatea de substanță care conține tot atâtea particule câți atomi sunt în 0,012&nbsp;kg de carbon ¹²C. Acest număr este același pentru orice substanță și se numește <b>numărul lui Avogadro</b>: ${q("NA")} = ${NA}.</p><p><b>Masa molară</b> ${q("Mm")} este masa unui mol de substanță: ${q("Mm")} = ${q("NA")}${q("m0")} = ${q("Mr")} · 10<sup>−3</sup>&nbsp;kg/mol. Numărul de moli dintr-un corp este <b>cantitatea de substanță</b> ${q("niu")}, măsurată în moli (unitate fundamentală a SI).</p>` },
    { t: "fbox", titlu: "cantității de substanță", f: `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}`, q: ["niu", "m", "Mm", "Nm", "NA"], forme: { Nm: `${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")}`, m0: `${q("m0")} = ${fr(q("Mm"), q("NA"))}` }, nota: "Pentru apă M = 18·10⁻³ kg/mol, pentru oxigen (O₂) M = 32·10⁻³ kg/mol, pentru heliu M = 4·10⁻³ kg/mol." },
    { t: "p", h: `Experimentele cu gaze au arătat că un mol din orice gaz ocupă în condiții normale (0&nbsp;°C, ${s("1,013", 5, "Pa")}) același volum, numit <b>volum molar</b>: ${q("VM")} = 22,4·10<sup>−3</sup>&nbsp;m³/mol = 22,4&nbsp;L/mol (<b>legea lui Avogadro</b>).` },
    { t: "exemplu", enunt: "Câte molecule de apă sunt într-un pahar cu 200&nbsp;g de apă și care este masa unei molecule de apă?",
      seDa: [`${q("m")} = 200&nbsp;g`, `${q("Mm")} = ${s("18", -3, "kg/mol")}`, `${q("NA")} = ${NA}`], si: [`${q("m")} = 0,2&nbsp;kg`],
      pasi: [`${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr("0,2", `18${p10(-3)}`)} × 6,02${p10(23)} ≈ ${s("6,69", 24)}`, `${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`18${p10(-3)}`, `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("2,99", -26, "kg")}`], r: `${q("Nm")} ≈ ${s("6,7", 24)} molecule; ${q("m0")} ≈ ${s("3", -26, "kg")}` },
    { t: "stop", q: "De ce mișcarea browniană a unei granule de polen devine mai intensă când apa este încălzită?",
      opt: ["Polenul se dilată", "Moleculele de apă se mișcă mai repede și lovesc mai puternic granula", "Apa devine mai densă", "Granula se încarcă electric"], c: 1,
      ex: "La temperatură mai înaltă moleculele lichidului au viteze mai mari; impulsurile primite de granulă cresc, deci și mișcarea ei.",
      indiciu: "Gândește-te ce pune în mișcare granula de polen." },
    { t: "ist", img: "img/savant-avogadro.webp", sursa: "Portret din secolul al XIX-lea", titlu: "Amedeo Avogadro (1776–1856)", h: "Fizician italian. În 1811 a formulat ipoteza că volume egale din gaze diferite, la aceeași temperatură și presiune, conțin același număr de molecule. Numărul de particule dintr-un mol îi poartă numele." },
    { t: "ret", titlu: "Reține", h: `<p>Substanța este formată din molecule care se mișcă haotic și interacționează. Difuziunea și mișcarea browniană confirmă mișcarea moleculelor.</p><p>${q("niu")} = ${q("m")}/${q("Mm")} = ${q("Nm")}/${q("NA")}; ${q("Mm")} = ${q("Mr")} · 10⁻³&nbsp;kg/mol; ${q("NA")} = ${NA}; un mol de gaz în condiții normale ocupă 22,4&nbsp;L.</p>` },
    { t: "marimi", lista: ["uam", "Mr", "Mm", "NA", "niu", "Nm", "m0", "VM"] },
    { t: "concepte", lista: ["structură discretă", "Molecula", "atomi", "simplă", "compusă", "difuziune", "mișcarea browniană", "Principiile teoriei cinetico-moleculare", "unitatea atomică de masă", "Masa moleculară relativă", "Molul", "numărul lui Avogadro", "Masa molară", "cantitatea de substanță", "volum molar"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Care fenomene confirmă mișcarea moleculelor?", opt: ["Difuziunea", "Mișcarea browniană", "Evaporarea", "Reflexia luminii"], c: [0, 1, 2], ex: "Reflexia luminii nu are legătură cu mișcarea moleculelor." },
    { id: "q2", tip: "unic", text: "De ce se mișcă o particulă browniană?", opt: ["Este atrasă de pereții vasului", "Loviturile moleculelor lichidului nu se compensează exact", "Are motor propriu", "Din cauza curenților de convecție"], c: 1, ex: "Rezultanta impulsurilor primite de la molecule este diferită de zero și își schimbă mereu direcția." },
    { id: "q3", tip: "af", text: "Numărul lui Avogadro depinde de natura substanței.", c: false, ex: "Fals. Un mol din orice substanță conține 6,02·10²³ particule." },
    { id: "q4", tip: "comp", text: "Masa moleculară relativă a dioxidului de carbon CO₂ (C: 12, O: 16) este ___ .", num: true, c: [44], ex: "12 + 2 × 16 = 44." },
    { id: "q5", tip: "unic", text: "Masa molară a apei este 18·10⁻³&nbsp;kg/mol. Câți moli sunt în 36&nbsp;g de apă?", opt: ["0,5 mol", "2 mol", "18 mol", "36 mol"], c: 1, ex: "ν = m/M = 0,036/0,018 = 2 mol." },
    { id: "q6", tip: "unic", text: "Ce volum ocupă 2 moli de gaz în condiții normale?", opt: ["11,2 L", "22,4 L", "44,8 L", "2 L"], c: 2, ex: "Un mol ocupă 22,4 L, deci doi moli ocupă 44,8 L." },
    { id: "q7", tip: "af", text: "Particulele substanței interacționează între ele.", c: true, ex: "Adevărat: este al treilea principiu al teoriei cinetico-moleculare." },
    { id: "q8", tip: "unic", text: "Ce este unitatea atomică de masă?", opt: ["Masa atomului de hidrogen", "A 12-a parte din masa atomului de carbon ¹²C", "Masa unui mol de carbon", "Masa unui neutron"], c: 1, ex: "1 u = 1,66·10⁻²⁷ kg." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.", st: ["Masa molară", "Cantitatea de substanță", "Numărul lui Avogadro", "Masa unei molecule"], dr: ["mol", "kg", "kg/mol", "mol⁻¹"], c: [2, 0, 3, 1], ex: "M în kg/mol, ν în mol, NA în mol⁻¹, m₀ în kg." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Calculează masa moleculară relativă și masa molară a propanului C₃H₈ (C: 12, H: 1).",
      cer: [{ l: q("Mr"), u: "", v: 44 }, { l: q("Mm"), u: U(-3, "kg/mol"), v: 44 }], indiciu: "Adună masele atomice relative ale tuturor atomilor; M = Mr·10⁻³ kg/mol.",
      rez: { seDa: ["C₃H₈", "C: 12; H: 1"], si: ["M se exprimă în kg/mol"], pasi: [`${q("Mr")} = 3 × 12 + 8 × 1 = 44`, `${q("Mm")} = 44 · 10<sup>−3</sup>&nbsp;kg/mol`], r: `${q("Mr")} = 44; ${q("Mm")} = ${s("44", -3, "kg/mol")}` } },
    { id: "p2", nivel: 1, text: "Calculează masa unei molecule de metan CH₄.",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 2.66 }], indiciu: "M(CH₄) = 16·10⁻³ kg/mol; m₀ = M/NA.",
      rez: { seDa: ["CH₄: Mr = 12 + 4 = 16", `${q("NA")} = ${NA}`], si: [`${q("Mm")} = ${s("16", -3, "kg/mol")}`], pasi: [`${q("m0")} = ${fr(q("Mm"), q("NA"))} = ${fr(`16${p10(-3)}`, `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("2,66", -26, "kg")}`], r: `${q("m0")} ≈ ${s("2,66", -26, "kg")}` } },
    { id: "p3", nivel: 2, text: "Câte molecule sunt într-o picătură de apă de 2&nbsp;g și câți atomi într-o picătură de mercur de aceeași masă? De câte ori diferă numerele? (M de mercur = 0,2&nbsp;kg/mol.)",
      cer: [{ l: sb("N", "apă"), u: U(22, ""), v: 6.69 }, { l: sb("N", "Hg"), u: U(21, ""), v: 6.02 }, { l: "n", u: "", v: 11.1 }], indiciu: "N = mNA/M; la aceeași masă, raportul numerelor este raportul invers al maselor molare.",
      rez: { seDa: [`${q("m")} = 2&nbsp;g`, `${sb("M", "apă")} = 0,018&nbsp;kg/mol; ${sb("M", "Hg")} = 0,2&nbsp;kg/mol`], si: [`${q("m")} = ${s("2", -3, "kg")}`], pasi: [`${sb("N", "apă")} = ${fr(`2${p10(-3)}`, "0,018")} × 6,02${p10(23)} ≈ ${s("6,69", 22)}`, `${sb("N", "Hg")} = ${fr(`2${p10(-3)}`, "0,2")} × 6,02${p10(23)} = ${s("6,02", 21)}`, `n = ${fr("0,2", "0,018")} ≈ 11,1`], r: `${sb("N", "apă")} ≈ ${s("6,7", 22)}; ${sb("N", "Hg")} ≈ ${s("6", 21)}; de circa 11 ori mai multe molecule de apă` } },
    { id: "p4", nivel: 2, text: "Câte molecule de gaz conține un recipient cu volumul de 200&nbsp;cm³, dacă gazul se află în condiții normale?",
      cer: [{ l: q("niu"), u: U(-3, "mol"), v: 8.93 }, { l: q("Nm"), u: U(21, ""), v: 5.38 }], indiciu: "În condiții normale un mol ocupă 22,4·10⁻³ m³: ν = V/VM.",
      rez: { seDa: [`${q("Vg")} = 200&nbsp;cm³`, `${q("VM")} = ${s("22,4", -3, "m³/mol")}`], si: [`${q("Vg")} = ${s("2", -4, "m³")}`], pasi: [`${q("niu")} = ${fr(q("Vg"), q("VM"))} = ${fr(`2${p10(-4)}`, `22,4${p10(-3)}`)}&nbsp;mol ≈ ${s("8,93", -3, "mol")}`, `${q("Nm")} = ${q("niu")}${q("NA")} = 8,93${p10(-3)} × 6,02${p10(23)} ≈ ${s("5,38", 21)}`], r: `${q("Nm")} ≈ ${s("5,4", 21)} molecule` } },
    { id: "p5", nivel: 2, text: "Ce masă are o bucată de aur care conține tot atâția atomi câți are o bucată de aluminiu de 1&nbsp;kg? (M de aur = 0,197&nbsp;kg/mol; M de aluminiu = 0,027&nbsp;kg/mol.)",
      cer: [{ l: sb("m", "Au"), u: "kg", v: 7.3 }], indiciu: "Același număr de atomi înseamnă aceeași cantitate de substanță: m₁/M₁ = m₂/M₂.",
      rez: { seDa: [`${sb("m", "Al")} = 1&nbsp;kg`, `${sb("M", "Al")} = 0,027&nbsp;kg/mol; ${sb("M", "Au")} = 0,197&nbsp;kg/mol`], si: ["datele sunt în SI"], pasi: [`${fr(sb("m", "Au"), sb("M", "Au"))} = ${fr(sb("m", "Al"), sb("M", "Al"))} ⇒ ${sb("m", "Au")} = ${sb("m", "Al")}${fr(sb("M", "Au"), sb("M", "Al"))} = 1 × ${fr("0,197", "0,027")}&nbsp;kg ≈ 7,3&nbsp;kg`], r: `${sb("m", "Au")} ≈ 7,3&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "Pe suprafața apei a căzut o picătură de petrol de 0,2&nbsp;mg, care s-a întins într-o peliculă cu aria de 200&nbsp;cm². Densitatea petrolului este de 830&nbsp;kg/m³. Considerând că moleculele s-au așezat în două straturi, estimează diametrul unei molecule.",
      cer: [{ l: "h", u: U(-8, "m"), v: 1.2 }, { l: "d", u: U(-9, "m"), v: 6 }], indiciu: "Volumul picăturii V = m/ρ este egal cu volumul peliculei Sh; grosimea h cuprinde două diametre.",
      rez: { seDa: [`${q("m")} = 0,2&nbsp;mg`, `S = 200&nbsp;cm²`, `ρ = 830&nbsp;kg/m³`, "h = 2d"], si: [`${q("m")} = ${s("2", -7, "kg")}; S = ${s("2", -2, "m²")}`], pasi: [`V = ${fr(q("m"), "ρ")} = ${fr(`2${p10(-7)}`, "830")}&nbsp;m³ ≈ ${s("2,41", -10, "m³")}`, `h = ${fr("V", "S")} = ${fr(`2,41${p10(-10)}`, `2${p10(-2)}`)}&nbsp;m ≈ ${s("1,2", -8, "m")}`, `d = ${fr("h", "2")} ≈ ${s("6", -9, "m")}`], r: `d ≈ ${s("6", -9, "m")}` } }
  ]
};

/* ===================== 1.3* ===================== */
T["1-3"] = {
  intro: "De ce o bucată de fier își păstrează forma, apa ia forma paharului, iar aerul umple toată camera? Afli cum se atrag și se resping moleculele și cum explică aceste forțe cele trei stări de agregare.",
  invata: [
    { t: "p", h: `Atomii sunt formați din nuclee pozitive și electroni negativi. În ansamblu ei sunt neutri, dar la apropiere sarcinile lor interacționează: între molecule apar simultan <b>forțe de atracție</b> și <b>forțe de respingere</b>. Rezultanta lor se numește <b>forță intermoleculară</b>.` },
    { t: "fig", id: "t1fortaMol", cap: "Forța de interacțiune dintre două molecule în funcție de distanța dintre ele.",
      pts: [
        { x: 63.9, y: 42.9, t: "Forța de respingere", d: "Are sensul vectorului r (proiecție pozitivă) și crește foarte repede la apropierea moleculelor.", k: ["resp"] },
        { x: 69.4, y: 76.8, t: "Forța de atracție", d: "Are sens opus vectorului r (proiecție negativă) și scade mai lent cu distanța.", k: ["atr"] },
        { x: 29.9, y: 67.9, t: "Distanța de echilibru r₀", d: "Forțele de atracție și de respingere sunt egale în modul: rezultanta este zero, iar molecula B este în echilibru stabil.", k: ["r0"] },
        { x: 77.8, y: 85.7, t: "Raza de acțiune moleculară", d: "La distanțe mai mari decât rₘ forțele intermoleculare pot fi neglijate. Ea are ordinul de mărime al dimensiunilor moleculei.", k: ["rm"] },
        { x: 25.7, y: 33.9, t: "Rezultanta F", d: "Pentru r < r₀ predomină respingerea, pentru r > r₀ predomină atracția.", k: ["F"] }
      ] },
    { t: "def", titlu: "Distanța de echilibru și raza de acțiune", h: `<p>La distanța ${q("r0m")} forțele de atracție și de respingere sunt egale în modul, iar forța intermoleculară este nulă: aceasta este <b>distanța de echilibru</b>. Când distanța dintre molecule este mai mare decât ${q("r0m")}, predomină atracția; când este mai mică, predomină respingerea.</p><p>Distanța minimă de la care forțele intermoleculare pot fi neglijate se numește <b>rază de acțiune moleculară</b>. Ea este de același ordin cu dimensiunile moleculelor.</p>` },
    { t: "p", h: `<b>Energia de interacțiune.</b> Moleculele au energie cinetică (se mișcă) și energie potențială (interacționează). Când molecula B se apropie de molecula A, atracția o accelerează: energia cinetică crește, cea potențială scade. La distanța ${q("r0m")} energia potențială este <b>minimă</b>; la apropiere și mai mare respingerea frânează molecula, iar energia potențială crește din nou.` },
    { t: "sim", nume: "stariSim" },
    { t: "def", titlu: "Modelele stărilor de agregare", h: `<p><b>Solidul.</b> Energia cinetică a moleculelor este mult mai mică decât modulul energiei potențiale minime: ${sb("E", "c")} ≪ |${sb("E", "p min")}|. Moleculele oscilează în jurul unor poziții fixe, nodurile <b>rețelei cristaline</b>. Solidul are formă și volum proprii.</p><p><b>Lichidul.</b> ${sb("E", "c")} ~ |${sb("E", "p min")}|: unele molecule oscilează, altele trec în poziții de echilibru noi. Lichidul este fluid: are volum propriu, dar ia forma vasului.</p><p><b>Gazul.</b> ${sb("E", "c")} > |${sb("E", "p min")}|: forțele nu mai pot ține moleculele împreună, iar ele se mișcă în tot spațiul, pe traiectorii frânte din cauza ciocnirilor. Gazul nu are nici formă, nici volum propriu.</p>` },
    { t: "fig", id: "t1stari", cap: "Modelele cinetico-moleculare ale stărilor solidă, lichidă și gazoasă.",
      pts: [
        { x: 16.7, y: 19.6, t: "Starea solidă", d: "Moleculele oscilează în jurul nodurilor rețelei cristaline. Forma și volumul se păstrează.", k: ["s"] },
        { x: 50.0, y: 19.6, t: "Starea lichidă", d: "Moleculele sunt la fel de apropiate, dar unele își schimbă locul: lichidul curge.", k: ["l"] },
        { x: 81.9, y: 19.6, t: "Starea gazoasă", d: "Moleculele sunt departe unele de altele și zboară liber până la o ciocnire. Gazul ocupă tot vasul.", k: ["g"] }
      ] },
    { t: "stop", q: "Ce se întâmplă cu energia potențială de interacțiune a două molecule când distanța dintre ele scade de la o valoare mare până la r₀?",
      opt: ["Crește", "Scade până la valoarea minimă", "Rămâne zero", "Devine infinită"], c: 1,
      ex: "Pe această porțiune predomină atracția: ea accelerează moleculele, energia cinetică crește, iar cea potențială scade până la minimul de la r₀.",
      indiciu: "Folosește legea conservării energiei: Ec + Ep = const." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: forțele dintre molecule la lucru</b> <table class="tab"><tr><th>Fenomenul</th><th>Ce forțe predomină</th><th>Explicația</th></tr><tr><td>Picătura de apă de pe frunză este rotundă</td><td>atracția</td><td>moleculele de la suprafață sunt trase spre interior</td></tr><tr><td>Două foi de sticlă ude se desprind greu</td><td>atracția</td><td>apa apropie mult suprafețele</td></tr><tr><td>Apa din seringa astupată nu se comprimă</td><td>respingerea</td><td>moleculele sunt deja la distanța de echilibru</td></tr><tr><td>Mirosul de parfum umple camera</td><td>forțele sunt neglijabile</td><td>moleculele gazului sunt departe una de alta</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: folia de aluminiu", enunt: `O folie de bucătărie are grosimea de 16&nbsp;μm. Distanța dintre atomii vecini de aluminiu este de circa 2,9·10<sup>−10</sup>&nbsp;m. Estimează câte straturi de atomi sunt în grosimea foliei.`,
      seDa: [`<i>a</i> = 16&nbsp;μm`, `${q("r0m")} = 2,9·10<sup>−10</sup>&nbsp;m`], si: [`<i>a</i> = 1,6·10<sup>−5</sup>&nbsp;m`],
      pasi: [`<i>n</i> ≈ ${fr(`<i>a</i>`, `${q("r0m")}`)} = ${fr(`1,6·10<sup>−5</sup>`, `2,9·10<sup>−10</sup>`)} ≈ 5,5·10<sup>4</sup>`, `Chiar și o folie atât de subțire are circa 55&nbsp;000 de straturi de atomi.`], r: `<i>n</i> ≈ 5,5·10<sup>4</sup>` },
    { t: "exemplu", titlu: "Problemă rezolvată: pata de ulei pe apă", enunt: `O picătură de ulei cu volumul de 1&nbsp;mm³ s-a întins pe suprafața liniștită a apei într-o pată cu aria de 0,5&nbsp;m². Dacă stratul are grosimea unei molecule, estimează dimensiunea moleculei de ulei.`,
      seDa: [`<i>V</i> = 1&nbsp;mm³`, `<i>S</i> = 0,5&nbsp;m²`], si: [`<i>V</i> = 10<sup>−9</sup>&nbsp;m³`],
      pasi: [`<i>V</i> = <i>S</i>·<i>a</i>; <i>a</i> = ${fr(`<i>V</i>`, `<i>S</i>`)} = ${fr(`10<sup>−9</sup>&nbsp;m³`, `0,5&nbsp;m²`)} = 2·10<sup>−9</sup>&nbsp;m`, `Moleculele de ulei sunt lungi, de aceea rezultatul este de câteva ori mai mare decât distanța dintre moleculele de apă.`], r: `<i>a</i> ≈ 2·10<sup>−9</sup>&nbsp;m = 2&nbsp;nm` },
    { t: "ret", titlu: "Reține", h: `<p>Între molecule acționează simultan forțe de atracție și de respingere. La distanța de echilibru ${q("r0m")} rezultanta este nulă, iar energia potențială este minimă.</p><p>Starea de agregare depinde de raportul dintre energia cinetică a mișcării termice și energia de interacțiune: solid (${sb("E", "c")} ≪ |${sb("E", "p min")}|), lichid (${sb("E", "c")} ~ |${sb("E", "p min")}|), gaz (${sb("E", "c")} > |${sb("E", "p min")}|).</p>` },
    { t: "marimi", lista: ["Fm", "r0m", "Epm"] },
    { t: "concepte", lista: ["forțe de atracție", "forțe de respingere", "forță intermoleculară", "distanța de echilibru", "rază de acțiune moleculară", "minimă", "rețelei cristaline", "Modelele stărilor de agregare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce natură au forțele intermoleculare?", opt: ["Gravitațională", "Electromagnetică", "Nucleară", "Magnetică"], c: 1, ex: "Ele provin din interacțiunea sarcinilor electrice ale nucleelor și electronilor." },
    { id: "q2", tip: "af", text: "Între molecule acționează fie numai atracție, fie numai respingere.", c: false, ex: "Fals. Ambele forțe acționează simultan; contează care predomină." },
    { id: "q3", tip: "unic", text: "Ce se întâmplă la distanța de echilibru r₀?", opt: ["Atracția este maximă", "Forța intermoleculară este nulă", "Respingerea lipsește", "Energia potențială este maximă"], c: 1, ex: "La r₀ forțele de atracție și de respingere sunt egale în modul." },
    { id: "q4", tip: "unic", text: "Ce forță predomină când moleculele sunt mai apropiate decât r₀?", opt: ["Atracția", "Respingerea", "Niciuna", "Greutatea"], c: 1, ex: "Pentru r < r₀ predomină forțele de respingere." },
    { id: "q5", tip: "mult", text: "Ce proprietăți are un lichid?", opt: ["Volum propriu", "Formă proprie", "Fluiditate", "Ocupă tot vasul ca un gaz"], c: [0, 2], ex: "Lichidul are volum propriu, dar ia forma vasului." },
    { id: "q6", tip: "unic", text: "În ce stare energia cinetică a moleculelor este mult mai mică decât modulul energiei potențiale minime?", opt: ["Gazoasă", "Lichidă", "Solidă", "În toate"], c: 2, ex: "În solid moleculele doar oscilează în jurul nodurilor rețelei." },
    { id: "q7", tip: "af", text: "Gazul nu are nici formă, nici volum propriu.", c: true, ex: "Adevărat: forțele de atracție aproape lipsesc, iar moleculele ocupă tot spațiul." },
    { id: "q8", tip: "unic", text: "La ce distanțe forțele intermoleculare pot fi neglijate?", opt: ["Mai mici decât r₀", "Mai mari decât raza de acțiune moleculară", "Egale cu r₀", "Niciodată"], c: 1, ex: "Raza de acțiune are ordinul dimensiunilor moleculelor (10⁻⁹ m)." },
    { id: "q9", tip: "pot", text: "Potrivește starea de agregare cu mișcarea moleculelor.", st: ["Solidă", "Lichidă", "Gazoasă"], dr: ["Zbor liber între ciocniri", "Oscilații și salturi în poziții noi", "Oscilații în jurul nodurilor rețelei"], c: [2, 1, 0], ex: "Cu cât energia cinetică e mai mare față de energia de legătură, cu atât moleculele sunt mai libere." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Distanța de echilibru dintre două molecule este de 3·10⁻¹⁰&nbsp;m. Câte molecule așezate în linie, la această distanță una de alta, încap pe 1&nbsp;mm?",
      cer: [{ l: "N", u: U(6, ""), v: 3.33 }], indiciu: "Împarte lungimea la distanța dintre molecule.",
      rez: { seDa: [`${q("r0m")} = ${s("3", -10, "m")}`, "l = 1 mm"], si: [`l = ${s("1", -3, "m")}`], pasi: [`N = ${fr("l", q("r0m"))} = ${fr(`10<sup>−3</sup>`, `3${p10(-10)}`)} ≈ ${s("3,33", 6)}`], r: `N ≈ ${s("3,3", 6)}` } },
    { id: "p2", nivel: 1, text: "Volumul care îi revine unei molecule de apă este de circa 3·10⁻²⁹&nbsp;m³. Estimează distanța medie dintre centrele moleculelor vecine (latura cubului cu acest volum).",
      cer: [{ l: "a", u: U(-10, "m"), v: 3.1 }], indiciu: "a = ∛V₀.",
      rez: { seDa: [`${sb("V", "0")} = ${s("3", -29, "m³")}`], si: ["datele sunt în SI"], pasi: [`a = ∛${sb("V", "0")} = ∛(30${p10(-30)})&nbsp;m ≈ 3,1${p10(-10)}&nbsp;m`], r: `a ≈ ${s("3,1", -10, "m")}` } },
    { id: "p3", nivel: 2, text: "Volumul molar al apei lichide este 18&nbsp;cm³/mol, iar al vaporilor de apă în condiții normale, 22&nbsp;400&nbsp;cm³/mol. De câte ori este mai mare distanța medie dintre moleculele vaporilor decât în apă?",
      cer: [{ l: "n", u: "", v: 10.8 }], indiciu: "Distanța medie este latura cubului care îi revine unei molecule: ea crește ca rădăcina cubică a volumului.",
      rez: { seDa: [`${sb("V", "l")} = 18&nbsp;cm³/mol`, `${sb("V", "g")} = 22&nbsp;400&nbsp;cm³/mol`], si: ["raportul nu depinde de unitate"], pasi: [`${fr(sb("V", "g"), sb("V", "l"))} = ${fr("22&nbsp;400", "18")} ≈ 1244`, `n = ∛1244 ≈ 10,8`], r: "Distanța medie este de circa 11 ori mai mare în vapori" } },
    { id: "p4", nivel: 2, text: "Câte molecule de apă sunt într-un cub de gheață cu latura de 2&nbsp;cm? Densitatea gheții este de 900&nbsp;kg/m³.",
      cer: [{ l: q("m"), u: "g", v: 7.2 }, { l: q("Nm"), u: U(23, ""), v: 2.41 }], indiciu: "Calculează masa cubului, apoi N = mNA/M.",
      rez: { seDa: ["a = 2 cm", "ρ = 900 kg/m³", `${q("Mm")} = ${s("18", -3, "kg/mol")}`], si: [`a = 0,02&nbsp;m; V = ${s("8", -6, "m³")}`], pasi: [`${q("m")} = ρV = 900 × 8${p10(-6)}&nbsp;kg = ${s("7,2", -3, "kg")}`, `${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr(`7,2${p10(-3)}`, `18${p10(-3)}`)} × 6,02${p10(23)} ≈ ${s("2,41", 23)}`], r: `${q("m")} = 7,2&nbsp;g; ${q("Nm")} ≈ ${s("2,4", 23)}` } },
    { id: "p5", nivel: 2, text: "Estimează diametrul unei molecule de apă, considerând că moleculele din apă se ating și fiecare ocupă un cub cu latura egală cu diametrul ei.",
      cer: [{ l: "d", u: U(-10, "m"), v: 3.1 }], indiciu: "Volumul unei molecule: V₀ = M/(ρNA); d = ∛V₀.",
      rez: { seDa: [`${q("Mm")} = ${s("18", -3, "kg/mol")}`, "ρ = 1000 kg/m³", `${q("NA")} = ${NA}`], si: ["datele sunt în SI"], pasi: [`${sb("V", "0")} = ${fr(q("Mm"), `ρ${q("NA")}`)} = ${fr(`18${p10(-3)}`, `10<sup>3</sup> × 6,02${p10(23)}`)}&nbsp;m³ ≈ ${s("2,99", -29, "m³")}`, `d = ∛${sb("V", "0")} ≈ ${s("3,1", -10, "m")}`], r: `d ≈ ${s("3,1", -10, "m")} = 0,31&nbsp;nm` } },
    { id: "p6", nivel: 3, text: "Energia potențială minimă de interacțiune a două molecule de argon este de circa 1,7·10⁻²¹&nbsp;J, iar energia cinetică medie a unei molecule este 3kT/2 (vei afla în tema 1.6). Estimează temperatura la care energia cinetică medie devine egală cu |Ep min| și compară cu temperatura de fierbere a argonului lichid (87&nbsp;K).",
      cer: [{ l: q("Tk"), u: "K", v: 82 }], indiciu: "Din 3kT/2 = |Ep min| rezultă T = 2|Ep min|/(3k).",
      rez: { seDa: [`|${sb("E", "p min")}| = ${s("1,7", -21, "J")}`, `${q("kB")} = ${KB}`], si: ["datele sunt în SI"], pasi: [`${q("Tk")} = ${fr(`2|${sb("E", "p min")}|`, `3${q("kB")}`)} = ${fr(`2 × 1,7${p10(-21)}`, `3 × 1,38${p10(-23)}`)}&nbsp;K ≈ 82&nbsp;K`], r: `${q("Tk")} ≈ 82&nbsp;K, apropiată de 87&nbsp;K: la această temperatură argonul trece din lichid în gaz, cum prezice modelul` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "Aerul din pneul unei biciclete ține greutatea ciclistului, deși nimic solid nu împinge din interior. Afli cum apare presiunea gazului din loviturile moleculelor și cum se leagă ea de energia lor.",
  invata: [
    { t: "p", h: `Moleculele unui gaz se mișcă haotic, se ciocnesc între ele și lovesc pereții vasului. Fiecare lovitură este slabă, dar numărul lor este uriaș: forța medie exercitată pe unitatea de arie a peretelui este <b>presiunea gazului</b>.` },
    { t: "def", titlu: "Gazul ideal", h: `<p>Cel mai simplu model al gazului este <b>gazul ideal</b>:</p><p>• moleculele sunt puncte materiale: dimensiunile lor sunt neglijabile față de distanțele dintre ele;<br>• forțele intermoleculare sunt neglijabile: între două ciocniri molecula se mișcă rectiliniu și uniform;<br>• ciocnirile moleculelor între ele și cu pereții sunt perfect elastice.</p><p>Gazele reale se comportă ca un gaz ideal la presiuni mici și temperaturi nu prea joase.</p>` },
    { t: "fig", id: "t1presiune", cap: "Molecula lovește peretele și îi transmite impulsul 2m₀υ.",
      pts: [
        { x: 30.6, y: 21.4, t: "Molecula înainte de lovire", d: "Componenta vitezei perpendiculară pe perete este υ; impulsul moleculei pe această direcție este m₀υ.", k: ["in"] },
        { x: 30.6, y: 85.7, t: "După ciocnirea elastică", d: "Molecula se întoarce cu aceeași viteză în sens opus: impulsul ei s-a schimbat cu 2m₀υ.", k: ["out"] },
        { x: 83.3, y: 71.4, t: "Peretele vasului", d: "Peretele primește la fiecare lovitură impulsul 2m₀υ. Cu cât loviturile sunt mai dese și mai puternice, cu atât presiunea este mai mare.", k: ["p"] }
      ] },
    { t: "p", h: `Presiunea este mai mare când loviturile sunt mai puternice (impulsul ${q("m0")}υ al moleculei este mai mare) și când sunt mai dese. Numărul loviturilor pe secundă pe unitatea de arie este proporțional cu concentrația ${q("nm")} și cu viteza υ. Rezultă p ~ ${q("nm")}${q("m0")}υ². Calculul exact, care ține seama că moleculele se mișcă în toate direcțiile, dă factorul 1/3.` },
    { t: "fbox", titlu: "fundamentală a teoriei cinetico-moleculare", f: `${q("pg")} = ${fr("1", "3")}${q("nm")}${q("m0")}${q("vT")}<sup>2</sup> = ${fr("2", "3")}${q("nm")}${q("etr")}`, q: ["pg", "nm", "m0", "vT", "etr"], forme: { etr: `${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)}`, nm: `${q("nm")} = ${fr(`3${q("pg")}`, `${q("m0")}${q("vT")}<sup>2</sup>`)}` }, nota: "υT² este media pătratelor vitezelor moleculelor, iar ε̄tr = m₀υT²/2 este energia cinetică medie a mișcării de translație a unei molecule." },
    { t: "def", titlu: "Viteza termică și formula lui Clausius", h: `<p>Mărimea ${q("vT")} = √(υ<sup>2</sup> mediu) se numește <b>viteză pătratică medie</b> sau <b>viteză termică</b>. Formula ${q("pg")} = (2/3)${q("nm")}${q("etr")} a fost obținută de Rudolf Clausius și se numește <b>formula fundamentală a teoriei cinetico-moleculare</b>:</p><p>presiunea gazului este direct proporțională cu energia cinetică a mișcării de translație a tuturor moleculelor din unitatea de volum.</p>` },
    { t: "sim", nume: "gazPresiune" },
    { t: "p", h: `Formula leagă un parametru macroscopic, presiunea, de unul microscopic, energia cinetică medie a moleculelor. Înmulțind cu volumul: ${q("pg")}${q("Vg")} = (2/3)${q("Nm")}${q("etr")}, deci energia cinetică a tuturor moleculelor este ${q("Etr")} = (3/2)${q("pg")}${q("Vg")}.` },
    { t: "exemplu", enunt: "Un balon de 2&nbsp;L conține gaz la presiunea de 10⁵&nbsp;Pa. În balon sunt 4,8·10²² molecule. Determină energia cinetică a mișcării de translație a tuturor moleculelor și a unei molecule.",
      seDa: [`${q("Vg")} = 2&nbsp;L`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Nm")} = ${s("4,8", 22)}`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`],
      pasi: [`${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1,5 × 10<sup>5</sup> × 2${p10(-3)}&nbsp;J = 300&nbsp;J`, `${q("etr")} = ${fr(q("Etr"), q("Nm"))} = ${fr("300", `4,8${p10(22)}`)}&nbsp;J = ${s("6,25", -21, "J")}`], r: `${q("Etr")} = 300&nbsp;J; ${q("etr")} ≈ ${s("6,25", -21, "J")}` },
    { t: "stop", q: "Într-un vas concentrația moleculelor s-a dublat, iar vitezele lor au rămas aceleași. Cum s-a schimbat presiunea?",
      opt: ["S-a micșorat de 2 ori", "Nu s-a schimbat", "S-a dublat", "A crescut de 4 ori"], c: 2,
      ex: "p = n m₀υT²/3 este direct proporțională cu concentrația: loviturile sunt de două ori mai dese.",
      indiciu: "Caută în formula fundamentală cum depinde p de n." },
    { t: "ist", img: "img/savant-clausius.webp", sursa: "Fotografie din secolul al XIX-lea", titlu: "Rudolf Clausius (1822–1888)", h: "Fizician german, unul dintre fondatorii termodinamicii și ai teoriei cinetice a gazelor. A calculat pentru prima dată presiunea gazului din mișcarea moleculelor, a introdus noțiunile de sferă de acțiune moleculară și de parcurs liber mediu, a formulat principiul al doilea al termodinamicii și a introdus entropia." },
    { t: "ret", titlu: "Reține", h: `<p>Gazul ideal: molecule-puncte materiale, fără interacțiune la distanță, cu ciocniri perfect elastice.</p><p>${q("pg")} = (1/3)${q("nm")}${q("m0")}${q("vT")}² = (2/3)${q("nm")}${q("etr")}; energia cinetică a tuturor moleculelor ${q("Etr")} = (3/2)${q("pg")}${q("Vg")}.</p>` },
    { t: "marimi", lista: ["pg", "nm", "m0", "vT", "etr", "Etr"] },
    { t: "concepte", lista: ["presiunea gazului", "gazul ideal", "viteză pătratică medie", "viteză termică", "formula fundamentală a teoriei cinetico-moleculare"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Ce ipoteze conține modelul gazului ideal?", opt: ["Moleculele sunt puncte materiale", "Forțele intermoleculare sunt neglijabile", "Ciocnirile sunt perfect elastice", "Moleculele stau pe loc"], c: [0, 1, 2], ex: "Moleculele gazului ideal se mișcă neîncetat; între ciocniri, rectiliniu și uniform." },
    { id: "q2", tip: "unic", text: "Ce impuls primește peretele când o moleculă cu viteza υ îl lovește perpendicular și elastic?", opt: ["m₀υ", "2m₀υ", "m₀υ/2", "0"], c: 1, ex: "Impulsul moleculei se schimbă de la m₀υ la −m₀υ, cu 2m₀υ; peretele primește același impuls." },
    { id: "q3", tip: "af", text: "Modelul gazului ideal descrie bine gazele la presiuni foarte mari.", c: false, ex: "Fals. La presiuni mari moleculele sunt apropiate, interacționează și volumul lor propriu contează." },
    { id: "q4", tip: "unic", text: "Viteza termică a moleculelor s-a mărit de 2 ori, iar concentrația a rămas aceeași. De câte ori s-a mărit presiunea?", opt: ["De 2 ori", "De 4 ori", "De √2 ori", "Nu s-a schimbat"], c: 1, ex: "p ~ υT², deci crește de 2² = 4 ori." },
    { id: "q5", tip: "comp", text: "Presiunea unui gaz este de 3·10⁵&nbsp;Pa, iar volumul de 2&nbsp;L. Energia cinetică a tuturor moleculelor Etr = ___ J.", num: true, c: [900], ex: "Etr = 3pV/2 = 1,5 × 3·10⁵ × 2·10⁻³ J = 900 J." },
    { id: "q6", tip: "unic", text: "Ce exprimă formula p = 2nε̄tr/3?", opt: ["Legea lui Avogadro", "Legătura dintre presiune și energia cinetică medie a moleculelor", "Legea lui Boyle–Mariotte", "Principiul zero"], c: 1, ex: "Este formula fundamentală a teoriei cinetico-moleculare (Clausius)." },
    { id: "q7", tip: "af", text: "Presiunea gazului este un parametru microscopic.", c: false, ex: "Fals. Presiunea este macroscopică: rezultatul loviturilor tuturor moleculelor." },
    { id: "q8", tip: "unic", text: "Cum se definește viteza termică υT?", opt: ["Viteza celei mai rapide molecule", "Media vitezelor", "Rădăcina pătrată din media pătratelor vitezelor", "Viteza sunetului în gaz"], c: 2, ex: "υT = √(υ² mediu)." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu formula ei.", st: ["Presiunea", "Energia cinetică medie a unei molecule", "Energia cinetică a tuturor moleculelor"], dr: ["3pV/2", "m₀υT²/2", "n m₀υT²/3"], c: [2, 1, 0], ex: "p = nm₀υT²/3; ε̄tr = m₀υT²/2; Etr = 3pV/2." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un gaz ideal se află la presiunea de 5&nbsp;MPa, iar concentrația moleculelor este de 3·10²⁶&nbsp;m⁻³. Determină energia cinetică medie a mișcării de translație a unei molecule.",
      cer: [{ l: q("etr"), u: U(-20, "J"), v: 2.5 }], indiciu: "Din p = 2nε̄tr/3 rezultă ε̄tr = 3p/(2n).",
      rez: { seDa: [`${q("pg")} = 5&nbsp;MPa`, `${q("nm")} = ${s("3", 26, "m⁻³")}`], si: [`${q("pg")} = ${s("5", 6, "Pa")}`], pasi: [`${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)} = ${fr(`3 × 5${p10(6)}`, `2 × 3${p10(26)}`)}&nbsp;J = ${s("2,5", -20, "J")}`], r: `${q("etr")} = ${s("2,5", -20, "J")}` } },
    { id: "p2", nivel: 1, text: "Într-o incintă cu volumul de 2&nbsp;L se află un gaz ideal la presiunea atmosferică normală (10⁵&nbsp;Pa). Care este energia cinetică a mișcării de translație a tuturor moleculelor?",
      cer: [{ l: q("Etr"), u: "J", v: 300 }], indiciu: "Etr = 3pV/2.",
      rez: { seDa: [`${q("Vg")} = 2&nbsp;L`, `${q("pg")} = ${s("1", 5, "Pa")}`], si: [`${q("Vg")} = ${s("2", -3, "m³")}`], pasi: [`${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} = 1,5 × 10<sup>5</sup> × 2${p10(-3)}&nbsp;J = 300&nbsp;J`], r: `${q("Etr")} = 300&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Un balon de 3&nbsp;L conține gaz ideal la presiunea de 10&nbsp;MPa. Viteza termică a moleculelor este de 600&nbsp;m/s. Determină densitatea și masa gazului.",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 83.3 }, { l: q("m"), u: "kg", v: 0.25 }], indiciu: "nm₀ este densitatea gazului: p = ρυT²/3.",
      rez: { seDa: [`${q("Vg")} = 3&nbsp;L`, `${q("pg")} = 10&nbsp;MPa`, `${q("vT")} = 600&nbsp;m/s`], si: [`${q("Vg")} = ${s("3", -3, "m³")}; ${q("pg")} = ${s("1", 7, "Pa")}`], pasi: [`${q("pg")} = ${fr("1", "3")}${q("rhoG")}${q("vT")}<sup>2</sup> ⇒ ${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`3${p10(7)}`, `3,6${p10(5)}`)}&nbsp;kg/m³ ≈ 83,3&nbsp;kg/m³`, `${q("m")} = ${q("rhoG")}${q("Vg")} = 83,3 × 3${p10(-3)}&nbsp;kg ≈ 0,25&nbsp;kg`], r: `${q("rhoG")} ≈ 83,3&nbsp;kg/m³; ${q("m")} = 0,25&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "Un vas cu volumul de 0,05&nbsp;m³ conține 0,12 moli de gaz ideal la presiunea de 60&nbsp;kPa. Calculează energia cinetică medie a mișcării de translație a unei molecule.",
      cer: [{ l: q("Nm"), u: U(22, ""), v: 7.22 }, { l: q("etr"), u: U(-20, "J"), v: 6.23 }], indiciu: "N = νNA; ε̄tr = 3pV/(2N).",
      rez: { seDa: [`${q("Vg")} = 0,05&nbsp;m³`, `${q("niu")} = 0,12&nbsp;mol`, `${q("pg")} = 60&nbsp;kPa`], si: [`${q("pg")} = ${s("6", 4, "Pa")}`], pasi: [`${q("Nm")} = ${q("niu")}${q("NA")} = 0,12 × 6,02${p10(23)} ≈ ${s("7,22", 22)}`, `${q("etr")} = ${fr(`3${q("pg")}${q("Vg")}`, `2${q("Nm")}`)} = ${fr(`3 × 6${p10(4)} × 0,05`, `2 × 7,22${p10(22)}`)}&nbsp;J ≈ ${s("6,23", -20, "J")}`], r: `${q("etr")} ≈ ${s("6,2", -20, "J")}` } },
    { id: "p5", nivel: 2, text: "Câte molecule de oxigen sunt în 1&nbsp;cm³, dacă presiunea oxigenului este de 10³&nbsp;Pa, iar viteza termică a moleculelor este de 500&nbsp;m/s? (M = 0,032&nbsp;kg/mol.)",
      cer: [{ l: q("m0"), u: U(-26, "kg"), v: 5.32 }, { l: "N", u: U(17, ""), v: 2.26 }], indiciu: "m₀ = M/NA; n = 3p/(m₀υT²); N = nV.",
      rez: { seDa: [`${q("pg")} = ${s("1", 3, "Pa")}`, `${q("vT")} = 500&nbsp;m/s`, `${q("Mm")} = 0,032&nbsp;kg/mol`, `${q("Vg")} = 1&nbsp;cm³`], si: [`${q("Vg")} = ${s("1", -6, "m³")}`], pasi: [`${q("m0")} = ${fr("0,032", `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("5,32", -26, "kg")}`, `${q("nm")} = ${fr(`3${q("pg")}`, `${q("m0")}${q("vT")}<sup>2</sup>`)} = ${fr("3000", `5,32${p10(-26)} × 2,5${p10(5)}`)}&nbsp;m⁻³ ≈ ${s("2,26", 23, "m⁻³")}`, `N = ${q("nm")}${q("Vg")} ≈ ${s("2,26", 17)}`], r: `N ≈ ${s("2,3", 17)} molecule` } },
    { id: "p6", nivel: 3, text: "Un flux de molecule de hidrogen lovește perpendicular un disc cu aria de 6,02&nbsp;cm². Viteza moleculelor este de 1000&nbsp;m/s, iar concentrația lor, de 10²¹&nbsp;m⁻³. Ciocnirile sunt perfect elastice. Determină câte molecule lovesc discul într-o secundă și forța care acționează asupra discului. (M = 0,002&nbsp;kg/mol.)",
      cer: [{ l: "N/t", u: U(20, "s⁻¹"), v: 6.02 }, { l: "F", u: U(-3, "N"), v: 4 }], indiciu: "Într-o secundă lovesc discul moleculele dintr-un cilindru cu baza S și înălțimea υ·1 s; fiecare transmite 2m₀υ.",
      rez: { seDa: [`S = 6,02&nbsp;cm²`, "υ = 1000 m/s", `${q("nm")} = ${s("1", 21, "m⁻³")}`, `${q("Mm")} = 0,002&nbsp;kg/mol`], si: [`S = ${s("6,02", -4, "m²")}`], pasi: [`${fr("N", "t")} = ${q("nm")}υS = 10<sup>21</sup> × 1000 × 6,02${p10(-4)}&nbsp;s⁻¹ = ${s("6,02", 20, "s⁻¹")}`, `${q("m0")} = ${fr("0,002", `6,02${p10(23)}`)}&nbsp;kg ≈ ${s("3,32", -27, "kg")}`, `F = ${fr("N", "t")} · 2${q("m0")}υ = 6,02${p10(20)} × 2 × 3,32${p10(-27)} × 1000&nbsp;N ≈ ${s("4", -3, "N")}`], r: `F ≈ ${s("4", -3, "N")}` } }
  ]
};

/* ===================== 1.5 ===================== */
T["1-5"] = {
  intro: "Prognoza meteo din SUA anunță 95 de grade, iar oamenii nu fierb, ci doar transpiră. Afli ce măsoară de fapt temperatura, de ce există o temperatură minimă și cum se trece de la o scară la alta.",
  invata: [
    { t: "p", h: `Aducem în contact două gaze, unul cald și unul rece. Moleculele gazului cald au energie cinetică medie mai mare; la ciocniri ele cedează energie moleculelor gazului rece. Transferul continuă până când energiile cinetice medii ale moleculelor celor două gaze devin egale: gazele ajung la echilibru termic și au aceeași <b>temperatură</b>.` },
    { t: "def", titlu: "Temperatura", h: `<p><b>Temperatura</b> unui gaz ideal este o măsură a mișcării dezordonate (de agitație termică) a moleculelor lui. Corpurile aflate în echilibru termic au aceeași temperatură.</p><p>Temperatura nu poate scădea oricât: limita inferioară, la care ar înceta mișcarea de agitație termică, se numește <b>zero absolut</b>.</p>` },
    { t: "def", titlu: "Scara Kelvin", h: `<p>În 1848 William Thomson (lord Kelvin) a introdus <b>scara termodinamică</b> a temperaturilor. Temperatura măsurată de la zero absolut se numește <b>temperatură absolută</b> ${q("Tk")}, se exprimă în <b>kelvini</b> (K, unitate fundamentală a SI) și are numai valori pozitive.</p>` },
    { t: "p", h: `<b>Scara Celsius</b> are două puncte de reper, la presiunea atmosferică normală: 0&nbsp;°C, temperatura gheții care se topește, și 100&nbsp;°C, temperatura apei care fierbe. Intervalul este împărțit în 100 de grade. Zero absolut corespunde temperaturii de −273,15&nbsp;°C, iar gradul Kelvin este egal cu gradul Celsius.` },
    { t: "fbox", titlu: "legăturii dintre scările Kelvin și Celsius", f: `${q("Tk")} = ${q("tg")} + 273`, q: ["Tk", "tg"], forme: { tg: `${q("tg")} = ${q("Tk")} − 273` }, nota: "O variație a temperaturii de 1 K este egală cu o variație de 1 °C: ΔT = Δt." },
    { t: "p", h: `<b>Scara Fahrenheit</b>, folosită în SUA în viața de zi cu zi, ia 32&nbsp;°F pentru gheața care se topește și 212&nbsp;°F pentru apa care fierbe. Intervalul are 180 de grade, deci un grad Fahrenheit este de 180/100 = 9/5 ori mai mic decât un grad Celsius.` },
    { t: "fbox", titlu: "legăturii dintre scările Celsius și Fahrenheit", f: `${q("TF")} = ${fr("9", "5")}${q("tg")} + 32`, q: ["TF", "tg"], forme: { tg: `${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32)` }, nota: "Temperatura corpului omenesc, 36,6 °C, este aproape 98 °F." },
    { t: "fig", id: "t1scari", cap: "Scările de temperatură Fahrenheit, Celsius și Kelvin.",
      pts: [
        { x: 27.8, y: 20.0, t: "Fierberea apei", d: "La presiunea atmosferică normală: 212 °F, 100 °C, 373 K.", k: ["f"] },
        { x: 27.8, y: 50.0, t: "Topirea gheții", d: "32 °F, 0 °C, 273 K.", k: ["t"] },
        { x: 27.8, y: 85.0, t: "Zero absolut", d: "−459 °F, −273 °C, 0 K. Scara Kelvin nu are valori negative.", k: ["z"] }
      ] },
    { t: "sim", nume: "termometre" },
    { t: "exemplu", enunt: "Într-o zi de vară termometrul arată 95&nbsp;°F. Care este temperatura pe scara Celsius și pe scara Kelvin?",
      seDa: [`${q("TF")} = 95&nbsp;°F`], si: ["temperatura absolută se exprimă în kelvini"],
      pasi: [`${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32) = ${fr("5", "9")} × (95 − 32)&nbsp;°C = ${fr("5", "9")} × 63&nbsp;°C = 35&nbsp;°C`, `${q("Tk")} = ${q("tg")} + 273 = 308&nbsp;K`], r: `${q("tg")} = 35&nbsp;°C; ${q("Tk")} = 308&nbsp;K` },
    { t: "stop", q: "Temperatura aerului a crescut cu 10&nbsp;°C. Cu câți kelvini a crescut?",
      opt: ["Cu 10 K", "Cu 283 K", "Cu 263 K", "Cu 18 K"], c: 0,
      ex: "Gradul Kelvin este egal cu gradul Celsius: ΔT = Δt = 10 K.",
      indiciu: "Cele două scări sunt doar deplasate una față de alta cu 273 de grade." },
    { t: "ret", titlu: "Reține", h: `<p>Temperatura este măsura mișcării de agitație termică a moleculelor. Zero absolut (0&nbsp;K = −273&nbsp;°C) este cea mai joasă temperatură posibilă.</p><p>${q("Tk")} = ${q("tg")} + 273; ΔT = Δt; ${q("TF")} = (9/5)${q("tg")} + 32.</p>` },
    { t: "marimi", lista: ["Tk", "tg", "TF"] },
    { t: "concepte", lista: ["temperaturii", "zero absolut", "scara termodinamică", "temperatură absolută", "kelvini", "Scara Celsius", "Scara Fahrenheit"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce caracterizează temperatura din punct de vedere cinetico-molecular?", opt: ["Masa moleculelor", "Intensitatea mișcării de agitație termică a moleculelor", "Numărul de molecule", "Volumul gazului"], c: 1, ex: "Temperatura este o măsură a mișcării dezordonate a moleculelor." },
    { id: "q2", tip: "af", text: "Temperatura absolută poate avea și valori negative.", c: false, ex: "Fals. Pe scara Kelvin temperatura se măsoară de la zero absolut și este întotdeauna pozitivă." },
    { id: "q3", tip: "comp", text: "Temperatura de 27&nbsp;°C corespunde la ___ K.", num: true, c: [300], ex: "T = 27 + 273 = 300 K." },
    { id: "q4", tip: "unic", text: "Ce se egalează la contactul termic a două gaze diferite?", opt: ["Vitezele moleculelor", "Masele moleculelor", "Energiile cinetice medii ale moleculelor", "Concentrațiile"], c: 2, ex: "La echilibru termic energiile cinetice medii ale moleculelor sunt egale; vitezele pot fi diferite." },
    { id: "q5", tip: "unic", text: "Care temperatură este cea mai joasă?", opt: ["0 °C", "0 °F", "0 K", "−100 °C"], c: 2, ex: "0 K = −273 °C; 0 °F ≈ −17,8 °C." },
    { id: "q6", tip: "unic", text: "La ce temperatură scările Celsius și Fahrenheit arată același număr?", opt: ["0", "−40", "32", "100"], c: 1, ex: "t = 9t/5 + 32 ⇒ t = −40." },
    { id: "q7", tip: "af", text: "Kelvinul este o unitate fundamentală a SI.", c: true, ex: "Adevărat: kelvinul este una dintre cele șapte unități fundamentale." },
    { id: "q8", tip: "comp", text: "Apa fierbe la ___ °F (la presiunea atmosferică normală).", num: true, c: [212], ex: "Punctul de fierbere al apei pe scara Fahrenheit este 212 °F." },
    { id: "q9", tip: "pot", text: "Potrivește temperatura cu valoarea ei pe scara Kelvin.", st: ["0 °C", "100 °C", "−273 °C", "−73 °C"], dr: ["0 K", "200 K", "273 K", "373 K"], c: [2, 3, 0, 1], ex: "T = t + 273." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Exprimă temperatura corpului omenesc, 36,6&nbsp;°C, pe scara Kelvin și pe scara Fahrenheit.",
      cer: [{ l: q("Tk"), u: "K", v: 309.6 }, { l: q("TF"), u: "°F", v: 97.88 }], indiciu: "T = t + 273; tF = 9t/5 + 32.",
      rez: { seDa: [`${q("tg")} = 36,6&nbsp;°C`], si: [`${q("Tk")} = 309,6&nbsp;K`], pasi: [`${q("Tk")} = 36,6 + 273 = 309,6&nbsp;K`, `${q("TF")} = ${fr("9", "5")} × 36,6 + 32 = 65,88 + 32 = 97,88&nbsp;°F`], r: `${q("Tk")} = 309,6&nbsp;K; ${q("TF")} ≈ 97,9&nbsp;°F` } },
    { id: "p2", nivel: 1, text: "Azotul lichid fierbe la 77&nbsp;K. Cât este această temperatură în grade Celsius?",
      cer: [{ l: q("tg"), u: "°C", v: -196 }], indiciu: "t = T − 273.",
      rez: { seDa: [`${q("Tk")} = 77&nbsp;K`], si: ["temperatura este în SI"], pasi: [`${q("tg")} = ${q("Tk")} − 273 = 77 − 273 = −196&nbsp;°C`], r: `${q("tg")} = −196&nbsp;°C` } },
    { id: "p3", nivel: 2, text: "La ce temperatură indicațiile termometrelor Celsius și Fahrenheit coincid?",
      cer: [{ l: q("tg"), u: "°C", v: -40 }], indiciu: "Pune tF = t în relația tF = 9t/5 + 32.",
      rez: { seDa: [`${q("TF")} = ${q("tg")}`], si: ["—"], pasi: [`${q("tg")} = ${fr("9", "5")}${q("tg")} + 32 ⇒ −${fr("4", "5")}${q("tg")} = 32 ⇒ ${q("tg")} = −40&nbsp;°C`], r: "−40 °C = −40 °F" } },
    { id: "p4", nivel: 2, text: "La ce temperatură indicațiile pe scara Kelvin și pe scara Fahrenheit coincid?",
      cer: [{ l: q("Tk"), u: "K", v: 574.25 }], indiciu: "Exprimă tF prin T: tF = 9(T − 273)/5 + 32, apoi pune tF = T.",
      rez: { seDa: [`${q("TF")} = ${q("Tk")}`], si: ["—"], pasi: [`${q("Tk")} = ${fr("9", "5")}(${q("Tk")} − 273) + 32 ⇒ ${q("Tk")} = 1,8${q("Tk")} − 491,4 + 32`, `0,8${q("Tk")} = 459,4 ⇒ ${q("Tk")} ≈ 574,25&nbsp;K`], r: `${q("Tk")} ≈ 574&nbsp;K (adică 574 °F)` } },
    { id: "p5", nivel: 2, text: "Un elev și-a construit o scară proprie, °S: apa îngheață la −10&nbsp;°S și fierbe la 230&nbsp;°S. Scrie legătura dintre t(°S) și t(°C) și află ce arată termometrul lui la 25&nbsp;°C.",
      cer: [{ l: "k", u: "°S/°C", v: 2.4 }, { l: sb("t", "S"), u: "°S", v: 50 }], indiciu: "Intervalul 0…100 °C corespunde intervalului −10…230 °S: un grad Celsius valorează 240/100 grade S.",
      rez: { seDa: ["0 °C ↔ −10 °S", "100 °C ↔ 230 °S", `${q("tg")} = 25&nbsp;°C`], si: ["—"], pasi: [`k = ${fr("230 − (−10)", "100 − 0")} = 2,4&nbsp;°S/°C`, `${sb("t", "S")} = −10 + 2,4${q("tg")} = −10 + 2,4 × 25 = 50&nbsp;°S`], r: `${sb("t", "S")} = 2,4${q("tg")} − 10; la 25&nbsp;°C: 50&nbsp;°S` } },
    { id: "p6", nivel: 3, text: "Folosind scara elevului din problema precedentă (−10&nbsp;°S la îngheț, 230&nbsp;°S la fierbere), exprimă t(°S) prin t(°F) și află ce arată termometrul lui când un termometru american arată 95&nbsp;°F.",
      cer: [{ l: sb("t", "S"), u: "°S", v: 74 }], indiciu: "Din tF trece întâi în grade Celsius, apoi în grade S: tS = −10 + 2,4·5(tF − 32)/9.",
      rez: { seDa: [`${sb("t", "S")} = 2,4${q("tg")} − 10`, `${q("TF")} = 95&nbsp;°F`], si: ["—"], pasi: [`${q("tg")} = ${fr("5", "9")}(${q("TF")} − 32) ⇒ ${sb("t", "S")} = −10 + ${fr("4", "3")}(${q("TF")} − 32)`, `${sb("t", "S")} = −10 + ${fr("4", "3")} × 63 = −10 + 84 = 74&nbsp;°S`], r: `${sb("t", "S")} = ${fr("4", "3")}(${q("TF")} − 32) − 10; la 95&nbsp;°F: 74&nbsp;°S` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "O butelie de oxigen de la spital, un balon cu heliu, aerul din clasă: toate respectă aceeași relație simplă dintre presiune, volum și temperatură. Afli cum se leagă temperatura de energia moleculelor și cum se scrie ecuația de stare a gazului ideal.",
  invata: [
    { t: "p", h: `Temperatura absolută și energia cinetică medie a moleculelor se comportă la fel, deci trebuie să fie proporționale. Ludwig Boltzmann a demonstrat că energia cinetică medie a mișcării de translație a unei molecule depinde numai de temperatura absolută.` },
    { t: "fbox", titlu: "energiei cinetice medii a moleculei", f: `${q("etr")} = ${fr(`${q("m0")}${q("vT")}<sup>2</sup>`, "2")} = ${fr("3", "2")}${q("kB")}${q("Tk")}`, q: ["etr", "m0", "vT", "kB", "Tk"], forme: { Tk: `${q("Tk")} = ${fr(`2${q("etr")}`, `3${q("kB")}`)}` }, nota: `k = ${s("1,38", -23, "J/K")} este constanta lui Boltzmann. Relația este valabilă și pentru gazele reale, lichide și solide.` },
    { t: "p", h: `Înlocuind ${q("etr")} în formula fundamentală ${q("pg")} = (2/3)${q("nm")}${q("etr")}, obținem legătura dintre presiune și temperatură: ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}. Ea nu depinde de natura gazului: în condiții normale (${s("1,013", 5, "Pa")}, 273&nbsp;K) toate gazele au aceeași concentrație de molecule, <b>numărul lui Loschmidt</b>, circa ${s("2,69", 25, "m⁻³")}.` },
    { t: "fbox", titlu: "presiunii prin concentrație și temperatură", f: `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, q: ["pg", "nm", "kB", "Tk"], forme: { nm: `${q("nm")} = ${fr(q("pg"), `${q("kB")}${q("Tk")}`)}` }, nota: "Cu n = N/V se obține pV = NkT." },
    { t: "p", h: `Numărul de molecule este ${q("Nm")} = ${q("niu")}${q("NA")}. Produsul ${q("NA")}${q("kB")} = 6,02·10²³ × 1,38·10⁻²³&nbsp;J/(mol·K) ≈ ${RG} este o constantă, numită <b>constanta universală a gazelor</b> ${q("Rg")}.` },
    { t: "def", titlu: "Ecuația de stare a gazului ideal", h: `<p>Relația dintre parametrii macroscopici ai unei mase de gaz ideal (presiunea, volumul, temperatura) se numește <b>ecuație de stare a gazului ideal</b> (ecuația Clapeyron–Mendeleev):</p><p style="text-align:center">${q("pg")}${q("Vg")} = ${q("niu")}${q("Rg")}${q("Tk")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}</p>` },
    { t: "fbox", titlu: "de stare a gazului ideal", f: `${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, q: ["pg", "Vg", "m", "Mm", "Rg", "Tk"], forme: { m: `${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}`, Tk: `${q("Tk")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("m")}${q("Rg")}`)}`, rhoG: `${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}` }, nota: `R = ${RG}. Temperatura se ia întotdeauna în kelvini.` },
    { t: "p", h: `<b>Viteza termică.</b> Din ${q("m0")}${q("vT")}²/2 = 3${q("kB")}${q("Tk")}/2 și ${q("m0")} = ${q("Mm")}/${q("NA")} rezultă ${q("vT")} = √(3${q("Rg")}${q("Tk")}/${q("Mm")}). La aceeași temperatură moleculele mai grele sunt mai lente: la 300&nbsp;K moleculele de oxigen au circa 483&nbsp;m/s, iar atomii de heliu, circa 1370&nbsp;m/s.` },
    { t: "fbox", titlu: "vitezei termice", f: `${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}`, q: ["vT", "Rg", "Tk", "Mm"], forme: { Tk: `${q("Tk")} = ${fr(`${q("Mm")}${q("vT")}<sup>2</sup>`, `3${q("Rg")}`)}` }, nota: "Viteza termică este proporțională cu rădăcina pătrată din temperatura absolută: la o temperatură de 4 ori mai mare viteza se dublează." },
    { t: "sim", nume: "vitezeT" },
    { t: "exemplu", enunt: "O butelie de 40&nbsp;L conține oxigen la presiunea de 15&nbsp;MPa și temperatura de 27&nbsp;°C. Ce masă de oxigen este în butelie? (M = 0,032&nbsp;kg/mol.)",
      seDa: [`${q("Vg")} = 40&nbsp;L`, `${q("pg")} = 15&nbsp;MPa`, `${q("tg")} = 27&nbsp;°C`, `${q("Mm")} = 0,032&nbsp;kg/mol`], si: [`${q("Vg")} = 0,04&nbsp;m³; ${q("pg")} = ${s("1,5", 7, "Pa")}; ${q("Tk")} = 300&nbsp;K`],
      pasi: [`${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`1,5${p10(7)} × 0,04 × 0,032`, "8,31 × 300")}&nbsp;kg = ${fr("19&nbsp;200", "2493")}&nbsp;kg ≈ 7,7&nbsp;kg`], r: `${q("m")} ≈ 7,7&nbsp;kg` },
    { t: "exemplu", enunt: "Într-un recipient se află un gaz la 27&nbsp;°C. După ce din recipient s-a evacuat 40% din masa gazului, temperatura a scăzut cu 50&nbsp;°C. De câte ori s-a micșorat presiunea?",
      seDa: [`${sb("t", "1")} = 27&nbsp;°C`, `Δm = 0,4${sb("m", "1")}`, "Δt = 50 °C"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 250&nbsp;K`],
      pasi: [`${sb("p", "1")}V = ${fr(sb("m", "1"), "M")}R${sb("T", "1")}; ${sb("p", "2")}V = ${fr(sb("m", "2"), "M")}R${sb("T", "2")}`, `${fr(sb("p", "1"), sb("p", "2"))} = ${fr(`${sb("m", "1")}${sb("T", "1")}`, `${sb("m", "2")}${sb("T", "2")}`)} = ${fr("300", "0,6 × 250")} = 2`], r: "Presiunea s-a micșorat de 2 ori" },
    { t: "stop", q: "Heliul și oxigenul se află în același vas, la aceeași temperatură. Care molecule au energia cinetică medie mai mare?",
      opt: ["Ale heliului", "Ale oxigenului", "Sunt egale", "Depinde de presiune"], c: 2,
      ex: "ε̄tr = 3kT/2 depinde numai de temperatură. Vitezele diferă: atomii de heliu, mai ușori, sunt mai rapizi.",
      indiciu: "Uită-te din ce mărimi depinde ε̄tr." },
    { t: "ist", img: "img/savant-boltzmann.webp", sursa: "Portret din secolul al XIX-lea", titlu: "Ludwig Boltzmann (1844–1906)", h: "Fizician austriac, unul dintre creatorii fizicii statistice. A arătat că energia cinetică medie a moleculelor este proporțională cu temperatura absolută și a dat interpretarea statistică a principiului al doilea al termodinamicii. Constanta k îi poartă numele." },
    { t: "ret", titlu: "Reține", h: `<p>${q("etr")} = 3${q("kB")}${q("Tk")}/2; ${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}; ${q("vT")} = √(3${q("Rg")}${q("Tk")}/${q("Mm")}).</p><p>Ecuația de stare: ${q("pg")}${q("Vg")} = ${q("niu")}${q("Rg")}${q("Tk")} = (${q("m")}/${q("Mm")})${q("Rg")}${q("Tk")}, cu R ≈ ${RG}; densitatea ${q("rhoG")} = ${q("pg")}${q("Mm")}/(${q("Rg")}${q("Tk")}).</p>` },
    { t: "marimi", lista: ["etr", "kB", "Tk", "nm", "Rg", "niu", "Mm", "vT", "rhoG"] },
    { t: "concepte", lista: ["numărul lui Loschmidt", "constanta universală a gazelor", "ecuație de stare a gazului ideal", "Viteza termică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Temperatura absolută a unui gaz s-a dublat. Cum s-a schimbat energia cinetică medie a moleculelor?", opt: ["S-a dublat", "A crescut de 4 ori", "A crescut de √2 ori", "Nu s-a schimbat"], c: 0, ex: "ε̄tr = 3kT/2 este direct proporțională cu T." },
    { id: "q2", tip: "unic", text: "Temperatura absolută a crescut de 4 ori. De câte ori a crescut viteza termică?", opt: ["De 4 ori", "De 2 ori", "De 16 ori", "Nu s-a schimbat"], c: 1, ex: "υT ~ √T, iar √4 = 2." },
    { id: "q3", tip: "af", text: "La aceeași temperatură moleculele tuturor gazelor au aceeași viteză termică.", c: false, ex: "Fals. Au aceeași energie cinetică medie; viteza este mai mică pentru moleculele mai grele." },
    { id: "q4", tip: "comp", text: "Constanta universală a gazelor R ≈ ___ J/(mol·K).", num: true, c: [8.31], ex: "R = kNA ≈ 8,31 J/(mol·K)." },
    { id: "q5", tip: "unic", text: "Care este ecuația de stare a gazului ideal?", opt: ["pV = const", "pV = (m/M)RT", "p = ρgh", "V/T = const"], c: 1, ex: "Ecuația Clapeyron–Mendeleev leagă p, V și T pentru o masă dată de gaz." },
    { id: "q6", tip: "mult", text: "Ce mărimi trebuie cunoscute ca să afli masa unui gaz din ecuația de stare?", opt: ["Presiunea", "Volumul", "Temperatura", "Masa molară", "Viteza unei molecule"], c: [0, 1, 2, 3], ex: "m = pVM/(RT)." },
    { id: "q7", tip: "af", text: "În condiții normale toate gazele ideale au aceeași concentrație de molecule.", c: true, ex: "Adevărat: n = p/(kT) nu depinde de natura gazului (numărul lui Loschmidt)." },
    { id: "q8", tip: "unic", text: "Cum se schimbă presiunea unei mase de gaz, dacă volumul și temperatura absolută se dublează?", opt: ["Se dublează", "Se micșorează de 2 ori", "Nu se schimbă", "Crește de 4 ori"], c: 2, ex: "p = νRT/V: dublarea lui T și a lui V nu schimbă raportul." },
    { id: "q9", tip: "pot", text: "Potrivește constanta cu valoarea ei.", st: ["Constanta lui Boltzmann", "Constanta universală a gazelor", "Numărul lui Avogadro"], dr: ["8,31 J/(mol·K)", "6,02·10²³ mol⁻¹", "1,38·10⁻²³ J/K"], c: [2, 0, 1], ex: "R = kNA." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină temperatura unui gaz, dacă energia cinetică medie a mișcării de translație a moleculelor lui este de 4,14·10⁻²⁰&nbsp;J.",
      cer: [{ l: q("Tk"), u: "K", v: 2000 }], indiciu: "T = 2ε̄tr/(3k).",
      rez: { seDa: [`${q("etr")} = ${s("4,14", -20, "J")}`, `${q("kB")} = ${KB}`], si: ["datele sunt în SI"], pasi: [`${q("Tk")} = ${fr(`2${q("etr")}`, `3${q("kB")}`)} = ${fr(`2 × 4,14${p10(-20)}`, `3 × 1,38${p10(-23)}`)}&nbsp;K = 2000&nbsp;K`], r: `${q("Tk")} = 2000&nbsp;K` } },
    { id: "p2", nivel: 1, text: "Calculează concentrația moleculelor unui gaz aflat în condiții normale (1,013·10⁵&nbsp;Pa; 273&nbsp;K), adică numărul lui Loschmidt.",
      cer: [{ l: q("nm"), u: U(25, "m⁻³"), v: 2.69 }], indiciu: "n = p/(kT).",
      rez: { seDa: [`${q("pg")} = ${s("1,013", 5, "Pa")}`, `${q("Tk")} = 273&nbsp;K`, `${q("kB")} = ${KB}`], si: ["datele sunt în SI"], pasi: [`${q("nm")} = ${fr(q("pg"), `${q("kB")}${q("Tk")}`)} = ${fr(`1,013${p10(5)}`, `1,38${p10(-23)} × 273`)}&nbsp;m⁻³ ≈ ${s("2,69", 25, "m⁻³")}`], r: `${q("nm")} ≈ ${s("2,69", 25, "m⁻³")}` } },
    { id: "p3", nivel: 2, text: "Viteza termică a moleculelor unui gaz la 0&nbsp;°C este de 493&nbsp;m/s. Care este masa molară a gazului și ce gaz ar putea fi?",
      cer: [{ l: q("Mm"), u: U(-3, "kg/mol"), v: 28 }], indiciu: "Din υT = √(3RT/M) rezultă M = 3RT/υT².",
      rez: { seDa: [`${q("vT")} = 493&nbsp;m/s`, `${q("tg")} = 0&nbsp;°C`], si: [`${q("Tk")} = 273&nbsp;K`], pasi: [`${q("Mm")} = ${fr(`3${q("Rg")}${q("Tk")}`, `${q("vT")}<sup>2</sup>`)} = ${fr("3 × 8,31 × 273", "493²")}&nbsp;kg/mol = ${fr("6806", "243&nbsp;049")}&nbsp;kg/mol ≈ ${s("28", -3, "kg/mol")}`], r: `${q("Mm")} ≈ 0,028&nbsp;kg/mol: azotul N₂` } },
    { id: "p4", nivel: 2, text: "Determină densitatea unui gaz cu presiunea de 5·10⁵&nbsp;Pa, dacă viteza termică a moleculelor lui este de 600&nbsp;m/s.",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 4.17 }], indiciu: "p = ρυT²/3.",
      rez: { seDa: [`${q("pg")} = ${s("5", 5, "Pa")}`, `${q("vT")} = 600&nbsp;m/s`], si: ["datele sunt în SI"], pasi: [`${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`1,5${p10(6)}`, `3,6${p10(5)}`)}&nbsp;kg/m³ ≈ 4,17&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 4,17&nbsp;kg/m³` } },
    { id: "p5", nivel: 2, text: "Un balon cu volumul de 25&nbsp;L conține 1&nbsp;kg de oxigen la presiunea de 3&nbsp;MPa. Calculează temperatura oxigenului în kelvini și în grade Celsius. (M = 0,032&nbsp;kg/mol.)",
      cer: [{ l: q("Tk"), u: "K", v: 288.8 }, { l: q("tg"), u: "°C", v: 15.8 }], indiciu: "T = pVM/(mR).",
      rez: { seDa: [`${q("Vg")} = 25&nbsp;L`, `${q("m")} = 1&nbsp;kg`, `${q("pg")} = 3&nbsp;MPa`, `${q("Mm")} = 0,032&nbsp;kg/mol`], si: [`${q("Vg")} = 0,025&nbsp;m³; ${q("pg")} = ${s("3", 6, "Pa")}`], pasi: [`${q("Tk")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("m")}${q("Rg")}`)} = ${fr(`3${p10(6)} × 0,025 × 0,032`, "1 × 8,31")}&nbsp;K = ${fr("2400", "8,31")}&nbsp;K ≈ 288,8&nbsp;K`, `${q("tg")} = 288,8 − 273 ≈ 15,8&nbsp;°C`], r: `${q("Tk")} ≈ 289&nbsp;K; ${q("tg")} ≈ 16&nbsp;°C` } },
    { id: "p6", nivel: 3, text: "Într-un balon se află gaz ideal la 27&nbsp;°C. Din balon s-a scurs 40% din cantitatea inițială de gaz, iar temperatura a scăzut cu 10&nbsp;°C. De câte ori s-a micșorat presiunea?",
      cer: [{ l: "n", u: "", v: 1.72 }], indiciu: "La volum constant p ~ νT: p₁/p₂ = ν₁T₁/(ν₂T₂).",
      rez: { seDa: [`${sb("t", "1")} = 27&nbsp;°C`, `${sb("ν", "2")} = 0,6${sb("ν", "1")}`, "Δt = 10 °C"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 290&nbsp;K`], pasi: [`${fr(sb("p", "1"), sb("p", "2"))} = ${fr(`${sb("ν", "1")}${sb("T", "1")}`, `${sb("ν", "2")}${sb("T", "2")}`)} = ${fr("300", "0,6 × 290")} = ${fr("300", "174")} ≈ 1,72`], r: "Presiunea s-a micșorat de circa 1,72 ori" } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "Pompa de bicicletă se încălzește, pneurile se umflă vara, iar bulele de aer cresc pe măsură ce urcă spre suprafața apei. Afli cele trei legi simple ale gazelor și cum se reunesc ele într-o singură ecuație.",
  invata: [
    { t: "p", h: `Dacă unul dintre parametrii de stare ai unei mase date de gaz rămâne constant, transformarea se numește <b>simplă</b>: <b>izotermă</b> (T = const), <b>izobară</b> (p = const) sau <b>izocoră</b> (V = const). Legile lor au fost stabilite mai întâi experimental.` },
    {"t": "fig", "id": "foto-seringa17", "foto": "img/t17-seringa.webp", "alt": "O seringă de sticlă verticală cu o greutate pe piston, legată printr-un furtun la un manometru", "cap": "O cantitate constantă de aer, închisă într-o seringă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 49.7, "y": 15.2, "t": "Greutatea", "d": "Apasă pistonul. Cu greutăți diferite schimbăm presiunea aerului.", "k": ["g"]}, {"x": 54.7, "y": 57.4, "t": "Pistonul", "d": "Se oprește acolo unde presiunea aerului din seringă echilibrează greutatea, pistonul și presiunea atmosferică.", "k": ["p"]}, {"x": 49.7, "y": 66.1, "t": "Aerul închis", "d": "Masa lui nu se schimbă. Dacă apăsăm încet, temperatura rămâne constantă (proces izoterm) și <i>pV</i> = const. Dacă îl încălzim la aceeași greutate, procesul este izobar.", "k": ["a"]}, {"x": 73.8, "y": 82.7, "t": "Manometrul", "d": "Măsoară presiunea aerului. Cu pistonul blocat și aerul încălzit, volumul este constant: presiunea crește izocor.", "k": ["m"]}]},
    { t: "p", h: `<b>a. Legea transformării izoterme.</b> Un gaz este închis într-un vas gofrat cu volumul reglabil, legat la un manometru. Comprimând încet gazul la temperatură constantă, observăm că presiunea crește, iar produsul dintre presiune și volum rămâne aproape același: ${sb("p", "1")}${sb("V", "1")} ≈ ${sb("p", "2")}${sb("V", "2")} ≈ ${sb("p", "3")}${sb("V", "3")}. Rezultatul a fost obținut de Robert Boyle (1662) și, independent, de Edme Mariotte (1676).` },
    { t: "def", titlu: "Legea Boyle–Mariotte", h: `<p>Într-o transformare izotermă a unei mase date de gaz, produsul dintre presiunea și volumul gazului este constant:</p><p style="text-align:center">${q("pg")}${q("Vg")} = const, pentru T = const, m = const.</p><p>Graficul în coordonatele p, V este o hiperbolă, numită <b>izotermă</b>. Cu cât temperatura este mai înaltă, cu atât izoterma este mai departe de axe.</p>` },
    { t: "fig", id: "t1izoterme", cap: "Izotermele unei mase de gaz la trei temperaturi.",
      pts: [
        { x: 20.8, y: 76.8, t: "Izoterma", d: "Hiperbola p = const/V: când volumul scade de 2 ori, presiunea crește de 2 ori.", k: ["t1"] },
        { x: 83.3, y: 53.6, t: "Temperaturi mai înalte", d: "La aceeași masă de gaz și același volum, gazul mai cald are presiunea mai mare: izoterma T₃ este cea mai îndepărtată de axe.", k: ["t3"] }
      ] },
    { t: "p", h: `Legea Boyle–Mariotte se verifică bine doar la presiuni relativ mici. La presiuni mari gazul se comprimă mai puțin decât arată legea, pentru că volumul propriu al moleculelor nu se micșorează. Un gaz care ar respecta legea la orice presiune ar fi un <b>gaz ideal</b>; gazele reale se comportă astfel până la circa 10⁷&nbsp;Pa și la temperaturi mult mai înalte decât cea de lichefiere.` },
    { t: "p", h: `<b>b. Legea transformării izobare.</b> Un balon cu aer este astupat cu un dop prin care trece un tub orizontal cu o picătură de lichid colorat. La încălzirea apei în care stă balonul, picătura se deplasează, dar presiunea aerului rămâne egală cu cea atmosferică. Joseph Gay-Lussac a stabilit în 1802 că volumul crește liniar cu temperatura, la fel pentru toate gazele.` },
    { t: "def", titlu: "Legea lui Gay-Lussac", h: `<p>Variația relativă a volumului unei mase date de gaz la presiune constantă este direct proporțională cu variația temperaturii și nu depinde de natura gazului:</p><p style="text-align:center">${fr(`${q("Vg")} − ${q("V0g")}`, q("V0g"))} = ${q("alV")}${q("tg")}, deci ${q("Vg")} = ${q("V0g")}(1 + ${q("alV")}${q("tg")}).</p><p>Coeficientul de dilatare izobară este același pentru toate gazele: ${q("alV")} = 1/273,15&nbsp;grad⁻¹ ≈ 0,00366&nbsp;grad⁻¹. Graficul V(t) este o dreaptă, numită <b>izobară</b>.</p>` },
    { t: "p", h: `<b>c. Legea transformării izocore.</b> Fixăm volumul vasului gofrat și îl încălzim în apă. Jacques Charles a descoperit în 1787 că presiunea gazului crește liniar cu temperatura.` },
    { t: "def", titlu: "Legea lui Charles", h: `<p>La încălzirea izocoră a unei mase date de gaz, variația relativă a presiunii este direct proporțională cu variația temperaturii și nu depinde de natura gazului:</p><p style="text-align:center">${fr(`${q("pg")} − ${q("p0g")}`, q("p0g"))} = ${q("betp")}${q("tg")}, deci ${q("pg")} = ${q("p0g")}(1 + ${q("betp")}${q("tg")}).</p><p>Coeficientul termic al presiunii este egal cu cel de dilatare: ${q("betp")} = ${q("alV")} = 1/273,15&nbsp;grad⁻¹. Graficul p(t) este o dreaptă, numită <b>izocoră</b>.</p>` },
    { t: "fig", id: "t1izobare", cap: "Izobarele și izocorele prelungite taie axa temperaturilor în același punct, −273 °C.",
      pts: [
        { x: 77.8, y: 75.0, t: "Izobarele V(t)", d: "Pentru presiuni diferite dreptele au înclinări diferite: la presiune mai mică volumul este mai mare.", k: ["dr"] },
        { x: 13.9, y: 76.8, t: "Punctul −273 °C", d: "Prelungirile tuturor dreptelor trec prin t₀ = −1/α = −273,15 °C. Aici volumul (sau presiunea) gazului ideal ar deveni zero.", k: ["t0"] },
        { x: 21.4, y: 57.1, t: "Porțiunea punctată", d: "La temperaturi joase substanța nu mai este gaz, iar legile nu se mai aplică.", k: ["pct"] }
      ] },
    { t: "p", h: `<b>d. Legile exprimate prin temperatura absolută.</b> Punctul t₀ = −1/${q("alV")} = −273,15&nbsp;°C, în care izobarele și izocorele taie axa temperaturilor, este zero absolut. Înlocuind ${q("tg")} = ${q("Tk")} − 273 în V = V₀(1 + αt), obținem V = V₀αT: volumul este proporțional cu temperatura absolută. Legile capătă forma cea mai simplă.` },
    { t: "fbox", titlu: "legilor lui Gay-Lussac și Charles prin temperatura absolută", f: `${fr(q("Vg"), q("Tk"))} = const (p = const); &nbsp; ${fr(q("pg"), q("Tk"))} = const (V = const)`, q: ["Vg", "pg", "Tk"], forme: {}, nota: "În coordonatele V, T și p, T izobarele și izocorele sunt drepte care trec prin origine." },
    { t: "fig", id: "t1VTpT", cap: "Izobarele în coordonatele V, T și izocorele în coordonatele p, T.",
      pts: [
        { x: 16.7, y: 21.4, t: "Izobarele în V, T", d: "Drepte prin origine; cea cu panta cea mai mare corespunde presiunii celei mai mici: V/T = νR/p.", k: ["vt"] },
        { x: 65.3, y: 21.4, t: "Izocorele în p, T", d: "Drepte prin origine; cea cu panta cea mai mare corespunde volumului celui mai mic: p/T = νR/V.", k: ["pt"] }
      ] },
    { t: "sim", nume: "transformari" },
    { t: "p", h: `<b>e. Ecuația termică de stare.</b> Să trecem gazul din starea 1 (${sb("p", "1")}, ${sb("V", "1")}, ${sb("T", "1")}) în starea 2 (${sb("p", "2")}, ${sb("V", "2")}, ${sb("T", "2")}) prin două transformări simple: o izobară până la ${sb("T", "2")}, apoi o izotermă. Din ${sb("V", "1")}/${sb("T", "1")} = V′/${sb("T", "2")} și ${sb("p", "1")}V′ = ${sb("p", "2")}${sb("V", "2")} eliminăm V′. Același rezultat se obține și pe alt drum: ecuația nu depinde de stările intermediare.` },
    { t: "fig", id: "t1clapeyron", cap: "Două drumuri de la starea 1 la starea 2: izobar–izoterm și izoterm–izobar.",
      pts: [
        { x: 17.4, y: 76.8, t: "Starea 1", d: "Parametrii p₁, V₁, T₁.", k: ["1"] },
        { x: 65.3, y: 57.1, t: "Starea intermediară 1′", d: "După încălzirea izobară până la T₂: p₁, V′, T₂.", k: ["1p"] },
        { x: 13.9, y: 62.5, t: "Starea intermediară 2′", d: "După comprimarea izotermă la T₁: p₂, V″, T₁.", k: ["2p"] },
        { x: 31.8, y: 62.5, t: "Starea 2", d: "Pe ambele drumuri se ajunge la aceeași relație p₁V₁/T₁ = p₂V₂/T₂.", k: ["2"] }
      ] },
    { t: "fbox", titlu: "lui Clapeyron (ecuația termică de stare)", f: `${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${sb("p", "2")}${sb("V", "2")}`, sb("T", "2"))}, adică ${fr(`${q("pg")}${q("Vg")}`, q("Tk"))} = const (m = const)`, q: ["pg", "Vg", "Tk"], forme: {}, nota: "Benoît Clapeyron a obținut relația în 1834. Pentru un mol în condiții normale, p₀V_M/T₀ = R ≈ 8,31 J/(mol·K), de unde pV = (m/M)RT (Clapeyron–Mendeleev)." },
    { t: "p", h: `Din ecuația Clapeyron–Mendeleev rezultă toate legile simple: pentru T = const, pV = const (Boyle–Mariotte); pentru p = const, V/T = const (Gay-Lussac); pentru V = const, p/T = const (Charles). Tot din ea, densitatea gazului este ${q("rhoG")} = ${q("pg")}${q("Mm")}/(${q("Rg")}${q("Tk")}).` },
    { t: "def", titlu: "Legea lui Dalton", h: `<p>Presiunea unui amestec de gaze este egală cu suma presiunilor parțiale ale componentelor: p = p₁ + p₂ + … . <b>Presiunea parțială</b> a unei componente este presiunea pe care ar avea-o ea singură, ocupând tot volumul amestecului la aceeași temperatură.</p><p>Pentru amestec: pV = (m₁/M₁ + m₂/M₂ + …)RT.</p>` },
    { t: "exemplu", enunt: "Presiunea aerului din pneurile unui automobil este de 2,5·10⁵&nbsp;Pa la 17&nbsp;°C. În timpul mersului aerul din pneuri s-a încălzit până la 57&nbsp;°C. Ce presiune are acum? Volumul pneurilor nu se schimbă.",
      seDa: [`${sb("p", "1")} = ${s("2,5", 5, "Pa")}`, `${sb("t", "1")} = 17&nbsp;°C`, `${sb("t", "2")} = 57&nbsp;°C`], si: [`${sb("T", "1")} = 290&nbsp;K; ${sb("T", "2")} = 330&nbsp;K`],
      pasi: [`Transformare izocoră: ${fr(sb("p", "1"), sb("T", "1"))} = ${fr(sb("p", "2"), sb("T", "2"))}`, `${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 2,5${p10(5)} × ${fr("330", "290")}&nbsp;Pa ≈ ${s("2,84", 5, "Pa")}`], r: `${sb("p", "2")} ≈ ${s("2,84", 5, "Pa")}` },
    { t: "exemplu", enunt: "Un balon de cauciuc conține aer la 27&nbsp;°C și presiunea de 10⁵&nbsp;Pa. Balonul este scufundat în apă la adâncimea de 10&nbsp;m, unde temperatura este de 4&nbsp;°C. De câte ori se micșorează volumul aerului? (g = 10&nbsp;m/s², ρ = 1000&nbsp;kg/m³.)",
      seDa: [`${sb("p", "1")} = ${s("1", 5, "Pa")}`, `${sb("t", "1")} = 27&nbsp;°C; ${sb("t", "2")} = 4&nbsp;°C`, "h = 10 m"], si: [`${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 277&nbsp;K`],
      pasi: [`${sb("p", "2")} = ${sb("p", "1")} + ρgh = 10<sup>5</sup> + 10<sup>3</sup> × 10 × 10 = ${s("2", 5, "Pa")}`, `${fr(sb("V", "1"), sb("V", "2"))} = ${fr(`${sb("p", "2")}${sb("T", "1")}`, `${sb("p", "1")}${sb("T", "2")}`)} = ${fr(`2${p10(5)} × 300`, `10<sup>5</sup> × 277`)} ≈ 2,2`], r: "Volumul se micșorează de circa 2,2 ori" },
    { t: "stop", q: "O bulă de aer urcă de pe fundul unui lac, unde presiunea este de 2·10⁵&nbsp;Pa, la suprafață (10⁵&nbsp;Pa). Temperatura apei este aceeași. Ce se întâmplă cu volumul bulei?",
      opt: ["Se micșorează de 2 ori", "Rămâne același", "Se dublează", "Crește de 4 ori"], c: 2,
      ex: "Transformare izotermă: pV = const. Presiunea scade de 2 ori, deci volumul se dublează.",
      indiciu: "Ce parametru rămâne constant? Aplică legea corespunzătoare." },
    { t: "ist", img: "img/savant-gay-lussac.webp", sursa: "Litografie din secolul al XIX-lea", titlu: "Joseph Louis Gay-Lussac (1778–1850)", h: "Fizician și chimist francez. În zboruri cu aerostatul a studiat temperatura și umiditatea aerului la diferite înălțimi. A arătat că toate gazele au același coeficient de dilatare termică și a cercetat comportarea gazelor și a vaporilor." },
    { t: "ret", titlu: "Reține", h: `<p>Izotermă: ${q("pg")}${q("Vg")} = const. Izobară: ${q("Vg")}/${q("Tk")} = const. Izocoră: ${q("pg")}/${q("Tk")} = const (pentru m = const).</p><p>Ecuația Clapeyron: ${q("pg")}${q("Vg")}/${q("Tk")} = const; Clapeyron–Mendeleev: ${q("pg")}${q("Vg")} = (${q("m")}/${q("Mm")})${q("Rg")}${q("Tk")}. Legea lui Dalton: presiunea amestecului este suma presiunilor parțiale.</p>` },
    { t: "marimi", lista: ["pg", "Vg", "Tk", "tg", "V0g", "p0g", "alV", "betp", "rhoG"] },
    { t: "concepte", lista: ["izotermă", "izobară", "izocoră", "Legea Boyle–Mariotte", "Legea lui Gay-Lussac", "Legea lui Charles", "gaz ideal", "Legea lui Dalton", "Presiunea parțială"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce parametru rămâne constant într-o transformare izobară?", opt: ["Temperatura", "Presiunea", "Volumul", "Densitatea"], c: 1, ex: "Izobar înseamnă la presiune constantă (din gr. baros, „greutate”)." },
    { id: "q2", tip: "unic", text: "Volumul unei mase de gaz s-a micșorat izoterm de 3 ori. Cum s-a schimbat presiunea?", opt: ["A scăzut de 3 ori", "A crescut de 3 ori", "A crescut de 9 ori", "Nu s-a schimbat"], c: 1, ex: "pV = const, deci p crește de 3 ori." },
    { id: "q3", tip: "af", text: "La încălzirea izocoră a unei mase de gaz, presiunea lui scade.", c: false, ex: "Fals. p/T = const: presiunea crește proporțional cu temperatura absolută." },
    { id: "q4", tip: "unic", text: "Cum arată izoterma în coordonatele p, V?", opt: ["Dreaptă prin origine", "Hiperbolă", "Dreaptă orizontală", "Parabolă"], c: 1, ex: "p = const/V: o hiperbolă echilaterală." },
    { id: "q5", tip: "comp", text: "Un gaz ocupă 4&nbsp;L la 300&nbsp;K. La aceeași presiune, la 450&nbsp;K va ocupa ___ L.", num: true, c: [6], ex: "V₂ = V₁T₂/T₁ = 4 × 450/300 = 6 L." },
    { id: "q6", tip: "unic", text: "În ce punct taie axa temperaturilor prelungirile izobarelor V(t)?", opt: ["0 °C", "−100 °C", "−273,15 °C", "273 °C"], c: 2, ex: "t₀ = −1/α = −273,15 °C, adică zero absolut." },
    { id: "q7", tip: "mult", text: "Care relații sunt corecte pentru o masă dată de gaz ideal?", opt: ["pV/T = const", "V/T = const la p = const", "p/T = const la V = const", "pT = const la V = const"], c: [0, 1, 2], ex: "La volum constant presiunea este proporțională cu T, nu invers proporțională." },
    { id: "q8", tip: "unic", text: "Un amestec conține azot cu presiunea parțială de 60&nbsp;kPa și oxigen cu presiunea parțială de 20&nbsp;kPa. Ce presiune are amestecul?", opt: ["40 kPa", "60 kPa", "80 kPa", "1200 kPa"], c: 2, ex: "Legea lui Dalton: p = 60 + 20 = 80 kPa." },
    { id: "q9", tip: "pot", text: "Potrivește transformarea cu legea ei.", st: ["Izotermă", "Izobară", "Izocoră"], dr: ["p/T = const", "pV = const", "V/T = const"], c: [1, 2, 0], ex: "Boyle–Mariotte, Gay-Lussac, Charles." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-o transformare izotermă presiunea unui gaz a crescut cu 20&nbsp;kPa, iar volumul s-a micșorat de 3 ori. Care este presiunea finală?",
      cer: [{ l: sb("p", "1"), u: "kPa", v: 10 }, { l: sb("p", "2"), u: "kPa", v: 30 }], indiciu: "p₂ = 3p₁, iar p₂ − p₁ = 20 kPa.",
      rez: { seDa: [`${sb("V", "1")} = 3${sb("V", "2")}`, "Δp = 20 kPa"], si: ["presiunile pot rămâne în kPa"], pasi: [`${sb("p", "1")}${sb("V", "1")} = ${sb("p", "2")}${sb("V", "2")} ⇒ ${sb("p", "2")} = 3${sb("p", "1")}`, `${sb("p", "2")} − ${sb("p", "1")} = 2${sb("p", "1")} = 20&nbsp;kPa ⇒ ${sb("p", "1")} = 10&nbsp;kPa; ${sb("p", "2")} = 30&nbsp;kPa`], r: `${sb("p", "2")} = 30&nbsp;kPa` } },
    { id: "p2", nivel: 1, text: "Un gaz ocupă volumul de 5&nbsp;m³ la 273&nbsp;K. Ce volum va ocupa la aceeași presiune la 273&nbsp;°C?",
      cer: [{ l: sb("V", "2"), u: "m³", v: 10 }], indiciu: "Transformare izobară; trece temperatura în kelvini.",
      rez: { seDa: [`${sb("V", "1")} = 5&nbsp;m³`, `${sb("T", "1")} = 273&nbsp;K`, `${sb("t", "2")} = 273&nbsp;°C`], si: [`${sb("T", "2")} = 546&nbsp;K`], pasi: [`${sb("V", "2")} = ${sb("V", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 5 × ${fr("546", "273")}&nbsp;m³ = 10&nbsp;m³`], r: `${sb("V", "2")} = 10&nbsp;m³` } },
    { id: "p3", nivel: 2, text: "Gazul dintr-un balon închis a fost încălzit de la 0&nbsp;°C la 100&nbsp;°C, iar presiunea lui a crescut cu 0,37&nbsp;MPa. Care a fost presiunea inițială?",
      cer: [{ l: sb("p", "1"), u: "MPa", v: 1.01 }], indiciu: "p₂/p₁ = T₂/T₁, deci Δp = p₁(T₂ − T₁)/T₁.",
      rez: { seDa: [`${sb("t", "1")} = 0&nbsp;°C; ${sb("t", "2")} = 100&nbsp;°C`, "Δp = 0,37 MPa"], si: [`${sb("T", "1")} = 273&nbsp;K; ${sb("T", "2")} = 373&nbsp;K`], pasi: [`Δp = ${sb("p", "2")} − ${sb("p", "1")} = ${sb("p", "1")}${fr(`${sb("T", "2")} − ${sb("T", "1")}`, sb("T", "1"))}`, `${sb("p", "1")} = Δp${fr(sb("T", "1"), "ΔT")} = 0,37 × ${fr("273", "100")}&nbsp;MPa ≈ 1,01&nbsp;MPa`], r: `${sb("p", "1")} ≈ 1,01&nbsp;MPa` } },
    { id: "p4", nivel: 2, text: "Un gaz ideal ocupă 20&nbsp;L la presiunea de 10⁵&nbsp;Pa și 17&nbsp;°C. Ce presiune va avea aceeași masă de gaz la 100&nbsp;°C în volumul de 10&nbsp;L?",
      cer: [{ l: sb("p", "2"), u: U(5, "Pa"), v: 2.57 }], indiciu: "Folosește ecuația Clapeyron p₁V₁/T₁ = p₂V₂/T₂.",
      rez: { seDa: [`${sb("V", "1")} = 20&nbsp;L; ${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("t", "1")} = 17&nbsp;°C`, `${sb("t", "2")} = 100&nbsp;°C; ${sb("V", "2")} = 10&nbsp;L`], si: [`${sb("T", "1")} = 290&nbsp;K; ${sb("T", "2")} = 373&nbsp;K (volumele pot rămâne în litri, contează raportul lor)`], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(`${sb("V", "1")}${sb("T", "2")}`, `${sb("V", "2")}${sb("T", "1")}`)} = 10<sup>5</sup> × ${fr("20 × 373", "10 × 290")}&nbsp;Pa ≈ ${s("2,57", 5, "Pa")}`], r: `${sb("p", "2")} ≈ ${s("2,57", 5, "Pa")}` } },
    { id: "p5", nivel: 2, text: "În cilindrul unui motor cu ardere internă, la începutul comprimării, presiunea amestecului este de 10⁵&nbsp;Pa, iar temperatura, de 330&nbsp;K. La sfârșitul comprimării volumul s-a micșorat de 4 ori, iar presiunea a crescut până la 8·10⁵&nbsp;Pa. Determină temperatura finală.",
      cer: [{ l: sb("T", "2"), u: "K", v: 660 }], indiciu: "T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: [`${sb("p", "1")} = ${s("1", 5, "Pa")}; ${sb("T", "1")} = 330&nbsp;K`, `${sb("V", "1")} = 4${sb("V", "2")}; ${sb("p", "2")} = ${s("8", 5, "Pa")}`], si: ["datele sunt în SI"], pasi: [`${sb("T", "2")} = ${sb("T", "1")}${fr(`${sb("p", "2")}${sb("V", "2")}`, `${sb("p", "1")}${sb("V", "1")}`)} = 330 × ${fr("8", "4")}&nbsp;K = 660&nbsp;K`], r: `${sb("T", "2")} = 660&nbsp;K` } },
    { id: "p6", nivel: 3, text: "Determină densitatea unui amestec de 4&nbsp;g de heliu și 28&nbsp;g de azot la 300&nbsp;K și 100&nbsp;kPa. (M(He) = 0,004&nbsp;kg/mol; M(N₂) = 0,028&nbsp;kg/mol.)",
      cer: [{ l: q("niu"), u: "mol", v: 2 }, { l: q("Vg"), u: U(-2, "m³"), v: 4.99 }, { l: q("rhoG"), u: "kg/m³", v: 0.642 }], indiciu: "Aplică ecuația de stare pentru amestec: pV = (ν₁ + ν₂)RT; ρ = (m₁ + m₂)/V.",
      rez: { seDa: [`${sb("m", "1")} = 4&nbsp;g; ${sb("m", "2")} = 28&nbsp;g`, `${q("Tk")} = 300&nbsp;K; ${q("pg")} = 100&nbsp;kPa`], si: [`${sb("m", "1")} = 0,004&nbsp;kg; ${sb("m", "2")} = 0,028&nbsp;kg; ${q("pg")} = ${s("1", 5, "Pa")}`], pasi: [`${q("niu")} = ${fr("0,004", "0,004")} + ${fr("0,028", "0,028")} = 2&nbsp;mol`, `${q("Vg")} = ${fr(`${q("niu")}${q("Rg")}${q("Tk")}`, q("pg"))} = ${fr("2 × 8,31 × 300", `10<sup>5</sup>`)}&nbsp;m³ ≈ 0,0499&nbsp;m³`, `${q("rhoG")} = ${fr("0,032", "0,0499")}&nbsp;kg/m³ ≈ 0,642&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 0,64&nbsp;kg/m³` } }
  ]
};

/* ===================== 1.8 (e) ===================== */
T["1-8"] = {
  intro: "Un ciclu desenat în coordonatele p, T poate arăta cu totul altfel în coordonatele p, V. Afli cum recunoști o transformare simplă pe orice grafic și cum desenezi o succesiune de transformări în alte coordonate.",
  invata: [
    { t: "p", h: `Transformările simple se pot reprezenta în trei perechi de coordonate: p, V; V, T; p, T. Pentru fiecare pereche, una dintre transformări apare ca dreaptă orizontală sau verticală, iar celelalte ca drepte prin origine sau hiperbole.` },
    { t: "fig", id: "t1trei", cap: "Izoterma, izobara și izocora în coordonatele p, V; V, T și p, T.",
      pts: [
        { x: 24.3, y: 12.0, t: "Coordonatele p, V", d: "Izoterma este o hiperbolă, izobara o dreaptă orizontală, izocora o dreaptă verticală.", k: ["pv"] },
        { x: 57.6, y: 12.0, t: "Coordonatele V, T", d: "Izoterma este o dreaptă verticală (T = const), izobara o dreaptă prin origine, izocora o dreaptă orizontală.", k: ["vt"] },
        { x: 91.0, y: 12.0, t: "Coordonatele p, T", d: "Izoterma este o dreaptă verticală, izobara o dreaptă orizontală, izocora o dreaptă prin origine.", k: ["pt"] }
      ] },
    { t: "def", titlu: "Cum recunoști o transformare", h: `<p>Dacă graficul este o dreaptă paralelă cu o axă, parametrul de pe cealaltă axă este constant.</p><p>Dacă graficul în coordonatele V, T sau p, T este o dreaptă care trece prin origine, transformarea este izobară, respectiv izocoră.</p><p>În coordonatele p, V, o hiperbolă pV = const este o izotermă. Izotermele mai depărtate de axe corespund temperaturilor mai înalte.</p>` },
    { t: "p", h: `Pentru a desena o <b>succesiune de transformări</b> în alte coordonate: 1) recunoaște fiecare transformare și sensul ei (încălzire sau răcire, destindere sau comprimare); 2) găsește cu ecuația de stare poziția stării inițiale în noile coordonate; 3) desenează pe rând fiecare transformare, cu săgeata ei.` },
    { t: "fig", id: "t1ciclu", cap: "Un ciclu dat în coordonatele p, T și același ciclu în coordonatele p, V.",
      pts: [
        { x: 37.5, y: 71.4, t: "1→2: încălzire izocoră", d: "Dreaptă prin origine în p, T, cu creșterea temperaturii; în p, V devine o dreaptă verticală în sus.", k: ["12"] },
        { x: 39.6, y: 33.9, t: "2→3: comprimare izotermă", d: "Presiunea crește la temperatură constantă, deci volumul scade.", k: ["23"] },
        { x: 34.7, y: 7.1, t: "3→4: comprimare izobară", d: "Temperatura scade la presiune constantă: volumul scade.", k: ["34"] },
        { x: 77.8, y: 71.4, t: "Ciclul în p, V", d: "Starea 1 are presiunea cea mai mică la temperatura ei, deci volumul cel mai mare: Vmax = νRT₁/pmin.", k: ["pv"] }
      ] },
    { t: "sim", nume: "reprezentari" },
    { t: "exemplu", enunt: "O masă de gaz ideal efectuează un ciclu format din două izocore și două izobare (1→2 izocoră, 2→3 izobară, 3→4 izocoră, 4→1 izobară). Stările 2 și 4 se află pe aceeași izotermă. Temperatura în starea 1 este de 300&nbsp;K, iar în starea 3, de 600&nbsp;K. Determină temperatura în starea 2.",
      seDa: [`${sb("T", "1")} = 300&nbsp;K`, `${sb("T", "3")} = 600&nbsp;K`, `${sb("T", "2")} = ${sb("T", "4")}`], si: ["datele sunt în SI"],
      pasi: [`Izocorele: ${fr(sb("p", "1"), sb("T", "1"))} = ${fr(sb("p", "2"), sb("T", "2"))}; ${fr(sb("p", "3"), sb("T", "3"))} = ${fr(sb("p", "4"), sb("T", "4"))}`, `Izobarele: ${sb("p", "2")} = ${sb("p", "3")}; ${sb("p", "4")} = ${sb("p", "1")}. Înmulțind relațiile: ${fr("1", `${sb("T", "1")}${sb("T", "3")}`)} = ${fr("1", `${sb("T", "2")}<sup>2</sup>`)}`, `${sb("T", "2")} = √(${sb("T", "1")}${sb("T", "3")}) = √(300 × 600)&nbsp;K ≈ 424,3&nbsp;K`], r: `${sb("T", "2")} ≈ 424&nbsp;K` },
    { t: "stop", q: "În coordonatele V, T graficul unei transformări este o dreaptă orizontală. Ce transformare este?",
      opt: ["Izotermă", "Izobară", "Izocoră", "Nu este o transformare simplă"], c: 2,
      ex: "Pe o dreaptă orizontală în V, T volumul rămâne constant: transformarea este izocoră.",
      indiciu: "Ce mărime nu se schimbă de-a lungul unei drepte orizontale?" },
    { t: "ret", titlu: "Reține", h: `<p>Dreapta paralelă cu o axă: parametrul celeilalte axe este constant. Dreapta prin origine în V, T este izobară, în p, T este izocoră. Hiperbola în p, V este izotermă.</p><p>Pentru o succesiune de transformări găsește întâi sensul fiecărei transformări și poziția stării inițiale în noile coordonate.</p>` },
    { t: "concepte", lista: ["succesiune de transformări", "Cum recunoști o transformare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum arată o izotermă în coordonatele p, T?", opt: ["Dreaptă verticală", "Dreaptă orizontală", "Hiperbolă", "Dreaptă prin origine"], c: 0, ex: "Temperatura este constantă: punctele au aceeași abscisă T." },
    { id: "q2", tip: "unic", text: "Cum arată o izobară în coordonatele p, V?", opt: ["Dreaptă verticală", "Dreaptă orizontală", "Hiperbolă", "Dreaptă prin origine"], c: 1, ex: "Presiunea este constantă." },
    { id: "q3", tip: "af", text: "În coordonatele p, T o izocoră este o dreaptă care trece prin origine.", c: true, ex: "Adevărat: p/T = const." },
    { id: "q4", tip: "unic", text: "Două izobare în coordonatele V, T au pante diferite. Care corespunde presiunii mai mari?", opt: ["Cea cu panta mai mare", "Cea cu panta mai mică", "Au aceeași presiune", "Nu se poate spune"], c: 1, ex: "V/T = νR/p: panta este invers proporțională cu presiunea." },
    { id: "q5", tip: "unic", text: "În coordonatele p, V două izoterme ale aceleiași mase de gaz nu se intersectează. Care corespunde temperaturii mai înalte?", opt: ["Cea mai apropiată de axe", "Cea mai depărtată de axe", "Au aceeași temperatură", "Depinde de gaz"], c: 1, ex: "pV = νRT: la aceeași presiune volumul este mai mare la temperatura mai înaltă." },
    { id: "q6", tip: "mult", text: "Gazul se destinde izobar. Ce se întâmplă?", opt: ["Volumul crește", "Temperatura crește", "Presiunea crește", "Temperatura scade"], c: [0, 1], ex: "V/T = const: dacă volumul crește, crește și temperatura absolută." },
    { id: "q7", tip: "af", text: "Pe o izotermă în coordonatele V, T volumul rămâne constant.", c: false, ex: "Fals. Pe izotermă temperatura este constantă; volumul se schimbă (dreaptă verticală)." },
    { id: "q8", tip: "unic", text: "Un gaz se destinde după legea p/V = const. Ce se întâmplă cu temperatura lui?", opt: ["Crește", "Scade", "Rămâne constantă", "Devine zero"], c: 0, ex: "p = aV ⇒ pV = aV² crește, deci T crește." },
    { id: "q9", tip: "pot", text: "Potrivește graficul cu transformarea.", st: ["Dreaptă prin origine în V, T", "Dreaptă prin origine în p, T", "Hiperbolă în p, V"], dr: ["Izocoră", "Izotermă", "Izobară"], c: [2, 0, 1], ex: "V/T = const (izobară), p/T = const (izocoră), pV = const (izotermă)." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un gaz trece izoterm din starea 1 (100&nbsp;kPa; 3&nbsp;L) în starea 2 cu volumul de 1&nbsp;L. Ce presiune are în starea 2 și cum arată transformarea în coordonatele V, T?",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 300 }], indiciu: "pV = const; în V, T temperatura este constantă.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("V", "1")} = 3&nbsp;L; ${sb("V", "2")} = 1&nbsp;L`], si: ["presiunea poate rămâne în kPa"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("V", "1"), sb("V", "2"))} = 100 × 3&nbsp;kPa = 300&nbsp;kPa`], r: `${sb("p", "2")} = 300&nbsp;kPa; în V, T: segment vertical de sus în jos (V scade la T constant)` } },
    { id: "p2", nivel: 1, text: "Pe o izocoră în coordonatele p, T, gazul are 150&nbsp;kPa la 300&nbsp;K. Ce presiune are la 400&nbsp;K?",
      cer: [{ l: sb("p", "2"), u: "kPa", v: 200 }], indiciu: "p/T = const.",
      rez: { seDa: [`${sb("p", "1")} = 150&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], si: ["datele sunt în SI sau în kPa"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 150 × ${fr("400", "300")}&nbsp;kPa = 200&nbsp;kPa`], r: `${sb("p", "2")} = 200&nbsp;kPa` } },
    { id: "p3", nivel: 2, text: "Un gaz se destinde după legea p/V = const de la 2&nbsp;L la 4&nbsp;L. Temperatura inițială este de 300&nbsp;K. Determină de câte ori crește presiunea și temperatura finală.",
      cer: [{ l: "n", u: "", v: 2 }, { l: sb("T", "2"), u: "K", v: 1200 }], indiciu: "p₂/p₁ = V₂/V₁; apoi T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: ["p/V = const", `${sb("V", "1")} = 2&nbsp;L; ${sb("V", "2")} = 4&nbsp;L`, `${sb("T", "1")} = 300&nbsp;K`], si: ["contează doar rapoartele"], pasi: [`${fr(sb("p", "2"), sb("p", "1"))} = ${fr(sb("V", "2"), sb("V", "1"))} = 2`, `${sb("T", "2")} = ${sb("T", "1")}${fr(`${sb("p", "2")}${sb("V", "2")}`, `${sb("p", "1")}${sb("V", "1")}`)} = 300 × 2 × 2&nbsp;K = 1200&nbsp;K`], r: `Presiunea se dublează; ${sb("T", "2")} = 1200&nbsp;K (gazul se încălzește)` } },
    { id: "p4", nivel: 2, text: "Un gaz se destinde după legea pV² = const, iar volumul lui se dublează. Temperatura inițială este de 400&nbsp;K. Se încălzește sau se răcește gazul? Determină temperatura finală.",
      cer: [{ l: sb("T", "2"), u: "K", v: 200 }], indiciu: "p₂ = p₁/4; T₂ = T₁·p₂V₂/(p₁V₁).",
      rez: { seDa: ["pV² = const", `${sb("V", "2")} = 2${sb("V", "1")}`, `${sb("T", "1")} = 400&nbsp;K`], si: ["contează doar rapoartele"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(`${sb("V", "1")}<sup>2</sup>`, `${sb("V", "2")}<sup>2</sup>`)} = ${fr(sb("p", "1"), "4")}`, `${sb("T", "2")} = ${sb("T", "1")} × ${fr("1", "4")} × 2 = ${fr("400", "2")}&nbsp;K = 200&nbsp;K`], r: `Gazul se răcește: ${sb("T", "2")} = 200&nbsp;K` } },
    { id: "p5", nivel: 2, text: "Un mol de gaz ideal se află la presiunea constantă de 10⁵&nbsp;Pa. Ce pantă are izobara lui în coordonatele V, T și ce volum ocupă gazul la 300&nbsp;K și la 600&nbsp;K?",
      cer: [{ l: "V/T", u: U(-5, "m³/K"), v: 8.31 }, { l: sb("V", "1"), u: "L", v: 24.9 }, { l: sb("V", "2"), u: "L", v: 49.9 }], indiciu: "V/T = νR/p.",
      rez: { seDa: [`${q("niu")} = 1&nbsp;mol`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${sb("T", "1")} = 300&nbsp;K; ${sb("T", "2")} = 600&nbsp;K`], si: ["datele sunt în SI"], pasi: [`${fr("V", "T")} = ${fr(`${q("niu")}${q("Rg")}`, q("pg"))} = ${fr("8,31", `10<sup>5</sup>`)}&nbsp;m³/K = ${s("8,31", -5, "m³/K")}`, `${sb("V", "1")} = 8,31${p10(-5)} × 300&nbsp;m³ ≈ 0,0249&nbsp;m³ = 24,9&nbsp;L; ${sb("V", "2")} ≈ 49,9&nbsp;L`], r: `Panta ${s("8,31", -5, "m³/K")}; 24,9&nbsp;L și 49,9&nbsp;L` } },
    { id: "p6", nivel: 3, text: "Într-un ciclu, gazul trece izocor din starea 1 (100&nbsp;kPa; 300&nbsp;K) în starea 2 cu 200&nbsp;kPa, apoi izobar în starea 3 cu volumul de două ori mai mare, apoi revine în starea 1 printr-o transformare în care presiunea este proporțională cu volumul. Determină temperaturile în stările 2 și 3.",
      cer: [{ l: sb("T", "2"), u: "K", v: 600 }, { l: sb("T", "3"), u: "K", v: 1200 }], indiciu: "Izocoră: p/T = const; izobară: V/T = const.",
      rez: { seDa: [`${sb("p", "1")} = 100&nbsp;kPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("p", "2")} = 200&nbsp;kPa`, `${sb("V", "3")} = 2${sb("V", "2")}`], si: ["contează doar rapoartele"], pasi: [`${sb("T", "2")} = ${sb("T", "1")}${fr(sb("p", "2"), sb("p", "1"))} = 300 × 2&nbsp;K = 600&nbsp;K`, `${sb("T", "3")} = ${sb("T", "2")}${fr(sb("V", "3"), sb("V", "2"))} = 600 × 2&nbsp;K = 1200&nbsp;K`, `Verificare: în starea 3 p/V = 200/(2V₁) = 100/V₁, ca în starea 1, deci 3→1 este dreapta p ~ V`], r: `${sb("T", "2")} = 600&nbsp;K; ${sb("T", "3")} = 1200&nbsp;K` } }
  ]
};

/* ===================== Lucrarea de laborator 1 ===================== */
P["c1-lab1"] = {
  tip: "lab", cap: "c1", lab: "labIzoterm", titlu: "Lucrarea de laborator 1. Studiul transformării izoterme",
  scop: "Determinarea experimentală a presiunii unei mase date de aer și verificarea legii Boyle–Mariotte.",
  teorie: `<p>Un tub de sticlă de lungime <i>l</i>, închis la un capăt, conține aer la presiunea atmosferică ${q("p0g")}. Introducem tubul cu deschizătura în jos într-un vas înalt cu apă: în tub intră o coloană de apă de înălțime <i>h</i>, iar coloana de aer se scurtează la <i>l</i> − <i>h</i>. Temperatura nu se schimbă, deci ${q("p0g")}<i>lS</i> = <i>p</i>(<i>l</i> − <i>h</i>)<i>S</i>, adică ${q("p0g")}<i>l</i> = <i>p</i>(<i>l</i> − <i>h</i>).</p>
    <p>Presiunea aerului din tub se află din diferența de niveluri <i>H</i> − <i>h</i> dintre apa din vas și apa din tub, unde <i>H</i> este adâncimea la care se află capătul deschis al tubului:</p>
    <p style="text-align:center"><i>p</i> = ${q("p0g")} + ρ<i>g</i>(<i>H</i> − <i>h</i>)</p>
    <p><b>Aparate și materiale:</b> tub de sticlă închis la un capăt (60–70&nbsp;cm, diametrul 8–10&nbsp;mm), vas cilindric transparent cu apă (50–60&nbsp;cm), barometru, riglă cu diviziuni milimetrice.</p>
    <p><b>Întrebări:</b> 1. Un elev a făcut experiența cu apă fierbinte. Va confirma rezultatul legea Boyle–Mariotte? De ce? 2. Cum se determină presiunea aerului închis în tub?</p>`
};

/* ===================== Lucrarea de laborator 2 (profilul real) ===================== */
P["c1-lab2"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "labIzobar", titlu: "Lucrarea de laborator 2. Studiul transformării izobare",
  scop: "Verificarea experimentală a legii lui Gay-Lussac.",
  teorie: `<p>Măsurăm volumul și temperatura aceleiași mase de aer în două stări cu aceeași presiune (cea atmosferică). Din legea lui Gay-Lussac ${sb("V", "1")}/${sb("T", "1")} = ${sb("V", "2")}/${sb("T", "2")}. Secțiunea tubului este aceeași, deci <i>V</i> = <i>Sl</i> și trebuie verificat că</p>
    <p style="text-align:center">${fr(sb("l", "1"), sb("l", "2"))} = ${fr(sb("T", "1"), sb("T", "2"))}</p>
    <p>Starea 1: tubul deschis stă câteva minute în apă fierbinte, apoi este astupat. Starea 2: tubul este răcit în apă la temperatura camerei, dopul se scoate sub apă, iar tubul se coboară până când nivelurile apei din tub și din pahar se egalează (aerul are din nou presiunea atmosferică).</p>
    <p><b>Aparate și materiale:</b> tub de sticlă închis la un capăt, vas cilindric cu apă fierbinte, pahar cu apă la temperatura camerei, dop de cauciuc, termometru, riglă (sau hârtie milimetrică lipită pe tub).</p>
    <p><b>Întrebări:</b> 1. De ce, la răcirea tubului, apa urcă în el? 2. De ce, când nivelurile apei din pahar și din tub sunt egale, presiunea aerului din tub este egală cu cea atmosferică?</p>`
};

/* ===================== Lucrarea de laborator 3 (profilul real) ===================== */
P["c1-lab3"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "labIzocor", titlu: "Lucrarea de laborator 3. Studiul transformării izocore",
  scop: "Verificarea experimentală a legii lui Charles.",
  teorie: `<p>Aerul din tub are inițial temperatura camerei ${sb("T", "1")} și presiunea atmosferică ${sb("p", "1")} = ${q("p0g")}. Tubul se introduce cu deschizătura în jos într-un vas cu apă caldă (temperatura ${sb("T", "2")}). După 3–5 minute aerul are temperatura apei. Ca volumul să fie același ca la început, tubul se ridică până când în el rămâne numai aer: atunci capătul deschis se află la adâncimea <i>h</i> și presiunea aerului este ${sb("p", "2")} = ${q("p0g")} + ρ<i>gh</i>.</p>
    <p>Din legea lui Charles ${sb("p", "1")}/${sb("T", "1")} = ${sb("p", "2")}/${sb("T", "2")} trebuie verificat că</p>
    <p style="text-align:center">${fr(q("p0g"), `${q("p0g")} + ρ<i>gh</i>`)} = ${fr(sb("T", "1"), sb("T", "2"))}</p>
    <p>Apa nu trebuie să fie prea fierbinte: aerul s-ar dilata atât de mult, încât ar ieși din tub sub formă de bule, iar masa lui nu ar mai fi constantă.</p>
    <p><b>Aparate și materiale:</b> tub de sticlă închis la un capăt, cu hârtie milimetrică lipită pe el, vas cilindric cu apă caldă, termometru, barometru, riglă.</p>
    <p><b>Întrebări:</b> 1. De ce, după introducerea tubului în apa caldă, coloana de apă din tub scade în timp? 2. Cum se asigură în lucrare condițiile m = const și V = const?</p>`
};

/* ===================== Rezumat ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Rezumatul capitolului I",
  cartonase: [
    ["Sistemul termodinamic", "Deschis (schimbă substanță și energie), închis (doar energie), izolat (nimic). Starea se descrie prin parametri de stare: p, V, T."],
    ["Echilibrul", "Starea de echilibru este un punct pe grafic, procesul de echilibru (lent) este o curbă. Un sistem izolat ajunge la echilibru termic (principiul zero)."],
    ["Principiile teoriei cinetico-moleculare", "Substanța este formată din particule, care se mișcă haotic și interacționează. Dovezi: difuziunea, mișcarea browniană."],
    ["Molul", `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}; ${q("NA")} = ${NA}; ${q("Mm")} = ${q("Mr")}·10⁻³&nbsp;kg/mol; un mol de gaz în condiții normale ocupă 22,4&nbsp;L.`],
    ["Profilul real: forțele intermoleculare", "La distanța de echilibru r₀ atracția și respingerea se echilibrează, iar energia potențială este minimă. Starea de agregare depinde de raportul dintre energia cinetică și energia de interacțiune."],
    ["Gazul ideal", `Molecule-puncte materiale, fără interacțiune la distanță, ciocniri elastice. ${q("pg")} = ${fr("1", "3")}${q("nm")}${q("m0")}${q("vT")}<sup>2</sup> = ${fr("2", "3")}${q("nm")}${q("etr")}.`],
    ["Temperatura", `Măsura mișcării de agitație termică. ${q("Tk")} = ${q("tg")} + 273; ΔT = Δt; ${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}; zero absolut: 0&nbsp;K = −273&nbsp;°C.`],
    ["Ecuația de stare", `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}; ${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}; R ≈ ${RG}; ${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}.`],
    ["Transformările simple", `Izotermă: ${q("pg")}${q("Vg")} = const. Izobară: ${fr(q("Vg"), q("Tk"))} = const. Izocoră: ${fr(q("pg"), q("Tk"))} = const. Clapeyron: ${fr(`${q("pg")}${q("Vg")}`, q("Tk"))} = const. Dalton: p = p₁ + p₂ + …`],
    ["Extindere: graficele", "Dreaptă paralelă cu o axă: celălalt parametru e constant. Dreaptă prin origine: izobară în V, T, izocoră în p, T. Hiperbolă în p, V: izotermă."]
  ],
  formule: [
    ["Cantitatea de substanță", `${q("niu")} = ${fr(q("m"), q("Mm"))} = ${fr(q("Nm"), q("NA"))}`, "mol"],
    ["Formula fundamentală", `${q("pg")} = ${fr("2", "3")}${q("nm")}${q("etr")}`, "Pa"],
    ["Energia cinetică medie", `${q("etr")} = ${fr("3", "2")}${q("kB")}${q("Tk")}`, "J"],
    ["Presiunea și temperatura", `${q("pg")} = ${q("nm")}${q("kB")}${q("Tk")}`, "Pa"],
    ["Ecuația de stare", `${q("pg")}${q("Vg")} = ${fr(q("m"), q("Mm"))}${q("Rg")}${q("Tk")}`, "J"],
    ["Viteza termică", `${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))}`, "m/s"],
    ["Ecuația lui Clapeyron", `${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${sb("p", "2")}${sb("V", "2")}`, sb("T", "2"))}`, "—"],
    ["Densitatea gazului", `${q("rhoG")} = ${fr(`${q("pg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)}`, "kg/m³"]
  ],
  obiective: [
    "Pot deosebi sistemele deschise, închise și izolate și pot explica ce este starea și procesul de echilibru.",
    "Pot enunța principiile teoriei cinetico-moleculare și le pot argumenta prin difuziune și mișcarea browniană.",
    "Pot calcula cantitatea de substanță, numărul de molecule și masa unei molecule.",
    "Pot explica presiunea gazului ideal și pot aplica formula fundamentală a teoriei cinetico-moleculare.",
    "Pot trece temperatura dintr-o scară în alta și pot lega temperatura de energia cinetică medie a moleculelor.",
    "Pot aplica ecuația de stare și legile transformărilor simple ale gazului ideal.",
    "Profilul real: pot explica forțele intermoleculare și modelele stărilor de agregare.",
    "Extindere: pot reprezenta o succesiune de transformări în coordonatele p, V; V, T și p, T."
  ],
  exemple: [
    { niv: "usor", text: "Câte molecule sunt în 1&nbsp;g de hidrogen H₂ (M = 0,002&nbsp;kg/mol)?",
      rez: { seDa: [`${q("m")} = 1&nbsp;g`, `${q("Mm")} = 0,002&nbsp;kg/mol`], si: [`${q("m")} = 0,001&nbsp;kg`], pasi: [`${q("Nm")} = ${fr(q("m"), q("Mm"))}${q("NA")} = ${fr("0,001", "0,002")} × 6,02${p10(23)} = ${s("3,01", 23)}`], r: `${q("Nm")} = ${s("3,01", 23)}` } },
    { niv: "usor", text: "Un gaz ocupă 6&nbsp;L la presiunea de 100&nbsp;kPa. La aceeași temperatură este comprimat până la 2&nbsp;L. Ce presiune are?",
      rez: { seDa: [`${sb("V", "1")} = 6&nbsp;L; ${sb("p", "1")} = 100&nbsp;kPa`, `${sb("V", "2")} = 2&nbsp;L`], si: ["contează raportul volumelor"], pasi: [`${sb("p", "1")}${sb("V", "1")} = ${sb("p", "2")}${sb("V", "2")} ⇒ ${sb("p", "2")} = 100 × ${fr("6", "2")}&nbsp;kPa = 300&nbsp;kPa`], r: `${sb("p", "2")} = 300&nbsp;kPa` } },
    { niv: "mediu", text: "Care este viteza termică a moleculelor de azot (M = 0,028&nbsp;kg/mol) la 27&nbsp;°C?",
      rez: { seDa: [`${q("Mm")} = 0,028&nbsp;kg/mol`, `${q("tg")} = 27&nbsp;°C`], si: [`${q("Tk")} = 300&nbsp;K`], pasi: [`${q("vT")} = ${rad(fr(`3${q("Rg")}${q("Tk")}`, q("Mm")))} = ${rad(fr("3 × 8,31 × 300", "0,028"))}&nbsp;m/s ≈ 517&nbsp;m/s`], r: `${q("vT")} ≈ 517&nbsp;m/s` } },
    { niv: "mediu", text: "Ce masă are aerul dintr-o clasă cu dimensiunile 8&nbsp;m × 6&nbsp;m × 3&nbsp;m la 20&nbsp;°C și 10⁵&nbsp;Pa? (M = 0,029&nbsp;kg/mol.)",
      rez: { seDa: ["8 m × 6 m × 3 m", `${q("tg")} = 20&nbsp;°C`, `${q("pg")} = ${s("1", 5, "Pa")}`, `${q("Mm")} = 0,029&nbsp;kg/mol`], si: [`${q("Vg")} = 144&nbsp;m³; ${q("Tk")} = 293&nbsp;K`], pasi: [`${q("m")} = ${fr(`${q("pg")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${q("Tk")}`)} = ${fr(`10<sup>5</sup> × 144 × 0,029`, "8,31 × 293")}&nbsp;kg ≈ 171,5&nbsp;kg`], r: `${q("m")} ≈ 172&nbsp;kg` } },
    { niv: "avansat", text: "Presiunea aerului din pneul unei biciclete este de 2·10⁵&nbsp;Pa la 7&nbsp;°C. Bicicleta stă la soare, iar aerul din pneu se încălzește până la 42&nbsp;°C. Ce presiune are aerul, dacă volumul pneului nu se schimbă?",
      rez: { seDa: [`${sb("p", "1")} = ${s("2", 5, "Pa")}`, `${sb("t", "1")} = 7&nbsp;°C; ${sb("t", "2")} = 42&nbsp;°C`], si: [`${sb("T", "1")} = 280&nbsp;K; ${sb("T", "2")} = 315&nbsp;K`], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("T", "2"), sb("T", "1"))} = 2${p10(5)} × ${fr("315", "280")}&nbsp;Pa = ${s("2,25", 5, "Pa")}`], r: `${sb("p", "2")} = ${s("2,25", 5, "Pa")}` } },
    { niv: "avansat", text: "O bulă de aer urcă de pe fundul unui lac la suprafață, iar volumul ei se dublează. La fund apa are 7&nbsp;°C, la suprafață 17&nbsp;°C. Presiunea atmosferică este de 10⁵&nbsp;Pa. Ce adâncime are lacul? (g = 10&nbsp;m/s², ρ = 1000&nbsp;kg/m³.)",
      rez: { seDa: [`${sb("V", "2")} = 2${sb("V", "1")}`, `${sb("t", "1")} = 7&nbsp;°C; ${sb("t", "2")} = 17&nbsp;°C`, `${q("p0g")} = ${s("1", 5, "Pa")}`], si: [`${sb("T", "1")} = 280&nbsp;K; ${sb("T", "2")} = 290&nbsp;K`], pasi: [`${fr(`${sb("p", "1")}${sb("V", "1")}`, sb("T", "1"))} = ${fr(`${q("p0g")} · 2${sb("V", "1")}`, sb("T", "2"))} ⇒ ${sb("p", "1")} = 2${q("p0g")}${fr(sb("T", "1"), sb("T", "2"))} = 2${p10(5)} × ${fr("280", "290")}&nbsp;Pa ≈ ${s("1,931", 5, "Pa")}`, `h = ${fr(`${sb("p", "1")} − ${q("p0g")}`, "ρg")} = ${fr("93&nbsp;100", "10<sup>4</sup>")}&nbsp;m ≈ 9,3&nbsp;m`], r: "h ≈ 9,3 m" } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c1-evaluare-r"] = {
  tip: "evaluare", cap: "c1", profil: "real", titlu: "Evaluare sumativă · Capitolul I · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Într-o transformare izotermă a unei mase date de gaz produsul dintre presiune și ___ rămâne constant.", c: ["volum", "volumul"] },
        { text: "Variația relativă a volumului unei mase date de gaz la presiune constantă este direct ___ cu variația temperaturii.", c: ["proporțională", "proportionala", "proporțional"] },
        { text: "Pentru un mol de gaz ideal produsul dintre presiune și volum este egal cu ___ .", c: ["RT"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Numărul de molecule dintr-un mol depinde de natura substanței.", c: false },
        { text: "Între moleculele unei substanțe acționează simultan forțe de atracție și forțe de respingere.", c: true },
        { text: "La destinderea izobară a unui gaz ideal temperatura lui scade.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Procesul izoterm`, `Procesul izobar`, `Procesul izocor`], dr: [`Presiunea crește într-o butelie închisă lăsată la soare`, `Gazul este comprimat foarte lent, la aceeași temperatură`, `Gazul încălzit ridică un piston care se mișcă liber`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `Aerul dintr-un vas închis are presiunea de 150&nbsp;kPa la 27&nbsp;°C. Vasul este încălzit până la 127&nbsp;°C. Determină presiunea finală și cu cât a crescut presiunea.`, cer: [{ l: "<i>p</i><sub>2</sub>", u: `kPa`, v: 200, p: 1.5 }, { l: "Δ<i>p</i>", u: `kPa`, v: 50, p: 1.5 }],
      rez: { seDa: [`<i>p</i><sub>1</sub> = 150&nbsp;kPa`, `<i>t</i><sub>1</sub> = 27&nbsp;°C`, `<i>t</i><sub>2</sub> = 127&nbsp;°C`], si: [`<i>T</i><sub>1</sub> = 300&nbsp;K`, `<i>T</i><sub>2</sub> = 400&nbsp;K`], pasi: [`<i>p</i><sub>2</sub> = <i>p</i><sub>1</sub>${fr(`<i>T</i><sub>2</sub>`, `<i>T</i><sub>1</sub>`)} = 150 × ${fr(`400`, `300`)} = 200&nbsp;kPa`, `Δ<i>p</i> = 200 − 150 = 50&nbsp;kPa`], r: `200&nbsp;kPa; 50&nbsp;kPa` } },
    { id: "e5", pct: 3, tip: "prob", text: "Un gaz ideal se află la presiunea de 10⁵&nbsp;Pa. Viteza termică a moleculelor lui este de 600&nbsp;m/s. Care este densitatea gazului?",
      cer: [{ l: q("rhoG"), u: "kg/m³", v: 0.833, p: 3 }],
      rez: { seDa: [`${q("pg")} = ${s("1", 5, "Pa")}`, `${q("vT")} = 600&nbsp;m/s`], si: ["datele sunt în SI"], pasi: [`${q("pg")} = ${fr("1", "3")}${q("rhoG")}${q("vT")}<sup>2</sup> ⇒ ${q("rhoG")} = ${fr(`3${q("pg")}`, `${q("vT")}<sup>2</sup>`)} = ${fr(`3${p10(5)}`, `3,6${p10(5)}`)}&nbsp;kg/m³ ≈ 0,833&nbsp;kg/m³`], r: `${q("rhoG")} ≈ 0,83&nbsp;kg/m³` } },
    { id: "e6", pct: 3, tip: "prob", text: "La comprimarea izotermă a unui gaz ideal de la 30&nbsp;L la 10&nbsp;L presiunea lui a crescut cu 50&nbsp;kPa. Care a fost presiunea inițială?",
      cer: [{ l: sb("p", "1"), u: "kPa", v: 25, p: 3 }],
      rez: { seDa: [`${sb("V", "1")} = 30&nbsp;L; ${sb("V", "2")} = 10&nbsp;L`, "Δp = 50 kPa"], si: ["contează raportul volumelor"], pasi: [`${sb("p", "2")} = ${sb("p", "1")}${fr(sb("V", "1"), sb("V", "2"))} = 3${sb("p", "1")}`, `Δp = 2${sb("p", "1")} = 50&nbsp;kPa ⇒ ${sb("p", "1")} = 25&nbsp;kPa`], r: `${sb("p", "1")} = 25&nbsp;kPa` } },
    { id: "e7", pct: 3, tip: "prob", text: "Un recipient de 1&nbsp;L conține 6·10²² molecule de azot și 6,4&nbsp;g de oxigen (M = 0,032&nbsp;kg/mol) la 27&nbsp;°C. Calculează: a) presiunea amestecului; b) volumul ocupat de amestec după o încălzire izobară cu 100&nbsp;°C.",
      cer: [{ l: q("pg"), u: U(5, "Pa"), v: 7.47, p: 1.5 }, { l: sb("V", "2"), u: "L", v: 1.33, p: 1.5 }],
      rez: { seDa: [`${q("Vg")} = 1&nbsp;L`, `${sb("N", "1")} = ${s("6", 22)}`, `${sb("m", "2")} = 6,4&nbsp;g; ${sb("M", "2")} = 0,032&nbsp;kg/mol`, `${q("tg")} = 27&nbsp;°C; Δt = 100&nbsp;°C`], si: [`${q("Vg")} = ${s("1", -3, "m³")}; ${q("Tk")} = 300&nbsp;K; ${sb("T", "2")} = 400&nbsp;K`], pasi: [`a) ${q("niu")} = ${fr(`6${p10(22)}`, `6,02${p10(23)}`)} + ${fr("6,4", "32")} ≈ 0,0997 + 0,2 = 0,2997&nbsp;mol`, `${q("pg")} = ${fr(`${q("niu")}${q("Rg")}${q("Tk")}`, q("Vg"))} = ${fr("0,2997 × 8,31 × 300", `10<sup>−3</sup>`)}&nbsp;Pa ≈ ${s("7,47", 5, "Pa")}`, `b) ${sb("V", "2")} = ${q("Vg")}${fr(sb("T", "2"), q("Tk"))} = 1 × ${fr("400", "300")}&nbsp;L ≈ 1,33&nbsp;L`], r: `${q("pg")} ≈ ${s("7,5", 5, "Pa")}; ${sb("V", "2")} ≈ 1,33&nbsp;L` } },
    { id: "e8", pct: 4, tip: "prob", text: "Un vas de 10&nbsp;L conține oxigen (M = 0,032&nbsp;kg/mol) la 27&nbsp;°C și 3&nbsp;MPa. Determină: a) masa oxigenului; b) câți moli trebuie evacuați ca, la aceeași temperatură, presiunea să scadă la 300&nbsp;kPa; c) ce masă de oxigen mai trebuie evacuată ca, la încălzirea până la 127&nbsp;°C, presiunea să rămână 300&nbsp;kPa; d) viteza termică a moleculelor în starea inițială.",
      cer: [{ l: q("m"), u: "kg", v: 0.385, p: 1 }, { l: "Δν", u: "mol", v: 10.83, p: 1 }, { l: "Δm", u: "g", v: 9.63, p: 1 }, { l: q("vT"), u: "m/s", v: 483, p: 1 }],
      rez: { seDa: [`${q("Vg")} = 10&nbsp;L; ${sb("t", "1")} = 27&nbsp;°C; ${sb("p", "1")} = 3&nbsp;MPa`, `${sb("p", "2")} = 300&nbsp;kPa; ${sb("t", "3")} = 127&nbsp;°C`], si: [`${q("Vg")} = 0,01&nbsp;m³; ${sb("T", "1")} = 300&nbsp;K; ${sb("T", "3")} = 400&nbsp;K; ${sb("p", "1")} = ${s("3", 6, "Pa")}; ${sb("p", "2")} = ${s("3", 5, "Pa")}`], pasi: [`a) ${q("m")} = ${fr(`${sb("p", "1")}${q("Vg")}${q("Mm")}`, `${q("Rg")}${sb("T", "1")}`)} = ${fr("960", "2493")}&nbsp;kg ≈ 0,385&nbsp;kg`, `b) ${sb("ν", "1")} = ${fr(`3${p10(4)}`, "2493")} ≈ 12,03&nbsp;mol; ${sb("ν", "2")} = ${fr(sb("ν", "1"), "10")} ≈ 1,20&nbsp;mol; Δν ≈ 10,83&nbsp;mol`, `c) ${sb("ν", "3")} = ${fr(`${sb("p", "2")}${q("Vg")}`, `${q("Rg")}${sb("T", "3")}`)} = ${fr("3000", "3324")} ≈ 0,903&nbsp;mol; Δm = (1,203 − 0,903) × 32&nbsp;g ≈ 9,6&nbsp;g`, `d) ${q("vT")} = ${rad(fr("3 × 8,31 × 300", "0,032"))}&nbsp;m/s ≈ 483&nbsp;m/s`], r: `${q("m")} ≈ 0,385&nbsp;kg; Δν ≈ 10,8&nbsp;mol; Δm ≈ 9,6&nbsp;g; ${q("vT")} ≈ 483&nbsp;m/s` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c1-evaluare-u"] = {
  tip: "evaluare", cap: "c1", profil: "uman", titlu: "Evaluare sumativă · Capitolul I · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Unitatea cantității de substanță în SI este ___ .", c: ["molul", "mol"] },
        { text: "Presiunea unui gaz este direct ___ cu energia cinetică a mișcării de translație a tuturor moleculelor din unitatea de volum.", c: ["proporțională", "proportionala", "proporțional"] },
        { text: "Într-o transformare izobară a unei mase date de gaz ideal, raportul dintre volum și ___ rămâne constant.", c: ["temperatura absolută", "temperatura absoluta", "temperatură", "temperatura"] }
      ] },
    { id: "e2", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Variația temperaturii exprimată în grade Celsius este egală numeric cu variația exprimată în kelvini.", c: true },
        { text: "Ecuația de stare a gazului ideal leagă parametrii macroscopici ai unei mase date de gaz.", c: true },
        { text: "La încălzirea izocoră a unei mase de gaz presiunea lui scade.", c: false }
      ] },
    { id: "e3", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Difuziunea`, `Mișcarea browniană`, `Presiunea gazului`], dr: [`Moleculele lovesc pereții vasului`, `Mirosul de parfum se răspândește în cameră`, `Grăuncioarele de polen tremură în apă`], c: [1, 2, 0] },
    { id: "e4", pct: 3, tip: "prob", text: `O butelie conține 64&nbsp;g de oxigen (<i>M</i> = 0,032&nbsp;kg/mol). Determină cantitatea de substanță și numărul de molecule. (<i>N</i><sub>A</sub> = 6,02·10<sup>23</sup> mol<sup>−1</sup>)`, cer: [{ l: "<i>ν</i>", u: `mol`, v: 2, p: 1.5 }, { l: "<i>N</i>", u: `·10<sup>24</sup>`, v: 1.204, p: 1.5 }],
      rez: { seDa: [`<i>m</i> = 64&nbsp;g`, `<i>M</i> = 0,032&nbsp;kg/mol`], si: [`<i>m</i> = 0,064&nbsp;kg`], pasi: [`<i>ν</i> = ${fr(`<i>m</i>`, `<i>M</i>`)} = ${fr(`0,064`, `0,032`)} = 2&nbsp;mol`, `<i>N</i> = <i>νN</i><sub>A</sub> = 2 × 6,02·10<sup>23</sup> ≈ 1,2·10<sup>24</sup>`], r: `2&nbsp;mol; ≈ 1,2·10<sup>24</sup>` } },
    { id: "e5", pct: 3, tip: "prob", text: "La presiunea de 200&nbsp;kPa concentrația moleculelor unui gaz ideal este de 3·10²⁵&nbsp;m⁻³. Determină energia cinetică medie a mișcării de translație a unei molecule.",
      cer: [{ l: q("etr"), u: U(-20, "J"), v: 1, p: 3 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa`, `${q("nm")} = ${s("3", 25, "m⁻³")}`], si: [`${q("pg")} = ${s("2", 5, "Pa")}`], pasi: [`${q("etr")} = ${fr(`3${q("pg")}`, `2${q("nm")}`)} = ${fr(`6${p10(5)}`, `6${p10(25)}`)}&nbsp;J = ${s("1", -20, "J")}`], r: `${q("etr")} = ${s("1", -20, "J")}` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un gaz aflat în condiții normale are masa de 42&nbsp;g și ocupă 30&nbsp;L. Care este masa molară a gazului? (Volumul molar în condiții normale: 22,4&nbsp;L/mol.)",
      cer: [{ l: q("Mm"), u: U(-3, "kg/mol"), v: 31.4, p: 3 }],
      rez: { seDa: [`${q("m")} = 42&nbsp;g`, `${q("Vg")} = 30&nbsp;L`, `${q("VM")} = 22,4&nbsp;L/mol`], si: [`${q("m")} = 0,042&nbsp;kg`], pasi: [`${q("niu")} = ${fr(q("Vg"), q("VM"))} = ${fr("30", "22,4")}&nbsp;mol ≈ 1,339&nbsp;mol`, `${q("Mm")} = ${fr(q("m"), q("niu"))} = ${fr("0,042", "1,339")}&nbsp;kg/mol ≈ ${s("31,4", -3, "kg/mol")}`], r: `${q("Mm")} ≈ 0,031&nbsp;kg/mol (apropiată de cea a oxigenului)` } },
    { id: "e7", pct: 3, tip: "prob", text: "Un recipient conține oxigen (M = 0,032&nbsp;kg/mol) la 200&nbsp;kPa și 300&nbsp;K. Energia cinetică a mișcării de translație a tuturor moleculelor este de 12,42&nbsp;kJ. Determină: a) masa oxigenului; b) volumul recipientului.",
      cer: [{ l: q("m"), u: "g", v: 106.3, p: 1.5 }, { l: q("Vg"), u: "L", v: 41.4, p: 1.5 }],
      rez: { seDa: [`${q("pg")} = 200&nbsp;kPa; ${q("Tk")} = 300&nbsp;K`, `${q("Etr")} = 12,42&nbsp;kJ`], si: [`${q("pg")} = ${s("2", 5, "Pa")}; ${q("Etr")} = 12&nbsp;420&nbsp;J`], pasi: [`a) ${q("Etr")} = ${fr("3", "2")}${q("niu")}${q("Rg")}${q("Tk")} ⇒ ${q("niu")} = ${fr(`2${q("Etr")}`, `3${q("Rg")}${q("Tk")}`)} = ${fr("24&nbsp;840", "7479")}&nbsp;mol ≈ 3,32&nbsp;mol; ${q("m")} = 3,32 × 32&nbsp;g ≈ 106&nbsp;g`, `b) ${q("Etr")} = ${fr("3", "2")}${q("pg")}${q("Vg")} ⇒ ${q("Vg")} = ${fr(`2${q("Etr")}`, `3${q("pg")}`)} = ${fr("24&nbsp;840", `6${p10(5)}`)}&nbsp;m³ = 0,0414&nbsp;m³`], r: `${q("m")} ≈ 106&nbsp;g; ${q("Vg")} ≈ 41,4&nbsp;L` } },
    { id: "e8", pct: 4, tip: "prob", text: "Două recipiente sunt legate printr-un tub cu robinet. Unul conține 1&nbsp;kmol de hidrogen (M = 0,002&nbsp;kg/mol) la 4&nbsp;MPa și 300&nbsp;K, celălalt este vidat. După deschiderea robinetului presiunea a devenit 2&nbsp;MPa, iar temperatura 270&nbsp;K. Determină: a) volumul primului recipient; b) densitatea hidrogenului înainte de deschiderea robinetului; c) volumul celui de-al doilea recipient; d) raportul vitezelor termice înainte și după deschidere.",
      cer: [{ l: sb("V", "1"), u: "m³", v: 0.623, p: 1 }, { l: q("rhoG"), u: "kg/m³", v: 3.21, p: 1 }, { l: sb("V", "2"), u: "m³", v: 0.499, p: 1 }, { l: "n", u: "", v: 1.054, p: 1 }],
      rez: { seDa: [`${q("niu")} = 1&nbsp;kmol; ${sb("p", "1")} = 4&nbsp;MPa; ${sb("T", "1")} = 300&nbsp;K`, `${sb("p", "2")} = 2&nbsp;MPa; ${sb("T", "2")} = 270&nbsp;K`], si: [`${q("niu")} = 1000&nbsp;mol; ${sb("p", "1")} = ${s("4", 6, "Pa")}; ${sb("p", "2")} = ${s("2", 6, "Pa")}; ${q("m")} = 2&nbsp;kg`], pasi: [`a) ${sb("V", "1")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "1")}`, sb("p", "1"))} = ${fr("1000 × 8,31 × 300", `4${p10(6)}`)}&nbsp;m³ ≈ 0,623&nbsp;m³`, `b) ${q("rhoG")} = ${fr(q("m"), sb("V", "1"))} = ${fr("2", "0,623")}&nbsp;kg/m³ ≈ 3,21&nbsp;kg/m³`, `c) ${sb("V", "1")} + ${sb("V", "2")} = ${fr(`${q("niu")}${q("Rg")}${sb("T", "2")}`, sb("p", "2"))} ≈ 1,122&nbsp;m³ ⇒ ${sb("V", "2")} ≈ 0,499&nbsp;m³`, `d) ${fr(sb("υ", "T1"), sb("υ", "T2"))} = ${rad(fr(sb("T", "1"), sb("T", "2")))} = ${rad(fr("300", "270"))} ≈ 1,054`], r: `${sb("V", "1")} ≈ 0,62&nbsp;m³; ${q("rhoG")} ≈ 3,2&nbsp;kg/m³; ${sb("V", "2")} ≈ 0,50&nbsp;m³; raportul ≈ 1,05` } }
  ]
};
})();
