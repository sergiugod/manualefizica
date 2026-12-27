/* Capitolul IV. Electrostatica (clasa a XI-a, profil real și profil umanist)
   Text, întrebări și probleme originale, redactate pe baza informației din manual (M. Marinciuc, S. Rusu, 2020).
   Marcajul profilului: real: true pe o temă, un bloc, o întrebare sau o problemă înseamnă „doar pentru profilul real”
   (în manual: *). Temele 4.8–4.10 sunt de extindere (e).
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr, rad = IX.rad;
const p10 = (e) => `·10<sup>${e < 0 ? "−" + -e : e}</sup>`;                 // ·10ⁿ
const s = (m, e, u) => `${m}${p10(e)}${u ? "&nbsp;" + u : ""}`;             // 8,85·10⁻¹² F/m
const U = (e, u) => `${p10(e)} ${u}`;                                        // unitatea unui răspuns cu putere
const KC = s("9", 9, "N·m²/C²"), EL = s("1,6", -19, "C"), EPS = s("8,85", -12, "F/m"), MEL = s("9,1", -31, "kg"), MPR = s("1,67", -27, "kg");
const pa = (x) => `(${x})<sup>2</sup>`;
const sb = (a, b) => `<i>${a}</i><sub>${b}</sub>`;

/* ===================== 4.1 ===================== */
T["4-1"] = {
  intro: "Fulgerul, scânteia care sare când atingi clanța după ce ai mers pe covor, praful care se lipește de ecran: toate au aceeași cauză, sarcinile electrice. Recapitulezi ce este sarcina electrică, afli de ce ea nu apare și nu dispare și cum se calculează forța cu care interacționează două sarcini.",
  invata: [
    { t: "fig", id: "foto-fulger", foto: "img/t41-fulger.webp", alt: "Un fulger ramificat coboară dintr-un nor întunecat pe un deal, noaptea", cap: "Fulgerul este o descărcare electrică uriașă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.0, y: 43.7, t: "Canalul fulgerului", d: "Aerul de aici se încălzește până la aproape 30&nbsp;000&nbsp;°C și luminează. El se dilată brusc, iar noi auzim tunetul.", k: ["can"] },
        { x: 67.0, y: 39.7, t: "Norul", d: "Cristalele de gheață și picăturile se ciocnesc și se electrizează. De obicei partea de jos a norului capătă sarcină negativă.", k: ["nor"] },
        { x: 41.7, y: 80.7, t: "Pământul", d: "Sub nor se adună, prin influență, sarcini pozitive. Un fulger transportă de obicei câțiva coulombi sau zeci de coulombi.", k: ["sol"] }
      ] },
    { t: "p", h: `Corpurile obișnuite sunt neutre: au tot atâția electroni câți protoni. Prin frecare, prin contact sau prin influență electronii pot trece de pe un corp pe altul. Corpul care a <b>primit</b> electroni capătă sarcină <b>negativă</b>, iar corpul care a <b>pierdut</b> electroni capătă sarcină <b>pozitivă</b>. Acest proces se numește <span class="gl" data-d="Procesul prin care un corp capătă sarcină electrică.">electrizare</span>.` },
    { t: "fig", id: "foto-ebonita", foto: "img/t41-ebonita.webp", alt: "Un baston negru de ebonită pe o blană gri, cu bucățele de hârtie lipite de capătul lui", cap: "Electrizarea prin frecare: bastonul de ebonită și blana (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.2, y: 42.3, t: "Bastonul de ebonită", d: "A primit electroni de la blană, deci are sarcină negativă.", k: ["bas"] },
        { x: 24.6, y: 68.8, t: "Blana", d: "A pierdut electroni, deci are sarcină pozitivă, egală în modul cu sarcina bastonului.", k: ["bl"] },
        { x: 67.3, y: 60.2, t: "Bucățelele de hârtie", d: "Sunt neutre, dar bastonul deplasează puțin sarcinile din moleculele lor. Partea apropiată devine pozitivă și este atrasă.", k: ["har"] }
      ] },
    { t: "def", titlu: "Sarcina electrică", h: `<p><b>Sarcina electrică</b> ${q("q")} este mărimea fizică ce caracterizează proprietatea particulelor și a corpurilor de a interacționa electric. Unitatea ei în SI este <b>coulombul</b> (C).</p><p>Sarcina este <b>discretă</b>: orice sarcină este un multiplu întreg al <b>sarcinii elementare</b> ${q("e")} = ${EL}, sarcina protonului (pozitivă) sau a electronului (negativă).</p>` },
    { t: "fbox", titlu: "sarcinii unui corp", f: `${q("q")} = ${q("Ne")} · ${q("e")}`, q: ["q", "Ne", "e"], forme: { Ne: `${q("Ne")} = ${fr(`|${q("q")}|`, q("e"))}` }, nota: `${q("Ne")} este numărul de electroni primiți sau pierduți de corp.` },
    { t: "fig", id: "foto-electroscop", foto: "img/t41-electroscop.webp", alt: "Un electroscop cu bilă de alamă și două foițe metalice depărtate într-o cutie rotundă cu geam", cap: "Electroscopul arată dacă un corp este electrizat (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 56.5, y: 11.9, t: "Bila", d: "Când o atingem cu un corp electrizat, primește o parte din sarcina lui.", k: ["bila"] },
        { x: 56.0, y: 29.4, t: "Inelul izolator", d: "Nu lasă sarcina să treacă de pe tijă pe cutia metalică.", k: ["izo"] },
        { x: 50.0, y: 62.2, t: "Foițele", d: "Primesc sarcini de același semn și se resping. Cu cât sarcina este mai mare, cu atât se depărtează mai mult.", k: ["foi"] },
        { x: 62.5, y: 55.6, t: "Cutia", d: "Apără foițele de curenții de aer.", k: ["cutie"] }
      ] },
    { t: "p", h: `Când electrizăm un corp, nu „fabricăm” sarcină: o mutăm de pe un corp pe altul. Bastonul de ebonită frecat de blană capătă sarcină negativă, iar blana capătă o sarcină pozitivă exact de același modul. Un sistem de corpuri se numește <span class="gl" data-d="Sistem în care nu intră și din care nu ies particule încărcate.">izolat electric</span> dacă în el nu intră și din el nu ies particule încărcate.` },
    { t: "def", titlu: "Legea conservării sarcinii electrice", h: `<p>Într-un sistem izolat electric, <b>suma algebrică a sarcinilor rămâne constantă</b>, oricare ar fi procesele din interiorul sistemului:</p><p style="text-align:center">${q("q1")} + ${q("q2")} + … + ${sb("q", "n")} = const.</p>` },
    { t: "sim", nume: "contact" },
    { t: "fig", id: "foto-scanteie", foto: "img/t41-scanteie.webp", alt: "O scânteie violetă sare între vârful unei chei și o clanță metalică", cap: "Scânteia dintre o cheie și clanță (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 22.3, y: 52.9, t: "Cheia", d: "Când mergi pe covor, corpul tău se electrizează. Dacă atingi clanța mai întâi cu o cheie, scânteia sare de pe metal și nu o simți în deget.", k: ["ch"] },
        { x: 49.1, y: 31.7, t: "Scânteia", d: "Aerul devine conductor când câmpul electric ajunge la circa 3 milioane de volți pe metru.", k: ["sc"] },
        { x: 67.0, y: 39.7, t: "Clanța", d: "Este din metal. Prin ea sarcina se împrăștie, iar corpul tău se descarcă.", k: ["cl"] }
      ] },
    { t: "stop", q: "Două sfere metalice identice au sarcinile +8&nbsp;nC și −2&nbsp;nC. Ce sarcină are fiecare după ce le atingem una de alta și le depărtăm?",
      opt: ["+5&nbsp;nC", "+3&nbsp;nC", "+6&nbsp;nC", "−3&nbsp;nC"], c: 1,
      ex: "Suma sarcinilor se păstrează: +8 − 2 = +6&nbsp;nC. Sferele sunt identice, deci sarcina se împarte egal: câte +3&nbsp;nC.",
      indiciu: "Adună sarcinile cu semnele lor și împarte suma la două." },
    { t: "fig", id: "foto-sarcini", foto: "img/t41-fond.webp", alt: "Sarcinile de același semn se resping, sarcinile de semne opuse se atrag", cap: "Interacțiunea sarcinilor electrice. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.2, y: 53.6, t: "Același semn", d: "Două sarcini pozitive sau două sarcini negative se resping: fiecare forță este orientată de la cealaltă sarcină.", k: ["resp"] },
        { x: 75.1, y: 79.4, t: "Semne opuse", d: "Sarcina pozitivă și cea negativă se atrag: forțele sunt orientate una spre alta, egale în modul și aplicate unor corpuri diferite.", k: ["atr"] }
      ] },
    { t: "def", titlu: "Legea lui Coulomb", h: `<p>Două sarcini <b>punctiforme</b> aflate în repaus interacționează cu o forță direct proporțională cu produsul modulelor sarcinilor și invers proporțională cu pătratul distanței dintre ele. Forța este orientată pe dreapta care unește sarcinile.</p><p>Sarcina este punctiformă dacă dimensiunile corpului sunt mici în comparație cu distanța până la celelalte corpuri încărcate.</p>` },
    { t: "fig", id: "foto-balanta", foto: "img/t41-balanta.webp", alt: "Un cilindru de sticlă cu un tub înalt deasupra; înăuntru, o tijă orizontală cu o bilă atârnă de un fir", cap: "Balanța de torsiune cu care Coulomb a măsurat forța electrică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 44.6, y: 9.3, t: "Capul de torsiune", d: "Se rotește și răsucește firul cu un unghi cunoscut.", k: ["cap"] },
        { x: 53.1, y: 33.1, t: "Firul", d: "Este foarte subțire. Când tija se rotește, el se răsucește, iar din unghiul de răsucire se află forța.", k: ["fir"] },
        { x: 47.6, y: 70.1, t: "Tija cu bila mobilă", d: "Bila electrizată este respinsă și rotește tija. La celălalt capăt se află o contragreutate.", k: ["mob"] },
        { x: 59.5, y: 70.1, t: "Bila fixă", d: "Are o sarcină de același semn. Coulomb a schimbat distanța dintre bile și a văzut că forța scade cu pătratul distanței.", k: ["fix"] },
        { x: 38.7, y: 74.1, t: "Scala", d: "Pe ea se citește unghiul cu care s-a rotit tija.", k: ["sca"] }
      ] },
    { t: "ist", img: "img/savant-coulomb.webp", sursa: "Portret după un tablou de Hippolyte Lecomte", titlu: "Charles Augustin de Coulomb (1736–1806)", h: "Inginer și fizician francez. În 1785 a măsurat cu o balanță de torsiune construită de el forțele de interacțiune dintre bile electrizate și a stabilit legea care îi poartă numele. Unitatea sarcinii electrice se numește coulomb în onoarea lui." },
    { t: "fbox", titlu: "legii lui Coulomb", f: `${q("F")} = ${q("kc")} · ${fr(`|${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["F", "kc", "q1", "q2", "epsr", "r"],
      forme: { r: `${q("r")} = ${rad(fr(`${q("kc")} · |${q("q1")}| · |${q("q2")}|`, `${q("epsr")} · ${q("F")}`))}`, q1: `|${q("q1")}| = ${fr(`${q("epsr")} · ${q("F")} · ${q("r")}<sup>2</sup>`, `${q("kc")} · |${q("q2")}|`)}` },
      nota: `${q("kc")} = ${fr("1", `4π${q("eps0")}`)} = ${KC}, unde ${q("eps0")} = ${EPS} este constanta electrică. În vid și, practic, în aer ${q("epsr")} = 1.` },
    { t: "p", h: `<b>Permitivitatea relativă</b> ${q("epsr")} arată de câte ori forța de interacțiune a sarcinilor într-un mediu este mai mică decât în vid: ${q("epsr")} = ${fr(q("F0"), q("F"))}. Pentru petrol ${q("epsr")} ≈ 2,1, pentru sticlă 6–10, pentru apă 81.` },
    { t: "sim", nume: "coulomb" },
    { t: "p", h: `Dacă asupra unei sarcini acționează mai multe sarcini, fiecare acționează asupra ei ca și cum celelalte n-ar exista. Forța rezultantă este <b>suma vectorială</b> a forțelor: ${q("F")} = ${sb("F", "1")} + ${sb("F", "2")} + … Acesta este <b>principiul suprapunerii</b> (superpoziției) forțelor.` },
    { t: "fig", id: "foto-suprapunere", foto: "img/t41-fond.webp", alt: "Asupra sarcinii q0 acționează două forțe; rezultanta lor se află cu regula paralelogramului", cap: "Forța rezultantă se află cu regula paralelogramului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19.3, y: 66.1, t: `Sarcina pozitivă ${q("q1")}`, d: "Ea respinge sarcina pozitivă q₀, deci forța F₁ este orientată de la q₁ spre q₀ și mai departe.", k: ["q1", "f1"] },
        { x: 80.7, y: 66.1, t: `Sarcina negativă ${q("q2")}`, d: "Ea atrage sarcina pozitivă q₀, deci forța F₂ este orientată de la q₀ spre q₂.", k: ["q2", "f2"] },
        { x: 47.6, y: 23.8, t: `Sarcina ${q("q0")}`, d: "Ambele forțe sunt aplicate în punctul în care se află această sarcină.", k: ["q0"] },
        { x: 67.0, y: 33.1, t: "Rezultanta", d: "Este diagonala paralelogramului construit pe vectorii F₁ și F₂. Aici sarcinile q₁ și q₂ au modulele egale și sunt la aceeași distanță de q₀, deci rezultanta este paralelă cu dreapta q₁q₂.", k: ["rez"] }
      ] },
    { t: "exemplu", enunt: "Pe o dreaptă se află sarcina q₁ = +4&nbsp;nC, la 10&nbsp;cm de ea sarcina q₂ = −2&nbsp;nC, iar la încă 10&nbsp;cm, după q₂, sarcina q₀ = +1&nbsp;nC. Determină forța rezultantă care acționează asupra sarcinii q₀ (în vid).",
      seDa: [`${q("q1")} = +4&nbsp;nC`, `${q("q2")} = −2&nbsp;nC`, `${q("q0")} = +1&nbsp;nC`, `${sb("r", "1")} = 20&nbsp;cm; ${sb("r", "2")} = 10&nbsp;cm`], si: [`${q("q1")} = ${s("4", -9, "C")}; |${q("q2")}| = ${s("2", -9, "C")}; ${q("q0")} = ${s("1", -9, "C")}`, `${sb("r", "1")} = 0,2&nbsp;m; ${sb("r", "2")} = 0,1&nbsp;m`],
      pasi: [`${sb("F", "1")} = ${q("kc")}${fr(`${q("q1")}${q("q0")}`, `${sb("r", "1")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`4${p10(-9)} × 1${p10(-9)}`, "0,2<sup>2</sup>")}&nbsp;N = ${s("9", -7, "N")}, respingere: orientată de la A spre C`,
        `${sb("F", "2")} = ${q("kc")}${fr(`|${q("q2")}|${q("q0")}`, `${sb("r", "2")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-9)} × 1${p10(-9)}`, "0,1<sup>2</sup>")}&nbsp;N = ${s("1,8", -6, "N")}, atracție: orientată de la C spre B`,
        `Forțele au sensuri opuse: ${q("F")} = ${sb("F", "2")} − ${sb("F", "1")} = ${s("1,8", -6, "N")} − ${s("0,9", -6, "N")} = ${s("9", -7, "N")}`], r: `${q("F")} = ${s("9", -7, "N")}, orientată spre sarcina q₂` },
    { t: "ext", titlu: "Pentru curioși", h: `În atomul de hidrogen electronul se află la aproximativ ${s("5,3", -11, "m")} de proton. Forța electrică dintre ei este de circa ${s("8", -8, "N")}, de aproximativ 10<sup>39</sup> de ori mai mare decât atracția lor gravitațională. De aceea forțele electrice țin laolaltă atomii și moleculele, iar forțele gravitaționale domină abia în lumea corpurilor cerești, care sunt practic neutre.` },
    { t: "ret", titlu: "Reține", h: `<p>Sarcina este discretă: ${q("q")} = ${q("Ne")}${q("e")}, cu ${q("e")} = ${EL}. Într-un sistem izolat suma algebrică a sarcinilor este constantă.</p><p>Legea lui Coulomb: ${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}. Forțele mai multor sarcini se adună vectorial.</p>` },
    { t: "marimi", lista: ["q", "Ne", "e", "F", "q1", "q2", "kc", "eps0", "epsr", "r"] },
    { t: "concepte", lista: ["sarcina electrică", "sarcina elementară", "electrizare", "sistem izolat electric", "legea conservării sarcinii electrice", "legea lui Coulomb", "sarcină punctiformă", "permitivitatea relativă", "principiul suprapunerii"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Un corp neutru a pierdut 1000 de electroni. Ce sarcină are acum?", opt: ["Negativă", "Pozitivă", "Rămâne neutru", "Nu se poate spune"], c: 1, ex: "A rămas cu mai mulți protoni decât electroni, deci sarcina lui este pozitivă: +1000e." },
    { id: "q2", tip: "af", text: "La frecarea bastonului de ebonită de blană se creează sarcini electrice noi.", c: false, ex: "Fals. Electronii trec de pe blană pe baston; suma sarcinilor rămâne zero." },
    { id: "q3", tip: "unic", text: "Care dintre sarcinile de mai jos nu poate avea un corp?", opt: [s("3,2", -19, "C"), s("8", -19, "C"), s("2,4", -19, "C"), s("4,8", -19, "C")], c: 2, ex: `2,4${p10(-19)} C : 1,6${p10(-19)} C = 1,5, care nu este un număr întreg.` },
    { id: "q4", tip: "unic", text: "Distanța dintre două sarcini punctiforme a crescut de 3 ori. Cum s-a schimbat forța de interacțiune?", opt: ["A scăzut de 3 ori", "A scăzut de 9 ori", "A crescut de 9 ori", "Nu s-a schimbat"], c: 1, ex: "Forța este invers proporțională cu pătratul distanței: 3² = 9." },
    { id: "q5", tip: "mult", text: "De ce depinde modulul forței de interacțiune a două sarcini punctiforme?", opt: ["De modulele sarcinilor", "De distanța dintre ele", "De mediul în care se află", "De masele corpurilor"], c: [0, 1, 2], ex: "F = k|q₁||q₂|/(εr r²); masa nu intră în formulă." },
    { id: "q6", tip: "comp", text: `Constanta din legea lui Coulomb în SI: ${q("kc")} = ___ ${p10(9)} N·m²/C².`, num: true, c: [9], ex: `${q("kc")} = ${KC}.` },
    { id: "q7", tip: "unic", text: "Două sarcini au fost scufundate în petrol (εr = 2,1), la aceeași distanță. Cum s-a schimbat forța de interacțiune?", opt: ["A crescut de 2,1 ori", "A scăzut de 2,1 ori", "A scăzut de 4,41 ori", "Nu s-a schimbat"], c: 1, ex: "În mediu forța este de εr ori mai mică decât în vid." },
    { id: "q8", tip: "af", text: "Asupra unei sarcini acționează două forțe egale în modul și opuse ca sens. Forța rezultantă este nulă.", c: true, ex: "Adevărat. Forțele se adună vectorial, iar doi vectori egali și opuși dau suma zero." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei în SI.", st: ["Sarcina electrică", "Constanta electrică ε₀", "Permitivitatea relativă εr", "Forța de interacțiune"], dr: ["N", "C", "mărime adimensională", "F/m"], c: [1, 3, 2, 0], ex: "[q] = C; [ε₀] = F/m = C²/(N·m²); εr nu are unitate; [F] = N." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `O picătură de ulei are sarcina de −4,8&nbsp;nC. Câți electroni are picătura în plus?`,
      cer: [{ l: q("Ne"), u: U(10, ""), v: 3 }], indiciu: "Împarte modulul sarcinii la sarcina elementară.",
      rez: { seDa: [`${q("q")} = −4,8&nbsp;nC`, `${q("e")} = ${EL}`], si: [`|${q("q")}| = ${s("4,8", -9, "C")}`], pasi: [`${q("Ne")} = ${fr(`|${q("q")}|`, q("e"))} = ${fr(`4,8${p10(-9)}&nbsp;C`, `1,6${p10(-19)}&nbsp;C`)} = ${s("3", 10)}`], r: `${q("Ne")} = ${s("3", 10)} electroni` } },
    { id: "p2", nivel: 1, text: "Două sarcini punctiforme de 4&nbsp;nC și 6&nbsp;nC se află în vid la 3&nbsp;cm una de alta. Determină forța de interacțiune.",
      cer: [{ l: q("F"), u: U(-4, "N"), v: 2.4 }], indiciu: "Transformă nanocoulombii în coulombi și centimetrii în metri.",
      rez: { seDa: [`${q("q1")} = 4&nbsp;nC`, `${q("q2")} = 6&nbsp;nC`, `${q("r")} = 3&nbsp;cm`], si: [`${q("q1")} = ${s("4", -9, "C")}`, `${q("q2")} = ${s("6", -9, "C")}`, `${q("r")} = ${s("3", -2, "m")}`], pasi: [`${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`4${p10(-9)} × 6${p10(-9)}`, pa(`3${p10(-2)}`))}&nbsp;N = ${s("2,4", -4, "N")}`], r: `${q("F")} = ${s("2,4", -4, "N")}` } },
    { id: "p3", nivel: 2, text: "Două bile metalice identice, cu sarcinile +7,2&nbsp;μC și −4,8&nbsp;μC, sunt puse în contact și apoi depărtate. Ce sarcină are fiecare bilă după contact și câți electroni au trecut de pe o bilă pe alta?",
      cer: [{ l: `${q("q")}′`, u: U(-6, "C"), v: 1.2 }, { l: q("Ne"), u: U(13, ""), v: 3.75 }], indiciu: "Suma sarcinilor se păstrează și se împarte egal. Electronii au trecut pe bila pozitivă și i-au micșorat sarcina.",
      rez: { seDa: [`${q("q1")} = +7,2&nbsp;μC`, `${q("q2")} = −4,8&nbsp;μC`], si: [`${q("q1")} = ${s("7,2", -6, "C")}; ${q("q2")} = −${s("4,8", -6, "C")}`], pasi: [`${q("q")}′ = ${fr(`${q("q1")} + ${q("q2")}`, "2")} = ${fr("7,2 − 4,8", "2")}&nbsp;μC = +1,2&nbsp;μC`, `Sarcina primei bile a scăzut cu 7,2 − 1,2 = 6&nbsp;μC, deci ea a primit electroni: ${q("Ne")} = ${fr(`6${p10(-6)}&nbsp;C`, `1,6${p10(-19)}&nbsp;C`)} = ${s("3,75", 13)}`], r: `${q("q")}′ = +1,2&nbsp;μC; ${q("Ne")} = ${s("3,75", 13)}` } },
    { id: "p4", nivel: 2, text: "Două sarcini interacționează în apă (εr = 81) la distanța de 3&nbsp;cm. La ce distanță trebuie să se afle în vid, ca forța de interacțiune să fie aceeași?",
      cer: [{ l: sb("r", "0"), u: "m", v: 0.27 }], indiciu: "Egalează cele două expresii ale forței: εr r² = r₀².",
      rez: { seDa: [`${q("r")} = 3&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("r")} = 0,03&nbsp;m`], pasi: [`${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${sb("r", "0")}<sup>2</sup>`)} ⇒ ${sb("r", "0")} = ${q("r")}${rad(q("epsr"))}`, `${sb("r", "0")} = 0,03&nbsp;m × ${rad("81")} = 0,03&nbsp;m × 9 = 0,27&nbsp;m`], r: `${sb("r", "0")} = 0,27&nbsp;m = 27&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Două sarcini punctiforme interacționează cu forța de 1,2&nbsp;mN. Una dintre sarcini a fost mărită de 5 ori, iar distanța dintre ele a fost mărită de 2 ori. Care este noua forță de interacțiune?",
      cer: [{ l: `${q("F")}′`, u: U(-3, "N"), v: 1.5 }], indiciu: "Forța crește de 5 ori din cauza sarcinii și scade de 2² = 4 ori din cauza distanței.",
      rez: { seDa: [`${q("F")} = 1,2&nbsp;mN`, `${q("q1")}′ = 5${q("q1")}`, `${q("r")}′ = 2${q("r")}`], si: [`${q("F")} = ${s("1,2", -3, "N")}`], pasi: [`${q("F")}′ = ${q("kc")}${fr(`5|${q("q1")}||${q("q2")}|`, `(2${q("r")})<sup>2</sup>`)} = ${fr("5", "4")}${q("F")}`, `${q("F")}′ = 1,25 × 1,2&nbsp;mN = 1,5&nbsp;mN`], r: `${q("F")}′ = ${s("1,5", -3, "N")}` } },
    { id: "p6", nivel: 3, text: "Sarcina q₁ = +4&nbsp;nC se află în punctul A, sarcina q₂ = −2&nbsp;nC în punctul B, la 10&nbsp;cm de A, iar sarcina q₀ = +1&nbsp;nC în punctul C, pe prelungirea segmentului AB, la 10&nbsp;cm de B. Determină modulul forței rezultante care acționează asupra sarcinii q₀ și spune spre ce punct este orientată.",
      cer: [{ l: q("F"), u: U(-7, "N"), v: 9 }], indiciu: "Calculează separat cele două forțe; ele sunt pe aceeași dreaptă, dar au sensuri opuse.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC; ${q("q2")} = −2&nbsp;nC; ${q("q0")} = +1&nbsp;nC`, "AC = 20&nbsp;cm; BC = 10&nbsp;cm"], si: ["AC = 0,2&nbsp;m; BC = 0,1&nbsp;m"], pasi: [`${sb("F", "1")} = 9${p10(9)} × ${fr(`4${p10(-9)} × ${p10(-9).slice(1)}`, "0,2<sup>2</sup>")}&nbsp;N = ${s("9", -7, "N")} (respingere, de la A)`, `${sb("F", "2")} = 9${p10(9)} × ${fr(`2${p10(-9)} × ${p10(-9).slice(1)}`, "0,1<sup>2</sup>")}&nbsp;N = ${s("1,8", -6, "N")} (atracție, spre B)`, `${q("F")} = ${sb("F", "2")} − ${sb("F", "1")} = ${s("9", -7, "N")}`], r: `${q("F")} = ${s("9", -7, "N")}, orientată spre punctul B` } }
  ]
};

/* ===================== 4.2 ===================== */
T["4-2"] = {
  intro: "Două sarcini se atrag sau se resping fără să se atingă, chiar și în vid. Afli prin ce se transmite această interacțiune, cum caracterizăm câmpul electrostatic într-un punct și cum îl reprezentăm cu linii de câmp.",
  invata: [
    { t: "p", h: `Interacțiunea sarcinilor se transmite prin <span class="gl" data-d="Formă a materiei prin care interacționează sarcinile electrice aflate în repaus.">câmpul electrostatic</span>. Orice sarcină electrică creează în jurul ei un câmp electric, iar acest câmp acționează asupra oricărei alte sarcini aduse în el. Câmpul sarcinilor aflate în repaus nu se schimbă în timp și se numește <b>electrostatic</b>.` },
    { t: "fig", id: "foto-generator", foto: "img/t42-generator.webp", alt: "O sferă metalică mare din care sar scântei violete spre o bilă metalică mai mică", cap: "Generatorul Van de Graaff creează un câmp electric foarte puternic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.8, y: 19.8, t: "Sfera mare", d: "Adună pe suprafața ei o sarcină mare. În jurul sferei apare un câmp electric intens.", k: ["sf"] },
        { x: 34.7, y: 63.5, t: "Banda", d: "Se mișcă fără oprire și duce sarcini electrice în sus, spre sferă.", k: ["cur"] },
        { x: 53.6, y: 22.5, t: "Scânteia", d: "Apare acolo unde câmpul ajunge la circa 3 milioane de volți pe metru și aerul devine conductor.", k: ["sc"] },
        { x: 65.6, y: 43.7, t: "Bila mică", d: "Este legată la pământ. Prin ea sarcina se scurge în pământ.", k: ["bi"] }
      ] },
    { t: "p", h: `Ca să cercetăm câmpul, aducem în punctul ales o <b>sarcină de probă</b> ${q("q0")}: o sarcină pozitivă atât de mică, încât nu schimbă câmpul studiat. Experiența arată că forța care acționează asupra ei este proporțională cu ${q("q0")}. Raportul lor nu depinde de sarcina de probă, ci doar de câmp și de punctul ales.` },
    { t: "def", titlu: "Intensitatea câmpului electrostatic", h: `<p><b>Intensitatea câmpului</b> ${q("E")} într-un punct este mărimea fizică vectorială egală cu raportul dintre forța care acționează asupra sarcinii de probă pozitive aflate în acel punct și această sarcină.</p><p>Vectorul ${q("E")} are direcția și sensul forței care acționează asupra sarcinii <b>pozitive</b>. Unitatea în SI: N/C, egală cu V/m.</p>` },
    { t: "fbox", titlu: "intensității câmpului", f: `${q("E")} = ${fr(q("F"), q("q0"))}`, q: ["E", "F", "q0"], forme: { F: `${q("F")} = ${q("q0")} · ${q("E")}` }, nota: "Asupra unei sarcini negative forța este orientată în sens opus vectorului E." },
    { t: "fbox", titlu: "câmpului sarcinii punctiforme", f: `${q("E")} = ${q("kc")} · ${fr(`|${q("Q")}|`, `${q("epsr")} · ${q("r")}<sup>2</sup>`)}`, q: ["E", "kc", "Q", "epsr", "r"], forme: { r: `${q("r")} = ${rad(fr(`${q("kc")}|${q("Q")}|`, `${q("epsr")}${q("E")}`))}` } },
    { t: "fig", id: "foto-intensitate", foto: "img/t41-fond.webp", alt: "Vectorul E este orientat de la sarcina pozitivă și spre sarcina negativă", cap: "Orientarea vectorului intensității câmpului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.2, y: 35.7, t: "Sarcina pozitivă", d: "Creează un câmp ale cărui vectori E sunt orientați de la ea.", k: ["poz"] },
        { x: 27.5, y: 58.2, t: "Punctul A", d: "Aici am aduce sarcina de probă pozitivă; ea ar fi respinsă de +Q, deci E este orientat de la sarcină.", k: ["a", "ea"] },
        { x: 91.8, y: 35.7, t: "Sarcina negativă", d: "Creează un câmp ale cărui vectori E sunt orientați spre ea: sarcina de probă pozitivă este atrasă.", k: ["neg", "b"] }
      ] },
    { t: "stop", q: "Distanța de la o sarcină punctiformă până la un punct s-a mărit de 2 ori. Cum s-a schimbat intensitatea câmpului în acel punct?",
      opt: ["A scăzut de 2 ori", "A scăzut de 4 ori", "A crescut de 4 ori", "Nu s-a schimbat"], c: 1,
      ex: "E = k|Q|/(εr r²): intensitatea este invers proporțională cu pătratul distanței.", indiciu: "În formulă distanța este la pătrat, la numitor." },
    { t: "fig", id: "foto-panglici", foto: "img/t42-panglici.webp", alt: "O sferă metalică pe un suport, cu multe panglici de hârtie întinse în toate direcțiile", cap: "Panglicile de hârtie se așază de-a lungul liniilor de câmp (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 58.8, y: 22.5, t: "Panglicile", d: "Au primit sarcini de același semn, se resping și se îndepărtează una de alta. Ele arată direcția câmpului în jurul sferei.", k: ["pa"] },
        { x: 50.1, y: 39.7, t: "Sfera", d: "Este electrizată. Câmpul ei este orientat pe direcția razelor, ca al unei sarcini punctiforme.", k: ["sf"] },
        { x: 50.0, y: 68.8, t: "Suportul", d: "Este izolator și nu lasă sarcina să se scurgă în masă.", k: ["su"] }
      ] },
    { t: "def", titlu: "Principiul suprapunerii câmpurilor", h: `<p>Intensitatea câmpului creat de mai multe sarcini într-un punct este egală cu <b>suma vectorială</b> a intensităților câmpurilor create de fiecare sarcină în acel punct: ${q("E")} = ${sb("E", "1")} + ${sb("E", "2")} + … + ${sb("E", "n")}.</p>` },
    { t: "p", h: `Câmpul se reprezintă prin <b>linii de câmp</b>: curbe la care vectorul ${q("E")} este tangent în fiecare punct. Liniile pornesc de la sarcinile pozitive și se termină pe cele negative (sau la infinit), nu se intersectează, iar acolo unde sunt mai dese câmpul este mai intens.` },
    { t: "ist", img: "img/savant-faraday.webp", sursa: "Fotografie din secolul al XIX-lea", titlu: "Michael Faraday (1791–1867)", h: "Fizician și chimist englez. Fiu de fierar, a învățat singur din cărțile pe care le lega în atelier. A introdus noțiunile de câmp și de linii de câmp, a descoperit inducția electromagnetică și legile electrolizei. Unitatea capacității electrice, <b>faradul</b>, îi poartă numele." },
    { t: "fig", id: "foto-campE", foto: "img/t41-fond.webp", alt: "Liniile de câmp ale unei sarcini pozitive, ale unei sarcini negative, ale unei perechi de sarcini opuse și dintre două plăci", cap: "Liniile câmpului electrostatic pentru câteva distribuții de sarcini. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 44.6, y: 9.3, t: "O sarcină pozitivă", d: "Liniile sunt radiale și pleacă de la sarcină.", k: ["p"] },
        { x: 95.2, y: 9.3, t: "O sarcină negativă", d: "Liniile sunt radiale și intră în sarcină.", k: ["n"] },
        { x: 44.6, y: 56.9, t: "Două sarcini de semne opuse", d: "Liniile pleacă de la sarcina pozitivă și se termină pe cea negativă.", k: ["d"] },
        { x: 96.0, y: 58.2, t: "Două plăci încărcate opus", d: "Între ele liniile sunt paralele și la distanțe egale: câmpul este omogen, E are aceeași valoare și același sens în toate punctele.", k: ["pl"] }
      ] },
    { t: "fig", id: "foto-seminte", foto: "img/t42-seminte.webp", alt: "Semințe mici într-un vas rotund cu ulei, așezate în linii drepte în jurul unui electrod metalic", cap: "Semințe în ulei: spectrul câmpului unei sarcini (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 49.9, t: "Electrodul", d: "Este legat la o sursă de tensiune înaltă și are rolul unei sarcini punctiforme.", k: ["el"] },
        { x: 63.2, y: 39.7, t: "Semințele", d: "În câmp, capetele lor se încarcă cu sarcini opuse. De aceea fiecare sămânță se rotește de-a lungul liniei de câmp.", k: ["sem"] },
        { x: 35.0, y: 74.1, t: "Uleiul", d: "Este izolator. În el semințele se pot roti ușor.", k: ["ul"] }
      ] },
    { t: "fig", id: "foto-semintePl", foto: "img/t42-semintePl.webp", alt: "Semințe într-un vas dreptunghiular cu ulei; între două bare metalice ele stau în linii paralele", cap: "Semințe în ulei: câmpul dintre doi electrozi paraleli (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.0, y: 32.5, t: "Electrozii", d: "Sunt încărcați cu sarcini egale și de semne opuse.", k: ["el"] },
        { x: 50.0, y: 50.0, t: "Mijlocul", d: "Liniile sunt paralele: aici câmpul este omogen.", k: ["mij"] },
        { x: 18.6, y: 50.0, t: "Marginile", d: "Aici liniile se curbează, deci câmpul nu mai este omogen.", k: ["mar"] }
      ] },
    { t: "sim", nume: "campE" },
    { t: "p", h: `<b>Câmpul omogen.</b> Între două plăci paralele, încărcate cu sarcini egale și de semne opuse, departe de marginile lor, câmpul are aceeași intensitate și același sens în toate punctele. Un astfel de câmp se numește <span class="gl" data-d="Câmp în care vectorul intensității este același în toate punctele.">omogen</span>; liniile lui sunt drepte paralele, aflate la distanțe egale.` },
    { t: "fig", id: "foto-placi", foto: "img/t42-placi.webp", alt: "Două plăci metalice paralele pe suporturi transparente; între ele sunt desenate săgeți egale, de la placa pozitivă la cea negativă", cap: "Câmpul omogen dintre două plăci încărcate (vectorii sunt desenați peste imagine). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.0, y: 15.9, t: "Placa pozitivă", d: "De la ea pornesc liniile de câmp.", k: ["st"] },
        { x: 64.7, y: 15.9, t: "Placa negativă", d: "Pe ea se termină liniile de câmp. Sarcina ei este egală în modul cu a plăcii pozitive.", k: ["dr"] },
        { x: 50.0, y: 43.7, t: "Câmpul omogen", d: "Vectorul E are aceeași lungime și același sens în toate punctele dintre plăci.", k: ["om"] },
        { x: 50.0, y: 71.4, t: "Marginile", d: "În afara plăcilor și lângă marginile lor câmpul slăbește, iar liniile se curbează.", k: ["mg"] }
      ] },
    { t: "p", h: `<b>Analogia cu câmpul gravitațional.</b> <table class="tab"><tr><th></th><th>Câmpul gravitațional</th><th>Câmpul electrostatic</th></tr><tr><td>Sursa</td><td>masa ${q("M")}</td><td>sarcina ${q("Q")}</td></tr><tr><td>Intensitatea</td><td>Γ = F/m</td><td>E = F/q₀</td></tr><tr><td>Corp punctiform</td><td>Γ = γM/r²</td><td>E = k|Q|/r²</td></tr><tr><td>Interacțiunea</td><td>doar atracție</td><td>atracție și respingere</td></tr></table>` },
    { t: "fig", id: "foto-filtru", foto: "img/t42-filtru.webp", alt: "O uzină cu două coșuri: din stânga iese fum negru, din dreapta aproape nimic", cap: "Câmpul electric curăță fumul: filtrul electrostatic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 35.7, y: 18.5, t: "Fără filtru", d: "Fumul duce în aer funingine și praf.", k: ["fara"] },
        { x: 63.2, y: 55.6, t: "Cu filtru", d: "Filtrul electrostatic reține peste 99&nbsp;% din particulele de praf.", k: ["cu"] },
        { x: 49.1, y: 84.7, t: "Cum funcționează", d: "În filtru, un câmp puternic încarcă particulele de praf, apoi le atrage pe plăci metalice. De acolo praful este scuturat și adunat.", k: ["fi"] }
      ] },
    { t: "exemplu", enunt: "Două sarcini punctiforme, de +7,2&nbsp;nC și −5&nbsp;nC, se află în aer la 8&nbsp;cm una de alta. În ce punct al dreptei care le unește intensitatea câmpului este nulă?",
      seDa: [`${q("q1")} = +7,2&nbsp;nC`, `${q("q2")} = −5&nbsp;nC`, "AB = 8&nbsp;cm"], si: ["AB = 0,08&nbsp;m"],
      pasi: ["Între sarcini câmpurile au același sens (de la + spre −), deci nu se pot anula. Ele se anulează în afara segmentului, mai aproape de sarcina cu modulul mai mic, adică dincolo de sarcina −5&nbsp;nC.",
        `Notăm cu ${q("r")} distanța de la −5&nbsp;nC: ${q("kc")}${fr("7,2", `(0,08 + ${q("r")})<sup>2</sup>`)} = ${q("kc")}${fr("5", `${q("r")}<sup>2</sup>`)} ⇒ ${fr(`0,08 + ${q("r")}`, q("r"))} = ${rad("1,44")} = 1,2`,
        `0,08 + ${q("r")} = 1,2${q("r")} ⇒ ${q("r")} = ${fr("0,08", "0,2")}&nbsp;m = 0,4&nbsp;m`], r: "la 40&nbsp;cm de sarcina −5&nbsp;nC, de partea opusă sarcinii +7,2&nbsp;nC" },
    { t: "ret", titlu: "Reține", h: `<p>${q("E")} = ${fr(q("F"), q("q0"))}, în N/C (V/m); ${q("F")} = ${q("q0")}${q("E")}. Sarcina punctiformă: ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}.</p><p>Vectorul E pleacă de la sarcinile pozitive și intră în cele negative. Câmpurile mai multor sarcini se adună vectorial. Între plăci încărcate opus câmpul este omogen.</p>` },
    { t: "marimi", lista: ["E", "F", "q0", "Q", "kc", "epsr", "r"] },
    { t: "concepte", lista: ["câmpul electrostatic", "sarcina de probă", "intensitatea câmpului", "linii de câmp", "câmp omogen", "principiul suprapunerii câmpurilor"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Cum este orientat vectorul intensității câmpului creat de o sarcină negativă?", opt: ["De la sarcină", "Spre sarcină", "Perpendicular pe dreapta care trece prin sarcină", "Depinde de sarcina de probă"], c: 1, ex: "Sarcina de probă pozitivă este atrasă de sarcina negativă, deci E este orientat spre ea." },
    { id: "q2", tip: "af", text: "Intensitatea câmpului într-un punct depinde de mărimea sarcinii de probă aduse în acel punct.", c: false, ex: "Fals. Forța este proporțională cu q₀, iar raportul F/q₀ depinde doar de câmp." },
    { id: "q3", tip: "unic", text: "Asupra unui electron aflat într-un câmp electric omogen orientat vertical în sus acționează o forță orientată:", opt: ["vertical în sus", "vertical în jos", "orizontal", "forța este nulă"], c: 1, ex: "Sarcina electronului este negativă, deci forța F = qE are sensul opus lui E." },
    { id: "q4", tip: "mult", text: "Care afirmații despre liniile câmpului electrostatic sunt adevărate?", opt: ["Pornesc de la sarcinile pozitive", "Se pot intersecta", "Sunt mai dese acolo unde câmpul este mai intens", "În câmpul omogen sunt drepte paralele"], c: [0, 2, 3], ex: "Liniile nu se intersectează: într-un punct E are o singură direcție." },
    { id: "q5", tip: "comp", text: "Unitatea intensității câmpului electric, N/C, este egală cu ___ /m.", c: ["V"], ex: "1 N/C = 1 V/m." },
    { id: "q6", tip: "unic", text: "Sarcina care creează câmpul a fost mărită de 3 ori. Cum s-a schimbat intensitatea câmpului într-un punct dat?", opt: ["A crescut de 3 ori", "A crescut de 9 ori", "A scăzut de 3 ori", "Nu s-a schimbat"], c: 0, ex: "E este direct proporțională cu |Q|." },
    { id: "q7", tip: "af", text: "În mijlocul segmentului care unește două sarcini egale și de același semn intensitatea câmpului este nulă.", c: true, ex: "Adevărat. Vectorii au module egale și sensuri opuse." },
    { id: "q8", tip: "unic", text: "Ce reprezintă câmpul omogen?", opt: ["Câmpul unei sarcini punctiforme", "Un câmp cu același vector E în toate punctele", "Un câmp fără linii", "Câmpul din interiorul unei sarcini"], c: 1, ex: "Liniile lui sunt drepte paralele aflate la aceeași distanță una de alta." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea gravitațională cu analogul ei electric.", st: ["Masa M", "Intensitatea Γ = F/m", "Constanta γ", "Forța de atracție universală"], dr: ["Forța lui Coulomb", "Sarcina Q", "Constanta k", "Intensitatea E = F/q₀"], c: [1, 3, 2, 0], ex: "Formulele au aceeași formă; diferența este că sarcinile pot și să se respingă." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Asupra unei sarcini de 1,5&nbsp;μC, aflate într-un punct al câmpului, acționează forța de 6&nbsp;mN. Determină intensitatea câmpului în acest punct și forța care ar acționa în același punct asupra unei sarcini de 3,5&nbsp;μC.",
      cer: [{ l: q("E"), u: "N/C", v: 4000 }, { l: `${q("F")}′`, u: U(-3, "N"), v: 14 }], indiciu: "E = F/q, apoi F′ = q′E.",
      rez: { seDa: [`${q("q")} = 1,5&nbsp;μC`, `${q("F")} = 6&nbsp;mN`, `${q("q")}′ = 3,5&nbsp;μC`], si: [`${q("q")} = ${s("1,5", -6, "C")}; ${q("F")} = ${s("6", -3, "N")}; ${q("q")}′ = ${s("3,5", -6, "C")}`], pasi: [`${q("E")} = ${fr(q("F"), q("q"))} = ${fr(`6${p10(-3)}&nbsp;N`, `1,5${p10(-6)}&nbsp;C`)} = 4000&nbsp;N/C`, `${q("F")}′ = ${q("q")}′${q("E")} = 3,5${p10(-6)} × 4000&nbsp;N = ${s("1,4", -2, "N")}`], r: `${q("E")} = 4000&nbsp;N/C; ${q("F")}′ = 14&nbsp;mN` } },
    { id: "p2", nivel: 1, text: "Determină intensitatea câmpului creat în vid de o sarcină punctiformă de 20&nbsp;nC la distanța de 30&nbsp;cm de ea.",
      cer: [{ l: q("E"), u: "N/C", v: 2000 }], indiciu: "Aplică formula câmpului sarcinii punctiforme.",
      rez: { seDa: [`${q("Q")} = 20&nbsp;nC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("Q")} = ${s("2", -8, "C")}; ${q("r")} = 0,3&nbsp;m`], pasi: [`${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,3<sup>2</sup>")}&nbsp;N/C = 2000&nbsp;N/C`], r: `${q("E")} = 2000&nbsp;N/C` } },
    { id: "p3", nivel: 2, text: "La distanța de 15&nbsp;cm de o sarcină punctiformă intensitatea câmpului este de 400&nbsp;N/C. Care este intensitatea la distanța de 12&nbsp;cm de sarcină?",
      cer: [{ l: `${q("E")}′`, u: "N/C", v: 625 }], indiciu: "Fă raportul intensităților: E′/E = (r/r′)².",
      rez: { seDa: [`${q("E")} = 400&nbsp;N/C`, `${q("r")} = 15&nbsp;cm`, `${q("r")}′ = 12&nbsp;cm`], si: ["raportul distanțelor nu cere transformare"], pasi: [`${fr(`${q("E")}′`, q("E"))} = ${fr(`${q("r")}<sup>2</sup>`, `${q("r")}′<sup>2</sup>`)} = ${pa(fr("15", "12"))} = 1,5625`, `${q("E")}′ = 400 × 1,5625&nbsp;N/C = 625&nbsp;N/C`], r: `${q("E")}′ = 625&nbsp;N/C` } },
    { id: "p4", nivel: 2, text: `O picătură de apă cu masa de ${s("2", -12, "kg")} plutește în aer într-un câmp electric omogen orientat vertical în sus, cu intensitatea de 140&nbsp;N/C. Ce sarcină are picătura și câți electroni îi lipsesc? (g = 9,8&nbsp;N/kg)`,
      cer: [{ l: q("q"), u: U(-13, "C"), v: 1.4 }, { l: q("Ne"), u: U(5, ""), v: 8.75 }], indiciu: "Picătura plutește: forța electrică echilibrează greutatea, qE = mg.",
      rez: { seDa: [`${q("m")} = ${s("2", -12, "kg")}`, `${q("E")} = 140&nbsp;N/C`, "g = 9,8&nbsp;N/kg"], si: ["datele sunt în SI"], pasi: ["Forța electrică este orientată în sus, ca E, deci sarcina picăturii este pozitivă.", `${q("q")}${q("E")} = ${q("m")}g ⇒ ${q("q")} = ${fr(`${q("m")}g`, q("E"))} = ${fr(`2${p10(-12)} × 9,8`, "140")}&nbsp;C = ${s("1,4", -13, "C")}`, `${q("Ne")} = ${fr(q("q"), q("e"))} = ${fr(`1,4${p10(-13)}`, `1,6${p10(-19)}`)} = ${s("8,75", 5)}`], r: `${q("q")} = +${s("1,4", -13, "C")}; lipsesc ${s("8,75", 5)} electroni` } },
    { id: "p5", nivel: 3, text: "Două sarcini punctiforme, de +7,2&nbsp;nC și −5&nbsp;nC, se află în aer la distanța de 8&nbsp;cm. La ce distanță de sarcina negativă intensitatea câmpului rezultant este nulă?",
      cer: [{ l: q("r"), u: "m", v: 0.4 }], indiciu: "Punctul este în afara segmentului, mai aproape de sarcina cu modulul mai mic.",
      rez: { seDa: [`${q("q1")} = 7,2&nbsp;nC`, `|${q("q2")}| = 5&nbsp;nC`, "d = 8&nbsp;cm"], si: ["d = 0,08&nbsp;m"], pasi: [`${fr("7,2", `(0,08 + ${q("r")})<sup>2</sup>`)} = ${fr("5", `${q("r")}<sup>2</sup>`)} ⇒ ${fr(`0,08 + ${q("r")}`, q("r"))} = 1,2`, `${q("r")} = ${fr("0,08", "0,2")}&nbsp;m = 0,4&nbsp;m`], r: `${q("r")} = 0,4&nbsp;m, de partea opusă sarcinii pozitive` } },
    { id: "p6", nivel: 3, text: "În două vârfuri ale unui triunghi echilateral cu latura de 6&nbsp;cm se află sarcinile +20&nbsp;nC și −20&nbsp;nC. Determină intensitatea câmpului în al treilea vârf (în aer).",
      cer: [{ l: q("E"), u: U(4, "N/C"), v: 5 }], indiciu: "Fiecare sarcină creează aceeași intensitate; vectorii fac între ei un unghi de 120°.",
      rez: { seDa: [`|${q("q1")}| = |${q("q2")}| = 20&nbsp;nC`, "a = 6&nbsp;cm"], si: [`|${q("q")}| = ${s("2", -8, "C")}; a = 0,06&nbsp;m`], pasi: [`${sb("E", "1")} = ${sb("E", "2")} = ${q("kc")}${fr(`|${q("q")}|`, "a<sup>2</sup>")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,06<sup>2</sup>")}&nbsp;N/C = ${s("5", 4, "N/C")}`, "Vectorul de la sarcina pozitivă pleacă de la ea, cel al sarcinii negative este orientat spre ea; unghiul dintre ei este de 120°.", `${q("E")} = 2${sb("E", "1")}cos 60° = ${sb("E", "1")} = ${s("5", 4, "N/C")}, paralel cu latura care unește sarcinile, orientat de la + spre −`], r: `${q("E")} = ${s("5", 4, "N/C")}` } }
  ]
};

/* ===================== 4.3 ===================== */
T["4-3"] = {
  intro: "Câmpul electric pune în mișcare electronii din fire și accelerează particulele în acceleratoare: el efectuează lucru. Afli de ce depinde acest lucru, ce sunt potențialul și tensiunea electrică și cum se leagă tensiunea de intensitatea câmpului.",
  invata: [
    { t: "fig", id: "foto-linie", foto: "img/t43-linie.webp", alt: "Stâlpi înalți de înaltă tensiune cu fire lungi peste dealuri verzi, la apus", cap: "O linie de înaltă tensiune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 37.7, t: "Firele", d: "Tensiunea dintre ele și pământ ajunge la sute de mii de volți.", k: ["cab"] },
        { x: 24.6, y: 24.5, t: "Izolatorii", d: "Sunt lanțuri de discuri din sticlă sau ceramică. Ei țin firele departe de stâlpul metalic.", k: ["izo"] },
        { x: 32.4, y: 7.9, t: "Stâlpul", d: "Este legat la pământ, deci are potențialul Pământului, luat de obicei egal cu zero.", k: ["st"] },
        { x: 44.6, y: 91.3, t: "Pământul", d: "Lângă un fir căzut potențialul se schimbă de la un punct la altul, iar între picioarele unui om poate apărea o tensiune periculoasă. Nu te apropia și sună la 112.", k: ["sol"] }
      ] },
    { t: "p", h: `Să deplasăm sarcina de probă pozitivă ${q("q0")} în câmpul omogen dintre două plăci, din punctul 1 în punctul 2. Asupra ei acționează forța constantă ${q("F")} = ${q("q0")}${q("E")}, iar lucrul acestei forțe depinde doar de deplasarea ${q("d")} măsurată <b>în lungul liniilor de câmp</b>: ${q("L")} = ${q("q0")}${q("E")}${q("d")}.` },
    { t: "fig", id: "foto-lucru", foto: "img/t41-fond.webp", alt: "Câmp omogen între două plăci; sarcina ajunge din punctul 1 în punctul 2 pe drumul drept sau pe cel frânt", cap: "Lucrul câmpului omogen nu depinde de drum. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 3.7, y: 46.3, t: "Plăcile încărcate", d: "Placa din stânga are sarcină pozitivă, cea din dreapta negativă; între ele câmpul este omogen.", k: ["placi"] },
        { x: 22.3, y: 26.5, t: "Vectorul E", d: "Liniile câmpului sunt orientate de la placa pozitivă spre cea negativă.", k: ["e"] },
        { x: 46.1, y: 43.7, t: "Două drumuri", d: "Pe drumul drept și pe cel frânt lucrul este același: pe porțiunea perpendiculară pe linii forța nu efectuează lucru.", k: ["drum"] },
        { x: 58.0, y: 88.9, t: "Deplasarea d", d: "Este proiecția deplasării pe direcția liniilor de câmp. Ea intră în formula L = q₀Ed.", k: ["d"] },
        { x: 76.6, y: 14.6, t: "Suprafețele cu același potențial", d: "Toate punctele aflate pe o dreaptă perpendiculară pe linii au același potențial.", k: ["ech"] }
      ] },
    { t: "def", titlu: "Câmpul potențial", h: `<p>Lucrul forțelor câmpului electrostatic <b>nu depinde de forma traiectoriei</b>, ci doar de poziția punctului inițial și a celui final. Pe orice traiectorie închisă lucrul este <b>nul</b>. Un câmp cu această proprietate se numește <b>potențial</b> (conservativ), ca și câmpul gravitațional.</p>` },
    { t: "fig", id: "foto-munte", foto: "img/t43-munte.webp", alt: "Un munte cu două poteci din vale spre vârf: una abruptă și alta în serpentine", cap: "Lucrul forței de greutate nu depinde nici el de drum (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 55.6, t: "Drumul abrupt", d: "Este scurt, dar greu de urcat.", k: ["dr"] },
        { x: 69.9, y: 58.2, t: "Serpentinele", d: "Drumul este mult mai lung, dar lucrul forței de greutate este același.", k: ["oc"] },
        { x: 22.3, y: 39.7, t: "Diferența de înălțime", d: "Lucrul depinde doar de ea: L = −mgh la urcare. În câmpul electric același rol îl are diferența de potențial.", k: ["h"] }
      ] },
    { t: "p", h: `Într-un câmp potențial sarcina are <b>energie potențială</b> ${q("Wp")}, iar lucrul câmpului este egal cu micșorarea ei: ${q("L")} = ${sb("W", "p1")} − ${sb("W", "p2")}. Energia potențială este proporțională cu ${q("q0")}, de aceea raportul ${q("Wp")}/${q("q0")} caracterizează doar câmpul din punctul dat.` },
    { t: "def", titlu: "Potențialul și tensiunea", h: `<p><b>Potențialul</b> ${q("phi")} al câmpului într-un punct este mărimea fizică scalară egală cu raportul dintre energia potențială a sarcinii de probă în acel punct și această sarcină. Unitatea în SI este <b>voltul</b>: 1&nbsp;V = 1&nbsp;J/C.</p><p><b>Tensiunea electrică</b> (diferența de potențial) dintre două puncte: ${q("U")} = ${q("phi1")} − ${q("phi2")}. Ea este egală cu lucrul câmpului la deplasarea unei sarcini de 1&nbsp;C între aceste puncte.</p>` },
    { t: "ist", img: "img/savant-volta.webp", sursa: "Portret de un autor necunoscut", titlu: "Alessandro Volta (1745–1827)", h: "Fizician italian, profesor la Pavia. În 1800 a construit prima sursă de curent continuu: o coloană din discuri de zinc și de cupru sau argint, despărțite de carton înmuiat în apă sărată. În cinstea lui unitatea tensiunii electrice se numește <b>volt</b>." },
    { t: "fig", id: "foto-baterii", foto: "img/t43-baterii.webp", alt: "O baterie cilindrică, o baterie dreptunghiulară și un acumulator auto pe o masă de lemn", cap: "Tensiunea dintre bornele câtorva surse (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 17.0, y: 45.0, t: "Bateria de 1,5&nbsp;V", d: "Când trece prin circuit o sarcină de 1&nbsp;C, câmpul electric efectuează un lucru de 1,5&nbsp;J.", k: ["a"] },
        { x: 32.4, y: 38.4, t: "Bateria de 9&nbsp;V", d: "Este formată din 6 elemente de câte 1,5&nbsp;V legate în serie. Pentru 1&nbsp;C lucrul este de 9&nbsp;J.", k: ["b"] },
        { x: 67.0, y: 39.7, t: "Acumulatorul auto", d: "Are circa 12&nbsp;V: 6 elemente de câte 2&nbsp;V. Este mult mai mare decât bateria de 9&nbsp;V pentru că poate da mult mai multă sarcină.", k: ["c"] }
      ] },
    { t: "fbox", titlu: "potențialului", f: `${q("phi")} = ${fr(q("Wp"), q("q0"))}`, q: ["phi", "Wp", "q0"], forme: { Wp: `${q("Wp")} = ${q("q0")} · ${q("phi")}` }, nota: "Valoarea potențialului depinde de alegerea punctului de referință (de potențial nul): de obicei Pământul sau un punct foarte îndepărtat." },
    { t: "fbox", titlu: "lucrului câmpului", f: `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")} · ${q("U")}`, q: ["L", "q0", "phi1", "phi2", "U"], forme: { U: `${q("U")} = ${fr(q("L"), q("q0"))}` }, nota: `Unitatea de energie din fizica atomică, electronvoltul: 1&nbsp;eV = ${s("1,6", -19, "J")}, lucrul câmpului la deplasarea electronului între puncte cu tensiunea de 1&nbsp;V.` },
    { t: "fig", id: "foto-accelerator", foto: "img/t43-accelerator.webp", alt: "Un tunel lung cu un șir de cavități de cupru lucios, țevi și cabluri", cap: "Câmpul electric accelerează particulele: accelerator liniar (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 59.5, t: "Cavitatea de cupru", d: "În ea există un câmp electric variabil. Particula primește energie la fiecare trecere.", k: ["cav"] },
        { x: 96.7, y: 66.1, t: "Tubul", d: "În interior este vid, ca particulele să nu se ciocnească cu moleculele aerului.", k: ["tub"] },
        { x: 35.7, y: 43.7, t: "Șirul de cavități", d: "Un electron accelerat la tensiunea de 1&nbsp;V primește energia de 1&nbsp;eV. După multe cavități energia ajunge la miliarde de electronvolți.", k: ["sir"] }
      ] },
    { t: "p", h: `Comparând ${q("L")} = ${q("q0")}${q("E")}${q("d")} cu ${q("L")} = ${q("q0")}${q("U")}, obținem legătura dintre intensitatea câmpului omogen și tensiune. De aici vine și unitatea V/m a intensității. Vectorul ${q("E")} este orientat în sensul <b>micșorării</b> potențialului.` },
    { t: "fbox", titlu: "legăturii dintre E și U (câmp omogen)", f: `${q("E")} = ${fr(q("U"), q("d"))}`, q: ["E", "U", "d"], forme: { U: `${q("U")} = ${q("E")} · ${q("d")}`, d: `${q("d")} = ${fr(q("U"), q("E"))}` } },
    { t: "sim", nume: "potential" },
    { t: "fig", id: "foto-voltmetru", foto: "img/t43-voltmetru.webp", alt: "Un multimetru digital cu două sonde, roșie și neagră, atinse de capetele unei baterii", cap: "Voltmetrul măsoară diferența de potențial dintre două puncte (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51.3, y: 13.0, t: "Ecranul", d: "Arată tensiunea dintre punctele atinse de sonde: φ₁ − φ₂.", k: ["ecr"] },
        { x: 63.2, y: 43.7, t: "Sonda roșie", d: "Atinge borna pozitivă, care are potențialul mai mare.", k: ["ro"] },
        { x: 84.1, y: 66.1, t: "Sonda neagră", d: "Atinge borna negativă, care are potențialul mai mic. Dacă schimbăm sondele între ele, pe ecran apare semnul minus.", k: ["ne"] },
        { x: 56.5, y: 80.7, t: "Bateria", d: "Voltmetrul se leagă în paralel cu ea, direct la cele două borne.", k: ["bat"] }
      ] },
    { t: "stop", q: "Între două plăci paralele, aflate la 5&nbsp;cm una de alta, tensiunea este de 100&nbsp;V. Care este intensitatea câmpului dintre ele?",
      opt: ["20&nbsp;V/m", "500&nbsp;V/m", "2000&nbsp;V/m", "5000&nbsp;V/m"], c: 2,
      ex: "E = U/d = 100&nbsp;V / 0,05&nbsp;m = 2000&nbsp;V/m.", indiciu: "Transformă centimetrii în metri." },
    { t: "p", h: `<b>Potențialul sarcinii punctiforme.</b> Dacă potențialul unui punct foarte îndepărtat este luat zero, potențialul câmpului creat de sarcina ${q("Q")} la distanța ${q("r")} este ${q("phi")} = ${q("kc")}${q("Q")}/(${q("epsr")}${q("r")}). Spre deosebire de intensitate, potențialul are <b>semn</b>: pozitiv lângă sarcinile pozitive și negativ lângă cele negative. Potențialul câmpului creat de mai multe sarcini este <b>suma algebrică</b> a potențialelor create de fiecare sarcină.` },
    { t: "fbox", titlu: "potențialului sarcinii punctiforme", f: `${q("phi")} = ${q("kc")} · ${fr(q("Q"), `${q("epsr")} · ${q("r")}`)}`, q: ["phi", "kc", "Q", "epsr", "r"], forme: { r: `${q("r")} = ${fr(`${q("kc")}${q("Q")}`, `${q("epsr")}${q("phi")}`)}` } },
    { t: "exemplu", enunt: "Sarcina de 2&nbsp;μC se deplasează în câmpul unei sarcini punctiforme de 10&nbsp;μC, din punctul aflat la 3&nbsp;cm de ea în punctul aflat la 9&nbsp;cm (în aer). Ce lucru efectuează câmpul?",
      seDa: [`${q("Q")} = 10&nbsp;μC`, `${q("q0")} = 2&nbsp;μC`, `${sb("r", "1")} = 3&nbsp;cm; ${sb("r", "2")} = 9&nbsp;cm`], si: [`${q("Q")} = ${s("1", -5, "C")}; ${q("q0")} = ${s("2", -6, "C")}`, `${sb("r", "1")} = 0,03&nbsp;m; ${sb("r", "2")} = 0,09&nbsp;m`],
      pasi: [`${q("phi1")} = ${q("kc")}${fr(q("Q"), sb("r", "1"))} = 9${p10(9)} × ${fr(`10<sup>−5</sup>`, "0,03")}&nbsp;V = ${s("3", 6, "V")}`, `${q("phi2")} = 9${p10(9)} × ${fr(`10<sup>−5</sup>`, "0,09")}&nbsp;V = ${s("1", 6, "V")}`, `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = 2${p10(-6)} × 2${p10(6)}&nbsp;J = 4&nbsp;J`], r: `${q("L")} = 4&nbsp;J: câmpul respinge sarcina și efectuează lucru pozitiv` },
    { t: "fig", id: "foto-pasari", foto: "img/t43-pasari.webp", alt: "Trei vrăbii stau una lângă alta pe un singur fir gros", cap: "Păsările pe fir: toate punctele atinse au aproape același potențial (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 36.2, y: 58.2, t: "Picioarele", d: "Sunt foarte aproape unul de altul, pe același fir. Tensiunea dintre ele este aproape zero, deci prin corp nu trece curent.", k: ["pic"] },
        { x: 84.1, y: 74.1, t: "Firul", d: "Este un conductor foarte bun, de aceea pe câțiva centimetri potențialul lui aproape că nu se schimbă.", k: ["fir"] },
        { x: 52.1, y: 14.6, t: "Pericolul", d: "Dacă pasărea atinge în același timp două fire sau firul și stâlpul, tensiunea este foarte mare și curentul o omoară.", k: ["per"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Pasărea care stă pe un fir de înaltă tensiune nu pățește nimic: toate punctele corpului ei au practic același potențial, deci tensiunea dintre picioare este aproape nulă și prin corp nu trece curent. Pericolul apare când corpul atinge simultan două puncte cu potențiale diferite, de exemplu firul și pământul." },
    { t: "ret", titlu: "Reține", h: `<p>Câmpul electrostatic este potențial: lucrul nu depinde de drum. ${q("phi")} = ${fr(q("Wp"), q("q0"))}, în volți; ${q("U")} = ${q("phi1")} − ${q("phi2")}; ${q("L")} = ${q("q0")}${q("U")}.</p><p>Câmp omogen: ${q("E")} = ${fr(q("U"), q("d"))}. Sarcina punctiformă: ${q("phi")} = ${q("kc")}${fr(q("Q"), `${q("epsr")}${q("r")}`)}; potențialele se adună algebric.</p>` },
    { t: "marimi", lista: ["L", "q0", "E", "d", "Wp", "phi", "phi1", "phi2", "U", "Q", "r"] },
    { t: "concepte", lista: ["câmp potențial", "energia potențială", "potențialul electric", "tensiunea electrică", "voltul", "electronvoltul", "punct de referință"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce lucru efectuează câmpul electrostatic la deplasarea unei sarcini pe o traiectorie închisă?", opt: ["Pozitiv", "Negativ", "Nul", "Depinde de forma traiectoriei"], c: 2, ex: "Câmpul este potențial: lucrul depinde doar de punctul inițial și de cel final, care aici coincid." },
    { id: "q2", tip: "comp", text: "Unitatea potențialului electric în SI este ___ .", c: ["voltul", "V", "volt"], ex: "1 V = 1 J/C." },
    { id: "q3", tip: "unic", text: "În ce sens este orientat vectorul E față de potențial?", opt: ["În sensul creșterii potențialului", "În sensul micșorării potențialului", "Perpendicular pe direcția de variație", "Nu există legătură"], c: 1, ex: "Liniile de câmp merg de la potențial mai mare spre potențial mai mic." },
    { id: "q4", tip: "af", text: "Potențialul unui punct, spre deosebire de tensiune, depinde de alegerea punctului de referință.", c: true, ex: "Adevărat. Tensiunea este diferența de potențial și nu depinde de această alegere." },
    { id: "q5", tip: "unic", text: "Un electron trece prin tensiunea de 1&nbsp;V. Ce energie capătă?", opt: ["1&nbsp;J", "1&nbsp;eV", "1,6&nbsp;eV", `${s("1,6", 19, "J")}`], c: 1, ex: `1&nbsp;eV = ${s("1,6", -19, "J")}.` },
    { id: "q6", tip: "mult", text: "Ce formule sunt corecte pentru câmpul omogen?", opt: ["L = q₀Ed", "E = U/d", "E = Ud", "U = φ₁ − φ₂"], c: [0, 1, 3], ex: "Tensiunea este U = Ed, deci E = U/d." },
    { id: "q7", tip: "unic", text: "Distanța de la o sarcină punctiformă a crescut de 2 ori. Cum s-a schimbat potențialul?", opt: ["A scăzut de 2 ori", "A scăzut de 4 ori", "A crescut de 2 ori", "Nu s-a schimbat"], c: 0, ex: "φ = kQ/(εr r) este invers proporțional cu distanța, nu cu pătratul ei." },
    { id: "q8", tip: "af", text: "În mijlocul segmentului care unește două sarcini egale în modul și de semne opuse potențialul este nul.", c: true, ex: "Adevărat. Potențialele se adună algebric: kq/r + k(−q)/r = 0. Intensitatea, însă, nu este nulă acolo." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei.", st: ["Potențialul φ", "Energia potențială Wp", "Intensitatea E", "Sarcina q"], dr: ["J", "V/m", "C", "V"], c: [3, 0, 1, 2], ex: "[φ] = V = J/C; [Wp] = J; [E] = V/m = N/C; [q] = C." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-un câmp omogen cu intensitatea de 500&nbsp;V/m două puncte se află la 10&nbsp;cm unul de altul, pe aceeași linie de câmp. Determină tensiunea dintre ele și lucrul câmpului la deplasarea unei sarcini de 2&nbsp;μC între aceste puncte.",
      cer: [{ l: q("U"), u: "V", v: 50 }, { l: q("L"), u: U(-4, "J"), v: 1 }], indiciu: "U = Ed, apoi L = qU.",
      rez: { seDa: [`${q("E")} = 500&nbsp;V/m`, `${q("d")} = 10&nbsp;cm`, `${q("q0")} = 2&nbsp;μC`], si: [`${q("d")} = 0,1&nbsp;m; ${q("q0")} = ${s("2", -6, "C")}`], pasi: [`${q("U")} = ${q("E")}${q("d")} = 500 × 0,1&nbsp;V = 50&nbsp;V`, `${q("L")} = ${q("q0")}${q("U")} = 2${p10(-6)} × 50&nbsp;J = ${s("1", -4, "J")}`], r: `${q("U")} = 50&nbsp;V; ${q("L")} = ${s("1", -4, "J")}` } },
    { id: "p2", nivel: 1, text: "Determină potențialul câmpului creat de o sarcină punctiformă de 5&nbsp;nC la distanța de 15&nbsp;cm de ea (în aer).",
      cer: [{ l: q("phi"), u: "V", v: 300 }], indiciu: "φ = kQ/r.",
      rez: { seDa: [`${q("Q")} = 5&nbsp;nC`, `${q("r")} = 15&nbsp;cm`], si: [`${q("Q")} = ${s("5", -9, "C")}; ${q("r")} = 0,15&nbsp;m`], pasi: [`${q("phi")} = ${q("kc")}${fr(q("Q"), q("r"))} = 9${p10(9)} × ${fr(`5${p10(-9)}`, "0,15")}&nbsp;V = 300&nbsp;V`], r: `${q("phi")} = 300&nbsp;V` } },
    { id: "p3", nivel: 2, text: "La deplasarea unei sarcini de 3,6&nbsp;mC din punctul A în punctul B câmpul a efectuat un lucru de 0,9&nbsp;J. Potențialul punctului B este de 180&nbsp;V. Determină tensiunea dintre puncte și potențialul punctului A.",
      cer: [{ l: q("U"), u: "V", v: 250 }, { l: sb("φ", "A"), u: "V", v: 430 }], indiciu: "U = L/q, iar φA = φB + U.",
      rez: { seDa: [`${q("q0")} = 3,6&nbsp;mC`, `${q("L")} = 0,9&nbsp;J`, `${sb("φ", "B")} = 180&nbsp;V`], si: [`${q("q0")} = ${s("3,6", -3, "C")}`], pasi: [`${q("U")} = ${fr(q("L"), q("q0"))} = ${fr("0,9&nbsp;J", `3,6${p10(-3)}&nbsp;C`)} = 250&nbsp;V`, `${sb("φ", "A")} = ${sb("φ", "B")} + ${q("U")} = 180&nbsp;V + 250&nbsp;V = 430&nbsp;V`], r: `${q("U")} = 250&nbsp;V; ${sb("φ", "A")} = 430&nbsp;V` } },
    { id: "p4", nivel: 2, text: `Un electron, aflat inițial în repaus, este accelerat de câmp între două puncte cu tensiunea de 100&nbsp;V. Ce viteză capătă? (m = ${MEL}, e = ${EL})`,
      cer: [{ l: q("v"), u: U(6, "m/s"), v: 5.93 }], indiciu: "Lucrul câmpului eU este egal cu energia cinetică mv²/2 a electronului.",
      rez: { seDa: [`${q("U")} = 100&nbsp;V`, `${q("m")} = ${MEL}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("e")}${q("U")} = ${fr(`${q("m")}${q("v")}<sup>2</sup>`, "2")} ⇒ ${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("m")))}`, `${q("v")} = ${rad(fr(`2 × 1,6${p10(-19)} × 100`, `9,1${p10(-31)}`))}&nbsp;m/s ≈ ${s("5,93", 6, "m/s")}`], r: `${q("v")} ≈ ${s("5,93", 6, "m/s")}` } },
    { id: "p5", nivel: 2, text: "La distanța de 10&nbsp;cm de o sarcină punctiformă potențialul este de 150&nbsp;V. Care este potențialul la distanța de 25&nbsp;cm de ea?",
      cer: [{ l: `${q("phi")}′`, u: "V", v: 60 }], indiciu: "Potențialul este invers proporțional cu distanța.",
      rez: { seDa: [`${q("phi")} = 150&nbsp;V`, `${q("r")} = 10&nbsp;cm`, `${q("r")}′ = 25&nbsp;cm`], si: ["raportul distanțelor nu cere transformare"], pasi: [`${fr(`${q("phi")}′`, q("phi"))} = ${fr(q("r"), `${q("r")}′`)} = ${fr("10", "25")} = 0,4`, `${q("phi")}′ = 0,4 × 150&nbsp;V = 60&nbsp;V`], r: `${q("phi")}′ = 60&nbsp;V` } },
    { id: "p6", nivel: 3, text: "În vârfurile unui pătrat cu latura de 15&nbsp;cm se află sarcinile q, 2q, 3q și 4q, unde q = 5&nbsp;nC. Determină potențialul câmpului în centrul pătratului (în aer).",
      cer: [{ l: q("phi"), u: U(3, "V"), v: 4.243 }], indiciu: "Toate sarcinile se află la aceeași distanță de centru, jumătate din diagonală: r = a/√2. Potențialele se adună algebric.",
      rez: { seDa: ["a = 15&nbsp;cm", "q = 5&nbsp;nC"], si: [`a = 0,15&nbsp;m; q = ${s("5", -9, "C")}`], pasi: [`${q("r")} = ${fr("a", "√2")} = ${fr("0,15", "1,414")}&nbsp;m ≈ 0,106&nbsp;m`, `${q("phi")} = ${q("kc")}${fr("q + 2q + 3q + 4q", q("r"))} = ${q("kc")}${fr("10q", q("r"))} = 9${p10(9)} × ${fr(`5${p10(-8)}`, "0,106")}&nbsp;V ≈ 4240&nbsp;V`], r: `${q("phi")} ≈ ${s("4,24", 3, "V")}` } }
  ]
};

/* ===================== 4.4* (profil real) ===================== */
T["4-4"] = {
  intro: "De ce stai în siguranță într-un automobil în timpul unei furtuni cu fulgere și de ce paratrăsnetul are vârf ascuțit? Afli cum se comportă un conductor într-un câmp electrostatic și unde se așază sarcinile pe el.",
  invata: [
    { t: "fig", id: "foto-auto", foto: "img/t44-auto.webp", alt: "Un automobil cu acoperiș metalic pe un drum ud, un fulger în depărtare", cap: "Un automobil în timpul furtunii (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 68.8, y: 39.7, t: "Fulgerul", d: "Este o descărcare electrică uriașă între nor și pământ.", k: ["f"] },
        { x: 52.1, y: 62.2, t: "Caroseria metalică", d: "Dacă fulgerul lovește mașina, curentul trece prin învelișul de metal, pe dinafară. Ține geamurile închise și nu atinge părțile metalice.", k: ["car"] },
        { x: 50.9, y: 74.9, t: "Anvelopele", d: "Nu ele te apără. Fulgerul a străbătut kilometri de aer, așa că sare ușor și peste cauciuc, până la pământ.", k: ["r"] }
      ] },
    { t: "p", h: `În metale o parte din electroni nu sunt legați de atomi: ei se mișcă liber prin tot volumul și formează așa-numitul <span class="gl" data-d="Totalitatea electronilor liberi dintr-un metal, care se mișcă haotic prin rețeaua cristalină.">gaz electronic</span>. Când metalul ajunge într-un câmp electric, asupra electronilor liberi acționează forțe, iar ei se deplasează în sens opus vectorului ${q("E")}.` },
    { t: "p", h: `Electronii se adună pe o parte a conductorului, iar pe partea opusă rămâne un surplus de sarcină pozitivă. Apariția sarcinilor pe suprafața unui conductor adus în câmp electric se numește <span class="gl" data-d="Apariția sarcinilor de semne opuse pe părțile unui conductor adus în câmp electric.">inducție electrostatică</span> (electrizare prin influență). Sarcinile induse creează propriul câmp, opus câmpului exterior. Deplasarea electronilor durează până când, în interiorul conductorului, câmpul rezultant devine nul.` },
    { t: "fig", id: "foto-conductor", foto: "img/t41-fond.webp", alt: "O sferă metalică între liniile unui câmp electric: sarcini negative pe stânga, pozitive pe dreapta, fără câmp în interior", cap: "Conductorul în câmpul electrostatic exterior. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 11.2, y: 25.1, t: "Câmpul exterior", d: "Liniile vin de la stânga spre dreapta. Ele se termină pe sarcinile negative induse și pornesc din nou de pe cele pozitive.", k: ["linii"] },
        { x: 35.0, y: 56.9, t: "Sarcinile negative induse", d: "Electronii liberi s-au deplasat spre partea din care vin liniile câmpului.", k: ["ind"] },
        { x: 65.0, y: 56.9, t: "Sarcinile pozitive induse", d: "Pe partea opusă au rămas atomi cu electroni lipsă.", k: ["ind"] },
        { x: 50.0, y: 39.7, t: "Interiorul conductorului", d: "Câmpul sarcinilor induse anulează exact câmpul exterior: în interior E = 0.", k: ["corp"] }
      ] },
    { t: "def", titlu: "Conductorul în echilibru electrostatic", h: `<ul><li>În interiorul conductorului intensitatea câmpului este <b>nulă</b>: ${q("E")} = 0.</li><li>Sarcina necompensată se află doar pe <b>suprafața exterioară</b> a conductorului.</li><li>Liniile de câmp sunt <b>perpendiculare</b> pe suprafața conductorului.</li><li>Toate punctele conductorului au <b>același potențial</b>: conductorul este un corp echipotențial.</li></ul>` },
    { t: "p", h: `De ce liniile sunt perpendiculare pe suprafață? Dacă vectorul ${q("E")} ar avea o componentă de-a lungul suprafeței, electronii liberi s-ar deplasa în lungul ei, iar echilibrul n-ar exista. Iar dacă ${q("E")} = 0 în interior, lucrul câmpului între oricare două puncte ale conductorului este nul, deci tensiunea dintre ele este zero.` },
    { t: "sim", nume: "conductor" },
    { t: "stop", q: "O sferă metalică goală pe dinăuntru are sarcina de 20&nbsp;nC. Cât este intensitatea câmpului în centrul ei?",
      opt: ["Zero", "Maximă, deoarece centrul este cel mai departe de suprafață", "Egală cu intensitatea de la suprafață", "Depinde de grosimea pereților"], c: 0,
      ex: "Sarcina se află pe suprafața exterioară, iar în interiorul conductorului, inclusiv în cavitate, câmpul este nul.", indiciu: "Unde se așază sarcina pe un conductor?" },
    { t: "p", h: `<b>Sfera încărcată.</b> Pentru o sferă conductoare de rază ${q("Rs")} cu sarcina ${q("q")}, în exterior câmpul și potențialul sunt ca ale unei sarcini punctiforme așezate în centru: ${q("E")} = ${q("kc")}${q("q")}/${q("r")}<sup>2</sup>, ${q("phi")} = ${q("kc")}${q("q")}/${q("r")}. În interior ${q("E")} = 0, iar potențialul este constant și egal cu potențialul suprafeței, ${q("kc")}${q("q")}/${q("Rs")}.` },
    { t: "p", h: `<b>Efectul vârfurilor.</b> Pe un conductor de formă neregulată sarcinile se adună mai mult în locurile cu curbura mare: pe vârfuri și pe muchii. Acolo câmpul de lângă suprafață este cel mai intens și poate ioniza aerul. Pe acest efect se bazează <b>paratrăsnetul</b>: vârful lui ascuțit „descarcă” treptat norul sau preia lovitura fulgerului și o conduce în pământ.` },
    { t: "fig", id: "foto-varf", foto: "img/t44-varf.webp", alt: "Un ac metalic ascuțit cu o lumină violetă la vârf și o bilă metalică netedă, într-un laborator întunecat", cap: "Lângă vârf câmpul este atât de intens, încât aerul luminează slab (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 25.1, t: "Lumina din vârf", d: "Aici câmpul este foarte intens și ionizează aerul. Fenomenul se numește descărcare corona.", k: ["vf"] },
        { x: 36.2, y: 68.8, t: "Acul", d: "Sarcinile se resping și se adună cel mai mult în locul cel mai ascuțit.", k: ["ac"] },
        { x: 72.2, y: 33.1, t: "Bila", d: "Suprafața ei este rotunjită peste tot, iar câmpul de lângă ea este mai slab: aerul nu luminează.", k: ["bila"] }
      ] },
    { t: "fig", id: "foto-paratrasnet", foto: "img/t44-paratrasnet.webp", alt: "O casă de cărămidă cu o tijă metalică ascuțită pe acoperiș și un conductor de cupru până în pământ", cap: "Paratrăsnetul unei case (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 36.8, y: 8.7, t: "Tija ascuțită", d: "Este punctul cel mai înalt al casei și preia lovitura fulgerului.", k: ["v"] },
        { x: 44.6, y: 28.3, t: "Conductorul gros", d: "Duce curentul pe lângă casă, nu prin ea. Este gros ca să nu se topească.", k: ["cond"] },
        { x: 51.3, y: 93.4, t: "Priza de pământ", d: "Capătul conductorului este îngropat adânc, ca sarcina să treacă în pământ.", k: ["p"] }
      ] },
    { t: "ist", img: "img/savant-franklin.webp", sursa: "Pictură de Joseph-Siffred Duplessis, circa 1785", titlu: "Benjamin Franklin (1706–1790)", h: "Savant și om politic american. A numit cele două feluri de sarcină „pozitivă” și „negativă” și a propus paratrăsnetul. În 1752 a arătat, cu ajutorul unui zmeu înălțat pe furtună, că norii de furtună sunt electrizați. <b>Nu repeta experimentul:</b> în 1753 fizicianul Georg Richmann a murit la Sankt Petersburg, lovit de fulger, când studia electricitatea furtunii." },
    { t: "fig", id: "foto-cusca", foto: "img/t44-cusca.webp", alt: "Un om stă liniștit într-o cușcă de plasă metalică, lovită din afară de scântei violete", cap: "Cușca lui Faraday într-un muzeu al științei (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 16.2, y: 38.4, t: "Sfera încărcată", d: "Are față de cușcă o tensiune de sute de mii de volți.", k: ["s"] },
        { x: 41.7, y: 31.7, t: "Scânteile", d: "Se opresc la plasă. Sarcina rămâne pe partea din afară a cuștii.", k: ["sc"] },
        { x: 71.4, y: 30.4, t: "Plasa metalică", d: "Nu trebuie să fie un perete plin: ajunge ca ochiurile plasei să fie mici.", k: ["cus"] },
        { x: 56.0, y: 59.5, t: "Omul din interior", d: "Este în siguranță, pentru că înăuntru câmpul este practic nul. Nu încerca acest experiment: îl fac numai specialiștii.", k: ["om"] }
      ] },
    { t: "exp", titlu: "Experiment: cușca lui Faraday", h: `<p>Învelește un telefon mobil în folie de aluminiu, fără găuri, și sună-l de pe alt telefon. Apelul nu ajunge: învelișul metalic nu lasă câmpul exterior să pătrundă înăuntru. Același rol îl are caroseria automobilului în timpul unei furtuni, plasa metalică din ușa cuptorului cu microunde sau împletitura metalică din cablurile de antenă. Acest efect se numește <b>ecranare electrostatică</b>.</p>` },
    { t: "fig", id: "foto-telefon", foto: "img/t44-telefon.webp", alt: "Un telefon învelit numai pe jumătate în folie de aluminiu, pe o masă de lemn", cap: "Telefonul învelit în folie de aluminiu (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 74.1, t: "Folia", d: "Este un înveliș metalic, adică o cușcă a lui Faraday foarte subțire.", k: ["fo"] },
        { x: 35.7, y: 43.7, t: "Partea descoperită", d: "Pe aici undele mai ajung la telefon. Pentru experiment trebuie să-l învelești complet, fără găuri.", k: ["li"] }
      ] },
    { t: "fig", id: "foto-cablu", foto: "img/t44-cablu.webp", alt: "Capătul unui cablu coaxial desfăcut în straturi: manta neagră, împletitură de cupru, izolator alb și miez de cupru", cap: "Cablul de antenă are ecran metalic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 81.1, y: 50.3, t: "Miezul de cupru", d: "Prin el trece semnalul.", k: ["mi"] },
        { x: 64.0, y: 50.3, t: "Izolatorul", d: "Ține miezul departe de ecran.", k: ["iz"] },
        { x: 45.4, y: 51.3, t: "Împletitura metalică", d: "Este ecranul: câmpurile din afară nu ajung la miez și semnalul rămâne curat.", k: ["ecr"] },
        { x: 17.1, y: 50.3, t: "Mantaua", d: "Este din plastic și apără cablul de apă și de zgârieturi.", k: ["ma"] }
      ] },
    { t: "exemplu", enunt: "O sferă metalică cu raza de 10&nbsp;cm are sarcina de 20&nbsp;nC. Determină intensitatea câmpului și potențialul în centrul sferei, la suprafața ei și la 30&nbsp;cm de centru (în aer).",
      seDa: [`${q("Rs")} = 10&nbsp;cm`, `${q("q")} = 20&nbsp;nC`, `${q("r")} = 30&nbsp;cm`], si: [`${q("Rs")} = 0,1&nbsp;m; ${q("q")} = ${s("2", -8, "C")}; ${q("r")} = 0,3&nbsp;m`],
      pasi: [`La suprafață: ${q("E")} = ${q("kc")}${fr(q("q"), `${q("Rs")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,1<sup>2</sup>")}&nbsp;V/m = 18 000&nbsp;V/m; ${q("phi")} = ${q("kc")}${fr(q("q"), q("Rs"))} = 1800&nbsp;V`,
        `În centru: ${q("E")} = 0, iar potențialul este egal cu cel al suprafeței: ${q("phi")} = 1800&nbsp;V`,
        `La 30&nbsp;cm: ${q("E")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,3<sup>2</sup>")}&nbsp;V/m = 2000&nbsp;V/m; ${q("phi")} = 9${p10(9)} × ${fr(`2${p10(-8)}`, "0,3")}&nbsp;V = 600&nbsp;V`], r: "centru: 0 și 1800&nbsp;V; suprafață: 18&nbsp;kV/m și 1800&nbsp;V; 30&nbsp;cm: 2&nbsp;kV/m și 600&nbsp;V" },
    { t: "ret", titlu: "Reține", h: `<p>În conductorul aflat în echilibru electrostatic: ${q("E")} = 0 în interior, sarcina este pe suprafața exterioară, liniile de câmp sunt perpendiculare pe suprafață, iar potențialul este același în toate punctele.</p><p>Sarcina se adună mai mult pe vârfuri. Un înveliș metalic ecranează câmpul electrostatic exterior.</p>` },
    { t: "marimi", lista: ["E", "phi", "q", "Rs", "r", "kc"] },
    { t: "concepte", lista: ["gaz electronic", "inducție electrostatică", "echilibru electrostatic", "corp echipotențial", "efectul vârfurilor", "paratrăsnet", "ecranare electrostatică", "cușca lui Faraday"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Unde se află sarcina necompensată a unui conductor aflat în echilibru electrostatic?", opt: ["Uniform în tot volumul", "Pe suprafața exterioară", "În centrul conductorului", "Doar pe suprafața interioară a cavităților"], c: 1, ex: "Sarcinile de același semn se resping și se depărtează cât pot: ajung pe suprafața exterioară." },
    { id: "q2", tip: "af", text: "În interiorul unui conductor încărcat aflat în echilibru câmpul electrostatic este nul.", c: true, ex: "Adevărat. Altfel electronii liberi s-ar deplasa și echilibrul n-ar exista." },
    { id: "q3", tip: "unic", text: "Cum sunt orientate liniile de câmp lângă suprafața unui conductor în echilibru?", opt: ["Paralel cu suprafața", "Perpendicular pe suprafață", "Sub un unghi de 45°", "Lângă conductor nu există linii de câmp"], c: 1, ex: "O componentă paralelă cu suprafața ar deplasa electronii în lungul ei." },
    { id: "q4", tip: "mult", text: "Care dintre dispozitive folosesc ecranarea electrostatică?", opt: ["Ușa cu plasă metalică a cuptorului cu microunde", "Împletitura metalică a cablului de antenă", "Caroseria automobilului în timpul furtunii", "Becul cu incandescență"], c: [0, 1, 2], ex: "Un înveliș metalic nu lasă câmpul electric exterior să pătrundă înăuntru." },
    { id: "q5", tip: "unic", text: "Unde este cea mai mare concentrația de sarcină pe un conductor de formă neregulată?", opt: ["Pe porțiunile plane", "În adâncituri", "Pe vârfuri și muchii", "Sarcina se repartizează mereu uniform"], c: 2, ex: "Pe vârfuri, unde curbura este mare: acesta este efectul vârfurilor." },
    { id: "q6", tip: "af", text: "Două puncte ale aceluiași conductor aflat în echilibru pot avea potențiale diferite.", c: false, ex: "Fals. Conductorul este un corp echipotențial: tensiunea dintre oricare două puncte ale lui este zero." },
    { id: "q7", tip: "comp", text: "Apariția sarcinilor pe suprafața unui conductor neutru adus în câmp electric se numește inducție ___ .", c: ["electrostatică", "electrostatica"], ex: "Sau electrizare prin influență." },
    { id: "q8", tip: "unic", text: "Cum este potențialul în interiorul unei sfere metalice încărcate?", opt: ["Nul", "Egal cu potențialul suprafeței", "Crește spre centru", "Scade spre centru"], c: 1, ex: "E = 0 în interior, deci lucrul câmpului este nul și potențialul nu se schimbă." },
    { id: "q9", tip: "unic", text: "În ce sens se deplasează electronii liberi ai unui conductor adus într-un câmp electric?", opt: ["În sensul vectorului E", "În sens opus vectorului E", "Perpendicular pe E", "Nu se deplasează"], c: 1, ex: "Sarcina electronului este negativă, deci forța qE este opusă lui E." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O sferă metalică cu raza de 5&nbsp;cm are sarcina de 10&nbsp;nC. Determină potențialul sferei (în aer).",
      cer: [{ l: q("phi"), u: "V", v: 1800 }], indiciu: "Potențialul suprafeței sferei este kq/R.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("q")} = 10&nbsp;nC`], si: [`${q("Rs")} = 0,05&nbsp;m; ${q("q")} = ${s("1", -8, "C")}`], pasi: [`${q("phi")} = ${q("kc")}${fr(q("q"), q("Rs"))} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0,05")}&nbsp;V = 1800&nbsp;V`], r: `${q("phi")} = 1800&nbsp;V` } },
    { id: "p2", nivel: 1, text: "Pentru sfera din problema precedentă (R = 5&nbsp;cm, q = 10&nbsp;nC) determină intensitatea câmpului în centrul sferei și lângă suprafața ei.",
      cer: [{ l: `${q("E")}<sub>centru</sub>`, u: "V/m", v: 0 }, { l: `${q("E")}<sub>suprafață</sub>`, u: U(4, "V/m"), v: 3.6 }], indiciu: "În interiorul conductorului câmpul este nul.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("q")} = 10&nbsp;nC`], si: [`${q("Rs")} = 0,05&nbsp;m; ${q("q")} = ${s("1", -8, "C")}`], pasi: ["În centru, ca în orice punct din interiorul conductorului, E = 0.", `La suprafață: ${q("E")} = ${q("kc")}${fr(q("q"), `${q("Rs")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0,05<sup>2</sup>")}&nbsp;V/m = ${s("3,6", 4, "V/m")}`], r: `0; ${s("3,6", 4, "V/m")}` } },
    { id: "p3", nivel: 2, text: "Potențialul unei sfere metalice cu raza de 20&nbsp;cm este de 9&nbsp;kV. Ce sarcină are sfera?",
      cer: [{ l: q("q"), u: U(-7, "C"), v: 2 }], indiciu: "Din φ = kq/R exprimă q.",
      rez: { seDa: [`${q("Rs")} = 20&nbsp;cm`, `${q("phi")} = 9&nbsp;kV`], si: [`${q("Rs")} = 0,2&nbsp;m; ${q("phi")} = 9000&nbsp;V`], pasi: [`${q("q")} = ${fr(`${q("phi")}${q("Rs")}`, q("kc"))} = ${fr("9000 × 0,2", `9${p10(9)}`)}&nbsp;C = ${s("2", -7, "C")}`], r: `${q("q")} = ${s("2", -7, "C")} = 0,2&nbsp;μC` } },
    { id: "p4", nivel: 2, text: "O sferă metalică cu raza de 10&nbsp;cm are sarcina de 4&nbsp;nC. Determină potențialul în punctul aflat la 5&nbsp;cm de centru și în punctul aflat la 40&nbsp;cm de centru.",
      cer: [{ l: q("phi1"), u: "V", v: 360 }, { l: q("phi2"), u: "V", v: 90 }], indiciu: "Primul punct este în interiorul sferei.",
      rez: { seDa: [`${q("Rs")} = 10&nbsp;cm`, `${q("q")} = 4&nbsp;nC`, `${sb("r", "1")} = 5&nbsp;cm; ${sb("r", "2")} = 40&nbsp;cm`], si: [`${q("Rs")} = 0,1&nbsp;m; ${q("q")} = ${s("4", -9, "C")}; ${sb("r", "2")} = 0,4&nbsp;m`], pasi: [`În interior potențialul este egal cu cel al suprafeței: ${q("phi1")} = ${q("kc")}${fr(q("q"), q("Rs"))} = ${fr("36", "0,1")}&nbsp;V = 360&nbsp;V`, `${q("phi2")} = ${q("kc")}${fr(q("q"), sb("r", "2"))} = ${fr("36", "0,4")}&nbsp;V = 90&nbsp;V`], r: "360&nbsp;V; 90&nbsp;V" } },
    { id: "p5", nivel: 3, text: `Aerul devine conductor (se străpunge) când intensitatea câmpului depășește ${s("3", 6, "V/m")}. Ce sarcină maximă poate primi o bilă metalică cu raza de 2&nbsp;cm aflată în aer și care este atunci potențialul ei?`,
      cer: [{ l: q("q"), u: U(-7, "C"), v: 1.333 }, { l: q("phi"), u: U(4, "V"), v: 6 }], indiciu: "Câmpul este maxim lângă suprafață: E = kq/R². Apoi φ = kq/R = ER.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("Rs")} = 2&nbsp;cm`], si: [`${q("Rs")} = 0,02&nbsp;m`], pasi: [`${q("q")} = ${fr(`${q("E")}${q("Rs")}<sup>2</sup>`, q("kc"))} = ${fr(`3${p10(6)} × 0,02<sup>2</sup>`, `9${p10(9)}`)}&nbsp;C ≈ ${s("1,33", -7, "C")}`, `${q("phi")} = ${q("E")}${q("Rs")} = 3${p10(6)} × 0,02&nbsp;V = ${s("6", 4, "V")}`], r: `${q("q")} ≈ ${s("1,33", -7, "C")}; ${q("phi")} = 60&nbsp;kV` } },
    { id: "p6", nivel: 3, text: "Două sfere metalice cu razele de 2&nbsp;cm și 6&nbsp;cm, aflate departe una de alta, sunt unite cu un fir conductor subțire. Sarcina lor totală este de 40&nbsp;nC. Cum se repartizează sarcina și care este potențialul sferelor?",
      cer: [{ l: q("q1"), u: U(-9, "C"), v: 10 }, { l: q("q2"), u: U(-9, "C"), v: 30 }, { l: q("phi"), u: "V", v: 4500 }], indiciu: "Sferele unite formează un singur conductor, deci au același potențial: q₁/R₁ = q₂/R₂.",
      rez: { seDa: [`${sb("R", "1")} = 2&nbsp;cm; ${sb("R", "2")} = 6&nbsp;cm`, `${q("q1")} + ${q("q2")} = 40&nbsp;nC`], si: [`${sb("R", "1")} = 0,02&nbsp;m`], pasi: [`${fr(q("q1"), sb("R", "1"))} = ${fr(q("q2"), sb("R", "2"))} ⇒ ${q("q2")} = 3${q("q1")}; ${q("q1")} + 3${q("q1")} = 40&nbsp;nC ⇒ ${q("q1")} = 10&nbsp;nC, ${q("q2")} = 30&nbsp;nC`, `${q("phi")} = ${q("kc")}${fr(q("q1"), sb("R", "1"))} = 9${p10(9)} × ${fr(`10<sup>−8</sup>`, "0,02")}&nbsp;V = 4500&nbsp;V`, "Sfera mică are sarcina mai mică, dar raportată la arie sarcina ei este de 3 ori mai densă: așa se explică efectul vârfurilor."], r: "10&nbsp;nC; 30&nbsp;nC; 4500&nbsp;V" } }
  ]
};

/* ===================== 4.5* (profil real) ===================== */
T["4-5"] = {
  intro: "Apa slăbește de 81 de ori interacțiunea a două sarcini, iar o foaie de hârtie între armăturile unui condensator îi mărește capacitatea. Afli ce se întâmplă în interiorul unui dielectric adus în câmp electric.",
  invata: [
    { t: "p", h: `<span class="gl" data-d="Substanță care practic nu conduce curentul electric: nu are particule încărcate libere.">Dielectricii</span> (izolatoarele) nu au particule încărcate libere: electronii sunt legați de atomii și moleculele lor. De aceea, într-un dielectric sarcinile nu se pot deplasa pe distanțe mari, dar se pot deplasa puțin în interiorul fiecărei molecule.` },
    { t: "fig", id: "foto-izolatori", foto: "img/t45-izolatori.webp", alt: "Trei izolatori mari de porțelan maro cu cabluri metalice prinse sus", cap: "Izolatori de porțelan într-o stație electrică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 70.7, y: 6.1, t: "Cablul", d: "Este conductor: are electroni liberi și se află la tensiune înaltă.", k: ["fir"] },
        { x: 50.0, y: 23.3, t: "Capul metalic", d: "Prinde cablul de izolator.", k: ["met"] },
        { x: 50.0, y: 66.1, t: "Porțelanul", d: "Este dielectric. Electronii lui sunt legați de atomi, de aceea curentul nu ajunge de la cablu la suport.", k: ["cor"] },
        { x: 63.7, y: 45.0, t: "Marginile late", d: "Lungesc drumul pe suprafață și țin uscată partea de dedesubt când plouă.", k: ["cor"] }
      ] },
    { t: "def", titlu: "Molecule polare și nepolare", h: `<p>În moleculele <b>nepolare</b> (H₂, O₂, N₂, CH₄) centrul sarcinilor pozitive coincide cu centrul sarcinilor negative. În câmp electric norul electronic se deplasează puțin în sens opus lui ${q("E")}, iar molecula devine un mic <b>dipol</b>.</p><p>Moleculele <b>polare</b> (H₂O, HCl, NH₃) sunt dipoli chiar și fără câmp: centrele sarcinilor lor nu coincid. Fără câmp dipolii sunt orientați haotic; în câmp ei se rotesc și se orientează în lungul liniilor.</p>` },
    { t: "fig", id: "foto-dielectric", foto: "img/t41-fond.webp", alt: "Molecule nepolare și polare, fără câmp și în câmp electric; pe fețele dielectricului dintre două plăci apar sarcini legate", cap: "Polarizarea moleculelor nepolare și orientarea moleculelor polare. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.8, y: 50.0, t: "Moleculă nepolară", d: "Fără câmp centrele sarcinilor coincid; în câmp nucleul se deplasează în sensul lui E, iar norul electronic în sens opus.", k: ["nepol"] },
        { x: 52.1, y: 14.6, t: "Molecule polare fără câmp", d: "Sunt dipoli, dar orientați haotic, de aceea câmpurile lor se compensează.", k: ["haos"] },
        { x: 80.4, y: 15.9, t: "Molecule polare în câmp", d: "Dipolii se orientează cu capătul pozitiv în sensul lui E.", k: ["ord"] },
        { x: 92.9, y: 50.0, t: "Sarcinile legate", d: "Pe fețele dielectricului apar sarcini necompensate: negative spre placa pozitivă și pozitive spre placa negativă. Ele nu pot fi separate de dielectric.", k: ["leg"] }
      ] },
    { t: "def", titlu: "Polarizarea dielectricului", h: `<p>Apariția sarcinilor legate pe suprafața unui dielectric adus în câmp electric se numește <b>polarizare</b>. Câmpul sarcinilor legate este opus câmpului exterior, de aceea câmpul din dielectric este mai slab decât în vid. Spre deosebire de conductor, câmpul din dielectric nu devine nul.</p>` },
    { t: "fig", id: "foto-hartie", foto: "img/t45-hartie.webp", alt: "Un pieptene de plastic ținut deasupra mesei atrage bucățele de hârtie", cap: "Hârtia nu este încărcată, dar este atrasă de pieptene (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.2, y: 14.8, t: "Pieptenele", d: "S-a încărcat electric prin frecare cu părul uscat.", k: ["p"] },
        { x: 74.4, y: 39.7, t: "Hârtia atrasă", d: "În câmpul pieptenelui hârtia se polarizează. Fața apropiată are sarcină legată de semn opus și este atrasă mai puternic decât este respinsă fața îndepărtată.", k: ["lip"] },
        { x: 41.7, y: 83.3, t: "Hârtia de pe masă", d: "Este mai departe, unde câmpul este mai slab, iar forța nu ajunge ca s-o ridice.", k: ["m"] }
      ] },
    { t: "fbox", titlu: "câmpului în dielectric", f: `${q("E")} = ${fr(q("E0"), q("epsr"))}`, q: ["E", "E0", "epsr"], forme: { epsr: `${q("epsr")} = ${fr(q("E0"), q("E"))}` }, nota: "Permitivitatea relativă arată de câte ori câmpul din dielectric este mai slab decât câmpul exterior (din vid)." },
    { t: "sim", nume: "dielectric" },
    { t: "p", h: `<b>Permitivitatea relativă a unor substanțe:</b> <table class="tab"><tr><th>Substanța</th><th>εr</th><th>Substanța</th><th>εr</th></tr><tr><td>vid</td><td>1</td><td>chihlimbar</td><td>2,7</td></tr><tr><td>aer</td><td>1,0006</td><td>porțelan</td><td>4,4–6,8</td></tr><tr><td>petrol</td><td>2,1</td><td>cuarț</td><td>5</td></tr><tr><td>parafină</td><td>2,2</td><td>sticlă</td><td>6–10</td></tr><tr><td>ulei de transformator</td><td>2,2</td><td>alcool</td><td>25,8</td></tr><tr><td>glicerină</td><td>43</td><td>apă</td><td>81</td></tr></table>` },
    { t: "fig", id: "foto-materiale", foto: "img/t45-materiale.webp", alt: "Pe masă: o bucată de chihlimbar, o ceașcă de porțelan, un cristal de cuarț, un bloc de parafină și o placă de sticlă", cap: "Permitivitatea relativă a câtorva dielectrici (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 13.1, y: 55.6, t: "Chihlimbar", d: "Câmpul din el este de 2,7 ori mai slab decât în vid.", k: ["a"] },
        { x: 29.8, y: 54.2, t: "Porțelan", d: "Valoarea depinde de compoziție.", k: ["b"] },
        { x: 51.3, y: 51.6, t: "Cuarț", d: "Câmpul din el este de 5 ori mai slab decât în vid.", k: ["c"] },
        { x: 68.3, y: 54.2, t: "Parafină", d: "Are cea mai mică permitivitate dintre aceste cinci materiale: slăbește câmpul cel mai puțin.", k: ["d"] },
        { x: 87.2, y: 46.3, t: "Sticlă", d: "Slăbește câmpul de 6–10 ori, în funcție de tipul de sticlă.", k: ["e"] }
      ] },
    { t: "p", h: `Câmpul unei sarcini punctiforme într-un dielectric și forța de interacțiune a două sarcini sunt de ${q("epsr")} ori mai mici decât în vid: ${q("E")} = ${q("kc")}|${q("Q")}|/(${q("epsr")}${q("r")}<sup>2</sup>) și ${q("F")} = ${q("kc")}|${q("q1")}||${q("q2")}|/(${q("epsr")}${q("r")}<sup>2</sup>). Permitivitatea mare a apei explică de ce sărurile se dizolvă în ea: atracția dintre ionii cristalului scade de 81 de ori.` },
    { t: "fig", id: "foto-sare", foto: "img/t45-sare.webp", alt: "Cristale de sare cad într-un pahar cu apă și se dizolvă", cap: "Sarea se dizolvă în apă (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 25.1, t: "Cristalul de sare", d: "Este format din ioni Na⁺ și Cl⁻ care se atrag puternic.", k: ["cr"] },
        { x: 24.6, y: 74.1, t: "Apa", d: "Moleculele ei sunt polare, iar εr = 81. Atracția dintre ioni devine de 81 de ori mai slabă.", k: ["apa"] },
        { x: 65.5, y: 80.7, t: "Dizolvarea", d: "Moleculele de apă înconjoară ionii și îi desprind de cristal unul câte unul.", k: ["io"] }
      ] },
    { t: "stop", q: "Câmpul dintre armăturile unui condensator este de 2000&nbsp;V/m. Între armături se introduce o placă de sticlă cu εr = 8. Care este câmpul în sticlă (sarcina pe armături rămâne aceeași)?",
      opt: ["16 000&nbsp;V/m", "2000&nbsp;V/m", "250&nbsp;V/m", "0"], c: 2,
      ex: "E = E₀/εr = 2000/8 = 250&nbsp;V/m.", indiciu: "Câmpul în dielectric este mai slab de εr ori." },
    { t: "ext", titlu: "Pentru curioși", h: "Filtrul electrostatic de la coșurile termocentralelor folosește câmpul electric puternic dintre electrozi: particulele de fum se încarcă, sunt atrase de electrozi și se depun pe ei. Unele materiale, numite electreți, își păstrează polarizarea mult timp după ce câmpul este îndepărtat; ele se folosesc în microfoane și în filtrele măștilor de protecție." },
    { t: "fig", id: "foto-microfon", foto: "img/t45-microfon.webp", alt: "O capsulă mică de microfon cu doi pini, lângă un disc metalic", cap: "Microfon cu electret (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 54.5, t: "Capsula", d: "Înăuntru, sub pâsla neagră, este o membrană. Un strat de electret, care rămâne polarizat, creează mereu câmp electric.", k: ["or"] },
        { x: 43.9, y: 33.1, t: "Pinii", d: "Sunetul mișcă membrana, distanța dintre armături se schimbă, iar la ieșire apare un semnal electric.", k: ["pi"] },
        { x: 65.5, y: 52.9, t: "Discul metalic", d: "Are mărimea unei monede. Este pus alături ca să vezi cât de mică este capsula.", k: ["di"] }
      ] },
    { t: "exemplu", enunt: "Două sarcini egale de câte 2&nbsp;nC se află în ulei de transformator (εr = 2,2) la 3&nbsp;cm una de alta. Determină forța de interacțiune și intensitatea câmpului creat de o sarcină în locul celeilalte.",
      seDa: [`${q("q1")} = ${q("q2")} = 2&nbsp;nC`, `${q("r")} = 3&nbsp;cm`, `${q("epsr")} = 2,2`], si: [`${q("q1")} = ${q("q2")} = ${s("2", -9, "C")}; ${q("r")} = 0,03&nbsp;m`],
      pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("epsr")}${q("r")}<sup>2</sup>`)} = ${fr(`9${p10(9)} × 2${p10(-9)} × 2${p10(-9)}`, "2,2 × 0,03<sup>2</sup>")}&nbsp;N ≈ ${s("1,82", -5, "N")}`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr(`1,82${p10(-5)}`, `2${p10(-9)}`)}&nbsp;V/m ≈ ${s("9,1", 3, "V/m")}`], r: `${q("F")} ≈ ${s("1,82", -5, "N")}; ${q("E")} ≈ 9,1&nbsp;kV/m` },
    { t: "ret", titlu: "Reține", h: `<p>Dielectricii nu au sarcini libere. În câmp ei se polarizează: moleculele nepolare devin dipoli, iar cele polare se orientează în lungul câmpului; pe suprafață apar sarcini legate.</p><p>Câmpul în dielectric: ${q("E")} = ${fr(q("E0"), q("epsr"))}. Forța de interacțiune a sarcinilor scade de ${q("epsr")} ori.</p>` },
    { t: "marimi", lista: ["E", "E0", "epsr", "F", "F0", "kc"] },
    { t: "concepte", lista: ["dielectric", "moleculă polară", "moleculă nepolară", "dipol", "polarizare", "sarcini legate", "permitivitatea relativă"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Prin ce se deosebește un dielectric de un conductor?", opt: ["Nu are electroni", "Nu are particule încărcate libere", "Are doar sarcini pozitive", "Nu interacționează cu câmpul electric"], c: 1, ex: "Electronii dielectricului sunt legați de atomi și molecule." },
    { id: "q2", tip: "af", text: "În interiorul unui dielectric aflat în câmp electric intensitatea câmpului este nulă.", c: false, ex: "Fals. Câmpul doar scade de εr ori; este nul în interiorul conductorului." },
    { id: "q3", tip: "unic", text: "Care dintre molecule este polară?", opt: ["H₂", "O₂", "H₂O", "N₂"], c: 2, ex: "În molecula de apă centrele sarcinilor pozitive și negative nu coincid." },
    { id: "q4", tip: "unic", text: "Cum se orientează un dipol într-un câmp electric omogen?", opt: ["Cu capătul pozitiv în sensul lui E", "Cu capătul negativ în sensul lui E", "Perpendicular pe E", "Nu se rotește"], c: 0, ex: "Asupra capătului pozitiv forța acționează în sensul lui E, asupra celui negativ în sens opus: dipolul se rotește până se orientează în lungul câmpului." },
    { id: "q5", tip: "comp", text: "Apariția sarcinilor legate pe suprafața unui dielectric aflat în câmp electric se numește ___ .", c: ["polarizare", "polarizarea"], ex: "Polarizarea dielectricului." },
    { id: "q6", tip: "mult", text: "Ce se întâmplă cu două sarcini mutate din aer în apă, la aceeași distanță?", opt: ["Forța de interacțiune scade de 81 de ori", "Câmpul fiecărei sarcini scade de 81 de ori", "Sarcinile scad de 81 de ori", "Forța crește de 81 de ori"], c: [0, 1], ex: "Sarcinile rămân aceleași; scade câmpul și, odată cu el, forța." },
    { id: "q7", tip: "unic", text: "Câmpul exterior este de 600&nbsp;V/m, iar câmpul din dielectric este de 200&nbsp;V/m. Care este permitivitatea relativă a dielectricului?", opt: ["0,33", "3", "400", "800"], c: 1, ex: "εr = E₀/E = 600/200 = 3." },
    { id: "q8", tip: "af", text: "Sarcinile legate de pe suprafața unui dielectric polarizat pot fi separate de el, de exemplu prin atingere cu un conductor.", c: false, ex: "Fals. Ele aparțin moleculelor dielectricului și nu pot fi luate de pe el." },
    { id: "q9", tip: "unic", text: "De ce sărurile se dizolvă bine în apă?", opt: ["Apa are densitatea mare", "Atracția dintre ioni scade în apă de 81 de ori", "Apa conține electroni liberi", "Apa este nepolară"], c: 1, ex: "Permitivitatea relativă a apei este 81." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Două sarcini interacționează în aer cu forța de 0,81&nbsp;N. Cu ce forță vor interacționa în apă (εr = 81), la aceeași distanță?",
      cer: [{ l: `${q("F")}′`, u: "N", v: 0.01 }], indiciu: "Împarte forța la εr.",
      rez: { seDa: [`${q("F0")} = 0,81&nbsp;N`, `${q("epsr")} = 81`], si: ["datele sunt în SI"], pasi: [`${q("F")}′ = ${fr(q("F0"), q("epsr"))} = ${fr("0,81&nbsp;N", "81")} = 0,01&nbsp;N`], r: `${q("F")}′ = 0,01&nbsp;N` } },
    { id: "p2", nivel: 1, text: "O placă de cuarț (εr = 5) se află într-un câmp electric exterior de 1000&nbsp;V/m, perpendicular pe fețele ei. Care este câmpul în interiorul plăcii?",
      cer: [{ l: q("E"), u: "V/m", v: 200 }], indiciu: "E = E₀/εr.",
      rez: { seDa: [`${q("E0")} = 1000&nbsp;V/m`, `${q("epsr")} = 5`], si: ["datele sunt în SI"], pasi: [`${q("E")} = ${fr(q("E0"), q("epsr"))} = ${fr("1000", "5")}&nbsp;V/m = 200&nbsp;V/m`], r: `${q("E")} = 200&nbsp;V/m` } },
    { id: "p3", nivel: 2, text: "Două sarcini interacționează în aer, la 18&nbsp;cm una de alta, cu o anumită forță. La ce distanță trebuie așezate în apă (εr = 81), ca forța de interacțiune să rămână aceeași?",
      cer: [{ l: `${q("r")}′`, u: "m", v: 0.02 }], indiciu: "r² = εr r′².",
      rez: { seDa: [`${q("r")} = 18&nbsp;cm`, `${q("epsr")} = 81`], si: [`${q("r")} = 0,18&nbsp;m`], pasi: [`${fr("k|q₁||q₂|", `${q("r")}<sup>2</sup>`)} = ${fr("k|q₁||q₂|", `${q("epsr")}${q("r")}′<sup>2</sup>`)} ⇒ ${q("r")}′ = ${fr(q("r"), rad(q("epsr")))} = ${fr("0,18&nbsp;m", "9")} = 0,02&nbsp;m`], r: `${q("r")}′ = 2&nbsp;cm` } },
    { id: "p4", nivel: 2, text: "Două sarcini interacționează în apă (εr = 81) la distanța de 5&nbsp;mm. La ce distanță trebuie să se afle în petrol (εr = 2,5), ca forța de interacțiune să fie aceeași?",
      cer: [{ l: `${q("r")}′`, u: U(-2, "m"), v: 2.846 }], indiciu: "ε₁r₁² = ε₂r₂².",
      rez: { seDa: [`${sb("ε", "1")} = 81; ${sb("r", "1")} = 5&nbsp;mm`, `${sb("ε", "2")} = 2,5`], si: [`${sb("r", "1")} = ${s("5", -3, "m")}`], pasi: [`${sb("ε", "1")}${sb("r", "1")}<sup>2</sup> = ${sb("ε", "2")}${sb("r", "2")}<sup>2</sup> ⇒ ${sb("r", "2")} = ${sb("r", "1")}${rad(fr(sb("ε", "1"), sb("ε", "2")))}`, `${sb("r", "2")} = 5${p10(-3)} × ${rad("32,4")}&nbsp;m ≈ ${s("2,85", -2, "m")}`], r: `${q("r")}′ ≈ 2,85&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Două bile încărcate interacționează în aer cu forța de 1&nbsp;N, iar într-un lichid, la aceeași distanță, cu forța de 0,0388&nbsp;N. Determină permitivitatea relativă a lichidului și, folosind tabelul, spune ce lichid ar putea fi.",
      cer: [{ l: q("epsr"), u: "", v: 25.8 }], indiciu: "εr = F₀/F.",
      rez: { seDa: [`${q("F0")} = 1&nbsp;N`, `${q("F")} = 0,0388&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${q("epsr")} = ${fr(q("F0"), q("F"))} = ${fr("1", "0,0388")} ≈ 25,8`, "În tabel această valoare corespunde alcoolului."], r: `${q("epsr")} ≈ 25,8 (alcool)` } },
    { id: "p6", nivel: 3, text: "Două sarcini interacționează în aer cu forța de 8,6&nbsp;mN. Ele sunt introduse în glicerină (εr = 43), iar distanța dintre ele este micșorată de 4 ori. Determină noua forță de interacțiune.",
      cer: [{ l: `${q("F")}′`, u: U(-3, "N"), v: 3.2 }], indiciu: "Distanța de 4 ori mai mică mărește forța de 16 ori, iar glicerina o micșorează de 43 de ori.",
      rez: { seDa: [`${q("F0")} = 8,6&nbsp;mN`, `${q("epsr")} = 43`, `${q("r")}′ = ${q("r")}/4`], si: [`${q("F0")} = ${s("8,6", -3, "N")}`], pasi: [`${q("F")}′ = ${q("kc")}${fr("|q₁||q₂|", `${q("epsr")}(${q("r")}/4)<sup>2</sup>`)} = ${fr("16", q("epsr"))}${q("F0")}`, `${q("F")}′ = ${fr("16", "43")} × 8,6&nbsp;mN = 3,2&nbsp;mN`], r: `${q("F")}′ = 3,2&nbsp;mN` } }
  ]
};

/* ===================== 4.6 ===================== */
T["4-6"] = {
  intro: "Blițul aparatului foto, defibrilatorul, tastatura cu taste capacitive și aproape orice placă electronică folosesc condensatoare. Afli ce este capacitatea electrică, cum este construit condensatorul plan și de ce depinde capacitatea lui.",
  invata: [
    { t: "p", h: `Dacă îi dăm unui conductor izolat sarcini tot mai mari, potențialul lui crește proporțional. Raportul dintre sarcină și potențial nu depinde de sarcină, ci doar de forma și dimensiunile conductorului și de mediul din jur. El caracterizează capacitatea conductorului de a acumula sarcină.` },
    { t: "fig", id: "foto-placa", foto: "img/t46-placa.webp", alt: "Condensatoare cilindrice și condensatoare ceramice în formă de disc pe o placă electronică verde", cap: "Condensatoare pe o placă electronică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 29.3, y: 56.9, t: "Condensatoare electrolitice", d: "Au capacitate mare: de la câțiva microfarazi la mii de microfarazi.", k: ["el"] },
        { x: 52.2, y: 62.2, t: "Condensatoare ceramice", d: "Sunt mici și au capacitate mică, de ordinul picofarazilor și al nanofarazilor.", k: ["cer"] },
        { x: 60.7, y: 86.0, t: "Piese lipite direct pe placă", d: "Printre aceste piese minuscule se află și condensatoare. Un telefon are sute de astfel de condensatoare.", k: ["smd"] }
      ] },
    { t: "def", titlu: "Condensatorul și capacitatea lui", h: `<p><b>Condensatorul</b> este un sistem de două conductoare (<b>armături</b>) separate de un strat de dielectric. Când îl conectăm la o sursă, armăturile capătă sarcini egale în modul și de semne opuse, +${q("q")} și −${q("q")}; ${q("q")} se numește sarcina condensatorului.</p><p><b>Capacitatea</b> condensatorului este raportul dintre sarcina lui și tensiunea dintre armături. Unitatea în SI este <b>faradul</b>: 1&nbsp;F = 1&nbsp;C/V.</p>` },
    { t: "fbox", titlu: "capacității electrice", f: `${q("C")} = ${fr(q("q"), q("U"))}`, q: ["C", "q", "U"], forme: { q: `${q("q")} = ${q("C")} · ${q("U")}`, U: `${q("U")} = ${fr(q("q"), q("C"))}` }, nota: "Faradul este o unitate foarte mare. În practică se folosesc 1&nbsp;μF = 10<sup>−6</sup>&nbsp;F, 1&nbsp;nF = 10<sup>−9</sup>&nbsp;F, 1&nbsp;pF = 10<sup>−12</sup>&nbsp;F." },
    { t: "fig", id: "foto-defib", foto: "img/t46-defib.webp", alt: "Un defibrilator portabil cu doi electrozi cu mâner, pe un cărucior de spital", cap: "Defibrilatorul are înăuntru un condensator (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.6, y: 44.3, t: "Aparatul", d: "Condensatorul din interior se încarcă în câteva secunde și se descarcă în câteva milisecunde.", k: ["cor"] },
        { x: 61.2, y: 40.3, t: "Butonul rotativ", d: "Cu el medicul alege energia descărcării.", k: ["b"] },
        { x: 36.5, y: 21.8, t: "Electrozii", d: "Se pun pe pieptul pacientului. Descărcarea ajută inima să-și reia ritmul normal.", k: ["pad"] }
      ] },
    { t: "fig", id: "foto-condPlan", foto: "img/t46-plan.webp", alt: "Două plăci metalice rotunde, față în față, pe suporturi izolatoare, cu semne și săgeți adăugate", cap: "Condensatorul plan și simbolul lui. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 37.6, y: 35.7, t: "Armăturile", d: "Două plăci metalice paralele, cu aria S; una are sarcina +q, cealaltă −q.", k: ["arm", "s"] },
        { x: 48.3, y: 82.0, t: "Distanța d", d: "Distanța dintre armături este mică în comparație cu dimensiunile lor, de aceea câmpul dintre ele este omogen.", k: ["d"] },
        { x: 48.3, y: 7.9, t: "Dielectricul", d: "Spațiul dintre armături poate fi umplut cu un dielectric de permitivitate εr: hârtie, mică, ceramică, aer.", k: ["diel"] },
        { x: 48.3, y: 33.1, t: "Câmpul", d: "Este concentrat între armături și orientat de la armătura pozitivă spre cea negativă.", k: ["e"] },
        { x: 94.5, y: 26.5, t: "Simbolul condensatorului", d: "Două linii paralele, în schemele electrice.", k: ["simb"] }
      ] },
    { t: "fbox", titlu: "capacității condensatorului plan", f: `${q("C")} = ${fr(`${q("eps0")} · ${q("epsr")} · ${q("S")}`, q("d"))}`, q: ["C", "eps0", "epsr", "S", "d"], forme: { S: `${q("S")} = ${fr(`${q("C")}${q("d")}`, `${q("eps0")}${q("epsr")}`)}`, d: `${q("d")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("C"))}` }, nota: `${q("eps0")} = ${EPS}. Capacitatea crește cu aria armăturilor, scade când distanța dintre ele crește și crește de ${q("epsr")} ori când spațiul dintre armături se umple cu dielectric: ${q("C")} = ${q("epsr")}${q("C0")}.` },
    { t: "sim", nume: "condensator" },
    { t: "fig", id: "foto-tasta", foto: "img/t46-tasta.webp", alt: "O tastatură neagră cu o tastă scoasă, sub care se vede mecanismul", cap: "Tastatură cu taste capacitive (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 50.7, y: 53.2, t: "Mecanismul de sub tastă", d: "Când apeși tasta, distanța dintre armături scade, iar capacitatea crește. Circuitul observă schimbarea și află ce tastă ai apăsat.", k: ["mec"] },
        { x: 35.7, y: 45.0, t: "Tasta scoasă", d: "Este doar un capac din plastic.", k: ["cap"] },
        { x: 81.8, y: 56.9, t: "Celelalte taste", d: "Fiecare tastă are propriul condensator.", k: ["al"] }
      ] },
    { t: "stop", q: "Distanța dintre armăturile unui condensator plan a fost micșorată de 2 ori, iar între ele s-a introdus parafină (εr = 2,2). De câte ori a crescut capacitatea?",
      opt: ["De 1,1 ori", "De 2,2 ori", "De 4,4 ori", "De 8,8 ori"], c: 2,
      ex: "C ∝ εr/d: 2 × 2,2 = 4,4.", indiciu: "Fiecare schimbare mărește capacitatea; înmulțește factorii." },
    { t: "p", h: `<b>Tipuri de condensatoare.</b> După dielectric: cu aer, cu hârtie, cu mică, ceramice, electrolitice. Condensatorul cu hârtie are armături din folii lungi de staniol, separate de hârtie parafinată și rulate. La condensatorul <b>variabil</b> (din receptoarele radio) se schimbă aria suprafeței armăturilor aflate față în față. Fiecare condensator are o <b>tensiune de străpungere</b>: la o tensiune mai mare dielectricul se străpunge și condensatorul se strică.` },
    { t: "fig", id: "foto-tipuri", foto: "img/t46-tipuri.webp", alt: "Patru condensatoare unul lângă altul: electrolitic, ceramic, cu peliculă de plastic și cu mică", cap: "Tipuri de condensatoare (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 19.5, y: 41.0, t: "Electrolitic", d: "Dielectricul este un strat foarte subțire de oxid, de aceea capacitatea este mare. Are borne „+” și „−”: dacă este legat invers, se strică.", k: ["a"] },
        { x: 38.5, y: 42.3, t: "Ceramic", d: "Dielectricul este un disc de ceramică.", k: ["b"] },
        { x: 59.0, y: 42.3, t: "Cu peliculă de plastic", d: "Între armături are folii subțiri de plastic. A înlocuit condensatorul cu hârtie.", k: ["c"] },
        { x: 79.3, y: 43.7, t: "Cu mică", d: "Mica se desface în foițe subțiri și rezistă la tensiuni mari.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-hartieC", foto: "img/t46-hartie.webp", alt: "Un condensator cu hârtie parțial derulat: două benzi de folie metalică și două benzi de hârtie parafinată", cap: "Condensatorul cu hârtie, desfăcut (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 50.9, t: "Prima armătură", d: "Este o bandă lungă de folie metalică.", k: ["f1"] },
        { x: 22.3, y: 62.7, t: "Hârtia parafinată", d: "Este dielectricul. Ea ține cele două folii la distanță foarte mică, fără să se atingă.", k: ["h"] },
        { x: 35.7, y: 71.4, t: "A doua armătură", d: "Este cealaltă bandă de folie. Are sarcină egală și de semn opus.", k: ["f2"] },
        { x: 75.1, y: 33.1, t: "Ruloul", d: "Benzile lungi au arie mare, dar rulate ocupă puțin loc: așa capacitatea este mai mare.", k: ["r"] },
        { x: 90.9, y: 62.7, t: "Terminalul", d: "Este firul prin care armătura se leagă la circuit.", k: ["t"] }
      ] },
    { t: "fig", id: "foto-variabil", foto: "img/t46-variabil.webp", alt: "Un condensator variabil cu plăci metalice paralele, unele pe un ax care se rotește", cap: "Condensator variabil cu aer (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.1, y: 62.2, t: "Axul", d: "Se rotește cu un buton, de exemplu când cauți un post de radio.", k: ["ax"] },
        { x: 58.8, y: 35.7, t: "Plăcile mobile", d: "Se rotesc odată cu axul și intră mai mult sau mai puțin între plăcile fixe. Se schimbă aria S aflată față în față, deci și capacitatea.", k: ["mob"] },
        { x: 41.7, y: 35.7, t: "Plăcile fixe", d: "Între ele și plăcile mobile este aer: el este dielectricul.", k: ["fix"] },
        { x: 29.4, y: 28.4, t: "Izolatorul ceramic", d: "Separă plăcile fixe de carcasă și de plăcile mobile.", k: ["cer"] }
      ] },
    { t: "exemplu", enunt: "Un condensator plan are armături cu aria de 64&nbsp;cm², la distanța de 0,5&nbsp;mm, iar între ele este o placă de sticlă cu εr = 6. El este încărcat la 9&nbsp;V și deconectat de la sursă. Determină sarcina condensatorului, apoi tensiunea și intensitatea câmpului după ce placa de sticlă este scoasă.",
      seDa: [`${q("S")} = 64&nbsp;cm²`, `${q("d")} = 0,5&nbsp;mm`, `${q("epsr")} = 6`, `${q("U")} = 9&nbsp;V`], si: [`${q("S")} = ${s("6,4", -3, "m²")}; ${q("d")} = ${s("5", -4, "m")}`],
      pasi: [`${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))} = ${fr(`8,85${p10(-12)} × 6 × 6,4${p10(-3)}`, `5${p10(-4)}`)}&nbsp;F ≈ ${s("6,8", -10, "F")}`, `${q("q")} = ${q("C")}${q("U")} = 6,8${p10(-10)} × 9&nbsp;C ≈ ${s("6,12", -9, "C")}`,
        `Condensatorul este deconectat, deci sarcina rămâne aceeași, iar capacitatea scade de 6 ori: ${q("U")}′ = ${fr(q("q"), `${q("C")}/6`)} = 6${q("U")} = 54&nbsp;V`, `${q("E")}′ = ${fr(`${q("U")}′`, q("d"))} = ${fr("54&nbsp;V", `5${p10(-4)}&nbsp;m`)} = ${s("1,08", 5, "V/m")}`], r: `${q("q")} ≈ 6,12&nbsp;nC; ${q("U")}′ = 54&nbsp;V; ${q("E")}′ = 108&nbsp;kV/m` },
    { t: "def", real: true, titlu: "Gruparea condensatoarelor", h: `<p><b>În paralel:</b> armăturile de același fel sunt unite între ele. Toate condensatoarele au <b>aceeași tensiune</b>, iar sarcina totală este suma sarcinilor: capacitățile se adună.</p><p><b>În serie:</b> armătura unui condensator este unită cu o singură armătură a celui următor. Toate condensatoarele au <b>aceeași sarcină</b>, iar tensiunea totală este suma tensiunilor: se adună valorile inverse ale capacităților. Capacitatea grupării în serie este mai mică decât cea mai mică dintre capacități.</p>` },
    { t: "fig", real: true, id: "foto-grupare", foto: "img/t41-fond.webp", alt: "Trei condensatoare legate în paralel și trei condensatoare legate în serie", cap: "Gruparea condensatoarelor în paralel și în serie. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 4.5, y: 8.7, t: "Gruparea în paralel", d: "Armăturile de sus sunt unite între ele, la fel și cele de jos: U₁ = U₂ = U₃ = U, iar q = q₁ + q₂ + q₃.", k: ["par"] },
        { x: 55.1, y: 8.7, t: "Gruparea în serie", d: "Condensatoarele sunt legate unul după altul: q₁ = q₂ = q₃ = q, iar U = U₁ + U₂ + U₃.", k: ["ser"] }
      ] },
    { t: "fbox", real: true, titlu: "grupării în paralel", f: `${q("Cp")} = ${q("C1")} + ${q("C2")} + … + ${sb("C", "n")}`, q: ["Cp", "C1", "C2"] },
    { t: "fbox", real: true, titlu: "grupării în serie", f: `${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))} + … + ${fr("1", sb("C", "n"))}`, q: ["Cs", "C1", "C2"], forme: { Cs: `pentru două condensatoare: ${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)}` } },
    { t: "sim", real: true, nume: "grupare" },
    { t: "p", real: true, h: `<b>Unde întâlnim gruparea condensatoarelor</b> <table class="tab"><tr><th>Unde</th><th>Cum sunt legate</th><th>De ce</th></tr><tr><td>Încărcătorul telefonului și sursa calculatorului</td><td>în paralel</td><td>capacitatea mai mare netezește mai bine tensiunea</td></tr><tr><td>Boxele puternice din automobil</td><td>condensator mare în paralel cu acumulatorul</td><td>dă repede sarcină când basul cere mult curent</td></tr><tr><td>Autobuzul electric cu supercondensatoare</td><td>sute de elemente în serie</td><td>un element rezistă numai la circa 2,7&nbsp;V, iar motorul cere sute de volți</td></tr><tr><td>Receptorul radio cu buton de acord</td><td>condensator variabil în paralel cu unul mic, reglabil</td><td>postul se potrivește mai precis</td></tr><tr><td>Stația electrică</td><td>și în serie, și în paralel</td><td>rezistă la tensiune înaltă și are capacitate mare</td></tr></table>` },
    { t: "fig", real: true, id: "foto-legare", foto: "img/t41-fond.webp", alt: "Două condensatoare electrolitice legate în paralel, apoi în serie, cu fire roșii și albastre", cap: "Două condensatoare de 100 μF și 16 V, legate în paralel și în serie. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.3, y: 38.4, t: "Dunga gri", d: "Arată borna negativă. Un condensator electrolitic legat invers se încălzește și poate plesni.", k: ["s"] },
        { x: 4.5, y: 8.7, t: "În paralel", d: "Bornele de același semn sunt unite. Capacitatea se dublează, dar tensiunea maximă rămâne 16&nbsp;V.", k: ["par"] },
        { x: 55.1, y: 8.7, t: "În serie", d: "Borna „+” a unuia este unită cu borna „−” a celuilalt. Capacitatea se înjumătățește, dar cele două împart tensiunea și rezistă împreună la 32&nbsp;V.", k: ["ser"] }
      ] },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: gruparea în paralel", enunt: "Condensatoarele de 2&nbsp;μF și 6&nbsp;μF sunt legate în paralel la o sursă de 12&nbsp;V. Determină capacitatea grupării, sarcina fiecărui condensator și sarcina totală.",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`${q("Cp")} = ${q("C1")} + ${q("C2")} = 2${p10(-6)}&nbsp;F + 6${p10(-6)}&nbsp;F = ${s("8", -6, "F")}`,
        `Tensiunea este aceeași pe fiecare condensator: ${sb("q", "1")} = ${q("C1")}${q("U")} = 2${p10(-6)} × 12&nbsp;C = ${s("2,4", -5, "C")}; ${sb("q", "2")} = ${q("C2")}${q("U")} = 6${p10(-6)} × 12&nbsp;C = ${s("7,2", -5, "C")}`,
        `${q("q")} = ${sb("q", "1")} + ${sb("q", "2")} = ${s("9,6", -5, "C")}. Verificare: ${q("Cp")}${q("U")} = 8${p10(-6)} × 12&nbsp;C = ${s("9,6", -5, "C")}`], r: `${q("Cp")} = 8&nbsp;μF; ${sb("q", "1")} = 24&nbsp;μC; ${sb("q", "2")} = 72&nbsp;μC; ${q("q")} = 96&nbsp;μC` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: gruparea în serie", enunt: "Aceleași condensatoare, de 2&nbsp;μF și 6&nbsp;μF, sunt legate în serie la sursa de 12&nbsp;V. Determină capacitatea grupării, sarcina și tensiunea fiecărui condensator.",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr(`2${p10(-6)} × 6${p10(-6)}`, `8${p10(-6)}`)}&nbsp;F = ${s("1,5", -6, "F")}`,
        `Sarcina este aceeași pe fiecare condensator: ${q("q")} = ${q("Cs")}${q("U")} = 1,5${p10(-6)} × 12&nbsp;C = ${s("1,8", -5, "C")}`,
        `${sb("U", "1")} = ${fr(`${q("q")}`, `${q("C1")}`)} = 9&nbsp;V; ${sb("U", "2")} = ${fr(`${q("q")}`, `${q("C2")}`)} = 3&nbsp;V`,
        `Verificare: 9&nbsp;V + 3&nbsp;V = 12&nbsp;V. Tensiunea mai mare este pe condensatorul cu capacitatea mai mică.`], r: `${q("Cs")} = 1,5&nbsp;μF; ${q("q")} = 18&nbsp;μC; ${sb("U", "1")} = 9&nbsp;V; ${sb("U", "2")} = 3&nbsp;V` },
    { t: "exemplu", real: true, titlu: "Problemă practică: cum alegem legarea?", enunt: "Un circuit lucrează la 24&nbsp;V și are nevoie de un condensator de 100&nbsp;μF. În cutie sunt numai condensatoare de 100&nbsp;μF care rezistă cel mult la 16&nbsp;V. Câte condensatoare trebuie și cum le legăm?",
      seDa: [`${q("U")} = 24&nbsp;V`, `${q("C")} = 100&nbsp;μF`, `${q("C1")} = 100&nbsp;μF`, `tensiunea maximă a unuia: 16&nbsp;V`], si: [`${q("C")} = ${q("C1")} = ${s("1", -4, "F")}`],
      pasi: [`Un singur condensator nu rezistă la 24&nbsp;V. Două legate în serie împart tensiunea: 24&nbsp;V : 2 = 12&nbsp;V pe fiecare, mai puțin decât 16&nbsp;V.`,
        `Capacitatea unei ramuri cu două condensatoare în serie: ${q("Cs")} = ${fr(`${q("C1")}`, `2`)} = ${s("5", -5, "F")} = 50&nbsp;μF`,
        `Două astfel de ramuri legate în paralel: ${q("C")} = 50&nbsp;μF + 50&nbsp;μF = 100&nbsp;μF`], r: `4 condensatoare: două ramuri în paralel, fiecare cu două condensatoare în serie` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: un condensator încărcat se leagă la altul", enunt: "Un condensator de 4&nbsp;μF este încărcat la 100&nbsp;V și deconectat de la sursă. Apoi este legat în paralel cu un condensator neîncărcat de 6&nbsp;μF. Ce tensiune se stabilește și ce sarcină are fiecare?",
      seDa: [`${q("C1")} = 4&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${sb("U", "1")} = 100&nbsp;V`], si: [`${q("C1")} = ${s("4", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`Sarcina inițială se păstrează și se repartizează pe cele două condensatoare: ${q("q")} = ${q("C1")}${sb("U", "1")} = 4${p10(-6)} × 100&nbsp;C = ${s("4", -4, "C")}`,
        `Tensiunea comună: ${q("U")} = ${fr(`${q("q")}`, `${q("C1")} + ${q("C2")}`)} = ${fr(`4${p10(-4)}`, `10${p10(-6)}`)}&nbsp;V = 40&nbsp;V`,
        `${sb("q", "1")} = ${q("C1")}${q("U")} = ${s("1,6", -4, "C")}; ${sb("q", "2")} = ${q("C2")}${q("U")} = ${s("2,4", -4, "C")}`], r: `${q("U")} = 40&nbsp;V; ${sb("q", "1")} = 160&nbsp;μC; ${sb("q", "2")} = 240&nbsp;μC` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: gruparea mixtă", enunt: "Condensatoarele de 6&nbsp;μF și 3&nbsp;μF sunt legate în serie, iar gruparea lor este legată în paralel cu un condensator de 4&nbsp;μF. Determină capacitatea echivalentă.",
      seDa: [`${q("C1")} = 6&nbsp;μF; ${q("C2")} = 3&nbsp;μF`, `${sb("C", "3")} = 4&nbsp;μF`], si: ["capacitățile se pot lăsa în μF"],
      pasi: [`${sb("C", "12")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr("6 × 3", "6 + 3")}&nbsp;μF = 2&nbsp;μF`, `${sb("C", "e")} = ${sb("C", "12")} + ${sb("C", "3")} = 2&nbsp;μF + 4&nbsp;μF = 6&nbsp;μF`], r: `${sb("C", "e")} = 6&nbsp;μF` },
    { t: "ret", titlu: "Reține", h: `<p>${q("C")} = ${fr(q("q"), q("U"))}, în farazi. Condensatorul plan: ${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}; dielectricul mărește capacitatea de ${q("epsr")} ori.</p><p>Profilul real: în paralel ${q("Cp")} = ${q("C1")} + ${q("C2")} (aceeași tensiune); în serie ${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))} (aceeași sarcină).</p>` },
    { t: "marimi", lista: ["C", "q", "U", "eps0", "epsr", "S", "d", "C0", "Cp", "Cs"] },
    { t: "concepte", lista: ["condensator", "armături", "capacitatea electrică", "faradul", "condensator plan", "tensiune de străpungere", "gruparea în paralel", "gruparea în serie"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Tensiunea dintre armăturile unui condensator a crescut de 2 ori. Ce s-a întâmplat cu capacitatea lui?", opt: ["A crescut de 2 ori", "A scăzut de 2 ori", "Nu s-a schimbat", "A crescut de 4 ori"], c: 2, ex: "Capacitatea depinde de construcția condensatorului; sarcina crește de 2 ori, iar raportul q/U rămâne același." },
    { id: "q2", tip: "comp", text: "Unitatea capacității electrice în SI este ___ .", c: ["faradul", "F", "farad"], ex: "1 F = 1 C/V." },
    { id: "q3", tip: "unic", text: "Cum se schimbă capacitatea unui condensator plan când aria armăturilor crește de 3 ori?", opt: ["Crește de 3 ori", "Scade de 3 ori", "Crește de 9 ori", "Nu se schimbă"], c: 0, ex: "C = ε₀εrS/d este direct proporțională cu S." },
    { id: "q4", tip: "mult", text: "Ce mărește capacitatea unui condensator plan?", opt: ["Mărirea ariei armăturilor", "Micșorarea distanței dintre armături", "Introducerea unui dielectric", "Mărirea tensiunii"], c: [0, 1, 2], ex: "Tensiunea nu schimbă capacitatea." },
    { id: "q5", tip: "af", text: "Sarcinile armăturilor unui condensator sunt egale în modul și de semne opuse.", c: true, ex: "Adevărat. Sarcina condensatorului este modulul sarcinii unei armături." },
    { id: "q6", tip: "unic", text: "Câți microfarazi are un condensator de 4700&nbsp;nF?", opt: ["0,47&nbsp;μF", "4,7&nbsp;μF", "47&nbsp;μF", "4700&nbsp;μF"], c: 1, ex: "1 μF = 1000 nF." },
    { id: "q7", tip: "af", text: "Un condensator poate fi încărcat la orice tensiune.", c: false, ex: "Fals. Peste tensiunea de străpungere dielectricul devine conductor și condensatorul se strică." },
    { id: "q8", tip: "unic", real: true, text: "Două condensatoare de câte 4&nbsp;μF sunt legate în serie. Care este capacitatea grupării?", opt: ["8&nbsp;μF", "4&nbsp;μF", "2&nbsp;μF", "16&nbsp;μF"], c: 2, ex: "Cs = C₁C₂/(C₁ + C₂) = 16/8 = 2 μF." },
    { id: "q9", tip: "unic", real: true, text: "Ce mărime este aceeași pentru toate condensatoarele legate în paralel?", opt: ["Sarcina", "Tensiunea", "Capacitatea", "Energia"], c: 1, ex: "În paralel armăturile sunt unite, deci tensiunea este aceeași." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un condensator cu capacitatea de 2&nbsp;μF este încărcat la tensiunea de 50&nbsp;V. Ce sarcină are?",
      cer: [{ l: q("q"), u: U(-4, "C"), v: 1 }], indiciu: "q = CU.",
      rez: { seDa: [`${q("C")} = 2&nbsp;μF`, `${q("U")} = 50&nbsp;V`], si: [`${q("C")} = ${s("2", -6, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 2${p10(-6)} × 50&nbsp;C = ${s("1", -4, "C")}`], r: `${q("q")} = ${s("1", -4, "C")} = 0,1&nbsp;mC` } },
    { id: "p2", nivel: 1, text: "Determină capacitatea unui condensator plan cu aer, cu armături de 100&nbsp;cm² aflate la 1&nbsp;mm una de alta.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 8.85 }], indiciu: "Transformă aria în m² și distanța în m.",
      rez: { seDa: [`${q("S")} = 100&nbsp;cm²`, `${q("d")} = 1&nbsp;mm`, `${q("epsr")} = 1`], si: [`${q("S")} = 0,01&nbsp;m²; ${q("d")} = ${s("1", -3, "m")}`], pasi: [`${q("C")} = ${fr(`${q("eps0")}${q("S")}`, q("d"))} = ${fr(`8,85${p10(-12)} × 0,01`, `10<sup>−3</sup>`)}&nbsp;F = ${s("8,85", -11, "F")}`], r: `${q("C")} = ${s("8,85", -11, "F")} = 88,5&nbsp;pF` } },
    { id: "p3", nivel: 2, text: "Armăturile unui condensator plan au aria de 50&nbsp;cm² și sunt separate de un strat de sticlă (εr = 7) cu grosimea de 0,2&nbsp;mm. Condensatorul este conectat la o sursă de 12&nbsp;V. Determină capacitatea și sarcina lui.",
      cer: [{ l: q("C"), u: U(-9, "F"), v: 1.549 }, { l: q("q"), u: U(-8, "C"), v: 1.859 }], indiciu: "Calculează C cu formula condensatorului plan, apoi q = CU.",
      rez: { seDa: [`${q("S")} = 50&nbsp;cm²`, `${q("d")} = 0,2&nbsp;mm`, `${q("epsr")} = 7`, `${q("U")} = 12&nbsp;V`], si: [`${q("S")} = ${s("5", -3, "m²")}; ${q("d")} = ${s("2", -4, "m")}`], pasi: [`${q("C")} = ${fr(`8,85${p10(-12)} × 7 × 5${p10(-3)}`, `2${p10(-4)}`)}&nbsp;F ≈ ${s("1,55", -9, "F")}`, `${q("q")} = ${q("C")}${q("U")} = 1,549${p10(-9)} × 12&nbsp;C ≈ ${s("1,86", -8, "C")}`], r: `${q("C")} ≈ 1,55&nbsp;nF; ${q("q")} ≈ 18,6&nbsp;nC` } },
    { id: "p4", nivel: 2, text: "Un condensator plan cu aer, cu capacitatea de 40&nbsp;pF, este încărcat la 100&nbsp;V și deconectat de la sursă. Apoi distanța dintre armături este mărită de 2 ori. Determină sarcina condensatorului și noua tensiune.",
      cer: [{ l: q("q"), u: U(-9, "C"), v: 4 }, { l: `${q("U")}′`, u: "V", v: 200 }], indiciu: "Condensatorul deconectat își păstrează sarcina; capacitatea scade de 2 ori.",
      rez: { seDa: [`${q("C")} = 40&nbsp;pF`, `${q("U")} = 100&nbsp;V`, `${q("d")}′ = 2${q("d")}`], si: [`${q("C")} = ${s("4", -11, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 4${p10(-11)} × 100&nbsp;C = ${s("4", -9, "C")}`, `${q("C")}′ = ${fr(q("C"), "2")} = 20&nbsp;pF; ${q("U")}′ = ${fr(q("q"), `${q("C")}′`)} = ${fr(`4${p10(-9)}`, `2${p10(-11)}`)}&nbsp;V = 200&nbsp;V`], r: `${q("q")} = 4&nbsp;nC; ${q("U")}′ = 200&nbsp;V` } },
    { id: "p5", nivel: 2, real: true, text: "Condensatoarele de 2&nbsp;μF și 3&nbsp;μF sunt legate în serie la o sursă de 10&nbsp;V. Determină capacitatea grupării și tensiunea pe primul condensator.",
      cer: [{ l: q("Cs"), u: U(-6, "F"), v: 1.2 }, { l: sb("U", "1"), u: "V", v: 6 }], indiciu: "În serie sarcina este aceeași: q = CsU, apoi U₁ = q/C₁.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 3&nbsp;μF`, `${q("U")} = 10&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("3", -6, "F")}`], pasi: [`${q("Cs")} = ${fr(`${q("C1")}${q("C2")}`, `${q("C1")} + ${q("C2")}`)} = ${fr("2 × 3", "5")}&nbsp;μF = 1,2&nbsp;μF`, `${q("q")} = ${q("Cs")}${q("U")} = 1,2&nbsp;μF × 10&nbsp;V = 12&nbsp;μC`, `${sb("U", "1")} = ${fr(q("q"), q("C1"))} = ${fr("12&nbsp;μC", "2&nbsp;μF")} = 6&nbsp;V (iar ${sb("U", "2")} = 4&nbsp;V)`], r: `${q("Cs")} = 1,2&nbsp;μF; ${sb("U", "1")} = 6&nbsp;V` } },
    { id: "p6", nivel: 3, real: true, text: "Condensatoarele de 2&nbsp;μF și 4&nbsp;μF sunt legate în paralel, iar gruparea lor este legată în serie cu un condensator de 3&nbsp;μF. Totul este conectat la o sursă de 12&nbsp;V. Determină capacitatea echivalentă și tensiunea pe condensatorul de 3&nbsp;μF.",
      cer: [{ l: sb("C", "e"), u: U(-6, "F"), v: 2 }, { l: sb("U", "3"), u: "V", v: 8 }], indiciu: "Mai întâi gruparea în paralel, apoi cea în serie. Sarcina condensatorului de 3 μF este sarcina totală.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 4&nbsp;μF; ${sb("C", "3")} = 3&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: ["capacitățile se pot lăsa în μF"], pasi: [`${q("Cp")} = 2 + 4 = 6&nbsp;μF`, `${sb("C", "e")} = ${fr(`${q("Cp")}${sb("C", "3")}`, `${q("Cp")} + ${sb("C", "3")}`)} = ${fr("6 × 3", "9")}&nbsp;μF = 2&nbsp;μF`, `${q("q")} = ${sb("C", "e")}${q("U")} = 24&nbsp;μC; ${sb("U", "3")} = ${fr(q("q"), sb("C", "3"))} = ${fr("24", "3")}&nbsp;V = 8&nbsp;V`], r: `${sb("C", "e")} = 2&nbsp;μF; ${sb("U", "3")} = 8&nbsp;V` } },
    { id: "p7", nivel: 3, text: "Un condensator plan cu aer are capacitatea de 50&nbsp;pF. Distanța dintre armături este micșorată de 2 ori, iar spațiul dintre ele este umplut cu sticlă (εr = 7). Condensatorul este apoi încărcat la 20&nbsp;V. Determină noua capacitate și sarcina.",
      cer: [{ l: `${q("C")}′`, u: U(-10, "F"), v: 7 }, { l: q("q"), u: U(-8, "C"), v: 1.4 }], indiciu: "Capacitatea crește de 2 ori din cauza distanței și de 7 ori din cauza sticlei.",
      rez: { seDa: [`${q("C0")} = 50&nbsp;pF`, `${q("d")}′ = ${q("d")}/2`, `${q("epsr")} = 7`, `${q("U")} = 20&nbsp;V`], si: [`${q("C0")} = ${s("5", -11, "F")}`], pasi: [`${q("C")}′ = 2 · ${q("epsr")} · ${q("C0")} = 2 × 7 × 50&nbsp;pF = 700&nbsp;pF`, `${q("q")} = ${q("C")}′${q("U")} = 7${p10(-10)} × 20&nbsp;C = ${s("1,4", -8, "C")}`], r: `${q("C")}′ = 700&nbsp;pF; ${q("q")} = 14&nbsp;nC` } }
  ]
};

/* ===================== 4.7 ===================== */
T["4-7"] = {
  intro: "Blițul aparatului foto luminează pentru o clipă mult mai puternic decât ar putea bateria lui direct. Energia se acumulează mai întâi într-un condensator. Afli cum se calculează energia condensatorului încărcat și unde se află această energie.",
  invata: [
    { t: "fig", id: "foto-blit", foto: "img/t47-blit.webp", alt: "Un aparat foto cu bliț extern care luminează puternic, pe fond întunecat", cap: "Blițul aparatului foto (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 57.0, y: 19.2, t: "Lumina", d: "Durează cel mult câteva milisecunde, de aceea puterea este foarte mare.", k: ["f"] },
        { x: 46.1, y: 38.4, t: "Corpul blițului", d: "Aici sunt bateriile, circuitul care ridică tensiunea până la circa 300&nbsp;V și condensatorul.", k: ["corp"] },
        { x: 41.7, y: 79.4, t: "Aparatul foto", d: "Dă semnalul de descărcare exact când se face fotografia.", k: ["ap"] }
      ] },
    { t: "p", h: `Ca să încărcăm un condensator, sursa trebuie să mute sarcini de pe o armătură pe alta, împotriva forțelor câmpului care crește treptat. Lucrul efectuat se transformă în <b>energia câmpului electric</b> dintre armături. La descărcare această energie se transformă în căldură, lumină sau lucru mecanic.` },
    { t: "p", h: `La încărcare tensiunea crește proporțional cu sarcina, de la 0 la ${q("U")}. De aceea lucrul este egal cu aria triunghiului de sub graficul U(q), adică produsul dintre sarcină și tensiunea medie ${q("U")}/2.` },
    { t: "fig", id: "foto-deschis", foto: "img/t47-deschis.webp", alt: "Carcasa deschisă a unui bliț: un condensator negru mare, o placă electronică și un tub de sticlă", cap: "Un bliț desfăcut (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43.9, y: 63.5, t: "Condensatorul", d: "Acumulează energia în câteva secunde.", k: ["cond"] },
        { x: 57.3, y: 50.3, t: "Placa electronică", d: "Ridică tensiunea mică a bateriilor până la sute de volți.", k: ["pl"] },
        { x: 68.8, y: 34.7, t: "Tubul cu xenon", d: "Prin el se descarcă condensatorul, iar gazul luminează.", k: ["tub"] },
        { x: 31.2, y: 45.2, t: "Pericol", d: "Nu desface niciodată un bliț! Condensatorul poate rămâne încărcat la sute de volți și după ce scoți bateriile.", k: ["f"] }
      ] },
    { t: "fig", id: "foto-energie", foto: "img/t41-fond.webp", alt: "Graficul tensiunii în funcție de sarcină este o dreaptă; aria triunghiului de sub ea este energia condensatorului", cap: "Energia condensatorului este aria de sub graficul tensiunii în funcție de sarcină. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 62.2, t: "Dreapta U(q)", d: "Tensiunea crește proporțional cu sarcina: U = q/C.", k: ["dr"] },
        { x: 46.1, y: 58.2, t: "Aria triunghiului", d: "Este numeric egală cu energia condensatorului: W = qU/2.", k: ["arie"] },
        { x: 94.9, y: 21.8, t: "Trei forme ale formulei", d: "Folosind q = CU, energia se poate scrie în funcție de oricare două dintre mărimile q, U și C.", k: ["f"] }
      ] },
    { t: "fbox", titlu: "energiei condensatorului", f: `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}`, q: ["W", "q", "U", "C"], forme: { U: `${q("U")} = ${rad(fr(`2${q("W")}`, q("C")))}`, C: `${q("C")} = ${fr(`2${q("W")}`, `${q("U")}<sup>2</sup>`)}` } },
    { t: "fig", id: "foto-tub", foto: "img/t47-tub.webp", alt: "Un tub de sticlă cu electrozi metalici la capete, cu un arc alb-albastru foarte luminos", cap: "Tubul cu xenon în timpul descărcării (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 46.1, y: 50.8, t: "Gazul ionizat", d: "Curentul trece prin xenon. Energia câmpului electric se transformă în lumină și căldură.", k: ["arc"] },
        { x: 79.2, y: 40.5, t: "Electrodul", d: "Este legat la o armătură a condensatorului.", k: ["el"] },
        { x: 54.3, y: 39.7, t: "Firul de pornire", d: "Un impuls scurt de tensiune înaltă ionizează gazul și pornește descărcarea.", k: ["fir"] }
      ] },
    { t: "sim", nume: "energieC" },
    { t: "stop", q: "Tensiunea unui condensator a crescut de 2 ori. Cum s-a schimbat energia lui?",
      opt: ["A crescut de 2 ori", "A crescut de 4 ori", "A scăzut de 2 ori", "Nu s-a schimbat"], c: 1,
      ex: "W = CU²/2: energia este proporțională cu pătratul tensiunii.", indiciu: "Capacitatea nu depinde de tensiune." },
    { t: "p", h: `<b>Unde se află energia?</b> Pentru condensatorul plan ${q("C")} = ε₀εr${q("S")}/${q("d")} și ${q("U")} = ${q("E")}${q("d")}, deci ${q("W")} = ε₀εr${q("E")}<sup>2</sup>${q("S")}${q("d")}/2. Produsul ${q("S")}${q("d")} este volumul spațiului dintre armături: energia este repartizată în tot volumul ocupat de câmp. Energia dintr-un metru cub se numește <b>densitatea de energie</b> a câmpului.` },
    { t: "fbox", titlu: "densității de energie a câmpului", f: `${q("w")} = ${fr(q("W"), q("Vol"))} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}`, q: ["w", "W", "Vol", "eps0", "epsr", "E"] },
    { t: "p", h: `<b>Câtă energie poate acumula un condensator?</b> <table class="tab"><tr><th>Dispozitivul</th><th>C</th><th>U</th><th>Energia</th></tr><tr><td>Condensator ceramic mic</td><td>1&nbsp;nF</td><td>10&nbsp;V</td><td>5·10<sup>−8</sup>&nbsp;J</td></tr><tr><td>Blițul aparatului foto</td><td>100&nbsp;μF</td><td>300&nbsp;V</td><td>4,5&nbsp;J</td></tr><tr><td>Defibrilatorul</td><td>100&nbsp;μF</td><td>2000&nbsp;V</td><td>200&nbsp;J</td></tr><tr><td>Supercondensatorul</td><td>3000&nbsp;F</td><td>2,7&nbsp;V</td><td>circa 11&nbsp;kJ</td></tr></table>` },
    {"t": "fig", "id": "foto-super47", "foto": "img/t47-super.webp", "alt": "Trei supercondensatoare de mărimi diferite pe o masă de laborator, lângă o plăcuță electronică", "cap": "Supercondensatoare de mărimi diferite; capacitățile sunt aproximative (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.", "pts": [{"x": 27.5, "y": 67.7, "t": "Supercondensatorul mic", "d": "Are circa 1&nbsp;F. Păstrează ora și memoria unui aparat când acesta este scos din priză.", "k": ["mic"]}, {"x": 42.2, "y": 58.2, "t": "Supercondensatorul mediu", "d": "Are circa 100&nbsp;F. Dă pentru scurt timp un curent mare, de exemplu la pornirea unui motor mic.", "k": ["med"]}, {"x": 61.0, "y": 43.7, "t": "Supercondensatorul mare", "d": "Are circa 3000&nbsp;F la 2,7&nbsp;V. În autobuze și tramvaie acumulează energia de la frânare și o dă înapoi la pornire.", "k": ["mare"]}, {"x": 61.2, "y": 17.5, "t": "Bornele cu șurub", "d": "Sunt groase, fiindcă la descărcare trec prin ele curenți de sute de amperi. Nu se unesc niciodată cu un obiect metalic.", "k": ["bor"]}]},
    { t: "p", h: `Pentru comparație, o baterie obișnuită AA de 1,5&nbsp;V dă circa 10&nbsp;kJ, deși este mult mai mică decât supercondensatorul. Avantajul condensatorului este altul: își cedează energia foarte repede. De aceea îl folosim când avem nevoie de putere mare pentru scurt timp, de exemplu la pornirea unui autobuz electric.` },
    { t: "exemplu", titlu: "Problemă rezolvată: blițul", enunt: "Condensatorul blițului are capacitatea de 100&nbsp;μF și este încărcat la 300&nbsp;V. Ce energie se transformă în lumină și căldură la descărcare? Ce putere medie are blițul, dacă descărcarea durează 1&nbsp;ms?",
      seDa: [`${q("C")} = 100&nbsp;μF`, `${q("U")} = 300&nbsp;V`, `${q("t")} = 1&nbsp;ms`], si: [`${q("C")} = ${s("1", -4, "F")}; ${q("t")} = ${s("1", -3, "s")}`],
      pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`10<sup>−4</sup> × 300<sup>2</sup>`, "2")}&nbsp;J = 4,5&nbsp;J`, `Puterea medie: ${fr(q("W"), q("t"))} = ${fr("4,5&nbsp;J", `10<sup>−3</sup>&nbsp;s`)} = 4500&nbsp;W`], r: `${q("W")} = 4,5&nbsp;J; puterea medie 4,5&nbsp;kW` },
    { t: "exemplu", titlu: "Problemă rezolvată: defibrilatorul", enunt: "Defibrilatorul trebuie să dea o energie de 200&nbsp;J. Condensatorul lui are capacitatea de 100&nbsp;μF. La ce tensiune se încarcă și ce sarcină acumulează?",
      seDa: [`${q("W")} = 200&nbsp;J`, `${q("C")} = 100&nbsp;μF`], si: [`${q("C")} = ${s("1", -4, "F")}`],
      pasi: [`Din formula energiei: ${q("U")}<sup>2</sup> = ${fr(`2${q("W")}`, `${q("C")}`)} = ${fr(`2 × 200`, `10<sup>−4</sup>`)}&nbsp;V<sup>2</sup> = 4${p10(6)}&nbsp;V<sup>2</sup>, de unde ${q("U")} = 2${p10(3)}&nbsp;V = 2000&nbsp;V`,
        `${q("q")} = ${q("C")}${q("U")} = 10<sup>−4</sup> × 2000&nbsp;C = 0,2&nbsp;C`], r: `${q("U")} = 2000&nbsp;V; ${q("q")} = 0,2&nbsp;C` },
    { t: "exemplu", titlu: "Problemă rezolvată: supercondensatorul", enunt: "Un supercondensator are capacitatea de 3000&nbsp;F și tensiunea de 2,7&nbsp;V. Ce energie acumulează? La ce înălțime ar putea ridica această energie un elev cu masa de 60&nbsp;kg, dacă nu ar exista pierderi?",
      seDa: [`${q("C")} = 3000&nbsp;F`, `${q("U")} = 2,7&nbsp;V`, `<i>m</i> = 60&nbsp;kg`], si: [`<i>g</i> = 9,8&nbsp;m/s²`],
      pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`3000 × 2,7<sup>2</sup>`, `2`)}&nbsp;J = 10&nbsp;935&nbsp;J`,
        `Energia trece în energie potențială: ${q("W")} = <i>mgh</i>; <i>h</i> = ${fr(`${q("W")}`, `<i>mg</i>`)} = ${fr(`10&nbsp;935`, `60 × 9,8`)}&nbsp;m ≈ 18,6&nbsp;m`], r: `${q("W")} ≈ 10,9&nbsp;kJ; <i>h</i> ≈ 18,6&nbsp;m` },
    { t: "exemplu", real: true, titlu: "Problemă rezolvată: energia condensatoarelor grupate", enunt: "Condensatoarele de 2&nbsp;μF și 6&nbsp;μF se leagă la o sursă de 12&nbsp;V, întâi în paralel, apoi în serie. În ce caz energia acumulată este mai mare și de câte ori?",
      seDa: [`${q("C1")} = 2&nbsp;μF; ${q("C2")} = 6&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("6", -6, "F")}`],
      pasi: [`În paralel: ${q("Cp")} = 8&nbsp;μF; ${sb("W", "p")} = ${fr(`${q("Cp")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`8${p10(-6)} × 12<sup>2</sup>`, `2`)}&nbsp;J = ${s("5,76", -4, "J")}`,
        `În serie: ${q("Cs")} = 1,5&nbsp;μF; ${sb("W", "s")} = ${fr(`${q("Cs")}${q("U")}<sup>2</sup>`, `2`)} = ${fr(`1,5${p10(-6)} × 12<sup>2</sup>`, `2`)}&nbsp;J = ${s("1,08", -4, "J")}`,
        `Raportul: ${fr(`${sb("W", "p")}`, `${sb("W", "s")}`)} = ${fr(`5,76`, `1,08`)} ≈ 5,3`], r: `în paralel, de circa 5,3 ori` },
    { t: "fig", id: "foto-baterii47", foto: "img/t47-baterii.webp", alt: "Rafturi metalice cu multe condensatoare cenușii și izolatori de porțelan, într-o stație electrică", cap: "Baterii de condensatoare într-o stație electrică (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 48.4, y: 25.1, t: "Condensatoarele", d: "Fiecare cutie este un condensator. Cele legate în paralel măresc capacitatea, iar cele legate în serie împart între ele tensiunea înaltă.", k: ["cut"] },
        { x: 41.8, y: 7.9, t: "Izolatorii", d: "Țin firele aflate la tensiune înaltă departe de cutiile metalice.", k: ["iz"] },
        { x: 37.6, y: 66.1, t: "Stelajul", d: "Susține cutiile și le ține departe de pământ.", k: ["st"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Defibrilatorul folosit la oprirea inimii acumulează în condensator o energie de 150–360&nbsp;J la o tensiune de câteva mii de volți și o descarcă prin pieptul pacientului în câteva milisecunde. În rețelele electrice, bateriile de condensatoare de mare capacitate netezesc variațiile bruște ale tensiunii." },
    { t: "ret", titlu: "Reține", h: `<p>Energia condensatorului încărcat: ${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}.</p><p>Energia este repartizată în volumul ocupat de câmp, cu densitatea ${q("w")} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}.</p>` },
    { t: "marimi", lista: ["W", "q", "U", "C", "w", "Vol", "E", "eps0", "epsr"] },
    { t: "concepte", lista: ["energia câmpului electric", "energia condensatorului", "densitatea de energie"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Capacitatea condensatorului a crescut de 2 ori, iar tensiunea a rămas aceeași. Cum s-a schimbat energia?", opt: ["A crescut de 2 ori", "A crescut de 4 ori", "A scăzut de 2 ori", "Nu s-a schimbat"], c: 0, ex: "W = CU²/2 este direct proporțională cu C la U constant." },
    { id: "q2", tip: "unic", text: "De ce în formula W = qU/2 apare factorul 1/2?", opt: ["Doar o armătură are sarcină", "La încărcare tensiunea crește treptat de la 0 la U", "Jumătate din energie se pierde mereu", "Câmpul există doar în jumătate din condensator"], c: 1, ex: "Lucrul la încărcare se calculează cu tensiunea medie U/2." },
    { id: "q3", tip: "af", text: "Energia condensatorului încărcat este repartizată în volumul dintre armături, unde există câmpul.", c: true, ex: "Adevărat. Energia aparține câmpului electric." },
    { id: "q4", tip: "comp", text: "Unitatea densității de energie a câmpului în SI este J/m___ .", c: ["3", "³"], ex: "Joule pe metru cub." },
    { id: "q5", tip: "mult", text: "Care formule exprimă corect energia condensatorului?", opt: ["W = qU/2", "W = CU²/2", "W = q²/(2C)", "W = CU/2"], c: [0, 1, 2], ex: "CU/2 este jumătate din sarcină, nu o energie." },
    { id: "q6", tip: "unic", text: "Un condensator deconectat de la sursă, cu sarcina constantă, are capacitatea micșorată de 2 ori. Cum se schimbă energia lui?", opt: ["Scade de 2 ori", "Crește de 2 ori", "Crește de 4 ori", "Nu se schimbă"], c: 1, ex: "La sarcină constantă W = q²/(2C): C mai mică, energie mai mare. Diferența provine din lucrul forței exterioare care a depărtat armăturile." },
    { id: "q7", tip: "unic", text: "Ce se întâmplă cu energia condensatorului la descărcarea prin bec?", opt: ["Dispare", "Se transformă în lumină și căldură", "Rămâne în condensator", "Trece în sursă"], c: 1, ex: "Energia nu dispare: se transformă în alte forme." },
    { id: "q8", tip: "af", text: "Intensitatea câmpului dintre armături a crescut de 3 ori. Densitatea de energie a crescut de 9 ori.", c: true, ex: "Adevărat: w = ε₀εrE²/2." },
    { id: "q9", tip: "pot", text: "Potrivește mărimea cu unitatea ei.", st: ["Energia W", "Densitatea de energie w", "Capacitatea C", "Tensiunea U"], dr: ["F", "V", "J", "J/m³"], c: [2, 3, 0, 1], ex: "[W] = J; [w] = J/m³; [C] = F; [U] = V." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un condensator cu capacitatea de 10&nbsp;μF este încărcat la 200&nbsp;V. Ce energie are?",
      cer: [{ l: q("W"), u: "J", v: 0.2 }], indiciu: "W = CU²/2.",
      rez: { seDa: [`${q("C")} = 10&nbsp;μF`, `${q("U")} = 200&nbsp;V`], si: [`${q("C")} = ${s("1", -5, "F")}`], pasi: [`${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`10<sup>−5</sup> × 200<sup>2</sup>`, "2")}&nbsp;J = 0,2&nbsp;J`], r: `${q("W")} = 0,2&nbsp;J` } },
    { id: "p2", nivel: 1, text: "Un condensator are sarcina de 4&nbsp;mC la tensiunea de 500&nbsp;V. Determină energia lui.",
      cer: [{ l: q("W"), u: "J", v: 1 }], indiciu: "W = qU/2.",
      rez: { seDa: [`${q("q")} = 4&nbsp;mC`, `${q("U")} = 500&nbsp;V`], si: [`${q("q")} = ${s("4", -3, "C")}`], pasi: [`${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`4${p10(-3)} × 500`, "2")}&nbsp;J = 1&nbsp;J`], r: `${q("W")} = 1&nbsp;J` } },
    { id: "p3", nivel: 2, text: "Condensatorul unui defibrilator are capacitatea de 50&nbsp;μF. La ce tensiune trebuie încărcat ca să acumuleze energia de 225&nbsp;J?",
      cer: [{ l: q("U"), u: "V", v: 3000 }], indiciu: "Din W = CU²/2 exprimă U.",
      rez: { seDa: [`${q("C")} = 50&nbsp;μF`, `${q("W")} = 225&nbsp;J`], si: [`${q("C")} = ${s("5", -5, "F")}`], pasi: [`${q("U")} = ${rad(fr(`2${q("W")}`, q("C")))} = ${rad(fr("2 × 225", `5${p10(-5)}`))}&nbsp;V = ${rad(`9${p10(6)}`)}&nbsp;V = 3000&nbsp;V`], r: `${q("U")} = 3&nbsp;kV` } },
    { id: "p4", nivel: 2, text: "Un condensator plan încărcat are energia de 2&nbsp;mJ și este deconectat de la sursă. Distanța dintre armături este mărită de 2 ori. Determină noua energie a condensatorului și lucrul forței exterioare care a depărtat armăturile.",
      cer: [{ l: `${q("W")}′`, u: U(-3, "J"), v: 4 }, { l: q("L"), u: U(-3, "J"), v: 2 }], indiciu: "Sarcina rămâne aceeași, capacitatea scade de 2 ori, iar W = q²/(2C).",
      rez: { seDa: [`${q("W")} = 2&nbsp;mJ`, `${q("d")}′ = 2${q("d")}`, `${q("q")} = const`], si: [`${q("W")} = ${s("2", -3, "J")}`], pasi: [`${q("C")}′ = ${fr(q("C"), "2")}, deci ${q("W")}′ = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}′`)} = 2${q("W")} = 4&nbsp;mJ`, `Creșterea energiei provine din lucrul forței exterioare: ${q("L")} = ${q("W")}′ − ${q("W")} = 2&nbsp;mJ`], r: `${q("W")}′ = 4&nbsp;mJ; ${q("L")} = 2&nbsp;mJ` } },
    { id: "p5", nivel: 2, text: `Determină densitatea de energie a câmpului electric în aer, când intensitatea lui este de ${s("3", 6, "V/m")} (valoarea la care aerul se străpunge).`,
      cer: [{ l: q("w"), u: "J/m³", v: 39.8 }], indiciu: "w = ε₀E²/2.",
      rez: { seDa: [`${q("E")} = ${s("3", 6, "V/m")}`, `${q("epsr")} = 1`], si: ["datele sunt în SI"], pasi: [`${q("w")} = ${fr(`${q("eps0")}${q("E")}<sup>2</sup>`, "2")} = ${fr(`8,85${p10(-12)} × 9${p10(12)}`, "2")}&nbsp;J/m³ ≈ 39,8&nbsp;J/m³`], r: `${q("w")} ≈ 39,8&nbsp;J/m³` } },
    { id: "p6", nivel: 3, text: "Un condensator plan cu aer are armături de 200&nbsp;cm² aflate la 2&nbsp;mm una de alta și este încărcat la 400&nbsp;V. Determină energia lui și densitatea de energie a câmpului dintre armături.",
      cer: [{ l: q("W"), u: U(-6, "J"), v: 7.08 }, { l: q("w"), u: "J/m³", v: 0.177 }], indiciu: "Calculează C, apoi W = CU²/2. Pentru densitate află E = U/d.",
      rez: { seDa: [`${q("S")} = 200&nbsp;cm²`, `${q("d")} = 2&nbsp;mm`, `${q("U")} = 400&nbsp;V`], si: [`${q("S")} = 0,02&nbsp;m²; ${q("d")} = ${s("2", -3, "m")}`], pasi: [`${q("C")} = ${fr(`8,85${p10(-12)} × 0,02`, `2${p10(-3)}`)}&nbsp;F = ${s("8,85", -11, "F")}`, `${q("W")} = ${fr(`8,85${p10(-11)} × 400<sup>2</sup>`, "2")}&nbsp;J ≈ ${s("7,08", -6, "J")}`, `${q("E")} = ${fr(q("U"), q("d"))} = ${s("2", 5, "V/m")}; ${q("w")} = ${fr(`8,85${p10(-12)} × (2${p10(5)})<sup>2</sup>`, "2")}&nbsp;J/m³ = 0,177&nbsp;J/m³`, `Verificare: ${q("w")} · ${q("S")}${q("d")} = 0,177 × 4${p10(-5)}&nbsp;J ≈ ${s("7,08", -6, "J")}`], r: `${q("W")} ≈ 7,08&nbsp;μJ; ${q("w")} ≈ 0,177&nbsp;J/m³` } },
    { id: "p7", nivel: 3, real: true, text: "Un condensator de 2&nbsp;μF, încărcat la 100&nbsp;V, este legat în paralel cu un condensator neîncărcat de 3&nbsp;μF. Determină tensiunea comună și cantitatea de energie transformată în căldură în firele de legătură.",
      cer: [{ l: `${q("U")}′`, u: "V", v: 40 }, { l: "Q", u: U(-3, "J"), v: 6 }], indiciu: "Sarcina totală se păstrează și se repartizează pe capacitatea C₁ + C₂.",
      rez: { seDa: [`${q("C1")} = 2&nbsp;μF; ${q("U")} = 100&nbsp;V`, `${q("C2")} = 3&nbsp;μF`], si: [`${q("C1")} = ${s("2", -6, "F")}; ${q("C2")} = ${s("3", -6, "F")}`], pasi: [`${q("q")} = ${q("C1")}${q("U")} = 200&nbsp;μC; ${q("U")}′ = ${fr(q("q"), `${q("C1")} + ${q("C2")}`)} = ${fr("200&nbsp;μC", "5&nbsp;μF")} = 40&nbsp;V`, `${sb("W", "1")} = ${fr(`2${p10(-6)} × 100<sup>2</sup>`, "2")}&nbsp;J = 0,01&nbsp;J; ${sb("W", "2")} = ${fr(`5${p10(-6)} × 40<sup>2</sup>`, "2")}&nbsp;J = 0,004&nbsp;J`, `Q = ${sb("W", "1")} − ${sb("W", "2")} = 0,006&nbsp;J`], r: `${q("U")}′ = 40&nbsp;V; Q = 6&nbsp;mJ` } }
  ]
};

/* ===================== 4.8 (e) ===================== */
T["4-8"] = {
  intro: "Liniile de câmp arată direcția forțelor. Există și o a doua „hartă” a câmpului, care arată unde potențialul este același. Afli ce sunt suprafețele echipotențiale și cum sunt așezate față de liniile de câmp.",
  invata: [
    { t: "fig", id: "foto-terase", foto: "img/t48-terase.webp", alt: "Dealuri verzi cu terase curbate, văzute de sus", cap: "Terasele de pe deal: pe fiecare terasă înălțimea este aceeași (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 52.6, t: "O terasă", d: "Mergi pe ea fără să urci sau să cobori: lucrul forței de greutate este zero. La fel, pe o suprafață echipotențială lucrul câmpului electric este zero.", k: ["niv"] },
        { x: 65.5, y: 51.6, t: "Cărarea", d: "Trece de la o terasă la alta. Aici înălțimea se schimbă, iar forța de greutate efectuează lucru.", k: ["pot"] },
        { x: 75.1, y: 39.7, t: "Terasele înguste", d: "Acolo unde dealul este mai abrupt, terasele sunt mai înguste. La fel, liniile echipotențiale sunt mai apropiate unde câmpul este mai intens.", k: ["des"] }
      ] },
    { t: "def", titlu: "Suprafața echipotențială", h: `<p><b>Suprafața echipotențială</b> este locul geometric al punctelor câmpului care au același potențial.</p>` },
    { t: "fig", id: "foto-harta", foto: "img/t48-harta.webp", alt: "O hartă topografică veche cu multe curbe de nivel și o busolă pe o masă de lemn", cap: "Harta topografică seamănă cu harta potențialului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41.7, y: 31.1, t: "Curba de nivel", d: "Unește locurile cu aceeași înălțime. Linia echipotențială unește punctele cu același potențial.", k: ["c"] },
        { x: 51.3, y: 58.9, t: "Curbele dese", d: "Panta este mare. În câmpul electric liniile dese arată o intensitate mare.", k: ["d"] },
        { x: 73.3, y: 25.1, t: "Curbele rare", d: "Terenul este mai lin. În câmpul electric liniile rare arată un câmp slab.", k: ["r"] }
      ] },
    { t: "p", h: `Pe o suprafață echipotențială tensiunea dintre oricare două puncte este zero, deci <b>lucrul câmpului la deplasarea unei sarcini pe această suprafață este nul</b>. Forța ${q("q0")}${q("E")} nu efectuează lucru doar dacă este perpendiculară pe deplasare. Rezultă că <b>liniile de câmp sunt perpendiculare pe suprafețele echipotențiale</b> și sunt orientate spre suprafețele cu potențial mai mic.` },
    { t: "fig", id: "foto-echipot", foto: "img/t41-fond.webp", alt: "Sfere echipotențiale în jurul unei sarcini pozitive și plane echipotențiale într-un câmp omogen, perpendiculare pe liniile de câmp", cap: "Suprafețele echipotențiale (punctat) și liniile de câmp. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 4.5, y: 8.2, t: "Sarcina punctiformă", d: "Suprafețele echipotențiale sunt sfere concentrice cu centrul în sarcină (în desen, cercuri), iar liniile de câmp sunt razele lor.", k: ["q", "sp", "lp"] },
        { x: 55.7, y: 8.2, t: "Câmpul omogen", d: "Suprafețele echipotențiale sunt plane paralele, perpendiculare pe liniile de câmp. La distanțe egale între ele, potențialul scade cu aceeași valoare: U = Ed.", k: ["lo", "po"] }
      ] },
    { t: "sim", nume: "echipot" },
    { t: "fig", id: "foto-tava", foto: "img/t48-tava.webp", alt: "O tavă de sticlă cu apă, doi electrozi drepți, o sursă și un multimetru", cap: "Căutăm liniile echipotențiale într-o tavă cu apă (imagine ilustrativă, valorile sunt un exemplu). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 26.2, y: 44, t: "Electrodul", d: "Este din metal, deci toate punctele lui au același potențial: aici 10&nbsp;V, iar la celălalt electrod 0.", k: ["el"] },
        { x: 52.1, y: 55.6, t: "Sonda multimetrului", d: "O mutăm prin apă. Punctele în care aparatul arată aceeași tensiune se însemnează pe hârtia milimetrică.", k: ["so"] },
        { x: 67.0, y: 51.6, t: "Liniile echipotențiale", d: "Între electrozii drepți ele sunt aproape drepte și paralele cu electrozii.", k: ["lin"] }
      ] },
    { t: "p", h: `Dacă desenăm suprafețele echipotențiale cu același pas de potențial (de exemplu, din 10 în 10&nbsp;V), ele sunt mai apropiate acolo unde câmpul este mai intens. Suprafața oricărui conductor aflat în echilibru electrostatic este o suprafață echipotențială.` },
    { t: "fig", id: "foto-ecg", foto: "img/t48-ecg.webp", alt: "Un pacient întins, cu electrozi prinși la mână și la picior, lângă un electrocardiograf", cap: "Electrocardiograma: se măsoară diferențe de potențial pe piele (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 32.1, y: 57.7, t: "Electrodul de la mână", d: "Are potențialul pielii din acel loc.", k: ["el"] },
        { x: 61.5, y: 36.5, t: "Electrodul de la picior", d: "Între el și cel de la mână apare o tensiune de circa 1&nbsp;mV, care se schimbă la fiecare bătaie a inimii.", k: ["el"] },
        { x: 84.1, y: 44.3, t: "Electrocardiograful", d: "Amplifică tensiunea și o desenează în funcție de timp. Medicul vede dacă inima bate normal.", k: ["ap"] }
      ] },
    { t: "fig", id: "foto-liniar", foto: "img/t48-linie.webp", alt: "Un electrician în costum argintiu, într-o nacelă, lângă firele unei linii de înaltă tensiune", cap: "Lucru la o linie aflată sub tensiune (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 55.1, y: 46.3, t: "Costumul conductor", d: "Este făcut cu fibre metalice și legat la fir. Costumul și firul au același potențial, de aceea prin corp nu trece curent.", k: ["cos"] },
        { x: 24.6, y: 45.0, t: "Firele liniei", d: "Se află la o tensiune de sute de mii de volți față de pământ.", k: ["f"] },
        { x: 85.2, y: 17.2, t: "Izolatorul", d: "Între capetele lui este toată tensiunea dintre fir și stâlp.", k: ["iz"] },
        { x: 80.4, y: 57.1, t: "Brațul nacelei", d: "Are o porțiune izolatoare: electricianul nu este legat de pământ. Așa lucrează numai specialiștii instruiți.", k: ["br"] }
      ] },
    { t: "exemplu", titlu: "Problemă rezolvată: suprafețe din 50 în 50 V", enunt: "Într-un câmp omogen cu intensitatea de 200&nbsp;V/m se desenează suprafețele echipotențiale din 50 în 50&nbsp;V. La ce distanță una de alta se află ele?",
      seDa: [`${q("E")} = 200&nbsp;V/m`, `${q("U")} = 50&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${q("d")} = ${fr(q("U"), q("E"))} = ${fr("50&nbsp;V", "200&nbsp;V/m")} = 0,25&nbsp;m`], r: `${q("d")} = 25&nbsp;cm` },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde întâlnim potențialul egal</b> <table class="tab"><tr><th>Situația</th><th>Ce are același potențial</th><th>De ce contează</th></tr><tr><td>Pasărea pe firul electric</td><td>firul și ambele picioare</td><td>prin corp nu trece curent</td></tr><tr><td>Mașina lovită de fulger</td><td>toată caroseria metalică</td><td>pasagerii nu ating puncte cu potențiale diferite</td></tr><tr><td>Mașina de spălat cu împământare</td><td>carcasa și Pământul</td><td>dacă un fir atinge carcasa, siguranța întrerupe curentul</td></tr><tr><td>Pielea pacientului la electrocardiogramă</td><td>punctele nu au același potențial</td><td>diferențele, de circa 1&nbsp;mV, arată cum bate inima</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: tava cu apă", enunt: `Într-o tavă cu apă doi electrozi drepți, aflați la 24&nbsp;cm unul de altul, sunt legați la o sursă de 12&nbsp;V. Elevii caută cu voltmetrul liniile echipotențiale din 2 în 2&nbsp;V. Ce intensitate are câmpul și la ce distanță una de alta sunt liniile? Câmpul se consideră omogen.`,
      seDa: [`<i>d</i><sub>0</sub> = 24&nbsp;cm`, `<i>U</i><sub>0</sub> = 12&nbsp;V`, `${q("U")} = 2&nbsp;V`], si: [`<i>d</i><sub>0</sub> = 0,24&nbsp;m`],
      pasi: [`${q("E")} = ${fr(`<i>U</i><sub>0</sub>`, `<i>d</i><sub>0</sub>`)} = ${fr(`12&nbsp;V`, `0,24&nbsp;m`)} = 50&nbsp;V/m`, `${q("d")} = ${fr(`${q("U")}`, `${q("E")}`)} = ${fr(`2&nbsp;V`, `50&nbsp;V/m`)} = 0,04&nbsp;m`, `Între electrozi se pot desena 5 linii: 10, 8, 6, 4 și 2&nbsp;V.`], r: `${q("E")} = 50&nbsp;V/m; ${q("d")} = 4&nbsp;cm` },
    { t: "exemplu", titlu: "Problemă rezolvată: firul căzut și tensiunea de pas", enunt: `Lângă un fir de înaltă tensiune căzut la pământ, potențialul solului scade cu 400&nbsp;V la fiecare metru depărtare de fir. Ce tensiune apare între picioarele unui om care face un pas de 80&nbsp;cm spre fir? Dar la un pas de 10&nbsp;cm? Dar dacă ambele picioare sunt pe aceeași linie echipotențială?`,
      seDa: [`${q("E")} = 400&nbsp;V/m`, `<i>d</i><sub>1</sub> = 80&nbsp;cm`, `<i>d</i><sub>2</sub> = 10&nbsp;cm`], si: [`<i>d</i><sub>1</sub> = 0,8&nbsp;m`, `<i>d</i><sub>2</sub> = 0,1&nbsp;m`],
      pasi: [`<i>U</i><sub>1</sub> = ${q("E")}<i>d</i><sub>1</sub> = 400 × 0,8&nbsp;V = 320&nbsp;V`, `<i>U</i><sub>2</sub> = ${q("E")}<i>d</i><sub>2</sub> = 400 × 0,1&nbsp;V = 40&nbsp;V`, `Pe aceeași linie echipotențială: <i>U</i><sub>3</sub> = 0.`, `Nu te apropia de un fir căzut și sună la 112. Dacă ești deja aproape, îndepărtează-te cu pași foarte mici, fără să ridici tălpile.`], r: `<i>U</i><sub>1</sub> = 320&nbsp;V; <i>U</i><sub>2</sub> = 40&nbsp;V; <i>U</i><sub>3</sub> = 0` },
    { t: "exemplu", titlu: "Problemă rezolvată: lucrul de la o suprafață la alta", enunt: `O sarcină de 5&nbsp;nC trece de pe suprafața echipotențială de 300&nbsp;V pe cea de 100&nbsp;V, apoi parcurge 20&nbsp;cm pe suprafața de 100&nbsp;V. Ce lucru efectuează câmpul pe fiecare porțiune?`,
      seDa: [`${q("q")} = 5&nbsp;nC`, `${q("phi1")} = 300&nbsp;V`, `${q("phi2")} = 100&nbsp;V`], si: [`${q("q")} = 5·10<sup>−9</sup>&nbsp;C`],
      pasi: [`<i>L</i><sub>1</sub> = ${q("q")}(${q("phi1")} − ${q("phi2")}) = 5·10<sup>−9</sup> × 200&nbsp;J = 10<sup>−6</sup>&nbsp;J`, `Pe suprafața de 100&nbsp;V potențialul nu se schimbă, deci <i>L</i><sub>2</sub> = 0, oricât de lung este drumul.`], r: `<i>L</i><sub>1</sub> = 1&nbsp;μJ; <i>L</i><sub>2</sub> = 0` },
    { t: "ret", titlu: "Reține", h: `<p>Suprafața echipotențială unește punctele cu același potențial. Pe ea lucrul câmpului este nul, iar liniile de câmp sunt perpendiculare pe ea și orientate spre potențiale mai mici.</p>` },
    { t: "marimi", lista: ["phi", "U", "E", "d", "L"] },
    { t: "concepte", lista: ["suprafață echipotențială", "linii de câmp"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce lucru efectuează câmpul la deplasarea unei sarcini pe o suprafață echipotențială?", opt: ["Pozitiv", "Negativ", "Nul", "Depinde de sarcină"], c: 2, ex: "Tensiunea dintre punctele suprafeței este zero, deci L = qU = 0." },
    { id: "q2", tip: "unic", text: "Ce formă au suprafețele echipotențiale ale unei sarcini punctiforme?", opt: ["Plane", "Sfere concentrice", "Cilindri", "Raze care pleacă din sarcină"], c: 1, ex: "Toate punctele aflate la aceeași distanță de sarcină au același potențial." },
    { id: "q3", tip: "af", text: "Liniile de câmp sunt perpendiculare pe suprafețele echipotențiale.", c: true, ex: "Adevărat. Altfel câmpul ar efectua lucru la deplasarea pe suprafață." },
    { id: "q4", tip: "unic", text: "Spre ce suprafețe sunt orientate liniile de câmp?", opt: ["Spre potențiale mai mari", "Spre potențiale mai mici", "Paralel cu ele", "Nu există o regulă"], c: 1, ex: "Vectorul E este orientat în sensul micșorării potențialului." },
    { id: "q5", tip: "af", text: "Suprafața unui conductor aflat în echilibru electrostatic este echipotențială.", c: true, ex: "Adevărat. Toate punctele conductorului au același potențial." },
    { id: "q6", tip: "unic", text: "Suprafețele echipotențiale desenate cu același pas de potențial sunt mai dese acolo unde:", opt: ["câmpul este mai slab", "câmpul este mai intens", "potențialul este nul", "nu există sarcini"], c: 1, ex: "d = U/E: la E mai mare, aceeași tensiune corespunde unei distanțe mai mici." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Într-un câmp omogen cu intensitatea de 200&nbsp;V/m, care este distanța dintre suprafețele echipotențiale ale căror potențiale diferă cu 50&nbsp;V?",
      cer: [{ l: q("d"), u: "m", v: 0.25 }], indiciu: "d = U/E.",
      rez: { seDa: [`${q("E")} = 200&nbsp;V/m`, `${q("U")} = 50&nbsp;V`], si: ["datele sunt în SI"], pasi: [`${q("d")} = ${fr(q("U"), q("E"))} = 0,25&nbsp;m`], r: `${q("d")} = 0,25&nbsp;m` } },
    { id: "p2", nivel: 2, text: "Care este raza suprafeței echipotențiale cu potențialul de 300&nbsp;V a câmpului creat de o sarcină punctiformă de 10&nbsp;nC (în aer)?",
      cer: [{ l: q("r"), u: "m", v: 0.3 }], indiciu: "Din φ = kQ/r exprimă r.",
      rez: { seDa: [`${q("Q")} = 10&nbsp;nC`, `${q("phi")} = 300&nbsp;V`], si: [`${q("Q")} = ${s("1", -8, "C")}`], pasi: [`${q("r")} = ${fr(`${q("kc")}${q("Q")}`, q("phi"))} = ${fr(`9${p10(9)} × 10<sup>−8</sup>`, "300")}&nbsp;m = 0,3&nbsp;m`], r: `${q("r")} = 30&nbsp;cm` } },
    { id: "p3", nivel: 2, text: "O sarcină de 2&nbsp;μC este deplasată pe suprafața echipotențială de 300&nbsp;V pe un drum cu lungimea de 40&nbsp;cm. Ce lucru efectuează câmpul?",
      cer: [{ l: q("L"), u: "J", v: 0 }], indiciu: "Ce tensiune există între punctele unei suprafețe echipotențiale?",
      rez: { seDa: [`${q("q0")} = 2&nbsp;μC`, `${q("phi1")} = ${q("phi2")} = 300&nbsp;V`], si: [`${q("q0")} = ${s("2", -6, "C")}`], pasi: [`${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")} · 0 = 0`], r: `${q("L")} = 0` } },
    { id: "p4", nivel: 3, text: "Determină distanța dintre suprafețele echipotențiale de 300&nbsp;V și de 200&nbsp;V ale câmpului unei sarcini punctiforme de 10&nbsp;nC aflate în aer.",
      cer: [{ l: "Δr", u: "m", v: 0.15 }], indiciu: "Află raza fiecărei sfere echipotențiale.",
      rez: { seDa: [`${q("Q")} = 10&nbsp;nC`, `${q("phi1")} = 300&nbsp;V; ${q("phi2")} = 200&nbsp;V`], si: [`${q("Q")} = ${s("1", -8, "C")}`], pasi: [`${sb("r", "1")} = ${fr("90", "300")}&nbsp;m = 0,3&nbsp;m; ${sb("r", "2")} = ${fr("90", "200")}&nbsp;m = 0,45&nbsp;m`, `Δr = 0,45 − 0,3 = 0,15&nbsp;m`, "Între 400&nbsp;V și 300&nbsp;V distanța ar fi doar 7,5&nbsp;cm: aproape de sarcină suprafețele sunt mai dese."], r: "Δr = 15&nbsp;cm" } }
  ]
};

/* ===================== 4.9 (e) ===================== */
T["4-9"] = {
  intro: "Și un singur conductor, departe de alte corpuri, poate acumula sarcină. Afli de ce depinde capacitatea unei sfere conductoare și cât de mare este capacitatea întregului Pământ.",
  invata: [
    { t: "fig", id: "foto-vdg", foto: "img/t49-vdg.webp", alt: "Un generator Van de Graaff cu o sferă metalică lucioasă pe o coloană transparentă", cap: "Generatorul Van de Graaff: sfera lui este un conductor izolat (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 19.8, t: "Sfera", d: "Este departe de alte corpuri și izolată de Pământ. Sarcina se așază pe suprafața ei exterioară.", k: ["sf"] },
        { x: 52.5, y: 50.9, t: "Coloana", d: "Este din plastic izolator, de aceea sarcina nu trece în Pământ.", k: ["col"] },
        { x: 48.4, y: 72.1, t: "Cureaua", d: "Transportă sarcina de jos în sus. Potențialul sferei crește până când aerul din jur se străpunge și apare scânteia.", k: ["cur"] }
      ] },
    { t: "def", titlu: "Capacitatea conductorului izolat", h: `<p>Capacitatea unui conductor izolat este raportul dintre sarcina lui și potențialul lui (cu potențialul punctelor foarte îndepărtate luat zero): ${q("C")} = ${q("q")}/${q("phi")}. Ea depinde de forma și dimensiunile conductorului și de mediul din jur, dar nu de sarcină.</p>` },
    { t: "fig", id: "foto-vase", foto: "img/t49-vase.webp", alt: "Doi cilindri de sticlă, unul îngust și unul larg, cu apă până la același nivel", cap: "Comparație: două vase cu apă până la același nivel (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 45.1, y: 39.9, t: "Nivelul apei", d: "Seamănă cu potențialul φ. În ambele vase este același.", k: ["niv"] },
        { x: 32.7, y: 62.2, t: "Vasul îngust", d: "Îi trebuie puțină apă ca să ajungă la acest nivel. Așa se comportă un conductor cu capacitate mică.", k: ["lat"] },
        { x: 62.7, y: 62.2, t: "Vasul larg", d: "Pentru același nivel îi trebuie mai multă apă. Așa se comportă un conductor cu capacitate mare: la același potențial are mai multă sarcină.", k: ["lat"] }
      ] },
    { t: "p", h: `Pentru o sferă cu raza ${q("Rs")}, potențialul este ${q("phi")} = ${q("q")}/(4π${q("eps0")}${q("epsr")}${q("Rs")}). Împărțind sarcina la potențial obținem capacitatea sferei: ea este proporțională cu raza.` },
    { t: "fbox", titlu: "capacității sferei conductoare", f: `${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}`, q: ["C", "eps0", "epsr", "Rs"], forme: { Rs: `${q("Rs")} = ${fr(q("C"), `4π${q("eps0")}${q("epsr")}`)}` }, nota: `În aer: ${q("C")} = ${fr(q("Rs"), q("kc"))}, adică aproximativ ${s("1,11", -10, "F")} pentru fiecare metru de rază.` },
    { t: "fig", id: "foto-sfere", foto: "img/t49-sfere.webp", alt: "Trei sfere metalice de mărimi diferite pe suporturi izolatoare de sticlă", cap: "Capacitatea unei sfere aflate în aer crește proporțional cu raza (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 21.8, y: 47.6, t: "Sfera mică", d: "La raza de 6&nbsp;cm capacitatea este de numai 6,7&nbsp;pF.", k: ["raza"] },
        { x: 50.0, y: 44.3, t: "Sfera mijlocie", d: "La o rază de 10&nbsp;cm capacitatea este de 11&nbsp;pF. Fiecare centimetru de rază adaugă circa 1,1&nbsp;pF.", k: ["raza"] },
        { x: 22.0, y: 63.5, t: "Suportul de sticlă", d: "Izolează sfera de Pământ. Fără el sarcina s-ar scurge.", k: ["st"] }
      ] },
    { t: "sim", nume: "sferaC" },
    { t: "fig", id: "foto-pamant", foto: "img/t49-pamant.webp", alt: "Pământul văzut din spațiu, cu raza marcată, și un condensator electrolitic alături", cap: "Pământul ca o sferă conductoare: capacitatea lui este cât a unui condensator obișnuit. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 52.1, y: 39.7, t: "Pământul", d: "Are capacitatea mult mai mare decât corpurile din laborator. De aceea potențialul lui practic nu se schimbă când îi transmitem sarcină.", k: ["p"] },
        { x: 19.3, y: 43.7, t: "Condensatorul electrolitic", d: "Un condensator cât un deget poate avea aceeași capacitate, deoarece armăturile lui sunt foarte apropiate.", k: ["co"] },
        { x: 71.4, y: 35.7, t: "Raza Pământului", d: "C = R/k = 6,4·10⁶ : 9·10⁹ F ≈ 7,1·10⁻⁴ F.", k: ["raza"] }
      ] },
    { t: "p", h: `Chiar și Pământul, cu raza de 6400&nbsp;km, are o capacitate de numai aproximativ 710&nbsp;μF, cât un condensator electrolitic obișnuit. Un condensator plan cu aer de aceeași capacitate, cu armăturile la 0,05&nbsp;mm una de alta, ar avea aria armăturilor de circa 4000&nbsp;m². Iată de ce condensatoarele, cu armături apropiate, acumulează mult mai multă sarcină decât conductoarele izolate de aceleași dimensiuni.` },
    { t: "exemplu", titlu: "Problemă rezolvată: capacitatea Pământului", enunt: "Determină capacitatea Pământului, considerându-l o sferă conductoare cu raza de 6400&nbsp;km.",
      seDa: [`${q("Rs")} = 6400&nbsp;km`], si: [`${q("Rs")} = ${s("6,4", 6, "m")}`], pasi: [`${q("C")} = ${fr(q("Rs"), q("kc"))} = ${fr(`6,4${p10(6)}`, `9${p10(9)}`)}&nbsp;F ≈ ${s("7,1", -4, "F")}`], r: `${q("C")} ≈ 710&nbsp;μF` },
    { t: "fig", id: "foto-ecran", foto: "img/t49-ecran.webp", alt: "Un deget atinge ecranul unui telefon așezat pe masă", cap: "Ecranul tactil simte capacitatea degetului (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 47.6, y: 41.0, t: "Degetul", d: "Este conductor. Când se apropie de ecran, schimbă puțin capacitatea electrozilor din acel loc.", k: ["deg"] },
        { x: 64.0, y: 52.9, t: "Rețeaua de electrozi", d: "Sub sticlă se află electrozi transparenți, așezați în rânduri și coloane (aici desenați). Telefonul măsoară capacitatea la fiecare intersecție și află unde este degetul.", k: ["gr"] },
        { x: 9.7, y: 31.7, t: "Corpul omului", d: "Este un conductor cu capacitatea de circa 100&nbsp;pF. O mănușă obișnuită ține degetul prea departe, de aceea ecranul nu răspunde.", k: ["om"] }
      ] },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce capacitate au corpurile din jur</b> <table class="tab"><tr><th>Corpul</th><th>Capacitatea aproximativă</th><th>Ce observăm</th></tr><tr><td>Sfera generatorului Van de Graaff din clasă</td><td>10&nbsp;pF</td><td>ajunge la sute de mii de volți cu numai câțiva microcoulombi</td></tr><tr><td>Corpul omului</td><td>100&nbsp;pF</td><td>după mersul pe covor ajunge la mii de volți și sare o scânteie</td></tr><tr><td>Automobilul pe anvelope de cauciuc</td><td>sute de pF</td><td>uneori te curentezi când atingi portiera</td></tr><tr><td>Pământul</td><td>710&nbsp;μF</td><td>la împământare primește sarcina, iar potențialul lui practic nu se schimbă</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: generatorul Van de Graaff", enunt: `Sfera unui generator Van de Graaff din laborator are raza de 12&nbsp;cm. Aerul se străpunge când intensitatea câmpului ajunge la 3·10<sup>6</sup>&nbsp;V/m. Ce capacitate are sfera, până la ce potențial și cu ce sarcină maximă poate fi încărcată?`,
      seDa: [`${q("Rs")} = 12&nbsp;cm`, `${q("E")} = 3·10<sup>6</sup>&nbsp;V/m`], si: [`${q("Rs")} = 0,12&nbsp;m`],
      pasi: [`${q("C")} = ${fr(`${q("Rs")}`, `${q("kc")}`)} = ${fr(`0,12`, `9·10<sup>9</sup>`)}&nbsp;F ≈ 1,33·10<sup>−11</sup>&nbsp;F`, `La suprafața sferei ${q("E")} = ${fr(`${q("kc")}${q("q")}`, `${q("Rs")}<sup>2</sup>`)}, iar ${q("phi")} = ${fr(`${q("kc")}${q("q")}`, `${q("Rs")}`)}, deci ${q("phi")} = ${q("E")}${q("Rs")} = 3·10<sup>6</sup> × 0,12&nbsp;V = 3,6·10<sup>5</sup>&nbsp;V`, `${q("q")} = ${q("C")}${q("phi")} = 1,33·10<sup>−11</sup> × 3,6·10<sup>5</sup>&nbsp;C ≈ 4,8·10<sup>−6</sup>&nbsp;C`], r: `${q("C")} ≈ 13,3&nbsp;pF; ${q("phi")} = 360&nbsp;kV; ${q("q")} ≈ 4,8&nbsp;μC` },
    { t: "exemplu", titlu: "Problemă rezolvată: omul ca un conductor izolat", enunt: `Corpul unui om are capacitatea de aproximativ 100&nbsp;pF. După ce merge pe un covor sintetic, omul are potențialul de 8&nbsp;kV. Ce sarcină s-a acumulat pe corp? Ce rază ar avea o sferă cu aceeași capacitate?`,
      seDa: [`${q("C")} = 100&nbsp;pF`, `${q("phi")} = 8&nbsp;kV`], si: [`${q("C")} = 10<sup>−10</sup>&nbsp;F`, `${q("phi")} = 8000&nbsp;V`],
      pasi: [`${q("q")} = ${q("C")}${q("phi")} = 10<sup>−10</sup> × 8000&nbsp;C = 8·10<sup>−7</sup>&nbsp;C`, `${q("Rs")} = ${q("kc")}${q("C")} = 9·10<sup>9</sup> × 10<sup>−10</sup>&nbsp;m = 0,9&nbsp;m`], r: `${q("q")} = 0,8&nbsp;μC; ${q("Rs")} = 0,9&nbsp;m` },
    { t: "exemplu", titlu: "Problemă rezolvată: două sfere legate cu un fir", enunt: `O sferă metalică cu raza de 10&nbsp;cm are sarcina de 8&nbsp;nC. Ea se leagă printr-un fir lung și subțire cu o sferă neîncărcată cu raza de 30&nbsp;cm, aflată departe. Ce potențial se stabilește și ce sarcină are fiecare sferă?`,
      seDa: [`<i>R</i><sub>1</sub> = 10&nbsp;cm`, `<i>R</i><sub>2</sub> = 30&nbsp;cm`, `${q("q")} = 8&nbsp;nC`], si: [`<i>R</i><sub>1</sub> = 0,1&nbsp;m`, `<i>R</i><sub>2</sub> = 0,3&nbsp;m`, `${q("q")} = 8·10<sup>−9</sup>&nbsp;C`],
      pasi: [`După legare sferele au același potențial, iar sarcina totală se păstrează: ${q("q")} = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)${q("phi")}.`, `${q("phi")} = ${fr(`${q("kc")}${q("q")}`, `<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>`)} = ${fr(`9·10<sup>9</sup> × 8·10<sup>−9</sup>`, `0,4`)}&nbsp;V = 180&nbsp;V`, `<i>q</i><sub>1</sub> = ${fr(`<i>R</i><sub>1</sub>${q("phi")}`, `${q("kc")}`)} = ${fr(`0,1 × 180`, `9·10<sup>9</sup>`)}&nbsp;C = 2·10<sup>−9</sup>&nbsp;C`, `<i>q</i><sub>2</sub> = ${q("q")} − <i>q</i><sub>1</sub> = 6·10<sup>−9</sup>&nbsp;C`, `Sfera cu raza de 3 ori mai mare ia de 3 ori mai multă sarcină. Din același motiv, un corp legat la Pământ îi cedează practic toată sarcina.`], r: `${q("phi")} = 180&nbsp;V; <i>q</i><sub>1</sub> = 2&nbsp;nC; <i>q</i><sub>2</sub> = 6&nbsp;nC` },
    { t: "ret", titlu: "Reține", h: `<p>Capacitatea conductorului izolat: ${q("C")} = ${q("q")}/${q("phi")}. Sfera: ${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}, proporțională cu raza.</p>` },
    { t: "marimi", lista: ["C", "q", "phi", "Rs", "eps0", "epsr"] },
    { t: "concepte", lista: ["conductor izolat", "capacitatea sferei"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Raza unei sfere conductoare a crescut de 3 ori. Cum s-a schimbat capacitatea ei?", opt: ["A crescut de 3 ori", "A crescut de 9 ori", "A scăzut de 3 ori", "Nu s-a schimbat"], c: 0, ex: "C = 4πε₀εrR este proporțională cu raza." },
    { id: "q2", tip: "af", text: "Capacitatea unei sfere conductoare crește dacă îi mărim sarcina.", c: false, ex: "Fals. Potențialul crește proporțional cu sarcina, iar raportul q/φ rămâne constant." },
    { id: "q3", tip: "unic", text: "Care este, aproximativ, capacitatea Pământului?", opt: ["710&nbsp;F", "710&nbsp;μF", "710&nbsp;pF", "7,1&nbsp;F"], c: 1, ex: `C = R/k = 6,4${p10(6)} / 9${p10(9)} F ≈ 7,1${p10(-4)} F.` },
    { id: "q4", tip: "unic", text: "Cum se schimbă capacitatea unei sfere scufundate în petrol (εr = 2,1)?", opt: ["Crește de 2,1 ori", "Scade de 2,1 ori", "Nu se schimbă", "Devine nulă"], c: 0, ex: "C este proporțională cu εr." },
    { id: "q5", tip: "af", text: "Un condensator acumulează, la aceeași tensiune, mult mai multă sarcină decât o sferă izolată de dimensiuni asemănătoare.", c: true, ex: "Adevărat. Armăturile apropiate și dielectricul măresc mult capacitatea." },
    { id: "q6", tip: "comp", text: "Capacitatea unei sfere în aer este C = R/k, unde k = ___ ·10⁹ N·m²/C².", num: true, c: [9], ex: "k = 1/(4πε₀) = 9·10⁹ N·m²/C²." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină capacitatea unei sfere metalice cu raza de 9&nbsp;cm aflate în aer.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 1 }], indiciu: "C = R/k.",
      rez: { seDa: [`${q("Rs")} = 9&nbsp;cm`], si: [`${q("Rs")} = 0,09&nbsp;m`], pasi: [`${q("C")} = ${fr(q("Rs"), q("kc"))} = ${fr("0,09", `9${p10(9)}`)}&nbsp;F = ${s("1", -11, "F")}`], r: `${q("C")} = 10&nbsp;pF` } },
    { id: "p2", nivel: 1, text: "O sferă conductoare cu capacitatea de 10&nbsp;pF este încărcată la potențialul de 3000&nbsp;V. Ce sarcină are?",
      cer: [{ l: q("q"), u: U(-8, "C"), v: 3 }], indiciu: "q = Cφ.",
      rez: { seDa: [`${q("C")} = 10&nbsp;pF`, `${q("phi")} = 3000&nbsp;V`], si: [`${q("C")} = ${s("1", -11, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("phi")} = 10<sup>−11</sup> × 3000&nbsp;C = ${s("3", -8, "C")}`], r: `${q("q")} = 30&nbsp;nC` } },
    { id: "p3", nivel: 2, text: "Ce rază ar trebui să aibă o sferă conductoare izolată, aflată în aer, ca să aibă capacitatea de 1&nbsp;μF?",
      cer: [{ l: q("Rs"), u: "m", v: 9000 }], indiciu: "R = kC.",
      rez: { seDa: [`${q("C")} = 1&nbsp;μF`], si: [`${q("C")} = ${s("1", -6, "F")}`], pasi: [`${q("Rs")} = ${q("kc")}${q("C")} = 9${p10(9)} × 10<sup>−6</sup>&nbsp;m = 9000&nbsp;m`], r: `${q("Rs")} = 9&nbsp;km: un singur microfarad cere o sferă uriașă` } },
    { id: "p4", nivel: 3, text: "O sferă metalică cu raza de 5&nbsp;cm se află în petrol (εr = 2) și are sarcina de 2&nbsp;nC. Determină capacitatea și potențialul sferei.",
      cer: [{ l: q("C"), u: U(-11, "F"), v: 1.111 }, { l: q("phi"), u: "V", v: 180 }], indiciu: "C = 4πε₀εrR = εrR/k, apoi φ = q/C.",
      rez: { seDa: [`${q("Rs")} = 5&nbsp;cm`, `${q("epsr")} = 2`, `${q("q")} = 2&nbsp;nC`], si: [`${q("Rs")} = 0,05&nbsp;m; ${q("q")} = ${s("2", -9, "C")}`], pasi: [`${q("C")} = ${fr(`${q("epsr")}${q("Rs")}`, q("kc"))} = ${fr("2 × 0,05", `9${p10(9)}`)}&nbsp;F ≈ ${s("1,11", -11, "F")}`, `${q("phi")} = ${fr(q("q"), q("C"))} = ${fr(`2${p10(-9)}`, `1,11${p10(-11)}`)}&nbsp;V ≈ 180&nbsp;V`], r: `${q("C")} ≈ 11,1&nbsp;pF; ${q("phi")} ≈ 180&nbsp;V` } }
  ]
};

/* ===================== 4.10 (e) ===================== */
T["4-10"] = {
  intro: "În tubul catodic, în microscopul electronic și în acceleratoarele de particule, câmpul electric dirijează fascicule de electroni și de protoni. Afli cum se mișcă o particulă încărcată într-un câmp electric omogen.",
  invata: [
    { t: "p", h: `Asupra particulei cu sarcina ${q("q")} și masa ${q("m")}, aflate într-un câmp omogen, acționează forța constantă ${q("F")} = ${q("q")}${q("E")}. Conform legii a doua a lui Newton, particula capătă o accelerație constantă. Forța de greutate a particulelor elementare este neglijabil de mică în comparație cu forța electrică.` },
    { t: "fbox", titlu: "accelerației particulei", f: `${q("a")} = ${fr(`|${q("q")}|${q("E")}`, q("m"))}`, q: ["a", "q", "E", "m"], nota: "Pentru particula pozitivă accelerația are sensul lui E, iar pentru cea negativă (electronul) sensul opus." },
    { t: "p", h: `<b>Accelerarea în lungul liniilor.</b> Dacă particula intră în câmp paralel cu liniile, ea se mișcă rectiliniu uniform accelerat sau încetinit. Lucrul câmpului ${q("q")}${q("U")} schimbă energia cinetică: ${q("m")}${q("v")}<sup>2</sup>/2 − ${q("m")}${q("v0")}<sup>2</sup>/2 = ${q("q")}${q("U")}.` },
    { t: "fbox", titlu: "vitezei după trecerea tensiunii U", f: `${q("v")} = ${rad(`${q("v0")}<sup>2</sup> + ${fr(`2${q("q")}${q("U")}`, q("m"))}`)}`, q: ["v", "v0", "q", "U", "m"] },
    { t: "fig", id: "foto-accel", foto: "img/t410-accel.webp", alt: "Un tunel lung cu un șir de secțiuni din cupru ale unui accelerator", cap: "Un accelerator liniar de particule (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 38.7, y: 55.6, t: "Secțiunea acceleratoare", d: "În ea câmpul electric împinge particula înainte. După fiecare secțiune energia particulei crește.", k: ["t"] },
        { x: 4.5, y: 60.2, t: "Tubul cu vid", d: "Aerul este scos, ca particulele să nu se ciocnească de molecule.", k: ["v"] },
        { x: 73.3, y: 50.9, t: "Șirul de secțiuni", d: "Particula primește energie pas cu pas. Așa ajunge la energii mari fără o singură tensiune uriașă.", k: ["sens"] }
      ] },
    { t: "fig", id: "foto-micro", foto: "img/t410-micro.webp", alt: "Un microscop electronic cu o coloană metalică înaltă și un monitor cu imaginea unui grăunte de polen", cap: "Microscopul electronic (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 42.6, y: 14.6, t: "Tunul electronic", d: "Aici electronii sunt accelerați de o tensiune de zeci sau sute de mii de volți.", k: ["t"] },
        { x: 42.6, y: 52.9, t: "Coloana cu vid", d: "Fasciculul coboară prin ea și este concentrat pe probă.", k: ["col"] },
        { x: 69.6, y: 59.5, t: "Imaginea", d: "Un grăunte de polen mărit de mii de ori. Microscopul electronic arată detalii mult mai mici decât cel optic.", k: ["m"] }
      ] },
    { t: "p", h: `<b>Devierea.</b> Dacă particula intră perpendicular pe liniile câmpului, cu viteza ${q("v0")}, mișcarea ei seamănă cu a unui corp aruncat orizontal în câmpul gravitațional: în lungul plăcilor viteza rămâne ${q("v0")}, iar perpendicular pe ele particula se mișcă uniform accelerat. Traiectoria este un arc de <b>parabolă</b>.` },
    { t: "fig", id: "foto-bila", foto: "img/t410-bila.webp", alt: "Șapte poziții ale unei bile care cade de pe masă pe un arc de parabolă", cap: "O bilă aruncată orizontal, fotografiată la intervale de timp egale (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 54.7, y: 25.9, t: "Pe orizontală", d: "Distanțele parcurse în timpi egali sunt egale: viteza orizontală nu se schimbă. La fel se mișcă electronul în lungul plăcilor.", k: ["oriz"] },
        { x: 64.0, y: 82.7, t: "Pe verticală", d: "Forța de greutate este constantă, deci mișcarea este uniform accelerată. La electron rolul ei îl are forța electrică F = eE.", k: ["g"] },
        { x: 74.4, y: 62.2, t: "Parabola", d: "Cele două mișcări împreună dau un arc de parabolă, atât pentru bilă, cât și pentru electron.", k: ["d"] }
      ] },
    { t: "fig", id: "foto-deviere", foto: "img/t41-fond.webp", alt: "Un electron intră între două plăci metalice și este deviat spre placa pozitivă pe un arc de parabolă", cap: "Electronul este deviat spre placa pozitivă. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 71.4, y: 24.6, t: "Plăcile condensatorului", d: "Placa de sus este pozitivă, cea de jos negativă: câmpul E este orientat în jos.", k: ["placi"] },
        { x: 11.2, y: 56.9, t: `Viteza inițială ${q("v0")}`, d: "Electronul intră în câmp paralel cu plăcile.", k: ["v0"] },
        { x: 45.5, y: 31.5, t: "Forța F", d: "Asupra electronului forța este opusă lui E, adică în sus, spre placa pozitivă. Ea este constantă în tot spațiul dintre plăci.", k: ["f"] },
        { x: 86.3, y: 27.1, t: "Devierea y", d: "La ieșire electronul s-a deplasat cu y = at²/2, unde t = l/v₀; apoi se mișcă rectiliniu.", k: ["y"] }
      ] },
    { t: "sim", nume: "particula" },
    { t: "fig", id: "foto-jet", foto: "img/t410-jet.webp", alt: "O duză trimite un șir de picături de cerneală printre două plăci metalice, iar picăturile sunt deviate în sus", cap: "Imprimanta industrială cu jet de cerneală (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 8.9, y: 50.3, t: "Duza", d: "Împrăștie cerneala în picături mici. La ieșire ele primesc sarcină negativă.", k: ["d"] },
        { x: 53.9, y: 33.1, t: "Plăcile de deviere", d: "Câmpul dintre plăci împinge picăturile încărcate spre placa pozitivă, pe un arc de parabolă.", k: ["pl"] },
        { x: 88.8, y: 44.3, t: "După plăci", d: "Picătura zboară aproape rectiliniu. Cu cât are sarcina mai mare, cu atât ajunge mai sus pe ambalaj.", k: ["dr"] }
      ] },
    { t: "fig", id: "foto-oscil", foto: "img/t410-oscil.webp", alt: "Un osciloscop vechi cu ecran verde pe care se vede o sinusoidă", cap: "Osciloscopul arată cum se schimbă o tensiune în timp (imagine ilustrativă). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 45.4, y: 34.4, t: "Ecranul", d: "Fasciculul de electroni lovește ecranul, iar punctul lovit luminează. Mișcându-se repede, punctul desenează o curbă.", k: ["ec"] },
        { x: 64.7, y: 60.2, t: "Butoanele", d: "Cu ele schimbăm câți volți și câte milisecunde corespund unei diviziuni de pe ecran.", k: ["b"] }
      ] },
    { t: "fig", id: "foto-catodic", foto: "img/t410-tub.webp", alt: "Un tub catodic de sticlă cu tun electronic, plăci de deviere și ecran", cap: "Tubul catodic al osciloscopului (imagine ilustrativă, fasciculul este desenat). Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.6, y: 50.3, t: "Tunul electronic", d: "Un filament cald emite electroni, iar o tensiune de câteva mii de volți îi accelerează.", k: ["tun"] },
        { x: 41.7, y: 58.2, t: "Plăcile de deviere", d: "O pereche deviază fasciculul pe orizontală, cealaltă pe verticală.", k: ["pl"] },
        { x: 63.2, y: 50.5, t: "Fasciculul", d: "În tub este vid, de aceea electronii ajung la ecran fără să se ciocnească de aer.", k: ["fa"] },
        { x: 84.1, y: 33.1, t: "Ecranul", d: "Este acoperit cu o substanță care luminează unde o lovesc electronii.", k: ["ec"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "În osciloscop, fasciculul de electroni trece printre două perechi de plăci: una îl deviază pe orizontală, cealaltă pe verticală. Tensiunile aplicate plăcilor „desenează” pe ecran graficul semnalului studiat. Și televizoarele vechi aveau tub catodic, dar în ele fasciculul era deviat cu câmpul magnetic al unor bobine." },
    { t: "exemplu", titlu: "Problemă rezolvată: protonul și electronul", enunt: `Ce accelerație capătă un proton și un electron în câmpul omogen cu intensitatea de 100&nbsp;V/m? (mₚ = ${MPR}, mₑ = ${MEL})`,
      seDa: [`${q("E")} = 100&nbsp;V/m`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"],
      pasi: [`Protonul: ${q("a")} = ${fr(`${q("e")}${q("E")}`, "mₚ")} = ${fr(`1,6${p10(-19)} × 100`, `1,67${p10(-27)}`)}&nbsp;m/s² ≈ ${s("9,58", 9, "m/s²")}`, `Electronul: ${q("a")} = ${fr(`1,6${p10(-17)}`, `9,1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("1,76", 13, "m/s²")}, de aproape 1840 de ori mai mare, deoarece masa lui este mult mai mică`], r: `${s("9,58", 9, "m/s²")} și ${s("1,76", 13, "m/s²")}` },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: unde câmpul electric dirijează particule</b> <table class="tab"><tr><th>Dispozitivul</th><th>Particulele</th><th>Ce face câmpul electric</th></tr><tr><td>Osciloscopul cu tub catodic</td><td>electroni</td><td>deviază fasciculul și desenează graficul tensiunii</td></tr><tr><td>Aparatul de radiografie</td><td>electroni</td><td>îi accelerează la zeci de mii de volți; când lovesc metalul apar raze X</td></tr><tr><td>Acceleratorul medical</td><td>electroni</td><td>le dă energie mare, folosită la tratarea tumorilor</td></tr><tr><td>Imprimanta industrială, care scrie data pe ambalaje</td><td>picături de cerneală încărcate</td><td>deviază fiecare picătură spre locul ei</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: electronul din osciloscop", enunt: `În tubul unui osciloscop, electronii pornesc din repaus și sunt accelerați de o tensiune de 2&nbsp;kV. Ce energie cinetică și ce viteză capătă un electron? (${q("m")} = 9,1·10<sup>−31</sup>&nbsp;kg)`,
      seDa: [`${q("U")} = 2&nbsp;kV`, `${q("v0")} = 0`, `${q("e")} = 1,6·10<sup>−19</sup>&nbsp;C`], si: [`${q("U")} = 2000&nbsp;V`],
      pasi: [`Lucrul câmpului trece în energie cinetică: <i>E</i><sub>c</sub> = ${q("e")}${q("U")} = 1,6·10<sup>−19</sup> × 2000&nbsp;J = 3,2·10<sup>−16</sup>&nbsp;J`, `${q("v")}<sup>2</sup> = ${fr(`2<i>E</i><sub>c</sub>`, `${q("m")}`)} = ${fr(`6,4·10<sup>−16</sup>`, `9,1·10<sup>−31</sup>`)}&nbsp;m²/s² ≈ 7,03·10<sup>14</sup>&nbsp;m²/s²`, `${q("v")} ≈ 2,65·10<sup>7</sup>&nbsp;m/s`], r: `<i>E</i><sub>c</sub> = 3,2·10<sup>−16</sup>&nbsp;J; ${q("v")} ≈ 2,65·10<sup>7</sup>&nbsp;m/s` },
    { t: "exemplu", titlu: "Problemă rezolvată: cât urcă punctul de pe ecran", enunt: `Electronii accelerați de tensiunea de 2&nbsp;kV intră apoi paralel între două plăci de deviere cu lungimea de 4&nbsp;cm, aflate la 1&nbsp;cm una de alta. Între plăci tensiunea este de 50&nbsp;V, iar ecranul se află la 20&nbsp;cm de capătul plăcilor. Cu cât se deplasează punctul luminos pe ecran?`,
      seDa: [`<i>U</i><sub>0</sub> = 2&nbsp;kV`, `${q("U")} = 50&nbsp;V`, `${q("l")} = 4&nbsp;cm`, `${q("d")} = 1&nbsp;cm`, `<i>l</i><sub>1</sub> = 20&nbsp;cm`], si: [`<i>U</i><sub>0</sub> = 2000&nbsp;V`, `${q("l")} = 0,04&nbsp;m`, `${q("d")} = 0,01&nbsp;m`, `<i>l</i><sub>1</sub> = 0,2&nbsp;m`],
      pasi: [`Din accelerare: ${q("m")}${q("v0")}<sup>2</sup> = 2${q("e")}<i>U</i><sub>0</sub>. Între plăci ${q("a")} = ${fr(`${q("e")}${q("U")}`, `${q("m")}${q("d")}`)}, iar ${q("t")} = ${fr(`${q("l")}`, `${q("v0")}`)}.`, `<i>y</i><sub>1</sub> = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, `2`)} = ${fr(`${q("U")}${q("l")}<sup>2</sup>`, `4${q("d")}<i>U</i><sub>0</sub>`)} = ${fr(`50 × 0,04<sup>2</sup>`, `4 × 0,01 × 2000`)}&nbsp;m = 10<sup>−3</sup>&nbsp;m`, `După plăci electronul merge rectiliniu, sub un unghi cu tangenta tg α = ${fr(`2<i>y</i><sub>1</sub>`, `${q("l")}`)} = 0,05.`, `<i>y</i><sub>2</sub> = <i>l</i><sub>1</sub> · tg α = 0,2 × 0,05&nbsp;m = 0,01&nbsp;m`, `Deplasarea pe ecran: <i>y</i><sub>1</sub> + <i>y</i><sub>2</sub> = 0,011&nbsp;m`], r: `11&nbsp;mm` },
    { t: "exemplu", titlu: "Problemă rezolvată: picătura de cerneală", enunt: `Într-o imprimantă industrială o picătură cu masa de 10<sup>−10</sup>&nbsp;kg și sarcina de 2·10<sup>−13</sup>&nbsp;C intră cu viteza de 20&nbsp;m/s între plăci cu lungimea de 2&nbsp;cm, unde câmpul are intensitatea de 10<sup>6</sup>&nbsp;V/m. Cu cât este deviată la ieșirea dintre plăci? Se poate neglija forța de greutate?`,
      seDa: [`${q("m")} = 10<sup>−10</sup>&nbsp;kg`, `${q("q")} = 2·10<sup>−13</sup>&nbsp;C`, `${q("v0")} = 20&nbsp;m/s`, `${q("l")} = 2&nbsp;cm`, `${q("E")} = 10<sup>6</sup>&nbsp;V/m`], si: [`${q("l")} = 0,02&nbsp;m`],
      pasi: [`${q("F")} = ${q("q")}${q("E")} = 2·10<sup>−13</sup> × 10<sup>6</sup>&nbsp;N = 2·10<sup>−7</sup>&nbsp;N`, `${q("a")} = ${fr(`${q("F")}`, `${q("m")}`)} = 2000&nbsp;m/s²; ${q("t")} = ${fr(`${q("l")}`, `${q("v0")}`)} = 10<sup>−3</sup>&nbsp;s`, `<i>y</i> = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, `2`)} = ${fr(`2000 × 10<sup>−6</sup>`, `2`)}&nbsp;m = 10<sup>−3</sup>&nbsp;m`, `Forța de greutate este ${q("m")}${q("g")} ≈ 10<sup>−9</sup>&nbsp;N, de 200 de ori mai mică decât ${q("F")}, deci o putem neglija.`], r: `<i>y</i> = 1&nbsp;mm` },
    { t: "ret", titlu: "Reține", h: `<p>În câmp omogen particula are accelerația constantă ${q("a")} = |${q("q")}|${q("E")}/${q("m")}. În lungul liniilor ea este accelerată sau frânată: ${q("v")}<sup>2</sup> = ${q("v0")}<sup>2</sup> + 2${q("q")}${q("U")}/${q("m")}. Perpendicular pe linii ea este deviată pe un arc de parabolă.</p>` },
    { t: "marimi", lista: ["a", "q", "E", "m", "v", "v0", "U"] },
    { t: "concepte", lista: ["accelerarea particulelor", "devierea fasciculului", "tub catodic"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Un electron se află în repaus într-un câmp electric omogen orientat spre dreapta. Cum începe să se miște?", opt: ["Spre dreapta, accelerat", "Spre stânga, accelerat", "Rămâne în repaus", "Uniform spre dreapta"], c: 1, ex: "Forța asupra electronului este opusă lui E." },
    { id: "q2", tip: "unic", text: "Ce traiectorie are un proton care intră perpendicular pe liniile unui câmp omogen?", opt: ["Dreaptă", "Cerc", "Arc de parabolă", "Spirală"], c: 2, ex: "Mișcarea este ca a unui corp aruncat orizontal." },
    { id: "q3", tip: "af", text: "Protonul și electronul aflate în același câmp au accelerații egale în modul.", c: false, ex: "Fals. Sarcinile au același modul, dar masa electronului este de circa 1840 de ori mai mică." },
    { id: "q4", tip: "mult", text: "Unde se folosește mișcarea particulelor în câmp electric?", opt: ["În osciloscop", "În acceleratoarele de particule", "În microscopul electronic", "În termometrul cu mercur"], c: [0, 1, 2], ex: "Termometrul nu folosește particule încărcate dirijate de câmp." },
    { id: "q5", tip: "unic", text: "Un proton este accelerat din repaus de tensiunea U. De câte ori crește viteza lui finală dacă tensiunea crește de 4 ori?", opt: ["De 2 ori", "De 4 ori", "De 16 ori", "Nu se schimbă"], c: 0, ex: "v = √(2qU/m) este proporțională cu √U." },
    { id: "q6", tip: "af", text: "Forța de greutate a unui electron aflat într-un câmp electric obișnuit este neglijabilă în comparație cu forța electrică.", c: true, ex: `Adevărat. mg ≈ 10<sup>−29</sup> N, iar eE ≈ 10<sup>−17</sup> N chiar și pentru E = 100 V/m.` }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: `Ce accelerație capătă un electron într-un câmp omogen cu intensitatea de 1000&nbsp;V/m? (mₑ = ${MEL})`,
      cer: [{ l: q("a"), u: U(14, "m/s²"), v: 1.758 }], indiciu: "a = eE/m.",
      rez: { seDa: [`${q("E")} = 1000&nbsp;V/m`, `${q("m")} = ${MEL}`, `${q("e")} = ${EL}`], si: ["datele sunt în SI"], pasi: [`${q("a")} = ${fr(`${q("e")}${q("E")}`, q("m"))} = ${fr(`1,6${p10(-19)} × 1000`, `9,1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("1,76", 14, "m/s²")}`], r: `${q("a")} ≈ ${s("1,76", 14, "m/s²")}` } },
    { id: "p2", nivel: 2, text: `Un proton aflat în repaus este accelerat de tensiunea de 500&nbsp;V. Ce viteză capătă? (mₚ = ${MPR})`,
      cer: [{ l: q("v"), u: U(5, "m/s"), v: 3.095 }], indiciu: "v = √(2eU/m).",
      rez: { seDa: [`${q("U")} = 500&nbsp;V`, `${q("m")} = ${MPR}`, `${q("v0")} = 0`], si: ["datele sunt în SI"], pasi: [`${q("v")} = ${rad(fr(`2${q("e")}${q("U")}`, q("m")))} = ${rad(fr(`2 × 1,6${p10(-19)} × 500`, `1,67${p10(-27)}`))}&nbsp;m/s ≈ ${s("3,1", 5, "m/s")}`], r: `${q("v")} ≈ ${s("3,1", 5, "m/s")}` } },
    { id: "p3", nivel: 2, text: `Un electron cu viteza de ${s("1", 7, "m/s")} intră într-un câmp care îl frânează, în lungul liniilor. Ce tensiune trebuie să străbată ca să se oprească? (mₑ = ${MEL})`,
      cer: [{ l: q("U"), u: "V", v: 284.4 }], indiciu: "Energia cinetică inițială este egală cu lucrul forței de frânare: mv₀²/2 = eU.",
      rez: { seDa: [`${q("v0")} = ${s("1", 7, "m/s")}`, `${q("m")} = ${MEL}`], si: ["datele sunt în SI"], pasi: [`${q("U")} = ${fr(`${q("m")}${q("v0")}<sup>2</sup>`, `2${q("e")}`)} = ${fr(`9,1${p10(-31)} × 10<sup>14</sup>`, `2 × 1,6${p10(-19)}`)}&nbsp;V ≈ 284&nbsp;V`], r: `${q("U")} ≈ 284&nbsp;V` } },
    { id: "p4", nivel: 3, text: `Un electron intră cu viteza de ${s("2", 7, "m/s")} paralel cu plăcile unui condensator plan cu lungimea de 5&nbsp;cm. Distanța dintre plăci este de 2&nbsp;cm, iar tensiunea dintre ele este de 100&nbsp;V. Cu cât este deviat electronul la ieșirea din condensator? (mₑ = ${MEL})`,
      cer: [{ l: "y", u: U(-3, "m"), v: 2.747 }], indiciu: "E = U/d, a = eE/m, timpul de zbor t = l/v₀, iar y = at²/2.",
      rez: { seDa: [`${q("v0")} = ${s("2", 7, "m/s")}`, `${q("l")} = 5&nbsp;cm`, `${q("d")} = 2&nbsp;cm`, `${q("U")} = 100&nbsp;V`], si: [`${q("l")} = 0,05&nbsp;m; ${q("d")} = 0,02&nbsp;m`], pasi: [`${q("E")} = ${fr(q("U"), q("d"))} = 5000&nbsp;V/m; ${q("a")} = ${fr(`1,6${p10(-19)} × 5000`, `9,1${p10(-31)}`)}&nbsp;m/s² ≈ ${s("8,79", 14, "m/s²")}`, `${q("t")} = ${fr(q("l"), q("v0"))} = ${fr("0,05", `2${p10(7)}`)}&nbsp;s = ${s("2,5", -9, "s")}`, `y = ${fr(`${q("a")}${q("t")}<sup>2</sup>`, "2")} = ${fr(`8,79${p10(14)} × (2,5${p10(-9)})<sup>2</sup>`, "2")}&nbsp;m ≈ ${s("2,75", -3, "m")}`, "Devierea este mai mică decât jumătate din distanța dintre plăci (1&nbsp;cm), deci electronul iese din condensator."], r: "y ≈ 2,75&nbsp;mm, spre placa pozitivă" } }
  ]
};

/* ===================== Lucrarea de laborator* (profil real) ===================== */
P["c4-lab"] = {
  tip: "lab", cap: "c4", profil: "real", lab: "labCapacitate", titlu: "Lucrare de laborator. Determinarea capacității condensatoarelor",
  scop: "Determinarea capacității a două condensatoare și studiul grupării lor în paralel și în serie.",
  teorie: `<p>Când un condensator încărcat se descarcă printr-un microampermetru, acul aparatului deviază brusc, apoi revine încet la zero. Deviația maximă a acului, <i>n</i> diviziuni, este proporțională cu sarcina care a trecut prin aparat: ${q("q")} ∼ <i>n</i>.</p>
    <p>Încărcăm de la aceeași sursă, deci la aceeași tensiune ${q("U")}, un condensator de capacitate cunoscută ${q("C0")} și un condensator de capacitate necunoscută ${q("C")}. Din ${q("q")} = ${q("C")}${q("U")} rezultă:</p>
    <p style="text-align:center">${q("C")} = ${fr("<i>n</i>", "<i>n</i><sub>0</sub>")} · ${q("C0")}</p>
    <p>Cu aceeași metodă măsurăm capacitatea grupării în paralel și în serie și comparăm rezultatele cu valorile teoretice: ${q("Cp")} = ${q("C1")} + ${q("C2")} și ${q("Cs")} = ${q("C1")}${q("C2")}/(${q("C1")} + ${q("C2")}).</p>
    <p><b>Aparate și materiale:</b> un condensator de capacitate cunoscută, două condensatoare de capacitate necunoscută, o sursă de tensiune continuă, un microampermetru, un întrerupător cu două poziții, fire de conexiune.</p>
    <p><b>Erorile.</b> Pentru fiecare măsurare calculezi <i>C</i><sub>i</sub>, apoi valoarea medie, eroarea absolută medie Δ<i>C</i> = (|Δ<i>C</i><sub>1</sub>| + |Δ<i>C</i><sub>2</sub>| + |Δ<i>C</i><sub>3</sub>|)/3 și eroarea relativă <i>ε</i> = Δ<i>C</i>/<i>C</i><sub>med</sub>.</p>
    <p><b>Întrebări:</b> 1. Care este esența metodei folosite? 2. De ce factori depinde capacitatea condensatorului și de ce ea nu depinde de tensiune?</p>`
};

/* ===================== Rezumat ===================== */
P["c4-rezumat"] = {
  tip: "rezumat", cap: "c4", titlu: "Rezumatul capitolului IV",
  cartonase: [
    ["Sarcina electrică", `Este discretă: ${q("q")} = ${q("Ne")}${q("e")}, cu ${q("e")} = ${EL}. Într-un sistem izolat suma algebrică a sarcinilor este constantă.`],
    ["Legea lui Coulomb", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}, ${q("kc")} = ${KC} = 1/(4π${q("eps0")}). Forțele mai multor sarcini se adună vectorial.`],
    ["Câmpul electrostatic", `Intensitatea: ${q("E")} = ${fr(q("F"), q("q0"))}, în N/C = V/m. Sarcina punctiformă: ${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}. Câmpurile se adună vectorial.`],
    ["Liniile de câmp", "Pornesc de la sarcinile pozitive, se termină pe cele negative, nu se intersectează. Între plăci încărcate opus câmpul este omogen."],
    ["Lucrul și potențialul", `Lucrul câmpului nu depinde de drum. ${q("phi")} = ${fr(q("Wp"), q("q0"))}; ${q("U")} = ${q("phi1")} − ${q("phi2")}; ${q("L")} = ${q("q0")}${q("U")}. Sarcina punctiformă: ${q("phi")} = ${q("kc")}${q("Q")}/(${q("epsr")}${q("r")}).`],
    ["Câmpul omogen", `${q("E")} = ${fr(q("U"), q("d"))}; vectorul E este orientat spre potențiale mai mici.`],
    ["Conductoarele (profil real)", "În echilibru: E = 0 în interior, sarcina pe suprafața exterioară, liniile perpendiculare pe suprafață, același potențial în toate punctele. Ecranarea electrostatică."],
    ["Dielectricii (profil real)", `Nu au sarcini libere. În câmp se polarizează; câmpul scade de ${q("epsr")} ori: ${q("E")} = ${fr(q("E0"), q("epsr"))}.`],
    ["Capacitatea", `${q("C")} = ${fr(q("q"), q("U"))}, în farazi. Condensatorul plan: ${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}.`],
    ["Gruparea (profil real)", `În paralel: ${q("Cp")} = ${q("C1")} + ${q("C2")}, aceeași tensiune. În serie: 1/${q("Cs")} = 1/${q("C1")} + 1/${q("C2")}, aceeași sarcină.`],
    ["Energia condensatorului", `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`${q("q")}<sup>2</sup>`, `2${q("C")}`)}; densitatea ${q("w")} = ${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>/2.`],
    ["Extindere", `Suprafețele echipotențiale sunt perpendiculare pe linii. Sfera: ${q("C")} = 4π${q("eps0")}${q("epsr")}${q("Rs")}. Particula în câmp: ${q("a")} = |${q("q")}|${q("E")}/${q("m")}.`]
  ],
  formule: [
    ["Sarcina corpului", `${q("q")} = ${q("Ne")}${q("e")}`, "C"],
    ["Legea lui Coulomb", `${q("F")} = ${q("kc")}${fr(`|${q("q1")}||${q("q2")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N"],
    ["Intensitatea câmpului", `${q("E")} = ${fr(q("F"), q("q0"))}`, "N/C"],
    ["Câmpul sarcinii punctiforme", `${q("E")} = ${q("kc")}${fr(`|${q("Q")}|`, `${q("epsr")}${q("r")}<sup>2</sup>`)}`, "N/C"],
    ["Potențialul", `${q("phi")} = ${fr(q("Wp"), q("q0"))}`, "V"],
    ["Potențialul sarcinii punctiforme", `${q("phi")} = ${q("kc")}${fr(q("Q"), `${q("epsr")}${q("r")}`)}`, "V"],
    ["Lucrul câmpului", `${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) = ${q("q0")}${q("U")}`, "J"],
    ["Câmpul omogen", `${q("E")} = ${fr(q("U"), q("d"))}`, "V/m"],
    ["Câmpul în dielectric (real)", `${q("E")} = ${fr(q("E0"), q("epsr"))}`, "V/m"],
    ["Capacitatea", `${q("C")} = ${fr(q("q"), q("U"))}`, "F"],
    ["Condensatorul plan", `${q("C")} = ${fr(`${q("eps0")}${q("epsr")}${q("S")}`, q("d"))}`, "F"],
    ["Gruparea în paralel (real)", `${q("Cp")} = ${q("C1")} + ${q("C2")}`, "F"],
    ["Gruparea în serie (real)", `${fr("1", q("Cs"))} = ${fr("1", q("C1"))} + ${fr("1", q("C2"))}`, "F"],
    ["Energia condensatorului", `${q("W")} = ${fr(`${q("C")}${q("U")}<sup>2</sup>`, "2")}`, "J"],
    ["Densitatea de energie", `${q("w")} = ${fr(`${q("eps0")}${q("epsr")}${q("E")}<sup>2</sup>`, "2")}`, "J/m³"]
  ],
  obiective: [
    "Pot explica electrizarea și pot aplica legea conservării sarcinii electrice.",
    "Pot aplica legea lui Coulomb și principiul suprapunerii forțelor.",
    "Pot calcula intensitatea câmpului electrostatic și pot desena liniile lui de câmp.",
    "Pot calcula lucrul câmpului, potențialul și tensiunea și pot folosi legătura E = U/d.",
    "Profilul real: pot explica comportarea conductoarelor și a dielectricilor în câmpul electrostatic.",
    "Pot calcula capacitatea condensatorului plan și pot explica rolul dielectricului.",
    "Profilul real: pot calcula capacitatea grupărilor de condensatoare și pot determina experimental capacitatea.",
    "Pot calcula energia condensatorului încărcat și densitatea de energie a câmpului."
  ],
  exemple: [
    { niv: "usor", text: "Două sarcini punctiforme de 3&nbsp;nC și 5&nbsp;nC se află în aer la 5&nbsp;cm una de alta. Determină forța de interacțiune.",
      rez: { seDa: [`${q("q1")} = 3&nbsp;nC`, `${q("q2")} = 5&nbsp;nC`, `${q("r")} = 5&nbsp;cm`], si: [`${q("q1")} = ${s("3", -9, "C")}; ${q("q2")} = ${s("5", -9, "C")}; ${q("r")} = 0,05&nbsp;m`], pasi: [`${q("F")} = ${q("kc")}${fr(`${q("q1")}${q("q2")}`, `${q("r")}<sup>2</sup>`)} = 9${p10(9)} × ${fr(`3${p10(-9)} × 5${p10(-9)}`, "0,05<sup>2</sup>")}&nbsp;N = ${s("5,4", -5, "N")}`], r: `${q("F")} = ${s("5,4", -5, "N")}` } },
    { niv: "usor", text: "Un condensator de 4&nbsp;μF este încărcat la 25&nbsp;V. Determină sarcina și energia lui.",
      rez: { seDa: [`${q("C")} = 4&nbsp;μF`, `${q("U")} = 25&nbsp;V`], si: [`${q("C")} = ${s("4", -6, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 4${p10(-6)} × 25&nbsp;C = ${s("1", -4, "C")}`, `${q("W")} = ${fr(`${q("q")}${q("U")}`, "2")} = ${fr(`10<sup>−4</sup> × 25`, "2")}&nbsp;J = ${s("1,25", -3, "J")}`], r: `${q("q")} = 0,1&nbsp;mC; ${q("W")} = 1,25&nbsp;mJ` } },
    { niv: "mediu", text: "Între două plăci paralele aflate la 4&nbsp;cm una de alta tensiunea este de 200&nbsp;V. Determină intensitatea câmpului și forța care acționează asupra unei sarcini de 5&nbsp;nC aflate între plăci.",
      rez: { seDa: [`${q("d")} = 4&nbsp;cm`, `${q("U")} = 200&nbsp;V`, `${q("q")} = 5&nbsp;nC`], si: [`${q("d")} = 0,04&nbsp;m; ${q("q")} = ${s("5", -9, "C")}`], pasi: [`${q("E")} = ${fr(q("U"), q("d"))} = ${fr("200", "0,04")}&nbsp;V/m = 5000&nbsp;V/m`, `${q("F")} = ${q("q")}${q("E")} = 5${p10(-9)} × 5000&nbsp;N = ${s("2,5", -5, "N")}`], r: `${q("E")} = 5000&nbsp;V/m; ${q("F")} = ${s("2,5", -5, "N")}` } },
    { niv: "mediu", text: "Un condensator plan cu aer, cu armături de 0,02&nbsp;m² aflate la 1&nbsp;mm, este umplut cu parafină (εr = 2,2) și conectat la 100&nbsp;V. Determină capacitatea și sarcina lui.",
      rez: { seDa: [`${q("S")} = 0,02&nbsp;m²`, `${q("d")} = 1&nbsp;mm`, `${q("epsr")} = 2,2`, `${q("U")} = 100&nbsp;V`], si: [`${q("d")} = ${s("1", -3, "m")}`], pasi: [`${q("C")} = ${fr(`8,85${p10(-12)} × 2,2 × 0,02`, `10<sup>−3</sup>`)}&nbsp;F ≈ ${s("3,89", -10, "F")}`, `${q("q")} = ${q("C")}${q("U")} ≈ ${s("3,89", -8, "C")}`], r: `${q("C")} ≈ 389&nbsp;pF; ${q("q")} ≈ 38,9&nbsp;nC` } },
    { niv: "avansat", text: "Două sarcini punctiforme de +4&nbsp;nC și −4&nbsp;nC se află în aer la 12&nbsp;cm una de alta. Determină intensitatea câmpului și potențialul în mijlocul segmentului care le unește.",
      rez: { seDa: [`${q("q1")} = +4&nbsp;nC; ${q("q2")} = −4&nbsp;nC`, "d = 12&nbsp;cm"], si: [`|${q("q")}| = ${s("4", -9, "C")}; ${q("r")} = 0,06&nbsp;m`], pasi: [`Fiecare sarcină creează ${q("E")} = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0,06<sup>2</sup>")}&nbsp;V/m = 10 000&nbsp;V/m; ambii vectori sunt orientați spre sarcina negativă, deci se adună: ${q("E")} = 20 000&nbsp;V/m`, `Potențialele se adună algebric: ${q("phi")} = ${q("kc")}${fr("4 nC", q("r"))} + ${q("kc")}${fr("(−4 nC)", q("r"))} = 0`], r: `${q("E")} = ${s("2", 4, "V/m")}, orientat spre sarcina negativă; ${q("phi")} = 0` } },
    { niv: "avansat", real: true, text: "Trei condensatoare de câte 3&nbsp;μF sunt legate astfel: două în serie, iar al treilea în paralel cu această pereche. Gruparea este conectată la 12&nbsp;V. Determină capacitatea echivalentă și energia totală a grupării.",
      rez: { seDa: [`${q("C1")} = ${q("C2")} = ${sb("C", "3")} = 3&nbsp;μF`, `${q("U")} = 12&nbsp;V`], si: ["capacitățile se pot lăsa în μF"], pasi: [`Perechea în serie: ${sb("C", "12")} = ${fr("3 × 3", "3 + 3")}&nbsp;μF = 1,5&nbsp;μF`, `${sb("C", "e")} = 1,5 + 3 = 4,5&nbsp;μF`, `${q("W")} = ${fr(`${sb("C", "e")}${q("U")}<sup>2</sup>`, "2")} = ${fr(`4,5${p10(-6)} × 144`, "2")}&nbsp;J = ${s("3,24", -4, "J")}`], r: `${sb("C", "e")} = 4,5&nbsp;μF; ${q("W")} = 0,324&nbsp;mJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul real ===================== */
P["c4-evaluare-r"] = {
  tip: "evaluare", cap: "c4", profil: "real", titlu: "Evaluare sumativă · Capitolul IV · Profil real", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Corpul care a ___ electroni este încărcat cu sarcină pozitivă.", c: ["pierdut", "cedat"] },
        { text: "Sarcina oricărui corp este un multiplu ___ al sarcinii elementare.", c: ["întreg", "intreg"] },
        { text: "Când între armăturile unui condensator se introduce un dielectric, capacitatea lui ___ .", c: ["crește", "creste", "se mărește", "se mareste"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Sarcina electrică", "Intensitatea câmpului", "Tensiunea electrică", "Capacitatea electrică"], dr: ["C/V", "J/C", "C", "V/m"], c: [2, 3, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "În interiorul unui conductor aflat în echilibru electrostatic intensitatea câmpului este nulă.", c: true },
        { text: "Liniile câmpului electrostatic pot fi curbe închise.", c: false },
        { text: "La gruparea în serie a condensatoarelor toate condensatoarele au aceeași sarcină.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Ecranarea electrostatică`, `Electrizarea prin frecare`, `Condensatorul`], dr: [`Dă repede blițului energia adunată`, `Caroseria mașinii îi apără pe pasageri de fulger`, `Părul se ridică după pieptăn`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Condensatorul unui bliț are capacitatea de 100&nbsp;μF și este încărcat la 300&nbsp;V. Determină sarcina și energia lui.`, cer: [{ l: "<i>q</i>", u: `mC`, v: 30, p: 1.5 }, { l: "<i>W</i>", u: `J`, v: 4.5, p: 1.5 }],
      rez: { seDa: [`<i>C</i> = 100&nbsp;μF`, `<i>U</i> = 300&nbsp;V`], si: [`<i>C</i> = 10<sup>−4</sup> F`], pasi: [`<i>q</i> = <i>CU</i> = 10<sup>−4</sup> × 300 = 0,03&nbsp;C = 30&nbsp;mC`, `<i>W</i> = ${fr(`<i>CU</i><sup>2</sup>`, `2`)} = ${fr(`10<sup>−4</sup> × 9·10<sup>4</sup>`, `2`)} = 4,5&nbsp;J`], r: `30&nbsp;mC; 4,5&nbsp;J` } },
    { id: "e6", pct: 3, tip: "prob", text: "Două sarcini punctiforme, de +2&nbsp;nC și −4&nbsp;nC, se află în aer la 24&nbsp;cm una de alta. Determină intensitatea câmpului în mijlocul segmentului care le unește și forța care ar acționa acolo asupra unei sarcini de 4&nbsp;μC.",
      cer: [{ l: q("E"), u: "V/m", v: 3750, p: 1.5 }, { l: q("F"), u: U(-3, "N"), v: 15, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = +2&nbsp;nC; ${q("q2")} = −4&nbsp;nC`, "d = 24&nbsp;cm", `${q("q")} = 4&nbsp;μC`], si: [`${q("r")} = 0,12&nbsp;m; ${q("q")} = ${s("4", -6, "C")}`], pasi: [`${sb("E", "1")} = 9${p10(9)} × ${fr(`2${p10(-9)}`, "0,12<sup>2</sup>")}&nbsp;V/m = 1250&nbsp;V/m; ${sb("E", "2")} = 9${p10(9)} × ${fr(`4${p10(-9)}`, "0,12<sup>2</sup>")}&nbsp;V/m = 2500&nbsp;V/m`, `Ambii vectori sunt orientați spre sarcina negativă: ${q("E")} = 1250 + 2500 = 3750&nbsp;V/m`, `${q("F")} = ${q("q")}${q("E")} = 4${p10(-6)} × 3750&nbsp;N = ${s("1,5", -2, "N")}`], r: `${q("E")} = 3750&nbsp;V/m; ${q("F")} = 15&nbsp;mN` } },
    { id: "e7", pct: 3, tip: "prob", text: "Două bile metalice mici și identice, cu sarcinile +0,6&nbsp;μC și −0,2&nbsp;μC, se află în aer la 30&nbsp;cm una de alta. a) La ce distanță de bila pozitivă, pe segmentul care le unește, potențialul este nul? b) Bilele sunt puse în contact și readuse în aceleași puncte. Care este acum potențialul în mijlocul segmentului?",
      cer: [{ l: "x", u: "m", v: 0.225, p: 1.5 }, { l: q("phi"), u: U(3, "V"), v: 24, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = +0,6&nbsp;μC; ${q("q2")} = −0,2&nbsp;μC`, "d = 30&nbsp;cm"], si: [`${q("q1")} = ${s("6", -7, "C")}; ${q("q2")} = −${s("2", -7, "C")}; d = 0,3&nbsp;m`], pasi: [`a) ${q("kc")}${fr("0,6", "x")} = ${q("kc")}${fr("0,2", "0,3 − x")} ⇒ 0,18 − 0,6x = 0,2x ⇒ x = 0,225&nbsp;m`, `b) După contact fiecare bilă are ${fr("0,6 − 0,2", "2")} = 0,2&nbsp;μC. În mijloc: ${q("phi")} = 2 × 9${p10(9)} × ${fr(`2${p10(-7)}`, "0,15")}&nbsp;V = ${s("2,4", 4, "V")}`], r: `x = 22,5&nbsp;cm; ${q("phi")} = 24&nbsp;kV` } },
    { id: "e8", pct: 3, tip: "prob", text: "Un condensator plan cu capacitatea de 7,2&nbsp;nF, cu o placă de sticlă (εr = 6,5) între armături, este conectat la o sursă de 36&nbsp;V și rămâne conectat. Placa de sticlă este trasă lateral pe jumătate, astfel că jumătate din spațiul dintre armături rămâne cu sticlă, iar cealaltă jumătate cu aer. Determină: a) sarcina inițială; b) sarcina finală; c) cu cât a scăzut energia condensatorului.",
      cer: [{ l: q("q"), u: U(-7, "C"), v: 2.592, p: 1 }, { l: `${q("q")}′`, u: U(-7, "C"), v: 1.495, p: 1 }, { l: "ΔW", u: U(-6, "J"), v: 1.974, p: 1 }],
      rez: { seDa: [`${q("C")} = 7,2&nbsp;nF`, `${q("epsr")} = 6,5`, `${q("U")} = 36&nbsp;V`], si: [`${q("C")} = ${s("7,2", -9, "F")}`], pasi: [`a) ${q("q")} = ${q("C")}${q("U")} = 7,2${p10(-9)} × 36&nbsp;C ≈ ${s("2,59", -7, "C")}`, `b) Fără sticlă capacitatea ar fi ${q("C0")} = ${fr(q("C"), q("epsr"))} ≈ 1,108&nbsp;nF. Cele două jumătăți sunt ca două condensatoare în paralel: ${q("C")}′ = ${fr(q("C0"), "2")} + ${fr(`${q("epsr")}${q("C0")}`, "2")} = ${fr(`${q("C0")}(1 + ${q("epsr")})`, "2")} ≈ 4,154&nbsp;nF; ${q("q")}′ = ${q("C")}′${q("U")} ≈ ${s("1,5", -7, "C")}`, `c) ΔW = ${fr(`(${q("C")} − ${q("C")}′)${q("U")}<sup>2</sup>`, "2")} = ${fr(`(7,2 − 4,154)${p10(-9)} × 36<sup>2</sup>`, "2")}&nbsp;J ≈ ${s("1,97", -6, "J")}`], r: `${q("q")} ≈ 0,259&nbsp;μC; ${q("q")}′ ≈ 0,150&nbsp;μC; energia a scăzut cu ≈ 1,97&nbsp;μJ` } }
  ]
};

/* ===================== Evaluarea sumativă: profilul umanist ===================== */
P["c4-evaluare-u"] = {
  tip: "evaluare", cap: "c4", profil: "uman", titlu: "Evaluare sumativă · Capitolul IV · Profil umanist", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Corpul care a ___ electroni este încărcat cu sarcină negativă.", c: ["primit", "căpătat", "capatat"] },
        { text: "Cea mai mică sarcină liberă din natură se numește sarcina ___ .", c: ["elementară", "elementara"] },
        { text: "Lucrul forțelor câmpului electrostatic pe o traiectorie închisă este ___ .", c: ["nul", "zero", "0"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: ["Capacitatea electrică", "Potențialul electric", "Intensitatea câmpului", "Sarcina electrică"], dr: ["N/C", "C", "F", "V"], c: [2, 3, 0, 1] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Sarcinile electrice de același semn se atrag.", c: false },
        { text: "Capacitatea unui condensator crește când tensiunea dintre armături crește.", c: false },
        { text: "Vectorul intensității câmpului creat de o sarcină pozitivă este orientat spre sarcină.", c: false }
      ] },
    { id: "e4", pct: 3, tip: "pot", text: `Potrivește fiecare noțiune cu descrierea sau exemplul potrivit.`, st: [`Paratrăsnetul`, `Electrizarea prin frecare`, `Condensatorul`], dr: [`Dă repede blițului energia adunată`, `Duce sarcina fulgerului în pământ`, `Părul se ridică după pieptăn`], c: [1, 2, 0] },
    { id: "e5", pct: 3, tip: "prob", text: `Asupra unei sarcini de 3&nbsp;μC câmpul electric acționează cu forța de 6&nbsp;mN. Determină intensitatea câmpului și forța care ar acționa în același punct asupra unei sarcini de 5&nbsp;μC.`, cer: [{ l: "<i>E</i>", u: `V/m`, v: 2000, p: 1.5 }, { l: "<i>F</i><sub>2</sub>", u: `mN`, v: 10, p: 1.5 }],
      rez: { seDa: [`<i>q</i><sub>1</sub> = 3&nbsp;μC`, `<i>F</i><sub>1</sub> = 6&nbsp;mN`, `<i>q</i><sub>2</sub> = 5&nbsp;μC`], si: [`<i>q</i><sub>1</sub> = 3·10<sup>−6</sup> C`, `<i>F</i><sub>1</sub> = 6·10<sup>−3</sup> N`, `<i>q</i><sub>2</sub> = 5·10<sup>−6</sup> C`], pasi: [`<i>E</i> = ${fr(`<i>F</i><sub>1</sub>`, `<i>q</i><sub>1</sub>`)} = ${fr(`6·10<sup>−3</sup>`, `3·10<sup>−6</sup>`)} = 2000&nbsp;V/m`, `<i>F</i><sub>2</sub> = <i>q</i><sub>2</sub><i>E</i> = 5·10<sup>−6</sup> × 2000 = 0,01&nbsp;N = 10&nbsp;mN`], r: `2000&nbsp;V/m; 10&nbsp;mN` } },
    { id: "e6", pct: 3, tip: "prob", text: "Două sarcini punctiforme de 6&nbsp;μC și 5&nbsp;μC se resping în aer cu forța de 12&nbsp;N. Determină distanța dintre ele și intensitatea câmpului creat de prima sarcină în locul în care se află a doua.",
      cer: [{ l: q("r"), u: "m", v: 0.15, p: 1.5 }, { l: q("E"), u: U(6, "N/C"), v: 2.4, p: 1.5 }],
      rez: { seDa: [`${q("q1")} = 6&nbsp;μC; ${q("q2")} = 5&nbsp;μC`, `${q("F")} = 12&nbsp;N`], si: [`${q("q1")} = ${s("6", -6, "C")}; ${q("q2")} = ${s("5", -6, "C")}`], pasi: [`${q("r")} = ${rad(fr(`${q("kc")}${q("q1")}${q("q2")}`, q("F")))} = ${rad(fr(`9${p10(9)} × 6${p10(-6)} × 5${p10(-6)}`, "12"))}&nbsp;m = ${rad("0,0225")}&nbsp;m = 0,15&nbsp;m`, `${q("E")} = ${fr(q("F"), q("q2"))} = ${fr("12&nbsp;N", `5${p10(-6)}&nbsp;C`)} = ${s("2,4", 6, "N/C")}`], r: `${q("r")} = 15&nbsp;cm; ${q("E")} = ${s("2,4", 6, "N/C")}` } },
    { id: "e7", pct: 3, tip: "prob", text: "La deplasarea unei sarcini de 4&nbsp;μC din punctul 1, cu potențialul de 50&nbsp;V, în punctul 2, câmpul a efectuat un lucru de 1,4&nbsp;mJ. Determină potențialul punctului 2 și energia potențială a sarcinii în acest punct.",
      cer: [{ l: q("phi2"), u: "V", v: -300, p: 1.5 }, { l: sb("W", "p2"), u: U(-3, "J"), v: -1.2, p: 1.5 }],
      rez: { seDa: [`${q("q0")} = 4&nbsp;μC`, `${q("phi1")} = 50&nbsp;V`, `${q("L")} = 1,4&nbsp;mJ`], si: [`${q("q0")} = ${s("4", -6, "C")}; ${q("L")} = ${s("1,4", -3, "J")}`], pasi: [`${q("L")} = ${q("q0")}(${q("phi1")} − ${q("phi2")}) ⇒ ${q("phi2")} = ${q("phi1")} − ${fr(q("L"), q("q0"))} = 50 − ${fr(`1,4${p10(-3)}`, `4${p10(-6)}`)} = 50 − 350 = −300&nbsp;V`, `${sb("W", "p2")} = ${q("q0")}${q("phi2")} = 4${p10(-6)} × (−300)&nbsp;J = −${s("1,2", -3, "J")}`], r: `${q("phi2")} = −300&nbsp;V; ${sb("W", "p2")} = −1,2&nbsp;mJ` } },
    { id: "e8", pct: 3, tip: "prob", text: "Un condensator cu aer, cu capacitatea de 0,8&nbsp;μF, este încărcat la 55&nbsp;V și deconectat de la sursă. Apoi spațiul dintre armături este umplut cu parafină (εr = 2,2). Determină sarcina condensatorului și noua tensiune dintre armături.",
      cer: [{ l: q("q"), u: U(-6, "C"), v: 44, p: 1.5 }, { l: `${q("U")}′`, u: "V", v: 25, p: 1.5 }],
      rez: { seDa: [`${q("C")} = 0,8&nbsp;μF`, `${q("U")} = 55&nbsp;V`, `${q("epsr")} = 2,2`], si: [`${q("C")} = ${s("8", -7, "F")}`], pasi: [`${q("q")} = ${q("C")}${q("U")} = 8${p10(-7)} × 55&nbsp;C = ${s("4,4", -5, "C")}`, `Sarcina rămâne aceeași, iar capacitatea crește de 2,2 ori: ${q("U")}′ = ${fr(q("q"), `${q("epsr")}${q("C")}`)} = ${fr("55&nbsp;V", "2,2")} = 25&nbsp;V`], r: `${q("q")} = 44&nbsp;μC; ${q("U")}′ = 25&nbsp;V` } }
  ]
};
})();
