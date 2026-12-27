/* Capitolul 1. Electromagnetismul (clasa a XII-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, V. Nacu, S. Tiron, 2017).
   Marcajul profilului: real: true pe o temă, un bloc, o întrebare sau o problemă înseamnă „doar pentru profilul real” (în manual: *).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 1,6·10⁻¹⁹ C
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const EL = s("1,6", -19, "C"), MEL = s("9,1", -31, "kg"), MPR = s("1,67", -27, "kg");
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;

/* ===================== 1.1 ===================== */
T["1-1"] = {
  intro: "Busola arată nordul, magnetul de pe frigider ține o foaie, iar un fir prin care trece curent rotește acul magnetic de alături. Recapitulezi ce sunt magneții și polii lor, afli cum se reprezintă câmpul magnetic cu linii și cum se găsește sensul liniilor în jurul unui curent electric.",
  invata: [
    { t: "p", h: `Corpurile care atrag fierul se numesc <span class="gl" data-d="Corpuri care atrag fierul; pot fi naturale (magnetitul) sau artificiale (oțelul magnetizat).">magneți</span>. Regiunile magnetului în care atracția este cea mai puternică sunt <b>polii magnetici</b>. Un magnet are întotdeauna doi poli, care nu pot fi separați: dacă rupem un magnet, fiecare bucată devine un magnet nou, cu doi poli.` },
    { t: "p", h: `Un magnet mic, care se poate roti liber în jurul unei axe verticale, se numește <b>acul magnetic</b>. El se așază aproximativ pe direcția sud–nord a Pământului. Polul acului îndreptat spre nordul geografic este polul <b>nord</b> (N), celălalt este polul <b>sud</b> (S). Pe această proprietate se bazează busola.` },
    { t: "def", titlu: "Interacțiunea polilor magnetici", h: `<p>Polii magnetici <b>de același nume se resping</b>, iar polii <b>de nume diferite se atrag</b>.</p><p>Polul nord al acului arată spre nordul geografic, deci el este atras de un pol sud: în regiunea polului geografic Nord se află <b>polul geomagnetic sud</b> al Pământului, iar lângă polul geografic Sud se află polul geomagnetic nord.</p>` },
    { t: "p", h: `Magneții interacționează fără să se atingă. Interacțiunea magnetică se transmite prin <span class="gl" data-d="Formă a materiei prin care se transmite interacțiunea dintre magneți, curenți și particule încărcate în mișcare.">câmpul magnetic</span>, care există în jurul magneților. Câmpul magnetic se cercetează cu ajutorul acelor magnetice, iar pentru a obține imaginea lui se trasează <b>liniile câmpului magnetic</b>. Imaginea liniilor se poate vedea presărând pilitură de fier pe o foaie așezată peste magnet.` },
    { t: "def", titlu: "Liniile câmpului magnetic", h: `<p><b>Liniile câmpului magnetic</b> sunt linii trasate astfel, încât tangenta în orice punct al lor coincide cu direcția acului magnetic aflat în acel punct. Sensul liniei este sensul în care arată polul nord al acului.</p><p>În exteriorul magnetului liniile ies din polul nord și intră în polul sud. Acolo unde câmpul este mai puternic, liniile sunt mai dese.</p>` },
    { t: "fig", id: "magnetBara", cap: "Liniile câmpului magnetic al unei bare magnetice.",
      pts: [
        { x: 50, y: 50, t: "Bara magnetică", d: "Polul nord (roșu) și polul sud (albastru) se află la capetele barei.", k: ["mag"] },
        { x: 50, y: 13, t: "Liniile din exterior", d: "Ies din polul nord, ocolesc magnetul și intră în polul sud.", k: ["linii"] },
        { x: 78.8, y: 43.1, t: "Liniile din interior", d: "În interiorul magnetului liniile merg de la polul sud la polul nord, deci fiecare linie este închisă.", k: ["int"] },
        { x: 85, y: 50, t: "Acele magnetice", d: "Fiecare ac se așază tangent la linia de câmp, iar vârful roșu (polul nord) arată sensul liniei.", k: ["bus"] }
      ] },
    { t: "sim", nume: "campMagnet" },
    { t: "stop", q: "Un ac magnetic se află deasupra mijlocului unei bare magnetice așezate orizontal. Spre care capăt al barei arată polul nord al acului?",
      opt: ["Spre polul nord al barei", "Spre polul sud al barei", "Vertical, în sus", "Acul nu se orientează"], c: 1,
      ex: "Deasupra barei liniile merg de la polul nord spre polul sud, iar polul nord al acului arată sensul liniilor.", indiciu: "Liniile ies din polul N și intră în polul S." },
    { t: "p", h: `În anul 1820 fizicianul danez Hans Christian Oersted a observat că un conductor parcurs de curent rotește acul magnetic aflat lângă el. <b>Experimentul lui Oersted</b> a arătat că în jurul conductorului parcurs de curent există câmp magnetic. Curentul este mișcarea ordonată a particulelor încărcate, deci <b>sursele câmpului magnetic sunt particulele încărcate aflate în mișcare</b>. Particulele încărcate aflate în repaus creează doar câmp electric.` },
    { t: "p", h: `Dacă trecem un conductor vertical prin orificiul unui carton orizontal și așezăm pe carton ace magnetice mici, la trecerea curentului acele se așază pe cercuri. Liniile câmpului unui conductor rectiliniu sunt <b>cercuri</b> situate în plane perpendiculare pe conductor, cu centrul pe conductor.` },
    { t: "fig", id: "firB12", cap: "Câmpul magnetic al conductorului rectiliniu și regula burghiului.",
      pts: [
        { x: 28, y: 12, t: "Conductorul", d: "Este parcurs de curent în sus; săgeata neagră arată sensul curentului.", k: ["fir"] },
        { x: 10, y: 50, t: "Liniile câmpului", d: "Sunt cercuri cu centrul pe conductor; mai departe de conductor câmpul este mai slab.", k: ["linii", "carton"] },
        { x: 42, y: 58, t: "Acele magnetice", d: "Se așază tangent la cercuri; inversând curentul, acele se întorc.", k: ["bus"] },
        { x: 80, y: 74, t: "Regula burghiului", d: "Burghiul înaintează în sensul curentului, iar mânerul lui se rotește în sensul liniilor câmpului.", k: ["regula"] }
      ] },
    { t: "def", titlu: "Regula burghiului", h: `<p><b>Pentru un conductor rectiliniu:</b> rotim un burghiu cu filet de dreapta astfel, încât să înainteze în sensul curentului; sensul rotației mânerului arată sensul liniilor magnetice.</p><p><b>Pentru o spiră sau un solenoid:</b> rotim mânerul burghiului în sensul curentului din spire; sensul deplasării burghiului arată sensul liniilor magnetice din interior.</p>` },
    { t: "sim", nume: "campB" },
    { t: "p", h: `Liniile magnetice sunt <b>linii închise</b>: nu au nici început, nici sfârșit. În acest fel ele se deosebesc de liniile câmpului electrostatic, care pornesc de la sarcinile pozitive și se termină pe cele negative. Comparația arată că în natură nu există „sarcini magnetice” separate, asemănătoare sarcinilor electrice.` },
    { t: "p", h: `Câmpul unei spire parcurse de curent (curent circular) seamănă cu câmpul unui magnet scurt. Bobina lungă, cu spire dese, se numește <span class="gl" data-d="Bobină lungă, cu spirele așezate des una lângă alta.">solenoid</span>. Câmpul solenoidului seamănă cu câmpul barei magnetice, iar în interiorul lui liniile sunt paralele și la distanțe egale: acolo câmpul este <b>omogen</b>.` },
    { t: "fig", id: "solenoid", cap: "Câmpul magnetic al solenoidului parcurs de curent.",
      pts: [
        { x: 50, y: 50, t: "Spirele", d: "Pe partea din față a spirelor curentul coboară (săgețile roșii).", k: ["spire"] },
        { x: 70, y: 46, t: "Interiorul", d: "Liniile sunt paralele și la distanțe egale: câmpul este omogen. Regula burghiului arată că aici liniile sunt orientate spre dreapta.", k: ["int"] },
        { x: 50, y: 8, t: "Exteriorul", d: "Liniile ies din capătul drept și intră în capătul stâng, ca la bara magnetică.", k: ["ext"] },
        { x: 78.2, y: 52, t: "Polii", d: "Capătul din care ies liniile este polul nord, celălalt este polul sud.", k: ["poli"] }
      ] },
    { t: "stop", q: "Cum se schimbă polii unui solenoid dacă schimbăm sensul curentului din spire?",
      opt: ["Rămân aceiași", "Polii își schimbă locul", "Dispar", "Apar patru poli"], c: 1,
      ex: "Sensul liniilor din interior se schimbă odată cu sensul curentului (regula burghiului), deci polul nord trece la celălalt capăt.", indiciu: "Aplică regula burghiului pentru curentul cu sens opus." },
    { t: "ist", imgs: [["img/savant-oersted.webp", "Hans Christian Oersted, după un portret de C. W. Eckersberg, 1822"], ["img/savant-ampere.webp", "André-Marie Ampère, portret în ulei, circa 1807"]], titlu: "Hans Christian Oersted și André-Marie Ampère", h: "Oersted (1777–1851) a descoperit în 1820 acțiunea curentului electric asupra acului magnetic. În același an Ampère (1775–1836) a arătat că o spiră parcursă de curent se comportă ca un magnet scurt și a explicat proprietățile magnetice ale substanțelor prin curenți circulari din interiorul lor." },
    { t: "ext", titlu: "Pentru curioși", h: "Ampère a presupus că magnetismul Pământului se datorează unor curenți circulari din interiorul planetei. Astăzi se consideră că acești curenți există în nucleul metalic al Pământului. Polii geomagnetici nu coincid cu cei geografici și se deplasează lent în timp." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: magneți pe care îi folosim zilnic</b> <table class="tab"><tr><th>Unde</th><th>Ce magnet are</th><th>La ce folosește</th></tr><tr><td>Ușa frigiderului</td><td>bandă magnetică în garnitură</td><td>ține ușa lipită de cadru</td></tr><tr><td>Telefonul</td><td>senzor magnetic și magneți mici în difuzor</td><td>busola din aplicația de hărți și sunetul</td></tr><tr><td>Macaraua de la fier vechi</td><td>electromagnet</td><td>ridică fierul cât timp trece curent și îi dă drumul când curentul se oprește</td></tr><tr><td>Soneria de la ușă</td><td>electromagnet</td><td>atrage ciocănelul care lovește clopotul</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: busola și husa magnetică", enunt: `Componenta orizontală a câmpului Pământului este de 20&nbsp;μT, spre nord. Magnetul din husa telefonului creează în locul senzorului un câmp orizontal de 60&nbsp;μT, spre sud. Ce câmp măsoară senzorul și ce arată busola?`,
      seDa: [`<i>B</i><sub>1</sub> = 20&nbsp;μT (nord)`, `<i>B</i><sub>2</sub> = 60&nbsp;μT (sud)`], si: [`<i>B</i><sub>1</sub> = 2·10<sup>−5</sup>&nbsp;T`, `<i>B</i><sub>2</sub> = 6·10<sup>−5</sup>&nbsp;T`],
      pasi: [`Câmpurile au sensuri opuse, deci se scad: ${q("B")} = <i>B</i><sub>2</sub> − <i>B</i><sub>1</sub> = 4·10<sup>−5</sup>&nbsp;T, spre sud`, `Busola arată nordul exact în partea opusă. De aceea husa magnetică se scoate când folosim busola.`], r: `${q("B")} = 40&nbsp;μT, spre sud; busola greșește cu 180°` },
    { t: "exemplu", titlu: "Problemă rezolvată: busola lângă un cablu", enunt: `Un cablu de curent continuu creează în locul unei busole un câmp orizontal de 15&nbsp;μT, spre est. Componenta orizontală a câmpului Pământului este de 20&nbsp;μT, spre nord. Cu ce unghi deviază acul?`,
      seDa: [`<i>B</i><sub>1</sub> = 20&nbsp;μT (nord)`, `<i>B</i><sub>2</sub> = 15&nbsp;μT (est)`], si: [`<i>B</i><sub>1</sub> = 2·10<sup>−5</sup>&nbsp;T`, `<i>B</i><sub>2</sub> = 1,5·10<sup>−5</sup>&nbsp;T`],
      pasi: [`Câmpurile sunt perpendiculare: ${q("B")}² = <i>B</i><sub>1</sub>² + <i>B</i><sub>2</sub>² = 20² + 15² = 625&nbsp;(μT)², deci ${q("B")} = 25&nbsp;μT`, `tg<i>α</i> = ${fr(`<i>B</i><sub>2</sub>`, `<i>B</i><sub>1</sub>`)} = ${fr(`15`, `20`)} = 0,75; <i>α</i> ≈ 37°`], r: `acul deviază cu circa 37° spre est; ${q("B")} = 25&nbsp;μT` },
    { t: "ret", titlu: "Reține", h: `<p>Polii de același nume se resping, cei de nume diferite se atrag. Câmpul magnetic se reprezintă prin linii închise; în exteriorul magnetului ele ies din polul N și intră în polul S.</p><p>Sursele câmpului magnetic sunt particulele încărcate în mișcare (curenții). Sensul liniilor în jurul curentului se află cu regula burghiului.</p>` },
    { t: "marimi", lista: ["I", "B"] },
    { t: "concepte", lista: ["magneți", "polii magnetici", "acul magnetic", "câmpul magnetic", "liniile câmpului magnetic", "experimentul lui Oersted", "regula burghiului", "solenoid", "omogen"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum interacționează polii nord a doi magneți apropiați unul de altul?", opt: ["Se atrag", "Se resping", "Nu interacționează", "Se atrag doar în vid"], c: 1, ex: "Polii de același nume se resping." },
    { id: "q2", tip: "af", text: "Dacă rupem o bară magnetică în două, obținem un pol nord separat și un pol sud separat.", c: false, ex: "Fals. Fiecare bucată devine un magnet cu doi poli; polii nu pot fi separați." },
    { id: "q3", tip: "unic", text: "Ce pol magnetic se află în regiunea polului geografic Nord al Pământului?", opt: ["Polul geomagnetic nord", "Polul geomagnetic sud", "Niciun pol", "Ambii poli"], c: 1, ex: "Polul nord al acului arată spre nordul geografic, deci este atras de un pol geomagnetic sud." },
    { id: "q4", tip: "mult", text: "Care dintre corpurile de mai jos creează câmp magnetic?", opt: ["Un magnet permanent", "Un conductor parcurs de curent", "Un electron în mișcare", "O sferă încărcată aflată în repaus"], c: [0, 1, 2], ex: "Câmpul magnetic este creat de particulele încărcate în mișcare și de magneți; sarcina în repaus creează doar câmp electric." },
    { id: "q5", tip: "af", text: "Liniile câmpului magnetic sunt linii închise.", c: true, ex: "Adevărat. În interiorul magnetului ele continuă de la polul S la polul N." },
    { id: "q6", tip: "unic", text: "Ce a demonstrat experimentul lui Oersted?", opt: ["Că sarcinile de același semn se resping", "Că în jurul unui conductor parcurs de curent există câmp magnetic", "Că magneții atrag fierul", "Că lumina este o undă"], c: 1, ex: "Curentul a rotit acul magnetic aflat lângă conductor." },
    { id: "q7", tip: "unic", text: "Printr-un conductor vertical curentul circulă de jos în sus. Cum sunt orientate liniile câmpului magnetic, privite de sus?", opt: ["În sensul acelor de ceasornic", "În sens opus acelor de ceasornic", "Radial, de la conductor", "Paralel cu conductorul"], c: 1, ex: "Burghiul care înaintează în sus se rotește, privit de sus, în sens opus acelor de ceasornic." },
    { id: "q8", tip: "comp", text: "În interiorul unui solenoid lung liniile sunt paralele și la distanțe egale, deci câmpul magnetic de acolo este ___ .", c: ["omogen", "uniform"], ex: "Câmpul omogen are aceeași valoare și același sens în toate punctele." },
    { id: "q9", tip: "pot", text: "Potrivește noțiunea cu rolul ei.", st: ["Polul nord al acului magnetic", "Regula burghiului", "Densitatea liniilor de câmp", "Pilitura de fier"], dr: ["arată cât de puternic este câmpul", "face vizibilă imaginea liniilor", "arată sensul liniilor de câmp", "dă sensul liniilor în jurul curentului"], c: [2, 3, 0, 1], ex: "Acul arată sensul liniilor; regula burghiului leagă sensul curentului de sensul liniilor; unde liniile sunt dese, câmpul este puternic." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pe imaginea câmpului unui magnet, lângă pol trec 12 linii pe fiecare centimetru, iar într-un punct mai îndepărtat trec 3 linii pe centimetru. De câte ori este mai puternic câmpul lângă pol?",
      cer: [{ l: "k", u: "ori", v: 4 }], indiciu: "Valoarea câmpului este proporțională cu densitatea liniilor.",
      rez: { seDa: ["lângă pol: 12 linii/cm", "departe: 3 linii/cm"], si: ["nu este nevoie de transformări"], pasi: ["Câmpul este proporțional cu densitatea liniilor: k = 12 : 3 = 4"], r: "câmpul lângă pol este de 4 ori mai puternic" } },
    { id: "p2", nivel: 1, text: `Componenta orizontală a câmpului magnetic al Pământului are inducția ${sb("B", "P")} = 20&nbsp;μT și este orientată spre nord. Un conductor creează în locul acului magnetic un câmp orizontal de 20&nbsp;μT, orientat spre est. Cu ce unghi deviază acul de la direcția nord?`,
      cer: [{ l: "φ", u: "°", v: 45 }], indiciu: "Acul se așază pe direcția câmpului rezultant; tg φ = B/B_P.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT (spre nord)`, `${q("B")} = 20&nbsp;μT (spre est)`], si: ["raportul nu depinde de unități"], pasi: [`tg φ = ${fr(q("B"), sb("B", "P"))} = ${fr("20", "20")} = 1 ⇒ φ = 45°`], r: "φ = 45°, spre est" } },
    { id: "p3", nivel: 2, text: `În condițiile problemei precedente, determină inducția câmpului magnetic rezultant în locul acului.`,
      cer: [{ l: sb("B", "rez"), u: "μT", v: 28.28 }], indiciu: "Cele două câmpuri sunt perpendiculare: aplică teorema lui Pitagora.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT`, `${q("B")} = 20&nbsp;μT`, "câmpurile sunt perpendiculare"], si: ["se poate lucra în μT"], pasi: [`${sb("B", "rez")} = ${rad(`${sb("B", "P")}<sup>2</sup> + ${q("B")}<sup>2</sup>`)} = ${rad("20<sup>2</sup> + 20<sup>2</sup>")}&nbsp;μT ≈ 28,3&nbsp;μT`], r: `${sb("B", "rez")} ≈ 28,3&nbsp;μT` } },
    { id: "p4", nivel: 2, text: `Conductorul creează în locul acului un câmp orizontal de 11,5&nbsp;μT, orientat spre est, iar ${sb("B", "P")} = 20&nbsp;μT spre nord. Cu ce unghi deviază acul?`,
      cer: [{ l: "φ", u: "°", v: 29.9 }], indiciu: "tg φ = B/B_P.",
      rez: { seDa: [`${sb("B", "P")} = 20&nbsp;μT`, `${q("B")} = 11,5&nbsp;μT`], si: ["raportul nu depinde de unități"], pasi: [`tg φ = ${fr("11,5", "20")} = 0,575 ⇒ φ ≈ 29,9° ≈ 30°`], r: "φ ≈ 30°" } },
    { id: "p5", nivel: 2, text: `La trecerea curentului, acul magnetic aflat sub conductor a deviat cu 60° de la direcția nord. Componenta orizontală a câmpului Pământului este ${sb("B", "P")} = 20&nbsp;μT. Ce inducție are câmpul creat de conductor (perpendicular pe meridian) în locul acului?`,
      cer: [{ l: q("B"), u: "μT", v: 34.64 }], indiciu: "Din tg φ = B/B_P rezultă B = B_P · tg φ.",
      rez: { seDa: ["φ = 60°", `${sb("B", "P")} = 20&nbsp;μT`], si: ["se poate lucra în μT"], pasi: [`${q("B")} = ${sb("B", "P")} · tg φ = 20 × tg 60° = 20 × 1,732&nbsp;μT ≈ 34,6&nbsp;μT`], r: `${q("B")} ≈ 34,6&nbsp;μT` } },
    { id: "p6", nivel: 3, text: "Într-un punct, doi magneți creează câmpuri orizontale perpendiculare: primul de 30&nbsp;μT spre est, al doilea de 40&nbsp;μT spre nord. Determină inducția câmpului rezultant și unghiul pe care îl face cu direcția nord.",
      cer: [{ l: sb("B", "rez"), u: "μT", v: 50 }, { l: "φ", u: "°", v: 36.87 }], indiciu: "Câmpurile se adună vectorial; tg φ = 30/40.",
      rez: { seDa: [`${sb("B", "1")} = 30&nbsp;μT (est)`, `${sb("B", "2")} = 40&nbsp;μT (nord)`], si: ["se poate lucra în μT"], pasi: [`${sb("B", "rez")} = ${rad("30<sup>2</sup> + 40<sup>2</sup>")}&nbsp;μT = ${rad("2500")}&nbsp;μT = 50&nbsp;μT`, `tg φ = ${fr("30", "40")} = 0,75 ⇒ φ ≈ 36,9°`], r: `${sb("B", "rez")} = 50&nbsp;μT, la ≈ 36,9° față de nord, spre est` } }
  ]
};

/* ===================== 1.2 ===================== */
T["1-2"] = {
  intro: "Motorul electric, difuzorul și aparatele de măsurat funcționează pentru că un câmp magnetic împinge conductorul parcurs de curent. Afli cum se măsoară această forță, cum se definește inducția magnetică și cum se află sensul forței cu regula mâinii stângi.",
  invata: [
    { t: "p", h: `Câmpul gravitațional se cercetează cu un corp de probă de masă ${q("m")}, iar câmpul electric cu o sarcină de probă ${q("q0")}. Câmpul magnetic acționează asupra conductoarelor parcurse de curent, de aceea „corpul de probă” este o porțiune rectilinie de conductor, numită <span class="gl" data-d="Porțiune rectilinie de conductor, caracterizată de produsul dintre intensitatea curentului și lungimea porțiunii, Il.">element de curent</span>, caracterizată de produsul ${q("I")}${q("lcd")}.` },
    { t: "p", h: `<b>Experimentul.</b> De un dinamometru sensibil suspendăm un cadru cu mai multe spire, a cărui latură de jos se află între polii unor magneți în formă de potcoavă. Când prin cadru trece curent, dinamometrul arată mai mult sau mai puțin decât greutatea cadrului, în funcție de sensul curentului: asupra laturii acționează o forță, numită <b>forță electromagnetică</b>. Experimentul arată că forța crește proporțional cu ${q("I")} și cu ${q("lcd")} (doi magneți dau o forță de două ori mai mare) și scade când rotim magneții, micșorând unghiul dintre conductor și liniile câmpului.` },
    { t: "sim", nume: "fortaEM" },
    { t: "p", h: `Forța este <b>maximă</b> când conductorul este perpendicular pe liniile magnetice și este <b>nulă</b> când conductorul este orientat de-a lungul liniilor. În același loc al câmpului raportul dintre forța maximă și produsul ${q("I")}${q("lcd")} rămâne constant: el caracterizează câmpul.` },
    { t: "def", titlu: "Inducția magnetică", h: `<p><b>Inducția magnetică</b> ${q("B")} este mărimea fizică vectorială al cărei modul este egal cu raportul dintre forța maximă care acționează din partea câmpului magnetic omogen asupra unei porțiuni rectilinii de conductor și produsul dintre intensitatea curentului și lungimea acestei porțiuni.</p><p>Unitatea în SI este <b>tesla</b> (T): 1&nbsp;T = 1&nbsp;N/(A·m). Un tesla este inducția câmpului omogen care acționează cu forța maximă de 1&nbsp;N asupra unei porțiuni de 1&nbsp;m a unui conductor parcurs de un curent de 1&nbsp;A.</p>` },
    { t: "fbox", titlu: "inducției magnetice", f: `${q("B")} = ${fr(q("Fmax"), `${q("I")} · ${q("lcd")}`)}`, q: ["B", "Fmax", "I", "lcd"], forme: { Fmax: `${q("Fmax")} = ${q("I")} · ${q("lcd")} · ${q("B")}`, I: `${q("I")} = ${fr(q("Fmax"), `${q("lcd")} · ${q("B")}`)}` } },
    { t: "p", h: `Direcția și sensul vectorului ${q("B")} sunt date de direcția S → N a acului magnetic aflat în acel punct. Vectorul ${q("B")} este tangent la linia magnetică, de aceea liniile se mai numesc <b>linii de inducție</b>. Câmpul cu linii închise se numește <span class="gl" data-d="Câmp ale cărui linii sunt închise; câmpul magnetic este un astfel de câmp.">câmp turbionar</span>. Câmpul în toate punctele căruia ${q("B")} este același se numește <b>câmp omogen</b>.` },
    { t: "fig", id: "fortaEM", cap: "Forța electromagnetică: conductorul perpendicular pe linii (a) și conductorul sub unghiul α (b).",
      pts: [
        { x: 23.1, y: 13.3, t: "Inducția B", d: "Semnele × arată că liniile câmpului intră în desen, perpendicular pe el.", k: ["B"] },
        { x: 11.8, y: 87.2, t: "Conductorul și curentul", d: "Conductorul este perpendicular pe liniile de inducție, deci forța este maximă: Fmax = IlB.", k: ["I"] },
        { x: 22.8, y: 43.9, t: "Forța electromagnetică", d: "Este perpendiculară și pe conductor, și pe vectorul B.", k: ["F"] },
        { x: 63.6, y: 52, t: "Componentele lui B", d: "Componenta paralelă cu conductorul nu acționează; forța este dată doar de componenta perpendiculară B⊥ = B sin α.", k: ["Bc", "comp"] },
        { x: 87.9, y: 41.4, t: "Forța în cazul (b)", d: "Este perpendiculară pe planul desenului (iese din desen).", k: ["Fo"] }
      ] },
    { t: "def", titlu: "Forța electromagnetică", h: `<p>Asupra porțiunii de conductor de lungime ${q("lcd")}, parcurse de curentul ${q("I")} și aflate în câmpul omogen de inducție ${q("B")}, acționează forța electromagnetică:</p><p style="text-align:center">${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")},</p><p>unde ${q("alfa")} este unghiul dintre sensul curentului și vectorul ${q("B")}. Forța este perpendiculară atât pe conductor, cât și pe vectorul ${q("B")}.</p>` },
    { t: "fbox", titlu: "forței electromagnetice", f: `${q("Fem")} = ${q("I")} · ${q("lcd")} · ${q("B")} · sin ${q("alfa")}`, q: ["Fem", "I", "lcd", "B", "alfa"], forme: { B: `${q("B")} = ${fr(q("Fem"), `${q("I")} · ${q("lcd")} · sin ${q("alfa")}`)}`, I: `${q("I")} = ${fr(q("Fem"), `${q("lcd")} · ${q("B")} · sin ${q("alfa")}`)}` }, nota: "Pentru α = 90° forța este maximă, pentru α = 0° sau 180° forța este nulă." },
    { t: "def", titlu: "Regula mâinii stângi", h: `<p>Așezăm mâna stângă astfel, încât liniile de inducție (componenta ${sb("B", "⊥")}) să intre perpendicular în palmă, iar cele patru degete întinse să arate sensul curentului. Atunci degetul mare, întins lateral sub unghi drept, arată sensul forței electromagnetice.</p><p>Regula a fost formulată de fizicianul englez John A. Fleming (1849–1945).</p>` },
    { t: "fig", id: "manaStanga12", cap: "Regula mâinii stângi pentru forța electromagnetică.",
      pts: [
        { x: 22.3, y: 43.7, t: "Liniile de inducție", d: "Intră perpendicular în palmă.", k: ["B"] },
        { x: 74.4, y: 66, t: "Cele patru degete", d: "Arată sensul curentului prin conductor.", k: ["I"] },
        { x: 57, y: 27, t: "Degetul mare", d: "Arată sensul forței electromagnetice.", k: ["F"] }
      ] },
    { t: "stop", q: "Un conductor parcurs de curent este așezat de-a lungul liniilor unui câmp magnetic omogen. Ce forță acționează asupra lui?",
      opt: ["Forța maximă IlB", "Jumătate din forța maximă", "Forța este nulă", "Depinde de sensul curentului"], c: 2,
      ex: "Pentru α = 0° avem sin α = 0, deci Fm = 0.", indiciu: "Gândește-te la valoarea lui sin α." },
    { t: "exemplu", enunt: "Un conductor face unghiul de 30° cu liniile unui câmp magnetic cu inducția de 0,8&nbsp;T. Prin el circulă un curent de 1,2&nbsp;A. Ce forță acționează asupra unei porțiuni de 75&nbsp;cm din conductor?",
      seDa: [`${q("B")} = 0,8&nbsp;T`, `${q("I")} = 1,2&nbsp;A`, `${q("lcd")} = 75&nbsp;cm`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0,75&nbsp;m`],
      pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 1,2 × 0,75 × 0,8 × 0,5&nbsp;N = 0,36&nbsp;N`], r: `${q("Fem")} = 0,36&nbsp;N` },
    { t: "ist", img: "img/savant-tesla.webp", sursa: "Fotografie", titlu: "Nikola Tesla (1856–1943)", h: "Inginer și inventator de origine sârbă, născut pe teritoriul Croației de azi, considerat unul dintre fondatorii electrotehnicii moderne. A construit motorul de curent alternativ și generatoare de înaltă frecvență. Unitatea inducției magnetice poartă numele lui." },
    { t: "ext", titlu: "Pentru curioși", h: "În motorul electric un cadru parcurs de curent se află între polii unui magnet: forțele electromagnetice care acționează asupra laturilor opuse ale cadrului au sensuri opuse și îl rotesc. Același principiu pune în mișcare membrana difuzorului." },
    { t: "ret", titlu: "Reține", h: `<p>Inducția magnetică: ${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}, în tesla; 1&nbsp;T = 1&nbsp;N/(A·m).</p><p>Forța electromagnetică: ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}; sensul se află cu regula mâinii stângi.</p>` },
    { t: "marimi", lista: ["B", "Fmax", "Fem", "I", "lcd", "alfa"] },
    { t: "concepte", lista: ["element de curent", "forță electromagnetică", "inducția magnetică", "tesla", "linii de inducție", "câmp turbionar", "câmp omogen", "regula mâinii stângi"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum se exprimă unitatea inducției magnetice prin alte unități SI?", opt: ["1 T = 1 N·m/A", "1 T = 1 N/(A·m)", "1 T = 1 A·m/N", "1 T = 1 N/A"], c: 1, ex: "Din B = Fmax/(Il): [B] = N/(A·m)." },
    { id: "q2", tip: "unic", text: "Ce forță acționează asupra unui conductor parcurs de curent, așezat paralel cu liniile de inducție?", opt: ["Forța maximă", "Forța nulă", "Jumătate din forța maximă", "O forță orientată de-a lungul conductorului"], c: 1, ex: "Pentru α = 0°, sin α = 0, deci forța este nulă." },
    { id: "q3", tip: "unic", text: "Inducția câmpului s-a dublat, iar intensitatea curentului s-a micșorat de două ori. Cum s-a schimbat forța electromagnetică?", opt: ["S-a dublat", "S-a micșorat de 2 ori", "A rămas aceeași", "S-a mărit de 4 ori"], c: 2, ex: "Fm = IlB sin α: produsul IB a rămas același." },
    { id: "q4", tip: "af", text: "Forța electromagnetică este perpendiculară atât pe conductor, cât și pe vectorul inducției magnetice.", c: true, ex: "Adevărat; sensul ei se află cu regula mâinii stângi." },
    { id: "q5", tip: "mult", text: "De ce mărimi depinde forța electromagnetică?", opt: ["De intensitatea curentului", "De lungimea porțiunii aflate în câmp", "De inducția magnetică", "De unghiul dintre conductor și B", "De masa conductorului"], c: [0, 1, 2, 3], ex: "Fm = IlB sin α; masa conductorului nu intră în formulă." },
    { id: "q6", tip: "comp", text: "Un conductor de 0,5&nbsp;m, parcurs de 2&nbsp;A, este perpendicular pe liniile unui câmp de 0,1&nbsp;T. Forța electromagnetică este de ___ N.", num: true, c: [0.1], ex: "Fm = IlB = 2 × 0,5 × 0,1 N = 0,1 N." },
    { id: "q7", tip: "unic", text: "Liniile câmpului intră în desen, iar curentul printr-un conductor orizontal circulă spre dreapta. Cum este orientată forța electromagnetică?", opt: ["În sus", "În jos", "Spre dreapta", "Spre stânga"], c: 0, ex: "Liniile intră în palma stângă, degetele arată spre dreapta, iar degetul mare arată în sus." },
    { id: "q8", tip: "af", text: "Câmpul magnetic este un câmp turbionar, deoarece liniile lui de inducție sunt închise.", c: true, ex: "Adevărat. Așa se definește câmpul turbionar." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea fizică cu unitatea ei în SI.", st: ["Inducția magnetică", "Forța electromagnetică", "Intensitatea curentului", "Lungimea conductorului"], dr: ["A", "m", "T", "N"], c: [2, 3, 0, 1], ex: "[B] = T, [Fm] = N, [I] = A, [l] = m." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un conductor rectiliniu de 0,6&nbsp;m se află într-un câmp magnetic omogen, perpendicular pe liniile de inducție. La un curent de 2,5&nbsp;A asupra lui acționează o forță de 0,15&nbsp;N. Determină inducția câmpului.",
      cer: [{ l: q("B"), u: "T", v: 0.1 }], indiciu: "Conductorul este perpendicular pe linii, deci forța este maximă.",
      rez: { seDa: [`${q("lcd")} = 0,6&nbsp;m`, `${q("I")} = 2,5&nbsp;A`, `${q("Fmax")} = 0,15&nbsp;N`], si: ["toate mărimile sunt în SI"], pasi: [`${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)} = ${fr("0,15&nbsp;N", "2,5&nbsp;A × 0,6&nbsp;m")} = 0,1&nbsp;T`], r: `${q("B")} = 0,1&nbsp;T` } },
    { id: "p2", nivel: 1, text: "Asupra unui conductor de 50&nbsp;cm, parcurs de 4&nbsp;A și așezat perpendicular pe liniile unui câmp de 0,2&nbsp;T, acționează forța electromagnetică. Determină această forță.",
      cer: [{ l: q("Fmax"), u: "N", v: 0.4 }], indiciu: "Transformă centimetrii în metri.",
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0,2&nbsp;T`], si: [`${q("lcd")} = 0,5&nbsp;m`], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 4 × 0,5 × 0,2&nbsp;N = 0,4&nbsp;N`], r: `${q("Fmax")} = 0,4&nbsp;N` } },
    { id: "p3", nivel: 2, text: "La un curent de 2,4&nbsp;A asupra unei porțiuni de conductor aflate în câmp magnetic acționează o forță de 0,48&nbsp;N. Ce forță va acționa asupra aceleiași porțiuni, fără a-i schimba poziția, la un curent de 3,6&nbsp;A?",
      cer: [{ l: `${q("Fem")}′`, u: "N", v: 0.72 }], indiciu: "Celelalte mărimi nu se schimbă, deci forța este proporțională cu intensitatea curentului.",
      rez: { seDa: [`${sb("I", "1")} = 2,4&nbsp;A`, `${sb("F", "1")} = 0,48&nbsp;N`, `${sb("I", "2")} = 3,6&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${fr(sb("F", "2"), sb("F", "1"))} = ${fr(sb("I", "2"), sb("I", "1"))} ⇒ ${sb("F", "2")} = 0,48 × ${fr("3,6", "2,4")}&nbsp;N = 0,72&nbsp;N`], r: `${q("Fem")}′ = 0,72&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Un conductor care face unghiul de 30° cu liniile unui câmp de 0,8&nbsp;T este parcurs de un curent de 1,2&nbsp;A. Determină forța care acționează asupra porțiunii de 0,75&nbsp;m.",
      cer: [{ l: q("Fem"), u: "N", v: 0.36 }], indiciu: "sin 30° = 0,5.",
      rez: { seDa: [`${q("B")} = 0,8&nbsp;T`, `${q("I")} = 1,2&nbsp;A`, `${q("lcd")} = 0,75&nbsp;m`, `${q("alfa")} = 30°`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 1,2 × 0,75 × 0,8 × 0,5&nbsp;N = 0,36&nbsp;N`], r: `${q("Fem")} = 0,36&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Un conductor de 25&nbsp;cm, parcurs de 2&nbsp;A, se află într-un câmp de 0,4&nbsp;T. Asupra lui acționează o forță de 0,1&nbsp;N. Ce unghi face conductorul cu liniile de inducție?",
      cer: [{ l: q("alfa"), u: "°", v: 30 }], indiciu: "Calculează sin α și găsește unghiul ascuțit corespunzător.",
      rez: { seDa: [`${q("lcd")} = 25&nbsp;cm`, `${q("I")} = 2&nbsp;A`, `${q("B")} = 0,4&nbsp;T`, `${q("Fem")} = 0,1&nbsp;N`], si: [`${q("lcd")} = 0,25&nbsp;m`], pasi: [`sin ${q("alfa")} = ${fr(q("Fem"), `${q("I")}${q("lcd")}${q("B")}`)} = ${fr("0,1", "2 × 0,25 × 0,4")} = 0,5 ⇒ ${q("alfa")} = 30°`], r: `${q("alfa")} = 30° (sau 150°)` } },
    { id: "p6", nivel: 3, real: true, text: "Un conductor cu masa de 8&nbsp;g și lungimea de 20&nbsp;cm este suspendat orizontal de două fire subțiri, într-un câmp magnetic orizontal de 0,05&nbsp;T, perpendicular pe liniile de inducție. Prin conductor circulă un curent de 3&nbsp;A. Determină forța de tensiune a fiecărui fir, dacă forța electromagnetică este orientată a) în jos; b) în sus. Ia g = 10&nbsp;N/kg.",
      cer: [{ l: `a) ${sb("T", "1")}`, u: "N", v: 0.055 }, { l: `b) ${sb("T", "2")}`, u: "N", v: 0.025 }], indiciu: "Greutatea și forța electromagnetică sunt echilibrate de cele două forțe de tensiune egale.",
      rez: { seDa: [`${q("m")} = 8&nbsp;g`, `${q("lcd")} = 20&nbsp;cm`, `${q("B")} = 0,05&nbsp;T`, `${q("I")} = 3&nbsp;A`, "g = 10&nbsp;N/kg"], si: [`${q("m")} = 0,008&nbsp;kg; ${q("lcd")} = 0,2&nbsp;m`], pasi: [`Greutatea: mg = 0,008 × 10&nbsp;N = 0,08&nbsp;N; ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} = 3 × 0,2 × 0,05&nbsp;N = 0,03&nbsp;N`, `a) Forța în jos se adună la greutate: 2${sb("T", "1")} = 0,08 + 0,03 ⇒ ${sb("T", "1")} = 0,055&nbsp;N`, `b) Forța în sus se scade: 2${sb("T", "2")} = 0,08 − 0,03 ⇒ ${sb("T", "2")} = 0,025&nbsp;N`], r: `a) 0,055&nbsp;N; b) 0,025&nbsp;N` } }
  ]
};

/* ===================== 1.3 ===================== */
T["1-3"] = {
  intro: "Forța electromagnetică acționează asupra conductorului pentru că acționează asupra fiecărei particule încărcate care se mișcă prin el. Afli cum se calculează forța care acționează asupra unei singure particule, forța Lorentz, cum i se află sensul și de ce ea nu schimbă viteza particulei ca valoare.",
  invata: [
    { t: "p", h: `Curentul electric este mișcarea ordonată a particulelor încărcate. Forța electromagnetică ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} este rezultanta forțelor care acționează asupra tuturor purtătorilor de sarcină ce se mișcă ordonat în porțiunea de conductor.` },
    { t: "p", h: `Fie o porțiune de conductor de lungime ${q("lcd")} și arie a secțiunii <i>S</i>, în care <i>n</i> este <b>concentrația purtătorilor de sarcină</b> (numărul lor într-o unitate de volum), iar ${q("q0")} este sarcina unui purtător. În porțiune se află <i>N</i> = <i>nlS</i> purtători, care se mișcă cu viteza ${q("vp")} și parcurg lungimea porțiunii în timpul <i>t</i> = <i>l</i>/υ. Intensitatea curentului este ${q("I")} = ${sb("q", "0")}<i>n</i>υ<i>S</i>.` },
    { t: "p", h: `Înlocuind în formula forței electromagnetice, obținem ${q("Fem")} = ${sb("q", "0")}υ<i>nSl</i>${q("B")} sin α = ${sb("q", "0")}υ<i>N</i>${q("B")} sin α. Împărțind la numărul <i>N</i> de purtători, aflăm forța care acționează asupra unei particule.` },
    { t: "def", titlu: "Forța Lorentz", h: `<p>Forța care acționează asupra unei particule încărcate din partea câmpului magnetic în care se mișcă se numește <b>forța Lorentz</b>:</p><p style="text-align:center">${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")},</p><p>unde ${q("alfa")} este unghiul dintre vectorul vitezei și vectorul inducției. Forța Lorentz este perpendiculară atât pe viteză, cât și pe vectorul ${q("B")}.</p>` },
    { t: "fbox", titlu: "forței Lorentz", f: `${q("FLz")} = |${q("qp")}| · ${q("vp")} · ${q("B")} · sin ${q("alfa")}`, q: ["FLz", "qp", "vp", "B", "alfa"], forme: { vp: `${q("vp")} = ${fr(q("FLz"), `|${q("qp")}| · ${q("B")} · sin ${q("alfa")}`)}`, B: `${q("B")} = ${fr(q("FLz"), `|${q("qp")}| · ${q("vp")} · sin ${q("alfa")}`)}` }, nota: `Pentru proton și electron |q| = e = ${EL}.` },
    { t: "def", titlu: "Sensul forței Lorentz", h: `<p><b>Sarcina pozitivă:</b> așezăm palma mâinii stângi astfel, încât liniile de inducție să intre în ea, iar cele patru degete să arate sensul vitezei; degetul mare arată sensul forței Lorentz.</p><p><b>Sarcina negativă:</b> forța are sens opus celui dat de regulă (sau orientăm degetele în sens opus vitezei).</p>` },
    { t: "fig", id: "lorentzSens", cap: "Sensul forței Lorentz pentru o sarcină pozitivă și pentru o sarcină negativă.",
      pts: [
        { x: 24.4, y: 11.3, t: "Câmpul", d: "Liniile de inducție intră în desen în ambele cazuri.", k: ["B"] },
        { x: 15.8, y: 76.3, t: "Sarcina pozitivă", d: "Se mișcă spre dreapta; după regula mâinii stângi forța este orientată în sus.", k: ["poz"] },
        { x: 71, y: 13.6, t: "Sarcina negativă", d: "La aceeași viteză forța are sens opus: în jos.", k: ["neg"] }
      ] },
    { t: "sim", nume: "lorentz" },
    { t: "p", h: `Forța Lorentz este mereu perpendiculară pe viteza particulei, deci și pe direcția deplasării ei. De aceea <b>lucrul forței Lorentz este nul</b>. Variația energiei cinetice este egală cu lucrul forțelor, deci energia cinetică a particulei, așadar și modulul vitezei, nu se schimbă. Câmpul magnetic schimbă doar <b>direcția</b> vitezei particulei.` },
    { t: "stop", q: "Un electron se mișcă de-a lungul liniilor de inducție ale unui câmp magnetic omogen. Ce forță Lorentz acționează asupra lui?",
      opt: ["Maximă, |q|υB", "Nulă", "Egală cu |q|υB/2", "Orientată de-a lungul liniilor"], c: 1,
      ex: "Viteza este paralelă cu B: α = 0°, sin α = 0, deci forța Lorentz este nulă.", indiciu: "Ce unghi face viteza cu vectorul B?" },
    { t: "exemplu", enunt: `Un proton se mișcă cu viteza de ${s("5", 6, "m/s")} într-un câmp magnetic omogen cu inducția de 0,04&nbsp;T. Determină forța maximă care acționează asupra lui și forța în cazul în care viteza formează un unghi de 60° cu vectorul inducției.`,
      seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0,04&nbsp;T`, `|${q("qp")}| = ${EL}`, `${q("alfa")} = 60°`], si: ["toate mărimile sunt în SI"],
      pasi: [`${sb("F", "max")} = |${q("qp")}|${q("vp")}${q("B")} = 1,6${p10(-19)} × 5${p10(6)} × 0,04&nbsp;N = ${s("3,2", -14, "N")}`, `${q("FLz")} = ${sb("F", "max")} sin 60° = 3,2${p10(-14)} × 0,866&nbsp;N ≈ ${s("2,77", -14, "N")}`], r: `${s("3,2", -14, "N")}; ≈ ${s("2,77", -14, "N")}` },
    { t: "ist", img: "img/savant-lorentz.webp", sursa: "Fotografie: Fundația Nobel, 1902", titlu: "Hendrik Antoon Lorentz (1853–1928)", h: "Fizician teoretician olandez. A dezvoltat teoria câmpului electromagnetic pornind de la existența particulelor încărcate și a dedus expresia forței care acționează asupra particulei încărcate în mișcare. A primit Premiul Nobel pentru fizică în 1902, împreună cu elevul său Pieter Zeeman." },
    { t: "ext", titlu: "Pentru curioși", h: "Câmpul magnetic al Pământului deviază particulele încărcate care vin de la Soare. Multe dintre ele se mișcă în spirală de-a lungul liniilor de câmp spre regiunile polare, unde ciocnesc atomii atmosferei și produc aurorele polare." },
    { t: "ret", titlu: "Reține", h: `<p>Forța Lorentz: ${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}; sensul pentru sarcina pozitivă se află cu regula mâinii stângi, pentru sarcina negativă este opus.</p><p>Forța Lorentz este perpendiculară pe viteză, nu efectuează lucru și nu schimbă energia cinetică a particulei.</p>` },
    { t: "marimi", lista: ["FLz", "qp", "vp", "B", "alfa", "e"] },
    { t: "concepte", lista: ["purtătorilor de sarcină", "concentrația purtătorilor", "forța Lorentz", "sensul forței Lorentz", "lucrul forței Lorentz"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce forță acționează din partea câmpului magnetic asupra unei particule încărcate aflate în repaus?", opt: ["Forța Lorentz maximă", "Nicio forță", "O forță egală cu qB", "O forță orientată de-a lungul liniilor"], c: 1, ex: "FL = |q|υB sin α; pentru υ = 0 forța este nulă." },
    { id: "q2", tip: "af", text: "Forța Lorentz poate mări modulul vitezei unei particule.", c: false, ex: "Fals. Forța Lorentz este perpendiculară pe viteză, nu efectuează lucru, deci nu schimbă energia cinetică." },
    { id: "q3", tip: "unic", text: "Un proton și un electron intră cu aceeași viteză în același câmp magnetic. Cum sunt forțele Lorentz care acționează asupra lor?", opt: ["Egale ca modul și de același sens", "Egale ca modul și de sensuri opuse", "Forța asupra electronului este mai mare", "Forța asupra protonului este mai mare"], c: 1, ex: "Sarcinile au același modul și semne opuse." },
    { id: "q4", tip: "unic", text: "Viteza particulei s-a dublat, iar inducția câmpului s-a micșorat de două ori. Cum s-a schimbat forța Lorentz?", opt: ["S-a dublat", "S-a micșorat de 2 ori", "A rămas aceeași", "S-a mărit de 4 ori"], c: 2, ex: "Produsul υB a rămas același." },
    { id: "q5", tip: "mult", text: "De ce depinde modulul forței Lorentz?", opt: ["De sarcina particulei", "De viteza particulei", "De inducția câmpului", "De unghiul dintre viteză și B", "De masa particulei"], c: [0, 1, 2, 3], ex: "FL = |q|υB sin α; masa nu intră în formulă." },
    { id: "q6", tip: "comp", text: `Un proton se mișcă cu viteza de 10<sup>6</sup>&nbsp;m/s perpendicular pe liniile unui câmp de 0,5&nbsp;T. Forța Lorentz este ___ ·10⁻¹⁴ N.`, num: true, c: [8], ex: "FL = 1,6·10⁻¹⁹ × 10⁶ × 0,5 N = 8·10⁻¹⁴ N." },
    { id: "q7", tip: "unic", text: "Ce lucru mecanic efectuează forța Lorentz asupra particulei?", opt: ["Un lucru pozitiv", "Un lucru negativ", "Un lucru nul", "Depinde de semnul sarcinii"], c: 2, ex: "Forța este perpendiculară pe deplasare." },
    { id: "q8", tip: "af", text: "Dacă viteza particulei este paralelă cu liniile de inducție, forța Lorentz este nulă.", c: true, ex: "Adevărat: α = 0°, sin α = 0." },
    { id: "q9", tip: "pot", text: "Liniile câmpului intră în desen. Potrivește situația cu sensul forței Lorentz.", st: ["Proton, viteza spre dreapta", "Electron, viteza spre dreapta", "Proton, viteza în sus", "Electron, viteza în sus"], dr: ["spre stânga", "spre dreapta", "în sus", "în jos"], c: [2, 3, 0, 1], ex: "Pentru sarcina pozitivă aplici regula mâinii stângi; pentru electron forța are sens opus." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Un proton se mișcă cu viteza de ${s("5", 6, "m/s")} perpendicular pe liniile unui câmp magnetic de 0,04&nbsp;T. Determină forța Lorentz.`,
      cer: [{ l: q("FLz"), u: U(-14, "N"), v: 3.2 }], indiciu: "Unghiul este 90°, deci sin α = 1.",
      rez: { seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0,04&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} = 1,6${p10(-19)} × 5${p10(6)} × 0,04&nbsp;N = ${s("3,2", -14, "N")}`], r: `${q("FLz")} = ${s("3,2", -14, "N")}` } },
    { id: "p2", nivel: 1, text: `Un electron intră cu viteza de ${s("2", 7, "m/s")} perpendicular pe liniile unui câmp magnetic de 0,1&nbsp;T. Ce forță acționează asupra lui?`,
      cer: [{ l: q("FLz"), u: U(-13, "N"), v: 3.2 }], indiciu: "Folosește modulul sarcinii electronului.",
      rez: { seDa: [`${q("vp")} = ${s("2", 7, "m/s")}`, `${q("B")} = 0,1&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("FLz")} = 1,6${p10(-19)} × 2${p10(7)} × 0,1&nbsp;N = ${s("3,2", -13, "N")}`], r: `${q("FLz")} = ${s("3,2", -13, "N")}` } },
    { id: "p3", nivel: 2, text: `Protonul din problema 1 se mișcă sub unghiul de 60° față de vectorul inducției. Ce forță acționează asupra lui acum?`,
      cer: [{ l: q("FLz"), u: U(-14, "N"), v: 2.771 }], indiciu: "sin 60° ≈ 0,866.",
      rez: { seDa: [`${q("vp")} = ${s("5", 6, "m/s")}`, `${q("B")} = 0,04&nbsp;T`, `${q("alfa")} = 60°`], si: ["toate mărimile sunt în SI"], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")} = 3,2${p10(-14)} × 0,866&nbsp;N ≈ ${s("2,77", -14, "N")}`], r: `${q("FLz")} ≈ ${s("2,77", -14, "N")}` } },
    { id: "p4", nivel: 2, text: `Asupra unui proton care se mișcă perpendicular pe liniile unui câmp de 0,03&nbsp;T acționează forța Lorentz de ${s("4,8", -15, "N")}. Cu ce viteză se mișcă protonul?`,
      cer: [{ l: q("vp"), u: U(6, "m/s"), v: 1 }], indiciu: "Exprimă viteza din formula forței Lorentz.",
      rez: { seDa: [`${q("FLz")} = ${s("4,8", -15, "N")}`, `${q("B")} = 0,03&nbsp;T`, `|${q("qp")}| = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("vp")} = ${fr(q("FLz"), `|${q("qp")}|${q("B")}`)} = ${fr(`4,8${p10(-15)}`, `1,6${p10(-19)} × 0,03`)}&nbsp;m/s = ${s("1", 6, "m/s")}`], r: `${q("vp")} = ${s("1", 6, "m/s")}` } },
    { id: "p5", nivel: 2, text: `Un proton se mișcă cu viteza de 10<sup>6</sup>&nbsp;m/s într-un câmp de 0,2&nbsp;T. Asupra lui acționează forța de ${s("1,6", -14, "N")}. Ce unghi face viteza cu vectorul inducției?`,
      cer: [{ l: q("alfa"), u: "°", v: 30 }], indiciu: "Compară forța cu forța maximă |q|υB.",
      rez: { seDa: [`${q("vp")} = 10<sup>6</sup>&nbsp;m/s`, `${q("B")} = 0,2&nbsp;T`, `${q("FLz")} = ${s("1,6", -14, "N")}`], si: ["toate mărimile sunt în SI"], pasi: [`${sb("F", "max")} = 1,6${p10(-19)} × 10<sup>6</sup> × 0,2&nbsp;N = ${s("3,2", -14, "N")}`, `sin ${q("alfa")} = ${fr(q("FLz"), sb("F", "max"))} = ${fr("1,6", "3,2")} = 0,5 ⇒ ${q("alfa")} = 30°`], r: `${q("alfa")} = 30° (sau 150°)` } },
    { id: "p6", nivel: 3, real: true, text: `O porțiune de 10&nbsp;cm a unui conductor, parcursă de un curent de 5&nbsp;A, se află perpendicular pe liniile unui câmp de 0,2&nbsp;T. În această porțiune se află ${s("5", 21, "")} electroni liberi. Determină forța Lorentz care acționează asupra unui electron și viteza mișcării ordonate a electronilor.`,
      cer: [{ l: q("FLz"), u: U(-23, "N"), v: 2 }, { l: q("vp"), u: U(-4, "m/s"), v: 6.25 }], indiciu: "Forța electromagnetică se împarte la numărul de electroni.",
      rez: { seDa: [`${q("lcd")} = 10&nbsp;cm`, `${q("I")} = 5&nbsp;A`, `${q("B")} = 0,2&nbsp;T`, `<i>N</i> = ${s("5", 21, "")}`], si: [`${q("lcd")} = 0,1&nbsp;m`], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} = 5 × 0,1 × 0,2&nbsp;N = 0,1&nbsp;N`, `${q("FLz")} = ${fr(q("Fem"), "<i>N</i>")} = ${fr("0,1", `5${p10(21)}`)}&nbsp;N = ${s("2", -23, "N")}`, `${q("vp")} = ${fr(q("FLz"), `e${q("B")}`)} = ${fr(`2${p10(-23)}`, `1,6${p10(-19)} × 0,2`)}&nbsp;m/s = ${s("6,25", -4, "m/s")}`], r: `${q("FLz")} = ${s("2", -23, "N")}; ${q("vp")} = ${s("6,25", -4, "m/s")}` } }
  ]
};

/* ===================== 1.4 ===================== */
T["1-4"] = {
  intro: "În acceleratoarele de particule și în spectrografele de masă câmpul magnetic obligă particulele încărcate să se miște pe cerc. Afli de ce particula descrie un cerc, de ce depind raza și perioada mișcării și cum funcționează ciclotronul și spectrograful de masă.",
  invata: [
    { t: "p", h: `Fie o particulă cu sarcina ${q("qp")} care intră cu viteza ${q("vp")} într-un câmp magnetic omogen. Dacă viteza are direcția vectorului ${q("B")} (α = 0° sau 180°), forța Lorentz este nulă: particula se mișcă <b>rectiliniu uniform</b> de-a lungul liniei de inducție.` },
    { t: "p", h: `Dacă viteza este <b>perpendiculară</b> pe ${q("B")}, forța Lorentz are valoarea maximă |${q("qp")}|${q("vp")}${q("B")} și imprimă particulei accelerația ${q("acp")} = |${q("qp")}|${q("vp")}${q("B")}/${q("m")}, perpendiculară pe viteză. Singura mișcare cu viteză constantă ca valoare și accelerație perpendiculară pe viteză este <span class="gl" data-d="Mișcarea pe cerc cu viteză constantă ca valoare; accelerația ei este centripetă: a = υ²/r.">mișcarea circulară uniformă</span>, cu accelerația centripetă ${q("acp")} = υ²/${q("rT")}.` },
    { t: "def", titlu: "Raza și perioada de rotație", h: `<p>Egalând cele două expresii ale accelerației, obținem <b>raza traiectoriei</b>:</p><p style="text-align:center">${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)}.</p><p>Timpul unei rotații complete este <b>perioada de rotație</b>: ${q("Trot")} = 2π${q("rT")}/υ = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}. Ea depinde doar de natura particulei și de ${q("B")}, dar <b>nu depinde de viteză</b>: o particulă mai rapidă descrie în același timp un cerc mai mare.</p>` },
    { t: "fbox", titlu: "razei traiectoriei", f: `${q("rT")} = ${fr(`${q("m")} · ${q("vp")}`, `|${q("qp")}| · ${q("B")}`)}`, q: ["rT", "m", "vp", "qp", "B"], forme: { B: `${q("B")} = ${fr(`${q("m")} · ${q("vp")}`, `|${q("qp")}| · ${q("rT")}`)}`, vp: `${q("vp")} = ${fr(`|${q("qp")}| · ${q("B")} · ${q("rT")}`, q("m"))}`, m: `${q("m")} = ${fr(`|${q("qp")}| · ${q("B")} · ${q("rT")}`, q("vp"))}` } },
    { t: "fbox", titlu: "perioadei de rotație", f: `${q("Trot")} = ${fr(`2π · ${q("m")}`, `|${q("qp")}| · ${q("B")}`)}`, q: ["Trot", "m", "qp", "B"], forme: { nuRot: `${q("nuRot")} = ${fr("1", q("Trot"))} = ${fr(`|${q("qp")}| · ${q("B")}`, `2π · ${q("m")}`)}` }, nota: "Perioada nu depinde de viteză doar la viteze mult mai mici decât viteza luminii (c = 3·10⁸ m/s); la viteze apropiate de c masa particulei crește (capitolul 4)." },
    { t: "fig", id: "cercB12", cap: "Mișcarea protonului într-un câmp magnetic omogen.",
      pts: [
        { x: 72.6, y: 12, t: "Câmpul", d: "Liniile de inducție intră în desen; câmpul ocupă doar regiunea colorată.", k: ["camp"] },
        { x: 49.5, y: 84.7, t: "Viteza", d: "Este tangentă la traiectorie și rămâne aceeași ca valoare.", k: ["v"] },
        { x: 44.3, y: 60.3, t: "Forța Lorentz", d: "Este perpendiculară pe viteză și orientată spre centrul cercului.", k: ["F"] },
        { x: 48.3, y: 41.8, t: "Traiectoria", d: "Un semicerc cu raza r = mυ/(qB); apoi protonul iese din câmp și se mișcă rectiliniu.", k: ["traj"] }
      ] },
    { t: "sim", nume: "cercB" },
    { t: "stop", q: "Viteza unui proton care se rotește într-un câmp magnetic omogen s-a dublat. Ce se întâmplă cu raza și cu perioada?",
      opt: ["Raza se dublează, perioada rămâne aceeași", "Raza și perioada se dublează", "Raza rămâne, perioada se înjumătățește", "Raza scade de 2 ori, perioada crește"], c: 0,
      ex: "r = mυ/(|q|B) este proporțională cu viteza, iar T = 2πm/(|q|B) nu depinde de viteză.", indiciu: "Compară formulele lui r și T." },
    { t: "p", h: `<b>Ciclotronul</b> este un accelerator folosit în fizica nucleară pentru a imprima viteze mari particulelor încărcate grele (protoni, nuclee de heliu). A fost inventat în 1930 de Ernest Lawrence. Are doi <b>duanți</b>, cavități semicilindrice în formă de litera D, legate la un generator de tensiune alternativă de frecvență înaltă și aflate într-un câmp magnetic. În interiorul duanților particula se mișcă pe semicercuri, iar în spațiul dintre ei câmpul electric o accelerează.` },
    { t: "fig", id: "ciclotron", cap: "Schema de principiu a ciclotronului.",
      pts: [
        { x: 50, y: 15, t: "Duanții", d: "Două cavități semicilindrice; în interiorul lor nu există câmp electric, doar câmp magnetic.", k: ["duanti"] },
        { x: 49.9, y: 53.7, t: "Sursa de particule", d: "Se află între duanți, aproape de centru.", k: ["sursa"] },
        { x: 62.8, y: 30.4, t: "Traiectoria", d: "La fiecare trecere dintre duanți particula este accelerată, iar raza semicercului crește: se obține o „spirală”.", k: ["traj"] },
        { x: 46.5, y: 94, t: "Generatorul", d: "Schimbă sensul câmpului electric dintre duanți de fiecare dată când particula ajunge în spațiul dintre ei.", k: ["gen"] }
      ] },
    { t: "p", h: `Particula este accelerată continuu doar dacă, de fiecare dată când iese dintr-un duant, câmpul electric dintre duanți o accelerează spre celălalt. Pentru aceasta <b>perioada de rotație a particulei trebuie să fie egală cu perioada tensiunii alternative</b> a generatorului. Faptul că perioada nu depinde de viteză face posibil acest lucru.` },
    { t: "p", h: `<b>Spectrograful de masă</b> determină masele particulelor încărcate după raza arcului descris în câmp magnetic: ${q("m")} = |${q("qp")}|${q("B")}${q("rT")}/υ. Viteza particulelor se fixează cu un <b>filtru de viteze</b>, în care asupra lor acționează câmpul electric ${q("E0f")} și câmpul magnetic ${q("B0f")}, perpendiculare între ele. Forța electrică |q|${q("E0f")} și forța Lorentz |q|υ${q("B0f")} au sensuri opuse; prin fanta de ieșire trec nedeviate doar particulele pentru care aceste forțe sunt egale: υ = ${q("E0f")}/${q("B0f")}. În câmpul magnetic următor particulele mai grele descriu semicercuri de rază mai mare. Așa au fost separați <b>izotopii</b>, atomii aceluiași element cu mase diferite.` },
    { t: "fbox", titlu: "filtrului de viteze", f: `${q("vp")} = ${fr(q("E0f"), q("B0f"))}`, q: ["vp", "E0f", "B0f"], forme: {} },
    { t: "fig", id: "spectrograf", cap: "Spectrograful de masă: filtrul de viteze și separarea ionilor după masă.",
      pts: [
        { x: 30, y: 75.3, t: "Filtrul de viteze", d: "Între plăci acționează câmpul electric E₀ și câmpul magnetic B₀; forțele qE₀ și qυB₀ au sensuri opuse.", k: ["filtru"] },
        { x: 56, y: 70, t: "Fantele", d: "Prin fanta de ieșire trec doar ionii cu viteza υ = E₀/B₀.", k: ["fante"] },
        { x: 70.3, y: 47.2, t: "Semicercurile", d: "Ionii mai grei descriu semicercuri de rază mai mare.", k: ["raze", "camp"] },
        { x: 54, y: 30, t: "Filmul fotografic", d: "Urmele ionilor arată razele, deci masele lor.", k: ["film"] }
      ] },
    { t: "sim", nume: "spectrograf" },
    { t: "exemplu", enunt: `Un electron intră cu viteza de ${s("2", 6, "m/s")} perpendicular pe liniile unui câmp magnetic omogen și descrie un arc de cerc cu raza de 4,55&nbsp;mm. Determină inducția câmpului.`,
      seDa: [`${q("vp")} = ${s("2", 6, "m/s")}`, `${q("rT")} = 4,55&nbsp;mm`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("rT")} = ${s("4,55", -3, "m")}`],
      pasi: [`${q("B")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("rT")}`)} = ${fr(`9,1${p10(-31)} × 2${p10(6)}`, `1,6${p10(-19)} × 4,55${p10(-3)}`)}&nbsp;T = ${s("2,5", -3, "T")}`], r: `${q("B")} = 2,5&nbsp;mT` },
    { t: "exemplu", titlu: "Exemplu rezolvat: ciclotronul", enunt: `Ce rază minimă trebuie să aibă duanții unui ciclotron, ca protonii să fie accelerați până la energia cinetică de ${s("8", -13, "J")}? Inducția câmpului din ciclotron este de 0,26&nbsp;T.`,
      seDa: [`${q("Ecin")} = ${s("8", -13, "J")}`, `${q("B")} = 0,26&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["toate mărimile sunt în SI"],
      pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`2 × 8${p10(-13)}`, `1,67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3,1", 7, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`1,67${p10(-27)} × 3,1${p10(7)}`, `1,6${p10(-19)} × 0,26`)}&nbsp;m ≈ 1,24&nbsp;m`], r: `${q("rT")} ≈ 1,24&nbsp;m` },
    { t: "ist", img: "img/savant-lawrence.webp", sursa: "Fotografie", titlu: "Ernest Orlando Lawrence (1901–1958)", h: "Fizician american. În 1930 a inventat ciclotronul, primul accelerator ciclic de particule, pentru care a primit Premiul Nobel pentru fizică în 1939." },
    { t: "ext", titlu: "Pentru curioși", h: "Dacă viteza particulei face un unghi oarecare cu vectorul B, componenta perpendiculară a vitezei produce rotația pe cerc, iar componenta paralelă rămâne neschimbată. Particula se mișcă pe o spirală (elice) înfășurată în jurul liniilor de inducție." },
    { t: "ret", titlu: "Reține", h: `<p>Dacă ${q("vp")} ∥ ${q("B")}, particula se mișcă rectiliniu uniform. Dacă ${q("vp")} ⟂ ${q("B")}, ea se mișcă pe cerc cu raza ${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} și perioada ${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}, care nu depinde de viteză.</p><p>Ciclotronul accelerează particulele grele; spectrograful de masă le separă după masă, cu filtrul de viteze υ = ${q("E0f")}/${q("B0f")}.</p>` },
    { t: "marimi", lista: ["rT", "Trot", "nuRot", "acp", "m", "qp", "vp", "B", "E0f", "B0f", "Ecin"] },
    { t: "concepte", lista: ["rectiliniu uniform", "mișcarea circulară uniformă", "raza traiectoriei", "perioada de rotație", "ciclotronul", "duanți", "spectrograful de masă", "filtru de viteze", "izotopii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum se mișcă o particulă încărcată care intră într-un câmp magnetic omogen de-a lungul liniilor de inducție?", opt: ["Pe cerc", "Rectiliniu uniform", "Pe o spirală", "Rectiliniu accelerat"], c: 1, ex: "Forța Lorentz este nulă, deci viteza nu se schimbă." },
    { id: "q2", tip: "unic", text: "Particula intră perpendicular pe liniile unui câmp magnetic omogen. Care este traiectoria ei în câmp?", opt: ["O dreaptă", "Un cerc", "O parabolă", "O spirală"], c: 1, ex: "Forța Lorentz este constantă ca valoare și perpendiculară pe viteză." },
    { id: "q3", tip: "unic", text: "Cum se schimbă raza cercului descris de un proton, dacă viteza lui se mărește de 3 ori?", opt: ["Se mărește de 3 ori", "Se mărește de 9 ori", "Se micșorează de 3 ori", "Nu se schimbă"], c: 0, ex: "r = mυ/(|q|B) este proporțională cu viteza." },
    { id: "q4", tip: "af", text: "Perioada de rotație a unui proton în câmp magnetic omogen crește când crește viteza lui (viteze mult mai mici decât c).", c: false, ex: "Fals. T = 2πm/(|q|B) nu depinde de viteză." },
    { id: "q5", tip: "unic", text: "Inducția câmpului s-a dublat. Cum s-a schimbat perioada de rotație a electronului?", opt: ["S-a dublat", "S-a micșorat de 2 ori", "Nu s-a schimbat", "S-a mărit de 4 ori"], c: 1, ex: "T este invers proporțională cu B." },
    { id: "q6", tip: "mult", text: "De ce depinde raza cercului descris de particula încărcată care se mișcă perpendicular pe liniile câmpului?", opt: ["De masa particulei", "De viteza particulei", "De sarcina particulei", "De inducția câmpului", "De timpul de mișcare"], c: [0, 1, 2, 3], ex: "r = mυ/(|q|B)." },
    { id: "q7", tip: "unic", text: "Un proton și un electron intră cu aceeași viteză, perpendicular pe liniile aceluiași câmp. Care descrie un cerc de rază mai mare?", opt: ["Electronul", "Protonul", "Razele sunt egale", "Niciunul nu descrie un cerc"], c: 1, ex: "Sarcinile au același modul, dar masa protonului este de circa 1840 de ori mai mare." },
    { id: "q8", tip: "unic", text: "Ce particule trec nedeviate prin filtrul de viteze al spectrografului?", opt: ["Toate particulele", "Particulele cu viteza υ = E₀/B₀", "Doar particulele neutre", "Particulele cu masa cea mai mică"], c: 1, ex: "Pentru ele forța electrică și forța Lorentz sunt egale și opuse." },
    { id: "q9", tip: "pot", text: "Potrivește partea ciclotronului cu rolul ei.", st: ["Duanții", "Generatorul de tensiune alternativă", "Câmpul magnetic", "Spațiul dintre duanți"], dr: ["curbează traiectoria particulei", "aici particula este accelerată", "cavitățile în care particula descrie semicercuri", "schimbă sensul câmpului electric dintre duanți"], c: [2, 3, 0, 1], ex: "Câmpul magnetic curbează traiectoria, câmpul electric dintre duanți mărește viteza." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Un electron intră cu viteza de ${s("2", 6, "m/s")} perpendicular pe liniile unui câmp magnetic omogen și descrie un arc de cerc cu raza de 4,55&nbsp;mm. Determină inducția câmpului.`,
      cer: [{ l: q("B"), u: U(-3, "T"), v: 2.5 }], indiciu: "Exprimă B din formula razei.",
      rez: { seDa: [`${q("vp")} = ${s("2", 6, "m/s")}`, `${q("rT")} = 4,55&nbsp;mm`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("rT")} = ${s("4,55", -3, "m")}`], pasi: [`${q("B")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("rT")}`)} = ${fr(`9,1${p10(-31)} × 2${p10(6)}`, `1,6${p10(-19)} × 4,55${p10(-3)}`)}&nbsp;T = ${s("2,5", -3, "T")}`], r: `${q("B")} = 2,5&nbsp;mT` } },
    { id: "p2", nivel: 1, text: `Un proton intră cu viteza de 10<sup>6</sup>&nbsp;m/s perpendicular pe liniile unui câmp magnetic de 0,1&nbsp;T. Determină raza cercului descris.`,
      cer: [{ l: q("rT"), u: "m", v: 0.104375 }], indiciu: `Masa protonului este ${MPR}.`,
      rez: { seDa: [`${q("vp")} = 10<sup>6</sup>&nbsp;m/s`, `${q("B")} = 0,1&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`1,67${p10(-27)} × 10<sup>6</sup>`, `1,6${p10(-19)} × 0,1`)}&nbsp;m ≈ 0,104&nbsp;m`], r: `${q("rT")} ≈ 10,4&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "Determină perioada și frecvența de rotație a unui proton într-un câmp magnetic de 0,5&nbsp;T.",
      cer: [{ l: q("Trot"), u: U(-7, "s"), v: 1.3115 }, { l: q("nuRot"), u: U(6, "Hz"), v: 7.625 }], indiciu: "Perioada nu depinde de viteză, deci nu ai nevoie de ea.",
      rez: { seDa: [`${q("B")} = 0,5&nbsp;T`, `${q("m")} = ${MPR}`, `${q("qp")} = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Trot")} = ${fr(`2π${q("m")}`, `${q("qp")}${q("B")}`)} = ${fr(`2 × 3,14 × 1,67${p10(-27)}`, `1,6${p10(-19)} × 0,5`)}&nbsp;s ≈ ${s("1,31", -7, "s")}`, `${q("nuRot")} = ${fr("1", q("Trot"))} ≈ ${s("7,63", 6, "Hz")}`], r: `${q("Trot")} ≈ ${s("1,31", -7, "s")}; ${q("nuRot")} ≈ 7,63&nbsp;MHz` } },
    { id: "p4", nivel: 2, text: `Ce rază minimă trebuie să aibă duanții unui ciclotron, ca protonii să fie accelerați până la energia cinetică de ${s("8", -13, "J")}, dacă inducția câmpului este de 0,26&nbsp;T?`,
      cer: [{ l: q("rT"), u: "m", v: 1.243 }], indiciu: "Află întâi viteza din energia cinetică, apoi raza.",
      rez: { seDa: [`${q("Ecin")} = ${s("8", -13, "J")}`, `${q("B")} = 0,26&nbsp;T`, `${q("m")} = ${MPR}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`1,6${p10(-12)}`, `1,67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3,1", 7, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} ≈ ${fr(`1,67${p10(-27)} × 3,1${p10(7)}`, `1,6${p10(-19)} × 0,26`)}&nbsp;m ≈ 1,24&nbsp;m`], r: `${q("rT")} ≈ 1,24&nbsp;m` } },
    { id: "p5", nivel: 2, text: `În filtrul de viteze al unui spectrograf ${q("E0f")} = ${s("2", 4, "V/m")} și ${q("B0f")} = 0,1&nbsp;T. Ionii de neon ²⁰Ne⁺ (masa ${s("3,32", -26, "kg")}, sarcina ${EL}) trec apoi într-un câmp de 0,2&nbsp;T. Determină viteza ionilor și raza semicercului descris.`,
      cer: [{ l: q("vp"), u: U(5, "m/s"), v: 2 }, { l: q("rT"), u: "m", v: 0.2075 }], indiciu: "Viteza se află din condiția filtrului, apoi raza din formula r = mυ/(qB).",
      rez: { seDa: [`${q("E0f")} = ${s("2", 4, "V/m")}`, `${q("B0f")} = 0,1&nbsp;T`, `${q("m")} = ${s("3,32", -26, "kg")}`, `${q("B")} = 0,2&nbsp;T`], si: ["toate mărimile sunt în SI"], pasi: [`${q("vp")} = ${fr(q("E0f"), q("B0f"))} = ${fr(`2${p10(4)}`, "0,1")}&nbsp;m/s = ${s("2", 5, "m/s")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `${q("qp")}${q("B")}`)} = ${fr(`3,32${p10(-26)} × 2${p10(5)}`, `1,6${p10(-19)} × 0,2`)}&nbsp;m ≈ 0,208&nbsp;m`], r: `${q("vp")} = ${s("2", 5, "m/s")}; ${q("rT")} ≈ 20,8&nbsp;cm` } },
    { id: "p6", nivel: 3, real: true, text: `Un electron cu energia cinetică de ${s("4,55", -19, "J")} intră perpendicular pe liniile unui câmp magnetic de 0,3&nbsp;T. Determină accelerația imprimată electronului de câmp și raza cercului descris.`,
      cer: [{ l: q("acp"), u: U(16, "m/s²"), v: 5.275 }, { l: q("rT"), u: U(-5, "m"), v: 1.896 }], indiciu: "Viteza se află din energia cinetică; accelerația este a = eυB/m.",
      rez: { seDa: [`${q("Ecin")} = ${s("4,55", -19, "J")}`, `${q("B")} = 0,3&nbsp;T`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: ["toate mărimile sunt în SI"], pasi: [`${q("vp")} = ${rad(fr(`2${q("Ecin")}`, q("m")))} = ${rad(fr(`9,1${p10(-19)}`, `9,1${p10(-31)}`))}&nbsp;m/s = 10<sup>6</sup>&nbsp;m/s`, `${q("acp")} = ${fr(`|${q("qp")}|${q("vp")}${q("B")}`, q("m"))} = ${fr(`1,6${p10(-19)} × 10<sup>6</sup> × 0,3`, `9,1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("5,3", 16, "m/s²")}`, `${q("rT")} = ${fr(`${q("vp")}<sup>2</sup>`, q("acp"))} = ${fr("10<sup>12</sup>", `5,27${p10(16)}`)}&nbsp;m ≈ ${s("1,9", -5, "m")}`], r: `${q("acp")} ≈ ${s("5,3", 16, "m/s²")}; ${q("rT")} ≈ 19&nbsp;μm` } }
  ]
};

/* ===================== 1.5* ===================== */
T["1-5"] = {
  intro: "Un cui de fier se lipește de magnet, iar o monedă de cupru sau un pahar de sticlă par să nu simtă nimic. Afli cum explică fizica proprietățile magnetice ale substanțelor, ce arată permeabilitatea relativă și unde se folosesc electromagneții și magneții permanenți.",
  invata: [
    { t: "p", h: `Amintește-ți influența dielectricului asupra câmpului electric: dielectricul se polarizează, iar câmpul din el devine de ${q("epsr")} ori mai slab decât în vid. Ne întrebăm cum influențează substanța câmpul magnetic în care este introdusă.` },
    { t: "p", h: `Ampère a presupus că în molecule (atomi) există curenți electrici circulari, numiți <span class="gl" data-d="Curenți circulari elementari din molecule și atomi, datorați mișcării electronilor; câmpul lor seamănă cu câmpul unui magnet minuscul.">curenți moleculari</span>, al căror câmp seamănă cu câmpul unor magneți minusculi. Ipoteza a precedat cu circa 90 de ani modelul planetar al atomului, în care electronii se mișcă în jurul nucleului: mișcarea lor este echivalentă cu niște curenți circulari.` },
    { t: "def", titlu: "Paramagneticii și diamagneticii", h: `<p>Substanțele formate din molecule în care există curenți moleculari (${sb("I", "mol")} ≠ 0) se numesc <b>paramagnetici</b>. Câmpul exterior orientează „magneții” moleculelor în sensul lui ${q("B0v")}, iar câmpul lor se adaugă celui exterior.</p><p>Substanțele cu ${sb("I", "mol")} = 0 se numesc <b>diamagnetici</b>. În câmp exterior mișcarea electronilor se modifică, apar curenți moleculari de sens opus, iar inducția în substanță devine mai mică decât în vid.</p>` },
    { t: "def", titlu: "Permeabilitatea relativă", h: `<p><b>Permeabilitatea relativă</b> ${q("mur")} a substanței arată de câte ori inducția magnetică în substanță este mai mare în modul decât inducția în vid, în același loc, înainte de introducerea substanței:</p><p style="text-align:center">${q("mur")} = ${fr(q("B"), q("B0v"))}.</p><p>La paramagnetici ${q("mur")} &gt; 1 (ei amplifică puțin câmpul), la diamagnetici ${q("mur")} &lt; 1 (îl slăbesc puțin).</p>` },
    { t: "fbox", titlu: "inducției în substanță", f: `${q("B")} = ${q("mur")} · ${q("B0v")}`, q: ["B", "mur", "B0v"], forme: { mur: `${q("mur")} = ${fr(q("B"), q("B0v"))}`, B0v: `${q("B0v")} = ${fr(q("B"), q("mur"))}` } },
    { t: "p", h: `<b>Permeabilitatea relativă a unor substanțe:</b> <table class="tab"><tr><th>Paramagnetic</th><th>μr</th><th>Diamagnetic</th><th>μr</th></tr><tr><td>aluminiu</td><td>1,000023</td><td>bismut</td><td>0,999824</td></tr><tr><td>aer</td><td>1,00000038</td><td>apă</td><td>0,999991</td></tr><tr><td>oxigen</td><td>1,0000019</td><td>cupru</td><td>0,999990</td></tr><tr><td>wolfram</td><td>1,000176</td><td>sticlă</td><td>0,999987</td></tr></table> Valorile diferă foarte puțin de 1: aceste substanțe au proprietăți magnetice slabe.` },
    { t: "fig", id: "substante", cap: "Inducția aceluiași câmp în vid și în diferite substanțe.",
      pts: [
        { x: 12, y: 60, t: "Vidul", d: "Inducția este B₀.", k: ["vid"] },
        { x: 37, y: 60, t: "Paramagneticul", d: "Inducția este puțin mai mare decât B₀.", k: ["para"] },
        { x: 61, y: 60, t: "Diamagneticul", d: "Inducția este puțin mai mică decât B₀.", k: ["dia"] },
        { x: 86, y: 60, t: "Feromagneticul", d: "Inducția este de sute sau mii de ori mai mare decât B₀.", k: ["fero"] }
      ] },
    { t: "p", h: `Câteva metale (fierul, gadoliniul, cobaltul, nichelul) și aliajele lor au proprietăți magnetice deosebite. Ele se numesc <b>feromagnetici</b>, după fier (în latină <i>ferrum</i>). Permeabilitatea lor relativă atinge valori de până la μr = 8000: ei amplifică de atâtea ori câmpul magnetic și acțiunile lui.` },
    { t: "sim", nume: "permeab" },
    { t: "stop", q: "Care dintre substanțe introdusă în solenoid mărește cel mai mult inducția câmpului din interior?",
      opt: ["Cuprul", "Aluminiul", "Fierul", "Sticla"], c: 2,
      ex: "Fierul este feromagnetic: μr are valori de ordinul miilor.", indiciu: "Caută substanța feromagnetică." },
    { t: "p", h: `Feromagneticii se folosesc în <b>electromagneți</b>: bobine de sârmă izolată cu un miez feromagnetic. Miezul se alege astfel, încât după întreruperea curentului să-și piardă proprietatea de a atrage. Electromagneții se folosesc, de exemplu, în macarale, încuietori și relee electromagnetice.` },
    { t: "p", h: `Unele aliaje feromagnetice rămân magnetizate și după ce curentul din bobină devine nul. Această stare se numește <span class="gl" data-d="Starea feromagneticului care rămâne magnetizat și după dispariția câmpului exterior.">magnetizare remanentă</span> și este caracteristică magneților permanenți: barele și potcoavele magnetice, acele busolelor.` },
    { t: "p", h: `Magneții permanenți fac parte din <b>aparatul magnetoelectric</b>. Între polii unui magnet în formă de potcoavă se poate roti o bobină parcursă de curentul măsurat. Forțele electromagnetice care acționează asupra laturilor opuse ale bobinei au sensuri opuse și o rotesc până când sunt echilibrate de forțele elastice ale arcurilor spirale. Cu cât curentul este mai mare, cu atât acul indicator se rotește mai mult. Aparatul măsoară doar curentul continuu.` },
    { t: "fig", id: "aparatME", cap: "Aparatul magnetoelectric.",
      pts: [
        { x: 32.3, y: 69.7, t: "Magnetul și piesele polare", d: "Capetele polilor sunt prelucrate astfel, încât între ele și cilindru să rămână spații înguste.", k: ["magnet", "piese", "linii"] },
        { x: 50.0, y: 51.1, t: "Cilindrul de fier", d: "Face câmpul din spațiile înguste radial și puternic.", k: ["cilindru"] },
        { x: 57.5, y: 46.7, t: "Bobina", d: "Este parcursă de curentul măsurat și se rotește sub acțiunea forțelor electromagnetice.", k: ["bobina"] },
        { x: 55.9, y: 21.3, t: "Acul indicator", d: "Este fixat pe axul bobinei și arată pe scară intensitatea curentului.", k: ["ac"] },
        { x: 46.2, y: 34.6, t: "Arcurile spirale", d: "Creează forțe elastice care echilibrează rotirea bobinei și aduc acul la zero.", k: ["arc"] }
      ] },
    { t: "exemplu", enunt: "Într-un solenoid fără miez inducția câmpului este de 2&nbsp;mT. Ce inducție va avea câmpul dacă introducem în solenoid un miez de oțel cu μr = 500? Dar un miez de aluminiu (μr = 1,000023)?",
      seDa: [`${q("B0v")} = 2&nbsp;mT`, `${q("mur")} = 500 (oțel)`, `${q("mur")} = 1,000023 (aluminiu)`], si: [`${q("B0v")} = ${s("2", -3, "T")}`],
      pasi: [`Oțel: ${q("B")} = ${q("mur")}${q("B0v")} = 500 × 2${p10(-3)}&nbsp;T = 1&nbsp;T`, `Aluminiu: ${q("B")} = 1,000023 × 2&nbsp;mT = 2,000046&nbsp;mT, practic tot 2&nbsp;mT`], r: "1&nbsp;T cu miez de oțel; ≈ 2&nbsp;mT cu miez de aluminiu" },
    { t: "ext", titlu: "Pentru curioși", h: "Încălzit peste o anumită temperatură, numită punctul Curie, un feromagnetic își pierde proprietățile feromagnetice și devine paramagnetic. Pentru fier această temperatură este de circa 770&nbsp;°C." },
    { t: "ret", titlu: "Reține", h: `<p>${q("mur")} = ${fr(q("B"), q("B0v"))}. Paramagneticii: ${q("mur")} puțin mai mare decât 1; diamagneticii: puțin mai mic decât 1; feromagneticii (Fe, Co, Ni, Gd): ${q("mur")} ≫ 1.</p><p>Feromagneticii se folosesc în electromagneți și în magneții permanenți (magnetizare remanentă).</p>` },
    { t: "marimi", lista: ["mur", "B", "B0v"] },
    { t: "concepte", lista: ["curenți moleculari", "paramagnetici", "diamagnetici", "permeabilitatea relativă", "feromagnetici", "electromagneți", "magnetizare remanentă", "aparatul magnetoelectric"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce valori are permeabilitatea relativă a paramagneticilor?", opt: ["Puțin mai mici decât 1", "Puțin mai mari decât 1", "Exact 1", "De ordinul miilor"], c: 1, ex: "Paramagneticii amplifică foarte puțin câmpul." },
    { id: "q2", tip: "unic", text: "Care dintre substanțe este diamagnetică?", opt: ["Aluminiul", "Oxigenul", "Bismutul", "Nichelul"], c: 2, ex: "Bismutul are μr = 0,999824 &lt; 1." },
    { id: "q3", tip: "af", text: "Feromagneticii pot amplifica câmpul magnetic de mii de ori.", c: true, ex: "Adevărat: μr atinge valori de până la 8000." },
    { id: "q4", tip: "unic", text: "Ce proprietate trebuie să aibă miezul unui electromagnet folosit la o macara?", opt: ["Să rămână magnetizat după oprirea curentului", "Să-și piardă magnetizarea după oprirea curentului", "Să fie diamagnetic", "Să fie din cupru"], c: 1, ex: "Altfel macaraua n-ar putea elibera încărcătura." },
    { id: "q5", tip: "unic", text: "Ce curent poate măsura aparatul magnetoelectric?", opt: ["Doar curentul continuu", "Doar curentul alternativ", "Orice curent", "Doar curenți foarte mari"], c: 0, ex: "Sensul forțelor, deci al rotirii, depinde de sensul curentului." },
    { id: "q6", tip: "comp", text: "Într-un solenoid fără miez B₀ = 0,4&nbsp;mT. Cu un miez cu μr = 1000 inducția devine ___ T.", num: true, c: [0.4], ex: "B = μr·B₀ = 1000 × 0,4·10⁻³ T = 0,4 T." },
    { id: "q7", tip: "mult", text: "Care dintre metale sunt feromagnetice?", opt: ["Fierul", "Cobaltul", "Nichelul", "Gadoliniul", "Aluminiul"], c: [0, 1, 2, 3], ex: "Aluminiul este paramagnetic." },
    { id: "q8", tip: "af", text: "În diamagnetici există curenți moleculari și în lipsa câmpului exterior.", c: false, ex: "Fals. La diamagnetici Imol = 0; curenții apar doar în câmp exterior." },
    { id: "q9", tip: "pot", text: "Potrivește substanța cu tipul ei.", st: ["Aluminiul", "Bismutul", "Fierul", "Vidul"], dr: ["feromagnetic: μr ≫ 1", "μr = 1", "paramagnetic: μr puțin mai mare decât 1", "diamagnetic: μr puțin mai mic decât 1"], c: [2, 3, 0, 1], ex: "Vidul are prin definiție μr = 1." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-un solenoid fără miez inducția este de 5&nbsp;mT. Ce inducție va fi cu un miez cu μr = 200?",
      cer: [{ l: q("B"), u: "T", v: 1 }], indiciu: "B = μr·B₀.",
      rez: { seDa: [`${q("B0v")} = 5&nbsp;mT`, `${q("mur")} = 200`], si: [`${q("B0v")} = ${s("5", -3, "T")}`], pasi: [`${q("B")} = ${q("mur")}${q("B0v")} = 200 × 5${p10(-3)}&nbsp;T = 1&nbsp;T`], r: `${q("B")} = 1&nbsp;T` } },
    { id: "p2", nivel: 1, text: "Fără miez inducția din solenoid este de 0,4&nbsp;mT, iar cu un miez de fier este de 1,2&nbsp;T. Determină permeabilitatea relativă a fierului.",
      cer: [{ l: q("mur"), u: "", v: 3000 }], indiciu: "Transformă milliteslele în tesla.",
      rez: { seDa: [`${q("B0v")} = 0,4&nbsp;mT`, `${q("B")} = 1,2&nbsp;T`], si: [`${q("B0v")} = ${s("4", -4, "T")}`], pasi: [`${q("mur")} = ${fr(q("B"), q("B0v"))} = ${fr("1,2", `4${p10(-4)}`)} = 3000`], r: `${q("mur")} = 3000` } },
    { id: "p3", nivel: 2, text: "Un cilindru de aluminiu (μr = 1,000023) este introdus într-un câmp de 0,5&nbsp;T. Cu cât crește inducția câmpului din cilindru?",
      cer: [{ l: "ΔB", u: U(-5, "T"), v: 1.15 }], indiciu: "ΔB = B − B₀ = (μr − 1)B₀.",
      rez: { seDa: [`${q("mur")} = 1,000023`, `${q("B0v")} = 0,5&nbsp;T`], si: ["toate mărimile sunt în SI"], pasi: [`ΔB = (${q("mur")} − 1)${q("B0v")} = 0,000023 × 0,5&nbsp;T = ${s("1,15", -5, "T")}`], r: `ΔB = ${s("1,15", -5, "T")}` } },
    { id: "p4", nivel: 2, text: "O bară de bismut (μr = 0,999824) este introdusă într-un câmp de 1&nbsp;T. Cu cât scade inducția câmpului din bară?",
      cer: [{ l: "ΔB", u: U(-4, "T"), v: 1.76 }], indiciu: "Calculează B₀ − B = (1 − μr)B₀.",
      rez: { seDa: [`${q("mur")} = 0,999824`, `${q("B0v")} = 1&nbsp;T`], si: ["toate mărimile sunt în SI"], pasi: [`${q("B0v")} − ${q("B")} = (1 − ${q("mur")})${q("B0v")} = 0,000176 × 1&nbsp;T = ${s("1,76", -4, "T")}`], r: `scade cu ${s("1,76", -4, "T")}` } },
    { id: "p5", nivel: 2, text: "Cu un miez cu μr = 2000 inducția din electromagnet este de 0,8&nbsp;T. Ce inducție ar fi la același curent fără miez?",
      cer: [{ l: q("B0v"), u: U(-4, "T"), v: 4 }], indiciu: "B₀ = B/μr.",
      rez: { seDa: [`${q("B")} = 0,8&nbsp;T`, `${q("mur")} = 2000`], si: ["toate mărimile sunt în SI"], pasi: [`${q("B0v")} = ${fr(q("B"), q("mur"))} = ${fr("0,8", "2000")}&nbsp;T = ${s("4", -4, "T")} = 0,4&nbsp;mT`], r: `${q("B0v")} = 0,4&nbsp;mT` } },
    { id: "p6", nivel: 3, text: "La un anumit curent, cu un miez cu μr = 3000, inducția din electromagnet este de 1,5&nbsp;T. Același curent trece prin aceeași bobină cu un miez cu μr = 500. Determină noua inducție și forța care ar acționa în acest câmp asupra unui conductor de 10&nbsp;cm, parcurs de 2&nbsp;A, perpendicular pe linii.",
      cer: [{ l: q("B"), u: "T", v: 0.25 }, { l: q("Fem"), u: "N", v: 0.05 }], indiciu: "B₀ este același în ambele cazuri; apoi aplică Fm = IlB.",
      rez: { seDa: [`${sb("μ", "r1")} = 3000; ${sb("B", "1")} = 1,5&nbsp;T`, `${sb("μ", "r2")} = 500`, `${q("lcd")} = 10&nbsp;cm; ${q("I")} = 2&nbsp;A`], si: [`${q("lcd")} = 0,1&nbsp;m`], pasi: [`${q("B0v")} = ${fr("1,5", "3000")}&nbsp;T = ${s("5", -4, "T")}`, `${sb("B", "2")} = 500 × 5${p10(-4)}&nbsp;T = 0,25&nbsp;T`, `${q("Fem")} = ${q("I")}${q("lcd")}${sb("B", "2")} = 2 × 0,1 × 0,25&nbsp;N = 0,05&nbsp;N`], r: `${q("B")} = 0,25&nbsp;T; ${q("Fem")} = 0,05&nbsp;N` } }
  ]
};

/* ===================== 1.6 ===================== */
T["1-6"] = {
  intro: "Centralele electrice, încărcătoarele fără fir și plitele cu inducție folosesc același fenomen, descoperit de Faraday în 1831: un câmp magnetic variabil produce curent electric. Afli când apare curentul de inducție, ce este fluxul magnetic, cum se află sensul curentului indus și cum se calculează t.e.m. de inducție.",
  invata: [
    { t: "p", h: `Experimentul lui Oersted (1820) a arătat că un curent creează câmp magnetic. În 1821 Michael Faraday și-a pus întrebarea inversă: se poate obține curent electric cu ajutorul câmpului magnetic? După zece ani de experimente, în 1831 el a descoperit <b>inducția electromagnetică</b>.` },
    { t: "p", h: `<b>a. Fenomenul.</b> Faraday a înfășurat pe un inel de fier două bobine. Prima era legată la o sursă de curent continuu printr-un întrerupător, a doua la un galvanometru sensibil. La închiderea circuitului primei bobine acul galvanometrului devia brusc și revenea la zero; la deschidere devia brusc în sens opus. Cât timp curentul din prima bobină era constant, acul stătea la zero.` },
    { t: "sim", nume: "inelFaraday" },
    { t: "def", titlu: "Inducția electromagnetică", h: `<p>Fenomenul apariției curentului electric într-un circuit închis cu ajutorul unui câmp magnetic variabil se numește <b>inducție electromagnetică</b>. Curentul apărut se numește <b>curent de inducție</b> (curent indus).</p>` },
    { t: "p", h: `Faraday a introdus un magnet-bară într-o bobină legată la galvanometru. Acul devia doar cât timp magnetul se mișca de-a lungul axei bobinei și revenea la zero când magnetul se oprea. Cu cât magnetul se mișca mai repede, cu atât curentul indus era mai mare. Când magnetul se mișca perpendicular pe axa bobinei, curentul nu apărea. Aceleași rezultate se obțin dacă magnetul stă pe loc și se mișcă bobina: curentul apare la <b>mișcarea relativă</b> a magnetului și a bobinei.` },
    { t: "fig", id: "magnetBobina", cap: "Curentul indus apare doar când magnetul se apropie sau se îndepărtează.",
      pts: [
        { x: 16.8, y: 18.1, t: "Magnetul se apropie", d: "Acul galvanometrului deviază într-un sens.", k: ["a"] },
        { x: 50.0, y: 18.1, t: "Magnetul se îndepărtează", d: "Acul deviază în sens opus.", k: ["b"] },
        { x: 83.2, y: 18.1, t: "Mișcarea laterală", d: "Magnetul se mișcă perpendicular pe axa bobinei: curentul nu apare.", k: ["c"] }
      ] },
    { t: "p", h: `Inducția electromagnetică are numeroase aplicații: generatoare, motoare, transformatoare, aparate de radio. În <b>microfonul electrodinamic</b>, membrana legată de o bobină oscilează sub acțiunea undelor sonore într-un câmp magnetic puternic, iar în bobină apare o t.e.m. variabilă cu frecvența sunetului. Curenții induși în conductoarele masive se numesc <b>curenți turbionari</b> (curenți Foucault); ei încălzesc puternic metalul. Pe acest efect se bazează <b>cuptorul de inducție</b>, în care corpul metalic se încălzește în câmpul variabil al unei bobine parcurse de curent alternativ.` },
    { t: "p", h: `<b>b. Fluxul magnetic.</b> În toate experimentele numărul liniilor de inducție care străbat suprafața mărginită de spirele bobinei variază. Numărul liniilor care străbat o suprafață plană de arie ${q("Ssp")} este maxim când liniile sunt perpendiculare pe suprafață și nul când sunt paralele cu ea. În general, el este egal cu numărul liniilor care străbat proiecția suprafeței pe planul perpendicular liniilor: ${q("Sn")} = ${q("Ssp")} cos α, unde α este unghiul dintre normala la suprafață și vectorul ${q("B")}.` },
    { t: "def", titlu: "Fluxul magnetic", h: `<p><b>Fluxul magnetic</b> ${q("Phi")} prin suprafața plană de arie ${q("Ssp")}, aflată în câmpul omogen de inducție ${q("B")}, este egal cu produsul dintre modulul inducției și aria proiecției suprafeței pe planul perpendicular liniilor:</p><p style="text-align:center">${q("Phi")} = ${q("B")}${q("Sn")} = ${q("B")}${q("Ssp")} cos α.</p><p>Unitatea în SI este <b>weberul</b> (Wb): 1&nbsp;Wb = 1&nbsp;T·m². Pentru o bobină cu ${q("Ns")} spire identice fluxul este de ${q("Ns")} ori mai mare: ${q("Phi")} = ${q("Ns")}${q("B")}${q("Ssp")} cos α.</p>` },
    { t: "fbox", titlu: "fluxului magnetic", f: `${q("Phi")} = ${q("B")} · ${q("Ssp")} · cos α`, q: ["Phi", "B", "Ssp"], forme: { B: `${q("B")} = ${fr(q("Phi"), `${q("Ssp")} · cos α`)}`, Ssp: `${q("Ssp")} = ${fr(q("Phi"), `${q("B")} · cos α`)}` }, nota: "α este unghiul dintre normala la suprafață și vectorul B; pentru o bobină cu N spire Φ = NBS cos α." },
    { t: "fig", id: "flux", cap: "Fluxul prin suprafața S este egal cu fluxul prin proiecția ei Sn.",
      pts: [
        { x: 88.9, y: 12, t: "Liniile de inducție", d: "Câmpul este omogen, liniile sunt paralele.", k: ["B"] },
        { x: 58, y: 80, t: "Suprafața S", d: "Este văzută din lateral, ca un segment înclinat.", k: ["S"] },
        { x: 43.9, y: 11, t: "Proiecția Sn", d: "Proiecția pe planul perpendicular liniilor: Sn = S cos α. Aceleași linii o străbat.", k: ["Sn"] },
        { x: 65.4, y: 23.8, t: "Normala și unghiul α", d: "α este unghiul dintre normala la suprafață și vectorul B.", k: ["n"] }
      ] },
    { t: "sim", nume: "flux" },
    { t: "p", h: `În 1833 Emil Lenz a observat că variația fluxului inductor ΔΦ și variația fluxului câmpului creat de curentul indus au întotdeauna semne opuse. La apropierea magnetului fluxul inductor crește (ΔΦ &gt; 0), iar câmpul indus ${sb("B", "i")} este orientat opus câmpului magnetului; la îndepărtare (ΔΦ &lt; 0) ${sb("B", "i")} are sensul câmpului magnetului.` },
    { t: "def", titlu: "Regula lui Lenz", h: `<p>Curentul de inducție are un astfel de sens, încât fluxul magnetic indus <b>se opune variației</b> fluxului magnetic inductor.</p><p><b>Cum o aplicăm:</b> 1) stabilim semnul variației fluxului inductor ΔΦ; 2) dacă ΔΦ &gt; 0, câmpul indus ${sb("B", "i")} are sens opus lui ${q("B")}, dacă ΔΦ &lt; 0, are același sens; 3) cu regula burghiului aplicată lui ${sb("B", "i")} aflăm sensul curentului indus.</p>` },
    { t: "fig", id: "lenz", cap: "Regula lui Lenz: la apropierea magnetului (a) și la îndepărtarea lui (b).",
      pts: [
        { x: 3.5, y: 16.7, t: "Magnetul se apropie", d: "Fluxul prin bobină crește: ΔΦ > 0.", k: ["a"] },
        { x: 45.3, y: 94.6, t: "Câmpul indus în cazul (a)", d: "Este opus câmpului magnetului; fața bobinei dinspre magnet devine pol nord și respinge magnetul.", k: ["a"] },
        { x: 54.0, y: 16.7, t: "Magnetul se îndepărtează", d: "Fluxul scade: ΔΦ < 0.", k: ["b"] },
        { x: 95.8, y: 94.6, t: "Câmpul indus în cazul (b)", d: "Are sensul câmpului magnetului; fața bobinei devine pol sud și atrage magnetul.", k: ["b"] }
      ] },
    { t: "sim", nume: "lenz" },
    { t: "stop", q: "Polul nord al unui magnet se apropie de o bobină închisă. Ce pol apare pe fața bobinei dinspre magnet și cum acționează bobina asupra magnetului?",
      opt: ["Pol sud; atrage magnetul", "Pol nord; respinge magnetul", "Pol nord; atrage magnetul", "Nu apare niciun pol"], c: 1,
      ex: "Curentul indus se opune apropierii: apare un pol nord, care respinge polul nord al magnetului.", indiciu: "Curentul indus se opune cauzei care l-a produs." },
    { t: "p", h: `Regula lui Lenz exprimă o proprietate generală: <i>o acțiune exterioară asupra unui sistem provoacă în el procese care tind să atenueze rezultatele acestei acțiuni</i>. Un inel ușor de aluminiu suspendat de fire fuge de magnetul care se apropie și vine după magnetul care se îndepărtează. Dacă inelul are o tăietură, curentul nu circulă și inelul nu se mișcă.` },
    { t: "p", h: `<b>c. Legea inducției.</b> Existența curentului indus arată că în circuit apare o <b>tensiune electromotoare de inducție</b> (t.e.m.). Faraday a constatat că ea este cu atât mai mare, cu cât fluxul magnetic prin circuit variază mai repede. Raportul ΔΦ/Δt se numește viteza de variație a fluxului magnetic.` },
    { t: "def", titlu: "Legea inducției electromagnetice (legea lui Faraday)", h: `<p>Tensiunea electromotoare de inducție într-un circuit închis este egală cu viteza de variație a fluxului magnetic prin suprafața mărginită de circuit, luată cu semnul opus:</p><p style="text-align:center">${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}.</p><p>Semnul „minus” exprimă regula lui Lenz. Din lege rezultă 1&nbsp;Wb = 1&nbsp;V·s: fluxul de 1&nbsp;Wb, micșorat uniform până la zero în 1&nbsp;s, produce o t.e.m. de 1&nbsp;V.</p>` },
    { t: "fbox", titlu: "legii inducției", f: `${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}`, q: ["emfi", "DPhi", "Dt"], forme: { Dt: `${q("Dt")} = ${fr(`|${q("DPhi")}|`, `|${q("emfi")}|`)}`, Ii: `${q("Ii")} = ${fr(`|${q("emfi")}|`, q("Rcirc"))}` }, nota: "Pentru o bobină cu N spire t.e.m. este de N ori mai mare." },
    { t: "p", h: `T.e.m. de inducție nu este concentrată într-un anumit loc al circuitului. Variația fluxului magnetic produce un <b>câmp electric turbionar</b>, cu linii închise, care pune purtătorii de sarcină în mișcare ordonată.` },
    { t: "p", h: `<b>Conductorul care se mișcă în câmp magnetic.</b> Fie un conductor de lungime ${q("lcd")} care se deplasează cu viteza ${q("vp")} perpendicular pe liniile câmpului omogen ${q("B")}. Asupra purtătorilor de sarcină acționează forța Lorentz, care îi deplasează spre capetele conductorului. Sarcinile se acumulează la capete și creează în conductor un câmp electric ${q("E")}. Separarea încetează când forța electrică devine egală cu forța Lorentz: <i>qE</i> = <i>q</i>υ<i>B</i>, adică <i>E</i> = υ<i>B</i>. Diferența de potențial dintre capete, egală cu t.e.m., este ${q("emfi")} = <i>El</i> = ${q("B")}${q("lcd")}${q("vp")}.` },
    { t: "fbox", titlu: "t.e.m. în conductorul mobil", f: `${q("emfi")} = ${q("B")} · ${q("lcd")} · ${q("vp")} · sin α`, q: ["emfi", "B", "lcd", "vp"], forme: { vp: `${q("vp")} = ${fr(q("emfi"), `${q("B")} · ${q("lcd")} · sin α`)}` }, nota: "α este unghiul dintre viteza conductorului și vectorul B (conductorul fiind perpendicular pe linii)." },
    { t: "def", titlu: "Regula mâinii drepte", h: `<p>Așezăm mâna dreaptă astfel, încât liniile de inducție să intre în palmă, iar degetul mare întins lateral să arate sensul vitezei conductorului. Atunci celelalte patru degete arată sensul curentului indus în conductor.</p>` },
    { t: "fig", id: "baraMobila", cap: "Bara care se mișcă pe șine într-un câmp magnetic: apariția curentului indus.",
      pts: [
        { x: 90.9, y: 10.4, t: "Câmpul", d: "Liniile de inducție intră în desen.", k: ["B"] },
        { x: 55.9, y: 51.4, t: "Bara", d: "Forța Lorentz deplasează sarcinile pozitive spre capătul de sus: acolo apare „+”, jos „−”.", k: ["bara", "FL"] },
        { x: 67.5, y: 51.6, t: "Viteza barei", d: "Bara se deplasează spre dreapta, mărind aria circuitului.", k: ["v"] },
        { x: 50.1, y: 23.9, t: "Curentul indus", d: "Urcă prin bară (regula mâinii drepte) și închide circuitul prin rezistorul R.", k: ["I"] },
        { x: 9, y: 50, t: "Rezistorul R", d: "Închide circuitul; prin el curentul coboară.", k: ["sine"] }
      ] },
    { t: "sim", nume: "baraMobila" },
    { t: "exemplu", titlu: "Problemă rezolvată din manual", enunt: "Un cadru pătrat cu latura de 10&nbsp;cm este confecționat dintr-un conductor de 100&nbsp;m cu rezistența de 10&nbsp;Ω, ale cărui capete sunt unite. Cadrul stă pe masă, iar componenta verticală a câmpului Pământului, de 50&nbsp;μT, este perpendiculară pe planul lui. Ce sarcină trece prin cadru la rotirea lui până la poziția în care liniile de câmp sunt paralele cu planul lui?",
      seDa: ["a = 10&nbsp;cm", "l = 100&nbsp;m", `${q("Rcirc")} = 10&nbsp;Ω`, `${q("B")} = 50&nbsp;μT`], si: [`a = 0,1&nbsp;m; ${q("B")} = ${s("5", -5, "T")}`],
      pasi: [`Din legea lui Ohm și legea inducției: Δq = ${q("Ii")}Δt = ${fr(`|${q("DPhi")}|`, q("Rcirc"))}; sarcina nu depinde de cât de repede rotim cadrul.`, `${q("Ns")} = ${fr("l", "4a")} = ${fr("100", "0,4")} = 250 de spire; ${q("Ssp")} = a<sup>2</sup> = 0,01&nbsp;m²`, `${sb("Φ", "1")} = ${q("Ns")}${q("B")}${q("Ssp")} cos 0° = 250 × 5${p10(-5)} × 0,01&nbsp;Wb = ${s("1,25", -4, "Wb")}; ${sb("Φ", "2")} = 0`, `Δq = ${fr(`1,25${p10(-4)}`, "10")}&nbsp;C = ${s("1,25", -5, "C")}`], r: "Δq = 12,5&nbsp;μC" },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "Fotografie din secolul al XIX-lea", titlu: "Michael Faraday (1791–1867)", h: "Fizician și chimist englez. A construit în 1821 modelul primului motor electric, a descoperit inducția electromagnetică (1831) și legile electrolizei (1833). A introdus noțiunile de câmp, ion, anod, catod, electrolit. Unitatea capacității electrice, faradul, îi poartă numele." },
    { t: "ist", img: "img/savant-lenz.webp", sursa: "Gravură din secolul al XIX-lea", titlu: "Emil Lenz (1804–1865)", h: "Fizician născut la Tartu, profesor la Sankt Petersburg. În tinerețe a navigat în jurul lumii și a măsurat salinitatea oceanelor. În 1833 a formulat regula care dă sensul curentului indus, iar în 1842 a stabilit, independent de Joule, legea căldurii degajate de curent." },
    { t: "ext", titlu: "Pentru curioși", h: "Plita cu inducție nu are rezistență încălzitoare: sub suprafața ei se află o bobină parcursă de curent alternativ de frecvență înaltă. Câmpul ei variabil induce curenți turbionari chiar în fundul vasului de oțel, care se încălzește, în timp ce plita rămâne relativ rece." },
    { t: "ret", titlu: "Reține", h: `<p>Curentul indus apare când fluxul magnetic prin circuit variază. ${q("Phi")} = ${q("B")}${q("Ssp")} cos α, în weberi. Regula lui Lenz: curentul indus se opune variației fluxului.</p><p>Legea inducției: ${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}. Conductorul mobil: ${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α; sensul curentului, cu regula mâinii drepte.</p>` },
    { t: "marimi", lista: ["Phi", "Ssp", "Sn", "B", "Ns", "emfi", "DPhi", "Dt", "Ii", "Rcirc", "Dqi", "vp", "lcd"] },
    { t: "concepte", lista: ["inducție electromagnetică", "curent de inducție", "curenți turbionari", "cuptorului de inducție", "fluxul magnetic", "weberul", "regula lui Lenz", "legea inducției", "tensiune electromotoare de inducție", "câmp electric turbionar", "regula mâinii drepte"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "În ce an a descoperit Faraday inducția electromagnetică?", opt: ["1820", "1821", "1831", "1833"], c: 2, ex: "În 1820 Oersted a descoperit acțiunea curentului asupra acului magnetic, iar în 1831 Faraday, inducția electromagnetică." },
    { id: "q2", tip: "unic", text: "Când apare curent de inducție într-o bobină închisă?", opt: ["Când în ea se află un magnet", "Când fluxul magnetic prin ea variază", "Când ea este din cupru", "Doar când prin ea trece curent continuu"], c: 1, ex: "Condiția este variația fluxului magnetic." },
    { id: "q3", tip: "af", text: "Un magnet care stă nemișcat în interiorul unei bobine închise produce în ea curent indus.", c: false, ex: "Fals. Fluxul nu variază, deci curentul nu apare." },
    { id: "q4", tip: "unic", text: "Normala la o spiră este perpendiculară pe liniile de inducție. Cât este fluxul prin spiră?", opt: ["Maxim, BS", "Nul", "BS/2", "Nu se poate spune"], c: 1, ex: "α = 90°, cos 90° = 0; liniile sunt paralele cu planul spirei." },
    { id: "q5", tip: "unic", text: "Cu ce este egal 1 weber?", opt: ["1 T·m²", "1 T/m²", "1 V/s", "1 A·m"], c: 0, ex: "Φ = BS; tot 1 Wb = 1 V·s." },
    { id: "q6", tip: "comp", text: "O spiră de 50&nbsp;cm² se află într-un câmp de 0,2&nbsp;T, cu normala paralelă cu liniile. Fluxul prin ea este ___ ·10⁻³ Wb.", num: true, c: [1], ex: "Φ = BS = 0,2 × 50·10⁻⁴ Wb = 10⁻³ Wb." },
    { id: "q7", tip: "unic", text: "Polul nord al unui magnet se îndepărtează de o bobină închisă. Ce pol apare pe fața bobinei dinspre magnet?", opt: ["Pol nord", "Pol sud", "Niciun pol", "Ambii poli"], c: 1, ex: "Curentul indus se opune îndepărtării: polul sud atrage polul nord al magnetului." },
    { id: "q8", tip: "mult", text: "De ce depinde t.e.m. de inducție într-o bară care se mișcă perpendicular pe liniile unui câmp omogen?", opt: ["De inducția câmpului", "De lungimea barei", "De viteza barei", "De masa barei", "De rezistența circuitului"], c: [0, 1, 2], ex: "ℰi = Blυ; rezistența influențează curentul, nu t.e.m." },
    { id: "q9", tip: "pot", text: "Potrivește dispozitivul sau regula cu ce explică.", st: ["Microfonul electrodinamic", "Cuptorul de inducție", "Regula lui Lenz", "Legea lui Faraday"], dr: ["valoarea t.e.m. de inducție", "sensul curentului indus", "bobina oscilează în câmpul magnetului", "curenții turbionari încălzesc metalul"], c: [2, 3, 1, 0], ex: "Legea dă valoarea t.e.m., regula lui Lenz dă sensul." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină fluxul magnetic printr-o suprafață plană de 100&nbsp;cm², aflată într-un câmp cu inducția de 0,6&nbsp;T, care formează un unghi de 30° cu suprafața.",
      cer: [{ l: q("Phi"), u: U(-3, "Wb"), v: 3 }], indiciu: "Unghiul dintre normală și B este 90° − 30° = 60°.",
      rez: { seDa: [`${q("Ssp")} = 100&nbsp;cm²`, `${q("B")} = 0,6&nbsp;T`, "unghiul cu suprafața: 30°"], si: [`${q("Ssp")} = 0,01&nbsp;m²`], pasi: ["α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0,6 × 0,01 × 0,5&nbsp;Wb = ${s("3", -3, "Wb")}`], r: `${q("Phi")} = 3&nbsp;mWb` } },
    { id: "p2", nivel: 1, text: "Fluxul magnetic printr-o spiră a scăzut uniform cu 6&nbsp;mWb în 0,02&nbsp;s. Ce t.e.m. de inducție a apărut în spiră?",
      cer: [{ l: `|${q("emfi")}|`, u: "V", v: 0.3 }], indiciu: "Împarte modulul variației fluxului la intervalul de timp.",
      rez: { seDa: [`|${q("DPhi")}| = 6&nbsp;mWb`, `${q("Dt")} = 0,02&nbsp;s`], si: [`|${q("DPhi")}| = ${s("6", -3, "Wb")}`], pasi: [`|${q("emfi")}| = ${fr(`|${q("DPhi")}|`, q("Dt"))} = ${fr(`6${p10(-3)}`, "0,02")}&nbsp;V = 0,3&nbsp;V`], r: `|${q("emfi")}| = 0,3&nbsp;V` } },
    { id: "p3", nivel: 2, text: "O bobină cu 200 de spire, fiecare cu aria de 20&nbsp;cm², are rezistența de 10&nbsp;Ω. Inducția câmpului, perpendicular pe spire, crește uniform de la 0 la 0,5&nbsp;T în 0,1&nbsp;s. Determină t.e.m. de inducție și intensitatea curentului indus.",
      cer: [{ l: `|${q("emfi")}|`, u: "V", v: 2 }, { l: q("Ii"), u: "A", v: 0.2 }], indiciu: "Fluxul total prin bobină este NBS.",
      rez: { seDa: [`${q("Ns")} = 200`, `${q("Ssp")} = 20&nbsp;cm²`, `${q("Rcirc")} = 10&nbsp;Ω`, `Δ${q("B")} = 0,5&nbsp;T`, `${q("Dt")} = 0,1&nbsp;s`], si: [`${q("Ssp")} = ${s("2", -3, "m²")}`], pasi: [`${q("DPhi")} = ${q("Ns")}Δ${q("B")}${q("Ssp")} = 200 × 0,5 × 2${p10(-3)}&nbsp;Wb = 0,2&nbsp;Wb`, `|${q("emfi")}| = ${fr("0,2", "0,1")}&nbsp;V = 2&nbsp;V; ${q("Ii")} = ${fr("2", "10")}&nbsp;A = 0,2&nbsp;A`], r: `|${q("emfi")}| = 2&nbsp;V; ${q("Ii")} = 0,2&nbsp;A` } },
    { id: "p4", nivel: 2, text: "O bară de 0,4&nbsp;m alunecă pe șine cu viteza de 5&nbsp;m/s perpendicular pe liniile unui câmp de 0,2&nbsp;T. Rezistența circuitului este de 2&nbsp;Ω. Determină t.e.m. de inducție, curentul indus și forța cu care câmpul frânează bara.",
      cer: [{ l: q("emfi"), u: "V", v: 0.4 }, { l: q("Ii"), u: "A", v: 0.2 }, { l: q("Fem"), u: "N", v: 0.016 }], indiciu: "ℰi = Blυ; forța de frânare este forța electromagnetică IlB.",
      rez: { seDa: [`${q("lcd")} = 0,4&nbsp;m`, `${q("vp")} = 5&nbsp;m/s`, `${q("B")} = 0,2&nbsp;T`, `${q("Rcirc")} = 2&nbsp;Ω`], si: ["toate mărimile sunt în SI"], pasi: [`${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} = 0,2 × 0,4 × 5&nbsp;V = 0,4&nbsp;V`, `${q("Ii")} = ${fr(q("emfi"), q("Rcirc"))} = ${fr("0,4", "2")}&nbsp;A = 0,2&nbsp;A`, `${q("Fem")} = ${q("Ii")}${q("lcd")}${q("B")} = 0,2 × 0,4 × 0,2&nbsp;N = 0,016&nbsp;N (după regula lui Lenz, opusă vitezei)`], r: `0,4&nbsp;V; 0,2&nbsp;A; 0,016&nbsp;N` } },
    { id: "p5", nivel: 2, real: true, text: "O spiră de 50&nbsp;cm², închisă printr-un condensator de 200&nbsp;μF, se află într-un câmp magnetic omogen, perpendicular pe planul ei. Inducția variază cu viteza de 1000&nbsp;T/s. Determină sarcina de pe armăturile condensatorului.",
      cer: [{ l: q("q"), u: U(-3, "C"), v: 1 }], indiciu: "Tensiunea pe condensator este egală cu t.e.m. de inducție: ℰi = S·ΔB/Δt.",
      rez: { seDa: [`${q("Ssp")} = 50&nbsp;cm²`, "C = 200&nbsp;μF", `Δ${q("B")}/${q("Dt")} = 1000&nbsp;T/s`], si: [`${q("Ssp")} = ${s("5", -3, "m²")}; C = ${s("2", -4, "F")}`], pasi: [`|${q("emfi")}| = ${q("Ssp")}${fr(`Δ${q("B")}`, q("Dt"))} = 5${p10(-3)} × 1000&nbsp;V = 5&nbsp;V`, `${q("q")} = C|${q("emfi")}| = 2${p10(-4)} × 5&nbsp;C = ${s("1", -3, "C")}`], r: `${q("q")} = 1&nbsp;mC` } },
    { id: "p6", nivel: 3, real: true, text: "Un conductor în formă de triunghi echilateral cu latura de 4&nbsp;cm și rezistența de 0,5&nbsp;Ω se află într-un câmp omogen de 0,05&nbsp;T, perpendicular pe planul lui. Conductorul este transformat într-un cerc, în același plan. Ce sarcină trece prin conductor?",
      cer: [{ l: q("Dqi"), u: U(-6, "C"), v: 45.3 }], indiciu: "Perimetrul rămâne același; Δq = BΔS/R.",
      rez: { seDa: ["a = 4&nbsp;cm", `${q("Rcirc")} = 0,5&nbsp;Ω`, `${q("B")} = 0,05&nbsp;T`], si: ["a = 0,04&nbsp;m; perimetrul P = 0,12&nbsp;m"], pasi: [`Triunghiul: ${sb("S", "1")} = ${fr(`a<sup>2</sup>${rad("3")}`, "4")} = ${fr(`0,0016 × 1,732`, "4")}&nbsp;m² ≈ ${s("6,93", -4, "m²")}`, `Cercul: ${sb("S", "2")} = ${fr("P<sup>2</sup>", "4π")} = ${fr("0,0144", "12,566")}&nbsp;m² ≈ ${s("1,146", -3, "m²")}`, `${q("Dqi")} = ${fr(`${q("B")}(${sb("S", "2")} − ${sb("S", "1")})`, q("Rcirc"))} = ${fr(`0,05 × 4,53${p10(-4)}`, "0,5")}&nbsp;C ≈ ${s("4,53", -5, "C")}`], r: `${q("Dqi")} ≈ 45&nbsp;μC` } }
  ]
};

/* ===================== 1.7 ===================== */
T["1-7"] = {
  intro: "La deconectarea unui aparat cu motor sau cu bobină sare uneori o scânteie în priză. Cauza este autoinducția: bobina se împotrivește oricărei schimbări a curentului din ea. Afli cum se observă autoinducția, ce este inductanța și cum se calculează t.e.m. de autoinducție.",
  invata: [
    { t: "p", h: `Dacă prin spirele unei bobine trece un curent variabil, el creează în interiorul ei un câmp magnetic cu flux variabil. După legea lui Faraday, în spirele aceleiași bobine apare o t.e.m. de inducție, provocată de variația curentului din ea. Fenomenul a fost descoperit de fizicianul american Joseph Henry.` },
    { t: "def", titlu: "Autoinducția", h: `<p><b>Autoinducția</b> este fenomenul apariției t.e.m. de inducție într-un circuit datorită variației curentului din acel circuit.</p>` },
    { t: "p", h: `<b>Experimentul.</b> La o sursă de curent continuu legăm în paralel două ramuri: una conține o bobină cu miez de fier ${q("Lind")} și becul ${sb("B", "1")}, cealaltă un reostat ${q("Rcirc")} și becul ${sb("B", "2")}, identic cu primul. Reglăm reostatul astfel, încât rezistențele ramurilor să fie egale: la curent constant becurile luminează la fel.` },
    { t: "p", h: `La închiderea întrerupătorului becul ${sb("B", "1")} se aprinde cu întârziere față de ${sb("B", "2")}. Curentul crește rapid de la zero, crește și fluxul prin bobină, iar în spire apare <b>t.e.m. de autoinducție</b>. După regula lui Lenz, ea are polaritatea opusă celei a sursei, frânează mișcarea ordonată a electronilor, iar curentul din ramura cu bobina crește mai încet. Când curentul se stabilizează, t.e.m. de autoinducție dispare și becurile luminează la fel.` },
    { t: "fig", id: "autoind", cap: "Autoinducția la închiderea circuitului: schema și graficul curenților.",
      pts: [
        { x: 6, y: 56, t: "Sursa și întrerupătorul K", d: "La închiderea lui K curentul pornește în ambele ramuri.", k: ["sursa"] },
        { x: 24.5, y: 14.6, t: "Ramura cu bobina", d: "T.e.m. de autoinducție se opune creșterii curentului: becul B₁ se aprinde mai târziu.", k: ["L"] },
        { x: 27, y: 80, t: "Ramura cu reostatul", d: "Curentul atinge imediat valoarea constantă: becul B₂ se aprinde imediat.", k: ["R"] },
        { x: 77.4, y: 44.8, t: "Graficul", d: "Curentul prin bobină crește treptat până la aceeași valoare.", k: ["grafic"] }
      ] },
    { t: "sim", nume: "autoind" },
    { t: "p", h: `Autoinducția se produce și la deschiderea circuitului: curentul scade rapid, fluxul prin bobină scade, iar t.e.m. de autoinducție are aceeași polaritate ca sursa. Curentul scade mai încet, iar becurile nu se sting imediat. Mai simplu se observă cu un bec legat în paralel cu bobina: la deschiderea întrerupătorului sursa este scoasă din circuit, dar becul mai luminează un timp scurt destul de puternic.` },
    { t: "p", h: `Autoinducția seamănă cu <b>inerția</b> din mecanică: viteza unui corp nu se poate schimba instantaneu, iar intensitatea curentului dintr-un circuit cu bobină nu poate crește sau scădea instantaneu. Așa cum masa este măsura inerției, mărimea care caracterizează autoinducția circuitului se numește <b>inductanță</b>.` },
    { t: "def", titlu: "Inductanța", h: `<p>Fluxul magnetic propriu al bobinei este proporțional cu intensitatea curentului: ${q("Phi")} = ${q("Lind")}${q("I")}. Mărimea fizică egală cu raportul dintre fluxul magnetic ce străbate bobina și intensitatea curentului prin ea se numește <b>inductanța</b> bobinei:</p><p style="text-align:center">${q("Lind")} = ${fr(q("Phi"), q("I"))}.</p><p>Inductanța depinde de forma și dimensiunile bobinei și de proprietățile magnetice ale miezului. Unitatea în SI este <b>henry</b> (H): 1&nbsp;H = 1&nbsp;Wb/A.</p>` },
    { t: "fbox", titlu: "fluxului propriu", f: `${q("Phi")} = ${q("Lind")} · ${q("I")}`, q: ["Phi", "Lind", "I"], forme: { Lind: `${q("Lind")} = ${fr(q("Phi"), q("I"))}`, I: `${q("I")} = ${fr(q("Phi"), q("Lind"))}` } },
    { t: "def", titlu: "T.e.m. de autoinducție", h: `<p>Din legea inducției, pentru un curent variabil:</p><p style="text-align:center">${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}.</p><p>T.e.m. de autoinducție este direct proporțională cu viteza de variație a intensității curentului, iar coeficientul de proporționalitate este inductanța. De aici rezultă încă o definiție: un circuit are inductanța de 1&nbsp;H dacă la variația uniformă a curentului cu 1&nbsp;A/s în el apare o t.e.m. de autoinducție de 1&nbsp;V, adică 1&nbsp;H = 1&nbsp;V·s/A.</p>` },
    { t: "fbox", titlu: "t.e.m. de autoinducție", f: `${q("emfa")} = −${q("Lind")} · ${fr(q("DI"), q("Dt"))}`, q: ["emfa", "Lind", "DI", "Dt"], forme: { Lind: `${q("Lind")} = ${fr(`|${q("emfa")}| · ${q("Dt")}`, `|${q("DI")}|`)}`, Dt: `${q("Dt")} = ${fr(`${q("Lind")} · |${q("DI")}|`, `|${q("emfa")}|`)}` } },
    { t: "stop", q: "Prin două bobine curentul variază la fel de repede. Inductanța primei bobine este de 3 ori mai mare. Cum se raportă t.e.m. de autoinducție?",
      opt: ["Sunt egale", "În prima bobină este de 3 ori mai mare", "În prima bobină este de 3 ori mai mică", "În prima bobină este de 9 ori mai mare"], c: 1,
      ex: "ℰa = L·ΔI/Δt: la aceeași viteză de variație a curentului t.e.m. este proporțională cu L.", indiciu: "Ce mărime diferă în formulă?" },
    { t: "exemplu", enunt: "O bobină cu inductanța de 50&nbsp;mH este parcursă de un curent continuu de 2&nbsp;A. Ce t.e.m. de autoinducție apare la bornele bobinei, dacă la întreruperea circuitului curentul scade uniform până la zero în 1&nbsp;ms?",
      seDa: [`${q("Lind")} = 50&nbsp;mH`, `${q("DI")} = 0 − 2&nbsp;A = −2&nbsp;A`, `${q("Dt")} = 1&nbsp;ms`], si: [`${q("Lind")} = 0,05&nbsp;H; ${q("Dt")} = 10<sup>−3</sup>&nbsp;s`],
      pasi: [`${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))} = −0,05 × ${fr("−2", "10<sup>−3</sup>")}&nbsp;V = 100&nbsp;V`], r: `${q("emfa")} = 100&nbsp;V, mult mai mare decât tensiunea obișnuită a sursei` },
    { t: "ist", img: "img/savant-henry.webp", sursa: "Portret din secolul al XIX-lea", titlu: "Joseph Henry (1797–1878)", h: "Fizician american. A construit electromagneți puternici, a descoperit autoinducția și a studiat inducția electromagnetică independent de Faraday. Unitatea inductanței, henry, îi poartă numele." },
    { t: "ext", titlu: "Pentru curioși", h: "La deschiderea bruscă a unui circuit cu bobină, t.e.m. de autoinducție poate depăși de multe ori tensiunea sursei și produce scântei între contacte. Pe acest efect se bazează bobina de inducție din sistemul de aprindere al motoarelor cu benzină, care produce scânteia din bujie." },
    { t: "ret", titlu: "Reține", h: `<p>Autoinducția este apariția t.e.m. în circuit din cauza variației curentului din el. Ea se opune creșterii și scăderii curentului, ca inerția.</p><p>${q("Phi")} = ${q("Lind")}${q("I")}; inductanța se măsoară în henry. ${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}.</p>` },
    { t: "marimi", lista: ["Lind", "Phi", "I", "emfa", "DI", "Dt"] },
    { t: "concepte", lista: ["autoinducția", "t.e.m. de autoinducție", "inerția", "inductanța", "henry"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce este autoinducția?", opt: ["Apariția t.e.m. într-un circuit din cauza variației curentului din același circuit", "Apariția curentului într-un magnet", "Încălzirea conductorului de curent", "Atracția a două bobine"], c: 0, ex: "Fluxul variabil este creat chiar de curentul circuitului." },
    { id: "q2", tip: "unic", text: "Becul B₁ este legat în serie cu o bobină, iar becul B₂ cu un reostat de aceeași rezistență. Ce se observă la închiderea circuitului?", opt: ["B₁ se aprinde mai târziu", "B₂ se aprinde mai târziu", "Se aprind simultan", "B₁ nu se aprinde"], c: 0, ex: "T.e.m. de autoinducție frânează creșterea curentului prin bobină." },
    { id: "q3", tip: "af", text: "Într-o bobină parcursă de un curent continuu constant apare t.e.m. de autoinducție.", c: false, ex: "Fals. Curentul nu variază, deci fluxul nu variază." },
    { id: "q4", tip: "unic", text: "Cu ce este egal 1 henry?", opt: ["1 Wb/A", "1 Wb·A", "1 A/Wb", "1 V/A"], c: 0, ex: "L = Φ/I; tot 1 H = 1 V·s/A." },
    { id: "q5", tip: "unic", text: "Inductanța bobinei s-a dublat, iar viteza de variație a curentului a rămas aceeași. Cum s-a schimbat t.e.m. de autoinducție?", opt: ["S-a dublat", "S-a micșorat de 2 ori", "Nu s-a schimbat", "S-a mărit de 4 ori"], c: 0, ex: "ℰa = L·ΔI/Δt." },
    { id: "q6", tip: "comp", text: "Prin bobina cu inductanța de 0,2&nbsp;H curentul crește uniform cu 50&nbsp;A în fiecare secundă. T.e.m. de autoinducție este de ___ V.", num: true, c: [10], ex: "|ℰa| = L·ΔI/Δt = 0,2 × 50 V = 10 V." },
    { id: "q7", tip: "mult", text: "De ce depinde inductanța unei bobine?", opt: ["De forma bobinei", "De dimensiunile bobinei", "De miezul bobinei", "De intensitatea curentului din ea"], c: [0, 1, 2], ex: "L este o caracteristică a bobinei; fluxul și curentul sunt proporționale." },
    { id: "q8", tip: "af", text: "În circuitele electrice inductanța joacă un rol asemănător cu rolul masei în mecanică.", c: true, ex: "Adevărat: ea este o măsură a „inerției” curentului." },
    { id: "q9", tip: "pot", text: "Potrivește situația cu ce se întâmplă în circuitul cu bobină.", st: ["Închiderea circuitului", "Deschiderea circuitului", "Curent constant", "Introducerea unui miez de fier"], dr: ["nu apare t.e.m. de autoinducție", "inductanța crește", "curentul crește treptat", "curentul scade treptat, pot apărea scântei"], c: [2, 3, 0, 1], ex: "T.e.m. de autoinducție apare doar când curentul variază." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O bobină de 50&nbsp;mH este parcursă de un curent de 2&nbsp;A. La întreruperea circuitului curentul scade uniform la zero în 1&nbsp;ms. Ce t.e.m. de autoinducție apare?",
      cer: [{ l: `|${q("emfa")}|`, u: "V", v: 100 }], indiciu: "Transformă milihenry și milisecundele în unități SI.",
      rez: { seDa: [`${q("Lind")} = 50&nbsp;mH`, `|${q("DI")}| = 2&nbsp;A`, `${q("Dt")} = 1&nbsp;ms`], si: [`${q("Lind")} = 0,05&nbsp;H; ${q("Dt")} = 0,001&nbsp;s`], pasi: [`|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0,05 × ${fr("2", "0,001")}&nbsp;V = 100&nbsp;V`], r: `|${q("emfa")}| = 100&nbsp;V` } },
    { id: "p2", nivel: 1, text: "Prin o bobină cu inductanța de 0,4&nbsp;H trece un curent de 3&nbsp;A. Determină fluxul magnetic propriu al bobinei.",
      cer: [{ l: q("Phi"), u: "Wb", v: 1.2 }], indiciu: "Φ = LI.",
      rez: { seDa: [`${q("Lind")} = 0,4&nbsp;H`, `${q("I")} = 3&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Phi")} = ${q("Lind")}${q("I")} = 0,4 × 3&nbsp;Wb = 1,2&nbsp;Wb`], r: `${q("Phi")} = 1,2&nbsp;Wb` } },
    { id: "p3", nivel: 2, text: "Când curentul printr-o bobină variază uniform cu 3&nbsp;A în 0,05&nbsp;s, în ea apare o t.e.m. de autoinducție de 12&nbsp;V. Determină inductanța bobinei.",
      cer: [{ l: q("Lind"), u: "H", v: 0.2 }], indiciu: "Exprimă L din formula t.e.m. de autoinducție.",
      rez: { seDa: [`|${q("DI")}| = 3&nbsp;A`, `${q("Dt")} = 0,05&nbsp;s`, `|${q("emfa")}| = 12&nbsp;V`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Lind")} = ${fr(`|${q("emfa")}|${q("Dt")}`, `|${q("DI")}|`)} = ${fr("12 × 0,05", "3")}&nbsp;H = 0,2&nbsp;H`], r: `${q("Lind")} = 0,2&nbsp;H` } },
    { id: "p4", nivel: 2, text: "Prin o bobină de 0,5&nbsp;H trece un curent de 4&nbsp;A. În cât timp trebuie să scadă uniform curentul până la zero, ca t.e.m. de autoinducție să fie de 200&nbsp;V?",
      cer: [{ l: q("Dt"), u: "s", v: 0.01 }], indiciu: "Δt = L|ΔI|/|ℰa|.",
      rez: { seDa: [`${q("Lind")} = 0,5&nbsp;H`, `|${q("DI")}| = 4&nbsp;A`, `|${q("emfa")}| = 200&nbsp;V`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Dt")} = ${fr(`${q("Lind")}|${q("DI")}|`, `|${q("emfa")}|`)} = ${fr("0,5 × 4", "200")}&nbsp;s = 0,01&nbsp;s`], r: `${q("Dt")} = 0,01&nbsp;s = 10&nbsp;ms` } },
    { id: "p5", nivel: 2, text: "La un curent de 2&nbsp;A fluxul propriu al unei bobine este de 6&nbsp;mWb. Determină inductanța bobinei și fluxul ei la un curent de 5&nbsp;A.",
      cer: [{ l: q("Lind"), u: U(-3, "H"), v: 3 }, { l: `${q("Phi")}′`, u: U(-3, "Wb"), v: 15 }], indiciu: "Inductanța nu depinde de curent.",
      rez: { seDa: [`${sb("I", "1")} = 2&nbsp;A; ${sb("Φ", "1")} = 6&nbsp;mWb`, `${sb("I", "2")} = 5&nbsp;A`], si: [`${sb("Φ", "1")} = ${s("6", -3, "Wb")}`], pasi: [`${q("Lind")} = ${fr(sb("Φ", "1"), sb("I", "1"))} = ${fr(`6${p10(-3)}`, "2")}&nbsp;H = ${s("3", -3, "H")}`, `${sb("Φ", "2")} = ${q("Lind")}${sb("I", "2")} = 3${p10(-3)} × 5&nbsp;Wb = ${s("1,5", -2, "Wb")}`], r: `${q("Lind")} = 3&nbsp;mH; ${q("Phi")}′ = 15&nbsp;mWb` } },
    { id: "p6", nivel: 3, text: `O bobină are 400 de spire. La un curent de 2&nbsp;A fluxul printr-o spiră este de ${s("1,5", -4, "Wb")}. Determină inductanța bobinei și t.e.m. de autoinducție, dacă curentul scade uniform la zero în 0,02&nbsp;s.`,
      cer: [{ l: q("Lind"), u: "H", v: 0.03 }, { l: `|${q("emfa")}|`, u: "V", v: 3 }], indiciu: "Fluxul propriu al bobinei este fluxul prin toate spirele: NΦ₁.",
      rez: { seDa: [`${q("Ns")} = 400`, `${q("I")} = 2&nbsp;A`, `${sb("Φ", "1")} = ${s("1,5", -4, "Wb")}`, `${q("Dt")} = 0,02&nbsp;s`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Phi")} = ${q("Ns")}${sb("Φ", "1")} = 400 × 1,5${p10(-4)}&nbsp;Wb = 0,06&nbsp;Wb`, `${q("Lind")} = ${fr(q("Phi"), q("I"))} = ${fr("0,06", "2")}&nbsp;H = 0,03&nbsp;H`, `|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0,03 × ${fr("2", "0,02")}&nbsp;V = 3&nbsp;V`], r: `${q("Lind")} = 30&nbsp;mH; |${q("emfa")}| = 3&nbsp;V` } }
  ]
};

/* ===================== 1.8 ===================== */
T["1-8"] = {
  intro: "După deschiderea întrerupătorului becul legat la bobină mai luminează o clipă, deși sursa nu mai este în circuit. De unde vine energia? Afli că bobina parcursă de curent înmagazinează energie în câmpul ei magnetic și cum se calculează această energie.",
  invata: [
    { t: "p", h: `Să privim circuitul cu becul legat în paralel cu bobina. La deschiderea întrerupătorului becul mai luminează un timp scurt, deși sursa a fost scoasă din circuit. Bobina se comportă ca o nouă sursă de energie: aceasta este <b>energia câmpului magnetic</b>. La închiderea circuitului o parte din energia sursei se consumă pentru crearea câmpului magnetic al bobinei și rămâne înmagazinată în el; ea revine în circuit când câmpul dispare.` },
    { t: "fig", id: "deschidere", cap: "După deschiderea întrerupătorului, curentul trece prin bobină și bec pe seama energiei câmpului magnetic.",
      pts: [
        { x: 47, y: 12, t: "Întrerupătorul K", d: "Când îl deschidem, sursa este scoasă din circuit.", k: ["K"] },
        { x: 38.1, y: 42.8, t: "Bobina", d: "Câmpul ei magnetic dispare treptat, iar energia lui trece în circuit.", k: ["bobina"] },
        { x: 40, y: 82, t: "Becul", d: "Mai luminează un timp scurt.", k: ["bec"] },
        { x: 80, y: 71.4, t: "Curentul după deschidere", d: "Prin bobină continuă în același sens, prin bec are sens opus celui de dinainte.", k: ["bucla"] }
      ] },
    { t: "p", h: `<b>Calculul energiei.</b> După deschidere, lucrul necesar pentru transportul sarcinii prin circuitul bobină–bec se efectuează pe seama energiei câmpului: ${q("Wmag")} = ${q("emfa")}${q("q")}. Admitem că intensitatea curentului scade uniform de la ${q("I")} la zero în timpul ${q("Dt")}. Sarcina transportată este ${q("q")} = ${sb("I", "med")}${q("Dt")} = ${fr(`${q("I")} + 0`, "2")}${q("Dt")} = ${fr(`${q("I")}${q("Dt")}`, "2")}, iar t.e.m. de autoinducție este constantă: ${q("emfa")} = ${fr(`${q("Lind")}${q("I")}`, q("Dt"))}. Înmulțind, obținem:` },
    { t: "def", titlu: "Energia câmpului magnetic al bobinei", h: `<p style="text-align:center">${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}.</p><p>Formulele se obțin una din alta cu relația ${q("Phi")} = ${q("Lind")}${q("I")}.</p>` },
    { t: "fbox", titlu: "energiei câmpului magnetic", f: `${q("Wmag")} = ${fr(`${q("Lind")} · ${q("I")}<sup>2</sup>`, "2")}`, q: ["Wmag", "Lind", "I"], forme: { I: `${q("I")} = ${rad(fr(`2${q("Wmag")}`, q("Lind")))}`, Lind: `${q("Lind")} = ${fr(`2${q("Wmag")}`, `${q("I")}<sup>2</sup>`)}` } },
    { t: "p", h: `<b>Analogia cu mecanica.</b> Formula ${q("Wmag")} = ${q("Lind")}${q("I")}<sup>2</sup>/2 seamănă cu formula energiei cinetice: ${q("Ecin")} = ${q("m")}υ<sup>2</sup>/2. Inductanța ${q("Lind")} joacă rolul masei, iar intensitatea curentului, adică viteza de variație a sarcinii, joacă rolul vitezei corpului. <table class="tab"><tr><th>Mecanica</th><th>Circuitul cu bobină</th></tr><tr><td>masa ${q("m")}</td><td>inductanța ${q("Lind")}</td></tr><tr><td>viteza υ</td><td>intensitatea curentului ${q("I")}</td></tr><tr><td>energia cinetică ${q("m")}υ<sup>2</sup>/2</td><td>energia câmpului magnetic ${q("Lind")}${q("I")}<sup>2</sup>/2</td></tr><tr><td>inerția</td><td>autoinducția</td></tr></table>` },
    { t: "sim", nume: "energieB" },
    { t: "stop", q: "Intensitatea curentului prin bobină s-a mărit de 3 ori. Cum s-a schimbat energia câmpului magnetic?",
      opt: ["S-a mărit de 3 ori", "S-a mărit de 9 ori", "S-a mărit de 6 ori", "Nu s-a schimbat"], c: 1,
      ex: "Energia este proporțională cu pătratul intensității: 3² = 9.", indiciu: "În formulă curentul este la pătrat." },
    { t: "exemplu", enunt: "Determină energia câmpului magnetic al unei bobine cu inductanța de 80&nbsp;mH, prin care trece un curent continuu de 0,5&nbsp;A.",
      seDa: [`${q("Lind")} = 80&nbsp;mH`, `${q("I")} = 0,5&nbsp;A`], si: [`${q("Lind")} = 0,08&nbsp;H`],
      pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0,08 × 0,5<sup>2</sup>", "2")}&nbsp;J = 0,01&nbsp;J`], r: `${q("Wmag")} = 10&nbsp;mJ` },
    { t: "exemplu", enunt: "Câmpul magnetic al unei bobine cu inductanța de 8&nbsp;mH are energia de 1&nbsp;mJ. Determină intensitatea curentului prin spirele bobinei și fluxul magnetic care o străbate.",
      seDa: [`${q("Lind")} = 8&nbsp;mH`, `${q("Wmag")} = 1&nbsp;mJ`], si: [`${q("Lind")} = ${s("8", -3, "H")}; ${q("Wmag")} = 10<sup>−3</sup>&nbsp;J`],
      pasi: [`${q("I")} = ${rad(fr(`2${q("Wmag")}`, q("Lind")))} = ${rad(fr(`2${p10(-3)}`, `8${p10(-3)}`))}&nbsp;A = ${rad("0,25")}&nbsp;A = 0,5&nbsp;A`, `${q("Phi")} = ${q("Lind")}${q("I")} = 8${p10(-3)} × 0,5&nbsp;Wb = ${s("4", -3, "Wb")}`], r: `${q("I")} = 0,5&nbsp;A; ${q("Phi")} = 4&nbsp;mWb` },
    { t: "ext", titlu: "Pentru curioși", h: "Bobinele supraconductoare, în care curentul circulă fără pierderi, pot păstra mult timp energia câmpului magnetic. Magneții tomografelor prin rezonanță magnetică sunt astfel de bobine și înmagazinează energii de ordinul milioanelor de jouli." },
    { t: "ret", titlu: "Reține", h: `<p>Bobina parcursă de curent înmagazinează energie în câmpul ei magnetic: ${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}.</p><p>Inductanța este analogul masei, iar intensitatea curentului, analogul vitezei.</p>` },
    { t: "marimi", lista: ["Wmag", "Lind", "I", "Phi", "Ecin"] },
    { t: "concepte", lista: ["energia câmpului magnetic", "inductanța", "energia cinetică"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Unde este înmagazinată energia unei bobine parcurse de curent?", opt: ["În sârma bobinei", "În câmpul magnetic al bobinei", "În sursa de curent", "În becul legat la bobină"], c: 1, ex: "Energia este a câmpului magnetic creat de curent." },
    { id: "q2", tip: "unic", text: "Intensitatea curentului prin bobină s-a dublat. Cum s-a schimbat energia câmpului magnetic?", opt: ["S-a dublat", "S-a mărit de 4 ori", "S-a micșorat de 2 ori", "Nu s-a schimbat"], c: 1, ex: "Wm = LI²/2: 2² = 4." },
    { id: "q3", tip: "af", text: "Formula Wm = LI²/2 este asemănătoare cu formula energiei cinetice Ec = mυ²/2.", c: true, ex: "Adevărat: L corespunde masei, I corespunde vitezei." },
    { id: "q4", tip: "unic", text: "Două bobine sunt parcurse de același curent. Inductanța primei este de două ori mai mare. Cum se raportă energiile?", opt: ["Sunt egale", "Prima are energia de 2 ori mai mare", "Prima are energia de 4 ori mai mare", "A doua are energia mai mare"], c: 1, ex: "La același curent energia este proporțională cu L." },
    { id: "q5", tip: "comp", text: "Energia câmpului magnetic al unei bobine de 0,2&nbsp;H, parcurse de un curent de 3&nbsp;A, este de ___ J.", num: true, c: [0.9], ex: "Wm = 0,2 × 9 / 2 J = 0,9 J." },
    { id: "q6", tip: "unic", text: "Cum se exprimă energia câmpului magnetic prin fluxul propriu Φ și inductanța L?", opt: ["Φ²/(2L)", "LΦ²/2", "Φ/(2L)", "2LΦ"], c: 0, ex: "Înlocuim I = Φ/L în Wm = LI²/2." },
    { id: "q7", tip: "mult", text: "Ce putem face ca o bobină să înmagazineze mai multă energie?", opt: ["Să mărim intensitatea curentului", "Să introducem în ea un miez de fier", "Să-i mărim numărul de spire", "Să micșorăm intensitatea curentului"], c: [0, 1, 2], ex: "Energia crește cu I și cu L; miezul și spirele în plus măresc inductanța." },
    { id: "q8", tip: "af", text: "După deschiderea circuitului energia câmpului magnetic al bobinei dispare fără să se transforme în alte forme de energie.", c: false, ex: "Fals. Ea trece în circuit și se transformă, de exemplu, în energia luminoasă și termică a becului." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea din circuitul cu bobină cu analogul ei mecanic.", st: ["Inductanța L", "Intensitatea curentului I", "Energia câmpului magnetic", "Autoinducția"], dr: ["energia cinetică", "inerția", "masa m", "viteza υ"], c: [2, 3, 0, 1], ex: "Wm = LI²/2 ↔ Ec = mυ²/2." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină energia câmpului magnetic al unei bobine de 80&nbsp;mH, parcurse de un curent de 0,5&nbsp;A.",
      cer: [{ l: q("Wmag"), u: U(-3, "J"), v: 10 }], indiciu: "Transformă milihenry în henry.",
      rez: { seDa: [`${q("Lind")} = 80&nbsp;mH`, `${q("I")} = 0,5&nbsp;A`], si: [`${q("Lind")} = 0,08&nbsp;H`], pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0,08 × 0,25", "2")}&nbsp;J = 0,01&nbsp;J`], r: `${q("Wmag")} = 10&nbsp;mJ` } },
    { id: "p2", nivel: 1, text: "Ce energie are câmpul magnetic al unei bobine de 0,5&nbsp;H, parcurse de un curent de 2&nbsp;A?",
      cer: [{ l: q("Wmag"), u: "J", v: 1 }], indiciu: "Wm = LI²/2.",
      rez: { seDa: [`${q("Lind")} = 0,5&nbsp;H`, `${q("I")} = 2&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Wmag")} = ${fr("0,5 × 2<sup>2</sup>", "2")}&nbsp;J = 1&nbsp;J`], r: `${q("Wmag")} = 1&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Câmpul magnetic al unei bobine de 8&nbsp;mH are energia de 1&nbsp;mJ. Determină intensitatea curentului și fluxul magnetic propriu.",
      cer: [{ l: q("I"), u: "A", v: 0.5 }, { l: q("Phi"), u: U(-3, "Wb"), v: 4 }], indiciu: "I = √(2W/L), apoi Φ = LI.",
      rez: { seDa: [`${q("Lind")} = 8&nbsp;mH`, `${q("Wmag")} = 1&nbsp;mJ`], si: [`${q("Lind")} = ${s("8", -3, "H")}; ${q("Wmag")} = 10<sup>−3</sup>&nbsp;J`], pasi: [`${q("I")} = ${rad(fr(`2 × 10<sup>−3</sup>`, `8${p10(-3)}`))}&nbsp;A = 0,5&nbsp;A`, `${q("Phi")} = ${q("Lind")}${q("I")} = 8${p10(-3)} × 0,5&nbsp;Wb = ${s("4", -3, "Wb")}`], r: `${q("I")} = 0,5&nbsp;A; ${q("Phi")} = 4&nbsp;mWb` } },
    { id: "p4", nivel: 2, text: "Curentul printr-o bobină de 0,2&nbsp;H crește de la 1&nbsp;A la 3&nbsp;A. Cu cât crește energia câmpului magnetic?",
      cer: [{ l: `Δ${q("Wmag")}`, u: "J", v: 0.8 }], indiciu: "Calculează energia în ambele stări și scade-le.",
      rez: { seDa: [`${q("Lind")} = 0,2&nbsp;H`, `${sb("I", "1")} = 1&nbsp;A; ${sb("I", "2")} = 3&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${sb("W", "1")} = ${fr("0,2 × 1", "2")}&nbsp;J = 0,1&nbsp;J; ${sb("W", "2")} = ${fr("0,2 × 9", "2")}&nbsp;J = 0,9&nbsp;J`, `Δ${q("Wmag")} = 0,9 − 0,1 = 0,8&nbsp;J`], r: `Δ${q("Wmag")} = 0,8&nbsp;J` } },
    { id: "p5", nivel: 2, text: "Fluxul propriu al unei bobine este de 0,06&nbsp;Wb, iar curentul prin ea este de 2&nbsp;A. Determină energia câmpului magnetic și inductanța bobinei.",
      cer: [{ l: q("Wmag"), u: "J", v: 0.06 }, { l: q("Lind"), u: "H", v: 0.03 }], indiciu: "Wm = ΦI/2; L = Φ/I.",
      rez: { seDa: [`${q("Phi")} = 0,06&nbsp;Wb`, `${q("I")} = 2&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Wmag")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr("0,06 × 2", "2")}&nbsp;J = 0,06&nbsp;J`, `${q("Lind")} = ${fr(q("Phi"), q("I"))} = ${fr("0,06", "2")}&nbsp;H = 0,03&nbsp;H`], r: `${q("Wmag")} = 60&nbsp;mJ; ${q("Lind")} = 30&nbsp;mH` } },
    { id: "p6", nivel: 3, text: "Energia câmpului magnetic al unei bobine este de 40&nbsp;mJ. Dacă intensitatea curentului crește cu 2&nbsp;A, energia devine de 4 ori mai mare. Determină intensitatea inițială a curentului și inductanța bobinei.",
      cer: [{ l: sb("I", "1"), u: "A", v: 2 }, { l: q("Lind"), u: U(-3, "H"), v: 20 }], indiciu: "Energia de 4 ori mai mare înseamnă un curent de 2 ori mai mare.",
      rez: { seDa: [`${sb("W", "1")} = 40&nbsp;mJ`, `${sb("I", "2")} = ${sb("I", "1")} + 2&nbsp;A`, `${sb("W", "2")} = 4${sb("W", "1")}`], si: [`${sb("W", "1")} = 0,04&nbsp;J`], pasi: [`${fr(sb("W", "2"), sb("W", "1"))} = ${fr(`${sb("I", "2")}<sup>2</sup>`, `${sb("I", "1")}<sup>2</sup>`)} = 4 ⇒ ${sb("I", "2")} = 2${sb("I", "1")}`, `${sb("I", "1")} + 2 = 2${sb("I", "1")} ⇒ ${sb("I", "1")} = 2&nbsp;A`, `${q("Lind")} = ${fr(`2${sb("W", "1")}`, `${sb("I", "1")}<sup>2</sup>`)} = ${fr("2 × 0,04", "4")}&nbsp;H = 0,02&nbsp;H`], r: `${sb("I", "1")} = 2&nbsp;A; ${q("Lind")} = 20&nbsp;mH` } }
  ]
};

/* ===================== Lucrarea de laborator (pe FizicaLab, profil real) ===================== */
P["c1-lab"] = {
  tip: "lab", cap: "c1", profil: "real", lab: "campEM", fl: true,
  titlu: "Lucrare de laborator. Studiul acțiunii câmpului magnetic asupra curentului electric",
  desc: "Măsori cu o balanță electronică forța cu care magnetul acționează asupra unui conductor parcurs de curent și determini inducția câmpului, pe FizicaLab.",
  scop: "Măsurarea forței electromagnetice pentru trei intensități ale curentului, determinarea inducției câmpului magnetic al unui magnet permanent și a erorilor.",
  teorie: `<p>Asupra porțiunii de conductor de lungime ${q("lcd")}, parcurse de curentul ${q("I")} și aflate perpendicular pe liniile câmpului, acționează forța electromagnetică ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")}. După principiul al treilea al lui Newton, conductorul acționează asupra magnetului cu o forță egală și de sens opus, iar indicația balanței pe care stă magnetul se schimbă cu Δ<i>m</i>: ${q("Fem")} = Δ<i>m</i>·g.</p>
    <p>Din formula forței aflăm inducția: ${q("B")} = ${fr(q("Fem"), `${q("I")}${q("lcd")}`)}. Repetăm măsurarea pentru trei intensități ale curentului, calculăm valoarea medie a inducției, eroarea absolută medie și eroarea relativă.</p>`,
  materiale: "magnet permanent în formă de U, balanță electronică, conductor fix cu porțiunea activă de 4 cm, sursă de curent, întrerupător, ampermetru, reostat, fire de conexiune.",
  legatura: `Recitește tema 1.2: definiția inducției magnetice, formula ${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} și regula mâinii stângi. Rezultatele se scriu într-un tabel cu coloanele Δ<i>m</i>, ${q("Fem")}, ${q("I")} și ${q("B")}.`,
  inapoi: ["#tema-1-2", "Tema 1.2"], inainte: ["#tema-1-3", "Tema 1.3"]
};

/* ===================== Rezumat ===================== */
P["c1-rezumat"] = {
  tip: "rezumat", cap: "c1", titlu: "Rezumatul capitolului 1",
  cartonase: [
    ["Câmpul magnetic", "Este creat de magneți și de particulele încărcate în mișcare (curenți). Liniile lui sunt închise; în exteriorul magnetului ies din polul N și intră în polul S. Sensul liniilor în jurul curentului se află cu regula burghiului."],
    ["Inducția magnetică", `${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}, în tesla: 1&nbsp;T = 1&nbsp;N/(A·m). Vectorul B este tangent la linia de inducție.`],
    ["Forța electromagnetică", `${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}; este perpendiculară pe conductor și pe B. Sensul: regula mâinii stângi.`],
    ["Forța Lorentz", `${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}; este perpendiculară pe viteză, nu efectuează lucru și nu schimbă energia cinetică.`],
    ["Mișcarea în câmp magnetic", `Viteza perpendiculară pe B: mișcare pe cerc cu ${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} și ${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}. Aplicații: ciclotronul, spectrograful de masă.`],
    ["Substanța în câmp (profil real)", `${q("mur")} = ${fr(q("B"), q("B0v"))}. Paramagneticii: μr puțin mai mare decât 1, diamagneticii: puțin mai mic decât 1, feromagneticii: μr ≫ 1.`],
    ["Fluxul magnetic", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α, în weberi: 1&nbsp;Wb = 1&nbsp;T·m². Pentru N spire fluxul este de N ori mai mare.`],
    ["Inducția electromagnetică", `Curentul indus apare când fluxul prin circuit variază. Regula lui Lenz: curentul indus se opune variației fluxului. ${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}.`],
    ["Conductorul mobil", `${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α; sensul curentului indus se află cu regula mâinii drepte.`],
    ["Autoinducția", `${q("Phi")} = ${q("Lind")}${q("I")}; inductanța se măsoară în henry. ${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}. Bobina se opune variației curentului, ca inerția.`],
    ["Energia câmpului magnetic", `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr(`${q("Phi")}${q("I")}`, "2")} = ${fr(`${q("Phi")}<sup>2</sup>`, `2${q("Lind")}`)}. Inductanța este analogul masei.`]
  ],
  formule: [
    ["Inducția magnetică", `${q("B")} = ${fr(q("Fmax"), `${q("I")}${q("lcd")}`)}`, "T"],
    ["Forța electromagnetică", `${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")}`, "N"],
    ["Forța Lorentz", `${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} sin ${q("alfa")}`, "N"],
    ["Raza traiectoriei", `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)}`, "m"],
    ["Perioada de rotație", `${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)}`, "s"],
    ["Filtrul de viteze", `${q("vp")} = ${fr(q("E0f"), q("B0f"))}`, "m/s"],
    ["Permeabilitatea relativă (real)", `${q("mur")} = ${fr(q("B"), q("B0v"))}`, "–"],
    ["Fluxul magnetic", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α`, "Wb"],
    ["Legea inducției", `${q("emfi")} = −${fr(q("DPhi"), q("Dt"))}`, "V"],
    ["T.e.m. în conductorul mobil", `${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} sin α`, "V"],
    ["Sarcina indusă", `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))}`, "C"],
    ["Fluxul propriu", `${q("Phi")} = ${q("Lind")}${q("I")}`, "Wb"],
    ["T.e.m. de autoinducție", `${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))}`, "V"],
    ["Energia câmpului magnetic", `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")}`, "J"]
  ],
  obiective: [
    "Pot reprezenta liniile câmpului magnetic al magnetului, al conductorului rectiliniu și al solenoidului și pot aplica regula burghiului.",
    "Pot calcula forța electromagnetică și inducția magnetică și pot afla sensul forței cu regula mâinii stângi.",
    "Pot calcula forța Lorentz și pot explica de ce ea nu schimbă energia cinetică a particulei.",
    "Pot calcula raza și perioada mișcării particulei încărcate în câmp magnetic și pot explica funcționarea ciclotronului și a spectrografului de masă.",
    "Profilul real: pot explica proprietățile para-, dia- și feromagneticilor și pot folosi permeabilitatea relativă.",
    "Pot calcula fluxul magnetic și pot afla sensul curentului indus cu regula lui Lenz.",
    "Pot aplica legea inducției electromagnetice și formula t.e.m. în conductorul mobil.",
    "Pot explica autoinducția și pot calcula t.e.m. de autoinducție și energia câmpului magnetic al bobinei."
  ],
  exemple: [
    { niv: "usor", text: "Un conductor de 50&nbsp;cm, parcurs de un curent de 4&nbsp;A, se află într-un câmp magnetic de 0,2&nbsp;T și face cu liniile de inducție unghiul de 30°. Determină forța electromagnetică.",
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0,2&nbsp;T`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0,5&nbsp;m`], pasi: [`${q("Fem")} = ${q("I")}${q("lcd")}${q("B")} sin ${q("alfa")} = 4 × 0,5 × 0,2 × 0,5&nbsp;N = 0,2&nbsp;N`], r: `${q("Fem")} = 0,2&nbsp;N` } },
    { niv: "usor", text: "O bobină cu inductanța de 0,1&nbsp;H este parcursă de un curent de 4&nbsp;A. Determină fluxul ei propriu și energia câmpului magnetic.",
      rez: { seDa: [`${q("Lind")} = 0,1&nbsp;H`, `${q("I")} = 4&nbsp;A`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Phi")} = ${q("Lind")}${q("I")} = 0,1 × 4&nbsp;Wb = 0,4&nbsp;Wb`, `${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0,1 × 16", "2")}&nbsp;J = 0,8&nbsp;J`], r: `${q("Phi")} = 0,4&nbsp;Wb; ${q("Wmag")} = 0,8&nbsp;J` } },
    { niv: "mediu", text: `Un electron intră cu viteza de ${s("5", 7, "m/s")} perpendicular pe liniile unui câmp de 50&nbsp;mT. Determină forța Lorentz, raza traiectoriei și perioada de rotație.`,
      rez: { seDa: [`${q("vp")} = ${s("5", 7, "m/s")}`, `${q("B")} = 50&nbsp;mT`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("B")} = 0,05&nbsp;T`], pasi: [`${q("FLz")} = |${q("qp")}|${q("vp")}${q("B")} = 1,6${p10(-19)} × 5${p10(7)} × 0,05&nbsp;N = ${s("4", -13, "N")}`, `${q("rT")} = ${fr(`${q("m")}${q("vp")}`, `|${q("qp")}|${q("B")}`)} = ${fr(`9,1${p10(-31)} × 5${p10(7)}`, `1,6${p10(-19)} × 0,05`)}&nbsp;m ≈ ${s("5,69", -3, "m")}`, `${q("Trot")} = ${fr(`2π${q("rT")}`, q("vp"))} = ${fr(`6,28 × 5,69${p10(-3)}`, `5${p10(7)}`)}&nbsp;s ≈ ${s("7,15", -10, "s")}`], r: `${s("4", -13, "N")}; ≈ 5,69&nbsp;mm; ≈ ${s("7,15", -10, "s")}` } },
    { niv: "mediu", text: "O bară de 0,5&nbsp;m alunecă cu viteza de 4&nbsp;m/s pe șine, perpendicular pe liniile unui câmp de 0,25&nbsp;T. Rezistența circuitului este de 0,5&nbsp;Ω. Determină t.e.m. de inducție și intensitatea curentului indus.",
      rez: { seDa: [`${q("lcd")} = 0,5&nbsp;m`, `${q("vp")} = 4&nbsp;m/s`, `${q("B")} = 0,25&nbsp;T`, `${q("Rcirc")} = 0,5&nbsp;Ω`], si: ["toate mărimile sunt în SI"], pasi: [`${q("emfi")} = ${q("B")}${q("lcd")}${q("vp")} = 0,25 × 0,5 × 4&nbsp;V = 0,5&nbsp;V`, `${q("Ii")} = ${fr(q("emfi"), q("Rcirc"))} = ${fr("0,5", "0,5")}&nbsp;A = 1&nbsp;A`], r: `${q("emfi")} = 0,5&nbsp;V; ${q("Ii")} = 1&nbsp;A` } },
    { niv: "avansat", real: true, text: "Un cadru pătrat cu latura de 10&nbsp;cm și rezistența de 0,01&nbsp;Ω se află într-un câmp de 10&nbsp;mT; planul lui face unghiul de 30° cu liniile câmpului. Determină fluxul prin cadru și sarcina care trece prin el când câmpul dispare.",
      rez: { seDa: ["a = 10&nbsp;cm", `${q("Rcirc")} = 0,01&nbsp;Ω`, `${q("B")} = 10&nbsp;mT`, "unghiul planului cu liniile: 30°"], si: [`${q("Ssp")} = 0,01&nbsp;m²; ${q("B")} = 0,01&nbsp;T`], pasi: ["Unghiul dintre normală și B este α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0,01 × 0,01 × 0,5&nbsp;Wb = ${s("5", -5, "Wb")}`, `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))} = ${fr(`5${p10(-5)}`, "0,01")}&nbsp;C = ${s("5", -3, "C")}`], r: `${q("Phi")} = ${s("5", -5, "Wb")}; ${q("Dqi")} = 5&nbsp;mC` } },
    { niv: "avansat", text: "Curentul printr-o bobină de 0,4&nbsp;H scade uniform de la 5&nbsp;A la 1&nbsp;A în 0,08&nbsp;s. Determină t.e.m. de autoinducție și cu cât a scăzut energia câmpului magnetic.",
      rez: { seDa: [`${q("Lind")} = 0,4&nbsp;H`, `${sb("I", "1")} = 5&nbsp;A; ${sb("I", "2")} = 1&nbsp;A`, `${q("Dt")} = 0,08&nbsp;s`], si: ["toate mărimile sunt în SI"], pasi: [`${q("emfa")} = −${q("Lind")}${fr(q("DI"), q("Dt"))} = −0,4 × ${fr("1 − 5", "0,08")}&nbsp;V = 20&nbsp;V`, `${sb("W", "1")} = ${fr("0,4 × 25", "2")}&nbsp;J = 5&nbsp;J; ${sb("W", "2")} = ${fr("0,4 × 1", "2")}&nbsp;J = 0,2&nbsp;J; ΔW = 4,8&nbsp;J`], r: `${q("emfa")} = 20&nbsp;V; energia a scăzut cu 4,8&nbsp;J` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c1-evaluare-r"] = {
  tip: "evaluare", cap: "c1", profil: "real", titlu: "Evaluare sumativă · Capitolul 1 · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Liniile câmpului magnetic sunt linii ___ .", c: ["închise", "inchise"] },
        { text: "Forța Lorentz schimbă doar direcția, nu și modulul ___ particulei.", c: ["vitezei"] },
        { text: "După regula lui Lenz, curentul indus se ___ variației fluxului magnetic.", c: ["opune"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Inducția magnetică", "Fluxul magnetic", "Inductanța", "T.e.m. de inducție"], dr: ["H", "V", "T", "Wb"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Perioada de rotație a unui proton în câmp magnetic omogen nu depinde de viteza lui (viteze mult mai mici decât c).", c: true },
        { text: "Permeabilitatea relativă a diamagneticilor este mai mare decât 1.", c: false },
        { text: "Un magnet aflat în repaus în interiorul unei bobine închise nu produce curent indus.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Forța Lorentz`, `Autoinducția`, `Feromagneticii`], dr: [`Se magnetizează puternic, ca fierul`, `Curbează traiectoria unei particule încărcate`, `T.e.m. apare când se schimbă curentul din aceeași bobină`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Fluxul magnetic prin fiecare dintre cele 100 de spire ale unei bobine crește uniform de la 2 la 8&nbsp;mWb în 0,03&nbsp;s. Rezistența circuitului este de 10&nbsp;Ω. Determină modulul t.e.m. de inducție și curentul indus.`, cer: [{ l: "|ℰ|", u: `V`, v: 20, p: 1.5 }, { l: "<i>I</i>", u: `A`, v: 2, p: 1.5 }],
      rez: { seDa: [`<i>N</i> = 100`, `Δ<i>Φ</i> = 8 − 2 = 6&nbsp;mWb`, `Δ<i>t</i> = 0,03&nbsp;s`, `<i>R</i> = 10&nbsp;Ω`], si: [`Δ<i>Φ</i> = 6·10<sup>−3</sup>&nbsp;Wb`], pasi: [`|ℰ| = <i>N</i>${fr("Δ<i>Φ</i>","Δ<i>t</i>")} = 100 × ${fr("6·10<sup>−3</sup>","0,03")} = 20&nbsp;V`, `<i>I</i> = ${fr("|ℰ|","<i>R</i>")} = ${fr("20","10")} = 2&nbsp;A`], r: `20&nbsp;V; 2&nbsp;A` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un conductor de 50&nbsp;cm, parcurs de un curent de 4&nbsp;A, se află într-un câmp magnetic omogen de 0,2&nbsp;T. Determină forța electromagnetică maximă și forța care acționează asupra conductorului când el face cu liniile de inducție unghiul de 30°.",
      cer: [{ l: q("Fmax"), u: "N", v: 0.4, p: 1.5 }, { l: q("Fem"), u: "N", v: 0.2, p: 1.5 }],
      rez: { seDa: [`${q("lcd")} = 50&nbsp;cm`, `${q("I")} = 4&nbsp;A`, `${q("B")} = 0,2&nbsp;T`, `${q("alfa")} = 30°`], si: [`${q("lcd")} = 0,5&nbsp;m`], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 4 × 0,5 × 0,2&nbsp;N = 0,4&nbsp;N`, `${q("Fem")} = ${q("Fmax")} sin 30° = 0,4 × 0,5&nbsp;N = 0,2&nbsp;N`], r: `${q("Fmax")} = 0,4&nbsp;N; ${q("Fem")} = 0,2&nbsp;N` } },
    { id: "e7", pct: 3, tip: "prob", text: "Un cadru pătrat cu latura de 10&nbsp;cm și rezistența de 0,01&nbsp;Ω se află într-un câmp de 10&nbsp;mT; planul cadrului face cu liniile câmpului unghiul de 30°. Determină fluxul magnetic prin cadru și sarcina care trece prin el la anularea câmpului.",
      cer: [{ l: q("Phi"), u: U(-5, "Wb"), v: 5, p: 1.5 }, { l: q("Dqi"), u: U(-3, "C"), v: 5, p: 1.5 }],
      rez: { seDa: ["a = 10&nbsp;cm", `${q("Rcirc")} = 0,01&nbsp;Ω`, `${q("B")} = 10&nbsp;mT`, "unghiul planului cu liniile: 30°"], si: [`${q("Ssp")} = 0,01&nbsp;m²; ${q("B")} = 0,01&nbsp;T`], pasi: ["α = 90° − 30° = 60°", `${q("Phi")} = ${q("B")}${q("Ssp")} cos α = 0,01 × 0,01 × 0,5&nbsp;Wb = ${s("5", -5, "Wb")}`, `${q("Dqi")} = ${fr(`|${q("DPhi")}|`, q("Rcirc"))} = ${fr(`5${p10(-5)}`, "0,01")}&nbsp;C = ${s("5", -3, "C")}`], r: `${q("Phi")} = ${s("5", -5, "Wb")}; ${q("Dqi")} = 5&nbsp;mC` } },
    { id: "e8", pct: 3, tip: "prob", text: `Un electron intră cu viteza de ${s("5", 7, "m/s")} perpendicular pe liniile unui câmp magnetic de 50&nbsp;mT. Determină forța Lorentz, raza traiectoriei și perioada de rotație.`,
      cer: [{ l: q("FLz"), u: U(-13, "N"), v: 4, p: 1 }, { l: q("rT"), u: U(-3, "m"), v: 5.6875, p: 1 }, { l: q("Trot"), u: U(-10, "s"), v: 7.147, p: 1 }],
      rez: { seDa: [`${q("vp")} = ${s("5", 7, "m/s")}`, `${q("B")} = 50&nbsp;mT`, `${q("m")} = ${MEL}`, `|${q("qp")}| = ${EL}`], si: [`${q("B")} = 0,05&nbsp;T`], pasi: [`${q("FLz")} = 1,6${p10(-19)} × 5${p10(7)} × 0,05&nbsp;N = ${s("4", -13, "N")}`, `${q("rT")} = ${fr(`9,1${p10(-31)} × 5${p10(7)}`, `1,6${p10(-19)} × 0,05`)}&nbsp;m ≈ ${s("5,69", -3, "m")}`, `${q("Trot")} = ${fr(`2π${q("m")}`, `|${q("qp")}|${q("B")}`)} = ${fr(`6,28 × 9,1${p10(-31)}`, `1,6${p10(-19)} × 0,05`)}&nbsp;s ≈ ${s("7,15", -10, "s")}`], r: `${s("4", -13, "N")}; ≈ 5,69&nbsp;mm; ≈ ${s("7,15", -10, "s")}` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c1-evaluare-u"] = {
  tip: "evaluare", cap: "c1", profil: "uman", titlu: "Evaluare sumativă · Capitolul 1 · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Polii magnetici de același nume se ___ .", c: ["resping"] },
        { text: "Unitatea inducției magnetice în SI se numește ___ .", c: ["tesla"] },
        { text: "Forța care acționează asupra unui conductor parcurs de curent aflat în câmp magnetic se numește forță ___ .", c: ["electromagnetică", "electromagnetica"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Forța electromagnetică", "Fluxul magnetic", "Inductanța", "Energia câmpului magnetic"], dr: ["H", "J", "N", "Wb"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "În jurul unui conductor parcurs de curent există câmp magnetic.", c: true },
        { text: "Forța Lorentz acționează și asupra unei particule încărcate aflate în repaus.", c: false },
        { text: "Curentul indus apare într-o bobină închisă oricând în interiorul ei se află un magnet.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Acul busolei`, `Motorul electric`, `Inducția electromagnetică`], dr: [`Curentul apare când se schimbă fluxul prin bobină`, `Se orientează în câmpul magnetic al Pământului`, `Forța electromagnetică rotește cadrul parcurs de curent`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Un proton (<i>q</i> = 1,6·10<sup>−19</sup>&nbsp;C) intră cu viteza de 2·10<sup>6</sup>&nbsp;m/s perpendicular pe liniile unui câmp magnetic de 0,5&nbsp;T. Determină forța Lorentz. Cât ar fi forța la o viteză de două ori mai mare?`, cer: [{ l: "<i>F</i><sub>1</sub>", u: `·10<sup>−13</sup>&nbsp;N`, v: 1.6, p: 1.5 }, { l: "<i>F</i><sub>2</sub>", u: `·10<sup>−13</sup>&nbsp;N`, v: 3.2, p: 1.5 }],
      rez: { seDa: [`<i>q</i> = 1,6·10<sup>−19</sup>&nbsp;C`, `<i>υ</i> = 2·10<sup>6</sup>&nbsp;m/s`, `<i>B</i> = 0,5&nbsp;T`], si: [`mărimile sunt în SI`], pasi: [`<i>F</i><sub>1</sub> = <i>qυB</i> = 1,6·10<sup>−19</sup> × 2·10<sup>6</sup> × 0,5 = 1,6·10<sup>−13</sup>&nbsp;N`, `<i>F</i><sub>2</sub> = 2<i>F</i><sub>1</sub> = 3,2·10<sup>−13</sup>&nbsp;N`], r: `1,6·10<sup>−13</sup>&nbsp;N; 3,2·10<sup>−13</sup>&nbsp;N` } },
    { id: "e6", pct: 3, tip: "prob", text: "Un conductor de 0,5&nbsp;m, parcurs de un curent de 5&nbsp;A, este așezat perpendicular pe liniile unui câmp magnetic de 0,2&nbsp;T. Determină forța electromagnetică. Ce forță ar acționa asupra conductorului, dacă el ar face cu liniile de inducție unghiul de 30°?",
      cer: [{ l: q("Fmax"), u: "N", v: 0.5, p: 1.5 }, { l: q("Fem"), u: "N", v: 0.25, p: 1.5 }],
      rez: { seDa: [`${q("lcd")} = 0,5&nbsp;m`, `${q("I")} = 5&nbsp;A`, `${q("B")} = 0,2&nbsp;T`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Fmax")} = ${q("I")}${q("lcd")}${q("B")} = 5 × 0,5 × 0,2&nbsp;N = 0,5&nbsp;N`, `${q("Fem")} = ${q("Fmax")} sin 30° = 0,5 × 0,5&nbsp;N = 0,25&nbsp;N`], r: `${q("Fmax")} = 0,5&nbsp;N; ${q("Fem")} = 0,25&nbsp;N` } },
    { id: "e7", pct: 3, tip: "prob", text: "O bobină cu 200 de spire, fiecare cu aria de 30&nbsp;cm², se află într-un câmp magnetic de 0,2&nbsp;T, perpendicular pe spire. Determină fluxul magnetic prin bobină și t.e.m. de inducție, dacă câmpul dispare uniform în 0,06&nbsp;s.",
      cer: [{ l: q("Phi"), u: "Wb", v: 0.12, p: 1.5 }, { l: `|${q("emfi")}|`, u: "V", v: 2, p: 1.5 }],
      rez: { seDa: [`${q("Ns")} = 200`, `${q("Ssp")} = 30&nbsp;cm²`, `${q("B")} = 0,2&nbsp;T`, `${q("Dt")} = 0,06&nbsp;s`], si: [`${q("Ssp")} = ${s("3", -3, "m²")}`], pasi: [`${q("Phi")} = ${q("Ns")}${q("B")}${q("Ssp")} = 200 × 0,2 × 3${p10(-3)}&nbsp;Wb = 0,12&nbsp;Wb`, `|${q("emfi")}| = ${fr(`|${q("DPhi")}|`, q("Dt"))} = ${fr("0,12", "0,06")}&nbsp;V = 2&nbsp;V`], r: `${q("Phi")} = 0,12&nbsp;Wb; |${q("emfi")}| = 2&nbsp;V` } },
    { id: "e8", pct: 3, tip: "prob", text: "Prin o bobină cu inductanța de 0,4&nbsp;H trece un curent de 2&nbsp;A. Determină energia câmpului magnetic al bobinei și t.e.m. de autoinducție, dacă la deschiderea circuitului curentul scade uniform la zero în 0,04&nbsp;s.",
      cer: [{ l: q("Wmag"), u: "J", v: 0.8, p: 1.5 }, { l: `|${q("emfa")}|`, u: "V", v: 20, p: 1.5 }],
      rez: { seDa: [`${q("Lind")} = 0,4&nbsp;H`, `${q("I")} = 2&nbsp;A`, `${q("Dt")} = 0,04&nbsp;s`], si: ["toate mărimile sunt în SI"], pasi: [`${q("Wmag")} = ${fr(`${q("Lind")}${q("I")}<sup>2</sup>`, "2")} = ${fr("0,4 × 4", "2")}&nbsp;J = 0,8&nbsp;J`, `|${q("emfa")}| = ${q("Lind")}${fr(`|${q("DI")}|`, q("Dt"))} = 0,4 × ${fr("2", "0,04")}&nbsp;V = 20&nbsp;V`], r: `${q("Wmag")} = 0,8&nbsp;J; |${q("emfa")}| = 20&nbsp;V` } }
  ]
};
})();
