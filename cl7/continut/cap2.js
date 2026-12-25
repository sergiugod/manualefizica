/* Capitolul 2. Interacțiuni (clasa a VII-a)
   Text, întrebări și probleme originale, redactate pe baza informației din manual.
   Fără accelerație: g este intensitatea câmpului gravitațional (N/kg); când forțele nu se echilibrează, corpul își schimbă viteza.
   Tipuri de blocuri: p, def, ret, ist, exp, ext, fig, fbox, stop, sim, marimi, exemplu, concepte.
   Tipuri de întrebări: unic, mult, af, comp, pot. Problemele: cer = { l: eticheta, u: unitatea, v: valoarea, tol: toleranța relativă }. */
(() => {
const T = window.MANUAL.teme, P = window.MANUAL.pagini, IX = window.IX, q = IX.q, fr = IX.fr;
const F1 = q("F", "<i>F</i><sub>1</sub>"), F2 = q("F", "<i>F</i><sub>2</sub>"), F3 = q("F", "<i>F</i><sub>3</sub>");
const n_ = (x) => x.replace(/ /g, "&nbsp;");

/* ===================== 2.1 ===================== */
T["2-1"] = {
  intro: "Împingi o ușă, un magnet atrage un cui, un măr cade din copac. De fiecare dată un corp acționează asupra altui corp. Afli cum pot interacționa corpurile, ce efecte are interacțiunea și cu ce instrument o măsurăm.",
  invata: [
    { t: "p", h: `Când împingi un perete cu palma, simți că și peretele îți apasă palma. Când doi patinatori se împing unul pe altul, se depărtează amândoi. Acțiunea unui corp asupra altuia este întotdeauna <b>reciprocă</b>: dacă un corp acționează asupra altuia, și al doilea acționează asupra primului. O astfel de acțiune reciprocă se numește <span class="gl" data-d="Acțiunea reciprocă a două corpuri: fiecare acționează asupra celuilalt.">interacțiune</span>.` },
    { t: "fig", id: "interactiuni", foto: "img/t21-interactiuni.webp", h: 500, cap: "Corpurile interacționează prin contact sau la distanță. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 16.4, y: 14, t: "Prin contact", d: "Mâna atinge căruciorul și îl împinge. Interacțiunea are loc doar cât timp corpurile se ating.", k: ["contact"] },
        { x: 50, y: 14, t: "Magnetul și cuiul", d: "Magnetul atrage cuiul de oțel fără să-l atingă. Interacțiunea se transmite prin câmpul magnetic.", k: ["magnet"] },
        { x: 92, y: 14, t: "Pământul și mărul", d: "Mărul cade spre Pământ fără ca ceva să-l tragă vizibil. Pământul atrage toate corpurile prin câmpul gravitațional.", k: ["grav"] }
      ] },
    { t: "def", titlu: "Tipuri de interacțiuni", h: "<p><b>Interacțiunea prin contact</b> are loc atunci când corpurile se ating: împingem, tragem, lovim, apăsăm.</p><p><b>Interacțiunea la distanță</b> are loc prin intermediul unui <b>câmp</b>: câmpul gravitațional (Pământul atrage corpurile), câmpul magnetic (magnetul atrage obiectele de fier), câmpul electric (pieptenele electrizat atrage bucățelele de hârtie).</p>" },
    { t: "stop", q: "Care dintre exemple este o interacțiune <b>la distanță</b>?",
      opt: ["Piciorul lovește mingea", "Pământul atrage Luna", "Mâna strânge un burete", "Pensula apasă pe pânză"], c: 1,
      ex: "Pământul și Luna nu se ating: ele interacționează prin câmpul gravitațional. Celelalte exemple au loc prin contact.",
      indiciu: "Caută perechea de corpuri care nu se ating." },
    { t: "fig", id: "efecte", foto: "img/t21-efecte.webp", h: 668, cap: "Interacțiunea poate schimba viteza corpului sau îl poate deforma. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 25, y: 12, t: "Efectul dinamic", d: "Mingea lovită își schimbă viteza: și ca valoare, și ca direcție. Un corp în repaus poate fi pus în mișcare, iar unul în mișcare poate fi oprit sau abătut.", k: ["dinamic"] },
        { x: 75, y: 12, t: "Efectul static", d: "Corpul așezat pe riglă nu se mișcă, dar rigla se îndoaie. Efectul interacțiunii este deformarea.", k: ["static"] }
      ] },
    { t: "def", titlu: "Efectele interacțiunii", h: "<p><b>Efectul dinamic</b>: corpul își schimbă viteza (pornește, se oprește, merge mai repede sau mai încet, își schimbă direcția).</p><p><b>Efectul static</b>: corpul se <b>deformează</b>, adică își schimbă forma sau dimensiunile.</p><p>Adesea cele două efecte apar împreună: mingea lovită de rachetă se turtește pentru o clipă și își schimbă direcția.</p>" },
    { t: "fig", id: "deformari", cap: "Deformare elastică și deformare plastică, pas cu pas. Folosește săgețile.", pasi: [
        { t: "Resortul și bila de plastilină sunt nedeformate.", on: ["el1", "pl1"], ascunde: ["el2", "el3", "pl2", "pl3"] },
        { t: "Acționăm cu o forță: resortul se alungește, iar bila se turtește.", on: ["el2", "pl2"], ascunde: ["el3", "pl3"] },
        { t: "Încetăm acțiunea. Resortul revine la forma inițială: <b>deformare elastică</b>. Plastilina rămâne turtită: <b>deformare plastică</b>.", on: ["el3", "pl3"] }
      ] },
    { t: "def", titlu: "Deformarea", h: "<p><b>Deformarea elastică</b> dispare după ce acțiunea încetează: corpul revine la forma inițială (resortul, mingea de cauciuc, rigla de oțel).</p><p><b>Deformarea plastică</b> rămâne și după ce acțiunea încetează (plastilina, lutul, sârma de cupru îndoită).</p>" },
    { t: "sim", nume: "deformare" },
    { t: "exp", titlu: "Experimentează acasă", h: "Ia o riglă de plastic, o bucată de plastilină și un elastic de birou. Îndoaie rigla, apasă plastilina și întinde elasticul, apoi dă-le drumul. Care corp revine la forma inițială? Ce se întâmplă cu elasticul dacă îl întinzi foarte tare și mult timp?" },
    { t: "fig", id: "foto-acasa", foto: "img/t21-acasa.webp", alt: "Experimentul de acasă: verifică-ți răspunsurile după ce ai încercat.", cap: "Experimentul de acasă: verifică-ți răspunsurile după ce ai încercat. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27, y: 38, t: "Rigla de plastic", d: "Îndoaie-o ușor, apoi dă-i drumul: revine la forma inițială. Deformarea este elastică. Dacă o îndoi prea tare, se poate rupe.", k: ["rigla"] },
        { x: 60, y: 20, t: "Plastilina", d: "Rămâne așa cum ai apăsat-o: deformarea este plastică.", k: ["plast"] },
        { x: 68, y: 68, t: "Elasticul", d: "Întins puțin, revine la forma inițială: deformarea este elastică. Întins foarte tare și mult timp, poate rămâne mai lung sau se poate rupe.", k: ["elastic"] }
      ] },
    { t: "p", h: `Pentru a compara interacțiunile, avem nevoie de o mărime fizică ce arată cât de intensă este acțiunea unui corp asupra altuia. Această mărime este <span class="gl" data-d="Mărimea fizică vectorială care caracterizează acțiunea unui corp asupra altui corp.">forța</span>.` },
    { t: "def", titlu: "Forța", h: `<p><b>Forța</b> ${q("F")} este mărimea fizică ce caracterizează acțiunea unui corp asupra altui corp. Ea arată cât de intensă este această acțiune.</p><p>Unitatea forței în SI este <b>newtonul</b> (N). Se folosesc și multiplii și submultiplii: 1&nbsp;kN = 1000&nbsp;N, 1&nbsp;mN = 0,001&nbsp;N.</p>` },
    { t: "ist", img: "img/savant-newton.webp", sursa: "Godfrey Kneller, 1689", titlu: "Isaac Newton (1642–1727)", h: "Fizician și matematician englez. A formulat legile mișcării și legea atracției universale, care explică de ce mărul cade pe Pământ și de ce Luna se rotește în jurul Pământului. Unitatea forței poartă numele lui." },
    { t: "p", h: "Forța se măsoară cu <b>dinamometrul</b>. Partea lui principală este un resort. Cu cât forța este mai mare, cu atât resortul se alungește mai mult. Dacă de un resort suspendăm un corp de 1&nbsp;kg, el se alungește, de exemplu, cu 2&nbsp;cm, iar un corp de 2&nbsp;kg îl alungește cu 4&nbsp;cm: <b>alungirea crește de atâtea ori de câte ori crește forța</b>. Pe această proprietate se bazează gradarea scalei." },
    { t: "fig", id: "dinamometru", foto: "img/t21-dinamometru.webp", h: 756, cap: "Dinamometrul cu resort. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 26, y: 13, t: "Inelul", d: "De inel se ține dinamometrul sau se prinde de un suport.", k: ["inel"] },
        { x: 17, y: 38, t: "Resortul", d: "Se alungește sub acțiunea forței. Alungirea lui crește proporțional cu forța.", k: ["resort"] },
        { x: 67, y: 38, t: "Acul indicator", d: "Este legat de capătul resortului și arată pe scală valoarea forței.", k: ["ac"] },
        { x: 80, y: 22, t: "Scala", d: "Este gradată în newtoni. Înainte de măsurare, verifică valoarea unei diviziuni și dacă acul stă la zero.", k: ["scala"] },
        { x: 17, y: 80, t: "Cârligul", d: "De el se agață corpul sau se trage. Acul arată aici 2&nbsp;N.", k: ["carlig", "corpc"] }
      ] },
    { t: "stop", q: "Între reperele 0 și 1&nbsp;N ale unei scale sunt 5 diviziuni. Care este valoarea unei diviziuni?",
      opt: ["0,5&nbsp;N", "0,2&nbsp;N", "5&nbsp;N", "1&nbsp;N"], c: 1,
      ex: "Valoarea diviziunii = (1&nbsp;N − 0&nbsp;N) : 5 = 0,2&nbsp;N.",
      indiciu: "Împarte diferența dintre două repere numerotate la numărul de diviziuni dintre ele." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce fel de interacțiune este?</b> <table class="tab"><tr><th>Situația</th><th>Interacțiunea</th><th>Efectul</th></tr><tr><td>Portarul prinde mingea</td><td>prin contact</td><td>dinamic: mingea se oprește</td></tr><tr><td>Magnetul atrage agrafele</td><td>la distanță</td><td>dinamic: agrafele pornesc spre magnet</td></tr><tr><td>Te așezi pe canapea</td><td>prin contact</td><td>static: perna se turtește</td></tr><tr><td>Pământul atrage un măr</td><td>la distanță</td><td>dinamic: mărul cade</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: cântarul de bagaje", enunt: `Un cântar de mână are un resort care se alungește cu 3&nbsp;cm când este tras cu 60&nbsp;N. Cu valiza agățată, resortul s-a alungit cu 8&nbsp;cm. Cu ce forță trage valiza?`,
      seDa: [`60&nbsp;N → 3&nbsp;cm`, `${q("F")} → 8&nbsp;cm`], si: [`3&nbsp;cm = 0,03&nbsp;m`, `8&nbsp;cm = 0,08&nbsp;m`],
      pasi: [`De câte ori este mai mare alungirea, de atâtea ori este mai mare forța.`, `Pentru 1&nbsp;cm: 60&nbsp;N : 3 = 20&nbsp;N`, `Pentru 8&nbsp;cm: ${q("F")} = 8 × 20&nbsp;N = 160&nbsp;N`], r: `${q("F")} = 160&nbsp;N` },
    { t: "exemplu", titlu: "Problemă rezolvată: rezistă cablul liftului?", enunt: `Cablul unui lift mic suportă cel mult 12&nbsp;kN. Cabina goală îl întinde cu 4500&nbsp;N, iar pasagerii mai adaugă 5600&nbsp;N. Rezistă cablul când liftul stă pe loc? Ce rezervă are?`,
      seDa: [`<i>F</i><sub>max</sub> = 12&nbsp;kN`, `<i>F</i><sub>1</sub> = 4500&nbsp;N`, `<i>F</i><sub>2</sub> = 5600&nbsp;N`], si: [`<i>F</i><sub>max</sub> = 12&nbsp;000&nbsp;N`],
      pasi: [`${q("F")} = <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> = 4500&nbsp;N + 5600&nbsp;N = 10&nbsp;100&nbsp;N`, `10&nbsp;100&nbsp;N este mai puțin decât 12&nbsp;000&nbsp;N, deci cablul rezistă.`, `Rezerva: 12&nbsp;000&nbsp;N − 10&nbsp;100&nbsp;N = 1900&nbsp;N`], r: `da, rezistă; rezerva este de 1900&nbsp;N` },
    { t: "ret", titlu: "Reține", h: `<p>Corpurile interacționează prin contact sau la distanță, prin câmp. Efectele interacțiunii sunt schimbarea vitezei (efect dinamic) și deformarea (efect static).</p><p>Forța ${q("F")} caracterizează acțiunea unui corp asupra altuia, se măsoară cu dinamometrul și se exprimă în newtoni: [${q("F")}] = N.</p>` },
    { t: "marimi", lista: ["F"] },
    { t: "concepte", lista: ["interacțiune", "interacțiune prin contact", "interacțiune la distanță", "efect dinamic", "efect static", "deformare elastică", "deformare plastică", "forță", "newton", "dinamometru"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Ce înseamnă că acțiunea corpurilor este reciprocă?",
      opt: ["Doar corpul mai mare acționează asupra celui mic", "Fiecare corp acționează asupra celuilalt", "Corpurile se ating întotdeauna", "Corpurile se mișcă împreună"], c: 1,
      ex: "Interacțiunea înseamnă acțiune reciprocă: când împingi peretele, și peretele te împinge." },
    { id: "q2", tip: "mult", text: "Bifează interacțiunile <b>la distanță</b>.",
      opt: ["Magnetul atrage o agrafă", "Ciocanul lovește cuiul", "Pieptenele electrizat atrage bucățele de hârtie", "Pământul atrage o picătură de ploaie", "Vântul îndoaie un copac"], c: [0, 2, 3],
      ex: "Magnetul, pieptenele electrizat și Pământul acționează prin câmp, fără contact. Ciocanul și vântul (aerul) acționează prin contact." },
    { id: "q3", tip: "af", text: "Când trag de un elastic, iar după ce îi dau drumul el revine la forma inițială, deformarea a fost elastică.", c: true, ex: "Adevărat: deformarea elastică dispare după ce acțiunea încetează." },
    { id: "q4", tip: "af", text: "Un corp poate fi deformat doar printr-o interacțiune la distanță.", c: false, ex: "Fals. Cel mai des corpurile se deformează prin contact: apăsăm, întindem, îndoim." },
    { id: "q5", tip: "pot", text: "Potrivește fiecare situație cu efectul principal al interacțiunii.",
      st: ["Portarul prinde mingea", "Saltelele se adâncesc sub sportiv", "Vântul umflă vela", "Bila de biliard își schimbă direcția"], dr: ["efect dinamic", "efect static"], c: [0, 1, 1, 0] },
    { id: "q6", tip: "comp", text: "Unitatea forței în SI se numește ___ .", c: ["newton", "newtonul", "n"], ex: "[F] = N (newton)." },
    { id: "q7", tip: "comp", text: "0,6&nbsp;kN = ___ N", num: true, c: [600], ex: "1&nbsp;kN = 1000&nbsp;N, deci 0,6&nbsp;kN = 600&nbsp;N." },
    { id: "q8", tip: "unic", text: "Un resort se alungește cu 3&nbsp;cm sub acțiunea unei forțe de 6&nbsp;N. Cu cât se va alungi sub acțiunea unei forțe de 2&nbsp;N?",
      opt: ["0,5&nbsp;cm", "1&nbsp;cm", "3&nbsp;cm", "9&nbsp;cm"], c: 1,
      ex: "Forța a scăzut de 3 ori (6&nbsp;N : 2&nbsp;N), deci și alungirea scade de 3 ori: 3&nbsp;cm : 3 = 1&nbsp;cm." },
    { id: "q9", tip: "mult", text: "Bifează corpurile care, după o deformare obișnuită, revin la forma inițială.",
      opt: ["mingea de tenis", "bucata de lut", "rigla de oțel", "sârma de aluminiu îndoită", "buretele de bucătărie"], c: [0, 2, 4],
      ex: "Lutul și sârma de aluminiu păstrează forma nouă: deformarea lor este plastică." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Pe scala unui dinamometru, între reperele 0 și 1&nbsp;N sunt 5 diviziuni. Acul indicator s-a oprit la a 7-a diviziune de la zero. Determină valoarea unei diviziuni și forța măsurată.",
      cer: [{ l: "valoarea diviziunii", u: "N", v: 0.2 }, { l: q("F"), u: "N", v: 1.4 }],
      indiciu: "Valoarea diviziunii = diferența dintre două repere : numărul de diviziuni dintre ele.",
      rez: { seDa: ["între 0 și 1&nbsp;N: 5 diviziuni", "acul: la a 7-a diviziune"], si: ["datele sunt în SI"], pasi: ["Valoarea diviziunii = (1&nbsp;N − 0&nbsp;N) : 5 = 0,2&nbsp;N", `${q("F")} = 7 × 0,2&nbsp;N = 1,4&nbsp;N`], r: `valoarea diviziunii 0,2&nbsp;N; ${q("F")} = 1,4&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Exprimă în newtoni forțele: 2,5&nbsp;kN și 350&nbsp;mN.",
      cer: [{ l: `${F1} = 2,5&nbsp;kN =`, u: "N", v: 2500 }, { l: `${F2} = 350&nbsp;mN =`, u: "N", v: 0.35 }],
      indiciu: "1&nbsp;kN = 1000&nbsp;N; 1&nbsp;mN = 0,001&nbsp;N.",
      rez: { seDa: [`${F1} = 2,5&nbsp;kN`, `${F2} = 350&nbsp;mN`], si: [`${F1} = 2,5 × 1000&nbsp;N = 2500&nbsp;N`, `${F2} = 350 × 0,001&nbsp;N = 0,35&nbsp;N`], pasi: ["Transformarea în SI este chiar rezolvarea."], r: `${F1} = 2500&nbsp;N; ${F2} = 0,35&nbsp;N` } },
    { id: "p3", nivel: 1, text: "Un resort se alungește cu 2&nbsp;cm când de el se suspendă un corp de 1&nbsp;kg. Cu cât se va alungi dacă se suspendă un corp de 3&nbsp;kg? Ce masă trebuie suspendată ca alungirea să fie de 5&nbsp;cm?",
      cer: [{ l: "alungirea", u: "cm", v: 6 }, { l: q("m"), u: "kg", v: 2.5 }],
      indiciu: "Alungirea crește de atâtea ori de câte ori crește masa corpului suspendat.",
      rez: { seDa: ["1&nbsp;kg → 2&nbsp;cm", "3&nbsp;kg → ?", "? → 5&nbsp;cm"], si: ["alungirile se pot compara direct, în centimetri"], pasi: ["Masa crește de 3 ori, deci alungirea crește de 3 ori: 3 × 2&nbsp;cm = 6&nbsp;cm", "5&nbsp;cm este de 2,5 ori mai mult decât 2&nbsp;cm, deci masa este 2,5 × 1&nbsp;kg = 2,5&nbsp;kg"], r: `6&nbsp;cm; ${q("m")} = 2,5&nbsp;kg` } },
    { id: "p4", nivel: 2, text: "Resortul unui dinamometru se alungește cu 4&nbsp;cm sub acțiunea unei forțe de 2&nbsp;N. Ce forță îl alungește cu 10&nbsp;cm? Scala are lungimea de 12&nbsp;cm. Care este forța cea mai mare pe care o poate măsura dinamometrul?",
      cer: [{ l: q("F"), u: "N", v: 5 }, { l: `${q("F")}<sub>max</sub>`, u: "N", v: 6 }],
      indiciu: "Află ce forță corespunde unui centimetru de alungire.",
      rez: { seDa: ["2&nbsp;N → 4&nbsp;cm", "? → 10&nbsp;cm", "lungimea scalei 12&nbsp;cm"], si: ["alungirile se pot compara direct, în centimetri"], pasi: ["Unui centimetru îi corespunde 2&nbsp;N : 4 = 0,5&nbsp;N", `${q("F")} = 10 × 0,5&nbsp;N = 5&nbsp;N`, `${q("F")}<sub>max</sub> = 12 × 0,5&nbsp;N = 6&nbsp;N`], r: `${q("F")} = 5&nbsp;N; ${q("F")}<sub>max</sub> = 6&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Ana și Ion țin două dinamometre agățate unul de altul. Ion ține dinamometrul lui nemișcat, iar Ana trage, iar dinamometrul ei arată 8&nbsp;N. Ce arată dinamometrul lui Ion?",
      cer: [{ l: q("F"), u: "N", v: 8 }],
      indiciu: "Interacțiunea este reciprocă: cu cât trage primul dinamometru de al doilea, cu atât trage și al doilea de primul.",
      rez: { seDa: [`${F1} = 8&nbsp;N (dinamometrul Anei)`], si: ["datele sunt în SI"], pasi: ["Dinamometrele acționează unul asupra altuia: acțiunea este reciprocă.", "Cât timp sunt nemișcate, cele două forțe sunt egale ca valoare și opuse ca sens."], r: `dinamometrul lui Ion arată tot 8&nbsp;N` } },
    { id: "p6", nivel: 3, text: "Un elev gradează un dinamometru. Reperul 0 și reperul pentru 4&nbsp;N sunt la distanța de 6&nbsp;cm unul de altul. El vrea ca între ele să fie 20 de diviziuni egale. Ce valoare va avea o diviziune și la ce distanță trebuie trasate reperele vecine?",
      cer: [{ l: "valoarea diviziunii", u: "N", v: 0.2 }, { l: "distanța dintre repere", u: "mm", v: 3 }],
      indiciu: "Împarte și forța, și distanța la numărul de diviziuni.",
      rez: { seDa: ["0 → 4&nbsp;N pe 6&nbsp;cm", "20 de diviziuni"], si: ["6&nbsp;cm = 60&nbsp;mm"], pasi: ["Valoarea diviziunii = 4&nbsp;N : 20 = 0,2&nbsp;N", "Distanța dintre repere = 60&nbsp;mm : 20 = 3&nbsp;mm"], r: "0,2&nbsp;N; 3&nbsp;mm" } }
  ]
};

/* ===================== 2.2 ===================== */
T["2-2"] = {
  intro: "Aceeași forță poate deschide ușa sau o poate lăsa nemișcată: contează unde împingi și în ce direcție. De aceea forța se reprezintă printr-o săgeată. Afli cum se desenează o forță și cum se adună forțele care acționează de-a lungul aceleiași drepte.",
  invata: [
    { t: "p", h: "Unele mărimi fizice sunt complet descrise de o valoare numerică și o unitate: masa de 3&nbsp;kg, timpul de 20&nbsp;s, volumul de 2&nbsp;L. Ele se numesc <span class=\"gl\" data-d=\"Mărime fizică descrisă complet de valoarea numerică și unitatea de măsură.\">mărimi scalare</span>. Pentru alte mărimi trebuie să știm și încotro sunt orientate. Spunând doar „împing cu 50&nbsp;N”, nu știm încotro se va mișca corpul. Astfel de mărimi se numesc <span class=\"gl\" data-d=\"Mărime fizică ce are valoare, direcție și sens; se reprezintă printr-o săgeată.\">mărimi vectoriale</span>." },
    { t: "fig", id: "punct", foto: "img/t22-punct.webp", h: 668, cap: "Aceeași forță, aplicată în locuri diferite, are efecte diferite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 9, y: 92, t: "Forța aplicată jos", d: "Dulăpiorul alunecă pe podea fără să se încline.", k: ["jos"] },
        { x: 57, y: 8, t: "Forța aplicată sus", d: "Aceeași forță, aplicată sus, răstoarnă dulăpiorul. Efectul forței depinde de punctul în care este aplicată.", k: ["sus"] }
      ] },
    { t: "stop", q: "Unde trebuie să împingi o ușă ca să o deschizi cu cel mai mic efort?",
      opt: ["Lângă balamale", "La mâner, departe de balamale", "Oriunde, efectul e același"], c: 1,
      ex: "Efectul forței depinde de punctul de aplicație. Mânerul se pune departe de balamale tocmai ca ușa să se deschidă ușor.",
      indiciu: "Încearcă acasă: împinge ușa lângă balamale, apoi la mâner." },
    { t: "fig", id: "foto-usa", foto: "img/t22-usa.webp", alt: "Ușa se deschide cel mai ușor când împingi la mâner, departe de balamale.", cap: "Ușa se deschide cel mai ușor când împingi la mâner, departe de balamale. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 31.5, y: 53, t: "Balamalele", d: "Ușa se rotește în jurul lor.", k: ["bal"] },
        { x: 42.5, y: 88, t: "Aproape de balamale", d: "Punctul de aplicație este aproape de balamale: trebuie să împingi cu o forță mare.", k: ["apr"] },
        { x: 69, y: 80, t: "La mâner", d: "Punctul de aplicație este departe de balamale: ajunge o forță mult mai mică.", k: ["man"] }
      ] },
    { t: "def", titlu: "Caracteristicile forței", h: "<p>Forța este o <b>mărime vectorială</b>. Ea are:</p><p>• <b>punct de aplicație</b>: punctul corpului asupra căruia se acționează;<br>• <b>direcție</b>: dreapta de-a lungul căreia acționează forța (dreapta-suport);<br>• <b>sens</b>: încotro este orientată forța pe această dreaptă;<br>• <b>modul</b>: valoarea numerică a forței, cu unitatea de măsură.</p>" },
    { t: "fig", id: "vector", foto: "img/s-depozit.webp", h: 756, cap: "Forța de 40&nbsp;N reprezentată la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 33.8, y: 66, t: "Punctul de aplicație", d: "De aici începe săgeata. Este punctul corpului în care acționează forța.", k: ["punct"] },
        { x: 96, y: 65, t: "Direcția", d: "Dreapta-suport, pe care se află săgeata. Aici direcția este orizontală.", k: ["suport"] },
        { x: 78.6, y: 63, t: "Sensul", d: "Vârful săgeții arată sensul forței: spre dreapta.", k: ["sens"] },
        { x: 51, y: 84, t: "Modulul", d: "Lungimea săgeții, la scara aleasă: 4 diviziuni × 10&nbsp;N = 40&nbsp;N.", k: ["modul"] },
        { x: 8, y: 27, t: "Scara", d: "Arată câți newtoni reprezintă o diviziune. Fără scară, lungimea săgeții nu spune nimic.", k: ["scara"] }
      ] },
    { t: "p", h: "Pentru a reprezenta o forță, alegem mai întâi <b>scara</b>, de exemplu 1&nbsp;cm pentru 10&nbsp;N. Din punctul de aplicație trasăm o săgeată orientată în sensul forței, cu lungimea egală cu modulul împărțit la scară. O forță de 40&nbsp;N se reprezintă printr-o săgeată de 4&nbsp;cm. Lângă săgeată scriem simbolul forței." },
    { t: "stop", q: "Scara aleasă este: o diviziune pentru 5&nbsp;N. Săgeata unei forțe are 6 diviziuni. Care este modulul forței?",
      opt: ["11&nbsp;N", "30&nbsp;N", "6&nbsp;N", "1,2&nbsp;N"], c: 1,
      ex: "6 diviziuni × 5&nbsp;N = 30&nbsp;N.", indiciu: "Înmulțește numărul de diviziuni cu valoarea unei diviziuni." },
    { t: "p", h: "De obicei asupra unui corp acționează simultan mai multe forțe. Ne interesează ce efect au ele împreună. Forțele care acționează pe aceeași dreaptă se numesc <span class=\"gl\" data-d=\"Forțe care acționează de-a lungul aceleiași drepte: în același sens sau în sensuri opuse.\">forțe coliniare</span>." },
    { t: "def", titlu: "Rezultanta forțelor", h: `<p><b>Rezultanta</b> ${q("R")} este forța care produce asupra corpului același efect ca toate forțele care acționează simultan asupra lui.</p><p>Aflarea rezultantei se numește <b>compunerea forțelor</b>.</p>` },
    { t: "fig", id: "colineare", cap: "Compunerea a două forțe coliniare, pas cu pas. Folosește săgețile.", pasi: [
        { t: `Asupra corpului acționează în același sens ${F1} = 50&nbsp;N și ${F2} = 20&nbsp;N.`, on: ["a1", "a2"], ascunde: ["aR", "b1", "b2", "bR"] },
        { t: `Forțele de același sens se adună: ${q("R")} = ${F1} + ${F2} = 70&nbsp;N, în același sens.`, on: ["aR"], ascunde: ["a1", "a2", "b1", "b2", "bR"] },
        { t: `Acum forțele au sensuri opuse: ${F1} = 50&nbsp;N spre dreapta, ${F2} = 20&nbsp;N spre stânga.`, on: ["b1", "b2"], ascunde: ["a1", "a2", "aR", "bR"] },
        { t: `Din forța mai mare se scade forța mai mică: ${q("R")} = ${F1} − ${F2} = 30&nbsp;N. Rezultanta are sensul forței mai mari.`, on: ["bR"], ascunde: ["a1", "a2", "aR", "b1", "b2"] }
      ] },
    { t: "fbox", titlu: "rezultantei forțelor de același sens", f: `${q("R")} = ${F1} + ${F2}`, q: ["R", "F"],
      forme: { F: `${F1} = ${q("R")} − ${F2}` }, nota: "Rezultanta are același sens ca forțele componente." },
    { t: "fbox", titlu: "rezultantei forțelor de sensuri opuse", f: `${q("R")} = ${F1} − ${F2}`, q: ["R", "F"],
      forme: { F: `${F1} = ${q("R")} + ${F2}` }, nota: `Aici ${F1} este forța mai mare. Rezultanta are sensul forței mai mari.` },
    { t: "sim", nume: "forte" },
    { t: "exemplu", enunt: "Doi cai trag o sanie în același sens, cu forțele de 400&nbsp;N și 350&nbsp;N. Zăpada se opune mișcării cu o forță de 150&nbsp;N. Determină rezultanta forțelor.",
      seDa: [`${F1} = 400&nbsp;N`, `${F2} = 350&nbsp;N`, `${F3} = 150&nbsp;N (sens opus)`], si: ["datele sunt în SI"],
      pasi: ["Forțele cailor se adună: 400&nbsp;N + 350&nbsp;N = 750&nbsp;N", `Forța zăpezii are sens opus, deci se scade: ${q("R")} = 750&nbsp;N − 150&nbsp;N = 600&nbsp;N`], r: `${q("R")} = 600&nbsp;N, în sensul în care trag caii` },
    { t: "fig", id: "foto-sanie", foto: "img/t22-sanie.webp", alt: "Forțele din exemplu, reprezentate la scară.", cap: "Forțele din exemplu, reprezentate la scară. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43, y: 33, t: "Primul cal", d: "Trage cu forța F<sub>1</sub> = 400&nbsp;N, spre dreapta.", k: ["f1"] },
        { x: 75, y: 34, t: "Al doilea cal", d: "Trage cu forța F<sub>2</sub> = 350&nbsp;N, în același sens. Forțele cailor se adună: 750&nbsp;N.", k: ["f2"] },
        { x: 12, y: 68, t: "Zăpada", d: "Se opune mișcării cu forța F<sub>3</sub> = 150&nbsp;N, spre stânga.", k: ["f3"] },
        { x: 58.5, y: 94, t: "Rezultanta", d: "R = 750&nbsp;N − 150&nbsp;N = 600&nbsp;N, în sensul în care trag caii.", k: ["r"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>Forța este o mărime vectorială: are punct de aplicație, direcție, sens și modul. Se reprezintă printr-o săgeată, la scară.</p><p>Rezultanta forțelor coliniare: ${q("R")} = ${F1} + ${F2} (același sens) și ${q("R")} = ${F1} − ${F2} (sensuri opuse, ${F1} > ${F2}).</p>` },
    { t: "marimi", lista: ["F", "R"] },
    { t: "concepte", lista: ["mărimi scalare", "mărimi vectoriale", "punct de aplicație", "direcție", "sens", "modul", "scara", "forțe coliniare", "rezultanta"] }
  ],
  intrebari: [
    { id: "q1", tip: "mult", text: "Bifează mărimile <b>vectoriale</b>.",
      opt: ["forța", "masa", "viteza", "timpul", "volumul"], c: [0, 2],
      ex: "Forța și viteza au direcție și sens. Masa, timpul și volumul sunt descrise complet de o valoare și o unitate." },
    { id: "q2", tip: "unic", text: "Ce caracteristică a forței arată vârful săgeții?",
      opt: ["modulul", "sensul", "punctul de aplicație", "unitatea de măsură"], c: 1,
      ex: "Vârful săgeții arată încotro este orientată forța pe dreapta-suport, adică sensul ei." },
    { id: "q3", tip: "af", text: "Două forțe de 30&nbsp;N, una spre dreapta și alta spre stânga, au rezultanta 60&nbsp;N.", c: false,
      ex: `Fals. Forțele de sens opus se scad: ${q("R")} = 30&nbsp;N − 30&nbsp;N = 0.` },
    { id: "q4", tip: "af", text: "Rezultanta a două forțe coliniare de același sens este mai mare decât fiecare dintre forțe.", c: true, ex: "Adevărat: forțele de același sens se adună." },
    { id: "q5", tip: "comp", text: `${F1} = 12&nbsp;N și ${F2} = 8&nbsp;N acționează în același sens. ${q("R")} = ___ N`, num: true, c: [20], ex: "12&nbsp;N + 8&nbsp;N = 20&nbsp;N." },
    { id: "q6", tip: "comp", text: `${F1} = 12&nbsp;N și ${F2} = 8&nbsp;N acționează în sensuri opuse. ${q("R")} = ___ N`, num: true, c: [4], ex: "12&nbsp;N − 8&nbsp;N = 4&nbsp;N, în sensul forței de 12&nbsp;N." },
    { id: "q7", tip: "unic", text: "La scara 1&nbsp;cm pentru 25&nbsp;N, ce lungime are săgeata unei forțe de 100&nbsp;N?",
      opt: ["25&nbsp;cm", "4&nbsp;cm", "2,5&nbsp;cm", "100&nbsp;cm"], c: 1, ex: "100&nbsp;N : 25&nbsp;N = 4, deci săgeata are 4&nbsp;cm." },
    { id: "q8", tip: "pot", text: "Potrivește fiecare caracteristică a forței cu ce arată ea pe desen.",
      st: ["punctul de aplicație", "direcția", "sensul", "modulul"], dr: ["vârful săgeții", "lungimea săgeții", "începutul săgeții", "dreapta pe care stă săgeata"], c: [2, 3, 0, 1] },
    { id: "q9", tip: "unic", text: "Asupra unei bărci acționează forța motorului de 600&nbsp;N înainte și forța de rezistență a apei de 450&nbsp;N înapoi. Rezultanta este:",
      opt: ["1050&nbsp;N înainte", "150&nbsp;N înapoi", "150&nbsp;N înainte", "0"], c: 2, ex: "Forțele au sensuri opuse: 600&nbsp;N − 450&nbsp;N = 150&nbsp;N, în sensul forței mai mari, adică înainte." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Asupra unui corp acționează două forțe coliniare: 50&nbsp;N și 20&nbsp;N. Determină rezultanta lor când forțele au același sens și când au sensuri opuse.",
      cer: [{ l: `${q("R")}<sub>1</sub> (același sens)`, u: "N", v: 70 }, { l: `${q("R")}<sub>2</sub> (sensuri opuse)`, u: "N", v: 30 }],
      indiciu: "Același sens: se adună. Sensuri opuse: din forța mai mare se scade forța mai mică.",
      rez: { seDa: [`${F1} = 50&nbsp;N`, `${F2} = 20&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${q("R")}<sub>1</sub> = ${F1} + ${F2}; &nbsp; ${q("R")}<sub>1</sub> = 50&nbsp;N + 20&nbsp;N = 70&nbsp;N`, `${q("R")}<sub>2</sub> = ${F1} − ${F2}; &nbsp; ${q("R")}<sub>2</sub> = 50&nbsp;N − 20&nbsp;N = 30&nbsp;N`], r: `${q("R")}<sub>1</sub> = 70&nbsp;N; ${q("R")}<sub>2</sub> = 30&nbsp;N, în sensul forței de 50&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Se alege scara: 1&nbsp;cm pentru 20&nbsp;N. Ce lungime are săgeata unei forțe de 60&nbsp;N? Ce forță reprezintă o săgeată de 5&nbsp;cm?",
      cer: [{ l: "lungimea săgeții", u: "cm", v: 3 }, { l: q("F"), u: "N", v: 100 }],
      indiciu: "Lungimea = modulul : scară; modulul = lungimea × scară.",
      rez: { seDa: ["scara: 1&nbsp;cm → 20&nbsp;N", `${F1} = 60&nbsp;N`, "săgeata de 5&nbsp;cm"], si: ["pe desen lucrăm în centimetri"], pasi: ["Lungimea = 60&nbsp;N : 20&nbsp;N × 1&nbsp;cm = 3&nbsp;cm", `${q("F")} = 5 × 20&nbsp;N = 100&nbsp;N`], r: `3&nbsp;cm; ${q("F")} = 100&nbsp;N` } },
    { id: "p3", nivel: 1, text: "Doi elevi împing un dulap în același sens, cu forțele de 150&nbsp;N și 120&nbsp;N. Care este rezultanta forțelor lor?",
      cer: [{ l: q("R"), u: "N", v: 270 }],
      rez: { seDa: [`${F1} = 150&nbsp;N`, `${F2} = 120&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${q("R")} = ${F1} + ${F2}; &nbsp; ${q("R")} = 150&nbsp;N + 120&nbsp;N = 270&nbsp;N`], r: `${q("R")} = 270&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Rezultanta a două forțe coliniare de sensuri opuse este 30&nbsp;N și este orientată spre dreapta. Forța orientată spre dreapta are 80&nbsp;N. Ce valoare are forța orientată spre stânga?",
      cer: [{ l: F2, u: "N", v: 50 }],
      indiciu: `Din ${q("R")} = ${F1} − ${F2} rezultă ${F2} = ${F1} − ${q("R")}.`,
      rez: { seDa: [`${q("R")} = 30&nbsp;N (spre dreapta)`, `${F1} = 80&nbsp;N (spre dreapta)`], si: ["datele sunt în SI"], pasi: [`${q("R")} = ${F1} − ${F2}, de unde ${F2} = ${F1} − ${q("R")}`, `${F2} = 80&nbsp;N − 30&nbsp;N = 50&nbsp;N`], r: `${F2} = 50&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Rezultanta a două forțe de același sens este 120&nbsp;N. Una dintre forțe are 75&nbsp;N. Ce valoare are cealaltă? Care ar fi rezultanta, dacă a doua forță și-ar schimba sensul?",
      cer: [{ l: F2, u: "N", v: 45 }, { l: `${q("R")}′`, u: "N", v: 30 }],
      rez: { seDa: [`${q("R")} = 120&nbsp;N`, `${F1} = 75&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${F2} = ${q("R")} − ${F1}; &nbsp; ${F2} = 120&nbsp;N − 75&nbsp;N = 45&nbsp;N`, `Cu sensuri opuse: ${q("R")}′ = ${F1} − ${F2} = 75&nbsp;N − 45&nbsp;N = 30&nbsp;N`], r: `${F2} = 45&nbsp;N; ${q("R")}′ = 30&nbsp;N` } },
    { id: "p6", nivel: 3, text: "Asupra unui corp acționează trei forțe coliniare: 30&nbsp;N și 45&nbsp;N spre dreapta, 25&nbsp;N spre stânga. Determină rezultanta. Ce forță și în ce sens mai trebuie aplicată, pentru ca rezultanta să fie zero?",
      cer: [{ l: q("R"), u: "N", v: 50 }, { l: q("F"), u: "N", v: 50 }],
      indiciu: "Adună separat forțele din fiecare sens, apoi scade.",
      rez: { seDa: [`${F1} = 30&nbsp;N, ${F2} = 45&nbsp;N (spre dreapta)`, `${F3} = 25&nbsp;N (spre stânga)`], si: ["datele sunt în SI"], pasi: ["Spre dreapta: 30&nbsp;N + 45&nbsp;N = 75&nbsp;N", `${q("R")} = 75&nbsp;N − 25&nbsp;N = 50&nbsp;N, spre dreapta`, `Ca rezultanta să fie zero, trebuie o forță de 50&nbsp;N spre stânga.`], r: `${q("R")} = 50&nbsp;N spre dreapta; ${q("F")} = 50&nbsp;N spre stânga` } }
  ]
};

/* ===================== 2.3 ===================== */
T["2-3"] = {
  intro: "O carte stă pe masă, o lampă atârnă de tavan, o mașină merge pe autostradă cu viteză constantă. Asupra fiecăruia acționează forțe, și totuși starea lor nu se schimbă. Afli când se spune că forțele se echilibrează.",
  invata: [
    { t: "p", h: `La jocul „trasul frânghiei”, echipele trag în sensuri opuse. Dacă trag la fel de tare, frânghia rămâne pe loc, deși asupra ei acționează forțe mari. Forțele s-au <b>compensat</b>: rezultanta lor este zero.` },
    { t: "def", titlu: "Echilibrul forțelor", h: `<p>Forțele care acționează asupra unui corp se <b>echilibrează</b> (se compensează) atunci când rezultanta lor este zero: ${q("R")} = 0.</p><p>În acest caz corpul își păstrează starea: rămâne în <b>repaus</b> sau se mișcă <b>rectiliniu uniform</b> (viteza lui nu se schimbă nici ca valoare, nici ca direcție).</p>` },
    { t: "fig", id: "echilibru", foto: "img/t23-repaus.webp", h: 668, cap: "Corpuri în repaus: forțele care acționează asupra lor se echilibrează. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 21, y: 40, t: `Forța de tensiune ${q("T")}`, d: "Cordonul întins trage lampa în sus.", k: ["T", "lampa"] },
        { x: 21, y: 77, t: `Forța de greutate ${q("G")}`, d: "Pământul atrage lampa în jos. Lampa stă în repaus, deci T = G.", k: ["G1", "lampa"] },
        { x: 71.5, y: 41, t: `Reacțiunea normală ${q("N")}`, d: "Masa apasă cartea în sus, perpendicular pe suprafața de contact.", k: ["N", "carte"] },
        { x: 71.5, y: 76, t: `Forța de greutate ${q("G")}`, d: "Pământul atrage cartea în jos. Cartea e în repaus, deci N = G.", k: ["G2", "carte"] }
      ] },
    { t: "fbox", titlu: "condiției de echilibru (forțe coliniare)", f: `${q("R")} = 0`, q: ["R"],
      nota: "Suma forțelor orientate într-un sens este egală cu suma forțelor orientate în sens opus." },
    { t: "stop", q: "La trasul frânghiei, o echipă trage cu 80&nbsp;N. În cealaltă echipă, doi copii trag cu 50&nbsp;N și 30&nbsp;N. Ce se întâmplă cu frânghia aflată în repaus?",
      opt: ["Se mișcă spre prima echipă", "Rămâne în repaus", "Se mișcă spre a doua echipă"], c: 1,
      ex: "50&nbsp;N + 30&nbsp;N = 80&nbsp;N. Forțele se echilibrează (R = 0), deci frânghia rămâne în repaus.",
      indiciu: "Adună forțele echipei a doua și compară cu forța primei echipe." },
    { t: "fig", id: "foto-franghie", foto: "img/t23-franghie.webp", alt: "Frânghia rămâne în repaus, fiindcă forțele se echilibrează.", cap: "Frânghia rămâne în repaus, fiindcă forțele se echilibrează. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 15.3, y: 42, t: "Prima echipă", d: "Trage spre stânga cu 80&nbsp;N.", k: ["f1"] },
        { x: 76.8, y: 50, t: "Primul copil", d: "Trage spre dreapta cu 50&nbsp;N.", k: ["f2"] },
        { x: 91.3, y: 47, t: "Al doilea copil", d: "Trage tot spre dreapta, cu 30&nbsp;N. Împreună, copiii trag cu 80&nbsp;N.", k: ["f3"] },
        { x: 50, y: 73, t: "Panglica", d: "Arată mijlocul frânghiei. Ea stă pe loc: R = 80&nbsp;N − 80&nbsp;N = 0.", k: ["r"] }
      ] },
    { t: "sim", nume: "forte" },
    { t: "p", h: "Echilibrul forțelor nu înseamnă neapărat repaus. Un automobil care merge pe o șosea dreaptă cu viteză constantă este și el în echilibru: forța de tracțiune a motorului este compensată de forțele de rezistență (frecarea și rezistența aerului). Dacă tracțiunea devine mai mare decât rezistența, automobilul merge tot mai repede; dacă devine mai mică, el încetinește." },
    { t: "fig", id: "foto-auto", foto: "img/t23-auto.webp", alt: "Automobilul merge cu viteză constantă: tracțiunea și forțele de rezistență se echilibrează.", cap: "Automobilul merge cu viteză constantă: tracțiunea și forțele de rezistență se echilibrează. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 83, y: 74, t: "Forța de tracțiune", d: "Este orientată în sensul mișcării.", k: ["ft"] },
        { x: 17, y: 74, t: "Forțele de rezistență", d: "Frecarea și rezistența aerului sunt orientate invers mișcării. Împreună sunt egale cu forța de tracțiune.", k: ["fr"] },
        { x: 50, y: 14, t: "Viteza", d: "Rezultanta este zero, deci viteza <span class='mi'>𝓋</span> nu se schimbă.", k: ["v"] }
      ] },
    { t: "stop", q: "Un parașutist coboară vertical cu viteză constantă. Ce se poate spune despre forțele care acționează asupra lui?",
      opt: ["Forța de greutate este mai mare decât rezistența aerului", "Forțele se echilibrează", "Asupra lui nu acționează nicio forță"], c: 1,
      ex: "Viteza constantă pe o dreaptă înseamnă echilibru: forța de greutate este compensată de forța de rezistență a aerului.",
      indiciu: "Viteza nu se schimbă. Ce spune definiția echilibrului?" },
    { t: "fig", id: "foto-parasuta", foto: "img/t23-parasuta.webp", alt: "Parașutistul coboară cu viteză constantă, deci forțele se echilibrează.", cap: "Parașutistul coboară cu viteză constantă, deci forțele se echilibrează. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41, y: 86, t: "Forța de greutate", d: "Pământul atrage parașutistul și parașuta în jos.", k: ["g"] },
        { x: 41, y: 8, t: "Forța de rezistență a aerului", d: "Este orientată în sus, invers mișcării. Are același modul ca forța de greutate.", k: ["fr"] },
        { x: 36, y: 58, t: "Viteza", d: "Parașutistul coboară, dar viteza <span class='mi'>𝓋</span> rămâne aceeași: corpul este în echilibru, deși se mișcă.", k: ["v"] }
      ] },
    { t: "exp", titlu: "Experimentează", h: "Agață două dinamometre unul de altul și trage de ele în sensuri opuse, ținându-le nemișcate. Ce arată fiecare? Încearcă apoi cu trei dinamometre: două trase într-un sens și unul în sens opus. Verifică dacă suma indicațiilor dintr-un sens este egală cu indicația din sensul opus." },
    { t: "fig", id: "foto-dinamometre", foto: "img/t23-dinamometre.webp", alt: "Două dinamometre agățate unul de altul și ținute nemișcate.", cap: "Două dinamometre agățate unul de altul și ținute nemișcate. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 24.5, y: 35, t: "Primul dinamometru", d: "Este tras spre stânga. Citește ce arată acul lui.", k: ["s"] },
        { x: 75.5, y: 35, t: "Al doilea dinamometru", d: "Este tras spre dreapta. Compară indicația lui cu a primului.", k: ["d"] },
        { x: 50, y: 62, t: "Cârligele", d: "Rămân în repaus, deci forțele se echilibrează: ambele dinamometre arată aceeași forță.", k: ["c"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Un corp poate fi în echilibru și sub acțiunea unor forțe care nu sunt coliniare: o lustră atârnată de trei lanțuri, un pod suspendat de cabluri. Și atunci rezultanta tuturor forțelor este zero, dar compunerea lor se învață mai târziu." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: ce forțe se echilibrează?</b> <table class="tab"><tr><th>Corpul</th><th>Într-un sens</th><th>În sens opus</th></tr><tr><td>Lampa care atârnă</td><td>forța de greutate, în jos</td><td>forța cu care o ține firul, în sus</td></tr><tr><td>Laptopul de pe masă</td><td>forța de greutate, în jos</td><td>forța cu care îl susține masa, în sus</td></tr><tr><td>Barca pe lac</td><td>forța de greutate, în jos</td><td>forța cu care o împinge apa, în sus</td></tr><tr><td>Biciclistul cu viteză constantă pe drum drept</td><td>tracțiunea, înainte</td><td>frecarea și rezistența aerului, înapoi</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: lustra", enunt: `O lustră cu greutatea de 45&nbsp;N atârnă de tavan pe 3 lanțuri verticale la fel, care o susțin egal. Cu ce forță trage fiecare lanț?`,
      seDa: [`${q("G")} = 45&nbsp;N`, `3 lanțuri`], si: [`datele sunt în SI`],
      pasi: [`Lustra este în repaus, deci ${q("R")} = 0: lanțurile trag în sus, împreună, cu 45&nbsp;N.`, `3 · ${q("F")} = ${q("G")}; ${q("F")} = ${fr(`45&nbsp;N`, `3`)} = 15&nbsp;N`], r: `${q("F")} = 15&nbsp;N` },
    { t: "exemplu", titlu: "Problemă rezolvată: cablul liftului", enunt: `Cabina unui lift are greutatea de 5000&nbsp;N, iar pasagerii, 2400&nbsp;N. Liftul urcă cu viteză constantă. Cu ce forță îl trage cablul? Se schimbă această forță când liftul stă la etaj?`,
      seDa: [`<i>G</i><sub>1</sub> = 5000&nbsp;N`, `<i>G</i><sub>2</sub> = 2400&nbsp;N`, `viteza constantă`], si: [`datele sunt în SI`],
      pasi: [`Viteza este constantă, deci forțele se echilibrează: ${q("F")} = <i>G</i><sub>1</sub> + <i>G</i><sub>2</sub>`, `${q("F")} = 5000&nbsp;N + 2400&nbsp;N = 7400&nbsp;N`, `În repaus forțele se echilibrează la fel, deci forța nu se schimbă.`], r: `${q("F")} = 7400&nbsp;N, în ambele cazuri` },
    { t: "ret", titlu: "Reține", h: `<p>Forțele se echilibrează când rezultanta lor este zero: ${q("R")} = 0. Atunci corpul rămâne în repaus sau se mișcă rectiliniu uniform.</p><p>Dacă rezultanta nu este zero, viteza corpului se schimbă.</p>` },
    { t: "marimi", lista: ["R", "G", "T", "N"] },
    { t: "concepte", lista: ["echilibrul forțelor", "rezultanta egală cu zero", "repaus", "mișcare rectilinie uniformă"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Forțele care acționează asupra unui corp se echilibrează. Ce se poate spune despre corp?",
      opt: ["Sigur este în repaus", "Sigur se mișcă", "Este în repaus sau se mișcă rectiliniu uniform", "Își schimbă viteza"], c: 2,
      ex: "Când rezultanta este zero, corpul își păstrează starea: repaus sau mișcare rectilinie uniformă." },
    { id: "q2", tip: "af", text: "Un tren care merge pe o linie dreaptă cu viteză constantă este în echilibru.", c: true, ex: "Adevărat: viteza nu se schimbă nici ca valoare, nici ca direcție, deci forțele se compensează." },
    { id: "q3", tip: "af", text: "Dacă un corp este în repaus, asupra lui nu acționează nicio forță.", c: false, ex: "Fals. Cartea de pe masă este în repaus, dar asupra ei acționează forța de greutate și reacțiunea mesei, care se echilibrează." },
    { id: "q4", tip: "comp", text: "O lampă atârnă nemișcată de un cordon. Greutatea ei este 25&nbsp;N. Forța de tensiune a cordonului este ___ N.", num: true, c: [25], ex: "Lampa este în repaus, deci T = G = 25&nbsp;N." },
    { id: "q5", tip: "comp", text: "Un corp în repaus este tras spre dreapta cu 40&nbsp;N și 25&nbsp;N. Spre stânga este tras cu o forță de ___ N.", num: true, c: [65], ex: "Echilibru: suma spre stânga = suma spre dreapta = 40&nbsp;N + 25&nbsp;N = 65&nbsp;N." },
    { id: "q6", tip: "mult", text: "Bifează situațiile în care forțele se echilibrează.",
      opt: ["Un tablou atârnă nemișcat pe perete", "Un autobuz pornește din stație", "Un lift urcă uniform", "O minge aruncată în sus încetinește", "O barcă plutește în repaus"], c: [0, 2, 4],
      ex: "Autobuzul care pornește și mingea care încetinește își schimbă viteza: forțele nu se echilibrează." },
    { id: "q7", tip: "unic", text: "Un automobil merge uniform pe o șosea dreaptă. Forța de tracțiune este 2000&nbsp;N. Cât este suma forțelor de rezistență?",
      opt: ["0", "1000&nbsp;N", "2000&nbsp;N", "4000&nbsp;N"], c: 2, ex: "Mișcare uniformă: forțele se echilibrează, deci rezistența totală este 2000&nbsp;N." },
    { id: "q8", tip: "unic", text: "Ce se întâmplă cu viteza unei sănii dacă forța cu care este trasă devine mai mică decât forța de frecare?",
      opt: ["Rămâne aceeași", "Crește", "Scade"], c: 2, ex: "Rezultanta este orientată invers mișcării, deci sania încetinește." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Asupra unui corp aflat în repaus acționează spre dreapta o forță de 200&nbsp;N. Corpul rămâne în repaus. Ce forță acționează asupra lui spre stânga?",
      cer: [{ l: F2, u: "N", v: 200 }],
      rez: { seDa: [`${F1} = 200&nbsp;N (spre dreapta)`, "corpul este în repaus"], si: ["datele sunt în SI"], pasi: [`Corpul este în echilibru: ${q("R")} = ${F1} − ${F2} = 0`, `${F2} = ${F1} = 200&nbsp;N`], r: `${F2} = 200&nbsp;N, spre stânga` } },
    { id: "p2", nivel: 1, text: "La trasul frânghiei, echipa A trage cu 800&nbsp;N. Din echipa B trag trei copii: doi cu câte 300&nbsp;N și al treilea cu o forță necunoscută. Frânghia rămâne în repaus. Cu ce forță trage al treilea copil?",
      cer: [{ l: F3, u: "N", v: 200 }],
      indiciu: "În echilibru, suma forțelor echipei B este egală cu forța echipei A.",
      rez: { seDa: [`${q("F")}<sub>A</sub> = 800&nbsp;N`, `${F1} = ${F2} = 300&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${F1} + ${F2} + ${F3} = ${q("F")}<sub>A</sub>`, `${F3} = 800&nbsp;N − 300&nbsp;N − 300&nbsp;N = 200&nbsp;N`], r: `${F3} = 200&nbsp;N` } },
    { id: "p3", nivel: 2, text: "Un automobil remorchează uniform, pe o pistă dreaptă, un avion. Cablul de remorcare este întins cu o forță de 5000&nbsp;N. Care este forța de rezistență care acționează asupra avionului?",
      cer: [{ l: q("Ff"), u: "N", v: 5000 }],
      rez: { seDa: [`${q("Ft")} = 5000&nbsp;N`, "mișcare rectilinie uniformă"], si: ["datele sunt în SI"], pasi: [`Mișcarea este uniformă, deci forțele se echilibrează: ${q("Ff")} = ${q("Ft")}`, `${q("Ff")} = 5000&nbsp;N`], r: `${q("Ff")} = 5000&nbsp;N` } },
    { id: "p4", nivel: 2, text: "Un leagăn este suspendat de două frânghii. Pe el stă un copil cu greutatea de 220&nbsp;N (greutatea leagănului se neglijează). Fiecare frânghie suportă cel mult 180&nbsp;N. Ce forță întinde fiecare frânghie? Care este greutatea cea mai mare a unui copil care poate sta pe leagăn?",
      cer: [{ l: q("T"), u: "N", v: 110 }, { l: `${q("G")}<sub>max</sub>`, u: "N", v: 360 }],
      indiciu: "Greutatea copilului este echilibrată de cele două frânghii împreună, câte jumătate fiecare.",
      rez: { seDa: [`${q("G")} = 220&nbsp;N`, `${q("T")}<sub>max</sub> = 180&nbsp;N`, "2 frânghii"], si: ["datele sunt în SI"], pasi: [`Echilibru: 2${q("T")} = ${q("G")}, deci ${q("T")} = 220&nbsp;N : 2 = 110&nbsp;N`, `${q("G")}<sub>max</sub> = 2 × 180&nbsp;N = 360&nbsp;N`], r: `${q("T")} = 110&nbsp;N; ${q("G")}<sub>max</sub> = 360&nbsp;N` } },
    { id: "p5", nivel: 2, text: "O ladă este împinsă uniform pe podea de doi elevi, în același sens, cu forțele de 120&nbsp;N și 90&nbsp;N. Care este forța de frecare? Unul dintre elevi se oprește. Cu ce forță trebuie să împingă celălalt, ca lada să se miște tot uniform?",
      cer: [{ l: q("Ff"), u: "N", v: 210 }, { l: q("F"), u: "N", v: 210 }],
      rez: { seDa: [`${F1} = 120&nbsp;N`, `${F2} = 90&nbsp;N`, "mișcare uniformă"], si: ["datele sunt în SI"], pasi: [`Echilibru: ${q("Ff")} = ${F1} + ${F2} = 120&nbsp;N + 90&nbsp;N = 210&nbsp;N`, `Frecarea rămâne aceeași, deci un singur elev trebuie să împingă cu ${q("F")} = 210&nbsp;N`], r: `${q("Ff")} = 210&nbsp;N; ${q("F")} = 210&nbsp;N` } },
    { id: "p6", nivel: 3, text: "Un corp este tras spre dreapta cu forțele de 35&nbsp;N și 15&nbsp;N, iar spre stânga cu o forță de 60&nbsp;N. Se află corpul în echilibru? Determină rezultanta și spune ce forță trebuie adăugată spre dreapta pentru echilibru.",
      cer: [{ l: q("R"), u: "N", v: 10 }, { l: q("F"), u: "N", v: 10 }],
      rez: { seDa: [`spre dreapta: 35&nbsp;N și 15&nbsp;N`, "spre stânga: 60&nbsp;N"], si: ["datele sunt în SI"], pasi: ["Spre dreapta: 35&nbsp;N + 15&nbsp;N = 50&nbsp;N", `${q("R")} = 60&nbsp;N − 50&nbsp;N = 10&nbsp;N, spre stânga: corpul nu este în echilibru`, `Pentru echilibru trebuie adăugată spre dreapta ${q("F")} = 10&nbsp;N`], r: `${q("R")} = 10&nbsp;N spre stânga; ${q("F")} = 10&nbsp;N` } }
  ]
};

/* ===================== 2.4 ===================== */
T["2-4"] = {
  intro: "Orice corp lăsat liber cade spre Pământ. Pământul atrage toate corpurile de lângă el. Afli cum se numește această forță, de ce depinde și prin ce se deosebește ea de ponderea corpului.",
  invata: [
    { t: "p", h: `Toate corpurile se atrag între ele. Forța de atracție este foarte mică între corpuri obișnuite, dar devine mare când unul dintre corpuri are o masă uriașă, ca Pământul. De aceea picăturile de ploaie cad, râurile curg la vale, iar noi stăm pe sol. Atracția exercitată de planete se numește <span class="gl" data-d="Atracția corpurilor de către o planetă, prin intermediul câmpului gravitațional.">atracție gravitațională</span>.` },
    { t: "fig", id: "greutate", foto: "img/t24-pamant.webp", h: 756, cap: "Forța de greutate este orientată spre centrul Pământului, oriunde s-ar afla corpul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43, y: 8, t: "Corpurile de pe Pământ", d: "Oriunde s-ar afla pe glob, corpurile sunt atrase spre centrul planetei. „Jos” înseamnă spre centrul Pământului.", k: ["corpuri", "sageti"] },
        { x: 54.5, y: 57, t: "Centrul Pământului", d: "Toate săgețile forței de greutate sunt îndreptate spre el.", k: ["centru"] }
      ] },
    { t: "def", titlu: "Forța de greutate", h: `<p><b>Forța de greutate</b> ${q("G")} este forța cu care Pământul atrage corpul.</p><p>Ea este orientată vertical în jos, spre centrul Pământului, și este aplicată în <b>centrul de greutate</b> al corpului.</p>` },
    { t: "fbox", titlu: "forței de greutate", f: `${q("G")} = ${q("m")} · ${q("g")}`, q: ["G", "m", "g"],
      forme: { m: `${q("m")} = ${fr(q("G"), q("g"))}`, g: `${q("g")} = ${fr(q("G"), q("m"))}` },
      nota: "Pe Pământ g ≈ 9,8&nbsp;N/kg. În probleme se ia g = 10&nbsp;N/kg, dacă nu se spune altfel." },
    { t: "def", titlu: "Intensitatea câmpului gravitațional", h: `<p>Mărimea ${q("g")} se numește <b>intensitatea câmpului gravitațional</b>. Ea arată cu ce forță atrage planeta un corp cu masa de 1&nbsp;kg. Se măsoară în <b>newtoni pe kilogram</b>: [${q("g")}] = N/kg.</p><p>Pe Pământ, un corp de 1&nbsp;kg este atras cu aproximativ 9,8&nbsp;N.</p>` },
    { t: "p", h: "Valoarea lui g diferă de la o planetă la alta: <b>Pământ</b> ≈ 9,8&nbsp;N/kg; <b>Luna</b> ≈ 1,6&nbsp;N/kg; <b>Marte</b> ≈ 3,7&nbsp;N/kg; <b>Jupiter</b> ≈ 24,8&nbsp;N/kg. Masa unui astronaut este aceeași oriunde, dar forța lui de greutate pe Lună este de aproximativ 6 ori mai mică decât pe Pământ." },
    { t: "sim", nume: "dinamometru" },
    { t: "stop", q: "Un astronaut cu masa de 80&nbsp;kg zboară de pe Pământ pe Lună. Ce se schimbă?",
      opt: ["Doar masa", "Doar forța de greutate", "Și masa, și forța de greutate", "Nimic"], c: 1,
      ex: "Masa nu depinde de loc. Forța de greutate depinde de g, care pe Lună este mai mic.",
      indiciu: "Care dintre mărimi depinde de planetă?" },
    { t: "fig", id: "foto-luna", foto: "img/t24-luna.webp", alt: "Forța de greutate a unui astronaut cu masa de 80&nbsp;kg pe Lună, comparată cu cea de pe Pământ.", cap: "Forța de greutate a unui astronaut cu masa de 80&nbsp;kg pe Lună, comparată cu cea de pe Pământ. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27, y: 52, t: "Masa", d: "m = 80&nbsp;kg și pe Pământ, și pe Lună. Masa nu depinde de loc.", k: ["m"] },
        { x: 60, y: 48, t: "Pe Lună", d: "G = 80&nbsp;kg × 1,6&nbsp;N/kg = 128&nbsp;N.", k: ["l"] },
        { x: 80, y: 58, t: "Pe Pământ", d: "G = 80&nbsp;kg × 9,8&nbsp;N/kg = 784&nbsp;N, adică de aproximativ 6 ori mai mult decât pe Lună.", k: ["p"] }
      ] },
    { t: "p", h: "Cartea de pe masă este atrasă de Pământ și, la rândul ei, apasă pe masă. Un corp suspendat de un fir îl întinde. Forța cu care corpul acționează asupra suportului sau a firului are un nume aparte." },
    { t: "fig", id: "greutatePondere", foto: "img/t24-carte.webp", h: 756, cap: "Forța de greutate și ponderea au aceeași valoare, dar sunt aplicate unor corpuri diferite. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 41, y: 54, t: `Forța de greutate ${q("G")}`, d: "Acționează asupra corpului și este aplicată în centrul lui de greutate.", k: ["G"] },
        { x: 60, y: 82, t: `Ponderea ${q("P")}`, d: "Acționează asupra mesei și este aplicată la locul de contact. Pentru un corp în repaus pe un suport orizontal, P = G.", k: ["P", "masa"] },
        { x: 45, y: 25, t: `Reacțiunea normală ${q("N")}`, d: "Masa acționează asupra corpului, în sus. Ea echilibrează forța de greutate: N = G.", k: ["N"] }
      ] },
    { t: "def", titlu: "Ponderea", h: `<p><b>Ponderea</b> ${q("P")} este forța cu care corpul apasă pe suport sau întinde firul de suspensie. Ea este aplicată <b>suportului</b> sau <b>firului</b>, nu corpului.</p><p>Pentru un corp în repaus pe un suport orizontal sau suspendat de un fir: ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")}.</p>` },
    { t: "stop", q: "Care forță este aplicată <b>mesei</b> pe care stă o carte?",
      opt: ["Forța de greutate a cărții", "Ponderea cărții", "Reacțiunea normală"], c: 1,
      ex: "Ponderea este forța cu care cartea apasă pe masă. Forța de greutate și reacțiunea normală sunt aplicate cărții.",
      indiciu: "Gândește-te asupra cărui corp acționează fiecare forță." },
    { t: "exemplu", enunt: "O barză are forța de greutate de 90&nbsp;N. Care este masa ei? (g = 10&nbsp;N/kg)",
      seDa: [`${q("G")} = 90&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"],
      pasi: [`${q("G")} = ${q("m")} · ${q("g")}, de unde ${q("m")} = ${fr(q("G"), q("g"))}`, `${q("m")} = ${fr("90&nbsp;N", "10&nbsp;N/kg")} = 9&nbsp;kg`], r: `${q("m")} = 9&nbsp;kg` },
    { t: "fig", id: "foto-barza", foto: "img/t24-barza.webp", alt: "Forța de greutate a berzei din exemplu.", cap: "Forța de greutate a berzei din exemplu. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 63, y: 44, t: "Centrul de greutate", d: "Aici este aplicată forța de greutate.", k: ["c"] },
        { x: 47, y: 80, t: "Forța de greutate", d: "Pământul atrage barza vertical în jos cu G = 90&nbsp;N, deci m = 9&nbsp;kg.", k: ["g"] }
      ] },
    { t: "ext", titlu: "Pentru curioși", h: "Astronauții din stația spațială „plutesc” în cabină. Pământul îi atrage și acolo, deci forța lor de greutate nu este zero. Dar stația și astronauții se mișcă împreună în jurul Pământului, iar astronauții nu apasă pe podea: ponderea lor este zero. Această stare se numește <b>imponderabilitate</b>." },
    { t: "ret", titlu: "Reține", h: `<p>Forța de greutate ${q("G")} = ${q("m")} · ${q("g")} este aplicată corpului și orientată spre centrul planetei. ${q("g")} este intensitatea câmpului gravitațional, în N/kg.</p><p>Ponderea ${q("P")} este aplicată suportului sau firului. Pentru un corp în repaus pe un suport orizontal, ${q("P")} = ${q("G")}.</p>` },
    { t: "marimi", lista: ["G", "m", "g", "P", "N"] },
    { t: "concepte", lista: ["atracție gravitațională", "forța de greutate", "centrul de greutate", "intensitatea câmpului gravitațional", "ponderea", "imponderabilitate"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Încotro este orientată forța de greutate?",
      opt: ["Întotdeauna în jos, spre centrul Pământului", "În sensul mișcării corpului", "Perpendicular pe suprafața de sprijin", "În sus"], c: 0,
      ex: "Pământul atrage corpurile spre centrul lui: vertical în jos." },
    { id: "q2", tip: "af", text: "Masa unui corp este mai mică pe Lună decât pe Pământ.", c: false, ex: "Fals. Masa nu depinde de loc; se schimbă doar forța de greutate." },
    { id: "q3", tip: "af", text: "Ponderea unei cărți aflate pe masă este aplicată mesei.", c: true, ex: "Adevărat: ponderea este forța cu care cartea apasă pe masă." },
    { id: "q4", tip: "comp", text: "Unitatea intensității câmpului gravitațional în SI este ___ .", c: ["n/kg", "newton pe kilogram", "n:kg"], ex: "[g] = N/kg." },
    { id: "q5", tip: "comp", text: `Un ghiozdan are masa de 4&nbsp;kg. Forța lui de greutate (g = 10&nbsp;N/kg) este ${q("G")} = ___ N.`, num: true, c: [40], ex: "G = 4&nbsp;kg × 10&nbsp;N/kg = 40&nbsp;N." },
    { id: "q6", tip: "comp", text: `Forța de greutate a unui corp este 3&nbsp;N (g = 10&nbsp;N/kg). Masa lui este ${q("m")} = ___ kg.`, num: true, c: [0.3], ex: "m = 3&nbsp;N : 10&nbsp;N/kg = 0,3&nbsp;kg." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare forță cu corpul asupra căruia acționează (cartea stă pe masă).",
      st: [`forța de greutate ${q("G")}`, `ponderea ${q("P")}`, `reacțiunea normală ${q("N")}`], dr: ["asupra cărții", "asupra mesei"], c: [0, 1, 0] },
    { id: "q8", tip: "unic", text: "Pe care corp ceresc forța de greutate a aceluiași corp este cea mai mare?",
      opt: ["Luna (1,6&nbsp;N/kg)", "Marte (3,7&nbsp;N/kg)", "Pământul (9,8&nbsp;N/kg)", "Jupiter (24,8&nbsp;N/kg)"], c: 3, ex: "La aceeași masă, G este mai mare acolo unde g este mai mare." },
    { id: "q9", tip: "unic", text: "Un dinamometru de care atârnă nemișcat un corp arată 5&nbsp;N. Ce arată el de fapt?",
      opt: ["Masa corpului", "Ponderea corpului, egală aici cu forța de greutate", "Densitatea corpului"], c: 1, ex: "Corpul întinde resortul cu forța numită pondere. În repaus, ea este egală cu forța de greutate." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Determină forța de greutate a unei sacoșe cu masa de 2,5&nbsp;kg. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("G"), u: "N", v: 25 }],
      rez: { seDa: [`${q("m")} = 2,5&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("G")} = ${q("m")} · ${q("g")}; &nbsp; ${q("G")} = 2,5&nbsp;kg × 10&nbsp;N/kg = 25&nbsp;N`], r: `${q("G")} = 25&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Clopotul unei biserici are forța de greutate de 4900&nbsp;N. Care este masa lui? (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 490 }],
      rez: { seDa: [`${q("G")} = 4900&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("m")} = ${fr(q("G"), q("g"))}; &nbsp; ${q("m")} = ${fr("4900&nbsp;N", "10&nbsp;N/kg")} = 490&nbsp;kg`], r: `${q("m")} = 490&nbsp;kg` } },
    { id: "p3", nivel: 1, text: "De un dinamometru atârnă nemișcat un corp cu masa de 300&nbsp;g. Ce arată dinamometrul? (g = 10&nbsp;N/kg)",
      cer: [{ l: q("P"), u: "N", v: 3 }],
      rez: { seDa: [`${q("m")} = 300&nbsp;g`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("m")} = 0,3&nbsp;kg`], pasi: [`Corpul este în repaus, deci ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")}`, `${q("P")} = 0,3&nbsp;kg × 10&nbsp;N/kg = 3&nbsp;N`], r: "dinamometrul arată 3&nbsp;N" } },
    { id: "p4", nivel: 2, text: "Un corp are pe Pământ forța de greutate de 16&nbsp;N (g = 10&nbsp;N/kg). Determină masa lui și forța de greutate pe Lună, unde g = 1,6&nbsp;N/kg.",
      cer: [{ l: q("m"), u: "kg", v: 1.6 }, { l: `${q("G")}<sub>L</sub>`, u: "N", v: 2.56 }],
      indiciu: "Masa se află pe Pământ și rămâne aceeași pe Lună.",
      rez: { seDa: [`${q("G")} = 16&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`, `${q("g")}<sub>L</sub> = 1,6&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("m")} = ${fr(q("G"), q("g"))}; &nbsp; ${q("m")} = ${fr("16&nbsp;N", "10&nbsp;N/kg")} = 1,6&nbsp;kg`, `${q("G")}<sub>L</sub> = ${q("m")} · ${q("g")}<sub>L</sub>; &nbsp; ${q("G")}<sub>L</sub> = 1,6&nbsp;kg × 1,6&nbsp;N/kg = 2,56&nbsp;N`], r: `${q("m")} = 1,6&nbsp;kg; ${q("G")}<sub>L</sub> = 2,56&nbsp;N` } },
    { id: "p5", nivel: 2, text: "Modulul de aselenizare al unei nave are masa de 14&nbsp;700&nbsp;kg. Determină forța lui de greutate pe Lună (g = 1,6&nbsp;N/kg) și pe Pământ (g = 10&nbsp;N/kg). De câte ori este mai mică pe Lună?",
      cer: [{ l: `${q("G")}<sub>L</sub>`, u: "N", v: 23520 }, { l: `${q("G")}<sub>P</sub>`, u: "N", v: 147000 }, { l: "de câte ori", u: "", v: 6.25 }],
      rez: { seDa: [`${q("m")} = 14&nbsp;700&nbsp;kg`, `${q("g")}<sub>L</sub> = 1,6&nbsp;N/kg`, `${q("g")}<sub>P</sub> = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("G")}<sub>L</sub> = 14&nbsp;700&nbsp;kg × 1,6&nbsp;N/kg = 23&nbsp;520&nbsp;N`, `${q("G")}<sub>P</sub> = 14&nbsp;700&nbsp;kg × 10&nbsp;N/kg = 147&nbsp;000&nbsp;N`, "147&nbsp;000&nbsp;N : 23&nbsp;520&nbsp;N = 6,25"], r: `${q("G")}<sub>L</sub> = 23&nbsp;520&nbsp;N; ${q("G")}<sub>P</sub> = 147&nbsp;000&nbsp;N; de 6,25 ori` } },
    { id: "p6", nivel: 3, text: "Pe podea stă un teanc de 9 cărămizi cu dimensiunile 20&nbsp;cm × 10&nbsp;cm × 6&nbsp;cm. Densitatea cărămizii este 2200&nbsp;kg/m³. Determină masa teancului și ponderea lui (g = 10&nbsp;N/kg).",
      cer: [{ l: q("m"), u: "kg", v: 23.76 }, { l: q("P"), u: "N", v: 237.6 }],
      indiciu: "Află volumul unei cărămizi, apoi masa ei: m = ρ · V.",
      rez: { seDa: ["9 cărămizi", "20&nbsp;cm × 10&nbsp;cm × 6&nbsp;cm", `${q("rho")} = 2200&nbsp;kg/m³`, `${q("g")} = 10&nbsp;N/kg`], si: ["0,2&nbsp;m × 0,1&nbsp;m × 0,06&nbsp;m"], pasi: [`${q("V")}<sub>1</sub> = 0,2&nbsp;m × 0,1&nbsp;m × 0,06&nbsp;m = 0,0012&nbsp;m³`, `${q("m")}<sub>1</sub> = ${q("rho")} · ${q("V")}<sub>1</sub> = 2200&nbsp;kg/m³ × 0,0012&nbsp;m³ = 2,64&nbsp;kg`, `${q("m")} = 9 × 2,64&nbsp;kg = 23,76&nbsp;kg`, `Teancul stă în repaus pe podea: ${q("P")} = ${q("G")} = ${q("m")} · ${q("g")} = 23,76&nbsp;kg × 10&nbsp;N/kg = 237,6&nbsp;N`], r: `${q("m")} = 23,76&nbsp;kg; ${q("P")} = 237,6&nbsp;N` } }
  ]
};

/* ===================== 2.5 ===================== */
const dl = q("dl"), l0 = q("l0"), Fel = q("Fel"), k = q("k");
T["2-5"] = {
  intro: "Un resort întins trage înapoi, o minge turtită se îndreaptă, o trambulină te aruncă în sus. Corpurile deformate elastic acționează cu o forță care le readuce la forma inițială. Afli de ce depinde această forță și cum se calculează.",
  invata: [
    { t: "p", h: `Când întinzi un resort, simți că el trage mâna înapoi. Cu cât îl întinzi mai mult, cu atât trage mai tare. Forța care apare la deformarea elastică a unui corp și tinde să-l readucă la forma inițială se numește <span class="gl" data-d="Forța care apare la deformarea elastică a corpului și este orientată invers deformării.">forța elastică</span>.` },
    { t: "fig", id: "foto-trambulina", foto: "img/t25-trambulina.webp", alt: "Trambulina deformată îl împinge pe copil în sus.", cap: "Trambulina deformată îl împinge pe copil în sus. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 49, y: 70, t: "Deformarea", d: "Copilul apasă pe pânză, iar ea se curbează în jos.", k: ["d"] },
        { x: 72, y: 50, t: "Forța elastică F<sub>el</sub>", d: "Pânza acționează asupra copilului în sus, invers deformării.", k: ["f"] },
        { x: 18, y: 92, t: "Resorturile", d: "Se alungesc când pânza coboară și o trag înapoi la forma inițială.", k: ["r"] }
      ] },
    { t: "fig", id: "resort", foto: "img/t25-resort.webp", h: 657, cap: "Resortul nedeformat și resortul alungit de un corp suspendat. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 9.5, y: 39, t: `Lungimea inițială ${l0}`, d: "Lungimea resortului nedeformat.", k: ["l0"] },
        { x: 91, y: 39, t: `Lungimea ${q("l")}`, d: "Lungimea resortului alungit.", k: ["l"] },
        { x: 54.5, y: 60, t: `Alungirea ${dl}`, d: `Cu cât s-a lungit resortul: ${dl} = ${q("l")} − ${l0}.`, k: ["dl"] },
        { x: 62, y: 77, t: `Forța elastică ${Fel}`, d: "Resortul acționează asupra corpului în sus, invers deformării.", k: ["Fel"] },
        { x: 90, y: 80, t: `Forța deformatoare ${q("Fdef")}`, d: "Corpul trage resortul în jos și îl deformează. În echilibru, forța elastică și forța deformatoare sunt egale.", k: ["Fdef"] }
      ] },
    { t: "def", titlu: "Forța elastică", h: `<p><b>Forța elastică</b> ${Fel} apare la deformarea elastică a corpului și este orientată <b>invers deformării</b>.</p><p>Când deformarea s-a oprit (corpul e în echilibru), forța elastică este egală cu <b>forța deformatoare</b>: ${Fel} = ${q("Fdef")}.</p>` },
    { t: "def", titlu: "Alungirea absolută", h: `<p><b>Alungirea absolută</b> (deformația) ${dl} arată cu cât s-a schimbat lungimea corpului: ${dl} = |${q("l")} − ${l0}|.</p><p>La întindere resortul se lungește, la comprimare se scurtează; alungirea se ia întotdeauna pozitivă.</p>` },
    { t: "exp", titlu: "Experimentează", h: "Suspendă un resort de un stativ și măsoară-i lungimea. Agață de el pe rând 1, 2, 3, 4 corpuri de câte 100&nbsp;g și măsoară de fiecare dată alungirea. Trece datele într-un tabel. Observi că la o forță de două ori mai mare alungirea este de două ori mai mare?" },
    { t: "ist", titlu: "Robert Hooke (1635–1703)", h: "Om de știință englez. A studiat deformarea resorturilor și a stabilit că, la deformări elastice, forța este proporțională cu alungirea. A construit microscoape și a folosit pentru prima dată cuvântul „celulă” în biologie." },
    { t: "fbox", titlu: "legii lui Hooke", f: `${Fel} = ${k} · ${dl}`, q: ["Fel", "k", "dl"],
      forme: { k: `${k} = ${fr(Fel, dl)}`, dl: `${dl} = ${fr(Fel, k)}` },
      nota: "Legea este valabilă doar pentru deformări elastice, adică nu prea mari." },
    { t: "def", titlu: "Constanta elastică", h: `<p><b>Constanta elastică</b> (rigiditatea) ${k} arată ce forță este necesară pentru a deforma resortul cu un metru. Se măsoară în <b>newtoni pe metru</b>: [${k}] = N/m.</p><p>Ea depinde de materialul resortului, de grosimea sârmei, de diametrul și numărul spirelor. Un resort „tare” are k mare.</p>` },
    { t: "fig", id: "graficFel", foto: "img/t16-foaie.webp", h: 756, cap: "Forța elastică în funcție de alungire, pentru două resorturi. Graficul este o dreaptă care trece prin origine. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 43, y: 26, t: "Resortul 1", d: "La 2&nbsp;cm, forța este 4&nbsp;N: k = 4&nbsp;N : 0,02&nbsp;m = 200&nbsp;N/m. Dreapta mai înclinată înseamnă un resort mai rigid.", k: ["A"] },
        { x: 76, y: 63, t: "Resortul 2", d: "La 2&nbsp;cm, forța este 2&nbsp;N: k = 2&nbsp;N : 0,02&nbsp;m = 100&nbsp;N/m.", k: ["B"] }
      ] },
    { t: "sim", nume: "resort" },
    { t: "stop", q: `Un resort are ${k} = 50&nbsp;N/m și este întins cu 10&nbsp;cm. Ce forță elastică apare?`,
      opt: ["500&nbsp;N", "5&nbsp;N", "0,5&nbsp;N", "60&nbsp;N"], c: 1,
      ex: "Δl = 10&nbsp;cm = 0,1&nbsp;m; F<sub>el</sub> = 50&nbsp;N/m × 0,1&nbsp;m = 5&nbsp;N.",
      indiciu: "Transformă mai întâi alungirea în metri." },
    { t: "p", h: `Forța de tensiune a firului ${q("T")} și forța de reacțiune normală a suportului ${q("N")} sunt tot forțe elastice: firul se alungește foarte puțin, iar masa se îndoaie foarte puțin sub corp. Deformările sunt atât de mici încât nu le observăm, dar forțele apar.` },
    { t: "fig", id: "foto-minge", foto: "img/t25-minge.webp", alt: "Mingea turtită la contactul cu podeaua.", cap: "Mingea turtită la contactul cu podeaua. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 27, y: 86, t: "Deformarea", d: "Mingea se turtește mult, iar podeaua se deformează atât de puțin, încât nu observăm.", k: ["d"] },
        { x: 61, y: 41, t: "Reacțiunea normală N", d: "Este o forță elastică: podeaua împinge mingea în sus, perpendicular pe suprafață.", k: ["n"] }
      ] },
    { t: "exemplu", enunt: "De un resort cu constanta elastică de 400&nbsp;N/m se suspendă un corp cu masa de 2&nbsp;kg. Cu cât se alungește resortul? (g = 10&nbsp;N/kg)",
      seDa: [`${k} = 400&nbsp;N/m`, `${q("m")} = 2&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"],
      pasi: [`În echilibru ${Fel} = ${q("G")} = ${q("m")} · ${q("g")} = 2&nbsp;kg × 10&nbsp;N/kg = 20&nbsp;N`, `${dl} = ${fr(Fel, k)}; &nbsp; ${dl} = ${fr("20&nbsp;N", "400&nbsp;N/m")} = 0,05&nbsp;m = 5&nbsp;cm`], r: `${dl} = 5&nbsp;cm` },
    { t: "ret", titlu: "Reține", h: `<p>Forța elastică este orientată invers deformării. Legea lui Hooke: ${Fel} = ${k} · ${dl}, unde ${dl} = |${q("l")} − ${l0}|.</p><p>Constanta elastică ${k} se măsoară în N/m și arată cât de rigid este resortul.</p>` },
    { t: "marimi", lista: ["Fel", "Fdef", "k", "dl", "l0", "l"] },
    { t: "concepte", lista: ["forța elastică", "forța deformatoare", "alungirea absolută", "legea lui Hooke", "constanta elastică", "forța de tensiune", "reacțiunea normală"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Încotro este orientată forța elastică a unui resort întins?",
      opt: ["În sensul alungirii", "Invers deformării", "Întotdeauna în jos", "Întotdeauna în sus"], c: 1, ex: "Forța elastică tinde să readucă resortul la forma inițială, deci este orientată invers deformării." },
    { id: "q2", tip: "af", text: "Dacă alungirea unui resort crește de 3 ori, forța elastică crește de 3 ori.", c: true, ex: `Adevărat: ${Fel} = ${k} · ${dl}, forța este proporțională cu alungirea.` },
    { id: "q3", tip: "af", text: "Constanta elastică depinde de forța cu care întindem resortul.", c: false, ex: "Fals. k depinde de resort: material, grosimea sârmei, spire. La o forță mai mare crește alungirea, iar k rămâne același." },
    { id: "q4", tip: "comp", text: "Unitatea constantei elastice în SI este ___ .", c: ["n/m", "newton pe metru", "n:m"], ex: "[k] = N/m." },
    { id: "q5", tip: "comp", text: `Lungimea inițială a resortului este 12&nbsp;cm, iar după întindere 15&nbsp;cm. Alungirea este ${dl} = ___ cm.`, num: true, c: [3], ex: "Δl = 15&nbsp;cm − 12&nbsp;cm = 3&nbsp;cm." },
    { id: "q6", tip: "comp", text: `Un resort cu ${k} = 200&nbsp;N/m este întins cu 0,03&nbsp;m. ${Fel} = ___ N`, num: true, c: [6], ex: "200&nbsp;N/m × 0,03&nbsp;m = 6&nbsp;N." },
    { id: "q7", tip: "unic", text: "Două resorturi sunt întinse de aceeași forță. Primul se alungește cu 2&nbsp;cm, al doilea cu 5&nbsp;cm. Care resort are constanta elastică mai mare?",
      opt: ["Primul", "Al doilea", "Au aceeași constantă"], c: 0, ex: "La aceeași forță, resortul mai rigid se alungește mai puțin." },
    { id: "q8", tip: "mult", text: "Bifează forțele care sunt, după natura lor, forțe elastice.",
      opt: ["forța de tensiune a firului", "forța de greutate", "reacțiunea normală a mesei", "forța cu care un arc întins aruncă săgeata"], c: [0, 2, 3],
      ex: "Forța de greutate se datorează atracției gravitaționale, nu deformării." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Un resort cu constanta elastică de 200&nbsp;N/m este întins cu 3&nbsp;cm. Determină forța elastică.",
      cer: [{ l: Fel, u: "N", v: 6 }],
      rez: { seDa: [`${k} = 200&nbsp;N/m`, `${dl} = 3&nbsp;cm`], si: [`${dl} = 0,03&nbsp;m`], pasi: [`${Fel} = ${k} · ${dl}; &nbsp; ${Fel} = 200&nbsp;N/m × 0,03&nbsp;m = 6&nbsp;N`], r: `${Fel} = 6&nbsp;N` } },
    { id: "p2", nivel: 1, text: "O forță de 20&nbsp;N alungește un resort cu 4&nbsp;cm. Determină constanta elastică a resortului.",
      cer: [{ l: k, u: "N/m", v: 500 }],
      rez: { seDa: [`${Fel} = 20&nbsp;N`, `${dl} = 4&nbsp;cm`], si: [`${dl} = 0,04&nbsp;m`], pasi: [`${k} = ${fr(Fel, dl)}; &nbsp; ${k} = ${fr("20&nbsp;N", "0,04&nbsp;m")} = 500&nbsp;N/m`], r: `${k} = 500&nbsp;N/m` } },
    { id: "p3", nivel: 1, text: "Cu cât se alungește un resort cu constanta elastică de 40&nbsp;N/m sub acțiunea unei forțe de 4&nbsp;N?",
      cer: [{ l: dl, u: "m", v: 0.1 }],
      rez: { seDa: [`${k} = 40&nbsp;N/m`, `${Fel} = 4&nbsp;N`], si: ["datele sunt în SI"], pasi: [`${dl} = ${fr(Fel, k)}; &nbsp; ${dl} = ${fr("4&nbsp;N", "40&nbsp;N/m")} = 0,1&nbsp;m = 10&nbsp;cm`], r: `${dl} = 0,1&nbsp;m` } },
    { id: "p4", nivel: 2, text: "Un resort se alungește cu 3&nbsp;cm sub acțiunea unei forțe de 15&nbsp;N. Cu cât se va alungi sub acțiunea unei forțe de 25&nbsp;N?",
      cer: [{ l: k, u: "N/m", v: 500 }, { l: dl, u: "cm", v: 5 }],
      indiciu: "Află mai întâi constanta elastică.",
      rez: { seDa: [`${q("F")}<sub>1</sub> = 15&nbsp;N`, `${dl}<sub>1</sub> = 3&nbsp;cm`, `${q("F")}<sub>2</sub> = 25&nbsp;N`], si: [`${dl}<sub>1</sub> = 0,03&nbsp;m`], pasi: [`${k} = ${fr(`${q("F")}<sub>1</sub>`, `${dl}<sub>1</sub>`)} = ${fr("15&nbsp;N", "0,03&nbsp;m")} = 500&nbsp;N/m`, `${dl}<sub>2</sub> = ${fr(`${q("F")}<sub>2</sub>`, k)} = ${fr("25&nbsp;N", "500&nbsp;N/m")} = 0,05&nbsp;m = 5&nbsp;cm`], r: `${k} = 500&nbsp;N/m; ${dl}<sub>2</sub> = 5&nbsp;cm` } },
    { id: "p5", nivel: 2, text: "Un om cu masa de 60&nbsp;kg stă pe un cântar cu resort. Constanta elastică a resortului este 15&nbsp;000&nbsp;N/m. Cu cât se comprimă resortul? (g = 10&nbsp;N/kg)",
      cer: [{ l: dl, u: "cm", v: 4 }],
      rez: { seDa: [`${q("m")} = 60&nbsp;kg`, `${k} = 15&nbsp;000&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`În echilibru ${Fel} = ${q("G")} = ${q("m")} · ${q("g")} = 60&nbsp;kg × 10&nbsp;N/kg = 600&nbsp;N`, `${dl} = ${fr(Fel, k)} = ${fr("600&nbsp;N", "15&nbsp;000&nbsp;N/m")} = 0,04&nbsp;m = 4&nbsp;cm`], r: `${dl} = 4&nbsp;cm` } },
    { id: "p6", nivel: 2, text: "Un resort are lungimea inițială de 10&nbsp;cm și constanta elastică de 50&nbsp;N/m. După ce s-a suspendat un corp, lungimea lui a devenit 15&nbsp;cm. Determină masa corpului. (g = 10&nbsp;N/kg)",
      cer: [{ l: Fel, u: "N", v: 2.5 }, { l: q("m"), u: "kg", v: 0.25 }],
      rez: { seDa: [`${l0} = 10&nbsp;cm`, `${q("l")} = 15&nbsp;cm`, `${k} = 50&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: [`${l0} = 0,1&nbsp;m; ${q("l")} = 0,15&nbsp;m`], pasi: [`${dl} = ${q("l")} − ${l0} = 0,15&nbsp;m − 0,1&nbsp;m = 0,05&nbsp;m`, `${Fel} = ${k} · ${dl} = 50&nbsp;N/m × 0,05&nbsp;m = 2,5&nbsp;N`, `${Fel} = ${q("G")} = ${q("m")} · ${q("g")}, deci ${q("m")} = ${fr("2,5&nbsp;N", "10&nbsp;N/kg")} = 0,25&nbsp;kg`], r: `${Fel} = 2,5&nbsp;N; ${q("m")} = 0,25&nbsp;kg` } },
    { id: "p7", nivel: 3, text: "Un elev a măsurat alungirea unui resort pentru mai multe forțe. Construiește graficul F<sub>el</sub>(Δl) și determină constanta elastică.",
      cer: [{ l: k, u: "N/m", v: 50 }],
      indiciu: "Alege un punct de pe dreaptă și împarte forța la alungire, exprimată în metri.",
      constr: { xh: `${dl}, cm`, yh: `${Fel}, N`, puncte: [[0, 0], [1, 0.5], [2, 1], [3, 1.5], [4, 2]],
        axe: { x0: 0, x1: 4, dx: 1, y0: 0, y1: 2.5, dy: 0.5, xu: "Δ<tspan font-style=\"italic\">l</tspan>, cm", yu: "<tspan font-style=\"italic\">F</tspan><tspan dy=\"4\" font-size=\"11\">el</tspan><tspan dy=\"-4\">, N</tspan>" } },
      rez: { seDa: ["tabelul de măsurări"], si: ["2&nbsp;cm = 0,02&nbsp;m"], pasi: ["Graficul este o dreaptă care trece prin origine: forța este proporțională cu alungirea.", `Pentru ${dl} = 2&nbsp;cm: ${Fel} = 1&nbsp;N`, `${k} = ${fr(Fel, dl)} = ${fr("1&nbsp;N", "0,02&nbsp;m")} = 50&nbsp;N/m`], r: `${k} = 50&nbsp;N/m` } }
  ]
};

/* ===================== 2.6 ===================== */
const Ff = q("Ff"), Ft = q("Ft"), mu = q("mu");
T["2-6"] = {
  intro: "O carte împinsă pe masă se oprește singură, sania urcă greu pe asfalt, iar pe gheață alunecăm ușor. Peste tot apare o forță care se opune mișcării. Afli de unde vine forța de frecare, cum se măsoară și cum o putem micșora sau mări.",
  invata: [
    { t: "p", h: `Dacă împingi o carte pe masă și îi dai drumul, ea încetinește și se oprește. Ceva acționează asupra ei în sens opus mișcării. Această forță apare la contactul a două corpuri și se numește <span class="gl" data-d="Forța care apare la contactul a două corpuri și se opune mișcării lor una față de alta.">forța de frecare</span>.` },
    { t: "fig", id: "frecare", foto: "img/t26-corp.webp", h: 756, cap: "Corpul este tras uniform cu dinamometrul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 60, y: 40, t: `Forța de tracțiune ${Ft}`, d: "Forța cu care dinamometrul trage corpul. Valoarea ei se citește pe scală.", k: ["Ft"] },
        { x: 8, y: 59, t: `Forța de frecare ${Ff}`, d: "Acționează de-a lungul suprafeței de contact, în sens opus mișcării.", k: ["Ff"] },
        { x: 33, y: 17, t: "Viteza constantă", d: "Corpul se mișcă uniform, deci forțele se echilibrează: forța de frecare este egală cu indicația dinamometrului.", k: ["v"] },
        { x: 37, y: 78, t: "Asperitățile", d: "Privite la microscop, suprafețele „netede” au mici ridicături care se agață unele de altele.", k: ["asp"] }
      ] },
    { t: "def", titlu: "Forța de frecare", h: `<p><b>Forța de frecare</b> ${Ff} apare la contactul a două corpuri, este orientată de-a lungul suprafeței de contact și se opune mișcării (sau tendinței de mișcare) a corpului.</p><p>Cauzele frecării: <b>asperitățile</b> suprafețelor, care se agață unele de altele, și <b>atracția moleculelor</b>, importantă la suprafețele foarte netede.</p>` },
    { t: "fig", id: "foto-asperitati", foto: "img/t26-asperitati.webp", alt: "Două suprafețe în contact, mărite foarte mult.", cap: "Două suprafețe în contact, mărite foarte mult. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 51, y: 41, t: "Asperitățile", d: "Vârfurile unei suprafețe intră între vârfurile celeilalte și se agață când corpurile alunecă.", k: ["a"] },
        { x: 13.5, y: 66, t: "Contactul", d: "Corpurile se ating doar în câteva locuri. În rest, între ele rămân goluri.", k: ["g"] }
      ] },
    { t: "p", h: `Pentru a măsura forța de frecare, tragem corpul cu dinamometrul astfel încât să se miște <b>uniform</b>. Atunci forța de tracțiune și forța de frecare se echilibrează: ${Ff} = ${Ft}, iar dinamometrul arată chiar forța de frecare.` },
    { t: "sim", nume: "frecare" },
    { t: "stop", q: "O ladă este trasă uniform pe podea cu un dinamometru care arată 12&nbsp;N. Cât este forța de frecare?",
      opt: ["0", "6&nbsp;N", "12&nbsp;N", "24&nbsp;N"], c: 2, ex: "Mișcare uniformă: forțele se echilibrează, deci F<sub>f</sub> = 12&nbsp;N.",
      indiciu: "Ce înseamnă că lada se mișcă uniform?" },
    { t: "p", h: "Experimentele arată că forța de frecare de alunecare depinde de <b>natura și starea suprafețelor</b> (lemn pe lemn, oțel pe gheață, suprafețe ude sau uscate) și de <b>forța cu care corpul apasă pe suprafață</b>: un corp de două ori mai greu are frecarea de două ori mai mare. Ea <b>nu depinde de aria suprafeței de contact</b>: o cărămidă trasă pe fața mare sau pe muchie are aceeași frecare." },
    { t: "fbox", titlu: "forței de frecare de alunecare", f: `${Ff} = ${mu} · ${q("N")}`, q: ["Ff", "mu", "N"],
      forme: { mu: `${mu} = ${fr(Ff, q("N"))}`, N: `${q("N")} = ${fr(Ff, mu)}` },
      nota: `Pe o suprafață orizontală ${q("N")} = ${q("G")}. Frecarea se exprimă adesea în procente din greutate: „frecarea este 40&nbsp;%” înseamnă ${mu} = 0,4.` },
    { t: "fig", id: "rostogolire", foto: "img/s-depozit.webp", h: 756, cap: "Același corp, tras prin alunecare și pe role. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 23.5, y: 38, t: "Frecarea de alunecare", d: "Corpul alunecă pe suprafață; asperitățile se agață pe toată lungimea mișcării.", k: ["alun"] },
        { x: 73.5, y: 32, t: "Frecarea de rostogolire", d: "Corpul este așezat pe role. Frecarea de rostogolire este de zeci de ori mai mică decât cea de alunecare.", k: ["rost"] }
      ] },
    { t: "def", titlu: "Tipuri de frecare", h: "<p><b>Frecarea de repaus</b> împiedică un corp să pornească: dulapul nu se mișcă dacă îl împingi slab.</p><p><b>Frecarea de alunecare</b> apare când un corp alunecă pe altul.</p><p><b>Frecarea de rostogolire</b> apare când un corp se rostogolește pe altul; ea este mult mai mică decât frecarea de alunecare.</p>" },
    { t: "p", h: "Frecarea poate fi <b>utilă</b>: datorită ei mergem fără să alunecăm, roțile automobilului nu patinează, cuiul stă în perete, nodul nu se desface. Ea poate fi și <b>dăunătoare</b>: piesele mașinilor se uzează și se încălzesc. Frecarea se <b>micșorează</b> cu lubrifianți (ulei, unsoare), rulmenți și roți. Se <b>mărește</b> presărând nisip pe gheață, cu lanțuri pe roți, cu profilul anvelopelor și al tălpilor." },
    { t: "stop", q: "Care măsură <b>mărește</b> frecarea?",
      opt: ["Ungerea balamalelor cu ulei", "Montarea rulmenților", "Presărarea nisipului pe gheață", "Lustruirea suprafeței"], c: 2,
      ex: "Nisipul face suprafața mai aspră și împiedică alunecarea. Celelalte măsuri micșorează frecarea." },
    { t: "fig", id: "foto-utila", foto: "img/t26-utila.webp", h: 668, alt: "Frecare mărită intenționat și frecare micșorată intenționat.", cap: "Frecare mărită intenționat și frecare micșorată intenționat. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 40, y: 86, t: "Nisipul pe gheață", d: "Face suprafața mai aspră, deci <b>mărește</b> frecarea și nu mai alunecăm.", k: ["n"] },
        { x: 6, y: 86, t: "Talpa cu profil", d: "Cauciucul cu crestături se agață de suprafață și <b>mărește</b> frecarea.", k: ["t"] },
        { x: 75, y: 50, t: "Rulmentul uns", d: "Bilele înlocuiesc alunecarea cu rostogolirea, iar uleiul <b>micșorează</b> și mai mult frecarea.", k: ["b"] }
      ] },
    { t: "ist", img: "img/savant-leonardo.webp", sursa: "Francesco Melzi, cca 1515", titlu: "Leonardo da Vinci (1452–1519)", h: "Pictor, inginer și om de știință italian. A studiat frecarea cu blocuri de lemn trase cu greutăți și a observat că ea nu depinde de aria suprafeței de contact, ci de forța cu care corpul apasă pe suprafață." },
    { t: "p", uz: 1, h: `<b>Din viața de zi cu zi: frecarea, prieten sau dușman?</b> <table class="tab"><tr><th>Situația</th><th>Frecarea este</th><th>Ce facem</th></tr><tr><td>Frânele bicicletei</td><td>utilă</td><td>folosim saboți din cauciuc</td></tr><tr><td>Trotuarul înghețat</td><td>utilă</td><td>presărăm nisip</td></tr><tr><td>Balamaua care scârțâie</td><td>dăunătoare</td><td>o ungem cu ulei</td></tr><tr><td>Valiza grea</td><td>dăunătoare</td><td>îi punem roți</td></tr></table>` },
    { t: "exemplu", titlu: "Problemă rezolvată: mutăm dulapul", enunt: `Un dulap cu masa de 60&nbsp;kg trebuie mutat uniform pe podea. Coeficientul de frecare este 0,4. Dacă lipim pâslă pe picioare, el scade la 0,2. Ce forță este necesară în fiecare caz? (${q("g")} = 10&nbsp;N/kg)`,
      seDa: [`${q("m")} = 60&nbsp;kg`, `<i>μ</i><sub>1</sub> = 0,4; <i>μ</i><sub>2</sub> = 0,2`, `${q("g")} = 10&nbsp;N/kg`], si: [`datele sunt în SI`],
      pasi: [`${q("N")} = ${q("G")} = ${q("m")} · ${q("g")} = 60 × 10&nbsp;N = 600&nbsp;N`, `<i>F</i><sub>1</sub> = <i>μ</i><sub>1</sub> · ${q("N")} = 0,4 × 600&nbsp;N = 240&nbsp;N`, `<i>F</i><sub>2</sub> = <i>μ</i><sub>2</sub> · ${q("N")} = 0,2 × 600&nbsp;N = 120&nbsp;N`], r: `240&nbsp;N; cu pâslă, 120&nbsp;N, de două ori mai puțin` },
    { t: "exemplu", titlu: "Problemă rezolvată: sania pe zăpadă", enunt: `O sanie cu un copil are masa totală de 50&nbsp;kg. Ca s-o tragi uniform pe zăpadă, e nevoie de o forță orizontală de 25&nbsp;N. Determină coeficientul de frecare. (${q("g")} = 10&nbsp;N/kg)`,
      seDa: [`${q("m")} = 50&nbsp;kg`, `${q("Ft")} = 25&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: [`datele sunt în SI`],
      pasi: [`Mișcare uniformă: ${q("Ff")} = ${q("Ft")} = 25&nbsp;N`, `${q("N")} = ${q("m")} · ${q("g")} = 50 × 10&nbsp;N = 500&nbsp;N`, `${q("mu")} = ${fr(`${q("Ff")}`, `${q("N")}`)} = ${fr(`25&nbsp;N`, `500&nbsp;N`)} = 0,05`], r: `${q("mu")} = 0,05` },
    { t: "ret", titlu: "Reține", h: `<p>Forța de frecare ${Ff} se opune mișcării. Ea se măsoară cu dinamometrul, trăgând corpul uniform: atunci ${Ff} = ${Ft}.</p><p>${Ff} = ${mu} · ${q("N")}; ea depinde de natura suprafețelor și de forța de apăsare, nu de aria de contact. Frecarea de rostogolire este mult mai mică decât cea de alunecare.</p>` },
    { t: "marimi", lista: ["Ff", "Ft", "N", "mu"] },
    { t: "concepte", lista: ["forța de frecare", "asperitățile", "frecarea de repaus", "frecarea de alunecare", "frecarea de rostogolire", "lubrifianți", "rulmenți"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "Încotro este orientată forța de frecare de alunecare?",
      opt: ["În sensul mișcării", "Opus mișcării, de-a lungul suprafeței", "Vertical în sus", "Spre centrul Pământului"], c: 1, ex: "Frecarea acționează de-a lungul suprafeței de contact și se opune mișcării." },
    { id: "q2", tip: "af", text: "Forța de frecare de alunecare depinde de aria suprafeței de contact.", c: false, ex: "Fals. Ea depinde de natura suprafețelor și de forța de apăsare." },
    { id: "q3", tip: "af", text: "Frecarea de rostogolire este mult mai mică decât frecarea de alunecare.", c: true, ex: "Adevărat: de aceea transportăm greutățile pe roți și folosim rulmenți." },
    { id: "q4", tip: "mult", text: "Bifează situațiile în care frecarea este <b>utilă</b>.",
      opt: ["Mersul pe jos", "Uzura pieselor motorului", "Frânarea bicicletei", "Încălzirea osiei unei roți", "Ținerea creionului în mână"], c: [0, 2, 4],
      ex: "Uzura pieselor și încălzirea osiilor sunt efecte dăunătoare ale frecării." },
    { id: "q5", tip: "comp", text: "Un corp este tras uniform cu un dinamometru care arată 3,5&nbsp;N. Forța de frecare este ___ N.", num: true, c: [3.5], ex: "Mișcare uniformă: F<sub>f</sub> = F<sub>t</sub> = 3,5&nbsp;N." },
    { id: "q6", tip: "comp", text: "Un corp cu greutatea de 50&nbsp;N este tras pe o suprafață orizontală. Frecarea este 20&nbsp;% din greutate. F<sub>f</sub> = ___ N", num: true, c: [10], ex: "0,2 × 50&nbsp;N = 10&nbsp;N." },
    { id: "q7", tip: "pot", text: "Potrivește fiecare măsură cu efectul ei asupra frecării.",
      st: ["anvelope cu profil adânc", "ulei în balamale", "rulmenți la roți", "lanțuri pe roți iarna"], dr: ["mărește frecarea", "micșorează frecarea"], c: [0, 1, 1, 0] },
    { id: "q8", tip: "unic", text: "De ce este important ca dinamometrul să tragă corpul <b>uniform</b> când măsurăm frecarea?",
      opt: ["Ca să nu se rupă resortul", "Pentru că numai atunci forța de tracțiune este egală cu forța de frecare", "Ca să fie mișcarea mai rapidă"], c: 1, ex: "Mișcarea uniformă înseamnă echilibru: F<sub>t</sub> = F<sub>f</sub>." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "O ladă este trasă uniform pe podea cu un dinamometru care arată 5&nbsp;N. Determină forța de frecare.",
      cer: [{ l: Ff, u: "N", v: 5 }],
      rez: { seDa: [`${Ft} = 5&nbsp;N`, "mișcare uniformă"], si: ["datele sunt în SI"], pasi: [`Lada se mișcă uniform, deci forțele se echilibrează: ${Ff} = ${Ft} = 5&nbsp;N`], r: `${Ff} = 5&nbsp;N` } },
    { id: "p2", nivel: 1, text: "Un buștean cu masa de 100&nbsp;kg este târât pe pământ. Forța de frecare este 40&nbsp;% din greutatea lui. Determină forța de frecare. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("G"), u: "N", v: 1000 }, { l: Ff, u: "N", v: 400 }],
      rez: { seDa: [`${q("m")} = 100&nbsp;kg`, `${mu} = 40&nbsp;% = 0,4`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("G")} = ${q("m")} · ${q("g")} = 100&nbsp;kg × 10&nbsp;N/kg = 1000&nbsp;N`, `${Ff} = ${mu} · ${q("G")} = 0,4 × 1000&nbsp;N = 400&nbsp;N`], r: `${Ff} = 400&nbsp;N` } },
    { id: "p3", nivel: 2, text: "O sanie cu greutatea de 250&nbsp;N este trasă uniform pe zăpadă. Forța de tracțiune este 20&nbsp;N. Ce parte din greutate (în procente) reprezintă forța de frecare?",
      cer: [{ l: mu, u: "", v: 0.08 }, { l: "în procente", u: "%", v: 8 }],
      rez: { seDa: [`${q("G")} = 250&nbsp;N`, `${Ft} = 20&nbsp;N`], si: ["datele sunt în SI"], pasi: [`Mișcare uniformă: ${Ff} = ${Ft} = 20&nbsp;N`, `${mu} = ${fr(Ff, q("G"))} = ${fr("20&nbsp;N", "250&nbsp;N")} = 0,08, adică 8&nbsp;%`], r: `${mu} = 0,08 (8&nbsp;%)` } },
    { id: "p4", nivel: 2, text: "Un corp este tras uniform pe o masă orizontală cu un resort cu constanta elastică de 40&nbsp;N/m, care se alungește cu 3&nbsp;cm. Frecarea este 30&nbsp;% din greutate. Determină masa corpului. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 1.2 }, { l: q("m"), u: "kg", v: 0.4 }],
      indiciu: "Forța elastică a resortului este forța de tracțiune; mișcarea uniformă înseamnă că ea este egală cu frecarea.",
      rez: { seDa: [`${q("k")} = 40&nbsp;N/m`, `${q("dl")} = 3&nbsp;cm`, `${mu} = 0,3`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("dl")} = 0,03&nbsp;m`], pasi: [`${Ff} = ${q("Fel")} = ${q("k")} · ${q("dl")} = 40&nbsp;N/m × 0,03&nbsp;m = 1,2&nbsp;N`, `${q("G")} = ${fr(Ff, mu)} = ${fr("1,2&nbsp;N", "0,3")} = 4&nbsp;N`, `${q("m")} = ${fr(q("G"), q("g"))} = ${fr("4&nbsp;N", "10&nbsp;N/kg")} = 0,4&nbsp;kg`], r: `${Ff} = 1,2&nbsp;N; ${q("m")} = 0,4&nbsp;kg` } },
    { id: "p5", nivel: 2, text: "Un resort cu constanta elastică de 50&nbsp;N/m trage uniform un corp pe o suprafață orizontală și se alungește cu 2,5&nbsp;cm. Frecarea este 20&nbsp;% din greutate. Determină masa corpului. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 0.625 }],
      rez: { seDa: [`${q("k")} = 50&nbsp;N/m`, `${q("dl")} = 2,5&nbsp;cm`, `${mu} = 0,2`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("dl")} = 0,025&nbsp;m`], pasi: [`${Ff} = ${q("k")} · ${q("dl")} = 50&nbsp;N/m × 0,025&nbsp;m = 1,25&nbsp;N`, `${q("G")} = ${fr("1,25&nbsp;N", "0,2")} = 6,25&nbsp;N`, `${q("m")} = ${fr("6,25&nbsp;N", "10&nbsp;N/kg")} = 0,625&nbsp;kg`], r: `${q("m")} = 0,625&nbsp;kg` } },
    { id: "p6", nivel: 3, text: "O ladă cu masa de 50&nbsp;kg trebuie mutată pe podea. Trasă prin alunecare, frecarea este 30&nbsp;% din greutate; așezată pe role, frecarea este doar 2&nbsp;% din greutate. Determină cele două forțe de frecare și de câte ori este mai mică frecarea pe role. (g = 10&nbsp;N/kg)",
      cer: [{ l: `${Ff}<sub>al</sub>`, u: "N", v: 150 }, { l: `${Ff}<sub>rost</sub>`, u: "N", v: 10 }, { l: "de câte ori", u: "", v: 15 }],
      rez: { seDa: [`${q("m")} = 50&nbsp;kg`, `${mu}<sub>al</sub> = 0,3`, `${mu}<sub>rost</sub> = 0,02`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("G")} = 50&nbsp;kg × 10&nbsp;N/kg = 500&nbsp;N`, `${Ff}<sub>al</sub> = 0,3 × 500&nbsp;N = 150&nbsp;N`, `${Ff}<sub>rost</sub> = 0,02 × 500&nbsp;N = 10&nbsp;N`, "150&nbsp;N : 10&nbsp;N = 15"], r: `150&nbsp;N; 10&nbsp;N; de 15 ori` } }
  ]
};

/* ===================== 2.8 ===================== */
const X = q("X"), Xm = q("Xm"), dX = q("dX"), dXm = q("dXm"), nn = q("n");
const Xi = (i) => q("X", `<i>X</i><sub>${i}</sub>`), dXi = (i) => q("dX", `Δ<i>X</i><sub>${i}</sub>`);
T["2-8"] = {
  intro: "Doi colegi măsoară aceeași bancă și obțin rezultate puțin diferite. Cine are dreptate? Nicio măsurare nu este perfect exactă. Afli cum se calculează valoarea medie a mai multor măsurări și cât de mult ne putem baza pe ea.",
  invata: [
    { t: "p", h: "Orice măsurare are o anumită <b>eroare</b>: instrumentul are o diviziune de o anumită mărime, ochiul nu citește perfect, corpul nu este perfect regulat, condițiile se schimbă. De aceea o mărime se măsoară de mai multe ori, iar rezultatele se prelucrează." },
    { t: "fig", id: "foto-banca", foto: "img/t28-banca.webp", alt: "Doi colegi măsoară lungimea aceleiași bănci.", cap: "Doi colegi măsoară lungimea aceleiași bănci. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 10, y: 62, t: "Capătul ruletei", d: "Dacă zero nu este așezat exact la marginea băncii, toată măsurarea iese greșită.", k: ["z"] },
        { x: 67, y: 95, t: "Panglica", d: "Trebuie să fie întinsă și paralelă cu marginea. Dacă stă oblic, arată o lungime mai mare.", k: ["p"] },
        { x: 85, y: 93, t: "Citirea", d: "Privim perpendicular pe scală. Cel mai mic interval pe care îl arată instrumentul este valoarea diviziunii.", k: ["c"] }
      ] },
    { t: "def", titlu: "Valoarea medie", h: `<p><b>Valoarea medie</b> ${Xm} este media aritmetică a valorilor obținute la ${nn} măsurări repetate. Ea este cea mai apropiată de valoarea adevărată a mărimii.</p>` },
    { t: "fbox", titlu: "valorii medii", f: `${Xm} = ${fr(`${Xi(1)} + ${Xi(2)} + … + ${Xi("n")}`, nn)}`, q: ["Xm", "X", "n"] },
    { t: "def", titlu: "Eroarea absolută", h: `<p><b>Eroarea absolută</b> a unei măsurări ${dX} arată cu cât se abate valoarea măsurată de la valoarea medie. Ea se ia întotdeauna pozitivă.</p><p><b>Eroarea absolută medie</b> ${dXm} este media aritmetică a erorilor absolute.</p>` },
    { t: "fbox", titlu: "erorii absolute", f: `${dXi("i")} = |${Xm} − ${Xi("i")}|`, q: ["dX", "Xm", "X"] },
    { t: "fbox", titlu: "erorii absolute medii", f: `${dXm} = ${fr(`${dXi(1)} + ${dXi(2)} + … + ${dXi("n")}`, nn)}`, q: ["dXm", "dX", "n"] },
    { t: "def", titlu: "Rezultatul măsurării", h: `<p>Rezultatul se scrie: <b>${X} = (${Xm} ± ${dXm})</b>, cu unitatea de măsură.</p><p>Asta înseamnă că valoarea adevărată se află, cel mai probabil, între ${Xm} − ${dXm} și ${Xm} + ${dXm}.</p>` },
    { t: "fig", id: "eroare", foto: "img/t16-foaie.webp", h: 756, cap: "Trei măsurări ale densității unui corp și intervalul rezultatului. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 33, y: 31, t: "Valorile măsurate", d: "2670, 2720 și 2740&nbsp;kg/m³: trei măsurări ale aceleiași mărimi.", k: ["mas"] },
        { x: 64.5, y: 27, t: "Valoarea medie", d: "(2670 + 2720 + 2740) : 3 = 2710&nbsp;kg/m³.", k: ["med"] },
        { x: 70, y: 74, t: "Intervalul", d: "Erorile absolute: 40, 10 și 30. Eroarea medie: 80 : 3 ≈ 27. Valoarea adevărată se află, cel mai probabil, între 2683 și 2737&nbsp;kg/m³.", k: ["int"] }
      ] },
    { t: "sim", nume: "eroare" },
    { t: "stop", q: "Trei măsurări ale lungimii unei cărți au dat 24,2&nbsp;cm, 24,4&nbsp;cm și 24,3&nbsp;cm. Care este valoarea medie?",
      opt: ["24,2&nbsp;cm", "24,3&nbsp;cm", "24,4&nbsp;cm", "72,9&nbsp;cm"], c: 1, ex: "(24,2 + 24,4 + 24,3) : 3 = 72,9 : 3 = 24,3&nbsp;cm." },
    { t: "exemplu", enunt: "Densitatea unui aliaj a fost măsurată de trei ori: 2670&nbsp;kg/m³, 2720&nbsp;kg/m³ și 2740&nbsp;kg/m³. Scrie rezultatul măsurării.",
      seDa: [`${Xi(1)} = 2670&nbsp;kg/m³`, `${Xi(2)} = 2720&nbsp;kg/m³`, `${Xi(3)} = 2740&nbsp;kg/m³`, `${nn} = 3`], si: ["datele sunt în SI"],
      pasi: [`${Xm} = ${fr("2670 + 2720 + 2740", "3")} = 2710&nbsp;kg/m³`, `${dXi(1)} = |2710 − 2670| = 40; &nbsp; ${dXi(2)} = |2710 − 2720| = 10; &nbsp; ${dXi(3)} = |2710 − 2740| = 30`, `${dXm} = ${fr("40 + 10 + 30", "3")} ≈ 27&nbsp;kg/m³`], r: `${q("rho")} = (2710 ± 27)&nbsp;kg/m³` },
    { t: "exp", titlu: "Experimentează", h: "Măsoară de 5 ori, cu un cronometru, timpul în care cade o minge de la înălțimea mesei. Calculează valoarea medie și eroarea absolută medie. Compară rezultatul tău cu al colegului de bancă: cine a măsurat mai precis?" },
    { t: "fig", id: "foto-cadere", foto: "img/t28-minge.webp", alt: "Mingea cade de la înălțimea mesei, iar timpul se măsoară cu cronometrul.", cap: "Mingea cade de la înălțimea mesei, iar timpul se măsoară cu cronometrul. Treci cu mouse-ul peste numere sau atinge-le.",
      pts: [
        { x: 59, y: 20, t: "Pornirea", d: "Pornim cronometrul exact când dăm drumul mingii.", k: ["s"] },
        { x: 50, y: 96, t: "Oprirea", d: "Îl oprim când mingea atinge podeaua.", k: ["j"] },
        { x: 92, y: 40, t: "Cronometrul", d: "Degetul apasă puțin mai devreme sau mai târziu, de aceea fiecare încercare dă alt rezultat. Repetăm de 5 ori și calculăm media.", k: ["c"] }
      ] },
    { t: "ret", titlu: "Reține", h: `<p>${Xm} este media valorilor măsurate, ${dX} = |${Xm} − ${X}| este eroarea absolută, iar ${dXm} este media erorilor absolute.</p><p>Rezultatul: ${X} = (${Xm} ± ${dXm}). Cu cât ${dXm} este mai mică, cu atât măsurarea este mai precisă.</p>` },
    { t: "marimi", lista: ["n", "X", "Xm", "dX", "dXm"] },
    { t: "concepte", lista: ["eroare", "valoarea medie", "eroarea absolută", "eroarea absolută medie", "rezultatul măsurării"] }
  ],
  intrebari: [
    { id: "q1", tip: "unic", text: "De ce o mărime fizică se măsoară de mai multe ori?",
      opt: ["Ca să obținem o valoare mai apropiată de cea adevărată", "Ca să schimbăm unitatea de măsură", "Pentru că instrumentul se strică"], c: 0, ex: "Valoarea medie a mai multor măsurări este mai apropiată de valoarea adevărată decât o singură măsurare." },
    { id: "q2", tip: "af", text: "Eroarea absolută poate fi negativă.", c: false, ex: "Fals. Ea se ia în modul: ΔX = |X<sub>med</sub> − X|." },
    { id: "q3", tip: "af", text: "Cu cât eroarea absolută medie este mai mică, cu atât măsurarea este mai precisă.", c: true, ex: "Adevărat: valorile sunt mai apropiate între ele și de valoarea medie." },
    { id: "q4", tip: "comp", text: "Valorile măsurate: 8&nbsp;s, 10&nbsp;s, 9&nbsp;s. Valoarea medie este ___ s.", num: true, c: [9], ex: "(8 + 10 + 9) : 3 = 9&nbsp;s." },
    { id: "q5", tip: "comp", text: "Valoarea medie este 9&nbsp;s, iar o măsurare a dat 10&nbsp;s. Eroarea absolută a acestei măsurări este ___ s.", num: true, c: [1], ex: "|9 − 10| = 1&nbsp;s." },
    { id: "q6", tip: "unic", text: "Rezultatul (50 ± 2)&nbsp;N/m înseamnă că valoarea adevărată se află, cel mai probabil, între:",
      opt: ["50 și 52&nbsp;N/m", "48 și 52&nbsp;N/m", "2 și 50&nbsp;N/m", "46 și 54&nbsp;N/m"], c: 1, ex: "50 − 2 = 48 și 50 + 2 = 52." },
    { id: "q7", tip: "mult", text: "Bifează cauzele erorilor de măsurare.",
      opt: ["citirea inexactă a scalei", "diviziunea instrumentului", "repetarea măsurării", "forma neregulată a corpului"], c: [0, 1, 3], ex: "Repetarea măsurării nu produce erori; dimpotrivă, ajută la micșorarea lor." }
  ],
  probleme: [
    { id: "p1", nivel: 1, text: "Lungimea unui creion a fost măsurată de trei ori: 12,4&nbsp;cm; 12,6&nbsp;cm; 12,5&nbsp;cm. Determină valoarea medie și eroarea absolută medie.",
      cer: [{ l: Xm, u: "cm", v: 12.5 }, { l: dXm, u: "cm", v: 0.0667, tol: 0.1 }],
      rez: { seDa: ["12,4&nbsp;cm; 12,6&nbsp;cm; 12,5&nbsp;cm", `${nn} = 3`], si: ["lucrăm în centimetri"], pasi: [`${Xm} = ${fr("12,4 + 12,6 + 12,5", "3")} = 12,5&nbsp;cm`, "Erorile absolute: 0,1; 0,1; 0", `${dXm} = ${fr("0,1 + 0,1 + 0", "3")} ≈ 0,07&nbsp;cm`], r: `${q("l")} = (12,5 ± 0,07)&nbsp;cm` } },
    { id: "p2", nivel: 1, text: "Timpul în care o bilă coboară pe un jgheab a fost măsurat de patru ori: 2,1&nbsp;s; 2,3&nbsp;s; 2,2&nbsp;s; 2,2&nbsp;s. Determină valoarea medie și eroarea absolută medie.",
      cer: [{ l: Xm, u: "s", v: 2.2 }, { l: dXm, u: "s", v: 0.05 }],
      rez: { seDa: ["2,1&nbsp;s; 2,3&nbsp;s; 2,2&nbsp;s; 2,2&nbsp;s", `${nn} = 4`], si: ["datele sunt în SI"], pasi: [`${Xm} = ${fr("2,1 + 2,3 + 2,2 + 2,2", "4")} = ${fr("8,8", "4")} = 2,2&nbsp;s`, "Erorile absolute: 0,1; 0,1; 0; 0", `${dXm} = ${fr("0,2", "4")} = 0,05&nbsp;s`], r: "t = (2,2 ± 0,05)&nbsp;s" } },
    { id: "p3", nivel: 2, text: "Constanta elastică a unui resort a fost determinată de cinci ori: 48; 52; 50; 54; 46&nbsp;N/m. Scrie rezultatul măsurării.",
      cer: [{ l: Xm, u: "N/m", v: 50 }, { l: dXm, u: "N/m", v: 2.4 }],
      rez: { seDa: ["48; 52; 50; 54; 46&nbsp;N/m", `${nn} = 5`], si: ["datele sunt în SI"], pasi: [`${Xm} = ${fr("48 + 52 + 50 + 54 + 46", "5")} = ${fr("250", "5")} = 50&nbsp;N/m`, "Erorile absolute: 2; 2; 0; 4; 4", `${dXm} = ${fr("12", "5")} = 2,4&nbsp;N/m`], r: `${q("k")} = (50 ± 2,4)&nbsp;N/m` } },
    { id: "p4", nivel: 2, text: "Masa unui corp a fost măsurată de patru ori: 152&nbsp;g; 148&nbsp;g; 151&nbsp;g; 149&nbsp;g. Scrie rezultatul măsurării.",
      cer: [{ l: Xm, u: "g", v: 150 }, { l: dXm, u: "g", v: 1.5 }],
      rez: { seDa: ["152&nbsp;g; 148&nbsp;g; 151&nbsp;g; 149&nbsp;g", `${nn} = 4`], si: ["lucrăm în grame"], pasi: [`${Xm} = ${fr("600", "4")} = 150&nbsp;g`, "Erorile absolute: 2; 2; 1; 1", `${dXm} = ${fr("6", "4")} = 1,5&nbsp;g`], r: `${q("m")} = (150 ± 1,5)&nbsp;g` } },
    { id: "p5", nivel: 3, text: "Ana și Ion au măsurat aceeași lungime. Ana a obținut 20,4; 20,6 și 20,5&nbsp;cm, iar Ion 20,1; 20,9 și 20,5&nbsp;cm. Calculează eroarea absolută medie pentru fiecare și spune cine a măsurat mai precis.",
      cer: [{ l: `${dXm} (Ana)`, u: "cm", v: 0.0667, tol: 0.1 }, { l: `${dXm} (Ion)`, u: "cm", v: 0.2667, tol: 0.05 }],
      indiciu: "Ambele valori medii sunt 20,5&nbsp;cm. Compară erorile.",
      rez: { seDa: ["Ana: 20,4; 20,6; 20,5&nbsp;cm", "Ion: 20,1; 20,9; 20,5&nbsp;cm"], si: ["lucrăm în centimetri"], pasi: [`Ambele medii: ${Xm} = 61,5 : 3 = 20,5&nbsp;cm`, `Ana: erori 0,1; 0,1; 0 → ${dXm} ≈ 0,07&nbsp;cm`, `Ion: erori 0,4; 0,4; 0 → ${dXm} ≈ 0,27&nbsp;cm`, "Eroarea Anei este mai mică, deci Ana a măsurat mai precis."], r: "Ana: ≈ 0,07&nbsp;cm; Ion: ≈ 0,27&nbsp;cm; Ana a măsurat mai precis" } }
  ]
};

/* ===================== Rezumat ===================== */
P["c2-rezumat"] = {
  tip: "rezumat", cap: "c2", titlu: "Rezumatul capitolului 2",
  cartonase: [
    ["Interacțiunea", "Acțiunea reciprocă a corpurilor: prin contact sau la distanță, prin câmp."],
    ["Efectele interacțiunii", "Efect dinamic: se schimbă viteza corpului. Efect static: corpul se deformează."],
    ["Deformarea", "Elastică: dispare după încetarea acțiunii. Plastică: rămâne."],
    [`Forța ${q("F")}`, "Mărime vectorială care caracterizează acțiunea unui corp asupra altuia. Se măsoară cu dinamometrul, în newtoni."],
    ["Caracteristicile forței", "Punct de aplicație, direcție, sens și modul."],
    [`Rezultanta ${q("R")}`, "Forța care are același efect ca toate forțele împreună. Același sens: se adună; sensuri opuse: se scad."],
    ["Echilibrul forțelor", `${q("R")} = 0: corpul rămâne în repaus sau se mișcă rectiliniu uniform.`],
    [`Forța de greutate ${q("G")}`, `Forța cu care Pământul atrage corpul, spre centrul lui: ${q("G")} = ${q("m")} · ${q("g")}.`],
    [`Intensitatea ${q("g")}`, "Intensitatea câmpului gravitațional, în N/kg. Pe Pământ g ≈ 9,8&nbsp;N/kg, pe Lună ≈ 1,6&nbsp;N/kg."],
    [`Ponderea ${q("P")}`, "Forța cu care corpul apasă pe suport sau întinde firul. E aplicată suportului; în repaus P = G."],
    [`Forța elastică ${Fel}`, `Apare la deformarea elastică, invers deformării: ${Fel} = ${k} · ${dl} (legea lui Hooke).`],
    [`Constanta elastică ${k}`, "Arată cât de rigid este resortul; se măsoară în N/m."],
    [`Forța de frecare ${Ff}`, `Se opune mișcării: ${Ff} = ${mu} · ${q("N")}. Nu depinde de aria de contact. Rostogolirea are frecare mică.`],
    ["Eroarea de măsurare", `Rezultatul: ${X} = (${Xm} ± ${dXm}), unde ${dXm} este media erorilor absolute.`]
  ],
  formule: [
    ["Rezultanta, același sens", `${q("R")} = ${F1} + ${F2}`, "N"],
    ["Rezultanta, sensuri opuse", `${q("R")} = ${F1} − ${F2}`, "N"],
    ["Condiția de echilibru", `${q("R")} = 0`, "N"],
    ["Forța de greutate", `${q("G")} = ${q("m")} · ${q("g")}`, "N"],
    ["Ponderea (corp în repaus)", `${q("P")} = ${q("G")}`, "N"],
    ["Alungirea", `${dl} = |${q("l")} − ${l0}|`, "m"],
    ["Legea lui Hooke", `${Fel} = ${k} · ${dl}`, "N"],
    ["Constanta elastică", `${k} = ${fr(Fel, dl)}`, "N/m"],
    ["Forța de frecare", `${Ff} = ${mu} · ${q("N")}`, "N"],
    ["Valoarea medie", `${Xm} = ${fr(`${Xi(1)} + … + ${Xi("n")}`, nn)}`, "–"],
    ["Eroarea absolută medie", `${dXm} = ${fr(`${dXi(1)} + … + ${dXi("n")}`, nn)}`, "–"]
  ],
  obiective: [
    "Pot da exemple de interacțiuni prin contact și la distanță.",
    "Pot deosebi efectul dinamic de efectul static și deformarea elastică de cea plastică.",
    "Pot citi corect indicația unui dinamometru.",
    "Pot reprezenta o forță la scară și pot găsi rezultanta forțelor coliniare.",
    "Pot explica când forțele se echilibrează.",
    "Pot calcula forța de greutate și masa unui corp.",
    "Pot deosebi forța de greutate de pondere.",
    "Pot aplica legea lui Hooke și pot determina constanta elastică.",
    "Pot măsura forța de frecare și pot propune moduri de a o micșora sau mări.",
    "Pot calcula valoarea medie și eroarea absolută medie a unei serii de măsurări."
  ],
  exemple: [
    { niv: "usor", text: "Un ghiozdan are masa de 3,5&nbsp;kg. Determină forța lui de greutate. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("m")} = 3,5&nbsp;kg`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`${q("G")} = ${q("m")} · ${q("g")}; &nbsp; ${q("G")} = 3,5&nbsp;kg × 10&nbsp;N/kg = 35&nbsp;N`], r: `${q("G")} = 35&nbsp;N` } },
    { niv: "usor", text: "Asupra unui cărucior acționează spre dreapta o forță de 45&nbsp;N și spre stânga o forță de 15&nbsp;N. Determină rezultanta.",
      rez: { seDa: [`${F1} = 45&nbsp;N (dreapta)`, `${F2} = 15&nbsp;N (stânga)`], si: ["datele sunt în SI"], pasi: [`Sensuri opuse: ${q("R")} = ${F1} − ${F2} = 45&nbsp;N − 15&nbsp;N = 30&nbsp;N`], r: `${q("R")} = 30&nbsp;N, spre dreapta` } },
    { niv: "mediu", text: "Un resort se alungește cu 2&nbsp;cm sub acțiunea unei forțe de 6&nbsp;N. Ce masă trebuie suspendată de el ca să se alungească cu 5&nbsp;cm? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("F")}<sub>1</sub> = 6&nbsp;N`, `${dl}<sub>1</sub> = 2&nbsp;cm`, `${dl}<sub>2</sub> = 5&nbsp;cm`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl}<sub>1</sub> = 0,02&nbsp;m; ${dl}<sub>2</sub> = 0,05&nbsp;m`],
        pasi: [`${k} = ${fr("6&nbsp;N", "0,02&nbsp;m")} = 300&nbsp;N/m`, `${Fel} = ${k} · ${dl}<sub>2</sub> = 300&nbsp;N/m × 0,05&nbsp;m = 15&nbsp;N`, `În echilibru ${Fel} = ${q("G")}, deci ${q("m")} = ${fr("15&nbsp;N", "10&nbsp;N/kg")} = 1,5&nbsp;kg`], r: `${q("m")} = 1,5&nbsp;kg` } },
    { niv: "mediu", text: "O cutie cu masa de 8&nbsp;kg este trasă uniform pe podea. Frecarea este 25&nbsp;% din greutate. Ce arată dinamometrul? (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${q("m")} = 8&nbsp;kg`, `${mu} = 0,25`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"],
        pasi: [`${q("G")} = 8&nbsp;kg × 10&nbsp;N/kg = 80&nbsp;N`, `${Ff} = ${mu} · ${q("G")} = 0,25 × 80&nbsp;N = 20&nbsp;N`, `Mișcare uniformă: ${Ft} = ${Ff} = 20&nbsp;N`], r: "dinamometrul arată 20&nbsp;N" } },
    { niv: "avansat", text: "Un corp suspendat de un resort cu k = 250&nbsp;N/m îl alungește cu 4&nbsp;cm. Același corp este tras uniform pe masă cu același resort, care se alungește acum cu 1&nbsp;cm. Determină masa corpului și ce parte din greutate este frecarea. (g = 10&nbsp;N/kg)",
      rez: { seDa: [`${k} = 250&nbsp;N/m`, `${dl}<sub>1</sub> = 4&nbsp;cm`, `${dl}<sub>2</sub> = 1&nbsp;cm`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl}<sub>1</sub> = 0,04&nbsp;m; ${dl}<sub>2</sub> = 0,01&nbsp;m`],
        pasi: [`Suspendat: ${q("G")} = ${k} · ${dl}<sub>1</sub> = 250&nbsp;N/m × 0,04&nbsp;m = 10&nbsp;N, deci ${q("m")} = 1&nbsp;kg`, `Tras uniform: ${Ff} = ${k} · ${dl}<sub>2</sub> = 250&nbsp;N/m × 0,01&nbsp;m = 2,5&nbsp;N`, `${mu} = ${fr(Ff, q("G"))} = ${fr("2,5&nbsp;N", "10&nbsp;N")} = 0,25, adică 25&nbsp;%`], r: `${q("m")} = 1&nbsp;kg; frecarea este 25&nbsp;% din greutate` } },
    { niv: "avansat", text: "Un cub de aluminiu cu latura de 5&nbsp;cm stă pe o masă. Densitatea aluminiului este 2700&nbsp;kg/m³. Determină ponderea cubului și alungirea unui resort cu k = 135&nbsp;N/m de care este suspendat apoi cubul. (g = 10&nbsp;N/kg)",
      rez: { seDa: ["a = 5&nbsp;cm", `${q("rho")} = 2700&nbsp;kg/m³`, `${k} = 135&nbsp;N/m`, `${q("g")} = 10&nbsp;N/kg`], si: ["a = 0,05&nbsp;m"],
        pasi: [`${q("V")} = a³ = (0,05&nbsp;m)³ = 0,000125&nbsp;m³`, `${q("m")} = ${q("rho")} · ${q("V")} = 2700&nbsp;kg/m³ × 0,000125&nbsp;m³ = 0,3375&nbsp;kg`, `${q("P")} = ${q("G")} = 0,3375&nbsp;kg × 10&nbsp;N/kg = 3,375&nbsp;N`, `${dl} = ${fr(q("G"), k)} = ${fr("3,375&nbsp;N", "135&nbsp;N/m")} = 0,025&nbsp;m = 2,5&nbsp;cm`], r: `${q("P")} ≈ 3,4&nbsp;N; ${dl} = 2,5&nbsp;cm` } }
  ]
};

/* ===================== Evaluare sumativă ===================== */
P["c2-evaluare"] = {
  tip: "evaluare", cap: "c2", titlu: "Evaluare sumativă · Capitolul 2", timp: 45,
  itemi: [
    { id: "e1", pct: 3, tip: "multicomp", text: "Completează afirmațiile, astfel încât să fie corecte.",
      rand: [
        { text: "Instrumentul cu care se măsoară forța se numește ___ .", c: ["dinamometru", "dinamometrul"] },
        { text: "Deformarea care dispare după încetarea acțiunii se numește deformare ___ .", c: ["elastică", "elastica"] },
        { text: "Forța cu care corpul apasă pe suport se numește ___ .", c: ["pondere", "ponderea"] }
      ] },
    { id: "e2", pct: 4, tip: "pot", text: "Potrivește fiecare mărime fizică cu unitatea ei în SI.",
      st: [`Constanta elastică ${k}`, `Forța ${q("F")}`, `Intensitatea câmpului gravitațional ${q("g")}`, `Masa ${q("m")}`], dr: ["kg", "N/kg", "N", "N/m"], c: [3, 2, 1, 0] },
    { id: "e3", pct: 3, tip: "multiaf", text: "Stabilește dacă afirmațiile sunt adevărate (A) sau false (F).",
      rand: [
        { text: "Forța de greutate a unui corp este aceeași pe Pământ și pe Lună.", c: false },
        { text: "Forța de frecare de alunecare nu depinde de aria suprafeței de contact.", c: true },
        { text: "Dacă rezultanta forțelor este zero, corpul poate să se miște rectiliniu uniform.", c: true }
      ] },
    { id: "e4", pct: 3, tip: "prob", text: "O ladă cu masa de 2&nbsp;kg este trasă uniform pe podea cu un dinamometru care arată 5&nbsp;N. Determină forța de frecare și ce parte din greutate (în procente) reprezintă ea. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 5, p: 1.5 }, { l: "în procente", u: "%", v: 25, p: 1.5 }],
      rez: { seDa: [`${q("m")} = 2&nbsp;kg`, `${Ft} = 5&nbsp;N`, `${q("g")} = 10&nbsp;N/kg`], si: ["datele sunt în SI"], pasi: [`Mișcare uniformă: ${Ff} = ${Ft} = 5&nbsp;N`, `${q("G")} = 2&nbsp;kg × 10&nbsp;N/kg = 20&nbsp;N`, `${fr("5&nbsp;N", "20&nbsp;N")} = 0,25, adică 25&nbsp;%`], r: `${Ff} = 5&nbsp;N; 25&nbsp;%` } },
    { id: "e5", pct: 4, tip: "prob", text: "Sub acțiunea unei forțe de 20&nbsp;N, lungimea unui resort a crescut de la 10&nbsp;cm la 14&nbsp;cm. Determină alungirea și constanta elastică a resortului.",
      cer: [{ l: dl, u: "m", v: 0.04, p: 2 }, { l: k, u: "N/m", v: 500, p: 2 }],
      rez: { seDa: [`${Fel} = 20&nbsp;N`, `${l0} = 10&nbsp;cm`, `${q("l")} = 14&nbsp;cm`], si: [`${l0} = 0,1&nbsp;m; ${q("l")} = 0,14&nbsp;m`], pasi: [`${dl} = ${q("l")} − ${l0} = 0,14&nbsp;m − 0,1&nbsp;m = 0,04&nbsp;m`, `${k} = ${fr(Fel, dl)} = ${fr("20&nbsp;N", "0,04&nbsp;m")} = 500&nbsp;N/m`], r: `${dl} = 0,04&nbsp;m; ${k} = 500&nbsp;N/m` } },
    { id: "e6", pct: 4, tip: "prob", text: "Un corp este tras uniform pe o masă orizontală cu un dinamometru cu k = 40&nbsp;N/m, care se alungește cu 2&nbsp;cm. Frecarea este 10&nbsp;% din greutate. Determină forța de frecare și masa corpului. (g = 10&nbsp;N/kg)",
      cer: [{ l: Ff, u: "N", v: 0.8, p: 2 }, { l: q("m"), u: "kg", v: 0.8, p: 2 }],
      rez: { seDa: [`${k} = 40&nbsp;N/m`, `${dl} = 2&nbsp;cm`, `${mu} = 0,1`, `${q("g")} = 10&nbsp;N/kg`], si: [`${dl} = 0,02&nbsp;m`], pasi: [`${Ff} = ${k} · ${dl} = 40&nbsp;N/m × 0,02&nbsp;m = 0,8&nbsp;N`, `${q("G")} = ${fr(Ff, mu)} = ${fr("0,8&nbsp;N", "0,1")} = 8&nbsp;N`, `${q("m")} = ${fr("8&nbsp;N", "10&nbsp;N/kg")} = 0,8&nbsp;kg`], r: `${Ff} = 0,8&nbsp;N; ${q("m")} = 0,8&nbsp;kg` } },
    { id: "e7", pct: 4, tip: "prob", text: "Un corp suspendat nemișcat de un dinamometru îl face să arate 5,4&nbsp;N. Volumul corpului este 200&nbsp;cm³. Determină masa corpului și densitatea substanței din care este făcut. (g = 10&nbsp;N/kg)",
      cer: [{ l: q("m"), u: "kg", v: 0.54, p: 2 }, { l: q("rho"), u: "kg/m³", v: 2700, p: 2 }],
      rez: { seDa: [`${q("P")} = 5,4&nbsp;N`, `${q("V")} = 200&nbsp;cm³`, `${q("g")} = 10&nbsp;N/kg`], si: [`${q("V")} = 0,0002&nbsp;m³`], pasi: [`În repaus ${q("G")} = ${q("P")} = 5,4&nbsp;N, deci ${q("m")} = ${fr("5,4&nbsp;N", "10&nbsp;N/kg")} = 0,54&nbsp;kg`, `${q("rho")} = ${fr(q("m"), q("V"))} = ${fr("0,54&nbsp;kg", "0,0002&nbsp;m³")} = 2700&nbsp;kg/m³`], r: `${q("m")} = 0,54&nbsp;kg; ${q("rho")} = 2700&nbsp;kg/m³ (aluminiu)` } }
  ]
};

/* ===================== Lucrările de laborator: pe FizicaLab ===================== */
P["c2-lab27"] = {
  tip: "lab", cap: "c2", titlu: "Lucrarea de laborator „Gradarea dinamometrului”", lab: "l27", fl: true,
  desc: "Gradezi singur scala unui dinamometru, pe FizicaLab.",
  scop: "Gradarea scalei unui dinamometru cu ajutorul unor corpuri de masă cunoscută și măsurarea unor forțe cu dinamometrul obținut.",
  teorie: "<p>Un corp de 102&nbsp;g suspendat nemișcat întinde resortul cu o forță de aproximativ 1&nbsp;N. Agățând pe rând 1, 2, 3, 4 astfel de corpuri, marcăm pe scală reperele 1&nbsp;N, 2&nbsp;N, 3&nbsp;N, 4&nbsp;N. Distanțele dintre repere sunt egale, pentru că alungirea resortului crește proporțional cu forța.</p><p>Recitește temele 2.1 și 2.4: dinamometrul, valoarea diviziunii și forța de greutate.</p>",
  materiale: "dinamometru cu scala acoperită de o bandă de hârtie, set de corpuri cu masa de 102&nbsp;g, riglă, creion, stativ.",
  legatura: "Valoarea diviziunii se află împărțind diferența dintre două repere la numărul de diviziuni dintre ele.",
  inapoi: ["#tema-2-6", "Tema 2.6"], inainte: ["#tema-2-8", "Tema 2.8"]
};
P["c2-lab29"] = {
  tip: "lab", cap: "c2", titlu: "Lucrarea de laborator „Determinarea constantei elastice a resortului”", lab: "l29", fl: true,
  desc: "Măsori alungirea resortului și calculezi k, cu erori, pe FizicaLab.",
  scop: "Determinarea constantei elastice a unui resort și verificarea legii lui Hooke.",
  teorie: `<p>Se suspendă de resort, pe rând, corpuri de masă cunoscută și se măsoară alungirea. Pentru fiecare măsurare se calculează ${k} = ${fr(Fel, dl)}, unde ${Fel} = ${q("m")} · ${q("g")}. Apoi se află valoarea medie și eroarea absolută medie.</p><p>Recitește temele 2.5 și 2.8: legea lui Hooke și calculul erorilor.</p>`,
  materiale: "resort, stativ, set de corpuri de masă cunoscută, riglă.",
  legatura: `Rezultatul se scrie ${k} = (${q("k", "<i>k</i><sub>med</sub>")} ± Δ${q("k", "<i>k</i><sub>med</sub>")})&nbsp;N/m.`,
  inapoi: ["#tema-2-8", "Tema 2.8"], inainte: ["#c2-rezumat", "Rezumatul capitolului"]
};
})();
