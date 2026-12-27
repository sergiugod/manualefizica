/* Capitolul II. Interacțiuni prin câmpuri (clasa a IX-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără „accelerație”: g este intensitatea câmpului gravitațional la suprafața Pământului (N/kg).
   Numerele foarte mari și foarte mici se scriu cu puteri ale lui 10. În probleme, unitatea „·10<sup>n</sup> N” cere mantisa
   (se acceptă și valoarea întreagă, de exemplu 3,6·10^4 sau 36000).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 6,67·10⁻¹¹ N
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const F12 = q("F", "<i>F</i><sub>12</sub>"), F21 = q("F", "<i>F</i><sub>21</sub>");
const GAM = s("6,67", -11, "N·m²/kg²"), KC = s("9", 9, "N·m²/C²"), MU0 = `4π${p10(-7)}&nbsp;N/A²`, EL = s("1,6", -19, "C");
const pa = (x) => `(${x})<sup>2</sup>`;

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "Mărul cade spre Pământ, Luna se rotește în jurul Pământului, iar Pământul în jurul Soarelui. Newton a înțeles că toate aceste mișcări au aceeași cauză: corpurile se atrag unele pe altele. Afli de ce depinde forța de atracție și de ce nu o simțim între obiectele din jur.",
  invata: [
    { t: "fig", id: "foto-mar", foto: "img/t21-mar.webp", alt: "Un măr roșu care cade într-o livadă, iar pe cer se vede Luna", cap: "Mărul cade, iar Luna rămâne pe orbită: ambele sunt atrase de Pământ. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 39.4, y: 43.7, t: "Mărul", d: "Nu numai Pământul atrage mărul: și mărul atrage Pământul, cu o forță la fel de mare. Mișcarea Pământului nu se observă, fiindcă masa lui este uriașă.", k: ["mar"] },
        { x: 29.8, y: 68.8, t: "Forța de greutate G", d: "Este forța de atracție universală cu care Pământul atrage mărul. Ea este orientată spre centrul Pământului, adică vertical în jos.", k: ["g"] },
        { x: 88.5, y: 13.5, t: "Luna", d: "Este atrasă și ea de Pământ. Nu cade pe Pământ, deoarece se mișcă repede pe orbită: atracția îi curbează mereu drumul.", k: ["luna"] }
      ] },
    { t: "p", h: `Orice corp care are masă atrage orice alt corp care are masă. Atracția dintre două mere de pe masă există, dar este atât de mică încât nu o observăm. Când unul dintre corpuri este foarte masiv, ca Pământul sau Soarele, atracția devine importantă: ea ține atmosfera lângă Pământ, Luna pe orbită și planetele în jurul Soarelui. Această interacțiune se numește <span class="gl" data-d="Atracția reciprocă a tuturor corpurilor care au masă.">atracție universală</span> (gravitațională).` },
    { t: "fig", id: "newton", foto: "img/t21-spatiu.webp", alt: "Pământul și Luna pe fundalul cerului, cu forțele de atracție", cap: "Pământul și Luna se atrag cu forțe egale în modul și opuse ca sens. Mărimile și distanța nu sunt la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13.4, y: 26.5, t: `Corpul cu masa ${q("m1")}`, d: "Primul corp. Forța cu care el este atras este aplicată lui și este orientată spre al doilea corp.", k: ["c1"] },
        { x: 86.3, y: 35.7, t: `Corpul cu masa ${q("m2")}`, d: "Al doilea corp este atras spre primul cu o forță de același modul.", k: ["c2"] },
        { x: 59.5, y: 81.0, t: `Distanța ${q("r")}`, d: "Se măsoară între centrele corpurilor (pentru corpuri sferice sau foarte mici față de distanța dintre ele).", k: ["r"] },
        { x: 50.2, y: 38.4, t: `Forțele ${F12} și ${F21}`, d: "Sunt egale în modul, au sensuri opuse, sunt orientate pe dreapta care unește centrele și sunt aplicate unor corpuri diferite.", k: ["f"] }
      ] },
    { t: "def", titlu: "Legea atracției universale", h: `<p>Două corpuri punctiforme se atrag cu o forță <b>direct proporțională cu produsul maselor</b> lor și <b>invers proporțională cu pătratul distanței</b> dintre ele.</p><p>Legea este valabilă pentru corpurile ale căror dimensiuni sunt mici în comparație cu distanța dintre ele și pentru corpurile sferice; atunci ${q("r")} este distanța dintre centre.</p>` },
    { t: "fbox", titlu: "legii atracției universale", f: `${q("F")} = ${q("gam")} · ${fr(`${q("m1")} · ${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, q: ["F", "gam", "m1", "m2", "r"],
      forme: { m1: `${q("m1")} = ${fr(`${q("F")} · ${q("r")}<sup>2</sup>`, `${q("gam")} · ${q("m2")}`)}`, r: `${q("r")} = ${rad(fr(`${q("gam")} · ${q("m1")} · ${q("m2")}`, q("F")))}` },
      nota: `Constanta atracției universale: ${q("gam")} = ${GAM}.` },
    { t: "p", h: `Constanta ${q("gam")} arată că două corpuri de câte 1&nbsp;kg, aflate la 1&nbsp;m unul de altul, se atrag cu o forță de numai ${s("6,67", -11, "N")}. De aceea atracția dintre obiectele obișnuite nu se observă. Dacă distanța crește de 2 ori, forța scade de 2<sup>2</sup> = 4 ori; dacă distanța crește de 3 ori, forța scade de 9 ori.` },
    { t: "stop", q: "Distanța dintre două corpuri s-a mărit de 2 ori. Cum s-a schimbat forța de atracție dintre ele?",
      opt: ["A scăzut de 2 ori", "A scăzut de 4 ori", "Nu s-a schimbat", "A crescut de 4 ori"], c: 1,
      ex: "Forța este invers proporțională cu pătratul distanței: 2<sup>2</sup> = 4, deci forța scade de 4 ori.",
      indiciu: "În formulă distanța apare la pătrat, la numitor." },
    { t: "fig", id: "cavendish", foto: "img/t21-balanta.webp", alt: "O balanță de torsiune cu două bile mici și două sfere mari de plumb", cap: "Balanța de torsiune folosită de Cavendish. În colț, aceeași balanță văzută de sus; rotirea tijei este mult mărită. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 33.1, t: "Firul subțire", d: "Tija cu bilele mici atârnă de un fir foarte subțire, care se răsucește chiar și sub acțiunea unor forțe foarte mici.", k: ["fir"] },
        { x: 32.4, y: 78.0, t: "Bilele mici", d: "Sunt fixate la capetele unei tije ușoare.", k: ["tija"] },
        { x: 14.9, y: 58.2, t: "Bilele mari de plumb", d: "Una stă în fața tijei, iar cealaltă în spatele ei. Ele atrag bilele mici în sensuri opuse, de aceea tija se rotește puțin, iar firul se răsucește.", k: ["mari", "f"] },
        { x: 55.4, y: 60.2, t: "Oglinda și raza de lumină", d: "Oglinda fixată pe fir întoarce raza de lumină. Deplasarea razei pe un ecran îndepărtat arată unghiul foarte mic de răsucire.", k: ["oglinda"] }
      ] },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Isaac Newton · Godfrey Kneller, 1689", titlu: "Isaac Newton (1642–1727) și Henry Cavendish (1731–1810)", h: "Newton a formulat legea atracției universale în 1687. Valoarea constantei γ a fost măsurată abia în 1798 de Cavendish, cu balanța de torsiune. Cunoscând γ, oamenii de știință au putut calcula masa Pământului, de aceea experimentul lui Cavendish este numit și „cântărirea Pământului”." },
    { t: "sim", nume: "gravitatie" },
    { t: "exemplu", enunt: "Doi elevi, cu masele de 50&nbsp;kg și 60&nbsp;kg, stau la distanța de 1&nbsp;m unul de altul. Cu ce forță se atrag?",
      seDa: [`${q("m1")} = 50&nbsp;kg`, `${q("m2")} = 60&nbsp;kg`, `${q("r")} = 1&nbsp;m`, `${q("gam")} = ${GAM}`], si: ["datele sunt în SI"],
      pasi: [`${q("F")} = ${q("gam")} · ${fr(`${q("m1")} · ${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6,67${p10(-11)} × ${fr("50 × 60", "1<sup>2</sup>")}&nbsp;N ≈ ${s("2", -7, "N")}`],
      r: `${q("F")} ≈ ${s("2", -7, "N")}: o forță de peste o sută de ori mai mică decât greutatea unei furnici.` },
    { t: "exemplu", enunt: "Determină masa Pământului, știind că la suprafața lui g = 9,8&nbsp;N/kg, iar raza Pământului este 6400&nbsp;km.",
      seDa: [`${q("g")} = 9,8&nbsp;N/kg`, `${q("R")} = 6400&nbsp;km`, `${q("gam")} = ${GAM}`], si: [`${q("R")} = ${s("6,4", 6, "m")}`],
      pasi: [`Corpul de masă ${q("m")} de la suprafață este atras cu forța ${q("m")}${q("g")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("R")}<sup>2</sup>`)}, de unde ${q("M")} = ${fr(`${q("g")}${q("R")}<sup>2</sup>`, q("gam"))}`, `${q("M")} = ${fr(`9,8 × ${pa(`6,4${p10(6)}`)}`, `6,67${p10(-11)}`)}&nbsp;kg ≈ ${s("6", 24, "kg")}`],
      r: `${q("M")} ≈ ${s("6", 24, "kg")}` },
    { t: "ext", titlu: "Pentru curioși", h: "Mareele sunt produse de atracția Lunii: apa oceanului din partea dinspre Lună este atrasă mai puternic decât Pământul în ansamblu, iar nivelul apei crește și scade de două ori pe zi. Soarele produce și el maree, dar de aproximativ două ori mai mici." },
    { t: "fig", id: "foto-maree", foto: "img/t21-maree.webp", alt: "Un port la flux, cu bărcile pe apă, și la reflux, cu bărcile pe nisip", cap: "Același port la flux și la reflux: nivelul apei se schimbă din cauza atracției Lunii. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13.4, y: 79.4, t: "Fluxul", d: "Nivelul apei este ridicat, iar bărcile plutesc lângă marginea cheiului.", k: ["flux"] },
        { x: 81.8, y: 71.4, t: "Refluxul", d: "Apa s-a retras, iar bărcile stau pe fundul nisipos. De obicei, după aproximativ 6 ore nivelul crește din nou.", k: ["reflux"] },
        { x: 94.0, y: 55.6, t: "Diferența de nivel", d: "Algele de pe zid arată până unde ajunge apa la flux. În unele locuri de pe Pământ diferența depășește 10&nbsp;m.", k: ["dif"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Toate corpurile care au masă se atrag. Forța de atracție universală ${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)} crește odată cu masele corpurilor și scade cu pătratul distanței dintre ele.</p><p>Forțele cu care se atrag două corpuri sunt egale în modul și opuse ca sens. Constanta atracției universale este foarte mică: ${q("gam")} = ${GAM}.</p>` },
    { t: "marimi", lista: ["F", "gam", "m1", "m2", "r"] },
    { t: "concepte", lista: ["atracție universală", "legea atracției universale", "constanta atracției universale", "balanța de torsiune", "distanța dintre centre"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Între ce corpuri acționează forța de atracție universală?",
      opt: ["Doar între planete și stele", "Între oricare două corpuri care au masă", "Doar între corpurile electrizate", "Doar între Pământ și corpurile de pe el"], c: 1,
      ex: "Atracția este universală: o au toate corpurile care au masă, de la mere până la galaxii." },
    { id: "q2", tip: "unic", text: "Distanța dintre două corpuri s-a mărit de 3 ori. Cum s-a schimbat forța de atracție?",
      opt: ["A scăzut de 3 ori", "A scăzut de 6 ori", "A scăzut de 9 ori", "Nu s-a schimbat"], c: 2,
      ex: "Forța este invers proporțională cu pătratul distanței: 3<sup>2</sup> = 9." },
    { id: "q3", tip: "unic", text: "Masa unuia dintre corpuri s-a mărit de 2 ori, iar distanța a rămas aceeași. Cum s-a schimbat forța de atracție?",
      opt: ["A crescut de 2 ori", "A crescut de 4 ori", "A scăzut de 2 ori", "Nu s-a schimbat"], c: 0,
      ex: "Forța este direct proporțională cu produsul maselor, deci crește de 2 ori." },
    { id: "q4", tip: "af", text: "Pământul atrage un măr cu o forță mai mare decât forța cu care mărul atrage Pământul.", c: false,
      ex: "Fals. Forțele sunt egale în modul. Mărul cade spre Pământ, iar mișcarea Pământului nu se observă, pentru că masa lui este uriașă." },
    { id: "q5", tip: "mult", text: `Bifează afirmațiile corecte despre forțele ${F12} și ${F21} cu care se atrag două corpuri.`,
      opt: ["Sunt egale în modul", "Au același sens", "Sunt orientate pe dreapta care unește centrele corpurilor", "Sunt aplicate aceluiași corp"], c: [0, 2],
      ex: "Forțele sunt egale în modul, au sensuri opuse, sunt orientate pe dreapta care unește centrele și sunt aplicate unor corpuri diferite." },
    { id: "q6", tip: "comp", text: `Constanta atracției universale este ${q("gam")} = ___ ${p10(-11)} N·m²/kg² (scrie numărul cu două zecimale).`, num: true, c: [6.67],
      ex: `${q("gam")} = ${GAM}.` },
    { id: "q7", tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Constanta atracției universale ${q("gam")}`, `Forța ${q("F")}`, `Masa ${q("m")}`, `Distanța ${q("r")}`], dr: ["m", "N", "kg", "N·m²/kg²"], c: [3, 1, 2, 0] },
    { id: "q8", tip: "af", text: "Cavendish a măsurat valoarea constantei atracției universale cu o balanță de torsiune.", c: true,
      ex: "Adevărat. Experimentul a avut loc în 1798." },
    { id: "q9", tip: "unic", text: "De ce nu observăm atracția dintre doi colegi de bancă?",
      opt: ["Pentru că oamenii nu au masă suficientă ca să se atragă deloc", "Pentru că forța de atracție este foarte mică", "Pentru că aerul anulează atracția", "Pentru că atracția există doar în cosmos"], c: 1,
      ex: "Atracția există, dar pentru mase de zeci de kilograme este de ordinul a 10<sup>−7</sup>&nbsp;N, mult mai mică decât forța de frecare cu podeaua." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Două bile de fier, de câte 10&nbsp;kg fiecare, se află la distanța de 0,5&nbsp;m una de alta. Determină forța de atracție dintre ele.",
      cer: [{ l: q("F"), u: U(-8, "N"), v: 2.668 }],
      indiciu: "Aplică legea atracției universale; distanța se ridică la pătrat.",
      rez: { seDa: [`${q("m1")} = ${q("m2")} = 10&nbsp;kg`, `${q("r")} = 0,5&nbsp;m`, `${q("gam")} = ${GAM}`], si: ["datele sunt în SI"],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6,67${p10(-11)} × ${fr("10 × 10", "0,5<sup>2</sup>")}&nbsp;N ≈ ${s("2,67", -8, "N")}`], r: `${q("F")} ≈ ${s("2,67", -8, "N")}` } },
    { id: "p2", nivel: 1, text: "Două nave cu masele de câte 10 000&nbsp;t se află la distanța de 100&nbsp;m una de alta. Cu ce forță se atrag?",
      cer: [{ l: q("F"), u: "N", v: 0.667 }],
      indiciu: "Transformă tonele în kilograme: 1&nbsp;t = 1000&nbsp;kg.",
      rez: { seDa: [`${q("m1")} = ${q("m2")} = 10 000&nbsp;t`, `${q("r")} = 100&nbsp;m`, `${q("gam")} = ${GAM}`], si: [`${q("m1")} = ${q("m2")} = ${s("1", 7, "kg")}`],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6,67${p10(-11)} × ${fr(`10<sup>7</sup> × 10<sup>7</sup>`, "100<sup>2</sup>")}&nbsp;N = 0,667&nbsp;N`], r: `${q("F")} ≈ 0,67&nbsp;N` } },
    { id: "p3", nivel: 2, text: `Determină forța cu care Pământul atrage Luna. Masa Pământului este ${s("6", 24, "kg")}, masa Lunii ${s("7,35", 22, "kg")}, iar distanța dintre centrele lor ${s("3,84", 8, "m")}.`,
      cer: [{ l: q("F"), u: U(20, "N"), v: 1.995 }],
      indiciu: "Calculează separat produsul maselor și pătratul distanței.",
      rez: { seDa: [`${q("M")} = ${s("6", 24, "kg")}`, `${q("m")} = ${s("7,35", 22, "kg")}`, `${q("r")} = ${s("3,84", 8, "m")}`], si: ["datele sunt în SI"],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)}`, `${q("F")} = 6,67${p10(-11)} × ${fr(`6${p10(24)} × 7,35${p10(22)}`, pa(`3,84${p10(8)}`))}&nbsp;N ≈ ${s("2", 20, "N")}`], r: `${q("F")} ≈ ${s("2", 20, "N")}` } },
    { id: "p4", nivel: 2, text: `Două corpuri cu masele de 120&nbsp;kg și 50&nbsp;kg se atrag cu forța de ${s("1", -7, "N")}. La ce distanță se află unul de altul?`,
      cer: [{ l: q("r"), u: "m", v: 2 }],
      indiciu: "Exprimă r din legea atracției universale și extrage rădăcina pătrată.",
      rez: { seDa: [`${q("m1")} = 120&nbsp;kg`, `${q("m2")} = 50&nbsp;kg`, `${q("F")} = ${s("1", -7, "N")}`], si: ["datele sunt în SI"],
        pasi: [`${q("r")} = ${rad(fr(`${q("gam")}${q("m1")}${q("m2")}`, q("F")))}`, `${q("r")} = ${rad(fr(`6,67${p10(-11)} × 120 × 50`, `10<sup>−7</sup>`))}&nbsp;m = ${rad("4,0")}&nbsp;m = 2&nbsp;m`], r: `${q("r")} ≈ 2&nbsp;m` } },
    { id: "p5", nivel: 2, text: "Masa unuia dintre corpuri s-a mărit de 2 ori, iar distanța dintre corpuri s-a micșorat de 2 ori. De câte ori a crescut forța de atracție?",
      cer: [{ l: `${q("F")}′ : ${q("F")}`, u: "ori", v: 8 }],
      indiciu: "Masa dublă dublează forța; distanța de 2 ori mai mică mărește forța de 2<sup>2</sup> ori.",
      rez: { seDa: [`${q("m1")}′ = 2${q("m1")}`, `${q("r")}′ = ${fr(q("r"), "2")}`], si: ["nu este nevoie de transformări"],
        pasi: [`${q("F")}′ = ${q("gam")}${fr(`2${q("m1")}${q("m2")}`, `(${q("r")}/2)<sup>2</sup>`)} = 8 · ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)} = 8${q("F")}`], r: "forța crește de 8 ori" } },
    { id: "p6", nivel: 3, text: `Masa Lunii este de 81 de ori mai mică decât masa Pământului, iar distanța dintre centrele lor este ${s("3,84", 8, "m")}. În ce punct de pe dreapta Pământ–Lună un corp este atras la fel de puternic de ambele corpuri? Determină distanța până la centrul Pământului și până la centrul Lunii.`,
      cer: [{ l: `până la Pământ`, u: U(8, "m"), v: 3.456 }, { l: `până la Lună`, u: U(7, "m"), v: 3.84 }],
      indiciu: "Egalează forțele: M/x² = m/(d − x)². Extrage rădăcina pătrată din ambele părți.",
      rez: { seDa: [`${q("M")} = 81${q("m")}`, `d = ${s("3,84", 8, "m")}`], si: ["datele sunt în SI"],
        pasi: [`${q("gam")}${fr(`${q("M")}m<sub>c</sub>`, "x<sup>2</sup>")} = ${q("gam")}${fr(`${q("m")}m<sub>c</sub>`, "(d − x)<sup>2</sup>")} &nbsp;⇒&nbsp; ${fr("x", "d − x")} = ${rad(fr(q("M"), q("m")))} = 9`, `x = 9(d − x), de unde x = ${fr("9d", "10")} = 0,9 × 3,84${p10(8)}&nbsp;m = ${s("3,456", 8, "m")}`, `d − x = 0,1 × 3,84${p10(8)}&nbsp;m = ${s("3,84", 7, "m")}`], r: `${s("3,46", 8, "m")} de la Pământ; ${s("3,84", 7, "m")} de la Lună` } }
  ]
};

/* ===================== 2.2 ===================== */
const PLT = [["Mercur", "0,39", "0,24", "telurică"], ["Venus", "0,72", "0,62", "telurică"], ["Pământul", "1", "1", "telurică"], ["Marte", "1,52", "1,88", "telurică"], ["Jupiter", "5,2", "11,86", "gigantă"], ["Saturn", "9,5", "29,5", "gigantă"], ["Uranus", "19,2", "84", "gigantă"], ["Neptun", "30", "165", "gigantă"]];
T["2-2"] = {
  intro: "Pământul este una dintre cele opt planete care se rotesc în jurul Soarelui. Afli din ce corpuri este format Sistemul solar, cum se grupează planetele și ce forță le ține pe orbite.",
  invata: [
    { t: "p", h: `<span class="gl" data-d="Soarele și toate corpurile cerești care se mișcă în jurul lui.">Sistemul solar</span> este format din Soare, opt planete mari cu sateliții lor, câteva planete pitice, un număr mare de asteroizi, comete, corpuri meteorice, praf și gaz cosmic. În ordinea depărtării de Soare, planetele sunt: <b>Mercur, Venus, Pământul, Marte, Jupiter, Saturn, Uranus, Neptun</b>.` },
    { t: "fig", id: "sistemSolar", foto: "img/t22-sistem.webp", alt: "Soarele și cele opt planete pe orbitele lor", cap: "Soarele și planetele, în ordinea depărtării de Soare. Distanțele și dimensiunile nu sunt la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 4.5, y: 39.7, t: "Soarele", d: "Corpul central și cel mai mare din sistem: masa lui este de aproximativ 333 000 de ori mai mare decât masa Pământului, iar diametrul de 109 ori mai mare.", k: ["soare"] },
        { x: 29.8, y: 74.1, t: "Planetele telurice", d: "Mercur, Venus, Pământul și Marte: planete relativ mici, cu suprafață solidă.", k: ["tel"] },
        { x: 47.6, y: 71.4, t: "Centura de asteroizi", d: "Majoritatea asteroizilor se mișcă între orbitele lui Marte și Jupiter.", k: ["ast"] },
        { x: 75.1, y: 74.1, t: "Planetele gigante", d: "Jupiter, Saturn, Uranus și Neptun: planete foarte mari, formate în principal din gaze, cu mulți sateliți și cu inele.", k: ["gig"] }
      ] },
    { t: "p", h: "Toate planetele se mișcă în jurul Soarelui în <b>același sens</b>, pe orbite aproape circulare, aflate aproape în același plan. Ce le ține pe orbite? Atracția gravitațională a Soarelui: fără ea, fiecare planetă ar zbura în linie dreaptă în spațiu." },
    { t: "def", titlu: "Unitatea astronomică", h: `<p>Distanțele din Sistemul solar se exprimă comod în <b>unități astronomice</b>. O unitate astronomică este egală cu distanța medie de la Pământ până la Soare:</p><p>1&nbsp;u.a. = 150 000 000&nbsp;km = ${s("1,5", 11, "m")}.</p>` },
    { t: "p", h: `<div style="overflow-x:auto"><table class="tab mt"><thead><tr><th>Planeta</th><th>Distanța medie până la Soare, u.a.</th><th>Perioada de revoluție, ani tereștri</th><th>Grupul</th></tr></thead><tbody>${PLT.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>` },
    { t: "def", titlu: "Grupurile de planete", h: "<p><b>Planetele telurice</b> (grupul terestru): Mercur, Venus, Pământul, Marte. Sunt mici, au suprafață solidă și puțini sateliți.</p><p><b>Planetele gigante</b>: Jupiter, Saturn, Uranus, Neptun. Sunt foarte mari, formate mai ales din gaze, au mulți sateliți și inele. Jupiter este cea mai mare planetă, iar Saturn are inelele vizibile chiar și cu un telescop mic.</p>" },
    { t: "sim", nume: "sistemSolar" },
    { t: "stop", q: "Care planetă face o rotație completă în jurul Soarelui în cel mai scurt timp?",
      opt: ["Pământul", "Mercur", "Jupiter", "Neptun"], c: 1,
      ex: "Mercur este cea mai apropiată planetă de Soare și are cea mai scurtă orbită: anul pe Mercur durează doar 0,24 ani tereștri (aproximativ 88 de zile).",
      indiciu: "Cu cât planeta este mai aproape de Soare, cu atât anul ei este mai scurt." },
    { t: "p", h: "Soarele este o stea: o sferă uriașă de gaz fierbinte, cu temperatura la suprafață de aproximativ 6000&nbsp;°C. Pe suprafața lui apar <b>pete solare</b>, cu aproximativ 2000&nbsp;°C mai reci. Numărul petelor crește și scade periodic, în medie o dată la 11 ani: acesta este <b>ciclul solar</b>. Activitatea Soarelui influențează direct viața de pe Pământ." },
    { t: "fig", id: "foto-pete", foto: "img/t22-pete.webp", alt: "Discul Soarelui cu două grupuri de pete întunecate", cap: "Petele solare, văzute cu un telescop dotat cu filtru special. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 33.1, t: "Un grup de pete", d: "Petele apar de obicei în grupuri. Numărul lor crește și scade periodic, în medie o dată la 11 ani.", k: ["grup"] },
        { x: 49.1, y: 74.1, t: "O pată solară", d: "Pare întunecată fiindcă este cu aproximativ 2000&nbsp;°C mai rece decât suprafața din jur. În centru este cea mai rece, iar marginea ei este mai deschisă.", k: ["pata"] },
        { x: 64.0, y: 58.2, t: "Pământul, la aceeași scară", d: "Punctul albastru arată cât de mic este Pământul față de Soare. O pată mare poate fi de câteva ori mai lată decât planeta noastră. <b>Atenție:</b> nu privi niciodată Soarele direct sau printr-un instrument fără filtru special!", k: ["pam"] }
      ] },
    { t: "def", titlu: "Asteroizii, cometele și meteoriții", h: "<p><b>Asteroizii</b> sunt corpuri stâncoase mici, fără atmosferă și fără formă regulată. Cel mai mare, Ceres, are diametrul de aproximativ 1000&nbsp;km.</p><p><b>Cometele</b> sunt corpuri de gheață și praf care se mișcă pe orbite foarte alungite. Când se apropie de Soare, ele se încălzesc și formează un cap și o coadă orientată <b>dinspre Soare</b>.</p><p><b>Meteoriții</b> sunt fragmente de corpuri cerești care ajung pe suprafața Pământului. Cei foarte mari formează cratere: craterul din Arizona (SUA) are diametrul de 1200&nbsp;m.</p>" },
    { t: "fig", id: "foto-asteroid", foto: "img/t22-asteroid.webp", alt: "Un asteroid cenușiu acoperit de cratere, pe fundalul cerului negru", cap: "Un asteroid: un corp stâncos mic, fără formă regulată. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 43.7, t: "Forma neregulată", d: "Asteroidul are masă mică, de aceea atracția gravitațională proprie este prea slabă ca să-i dea forma unei sfere, ca la planete.", k: ["fo"] },
        { x: 42.3, y: 39.7, t: "Craterele", d: "Sunt urmele ciocnirilor cu alte corpuri. Fără atmosferă, vânt și ploi, ele se păstrează milioane de ani.", k: ["cr"] },
        { x: 86.3, y: 71.4, t: "Alți asteroizi", d: "Distanțele dintre asteroizi sunt foarte mari, de aceea navele spațiale trec prin centura de asteroizi fără să se ciocnească de ei.", k: ["alti"] },
        { x: 14.9, y: 29.1, t: "Lumina Soarelui", d: "Asteroizii nu produc lumină: îi vedem numai pentru că reflectă lumina Soarelui.", k: ["lum"] }
      ] },
    { t: "fig", id: "foto-cometa", foto: "img/t22-cometa.webp", alt: "O cometă strălucitoare cu două cozi, deasupra dealurilor, după apus", cap: "O cometă după apusul Soarelui. Cozile ei sunt orientate în partea opusă Soarelui. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 26.8, y: 59.5, t: "Capul cometei", d: "În interior se află nucleul din gheață și praf. Încălzit de Soare, el se înconjoară cu un nor de gaz și praf.", k: ["cap"] },
        { x: 38.7, y: 33.1, t: "Coada de gaz", d: "Este dreaptă, albăstruie și orientată exact în partea opusă Soarelui.", k: ["gaz"] },
        { x: 56.5, y: 43.7, t: "Coada de praf", d: "Este mai lată și puțin curbată, fiindcă firele de praf rămân treptat în urma cometei.", k: ["praf"] },
        { x: 29.8, y: 80.7, t: "Direcția spre Soare", d: "Soarele a apus, dar strălucirea de la orizont arată unde se află. Compară cu direcția cozilor.", k: ["soare"] }
      ] },
    { t: "fig", id: "foto-crater", foto: "img/t22-crater.webp", alt: "Un crater mare în deșert, văzut din avion", cap: "Craterul din Arizona (SUA), format la căderea unui meteorit. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 43.7, t: "Diametrul", d: "Aproximativ 1200&nbsp;m: un pieton l-ar traversa, pe la fund, în aproximativ un sfert de oră.", k: ["d"] },
        { x: 75.1, y: 22.5, t: "Marginea ridicată", d: "Rocile aruncate de explozie s-au adunat în jurul gropii și au format o margine mai înaltă decât câmpia.", k: ["mar"] },
        { x: 40.6, y: 10.6, t: "Clădirile", d: "Un centru pentru vizitatori. Compară-l cu craterul, ca să-ți imaginezi cât este de mare.", k: ["cl"] },
        { x: 50.0, y: 62.2, t: "Fundul craterului", d: "Se află cu aproximativ 170&nbsp;m sub nivelul marginii. Craterul s-a format acum aproximativ 50 000 de ani.", k: ["fund"] }
      ] },
    { t: "exemplu", enunt: "În cât timp ajunge lumina de la Soare până la Pământ? Viteza luminii este c = 300 000&nbsp;km/s.",
      seDa: [`${q("r")} = 1&nbsp;u.a. = 150 000 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: [`${q("r")} = ${s("1,5", 11, "m")}`, `${q("c")} = ${s("3", 8, "m/s")}`],
      pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`1,5${p10(11)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = 500&nbsp;s`], r: `${q("t")} = 500&nbsp;s ≈ 8,3&nbsp;min` },
    { t: "exemplu", enunt: `Determină forța cu care Soarele atrage Pământul. Masa Soarelui este ${s("2", 30, "kg")}, masa Pământului ${s("6", 24, "kg")}.`,
      seDa: [`${q("M")} = ${s("2", 30, "kg")}`, `${q("m")} = ${s("6", 24, "kg")}`, `${q("r")} = 1&nbsp;u.a.`], si: [`${q("r")} = ${s("1,5", 11, "m")}`],
      pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`2${p10(30)} × 6${p10(24)}`, pa(`1,5${p10(11)}`))}&nbsp;N ≈ ${s("3,6", 22, "N")}`], r: `${q("F")} ≈ ${s("3,6", 22, "N")}` },
    { t: "ext", titlu: "Pentru curioși", h: "Până în anul 2006, Pluton era considerat a noua planetă. Astronomii au descoperit însă multe corpuri asemănătoare la marginea Sistemului solar, iar Pluton a fost trecut în categoria planetelor pitice, alături de Ceres." },
    { t: "ret", titlu: "Reține", h: "<p>Sistemul solar este format din Soare, opt planete cu sateliții lor, planete pitice, asteroizi, comete și meteoriți. Planetele se împart în telurice (Mercur, Venus, Pământul, Marte) și gigante (Jupiter, Saturn, Uranus, Neptun).</p><p>Atracția gravitațională a Soarelui ține planetele pe orbite. Distanțele se măsoară în unități astronomice: 1&nbsp;u.a. = 150 000 000&nbsp;km.</p>" },
    { t: "marimi", lista: ["F", "M", "r", "c"] },
    { t: "concepte", lista: ["sistemul solar", "unitate astronomică", "planetele telurice", "planetele gigante", "asteroizii", "cometele", "meteoriții", "ciclul solar"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Câte planete mari are Sistemul solar?", opt: ["7", "8", "9", "10"], c: 1, ex: "Opt: Mercur, Venus, Pământul, Marte, Jupiter, Saturn, Uranus, Neptun." },
    { id: "q2", tip: "unic", text: "Care este planeta cea mai apropiată de Soare?", opt: ["Venus", "Pământul", "Mercur", "Marte"], c: 2, ex: "Mercur, la aproximativ 0,39&nbsp;u.a. de Soare." },
    { id: "q3", tip: "mult", text: "Bifează planetele gigante.", opt: ["Jupiter", "Marte", "Saturn", "Venus", "Neptun"], c: [0, 2, 4],
      ex: "Planetele gigante sunt Jupiter, Saturn, Uranus și Neptun. Marte și Venus sunt telurice." },
    { id: "q4", tip: "af", text: "Toate planetele se mișcă în jurul Soarelui în același sens.", c: true, ex: "Adevărat: privite de deasupra Polului Nord al Pământului, ele se mișcă în sens invers acelor de ceasornic." },
    { id: "q5", tip: "comp", text: "1&nbsp;u.a. = ___ milioane de kilometri", num: true, c: [150], ex: "1&nbsp;u.a. = 150 000 000&nbsp;km = 150 de milioane de kilometri." },
    { id: "q6", tip: "unic", text: "Unde se mișcă majoritatea asteroizilor?",
      opt: ["Între Soare și Mercur", "Între orbitele lui Marte și Jupiter", "Între Pământ și Lună", "Dincolo de Neptun"], c: 1, ex: "Majoritatea asteroizilor formează centura dintre orbitele lui Marte și Jupiter." },
    { id: "q7", tip: "af", text: "Coada unei comete este orientată spre Soare.", c: false, ex: "Fals. Coada este orientată dinspre Soare, adică în partea opusă lui." },
    { id: "q8", tip: "unic", text: "Ce forță ține planetele pe orbitele lor?",
      opt: ["Forța de frecare", "Atracția gravitațională a Soarelui", "Forța elastică", "Forța magnetică a Pământului"], c: 1, ex: "Soarele atrage planetele; fără această forță ele s-ar mișca rectiliniu și ar părăsi Sistemul solar." },
    { id: "q9", tip: "pot", text: "Potrivește fiecare planetă cu trăsătura ei.",
      st: ["Jupiter", "Mercur", "Saturn", "Venus"], dr: ["cea mai apropiată de Soare", "cea mai mare planetă", "cea mai apropiată de Pământ", "inele vizibile cu un telescop mic"], c: [1, 0, 3, 2] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Jupiter se află la 5,2&nbsp;u.a. de Soare. Exprimă această distanță în kilometri.",
      cer: [{ l: q("r"), u: U(8, "km"), v: 7.8 }],
      indiciu: "1&nbsp;u.a. = 150 000 000&nbsp;km.",
      rez: { seDa: [`${q("r")} = 5,2&nbsp;u.a.`], si: [`1&nbsp;u.a. = ${s("1,5", 8, "km")}`], pasi: [`${q("r")} = 5,2 × 1,5${p10(8)}&nbsp;km = ${s("7,8", 8, "km")}`], r: `${q("r")} = ${s("7,8", 8, "km")} (780 de milioane de kilometri)` } },
    { id: "p2", nivel: 1, text: "Viteza luminii este 300 000&nbsp;km/s. În câte secunde ajunge lumina de la Soare la Pământ?",
      cer: [{ l: q("t"), u: "s", v: 500 }],
      indiciu: "Distanța Soare–Pământ este 1&nbsp;u.a. = 150 000 000&nbsp;km.",
      rez: { seDa: [`${q("r")} = 150 000 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["se pot folosi kilometrii: unitățile se simplifică"], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("150 000 000&nbsp;km", "300 000&nbsp;km/s")} = 500&nbsp;s`], r: `${q("t")} = 500&nbsp;s` } },
    { id: "p3", nivel: 2, text: "Neptun se află la 30&nbsp;u.a. de Soare. Exprimă distanța în metri și determină în cât timp ajunge lumina Soarelui până la Neptun.",
      cer: [{ l: q("r"), u: U(12, "m"), v: 4.5 }, { l: q("t"), u: "s", v: 15000 }],
      indiciu: `1&nbsp;u.a. = ${s("1,5", 11, "m")}; ${q("c")} = ${s("3", 8, "m/s")}.`,
      rez: { seDa: [`${q("r")} = 30&nbsp;u.a.`, `${q("c")} = ${s("3", 8, "m/s")}`], si: [`${q("r")} = 30 × 1,5${p10(11)}&nbsp;m = ${s("4,5", 12, "m")}`], pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr(`4,5${p10(12)}&nbsp;m`, `3${p10(8)}&nbsp;m/s`)} = 15 000&nbsp;s`], r: `${q("r")} = ${s("4,5", 12, "m")}; ${q("t")} = 15 000&nbsp;s ≈ 4,2&nbsp;h` } },
    { id: "p4", nivel: 2, text: `Determină forța cu care Soarele atrage planeta Marte. Masa Soarelui este ${s("2", 30, "kg")}, masa lui Marte ${s("6,4", 23, "kg")}, iar distanța medie dintre ele 1,52&nbsp;u.a.`,
      cer: [{ l: q("F"), u: U(21, "N"), v: 1.642 }],
      indiciu: `Transformă distanța în metri: 1,52 × 1,5${p10(11)}&nbsp;m.`,
      rez: { seDa: [`${q("M")} = ${s("2", 30, "kg")}`, `${q("m")} = ${s("6,4", 23, "kg")}`, `${q("r")} = 1,52&nbsp;u.a.`], si: [`${q("r")} = ${s("2,28", 11, "m")}`],
        pasi: [`${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`2${p10(30)} × 6,4${p10(23)}`, pa(`2,28${p10(11)}`))}&nbsp;N ≈ ${s("1,64", 21, "N")}`], r: `${q("F")} ≈ ${s("1,64", 21, "N")}` } },
    { id: "p5", nivel: 2, text: `Masa Pământului este ${s("6", 24, "kg")}, iar a lui Marte ${s("6,4", 23, "kg")}. Marte se află de 1,52 ori mai departe de Soare decât Pământul. De câte ori este mai mare forța cu care Soarele atrage Pământul decât forța cu care atrage planeta Marte?`,
      cer: [{ l: "raportul forțelor", u: "ori", v: 21.66 }],
      indiciu: "Scrie raportul celor două forțe: masa Soarelui și γ se simplifică.",
      rez: { seDa: [`${q("m")}<sub>P</sub> = ${s("6", 24, "kg")}`, `${q("m")}<sub>M</sub> = ${s("6,4", 23, "kg")}`, `${q("r")}<sub>M</sub> = 1,52 ${q("r")}<sub>P</sub>`], si: ["nu este nevoie de transformări"],
        pasi: [`${fr(`${q("F")}<sub>P</sub>`, `${q("F")}<sub>M</sub>`)} = ${fr(`${q("m")}<sub>P</sub>`, `${q("m")}<sub>M</sub>`)} · ${fr(`${q("r")}<sub>M</sub><sup>2</sup>`, `${q("r")}<sub>P</sub><sup>2</sup>`)}`, `${fr(`${q("F")}<sub>P</sub>`, `${q("F")}<sub>M</sub>`)} = ${fr(`6${p10(24)}`, `6,4${p10(23)}`)} × 1,52<sup>2</sup> ≈ 9,375 × 2,31 ≈ 21,7`], r: "forța este de aproximativ 21,7 ori mai mare" } },
    { id: "p6", nivel: 3, text: "Pământul parcurge orbita (un cerc cu raza de 1&nbsp;u.a.) în 365 de zile. Determină viteza Pământului pe orbită, în kilometri pe secundă.",
      cer: [{ l: q("v"), u: "km/s", v: 29.89 }],
      indiciu: "Lungimea cercului este 2πr. Transformă zilele în secunde.",
      rez: { seDa: [`${q("r")} = 1&nbsp;u.a.`, `${q("t")} = 365&nbsp;zile`], si: [`${q("r")} = ${s("1,5", 8, "km")}`, `${q("t")} = 365 × 24 × 3600&nbsp;s = 31 536 000&nbsp;s`],
        pasi: [`Lungimea orbitei: 2π${q("r")} = 2 × 3,14 × 1,5${p10(8)}&nbsp;km ≈ ${s("9,42", 8, "km")}`, `${q("v")} = ${fr(`2π${q("r")}`, q("t"))} = ${fr(`9,42${p10(8)}&nbsp;km`, "31 536 000&nbsp;s")} ≈ 29,9&nbsp;km/s`], r: `${q("v")} ≈ 30&nbsp;km/s` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "Pământul atrage mărul fără să-l atingă. Cum se transmite această acțiune? Afli ce este câmpul gravitațional, cum îl caracterizăm prin intensitate și de ce el slăbește pe măsură ce ne îndepărtăm de planetă.",
  invata: [
    { t: "p", h: `Toate corpurile din Univers se atrag, deși nu se ating. Interacțiunea are loc printr-o formă deosebită a materiei, pe care o creează în jurul său orice corp care are masă. Ea se numește <span class="gl" data-d="Forma de existență a materiei din jurul corpurilor, prin care se realizează atracția gravitațională.">câmp gravitațional</span>.` },
    { t: "fig", id: "foto-satelit", foto: "img/t23-satelit.webp", alt: "Un satelit artificial deasupra Pământului", cap: "Câmpul gravitațional al Pământului acționează și în spațiu, asupra unui satelit. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 33.1, t: "Satelitul", d: "Nu atinge Pământul și nu este legat de el, dar câmpul gravitațional acționează asupra lui și în vid.", k: ["sat"] },
        { x: 58.0, y: 45.0, t: "Forța de atracție F", d: "Este orientată spre centrul Pământului. Fără ea, satelitul s-ar îndepărta în linie dreaptă.", k: ["f"] },
        { x: 96.0, y: 22.5, t: "Mișcarea pe orbită", d: "Satelitul se mișcă foarte repede. Atracția îi curbează mereu drumul, de aceea el înconjoară Pământul și nu cade.", k: ["orb"] }
      ] },
    { t: "def", titlu: "Câmpul gravitațional", h: "<p><b>Câmpul gravitațional</b> este forma de existență a materiei din jurul tuturor corpurilor, prin intermediul căreia se realizează atracția gravitațională.</p><p>Câmpul gravitațional este <b>atotpătrunzător</b>: el pătrunde prin orice substanță și nu poate fi ecranat.</p>" },
    { t: "def", titlu: "Intensitatea câmpului gravitațional", h: `<p><b>Intensitatea câmpului gravitațional</b> ${q("Gam")} este mărimea fizică vectorială egală numeric cu forța cu care câmpul acționează asupra unui corp de probă cu masa de 1&nbsp;kg, aflat în punctul dat.</p><p>Vectorul ${q("Gam")} are sensul forței de atracție: spre corpul care creează câmpul. Unitatea în SI: [${q("Gam")}] = N/kg.</p>` },
    { t: "fbox", titlu: "intensității câmpului gravitațional (definiția)", f: `${q("Gam")} = ${fr(q("F"), q("m"))}`, q: ["Gam", "F", "m"],
      forme: { F: `${q("F")} = ${q("m")} · ${q("Gam")}`, m: `${q("m")} = ${fr(q("F"), q("Gam"))}` } },
    { t: "p", h: `Un corp de probă cu masa ${q("m")}, aflat la distanța ${q("r")} de centrul unei planete cu masa ${q("M")}, este atras cu forța ${q("F")} = ${q("gam")}${fr(`${q("M")}${q("m")}`, `${q("r")}<sup>2</sup>`)}. Împărțind forța la masa corpului de probă, obținem intensitatea câmpului creat de planetă:` },
    { t: "fbox", titlu: "intensității câmpului gravitațional al unei planete", f: `${q("Gam")} = ${q("gam")} · ${fr(q("M"), `${q("r")}<sup>2</sup>`)}`, q: ["Gam", "gam", "M", "r"],
      forme: { M: `${q("M")} = ${fr(`${q("Gam")} · ${q("r")}<sup>2</sup>`, q("gam"))}`, r: `${q("r")} = ${rad(fr(`${q("gam")} · ${q("M")}`, q("Gam")))}` },
      nota: "Intensitatea nu depinde de masa corpului de probă: depinde doar de masa planetei și de distanța până la centrul ei." },
    { t: "fig", id: "campGrav", foto: "img/t21-spatiu.webp", alt: "Pământul, liniile câmpului lui gravitațional și un satelit", cap: "Câmpul gravitațional al Pământului și un satelit aflat la înălțimea h. Mărimile nu sunt la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 11.2, y: 17.2, t: "Liniile câmpului", d: "Câmpul se reprezintă prin linii orientate radial, spre centrul planetei. Ele sunt mai dese aproape de planetă, unde câmpul este mai puternic.", k: ["linii"] },
        { x: 38.7, y: 39.7, t: "Planeta", d: `Creează câmpul gravitațional. Intensitatea câmpului depinde de masa ei ${q("M")}.`, k: ["pl"] },
        { x: 19.0, y: 66.8, t: `Raza ${q("R")}`, d: "Raza planetei. Pentru Pământ R ≈ 6400&nbsp;km.", k: ["R"] },
        { x: 51.3, y: 85.3, t: `Înălțimea ${q("h")}`, d: "Distanța de la suprafață până la corp. Distanța până la centru este r = R + h.", k: ["h"] },
        { x: 75.1, y: 39.7, t: `Corpul de probă ${q("m")}`, d: "Asupra lui câmpul acționează cu forța F = m · Γ, orientată spre centrul planetei.", k: ["corp", "vec"] }
      ] },
    { t: "p", h: `La suprafața Pământului (${q("r")} = ${q("R")}) intensitatea câmpului gravitațional se notează cu ${q("g")}: ${q("g")} = ${q("gam")}${fr(q("M"), `${q("R")}<sup>2</sup>`)} ≈ 9,8&nbsp;N/kg. Forța de greutate, studiată în clasa a VII-a, este forța cu care Pământul atrage corpul: ${q("F")} = ${q("m")}${q("g")}.` },
    { t: "fbox", titlu: "intensității câmpului la înălțimea h", f: `${q("Gam")} = ${q("gam")} · ${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}`, q: ["Gam", "gam", "M", "R", "h"],
      nota: "Odată cu creșterea înălțimii, intensitatea câmpului gravitațional scade." },
    { t: "stop", q: "La ce înălțime deasupra Pământului intensitatea câmpului gravitațional este de 4 ori mai mică decât la suprafață?",
      opt: ["h = R/2", "h = R", "h = 2R", "h = 4R"], c: 1,
      ex: "Γ scade de 4 ori când distanța până la centru crește de 2 ori: r = 2R, deci h = r − R = R ≈ 6400&nbsp;km.",
      indiciu: "Intensitatea scade cu pătratul distanței până la centru, nu până la suprafață." },
    { t: "p", h: "Pe alte corpuri cerești intensitatea câmpului la suprafață este diferită: <b>Luna</b> ≈ 1,6&nbsp;N/kg, <b>Marte</b> ≈ 3,7&nbsp;N/kg, <b>Jupiter</b> ≈ 24,8&nbsp;N/kg. Planeta cu masă mai mare nu are neapărat un câmp mai intens: contează și raza ei." },
    { t: "fig", id: "foto-astronaut", foto: "img/t23-astronaut.webp", alt: "Un astronaut în costum alb, în timpul unei sărituri pe Lună", cap: "Un astronaut sare pe Lună, unde câmpul gravitațional este mai slab decât pe Pământ. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 45.4, y: 52.9, t: "Forța de greutate G", d: "Pe Lună Γ ≈ 1,6&nbsp;N/kg, față de 9,8&nbsp;N/kg pe Pământ. Greutatea astronautului este aici de aproximativ 6 ori mai mică.", k: ["g"] },
        { x: 71.4, y: 66.1, t: "Săritura", d: "Cu același efort, astronautul se ridică mai sus și coboară mai încet decât pe Pământ.", k: ["salt"] },
        { x: 65.5, y: 13.2, t: "Masa astronautului", d: "Este aceeași pe Pământ și pe Lună. Se schimbă numai forța cu care îl atrage corpul ceresc.", k: ["om"] },
        { x: 32.7, y: 22.5, t: "Pământul", d: "Atrage și el astronautul, dar de la aproximativ 384 000&nbsp;km. Aici câmpul lui este de sute de ori mai slab decât cel al Lunii.", k: ["pam"] }
      ] },
    { t: "sim", nume: "campGrav" },
    { t: "exemplu", enunt: "Determină intensitatea câmpului gravitațional al Pământului la înălțimea de 1600&nbsp;km. (M = 6·10<sup>24</sup>&nbsp;kg, R = 6400&nbsp;km)",
      seDa: [`${q("h")} = 1600&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`, `${q("gam")} = ${GAM}`], si: [`${q("r")} = ${q("R")} + ${q("h")} = 8000&nbsp;km = ${s("8", 6, "m")}`],
      pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`8${p10(6)}`))}&nbsp;N/kg ≈ 6,25&nbsp;N/kg`], r: `${q("Gam")} ≈ 6,25&nbsp;N/kg` },
    { t: "def", titlu: "Masa inertă și masa gravitațională", h: "<p>Masa unui corp poate fi definită în două moduri: ca măsură a inerției (<b>masă inertă</b>) și după forța cu care corpul este atras de alte corpuri (<b>masă gravitațională</b>). Experiențele arată că cele două sunt egale.</p><p><b>Masa</b> este mărimea fizică scalară care caracterizează proprietățile inerte și gravitaționale ale corpurilor.</p>" },
    { t: "fig", id: "foto-ciocan", foto: "img/t23-ciocan.webp", alt: "Un ciocan și o pană care cad una lângă alta deasupra solului lunar", cap: "Pe Lună, ciocanul și pana cad la fel de repede. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.9, y: 39.7, t: "Ciocanul", d: "Are masă mare: Luna îl atrage cu o forță mai mare, dar și inerția lui este mai mare.", k: ["c"] },
        { x: 66.2, y: 39.7, t: "Pana", d: "Este atrasă cu o forță mult mai mică, dar și inerția ei este mai mică în aceeași măsură. De aceea cade la fel ca ciocanul.", k: ["p"] },
        { x: 81.1, y: 66.1, t: "Fără aer", d: "Pe Lună nu există atmosferă, care ar frâna pana. În 1971, astronautul David Scott a făcut acest experiment pe Lună: ciocanul și pana au atins solul în același moment.", k: ["umbra"] }
      ] },
    { t: "p", h: `În lucrarea de laborator a temei determini ${q("g")} cu un <b>pendul gravitațional</b>: o bilă atârnată de un fir. Perioada oscilațiilor lui este ${q("T")} = 2π${rad(fr(q("l"), q("g")))}, de unde ${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)}. Măsori lungimea firului și timpul a 10 oscilații complete.` },
    { t: "ext", titlu: "Pentru curioși", h: "Intensitatea câmpului gravitațional nu este aceeași pe toată suprafața Pământului: la poli este de aproximativ 9,83&nbsp;N/kg, iar la ecuator de 9,78&nbsp;N/kg, pentru că Pământul este puțin turtit la poli și se rotește. Sub munți și zăcăminte de minereuri dense ea crește puțin, ceea ce ajută geologii să caute zăcăminte." },
    { t: "fig", id: "foto-geolog", foto: "img/t23-geolog.webp", alt: "Un geolog în vestă portocalie lângă un gravimetru așezat pe trepied", cap: "Un geolog măsoară intensitatea câmpului gravitațional cu un gravimetru. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 67.0, y: 46.3, t: "Gravimetrul", d: "Un aparat foarte sensibil, care măsoară schimbările mici ale intensității câmpului gravitațional de la un loc la altul.", k: ["grav"] },
        { x: 41.7, y: 92.6, t: "Zăcământul dens", d: "Un zăcământ de minereu are densitatea mai mare decât rocile din jur, deci deasupra lui câmpul este puțin mai puternic.", k: ["zac"] },
        { x: 75.1, y: 68.8, t: "Intensitatea Γ", d: "Diferențele sunt foarte mici, de obicei sub a zecea mia parte din Γ, de aceea nu le simțim.", k: ["gam"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Orice corp care are masă creează în jurul său un câmp gravitațional. Intensitatea câmpului ${q("Gam")} = ${fr(q("F"), q("m"))} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} se măsoară în N/kg și scade cu pătratul distanței până la centrul corpului.</p><p>La suprafața Pământului ${q("g")} ≈ 9,8&nbsp;N/kg; la înălțimea ${q("h")}: ${q("Gam")} = ${q("gam")}${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}.</p>` },
    { t: "marimi", lista: ["Gam", "g", "F", "m", "M", "r", "R", "h"] },
    { t: "concepte", lista: ["câmp gravitațional", "intensitatea câmpului gravitațional", "liniile câmpului", "atotpătrunzător", "masă inertă", "masă gravitațională", "pendul gravitațional"] }
  ],
  lab: { nume: "labg", titlu: "Determinarea intensității câmpului gravitațional cu ajutorul pendulului gravitațional",
    scop: "Determinarea intensității câmpului gravitațional g la suprafața Pământului, prin măsurarea perioadei oscilațiilor unui pendul gravitațional cu diferite lungimi ale firului." },
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce arată intensitatea câmpului gravitațional?",
      opt: ["Masa planetei", "Forța cu care câmpul acționează asupra unui corp cu masa de 1&nbsp;kg", "Viteza cu care cade corpul", "Distanța până la centrul planetei"], c: 1,
      ex: "Γ = F/m: forța care revine fiecărui kilogram de masă al corpului de probă." },
    { id: "q2", tip: "unic", text: "În ce unități se măsoară intensitatea câmpului gravitațional?", opt: ["N", "kg/N", "N/kg", "N·m²/kg²"], c: 2, ex: "[Γ] = N/kg." },
    { id: "q3", tip: "unic", text: "Corpul se ridică de la suprafața Pământului la înălțimea h = R. Cum se schimbă intensitatea câmpului gravitațional?",
      opt: ["Scade de 2 ori", "Scade de 4 ori", "Nu se schimbă", "Crește de 2 ori"], c: 1, ex: "Distanța până la centru crește de la R la 2R, deci Γ scade de 2<sup>2</sup> = 4 ori." },
    { id: "q4", tip: "af", text: "Câmpul gravitațional pătrunde prin orice substanță.", c: true, ex: "Adevărat: câmpul gravitațional este atotpătrunzător." },
    { id: "q5", tip: "af", text: "Intensitatea câmpului gravitațional al Pământului depinde de masa corpului de probă.", c: false,
      ex: "Fals. Γ = γM/r² depinde doar de masa Pământului și de distanța până la centrul lui. Un corp mai greu este atras cu o forță mai mare, dar raportul F/m rămâne același." },
    { id: "q6", tip: "mult", text: "De ce depinde intensitatea câmpului gravitațional creat de o planetă?",
      opt: ["De masa planetei", "De distanța până la centrul planetei", "De masa corpului de probă", "De culoarea corpului de probă"], c: [0, 1], ex: "Γ = γM/r²: depinde de masa planetei M și de distanța r." },
    { id: "q7", tip: "comp", text: "La suprafața Pământului intensitatea câmpului gravitațional este g ≈ ___ N/kg.", num: true, c: [9.8], ex: "g ≈ 9,8&nbsp;N/kg." },
    { id: "q8", tip: "unic", text: "Cum sunt orientate liniile câmpului gravitațional al unei planete?",
      opt: ["Dinspre centrul planetei în afară", "Spre centrul planetei", "În cercuri în jurul planetei", "Paralel cu suprafața"], c: 1, ex: "Câmpul atrage corpurile spre planetă, de aceea liniile sunt orientate radial, spre centru." },
    { id: "q9", tip: "pot", text: "Potrivește fiecare corp ceresc cu intensitatea câmpului gravitațional la suprafața lui.",
      st: ["Pământul", "Luna", "Marte", "Jupiter"], dr: ["≈ 1,6&nbsp;N/kg", "≈ 24,8&nbsp;N/kg", "≈ 9,8&nbsp;N/kg", "≈ 3,7&nbsp;N/kg"], c: [2, 0, 3, 1] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Asupra unui corp cu masa de 5&nbsp;kg câmpul gravitațional acționează cu forța de 49&nbsp;N. Determină intensitatea câmpului în acest loc.",
      cer: [{ l: q("Gam"), u: "N/kg", v: 9.8 }], indiciu: "Γ = F/m.",
      rez: { seDa: [`${q("m")} = 5&nbsp;kg`, `${q("F")} = 49&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${q("Gam")} = ${fr(q("F"), q("m"))} = ${fr("49&nbsp;N", "5&nbsp;kg")} = 9,8&nbsp;N/kg`], r: `${q("Gam")} = 9,8&nbsp;N/kg` } },
    { id: "p2", nivel: 1, text: "Un astronaut cu masa de 80&nbsp;kg (împreună cu costumul) coboară pe Lună, unde Γ = 1,6&nbsp;N/kg. Cu ce forță îl atrage Luna? Dar Pământul, la suprafața lui (g = 9,8&nbsp;N/kg)?",
      cer: [{ l: `${q("F")}<sub>L</sub>`, u: "N", v: 128 }, { l: `${q("F")}<sub>P</sub>`, u: "N", v: 784 }], indiciu: "F = m · Γ.",
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("Gam")}<sub>L</sub> = 1,6&nbsp;N/kg`, `${q("g")} = 9,8&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("F")}<sub>L</sub> = ${q("m")} · ${q("Gam")}<sub>L</sub> = 80&nbsp;kg × 1,6&nbsp;N/kg = 128&nbsp;N`, `${q("F")}<sub>P</sub> = ${q("m")} · ${q("g")} = 80&nbsp;kg × 9,8&nbsp;N/kg = 784&nbsp;N`], r: "128&nbsp;N pe Lună; 784&nbsp;N pe Pământ" } },
    { id: "p3", nivel: 2, text: `Un satelit cu masa de 100&nbsp;kg zboară la înălțimea de 1600&nbsp;km deasupra Pământului. Determină intensitatea câmpului gravitațional la această înălțime și forța cu care Pământul atrage satelitul. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("Gam"), u: "N/kg", v: 6.253 }, { l: q("F"), u: "N", v: 625.3 }], indiciu: "Distanța până la centru este r = R + h.",
      rez: { seDa: [`${q("m")} = 100&nbsp;kg`, `${q("h")} = 1600&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`], si: [`${q("r")} = ${q("R")} + ${q("h")} = ${s("8", 6, "m")}`],
        pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`8${p10(6)}`))}&nbsp;N/kg ≈ 6,25&nbsp;N/kg`, `${q("F")} = ${q("m")} · ${q("Gam")} = 100&nbsp;kg × 6,25&nbsp;N/kg ≈ 625&nbsp;N`], r: `${q("Gam")} ≈ 6,25&nbsp;N/kg; ${q("F")} ≈ 625&nbsp;N` } },
    { id: "p4", nivel: 2, text: `La ce înălțime deasupra suprafeței Pământului intensitatea câmpului gravitațional este egală cu 1&nbsp;N/kg? (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("h"), u: "km", v: 13605 }], indiciu: "Află mai întâi distanța r până la centru, apoi scade raza.",
      rez: { seDa: [`${q("Gam")} = 1&nbsp;N/kg`, `${q("M")} = ${s("6", 24, "kg")}`, `${q("R")} = 6400&nbsp;km`], si: [`${q("R")} = ${s("6,4", 6, "m")}`],
        pasi: [`${q("r")} = ${rad(fr(`${q("gam")}${q("M")}`, q("Gam")))} = ${rad(fr(`6,67${p10(-11)} × 6${p10(24)}`, "1"))}&nbsp;m ≈ ${s("2", 7, "m")} = 20 000&nbsp;km`, `${q("h")} = ${q("r")} − ${q("R")} ≈ 20 000&nbsp;km − 6400&nbsp;km = 13 600&nbsp;km`], r: `${q("h")} ≈ 13 600&nbsp;km` } },
    { id: "p5", nivel: 2, text: `Cu ce este egală intensitatea câmpului gravitațional al Pământului acolo unde se află Luna, la ${s("3,84", 8, "m")} de centrul Pământului? (M = ${s("6", 24, "kg")})`,
      cer: [{ l: q("Gam"), u: U(-3, "N/kg"), v: 2.714 }], indiciu: "Γ = γM/r².",
      rez: { seDa: [`${q("r")} = ${s("3,84", 8, "m")}`, `${q("M")} = ${s("6", 24, "kg")}`], si: ["datele sunt în SI"], pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`3,84${p10(8)}`))}&nbsp;N/kg ≈ ${s("2,7", -3, "N/kg")}`], r: `${q("Gam")} ≈ ${s("2,7", -3, "N/kg")}, de aproximativ 3600 de ori mai mică decât la suprafață` } },
    { id: "p6", nivel: 3, text: "Un pendul cu lungimea firului de 1&nbsp;m efectuează 20 de oscilații complete în 40,2&nbsp;s. Determină perioada oscilațiilor și intensitatea câmpului gravitațional în acest loc. (π² ≈ 9,87)",
      cer: [{ l: q("T"), u: "s", v: 2.01 }, { l: q("g"), u: "N/kg", v: 9.77 }], indiciu: "T = t/N; g = 4π²l/T².",
      rez: { seDa: [`${q("l")} = 1&nbsp;m`, "N = 20", `${q("t")} = 40,2&nbsp;s`], si: ["datele sunt în SI"], pasi: [`${q("T")} = ${fr(q("t"), "N")} = ${fr("40,2&nbsp;s", "20")} = 2,01&nbsp;s`, `${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)} = ${fr("4 × 9,87 × 1&nbsp;m", "(2,01&nbsp;s)<sup>2</sup>")} ≈ 9,77&nbsp;N/kg`], r: `${q("T")} = 2,01&nbsp;s; ${q("g")} ≈ 9,77&nbsp;N/kg` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "Un pieptene frecat de păr atrage bucățelele de hârtie, iar două baloane electrizate la fel se resping. Afli cum depinde forța de interacțiune a corpurilor electrizate de sarcinile lor, de distanța dintre ele și de mediul în care se află.",
  invata: [
    { t: "fig", id: "foto-pieptene", foto: "img/t24-pieptene.webp", alt: "Un pieptene negru de care se lipesc bucățele de hârtie", cap: "Pieptenele electrizat prin frecare atrage bucățelele de hârtie. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.1, y: 37.0, t: "Pieptenele", d: "Frecat de păr uscat, pieptenele de plastic primește electroni și se încarcă de obicei cu sarcină negativă.", k: ["pi"] },
        { x: 72.9, y: 74.1, t: "Bucățelele de hârtie", d: "Sunt neutre. Sub acțiunea pieptenelui, sarcinile din hârtie se deplasează puțin: partea dinspre pieptene devine pozitivă, iar cea opusă devine negativă.", k: ["ha"] },
        { x: 46.1, y: 60.8, t: "Forța de atracție F", d: "Partea pozitivă a hârtiei este mai aproape de pieptene decât cea negativă, deci atracția este mai puternică decât respingerea. Hârtia, fiind foarte ușoară, sare în sus.", k: ["f"] }
      ] },
    { t: "p", h: `Din clasa a VIII-a știi că există două feluri de sarcini electrice: <b>pozitive</b> și <b>negative</b>. Corpurile electrizate interacționează: sarcinile de <b>același semn se resping</b>, iar cele de <b>semne opuse se atrag</b>. Această interacțiune a sarcinilor aflate în repaus se numește <span class="gl" data-d="Interacțiunea sarcinilor electrice aflate în repaus.">interacțiune electrostatică</span>.` },
    { t: "fig", id: "sarcini", foto: "img/s-masa.webp", alt: "Trei perechi de sfere electrizate suspendate de fire", cap: "Sfere electrizate, suspendate de fire: cele cu sarcini de același semn se resping, cele cu sarcini de semne opuse se atrag. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.6, y: 39.7, t: "Același semn", d: "Două sarcini pozitive sau două sarcini negative se resping: forțele sunt orientate în afară.", k: ["resp"] },
        { x: 80.7, y: 39.7, t: "Semne opuse", d: "Sarcina pozitivă și cea negativă se atrag: forțele sunt orientate una spre alta, egale în modul.", k: ["atr"] }
      ] },
    { t: "fig", id: "foto-baloane", foto: "img/t24-baloane.webp", alt: "Un balon roșu și unul albastru, atârnate din același punct, stau depărtate", cap: "Două baloane electrizate la fel se resping. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.0, y: 92.6, t: "Sarcini de același semn", d: "Ambele baloane au fost frecate cu aceeași stofă de lână, deci s-au încărcat cu sarcini de același semn. Culoarea balonului nu arată semnul sarcinii.", k: ["sar"] },
        { x: 18.6, y: 83.3, t: "Forțele de respingere F", d: "Sunt egale în modul și opuse ca sens. Fiecare forță acționează asupra altui balon.", k: ["f"] },
        { x: 44.6, y: 34.4, t: "Firele", d: "Fără sarcini, ambele fire ar atârna vertical, de-a lungul liniei punctate. Cu cât sarcinile sunt mai mari, cu atât unghiul dintre fire este mai mare.", k: ["fir"] }
      ] },
    { t: "def", titlu: "Sarcina electrică", h: `<p><b>Sarcina electrică</b> ${q("q")} caracterizează proprietatea corpurilor de a participa la interacțiuni electrice. Unitatea ei în SI este <b>coulombul</b> (C).</p><p>Cea mai mică sarcină liberă din natură este <b>sarcina elementară</b>, sarcina electronului în modul: ${q("e")} = ${EL}. Sarcina oricărui corp este un multiplu întreg al lui ${q("e")}.</p>` },
    { t: "p", h: `O sarcină se numește <b>punctiformă</b> dacă dimensiunile corpului încărcat sunt mici în comparație cu distanța până la alte corpuri. În 1785, francezul Charles Coulomb a măsurat cu o balanță de torsiune forța de interacțiune a sarcinilor punctiforme și a stabilit legea care îi poartă numele.` },
    { t: "fig", id: "foto-coulomb", foto: "img/t24-coulomb.webp", alt: "O balanță de torsiune din sticlă și alamă, pe o masă de lemn", cap: "Balanța de torsiune cu care se măsoară forța dintre două sfere electrizate. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 35.7, t: "Firul subțire", d: "Se răsucește sub acțiunea unor forțe foarte mici. Cu cât forța este mai mare, cu atât unghiul de răsucire este mai mare.", k: ["fir"] },
        { x: 47.6, y: 78.0, t: "Tija cu sfera mobilă", d: "Atârnă de fir. Când sfera ei se încarcă cu aceeași sarcină ca sfera fixă, ea este respinsă și tija se rotește.", k: ["ac"] },
        { x: 59.5, y: 71.4, t: "Sfera fixă", d: "Se introduce prin capac, după ce a fost electrizată. Ea atinge sfera mobilă și îi transmite o parte din sarcină.", k: ["fix"] },
        { x: 37.2, y: 62.2, t: "Scala", d: "Pe ea se citește unghiul cu care s-a rotit tija.", k: ["sc"] },
        { x: 57.3, y: 11.9, t: "Butonul de sus", d: "Rotindu-l, răsucim firul și apropiem sferele. Așa se măsoară forța la diferite distanțe.", k: ["but"] }
      ] },
    { t: "def", titlu: "Legea lui Coulomb", h: `<p>Forța de interacțiune a două sarcini punctiforme aflate în repaus în vid este <b>direct proporțională cu produsul modulelor sarcinilor</b> și <b>invers proporțională cu pătratul distanței</b> dintre ele. Forța este orientată pe dreapta care unește sarcinile.</p>` },
    { t: "fbox", titlu: "legii lui Coulomb (în vid)", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "r"],
      forme: { r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("q1")}| · |${q("q2")}|`, q("F")))}`, q1: `|${q("q1")}| = ${fr(`${q("F")} · ${q("r")}<sup>2</sup>`, `${q("kc")} · |${q("q2")}|`)}` },
      nota: `${q("kc")} = ${KC} = ${fr("1", `4π${q("eps0")}`)}, unde ${q("eps0")} = ${s("8,85", -12, "C²/(N·m²)")}.` },
    { t: "stop", q: "Două sarcini de câte 1&nbsp;C se află în vid la 1&nbsp;m una de alta. Cât de mare este forța de interacțiune?",
      opt: ["1&nbsp;N", "9&nbsp;N", `${s("9", 9, "N")}`, `${s("6,67", -11, "N")}`], c: 2,
      ex: `F = k · 1 · 1 / 1<sup>2</sup> = ${s("9", 9, "N")}: cât greutatea a aproape un milion de tone. Coulombul este o sarcină foarte mare; în practică se folosesc μC (10<sup>−6</sup>&nbsp;C) și nC (10<sup>−9</sup>&nbsp;C).`,
      indiciu: "Înlocuiește valorile în legea lui Coulomb." },
    { t: "p", h: `În orice mediu forța de interacțiune a sarcinilor este mai mică decât în vid. <b>Permitivitatea relativă a mediului</b> ${q("epsr")} arată de câte ori forța este mai mică în mediu decât în vid: pentru vid și aer ${q("epsr")} = 1, pentru petrol ≈ 2, pentru apă ${q("epsr")} = 81.` },
    { t: "fbox", titlu: "legii lui Coulomb (într-un mediu)", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "epsr", "r"] },
    { t: "sim", nume: "coulomb" },
    { t: "ist", img: "img/savant-coulomb.webp", sursa: "După un portret de Hippolyte Lecomte", titlu: "Charles Augustin de Coulomb (1736–1806)", h: "Fizician și inginer francez. Cu balanța de torsiune pe care a construit-o a măsurat forțele de interacțiune dintre corpurile electrizate și dintre magneți. Unitatea sarcinii electrice poartă numele lui." },
    { t: "exemplu", enunt: "Două sarcini punctiforme de 2&nbsp;μC și 3&nbsp;μC se află în aer la 30&nbsp;cm una de alta. Determină forța de interacțiune.",
      seDa: [`${q("q1")} = 2&nbsp;μC`, `${q("q2")} = 3&nbsp;μC`, `${q("r")} = 30&nbsp;cm`, `${q("kc")} = ${KC}`], si: [`${q("q1")} = ${s("2", -6, "C")}`, `${q("q2")} = ${s("3", -6, "C")}`, `${q("r")} = 0,3&nbsp;m`],
      pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-6)} × 3${p10(-6)}`, "0,3<sup>2</sup>")}&nbsp;N = 0,6&nbsp;N`], r: `${q("F")} = 0,6&nbsp;N (sarcinile se resping)` },
    { t: "ext", titlu: "Pentru curioși", h: "Protonul și electronul din atomul de hidrogen se atrag electric cu o forță de aproximativ 10<sup>39</sup> de ori mai mare decât atracția lor gravitațională. De aceea în lumea atomilor domină forțele electrice, iar în lumea planetelor, unde corpurile sunt practic neutre, domină atracția gravitațională." },
    { t: "fig", id: "foto-par", foto: "img/t24-par.webp", alt: "O elevă văzută din spate ține un balon galben deasupra capului, iar părul se ridică", cap: "Balonul frecat de păr atrage firele de păr. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 39.4, y: 14.6, t: "Balonul", d: "Frecat de păr, balonul primește electroni și se încarcă cu sarcină negativă.", k: ["bal"] },
        { x: 64.0, y: 52.9, t: "Firele de păr", d: "Au cedat electroni și au rămas încărcate pozitiv. Având sarcini de același semn, ele se resping între ele și se răsfiră.", k: ["par"] },
        { x: 33.6, y: 26.5, t: "Atracția F", d: "Sarcinile de semne opuse se atrag: firele de păr, foarte ușoare, se ridică spre balon. Experimentul reușește cel mai bine când aerul și părul sunt uscate.", k: ["f"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Sarcinile de același semn se resping, cele de semne opuse se atrag. Legea lui Coulomb: ${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, cu ${q("kc")} = ${KC}.</p><p>Forța scade cu pătratul distanței și este de ${q("epsr")} ori mai mică în mediu decât în vid. Sarcina elementară ${q("e")} = ${EL}.</p>` },
    { t: "marimi", lista: ["F", "q1", "q2", "kc", "eps0", "epsr", "r", "e"] },
    { t: "concepte", lista: ["sarcina electrică", "sarcina elementară", "sarcină punctiformă", "legea lui Coulomb", "permitivitatea relativă", "coulombul", "interacțiune electrostatică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum interacționează două sarcini negative?", opt: ["Se atrag", "Se resping", "Nu interacționează", "Depinde de distanță"], c: 1, ex: "Sarcinile de același semn se resping." },
    { id: "q2", tip: "unic", text: "Distanța dintre două sarcini s-a micșorat de 2 ori. Cum s-a schimbat forța de interacțiune?", opt: ["A crescut de 2 ori", "A crescut de 4 ori", "A scăzut de 4 ori", "Nu s-a schimbat"], c: 1, ex: "Forța este invers proporțională cu pătratul distanței: 2<sup>2</sup> = 4." },
    { id: "q3", tip: "unic", text: "Două sarcini au fost mutate din aer în apă (εr = 81), la aceeași distanță. Cum s-a schimbat forța?", opt: ["A crescut de 81 de ori", "A scăzut de 81 de ori", "A scăzut de 9 ori", "Nu s-a schimbat"], c: 1, ex: "În mediu forța este de εr ori mai mică decât în vid (aer)." },
    { id: "q4", tip: "af", text: "Sarcina electrică a unui corp poate fi egală cu jumătate din sarcina electronului.", c: false, ex: "Fals. Sarcina oricărui corp este un multiplu întreg al sarcinii elementare." },
    { id: "q5", tip: "mult", text: "De ce depinde forța de interacțiune a două sarcini punctiforme?", opt: ["De modulele sarcinilor", "De distanța dintre ele", "De mediul în care se află", "De culoarea corpurilor"], c: [0, 1, 2], ex: "F = k|q₁||q₂|/(εr r²)." },
    { id: "q6", tip: "comp", text: `Sarcina elementară este ${q("e")} = ___ ${p10(-19)} C.`, num: true, c: [1.6], ex: `${q("e")} = ${EL}.` },
    { id: "q7", tip: "unic", text: "Care este unitatea sarcinii electrice în SI?", opt: ["Amperul", "Coulombul", "Voltul", "Newtonul"], c: 1, ex: "[q] = C (coulomb)." },
    { id: "q8", tip: "af", text: "Ca și forța de atracție universală, forța lui Coulomb scade cu pătratul distanței.", c: true, ex: "Adevărat. Diferența este că forța electrică poate fi și de atracție, și de respingere." },
    { id: "q9", tip: "unic", text: "Una dintre sarcini s-a mărit de 3 ori, cealaltă și distanța au rămas aceleași. Cum s-a schimbat forța?", opt: ["A crescut de 3 ori", "A crescut de 9 ori", "A scăzut de 3 ori", "Nu s-a schimbat"], c: 0, ex: "Forța este direct proporțională cu produsul sarcinilor." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Două sarcini de câte 1&nbsp;μC se află în vid la distanța de 1&nbsp;m. Determină forța de interacțiune.",
      cer: [{ l: q("F"), u: U(-3, "N"), v: 9 }], indiciu: "1&nbsp;μC = 10<sup>−6</sup>&nbsp;C.",
      rez: { seDa: [`${q("q1")} = ${q("q2")} = 1&nbsp;μC`, `${q("r")} = 1&nbsp;m`], si: [`${q("q1")} = ${q("q2")} = ${s("1", -6, "C")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−6</sup> × 10<sup>−6</sup>`, "1<sup>2</sup>")}&nbsp;N = ${s("9", -3, "N")}`], r: `${q("F")} = ${s("9", -3, "N")} = 9&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "Două sarcini de 2&nbsp;μC și 5&nbsp;μC se află în aer la 10&nbsp;cm una de alta. Determină forța de interacțiune.",
      cer: [{ l: q("F"), u: "N", v: 9 }], indiciu: "Transformă microcoulombii în coulombi și centimetrii în metri.",
      rez: { seDa: [`${q("q1")} = 2&nbsp;μC`, `${q("q2")} = 5&nbsp;μC`, `${q("r")} = 10&nbsp;cm`], si: [`${q("q1")} = ${s("2", -6, "C")}`, `${q("q2")} = ${s("5", -6, "C")}`, `${q("r")} = 0,1&nbsp;m`], pasi: [`${q("F")} = 9${p10(9)} × ${fr(`2${p10(-6)} × 5${p10(-6)}`, "0,1<sup>2</sup>")}&nbsp;N = 9&nbsp;N`], r: `${q("F")} = 9&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Sarcinile din problema precedentă (2&nbsp;μC și 5&nbsp;μC, la 10&nbsp;cm) sunt introduse mai întâi în petrol (εr = 2), apoi în apă (εr = 81). Determină forța de interacțiune în fiecare caz.",
      cer: [{ l: `${q("F")}<sub>petrol</sub>`, u: "N", v: 4.5 }, { l: `${q("F")}<sub>apă</sub>`, u: "N", v: 0.1111 }], indiciu: "Împarte forța din vid la εr.",
      rez: { seDa: [`${q("F")}<sub>0</sub> = 9&nbsp;N (în aer)`, "εr = 2; εr = 81"], si: ["datele sunt în SI"], pasi: [`${q("F")}<sub>petrol</sub> = ${fr(`${q("F")}<sub>0</sub>`, q("epsr"))} = ${fr("9&nbsp;N", "2")} = 4,5&nbsp;N`, `${q("F")}<sub>apă</sub> = ${fr("9&nbsp;N", "81")} ≈ 0,11&nbsp;N`], r: "4,5&nbsp;N; ≈ 0,11&nbsp;N" } },
    { id: "p4", nivel: 2, text: "Două sarcini egale de câte 4&nbsp;μC se resping în aer cu forța de 3,6&nbsp;N. La ce distanță se află una de alta?",
      cer: [{ l: q("r"), u: "m", v: 0.2 }], indiciu: "Exprimă r din legea lui Coulomb.",
      rez: { seDa: [`${q("q1")} = ${q("q2")} = 4&nbsp;μC`, `${q("F")} = 3,6&nbsp;N`], si: [`${q("q1")} = ${q("q2")} = ${s("4", -6, "C")}`], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}|${q("q1")}||${q("q2")}|`, q("F")))} = ${rad(fr(`9${p10(9)} × 4${p10(-6)} × 4${p10(-6)}`, "3,6"))}&nbsp;m = ${rad("0,04")}&nbsp;m = 0,2&nbsp;m`], r: `${q("r")} = 0,2&nbsp;m = 20&nbsp;cm` } },
    { id: "p5", nivel: 2, text: `O picătură de ulei are sarcina de −${s("3,2", -9, "C")}. Câți electroni în plus are picătura?`,
      cer: [{ l: "N", u: U(10, "electroni"), v: 2 }], indiciu: "Împarte modulul sarcinii la sarcina elementară.",
      rez: { seDa: [`${q("q")} = −${s("3,2", -9, "C")}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`N = ${fr(`|${q("q")}|`, q("e"))} = ${fr(`3,2${p10(-9)}&nbsp;C`, `1,6${p10(-19)}&nbsp;C`)} = ${s("2", 10)}`], r: `N = ${s("2", 10)} electroni` } },
    { id: "p6", nivel: 3, text: "Două bile metalice identice, cu sarcinile de +6&nbsp;μC și −2&nbsp;μC, se află în aer la 10&nbsp;cm una de alta. Bilele sunt puse în contact și apoi readuse la aceeași distanță. Determină forța de interacțiune înainte și după contact.",
      cer: [{ l: `${q("F")}<sub>1</sub>`, u: "N", v: 10.8 }, { l: `${q("F")}<sub>2</sub>`, u: "N", v: 3.6 }], indiciu: "La contact sarcina totală se împarte egal între bilele identice.",
      rez: { seDa: [`${q("q1")} = +6&nbsp;μC`, `${q("q2")} = −2&nbsp;μC`, `${q("r")} = 10&nbsp;cm`], si: [`${q("r")} = 0,1&nbsp;m`], pasi: [`Înainte (atracție): ${q("F")}<sub>1</sub> = 9${p10(9)} × ${fr(`6${p10(-6)} × 2${p10(-6)}`, "0,1<sup>2</sup>")}&nbsp;N = 10,8&nbsp;N`, `După contact fiecare bilă are ${fr("6&nbsp;μC − 2&nbsp;μC", "2")} = +2&nbsp;μC`, `După (respingere): ${q("F")}<sub>2</sub> = 9${p10(9)} × ${fr(`2${p10(-6)} × 2${p10(-6)}`, "0,1<sup>2</sup>")}&nbsp;N = 3,6&nbsp;N`], r: "10,8&nbsp;N (atracție); 3,6&nbsp;N (respingere)" } }
  ]
};

/* ===================== 2.5 ===================== */
T["2-5"] = {
  intro: "Sarcinile electrice se atrag sau se resping fără să se atingă, la fel ca masele. Afli ce este câmpul electrostatic, cum îl descriem cu intensitatea și cum îl vedem cu ajutorul liniilor de câmp.",
  invata: [
    { t: "p", h: `În jurul oricărei sarcini electrice există un câmp electric. Câmpul creat de sarcinile aflate în repaus se numește <span class="gl" data-d="Câmpul electric creat de sarcinile electrice aflate în repaus.">câmp electrostatic</span>. Prin el o sarcină acționează asupra altei sarcini.` },
    { t: "fig", id: "foto-graaff", foto: "img/t25-graaff.webp", alt: "Un generator Van de Graaff cu fâșii de hârtie răsfirate în jurul sferei", cap: "Generatorul Van de Graaff: sfera încărcată creează în jur un câmp electric, iar fâșiile de hârtie îl fac vizibil. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59.5, y: 45.0, t: "Sfera metalică", d: "Pe ea se adună o sarcină electrică mare, repartizată pe suprafață. Semnul depinde de construcția generatorului; aici am ales „+”.", k: ["sf"] },
        { x: 32.7, y: 17.2, t: "Fâșiile de hârtie", d: "S-au încărcat cu sarcini de același semn ca sfera. Câmpul le împinge în afară, aproximativ de-a lungul liniilor de câmp, care sunt radiale.", k: ["fa"] },
        { x: 56.5, y: 62.2, t: "Banda", d: "Transportă continuu sarcini de jos în sus, spre sferă.", k: ["cur"] },
        { x: 72.5, y: 70.9, t: "Sfera mică", d: "Legată la pământ. Când este apropiată de sfera mare, câmpul dintre ele devine atât de intens, încât sare o scânteie.", k: ["mic"] }
      ] },
    { t: "def", titlu: "Câmpul electrostatic", h: "<p><b>Câmpul electrostatic</b> este forma de existență a materiei din jurul sarcinilor electrice aflate în repaus, prin intermediul căreia se realizează interacțiunea dintre ele.</p><p>Câmpul se cercetează cu o <b>sarcină de probă</b>: o sarcină pozitivă mică, care nu schimbă câmpul cercetat.</p>" },
    { t: "def", titlu: "Intensitatea câmpului electric", h: `<p><b>Intensitatea câmpului electric</b> ${q("E")} este mărimea fizică vectorială egală cu raportul dintre forța cu care câmpul acționează asupra sarcinii de probă și valoarea acestei sarcini. Vectorul ${q("E")} are sensul forței care acționează asupra sarcinii <b>pozitive</b>.</p><p>Unitatea în SI: [${q("E")}] = N/C.</p>` },
    { t: "fbox", titlu: "intensității câmpului electric (definiția)", f: `${q("E")} = ${fr(q("F"), q("q"))}`, q: ["E", "F", "q"],
      forme: { F: `${q("F")} = ${q("q")} · ${q("E")}`, q: `${q("q")} = ${fr(q("F"), q("E"))}` },
      nota: "Asupra unei sarcini negative câmpul acționează cu o forță orientată opus vectorului E." },
    { t: "p", h: `Dacă o sarcină de probă ${q("q")} se află la distanța ${q("r")} de sarcina punctiformă ${q("Q")} care creează câmpul, forța este dată de legea lui Coulomb. Împărțind-o la ${q("q")}, obținem intensitatea câmpului sarcinii punctiforme:` },
    { t: "fbox", titlu: "intensității câmpului unei sarcini punctiforme", f: `${q("E")} = ${q("kc")} · ${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}`, q: ["E", "kc", "Q", "r"],
      forme: { Q: `|${q("Q")}| = ${fr(`${q("E")} · ${q("r")}<sup>2</sup>`, q("kc"))}`, r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("Q")}|`, q("E")))}` },
      nota: "Într-un mediu intensitatea este de εr ori mai mică. Intensitatea nu depinde de sarcina de probă." },
    { t: "def", titlu: "Liniile de câmp", h: "<p>Câmpul electric se reprezintă prin <b>linii de câmp</b>: linii trasate astfel încât vectorul intensității să fie tangent la ele în fiecare punct.</p><p>Liniile <b>pornesc de la sarcinile pozitive</b> și <b>se termină pe sarcinile negative</b> (sau merg la infinit), <b>nu se intersectează</b> și sunt <b>mai dese</b> acolo unde câmpul este mai intens.</p>" },
    { t: "fig", id: "foto-ulei", foto: "img/t25-ulei.webp", alt: "Un vas cu ulei în care boabele de griș formează linii între doi electrozi", cap: "Boabele de griș din ulei se așază de-a lungul liniilor de câmp ale celor doi electrozi. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 27.1, t: "Liniile de câmp", d: "Săgețile arată sensul câmpului: de la electrodul pozitiv spre cel negativ. Compară cu desenul următor, pentru două sarcini de semne opuse.", k: ["lin"] },
        { x: 33.5, y: 58.2, t: "Electrozii", d: "Sunt legați la o sursă de tensiune înaltă și se încarcă cu sarcini de semne opuse.", k: ["el"] },
        { x: 50.0, y: 84.7, t: "Boabele de griș", d: "În câmpul electric, în fiecare bob sarcinile se deplasează puțin. Boabele se rotesc, se atrag cap la cap și formează lanțuri. Unde sunt mai dese lanțurile, câmpul este mai intens.", k: ["gr"] }
      ] },
    { t: "fig", id: "campE", cap: "Spectrele liniilor câmpului electric, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Câmpul unei sarcini pozitive: liniile sunt radiale și pornesc de la sarcină.", on: ["p"], ascunde: ["n", "d", "pl"] },
        { t: "Câmpul unei sarcini negative: liniile sunt radiale și intră în sarcină.", on: ["n"], ascunde: ["p", "d", "pl"] },
        { t: "Două sarcini de semne opuse: liniile pornesc de la sarcina pozitivă și se termină pe cea negativă.", on: ["d"], ascunde: ["p", "n", "pl"] },
        { t: "Între două plăci încărcate cu sarcini opuse liniile sunt paralele și la distanțe egale: câmpul este <b>uniform</b>, are aceeași intensitate în toate punctele.", on: ["pl"], ascunde: ["p", "n", "d"] }
      ] },
    { t: "fig", id: "foto-placi", foto: "img/t25-placi.webp", alt: "Două plăci de metal paralele, legate la o sursă prin fire roșu și albastru", cap: "Două plăci metalice încărcate cu sarcini opuse: între ele câmpul este uniform. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 87.8, y: 55.6, t: "Liniile câmpului uniform", d: "Între plăci sunt paralele și la distanțe egale. Numai lângă margini ele se curbează puțin.", k: ["lin"] },
        { x: 12.6, y: 41.0, t: "Plăcile", d: "Sunt legate la polii unei surse: placa de sus la polul pozitiv, cea de jos la polul negativ. Liniile pornesc de la „+” și se termină la „−”.", k: ["pl"] },
        { x: 39.4, y: 50.3, t: "Sarcina de probă", d: "Oriunde ar fi așezată între plăci, asupra ei acționează aceeași forță: F = q · E.", k: ["q"] }
      ] },
    { t: "sim", nume: "campE" },
    { t: "stop", q: "Cum este orientat vectorul intensității câmpului creat de o sarcină <b>negativă</b>?",
      opt: ["Dinspre sarcină în afară", "Spre sarcină", "Perpendicular pe dreapta care trece prin sarcină", "Nu are sens"], c: 1,
      ex: "Sarcina de probă pozitivă este atrasă de sarcina negativă, deci E este orientat spre sarcină.",
      indiciu: "Vectorul E are sensul forței care acționează asupra unei sarcini pozitive." },
    { t: "exemplu", enunt: `Determină intensitatea câmpului creat de sarcina punctiformă de ${s("1", -6, "C")} în aer, la distanța de 0,5&nbsp;m de ea.`,
      seDa: [`${q("Q")} = ${s("1", -6, "C")}`, `${q("r")} = 0,5&nbsp;m`, `${q("kc")} = ${KC}`], si: ["datele sunt în SI"],
      pasi: [`${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−6</sup>`, "0,5<sup>2</sup>")}&nbsp;N/C = ${s("3,6", 4, "N/C")}`], r: `${q("E")} = ${s("3,6", 4, "N/C")}` },
    { t: "exemplu", enunt: `Cu ce forță acționează câmpul uniform cu intensitatea de ${s("2", 4, "N/C")} asupra unui electron?`,
      seDa: [`${q("E")} = ${s("2", 4, "N/C")}`, `|${q("q")}| = ${q("e")} = ${EL}`], si: ["datele sunt în SI"],
      pasi: [`${q("F")} = ${q("e")} · ${q("E")} = 1,6${p10(-19)} × 2${p10(4)}&nbsp;N = ${s("3,2", -15, "N")}`], r: `${q("F")} = ${s("3,2", -15, "N")}, orientată opus vectorului E` },
    { t: "ext", titlu: "Pentru curioși", h: "Chiar și pe vreme frumoasă, lângă suprafața Pământului există un câmp electric de aproximativ 100–150&nbsp;N/C, orientat în jos. Sub norii de furtună el devine de mii de ori mai intens, iar când aerul nu mai rezistă apare fulgerul." },
    { t: "fig", id: "foto-fulger", foto: "img/t25-fulger.webp", alt: "Un fulger ramificat lovește câmpul în timpul unei furtuni de noapte", cap: "Fulgerul: aerul nu mai rezistă câmpului electric foarte intens dintre nor și pământ. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 80.4, y: 30.4, t: "Norul de furtună", d: "În nor sarcinile se separă. De obicei, partea de jos a norului se încarcă negativ.", k: ["nor"] },
        { x: 41.7, y: 39.7, t: "Fulgerul", d: "Când câmpul devine foarte intens, aerul începe să conducă, iar sarcinile trec prin el sub forma unei descărcări uriașe. Canalul de aer se încălzește până la zeci de mii de grade.", k: ["ful"] },
        { x: 18.6, y: 91.3, t: "Suprafața pământului", d: "Sub nor, sarcinile negative din sol sunt respinse, iar la suprafață rămân sarcini pozitive.", k: ["sol"] },
        { x: 78.9, y: 66.1, t: "Clădirea cu paratrăsnet", d: "Paratrăsnetul conduce sarcinile în pământ și protejează clădirea. <b>Atenție:</b> pe furtună nu sta în câmp deschis și nici sub copaci izolați!", k: ["par"] }
      ] },
    { t: "fig", id: "foto-plasma", foto: "img/t25-plasma.webp", alt: "Un glob cu plasmă atins cu degetul, cu filamente violete și roz", cap: "Globul cu plasmă: gazul luminează acolo unde câmpul electric este intens. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51.3, y: 63.5, t: "Electrodul central", d: "Aici tensiunea este înaltă. Ea își schimbă sensul de mii de ori pe secundă, deci câmpul din glob este variabil, nu electrostatic.", k: ["el"] },
        { x: 46.1, y: 22.5, t: "Firele luminoase", d: "Pornesc de la electrod spre sticlă, aproximativ de-a lungul liniilor de câmp. Gazul rarefiat din glob luminează când trece curent prin el.", k: ["fir"] },
        { x: 85.6, y: 29.1, t: "Degetul", d: "Corpul conduce curentul electric. Lângă deget câmpul devine mai intens, de aceea firul de acolo este mai luminos.", k: ["deg"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Sarcinile în repaus creează un câmp electrostatic. Intensitatea lui ${q("E")} = ${fr(q("F"), q("q"))} se măsoară în N/C; pentru o sarcină punctiformă ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}.</p><p>Liniile de câmp pornesc de la sarcinile pozitive, se termină pe cele negative și nu se intersectează. Între două plăci încărcate cu sarcini opuse câmpul este uniform.</p>` },
    { t: "marimi", lista: ["E", "F", "q", "Q", "kc", "r"] },
    { t: "concepte", lista: ["câmp electrostatic", "intensitatea câmpului electric", "sarcină de probă", "linii de câmp", "câmp uniform"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Care este unitatea intensității câmpului electric în SI?", opt: ["N/kg", "N/C", "C/N", "N·C"], c: 1, ex: "[E] = N/C." },
    { id: "q2", tip: "unic", text: "De unde pornesc liniile câmpului electric?", opt: ["De la sarcinile negative", "De la sarcinile pozitive", "De la orice corp care are masă", "De la polul nord al magnetului"], c: 1, ex: "Liniile pornesc de la sarcinile pozitive și se termină pe cele negative." },
    { id: "q3", tip: "unic", text: "Distanța până la sarcina care creează câmpul s-a mărit de 2 ori. Cum s-a schimbat intensitatea câmpului?", opt: ["A scăzut de 2 ori", "A scăzut de 4 ori", "A crescut de 4 ori", "Nu s-a schimbat"], c: 1, ex: "E = k|Q|/r² scade cu pătratul distanței." },
    { id: "q4", tip: "af", text: "Liniile câmpului electric se pot intersecta.", c: false, ex: "Fals. În fiecare punct câmpul are o singură direcție, deci liniile nu se intersectează." },
    { id: "q5", tip: "af", text: "Asupra unui electron câmpul electric acționează cu o forță orientată opus vectorului E.", c: true, ex: "Adevărat: sarcina electronului este negativă." },
    { id: "q6", tip: "mult", text: "Bifează afirmațiile corecte despre câmpul uniform.", opt: ["Intensitatea lui este aceeași în toate punctele", "Liniile lui sunt paralele și la distanțe egale", "Se obține între două plăci încărcate cu sarcini opuse", "Liniile lui sunt cercuri concentrice"], c: [0, 1, 2], ex: "Câmpul uniform are aceeași intensitate peste tot; liniile lui sunt paralele și echidistante." },
    { id: "q7", tip: "comp", text: "Asupra unei sarcini de 4&nbsp;μC, aflate într-un câmp cu intensitatea de 500&nbsp;N/C, acționează o forță de ___ mN.", num: true, c: [2], ex: `F = qE = 4${p10(-6)}&nbsp;C × 500&nbsp;N/C = ${s("2", -3, "N")} = 2&nbsp;mN.` },
    { id: "q8", tip: "unic", text: "Depinde intensitatea câmpului de valoarea sarcinii de probă?", opt: ["Da, crește odată cu ea", "Da, scade odată cu ea", "Nu, depinde doar de sursa câmpului și de punctul ales", "Depinde de semnul ei"], c: 2, ex: "De sarcina de probă depinde forța, dar raportul F/q rămâne același." },
    { id: "q9", tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.", st: [`Intensitatea câmpului electric ${q("E")}`, `Sarcina electrică ${q("q")}`, `Forța ${q("F")}`, `Coeficientul ${q("kc")}`], dr: ["N", "N·m²/C²", "N/C", "C"], c: [2, 3, 0, 1] }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Asupra unei sarcini de ${s("3", -6, "C")} câmpul acționează cu forța de ${s("6", -3, "N")}. Determină intensitatea câmpului.`,
      cer: [{ l: q("E"), u: "N/C", v: 2000 }], indiciu: "E = F/q.",
      rez: { seDa: [`${q("q")} = ${s("3", -6, "C")}`, `${q("F")} = ${s("6", -3, "N")}`], si: ["datele sunt în SI"], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr(`6${p10(-3)}&nbsp;N`, `3${p10(-6)}&nbsp;C`)} = 2000&nbsp;N/C`], r: `${q("E")} = 2000&nbsp;N/C` } },
    { id: "p2", nivel: 1, text: `O sarcină de 5&nbsp;nC se află într-un câmp cu intensitatea de ${s("4", 4, "N/C")}. Ce forță acționează asupra ei?`,
      cer: [{ l: q("F"), u: U(-4, "N"), v: 2 }], indiciu: "1&nbsp;nC = 10<sup>−9</sup>&nbsp;C; F = qE.",
      rez: { seDa: [`${q("q")} = 5&nbsp;nC`, `${q("E")} = ${s("4", 4, "N/C")}`], si: [`${q("q")} = ${s("5", -9, "C")}`], pasi: [`${q("F")} = ${q("q")} · ${q("E")} = 5${p10(-9)} × 4${p10(4)}&nbsp;N = ${s("2", -4, "N")}`], r: `${q("F")} = ${s("2", -4, "N")}` } },
    { id: "p3", nivel: 2, text: `Determină intensitatea câmpului creat în aer de sarcina de ${s("2", -8, "C")} la distanțele de 30&nbsp;cm și 60&nbsp;cm de ea.`,
      cer: [{ l: `${q("E")}<sub>1</sub>`, u: "N/C", v: 2000 }, { l: `${q("E")}<sub>2</sub>`, u: "N/C", v: 500 }], indiciu: "Când distanța crește de 2 ori, intensitatea scade de 4 ori.",
      rez: { seDa: [`${q("Q")} = ${s("2", -8, "C")}`, `${q("r")}<sub>1</sub> = 30&nbsp;cm`, `${q("r")}<sub>2</sub> = 60&nbsp;cm`], si: [`${q("r")}<sub>1</sub> = 0,3&nbsp;m; ${q("r")}<sub>2</sub> = 0,6&nbsp;m`], pasi: [`${q("E")}<sub>1</sub> = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,3<sup>2</sup>")}&nbsp;N/C = 2000&nbsp;N/C`, `${q("E")}<sub>2</sub> = ${fr(`${q("E")}<sub>1</sub>`, "4")} = 500&nbsp;N/C`], r: "2000&nbsp;N/C; 500&nbsp;N/C" } },
    { id: "p4", nivel: 2, text: `La ce distanță de sarcina de ${s("4", -9, "C")} intensitatea câmpului în aer este de 900&nbsp;N/C?`,
      cer: [{ l: q("r"), u: "m", v: 0.2 }], indiciu: "Exprimă r din formula E = k|Q|/r².",
      rez: { seDa: [`${q("Q")} = ${s("4", -9, "C")}`, `${q("E")} = 900&nbsp;N/C`], si: ["datele sunt în SI"], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}|${q("Q")}|`, q("E")))} = ${rad(fr(`9${p10(9)} × 4${p10(-9)}`, "900"))}&nbsp;m = ${rad("0,04")}&nbsp;m = 0,2&nbsp;m`], r: `${q("r")} = 0,2&nbsp;m` } },
    { id: "p5", nivel: 2, text: `Un electron se află într-un câmp cu intensitatea de ${s("1,5", 4, "N/C")}. Determină forța electrică și forța de atracție a Pământului asupra lui. Masa electronului este ${s("9,1", -31, "kg")}, g = 9,8&nbsp;N/kg.`,
      cer: [{ l: `${q("F")}<sub>el</sub>`, u: U(-15, "N"), v: 2.4 }, { l: `${q("F")}<sub>g</sub>`, u: U(-30, "N"), v: 8.918 }], indiciu: "F = eE; forța de atracție a Pământului este mg.",
      rez: { seDa: [`${q("E")} = ${s("1,5", 4, "N/C")}`, `${q("e")} = ${EL}`, `${q("m")} = ${s("9,1", -31, "kg")}`], si: ["datele sunt în SI"], pasi: [`${q("F")}<sub>el</sub> = ${q("e")}${q("E")} = 1,6${p10(-19)} × 1,5${p10(4)}&nbsp;N = ${s("2,4", -15, "N")}`, `${q("F")}<sub>g</sub> = ${q("m")}${q("g")} = 9,1${p10(-31)} × 9,8&nbsp;N ≈ ${s("8,9", -30, "N")}`], r: `${s("2,4", -15, "N")}; ${s("8,9", -30, "N")}: forța electrică este de circa 10<sup>14</sup> ori mai mare` } },
    { id: "p6", nivel: 3, text: "Sarcinile de +4&nbsp;nC și −4&nbsp;nC se află în aer la 20&nbsp;cm una de alta. Determină intensitatea câmpului la mijlocul distanței dintre ele și forța care ar acționa acolo asupra unei sarcini de 1&nbsp;nC.",
      cer: [{ l: q("E"), u: "N/C", v: 7200 }, { l: q("F"), u: U(-6, "N"), v: 7.2 }], indiciu: "La mijloc ambii vectori E sunt orientați spre sarcina negativă, deci se adună.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC`, `${q("q2")} = −4&nbsp;nC`, "d = 20&nbsp;cm", `${q("q")} = 1&nbsp;nC`], si: [`${q("r")} = 0,1&nbsp;m (până la fiecare sarcină)`, `4&nbsp;nC = ${s("4", -9, "C")}`], pasi: [`Fiecare sarcină creează la mijloc ${q("E")}<sub>1</sub> = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0,1<sup>2</sup>")}&nbsp;N/C = 3600&nbsp;N/C`, `Ambii vectori sunt orientați spre sarcina negativă: ${q("E")} = 2 × 3600&nbsp;N/C = 7200&nbsp;N/C`, `${q("F")} = ${q("q")}${q("E")} = 10<sup>−9</sup> × 7200&nbsp;N = ${s("7,2", -6, "N")}`], r: `${q("E")} = 7200&nbsp;N/C; ${q("F")} = ${s("7,2", -6, "N")}` } }
  ]
};

/* ===================== 2.6 ===================== */
T["2-6"] = {
  intro: "Un ac magnetic se rotește lângă un conductor parcurs de curent, iar două conductoare paralele cu curent se atrag sau se resping. Afli cum arată câmpul magnetic al curentului, de ce depinde inducția lui și cum interacționează conductoarele.",
  invata: [
    { t: "p", h: "Din clasele a VI-a și a VIII-a știi că în jurul magneților există un câmp magnetic. Ca și celelalte câmpuri, el se reprezintă prin linii de câmp, a căror formă se află cu ajutorul acului magnetic. Sensul liniilor coincide cu sensul în care arată polul nord al acului. În exteriorul unui magnet liniile ies din polul nord și intră în polul sud." },
    { t: "ist", img: "img/savant-oersted.webp", sursa: "După un portret de C. W. Eckersberg, 1822", titlu: "Hans Christian Ørsted (1777–1851)", h: "Fizician danez. În 1820 a observat că acul magnetic se rotește lângă un conductor parcurs de curent: curentul electric creează câmp magnetic." },
    { t: "ist", img: "img/savant-ampere.webp", sursa: "Portret în ulei, circa 1807", titlu: "André-Marie Ampère (1775–1836)", h: "Fizician și matematician francez. În același an, 1820, a arătat că interacțiunile magnetice sunt de fapt interacțiuni ale curenților electrici. Unitatea intensității curentului îi poartă numele." },
    { t: "fig", id: "foto-oersted", foto: "img/t26-oersted.webp", alt: "O busolă sub un fir de cupru întins, o baterie și un întrerupător", cap: "Experimentul lui Ørsted: acul magnetic se rotește sub conductorul parcurs de curent. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 87.1, y: 46.3, t: "Conductorul cu curentul I", d: "Întrerupătorul este închis și prin conductor trece curent, aici de la stânga la dreapta.", k: ["cur"] },
        { x: 58.8, y: 69.5, t: "Acul magnetic", d: "Se rotește până ajunge aproape perpendicular pe conductor. Polul nord N arată sensul câmpului de sub conductor. Dacă se schimbă sensul curentului, acul se rotește în partea opusă.", k: ["ac"] },
        { x: 35.0, y: 56.2, t: "Poziția fără curent", d: "Înainte de a închide circuitul, acul stă paralel cu conductorul, așezat pe direcția nord–sud. Linia întreruptă arată această poziție.", k: ["ini"] },
        { x: 55.1, y: 25.1, t: "Bateria și întrerupătorul", d: "Când circuitul se deschide, curentul încetează, iar acul revine la direcția nord–sud. Deci câmpul este creat de curent.", k: ["sur"] }
      ] },
    { t: "fig", id: "foto-fir", foto: "img/t26-fir.webp", alt: "Pilitură de fier așezată în cercuri pe un carton străbătut de un fir vertical de cupru", cap: "Pilitura de fier arată liniile câmpului magnetic din jurul unui conductor parcurs de curent. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59.5, y: 15.9, t: "Conductorul cu curentul I", d: "Curentul este orientat în sus. Câmpul magnetic există în jurul conductorului cât timp prin el trece curent.", k: ["fir"] },
        { x: 41.7, y: 24.3, t: "Regula burghiului (a mâinii drepte)", d: "Dacă burghiul înaintează în sensul curentului, sensul rotirii mânerului arată sensul liniilor. La fel, dacă cuprinzi conductorul cu mâna dreaptă cu degetul mare în sensul curentului, celelalte degete arată sensul liniilor.", k: ["reg"] },
        { x: 71.4, y: 52.9, t: "Liniile câmpului", d: "Sunt cercuri concentrice, aflate în plane perpendiculare pe conductor, cu centrul pe conductor. Privite de sus, pentru curentul orientat în sus, ele au sensul invers acelor de ceasornic.", k: ["lin"] },
        { x: 29.8, y: 39.7, t: "Pilitura de fier", d: "În câmp, firicelele se magnetizează și se așază de-a lungul liniilor. Ele arată forma liniilor, dar nu și sensul lor.", k: ["gr"] }
      ] },
    { t: "fig", id: "foto-mana", foto: "img/t26-mana.webp", alt: "O mână dreaptă cuprinde o bară verticală de cupru, cu degetul mare în sus", cap: "Regula mâinii drepte pentru un conductor parcurs de curent. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 56.5, y: 23.8, t: `Degetul mare: curentul`, d: "Se întinde de-a lungul conductorului, în sensul curentului. Aici curentul urcă.", k: ["cur"] },
        { x: 29.8, y: 74.1, t: `Celelalte degete: câmpul`, d: "Cele patru degete cuprind conductorul și arată sensul liniilor câmpului magnetic. În fața conductorului, câmpul este orientat spre dreapta.", k: ["deg"] },
        { x: 41.7, y: 8.7, t: `Verifică singur`, d: "Ia un creion în mâna dreaptă și îndreaptă degetul mare în jos: și sensul liniilor se schimbă.", k: ["maner"] }
      ] },
    { t: "def", titlu: "Câmpul magnetic al curentului", h: "<p>Liniile câmpului magnetic al unui conductor rectiliniu sunt <b>cercuri concentrice</b> cu centrul pe conductor. Sensul lor se află cu <b>regula mâinii drepte</b> (sau a burghiului): degetul mare întins arată sensul curentului, iar celelalte degete, care cuprind conductorul, arată sensul liniilor câmpului magnetic.</p>" },
    { t: "sim", nume: "campB" },
    { t: "def", titlu: "Inducția magnetică", h: `<p>Câmpul magnetic se caracterizează prin mărimea fizică vectorială numită <b>inducție magnetică</b> ${q("B")}. Unitatea ei în SI este <b>tesla</b> (T).</p><p>Inducția câmpului unui conductor rectiliniu crește odată cu intensitatea curentului și scade odată cu distanța până la conductor.</p>` },
    { t: "fbox", titlu: "inducției câmpului magnetic al conductorului rectiliniu", f: `${q("B")} = ${fr(`${q("mu0")} · ${q("I")}`, `2π · ${q("r")}`)}`, q: ["B", "mu0", "I", "r"],
      forme: { I: `${q("I")} = ${fr(`2π · ${q("r")} · ${q("B")}`, q("mu0"))}`, r: `${q("r")} = ${fr(`${q("mu0")} · ${q("I")}`, `2π · ${q("B")}`)}` },
      nota: `Constanta magnetică ${q("mu0")} = ${MU0}. Formula este scrisă pentru vid; în aer valoarea este practic aceeași.` },
    { t: "p", h: `În interiorul unui solenoid (o bobină lungă) câmpul magnetic este practic uniform, iar inducția lui este ${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))}, unde ${q("Ns")} este numărul de spire, iar ${q("l")} lungimea solenoidului.` },
    { t: "fig", id: "foto-bobina", foto: "img/t26-bobina.webp", alt: "O bobină din sârmă groasă de cupru înfășurată pe un tub transparent", cap: "Câmpul magnetic al unui solenoid: uniform în interior, ca al unui magnet bară în exterior. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 50.0, t: "Câmpul din interior", d: "Liniile sunt paralele și la distanțe egale: câmpul este practic uniform. Lângă capete el devine mai slab.", k: ["int"] },
        { x: 50.0, y: 74.1, t: "Câmpul din exterior", d: "Liniile ies din polul nord și intră în polul sud, ca la un magnet bară. Sunt linii închise.", k: ["ext"] },
        { x: 22.3, y: 79.4, t: "Sensul curentului", d: "În partea din față a spirelor, curentul coboară. Dacă degetele mâinii drepte cuprind bobina în sensul curentului, degetul mare arată sensul câmpului din interior.", k: ["cur"] },
        { x: 96.4, y: 39.7, t: "Polii bobinei", d: "Capătul din care ies liniile este polul nord N, celălalt este polul sud S. Dacă se schimbă sensul curentului, polii se schimbă între ei.", k: ["pol"] }
      ] },
    { t: "p", h: `Din clasa a VIII-a știi că asupra unui conductor parcurs de curent, aflat într-un câmp magnetic perpendicular pe el, acționează <b>forța electromagnetică</b> ${q("F")} = ${q("B")}${q("I")}${q("l")}, unde ${q("l")} este lungimea porțiunii de conductor aflate în câmp.` },
    { t: "fbox", titlu: "forței electromagnetice", f: `${q("F")} = ${q("B")} · ${q("I")} · ${q("l")}`, q: ["F", "B", "I", "l"],
      forme: { B: `${q("B")} = ${fr(q("F"), `${q("I")} · ${q("l")}`)}`, I: `${q("I")} = ${fr(q("F"), `${q("B")} · ${q("l")}`)}` } },
    { t: "p", h: "Două conductoare parcurse de curent, aflate unul lângă altul, interacționează: fiecare se află în câmpul magnetic al celuilalt. Ampère a stabilit experimental:" },
    { t: "fig", id: "foto-benzi", foto: "img/t26-benzi.webp", alt: "Două benzi subțiri de cupru într-o ramă de lemn: în stânga se curbează una spre alta, în dreapta se depărtează", cap: "Interacțiunea a două conductoare paralele parcurse de curent. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.0, y: 27.8, t: "Curenți de același sens", d: "Conductoarele se atrag: forțele sunt orientate unul spre altul și sunt egale în modul. Benzile sunt subțiri și flexibile, de aceea se curbează; în desen curbarea este mărită.", k: ["atr"] },
        { x: 75.0, y: 27.8, t: "Curenți de sensuri opuse", d: "Conductoarele se resping: forțele sunt orientate în afară și sunt egale în modul.", k: ["resp"] }
      ] },
    { t: "def", titlu: "Interacțiunea conductoarelor paralele", h: `<p>Conductoarele paralele parcurse de curenți <b>de același sens se atrag</b>, iar cele parcurse de curenți <b>de sensuri opuse se resping</b>.</p><p>Primul conductor creează în locul celui de-al doilea câmpul ${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)}, iar acest câmp acționează asupra lui cu forța ${q("F")} = ${q("B")}${q("I2")}${q("l")}.</p>` },
    { t: "fbox", titlu: "forței de interacțiune a conductoarelor paralele", f: `${q("F")} = ${fr(`${q("mu0")} · ${q("I1")} · ${q("I2")} · ${q("l")}`, `2π · ${q("r")}`)}`, q: ["F", "mu0", "I1", "I2", "l", "r"] },
    { t: "sim", nume: "conductoare" },
    { t: "stop", q: "Intensitățile curenților din ambele conductoare paralele s-au mărit de 2 ori. Cum s-a schimbat forța de interacțiune?",
      opt: ["A crescut de 2 ori", "A crescut de 4 ori", "Nu s-a schimbat", "A scăzut de 2 ori"], c: 1,
      ex: "Forța este proporțională cu produsul I₁ · I₂: 2 × 2 = 4.",
      indiciu: "Ambii curenți apar în formulă, la numărător." },
    { t: "exemplu", enunt: "Determină inducția câmpului magnetic la distanța de 10&nbsp;cm de un conductor rectiliniu lung, parcurs de un curent de 15&nbsp;A.",
      seDa: [`${q("I")} = 15&nbsp;A`, `${q("r")} = 10&nbsp;cm`, `${q("mu0")} = ${MU0}`], si: [`${q("r")} = 0,1&nbsp;m`],
      pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 15`, "2π × 0,1")}&nbsp;T = ${s("3", -5, "T")}`], r: `${q("B")} = ${s("3", -5, "T")}` },
    { t: "exemplu", enunt: "Două conductoare paralele cu lungimea de 2&nbsp;m se află la 25&nbsp;cm unul de altul și sunt parcurse de curenți de același sens, de 25&nbsp;A și 30&nbsp;A. Determină forța de interacțiune.",
      seDa: [`${q("I1")} = 25&nbsp;A`, `${q("I2")} = 30&nbsp;A`, `${q("l")} = 2&nbsp;m`, `${q("r")} = 25&nbsp;cm`], si: [`${q("r")} = 0,25&nbsp;m`],
      pasi: [`${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 25 × 30 × 2`, "2π × 0,25")}&nbsp;N = ${s("1,2", -3, "N")}`], r: `${q("F")} = ${s("1,2", -3, "N")}; conductoarele se atrag` },
    { t: "ext", titlu: "Pentru curioși", h: "Până în anul 2019 unitatea curentului, amperul, era definită chiar prin această interacțiune: 1&nbsp;A este curentul care, trecând prin două conductoare paralele aflate în vid la 1&nbsp;m unul de altul, produce o forță de 2·10<sup>−7</sup>&nbsp;N pe fiecare metru de conductor." },
    { t: "fig", id: "foto-macara", foto: "img/t26-macara.webp", alt: "Un electromagnet rotund, suspendat de o macara, ține bucăți de fier vechi", cap: "Electromagnetul unei macarale ridică fier vechi. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 46.3, t: "Electromagnetul", d: "Conține o bobină cu multe spire și un miez de fier, care întărește mult câmpul magnetic.", k: ["mag"] },
        { x: 57.3, y: 26.5, t: "Cablurile electrice", d: "Prin ele ajunge curentul la bobină. Când macaragiul întrerupe curentul, câmpul aproape dispare, iar fierul cade.", k: ["cab"] },
        { x: 24.6, y: 58.2, t: "Fierul vechi", d: "Fierul și multe oțeluri se magnetizează și sunt atrase. Cuprul și aluminiul nu sunt atrase, de aceea electromagnetul ajută și la sortarea metalelor.", k: ["fier"] }
      ] },
    { t: "ext", titlu: "Lucrare de laborator pe FizicaLab", h: `Câmpul magnetic al curentului poate fi întărit cu un miez de fier: așa se obține electromagnetul. În laboratorul virtual FizicaLab poți cerceta de ce depinde forța de atracție a unui electromagnet: <a href="https://sergiugod.github.io/fizicalab/lucrari/cl9-ll1.html?lang=ro" target="_blank" rel="noopener">Forța de atracție a electromagnetului ↗</a>.` },
    { t: "ret", titlu: "Reține", h: `<p>Curentul electric creează în jurul conductorului un câmp magnetic; liniile lui sunt cercuri concentrice, iar sensul se află cu regula mâinii drepte. Inducția câmpului conductorului rectiliniu ${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} se măsoară în tesla.</p><p>Conductoarele paralele cu curenți de același sens se atrag, iar cele cu curenți de sensuri opuse se resping: ${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}.</p>` },
    { t: "marimi", lista: ["B", "I", "I1", "I2", "r", "l", "Ns", "mu0", "F"] },
    { t: "concepte", lista: ["câmp magnetic", "inducție magnetică", "regula mâinii drepte", "solenoid", "forța electromagnetică", "conductoarele paralele", "tesla"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cine a descoperit că în jurul unui conductor parcurs de curent apare un câmp magnetic?", opt: ["Coulomb", "Ørsted", "Newton", "Maxwell"], c: 1, ex: "Ørsted, în 1820, observând rotirea acului magnetic lângă un conductor cu curent." },
    { id: "q2", tip: "unic", text: "Ce formă au liniile câmpului magnetic al unui conductor rectiliniu?", opt: ["Drepte paralele cu conductorul", "Cercuri concentrice cu centrul pe conductor", "Drepte care pornesc din conductor", "Spirale"], c: 1, ex: "Liniile sunt cercuri concentrice, în plane perpendiculare pe conductor." },
    { id: "q3", tip: "unic", text: "Cum interacționează două conductoare paralele parcurse de curenți de același sens?", opt: ["Se atrag", "Se resping", "Nu interacționează", "Se rotesc"], c: 0, ex: "Curenții de același sens se atrag; cei de sensuri opuse se resping." },
    { id: "q4", tip: "af", text: "Dacă intensitatea curentului crește de 2 ori, inducția câmpului magnetic al conductorului rectiliniu crește de 2 ori.", c: true, ex: "Adevărat: B este direct proporțională cu I." },
    { id: "q5", tip: "af", text: "Dacă distanța până la conductor crește de 2 ori, inducția câmpului magnetic crește de 2 ori.", c: false, ex: "Fals: B = μ₀I/(2πr) scade de 2 ori." },
    { id: "q6", tip: "mult", text: "De ce depinde forța de interacțiune a două conductoare paralele?", opt: ["De intensitățile curenților", "De lungimea conductoarelor", "De distanța dintre ele", "De culoarea izolației"], c: [0, 1, 2], ex: "F = μ₀I₁I₂l/(2πr)." },
    { id: "q7", tip: "comp", text: `La distanța de 1&nbsp;m de un conductor lung parcurs de un curent de 5&nbsp;A inducția câmpului magnetic este ___ ${p10(-6)} T.`, num: true, c: [1], ex: `B = 2${p10(-7)} × 5 / 1 = ${s("1", -6, "T")}.` },
    { id: "q8", tip: "unic", text: "Care este unitatea inducției magnetice în SI?", opt: ["Weberul", "Tesla", "Newtonul pe coulomb", "Amperul"], c: 1, ex: "[B] = T (tesla)." },
    { id: "q9", tip: "unic", text: "Cum se află sensul liniilor câmpului magnetic al unui conductor cu curent?", opt: ["Cu regula mâinii drepte (a burghiului)", "Cu regula mâinii stângi", "Cu dinamometrul", "Cu legea lui Coulomb"], c: 0, ex: "Degetul mare al mâinii drepte în sensul curentului, celelalte degete arată sensul liniilor." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină inducția câmpului magnetic la 5&nbsp;cm de un conductor rectiliniu lung parcurs de un curent de 10&nbsp;A.",
      cer: [{ l: q("B"), u: U(-5, "T"), v: 4 }], indiciu: "μ₀/(2π) = 2·10<sup>−7</sup>&nbsp;N/A².",
      rez: { seDa: [`${q("I")} = 10&nbsp;A`, `${q("r")} = 5&nbsp;cm`], si: [`${q("r")} = 0,05&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 10`, "2π × 0,05")}&nbsp;T = ${s("4", -5, "T")}`], r: `${q("B")} = ${s("4", -5, "T")}` } },
    { id: "p2", nivel: 1, text: "Un conductor cu lungimea de 10&nbsp;cm, parcurs de un curent de 5&nbsp;A, se află într-un câmp magnetic uniform cu inducția de 0,2&nbsp;T, perpendicular pe liniile câmpului. Ce forță acționează asupra conductorului?",
      cer: [{ l: q("F"), u: "N", v: 0.1 }], indiciu: "F = BIl.",
      rez: { seDa: [`${q("B")} = 0,2&nbsp;T`, `${q("I")} = 5&nbsp;A`, `${q("l")} = 10&nbsp;cm`], si: [`${q("l")} = 0,1&nbsp;m`], pasi: [`${q("F")} = ${q("B")}${q("I")}${q("l")} = 0,2&nbsp;T × 5&nbsp;A × 0,1&nbsp;m = 0,1&nbsp;N`], r: `${q("F")} = 0,1&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Două conductoare paralele lungi, aflate la 4&nbsp;cm unul de altul, sunt parcurse de curenți de câte 20&nbsp;A. Determină inducția câmpului primului conductor în locul celui de-al doilea și forța care acționează asupra unei porțiuni de 1&nbsp;m din al doilea conductor.",
      cer: [{ l: q("B"), u: U(-4, "T"), v: 1 }, { l: q("F"), u: U(-3, "N"), v: 2 }], indiciu: "Calculează B, apoi F = BI₂l.",
      rez: { seDa: [`${q("I1")} = ${q("I2")} = 20&nbsp;A`, `${q("r")} = 4&nbsp;cm`, `${q("l")} = 1&nbsp;m`], si: [`${q("r")} = 0,04&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 20`, "2π × 0,04")}&nbsp;T = ${s("1", -4, "T")}`, `${q("F")} = ${q("B")}${q("I2")}${q("l")} = 10<sup>−4</sup> × 20 × 1&nbsp;N = ${s("2", -3, "N")}`], r: `${q("B")} = ${s("1", -4, "T")}; ${q("F")} = ${s("2", -3, "N")}` } },
    { id: "p4", nivel: 2, text: "Un solenoid cu lungimea de 25&nbsp;cm are 500 de spire și este parcurs de un curent de 2&nbsp;A. Determină inducția câmpului magnetic din interiorul lui.",
      cer: [{ l: q("B"), u: U(-3, "T"), v: 5.027 }], indiciu: "B = μ₀NI/l; π ≈ 3,14.",
      rez: { seDa: [`${q("Ns")} = 500`, `${q("l")} = 25&nbsp;cm`, `${q("I")} = 2&nbsp;A`], si: [`${q("l")} = 0,25&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))} = ${fr(`4 × 3,14 × 10<sup>−7</sup> × 500 × 2`, "0,25")}&nbsp;T ≈ ${s("5", -3, "T")}`], r: `${q("B")} ≈ ${s("5", -3, "T")} = 5&nbsp;mT` } },
    { id: "p5", nivel: 2, text: `La ce distanță de un conductor rectiliniu lung, parcurs de un curent de 8&nbsp;A, inducția câmpului magnetic este ${s("2", -5, "T")}?`,
      cer: [{ l: q("r"), u: "cm", v: 8 }], indiciu: "r = μ₀I/(2πB).",
      rez: { seDa: [`${q("I")} = 8&nbsp;A`, `${q("B")} = ${s("2", -5, "T")}`], si: ["datele sunt în SI"], pasi: [`${q("r")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("B")}`)} = ${fr(`4π${p10(-7)} × 8`, `2π × 2${p10(-5)}`)}&nbsp;m = 0,08&nbsp;m`], r: `${q("r")} = 0,08&nbsp;m = 8&nbsp;cm` } },
    { id: "p6", nivel: 3, text: "Două conductoare paralele lungi, aflate la 20&nbsp;cm unul de altul, sunt parcurse de curenți de 30&nbsp;A și 10&nbsp;A. Determină inducția câmpului magnetic rezultant la mijlocul distanței dintre ele, dacă curenții au: a) același sens; b) sensuri opuse.",
      cer: [{ l: `a) ${q("B")}`, u: U(-5, "T"), v: 4 }, { l: `b) ${q("B")}`, u: U(-5, "T"), v: 8 }], indiciu: "Între conductoare, câmpurile curenților de același sens sunt opuse, iar ale curenților de sensuri opuse au același sens.",
      rez: { seDa: [`${q("I1")} = 30&nbsp;A`, `${q("I2")} = 10&nbsp;A`, "d = 20&nbsp;cm"], si: [`${q("r")} = 0,1&nbsp;m (până la fiecare conductor)`], pasi: [`${q("B")}<sub>1</sub> = ${fr(`4π${p10(-7)} × 30`, "2π × 0,1")}&nbsp;T = ${s("6", -5, "T")}; &nbsp; ${q("B")}<sub>2</sub> = ${fr(`4π${p10(-7)} × 10`, "2π × 0,1")}&nbsp;T = ${s("2", -5, "T")}`, `a) Același sens al curenților: la mijloc câmpurile sunt opuse, ${q("B")} = ${q("B")}<sub>1</sub> − ${q("B")}<sub>2</sub> = ${s("4", -5, "T")}`, `b) Sensuri opuse: câmpurile au același sens, ${q("B")} = ${q("B")}<sub>1</sub> + ${q("B")}<sub>2</sub> = ${s("8", -5, "T")}`], r: `a) ${s("4", -5, "T")}; b) ${s("8", -5, "T")}` } }
  ]
};

/* ===================== 2.7 ===================== */
T["2-7"] = {
  intro: "Câmpul electric acționează asupra oricărei sarcini, iar câmpul magnetic doar asupra celor care se mișcă. Afli ce forțe acționează asupra particulelor încărcate în aceste câmpuri și cum se află sensul forței lorentziene.",
  invata: [
    { t: "p", h: "Fiecare câmp are o sursă: câmpul gravitațional este creat de corpurile care au masă, câmpul electrostatic de sarcinile aflate în repaus, iar câmpul magnetic de curenții electrici și de magneți. Prin acțiunea asupra corpurilor de probă putem afla ce câmp există într-un punct al spațiului." },
    { t: "def", titlu: "Forța electrică", h: `<p>Asupra unei sarcini ${q("q")}, aflate într-un câmp electric cu intensitatea ${q("E")}, acționează forța ${q("F")} = ${q("q")}${q("E")}. Câmpul electric acționează <b>atât asupra sarcinilor în repaus, cât și asupra celor în mișcare</b>, iar forța <b>nu depinde de viteza</b> sarcinii.</p>` },
    { t: "p", h: `O particulă încărcată care se mișcă formează un curent electric elementar. Asupra unui conductor cu curent câmpul magnetic acționează cu forța ${q("F")} = ${q("B")}${q("I")}${q("l")}. Această forță este suma forțelor care acționează asupra tuturor electronilor liberi din conductor. Asupra fiecărei particule în mișcare acționează forța numită <span class="gl" data-d="Forța cu care câmpul magnetic acționează asupra unei particule încărcate aflate în mișcare.">forța lorentziană</span>.` },
    { t: "def", titlu: "Forța lorentziană", h: `<p>Asupra unei particule cu sarcina ${q("q")}, care se mișcă cu viteza ${q("v")} perpendicular pe liniile unui câmp magnetic uniform cu inducția ${q("B")}, acționează forța lorentziană ${q("FL")} = ${q("q")}${q("v")}${q("B")}.</p><p>Câmpul magnetic acționează <b>numai asupra sarcinilor în mișcare</b>. Dacă particula stă pe loc sau se mișcă de-a lungul liniilor câmpului, forța lorentziană este nulă.</p>` },
    { t: "fbox", titlu: "forței lorentziene", f: `${q("FL")} = ${q("q")} · ${q("v")} · ${q("B")}`, q: ["FL", "q", "v", "B"],
      forme: { v: `${q("v")} = ${fr(q("FL"), `${q("q")} · ${q("B")}`)}`, B: `${q("B")} = ${fr(q("FL"), `${q("q")} · ${q("v")}`)}` },
      nota: "Formula este valabilă când viteza este perpendiculară pe liniile câmpului magnetic." },
    { t: "fig", id: "foto-palma", foto: "img/t27-mana.webp", alt: "Palma mâinii stângi, cu degetele întinse spre dreapta și degetul mare în sus", cap: "Regula mâinii stângi pentru forța lorentziană. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 43.7, t: `Liniile câmpului ${q("B")}`, d: "Câmpul este orientat spre interiorul desenului (semnul ×). Liniile intră în palma mâinii stângi.", k: ["B"] },
        { x: 64.0, y: 79.4, t: `Palma mâinii stângi`, d: "Se așază astfel încât liniile câmpului să intre în palmă.", k: ["mana"] },
        { x: 88.5, y: 52.9, t: `Viteza ${q("v")}`, d: "Cele patru degete întinse arată sensul vitezei sarcinii pozitive. Pentru electron degetele se îndreaptă opus vitezei.", k: ["v"] },
        { x: 55.1, y: 25.1, t: `Forța ${q("FL")}`, d: "Degetul mare, îndepărtat la 90°, arată sensul forței lorentziene.", k: ["F"] },
        { x: 94.9, y: 68.8, t: `Intensitatea curentului ${q("I")}`, d: "Sensul curentului coincide cu sensul mișcării sarcinilor pozitive. De aceea, pentru un conductor aflat în câmp, cele patru degete se așază în sensul curentului, iar degetul mare arată forța electromagnetică.", k: ["I"] }
      ] },
    { t: "def", titlu: "Regula mâinii stângi", h: "<p>Palma mâinii stângi se așază astfel încât liniile câmpului magnetic să intre în ea, iar cele patru degete întinse să arate sensul mișcării <b>sarcinii pozitive</b>. Atunci degetul mare, îndepărtat la 90°, arată sensul forței lorentziene.</p><p>Pentru o sarcină <b>negativă</b> (electron), cele patru degete se îndreaptă <b>opus</b> vitezei.</p><p>Aceeași regulă se aplică unui <b>conductor parcurs de curent</b>: cele patru degete arată sensul curentului, iar degetul mare arată sensul forței electromagnetice.</p>" },
    { t: "fig", id: "foto-proton", foto: "img/t27-proton.webp", alt: "Polul rotund al unui electromagnet, văzut de sus, cu traiectoria în semicerc a unui proton", cap: "Un proton intră într-un câmp magnetic uniform, descrie un semicerc și iese din câmp. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 68.8, y: 74.1, t: `Câmpul magnetic uniform`, d: "Este creat între polii unui electromagnet. Se vede numai polul de jos. Liniile câmpului intră în desen (semnul ×).", k: ["camp"] },
        { x: 18.6, y: 24.9, t: `Traiectoria`, d: "Până la câmp protonul se mișcă rectiliniu. În câmp descrie un arc de cerc (aici un semicerc), apoi iese din câmp și se mișcă din nou rectiliniu, în sens opus.", k: ["traj"] },
        { x: 56.5, y: 26, t: `Viteza`, d: "Viteza este tangentă la traiectorie. Modulul ei nu se schimbă, se schimbă doar direcția.", k: ["v"] },
        { x: 24.2, y: 64.5, t: `Forța lorentziană`, d: "Este mereu perpendiculară pe viteză și orientată spre centrul cercului. Verifică sensul cu regula mâinii stângi.", k: ["F"] }
      ] },
    { t: "p", h: "Forța lorentziană este mereu perpendiculară pe viteză. De aceea ea nu mărește și nu micșorează viteza particulei, ci doar îi schimbă direcția: într-un câmp magnetic uniform, particula care intră perpendicular pe linii se mișcă pe un cerc. În câmpul electric, dimpotrivă, forța poate mări sau micșora viteza particulei." },
    { t: "fig", id: "foto-fascicul", foto: "img/t27-fascicul.webp", alt: "Un balon de sticlă între două bobine mari; în balon, un cerc luminos de electroni văzut aproape din profil", cap: "Un fascicul de electroni se mișcă pe un cerc în câmpul magnetic a două bobine. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.1, y: 47.6, t: `Bobinele`, d: "Curentul din cele două bobine creează între ele un câmp magnetic aproape uniform.", k: ["bob"] },
        { x: 67.7, y: 31.7, t: `Câmpul ${q("B")}`, d: "Este orientat de-a lungul axei bobinelor.", k: ["B"] },
        { x: 55.1, y: 56.9, t: `Fasciculul de electroni`, d: "Electronii se mișcă pe un cerc aflat într-un plan perpendicular pe câmp; aici cercul se vede aproape din profil. Gazul rarefiat din balon luminează când este lovit de electroni, de aceea vedem traiectoria.", k: ["fas"] },
        { x: 44.6, y: 78.0, t: `Tunul de electroni`, d: "Un filament încălzit emite electroni, iar un câmp electric îi accelerează. Câmpul magnetic numai le curbează traiectoria.", k: ["tun"] }
      ] },
    { t: "sim", nume: "lorentz" },
    { t: "stop", q: "Un electron se mișcă spre dreapta într-un câmp magnetic orientat spre interiorul desenului. Încotro este orientată forța lorentziană?",
      opt: ["În sus", "În jos", "Spre dreapta", "Spre stânga"], c: 1,
      ex: "Pentru proton degetul mare ar arăta în sus. Pentru electron cele patru degete se îndreaptă opus vitezei (spre stânga), iar degetul mare arată în jos.",
      indiciu: "Aplică regula mâinii stângi și nu uita că electronul este negativ." },
    { t: "ist", img: "img/savant-lorentz.webp", sursa: "Fotografie: Fundația Nobel, 1902", titlu: "Hendrik Antoon Lorentz (1853–1928)", h: "Fizician olandez, laureat al Premiului Nobel (1902). A creat teoria electronică a substanței și a dedus expresia forței care acționează asupra unei sarcini în mișcare în câmpurile electric și magnetic." },
    { t: "exemplu", enunt: `Un electron intră cu viteza de ${s("2", 5, "m/s")} perpendicular pe liniile unui câmp magnetic uniform cu inducția de 0,5&nbsp;T. Ce forță acționează asupra lui?`,
      seDa: [`${q("v")} = ${s("2", 5, "m/s")}`, `${q("B")} = 0,5&nbsp;T`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 2${p10(5)} × 0,5&nbsp;N = ${s("1,6", -14, "N")}`], r: `${q("FL")} = ${s("1,6", -14, "N")}` },
    { t: "exemplu", enunt: `Un proton se mișcă cu viteza de ${s("5", 6, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de 0,04&nbsp;T. Ce forță acționează asupra lui? Ce intensitate ar trebui să aibă un câmp electric care să acționeze cu aceeași forță?`,
      seDa: [`${q("v")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0,04&nbsp;T`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 5${p10(6)} × 0,04&nbsp;N = ${s("3,2", -14, "N")}`, `${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")}, deci ${q("E")} = ${q("v")}${q("B")} = 5${p10(6)} × 0,04&nbsp;N/C = ${s("2", 5, "N/C")}`], r: `${q("FL")} = ${s("3,2", -14, "N")}; ${q("E")} = ${s("2", 5, "N/C")}` },
    { t: "fig", id: "foto-accelerator", foto: "img/t27-accelerator.webp", alt: "Un tunel lung, ușor curbat, cu un șir de magneți cilindrici albaștri", cap: "Tunelul unui accelerator de particule. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 18.6, y: 84.7, t: `Magneții`, d: "Forța lorentziană curbează traiectoria particulelor și le ține pe cerc. Cu cât particulele sunt mai rapide, cu atât câmpul trebuie să fie mai puternic.", k: ["mag"] },
        { x: 46.1, y: 55.6, t: `Fasciculul de particule`, d: "Se mișcă într-un tub vidat aflat în interiorul magneților. Energia particulelor este mărită de câmpul electric, nu de cel magnetic.", k: ["fas"] },
        { x: 74.4, y: 74.1, t: `Tunelul`, d: "Cel mai mare accelerator, LHC de la CERN, are un tunel circular cu lungimea de aproximativ 27 km.", k: ["tun"] }
      ] },
    { t: "fig", id: "foto-tub", foto: "img/t27-tub.webp", alt: "Un tub catodic scos din televizor, cu gât îngust, bobine de cupru și ecran lat", cap: "Tubul catodic al unui televizor vechi: câmpul magnetic abate fasciculul de electroni. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27.2, y: 62.2, t: `Tunul de electroni`, d: "Un catod încălzit emite electroni, pe care câmpul electric îi accelerează spre ecran.", k: ["tun"] },
        { x: 40.2, y: 29.1, t: `Bobinele de deviație`, d: "Creează un câmp magnetic perpendicular pe fascicul. Forța lorentziană abate electronii.", k: ["bob"] },
        { x: 59.5, y: 43.7, t: `Fasciculul de electroni`, d: "Fără câmp ar merge drept (linia întreruptă). După ce trece prin câmpul bobinelor, merge drept în altă direcție.", k: ["fas"] },
        { x: 78.1, y: 39.7, t: `Ecranul`, d: "Luminează în punctul lovit de electroni. Curentul din bobine se schimbă repede, iar fasciculul desenează imaginea linie cu linie.", k: ["ecr"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Forța lorentziană este folosită în acceleratoarele de particule, unde magneți puternici țin particulele pe traiectorii circulare, în spectrografele care separă atomii după masă și în vechile televizoare cu tub catodic, unde un câmp magnetic abătea fasciculul de electroni pe ecran. Ea explică și aurorele polare, despre care afli în tema următoare." },
    { t: "ret", titlu: "Reține", h: `<p>Câmpul electric acționează asupra sarcinilor în repaus și în mișcare: ${q("F")} = ${q("q")}${q("E")}, forța nu depinde de viteză. Câmpul magnetic acționează doar asupra sarcinilor în mișcare: ${q("FL")} = ${q("q")}${q("v")}${q("B")}, forța depinde de modulul și de direcția vitezei.</p><p>Sensul forței lorentziene se află cu regula mâinii stângi. Ea este perpendiculară pe viteză și schimbă doar direcția mișcării.</p>` },
    { t: "marimi", lista: ["FL", "F", "q", "e", "v", "B", "E"] },
    { t: "concepte", lista: ["forța lorentziană", "regula mâinii stângi", "forța electrică", "sarcini în mișcare", "curent electric elementar"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Asupra căror sarcini acționează câmpul magnetic?", opt: ["Asupra tuturor sarcinilor", "Doar asupra sarcinilor în repaus", "Doar asupra sarcinilor în mișcare", "Doar asupra sarcinilor pozitive"], c: 2, ex: "Câmpul magnetic acționează doar asupra sarcinilor în mișcare (care nu se mișcă de-a lungul liniilor)." },
    { id: "q2", tip: "unic", text: "Viteza particulei s-a mărit de 2 ori. Cum s-a schimbat forța lorentziană?", opt: ["A crescut de 2 ori", "A crescut de 4 ori", "Nu s-a schimbat", "A scăzut de 2 ori"], c: 0, ex: "F = qvB este direct proporțională cu v." },
    { id: "q3", tip: "af", text: "Forța lorentziană mărește modulul vitezei particulei.", c: false, ex: "Fals. Ea este perpendiculară pe viteză și schimbă doar direcția mișcării." },
    { id: "q4", tip: "af", text: "Câmpul electric acționează asupra unei sarcini aflate în repaus.", c: true, ex: "Adevărat: F = qE nu depinde de viteză." },
    { id: "q5", tip: "unic", text: "Cu ce regulă se află sensul forței lorentziene?", opt: ["Regula mâinii drepte", "Regula mâinii stângi", "Regula paralelogramului", "Regula burghiului"], c: 1, ex: "Regula mâinii stângi." },
    { id: "q6", tip: "mult", text: "De ce depinde modulul forței lorentziene?", opt: ["De sarcina particulei", "De viteza ei", "De inducția câmpului magnetic", "De masa particulei"], c: [0, 1, 2], ex: "F = qvB nu conține masa." },
    { id: "q7", tip: "comp", text: `Un proton se mișcă cu viteza de ${s("1", 6, "m/s")} perpendicular pe liniile unui câmp cu B = 1&nbsp;T. Forța lorentziană este ___ ${p10(-13)} N.`, num: true, c: [1.6], ex: `F = 1,6${p10(-19)} × 10<sup>6</sup> × 1&nbsp;N = ${s("1,6", -13, "N")}.` },
    { id: "q8", tip: "unic", text: "O particulă încărcată se mișcă de-a lungul liniilor unui câmp magnetic uniform. Cât este forța lorentziană?", opt: ["qvB", "Zero", "qE", "2qvB"], c: 1, ex: "Când viteza este paralelă cu liniile câmpului, forța lorentziană este nulă." },
    { id: "q9", tip: "unic", text: "Ce traiectorie are o particulă care intră perpendicular pe liniile unui câmp magnetic uniform?", opt: ["Linie dreaptă", "Parabolă", "Cerc", "Zigzag"], c: 2, ex: "Forța perpendiculară pe viteză curbează traiectoria într-un cerc." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Un proton se mișcă cu viteza de ${s("3", 6, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de 0,2&nbsp;T. Determină forța lorentziană.`,
      cer: [{ l: q("FL"), u: U(-14, "N"), v: 9.6 }], indiciu: "F = evB.",
      rez: { seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("B")} = 0,2&nbsp;T`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 3${p10(6)} × 0,2&nbsp;N = ${s("9,6", -14, "N")}`], r: `${q("FL")} = ${s("9,6", -14, "N")}` } },
    { id: "p2", nivel: 1, text: `Ce forță acționează asupra unui electron aflat într-un câmp electric cu intensitatea de ${s("5", 3, "N/C")}?`,
      cer: [{ l: q("F"), u: U(-16, "N"), v: 8 }], indiciu: "F = eE.",
      rez: { seDa: [`${q("E")} = ${s("5", 3, "N/C")}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("F")} = ${q("e")}${q("E")} = 1,6${p10(-19)} × 5${p10(3)}&nbsp;N = ${s("8", -16, "N")}`], r: `${q("F")} = ${s("8", -16, "N")}` } },
    { id: "p3", nivel: 2, text: `Un proton cu energia cinetică de ${s("8", -17, "J")} intră perpendicular pe liniile unui câmp magnetic cu inducția de 1&nbsp;T. Masa protonului este ${s("1,67", -27, "kg")}. Determină viteza protonului și forța lorentziană.`,
      cer: [{ l: q("v"), u: U(5, "m/s"), v: 3.095 }, { l: q("FL"), u: U(-14, "N"), v: 4.952 }], indiciu: "Din E<sub>c</sub> = mv²/2 află viteza.",
      rez: { seDa: [`E<sub>c</sub> = ${s("8", -17, "J")}`, `${q("B")} = 1&nbsp;T`, `${q("m")} = ${s("1,67", -27, "kg")}`], si: ["datele sunt în SI"], pasi: [`${q("v")} = ${rad(fr("2E<sub>c</sub>", q("m")))} = ${rad(fr(`2 × 8${p10(-17)}`, `1,67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3,1", 5, "m/s")}`, `${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 3,1${p10(5)} × 1&nbsp;N ≈ ${s("4,95", -14, "N")}`], r: `${q("v")} ≈ ${s("3,1", 5, "m/s")}; ${q("FL")} ≈ ${s("4,95", -14, "N")}` } },
    { id: "p4", nivel: 2, text: `Asupra unui proton care se mișcă cu viteza de ${s("2", 6, "m/s")} perpendicular pe liniile unui câmp magnetic acționează forța de ${s("3,2", -14, "N")}. Determină inducția câmpului.`,
      cer: [{ l: q("B"), u: "T", v: 0.1 }], indiciu: "B = F/(ev).",
      rez: { seDa: [`${q("v")} = ${s("2", 6, "m/s")}`, `${q("FL")} = ${s("3,2", -14, "N")}`], si: ["datele sunt în SI"], pasi: [`${q("B")} = ${fr(q("FL"), `${q("e")}${q("v")}`)} = ${fr(`3,2${p10(-14)}`, `1,6${p10(-19)} × 2${p10(6)}`)}&nbsp;T = 0,1&nbsp;T`], r: `${q("B")} = 0,1&nbsp;T` } },
    { id: "p5", nivel: 2, text: `Un proton intră cu viteza de 2000&nbsp;km/s perpendicular pe liniile unui câmp magnetic. Ce inducție are câmpul, dacă forța magnetică este egală cu forța cu care asupra protonului ar acționa un câmp electric cu intensitatea de ${s("4,5", 4, "N/C")}?`,
      cer: [{ l: q("B"), u: U(-2, "T"), v: 2.25 }], indiciu: "Egalează forțele: evB = eE.",
      rez: { seDa: [`${q("v")} = 2000&nbsp;km/s`, `${q("E")} = ${s("4,5", 4, "N/C")}`], si: [`${q("v")} = ${s("2", 6, "m/s")}`], pasi: [`${q("e")}${q("v")}${q("B")} = ${q("e")}${q("E")} &nbsp;⇒&nbsp; ${q("B")} = ${fr(q("E"), q("v"))}`, `${q("B")} = ${fr(`4,5${p10(4)}`, `2${p10(6)}`)}&nbsp;T = ${s("2,25", -2, "T")}`], r: `${q("B")} = ${s("2,25", -2, "T")} = 22,5&nbsp;mT` } },
    { id: "p6", nivel: 3, text: `O particulă încărcată negativ intră cu viteza de ${s("1", 7, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de ${s("2", -3, "T")}. Câmpul acționează asupra ei cu forța de ${s("3,2", -15, "N")}, iar energia ei cinetică este ${s("4,5", -17, "J")}. Determină sarcina și masa particulei. Ce particulă este?`,
      cer: [{ l: `|${q("q")}|`, u: U(-19, "C"), v: 1.6 }, { l: q("m"), u: U(-31, "kg"), v: 9 }], indiciu: "|q| = F/(vB); m = 2E<sub>c</sub>/v².",
      rez: { seDa: [`${q("v")} = ${s("1", 7, "m/s")}`, `${q("B")} = ${s("2", -3, "T")}`, `${q("FL")} = ${s("3,2", -15, "N")}`, `E<sub>c</sub> = ${s("4,5", -17, "J")}`], si: ["datele sunt în SI"], pasi: [`|${q("q")}| = ${fr(q("FL"), `${q("v")}${q("B")}`)} = ${fr(`3,2${p10(-15)}`, `10<sup>7</sup> × 2${p10(-3)}`)}&nbsp;C = ${s("1,6", -19, "C")}`, `${q("m")} = ${fr("2E<sub>c</sub>", `${q("v")}<sup>2</sup>`)} = ${fr(`2 × 4,5${p10(-17)}`, `(10<sup>7</sup>)<sup>2</sup>`)}&nbsp;kg = ${s("9", -31, "kg")}`], r: `|${q("q")}| = ${s("1,6", -19, "C")}; ${q("m")} = ${s("9", -31, "kg")}: este un electron` } }
  ]
};

/* ===================== 2.8 ===================== */
T["2-8"] = {
  intro: "Acul busolei arată mereu spre nord, iar pe cerul din nordul îndepărtat apar uneori lumini colorate. Ambele fenomene sunt legate de câmpul magnetic al Pământului. Afli de unde provine acest câmp și cum ne apără de particulele venite de la Soare.",
  invata: [
    { t: "p", h: "Pământul se află la aproximativ 150 de milioane de kilometri de Soare și se mișcă în jurul lui cu viteza de aproximativ 30&nbsp;km/s, parcurgând orbita în circa 365 de zile. Deosebim patru învelișuri ale Pământului: <b>litosfera</b>, <b>hidrosfera</b>, <b>atmosfera</b> și <b>biosfera</b>. În interiorul planetei se află scoarța, mantaua, nucleul lichid și nucleul solid." },
    { t: "p", h: "Nucleul lichid al Pământului conduce bine curentul electric. La rotirea Pământului în jurul axei, nucleele formează un fel de dinam electric uriaș, care creează câmpul magnetic al planetei. Câmpul nu este constant: valoarea și direcția lui se schimbă lent în timp." },
    { t: "fig", id: "foto-structura", foto: "img/t28-structura.webp", alt: "Pământul cu o parte decupată: se văd scoarța, mantaua, nucleul lichid și nucleul solid", cap: "Interiorul Pământului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 28.3, y: 33.1, t: "Scoarța", d: "Învelișul solid de la suprafață. Este foarte subțire: în medie câteva zeci de kilometri sub continente și mai puțin sub oceane.", k: ["scoarta"] },
        { x: 64.7, y: 33.1, t: "Mantaua", d: "Cel mai voluminos strat, format din roci fierbinți.", k: ["manta"] },
        { x: 57.3, y: 39.7, t: "Nucleul lichid", d: "Este format mai ales din fier topit, care conduce bine curentul electric. Mișcarea lui creează câmpul magnetic al Pământului.", k: ["lichid"] },
        { x: 51.3, y: 46.3, t: "Nucleul solid", d: "Se află în centru. Este format mai ales din fier și rămâne solid din cauza presiunii enorme, deși este foarte fierbinte.", k: ["solid"] }
      ] },
    { t: "ist", img: "img/savant-gilbert.webp", sursa: "Gravură colorată", titlu: "William Gilbert (1544–1603)", h: "Medic la curtea regală a Angliei. În cartea „Despre magnet” (1600) a descris circa 600 de experimente cu magneți și a comparat comportarea acului magnetic lângă o sferă magnetizată cu comportarea busolei pe Pământ. Concluzia lui: Pământul este un magnet uriaș." },
    { t: "fig", id: "foto-gilbert", foto: "img/t28-gilbert.webp", alt: "O sferă neagră de magnetit pe un suport de lemn, înconjurată de busole mici, lângă o lumânare și foi vechi", cap: "Experimentul lui Gilbert: ace magnetice în jurul unei sfere magnetizate. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 44.6, y: 55.6, t: "Sfera magnetizată", d: "Gilbert a cioplit o sferă din magnetit, un mineral magnetic natural, și a folosit-o ca model al Pământului.", k: ["sf"] },
        { x: 74.4, y: 43.7, t: "Acele magnetice", d: "Fiecare ac se așază de-a lungul liniilor câmpului sferei. La „ecuator” acele sunt paralele cu axa sferei, iar lângă poli se înclină spre sferă. La fel se comportă acul magnetic pe Pământ.", k: ["ac"] },
        { x: 55.1, y: 34.9, t: "Polii sferei", d: "Polul nord al acelor (roșu) este atras de polul sud al sferei.", k: ["pol"] }
      ] },
    { t: "fig", id: "foto-poli", foto: "img/t28-cer.webp", alt: "Pământul este un magnet uriaș: polul sud magnetic se află lângă polul nord geografic", cap: "Polii magnetici și polii geografici ai Pământului nu coincid. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 84.1, y: 50.0, t: "Liniile câmpului magnetic", d: "Seamănă cu liniile câmpului unui magnet bară. Acul busolei se orientează de-a lungul lor.", k: ["linii"] },
        { x: 47.6, y: 79.4, t: "Polii geografici", d: "Punctele prin care trece axa de rotație a Pământului.", k: ["geo"] },
        { x: 55.1, y: 39.7, t: "Polii magnetici", d: "Lângă Polul Nord geografic se află polul sud magnetic. De aceea polul nord al acului busolei, atras de el, arată spre nord. Magnetul bară este doar un model: în Pământ nu există un astfel de magnet.", k: ["mag"] }
      ] },
    { t: "fig", id: "foto-busola", foto: "img/t28-busola.webp", alt: "O busolă de alamă pe o piatră acoperită cu mușchi, în pădure", cap: "Busola în natură: acul se așază de-a lungul câmpului magnetic al Pământului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 65.5, y: 43.7, t: "Polul nord al acului", d: "Capătul roșu arată spre nord, pentru că este atras de polul sud magnetic al Pământului, aflat lângă Polul Nord geografic.", k: ["N"] },
        { x: 34.7, y: 58.2, t: "Polul sud al acului", d: "Capătul alb arată spre sud.", k: ["S"] },
        { x: 71.4, y: 26.5, t: "Direcția nord", d: "Busola arată nordul magnetic, care diferă puțin de cel geografic. Ține busola orizontal și departe de obiecte de fier, magneți și telefon.", k: ["nord"] }
      ] },
    { t: "def", titlu: "Câmpul magnetic al Pământului", h: `<p>Pământul este un magnet uriaș. <b>Polul sud magnetic</b> se află lângă Polul Nord geografic, iar <b>polul nord magnetic</b> lângă Polul Sud geografic. Polii magnetici nu coincid cu cei geografici și se deplasează lent.</p><p>La suprafața Pământului inducția câmpului magnetic este de aproximativ ${s("5", -5, "T")} și scade odată cu depărtarea de planetă.</p>` },
    { t: "def", titlu: "Magnetosfera și vântul solar", h: "<p>Câmpul magnetic al Pământului formează în jurul planetei un înveliș numit <b>magnetosferă</b>. Împreună cu ionosfera (stratul cel mai înalt al atmosferei, până la 1300&nbsp;km), ea ne apără de <b>vântul solar</b>: fluxul de particule încărcate (protoni și electroni) emise de Soare, mai ales în timpul erupțiilor solare.</p><p>Particulele vântului solar se mișcă cu viteze de 400–1000&nbsp;km/s și ajung la Pământ în 1–2 zile după erupție. Când ele ajung în câmpul magnetic al Pământului, îi schimbă caracteristicile: au loc <b>furtuni magnetice</b>.</p>" },
    { t: "fig", id: "foto-soare", foto: "img/t28-soare.webp", alt: "Marginea Soarelui cu o erupție uriașă de plasmă spre dreapta", cap: "O erupție solară aruncă în spațiu particule încărcate. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 12.8, y: 52.9, t: "Regiunile active", d: "Aici câmpul magnetic al Soarelui este foarte intens.", k: ["pete"] },
        { x: 49.1, y: 43.7, t: "Erupția", d: "Plasma este aruncată în spațiu cu viteze uriașe.", k: ["er"] },
        { x: 78.9, y: 33.1, t: "Vântul solar", d: "Este format mai ales din protoni și electroni. Particulele ajung la Pământ în câteva zile.", k: ["vant"] }
      ] },
    { t: "fig", id: "foto-magnetosfera", foto: "img/t28-cer.webp", alt: "Vântul solar comprimă câmpul magnetic al Pământului din partea Soarelui; centurile de radiație înconjoară Pământul", cap: "Magnetosfera Pământului și centurile de radiație (schemă; distanțele nu sunt la scară). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19.8, y: 26.5, t: "Vântul solar", d: "Particule încărcate emise de Soare, cu viteze de sute de kilometri pe secundă.", k: ["vant"] },
        { x: 31.2, y: 74.1, t: "Limita magnetosferei", d: "Din partea Soarelui vântul solar comprimă câmpul magnetic al Pământului; majoritatea particulelor îl ocolesc.", k: ["front"] },
        { x: 80.4, y: 50.0, t: "Liniile câmpului", d: "Pe partea opusă Soarelui câmpul este întins într-o „coadă” lungă.", k: ["linii"] },
        { x: 59.5, y: 63.5, t: "Centurile de radiație", d: "Particulele încărcate captate de câmp formează centura interioară (500–5000&nbsp;km, portocaliu) și cea exterioară (6000–30 000&nbsp;km, verde).", k: ["cent"] },
        { x: 47.6, y: 35.7, t: "Aurorele polare", d: "Particulele care pătrund de-a lungul liniilor câmpului ajung în atmosferă lângă poli.", k: ["aur"] }
      ] },
    { t: "p", h: "Particulele încărcate care intră în câmpul magnetic al Pământului sunt deviate de forța lorentziană. Majoritatea ocolesc planeta, iar o parte sunt captate și formează <b>centurile de radiație</b>: centura interioară, între 500 și 5000&nbsp;km, și centura exterioară, între 6000 și 30 000&nbsp;km deasupra suprafeței." },
    { t: "sim", nume: "magnetosfera" },
    { t: "def", titlu: "Aurorele polare", h: "<p>Particulele vântului solar, ghidate de liniile câmpului magnetic, pătrund în atmosferă în apropierea polilor. Ciocnindu-se cu atomii și moleculele din ionosferă, ele îi aduc în stare de excitare, iar aceștia emit lumină. Pe cerul nopții apar benzi roșii, albastre sau verzi-gălbui: <b>aurorele polare</b>.</p><p>Aurora boreală se observă între 60° și 80° latitudine nordică, iar aurora australă între 60° și 80° latitudine sudică.</p>" },
    { t: "fig", id: "foto-aurora", foto: "img/t28-aurora.webp", alt: "Aurore verzi și roșii pe cerul nopții, deasupra unor munți cu zăpadă și a unui lac", cap: "Aurora polară deasupra unui lac de munte. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 43.7, t: "Lumina verde", d: "Este emisă de oxigen la înălțimi de aproximativ 100–150 km.", k: ["verde"] },
        { x: 55.1, y: 11.9, t: "Lumina roșie", d: "Este emisă tot de oxigen, dar mai sus, la peste 200 km.", k: ["rosu"] },
        { x: 84.1, y: 26.5, t: "Razele", d: "Dungile luminoase urmează liniile câmpului magnetic al Pământului.", k: ["linii"] }
      ] },
    { t: "fig", id: "foto-oval", foto: "img/t28-oval.webp", alt: "Pământul noaptea, văzut de pe orbită, cu un inel verde de aurore", cap: "Aurora boreală văzută din spațiu formează un inel în jurul polului magnetic. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 61.0, y: 68.8, t: "Inelul aurorelor", d: "Particulele coboară de-a lungul liniilor câmpului, care intră în atmosferă pe un inel în jurul polului magnetic. De aceea aurora se vede rar departe de poli.", k: ["ov"] },
        { x: 87.8, y: 42.3, t: "Atmosfera", d: "Se vede ca un strat subțire și albastru la marginea Pământului.", k: ["atm"] },
        { x: 56.5, y: 49.2, t: "Regiunea polară", d: "În interiorul inelului aurorele sunt mai slabe și mai rare.", k: ["pol"] }
      ] },
    { t: "stop", q: "De ce aurorele polare se văd mai ales aproape de poli, nu la ecuator?",
      opt: ["Pentru că la poli este mai frig", "Pentru că liniile câmpului magnetic conduc particulele spre regiunile polare", "Pentru că la poli Soarele luminează mai puternic", "Pentru că la ecuator nu există atmosferă"], c: 1,
      ex: "Particulele încărcate se mișcă de-a lungul liniilor câmpului magnetic, care coboară spre Pământ în regiunile polare.",
      indiciu: "Gândește-te încotro duc liniile câmpului magnetic al Pământului." },
    { t: "exemplu", enunt: "Particulele vântului solar se mișcă cu viteza de 1000&nbsp;km/s. În cât timp ajung de la Soare la Pământ (150 000 000&nbsp;km)?",
      seDa: [`${q("v")} = 1000&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: [`${q("v")} = ${s("1", 6, "m/s")}`, `${q("r")} = ${s("1,5", 11, "m")}`],
      pasi: [`${q("t")} = ${fr(q("r"), q("v"))} = ${fr(`1,5${p10(11)}&nbsp;m`, `10<sup>6</sup>&nbsp;m/s`)} = ${s("1,5", 5, "s")} ≈ 41,7&nbsp;h`], r: `${q("t")} ≈ 41,7&nbsp;h, adică aproape 2 zile` },
    { t: "exemplu", enunt: `Un proton al vântului solar se mișcă cu viteza de ${s("4", 5, "m/s")} perpendicular pe liniile câmpului magnetic al Pământului, unde B = ${s("5", -5, "T")}. Ce forță acționează asupra lui?`,
      seDa: [`${q("v")} = ${s("4", 5, "m/s")}`, `${q("B")} = ${s("5", -5, "T")}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"],
      pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 4${p10(5)} × 5${p10(-5)}&nbsp;N = ${s("3,2", -18, "N")}`], r: `${q("FL")} = ${s("3,2", -18, "N")}` },
    { t: "ext", titlu: "Pentru curioși", h: "Rocile vulcanice păstrează direcția câmpului magnetic din momentul în care s-au răcit. Din ele geologii au aflat că polii magnetici ai Pământului și-au schimbat locurile de multe ori în ultimele milioane de ani. Unele păsări migratoare și țestoasele marine se orientează după câmpul magnetic al Pământului." },
    { t: "ret", titlu: "Reține", h: `<p>Pământul este un magnet uriaș: lângă Polul Nord geografic se află polul sud magnetic. Câmpul magnetic este creat de mișcarea nucleului lichid; la suprafață ${q("B")} ≈ ${s("5", -5, "T")}.</p><p>Magnetosfera ne apără de vântul solar. Particulele captate formează centurile de radiație, iar cele care ajung lângă poli produc aurorele polare. Vântul solar intens produce furtuni magnetice.</p>` },
    { t: "marimi", lista: ["B", "v", "FL"] },
    { t: "concepte", lista: ["câmpul magnetic al Pământului", "polul sud magnetic", "magnetosfera", "vântul solar", "centurile de radiație", "furtuni magnetice", "aurorele polare"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce pol magnetic se află lângă Polul Nord geografic?", opt: ["Polul nord magnetic", "Polul sud magnetic", "Niciunul", "Ambii poli"], c: 1, ex: "Polul sud magnetic; el atrage polul nord al acului busolei." },
    { id: "q2", tip: "unic", text: "Ce valoare aproximativă are inducția câmpului magnetic al Pământului la suprafață?", opt: ["5&nbsp;T", `${s("5", -5, "T")}`, `${s("5", 5, "T")}`, "0,5&nbsp;T"], c: 1, ex: `B ≈ ${s("5", -5, "T")}: un câmp slab, dar suficient pentru a orienta acul busolei.` },
    { id: "q3", tip: "af", text: "Magnetosfera ne apără de vântul solar.", c: true, ex: "Adevărat: câmpul magnetic deviază particulele încărcate venite de la Soare." },
    { id: "q4", tip: "af", text: "Aurorele polare se observă cel mai des la ecuator.", c: false, ex: "Fals: ele apar între 60° și 80° latitudine, aproape de poli." },
    { id: "q5", tip: "unic", text: "Din ce este format vântul solar?", opt: ["Din molecule de aer", "Din particule încărcate: protoni și electroni", "Din praf cosmic", "Din vapori de apă"], c: 1, ex: "Vântul solar este un flux de particule încărcate emise de Soare." },
    { id: "q6", tip: "mult", text: "Bifează învelișurile Pământului.", opt: ["Litosfera", "Hidrosfera", "Atmosfera", "Biosfera", "Heliosfera"], c: [0, 1, 2, 3], ex: "Cele patru învelișuri sunt litosfera, hidrosfera, atmosfera și biosfera." },
    { id: "q7", tip: "comp", text: "Centura interioară de radiație se întinde de la 500&nbsp;km până la ___ km deasupra suprafeței Pământului.", num: true, c: [5000], ex: "Centura interioară: 500–5000&nbsp;km; cea exterioară: 6000–30 000&nbsp;km." },
    { id: "q8", tip: "unic", text: "Ce sunt furtunile magnetice?", opt: ["Furtuni cu fulgere puternice", "Modificări ale câmpului magnetic al Pământului produse de vântul solar intens", "Vânturi foarte puternice la poli", "Schimbarea locului polilor geografici"], c: 1, ex: "Furtunile magnetice apar când particulele vântului solar intens schimbă caracteristicile câmpului magnetic terestru." },
    { id: "q9", tip: "unic", text: "Cât durează, în medie, ciclul activității solare?", opt: ["1 an", "11 ani", "30 de ani", "100 de ani"], c: 1, ex: "Numărul petelor solare și al erupțiilor se schimbă periodic, în medie o dată la 11 ani." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Particulele vântului solar se mișcă cu viteza de 500&nbsp;km/s. În cât timp parcurg distanța Soare–Pământ (150 000 000&nbsp;km)? Exprimă timpul în secunde și în ore.",
      cer: [{ l: q("t"), u: U(5, "s"), v: 3 }, { l: q("t"), u: "h", v: 83.33 }], indiciu: "t = r/v; 1&nbsp;h = 3600&nbsp;s.",
      rez: { seDa: [`${q("v")} = 500&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: ["se pot folosi kilometrii: unitățile se simplifică"], pasi: [`${q("t")} = ${fr(q("r"), q("v"))} = ${fr("150 000 000&nbsp;km", "500&nbsp;km/s")} = 300 000&nbsp;s = ${s("3", 5, "s")}`, `${q("t")} = ${fr("300 000", "3600")}&nbsp;h ≈ 83,3&nbsp;h`], r: `${s("3", 5, "s")} ≈ 83,3&nbsp;h (aproape 3,5 zile)` } },
    { id: "p2", nivel: 1, text: `Un electron se mișcă cu viteza de ${s("5", 5, "m/s")} perpendicular pe liniile câmpului magnetic al Pământului (B = ${s("5", -5, "T")}). Ce forță acționează asupra lui?`,
      cer: [{ l: q("FL"), u: U(-18, "N"), v: 4 }], indiciu: "F = evB.",
      rez: { seDa: [`${q("v")} = ${s("5", 5, "m/s")}`, `${q("B")} = ${s("5", -5, "T")}`], si: ["datele sunt în SI"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 5${p10(5)} × 5${p10(-5)}&nbsp;N = ${s("4", -18, "N")}`], r: `${q("FL")} = ${s("4", -18, "N")}` } },
    { id: "p3", nivel: 2, text: `Un proton al vântului solar se mișcă cu viteza de ${s("6", 5, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de ${s("3", -5, "T")}. Compară forța lorentziană cu forța de atracție a Pământului asupra protonului (m = ${s("1,67", -27, "kg")}, g = 9,8&nbsp;N/kg).`,
      cer: [{ l: q("FL"), u: U(-18, "N"), v: 2.88 }, { l: `${q("F")}<sub>g</sub>`, u: U(-26, "N"), v: 1.637 }], indiciu: "F = evB; F<sub>g</sub> = mg.",
      rez: { seDa: [`${q("v")} = ${s("6", 5, "m/s")}`, `${q("B")} = ${s("3", -5, "T")}`, `${q("m")} = ${s("1,67", -27, "kg")}`], si: ["datele sunt în SI"], pasi: [`${q("FL")} = 1,6${p10(-19)} × 6${p10(5)} × 3${p10(-5)}&nbsp;N = ${s("2,88", -18, "N")}`, `${q("F")}<sub>g</sub> = ${q("m")}${q("g")} = 1,67${p10(-27)} × 9,8&nbsp;N ≈ ${s("1,64", -26, "N")}`], r: `${s("2,88", -18, "N")} și ${s("1,64", -26, "N")}: forța lorentziană este de aproximativ 10<sup>8</sup> ori mai mare` } },
    { id: "p4", nivel: 2, text: `Un satelit cu masa de 1000&nbsp;kg zboară la înălțimea de 400&nbsp;km, sub centura interioară de radiație. Determină intensitatea câmpului gravitațional la această înălțime și forța cu care Pământul atrage satelitul. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: q("Gam"), u: "N/kg", v: 8.655 }, { l: q("F"), u: "N", v: 8655 }], indiciu: "r = R + h; Γ = γM/r².",
      rez: { seDa: [`${q("m")} = 1000&nbsp;kg`, `${q("h")} = 400&nbsp;km`], si: [`${q("r")} = 6800&nbsp;km = ${s("6,8", 6, "m")}`], pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`6,8${p10(6)}`))}&nbsp;N/kg ≈ 8,65&nbsp;N/kg`, `${q("F")} = ${q("m")}${q("Gam")} = 1000&nbsp;kg × 8,65&nbsp;N/kg ≈ 8650&nbsp;N`], r: `${q("Gam")} ≈ 8,65&nbsp;N/kg; ${q("F")} ≈ 8650&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Vitezele particulelor vântului solar sunt cuprinse între 400&nbsp;km/s și 1000&nbsp;km/s. Determină, în zile, cel mai lung și cel mai scurt timp în care particulele ajung de la Soare la Pământ (150 000 000&nbsp;km).",
      cer: [{ l: `${q("t")}<sub>max</sub>`, u: "zile", v: 4.34 }, { l: `${q("t")}<sub>min</sub>`, u: "zile", v: 1.736 }], indiciu: "1 zi = 86 400&nbsp;s.",
      rez: { seDa: [`${q("v")}<sub>1</sub> = 400&nbsp;km/s`, `${q("v")}<sub>2</sub> = 1000&nbsp;km/s`, `${q("r")} = 150 000 000&nbsp;km`], si: ["1 zi = 24 × 3600&nbsp;s = 86 400&nbsp;s"], pasi: [`${q("t")}<sub>max</sub> = ${fr("150 000 000&nbsp;km", "400&nbsp;km/s")} = 375 000&nbsp;s ≈ 4,34&nbsp;zile`, `${q("t")}<sub>min</sub> = ${fr("150 000 000&nbsp;km", "1000&nbsp;km/s")} = 150 000&nbsp;s ≈ 1,74&nbsp;zile`], r: "între 1,74 și 4,34 zile" } },
    { id: "p6", nivel: 3, text: `Partea de sus a centurii interioare de radiație se află la 5000&nbsp;km, iar a celei exterioare la 30 000&nbsp;km deasupra suprafeței Pământului. De câte ori este mai mică intensitatea câmpului gravitațional la marginea centurii exterioare decât la marginea centurii interioare? Cât este ea la 30 000&nbsp;km? (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      cer: [{ l: "raportul", u: "ori", v: 10.2 }, { l: q("Gam"), u: "N/kg", v: 0.302 }], indiciu: "Raportul intensităților este egal cu pătratul raportului distanțelor până la centru.",
      rez: { seDa: [`${q("h")}<sub>1</sub> = 5000&nbsp;km`, `${q("h")}<sub>2</sub> = 30 000&nbsp;km`, `${q("R")} = 6400&nbsp;km`], si: [`${q("r")}<sub>1</sub> = 11 400&nbsp;km; ${q("r")}<sub>2</sub> = 36 400&nbsp;km = ${s("3,64", 7, "m")}`], pasi: [`${fr(`${q("Gam")}<sub>1</sub>`, `${q("Gam")}<sub>2</sub>`)} = ${fr(`${q("r")}<sub>2</sub><sup>2</sup>`, `${q("r")}<sub>1</sub><sup>2</sup>`)} = ${pa(fr("36 400", "11 400"))} ≈ 10,2`, `${q("Gam")}<sub>2</sub> = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`3,64${p10(7)}`))}&nbsp;N/kg ≈ 0,30&nbsp;N/kg`], r: "de aproximativ 10,2 ori; ≈ 0,30&nbsp;N/kg" } }
  ]
};

/* ===================== 2.9 ===================== */
T["2-9"] = {
  intro: "Până acum am studiat câmpuri care nu se schimbă în timp. Ce se întâmplă când câmpul magnetic sau cel electric variază? Afli cum se generează reciproc cele două câmpuri și ce este câmpul electromagnetic.",
  invata: [
    { t: "p", h: `Dacă într-un punct există atât câmp electric, cât și câmp magnetic, asupra unei sarcini în mișcare acționează forța totală ${q("F")} = ${q("F")}<sub>el</sub> + ${q("F")}<sub>M</sub>, unde ${q("F")}<sub>el</sub> = ${q("q")}${q("E")} și ${q("F")}<sub>M</sub> = ${q("q")}${q("v")}${q("B")}. Și această forță totală se numește uneori forța lui Lorentz. În continuare cercetăm câmpurile care <b>variază în timp</b>.` },
    { t: "p", h: "Un conductor este legat la o baterie printr-un întrerupător, iar lângă el se află alt conductor, închis printr-un miliampermetru. La închiderea întrerupătorului curentul din primul conductor crește de la zero la valoarea finală, iar odată cu el crește și câmpul magnetic din jur. Cât timp câmpul crește, în al doilea conductor apare un <b>curent indus</b>. Când curentul devine constant, curentul indus dispare. La deschiderea circuitului el apare din nou, dar în sens opus." },
    { t: "fig", id: "circuite", cap: "Două circuite vecine, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Întrerupătorul este deschis. Prin primul circuit nu trece curent, iar acul aparatului arată zero.", on: ["des", "a0"], ascunde: ["inc", "i1", "ip", "im", "ap", "am"] },
        { t: "Întrerupătorul tocmai s-a închis. Curentul I₁ crește și odată cu el crește câmpul magnetic. În al doilea circuit apare un <b>curent indus</b> I₂, iar acul deviază.", on: ["inc", "i1", "ip", "ap"], ascunde: ["des", "im", "a0", "am"] },
        { t: "Curentul I₁ a devenit constant, deci și câmpul magnetic este constant. Curentul indus a dispărut, iar acul a revenit la zero.", on: ["inc", "i1", "a0"], ascunde: ["des", "ip", "im", "ap", "am"] },
        { t: "Întrerupătorul tocmai s-a deschis. Câmpul magnetic scade, iar curentul indus apare din nou, dar <b>în sens opus</b>.", on: ["des", "im", "am"], ascunde: ["inc", "i1", "ip", "a0", "ap"] }
      ] },
    { t: "def", titlu: "Câmpul magnetic variabil creează câmp electric", h: "<p>Un câmp magnetic static nu acționează asupra sarcinilor în repaus. Dacă totuși electronii din conductor încep să se miște, înseamnă că asupra lor acționează un câmp electric. Concluzia: <b>câmpul magnetic variabil generează un câmp electric</b>, ale cărui linii sunt <b>închise</b>.</p>" },
    { t: "fig", id: "foto-magnet", foto: "img/t29-magnet.webp", alt: "O bobină de cupru pe un tub transparent, un magnet bară pe jumătate introdus în tub și un galvanometru", cap: "Magnetul care se mișcă produce curent indus în bobină. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 68.8, y: 50.3, t: "Magnetul", d: "Când se apropie de bobină, câmpul magnetic din ea crește. Când se îndepărtează, câmpul scade.", k: ["mag"] },
        { x: 26.4, y: 71.4, t: "Bobina", d: "Câmpul magnetic variabil creează un câmp electric, iar acesta pune în mișcare electronii din spire: apare curentul indus.", k: ["bob"] },
        { x: 71.4, y: 31.7, t: "Galvanometrul", d: "Acul deviază doar cât timp magnetul se mișcă. Dacă magnetul stă pe loc, chiar și în interiorul bobinei, acul arată zero.", k: ["gal"] }
      ] },
    { t: "sim", nume: "inductie" },
    { t: "fig", id: "foto-maxwell", foto: "img/t29-fond.webp", alt: "În stânga, un câmp magnetic care crește, înconjurat de o linie închisă de câmp electric; în dreapta, un câmp electric care crește, înconjurat de o linie de câmp magnetic", cap: "Câmpurile variabile se generează reciproc. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 6.0, y: 31.7, t: "B variabil → câmp electric", d: "Când inducția magnetică crește, în jurul liniilor câmpului magnetic apare un câmp electric cu linii închise.", k: ["be"] },
        { x: 53.7, y: 31.7, t: "E variabil → câmp magnetic", d: "Când intensitatea câmpului electric crește (de exemplu între plăcile unui condensator care se încarcă), în jurul liniilor ei apare un câmp magnetic.", k: ["eb"] }
      ] },
    { t: "p", h: "Două plăci încărcate cu sarcini +q și −q sunt legate într-un circuit printr-un întrerupător. Când circuitul se închide, prin conductoare trece curent și în jurul lor apare câmp magnetic. Între plăci nu circulă sarcini, acolo doar se schimbă câmpul electric. Totuși și acolo apare câmp magnetic." },
    { t: "def", titlu: "Câmpul electric variabil creează câmp magnetic", h: "<p>Câmpul magnetic este creat atât de curentul electric, cât și de <b>câmpul electric variabil</b>. Cu cât câmpul generator variază mai repede, cu atât câmpul generat este mai intens.</p>" },
    { t: "def", titlu: "Câmpul electromagnetic", h: "<p><b>Câmpul electromagnetic</b> este forma de existență a materiei prin intermediul căreia are loc interacțiunea câmpului electric variabil și a celui magnetic variabil în timp și în spațiu.</p><p>Câmpul electromagnetic are <b>caracter relativ</b>: pentru un observator care stă pe loc față de o sarcină există doar câmp electric, iar pentru un observator față de care sarcina se mișcă există și câmp magnetic.</p>" },
    { t: "ist", img: "img/savant-maxwell.webp", sursa: "După o gravură de G. J. Stodart, 1881", titlu: "James Clerk Maxwell (1831–1879)", h: "Fizician scoțian. Pornind de la experimentele lui Ørsted, Ampère și Faraday, a creat în anii ’60 ai secolului al XIX-lea teoria câmpului electromagnetic. Din ea a rezultat că acest câmp se propagă în spațiu cu viteza luminii, iar lumina însăși este o undă electromagnetică." },
    { t: "ret", titlu: "Principiile lui Maxwell", h: "<p>1. În jurul sarcinilor electrice există întotdeauna câmp electric.</p><p>2. În jurul sarcinilor electrice în mișcare există atât câmp electric, cât și câmp magnetic.</p><p>3. Variația câmpului electric într-un punct al spațiului duce la apariția în jurul acestui punct a unui câmp magnetic.</p><p>4. Variația câmpului magnetic într-un punct al spațiului duce la apariția unui câmp electric, ale cărui linii sunt închise.</p>" },
    { t: "stop", q: "Un magnet stă nemișcat în interiorul unei bobine legate la un galvanometru. Ce arată galvanometrul?",
      opt: ["Un curent constant", "Zero: câmpul magnetic nu se schimbă", "Un curent care crește", "Depinde de polul magnetului"], c: 1,
      ex: "Curentul indus apare doar cât timp câmpul magnetic din bobină variază, adică doar când magnetul se mișcă.",
      indiciu: "Ce trebuie să se întâmple cu câmpul magnetic ca să apară câmp electric?" },
    { t: "fig", id: "foto-unda", foto: "img/t29-fond.webp", alt: "Unda electromagnetică: vectorii E și B sunt perpendiculari între ei și pe direcția de propagare", cap: "Unda electromagnetică: vectorii E și B sunt perpendiculari între ei și pe direcția de propagare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25.3, y: 11.9, t: `Câmpul electric ${q("E")}`, d: "Oscilează într-un plan.", k: ["E"] },
        { x: 8.2, y: 71.4, t: `Câmpul magnetic ${q("B")}`, d: "Oscilează într-un plan perpendicular pe cel al câmpului electric.", k: ["B"] },
        { x: 91.5, y: 59.5, t: `Viteza de propagare ${q("c")}`, d: "În vid câmpul electromagnetic se propagă cu viteza c = 3·10<sup>8</sup>&nbsp;m/s.", k: ["c"] }
      ] },
    { t: "p", h: "Câmpurile electric și magnetic variabile se generează unul pe altul și se pot desprinde de sursa lor: câmpul electromagnetic se propagă în spațiu sub formă de <b>undă electromagnetică</b>, cu viteza de 300 000&nbsp;km/s în vid. Undele electromagnetice le studiezi în capitolul următor." },
    { t: "sim", nume: "undaEM" },
    { t: "exemplu", enunt: "Un semnal radio este trimis de pe Pământ spre Lună, aflată la 384 000&nbsp;km. În cât timp ajunge semnalul?",
      seDa: [`${q("r")} = 384 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["se pot folosi kilometrii: unitățile se simplifică"],
      pasi: [`${q("t")} = ${fr(q("r"), q("c"))} = ${fr("384 000&nbsp;km", "300 000&nbsp;km/s")} = 1,28&nbsp;s`], r: `${q("t")} = 1,28&nbsp;s` },
    { t: "exemplu", enunt: `Un proton se mișcă cu viteza de ${s("3", 6, "m/s")} într-o regiune cu un câmp magnetic de 0,1&nbsp;T și un câmp electric de ${s("3", 5, "N/C")}, orientate astfel încât forțele care acționează asupra lui sunt opuse. Determină forța totală.`,
      seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("B")} = 0,1&nbsp;T`, `${q("E")} = ${s("3", 5, "N/C")}`], si: ["datele sunt în SI"],
      pasi: [`${q("F")}<sub>M</sub> = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 3${p10(6)} × 0,1&nbsp;N = ${s("4,8", -14, "N")}`, `${q("F")}<sub>el</sub> = ${q("e")}${q("E")} = 1,6${p10(-19)} × 3${p10(5)}&nbsp;N = ${s("4,8", -14, "N")}`, `Forțele sunt egale și opuse: ${q("F")} = ${q("F")}<sub>M</sub> − ${q("F")}<sub>el</sub> = 0`], r: "forța totală este zero: protonul trece prin câmpuri fără să fie deviat" },
    { t: "fig", id: "foto-turn", foto: "img/t29-turn.webp", alt: "Un turn metalic cu antene, pe un deal, la apus", cap: "Un turn de telecomunicații emite și primește unde electromagnetice. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 58.8, y: 7.9, t: "Antenele", d: "În ele electronii oscilează foarte repede. Câmpurile variabile pe care le creează se desprind de antenă.", k: ["an"] },
        { x: 75.1, y: 39.7, t: "Undele electromagnetice", d: "Se propagă în spațiu cu viteza luminii. Nu se văd; aici sunt desenate schematic.", k: ["un"] },
        { x: 59.5, y: 62.2, t: "Antenele parabolice", d: "Trimit undele într-un fascicul îngust, spre alt turn.", k: ["pa"] }
      ] },
    { t: "fig", id: "foto-hidro", foto: "img/t29-hidro.webp", alt: "O sală mare cu un șir de generatoare rotunde", cap: "Generatoarele unei hidrocentrale. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 39.7, t: "Rotorul", d: "Un electromagnet uriaș, care se rotește în interiorul generatorului.", k: ["ro"] },
        { x: 46.1, y: 74.1, t: "Statorul", d: "Bobinele fixe din jurul rotorului. Câmpul magnetic din ele se schimbă mereu, de aceea în ele apare curent indus.", k: ["st"] },
        { x: 31.2, y: 86.0, t: "Turbina", d: "Se află sub podea. Apa care cade o rotește, iar axul ei rotește rotorul.", k: ["tu"] }
      ] },
    { t: "fig", id: "foto-incarcator", foto: "img/t29-incarcator.webp", alt: "Un telefon negru așezat pe un suport rotund de încărcare", cap: "Încărcătorul fără fir: energia trece prin câmpul magnetic variabil. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 64.7, y: 74.1, t: "Bobina din suport", d: "Prin ea trece un curent care își schimbă sensul de peste o sută de mii de ori pe secundă și creează un câmp magnetic variabil.", k: ["jos"] },
        { x: 64.7, y: 39.7, t: "Bobina din telefon", d: "Câmpul magnetic variabil produce în ea un curent indus, care încarcă bateria.", k: ["sus"] },
        { x: 41.7, y: 19.8, t: "Câmpul magnetic", d: "Trece dintr-o bobină în alta. El slăbește repede cu distanța, de aceea telefonul trebuie așezat chiar pe suport.", k: ["camp"] }
      ] },
    { t: "fig", id: "foto-plita", foto: "img/t29-plita.webp", alt: "O oală de oțel cu apă care fierbe pe o plită neagră cu inducție", cap: "Plita cu inducție încălzește direct fundul oalei. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 86.0, t: "Bobina de sub sticlă", d: "Curentul alternativ din ea creează un câmp magnetic variabil.", k: ["bob"] },
        { x: 84.1, y: 67.5, t: "Fundul oalei", d: "Aici apar curenți induși care încălzesc metalul. Oala trebuie să fie dintr-un material atras de magnet.", k: ["oala"] },
        { x: 18.8, y: 63.5, t: "Sticla", d: "Nu există flacără. Sticla se încălzește mai ales de la oală, dar <b>poate frige</b> după gătit.", k: ["sticla"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Pe generarea câmpului electric de către câmpul magnetic variabil se bazează generatoarele centralelor electrice, transformatoarele, încărcătoarele fără fir ale telefoanelor și plitele cu inducție. Pe propagarea câmpului electromagnetic se bazează radioul, televiziunea, telefonia mobilă și internetul fără fir." },
    { t: "marimi", lista: ["E", "B", "F", "q", "v", "c"] },
    { t: "concepte", lista: ["câmpul electromagnetic", "câmp magnetic variabil", "câmp electric variabil", "curent indus", "principiile lui Maxwell", "undă electromagnetică", "caracter relativ"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce generează câmpul magnetic variabil?", opt: ["Masă", "Câmp electric cu linii închise", "Sarcini electrice în repaus", "Câmp gravitațional"], c: 1, ex: "Câmpul magnetic variabil generează un câmp electric ale cărui linii sunt închise." },
    { id: "q2", tip: "unic", text: "Când apare curentul indus în conductorul vecin, la închiderea circuitului cu baterie?", opt: ["Tot timpul cât circuitul este închis", "Doar cât timp curentul din circuit crește", "Doar după ce curentul devine constant", "Niciodată"], c: 1, ex: "Curentul indus există doar cât timp câmpul magnetic variază." },
    { id: "q3", tip: "af", text: "Un câmp magnetic constant pune în mișcare o sarcină electrică aflată în repaus.", c: false, ex: "Fals. Asupra sarcinii în repaus câmpul magnetic static nu acționează." },
    { id: "q4", tip: "af", text: "Câmpul electric variabil creează câmp magnetic.", c: true, ex: "Adevărat: este al treilea principiu al lui Maxwell." },
    { id: "q5", tip: "unic", text: "Cine a creat teoria câmpului electromagnetic?", opt: ["Newton", "Coulomb", "Maxwell", "Ørsted"], c: 2, ex: "James Clerk Maxwell, în anii ’60 ai secolului al XIX-lea." },
    { id: "q6", tip: "mult", text: "Bifează principiile teoriei lui Maxwell.", opt: ["În jurul sarcinilor electrice există întotdeauna câmp electric", "În jurul sarcinilor în mișcare există câmp electric și câmp magnetic", "Câmpul electric variabil creează câmp magnetic", "Câmpul magnetic constant creează câmp electric"], c: [0, 1, 2], ex: "Câmp electric creează doar câmpul magnetic variabil, nu cel constant." },
    { id: "q7", tip: "comp", text: "Câmpul electromagnetic se propagă în vid cu viteza de ___ km/s.", num: true, c: [300000], ex: "c = 300 000&nbsp;km/s = 3·10<sup>8</sup>&nbsp;m/s." },
    { id: "q8", tip: "unic", text: "Ce formă au liniile câmpului electric generat de câmpul magnetic variabil?", opt: ["Pornesc de la sarcini pozitive", "Sunt închise", "Sunt drepte paralele", "Nu există linii"], c: 1, ex: "Spre deosebire de câmpul electrostatic, acest câmp are linii închise." },
    { id: "q9", tip: "unic", text: "Un observator se mișcă împreună cu o sarcină electrică. Ce câmp observă în jurul ei?", opt: ["Doar câmp electric", "Doar câmp magnetic", "Câmp electric și câmp magnetic", "Niciun câmp"], c: 0, ex: "Față de el sarcina stă pe loc, deci observă doar câmpul electric: câmpul electromagnetic are caracter relativ." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Distanța Pământ–Lună este de 384 000&nbsp;km. În cât timp ajunge un semnal radio de pe Pământ pe Lună și înapoi?",
      cer: [{ l: q("t"), u: "s", v: 2.56 }], indiciu: "Semnalul parcurge distanța de două ori.",
      rez: { seDa: [`${q("r")} = 384 000&nbsp;km`, `${q("c")} = 300 000&nbsp;km/s`], si: ["se pot folosi kilometrii"], pasi: [`${q("t")} = ${fr(`2${q("r")}`, q("c"))} = ${fr("2 × 384 000&nbsp;km", "300 000&nbsp;km/s")} = 2,56&nbsp;s`], r: `${q("t")} = 2,56&nbsp;s` } },
    { id: "p2", nivel: 1, text: `Asupra unei particule acționează o forță electrică de ${s("2", -14, "N")} și o forță magnetică de ${s("3", -14, "N")}. Determină forța totală, dacă forțele au: a) același sens; b) sensuri opuse.`,
      cer: [{ l: `a) ${q("F")}`, u: U(-14, "N"), v: 5 }, { l: `b) ${q("F")}`, u: U(-14, "N"), v: 1 }], indiciu: "Forțele coliniare se adună sau se scad ca la clasa a VII-a.",
      rez: { seDa: [`${q("F")}<sub>el</sub> = ${s("2", -14, "N")}`, `${q("F")}<sub>M</sub> = ${s("3", -14, "N")}`], si: ["datele sunt în SI"], pasi: [`a) ${q("F")} = ${q("F")}<sub>el</sub> + ${q("F")}<sub>M</sub> = ${s("5", -14, "N")}`, `b) ${q("F")} = ${q("F")}<sub>M</sub> − ${q("F")}<sub>el</sub> = ${s("1", -14, "N")}`], r: `a) ${s("5", -14, "N")}; b) ${s("1", -14, "N")}` } },
    { id: "p3", nivel: 2, text: `O particulă încărcată trece fără să fie deviată printr-o regiune în care un câmp electric de ${s("2", 4, "N/C")} și un câmp magnetic de 0,01&nbsp;T acționează asupra ei cu forțe opuse. Ce viteză are particula?`,
      cer: [{ l: q("v"), u: U(6, "m/s"), v: 2 }], indiciu: "Forțele sunt egale: qE = qvB.",
      rez: { seDa: [`${q("E")} = ${s("2", 4, "N/C")}`, `${q("B")} = 0,01&nbsp;T`], si: ["datele sunt în SI"], pasi: [`${q("q")}${q("E")} = ${q("q")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("v")} = ${fr(q("E"), q("B"))} = ${fr(`2${p10(4)}`, "0,01")}&nbsp;m/s = ${s("2", 6, "m/s")}`], r: `${q("v")} = ${s("2", 6, "m/s")}` } },
    { id: "p4", nivel: 2, text: `Un proton se mișcă cu viteza de ${s("2", 6, "m/s")} perpendicular pe liniile unui câmp magnetic de 0,05&nbsp;T. În aceeași regiune există un câmp electric de ${s("1", 5, "N/C")}, care acționează asupra protonului în același sens cu câmpul magnetic. Determină forța magnetică și forța totală.`,
      cer: [{ l: `${q("F")}<sub>M</sub>`, u: U(-14, "N"), v: 1.6 }, { l: q("F"), u: U(-14, "N"), v: 3.2 }], indiciu: "Calculează separat qvB și qE, apoi adună-le.",
      rez: { seDa: [`${q("v")} = ${s("2", 6, "m/s")}`, `${q("B")} = 0,05&nbsp;T`, `${q("E")} = ${s("1", 5, "N/C")}`], si: ["datele sunt în SI"], pasi: [`${q("F")}<sub>M</sub> = 1,6${p10(-19)} × 2${p10(6)} × 0,05&nbsp;N = ${s("1,6", -14, "N")}`, `${q("F")}<sub>el</sub> = 1,6${p10(-19)} × 10<sup>5</sup>&nbsp;N = ${s("1,6", -14, "N")}`, `${q("F")} = ${q("F")}<sub>M</sub> + ${q("F")}<sub>el</sub> = ${s("3,2", -14, "N")}`], r: `${q("F")}<sub>M</sub> = ${s("1,6", -14, "N")}; ${q("F")} = ${s("3,2", -14, "N")}` } },
    { id: "p5", nivel: 2, text: "La cea mai mică apropiere, Marte se află la circa 78 000 000&nbsp;km de Pământ, iar Venus la 41 000 000&nbsp;km. În cât timp ajunge un semnal radio de la Pământ la fiecare dintre ele?",
      cer: [{ l: `${q("t")}<sub>Marte</sub>`, u: "s", v: 260 }, { l: `${q("t")}<sub>Venus</sub>`, u: "s", v: 136.7 }], indiciu: "t = r/c, cu c = 300 000&nbsp;km/s.",
      rez: { seDa: [`${q("r")}<sub>1</sub> = 78 000 000&nbsp;km`, `${q("r")}<sub>2</sub> = 41 000 000&nbsp;km`], si: ["se pot folosi kilometrii"], pasi: [`${q("t")}<sub>Marte</sub> = ${fr("78 000 000", "300 000")}&nbsp;s = 260&nbsp;s`, `${q("t")}<sub>Venus</sub> = ${fr("41 000 000", "300 000")}&nbsp;s ≈ 136,7&nbsp;s`], r: "260&nbsp;s (4 min 20 s); ≈ 137&nbsp;s" } },
    { id: "p6", nivel: 3, text: `Un electron se mișcă rectiliniu cu viteza de ${s("3", 6, "m/s")} printr-un câmp electric de ${s("1,5", 4, "N/C")} și un câmp magnetic perpendicular, ale căror forțe se echilibrează. Determină inducția câmpului magnetic. Ce forță va acționa asupra electronului dacă se întrerupe câmpul electric?`,
      cer: [{ l: q("B"), u: U(-3, "T"), v: 5 }, { l: q("FL"), u: U(-15, "N"), v: 2.4 }], indiciu: "Din echilibru B = E/v; apoi F = evB.",
      rez: { seDa: [`${q("v")} = ${s("3", 6, "m/s")}`, `${q("E")} = ${s("1,5", 4, "N/C")}`], si: ["datele sunt în SI"], pasi: [`${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("B")} = ${fr(q("E"), q("v"))} = ${fr(`1,5${p10(4)}`, `3${p10(6)}`)}&nbsp;T = ${s("5", -3, "T")}`, `${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 3${p10(6)} × 5${p10(-3)}&nbsp;N = ${s("2,4", -15, "N")}`], r: `${q("B")} = ${s("5", -3, "T")}; ${q("FL")} = ${s("2,4", -15, "N")}` } }
  ]
};

/* ===================== Rezumatul capitolului ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Rezumatul capitolului II",
  cartonase: [
    ["Atracția universală", `Toate corpurile care au masă se atrag: ${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}, cu ${q("gam")} = ${GAM}.`],
    ["Sistemul solar", "Soarele, opt planete (telurice și gigante), planete pitice, asteroizi, comete, meteoriți. 1&nbsp;u.a. = 150 000 000&nbsp;km."],
    ["Câmpul gravitațional", "Forma materiei din jurul corpurilor care au masă, prin care se realizează atracția. Este atotpătrunzător."],
    [`Intensitatea ${q("Gam")}`, `Forța care acționează asupra unui corp de 1&nbsp;kg: ${q("Gam")} = ${fr(q("F"), q("m"))} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)}. La suprafața Pământului ${q("g")} ≈ 9,8&nbsp;N/kg.`],
    ["Sarcina electrică", `Două feluri: pozitivă și negativă. Se măsoară în coulombi; sarcina elementară ${q("e")} = ${EL}.`],
    ["Legea lui Coulomb", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, cu ${q("kc")} = ${KC}. Același semn: respingere; semne opuse: atracție.`],
    [`Câmpul electric ${q("E")}`, `${q("E")} = ${fr(q("F"), q("q"))}, în N/C. Pentru o sarcină punctiformă ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}.`],
    ["Liniile câmpului electric", "Pornesc de la sarcinile pozitive, se termină pe cele negative, nu se intersectează. Între plăci încărcate opus câmpul este uniform."],
    [`Inducția ${q("B")}`, `Caracterizează câmpul magnetic, în tesla. Conductor rectiliniu: ${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)}; liniile sunt cercuri (regula mâinii drepte).`],
    ["Conductoarele paralele", `Curenți de același sens: atracție; de sensuri opuse: respingere. ${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}.`],
    [`Forța lorentziană ${q("FL")}`, `${q("FL")} = ${q("q")}${q("v")}${q("B")}: acționează doar asupra sarcinilor în mișcare, perpendicular pe viteză. Sensul: regula mâinii stângi.`],
    ["Câmpul magnetic al Pământului", `Lângă Polul Nord geografic se află polul sud magnetic. ${q("B")} ≈ ${s("5", -5, "T")}. Magnetosfera ne apără de vântul solar; lângă poli apar aurorele polare.`],
    ["Câmpul electromagnetic", "Câmpul magnetic variabil creează câmp electric cu linii închise, iar câmpul electric variabil creează câmp magnetic (principiile lui Maxwell)."],
    ["Viteza de propagare", `Câmpul electromagnetic se propagă în vid cu viteza ${q("c")} = ${s("3", 8, "m/s")}.`]
  ],
  formule: [
    ["Legea atracției universale", `${q("F")} = ${q("gam")}${fr(`${q("m1")}${q("m2")}`, `${q("r")}<sup>2</sup>`)}`, "N"],
    ["Intensitatea câmpului gravitațional", `${q("Gam")} = ${fr(q("F"), q("m"))}`, "N/kg"],
    ["Câmpul gravitațional al planetei", `${q("Gam")} = ${q("gam")}${fr(q("M"), `(${q("R")} + ${q("h")})<sup>2</sup>`)}`, "N/kg"],
    ["Legea lui Coulomb", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N"],
    ["Intensitatea câmpului electric", `${q("E")} = ${fr(q("F"), q("q"))}`, "N/C"],
    ["Câmpul sarcinii punctiforme", `${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)}`, "N/C"],
    ["Conductorul rectiliniu", `${q("B")} = ${fr(`${q("mu0")}${q("I")}`, `2π${q("r")}`)}`, "T"],
    ["Solenoidul", `${q("B")} = ${fr(`${q("mu0")}${q("Ns")}${q("I")}`, q("l"))}`, "T"],
    ["Forța electromagnetică", `${q("F")} = ${q("B")}${q("I")}${q("l")}`, "N"],
    ["Conductoarele paralele", `${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)}`, "N"],
    ["Forța electrică", `${q("F")} = ${q("q")}${q("E")}`, "N"],
    ["Forța lorentziană", `${q("FL")} = ${q("q")}${q("v")}${q("B")}`, "N"],
    ["Pendulul gravitațional", `${q("g")} = ${fr(`4π<sup>2</sup>${q("l")}`, `${q("T")}<sup>2</sup>`)}`, "N/kg"]
  ],
  obiective: [
    "Pot aplica legea atracției universale și pot explica de ce atracția dintre obiectele obișnuite nu se observă.",
    "Pot descrie componența Sistemului solar și grupurile de planete.",
    "Pot calcula intensitatea câmpului gravitațional la suprafața unei planete și la o înălțime dată.",
    "Pot determina experimental intensitatea câmpului gravitațional cu ajutorul pendulului.",
    "Pot aplica legea lui Coulomb în vid și într-un mediu.",
    "Pot calcula intensitatea câmpului electric și pot desena liniile de câmp ale unor sarcini.",
    "Pot calcula inducția câmpului magnetic al unui conductor și pot afla sensul liniilor cu regula mâinii drepte.",
    "Pot explica și calcula interacțiunea conductoarelor paralele parcurse de curent.",
    "Pot calcula forța lorentziană și îi pot afla sensul cu regula mâinii stângi.",
    "Pot explica rolul câmpului magnetic al Pământului și apariția aurorelor polare.",
    "Pot formula principiile lui Maxwell și pot explica ce este câmpul electromagnetic."
  ],
  exemple: [
    { niv: "usor", text: "Asupra unei sarcini de 2&nbsp;μC câmpul electric acționează cu forța de 0,01&nbsp;N. Determină intensitatea câmpului.",
      rez: { seDa: [`${q("q")} = 2&nbsp;μC`, `${q("F")} = 0,01&nbsp;N`], si: [`${q("q")} = ${s("2", -6, "C")}`], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr("0,01&nbsp;N", `2${p10(-6)}&nbsp;C`)} = 5000&nbsp;N/C`], r: `${q("E")} = 5000&nbsp;N/C` } },
    { niv: "usor", text: "Un conductor cu lungimea de 0,5&nbsp;m, parcurs de un curent de 4&nbsp;A, se află perpendicular pe liniile unui câmp magnetic cu inducția de 0,3&nbsp;T. Ce forță acționează asupra lui?",
      rez: { seDa: [`${q("l")} = 0,5&nbsp;m`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0,3&nbsp;T`], si: ["datele sunt în SI"], pasi: [`${q("F")} = ${q("B")}${q("I")}${q("l")} = 0,3&nbsp;T × 4&nbsp;A × 0,5&nbsp;m = 0,6&nbsp;N`], r: `${q("F")} = 0,6&nbsp;N` } },
    { niv: "mediu", text: "Două sarcini de 3&nbsp;μC și 6&nbsp;μC se află în aer la 30&nbsp;cm una de alta. Determină forța de interacțiune și intensitatea câmpului creat de prima sarcină în locul celei de-a doua.",
      rez: { seDa: [`${q("q1")} = 3&nbsp;μC`, `${q("q2")} = 6&nbsp;μC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("q1")} = ${s("3", -6, "C")}; ${q("q2")} = ${s("6", -6, "C")}; ${q("r")} = 0,3&nbsp;m`],
        pasi: [`${q("F")} = 9${p10(9)} × ${fr(`3${p10(-6)} × 6${p10(-6)}`, "0,3<sup>2</sup>")}&nbsp;N = 1,8&nbsp;N`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr("1,8&nbsp;N", `6${p10(-6)}&nbsp;C`)} = ${s("3", 5, "N/C")}`], r: `${q("F")} = 1,8&nbsp;N; ${q("E")} = ${s("3", 5, "N/C")}` } },
    { niv: "mediu", text: `Determină intensitatea câmpului gravitațional al Pământului la înălțimea de 6400&nbsp;km deasupra suprafeței. (M = ${s("6", 24, "kg")}, R = 6400&nbsp;km)`,
      rez: { seDa: [`${q("h")} = 6400&nbsp;km`, `${q("R")} = 6400&nbsp;km`, `${q("M")} = ${s("6", 24, "kg")}`], si: [`${q("r")} = ${q("R")} + ${q("h")} = ${s("1,28", 7, "m")}`],
        pasi: [`${q("Gam")} = ${q("gam")}${fr(q("M"), `${q("r")}<sup>2</sup>`)} = 6,67${p10(-11)} × ${fr(`6${p10(24)}`, pa(`1,28${p10(7)}`))}&nbsp;N/kg ≈ 2,44&nbsp;N/kg`, "Distanța până la centru s-a dublat, deci intensitatea este de 4 ori mai mică decât la suprafață."], r: `${q("Gam")} ≈ 2,44&nbsp;N/kg` } },
    { niv: "avansat", text: "Două conductoare paralele lungi, aflate la 5&nbsp;cm unul de altul, sunt parcurse de curenți de sensuri opuse, de 10&nbsp;A și 15&nbsp;A. Determină forța care acționează asupra unei porțiuni de 2&nbsp;m din fiecare conductor și spune dacă ele se atrag sau se resping.",
      rez: { seDa: [`${q("I1")} = 10&nbsp;A`, `${q("I2")} = 15&nbsp;A`, `${q("r")} = 5&nbsp;cm`, `${q("l")} = 2&nbsp;m`], si: [`${q("r")} = 0,05&nbsp;m`],
        pasi: [`${q("F")} = ${fr(`${q("mu0")}${q("I1")}${q("I2")}${q("l")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 10 × 15 × 2`, "2π × 0,05")}&nbsp;N = ${s("1,2", -3, "N")}`, "Curenții au sensuri opuse, deci conductoarele se resping."], r: `${q("F")} = ${s("1,2", -3, "N")}; conductoarele se resping` } },
    { niv: "avansat", text: `Un electron intră cu viteza de ${s("4", 6, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de 0,02&nbsp;T. Determină forța lorentziană și intensitatea câmpului electric care ar echilibra-o.`,
      rez: { seDa: [`${q("v")} = ${s("4", 6, "m/s")}`, `${q("B")} = 0,02&nbsp;T`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"],
        pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 4${p10(6)} × 0,02&nbsp;N = ${s("1,28", -14, "N")}`, `Echilibru: ${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")}, deci ${q("E")} = ${q("v")}${q("B")} = 4${p10(6)} × 0,02&nbsp;N/C = ${s("8", 4, "N/C")}`], r: `${q("FL")} = ${s("1,28", -14, "N")}; ${q("E")} = ${s("8", 4, "N/C")}` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c2-evaluare"] = {
  tip: "evaluare", cap: "c2", titlu: "Evaluare sumativă · Capitolul II", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Sarcinile electrice de același semn se ___ .", c: ["resping"] },
        { text: "Unitatea inducției câmpului magnetic în SI este ___ .", c: ["tesla", "T"] },
        { text: "Forța cu care câmpul magnetic acționează asupra unei particule încărcate în mișcare se numește forța ___ .", c: ["lorentziană", "Lorentz", "lui Lorentz"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Constanta atracției universale ${q("gam")}`, `Intensitatea câmpului electric ${q("E")}`, `Inducția câmpului magnetic ${q("B")}`, `Intensitatea câmpului gravitațional ${q("Gam")}`], dr: ["T", "N/kg", "N·m²/kg²", "N/C"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Dacă distanța dintre două corpuri crește de 3 ori, forța de atracție dintre ele scade de 9 ori.", c: true },
        { text: "Câmpul magnetic acționează asupra unei sarcini electrice aflate în repaus.", c: false },
        { text: "Conductoarele paralele parcurse de curenți de același sens se atrag.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "Un cosmonaut cu masa de 80&nbsp;kg (împreună cu costumul) se află la înălțimea h = R deasupra suprafeței Pământului. Determină intensitatea câmpului gravitațional la această înălțime și forța cu care Pământul atrage cosmonautul. (g = 9,8&nbsp;N/kg)",
      cer: [{ l: q("Gam"), u: "N/kg", v: 2.45, p: 1.5 }, { l: q("F"), u: "N", v: 196, p: 1.5 }],
      rez: { seDa: [`${q("m")} = 80&nbsp;kg`, `${q("h")} = ${q("R")}`, `${q("g")} = 9,8&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("r")} = ${q("R")} + ${q("h")} = 2${q("R")}, deci ${q("Gam")} = ${fr(q("g"), "4")} = ${fr("9,8&nbsp;N/kg", "4")} = 2,45&nbsp;N/kg`, `${q("F")} = ${q("m")}${q("Gam")} = 80&nbsp;kg × 2,45&nbsp;N/kg = 196&nbsp;N`], r: `${q("Gam")} = 2,45&nbsp;N/kg; ${q("F")} = 196&nbsp;N` } },
    { id: "e5", pct: 4, tip: "prob", text: "Două sarcini punctiforme de +3&nbsp;μC și −4&nbsp;μC se află în aer la 30&nbsp;cm una de alta. Determină forța de interacțiune în aer și forța de interacțiune în apă (εr = 81), la aceeași distanță.",
      cer: [{ l: `${q("F")}<sub>aer</sub>`, u: "N", v: 1.2, p: 2 }, { l: `${q("F")}<sub>apă</sub>`, u: U(-2, "N"), v: 1.481, p: 2 }],
      rez: { seDa: [`${q("q1")} = 3&nbsp;μC`, `${q("q2")} = −4&nbsp;μC`, `${q("r")} = 30&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("q1")} = ${s("3", -6, "C")}; |${q("q2")}| = ${s("4", -6, "C")}; ${q("r")} = 0,3&nbsp;m`], pasi: [`${q("F")}<sub>aer</sub> = 9${p10(9)} × ${fr(`3${p10(-6)} × 4${p10(-6)}`, "0,3<sup>2</sup>")}&nbsp;N = 1,2&nbsp;N (atracție)`, `${q("F")}<sub>apă</sub> = ${fr("1,2&nbsp;N", "81")} ≈ ${s("1,48", -2, "N")}`], r: `1,2&nbsp;N; ≈ ${s("1,48", -2, "N")}` } },
    { id: "e6", pct: 4, tip: "prob", text: "Două conductoare paralele cu lungimea de 3&nbsp;m se află la 10&nbsp;cm unul de altul și sunt parcurse de curenți de câte 50&nbsp;A. Determină inducția câmpului creat de primul conductor în locul celui de-al doilea și forța de interacțiune.",
      cer: [{ l: q("B"), u: U(-4, "T"), v: 1, p: 2 }, { l: q("F"), u: U(-2, "N"), v: 1.5, p: 2 }],
      rez: { seDa: [`${q("I1")} = ${q("I2")} = 50&nbsp;A`, `${q("l")} = 3&nbsp;m`, `${q("r")} = 10&nbsp;cm`], si: [`${q("r")} = 0,1&nbsp;m`], pasi: [`${q("B")} = ${fr(`${q("mu0")}${q("I1")}`, `2π${q("r")}`)} = ${fr(`4π${p10(-7)} × 50`, "2π × 0,1")}&nbsp;T = ${s("1", -4, "T")}`, `${q("F")} = ${q("B")}${q("I2")}${q("l")} = 10<sup>−4</sup> × 50 × 3&nbsp;N = ${s("1,5", -2, "N")}`], r: `${q("B")} = ${s("1", -4, "T")}; ${q("F")} = ${s("1,5", -2, "N")}` } },
    { id: "e7", pct: 4, tip: "prob", text: `Un proton se mișcă cu viteza de ${s("4", 6, "m/s")} perpendicular pe liniile unui câmp magnetic cu inducția de 0,05&nbsp;T. Determină forța lorentziană și intensitatea câmpului electric care ar acționa asupra protonului cu o forță egală.`,
      cer: [{ l: q("FL"), u: U(-14, "N"), v: 3.2, p: 2 }, { l: q("E"), u: U(5, "N/C"), v: 2, p: 2 }],
      rez: { seDa: [`${q("v")} = ${s("4", 6, "m/s")}`, `${q("B")} = 0,05&nbsp;T`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("FL")} = ${q("e")}${q("v")}${q("B")} = 1,6${p10(-19)} × 4${p10(6)} × 0,05&nbsp;N = ${s("3,2", -14, "N")}`, `${q("e")}${q("E")} = ${q("e")}${q("v")}${q("B")} &nbsp;⇒&nbsp; ${q("E")} = ${q("v")}${q("B")} = 4${p10(6)} × 0,05&nbsp;N/C = ${s("2", 5, "N/C")}`], r: `${q("FL")} = ${s("3,2", -14, "N")}; ${q("E")} = ${s("2", 5, "N/C")}` } }
  ]
};
})();
